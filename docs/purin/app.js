var mu=[3,2.6,2.25,1.9,1.6,1.6],Yd=[1.35,2,3],pc=20.5,Zd=s=>s.sort((t,e)=>t-e)[s.length>>1],La=class{constructor(t){Object.assign(this,t),this.f=[],this.last=0,this.skip=30,this.hand=null,this.pend=0,this.rest=0;let e=devicePixelRatio||1;this.lv=mu.map((o,l)=>({pr:Math.min(e,o),low:l===mu.length-1})).filter((o,l,c)=>o.low||!l||o.pr!==c[l-1].pr);let n=t.post.render.bind(t.post),i=t.post.resize.bind(t.post),r=t.post;r.render=(...o)=>(this.tick(),n(...o)),r.resize=(o,l)=>{let c=r.samples;c>2&&o>innerWidth*2.45&&(r.samples=2),i(o,l),r.samples=c};let a=t.save.pq;this.search(0),a&&a.d===e&&Date.now()-a.t<864e5&&(this.i=Math.min(a.i,this.lv.length-1),this.goal=a.g||pc,this.done=!0)}search(t){this.i=t,this.bad=-1,this.good=null,this.goal=pc,this.from=0,this.done=!1,this.rest=0}set(t){let e=t==="auto"?null:+t;e===this.hand&&this.on||(this.on&&this.search(0),this.on=!0,this.hand=e,this.use())}use(){let t=this.hand===null?this.lv[this.i]:{pr:Math.min(devicePixelRatio||1,Yd[this.hand]),low:!1};this.pr=t.pr,this.f=[],this.skip=24,this.apply(t.pr,t.low)}go(t){this.i=t,!this.pend&&(this.pend=1,setTimeout(()=>{this.pend=0,this.use()},0))}tick(t=performance.now()){let e=t-this.last;if(e<3||(this.last=t,this.fixed||!this.on||this.hand!==null||this.pend||e>200||document.hidden))return;if(this.skip>0){this.skip--;return}if(this.f.push(e),this.f.length<(this.done?150:36))return;let n=Zd(this.f);this.f=[],this.judge(n,t)}judge(t,e){let n=this.lv.length-1,i=t>this.goal;if(this.done){if(!i){this.rest=0;return}if(++this.rest<2||e-(this.at||0)<4e4)return;this.rest=0,this.search(this.i)}if(i&&this.i===n){if(this.from&&t>this.from*.85){this.goal=this.from*1.12,this.bad=-1,this.good=null,this.settle(0,e);return}if(this.goal===pc&&this.from)this.goal=t*1.15,this.good=n;else return this.settle(n,e)}else if(i){if(this.good===null&&!this.from&&++this.rest<2)return;if(this.bad=Math.max(this.bad,this.i),this.good===null)return this.from=t,this.go(n)}else this.good=this.good===null?this.i:Math.min(this.good,this.i);if(this.good-this.bad<=1)return this.settle(this.good,e);this.go(this.good+this.bad>>1)}settle(t,e){this.done=!0,this.at=e,this.save.pq={i:t,g:this.goal,d:devicePixelRatio||1,t:Date.now()},this.persist(),t!==this.i&&this.go(t)}};var Ku=0,jc=1,Ju=2;var Ss=1,ju=2,cr=3,kn=0,un=1,Ue=2,ws=0,hr=1,ur=2,Qc=3,th=4,aa=5;var Es=100,Qu=101,tf=102,ef=103,nf=104,sf=200,oa=201,rf=202,af=203,eh=204,fr=205,of=206,lf=207,cf=208,hf=209,uf=210,ff=211,df=212,pf=213,mf=214,co=0,ho=1,uo=2,js=3,fo=4,po=5,mo=6,go=7,nh=0,gf=1,xf=2,zn=0,ih=1,sh=2,rh=3,ah=4,oh=5,lh=6,ch=7;var hh=300,Li=301,Qi=302,la=303,ca=304,ms=1e3,ci=1001,xo=1002,He=1003,Yo=1004;var uh=1005;var Je=1006,vf=1007;var Ts=1008;var An=1009,fh=1010,dh=1011,dr=1012,Zo=1013,ti=1014,bn=1015,fn=1016,$o=1017,Ko=1018,As=1020,ph=35902,mh=35899,gh=1021,xh=1022,ei=1023,ui=1026,xi=1027,Rs=1028,Jo=1029,ts=1030,jo=1031;var Qo=1033,ha=33776,ua=33777,fa=33778,da=33779,tl=35840,el=35841,nl=35842,il=35843,sl=36196,rl=37492,al=37496,ol=37488,ll=37489,pa=37490,cl=37491,hl=37808,ul=37809,fl=37810,dl=37811,pl=37812,ml=37813,gl=37814,xl=37815,vl=37816,_l=37817,yl=37818,Ml=37819,bl=37820,Sl=37821,wl=36492,El=36494,Tl=36495,Al=36283,Rl=36284,ma=36285,Cl=36286;var Ur=2300,vo=2301,oo=2302,Gc=2303,Vc=2400,Wc=2401,qc=2402;var _f=3200;var Pl=0,yf=1,Di="",an="srgb",gs="srgb-linear",Fr="linear",Te="srgb";var lo=7680;var Mf=519,bf=512,Sf=513,wf=514,vh=515,Ef=516,Tf=517,_h=518,yh=519,Af=35044,Cs=35048;var Mh="300 es",Un=2e3,Qs=2001;function $d(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Kd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Kd.Float16Array=Float16Array);function Jd(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Or(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Rf(){let s=Or("canvas");return s.style.display="block",s}var gu={},tr=null;function bh(...s){let t="THREE."+s.shift();tr?tr("log",t,...s):console.log(t,...s)}function Cf(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Yt(...s){s=Cf(s);let t="THREE."+s.shift();if(tr)tr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Xt(...s){s=Cf(s);let t="THREE."+s.shift();if(tr)tr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Fn(...s){let t=s.join(" ");t in gu||(gu[t]=!0,Yt(...s))}function Pf(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var If={[co]:co,[uo]:mo,[fo]:fo,[js]:po,[ho]:ho,[mo]:uo,[go]:go,[po]:js},fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var mc=Math.PI/180,_o=180/Math.PI;function pr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[s&255]+mn[s>>8&255]+mn[s>>16&255]+mn[s>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function ae(s,t,e){return Math.max(t,Math.min(e,s))}function jd(s,t){return(s%t+t)%t}function gc(s,t,e){return(1-e)*s+e*t}function Il(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Sh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qd(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Sh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function tp(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Sh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Ch=class Ch{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ch.prototype.isVector2=!0;var tt=Ch,cn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],f=r[a+0],u=r[a+1],p=r[a+2],x=r[a+3];if(d!==x||l!==f||c!==u||h!==p){let m=l*f+c*u+h*p+d*x;m<0&&(f=-f,u=-u,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),y=Math.sin(_);g=Math.sin(g*_)/y,o=Math.sin(o*_)/y,l=l*g+f*o,c=c*g+u*o,h=h*g+p*o,d=d*g+x*o}else{l=l*g+f*o,c=c*g+u*o,h=h*g+p*o,d=d*g+x*o;let _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a],f=r[a+1],u=r[a+2],p=r[a+3];return t[e]=o*p+h*d+l*u-c*f,t[e+1]=l*p+h*f+c*d-o*u,t[e+2]=c*p+h*u+o*f-l*d,t[e+3]=h*p-o*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),f=l(n/2),u=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"YXZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"ZXY":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"ZYX":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"YZX":this._x=f*h*d+c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d-f*u*p;break;case"XZY":this._x=f*h*d-c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d+f*u*p;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+o+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-i)*u}else if(n>o&&n>d){let u=2*Math.sqrt(1+n-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(i+a)/u,this._z=(r+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-n-d);this._w=(r-c)/u,this._x=(i+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-n-o);this._w=(a-i)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ph=class Ph{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xc.copy(this).projectOnVector(t),this.sub(xc)}reflect(t){return this.sub(xc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ph.prototype.isVector3=!0;var D=Ph,xc=new D,xu=new cn,Ih=class Ih{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],p=n[8],x=i[0],m=i[3],g=i[6],_=i[1],y=i[4],M=i[7],S=i[2],b=i[5],v=i[8];return r[0]=a*x+o*_+l*S,r[3]=a*m+o*y+l*b,r[6]=a*g+o*M+l*v,r[1]=c*x+h*_+d*S,r[4]=c*m+h*y+d*b,r[7]=c*g+h*M+d*v,r[2]=f*x+u*_+p*S,r[5]=f*m+u*y+p*b,r[8]=f*g+u*M+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,f=o*l-h*r,u=c*r-a*l,p=e*d+n*f+i*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=f*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=u*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Fn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vc.makeScale(t,e)),this}rotate(t){return Fn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vc.makeRotation(-t)),this}translate(t,e){return Fn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ih.prototype.isMatrix3=!0;var te=Ih,vc=new te,vu=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_u=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ep(){let s={enabled:!0,workingColorSpace:gs,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Te&&(i.r=Ci(i.r),i.g=Ci(i.g),i.b=Ci(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Te&&(i.r=Js(i.r),i.g=Js(i.g),i.b=Js(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Di?Fr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[gs]:{primaries:t,whitePoint:n,transfer:Fr,toXYZ:vu,fromXYZ:_u,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:t,whitePoint:n,transfer:Te,toXYZ:vu,fromXYZ:_u,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),s}var ve=ep();function Ci(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Js(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Os,yo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Os===void 0&&(Os=Or("canvas")),Os.width=t.width,Os.height=t.height;let i=Os.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Os}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Or("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ci(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ci(e[n]/255)*255):e[n]=Ci(e[n]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},np=0,er=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=pr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(_c(i[a].image)):r.push(_c(i[a]))}else r=_c(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function _c(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?yo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var ip=0,yc=new D,Mn=class s extends fi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=ci,i=ci,r=Je,a=Ts,o=ei,l=An,c=s.DEFAULT_ANISOTROPY,h=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=pr(),this.name="",this.source=new er(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yc).x}get height(){return this.source.getSize(yc).y}get depth(){return this.source.getSize(yc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ms:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case xo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ms:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case xo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=hh;Mn.DEFAULT_ANISOTROPY=1;var Lh=class Lh{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ae(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(u+1)/2,S=(g+1)/2,b=(h+f)/4,v=(d+x)/4,w=(p+m)/4;return y>M&&y>S?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=b/n,r=v/n):M>S?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=b/i,r=w/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=v/r,i=w/r),this.set(n,i,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(d-x)/_,this.z=(f-h)/_,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Lh.prototype.isVector4=!0;var le=Lh,Mo=class extends fi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Mn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new er(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends Mo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Br=class extends Mn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=He,this.minFilter=He,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var bo=class extends Mn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=He,this.minFilter=He,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Xo=class Xo{constructor(t,e,n,i,r,a,o,l,c,h,d,f,u,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,d,f,u,p,x,m)}set(t,e,n,i,r,a,o,l,c,h,d,f,u,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=f,g[3]=u,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Bs.setFromMatrixColumn(t,0).length(),r=1/Bs.setFromMatrixColumn(t,1).length(),a=1/Bs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*h,u=a*d,p=o*h,x=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+p*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=p+u*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,u=l*d,p=c*h,x=c*d;e[0]=f+x*o,e[4]=p*o-u,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=u*o-p,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,u=l*d,p=c*h,x=c*d;e[0]=f-x*o,e[4]=-a*d,e[8]=p+u*o,e[1]=u+p*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,u=a*d,p=o*h,x=o*d;e[0]=l*h,e[4]=p*c-u,e[8]=f*c+x,e[1]=l*d,e[5]=x*c+f,e[9]=u*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,u=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-f*d,e[8]=p*d+u,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*d+p,e[10]=f-x*d}else if(t.order==="XZY"){let f=a*l,u=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+x,e[5]=a*h,e[9]=u*d-p,e[2]=p*d-u,e[6]=o*h,e[10]=x*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sp,t,rp)}lookAt(t,e,n){let i=this.elements;return Rn.subVectors(t,e),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Gi.crossVectors(n,Rn),Gi.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Gi.crossVectors(n,Rn)),Gi.normalize(),Da.crossVectors(Rn,Gi),i[0]=Gi.x,i[4]=Da.x,i[8]=Rn.x,i[1]=Gi.y,i[5]=Da.y,i[9]=Rn.y,i[2]=Gi.z,i[6]=Da.z,i[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],p=n[2],x=n[6],m=n[10],g=n[14],_=n[3],y=n[7],M=n[11],S=n[15],b=i[0],v=i[4],w=i[8],C=i[12],A=i[1],L=i[5],F=i[9],P=i[13],O=i[2],k=i[6],V=i[10],B=i[14],Y=i[3],W=i[7],j=i[11],ct=i[15];return r[0]=a*b+o*A+l*O+c*Y,r[4]=a*v+o*L+l*k+c*W,r[8]=a*w+o*F+l*V+c*j,r[12]=a*C+o*P+l*B+c*ct,r[1]=h*b+d*A+f*O+u*Y,r[5]=h*v+d*L+f*k+u*W,r[9]=h*w+d*F+f*V+u*j,r[13]=h*C+d*P+f*B+u*ct,r[2]=p*b+x*A+m*O+g*Y,r[6]=p*v+x*L+m*k+g*W,r[10]=p*w+x*F+m*V+g*j,r[14]=p*C+x*P+m*B+g*ct,r[3]=_*b+y*A+M*O+S*Y,r[7]=_*v+y*L+M*k+S*W,r[11]=_*w+y*F+M*V+S*j,r[15]=_*C+y*P+M*B+S*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],p=t[3],x=t[7],m=t[11],g=t[15],_=l*u-c*f,y=o*u-c*d,M=o*f-l*d,S=a*u-c*h,b=a*f-l*h,v=a*d-o*h;return e*(x*_-m*y+g*M)-n*(p*_-m*S+g*b)+i*(p*y-x*S+g*v)-r*(p*M-x*b+m*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],p=t[12],x=t[13],m=t[14],g=t[15],_=e*o-n*a,y=e*l-i*a,M=e*c-r*a,S=n*l-i*o,b=n*c-r*o,v=i*c-r*l,w=h*x-d*p,C=h*m-f*p,A=h*g-u*p,L=d*m-f*x,F=d*g-u*x,P=f*g-u*m,O=_*P-y*F+M*L+S*A-b*C+v*w;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return t[0]=(o*P-l*F+c*L)*k,t[1]=(i*F-n*P-r*L)*k,t[2]=(x*v-m*b+g*S)*k,t[3]=(f*b-d*v-u*S)*k,t[4]=(l*A-a*P-c*C)*k,t[5]=(e*P-i*A+r*C)*k,t[6]=(m*M-p*v-g*y)*k,t[7]=(h*v-f*M+u*y)*k,t[8]=(a*F-o*A+c*w)*k,t[9]=(n*A-e*F-r*w)*k,t[10]=(p*b-x*M+g*_)*k,t[11]=(d*M-h*b-u*_)*k,t[12]=(o*C-a*L-l*w)*k,t[13]=(e*L-n*C+i*w)*k,t[14]=(x*y-p*S-m*_)*k,t[15]=(h*S-d*y+f*_)*k,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,f=r*c,u=r*h,p=r*d,x=a*h,m=a*d,g=o*d,_=l*c,y=l*h,M=l*d,S=n.x,b=n.y,v=n.z;return i[0]=(1-(x+g))*S,i[1]=(u+M)*S,i[2]=(p-y)*S,i[3]=0,i[4]=(u-M)*b,i[5]=(1-(f+g))*b,i[6]=(m+_)*b,i[7]=0,i[8]=(p+y)*v,i[9]=(m-_)*v,i[10]=(1-(f+x))*v,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Bs.set(i[0],i[1],i[2]).length(),o=Bs.set(i[4],i[5],i[6]).length(),l=Bs.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Wn.copy(this);let c=1/a,h=1/o,d=1/l;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=d,Wn.elements[9]*=d,Wn.elements[10]*=d,e.setFromRotationMatrix(Wn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=Un,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-i),f=(e+t)/(e-t),u=(n+i)/(n-i),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Un)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Qs)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Un,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-i),f=-(e+t)/(e-t),u=-(n+i)/(n-i),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Un)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Qs)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Xo.prototype.isMatrix4=!0;var fe=Xo,Bs=new D,Wn=new fe,sp=new D(0,0,0),rp=new D(1,1,1),Gi=new D,Da=new D,Rn=new D,yu=new fe,Mu=new cn,Zn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],f=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return yu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mu.setFromEuler(this),this.setFromQuaternion(Mu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ap=0,bu=new D,ks=new cn,Si=new fe,Na=new D,Tr=new D,op=new D,lp=new cn,Su=new D(1,0,0),wu=new D(0,1,0),Eu=new D(0,0,1),Tu={type:"added"},cp={type:"removed"},zs={type:"childadded",child:null},Mc={type:"childremoved",child:null},bc=!0,Sc=!0,wn=class s extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new D,e=new Zn,n=new cn,i=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new fe},normalMatrix:{value:new te}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=bc,this.matrixWorldAutoUpdate=Sc,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.multiply(ks),this}rotateOnWorldAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.premultiply(ks),this}rotateX(t){return this.rotateOnAxis(Su,t)}rotateY(t){return this.rotateOnAxis(wu,t)}rotateZ(t){return this.rotateOnAxis(Eu,t)}translateOnAxis(t,e){return bu.copy(t).applyQuaternion(this.quaternion),this.position.add(bu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Su,t)}translateY(t){return this.translateOnAxis(wu,t)}translateZ(t){return this.translateOnAxis(Eu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Na.copy(t):Na.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Tr,Na,this.up):Si.lookAt(Na,Tr,this.up),this.quaternion.setFromRotationMatrix(Si),i&&(Si.extractRotation(i.matrixWorld),ks.setFromRotationMatrix(Si),this.quaternion.premultiply(ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tu),zs.child=t,this.dispatchEvent(zs),zs.child=null):Xt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cp),Mc.child=t,this.dispatchEvent(Mc),Mc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tu),zs.child=t,this.dispatchEvent(zs),zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,t,op),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,lp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),u=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sc=t}};wn.DEFAULT_UP=new D(0,1,0);var Ce=class extends wn{constructor(){super(),this.isGroup=!0,this.type="Group"}},hp={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,p=.005;c.inputState.pinching&&f>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hp)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},hs={h:0,s:0,l:0};function wc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ve.workingColorSpace){if(t=jd(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=wc(a,r,t+1/3),this.g=wc(a,r,t),this.b=wc(a,r,t-1/3)}return ve.colorSpaceToWorking(this,i),this}setStyle(t,e=an){function n(r){r!==void 0&&parseFloat(r)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){let n=Lf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}copyLinearToSRGB(t){return this.r=Js(t.r),this.g=Js(t.g),this.b=Js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return ve.workingToColorSpace(gn.copy(this),t),Math.round(ae(gn.r*255,0,255))*65536+Math.round(ae(gn.g*255,0,255))*256+Math.round(ae(gn.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(gn.copy(this),e);let n=gn.r,i=gn.g,r=gn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=an){ve.workingToColorSpace(gn.copy(this),t);let e=gn.r,n=gn.g,i=gn.b;return t!==an?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(qn),this.setHSL(qn.h+t,qn.s+e,qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qn),t.getHSL(hs),qn.s===0&&(qn.h=hs.h),hs.s===0&&(hs.h=qn.h);let n=gc(qn.h,hs.h,e),i=gc(qn.s,hs.s,e),r=gc(qn.l,hs.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new zt;zt.NAMES=Lf;var xs=class extends wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Xn=new D,wi=new D,Ec=new D,Ei=new D,Hs=new D,Gs=new D,Au=new D,Tc=new D,Ac=new D,Rc=new D,Cc=new le,Pc=new le,Ic=new le,zr=class s{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Xn.subVectors(t,e),i.cross(Xn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Xn.subVectors(i,e),wi.subVectors(n,e),Ec.subVectors(t,e);let a=Xn.dot(Xn),o=Xn.dot(wi),l=Xn.dot(Ec),c=wi.dot(wi),h=wi.dot(Ec),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-u-p,p,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ei.x),l.addScaledVector(a,Ei.y),l.addScaledVector(o,Ei.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Cc.setScalar(0),Pc.setScalar(0),Ic.setScalar(0),Cc.fromBufferAttribute(t,e),Pc.fromBufferAttribute(t,n),Ic.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Cc,r.x),a.addScaledVector(Pc,r.y),a.addScaledVector(Ic,r.z),a}static isFrontFacing(t,e,n,i){return Xn.subVectors(n,e),wi.subVectors(t,e),Xn.cross(wi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Xn.cross(wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;Hs.subVectors(i,n),Gs.subVectors(r,n),Tc.subVectors(t,n);let l=Hs.dot(Tc),c=Gs.dot(Tc);if(l<=0&&c<=0)return e.copy(n);Ac.subVectors(t,i);let h=Hs.dot(Ac),d=Gs.dot(Ac);if(h>=0&&d<=h)return e.copy(i);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Hs,a);Rc.subVectors(t,r);let u=Hs.dot(Rc),p=Gs.dot(Rc);if(p>=0&&u<=p)return e.copy(r);let x=u*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Gs,o);let m=h*p-u*d;if(m<=0&&d-h>=0&&u-p>=0)return Au.subVectors(r,i),o=(d-h)/(d-h+(u-p)),e.copy(i).addScaledVector(Au,o);let g=1/(m+x+f);return a=x*g,o=f*g,e.copy(n).addScaledVector(Hs,a).addScaledVector(Gs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},di=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Yn):Yn.fromBufferAttribute(r,a),Yn.applyMatrix4(t.matrixWorld),this.expandByPoint(Yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ua.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ua.copy(n.boundingBox)),Ua.applyMatrix4(t.matrixWorld),this.union(Ua)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Yn),Yn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ar),Fa.subVectors(this.max,Ar),Vs.subVectors(t.a,Ar),Ws.subVectors(t.b,Ar),qs.subVectors(t.c,Ar),!Lc(up,Vs,Ws,qs,Fa)))return!1;Vi.subVectors(Ws,Vs),Wi.subVectors(qs,Ws),us.subVectors(Vs,qs);let e=[0,-Vi.z,Vi.y,0,-Wi.z,Wi.y,0,-us.z,us.y,Vi.z,0,-Vi.x,Wi.z,0,-Wi.x,us.z,0,-us.x,-Vi.y,Vi.x,0,-Wi.y,Wi.x,0,-us.y,us.x,0];return Lc(e,Vs,Ws,qs,Fa)?(Oa.crossVectors(Vi,Wi),e=[Oa.x,Oa.y,Oa.z],Lc(e,Vs,Ws,qs,Fa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ti=[new D,new D,new D,new D,new D,new D,new D,new D],Yn=new D,Ua=new di,Vs=new D,Ws=new D,qs=new D,Vi=new D,Wi=new D,us=new D,Ar=new D,Fa=new D,Oa=new D,fs=new D,up=[1,0,0,0,1,0,0,0,1];function Lc(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){fs.fromArray(s,r);let o=i.x*Math.abs(fs.x)+i.y*Math.abs(fs.y)+i.z*Math.abs(fs.z),l=t.dot(fs),c=e.dot(fs),h=n.dot(fs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ke=new D,Ba=new tt,fp=0,on=class extends fi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Af,this.updateRanges=[],this.gpuType=bn,this.version=0,this._normalizationScale=t!==void 0?Sh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ba.fromBufferAttribute(this,e),Ba.applyMatrix3(t),this.setXY(e,Ba.x,Ba.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix3(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Qd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):tp(t,this.array)}};var Hr=class extends on{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Gr=class extends on{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Nt=class extends on{constructor(t,e,n){super(new Float32Array(t),e,n)}},dp=new di,Rr=new D,Dc=new D,pi=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):dp.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Rr.subVectors(t,this.center);let e=Rr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Rr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Rr.copy(t.center).add(Dc)),this.expandByPoint(Rr.copy(t.center).sub(Dc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},pp=0,Nn=new fe,Nc=new wn,Xs=new D,Cn=new di,Cr=new di,oi=new D,ka=new D,za=new D,Ae=class s extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($d(t)?Gr:Hr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,n){return Nn.makeTranslation(t,e,n),this.applyMatrix4(Nn),this}scale(t,e,n){return Nn.makeScale(t,e,n),this.applyMatrix4(Nn),this}lookAt(t){return Nc.lookAt(t),Nc.updateMatrix(),this.applyMatrix4(Nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Nt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(ka.addVectors(this.boundingBox.min,Cn.min),za.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(ka),this.boundingBox.expandByPoint(za)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Cr.setFromBufferAttribute(o),this.morphTargetsRelative?(ka.addVectors(Cn.min,Cr.min),za.addVectors(Cn.max,Cr.max),Cn.expandByPoint(ka),Cn.expandByPoint(za)):(Cn.expandByPoint(Cr.min),Cn.expandByPoint(Cr.max))}Cn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)oi.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(oi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)oi.fromBufferAttribute(o,c),l&&(Xs.fromBufferAttribute(t,c),oi.add(Xs)),i=Math.max(i,n.distanceToSquared(oi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new on(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new D,l[C]=new D;let h=new D,d=new D,f=new D,u=new tt,p=new tt,x=new tt,m=new D,g=new D;function _(C,A,L){c[C]=c[A]=c[L]=1,h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,A),f.fromBufferAttribute(n,L),u.fromBufferAttribute(r,C),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,L),d.sub(h),f.sub(h),p.sub(u),x.sub(u);let F=1/(p.x*x.y-x.x*p.y);isFinite(F)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(F),g.copy(f).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(F),o[C].add(m),o[A].add(m),o[L].add(m),l[C].add(g),l[A].add(g),l[L].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,A=y.length;C<A;++C){let L=y[C],F=L.start,P=L.count;for(let O=F,k=Math.min(t.count,F+P);O<k;O+=3)_(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let M=new D,S=new D,b=new D,v=new D;function w(C){b.fromBufferAttribute(i,C),v.copy(b);let A=o[C];M.copy(A),M.sub(b.multiplyScalar(b.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),S.crossVectors(v,A);let F=S.dot(l[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,F)}for(let C=0,A=n.count;C<A;++C)c[C]&&w(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new on(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let i=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,d=new D;if(t)for(let f=0,u=t.count;f<u;f+=3){let p=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)oi.fromBufferAttribute(t,e),oi.normalize(),t.setXYZ(e,oi.x,oi.y,oi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),u=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?u=l[x]*o.data.stride+o.offset:u=l[x]*h;for(let g=0;g<h;g++)f[p++]=c[u++]}return new on(f,h,d)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=t(f,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Uc=new D,mp=new D,gp=new te,Pn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Uc.subVectors(n,e).cross(mp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Uc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||gp.getNormalMatrix(t),i=this.coplanarPoint(Uc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},xp=0,Xi=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=pr(),this.name="",this.type="Material",this.blending=hr,this.side=kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eh,this.blendDst=fr,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lo,this.stencilZFail=lo,this.stencilZPass=lo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Pn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new tt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new tt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ai=new D,Fc=new D,Ha=new D,Ga=new D,So=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ai.copy(this.origin).addScaledVector(this.direction,e),Ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Fc.copy(t).add(e).multiplyScalar(.5),Ha.copy(e).sub(t).normalize(),Ga.copy(this.origin).sub(Fc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ha),o=Ga.dot(this.direction),l=-Ga.dot(Ha),c=Ga.lengthSq(),h=Math.abs(1-a*a),d,f,u,p;if(h>0)if(d=a*l-o,f=a*o-l,p=r*h,d>=0)if(f>=-p)if(f<=p){let x=1/h;d*=x,f*=x,u=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Fc).addScaledVector(Ha,f),u}intersectSphere(t,e){if(t.radius<0)return null;Ai.subVectors(t.center,this.origin);let n=Ai.dot(this.direction),i=Ai.dot(Ai)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ai)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,f=t.y-a.y,u=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=n.x-a.x,_=n.y-a.y,y=n.z-a.z,M=Math.abs(l),S=Math.abs(c),b=Math.abs(h),v,w,C,A,L,F,P,O,k,V,B,Y;if(M>=S&&M>=b?(C=l,F=d,k=p,Y=g,l>=0?(v=c,w=h,A=f,L=u,P=x,O=m,V=_,B=y):(v=h,w=c,A=u,L=f,P=m,O=x,V=y,B=_)):S>=b?(C=c,F=f,k=x,Y=_,c>=0?(v=h,w=l,A=u,L=d,P=m,O=p,V=y,B=g):(v=l,w=h,A=d,L=u,P=p,O=m,V=g,B=y)):(C=h,F=u,k=m,Y=y,h>=0?(v=l,w=c,A=d,L=f,P=p,O=x,V=g,B=_):(v=c,w=l,A=f,L=d,P=x,O=p,V=_,B=g)),C===0)return null;let W=v/C,j=w/C,ct=1/C,Et=A-W*F,jt=L-j*F,Z=P-W*k,xt=O-j*k,Rt=V-W*Y,Ht=B-j*Y,st=Rt*xt-Ht*Z,Gt=Et*Ht-jt*Rt,Me=Z*jt-xt*Et;if(i){if(st<0||Gt<0||Me<0)return null}else if((st<0||Gt<0||Me<0)&&(st>0||Gt>0||Me>0))return null;let Wt=st+Gt+Me;if(Wt===0)return null;let se=ct*(st*F+Gt*k+Me*Y);return(Wt>0?se<0:se>0)?null:this.at(se/Wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$n=class extends Xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ru=new fe,ds=new So,Va=new pi,Cu=new D,Wa=new D,qa=new D,Xa=new D,Pu=new D,Iu=new D,Lu=new D,Ya=new tt,Za=new tt,$a=new tt,Oc=new le,Ka=new le,Du=new D,Ja=new D,Bt=class extends wn{constructor(t=new Ae,e=new $n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ka.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Oc.fromBufferAttribute(a[c],e),o?Ka.addScaledVector(Oc,d):Ka.addScaledVector(Oc.sub(n),d))}n.add(Ka)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(r),ds.copy(t.ray).recast(t.near),!(Va.containsPoint(ds.origin)===!1&&(ds.intersectSphere(Va,Cu)===null||ds.origin.distanceToSquared(Cu)>(t.far-t.near)**2))&&(Ru.copy(r).invert(),ds.copy(t.ray).applyMatrix4(Ru),!(n.boundingBox!==null&&ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ds)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],_=Math.max(m.start,u.start),y=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let M=_,S=y;M<S;M+=3){let b=o.getX(M),v=o.getX(M+1),w=o.getX(M+2);i=ja(this,g,t,n,c,h,d,b,v,w),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let m=p,g=x;m<g;m+=3){let _=o.getX(m),y=o.getX(m+1),M=o.getX(m+2);i=ja(this,a,t,n,c,h,d,_,y,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],_=Math.max(m.start,u.start),y=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let M=_,S=y;M<S;M+=3){let b=M,v=M+1,w=M+2;i=ja(this,g,t,n,c,h,d,b,v,w),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=p,g=x;m<g;m+=3){let _=m,y=m+1,M=m+2;i=ja(this,a,t,n,c,h,d,_,y,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function vp(s,t,e,n,i,r,a,o){let l;if(t.side===un?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===kn,o),l===null)return null;Ja.copy(o),Ja.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Ja);return c<e.near||c>e.far?null:{distance:c,point:Ja.clone(),object:s}}function ja(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,Wa),s.getVertexAttribute("position",l,qa),s.getVertexAttribute("position",c,Xa);let h=vp(s,t,e,n,Wa,qa,Xa,Du);if(h){let d=new D;zr.getBarycoord(Du,Wa,qa,Xa,d),i&&(s.getVertexAttribute("uv",o,Ya),s.getVertexAttribute("uv",l,Za),s.getVertexAttribute("uv",c,$a),h.uv=new tt().addScaledVector(Ya,d.x).addScaledVector(Za,d.y).addScaledVector($a,d.z)),r&&(s.getVertexAttribute("uv1",o,Ya),s.getVertexAttribute("uv1",l,Za),s.getVertexAttribute("uv1",c,$a),h.uv1=new tt().addScaledVector(Ya,d.x).addScaledVector(Za,d.y).addScaledVector($a,d.z)),a&&(s.getVertexAttribute("normal",o,Pu),s.getVertexAttribute("normal",l,Iu),s.getVertexAttribute("normal",c,Lu),h.normal=new D().addScaledVector(Pu,d.x).addScaledVector(Iu,d.y).addScaledVector(Lu,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new D,materialIndex:0};zr.getNormal(Wa,qa,Xa,f.normal),h.face=f,h.barycoord=d}return h}var Yi=class extends Mn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=He,h=He,d,f){super(null,a,o,l,c,h,i,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var En=class extends on{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ys=new fe,Nu=new fe,Qa=[],Uu=new di,_p=new fe,Pr=new Bt,Ir=new pi,Pi=class extends Bt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new En(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,_p)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ys),Uu.copy(t.boundingBox).applyMatrix4(Ys),this.boundingBox.union(Uu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ys),Ir.copy(t.boundingSphere).applyMatrix4(Ys),this.boundingSphere.union(Ir)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Pr.geometry=this.geometry,Pr.material=this.material,Pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ir.copy(this.boundingSphere),Ir.applyMatrix4(n),t.ray.intersectsSphere(Ir)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ys),Nu.multiplyMatrices(n,Ys),Pr.matrixWorld=Nu,Pr.raycast(t,Qa);for(let a=0,o=Qa.length;a<o;a++){let l=Qa[a];l.instanceId=r,l.object=this,e.push(l)}Qa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new En(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Yi(new Float32Array(i*this.count),i,this.count,Rs,bn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ps=new pi,yp=new tt(.5,.5),to=new D,Zi=class{constructor(t=new Pn,e=new Pn,n=new Pn,i=new Pn,r=new Pn,a=new Pn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Un,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],p=r[8],x=r[9],m=r[10],g=r[11],_=r[12],y=r[13],M=r[14],S=r[15];if(i[0].setComponents(c-a,u-h,g-p,S-_).normalize(),i[1].setComponents(c+a,u+h,g+p,S+_).normalize(),i[2].setComponents(c+o,u+d,g+x,S+y).normalize(),i[3].setComponents(c-o,u-d,g-x,S-y).normalize(),n)i[4].setComponents(l,f,m,M).normalize(),i[5].setComponents(c-l,u-f,g-m,S-M).normalize();else if(i[4].setComponents(c-l,u-f,g-m,S-M).normalize(),e===Un)i[5].setComponents(c+l,u+f,g+m,S+M).normalize();else if(e===Qs)i[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(t){ps.center.set(0,0,0);let e=yp.distanceTo(t.center);return ps.radius=.7071067811865476+e,ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(to.x=i.normal.x>0?t.max.x:t.min.x,to.y=i.normal.y>0?t.max.y:t.min.y,to.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(to)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fu=new fe,wo=class s{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];Fu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Zi),n[i].setFromProjectionMatrix(Fu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Zi),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Vr=class extends Mn{constructor(t=[],e=Li,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$i=class extends Mn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ii=class extends Mn{constructor(t,e,n=ti,i,r,a,o=He,l=He,c,h=ui,d=1){if(h!==ui&&h!==xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new er(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Wr=class extends Ii{constructor(t,e=ti,n=Li,i,r,a=He,o=He,l,c=ui){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},qr=class extends Mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},On=class s extends Ae{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],f=0,u=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(d,2));function p(x,m,g,_,y,M,S,b,v,w,C){let A=M/v,L=S/w,F=M/2,P=S/2,O=b/2,k=v+1,V=w+1,B=0,Y=0,W=new D;for(let j=0;j<V;j++){let ct=j*L-P;for(let Et=0;Et<k;Et++){let jt=Et*A-F;W[x]=jt*_,W[m]=ct*y,W[g]=O,c.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[g]=b>0?1:-1,h.push(W.x,W.y,W.z),d.push(Et/v),d.push(1-j/w),B+=1}}for(let j=0;j<w;j++)for(let ct=0;ct<v;ct++){let Et=f+ct+k*j,jt=f+ct+k*(j+1),Z=f+(ct+1)+k*(j+1),xt=f+(ct+1)+k*j;l.push(Et,jt,xt),l.push(jt,Z,xt),Y+=6}o.addGroup(u,Y,C),u+=Y,f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},vs=class s extends Ae{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,f=e,u=2*d+f,p=n*2+r,x=i+1,m=new D,g=new D;for(let _=0;_<=p;_++){let y=0,M=0,S=0,b=0;if(_<=n){let C=_/n,A=C*Math.PI/2;M=-h-t*Math.cos(A),S=t*Math.sin(A),b=-t*Math.cos(A),y=C*d}else if(_<=n+r){let C=(_-n)/r;M=-h+C*e,S=t,b=0,y=d+C*f}else{let C=(_-n-r)/n,A=C*Math.PI/2;M=h+t*Math.sin(A),S=t*Math.cos(A),b=t*Math.sin(A),y=d+f+C*d}let v=Math.max(0,Math.min(1,y/u)),w=0;_===0?w=-.5/i:_===p&&(w=.5/i);for(let C=0;C<=i;C++){let A=C/i,L=A*Math.PI*2,F=Math.sin(L),P=Math.cos(L);g.x=-S*P,g.y=M,g.z=S*F,o.push(g.x,g.y,g.z),m.set(-S*P,b,S*F),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+w,v)}if(_>0){let C=(_-1)*x;for(let A=0;A<i;A++){let L=C+A,F=C+A+1,P=_*x+A,O=_*x+A+1;a.push(L,F,P),a.push(F,O,P)}}}this.setIndex(a),this.setAttribute("position",new Nt(o,3)),this.setAttribute("normal",new Nt(l,3)),this.setAttribute("uv",new Nt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ir=class s extends Ae{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new D,h=new tt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let u=n+d/e*i;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Nt(a,3)),this.setAttribute("normal",new Nt(o,3)),this.setAttribute("uv",new Nt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},en=class s extends Ae{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],f=[],u=[],p=0,x=[],m=n/2,g=0;_(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Nt(d,3)),this.setAttribute("normal",new Nt(f,3)),this.setAttribute("uv",new Nt(u,2));function _(){let M=new D,S=new D,b=0,v=(e-t)/n;for(let w=0;w<=r;w++){let C=[],A=w/r,L=A*(e-t)+t;for(let F=0;F<=i;F++){let P=F/i,O=P*l+o,k=Math.sin(O),V=Math.cos(O);S.x=L*k,S.y=-A*n+m,S.z=L*V,d.push(S.x,S.y,S.z),M.set(k,v,V).normalize(),f.push(M.x,M.y,M.z),u.push(P,1-A),C.push(p++)}x.push(C)}for(let w=0;w<i;w++)for(let C=0;C<r;C++){let A=x[C][w],L=x[C+1][w],F=x[C+1][w+1],P=x[C][w+1];(t>0||C!==0)&&(h.push(A,L,P),b+=3),(e>0||C!==r-1)&&(h.push(L,F,P),b+=3)}c.addGroup(g,b,0),g+=b}function y(M){let S=p,b=new tt,v=new D,w=0,C=M===!0?t:e,A=M===!0?1:-1;for(let F=1;F<=i;F++)d.push(0,m*A,0),f.push(0,A,0),u.push(.5,.5),p++;let L=p;for(let F=0;F<=i;F++){let O=F/i*l+o,k=Math.cos(O),V=Math.sin(O);v.x=C*V,v.y=m*A,v.z=C*k,d.push(v.x,v.y,v.z),f.push(0,A,0),b.x=k*.5+.5,b.y=V*.5*A+.5,u.push(b.x,b.y),p++}for(let F=0;F<i;F++){let P=S+F,O=L+F;M===!0?h.push(O,O+1,P):h.push(O+1,O,P),w+=3}c.addGroup(g,w,M===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},sr=class s extends en{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Eo=class s extends Ae{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Nt(r,3)),this.setAttribute("normal",new Nt(r.slice(),3)),this.setAttribute("uv",new Nt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let y=new D,M=new D,S=new D;for(let b=0;b<e.length;b+=3)u(e[b+0],y),u(e[b+1],M),u(e[b+2],S),l(y,M,S,_)}function l(_,y,M,S){let b=S+1,v=[];for(let w=0;w<=b;w++){v[w]=[];let C=_.clone().lerp(M,w/b),A=y.clone().lerp(M,w/b),L=b-w;for(let F=0;F<=L;F++)F===0&&w===b?v[w][F]=C:v[w][F]=C.clone().lerp(A,F/L)}for(let w=0;w<b;w++)for(let C=0;C<2*(b-w)-1;C++){let A=Math.floor(C/2);C%2===0?(f(v[w][A+1]),f(v[w+1][A]),f(v[w][A])):(f(v[w][A+1]),f(v[w+1][A+1]),f(v[w+1][A]))}}function c(_){let y=new D;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(_),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function h(){let _=new D;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let M=m(_)/2/Math.PI+.5,S=g(_)/Math.PI+.5;a.push(M,1-S)}p(),d()}function d(){for(let _=0;_<a.length;_+=6){let y=a[_+0],M=a[_+2],S=a[_+4],b=Math.max(y,M,S),v=Math.min(y,M,S);b>.9&&v<.1&&(y<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),S<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function u(_,y){let M=_*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function p(){let _=new D,y=new D,M=new D,S=new D,b=new tt,v=new tt,w=new tt;for(let C=0,A=0;C<r.length;C+=9,A+=6){_.set(r[C+0],r[C+1],r[C+2]),y.set(r[C+3],r[C+4],r[C+5]),M.set(r[C+6],r[C+7],r[C+8]),b.set(a[A+0],a[A+1]),v.set(a[A+2],a[A+3]),w.set(a[A+4],a[A+5]),S.copy(_).add(y).add(M).divideScalar(3);let L=m(S);x(b,A+0,_,L),x(v,A+2,y,L),x(w,A+4,M,L)}}function x(_,y,M,S){S<0&&_.x===1&&(a[y]=_.x-1),M.x===0&&M.z===0&&(a[y]=S/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var In=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Yt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],f=n[i+1]-h,u=(a-h)/f;return(i+u)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new tt:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,i=[],r=[],a=[],o=new D,l=new fe;for(let u=0;u<=t;u++){let p=u/t;i[u]=this.getTangentAt(p,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ae(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,p))}a[u].crossVectors(i[u],r[u])}if(e===!0){let u=Math.acos(ae(r[0].dot(r[t]),-1,1));u/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],u*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},rr=class extends In{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new tt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},To=class extends rr{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function wh(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,u*=h,i(a,o,f,u)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var Ou=new D,Bu=new D,Bc=new wh,kc=new wh,zc=new wh,ar=class extends In{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new D){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Bu.subVectors(i[0],i[1]).add(i[0]),c=Bu);let d=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Ou.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Ou),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Bc.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,p,x,m),kc.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,p,x,m),zc.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Bc.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),kc.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),zc.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(Bc.calc(l),kc.calc(l),zc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new D().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ku(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function Mp(s,t){let e=1-s;return e*e*t}function bp(s,t){return 2*(1-s)*s*t}function Sp(s,t){return s*s*t}function Dr(s,t,e,n){return Mp(s,t)+bp(s,e)+Sp(s,n)}function wp(s,t){let e=1-s;return e*e*e*t}function Ep(s,t){let e=1-s;return 3*e*e*s*t}function Tp(s,t){return 3*(1-s)*s*s*t}function Ap(s,t){return s*s*s*t}function Nr(s,t,e,n,i){return wp(s,t)+Ep(s,e)+Tp(s,n)+Ap(s,i)}var Xr=class extends In{constructor(t=new tt,e=new tt,n=new tt,i=new tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new tt){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Nr(t,i.x,r.x,a.x,o.x),Nr(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ao=class extends In{constructor(t=new D,e=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new D){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Nr(t,i.x,r.x,a.x,o.x),Nr(t,i.y,r.y,a.y,o.y),Nr(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Yr=class extends In{constructor(t=new tt,e=new tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ro=class extends In{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zr=class extends In{constructor(t=new tt,e=new tt,n=new tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new tt){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Dr(t,i.x,r.x,a.x),Dr(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kn=class extends In{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Dr(t,i.x,r.x,a.x),Dr(t,i.y,r.y,a.y),Dr(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$r=class extends In{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new tt){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(ku(o,l.x,c.x,h.x,d.x),ku(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new tt().fromArray(i))}return this}},Co=Object.freeze({__proto__:null,ArcCurve:To,CatmullRomCurve3:ar,CubicBezierCurve:Xr,CubicBezierCurve3:Ao,EllipseCurve:rr,LineCurve:Yr,LineCurve3:Ro,QuadraticBezierCurve:Zr,QuadraticBezierCurve3:Kn,SplineCurve:$r}),Po=class extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Co[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Co[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},_s=class extends Po{constructor(t){super(),this.type="Path",this.currentPoint=new tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Yr(this.currentPoint.clone(),new tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Zr(this.currentPoint.clone(),new tt(t,e),new tt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new Xr(this.currentPoint.clone(),new tt(t,e),new tt(n,i),new tt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new $r(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new rr(t,e,n,i,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Jn=class extends _s{constructor(t){super(t),this.uuid=pr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new _s().fromJSON(i))}return this}};function Rp(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Df(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Dp(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,d=l;for(let f=e;f<i;f+=e){let u=s[f],p=s[f+1];u<o&&(o=u),p<l&&(l=p),u>h&&(h=u),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Kr(r,a,e,o,l,c,0),a}function Df(s,t,e,n,i){let r;if(i===Wp(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=zu(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=zu(a/n|0,s[a],s[a+1],r);return r&&or(r,r.next)&&(jr(r),r=r.next),r}function ys(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(or(e,e.next)||ze(e.prev,e,e.next)===0)){if(jr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Kr(s,t,e,n,i,r,a){if(!s)return;!a&&r&&Bp(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Pp(s,n,i,r):Cp(s)){t.push(l.i,s.i,c.i),jr(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Ip(ys(s),t),Kr(s,t,e,n,i,r,2)):a===2&&Lp(s,t,e,n,i,r):Kr(ys(s),t,e,n,i,r,1);break}}}function Cp(s){let t=s.prev,e=s,n=s.next;if(ze(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,r,a),d=Math.min(o,l,c),f=Math.max(i,r,a),u=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=d&&p.y<=u&&Lr(i,o,r,l,a,c,p.x,p.y)&&ze(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Pp(s,t,e,n){let i=s.prev,r=s,a=s.next;if(ze(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,d=r.y,f=a.y,u=Math.min(o,l,c),p=Math.min(h,d,f),x=Math.max(o,l,c),m=Math.max(h,d,f),g=Xc(u,p,t,e,n),_=Xc(x,m,t,e,n),y=s.prevZ,M=s.nextZ;for(;y&&y.z>=g&&M&&M.z<=_;){if(y.x>=u&&y.x<=x&&y.y>=p&&y.y<=m&&y!==i&&y!==a&&Lr(o,h,l,d,c,f,y.x,y.y)&&ze(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=u&&M.x<=x&&M.y>=p&&M.y<=m&&M!==i&&M!==a&&Lr(o,h,l,d,c,f,M.x,M.y)&&ze(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=g;){if(y.x>=u&&y.x<=x&&y.y>=p&&y.y<=m&&y!==i&&y!==a&&Lr(o,h,l,d,c,f,y.x,y.y)&&ze(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=_;){if(M.x>=u&&M.x<=x&&M.y>=p&&M.y<=m&&M!==i&&M!==a&&Lr(o,h,l,d,c,f,M.x,M.y)&&ze(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Ip(s,t){let e=s;do{let n=e.prev,i=e.next.next;!or(n,i)&&Uf(n,e,e.next,i)&&Jr(n,i)&&Jr(i,n)&&(t.push(n.i,e.i,i.i),jr(e),jr(e.next),e=s=i),e=e.next}while(e!==s);return ys(e)}function Lp(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Hp(a,o)){let l=Ff(a,o);a=ys(a,a.next),l=ys(l,l.next),Kr(a,t,e,n,i,r,0),Kr(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Dp(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=Df(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(zp(c))}i.sort(Np);for(let r=0;r<i.length;r++)e=Up(i[r],e);return e}function Np(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Up(s,t){let e=Fp(s,t);if(!e)return t;let n=Ff(e,s);return ys(n,n.next),ys(e,e.next)}function Fp(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(or(s,e))return e;do{if(or(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Nf(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let d=Math.abs(i-e.y)/(n-e.x);Jr(e,s)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&Op(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function Op(s,t){return ze(s.prev,s,t.prev)<0&&ze(t.next,s,s.next)<0}function Bp(s,t,e,n){let i=s;do i.z===0&&(i.z=Xc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,kp(i)}function kp(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function Xc(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function zp(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Nf(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Lr(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&Nf(s,t,e,n,i,r,a,o)}function Hp(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Gp(s,t)&&(Jr(s,t)&&Jr(t,s)&&Vp(s,t)&&(ze(s.prev,s,t.prev)||ze(s,t.prev,t))||or(s,t)&&ze(s.prev,s,s.next)>0&&ze(t.prev,t,t.next)>0)}function ze(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function or(s,t){return s.x===t.x&&s.y===t.y}function Uf(s,t,e,n){let i=no(ze(s,t,e)),r=no(ze(s,t,n)),a=no(ze(e,n,s)),o=no(ze(e,n,t));return!!(i!==r&&a!==o||i===0&&eo(s,e,t)||r===0&&eo(s,n,t)||a===0&&eo(e,s,n)||o===0&&eo(e,t,n))}function eo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function no(s){return s>0?1:s<0?-1:0}function Gp(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Uf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Jr(s,t){return ze(s.prev,s,s.next)<0?ze(s,t,s.next)>=0&&ze(s,s.prev,t)>=0:ze(s,t,s.prev)<0||ze(s,s.next,t)<0}function Vp(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Ff(s,t){let e=Yc(s.i,s.x,s.y),n=Yc(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function zu(s,t,e,n){let i=Yc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function jr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Yc(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wp(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Zc=class{static triangulate(t,e,n=2){return Rp(t,e,n)}},hi=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Hu(t),Gu(n,t);let a=t.length;e.forEach(Hu);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Gu(n,e[l]);let o=Zc.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Hu(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Gu(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Qr=class s extends Ae{constructor(t=new Jn([new tt(.5,.5),new tt(-.5,.5),new tt(-.5,-.5),new tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Nt(i,3)),this.setAttribute("uv",new Nt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:qp,y,M=!1,S,b,v,w;if(g){y=g.getSpacedPoints(h),M=!0,f=!1;let Q=g.isCatmullRomCurve3?g.closed:!1;S=g.computeFrenetFrames(h,Q),b=new D,v=new D,w=new D}f||(m=0,u=0,p=0,x=0);let C=o.extractPoints(c),A=C.shape,L=C.holes;!hi.isClockWise(A)&&(A=A.reverse());for(let Q=0,ht=L.length;Q<ht;Q++){let at=L[Q];hi.isClockWise(at)&&(L[Q]=at.reverse())}function P(Q){let at=10000000000000001e-36,Ct=Q[0];for(let gt=1;gt<=Q.length;gt++){let ee=gt%Q.length,kt=Q[ee],de=kt.x-Ct.x,ge=kt.y-Ct.y,be=de*de+ge*ge,U=Math.max(Math.abs(kt.x),Math.abs(kt.y),Math.abs(Ct.x),Math.abs(Ct.y)),Ze=at*U*U;if(be<=Ze){Q.splice(ee,1),gt--;continue}Ct=kt}}P(A),L.forEach(P);let O=L.length,k=A;for(let Q=0;Q<O;Q++){let ht=L[Q];A=A.concat(ht)}function V(Q,ht,at){return ht||Xt("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ht,at)}let B=A.length;function Y(Q,ht,at){let Ct,gt,ee,kt=Q.x-ht.x,de=Q.y-ht.y,ge=at.x-Q.x,be=at.y-Q.y,U=kt*kt+de*de,Ze=kt*be-de*ge;if(Math.abs(Ze)>Number.EPSILON){let pe=Math.sqrt(U),Ie=Math.sqrt(ge*ge+be*be),ot=ht.x-de/pe,Ge=ht.y+kt/pe,qt=at.x-be/Ie,Qt=at.y+ge/Ie,R=((qt-ot)*be-(Qt-Ge)*ge)/(kt*be-de*ge);Ct=ot+kt*R-Q.x,gt=Ge+de*R-Q.y;let E=Ct*Ct+gt*gt;if(E<=2)return new tt(Ct,gt);ee=Math.sqrt(E/2)}else{let pe=!1;kt>Number.EPSILON?ge>Number.EPSILON&&(pe=!0):kt<-Number.EPSILON?ge<-Number.EPSILON&&(pe=!0):Math.sign(de)===Math.sign(be)&&(pe=!0),pe?(Ct=-de,gt=kt,ee=Math.sqrt(U)):(Ct=kt,gt=de,ee=Math.sqrt(U/2))}return new tt(Ct/ee,gt/ee)}let W=[];for(let Q=0,ht=k.length,at=ht-1,Ct=Q+1;Q<ht;Q++,at++,Ct++)at===ht&&(at=0),Ct===ht&&(Ct=0),W[Q]=Y(k[Q],k[at],k[Ct]);let j=[],ct,Et=W.concat();for(let Q=0,ht=O;Q<ht;Q++){let at=L[Q];ct=[];for(let Ct=0,gt=at.length,ee=gt-1,kt=Ct+1;Ct<gt;Ct++,ee++,kt++)ee===gt&&(ee=0),kt===gt&&(kt=0),ct[Ct]=Y(at[Ct],at[ee],at[kt]);j.push(ct),Et=Et.concat(ct)}let jt;if(m===0)jt=hi.triangulateShape(k,L);else{let Q=[],ht=[];for(let at=0;at<m;at++){let Ct=at/m,gt=u*Math.cos(Ct*Math.PI/2),ee=p*Math.sin(Ct*Math.PI/2)+x;for(let kt=0,de=k.length;kt<de;kt++){let ge=V(k[kt],W[kt],ee);Gt(ge.x,ge.y,-gt),Ct===0&&Q.push(ge)}for(let kt=0,de=O;kt<de;kt++){let ge=L[kt];ct=j[kt];let be=[];for(let U=0,Ze=ge.length;U<Ze;U++){let pe=V(ge[U],ct[U],ee);Gt(pe.x,pe.y,-gt),Ct===0&&be.push(pe)}Ct===0&&ht.push(be)}}jt=hi.triangulateShape(Q,ht)}let Z=jt.length,xt=p+x;for(let Q=0;Q<B;Q++){let ht=f?V(A[Q],Et[Q],xt):A[Q];M?(v.copy(S.normals[0]).multiplyScalar(ht.x),b.copy(S.binormals[0]).multiplyScalar(ht.y),w.copy(y[0]).add(v).add(b),Gt(w.x,w.y,w.z)):Gt(ht.x,ht.y,0)}for(let Q=1;Q<=h;Q++)for(let ht=0;ht<B;ht++){let at=f?V(A[ht],Et[ht],xt):A[ht];M?(v.copy(S.normals[Q]).multiplyScalar(at.x),b.copy(S.binormals[Q]).multiplyScalar(at.y),w.copy(y[Q]).add(v).add(b),Gt(w.x,w.y,w.z)):Gt(at.x,at.y,d/h*Q)}for(let Q=m-1;Q>=0;Q--){let ht=Q/m,at=u*Math.cos(ht*Math.PI/2),Ct=p*Math.sin(ht*Math.PI/2)+x;for(let gt=0,ee=k.length;gt<ee;gt++){let kt=V(k[gt],W[gt],Ct);Gt(kt.x,kt.y,d+at)}for(let gt=0,ee=L.length;gt<ee;gt++){let kt=L[gt];ct=j[gt];for(let de=0,ge=kt.length;de<ge;de++){let be=V(kt[de],ct[de],Ct);M?Gt(be.x,be.y+y[h-1].y,y[h-1].x+at):Gt(be.x,be.y,d+at)}}}Rt(),Ht();function Rt(){let Q=i.length/3;if(f){let ht=0,at=B*ht;for(let Ct=0;Ct<Z;Ct++){let gt=jt[Ct];Me(gt[2]+at,gt[1]+at,gt[0]+at)}ht=h+m*2,at=B*ht;for(let Ct=0;Ct<Z;Ct++){let gt=jt[Ct];Me(gt[0]+at,gt[1]+at,gt[2]+at)}}else{for(let ht=0;ht<Z;ht++){let at=jt[ht];Me(at[2],at[1],at[0])}for(let ht=0;ht<Z;ht++){let at=jt[ht];Me(at[0]+B*h,at[1]+B*h,at[2]+B*h)}}n.addGroup(Q,i.length/3-Q,0)}function Ht(){let Q=i.length/3,ht=0;st(k,ht),ht+=k.length;for(let at=0,Ct=L.length;at<Ct;at++){let gt=L[at];st(gt,ht),ht+=gt.length}n.addGroup(Q,i.length/3-Q,1)}function st(Q,ht){let at=Q.length;for(;--at>=0;){let Ct=at,gt=at-1;gt<0&&(gt=Q.length-1);for(let ee=0,kt=h+m*2;ee<kt;ee++){let de=B*ee,ge=B*(ee+1),be=ht+Ct+de,U=ht+gt+de,Ze=ht+gt+ge,pe=ht+Ct+ge;Wt(be,U,Ze,pe)}}}function Gt(Q,ht,at){l.push(Q),l.push(ht),l.push(at)}function Me(Q,ht,at){se(Q),se(ht),se(at);let Ct=i.length/3,gt=_.generateTopUV(n,i,Ct-3,Ct-2,Ct-1);_e(gt[0]),_e(gt[1]),_e(gt[2])}function Wt(Q,ht,at,Ct){se(Q),se(ht),se(Ct),se(ht),se(at),se(Ct);let gt=i.length/3,ee=_.generateSideWallUV(n,i,gt-6,gt-3,gt-2,gt-1);_e(ee[0]),_e(ee[1]),_e(ee[3]),_e(ee[1]),_e(ee[2]),_e(ee[3])}function se(Q){i.push(l[Q*3+0]),i.push(l[Q*3+1]),i.push(l[Q*3+2])}function _e(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Xp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Co[i.type]().fromJSON(i)),new s(n,t.options)}},qp={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new tt(r,a),new tt(o,l),new tt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],f=t[i*3],u=t[i*3+1],p=t[i*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new tt(a,1-l),new tt(c,1-d),new tt(f,1-p),new tt(x,1-g)]:[new tt(o,1-l),new tt(h,1-d),new tt(u,1-p),new tt(m,1-g)]}};function Xp(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var jn=class s extends Eo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Tn=class s extends Ae{constructor(t=[new tt(0,-.5),new tt(.5,0),new tt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ae(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new D,f=new tt,u=new D,p=new D,x=new D,m=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,u.x=g*1,u.y=-m,u.z=g*0,x.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,u.x=g*1,u.y=-m,u.z=g*0,p.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),l.push(u.x,u.y,u.z),x.copy(p)}for(let _=0;_<=e;_++){let y=n+_*h*i,M=Math.sin(y),S=Math.cos(y);for(let b=0;b<=t.length-1;b++){d.x=t[b].x*M,d.y=t[b].y,d.z=t[b].x*S,a.push(d.x,d.y,d.z),f.x=_/e,f.y=b/(t.length-1),o.push(f.x,f.y);let v=l[3*b+0]*M,w=l[3*b+1],C=l[3*b+0]*S;c.push(v,w,C)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){let M=y+_*t.length,S=M,b=M+t.length,v=M+t.length+1,w=M+1;r.push(S,b,w),r.push(v,w,b)}this.setIndex(r),this.setAttribute("position",new Nt(a,3)),this.setAttribute("uv",new Nt(o,2)),this.setAttribute("normal",new Nt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var hn=class s extends Ae{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=t/o,f=e/l,u=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let _=g*f-a;for(let y=0;y<c;y++){let M=y*d-r;p.push(M,-_,0),x.push(0,0,1),m.push(y/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let y=_+c*g,M=_+c*(g+1),S=_+1+c*(g+1),b=_+1+c*g;u.push(y,M,b),u.push(M,S,b)}this.setIndex(u),this.setAttribute("position",new Nt(p,3)),this.setAttribute("normal",new Nt(x,3)),this.setAttribute("uv",new Nt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ms=class s extends Ae{constructor(t=new Jn([new tt(0,.5),new tt(-.5,-.5),new tt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Nt(i,3)),this.setAttribute("normal",new Nt(r,3)),this.setAttribute("uv",new Nt(a,2));function c(h){let d=i.length/3,f=h.extractPoints(e),u=f.shape,p=f.holes;hi.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,g=p.length;m<g;m++){let _=p[m];hi.isClockWise(_)===!0&&(p[m]=_.reverse())}let x=hi.triangulateShape(u,p);for(let m=0,g=p.length;m<g;m++){let _=p[m];u=u.concat(_)}for(let m=0,g=u.length;m<g;m++){let _=u[m];i.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let m=0,g=x.length;m<g;m++){let _=x[m],y=_[0]+d,M=_[1]+d,S=_[2]+d;n.push(y,M,S),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Yp(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let a=e[t.shapes[i]];n.push(a)}return new s(n,t.curveSegments)}};function Yp(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var De=class s extends Ae{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new D,f=new D,u=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let _=[],y=g/n,M=a+y*o,S=t*Math.cos(M),b=Math.sqrt(t*t-S*S),v=0;g===0&&a===0?v=.5/e:g===n&&l===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){let C=w/e,A=i+C*r;d.x=-b*Math.cos(A),d.y=S,d.z=b*Math.sin(A),p.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),m.push(C+v,1-y),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let y=h[g][_+1],M=h[g][_],S=h[g+1][_],b=h[g+1][_+1];(g!==0||a>0)&&u.push(y,M,b),(g!==n-1||l<Math.PI)&&u.push(M,S,b)}this.setIndex(u),this.setAttribute("position",new Nt(p,3)),this.setAttribute("normal",new Nt(x,3)),this.setAttribute("uv",new Nt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Xe=class s extends Ae{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],d=[],f=new D,u=new D,p=new D;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let g=0;g<=i;g++){let _=g/i*r;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),c.push(u.x,u.y,u.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),p.subVectors(u,f).normalize(),h.push(p.x,p.y,p.z),d.push(g/i),d.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let g=(i+1)*x+m-1,_=(i+1)*(x-1)+m-1,y=(i+1)*(x-1)+m,M=(i+1)*x+m;l.push(g,_,M),l.push(_,y,M)}this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var mi=class s extends Ae{constructor(t=new Kn(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new tt,h=new D,d=[],f=[],u=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Nt(d,3)),this.setAttribute("normal",new Nt(f,3)),this.setAttribute("uv",new Nt(u,2));function x(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),_(),g()}function m(y){h=t.getPointAt(y/e,h);let M=a.normals[y],S=a.binormals[y];for(let b=0;b<=i;b++){let v=b/i*Math.PI*2,w=Math.sin(v),C=-Math.cos(v);l.x=C*M.x+w*S.x,l.y=C*M.y+w*S.y,l.z=C*M.z+w*S.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function g(){for(let y=1;y<=e;y++)for(let M=1;M<=i;M++){let S=(i+1)*(y-1)+(M-1),b=(i+1)*y+(M-1),v=(i+1)*y+M,w=(i+1)*(y-1)+M;p.push(S,b,w),p.push(b,v,w)}}function _(){for(let y=0;y<=e;y++)for(let M=0;M<=i;M++)c.x=y/e,c.y=M/i,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Co[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ps(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Vu(i))i.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Vu(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function vn(s){let t={};for(let e=0;e<s.length;e++){let n=Ps(s[e]);for(let i in n)t[i]=n[i]}return t}function Vu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Zp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Eh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var Of={clone:Ps,merge:vn},$p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,We=class extends Xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$p,this.fragmentShader=Kp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ps(t.uniforms),this.uniformsGroups=Zp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new zt().setHex(i.value);break;case"v2":this.uniforms[n].value=new tt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new D().fromArray(i.value);break;case"v4":this.uniforms[n].value=new le().fromArray(i.value);break;case"m3":this.uniforms[n].value=new te().fromArray(i.value);break;case"m4":this.uniforms[n].value=new fe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Io=class extends We{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Qn=class extends Xi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pl,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Bn=class extends Qn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new tt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ae(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Fn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Fn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Lo=class extends Xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_f,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Do=class extends Xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Zs(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function io(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Ki=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},No=class extends Ki{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vc,endingEnd:Vc}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Wc:r=t,o=2*e-n;break;case qc:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wc:a=t,l=2*n-e;break;case qc:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,p=(n-e)/(i-e),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,_=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,y=(-1-u)*m+(1.5+u)*x+.5*p,M=u*m-u*x;for(let S=0;S!==o;++S)r[S]=g*a[h+S]+_*a[c+S]+y*a[l+S]+M*a[d+S];return r}},Uo=class extends Ki{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),d=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*h;return r}},Fo=class extends Ki{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Oo=class extends Ki{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(i-e),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let f=o*2,u=t-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=u*f+p*2,_=d[g],y=d[g+1],M=t*f+p*2,S=h[M],b=h[M+1],v=jp(n,e,_,S,i);r[p]=Bf(v,x,y,b,m)}return r}};function Bf(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function Jp(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function jp(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=Bf(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=Jp(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ln=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Zs(e,this.TimeBufferType),this.values=Zs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Zs(t.times,Array),values:Zs(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),io(t.settings)&&(n.settings={inTangents:Zs(t.settings.inTangents,Array),outTangents:Zs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new No(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Oo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ur:e=this.InterpolantFactoryMethodDiscrete;break;case vo:e=this.InterpolantFactoryMethodLinear;break;case oo:e=this.InterpolantFactoryMethodSmooth;break;case Gc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Yt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ur;case this.InterpolantFactoryMethodLinear:return vo;case this.InterpolantFactoryMethodSmooth:return oo;case this.InterpolantFactoryMethodBezier:return Gc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;io(this.settings)&&(Wu(this.settings.inTangents,t),Wu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;io(this.settings)&&(qu(this.settings.inTangents,t),qu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Xt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Xt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Xt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Xt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Jd(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Xt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===oo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let d=o*n,f=d-n,u=d+n;for(let p=0;p!==n;++p){let x=e[d+p];if(x!==e[f+p]||x!==e[u+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,f=a*n;for(let u=0;u!==n;++u)e[f+u]=e[d+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,io(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Wu(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function qu(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=vo;var Ji=class extends Ln{constructor(t,e,n){super(t,e,n)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Ur;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends Ln{constructor(t,e,n,i){super(t,e,n,i)}};Bo.prototype.ValueTypeName="color";var ko=class extends Ln{constructor(t,e,n,i){super(t,e,n,i)}};ko.prototype.ValueTypeName="number";var zo=class extends Ki{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)cn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ta=class extends Ln{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new zo(this.times,this.values,this.getValueSize(),t)}};ta.prototype.ValueTypeName="quaternion";ta.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends Ln{constructor(t,e,n){super(t,e,n)}};ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Ur;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends Ln{constructor(t,e,n,i){super(t,e,n,i)}};Ho.prototype.ValueTypeName="vector";var Go=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],p=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kf=new Go,Vo=class{constructor(t){this.manager=t!==void 0?t:kf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Vo.DEFAULT_MATERIAL_NAME="__DEFAULT";var ea=class extends wn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},na=class extends ea{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Hc=new fe,Xu=new D,Yu=new D,Wo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.mapType=An,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zi,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Xu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xu),Yu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Hc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Hc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===Qs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Hc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},so=new D,ro=new cn,li=new D,ia=class extends wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(so,ro,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(so,ro,li.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(so,ro,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(so,ro,li.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},qi=new D,Zu=new tt,$u=new tt,xn=class extends ia{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_o*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(mc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _o*2*Math.atan(Math.tan(mc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qi.x,qi.y).multiplyScalar(-t/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qi.x,qi.y).multiplyScalar(-t/qi.z)}getViewSize(t,e){return this.getViewBounds(t,Zu,$u),e.subVectors($u,Zu)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(mc*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var bs=class extends ia{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},$c=class extends Wo{constructor(){super(new bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sa=class extends ea{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.target=new wn,this.shadow=new $c}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var gi=class extends Ae{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var $s=-90,Ks=1,lr=class extends wn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new xn($s,Ks,t,e);i.layers=this.layers,this.add(i);let r=new xn($s,Ks,t,e);r.layers=this.layers,this.add(r);let a=new xn($s,Ks,t,e);a.layers=this.layers,this.add(a);let o=new xn($s,Ks,t,e);o.layers=this.layers,this.add(o);let l=new xn($s,Ks,t,e);l.layers=this.layers,this.add(l);let c=new xn($s,Ks,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Un)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},qo=class extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Th="\\[\\]\\.:\\/",Qp=new RegExp("["+Th+"]","g"),Ah="[^"+Th+"]",tm="[^"+Th.replace("\\.","")+"]",em=/((?:WC+[\/:])*)/.source.replace("WC",Ah),nm=/(WCOD+)?/.source.replace("WCOD",tm),im=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ah),sm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ah),rm=new RegExp("^"+em+nm+im+sm+"$"),am=["material","materials","bones","map"],ao=["__proto__","constructor","prototype"],Kc=class{constructor(t,e,n){let i=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Qp,"")}static parseTrackName(t){let e=rm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);am.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ao.includes(n)||ao.includes(e.objectIndex)||ao.includes(i)||ao.includes(r)){Xt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;Xt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Xt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=Kc;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var P_=new Float32Array(1);var Dh=class Dh{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Dh.prototype.isMatrix2=!0;var Jc=Dh;var Ri=om();function om(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function lm(s){Math.abs(s)>65504&&Yt("DataUtils.toHalfFloat(): Value out of range."),s=ae(s,-65504,65504),Ri.floatView[0]=s;let t=Ri.uint32View[0],e=t>>23&511;return Ri.baseTable[e]+((t&8388607)>>Ri.shiftTable[e])}function cm(s){let t=s>>10;return Ri.uint32View[0]=Ri.mantissaTable[Ri.offsetTable[t]+(s&1023)]+Ri.exponentTable[t],Ri.floatView[0]}var ra=class{static toHalfFloat(t){return lm(t)}static fromHalfFloat(t){return cm(t)}};function Rh(s,t,e,n){let i=hm(n);switch(e){case gh:return s*t;case Rs:return s*t/i.components*i.byteLength;case Jo:return s*t/i.components*i.byteLength;case ts:return s*t*2/i.components*i.byteLength;case jo:return s*t*2/i.components*i.byteLength;case xh:return s*t*3/i.components*i.byteLength;case ei:return s*t*4/i.components*i.byteLength;case Qo:return s*t*4/i.components*i.byteLength;case ha:case ua:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case fa:case da:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case el:case il:return Math.max(s,16)*Math.max(t,8)/4;case tl:case nl:return Math.max(s,8)*Math.max(t,8)/2;case sl:case rl:case ol:case ll:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case al:case pa:case cl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case hl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ul:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case fl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case dl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case pl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ml:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case gl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case xl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case vl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case _l:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case yl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ml:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case bl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Sl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case wl:case El:case Tl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Al:case Rl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ma:case Cl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hm(s){switch(s){case An:case fh:return{byteLength:1,components:1};case dr:case dh:case fn:return{byteLength:2,components:1};case $o:case Ko:return{byteLength:2,components:4};case ti:case Zo:case bn:return{byteLength:4,components:1};case ph:case mh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function od(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function fm(s){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,f=h.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let d=c.array,f=c.updateRanges;if(s.bindBuffer(h,l),f.length===0)s.bufferSubData(h,0,d);else{f.sort(i);let u=0;for(let p=1;p<f.length;p++){let x=f[u],m=f[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++u,f[u]=m)}f.length=u+1;for(let p=0,x=f.length;p<x;p++){let m=f[p];s.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pm=`#ifdef USE_ALPHAHASH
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
#endif`,mm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_m=`#ifdef USE_AOMAP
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
#endif`,ym=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mm=`#ifdef USE_BATCHING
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
#endif`,bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Em=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tm=`#ifdef USE_IRIDESCENCE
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
#endif`,Am=`#ifdef USE_BUMPMAP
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
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Fm=`#define PI 3.141592653589793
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
} // validated`,Om=`vec3 transformedNormal = objectNormal;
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
#endif`,Bm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,km=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wm=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zm=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qm=`#ifdef USE_GRADIENTMAP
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
}`,t0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,s0=`#ifdef USE_ANISOTROPY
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
#endif`,r0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c0=`PhysicalMaterial material;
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
#endif`,h0=`uniform sampler2D dfgLUT;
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
}`,u0=`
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
#endif`,f0=`#if defined( RE_IndirectDiffuse )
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
#endif`,d0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,m0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b0=`#if defined( USE_POINTS_UV )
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
#endif`,S0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T0=`#if defined( USE_MORPHCOLORS )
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
#endif`,A0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R0=`#ifdef USE_MORPHTARGETS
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
#endif`,C0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,I0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,L0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,U0=`#ifdef USE_NORMALMAP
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
#endif`,F0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J0=`float getShadowMask() {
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
}`,j0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q0=`#ifdef USE_SKINNING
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
#endif`,tg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,eg=`#ifdef USE_SKINNING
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
#endif`,ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ag=`#ifdef USE_TRANSMISSION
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
#endif`,og=`#ifdef USE_TRANSMISSION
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dg=`uniform sampler2D t2D;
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`uniform float backgroundBlurriness;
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`#include <common>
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
}`,_g=`#if DEPTH_PACKING == 3200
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
}`,yg=`#define DISTANCE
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
}`,Mg=`#define DISTANCE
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
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wg=`uniform float scale;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Tg=`#include <common>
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Rg=`#define LAMBERT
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
}`,Cg=`#define LAMBERT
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
}`,Pg=`#define MATCAP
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
}`,Ig=`#define MATCAP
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
}`,Lg=`#define NORMAL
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
}`,Dg=`#define NORMAL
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
}`,Ng=`#define PHONG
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
}`,Ug=`#define PHONG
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
}`,Fg=`#define STANDARD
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
}`,Og=`#define STANDARD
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
}`,Bg=`#define TOON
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
}`,kg=`#define TOON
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
}`,zg=`uniform float size;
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
}`,Hg=`uniform vec3 diffuse;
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
}`,Gg=`#include <common>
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
}`,Vg=`uniform vec3 color;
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
}`,Wg=`uniform float rotation;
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
}`,qg=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:dm,alphahash_pars_fragment:pm,alphamap_fragment:mm,alphamap_pars_fragment:gm,alphatest_fragment:xm,alphatest_pars_fragment:vm,aomap_fragment:_m,aomap_pars_fragment:ym,batching_pars_vertex:Mm,batching_vertex:bm,begin_vertex:Sm,beginnormal_vertex:wm,bsdfs:Em,iridescence_fragment:Tm,bumpmap_pars_fragment:Am,clipping_planes_fragment:Rm,clipping_planes_pars_fragment:Cm,clipping_planes_pars_vertex:Pm,clipping_planes_vertex:Im,color_fragment:Lm,color_pars_fragment:Dm,color_pars_vertex:Nm,color_vertex:Um,common:Fm,defaultnormal_vertex:Om,displacementmap_pars_vertex:Bm,displacementmap_vertex:km,emissivemap_fragment:zm,emissivemap_pars_fragment:Hm,colorspace_fragment:Gm,colorspace_pars_fragment:Vm,envmap_fragment:Wm,envmap_common_pars_fragment:qm,envmap_pars_fragment:Xm,envmap_pars_vertex:Ym,envmap_physical_pars_fragment:s0,envmap_vertex:Zm,fog_vertex:$m,fog_pars_vertex:Km,fog_fragment:Jm,fog_pars_fragment:jm,gradientmap_pars_fragment:Qm,lightmap_pars_fragment:t0,lights_lambert_fragment:e0,lights_lambert_pars_fragment:n0,lights_pars_begin:i0,lights_toon_fragment:r0,lights_toon_pars_fragment:a0,lights_phong_fragment:o0,lights_phong_pars_fragment:l0,lights_physical_fragment:c0,lights_physical_pars_fragment:h0,lights_fragment_begin:u0,lights_fragment_maps:f0,lights_fragment_end:d0,lightprobes_pars_fragment:p0,logdepthbuf_fragment:m0,logdepthbuf_pars_fragment:g0,logdepthbuf_pars_vertex:x0,logdepthbuf_vertex:v0,map_fragment:_0,map_pars_fragment:y0,map_particle_fragment:M0,map_particle_pars_fragment:b0,metalnessmap_fragment:S0,metalnessmap_pars_fragment:w0,morphinstance_vertex:E0,morphcolor_vertex:T0,morphnormal_vertex:A0,morphtarget_pars_vertex:R0,morphtarget_vertex:C0,normal_fragment_begin:P0,normal_fragment_maps:I0,normal_pars_fragment:L0,normal_pars_vertex:D0,normal_vertex:N0,normalmap_pars_fragment:U0,clearcoat_normal_fragment_begin:F0,clearcoat_normal_fragment_maps:O0,clearcoat_pars_fragment:B0,iridescence_pars_fragment:k0,opaque_fragment:z0,packing:H0,premultiplied_alpha_fragment:G0,project_vertex:V0,dithering_fragment:W0,dithering_pars_fragment:q0,roughnessmap_fragment:X0,roughnessmap_pars_fragment:Y0,shadowmap_pars_fragment:Z0,shadowmap_pars_vertex:$0,shadowmap_vertex:K0,shadowmask_pars_fragment:J0,skinbase_vertex:j0,skinning_pars_vertex:Q0,skinning_vertex:tg,skinnormal_vertex:eg,specularmap_fragment:ng,specularmap_pars_fragment:ig,tonemapping_fragment:sg,tonemapping_pars_fragment:rg,transmission_fragment:ag,transmission_pars_fragment:og,uv_pars_fragment:lg,uv_pars_vertex:cg,uv_vertex:hg,worldpos_vertex:ug,background_vert:fg,background_frag:dg,backgroundCube_vert:pg,backgroundCube_frag:mg,cube_vert:gg,cube_frag:xg,depth_vert:vg,depth_frag:_g,distance_vert:yg,distance_frag:Mg,equirect_vert:bg,equirect_frag:Sg,linedashed_vert:wg,linedashed_frag:Eg,meshbasic_vert:Tg,meshbasic_frag:Ag,meshlambert_vert:Rg,meshlambert_frag:Cg,meshmatcap_vert:Pg,meshmatcap_frag:Ig,meshnormal_vert:Lg,meshnormal_frag:Dg,meshphong_vert:Ng,meshphong_frag:Ug,meshphysical_vert:Fg,meshphysical_frag:Og,meshtoon_vert:Bg,meshtoon_frag:kg,points_vert:zg,points_frag:Hg,shadow_vert:Gg,shadow_frag:Vg,sprite_vert:Wg,sprite_frag:qg},va=class extends tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Vr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new On(5,5,5),r=new We({name:"CubemapFromEquirect",uniforms:Ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:ws});r.uniforms.tEquirect.value=e;let a=new Bt(i,r),o=e.minFilter;return e.minFilter===Ts&&(e.minFilter=Je),new lr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Nl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new lr(1,10,null),this._boxMesh=new Bt(new On(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Li||t.mapping===Qi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ul(s,t,e){return new va(s,{minFilter:Ts,generateMipmaps:t,type:fn,colorSpace:gs,depthBuffer:e})}function xr(s,t,e){return new We({name:s,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:un,blending:ws,depthTest:!1,depthWrite:!1})}function zf(s){return xr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hf(s){return xr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Xg=256,Gf=256,Yg=512,Fh=class{constructor(t){this._cubeMapGenerator=new Nl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Il(6/r),16),Xg),o=Math.min(2*a,Gf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ul(a,!1,!1),n.texture.minFilter=Je);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Zg());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Li||t.mapping===Qi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Il(i),Gf),Yg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ul(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Zg(){return xr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var St={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},_i={basic:{uniforms:vn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:vn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new zt(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:vn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:vn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:vn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new zt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:vn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:vn([St.points,St.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:vn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:vn([St.common,St.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:vn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:vn([St.sprite,St.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:vn([St.common,St.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:vn([St.lights,St.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};_i.physical={uniforms:vn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var Ll={r:0,b:0,g:0},$g=new fe,ld=new te;ld.set(-1,0,0,0,1,0,0,0,1);function Kg(s,t,e,n,i,r){let a=new zt(0),o=i===!0?0:1,l,c,h=null,d=0,f=null,u=new WeakMap,p=null;function x(S){let b=S.isScene===!0?S.background:null;if(b&&b.isTexture){let v=b.mapping;(v===Li||v===Qi||v===la||v===ca)&&S.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(S):b=t.get(b)}return b}function m(S){let b=S.background,v=u.get(S);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},u.set(S,v));let w=S.backgroundBlurriness;if(v.texture!==b||v.version!==b.pmremVersion||v.blurriness!==w){let C=b.image;if(!(C&&(b.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new Fh(s)),v.renderTarget=p.fromTexture(b,w,v.renderTarget),v.texture!==b&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),b.addEventListener("dispose",v.onTextureDispose),v.texture=b),v.version=b.pmremVersion,v.blurriness=w}return v.renderTarget.texture}function g(S){let b=!1,v=x(S);v===null?y(a,o):v&&v.isColor&&(y(v,1),b=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(S,b){let v=x(b);v&&v.isCubeTexture?(c===void 0&&(c=new Bt(new On(1,1,1),new We({name:"BackgroundCubeMaterial",uniforms:Ps(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4($g.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ld),c.material.toneMapped=ve.getTransfer(v.colorSpace)!==Te,(h!==v||d!==v.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,f=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Bt(new hn(2,2),new We({name:"BackgroundMaterial",uniforms:Ps(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ve.getTransfer(v.colorSpace)!==Te,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,f=s.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function y(S,b){S.getRGB(Ll,Eh(s)),e.buffers.color.setClear(Ll.r,Ll.g,Ll.b,b,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(S,b=1){a.set(S),o=b,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,y(a,o)},render:g,addToRenderList:_,dispose:M}}function Jg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(L,F,P,O,k){let V=!1,B=d(L,O,P,F);r!==B&&(r=B,c(r.object)),V=u(L,O,P,k),V&&p(L,O,P,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,M(L,F,P,O),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return s.createVertexArray()}function c(L){return s.bindVertexArray(L)}function h(L){return s.deleteVertexArray(L)}function d(L,F,P,O){let k=O.wireframe===!0,V=n[F.id];V===void 0&&(V={},n[F.id]=V);let B=L.isInstancedMesh===!0?L.id:0,Y=V[B];Y===void 0&&(Y={},V[B]=Y);let W=Y[P.id];W===void 0&&(W={},Y[P.id]=W);let j=W[k];return j===void 0&&(j=f(l()),W[k]=j),j}function f(L){let F=[],P=[],O=[];for(let k=0;k<e;k++)F[k]=0,P[k]=0,O[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:P,attributeDivisors:O,object:L,attributes:{},index:null}}function u(L,F,P,O){let k=r.attributes,V=F.attributes,B=0,Y=P.getAttributes();for(let W in Y)if(Y[W].location>=0){let ct=k[W],Et=V[W];if(Et===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(Et=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(Et=L.instanceColor)),ct===void 0||ct.attribute!==Et||Et&&ct.data!==Et.data)return!0;B++}return r.attributesNum!==B||r.index!==O}function p(L,F,P,O){let k={},V=F.attributes,B=0,Y=P.getAttributes();for(let W in Y)if(Y[W].location>=0){let ct=V[W];ct===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(ct=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(ct=L.instanceColor));let Et={};Et.attribute=ct,ct&&ct.data&&(Et.data=ct.data),k[W]=Et,B++}r.attributes=k,r.attributesNum=B,r.index=O}function x(){let L=r.newAttributes;for(let F=0,P=L.length;F<P;F++)L[F]=0}function m(L){g(L,0)}function g(L,F){let P=r.newAttributes,O=r.enabledAttributes,k=r.attributeDivisors;P[L]=1,O[L]===0&&(s.enableVertexAttribArray(L),O[L]=1),k[L]!==F&&(s.vertexAttribDivisor(L,F),k[L]=F)}function _(){let L=r.newAttributes,F=r.enabledAttributes;for(let P=0,O=F.length;P<O;P++)F[P]!==L[P]&&(s.disableVertexAttribArray(P),F[P]=0)}function y(L,F,P,O,k,V,B){B===!0?s.vertexAttribIPointer(L,F,P,k,V):s.vertexAttribPointer(L,F,P,O,k,V)}function M(L,F,P,O){x();let k=O.attributes,V=P.getAttributes(),B=F.defaultAttributeValues;for(let Y in V){let W=V[Y];if(W.location>=0){let j=k[Y];if(j===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(j=L.instanceColor)),j!==void 0){let ct=j.normalized,Et=j.itemSize,jt=t.get(j);if(jt===void 0)continue;let Z=jt.buffer,xt=jt.type,Rt=jt.bytesPerElement,Ht=xt===s.INT||xt===s.UNSIGNED_INT||j.gpuType===Zo;if(j.isInterleavedBufferAttribute){let st=j.data,Gt=st.isInterleavedBuffer===!0?st.stride:st.itemSize,Me=j.offset;if(st.isInstancedInterleavedBuffer||st.isInstancedBufferAttribute){for(let Wt=0;Wt<W.locationSize;Wt++)g(W.location+Wt,st.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Wt=0;Wt<W.locationSize;Wt++)m(W.location+Wt);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let Wt=0;Wt<W.locationSize;Wt++)y(W.location+Wt,Et/W.locationSize,xt,ct,Gt*Rt,(Me+Et/W.locationSize*Wt)*Rt,Ht)}else{if(j.isInstancedBufferAttribute){for(let st=0;st<W.locationSize;st++)g(W.location+st,j.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let st=0;st<W.locationSize;st++)m(W.location+st);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let st=0;st<W.locationSize;st++)y(W.location+st,Et/W.locationSize,xt,ct,Et*Rt,Et/W.locationSize*st*Rt,Ht)}}else if(B!==void 0){let ct=B[Y];if(ct!==void 0)switch(ct.length){case 2:s.vertexAttrib2fv(W.location,ct);break;case 3:s.vertexAttrib3fv(W.location,ct);break;case 4:s.vertexAttrib4fv(W.location,ct);break;default:s.vertexAttrib1fv(W.location,ct)}}}}_()}function S(){C();for(let L in n){let F=n[L];for(let P in F){let O=F[P];for(let k in O){let V=O[k];for(let B in V)h(V[B].object),delete V[B];delete O[k]}}delete n[L]}}function b(L){if(n[L.id]===void 0)return;let F=n[L.id];for(let P in F){let O=F[P];for(let k in O){let V=O[k];for(let B in V)h(V[B].object),delete V[B];delete O[k]}}delete n[L.id]}function v(L){for(let F in n){let P=n[F];for(let O in P){let k=P[O];if(k[L.id]===void 0)continue;let V=k[L.id];for(let B in V)h(V[B].object),delete V[B];delete k[L.id]}}}function w(L){for(let F in n){let P=n[F],O=L.isInstancedMesh===!0?L.id:0,k=P[O];if(k!==void 0){for(let V in k){let B=k[V];for(let Y in B)h(B[Y].object),delete B[Y];delete k[V]}delete P[O],Object.keys(P).length===0&&delete n[F]}}}function C(){A(),a=!0,r!==i&&(r=i,c(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function jg(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Qg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(v){return!(v!==ei&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let w=v===fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==An&&v!==bn&&!w&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Yt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:M,maxSamples:S,samples:b}}function tx(s){let t=this,e=null,n=0,i=!1,r=!1,a=new Pn,o=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||n!==0||i;return i=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=s.get(d);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,y=_*4,M=g.clippingState||null;l.value=M,M=h(p,f,y,u);for(let S=0;S!==y;++S)M[S]=e[S];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,u,p){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=u+x*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,M=u;y!==x;++y,M+=4)a.copy(d[y]).applyMatrix4(_,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Vf=256,ex=3,nx=20,cd=256,hd=16,ix=3,sx=new D,rx=new zt,gr=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Nl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=sx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(rx));let m=new lr(n,i,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Vf,Il(t))}_fromTexture(t,e){t.mapping===Li||t.mapping===Qi?this._setSize(t.image.length===0?Vf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ul(t,!1,!1),n=Math.log2(t)-ex;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ul(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ax(),this._integrationMaterial=ox());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/hd);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-ix)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(cd*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=lx());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function ax(){return xr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cd}u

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
	`)}function ox(){return xr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hd}},`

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
	`)}function lx(){return xr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nx}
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
	`)}function cx(s){let t=new WeakMap,e=new WeakMap,n=null;function i(f,u=!1){return f==null?null:u?a(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===la||u===ca)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new va(p.height);return x.fromEquirectangularTexture(s,f),t.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,p=u===la||u===ca,x=u===Li||u===Qi;if(p||x){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new gr(s)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let _=f.image;return p&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new gr(s)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,u){return u===la?f.mapping=Li:u===ca&&(f.mapping=Qi),f}function l(f){let u=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&u++;return u===p}function c(f){let u=f.target;u.removeEventListener("dispose",c);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function hx(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Fn("WebGLRenderer: "+n+" extension not supported."),i}}}function ux(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],s.ARRAY_BUFFER)}function d(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=x!==null?x.count:m.count-1,y=m.count>=65535?Gr:Hr,M=new y(Math.ceil(_/3)*6,1),S=M.array;if(x!==null){let v=x.array;g=x.version;for(let w=0,C=0;w<_;w+=3){let A=v[w+0],L=v[w+1],F=v[w+2];S[C++]=A,S[C++]=L,S[C++]=L,S[C++]=F,S[C++]=F,S[C++]=A}}else{g=m.version;for(let v=0,w=0;v<_;v+=3){let C=v+0,A=v+1,L=v+2;S[w++]=C,S[w++]=A,S[w++]=A,S[w++]=L,S[w++]=L,S[w++]=C}}M.version=g;let b=r.get(p);b&&t.remove(b),r.set(p,M)}function f(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&d(p)}else d(p);return r.get(p)}function u(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function fx(s,t,e){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,u){u!==0&&(s.drawElementsInstanced(n,f,r,d*a,u),e.update(f,n,u))}function h(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,u);let x=0;for(let m=0;m<u;m++)x+=f[m];e.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function dx(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Xt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function px(s,t,e){let n=new WeakMap,i=new le;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==d){let C=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;u===!0&&(y=1),p===!0&&(y=2),x===!0&&(y=3);let M=o.attributes.position.count*y,S=1;M>t.maxTextureSize&&(S=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*S*4*d),v=new Br(b,M,S,d);v.type=bn,v.needsUpdate=!0;let w=y*4;for(let A=0;A<d;A++){let L=m[A],F=g[A],P=_[A],O=M*S*4*A;for(let k=0;k<L.count;k++){let V=k*w;u===!0&&(i.fromBufferAttribute(L,k),b[O+V+0]=i.x,b[O+V+1]=i.y,b[O+V+2]=i.z,b[O+V+3]=0),p===!0&&(i.fromBufferAttribute(F,k),b[O+V+4]=i.x,b[O+V+5]=i.y,b[O+V+6]=i.z,b[O+V+7]=0),x===!0&&(i.fromBufferAttribute(P,k),b[O+V+8]=i.x,b[O+V+9]=i.y,b[O+V+10]=i.z,b[O+V+11]=P.itemSize===4?i.w:1)}}f={count:d,texture:v,size:new tt(M,S)},n.set(o,f),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let p=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function mx(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var gx={[ih]:"LINEAR_TONE_MAPPING",[sh]:"REINHARD_TONE_MAPPING",[rh]:"CINEON_TONE_MAPPING",[ah]:"ACES_FILMIC_TONE_MAPPING",[lh]:"AGX_TONE_MAPPING",[ch]:"NEUTRAL_TONE_MAPPING",[oh]:"CUSTOM_TONE_MAPPING"};function xx(s,t,e,n,i,r){let a=new tn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ae;h.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Nt([0,2,0,0,2,0],2));let d=new Io({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Bt(h,d),u=new bs(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,_=null,y=[],M=!1,S=performance.now();this.setSize=function(b,v){a.setSize(b,v),o!==null&&o.setSize(b,v),l!==null&&l.setSize(b,v);for(let w=0;w<y.length;w++){let C=y[w];C.setSize&&C.setSize(b,v)}},this.setEffects=function(b){y=b,M=y.length>0&&y[0].isRenderPass===!0;let v=a.width,w=a.height;y.length>0&&o===null&&(o=new tn(v,w,{type:fn,depthBuffer:!1,stencilBuffer:!1}),l=new tn(v,w,{type:fn,depthBuffer:!1,stencilBuffer:!1}));let C=i===!0&&y.some(A=>A.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Ii(v,w),r===!0&&(c.format=xi,c.type=As)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let A=0;A<y.length;A++){let L=y[A];L.setSize&&L.setSize(v,w),C&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(b,v){if(m||b.toneMapping===zn&&y.length===0)return!1;if(_=v,v!==null){let w=v.width,C=v.height;(a.width!==w||a.height!==C)&&this.setSize(w,C)}return M===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=zn,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=g,m=!0;let v=performance.now(),w=(v-S)/1e3;S=v;let C=a,A=o;for(let L=0;L<y.length;L++){let F=y[L];F.enabled!==!1&&(F.render(b,A,C,w),F.needsSwap!==!1&&(C=A,A=A===o?l:o))}if(p!==b.outputColorSpace||x!==b.toneMapping){p=b.outputColorSpace,x=b.toneMapping,d.defines={},ve.getTransfer(p)===Te&&(d.defines.SRGB_TRANSFER="");let L=gx[x];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,b.setRenderTarget(_),b.render(f,u),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var ud=new Mn,fd=new Ii(1,1),dd=new Wr(1),pd=new Br,md=new bo,gd=new Vr,Wf=[],qf=[],Xf=new Float32Array(16),Yf=new Float32Array(9),Zf=new Float32Array(4);function vr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Wf[i];if(r===void 0&&(r=new Float32Array(i),Wf[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function nn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function sn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ol(s,t){let e=qf[t];e===void 0&&(e=new Int32Array(t),qf[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function vx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function _x(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;s.uniform2fv(this.addr,t),sn(e,t)}}function yx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;s.uniform3fv(this.addr,t),sn(e,t)}}function Mx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;s.uniform4fv(this.addr,t),sn(e,t)}}function bx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Zf.set(n),s.uniformMatrix2fv(this.addr,!1,Zf),sn(e,n)}}function Sx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Yf.set(n),s.uniformMatrix3fv(this.addr,!1,Yf),sn(e,n)}}function wx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Xf.set(n),s.uniformMatrix4fv(this.addr,!1,Xf),sn(e,n)}}function Ex(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Tx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;s.uniform2iv(this.addr,t),sn(e,t)}}function Ax(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;s.uniform3iv(this.addr,t),sn(e,t)}}function Rx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;s.uniform4iv(this.addr,t),sn(e,t)}}function Cx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Px(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;s.uniform2uiv(this.addr,t),sn(e,t)}}function Ix(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;s.uniform3uiv(this.addr,t),sn(e,t)}}function Lx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;s.uniform4uiv(this.addr,t),sn(e,t)}}function Bl(s){return s.version===0&&(s.compareFunction=yh,s.needsUpdate=!0),s}function Dx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Bl(fd):r=ud,e.setTexture2D(t||r,i)}function Nx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||md,i)}function Ux(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Bl(dd):r=gd,e.setTextureCube(t||r,i)}function Fx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||pd,i)}function Ox(s){switch(s){case 5126:return vx;case 35664:return _x;case 35665:return yx;case 35666:return Mx;case 35674:return bx;case 35675:return Sx;case 35676:return wx;case 5124:case 35670:return Ex;case 35667:case 35671:return Tx;case 35668:case 35672:return Ax;case 35669:case 35673:return Rx;case 5125:return Cx;case 36294:return Px;case 36295:return Ix;case 36296:return Lx;case 35678:case 36198:case 36298:case 36306:case 35682:return Dx;case 35679:case 36299:case 36307:return Nx;case 35680:case 36300:case 36308:case 36293:return Ux;case 36289:case 36303:case 36311:case 36292:return Fx}}function Bx(s,t){s.uniform1fv(this.addr,t)}function kx(s,t){let e=vr(t,this.size,2);s.uniform2fv(this.addr,e)}function zx(s,t){let e=vr(t,this.size,3);s.uniform3fv(this.addr,e)}function Hx(s,t){let e=vr(t,this.size,4);s.uniform4fv(this.addr,e)}function Gx(s,t){let e=vr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Vx(s,t){let e=vr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Wx(s,t){let e=vr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function qx(s,t){s.uniform1iv(this.addr,t)}function Xx(s,t){s.uniform2iv(this.addr,t)}function Yx(s,t){s.uniform3iv(this.addr,t)}function Zx(s,t){s.uniform4iv(this.addr,t)}function $x(s,t){s.uniform1uiv(this.addr,t)}function Kx(s,t){s.uniform2uiv(this.addr,t)}function Jx(s,t){s.uniform3uiv(this.addr,t)}function jx(s,t){s.uniform4uiv(this.addr,t)}function Qx(s,t,e){let n=this.cache,i=t.length,r=Ol(e,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Bl(fd):a=ud;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function tv(s,t,e){let n=this.cache,i=t.length,r=Ol(e,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||md,r[a])}function ev(s,t,e){let n=this.cache,i=t.length,r=Ol(e,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Bl(dd):a=gd;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function nv(s,t,e){let n=this.cache,i=t.length,r=Ol(e,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||pd,r[a])}function iv(s){switch(s){case 5126:return Bx;case 35664:return kx;case 35665:return zx;case 35666:return Hx;case 35674:return Gx;case 35675:return Vx;case 35676:return Wx;case 5124:case 35670:return qx;case 35667:case 35671:return Xx;case 35668:case 35672:return Yx;case 35669:case 35673:return Zx;case 5125:return $x;case 36294:return Kx;case 36295:return Jx;case 36296:return jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Qx;case 35679:case 36299:case 36307:return tv;case 35680:case 36300:case 36308:case 36293:return ev;case 36289:case 36303:case 36311:case 36292:return nv}}var Oh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ox(e.type)}},Bh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=iv(e.type)}},kh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Nh=/(\w+)(\])?(\[|\.)?/g;function $f(s,t){s.seq.push(t),s.map[t.id]=t}function sv(s,t,e){let n=s.name,i=n.length;for(Nh.lastIndex=0;;){let r=Nh.exec(n),a=Nh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){$f(e,c===void 0?new Oh(o,s,t):new Bh(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new kh(o),$f(e,d)),e=d}}}var mr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);sv(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Kf(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var rv=37297,av=0;function ov(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Jf=new te;function lv(s){ve._getMatrix(Jf,ve.workingColorSpace,s);let t=`mat3( ${Jf.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(s)){case Fr:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function jf(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ov(s.getShaderSource(t),o)}else return r}function cv(s,t){let e=lv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var hv={[ih]:"Linear",[sh]:"Reinhard",[rh]:"Cineon",[ah]:"ACESFilmic",[lh]:"AgX",[ch]:"Neutral",[oh]:"Custom"};function uv(s,t){let e=hv[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Dl=new D;function fv(){ve.getLuminanceCoefficients(Dl);let s=Dl.x.toFixed(4),t=Dl.y.toFixed(4),e=Dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function pv(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function mv(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function xa(s){return s!==""}function Qf(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function td(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var gv=/^[ \t]*#include +<([\w\d./]+)>/gm;function zh(s){return s.replace(gv,xv)}function xv(s,t){let e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return zh(e)}var vv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ed(s){return s.replace(vv,_v)}function _v(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function nd(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var yv={[Ss]:"SHADOWMAP_TYPE_PCF",[cr]:"SHADOWMAP_TYPE_VSM"};function Mv(s){return yv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var bv={[Qi]:"ENVMAP_MODE_REFRACTION"};function Sv(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":bv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wv={[nh]:"ENVMAP_BLENDING_MULTIPLY",[gf]:"ENVMAP_BLENDING_MIX",[xf]:"ENVMAP_BLENDING_ADD"};function Ev(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":wv[s.combine]||"ENVMAP_BLENDING_NONE"}function Tv(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Mv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Sv(e),d=Ev(e),f=dv(e),u=pv(r),p=i.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(xa).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(xa).join(`
`),m.length>0&&(m+=`
`)):(x=[nd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),m=[nd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zn?"#define TONE_MAPPING":"",e.toneMapping!==zn?ce.tonemapping_pars_fragment:"",e.toneMapping!==zn?uv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,cv("linearToOutputTexel",e.outputColorSpace),fv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xa).join(`
`)),a=zh(a),a=Qf(a,e),a=td(a,e),o=zh(o),o=Qf(o,e),o=td(o,e),a=ed(a),o=ed(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+x+a,y=g+m+o,M=Kf(i,i.VERTEX_SHADER,_),S=Kf(i,i.FRAGMENT_SHADER,y);i.attachShader(p,M),i.attachShader(p,S),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function b(A){if(s.debug.checkShaderErrors){let L=i.getProgramInfoLog(p)||"",F=i.getShaderInfoLog(M)||"",P=i.getShaderInfoLog(S)||"",O=L.trim(),k=F.trim(),V=P.trim(),B=!0,Y=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,M,S);else{let W=jf(i,M,"vertex"),j=jf(i,S,"fragment");Xt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+O+`
`+W+`
`+j)}else O!==""?Yt("WebGLProgram: Program Info Log:",O):(k===""||V==="")&&(Y=!1);Y&&(A.diagnostics={runnable:B,programLog:O,vertexShader:{log:k,prefix:x},fragmentShader:{log:V,prefix:m}})}i.deleteShader(M),i.deleteShader(S),v=new mr(i,p),w=mv(i,p)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(p,rv)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=av++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=S,this}var Av=0,Hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Gh(t),e.set(t,n)),n}},Gh=class{constructor(t){this.id=Av++,this.code=t,this.usedTimes=0}};function Rv(s){return s===ts||s===pa||s===ma}function Cv(s,t,e,n,i,r){let a=new kr,o=new Hh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,w,C,A,L,F){let P=A.fog,O=L.geometry,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,B=t.get(v.envMap||k,V),Y=f[v.type],W=n.precision;v.precision!==null&&(W=n.getMaxPrecision(v.precision),W!==v.precision&&Yt("WebGLProgram.getParameters:",v.precision,"not supported, using",W,"instead."));let j=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ct=j!==void 0?j.length:0,Et=0;O.morphAttributes.position!==void 0&&(Et=1),O.morphAttributes.normal!==void 0&&(Et=2),O.morphAttributes.color!==void 0&&(Et=3);let jt,Z,xt,Rt;if(Y){let Mt=_i[Y];jt=Mt.vertexShader,Z=Mt.fragmentShader}else{jt=v.vertexShader,Z=v.fragmentShader;let Mt=o.getVertexShaderStage(v),oe=o.getFragmentShaderStage(v);o.update(v,Mt,oe),xt=Mt.id,Rt=oe.id}let Ht=s.getRenderTarget(),st=s.state.buffers.depth.getReversed(),Gt=L.isInstancedMesh===!0,Me=L.isBatchedMesh===!0,Wt=!!v.map,se=!!v.matcap,_e=!!B,Q=_e&&B.isPMREMTexture===!0,ht=!!v.aoMap,at=!!v.lightMap,Ct=!!v.bumpMap&&v.wireframe===!1,gt=!!v.normalMap,ee=!!v.displacementMap,kt=!!v.emissiveMap,de=!!v.metalnessMap,ge=!!v.roughnessMap,be=v.anisotropy>0,U=v.clearcoat>0,Ze=v.diffuseRoughness>0,pe=v.dispersion>0,Ie=v.retroreflectivity>0,ot=v.iridescence>0,Ge=v.sheen>0,qt=v.transmission>0,Qt=be&&!!v.anisotropyMap,R=U&&!!v.clearcoatMap,E=U&&!!v.clearcoatNormalMap,z=U&&!!v.clearcoatRoughnessMap,et=Ze&&!!v.diffuseRoughnessMap,J=ot&&!!v.iridescenceMap,lt=ot&&!!v.iridescenceThicknessMap,dt=Ge&&!!v.sheenColorMap,$=Ge&&!!v.sheenRoughnessMap,K=!!v.specularMap,ut=!!v.specularColorMap,It=!!v.specularIntensityMap,I=qt&&!!v.transmissionMap,X=qt&&!!v.thicknessMap,nt=!!v.gradientMap,rt=!!v.alphaMap,vt=v.alphaTest>0,yt=!!v.alphaHash,Zt=!!v.extensions,it=zn;v.toneMapped&&(Ht===null||Ht.isXRRenderTarget===!0)&&(it=s.toneMapping);let re=Q?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ot={shaderID:Y,shaderType:v.type,shaderName:v.name,vertexShader:jt,fragmentShader:Z,defines:v.defines,customVertexShaderID:xt,customFragmentShaderID:Rt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:W,batching:Me,batchingColor:Me&&L._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&L.instanceColor!==null,instancingMorph:Gt&&L.morphTexture!==null,outputColorSpace:Ht===null?s.outputColorSpace:Ht.isXRRenderTarget===!0?Ht.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Wt,matcap:se,envMap:_e,envMapMode:_e&&B.mapping,envMapPMREM:Q,envMapMaxLod:Q?re.length-1:null,envMapSize:Q?re[0].width:null,aoMap:ht,lightMap:at,bumpMap:Ct,normalMap:gt,displacementMap:ee,emissiveMap:kt,normalMapObjectSpace:gt&&v.normalMapType===yf,normalMapTangentSpace:gt&&v.normalMapType===Pl,packedNormalMap:gt&&v.normalMapType===Pl&&Rv(v.normalMap.format),metalnessMap:de,roughnessMap:ge,anisotropy:be,anisotropyMap:Qt,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:E,clearcoatRoughnessMap:z,diffuseRoughness:Ze,diffuseRoughnessMap:et,dispersion:pe,retroreflection:Ie,iridescence:ot,iridescenceMap:J,iridescenceThicknessMap:lt,sheen:Ge,sheenColorMap:dt,sheenRoughnessMap:$,specularMap:K,specularColorMap:ut,specularIntensityMap:It,transmission:qt,transmissionMap:I,thicknessMap:X,gradientMap:nt,opaque:v.transparent===!1&&v.blending===hr&&v.alphaToCoverage===!1,alphaMap:rt,alphaTest:vt,alphaHash:yt,combine:v.combine,mapUv:Wt&&u(v.map.channel),aoMapUv:ht&&u(v.aoMap.channel),lightMapUv:at&&u(v.lightMap.channel),bumpMapUv:Ct&&u(v.bumpMap.channel),normalMapUv:gt&&u(v.normalMap.channel),displacementMapUv:ee&&u(v.displacementMap.channel),emissiveMapUv:kt&&u(v.emissiveMap.channel),metalnessMapUv:de&&u(v.metalnessMap.channel),roughnessMapUv:ge&&u(v.roughnessMap.channel),anisotropyMapUv:Qt&&u(v.anisotropyMap.channel),clearcoatMapUv:R&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:E&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&u(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&u(v.diffuseRoughnessMap.channel),iridescenceMapUv:J&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:$&&u(v.sheenRoughnessMap.channel),specularMapUv:K&&u(v.specularMap.channel),specularColorMapUv:ut&&u(v.specularColorMap.channel),specularIntensityMapUv:It&&u(v.specularIntensityMap.channel),transmissionMapUv:I&&u(v.transmissionMap.channel),thicknessMapUv:X&&u(v.thicknessMap.channel),alphaMapUv:rt&&u(v.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(gt||be),vertexNormals:!!O.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!O.attributes.uv&&(Wt||rt),fog:!!P,useFog:v.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||O.attributes.normal===void 0&&gt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:st,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:Et,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:it,decodeVideoTexture:Wt&&v.map.isVideoTexture===!0&&ve.getTransfer(v.map.colorSpace)===Te,decodeVideoTextureEmissive:kt&&v.emissiveMap.isVideoTexture===!0&&ve.getTransfer(v.emissiveMap.colorSpace)===Te,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ue,flipSided:v.side===un,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Zt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&v.extensions.multiDraw===!0||Me)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function x(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)w.push(C),w.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(m(w,v),g(w,v)),w.push(v.customProgramCacheKey),w.join()}function m(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function g(v,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let w=f[v.type],C;if(w){let A=_i[w];C=Of.clone(A.uniforms)}else C=v.uniforms;return C}function y(v,w){let C=h.get(w);return C!==void 0?++C.usedTimes:(C=new Tv(s,w,v,i),c.push(C),h.set(w,C)),C}function M(v){if(--v.usedTimes===0){let w=c.indexOf(v);c[w]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function S(v){o.remove(v)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:y,releaseProgram:M,releaseShaderCache:S,programs:c,dispose:b}}function Pv(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Iv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function id(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function sd(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,p,x,m,g){let _=s[t];return _===void 0?(_={id:f.id,object:f,geometry:u,material:p,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},s[t]=_):(_.id=f.id,_.object=f,_.geometry=u,_.material=p,_.materialVariant=a(f),_.groupOrder=x,_.renderOrder=f.renderOrder,_.z=m,_.group=g),t++,_}function l(f,u,p,x,m,g,_){_.reversedDepth===!0&&(m=-m);let y=o(f,u,p,x,m,g);p.transmission>0?n.push(y):p.transparent===!0?i.push(y):e.push(y)}function c(f,u,p,x,m,g){let _=o(f,u,p,x,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?i.unshift(_):e.unshift(_)}function h(f,u){e.length>1&&e.sort(f||Iv),n.length>1&&n.sort(u||id),i.length>1&&i.sort(u||id)}function d(){for(let f=t,u=s.length;f<u;f++){let p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:h}}function Lv(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new sd,s.set(n,[a])):i>=r.length?(a=new sd,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Dv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new zt};break;case"SpotLight":e={position:new D,direction:new D,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new D,halfWidth:new D,halfHeight:new D};break}return s[t.id]=e,e}}}function Nv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Uv=0;function Fv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Ov(s){let t=new Dv,e=Nv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new D,r=new fe,a=new fe;function o(c){let h=0,d=0,f=0,u=0,p=0,x=0,m=0,g=0,_=0,y=0,M=0,S=0,b=0,v=0,w=0,C=0;c.sort(Fv);for(let L=0,F=c.length;L<F;L++){let P=c[L],O=P.color,k=P.intensity,V=P.distance,B=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ts?B=P.shadow.map.texture:B=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=O.r*k,d+=O.g*k,f+=O.b*k;else if(P.isSunLight){let Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,j=e.get(P);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=j,n.sunShadowMap[p]=B;let ct=W.getViewportCount();for(let Et=0;Et<ct;Et++)n.sunShadowMatrix[x+Et]=W.getMatrix(Et),n.sunShadowCascade[x+Et]=W._cascadeData[Et];x+=ct,p++}n.sun[u]=Y,u++}else if(P.isDirectionalLight){let Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,j=e.get(P);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=B,n.directionalShadowMatrix[m]=P.shadow.matrix,S++}n.directional[m]=Y,m++}else if(P.isSpotLight){let Y=t.get(P);Y.position.setFromMatrixPosition(P.matrixWorld),Y.color.copy(O).multiplyScalar(k),Y.distance=V,Y.coneCos=Math.cos(P.angle),Y.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Y.decay=P.decay,n.spot[_]=Y;let W=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,W.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[_]=W.matrix,P.castShadow){let j=e.get(P);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.spotShadow[_]=j,n.spotShadowMap[_]=B,v++}_++}else if(P.isRectAreaLight){let Y=t.get(P);Y.color.copy(O).multiplyScalar(k),Y.halfWidth.set(P.width*.5,0,0),Y.halfHeight.set(0,P.height*.5,0),n.rectArea[y]=Y,y++}else if(P.isPointLight){let Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),Y.distance=P.distance,Y.decay=P.decay,P.castShadow){let W=P.shadow,j=e.get(P);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,j.shadowCameraNear=W.camera.near,j.shadowCameraFar=W.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=P.shadow.matrix,b++}n.point[g]=Y,g++}else if(P.isHemisphereLight){let Y=t.get(P);Y.skyColor.copy(P.color).multiplyScalar(k),Y.groundColor.copy(P.groundColor).multiplyScalar(k),n.hemi[M]=Y,M++}}y>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let A=n.hash;(A.sunLength!==u||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==y||A.hemiLength!==M||A.numSunShadows!==p||A.numDirectionalShadows!==S||A.numPointShadows!==b||A.numSpotShadows!==v||A.numSpotMaps!==w)&&(n.sun.length=u,n.directional.length=m,n.spot.length=_,n.rectArea.length=y,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+w-C,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=C,A.sunLength=u,A.directionalLength=m,A.pointLength=g,A.spotLength=_,A.rectAreaLength=y,A.hemiLength=M,A.numSunShadows=p,A.numDirectionalShadows=S,A.numPointShadows=b,A.numSpotShadows=v,A.numSpotMaps=w,n.version=Uv++)}function l(c,h){let d=0,f=0,u=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let _=0,y=c.length;_<y;_++){let M=c[_];if(M.isSunLight){let S=n.sun[d];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),d++}else if(M.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(g),f++}else if(M.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let S=n.point[u];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function rd(s){let t=new Ov(s),e=[],n=[],i=[];function r(d){h.camera=d,e.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),i.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Bv(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new rd(s),t.set(i,[o])):r>=a.length?(o=new rd(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var kv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zv=`uniform sampler2D shadow_pass;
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
}`,Hv=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],Gv=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],ad=new fe,ga=new D,Uh=new D;function Vv(s,t,e){let n=new Zi,i=new tt,r=new tt,a=new le,o=new Lo,l=new Do,c={},h=e.maxTextureSize,d={[kn]:un,[un]:kn,[Ue]:Ue},f=new We({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:kv,fragmentShader:zv}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let p=new Ae;p.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Bt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ss;let g=this.type;this.render=function(b,v,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===ju&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ss);let C=s.getRenderTarget(),A=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),F=s.state;F.setBlending(ws),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let P=g!==this.type;P&&v.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(k=>k.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,k=b.length;O<k;O++){let V=b[O],B=V.shadow;if(B===void 0){Yt("WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);let Y=B.getFrameExtents();i.multiply(Y),r.copy(B.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Y.x),i.x=r.x*Y.x,B.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Y.y),i.y=r.y*Y.y,B.mapSize.y=r.y));let W=s.state.buffers.depth.getReversed();if(B.camera._reversedDepth=W,B.map===null||P===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===cr){if(V.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new tn(i.x,i.y,{format:ts,type:fn,minFilter:Je,magFilter:Je,generateMipmaps:!1}),B.map.texture.name=V.name+".shadowMap",B.map.depthTexture=new Ii(i.x,i.y,bn),B.map.depthTexture.name=V.name+".shadowMapDepth",B.map.depthTexture.format=ui,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=He,B.map.depthTexture.magFilter=He}else V.isPointLight?(B.map=new va(i.x),B.map.depthTexture=new Wr(i.x,ti)):(B.map=new tn(i.x,i.y),B.map.depthTexture=new Ii(i.x,i.y,ti)),B.map.depthTexture.name=V.name+".shadowMap",B.map.depthTexture.format=ui,this.type===Ss?(B.map.depthTexture.compareFunction=W?_h:vh,B.map.depthTexture.minFilter=Je,B.map.depthTexture.magFilter=Je):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=He,B.map.depthTexture.magFilter=He);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==i.x||B.map.height!==i.y)&&B.map.setSize(i.x,i.y);let j=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();V.isPointLight!==!0&&B.updateMatrices(V,w);let ct=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:w.layers;for(let Et=0;Et<j;Et++){let jt=B.getCamera(Et);if(V.isPointLight){let Z=B.camera,xt=B.matrix,Rt=V.distance||Z.far;Rt!==Z.far&&(Z.far=Rt,Z.updateProjectionMatrix()),ga.setFromMatrixPosition(V.matrixWorld),Z.position.copy(ga),Uh.copy(Z.position),Uh.add(Hv[Et]),Z.up.copy(Gv[Et]),Z.lookAt(Uh),Z.updateMatrixWorld(),xt.makeTranslation(-ga.x,-ga.y,-ga.z),ad.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),B._frustum.setFromProjectionMatrix(ad,Z.coordinateSystem,Z.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)s.setRenderTarget(B.map,Et),s.clear();else{Et===0&&(s.setRenderTarget(B.map),s.clear());let Z=B.getViewport(Et);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),F.viewport(a)}n=B.getFrustum(Et),M(v,w,jt,V,ct,this.type)}B.isPointLightShadow!==!0&&this.type===cr&&_(B,w),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(C,A,L)};function _(b,v){let w=t.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null?b.mapPass=new tn(i.x,i.y,{format:ts,type:fn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(v,null,w,f,x,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(v,null,w,u,x,null)}function y(b,v,w,C){let A=null,L=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)A=L;else if(A=w.isPointLight===!0?l:o,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let F=A.uuid,P=v.uuid,O=c[F];O===void 0&&(O={},c[F]=O);let k=O[P];k===void 0&&(k=A.clone(),O[P]=k,v.addEventListener("dispose",S)),A=k}if(A.visible=v.visible,A.wireframe=v.wireframe,C===cr?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:d[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let F=s.properties.get(A);F.light=w}return A}function M(b,v,w,C,A,L){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===cr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let O=t.update(b),k=b.material;if(Array.isArray(k)){let V=O.groups;for(let B=0,Y=V.length;B<Y;B++){let W=V[B],j=k[W.materialIndex];if(j&&j.visible){let ct=y(b,j,C,L);b.onBeforeShadow(s,b,v,w,O,ct,W),s.renderBufferDirect(w,null,O,ct,b,W),b.onAfterShadow(s,b,v,w,O,ct,W)}}}else if(k.visible){let V=y(b,k,C,L);b.onBeforeShadow(s,b,v,w,O,V,null),s.renderBufferDirect(w,null,O,V,b,null),b.onAfterShadow(s,b,v,w,O,V,null)}}let P=b.children;for(let O=0,k=P.length;O<k;O++)M(P[O],v,w,C,A,L)}function S(b){b.target.removeEventListener("dispose",S);for(let w in c){let C=c[w],A=b.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function Wv(s,t){function e(){let I=!1,X=new le,nt=null,rt=new le(0,0,0,0);return{setMask:function(vt){nt!==vt&&!I&&(s.colorMask(vt,vt,vt,vt),nt=vt)},setLocked:function(vt){I=vt},setClear:function(vt,yt,Zt,it,re){re===!0&&(vt*=it,yt*=it,Zt*=it),X.set(vt,yt,Zt,it),rt.equals(X)===!1&&(s.clearColor(vt,yt,Zt,it),rt.copy(X))},reset:function(){I=!1,nt=null,rt.set(-1,0,0,0)}}}function n(){let I=!1,X=!1,nt=null,rt=null,vt=null;return{setReversed:function(yt){if(X!==yt){let Zt=t.get("EXT_clip_control");yt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),X=yt;let it=vt;vt=null,this.setClear(it)}},getReversed:function(){return X},setTest:function(yt){yt?st(s.DEPTH_TEST):Gt(s.DEPTH_TEST)},setMask:function(yt){nt!==yt&&!I&&(s.depthMask(yt),nt=yt)},setFunc:function(yt){if(X&&(yt=If[yt]),rt!==yt){switch(yt){case co:s.depthFunc(s.NEVER);break;case ho:s.depthFunc(s.ALWAYS);break;case uo:s.depthFunc(s.LESS);break;case js:s.depthFunc(s.LEQUAL);break;case fo:s.depthFunc(s.EQUAL);break;case po:s.depthFunc(s.GEQUAL);break;case mo:s.depthFunc(s.GREATER);break;case go:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}rt=yt}},setLocked:function(yt){I=yt},setClear:function(yt){vt!==yt&&(vt=yt,X&&(yt=1-yt),s.clearDepth(yt))},reset:function(){I=!1,nt=null,rt=null,vt=null,X=!1}}}function i(){let I=!1,X=null,nt=null,rt=null,vt=null,yt=null,Zt=null,it=null,re=null;return{setTest:function(Ot){I||(Ot?st(s.STENCIL_TEST):Gt(s.STENCIL_TEST))},setMask:function(Ot){X!==Ot&&!I&&(s.stencilMask(Ot),X=Ot)},setFunc:function(Ot,Mt,oe){(nt!==Ot||rt!==Mt||vt!==oe)&&(s.stencilFunc(Ot,Mt,oe),nt=Ot,rt=Mt,vt=oe)},setOp:function(Ot,Mt,oe){(yt!==Ot||Zt!==Mt||it!==oe)&&(s.stencilOp(Ot,Mt,oe),yt=Ot,Zt=Mt,it=oe)},setLocked:function(Ot){I=Ot},setClear:function(Ot){re!==Ot&&(s.clearStencil(Ot),re=Ot)},reset:function(){I=!1,X=null,nt=null,rt=null,vt=null,yt=null,Zt=null,it=null,re=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,h={},d={},f={},u=new WeakMap,p=[],x=null,m=!1,g=null,_=null,y=null,M=null,S=null,b=null,v=null,w=new zt(0,0,0),C=0,A=!1,L=null,F=null,P=null,O=null,k=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Y=0,W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=Y>=1):W.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=Y>=2);let j=null,ct={},Et=s.getParameter(s.SCISSOR_BOX),jt=s.getParameter(s.VIEWPORT),Z=new le().fromArray(Et),xt=new le().fromArray(jt);function Rt(I,X,nt,rt){let vt=new Uint8Array(4),yt=s.createTexture();s.bindTexture(I,yt),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Zt=0;Zt<nt;Zt++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(X,0,s.RGBA,1,1,rt,0,s.RGBA,s.UNSIGNED_BYTE,vt):s.texImage2D(X+Zt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,vt);return yt}let Ht={};Ht[s.TEXTURE_2D]=Rt(s.TEXTURE_2D,s.TEXTURE_2D,1),Ht[s.TEXTURE_CUBE_MAP]=Rt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ht[s.TEXTURE_2D_ARRAY]=Rt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ht[s.TEXTURE_3D]=Rt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(s.DEPTH_TEST),a.setFunc(js),gt(!1),ee(jc),st(s.CULL_FACE),at(ws);function st(I){h[I]!==!0&&(s.enable(I),h[I]=!0)}function Gt(I){h[I]!==!1&&(s.disable(I),h[I]=!1)}function Me(I,X){return I===s.FRAMEBUFFER?f[s.DRAW_FRAMEBUFFER]===X&&f[s.READ_FRAMEBUFFER]===X?!1:(s.bindFramebuffer(s.FRAMEBUFFER,X),f[s.DRAW_FRAMEBUFFER]=X,f[s.READ_FRAMEBUFFER]=X,!0):f[I]===X?!1:(s.bindFramebuffer(I,X),f[I]=X,!0)}function Wt(I){return I===s.FRAMEBUFFER&&(I=s.DRAW_FRAMEBUFFER),f[I]||null}function se(I,X){let nt=p,rt=!1;if(I){nt=u.get(X),nt===void 0&&(nt=[],u.set(X,nt));let vt=I.textures;if(nt.length!==vt.length||nt[0]!==s.COLOR_ATTACHMENT0){for(let yt=0,Zt=vt.length;yt<Zt;yt++)nt[yt]=s.COLOR_ATTACHMENT0+yt;nt.length=vt.length,rt=!0}}else nt[0]!==s.BACK&&(nt[0]=s.BACK,rt=!0);rt&&s.drawBuffers(nt)}function _e(I){return x!==I?(s.useProgram(I),x=I,!0):!1}let Q={[Es]:s.FUNC_ADD,[Qu]:s.FUNC_SUBTRACT,[tf]:s.FUNC_REVERSE_SUBTRACT};Q[ef]=s.MIN,Q[nf]=s.MAX;let ht={[sf]:s.ZERO,[oa]:s.ONE,[rf]:s.SRC_COLOR,[eh]:s.SRC_ALPHA,[uf]:s.SRC_ALPHA_SATURATE,[cf]:s.DST_COLOR,[of]:s.DST_ALPHA,[af]:s.ONE_MINUS_SRC_COLOR,[fr]:s.ONE_MINUS_SRC_ALPHA,[hf]:s.ONE_MINUS_DST_COLOR,[lf]:s.ONE_MINUS_DST_ALPHA,[ff]:s.CONSTANT_COLOR,[df]:s.ONE_MINUS_CONSTANT_COLOR,[pf]:s.CONSTANT_ALPHA,[mf]:s.ONE_MINUS_CONSTANT_ALPHA};function at(I,X,nt,rt,vt,yt,Zt,it,re,Ot){if(I===ws){m===!0&&(Gt(s.BLEND),m=!1);return}if(m===!1&&(st(s.BLEND),m=!0),I!==aa){if(I!==g||Ot!==A){if((_!==Es||S!==Es)&&(s.blendEquation(s.FUNC_ADD),_=Es,S=Es),Ot)switch(I){case hr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ur:s.blendFunc(s.ONE,s.ONE);break;case Qc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case th:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Xt("WebGLState: Invalid blending: ",I);break}else switch(I){case hr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ur:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Qc:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case th:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",I);break}y=null,M=null,b=null,v=null,w.set(0,0,0),C=0,g=I,A=Ot}return}vt=vt||X,yt=yt||nt,Zt=Zt||rt,(X!==_||vt!==S)&&(s.blendEquationSeparate(Q[X],Q[vt]),_=X,S=vt),(nt!==y||rt!==M||yt!==b||Zt!==v)&&(s.blendFuncSeparate(ht[nt],ht[rt],ht[yt],ht[Zt]),y=nt,M=rt,b=yt,v=Zt),(it.equals(w)===!1||re!==C)&&(s.blendColor(it.r,it.g,it.b,re),w.copy(it),C=re),g=I,A=!1}function Ct(I,X){I.side===Ue?Gt(s.CULL_FACE):st(s.CULL_FACE);let nt=I.side===un;X&&(nt=!nt),gt(nt),I.blending===hr&&I.transparent===!1?at(ws):at(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let rt=I.stencilWrite;o.setTest(rt),rt&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),de(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?st(s.SAMPLE_ALPHA_TO_COVERAGE):Gt(s.SAMPLE_ALPHA_TO_COVERAGE)}function gt(I){L!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),L=I)}function ee(I){I!==Ku?(st(s.CULL_FACE),I!==F&&(I===jc?s.cullFace(s.BACK):I===Ju?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Gt(s.CULL_FACE),F=I}function kt(I){I!==P&&(B&&s.lineWidth(I),P=I)}function de(I,X,nt){I?(st(s.POLYGON_OFFSET_FILL),(O!==X||k!==nt)&&(O=X,k=nt,a.getReversed()&&(X=-X,nt=-nt),s.polygonOffset(X,nt))):Gt(s.POLYGON_OFFSET_FILL)}function ge(I){I?st(s.SCISSOR_TEST):Gt(s.SCISSOR_TEST)}function be(I){I===void 0&&(I=s.TEXTURE0+V-1),j!==I&&(s.activeTexture(I),j=I)}function U(I,X,nt){nt===void 0&&(j===null?nt=s.TEXTURE0+V-1:nt=j);let rt=ct[nt];rt===void 0&&(rt={type:void 0,texture:void 0},ct[nt]=rt),(rt.type!==I||rt.texture!==X)&&(j!==nt&&(s.activeTexture(nt),j=nt),s.bindTexture(I,X||Ht[I]),rt.type=I,rt.texture=X)}function Ze(){let I=ct[j];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function pe(){try{s.compressedTexImage2D(...arguments)}catch(I){Xt("WebGLState:",I)}}function Ie(){try{s.compressedTexImage3D(...arguments)}catch(I){Xt("WebGLState:",I)}}function ot(){try{s.texSubImage2D(...arguments)}catch(I){Xt("WebGLState:",I)}}function Ge(){try{s.texSubImage3D(...arguments)}catch(I){Xt("WebGLState:",I)}}function qt(){try{s.compressedTexSubImage2D(...arguments)}catch(I){Xt("WebGLState:",I)}}function Qt(){try{s.compressedTexSubImage3D(...arguments)}catch(I){Xt("WebGLState:",I)}}function R(){try{s.texStorage2D(...arguments)}catch(I){Xt("WebGLState:",I)}}function E(){try{s.texStorage3D(...arguments)}catch(I){Xt("WebGLState:",I)}}function z(){try{s.texImage2D(...arguments)}catch(I){Xt("WebGLState:",I)}}function et(){try{s.texImage3D(...arguments)}catch(I){Xt("WebGLState:",I)}}function J(I){return d[I]!==void 0?d[I]:s.getParameter(I)}function lt(I,X){d[I]!==X&&(s.pixelStorei(I,X),d[I]=X)}function dt(I){Z.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),Z.copy(I))}function $(I){xt.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),xt.copy(I))}function K(I,X){let nt=c.get(X);nt===void 0&&(nt=new WeakMap,c.set(X,nt));let rt=nt.get(I);rt===void 0&&(rt=s.getUniformBlockIndex(X,I.name),s.uniformBlockBinding(X,rt,rt),nt.set(I,rt))}function ut(I,X,nt){let vt=c.get(X).get(I);l[vt]!==nt&&(s.bindBufferBase(s.UNIFORM_BUFFER,vt,nt),l[vt]=nt)}function It(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},j=null,ct={},f={},l={},u=new WeakMap,p=[],x=null,m=!1,g=null,_=null,y=null,M=null,S=null,b=null,v=null,w=new zt(0,0,0),C=0,A=!1,L=null,F=null,P=null,O=null,k=null,Z.set(0,0,s.canvas.width,s.canvas.height),xt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:st,disable:Gt,bindFramebuffer:Me,getBoundFramebuffer:Wt,drawBuffers:se,useProgram:_e,setBlending:at,setMaterial:Ct,setFlipSided:gt,setCullFace:ee,setLineWidth:kt,setPolygonOffset:de,setScissorTest:ge,activeTexture:be,bindTexture:U,unbindTexture:Ze,compressedTexImage2D:pe,compressedTexImage3D:Ie,texImage2D:z,texImage3D:et,pixelStorei:lt,getParameter:J,updateUBOMapping:K,uniformBlockBinding:ut,texStorage2D:R,texStorage3D:E,texSubImage2D:ot,texSubImage3D:Ge,compressedTexSubImage2D:qt,compressedTexSubImage3D:Qt,scissor:dt,viewport:$,reset:It}}function qv(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,h=new WeakMap,d=new Set,f,u=new WeakMap,p=new Set,x=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,E){return m?new OffscreenCanvas(R,E):Or("canvas")}function _(R,E,z){let et=1,J=Qt(R);if((J.width>z||J.height>z)&&(et=z/Math.max(J.width,J.height)),et<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let lt=Math.floor(et*J.width),dt=Math.floor(et*J.height);f===void 0&&(f=g(lt,dt));let $=E?g(lt,dt):f;return $.width=lt,$.height=dt,$.getContext("2d").drawImage(R,0,0,lt,dt),Yt("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+lt+"x"+dt+")."),$}else return"data"in R&&Yt("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),R;return R}function y(R){return R.type===bn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){s.generateMipmap(R)}function S(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(R,E,z,et,J,lt=!1){if(R!==null){if(s[R]!==void 0)return s[R];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let dt;et&&(dt=t.get("EXT_texture_norm16"),dt||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=E;if(E===s.RED&&(z===s.FLOAT&&($=s.R32F),z===s.HALF_FLOAT&&($=s.R16F),z===s.UNSIGNED_BYTE&&($=s.R8),z===s.UNSIGNED_SHORT&&dt&&($=dt.R16_EXT),z===s.SHORT&&dt&&($=dt.R16_SNORM_EXT)),E===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&($=s.R8UI),z===s.UNSIGNED_SHORT&&($=s.R16UI),z===s.UNSIGNED_INT&&($=s.R32UI),z===s.BYTE&&($=s.R8I),z===s.SHORT&&($=s.R16I),z===s.INT&&($=s.R32I)),E===s.RG&&(z===s.FLOAT&&($=s.RG32F),z===s.HALF_FLOAT&&($=s.RG16F),z===s.UNSIGNED_BYTE&&($=s.RG8),z===s.UNSIGNED_SHORT&&dt&&($=dt.RG16_EXT),z===s.SHORT&&dt&&($=dt.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&($=s.RG8UI),z===s.UNSIGNED_SHORT&&($=s.RG16UI),z===s.UNSIGNED_INT&&($=s.RG32UI),z===s.BYTE&&($=s.RG8I),z===s.SHORT&&($=s.RG16I),z===s.INT&&($=s.RG32I)),E===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&($=s.RGB8UI),z===s.UNSIGNED_SHORT&&($=s.RGB16UI),z===s.UNSIGNED_INT&&($=s.RGB32UI),z===s.BYTE&&($=s.RGB8I),z===s.SHORT&&($=s.RGB16I),z===s.INT&&($=s.RGB32I)),E===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&($=s.RGBA8UI),z===s.UNSIGNED_SHORT&&($=s.RGBA16UI),z===s.UNSIGNED_INT&&($=s.RGBA32UI),z===s.BYTE&&($=s.RGBA8I),z===s.SHORT&&($=s.RGBA16I),z===s.INT&&($=s.RGBA32I)),E===s.RGB&&(z===s.UNSIGNED_SHORT&&dt&&($=dt.RGB16_EXT),z===s.SHORT&&dt&&($=dt.RGB16_SNORM_EXT),z===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),z===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),E===s.RGBA){let K=lt?Fr:ve.getTransfer(J);z===s.FLOAT&&($=s.RGBA32F),z===s.HALF_FLOAT&&($=s.RGBA16F),z===s.UNSIGNED_BYTE&&($=K===Te?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT&&dt&&($=dt.RGBA16_EXT),z===s.SHORT&&dt&&($=dt.RGBA16_SNORM_EXT),z===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function v(R,E){let z;return R?E===null||E===ti||E===As?z=s.DEPTH24_STENCIL8:E===bn?z=s.DEPTH32F_STENCIL8:E===dr&&(z=s.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ti||E===As?z=s.DEPTH_COMPONENT24:E===bn?z=s.DEPTH_COMPONENT32F:E===dr&&(z=s.DEPTH_COMPONENT16),z}function w(R,E){return y(R)===!0||R.isFramebufferTexture&&R.minFilter!==He&&R.minFilter!==Je?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function C(R){let E=new WeakRef(R);n.get(R).__ref=E,p.add(E),x.register(R,E,E)}function A(R){let E=n.get(R).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function L(R){P(R.target)}function F(R){O(R.target)}function P(R){R.removeEventListener("dispose",L),A(R),V(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function O(R){R.removeEventListener("dispose",F),A(R),Y(R)}function k(){for(let R of p){let E=R.deref();E!==void 0&&(E.isRenderTarget===!0?O(E):P(E))}p.clear(),d.clear()}function V(R){let E=n.get(R);if(E.__webglInit===void 0)return;let z=R.source,et=u.get(z);if(et){let J=et[E.__cacheKey];J.usedTimes--,J.usedTimes===0&&B(R),Object.keys(et).length===0&&u.delete(z)}n.remove(R)}function B(R){let E=n.get(R);s.deleteTexture(E.__webglTexture);let z=R.source,et=u.get(z);delete et[E.__cacheKey],a.memory.textures--}function Y(R){let E=n.get(R);E.__depthDisposeCallback&&E.__depthDisposeCallback();let z=R.depthTexture;if(z&&z.renderTarget===R&&P(z),R.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(E.__webglFramebuffer[J]))for(let lt=0;lt<E.__webglFramebuffer[J].length;lt++)s.deleteFramebuffer(E.__webglFramebuffer[J][lt]);else s.deleteFramebuffer(E.__webglFramebuffer[J]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[J])}else{if(Array.isArray(E.__webglFramebuffer))for(let J=0;J<E.__webglFramebuffer.length;J++)s.deleteFramebuffer(E.__webglFramebuffer[J]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let J=0;J<E.__webglColorRenderbuffer.length;J++)E.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[J]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let et=R.textures;for(let J=0,lt=et.length;J<lt;J++){let dt=n.get(et[J]);dt.__webglTexture&&(s.deleteTexture(dt.__webglTexture),a.memory.textures--),n.remove(et[J])}n.remove(R)}let W=0;function j(){W=0}function ct(){return W}function Et(R){W=R}function jt(){let R=W;return R>=i.maxTextures&&Yt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),W+=1,R}function Z(R){let E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.mipmapsAutoUpdate),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function xt(R,E){let z=n.get(R);if(R.isVideoTexture&&Ge(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){let et=R.image;if(et===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{at(z,R,E);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+E)}function Rt(R,E){let z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){at(z,R,E);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+E)}function Ht(R,E){let z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){at(z,R,E);return}e.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+E)}function st(R,E){let z=n.get(R);if(R.version>0&&z.__version!==R.version){Ct(z,R,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+E)}let Gt={[ms]:s.REPEAT,[ci]:s.CLAMP_TO_EDGE,[xo]:s.MIRRORED_REPEAT},Me={[He]:s.NEAREST,[Yo]:s.NEAREST_MIPMAP_NEAREST,[uh]:s.NEAREST_MIPMAP_LINEAR,[Je]:s.LINEAR,[vf]:s.LINEAR_MIPMAP_NEAREST,[Ts]:s.LINEAR_MIPMAP_LINEAR},Wt={[bf]:s.NEVER,[yh]:s.ALWAYS,[Sf]:s.LESS,[vh]:s.LEQUAL,[wf]:s.EQUAL,[_h]:s.GEQUAL,[Ef]:s.GREATER,[Tf]:s.NOTEQUAL};function se(R,E){let z=E.magFilter,et=E.minFilter;if(E.type===bn&&E.format!==ui&&E.format!==xi&&t.has("OES_texture_float_linear")===!1&&((z!==He||et!==He&&et!==Yo)&&Fn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=He,et=et!==He&&et!==Je&&E.mipmaps.length>0?Yo:He),s.texParameteri(R,s.TEXTURE_WRAP_S,Gt[E.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,Gt[E.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,Gt[E.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,Me[z]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,Me[et]),E.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Wt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===He||E.minFilter!==uh&&E.minFilter!==Ts||E.type===bn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function _e(R,E){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",L),C(E));let et=E.source,J=u.get(et);J===void 0&&(J={},u.set(et,J));let lt=Z(E);if(lt!==R.__cacheKey){J[lt]===void 0&&(J[lt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,z=!0),J[lt].usedTimes++;let dt=J[R.__cacheKey];dt!==void 0&&(J[R.__cacheKey].usedTimes--,dt.usedTimes===0&&B(E)),R.__cacheKey=lt,R.__webglTexture=J[lt].texture}return z}function Q(R,E,z){return Math.floor(Math.floor(R/z)/E)}function ht(R,E,z,et){let lt=R.updateRanges;if(lt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,z,et,E.data);else{lt.sort((It,I)=>It.start-I.start);let dt=0;for(let It=1;It<lt.length;It++){let I=lt[dt],X=lt[It],nt=I.start+I.count,rt=Q(X.start,E.width,4),vt=Q(I.start,E.width,4);X.start<=nt+1&&rt===vt&&Q(X.start+X.count-1,E.width,4)===rt?I.count=Math.max(I.count,X.start+X.count-I.start):(++dt,lt[dt]=X)}lt.length=dt+1;let $=e.getParameter(s.UNPACK_ROW_LENGTH),K=e.getParameter(s.UNPACK_SKIP_PIXELS),ut=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let It=0,I=lt.length;It<I;It++){let X=lt[It],nt=Math.floor(X.start/4),rt=Math.ceil(X.count/4),vt=nt%E.width,yt=Math.floor(nt/E.width),Zt=rt,it=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(s.UNPACK_SKIP_ROWS,yt),e.texSubImage2D(s.TEXTURE_2D,0,vt,yt,Zt,it,z,et,E.data)}R.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,$),e.pixelStorei(s.UNPACK_SKIP_PIXELS,K),e.pixelStorei(s.UNPACK_SKIP_ROWS,ut)}}function at(R,E,z){let et=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(et=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(et=s.TEXTURE_3D);let J=_e(R,E),lt=E.source;e.bindTexture(et,R.__webglTexture,s.TEXTURE0+z);let dt=n.get(lt);if(lt.version!==dt.__version||J===!0){if(e.activeTexture(s.TEXTURE0+z),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let it=ve.getPrimaries(ve.workingColorSpace),re=E.colorSpace===Di?null:ve.getPrimaries(E.colorSpace),Ot=E.colorSpace===Di||it===re?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let K=_(E.image,!1,i.maxTextureSize);K=qt(E,K);let ut=r.convert(E.format,E.colorSpace),It=r.convert(E.type),I=b(E.internalFormat,ut,It,E.normalized,E.colorSpace,E.isVideoTexture);se(et,E);let X,nt=E.mipmaps,rt=E.isVideoTexture!==!0,vt=dt.__version===void 0||J===!0,yt=lt.dataReady,Zt=w(E,K);if(E.isDepthTexture)I=v(E.format===xi,E.type),vt&&(rt?e.texStorage2D(s.TEXTURE_2D,1,I,K.width,K.height):e.texImage2D(s.TEXTURE_2D,0,I,K.width,K.height,0,ut,It,null));else if(E.isDataTexture)if(nt.length>0){rt&&vt&&e.texStorage2D(s.TEXTURE_2D,Zt,I,nt[0].width,nt[0].height);for(let it=0,re=nt.length;it<re;it++)X=nt[it],rt?yt&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,X.width,X.height,ut,It,X.data):e.texImage2D(s.TEXTURE_2D,it,I,X.width,X.height,0,ut,It,X.data);E.generateMipmaps=!1}else rt?(vt&&e.texStorage2D(s.TEXTURE_2D,Zt,I,K.width,K.height),yt&&ht(E,K,ut,It)):e.texImage2D(s.TEXTURE_2D,0,I,K.width,K.height,0,ut,It,K.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){rt&&vt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Zt,I,nt[0].width,nt[0].height,K.depth);for(let it=0,re=nt.length;it<re;it++)if(X=nt[it],E.format!==ei)if(ut!==null)if(rt){if(yt)if(E.layerUpdates.size>0){let Ot=Rh(X.width,X.height,E.format,E.type);for(let Mt of E.layerUpdates){let oe=X.data.subarray(Mt*Ot/X.data.BYTES_PER_ELEMENT,(Mt+1)*Ot/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,Mt,X.width,X.height,1,ut,oe)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,X.width,X.height,K.depth,ut,X.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,it,I,X.width,X.height,K.depth,0,X.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?yt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,X.width,X.height,K.depth,ut,It,X.data):e.texImage3D(s.TEXTURE_2D_ARRAY,it,I,X.width,X.height,K.depth,0,ut,It,X.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{rt&&vt&&e.texStorage2D(s.TEXTURE_2D,Zt,I,nt[0].width,nt[0].height);for(let it=0,re=nt.length;it<re;it++)X=nt[it],E.format!==ei?ut!==null?rt?yt&&e.compressedTexSubImage2D(s.TEXTURE_2D,it,0,0,X.width,X.height,ut,X.data):e.compressedTexImage2D(s.TEXTURE_2D,it,I,X.width,X.height,0,X.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?yt&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,X.width,X.height,ut,It,X.data):e.texImage2D(s.TEXTURE_2D,it,I,X.width,X.height,0,ut,It,X.data)}else if(E.isDataArrayTexture)if(rt){if(vt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Zt,I,K.width,K.height,K.depth),yt)if(E.layerUpdates.size>0){let it=Rh(K.width,K.height,E.format,E.type);for(let re of E.layerUpdates){let Ot=K.data.subarray(re*it/K.data.BYTES_PER_ELEMENT,(re+1)*it/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,re,K.width,K.height,1,ut,It,Ot)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ut,It,K.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,I,K.width,K.height,K.depth,0,ut,It,K.data);else if(E.isData3DTexture)rt?(vt&&e.texStorage3D(s.TEXTURE_3D,Zt,I,K.width,K.height,K.depth),yt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ut,It,K.data)):e.texImage3D(s.TEXTURE_3D,0,I,K.width,K.height,K.depth,0,ut,It,K.data);else if(E.isFramebufferTexture){if(vt)if(rt)e.texStorage2D(s.TEXTURE_2D,Zt,I,K.width,K.height);else{let it=K.width,re=K.height;for(let Ot=0;Ot<Zt;Ot++)e.texImage2D(s.TEXTURE_2D,Ot,I,it,re,0,ut,It,null),it>>=1,re>>=1}}else if(E.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let it=s.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==it){it.appendChild(K),d.add(E),it.onpaint=oe=>{let $e=oe.changedElements;for(let Gn of d)$e.includes(Gn.image)&&(Gn.needsUpdate=!0)},it.requestPaint();return}let re;try{re=it.getElementImageDefaultSize(K)}catch(oe){if(oe.name!=="InvalidStateError")throw oe;it.requestPaint();return}let Ot=Math.ceil(re.width),Mt=Math.ceil(re.height);if(Ot===0||Mt===0)return;(vt||R.__width!==Ot||R.__height!==Mt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ot,Mt,0,s.RGBA,s.UNSIGNED_BYTE,null),R.__width=Ot,R.__height=Mt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,K,{width:Ot,height:Mt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(nt.length>0){if(rt&&vt){let it=Qt(nt[0]);e.texStorage2D(s.TEXTURE_2D,Zt,I,it.width,it.height)}for(let it=0,re=nt.length;it<re;it++)X=nt[it],rt?yt&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,ut,It,X):e.texImage2D(s.TEXTURE_2D,it,I,ut,It,X);E.generateMipmaps=!1}else if(rt){if(vt){let it=Qt(K);e.texStorage2D(s.TEXTURE_2D,Zt,I,it.width,it.height)}yt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ut,It,K)}else e.texImage2D(s.TEXTURE_2D,0,I,ut,It,K);y(E)&&E.mipmapsAutoUpdate===!0&&M(et),dt.__version=lt.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Ct(R,E,z){if(E.image.length!==6)return;let et=_e(R,E),J=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+z);let lt=n.get(J);if(J.version!==lt.__version||et===!0){e.activeTexture(s.TEXTURE0+z);let dt=ve.getPrimaries(ve.workingColorSpace),$=E.colorSpace===Di?null:ve.getPrimaries(E.colorSpace),K=E.colorSpace===Di||dt===$?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ut=E.isCompressedTexture||E.image[0].isCompressedTexture,It=E.image[0]&&E.image[0].isDataTexture,I=[];for(let Mt=0;Mt<6;Mt++)!ut&&!It?I[Mt]=_(E.image[Mt],!0,i.maxCubemapSize):I[Mt]=It?E.image[Mt].image:E.image[Mt],I[Mt]=qt(E,I[Mt]);let X=I[0],nt=r.convert(E.format,E.colorSpace),rt=r.convert(E.type),vt=b(E.internalFormat,nt,rt,E.normalized,E.colorSpace),yt=E.isVideoTexture!==!0,Zt=lt.__version===void 0||et===!0,it=J.dataReady,re=w(E,X);se(s.TEXTURE_CUBE_MAP,E);let Ot;if(E.isDepthTexture){if(vt=v(E.format===xi,E.type),Zt)if(yt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,vt,X.width,X.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,vt,X.width,X.height,0,nt,rt,null)}else if(ut){yt&&Zt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,re,vt,X.width,X.height);for(let Mt=0;Mt<6;Mt++){Ot=I[Mt].mipmaps;for(let oe=0;oe<Ot.length;oe++){let $e=Ot[oe];E.format!==ei?nt!==null?yt?it&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,oe,0,0,$e.width,$e.height,nt,$e.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,oe,vt,$e.width,$e.height,0,$e.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,oe,0,0,$e.width,$e.height,nt,rt,$e.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,oe,vt,$e.width,$e.height,0,nt,rt,$e.data)}}}else{if(Ot=E.mipmaps,yt&&Zt){Ot.length>0&&re++;let Mt=Qt(I[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,re,vt,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(It){yt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,I[Mt].width,I[Mt].height,nt,rt,I[Mt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,vt,I[Mt].width,I[Mt].height,0,nt,rt,I[Mt].data);for(let oe=0;oe<Ot.length;oe++){let Gn=Ot[oe].image[Mt].image;yt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,oe+1,0,0,Gn.width,Gn.height,nt,rt,Gn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,oe+1,vt,Gn.width,Gn.height,0,nt,rt,Gn.data)}}else{yt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,nt,rt,I[Mt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,vt,nt,rt,I[Mt]);for(let oe=0;oe<Ot.length;oe++){let $e=Ot[oe];yt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,oe+1,0,0,nt,rt,$e.image[Mt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,oe+1,vt,nt,rt,$e.image[Mt])}}}y(E)&&E.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),lt.__version=J.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function gt(R,E,z,et,J,lt){let dt=r.convert(z.format,z.colorSpace),$=r.convert(z.type),K=b(z.internalFormat,dt,$,z.normalized,z.colorSpace),ut=n.get(E),It=n.get(z);if(It.__renderTarget=E,!ut.__hasExternalTextures){let I=Math.max(1,E.width>>lt),X=Math.max(1,E.height>>lt);J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?e.texImage3D(J,lt,K,I,X,E.depth,0,dt,$,null):e.texImage2D(J,lt,K,I,X,0,dt,$,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),ot(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,et,J,It.__webglTexture,0,Ie(E)):(J===s.TEXTURE_2D||J>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,et,J,It.__webglTexture,lt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ee(R,E,z){if(s.bindRenderbuffer(s.RENDERBUFFER,R),E.depthBuffer){let et=E.depthTexture,J=et&&et.isDepthTexture?et.type:null,lt=v(E.stencilBuffer,J),dt=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ot(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ie(E),lt,E.width,E.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ie(E),lt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,lt,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,dt,s.RENDERBUFFER,R)}else{let et=E.textures;for(let J=0;J<et.length;J++){let lt=et[J],dt=r.convert(lt.format,lt.colorSpace),$=r.convert(lt.type),K=b(lt.internalFormat,dt,$,lt.normalized,lt.colorSpace);ot(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ie(E),K,E.width,E.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ie(E),K,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,K,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function kt(R,E,z){let et=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=n.get(E.depthTexture);J.__renderTarget=E;let lt=et?E.depthTexture.image[0]:E.depthTexture.image;(!J.__webglTexture||lt.width!==E.width||lt.height!==E.height)&&(lt.width=E.width,lt.height=E.height,E.depthTexture.needsUpdate=!0),et?st(E.depthTexture,0):xt(E.depthTexture,0);let dt=J.__webglTexture,$=Ie(E),K=et?s.TEXTURE_CUBE_MAP_POSITIVE_X+z:s.TEXTURE_2D,ut=E.depthTexture.format===xi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===ui)ot(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ut,K,dt,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,ut,K,dt,0);else if(E.depthTexture.format===xi)ot(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ut,K,dt,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,ut,K,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(R){let E=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){let et=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),et){let J=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,et.removeEventListener("dispose",J)};et.addEventListener("dispose",J),E.__depthDisposeCallback=J}E.__boundDepthTexture=et}if(R.depthTexture&&!E.__autoAllocateDepthBuffer)if(z)for(let et=0;et<6;et++)kt(E.__webglFramebuffer[et],R,et);else R.texture.mipmaps.length>0?kt(E.__webglFramebuffer[0],R,0):kt(E.__webglFramebuffer,R,0);else if(z){E.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[et]),E.__webglDepthbuffer[et]===void 0)E.__webglDepthbuffer[et]=s.createRenderbuffer(),ee(E.__webglDepthbuffer[et],R,!1);else{let J=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=E.__webglDepthbuffer[et];s.bindRenderbuffer(s.RENDERBUFFER,lt),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,lt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),ee(E.__webglDepthbuffer,R,!1);else{let J=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,lt),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,lt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ge(R,E,z){let et=n.get(R);E!==void 0&&gt(et.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&de(R)}function be(R){let E=R.texture,z=n.get(R),et=n.get(E);R.addEventListener("dispose",F),C(R);let J=R.textures,lt=R.isWebGLCubeRenderTarget===!0,dt=J.length>1;if(dt||(et.__webglTexture===void 0&&(et.__webglTexture=s.createTexture()),et.__version=E.version,a.memory.textures++),lt){z.__webglFramebuffer=[];for(let $=0;$<6;$++)if(E.mipmaps.length>0){z.__webglFramebuffer[$]=[];for(let K=0;K<E.mipmaps.length;K++)z.__webglFramebuffer[$][K]=s.createFramebuffer()}else z.__webglFramebuffer[$]=s.createFramebuffer()}else{if(E.mipmaps.length>0){z.__webglFramebuffer=[];for(let $=0;$<E.mipmaps.length;$++)z.__webglFramebuffer[$]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(dt)for(let $=0,K=J.length;$<K;$++){let ut=n.get(J[$]);ut.__webglTexture===void 0&&(ut.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&ot(R)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let $=0;$<J.length;$++){let K=J[$];z.__webglColorRenderbuffer[$]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[$]);let ut=r.convert(K.format,K.colorSpace),It=r.convert(K.type),I=b(K.internalFormat,ut,It,K.normalized,K.colorSpace,R.isXRRenderTarget===!0),X=Ie(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,X,I,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+$,s.RENDERBUFFER,z.__webglColorRenderbuffer[$])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),ee(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(lt){e.bindTexture(s.TEXTURE_CUBE_MAP,et.__webglTexture),se(s.TEXTURE_CUBE_MAP,E);for(let $=0;$<6;$++)if(E.mipmaps.length>0)for(let K=0;K<E.mipmaps.length;K++)gt(z.__webglFramebuffer[$][K],R,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,K);else gt(z.__webglFramebuffer[$],R,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);y(E)?M(s.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let $=0,K=J.length;$<K;$++){let ut=J[$],It=n.get(ut),I=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(I=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(I,It.__webglTexture),se(I,ut),gt(z.__webglFramebuffer,R,ut,s.COLOR_ATTACHMENT0+$,I,0),y(ut)&&M(I)}e.unbindTexture()}else{let $=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&($=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture($,et.__webglTexture),se($,E),E.mipmaps.length>0)for(let K=0;K<E.mipmaps.length;K++)gt(z.__webglFramebuffer[K],R,E,s.COLOR_ATTACHMENT0,$,K);else gt(z.__webglFramebuffer,R,E,s.COLOR_ATTACHMENT0,$,0);y(E)?M($):E.mipmaps.length>0&&s.texParameteri($,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&de(R)}function U(R){let E=R.textures;for(let z=0,et=E.length;z<et;z++){let J=E[z];if(y(J)&&J.mipmapsAutoUpdate===!0){let lt=S(R),dt=n.get(J).__webglTexture;e.bindTexture(lt,dt),M(lt),e.unbindTexture()}}}let Ze=[];function pe(R){if(R.samples>0){if(ot(R)===!1){let E=R.textures,z=R.width,et=R.height,J=s.COLOR_BUFFER_BIT,lt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=n.get(R),$=E.length>1;if($)for(let ut=0;ut<E.length;ut++)e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ut=0;ut<E.length;ut++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(J|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(J|=s.STENCIL_BUFFER_BIT)),$){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,dt.__webglColorRenderbuffer[ut]);let It=n.get(E[ut]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,It,0)}s.blitFramebuffer(0,0,z,et,0,0,z,et,J,s.NEAREST),l===!0&&(Ze.length=0,Ze.push(s.COLOR_ATTACHMENT0+ut),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ze.push(lt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ze))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),$)for(let ut=0;ut<E.length;ut++){e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,dt.__webglColorRenderbuffer[ut]);let It=n.get(E[ut]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.TEXTURE_2D,It,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let E=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function Ie(R){return Math.min(i.maxSamples,R.samples)}function ot(R){let E=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ge(R){let E=a.render.frame;h.get(R)!==E&&(h.set(R,E),R.update())}function qt(R,E){let z=R.colorSpace,et=R.format,J=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==gs&&z!==Di&&(ve.getTransfer(z)===Te?(et!==ei||J!==An)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xt("WebGLTextures: Unsupported texture color space:",z)),E}function Qt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=jt,this.resetTextureUnits=j,this.getTextureUnits=ct,this.setTextureUnits=Et,this.setTexture2D=xt,this.setTexture2DArray=Rt,this.setTexture3D=Ht,this.setTextureCube=st,this.rebindTextures=ge,this.setupRenderTarget=be,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=ot,this.dispose=k}function Xv(s,t){function e(n,i=Di){let r,a=ve.getTransfer(i);if(n===An)return s.UNSIGNED_BYTE;if(n===$o)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ko)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ph)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===mh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===fh)return s.BYTE;if(n===dh)return s.SHORT;if(n===dr)return s.UNSIGNED_SHORT;if(n===Zo)return s.INT;if(n===ti)return s.UNSIGNED_INT;if(n===bn)return s.FLOAT;if(n===fn)return s.HALF_FLOAT;if(n===gh)return s.ALPHA;if(n===xh)return s.RGB;if(n===ei)return s.RGBA;if(n===ui)return s.DEPTH_COMPONENT;if(n===xi)return s.DEPTH_STENCIL;if(n===Rs)return s.RED;if(n===Jo)return s.RED_INTEGER;if(n===ts)return s.RG;if(n===jo)return s.RG_INTEGER;if(n===Qo)return s.RGBA_INTEGER;if(n===ha||n===ua||n===fa||n===da)if(a===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tl||n===el||n===nl||n===il)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===el)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sl||n===rl||n===al||n===ol||n===ll||n===pa||n===cl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sl||n===rl)return a===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===al)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ol)return r.COMPRESSED_R11_EAC;if(n===ll)return r.COMPRESSED_SIGNED_R11_EAC;if(n===pa)return r.COMPRESSED_RG11_EAC;if(n===cl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===vl||n===_l||n===yl||n===Ml||n===bl||n===Sl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ul)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ml)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_l)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ml)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wl||n===El||n===Tl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===wl)return a===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===El)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Al||n===Rl||n===ma||n===Cl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Al)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===As?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Yv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zv=`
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

}`,Vh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new qr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new We({vertexShader:Yv,fragmentShader:Zv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Bt(new hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wh=class extends fi{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,p=null,x=typeof XRWebGLBinding<"u",m=new Vh,g={},_=e.getContextAttributes(),y=null,M=null,S=[],b=[],v=new tt,w=null,C=null,A=new xn;A.viewport=new le;let L=new xn;L.viewport=new le;let F=[A,L],P=new qo,O=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let xt=S[Z];return xt===void 0&&(xt=new nr,S[Z]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(Z){let xt=S[Z];return xt===void 0&&(xt=new nr,S[Z]=xt),xt.getGripSpace()},this.getHand=function(Z){let xt=S[Z];return xt===void 0&&(xt=new nr,S[Z]=xt),xt.getHandSpace()};function V(Z){let xt=b.indexOf(Z.inputSource);if(xt===-1)return;let Rt=S[xt];Rt!==void 0&&(Rt.update(Z.inputSource,Z.frame,c||a),Rt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",Y);for(let Z=0;Z<S.length;Z++){let xt=b[Z];xt!==null&&(b[Z]=null,S[Z].disconnect(xt))}O=null,k=null,m.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(y),u=null,f=null,d=null,i=null,M=null,jt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(v.width,v.height,!1),C!==null){let Z=C.camera;Z.fov=C.fov,Z.zoom=C.zoom,Z.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(y=t.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",B),i.addEventListener("inputsourceschange",Y),_.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,Ht=null,st=null;_.depth&&(st=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=_.stencil?xi:ui,Ht=_.stencil?As:ti);let Gt={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Gt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new tn(f.textureWidth,f.textureHeight,{format:ei,type:An,depthTexture:new Ii(f.textureWidth,f.textureHeight,Ht,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Rt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,e,Rt),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new tn(u.framebufferWidth,u.framebufferHeight,{format:ei,type:An,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),jt.setContext(i),jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(Z){for(let xt=0;xt<Z.removed.length;xt++){let Rt=Z.removed[xt],Ht=b.indexOf(Rt);Ht>=0&&(b[Ht]=null,S[Ht].disconnect(Rt))}for(let xt=0;xt<Z.added.length;xt++){let Rt=Z.added[xt],Ht=b.indexOf(Rt);if(Ht===-1){for(let Gt=0;Gt<S.length;Gt++)if(Gt>=b.length){b.push(Rt),Ht=Gt;break}else if(b[Gt]===null){b[Gt]=Rt,Ht=Gt;break}if(Ht===-1)break}let st=S[Ht];st&&st.connect(Rt)}}function W(Z,xt){xt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(xt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let xt=Z.near,Rt=Z.far;m.texture!==null&&(m.depthNear>0&&(xt=m.depthNear),m.depthFar>0&&(Rt=m.depthFar)),P.near=L.near=A.near=xt,P.far=L.far=A.far=Rt,(O!==P.near||k!==P.far)&&(i.updateRenderState({depthNear:P.near,depthFar:P.far}),O=P.near,k=P.far),P.layers.mask=Z.layers.mask|6,A.layers.mask=P.layers.mask&-5,L.layers.mask=P.layers.mask&-3;let Ht=Z.parent,st=P.cameras;W(P,Ht);for(let Gt=0;Gt<st.length;Gt++)W(st[Gt],Ht);P.projectionMatrix.copy(A.projectionMatrix),P.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&Z.isPerspectiveCamera&&(C={camera:Z,fov:Z.fov,zoom:Z.zoom}),j(Z,P,Ht)};function j(Z,xt,Rt){Rt===null?Z.matrix.copy(xt.matrixWorld):(Z.matrix.copy(Rt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(xt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(xt.projectionMatrix),Z.projectionMatrixInverse.copy(xt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=_o*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(Z){return g[Z]};let ct=null;function Et(Z,xt){if(h=xt.getViewerPose(c||a),p=xt,h!==null){let Rt=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let Ht=!1;Rt.length!==P.cameras.length&&(P.cameras.length=0,Ht=!0);for(let Wt=0;Wt<Rt.length;Wt++){let se=Rt[Wt],_e=null;if(u!==null)_e=u.getViewport(se);else{let ht=d.getViewSubImage(f,se);_e=ht.viewport,Wt===0&&(t.setRenderTargetTextures(M,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(M))}let Q=F[Wt];Q===void 0&&(Q=new xn,Q.layers.enable(Wt),Q.viewport=new le,F[Wt]=Q),Q.matrix.fromArray(se.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(se.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(_e.x,_e.y,_e.width,_e.height),Wt===0&&(P.matrix.copy(Q.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ht===!0&&P.cameras.push(Q)}let st=i.enabledFeatures;if(st&&st.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let Wt=d.getDepthInformation(Rt[0]);Wt&&Wt.isValid&&Wt.texture&&m.init(Wt,i.renderState)}if(st&&st.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let Wt=0;Wt<Rt.length;Wt++){let se=Rt[Wt].camera;if(se){let _e=g[se];_e||(_e=new qr,g[se]=_e);let Q=d.getCameraImage(se);_e.sourceTexture=Q}}}}for(let Rt=0;Rt<S.length;Rt++){let Ht=b[Rt],st=S[Rt];Ht!==null&&st!==void 0&&st.update(Ht,xt,c||a)}ct&&ct(Z,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),p=null}let jt=new od;jt.setAnimationLoop(Et),this.setAnimationLoop=function(Z){ct=Z},this.dispose=function(){}}},$v=new fe,xd=new te;xd.set(-1,0,0,0,1,0,0,0,1);function Kv(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Eh(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,_,y,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&u(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,y):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===un&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===un&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),y=_.envMap,M=_.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4($v.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(xd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=y*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function u(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===un&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Jv(s,t,e,n){let i={},r={};function a(_,y){let M=y.program;n.uniformBlockBinding(_,M,i[_.id])}function o(_,y){let M=i[_.id];M===void 0&&(p(_),M=l(_),i[_.id]=M,_.addEventListener("dispose",m));let S=y.program;n.updateUBOMapping(_,S);let b=t.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){let y=s.createBuffer(),M=_.__size,S=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,M,S),s.bindBuffer(s.UNIFORM_BUFFER,null),y}function c(_){let y=i[_.id],M=_.uniforms,S=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let b=0,v=M.length;b<v;b++){let w=M[b];if(Array.isArray(w))for(let C=0,A=w.length;C<A;C++)h(w[C],b,C,S);else h(w,b,0,S)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(_,y,M,S){if(f(_,y,M,S)===!0){let b=_.__offset,v=_.value;if(Array.isArray(v)){let w=0;for(let C=0;C<v.length;C++){let A=v[C],L=x(A,!0);d(A,_.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,_.__data)}}function d(_,y,M){typeof _=="number"||typeof _=="boolean"?y[M]=_:_.isMatrix3?(y[M]=_.elements[0],y[M+1]=_.elements[1],y[M+2]=_.elements[2],y[M+3]=0,y[M+4]=_.elements[3],y[M+5]=_.elements[4],y[M+6]=_.elements[5],y[M+7]=0,y[M+8]=_.elements[6],y[M+9]=_.elements[7],y[M+10]=_.elements[8],y[M+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-M),M):_.toArray(y,M)}function f(_,y,M,S){let b=_.value,v=y+"_"+M;if(Array.isArray(b)){S[v]===void 0&&(S[v]=[]);let w=S[v],C=!1;for(let A=0;A<b.length;A++)u(b[A],w,A)===!0&&(C=!0);return C}return u(b,S,v)}function u(_,y,M){if(y[M]===void 0)return typeof _=="number"||typeof _=="boolean"?y[M]=_:ArrayBuffer.isView(_)?y[M]=_.slice():y[M]=_.clone(),!0;{let S=y[M];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return y[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function p(_){let y=_.uniforms,M=0,S=16;for(let v=0,w=y.length;v<w;v++){let C=Array.isArray(y[v])?y[v]:[y[v]];for(let A=0,L=C.length;A<L;A++){let F=C[A],P=Array.isArray(F.value)?F.value:[F.value],O=Array.isArray(y[v])||Array.isArray(F.value),k=M;for(let B=0,Y=P.length;B<Y;B++){let W=P[B],j=x(W,O),ct=M%S,Et=ct%j.boundary,jt=ct+Et;M+=Et,jt!==0&&S-jt<j.storage&&(M+=S-jt),B===0&&(k=M),M+=j.storage}let V=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new V((M-k)/Float32Array.BYTES_PER_ELEMENT),F.__offset=k}}let b=M%S;return b>0&&(M+=S-b),_.__size=M,_.__cache={},this}function x(_,y){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(_){let y=_.target;y.removeEventListener("dispose",m),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function g(){for(let _ in i)s.deleteBuffer(i[_]);i={},r={}}return{bind:a,update:o,dispose:g}}var jv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function Qv(){return vi===null&&(vi=new Yi(jv,16,16,ts,fn),vi.name="DFG_LUT",vi.minFilter=Je,vi.magFilter=Je,vi.wrapS=ci,vi.wrapT=ci,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var Fl=class{constructor(t={}){let{canvas:e=Rf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=An}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=u,m=new Set([Qo,jo,Jo]),g=new Set([An,ti,dr,As,$o,Ko]),_=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,b=null,v=[],w=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,F=null,P=null,O=null,k=null;this._outputColorSpace=an;let V=0,B=0,Y=null,W=-1,j=null,ct=new le,Et=new le,jt=null,Z=new zt(0),xt=0,Rt=e.width,Ht=e.height,st=1,Gt=null,Me=null,Wt=new le(0,0,Rt,Ht),se=new le(0,0,Rt,Ht),_e=!1,Q=new Zi,ht=new wo,at=!1,Ct=!1,gt=new fe,ee=new D,kt=new le,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function be(){return Y===null?st:1}let U=n;function Ze(T,N){return e.getContext(T,N)}let pe,Ie,ot,Ge,qt,Qt,R,E,z,et,J,lt,dt,$,K,ut,It,I,X,nt,rt,vt,yt;try{let T={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",re,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),U===null){let N="webgl2";if(U=Ze(N,T),U===null)throw Ze(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(T){throw e.removeEventListener("webglcontextlost",re,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Xt("WebGLRenderer: "+T.message),T}function Zt(){pe=new hx(U),pe.init(),rt=new Xv(U,pe),Ie=new Qg(U,pe,t,rt),ot=new Wv(U,pe),Ie.reversedDepthBuffer&&f&&ot.buffers.depth.setReversed(!0),P=U.createFramebuffer(),O=U.createFramebuffer(),k=U.createFramebuffer(),Ge=new dx(U),qt=new Pv,Qt=new qv(U,pe,ot,qt,Ie,rt,Ge),R=new cx(A),E=new fm(U),vt=new Jg(U,E),z=new ux(U,E,Ge,vt),et=new mx(U,z,E,vt,Ge),I=new px(U,Ie,Qt),K=new tx(qt),J=new Cv(A,R,pe,Ie,vt,K),lt=new Kv(A,qt),dt=new Lv,$=new Bv(pe),It=new Kg(A,R,ot,et,p,l),ut=new Vv(A,et,Ie),yt=new Jv(U,Ge,Ie,ot),X=new jg(U,pe,Ge),nt=new fx(U,pe,Ge),Ge.programs=J.programs,A.capabilities=Ie,A.extensions=pe,A.properties=qt,A.renderLists=dt,A.shadowMap=ut,A.state=ot,A.info=Ge}x!==An&&(C=new xx(x,e.width,e.height,o,i,r));let it=new Wh(A,U);this.xr=it,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let T=pe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=pe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(T){T===void 0||T===st||(st=T,this.setSize(Rt,Ht,!1))},this.getSize=function(T){return T.set(Rt,Ht)},this.setSize=function(T,N,q=!0){if(it.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=T,Ht=N,e.width=Math.floor(T*st),e.height=Math.floor(N*st),q===!0&&(e.style.width=T+"px",e.style.height=N+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(Rt*st,Ht*st).floor()},this.setDrawingBufferSize=function(T,N,q){Rt=T,Ht=N,st=q,e.width=Math.floor(T*q),e.height=Math.floor(N*q),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,N)},this.setEffects=function(T){if(x===An){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let N=0;N<T.length;N++)if(T[N].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ct)},this.getViewport=function(T){return T.copy(Wt)},this.setViewport=function(T,N,q,H){T.isVector4?Wt.set(T.x,T.y,T.z,T.w):Wt.set(T,N,q,H),ot.viewport(ct.copy(Wt).multiplyScalar(be()).round())},this.getScissor=function(T){return T.copy(se)},this.setScissor=function(T,N,q,H){T.isVector4?se.set(T.x,T.y,T.z,T.w):se.set(T,N,q,H),ot.scissor(Et.copy(se).multiplyScalar(be()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(T){ot.setScissorTest(_e=T)},this.setOpaqueSort=function(T){Gt=T},this.setTransparentSort=function(T){Me=T},this.getClearColor=function(T){return T.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,q=!0){let H=0;if(T){let G=!1;if(Y!==null){let pt=Y.texture.format;G=m.has(pt)}if(G){let pt=Y.texture.type,Lt=g.has(pt),mt=It.getClearColor(),wt=It.getClearAlpha(),Vt=mt.r,$t=mt.g,xe=mt.b;Lt?(_[0]=Vt,_[1]=$t,_[2]=xe,_[3]=wt,U.clearBufferuiv(U.COLOR,0,_)):(y[0]=Vt,y[1]=$t,y[2]=xe,y[3]=wt,U.clearBufferiv(U.COLOR,0,y))}else H|=U.COLOR_BUFFER_BIT}N&&(H|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(H|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&U.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),F=T},this.dispose=function(){e.removeEventListener("webglcontextlost",re,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),C!==null&&C.dispose(),It.dispose(),dt.dispose(),$.dispose(),Qt.dispose(),qt.dispose(),R.dispose(),et.dispose(),z.dispose(),vt.dispose(),yt.dispose(),J.dispose(),it.dispose(),it.removeEventListener("sessionstart",ru),it.removeEventListener("sessionend",au),os.stop()};function re(T){T.preventDefault(),bh("WebGLRenderer: Context Lost."),L=!0}function Ot(){bh("WebGLRenderer: Context Restored."),L=!1;let T=Ge.autoReset,N=ut.enabled,q=ut.autoUpdate,H=ut.needsUpdate,G=ut.type;Zt(),Ge.autoReset=T,ut.enabled=N,ut.autoUpdate=q,ut.needsUpdate=H,ut.type=G}function Mt(T){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function oe(T){let N=T.target;N.removeEventListener("dispose",oe),$e(N)}function $e(T){Gn(T),qt.remove(T)}function Gn(T){let N=qt.get(T).programs;N!==void 0&&(N.forEach(function(q){J.releaseProgram(q)}),(T.isShaderMaterial||T.isNodeMaterial)&&J.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,q,H,G,pt){N===null&&(N=de);let Lt=G.isMesh&&G.matrixWorld.determinantAffine()<0,mt=Wd(T,N,q,H,G);ot.setMaterial(H,Lt);let wt=q.index,Vt=1;if(H.wireframe===!0){if(wt=z.getWireframeAttribute(q),wt===void 0)return;Vt=2}let $t=q.drawRange,xe=q.attributes.position,Ft=$t.start*Vt,me=($t.start+$t.count)*Vt;pt!==null&&(Ft=Math.max(Ft,pt.start*Vt),me=Math.min(me,(pt.start+pt.count)*Vt)),wt!==null?(Ft=Math.max(Ft,0),me=Math.min(me,wt.count)):xe!=null&&(Ft=Math.max(Ft,0),me=Math.min(me,xe.count));let Ve=me-Ft;if(Ve<0||Ve===1/0)return;vt.setup(G,H,mt,q,wt);let Ne,Le=X;if(wt!==null&&(Ne=E.get(wt),Le=nt,Le.setIndex(Ne)),G.isMesh)H.wireframe===!0?(ot.setLineWidth(H.wireframeLinewidth*be()),Le.setMode(U.LINES)):Le.setMode(U.TRIANGLES);else if(G.isLine){let dn=H.linewidth;dn===void 0&&(dn=1),ot.setLineWidth(dn*be()),G.isLineSegments?Le.setMode(U.LINES):G.isLineLoop?Le.setMode(U.LINE_LOOP):Le.setMode(U.LINE_STRIP)}else G.isPoints?Le.setMode(U.POINTS):G.isSprite&&Le.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))Le.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let dn=G._multiDrawStarts,Dt=G._multiDrawCounts,yn=G._multiDrawCount,Ee=wt?E.get(wt).bytesPerElement:1,ls=qt.get(H).currentProgram.getUniforms();for(let pn=0;pn<yn;pn++)ls.setValue(U,"_gl_DrawID",pn),Le.render(dn[pn]/Ee,Dt[pn])}else if(G.isInstancedMesh)Le.renderInstances(Ft,Ve,G.count);else if(q.isInstancedBufferGeometry){let dn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Dt=Math.min(q.instanceCount,dn);Le.renderInstances(Ft,Ve,Dt)}else Le.render(Ft,Ve)};function su(T,N,q,H){F!==null&&T.isNodeMaterial&&F.setObject(H,T),at===!0&&K.setState(T,q,!1),T.transparent===!0&&T.side===Ue&&T.forceSinglePass===!1?(T.side=un,T.needsUpdate=!0,Er(T,N,H),T.side=kn,T.needsUpdate=!0,Er(T,N,H),T.side=Ue):Er(T,N,H)}this.compile=function(T,N,q=null){q===null&&(q=T),F!==null&&F.renderStart(T,N,q),b=$.get(q),b.init(N),w.push(b),q.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(b.pushLight(G),G.castShadow&&b.pushShadow(G))}),T!==q&&T.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(b.pushLight(G),G.castShadow&&b.pushShadow(G))}),b.setupLights(),F!==null&&F.updateLights(b.state.lightsArray),Ct=this.localClippingEnabled,at=K.init(this.clippingPlanes,Ct),at===!0&&K.setGlobalState(this.clippingPlanes,N),F!==null&&ut.render(b.state.shadowsArray,q,N);let H=new Set;return T.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let pt=G.material;if(pt)if(Array.isArray(pt))for(let Lt=0;Lt<pt.length;Lt++){let mt=pt[Lt];su(mt,q,N,G),H.add(mt)}else su(pt,q,N,G),H.add(pt)}),b=w.pop(),F!==null&&F.renderEnd(),H},this.compileAsync=function(T,N,q=null){let H=this.compile(T,N,q);return new Promise(G=>{function pt(){if(H.forEach(function(Lt){let wt=qt.get(Lt).currentProgram;(wt===void 0||wt.isReady())&&H.delete(Lt)}),H.size===0){G(T);return}setTimeout(pt,10)}pe.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let fc=null;function Gd(T){fc&&fc(T)}function ru(){os.stop()}function au(){os.start()}let os=new od;os.setAnimationLoop(Gd),typeof self<"u"&&os.setContext(self),this.setAnimationLoop=function(T){fc=T,it.setAnimationLoop(T),T===null?os.stop():os.start()},it.addEventListener("sessionstart",ru),it.addEventListener("sessionend",au),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(T,N);let q=it.enabled===!0&&it.isPresenting===!0,H=C!==null&&(Y===null||q)&&C.begin(A,Y);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(N),N=it.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,N,Y),b=$.get(T,w.length),b.init(N),b.state.textureUnits=Qt.getTextureUnits(),w.push(b),gt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ht.setFromArrayCamera(N):Q.setFromProjectionMatrix(gt,Un,N.reversedDepth),Ct=this.localClippingEnabled,at=K.init(this.clippingPlanes,Ct),S=dt.get(T,v.length),S.init(),v.push(S),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let Lt=A.xr.getDepthSensingMesh();Lt!==null&&dc(Lt,N,-1/0,A.sortObjects)}dc(T,N,0,A.sortObjects),S.finish(),F!==null&&F.updateLights(b.state.lightsArray),A.sortObjects===!0&&S.sort(Gt,Me),ge=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,ge&&It.addToRenderList(S,T),this.info.autoReset===!0&&this.info.reset(),at===!0&&K.beginShadows();let G=b.state.shadowsArray;if(ut.render(G,T,N),at===!0&&K.endShadows(),(H&&C.hasRenderPass())===!1){let Lt=S.opaque,mt=S.transmissive;if(b.setupLights(),N.isArrayCamera){let wt=N.cameras;if(mt.length>0)for(let Vt=0,$t=wt.length;Vt<$t;Vt++){let xe=wt[Vt];lu(Lt,mt,T,xe)}ge&&It.render(T);for(let Vt=0,$t=wt.length;Vt<$t;Vt++){let xe=wt[Vt];ou(S,T,xe,xe.viewport)}}else mt.length>0&&lu(Lt,mt,T,N),ge&&It.render(T),ou(S,T,N)}Y!==null&&B===0&&(Qt.updateMultisampleRenderTarget(Y),Qt.updateRenderTargetMipmap(Y)),H&&C.end(A),T.isScene===!0&&T.onAfterRender(A,T,N),vt.resetDefaultState(),W=-1,j=null,w.pop(),w.length>0?(b=w[w.length-1],Qt.setTextureUnits(b.state.textureUnits),at===!0&&K.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?S=v[v.length-1]:S=null,F!==null&&F.renderEnd()};function dc(T,N,q,H){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let Lt=N.isArrayCamera?ht:Q;if(!T.frustumCulled||T.intersectsFrustum(Lt)){H&&kt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(gt);let mt=et.update(T),wt=T.material;wt.visible&&S.push(T,mt,wt,q,kt.z,null,N)}}else if(T.isMesh||T.isLine||T.isPoints){let Lt=N.isArrayCamera?ht:Q;if(!T.frustumCulled||T.intersectsFrustum(Lt)){let mt=et.update(T),wt=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),kt.copy(T.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),kt.copy(mt.boundingSphere.center)),kt.applyMatrix4(T.matrixWorld).applyMatrix4(gt)),Array.isArray(wt)){let Vt=mt.groups;for(let $t=0,xe=Vt.length;$t<xe;$t++){let Ft=Vt[$t],me=wt[Ft.materialIndex];me&&me.visible&&S.push(T,mt,me,q,kt.z,Ft,N)}}else wt.visible&&S.push(T,mt,wt,q,kt.z,null,N)}}}let pt=T.children;for(let Lt=0,mt=pt.length;Lt<mt;Lt++)dc(pt[Lt],N,q,H)}function ou(T,N,q,H){let{opaque:G,transmissive:pt,transparent:Lt}=T;b.setupLightsView(q),at===!0&&K.setGlobalState(A.clippingPlanes,q),H&&ot.viewport(ct.copy(H)),G.length>0&&Pa(G,N,q),pt.length>0&&Pa(pt,N,q),Lt.length>0&&Pa(Lt,N,q),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function lu(T,N,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[H.id]===void 0){let Ft=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[H.id]=new tn(1,1,{generateMipmaps:!0,type:Ft?fn:An,minFilter:Ts,samples:Math.max(4,Ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}let pt=b.state.transmissionRenderTarget[H.id],Lt=H.viewport||ct;pt.setSize(Lt.z*A.transmissionResolutionScale,Lt.w*A.transmissionResolutionScale);let mt=A.getRenderTarget(),wt=A.getActiveCubeFace(),Vt=A.getActiveMipmapLevel();A.setRenderTarget(pt),A.getClearColor(Z),xt=A.getClearAlpha(),xt<1&&A.setClearColor(16777215,.5),A.clear(),ge&&It.render(q);let $t=A.toneMapping;A.toneMapping=zn;let xe=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),b.setupLightsView(H),at===!0&&K.setGlobalState(A.clippingPlanes,H),Pa(T,q,H),Qt.updateMultisampleRenderTarget(pt),Qt.updateRenderTargetMipmap(pt),pe.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let me=0,Ve=N.length;me<Ve;me++){let Ne=N[me],{object:Le,geometry:dn,material:Dt,group:yn}=Ne;if(Dt.side===Ue&&Le.layers.test(H.layers)){let Ee=Dt.side;Dt.side=un,Dt.needsUpdate=!0,cu(Le,q,H,dn,Dt,yn),Dt.side=Ee,Dt.needsUpdate=!0,Ft=!0}}Ft===!0&&(Qt.updateMultisampleRenderTarget(pt),Qt.updateRenderTargetMipmap(pt))}A.setRenderTarget(mt,wt,Vt),A.setClearColor(Z,xt),xe!==void 0&&(H.viewport=xe),A.toneMapping=$t}function Pa(T,N,q){let H=N.isScene===!0?N.overrideMaterial:null;for(let G=0,pt=T.length;G<pt;G++){let Lt=T[G],{object:mt,geometry:wt,group:Vt}=Lt,$t=Lt.material;$t.allowOverride===!0&&H!==null&&($t=H),mt.layers.test(q.layers)&&cu(mt,N,q,wt,$t,Vt)}}function cu(T,N,q,H,G,pt){F!==null&&G.isNodeMaterial&&F.setObject(T,G),T.onBeforeRender(A,N,q,H,G,pt),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),G.onBeforeRender(A,N,q,H,T,pt),G.transparent===!0&&G.side===Ue&&G.forceSinglePass===!1?(G.side=un,G.needsUpdate=!0,A.renderBufferDirect(q,N,H,G,T,pt),G.side=kn,G.needsUpdate=!0,A.renderBufferDirect(q,N,H,G,T,pt),G.side=Ue):A.renderBufferDirect(q,N,H,G,T,pt),T.onAfterRender(A,N,q,H,G,pt)}function hu(T){let N=0;for(let q of T)q.texture!==null&&N++;return N}function Er(T,N,q){N.isScene!==!0&&(N=de);let H=qt.get(T),G=b.state.lights,pt=b.state.shadowsArray,Lt=G.state.version,mt=J.getParameters(T,G.state,pt,N,q,b.state.lightProbeGridArray),wt=J.getProgramCacheKey(mt),Vt=H.programs;H.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;let $t=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;H.envMap=R.get(T.envMap||H.environment,$t),H.envMapRotation=H.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,Vt===void 0&&(T.addEventListener("dispose",oe),Vt=new Map,H.programs=Vt,H.programVariants=new Map);let xe=Vt.get(wt);if(xe!==void 0){if(H.currentProgram===xe&&H.lightsStateVersion===Lt)return fu(T,mt),xe}else mt.uniforms=J.getUniforms(T),F!==null&&T.isNodeMaterial&&F.build(T,q,mt),T.onBeforeCompile(mt,A),xe=J.acquireProgram(mt,wt),Vt.set(wt,xe),H.uniforms=mt.uniforms;let Ft=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ft.clippingPlanes=K.uniform),fu(T,mt),H.needsLights=Xd(T),H.lightsStateVersion=Lt,H.needsLights&&(Ft.ambientLightColor.value=G.state.ambient,Ft.sunLights.value=G.state.sun,Ft.sunLightShadows.value=G.state.sunShadow,Ft.directionalLights.value=G.state.directional,Ft.directionalLightShadows.value=G.state.directionalShadow,Ft.spotLights.value=G.state.spot,Ft.spotLightShadows.value=G.state.spotShadow,Ft.rectAreaLights.value=G.state.rectArea,Ft.ltc_1.value=G.state.rectAreaLTC1,Ft.ltc_2.value=G.state.rectAreaLTC2,Ft.pointLights.value=G.state.point,Ft.pointLightShadows.value=G.state.pointShadow,Ft.hemisphereLights.value=G.state.hemi,Ft.sunShadowMatrix.value=G.state.sunShadowMatrix,Ft.sunShadowCascade.value=G.state.sunShadowCascade,Ft.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ft.spotLightMatrix.value=G.state.spotLightMatrix,Ft.spotLightMap.value=G.state.spotLightMap,Ft.pointShadowMatrix.value=G.state.pointShadowMatrix),H.numLightProbeGrids=hu(b.state.lightProbeGridArray),H.currentProgram=xe,H.uniformsList=null,xe}function Vd(T,N,q,H,G){let pt=qt.get(T),Lt=pt.currentProgram.id+","+H+","+G,mt=pt.programVariants.get(Lt);return mt===void 0?(mt=Er(T,N,q),pt.programVariants.set(Lt,mt)):(pt.currentProgram=mt,pt.uniformsList=null,pt.outputColorSpace=H,pt.toneMapping=G),mt}function uu(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=mr.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function fu(T,N){let q=qt.get(T);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function Wd(T,N,q,H,G){N.isScene!==!0&&(N=de),Qt.resetTextureUnits();let pt=N.fog,Lt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,mt=Y===null?A.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:ve.workingColorSpace,wt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Vt=R.get(H.envMap||Lt,wt),$t=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,xe=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ft=!!q.morphAttributes.position,me=!!q.morphAttributes.normal,Ve=!!q.morphAttributes.color,Ne=zn;H.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Ne=A.toneMapping);let Le=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,dn=Le!==void 0?Le.length:0,Dt=qt.get(H),yn=b.state.lights;if(at===!0&&(Ct===!0||T!==j)){let Oe=T===j&&H.id===W;K.setState(H,T,Oe)}let Ee=!1,ls=!1;H.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==yn.state.version||G.isBatchedMesh&&Dt.batching===!1||!G.isBatchedMesh&&Dt.batching===!0||G.isBatchedMesh&&Dt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Dt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Dt.instancing===!1||!G.isInstancedMesh&&Dt.instancing===!0||G.isSkinnedMesh&&Dt.skinning===!1||!G.isSkinnedMesh&&Dt.skinning===!0||G.isInstancedMesh&&Dt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Dt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Dt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Dt.instancingMorph===!1&&G.morphTexture!==null||Dt.envMap!==Vt||H.fog===!0&&Dt.fog!==pt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==K.numPlanes||Dt.numIntersection!==K.numIntersection)||Dt.vertexAlphas!==$t||Dt.vertexTangents!==xe||Dt.morphTargets!==Ft||Dt.morphNormals!==me||Dt.morphColors!==Ve||Dt.morphTargetsCount!==dn||Dt.numLightProbeGrids!==hu(b.state.lightProbeGridArray)?Ee=!0:(Dt.outputColorSpace!==mt||Dt.toneMapping!==Ne)&&(ls=!0):(Ee=!0,Dt.__version=H.version);let pn=Dt.currentProgram;(Ee===!0||ls===!0)&&(pn=ls===!0?Vd(H,N,G,mt,Ne):Er(H,N,G),F&&H.isNodeMaterial&&F.onUpdateProgram(H,pn,Dt));let Ia=!1,Hi=!1,cs=!1,ye=pn.getUniforms(),rn=Dt.uniforms;if(ot.useProgram(pn.program)&&(Ia=!0,Hi=!0,cs=!0),H.id!==W&&(W=H.id,Hi=!0),Ia||j!==T){ot.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ye.setValue(U,"projectionMatrix",T.projectionMatrix),ye.setValue(U,"viewMatrix",T.matrixWorldInverse);let Qe=ye.map.cameraPosition;Qe!==void 0&&Qe.setValue(U,ee.setFromMatrixPosition(T.matrixWorld)),Ie.logarithmicDepthBuffer&&ye.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ye.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),j!==T&&(j=T,Hi=!0,cs=!0)}if(Dt.needsLights&&(yn.state.sunShadowMap.length>0&&ye.setValue(U,"sunShadowMap",yn.state.sunShadowMap,Qt),yn.state.directionalShadowMap.length>0&&ye.setValue(U,"directionalShadowMap",yn.state.directionalShadowMap,Qt),yn.state.spotShadowMap.length>0&&ye.setValue(U,"spotShadowMap",yn.state.spotShadowMap,Qt),yn.state.pointShadowMap.length>0&&ye.setValue(U,"pointShadowMap",yn.state.pointShadowMap,Qt)),G.isSkinnedMesh){ye.setOptional(U,G,"bindMatrix"),ye.setOptional(U,G,"bindMatrixInverse");let Oe=G.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),ye.setValue(U,"boneTexture",Oe.boneTexture,Qt))}G.isBatchedMesh&&(ye.setOptional(U,G,"batchingTexture"),ye.setValue(U,"batchingTexture",G._matricesTexture,Qt),ye.setOptional(U,G,"batchingIdTexture"),ye.setValue(U,"batchingIdTexture",G._indirectTexture,Qt),ye.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&ye.setValue(U,"batchingColorTexture",G._colorsTexture,Qt));let Vn=q.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&I.update(G,q,pn),(Hi||Dt.receiveShadow!==G.receiveShadow)&&(Dt.receiveShadow=G.receiveShadow,ye.setValue(U,"receiveShadow",G.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(rn.envMapIntensity.value=N.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=Qv()),Hi){if(ye.setValue(U,"toneMappingExposure",A.toneMappingExposure),Dt.needsLights&&qd(rn,cs),pt&&H.fog===!0&&lt.refreshFogUniforms(rn,pt),lt.refreshMaterialUniforms(rn,H,st,Ht,b.state.transmissionRenderTarget[T.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let Oe=M,Qe=0;for(let ai of b.state.lightProbeGridArray)ai.texture!==null&&(Oe.textures[Qe]=ai.texture,Oe.min[Qe]=ai.boundingBox.min,Oe.max[Qe]=ai.boundingBox.max,Oe.resolution[Qe]=ai.resolution,Oe.intensity[Qe]=ai.intensity,Qe++);for(let ai in Oe)Oe[ai].length=Qe;rn.probesSH.value=Oe.textures,rn.probesMin.value=Oe.min,rn.probesMax.value=Oe.max,rn.probesResolution.value=Oe.resolution,rn.probesIntensity.value=Oe.intensity}mr.upload(U,uu(Dt),rn,Qt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(mr.upload(U,uu(Dt),rn,Qt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ye.setValue(U,"center",G.center),ye.setValue(U,"modelViewMatrix",G.modelViewMatrix),ye.setValue(U,"normalMatrix",G.normalMatrix),ye.setValue(U,"modelMatrix",G.matrixWorld),H.uniformsGroups!==void 0){let Oe=H.uniformsGroups;for(let Qe=0,ai=Oe.length;Qe<ai;Qe++){let pu=Oe[Qe];yt.update(pu,pn),yt.bind(pu,pn)}}return pn}function qd(T,N){T.ambientLightColor.needsUpdate=N,T.sunLights.needsUpdate=N,T.sunLightShadows.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function Xd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(T,N,q){let H=qt.get(T);H.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),qt.get(T.texture).__webglTexture=N,qt.get(T.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,N){let q=qt.get(T);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,q=0){Y=T,V=N,B=q;let H=null,G=!1,pt=!1;if(T){let mt=qt.get(T);if(mt.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(U.FRAMEBUFFER,mt.__webglFramebuffer),ct.copy(T.viewport),Et.copy(T.scissor),jt=T.scissorTest,ot.viewport(ct),ot.scissor(Et),ot.setScissorTest(jt),W=-1;return}else if(mt.__webglFramebuffer===void 0)Qt.setupRenderTarget(T);else if(mt.__hasExternalTextures)Qt.rebindTextures(T,qt.get(T.texture).__webglTexture,qt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let $t=T.depthTexture;if(mt.__boundDepthTexture!==$t){if($t!==null&&qt.has($t)&&(T.width!==$t.image.width||T.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(T)}}let wt=T.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(pt=!0);let Vt=qt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Vt[N])?H=Vt[N][q]:H=Vt[N],G=!0):T.samples>0&&Qt.useMultisampledRTT(T)===!1?H=qt.get(T).__webglMultisampledFramebuffer:Array.isArray(Vt)?H=Vt[q]:H=Vt,ct.copy(T.viewport),Et.copy(T.scissor),jt=T.scissorTest}else ct.copy(Wt).multiplyScalar(st).round(),Et.copy(se).multiplyScalar(st).round(),jt=_e;if(q!==0&&(H=P),ot.bindFramebuffer(U.FRAMEBUFFER,H)&&ot.drawBuffers(T,H),ot.viewport(ct),ot.scissor(Et),ot.setScissorTest(jt),G){let mt=qt.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,mt.__webglTexture,q)}else if(pt){let mt=N;for(let wt=0;wt<T.textures.length;wt++){let Vt=qt.get(T.textures[wt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+wt,Vt.__webglTexture,q,mt)}}else if(T!==null&&q!==0){let mt=qt.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,mt.__webglTexture,q)}W=-1};function du(T){let N=qt.get(T);return(N.__readFormat!==T.format||N.__readType!==T.type)&&(N.__readFormat=T.format,N.__readType=T.type,N.__formatReadable=Ie.textureFormatReadable(T.format),N.__typeReadable=Ie.textureTypeReadable(T.type)),N}this.readRenderTargetPixels=function(T,N,q,H,G,pt,Lt,mt=0){if(!(T&&T.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=qt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Lt!==void 0&&(wt=wt[Lt]),Array.isArray(wt)&&(wt=wt[0]),wt){let Vt=ot.getBoundFramebuffer(U.READ_FRAMEBUFFER);ot.bindFramebuffer(U.READ_FRAMEBUFFER,wt);try{let $t=T.textures[mt],xe=$t.format,Ft=$t.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+mt);let me=du($t);if(me.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(me.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-H&&q>=0&&q<=T.height-G&&U.readPixels(N,q,H,G,rt.convert(xe),rt.convert(Ft),pt)}finally{ot.bindFramebuffer(U.READ_FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(T,N,q,H,G,pt,Lt,mt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=qt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Lt!==void 0&&(wt=wt[Lt]),Array.isArray(wt)&&(wt=wt[0]),wt)if(N>=0&&N<=T.width-H&&q>=0&&q<=T.height-G){let Vt=ot.getBoundFramebuffer(U.READ_FRAMEBUFFER);ot.bindFramebuffer(U.READ_FRAMEBUFFER,wt);let $t=T.textures[mt],xe=$t.format,Ft=$t.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+mt);let me=du($t);if(me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ve),U.bufferData(U.PIXEL_PACK_BUFFER,pt.byteLength,U.STREAM_READ),U.readPixels(N,q,H,G,rt.convert(xe),rt.convert(Ft),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(U.READ_FRAMEBUFFER,Vt);let Ne=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Pf(U,Ne,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ve),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,pt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Ve),U.deleteSync(Ne),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,N=null,q=0){let H=Math.pow(2,-q),G=Math.floor(T.image.width*H),pt=Math.floor(T.image.height*H),Lt=N!==null?N.x:0,mt=N!==null?N.y:0;Qt.setTexture2D(T,0),ot.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,Lt,mt,G,pt),ot.unbindTexture()},this.copyTextureToTexture=function(T,N,q=null,H=null,G=0,pt=0){let Lt,mt,wt,Vt,$t,xe,Ft,me,Ve,Ne=T.isCompressedTexture?T.mipmaps[pt]:T.image;if(q!==null)Lt=q.max.x-q.min.x,mt=q.max.y-q.min.y,wt=q.isBox3?q.max.z-q.min.z:1,Vt=q.min.x,$t=q.min.y,xe=q.isBox3?q.min.z:0;else{let ye=Math.pow(2,-G);Lt=Math.floor(T.width*ye),mt=Math.floor(T.height*ye),T.isDataArrayTexture?wt=Ne.depth:T.isData3DTexture?wt=Math.floor(Ne.depth*ye):wt=1,Vt=0,$t=0,xe=0}H!==null?(Ft=H.x,me=H.y,Ve=H.z):(Ft=0,me=0,Ve=0);let Le=rt.convert(N.format),dn=rt.convert(N.type),Dt;N.isData3DTexture?(Qt.setTexture3D(N,0),Dt=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Qt.setTexture2DArray(N,0),Dt=U.TEXTURE_2D_ARRAY):(Qt.setTexture2D(N,0),Dt=U.TEXTURE_2D),ot.activeTexture(U.TEXTURE0),ot.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),ot.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ot.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let yn=ot.getParameter(U.UNPACK_ROW_LENGTH),Ee=ot.getParameter(U.UNPACK_IMAGE_HEIGHT),ls=ot.getParameter(U.UNPACK_SKIP_PIXELS),pn=ot.getParameter(U.UNPACK_SKIP_ROWS),Ia=ot.getParameter(U.UNPACK_SKIP_IMAGES);ot.pixelStorei(U.UNPACK_ROW_LENGTH,Ne.width),ot.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ne.height),ot.pixelStorei(U.UNPACK_SKIP_PIXELS,Vt),ot.pixelStorei(U.UNPACK_SKIP_ROWS,$t),ot.pixelStorei(U.UNPACK_SKIP_IMAGES,xe);let Hi=T.isDataArrayTexture||T.isData3DTexture,cs=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){let ye=qt.get(T),rn=qt.get(N),Vn=qt.get(ye.__renderTarget),Oe=qt.get(rn.__renderTarget);ot.bindFramebuffer(U.READ_FRAMEBUFFER,Vn.__webglFramebuffer),ot.bindFramebuffer(U.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Qe=0;Qe<wt;Qe++)Hi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,qt.get(T).__webglTexture,G,xe+Qe),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,qt.get(N).__webglTexture,pt,Ve+Qe)),U.blitFramebuffer(Vt,$t,Vt+Lt,$t+mt,Ft,me,Ft+Lt,me+mt,U.DEPTH_BUFFER_BIT,U.NEAREST);ot.bindFramebuffer(U.READ_FRAMEBUFFER,null),ot.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||T.isRenderTargetTexture||qt.has(T)){let ye=qt.get(T),rn=qt.get(N);ot.bindFramebuffer(U.READ_FRAMEBUFFER,O),ot.bindFramebuffer(U.DRAW_FRAMEBUFFER,k);for(let Vn=0;Vn<wt;Vn++)Hi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ye.__webglTexture,G,xe+Vn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ye.__webglTexture,G),cs?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,rn.__webglTexture,pt,Ve+Vn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,rn.__webglTexture,pt),G!==0?U.blitFramebuffer(Vt,$t,Vt+Lt,$t+mt,Ft,me,Ft+Lt,me+mt,U.COLOR_BUFFER_BIT,U.NEAREST):cs?U.copyTexSubImage3D(Dt,pt,Ft,me,Ve+Vn,Vt,$t,Lt,mt):U.copyTexSubImage2D(Dt,pt,Ft,me,Vt,$t,Lt,mt);ot.bindFramebuffer(U.READ_FRAMEBUFFER,null),ot.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else cs?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(Dt,pt,Ft,me,Ve,Lt,mt,wt,Le,dn,Ne.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(Dt,pt,Ft,me,Ve,Ne.width,Ne.height,wt,Le,Ne.data):U.texSubImage3D(Dt,pt,Ft,me,Ve,Lt,mt,wt,Le,dn,Ne):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,pt,Ft,me,Lt,mt,Le,dn,Ne.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,pt,Ft,me,Ne.width,Ne.height,Le,Ne.data):U.texSubImage2D(U.TEXTURE_2D,pt,Ft,me,Lt,mt,Le,dn,Ne);ot.pixelStorei(U.UNPACK_ROW_LENGTH,yn),ot.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ee),ot.pixelStorei(U.UNPACK_SKIP_PIXELS,ls),ot.pixelStorei(U.UNPACK_SKIP_ROWS,pn),ot.pixelStorei(U.UNPACK_SKIP_IMAGES,Ia),pt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(Dt),ot.unbindTexture()},this.initRenderTarget=function(T){qt.get(T).__webglFramebuffer===void 0&&Qt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Qt.setTextureCube(T,0):T.isData3DTexture?Qt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Qt.setTexture2DArray(T,0):Qt.setTexture2D(T,0),ot.unbindTexture()},this.resetState=function(){V=0,B=0,Y=null,ot.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var t_="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",kl=(s,t)=>new We({vertexShader:t_,fragmentShader:s,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1}),zl=class{constructor(t){this.r=t,this.quad=new Bt(new hn(2,2),null),this.quad.frustumCulled=!1,this.scene=new xs,this.scene.add(this.quad),this.cam=new bs(-1,1,1,-1,0,1),this.levels=5,this.bloomOn=!0,this.samples=4,this.first=kl(`uniform sampler2D t; uniform vec2 px; varying vec2 vUv;
      void main(){ vec3 c = vec3(0.); float w = 0.;
        for(int i=0;i<4;i++){ vec2 o = vec2(float(i&1)*2.-1., float(i>>1)*2.-1.)*px; vec3 s = texture2D(t, vUv+o).rgb; if(!(s.r+s.g+s.b < 1e5)) s = vec3(0.); s = clamp(s, 0., 24.); float l = max(s.r,max(s.g,s.b)); float k = 1./(1.+l*.35); c += s*k*smoothstep(.62,1.5,l); w += k; }
        gl_FragColor = vec4(c/w, 1.); }`,{t:{value:null},px:{value:new tt}}),this.down=kl(`uniform sampler2D t; uniform vec2 px; varying vec2 vUv;
      void main(){ vec3 c = texture2D(t,vUv).rgb*4.; c += texture2D(t,vUv+px).rgb + texture2D(t,vUv-px).rgb + texture2D(t,vUv+vec2(px.x,-px.y)).rgb + texture2D(t,vUv+vec2(-px.x,px.y)).rgb; gl_FragColor = vec4(c/8.,1.); }`,{t:{value:null},px:{value:new tt}}),this.up=kl(`uniform sampler2D t, b; uniform vec2 px; uniform float k; varying vec2 vUv;
      void main(){ vec3 c = texture2D(t,vUv+vec2(-px.x*2.,0.)).rgb + texture2D(t,vUv+vec2(px.x*2.,0.)).rgb + texture2D(t,vUv+vec2(0.,px.y*2.)).rgb + texture2D(t,vUv-vec2(0.,px.y*2.)).rgb;
        c += 2.*(texture2D(t,vUv+px).rgb + texture2D(t,vUv-px).rgb + texture2D(t,vUv+vec2(px.x,-px.y)).rgb + texture2D(t,vUv+vec2(-px.x,px.y)).rgb);
        gl_FragColor = vec4(texture2D(b,vUv).rgb + c/12.*k, 1.); }`,{t:{value:null},b:{value:null},px:{value:new tt},k:{value:1}}),this.u={t:{value:null},b:{value:null},time:{value:0},bloom:{value:.5},blur:{value:0},ca:{value:0},vig:{value:1},sat:{value:1},flash:{value:new le(1,1,1,0)},tint:{value:new D(1,1,1)},lift:{value:new D(0,0,0)},center:{value:new tt(.5,.52)},exposure:{value:1.12},asp:{value:.5},dof:{value:new le(.5,.5,.2,0)}},this.comp=kl(`uniform sampler2D t, b; uniform float time, bloom, blur, ca, vig, sat, exposure, asp; uniform vec4 flash, dof; uniform vec3 tint, lift; uniform vec2 center; varying vec2 vUv;
      vec3 aces(vec3 x){ x *= .62; return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
      void main(){
        vec2 d = vUv - center; float r2 = dot(d*vec2(asp*1.6,1.), d*vec2(asp*1.6,1.));
        vec3 c;
        if (blur > .003 || ca > .003) {
          float j = h(gl_FragCoord.xy + time) ; c = vec3(0.); float edge = smoothstep(.02,.34,r2);
          for(int i=0;i<7;i++){ float f = (float(i)+j)/7.; float s = 1. - f*blur*.13*edge; vec2 q = center + d*s; float k = ca*.012*(.25+r2*3.);
            c += vec3(texture2D(t,q+d*k).r, texture2D(t,q).g, texture2D(t,q-d*k).b); }
          c /= 7.;
        } else c = texture2D(t, vUv).rgb;
        if (dof.w > .01) { float q = length((vUv-dof.xy)*vec2(asp,1.)); float k = smoothstep(dof.z, dof.z*2.6, q)*dof.w; if (k > .02) { vec3 a = c; float W = 1.; float j = h(gl_FragCoord.xy)*6.283; for(int i=0;i<18;i++){ float f = float(i)+.5, r = sqrt(f/18.)*.017*k, g = f*2.39996+j; vec3 s = min(texture2D(t, vUv+vec2(cos(g)/asp,sin(g))*r).rgb, vec3(6.)); float w = 1.+dot(s,vec3(.5)); a += s*w; W += w; } c = a/W; } }
        if(!(c.r+c.g+c.b < 1e5)) c = vec3(.02); c = max(c, 0.); vec3 bl = texture2D(b, vUv).rgb; c += bl*bloom;
        c *= exposure*tint; c = mix(vec3(dot(c,vec3(.2126,.7152,.0722))), c, sat);
        c = aces(c + lift);
        c *= mix(1., 1.-smoothstep(.08,.62,r2)*.62, vig);
        c = pow(c, vec3(1./2.2));
        c = mix(c, c*c*(3.-2.*c), .28);
        c += (h(gl_FragCoord.xy*.7+fract(time)*61.)-.5)*.022;
        c = mix(c, flash.rgb, flash.a);
        gl_FragColor = vec4(c, 1.); }`,this.u)}resize(t,e){this.dispose(),this.w=t,this.h=e,this.u.asp.value=t/e;let n={type:fn,magFilter:Je,minFilter:Je,depthBuffer:!1};this.main=new tn(t,e,{...n,depthBuffer:!0,samples:this.samples}),this.d=[],this.p=[];let i=t>>1,r=e>>1;for(let a=0;a<this.levels;a++)this.d.push(new tn(Math.max(2,i),Math.max(2,r),n)),a<this.levels-1&&this.p.push(new tn(Math.max(2,i),Math.max(2,r),n)),i>>=1,r>>=1}dispose(){this.main?.dispose(),this.d?.forEach(t=>t.dispose()),this.p?.forEach(t=>t.dispose())}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}render(t,e,n=[]){let i=this.r,r=this.main;r.viewport.set(0,0,this.w,this.h),r.scissorTest=!1,i.setRenderTarget(r),i.clear(),i.render(t,e);for(let h of n){let d=Math.round(h.x*this.w),f=Math.round(h.y*this.h),u=Math.round(h.w*this.w),p=Math.round(h.h*this.h);r.viewport.set(d,f,u,p),r.scissor.set(d,f,u,p),r.scissorTest=!0,i.setRenderTarget(r);let x=i.shadowMap.autoUpdate;i.shadowMap.autoUpdate=!1,i.clear(),i.render(h.scene,h.cam),i.shadowMap.autoUpdate=x}r.viewport.set(0,0,this.w,this.h),r.scissorTest=!1;let a=i.autoClear;i.autoClear=!1;let o=this.main.texture,l=this.first;l.uniforms.t.value=o,l.uniforms.px.value.set(1/this.w,1/this.h),this.pass(l,this.d[0]);for(let h=1;h<this.levels;h++){let d=this.d[h-1];this.down.uniforms.t.value=d.texture,this.down.uniforms.px.value.set(.75/d.width,.75/d.height),this.pass(this.down,this.d[h])}let c=this.d[this.levels-1];for(let h=this.levels-2;h>=0;h--)this.up.uniforms.t.value=c.texture,this.up.uniforms.b.value=this.d[h].texture,this.up.uniforms.px.value.set(.6/c.width,.6/c.height),this.up.uniforms.k.value=h===0?.9:1,this.pass(this.up,this.p[h]),c=this.p[h];this.u.t.value=o,this.u.b.value=c.texture,this.pass(this.comp,null),i.autoClear=a}};var he={uS:{value:0},uStorm:{value:0},uB:{value:new le},uTime:{value:0},uLamp:{value:new le(1,.62,.3,1)},uLampG:{value:new le(32,8.4,6.4,1)},uNeon:{value:1},uTun:{value:0},uFlash:{value:0},uFog:{value:new zt(.02,.02,.05)},uFogD:{value:.006},uWet:{value:1},uTR:{value:new le(-1e5,-1e5,-1e5,-1e5)},uTail:{value:new le(1,.05,.02,0)},uTailP:{value:new D(0,.8,2.2)}},Hl="uniform vec4 uB; vec3 bend(vec3 p){ float d = max(0., -p.z-6.), e = max(0., p.z-3.); p.x += uB.x*d*d + uB.y*d*d*d + uB.x*e*e*.6; p.y += uB.z*d*d + uB.w*d*d*d; return p; }",ni="float h1(float n){ return fract(sin(n*127.1)*43758.5453); } float h2(vec2 p){ p = fract(p*vec2(.1031,.1030)); p += dot(p, p.yx+33.33); return fract((p.x+p.y)*p.x*37.7); } float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); } float fbm(vec2 p){ return n2(p)*.5+n2(p*2.03+7.1)*.25+n2(p*4.1+3.7)*.125+n2(p*8.3+1.3)*.0625; } vec3 hue(float h){ return .5+.5*cos(6.28318*(h+vec3(0.,.33,.67))); }",Ls=`
uniform float uS, uTime, uNeon, uTun, uFlash; uniform vec4 uLamp, uLampG, uTail; uniform vec3 uTailP;
// lamps stand on both sides every uLampG.x metres, uLampG.y high, uLampG.z out
vec3 roadLight(vec3 p, vec3 N, float wrap){ float G = uLampG.x, z0 = p.z - mod(p.z - uS, G); vec3 c = vec3(0.); for(int i=0;i<2;i++){ for(int j=0;j<2;j++){ vec3 L = vec3(j==0?-uLampG.z:uLampG.z, uLampG.y, z0+float(i)*G) - p; float d2 = dot(L,L); L *= inversesqrt(d2); c += uLamp.rgb * max(0., (dot(N,L)+wrap)/(1.+wrap)) * 46./(d2+18.); } }
  float n = p.z - uS; for(int j=0;j<2;j++){ float sd = j==0?-1.:1.; float k = floor((n+sd*7.)/26.); vec3 col = pow(hue(h1(k+sd*31.)), vec3(1.6)); vec3 L = normalize(vec3(sd*9.,2.6, (k+.5)*26.-sd*7.-n)); c += col*uNeon*max(0.,(dot(N,L)+wrap)/(1.+wrap))*.55*smoothstep(26.,0.,abs((k+.5)*26.-sd*7.-n)*1.7); }
  c += vec3(.75,.85,1.2)*uFlash*(.4+max(0.,N.y)); return c*uLamp.a; }
vec3 roadRefl(vec3 p, vec3 R, float ro){ vec3 c = vec3(0.); float G = uLampG.x; if(R.y>.03){ float t = (uLampG.y-p.y)/R.y; vec3 q = p+R*t; float dz = mod(q.z-uS+G*.5,G)-G*.5, dx = abs(q.x)-uLampG.z; float w = .28+ro*t*.5; float a = max(0.,1.-length(vec2(dx/(w+.55),dz/(w+1.1*uLampG.w)))); c += uLamp.rgb*a*a*7.5/(1.+t*.05); }
  if(uNeon>.01 && abs(R.x)>.05){ float sd = sign(R.x), t = (sd*13.-p.x)/R.x; vec3 q = p+R*t; if(q.y>0.&&q.y<26.){ float z = q.z-uS+sd*7.; float k = floor(z/13.); float f = z/13.-k; float r = h1(k+sd*31.); float y0 = 2.+r*9., hh = 2.5+h1(k*3.+sd)*8.; float e = .05+ro*.5; float a = smoothstep(0.,e,f-.18)*smoothstep(0.,e,.62-f)*smoothstep(-e*8.,e*8.,q.y-y0)*smoothstep(-e*8.,e*8.,y0+hh-q.y); vec3 col = pow(hue(h1(k*7.+sd*3.)),vec3(1.6)); c += col*a*uNeon*(1.1+r*1.6)*smoothstep(150.,20.,t)*.8; } }
  c += vec3(.8,.9,1.3)*uFlash*.5*smoothstep(-.1,.6,R.y); return c*uLamp.a; }
`;function Ni(s,{lit:t=!0,refl:e=.6,vert:n="",frag:i="",pre:r="",vpre:a="",uni:o={},key:l=""}={}){return s.onBeforeCompile=c=>{Object.assign(c.uniforms,he,o),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
${Hl}
uniform float uS,uTime; varying vec3 vWp; ${a}`).replace("#include <project_vertex>",`
      vec4 mvPosition = vec4(transformed,1.);
      #ifdef USE_INSTANCING
        mvPosition = instanceMatrix*mvPosition;
      #endif
      vec4 wp_ = modelMatrix*mvPosition; ${n} vWp = wp_.xyz; wp_.xyz = bend(wp_.xyz); mvPosition = viewMatrix*wp_; gl_Position = projectionMatrix*mvPosition;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
${ni}
${Ls}
uniform vec3 uFog; uniform float uFogD; varying vec3 vWp; ${r}`).replace("#include <opaque_fragment>",`
      ${t?`{ vec3 wn = inverseTransformDirection(normal, viewMatrix), wv = normalize(vWp-cameraPosition); outgoingLight += diffuseColor.rgb*roadLight(vWp,wn,.1)*.55*(1.-metalnessFactor*.6); float fr = ${e.toFixed(2)}*(.06+.94*pow(clamp(1.-max(0.,-dot(wv,wn)),0.,1.),4.)+metalnessFactor*.5); outgoingLight += roadRefl(vWp,reflect(wv,wn),roughnessFactor)*fr*(1.-roughnessFactor); }`:""}
      ${i}
      { float fd = length(vWp-cameraPosition); outgoingLight = mix(uFog, outgoingLight, exp(-fd*fd*uFogD*uFogD)); }
      #include <opaque_fragment>`)},s.customProgramCacheKey=()=>"road"+l+t+e+n.length+i.length+r.length+a.length,s}function ii(s){let t=s>>>0,e=()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return e.range=(n,i)=>n+(i-n)*e(),e.pick=n=>n[Math.floor(e()*n.length)],e.chance=n=>e()<n,e.weighted=n=>{let i=0;for(let a of n)i+=a[1];let r=e()*i;for(let a of n)if((r-=a[1])<=0)return a[0];return n[0][0]},e}var Ut=(s,t,e)=>s<t?t:s>e?e:s,Tt=(s,t,e)=>s+(t-s)*e,Ds=s=>(s=Ut(s,0,1),s*s*(3-2*s)),Pe=(s,t,e,n)=>Tt(s,t,1-Math.exp(-e*n));var yi=D,Gl=Math.PI*2,ue=class{constructor(){this.p=[],this.n=[],this.c=[],this.a=[],this.i=[]}add(t,e,{rough:n=.5,metal:i=0,glow:r=0,m:a=null}={}){a&&(t=t.clone().applyMatrix4(a)),t.attributes.normal||t.computeVertexNormals();let o=t.attributes.position,l=t.attributes.normal,c=this.p.length/3,h=e.isColor?e:new zt(e),d=t.attributes.color;for(let u=0;u<o.count;u++){this.p.push(o.getX(u),o.getY(u),o.getZ(u)),this.n.push(l.getX(u),l.getY(u),l.getZ(u)),d?this.c.push(d.getX(u),d.getY(u),d.getZ(u)):this.c.push(h.r,h.g,h.b);let p=t.attributes.aux;p?this.a.push(p.getX(u),p.getY(u),p.getZ(u)):this.a.push(n,i,r)}let f=t.index;if(f)for(let u=0;u<f.count;u++)this.i.push(f.getX(u)+c);else for(let u=0;u<o.count;u++)this.i.push(u+c);return this}box(t,e,n,i,r,a,o,l={}){let c=l.r?yd(t,e,n,l.r):new On(t,e,n);return l.rx&&c.rotateX(l.rx),l.ry&&c.rotateY(l.ry),l.rz&&c.rotateZ(l.rz),c.translate(i,r,a),this.add(c,o,l)}cyl(t,e,n,i,r,a,o={}){let l=new en(o.r2??t,t,e,o.seg||20);return o.ax==="x"&&l.rotateZ(Math.PI/2),o.ax==="z"&&l.rotateX(Math.PI/2),o.rz&&l.rotateZ(o.rz),l.translate(n,i,r),this.add(l,a,o)}geo(){let t=new Ae;return t.setAttribute("position",new Nt(this.p,3)),t.setAttribute("normal",new Nt(this.n,3)),t.setAttribute("color",new Nt(this.c,3)),t.setAttribute("aux",new Nt(this.a,3)),t.setIndex(this.i),t}};function yd(s,t,e,n,i=3){let r=i*2+1,a=new On(1,1,1,r,r,r),o=a.attributes.position,l=a.attributes.normal,c=new yi,h=new yi,d=s/2-n,f=t/2-n,u=e/2-n;n=Math.min(n,s/2,t/2,e/2);let p=(x,m)=>{let g=Math.round((x+.5)*r),_=g<=i?g/i-1:(g-i-1)/i;return[Math.sign(x)*m,_]};for(let x=0;x<o.count;x++){let[m,g]=p(o.getX(x),d),[_,y]=p(o.getY(x),f),[M,S]=p(o.getZ(x),u);c.set(Math.tan(g*Math.PI/4),Math.tan(y*Math.PI/4),Math.tan(S*Math.PI/4)).normalize(),h.set(m,_,M).addScaledVector(c,n),l.setXYZ(x,c.x,c.y,c.z),o.setXYZ(x,h.x,h.y,h.z)}return a}var Re=(s={})=>{let t=new Qn({vertexColors:!0,roughness:1,metalness:1,envMapIntensity:s.env??.8,side:s.side??kn});Ni(t,{refl:s.refl??1,vpre:"attribute vec3 aux; varying vec3 vAux;",vert:"vAux = aux;"+(s.vert||""),pre:"varying vec3 vAux; uniform float uBrake;",uni:{uBrake:s.brake||{value:0}},frag:"if(vAux.z>0.) outgoingLight = diffuseColor.rgb*(vAux.z>8. ? mix(1.1,vAux.z,uBrake) : vAux.z);"+(s.frag||""),key:"kit"+(s.key||"")});let e=t.onBeforeCompile;return t.onBeforeCompile=n=>{e(n),n.fragmentShader=n.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor = vAux.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor = vAux.y;")},t};function Md(s,t,e,n={}){let r=new Ae,a=[],o=[],l=[],c=[],h=53,d=new zt(t),f=new zt(.006,.008,.012),u=n.sub||5,p=(y,M,S,b,v)=>.5*(2*M+(-y+S)*v+(2*y-5*M+4*S-b)*v*v+(-y+3*M-3*S+b)*v*v*v),x=[];for(let y=0;y<s.length-1;y++)for(let M=0;M<(y===s.length-2?u+1:u);M++){let S=M/u,b=v=>p(s[Math.max(0,y-1)][v],s[y][v],s[y+1][v],s[Math.min(s.length-1,y+2)][v],S);x.push([0,1,2,3,4,5,6,7].map(b))}for(let[y,M,S,b,v,w,C,A]of x){let L=[[S*.93,M],[S*.985,Tt(M,b,.35)],[S,b],[Tt(S,w,.45),Tt(b,v,.72)],[w,v],[Tt(w,A,.5)+.02,Tt(v,C,.5)],[A,Tt(v,C,.93)],[A*.55,C],[0,C+.012]],F=[];for(let P=0;P<=26;P++){let O=P/26*(L.length-1),k=Math.min(L.length-2,O|0),V=O-k,B=Y=>p(L[Math.max(0,k-1)][Y],L[k][Y],L[k+1][Y],L[Math.min(L.length-1,k+2)][Y],V);F.push([Math.max(0,B(0)),B(1),O])}F[26][0]=0;for(let P=-26;P<=26;P++){let O=F[26-Math.abs(P)],k=O[0]*(P<0?-1:1);a.push(k,O[1],y);let V=e(y,O[2],O[1],Math.abs(k)),B=V?f:d;o.push(B.r,B.g,B.b),l.push(V?.03:.2,V?.1:n.metal??.55,0)}}let m=x.length;for(let y=0;y<m-1;y++)for(let M=0;M<h-1;M++){let S=y*h+M;c.push(S,S+h,S+1,S+1,S+h,S+h+1)}for(let y of[0,m-1]){let M=a.length/3,S=0,b=0;for(let v=0;v<h;v++)b+=a[(y*h+v)*3+1]/h;a.push(0,b,x[y][0]+(y?.05:-.05)),o.push(d.r,d.g,d.b),l.push(.25,n.metal??.55,0);for(let v=0;v<h;v++){let w=(y*h+v)*3;a.push(a[w],a[w+1],a[w+2]),o.push(d.r,d.g,d.b),l.push(.25,n.metal??.55,0)}for(let v=0;v<h;v++){let w=M+1+v,C=M+1+(v+1)%h;y?c.push(M,C,w):c.push(M,w,C)}}r.setAttribute("position",new Nt(a,3)),r.setAttribute("color",new Nt(o,3)),r.setAttribute("aux",new Nt(l,3)),r.setIndex(c),r.computeVertexNormals();let g=r.attributes.normal,_=0;for(let y=0;y<g.count;y++)r.attributes.position.getY(y)>.9&&(_+=g.getY(y));if(_<0){for(let y=0;y<c.length;y+=3){let M=c[y];c[y]=c[y+1],c[y+1]=M}r.setIndex(c),r.computeVertexNormals()}return r}var e_=(s,t)=>[[s*.62,-t/2],[s*.93,-t/2],[s,-t*.38],[s,t*.38],[s*.93,t/2],[s*.62,t/2]].map(e=>new tt(e[0],e[1]));function _a(s,t,e,n,i,r,a=10132644,o=5){let l=Math.sign(t),c=new fe().makeRotationZ(-Math.PI/2*l).setPosition(t,e,n);s.add(new Tn(e_(i,r),26),328966,{rough:.85,m:c});let h=new en(i*.63,i*.63,r*.5,22);h.translate(0,r*.1,0),s.add(h,789520,{rough:.4,metal:.8,m:c});let d=new Xe(i*.61,i*.045,8,26);d.rotateX(Math.PI/2),d.translate(0,r*.44,0),s.add(d,a,{rough:.2,metal:.95,m:c});for(let u=0;u<o;u++)for(let p of[-.17,.17]){let x=new On(i*.58,r*.16,i*.085);x.translate(i*.31,r*.4,0),x.rotateY(u/o*Gl+p),s.add(x,a,{rough:.2,metal:.95,m:c})}let f=new en(i*.12,i*.14,r*.2,12);f.translate(0,r*.42,0),s.add(f,a,{rough:.2,metal:.95,m:c})}var n_=(s,t,e,n)=>{let i=new ue;return _a(i,1e-4,0,0,s,t,e,n),i.geo()};function bd(){let s=new Ce,t=new ue,e=new zt(.42,.004,.012),n=[[-2.34,.34,.6,.5,.6,.5,.64,.3],[-2.18,.22,.86,.52,.7,.72,.74,.5],[-1.7,.2,.97,.58,.8,.8,.82,.55],[-1.05,.21,.955,.62,.87,.8,.895,.56],[-.62,.2,.94,.64,.91,.79,.97,.6],[-.05,.2,.94,.65,.93,.78,1.24,.6],[.45,.2,.95,.67,.94,.79,1.27,.61],[1,.21,.99,.7,.96,.8,1.19,.6],[1.55,.24,1.03,.72,.97,.82,1.02,.62],[2,.3,1,.72,.95,.84,.975,.66],[2.26,.42,.93,.7,.9,.82,.935,.66]];t.add(Md(n,e,(u,p,x)=>u>-.95&&u<1.42&&p>4.55&&p<5.75&&x>.95||u>-.98&&u<-.16&&p>5.6&&x>.93||u>.86&&u<1.62&&p>5.75&&x>1,{metal:.5}),e);for(let u of[-1.42,1.42])for(let p of[-1,1]){let x=new Xe(.385,.05,8,22,Math.PI);x.rotateY(Math.PI/2),x.translate(p*(u>0?.995:.945),.335,u),t.add(x,e,{rough:.25,metal:.5});let m=new en(.385,.385,.24,26);m.rotateZ(Math.PI/2),m.translate(p*(u>0?.925:.872),.335,u),t.add(m,65793,{rough:.9})}t.box(1.78,.12,4.1,0,.2,0,328967,{rough:.6,r:.05});for(let u of[-1,1]){t.box(.09,.09,2.1,u*.97,.19,0,526346,{rough:.3,metal:.4,r:.03}),t.box(.05,.02,.5,u*.985,.72,.6,657932,{rough:.3});let p=yd(.23,.13,.15,.05);p.translate(u*1.06,.99,-.5),t.add(p,e,{rough:.2,metal:.5})}t.box(1.62,.3,.09,0,.73,2.27,394760,{rough:.12,metal:.3,r:.04}),t.box(1.54,.026,.03,0,.835,2.325,16716808,{glow:9.5});for(let u of[-1,1])for(let[p,x]of[[.645,.098],[.4,.082]]){let m=new Xe(x,.021,10,30);m.translate(u*p,.715,2.322),t.add(m,16716294,{glow:9.2});let g=new en(x*.45,x*.45,.02,20);g.rotateX(Math.PI/2),g.translate(u*p,.715,2.324),t.add(g,16722448,{glow:8.6})}t.box(1.75,.26,.16,0,.47,2.24,e,{rough:.24,metal:.5,r:.06}),t.box(1.3,.17,.2,0,.29,2.22,263173,{rough:.5});for(let u=-3;u<=3;u++)t.box(.018,.15,.3,u*.17,.27,2.26,1381658,{rough:.3,metal:.6});for(let u of[-1,1])for(let p of[.72,.57]){let x=new en(.058,.058,.2,20,1,!0);x.rotateX(Math.PI/2),x.translate(u*p,.31,2.31),t.add(x,13159636,{rough:.12,metal:1});let m=new Xe(.058,.009,8,22);m.translate(u*p,.31,2.41),t.add(m,15265010,{rough:.08,metal:1});let g=new ir(.054,18);g.translate(u*p,.31,2.33),t.add(g,0,{rough:1})}{let u=new Jn;u.moveTo(-.13,0),u.quadraticCurveTo(-.1,.05,.05,.035),u.lineTo(.15,.05),u.lineTo(.15,.035),u.quadraticCurveTo(0,0,-.13,0);let p=new Qr(u,{depth:1.72,bevelEnabled:!1,curveSegments:8});p.translate(0,0,-.86),p.rotateY(-Math.PI/2),p.scale(1,1,1),p.translate(0,1.13,2.12),t.add(p,526347,{rough:.22,metal:.4});for(let x of[-1,1])t.box(.03,.22,.12,x*.5,1.04,2.02,657932,{rough:.3,metal:.5,rx:-.3}),t.box(.02,.17,.34,x*.87,1.11,2.13,e,{rough:.22,metal:.5})}for(let u of[-1,1])t.box(.34,.07,.1,u*.6,.61,-2.17,15398143,{glow:5,ry:u*.28}),t.box(.3,.16,.1,u*.62,.4,-2.2,328966,{rough:.4}),t.box(.05,.03,.62,u*.42,.86,-1.35,460552,{rough:.4});t.box(.9,.16,.1,0,.38,-2.31,328966,{rough:.4}),t.box(1.7,.035,.3,0,.2,-2.22,657932,{rough:.3,metal:.4});let i={value:0},r=new Bt(t.geo(),Re({brake:i,refl:1.15,env:1}));r.castShadow=r.receiveShadow=!0,s.add(r),s.userData.brake=i;{let u=document.createElement("canvas");u.width=256,u.height=128;let p=u.getContext("2d");p.fillStyle="#eef0ea",p.fillRect(0,0,256,128),p.fillStyle="#17452b",p.textAlign="center",p.font="900 30px Zen,sans-serif",p.fillText("\u7518\u5473 330",128,38),p.font="900 74px Zen,sans-serif",p.fillText("2-26",142,108),p.font="700 32px Zen,sans-serif",p.fillText("\u3077",30,92);let x=new $i(u);x.colorSpace=an;let m=new Bt(new hn(.36,.18),new $n({map:x,color:9079434}));m.position.set(0,.5,2.33),s.add(m),s.userData.plate=[u,x]}let a=n_(.335,.26,12172486,5),o=Re({});s.userData.wheels=[];for(let u of[-1.42,1.42])for(let p of[-1,1]){let x=new Ce,m=new Bt(a,o);p<0&&(x.rotation.y=Math.PI),x.add(m),x.position.set(p*(u>0?.93:.88),.335,u),s.add(x),s.userData.wheels.push([x,m,p,u<0])}let l=new ue,c=[[0,.035],[.78,.035],[.9,.05],[1.02,.1],[1.06,.118],[1.075,.11],[1.03,.07],[.9,.012],[.78,0],[0,0]].map(u=>new tt(u[0],u[1]));l.add(new Tn(c,72),16053496,{rough:.06,metal:.25});let h=new Xe(1.064,.011,8,90);h.rotateX(Math.PI/2),h.translate(0,.116,0),l.add(h,16762976,{rough:.1,metal:1});let d=new Bt(l.geo(),Re({refl:1.3}));d.receiveShadow=!0,s.userData.dish=d,d.position.set(0,1.285,.36),s.add(d);let f=new ue;for(let u of[-1,1])for(let p of[-.1,.8])f.cyl(.045,.1,u*.42,1.26,p,1052692,{rough:.4});return s.add(new Bt(f.geo(),o)),s}var vd=[14211806,1316380,9080984,1454186,7999510,15262936,2771516,4211788];function Sd(s,t=0){let e=new ue,n=(r,a,o,l=.3,c=.12)=>e.box(l,c,.05,r,a,o,16716294,{glow:3.2}),i=vd[t%vd.length];if(s==="taxi"||s==="sedan"||s==="kei"){let r=s==="kei"?.74:1,a=s==="taxi"?1.12:s==="kei"?1.18:1,o=s==="taxi"?[658452,15245328,809524][t%3]:i,l=s==="kei"?.74:.9,c=m=>m*r,h=m=>.2+(m-.2)*a,d=s==="kei"?[[-1.7,.3,.62,.5,.8,.6,.84,.4],[-1.55,.22,.72,.55,.95,.66,.98,.45],[-1.1,.2,.74,.6,1.02,.67,1.12,.5],[-.7,.2,.74,.62,1.05,.67,1.62,.55],[0,.2,.74,.62,1.05,.67,1.72,.57],[1,.2,.74,.62,1.05,.67,1.7,.57],[1.55,.22,.73,.62,1.05,.67,1.6,.56],[1.7,.32,.68,.6,1.02,.63,1.45,.52]]:[[-2.3,.36,.66,.52,.66,.5,.7,.3],[-2.15,.24,.84,.56,.78,.7,.82,.45],[-1.5,.2,.9,.62,.9,.76,.94,.5],[-.95,.2,.9,.64,.95,.77,1.02,.55],[-.3,.2,.9,.65,.97,.77,1.42,.57],[.5,.2,.9,.66,.98,.77,1.46,.58],[1.05,.2,.9,.66,1,.77,1.34,.56],[1.6,.22,.9,.67,1,.78,1.06,.56],[2.15,.28,.88,.66,.96,.76,1,.55],[2.32,.42,.8,.64,.88,.7,.92,.5]].map(m=>[m[0],m[1],m[2],h(m[3]),h(m[4]),m[5],h(m[6]),m[7]]),f=s==="kei"?[-1.15,1.5]:[-1.05,1.55];e.add(Md(d,o,(m,g,_)=>m>f[0]&&m<f[1]&&_>(s==="kei"?1.06:h(.985))&&(g<5.7||m<(s==="kei"?-.72:-.36)||m>(s==="kei"?1.5:.8)),{metal:.35}),o);let u=d[0][0],p=d[d.length-1][0],x=s==="kei"?1.12:1.4;for(let m of[-x,x])for(let g of[-1,1])_a(e,g*(l-.1),.31,m,s==="kei"?.28:.32,.2,7896196,5);for(let m of[-1,1])s==="kei"?e.box(.09,.42,.06,m*.62,.92,p-.04,16716294,{glow:3}):n(m*.62,h(.78),p-.01,.36,.13),e.box(.3,.1,.06,m*l*.66,s==="kei"?.74:.64,u+.06,16773848,{glow:4});e.box(.36,.17,.02,0,s==="kei"?.62:.58,p+.035,s==="kei"?15253536:14211280,{rough:.5}),e.box(l*1.9,.14,.1,0,.34,p-.02,1052692,{rough:.5}),s==="taxi"&&e.box(.44,.15,.2,0,h(1.46)+.09,.05,16769162,{glow:2.6,r:.05})}else if(s==="van"){let r=i;e.box(1.76,1.55,4.5,0,1.12,.1,r,{rough:.3,metal:.2,r:.16}),e.box(1.6,.62,.06,0,1.45,2.33,263688,{rough:.04,r:.02}),e.box(1.79,.5,2.9,0,1.45,-.2,263688,{rough:.04,r:.1});for(let a of[-1,1])e.box(.13,.6,.06,a*.76,1.05,2.33,16716294,{glow:3});e.box(1.5,.1,.1,0,.48,2.36,1315864,{rough:.5}),e.box(.36,.17,.02,0,.8,2.36,14211280);for(let a of[-1.4,1.5])for(let o of[-1,1])_a(e,o*.82,.32,a,.32,.2,7369852)}else if(s==="truck"||s==="tanker"){if(e.box(2.2,.22,8.2,0,.72,.1,789520,{rough:.6}),e.box(2.3,2.1,1.7,0,1.75,-3.35,i,{rough:.3,metal:.2,r:.18}),e.box(2.32,.7,.8,0,2.15,-3.75,263688,{rough:.04,r:.06}),s==="truck"){let r=[15263980,1854106,12591136,14725152][t%4];e.box(2.34,2.6,6.1,0,2.15,1.05,r,{rough:.38,metal:.1,r:.05}),e.box(.02,2.3,.03,0,2.15,4.12,2236966);for(let a of[-1,1])e.box(.03,2.4,.04,a*1.1,2.15,4.12,10132642,{metal:.9,rough:.3}),e.box(.04,1.9,.05,a*.45,2.1,4.13,12106948,{metal:1,rough:.25});for(let a=0;a<6;a++)for(let o of[-1,1])e.box(.05,.05,.08,o*1.18,3.38,-1.6+a*1.05,16752672,{glow:3})}else{let r=new vs(1.12,4.6,10,32);r.rotateX(Math.PI/2),r.translate(0,1.95,1.1),e.add(r,14212324,{rough:.12,metal:.95});for(let a of[-.8,1.1,3]){let o=new Xe(1.13,.03,6,32);o.translate(0,1.95,a),e.add(o,7369852,{metal:1,rough:.2})}}e.box(2.2,.16,.1,0,.62,4.15,13158604,{metal:.8,rough:.3});for(let r of[-1,1])e.box(.5,.15,.06,r*.78,.8,4.18,16716294,{glow:3.4}),e.box(.12,.14,.06,r*.45,.8,4.18,16752672,{glow:1.6}),e.box(.4,.55,.03,r*.85,.42,3.9,328966,{rough:.9});for(let r of[-3.1,2.1,3.15])for(let a of[-1,1])_a(e,a*.98,.46,r,.46,.3,9080470,6)}else if(s==="bus"){let r=[1723048,11541544,1605738][t%3];e.box(2.42,2.7,10.6,0,1.85,0,15263456,{rough:.3,metal:.15,r:.16}),e.box(2.45,.5,10.4,0,.95,0,r,{rough:.3,metal:.2,r:.1}),e.box(2.46,.85,9.4,0,2.1,0,2102280,{rough:.05,r:.1});for(let a=0;a<8;a++)for(let o of[-1,1])e.box(.02,.6,.85,o*1.235,2.1,-4+a*1.13,16760944,{glow:.55});e.box(2,.85,.05,0,2.15,5.3,263688,{rough:.04}),e.box(1.5,.26,.04,0,2.86,5.31,16748576,{glow:1.6});for(let a of[-1,1])e.box(.18,.5,.06,a*1.02,1.1,5.31,16716294,{glow:3.2});for(let a of[-3.5,3.2])for(let o of[-1,1])_a(e,o*1.05,.48,a,.48,.3,9080470,6)}else if(s==="ufo"){let r=[[0,0],[.5,.02],[1.1,.22],[1.5,.42],[1.52,.5],[1.05,.72],[.72,.8]].map(c=>new tt(c[0],c[1])),a=new Tn(r,40);a.scale(1,1,1.3),a.translate(0,.55,0),e.add(a,10134712,{rough:.16,metal:.95});let o=new De(.72,26,14,0,Gl,0,Math.PI/2);o.scale(1,.95,1.2),o.translate(0,1.32,0),e.add(o,1062952,{rough:.03,metal:.2});for(let c=0;c<12;c++){let h=c/12*Gl,d=new De(.09,10,8);d.translate(Math.cos(h)*1.38,.98,Math.sin(h)*1.8),e.add(d,[4259760,16732352,5284095][c%3],{glow:3.4})}let l=new en(.5,.62,.05,24);l.translate(0,.53,0),e.add(l,6356944,{glow:3})}else if(s==="camel"){let a={rough:.85},o=(c,h,d,f,u,p)=>{let x=new De(1,18,14);x.scale(f,u,p),x.translate(c,h,d),e.add(x,12093512,a)};o(0,1.35,0,.42,.46,.95),o(0,1.82,.3,.27,.3,.33),o(0,1.82,-.38,.27,.3,.33);let l=new mi(new Kn(new yi(0,1.35,-.8),new yi(0,1.15,-1.5),new yi(0,2.05,-1.6)),10,.16,10);e.add(l,12093512,a),o(0,2.12,-1.78,.15,.16,.3);for(let c of[-1,1])for(let h of[-.6,.65])e.cyl(.09,1.1,c*.22,.55,h,12093512,a);e.box(.06,.06,.02,0,1.45,.97,16716294,{glow:3}),e.box(.5,.1,.6,0,1.85,-.04,10097696,{rough:.8,r:.04})}return e.geo()}var i_=()=>{let s=new ue,t=new De(1,36,18,0,Gl,0,Math.PI/2);t.scale(.62,-.3,.9);let e=t.clone();e.scale(.95,.9,.95);let n=t;s.add(n,15790838,{rough:.05,metal:1});{let o=e.index.array;for(let l=0;l<o.length;l+=3){let c=o[l];o[l]=o[l+1],o[l+1]=c}}s.add(e,14738666,{rough:.06,metal:1});let i=new Xe(1,.025,8,48);i.rotateX(Math.PI/2),i.scale(.615,1,.895),s.add(i,16777215,{rough:.05,metal:1});let r=new mi(new ar([new yi(0,-.02,.86),new yi(0,.16,1.25),new yi(0,.12,2.2),new yi(0,.02,3.3),new yi(0,.06,3.9)]),30,.07,10);r.scale(1.3,.7,1),s.add(r,15790838,{rough:.06,metal:1});let a=new De(1,16,10);return a.scale(.17,.05,.34),a.translate(0,.07,3.85),s.add(a,15790838,{rough:.06,metal:1}),s.geo()},_d="{ float r_ = 1.-abs(dot(inverseTransformDirection(normal,viewMatrix),normalize(cameraPosition-vWp))); outgoingLight += vec3(.75,.32,1.35)*pow(clamp(r_,0.,1.),2.)*.75; }",Vl=class{constructor(){let t=this.g=new Ce,e=[];for(let u=0;u<=18;u++){let p=u/18;e.push(new tt(Tt(.66,.27,Math.pow(p,.75))+.05*Math.sin(p*9),.62+p*1.5))}let n=new Tn(e,40),i=n.attributes.position;for(let u=0;u<i.count;u++){let p=i.getX(u),x=i.getY(u),m=i.getZ(u),g=Math.atan2(m,p),_=1+.11*Math.cos(g*9)*(2.12-x)*.7;i.setXYZ(u,p*_,x+.06*Math.cos(g*5)*(2.12-x),m*_*.82)}n.computeVertexNormals(),this.u={flap:{value:0}};let r=new ue;r.add(n,1314844,{rough:.75});let a=Re({side:Ue,vert:"float q_ = max(0.,2.3-transformed.y); wp_.z += q_*(.22+.1*sin(uTime*13.+transformed.y*5.+transformed.x*4.))*1.1; wp_.x += q_*.07*sin(uTime*17.+transformed.y*6.);",frag:_d,key:"cloak"});this.cloak=new Bt(r.geo(),a),t.add(this.cloak);let o=new ue,l=new De(.34,26,18);l.scale(.95,1.12,1);{let u=l.attributes.position;for(let p=0;p<u.count;p++){let x=u.getY(p),m=u.getZ(p);x>.1&&u.setZ(p,m+(x-.1)*.55)}l.computeVertexNormals()}l.translate(0,2.36,0),o.add(l,1314844,{rough:.75});let c=new De(.255,22,16);c.scale(1,1.1,.5),c.translate(0,2.33,-.24),o.add(c,65794,{rough:1});for(let u of[-1,1]){let p=new De(.043,12,8);p.scale(1.25,.8,.5),p.rotateZ(-u*.3),p.translate(u*.1,2.38,-.365),o.add(p,16767072,{glow:6})}let h=new Xe(.085,.012,6,20,Math.PI);h.rotateZ(Math.PI),h.translate(0,2.25,-.36),o.add(h,16767072,{glow:3});{let u=new hn(.62,.66,8,8),p=u.attributes.position;for(let x=0;x<p.count;x++){let m=p.getX(x),g=p.getY(x);p.setXYZ(x,m*(1-(g+.33)*.75),g,-.03*Math.cos(m*16)+m*m*.7)}u.computeVertexNormals(),u.rotateY(Math.PI),u.translate(0,1.72,-.44),o.add(u,16052456,{rough:.8})}o.add(new Xe(.2,.035,8,24).rotateX(Math.PI/2).translate(0,2.05,-.03),16052456,{rough:.8});let d=Re({side:Ue,frag:_d,key:"rim"});t.add(new Bt(o.geo(),d)),this.legs=[-1,1].map(u=>{let p=new Ce,x=new ue;x.cyl(.085,.52,0,-.26,0,1710624,{rough:.8});let m=new Ce,g=new ue;return g.cyl(.07,.5,0,-.25,0,14727320,{rough:.7}),g.box(.17,.13,.36,0,-.52,-.08,15214640,{rough:.4,r:.05}),g.box(.18,.05,.38,0,-.585,-.08,16777215,{rough:.5}),m.add(new Bt(g.geo(),d)),m.position.y=-.5,p.add(new Bt(x.geo(),d),m),p.position.set(u*.17,1.1,0),t.add(p),[p,m,u]}),this.arm=new Ce;let f=new ue;f.cyl(.1,.75,0,.3,-.12,1314844,{rough:.75,r2:.07});{let u=new De(.1,14,10);u.translate(0,.7,-.12),f.add(u,16052456,{rough:.6})}this.arm.add(new Bt(f.geo(),d)),this.spoon=new Bt(i_(),Re({refl:1.6,env:1.4,side:Ue})),this.spoon.scale.setScalar(.92),this.spoon.position.set(0,.7,-.12),this.spoon.rotation.x=Math.PI/2;{let u=new Ce;this.sp=u,u.position.set(0,.7,-.12),this.spoon.position.set(0,3.1,0),u.add(this.spoon),this.arm.add(u)}this.arm.position.set(0,1.75,0),t.add(this.arm),t.traverse(u=>{u.frustumCulled=!1,u.isMesh&&(u.castShadow=!0)}),t.visible=!1,this.bit=null}update(t,e,n,i){let r=this.g;if(r.visible=!!t,!t)return;let a=n*(7+e*.16);for(let[d,f,u]of this.legs){let p=a+(u>0?0:Math.PI);d.rotation.x=Math.sin(p)*(t.y>0?.5:1.05)-.1,f.rotation.x=-.35-Math.max(0,Math.cos(p))*1.5}r.position.set(t.x,t.y+Math.abs(Math.sin(a))*.16,t.z),r.rotation.set(-.24,0,-t.side*.1);let o=t.side,l=.5,c=.6,h=0;if(t.st==="wind"){let d=Math.min(1,t.t/.7);l=Tt(.5,-.35,d),c=Tt(.6,-.95,d)}else if(t.st==="swing"){let d=Math.min(1,t.t/.17);l=Tt(-.35,-.25,d),c=Tt(-.95,1.55,d*d),t.t>.3&&(c=Tt(1.55,.6,(t.t-.3)/.25),l=Tt(-.25,.5,(t.t-.3)/.25))}else l=.35+Math.sin(a)*.12,c=-.45;this.arm.position.x=-o*.3,this.arm.rotation.set(l*.7-.15,0,o*c),this.spoon.rotation.set(Math.PI/2,0,o*1.1)}},wd=()=>{let s=new ue,t=[[.24,0],[.24,.03],[.17,.04],[.035,.72],[.02,.73]];s.add(new Tn(t.slice(2,4).map(e=>new tt(...e)),20),16726536,{rough:.45,glow:.35});for(let[e,n]of[[.22,.36],[.46,.58]]){let i=r=>Tt(.17,.035,(r-.04)/.68)+.006;s.add(new en(i(n),i(e),n-e,20,1,!0).translate(0,(e+n)/2,0),16777215,{rough:.3,glow:.8})}return s.box(.46,.04,.46,0,.02,0,1315862,{rough:.8,r:.015}),s.add(new De(.05,10,8).translate(0,.77,0),16756768,{glow:5}),s.geo()},Ed=()=>{let s=new ue;s.box(2.5,1.35,.12,0,1.35,0,1052692,{rough:.5,r:.04});for(let t of[-1,1])s.box(.08,1.4,.08,t*.9,.5,.05,9080470,{metal:.8,rough:.4});for(let t=0;t<7;t++)for(let e=0;e<15;e++){let n=14-e,i=Math.abs(t-3);(n+i)%5<2&&s.add(new ir(.062,8).translate(-1.05+e*.15,.92+t*.145,.068),16752656,{glow:4.5})}s.box(2.6,.22,.06,0,.3,.05,16777215,{glow:.5});for(let t=0;t<5;t++)s.box(.24,.22,.065,-1.04+t*.52,.3,.053,14690328,{glow:.6});return s.geo()};var je={tokyo:{name:"\u6771\u4EAC\u306E\u591C\u666F",en:"TOKYO",ev:["curve","work","jump","storm","curve"],g:1,grip:1,rain:1,strike:null,v:"r_tokyo"},snow:{name:"\u96EA\u5C71",en:"SNOW PASS",ev:["curve","strike","work","curve","strike"],g:1,grip:.72,rain:0,strike:"snow",v:"r_snow"},desert:{name:"\u7802\u6F20",en:"DESERT",ev:["jump","strike","wind","jump","strike"],g:1,grip:.95,rain:0,strike:"weed",v:"r_desert"},sea:{name:"\u6D77\u4E0A\u9AD8\u901F\u9053\u8DEF",en:"SEA LINE",ev:["wind","strike","curve","wind","storm"],g:1,grip:.92,rain:.6,strike:"wave",v:"r_sea"},volcano:{name:"\u706B\u5C71",en:"VOLCANO",ev:["strike","curve","jump","strike","work"],g:1,grip:1,rain:0,strike:"lava",v:"r_volcano"},space:{name:"\u5B87\u5B99\u9AD8\u901F\u9053\u8DEF",en:"SPACE",ev:["jump","strike","curve","jump","strike"],g:.5,grip:.9,rain:0,strike:"meteor",v:"r_space"}},ya=["tokyo","snow","desert","sea","volcano","space"],Sn={purin:{name:"\u30AB\u30B9\u30BF\u30FC\u30C9\u30D7\u30EA\u30F3",kana:"\u3075\u3064\u3046\u306E\u3001\u6700\u9AD8\u5091\u4F5C",w:1.18,z:.15,c:1,hard:1,acc:1,mul:1,R:1.12,H:1.5,note:"\u3059\u3079\u3066\u306E\u30D7\u30EA\u30F3\u306E\u57FA\u6E96\u3002\u63FA\u308C\u3066\u3001\u623B\u308B\u3002",need:null},tofu:{name:"\u8C46\u8150",kana:"\u7D79\u3054\u3057\u30FB\u4E00\u4E01",w:1.75,z:.24,c:.92,hard:.62,acc:1.05,mul:1.15,R:1.1,H:1.12,note:"\u3042\u307E\u308A\u63FA\u308C\u306A\u3044\u3002\u305F\u3060\u3057\u3001\u89D2\u304C\u6B20\u3051\u3084\u3059\u3044\u3002",need:["dist",1500,"\u7D2F\u8A081.5km\u3092\u8D70\u308B"]},jelly:{name:"\u30BC\u30EA\u30FC",kana:"\u3044\u3061\u3054\u5473",w:1.5,z:.075,c:.98,hard:1.7,acc:1.1,mul:1.25,R:1.08,H:1.4,note:"\u3044\u3064\u307E\u3067\u3082\u63FA\u308C\u308B\u3002\u3060\u304C\u3001\u3081\u3063\u305F\u306B\u5D29\u308C\u306A\u3044\u3002",need:["near",15,"\u30AE\u30EA\u30AE\u30EA\u56DE\u907F\u3092\u7D2F\u8A0815\u56DE"]},kyodai:{name:"\u5DE8\u5927\u30D7\u30EA\u30F3",kana:"\u5F53\u793E\u6BD41.4\u500D",w:.92,z:.17,c:1.06,hard:1.15,acc:.8,mul:1.5,R:1.42,H:1.95,note:"\u91CD\u3044\u3002\u63FA\u308C\u306F\u3086\u3063\u304F\u308A\u3067\u3001\u5927\u304D\u3044\u3002",need:["best",12e3,"1\u56DE\u306712,000\u3077\u308B"]},sandan:{name:"\u4E09\u6BB5\u30D7\u30EA\u30F3",kana:"\u5EFA\u7BC9\u57FA\u6E96\u6CD5\u3001\u672A\u78BA\u8A8D",w:.98,z:.13,c:1.12,hard:.85,acc:.92,mul:1.9,R:1.2,H:2.25,note:"\u9AD8\u3044\u3002\u3068\u306B\u304B\u304F\u9AD8\u3044\u3002",need:["bestDist",3e3,"1\u56DE\u30673km\u3092\u8D70\u308B"]},bucket:{name:"\u30D0\u30B1\u30C4\u30D7\u30EA\u30F3",kana:"10\u30EA\u30C3\u30C8\u30EB",w:.84,z:.2,c:1.1,hard:1.35,acc:.7,mul:2.1,R:1.32,H:2.1,note:"\u5922\u306E\u91CF\u3002\u8ECA\u304C\u3001\u304B\u308F\u3044\u305D\u3046\u3002",need:["saves",30,"\u7ACB\u3066\u76F4\u3057\u3092\u7D2F\u8A0830\u56DE"]},gold:{name:"\u9EC4\u91D1\u306E\u30D7\u30EA\u30F3",kana:"\u5375\u3001\u3059\u3079\u3066\u91D1",w:1.12,z:.12,c:1.14,hard:1,acc:.85,mul:3,R:1.12,H:1.5,note:"\u5F97\u70B93\u500D\u3002\u7DCA\u5F35\u30823\u500D\u3002",need:["best",6e4,"1\u56DE\u306760,000\u3077\u308B"]},legend:{name:"\u4F1D\u8AAC\u306E\u30D7\u30C3\u30C1\u30F3\u524D\u306E\u30D7\u30EA\u30F3",kana:"\u307E\u3060\u3001\u51FA\u3057\u3066\u3044\u306A\u3044",w:1.05,z:.13,c:.95,hard:1.1,acc:.95,mul:2.4,R:1.1,H:1.55,note:"\u5BB9\u5668\u306B\u5B88\u3089\u308C\u3001\u4E00\u5EA6\u3060\u3051\u8010\u3048\u308B\u3002\u305D\u306E\u4E00\u5EA6\u3067\u3001\u30D7\u30C3\u30C1\u30F3\u3055\u308C\u308B\u3002",need:["allStages",6,"\u5B87\u5B99\u9AD8\u901F\u9053\u8DEF\u306B\u5230\u9054"],cup:1}},Dn=Object.keys(Sn),Wl={topple:["\u6A2A\u8EE2","\u9060\u5FC3\u529B\u306B\u3001\u6557\u5317"],crash:["\u8FFD\u7A81","\u524D\u306E\u8ECA\u306B\u3001\u76F4\u6483"],form:["\u81EA\u58CA","\u3086\u308C\u3059\u304E\u3066\u3001\u9650\u754C"],fall:["\u843D\u4E0B","\u901F\u5EA6\u304C\u3001\u8DB3\u308A\u306A\u3044"],strike:["\u76F4\u6483","\u7A7A\u304B\u3089\u3001\u6765\u305F"],spoon:["\u5B8C\u98DF","\u3054\u3061\u305D\u3046\u3055\u307E\u3067\u3057\u305F"]},qh=[[0,"\u521D\u5FC3\u8005\u30DE\u30FC\u30AF"],[3e3,"\u304A\u3064\u304B\u3044\u4FC2"],[9e3,"\u5B89\u5168\u904B\u8EE2\u8B1B\u7FD2\u751F"],[2e4,"\u30D7\u30EA\u30F3\u8F38\u9001\u54E1"],[4e4,"\u9996\u90FD\u9AD8\u306E\u7518\u515A"],[75e3,"\u63FA\u308C\u3092\u8AAD\u3080\u8005"],[13e4,"\u6163\u6027\u306E\u53CB"],[22e4,"\u30AB\u30B9\u30BF\u30FC\u30C9\u537F"],[38e4,"\u30D7\u30EA\u30F3\u9996\u90FD\u9AD8 \u540D\u8A89\u4F1A\u9577"]],Ns=s=>qh.filter(t=>s>=t[0]).pop()[1],ql=[{id:"first",n:"\u521D\u914D\u9054",t:"1\u56DE\u8D70\u308B",ok:s=>s.plays>=1},{id:"km1",n:"1km \u7121\u4E8B",t:"1\u56DE\u30671km\u3092\u8D70\u308B",ok:s=>s.bestDist>=1e3},{id:"km3",n:"\u770C\u3092\u307E\u305F\u3044\u3060",t:"1\u56DE\u30673km\u3092\u8D70\u308B",ok:s=>s.bestDist>=3e3},{id:"km8",n:"\u5927\u6C17\u570F\u5916\u914D\u9054",t:"1\u56DE\u30678km\u3092\u8D70\u308B",ok:s=>s.bestDist>=8e3},{id:"save10",n:"\u5FA9\u5143\u529B",t:"\u7ACB\u3066\u76F4\u3057\u3092\u7D2F\u8A0810\u56DE",ok:s=>s.saves>=10},{id:"near50",n:"\u7D19\u4E00\u91CD",t:"\u30AE\u30EA\u30AE\u30EA\u56DE\u907F\u3092\u7D2F\u8A0850\u56DE",ok:s=>s.near>=50},{id:"combo8",n:"\u7E2B\u3046\u3088\u3046\u306B",t:"\u56DE\u907F\u30928\u9023\u7D9A",ok:s=>s.bestCombo>=8},{id:"v240",n:"\u51FA\u3057\u3066\u3044\u3044\u901F\u5EA6\u3067\u306F\u306A\u3044",t:"\u6642\u901F240km\u306B\u5230\u9054",ok:s=>s.vmax>=239},{id:"spoon",n:"\u98DF\u3044\u9003\u3052\u306A\u3089\u306C\u3001\u98DF\u308F\u305B\u9003\u3052",t:"\u30B9\u30D7\u30FC\u30F3\u306E\u8FFD\u8DE1\u8005\u304B\u3089\u9003\u3052\u304D\u308B",ok:s=>s.escapes>=1},{id:"eaten",n:"\u304A\u3044\u3057\u304B\u3063\u305F\u3067\u3059",t:"\u8FFD\u8DE1\u8005\u306B\u3001\u3059\u304F\u308F\u308C\u308B",ok:s=>s.bites>=1},{id:"cherry",n:"\u6B63\u88C5",t:"\u3055\u304F\u3089\u3093\u307C\u3092\u4E57\u305B\u305F\u307E\u307E500m\u8D70\u308B",ok:s=>s.cherryBest>=500},{id:"jump",n:"\u7A7A\u98DB\u3076\u6D0B\u83D3\u5B50",t:"\u30B8\u30E3\u30F3\u30D7\u3092\u7D2F\u8A0820\u56DE",ok:s=>s.jumps>=20},{id:"causes",n:"\u5D29\u308C\u304B\u305F\u7814\u7A76\u5BB6",t:"\u30B2\u30FC\u30E0\u30AA\u30FC\u30D0\u30FC\u306E\u539F\u56E0\u30925\u7A2E\u985E\u898B\u308B",ok:s=>Object.keys(s.deaths).length>=5},{id:"pud",n:"\u51B7\u8535\u5EAB\u3001\u3044\u3063\u3071\u3044",t:"\u30D7\u30EA\u30F3\u30928\u7A2E\u985E\u305D\u308D\u3048\u308B",ok:s=>Dn.every(t=>s.unl[t])},{id:"daily",n:"\u6BCE\u671D\u306E\u914D\u9054",t:"\u65E5\u66FF\u308F\u308A\u914D\u9054\u30925\u65E5",ok:s=>Object.keys(s.daily).length>=5},{id:"space",n:"\u5B87\u5B99\u30C7\u30B6\u30FC\u30C8",t:"\u5B87\u5B99\u9AD8\u901F\u9053\u8DEF\u306B\u5230\u9054",ok:s=>s.stages.space}],Td=[{name:"\u5927\u6E0B\u6EDE",desc:"\u8ECA\u304C\u3001\u591A\u3044",mod:{dense:1.4}},{name:"\u5F37\u98A8\u8B66\u5831",desc:"\u6A2A\u98A8\u304C\u3001\u5F37\u3044",mod:{wind:1.7}},{name:"\u6708\u306E\u91CD\u529B",desc:"\u3075\u308F\u3075\u308F\u3059\u308B",mod:{grav:.62}},{name:"\u5168\u7DDA\u3001\u6025\u30AB\u30FC\u30D6",desc:"\u76F4\u7DDA\u304C\u3001\u306A\u3044",mod:{curve:1}},{name:"\u8FFD\u8DE1\u8005\u3001\u4E09\u4EBA\u524D",desc:"\u30B9\u30D7\u30FC\u30F3\u304C\u3001\u3088\u304F\u6765\u308B",mod:{chase:1}},{name:"\u5236\u9650\u901F\u5EA6\u306A\u3057",desc:"\u52A0\u901F\u304C\u3001\u3059\u3054\u3044",mod:{fast:1.18}},{name:"\u5DE5\u4E8B\u3060\u3089\u3051",desc:"\u5E74\u5EA6\u672B",mod:{work:1}}];function Ma(s=new Date){let t=s.getFullYear()*1e4+(s.getMonth()+1)*100+s.getDate(),e=Math.imul(t^1540483477,2654435761)>>>0;e=(e^e>>>15)>>>0;let n=Td[e%Td.length],i=Dn[(e>>>5)%Dn.length],r=(e>>>9)%3;return{key:String(t),seed:e,rule:n,pud:i,first:ya[r],label:`${s.getMonth()+1}\u6708${s.getDate()}\u65E5`}}var Mi=3.4,Fi=1/60,_r=17,ba=67,Xl=9.8,Ui=s=>(s-1)*Mi,Ad=3.6,s_={taxi:[4.6,1.8,19],sedan:[4.7,1.8,20],kei:[3.4,1.5,17],van:[4.9,1.9,18],truck:[8.6,2.35,16],tanker:[10,2.4,15],bus:[11,2.45,16],ufo:[4.2,3,21],camel:[2.6,1.4,15]};var r_={tokyo:[["taxi",4],["sedan",4],["kei",2],["van",2],["truck",2.4],["bus",1]],snow:[["van",3],["truck",3],["sedan",3],["kei",2]],desert:[["truck",3],["tanker",3],["sedan",2],["camel",2]],sea:[["sedan",3],["truck",3],["taxi",2],["tanker",2]],volcano:[["truck",3],["tanker",2],["sedan",3],["van",2]],space:[["ufo",5],["truck",2],["taxi",2]]},Yl={on:.84,off:.66,max:1.2,k:.2},Sa=class{constructor({seed:t=1,pud:e="purin",mod:n={},first:i="tokyo",tut:r=!1}={}){this.r=ii(t),this.pk=e,this.P=Sn[e],this.mod=n,this.ev=[],this.t=0,this.tut=r,this.s=0,this.v=24,this.x=0,this.vx=0,this.lane=1,this.lc=null,this.hold=!1,this.air=0,this.y=0,this.vy=0,this.L={x:0,z:0,vx:0,vz:0},this.r0=0,this.sq=0,this.sqv=0,this.form=100,this.edge=0,this.edgeT=0,this.cup=!!this.P.cup,this.score=0,this.mult=1,this.combo=0,this.comboT=0,this.bestCombo=0,this.near=0,this.saves=0,this.jumps=0,this.bites=[],this.escapes=0,this.vmax=0,this.cherry=0,this.cherryBest=0,this.cream=0,this.cars=[],this.things=[],this.curves=[],this.ramps=[],this.tunnels=[],this.zones=[],this.wind=0,this.windT=0,this.windDir=1,this.storm=0,this.chase=null,this.over=null,this.acc={x:0,y:0,z:0},this.id=0,this.dead=0;let a=ya.slice();for(;a[0]!==i;)a.push(a.shift());this.order=a,this.loop=0,this.stI=-1,this.planned=0,this.stage=i,this.nextRow=0,this.lastFree=1,this.spawnRel=0,this.pickT=14,this.stages={},this.plan()}emit(t,e={}){this.ev.push({k:t,...e})}diff(){return Ut(this.s/6e3,0,1)+this.loop*.25}stageAt(t){let e=this.zones[0];for(let n of this.zones)n.s0<=t&&(e=n);return e}plan(){let t=this.r,e=++this.stI,n=this.order[e%6],i=je[n],r=e===0;e&&e%6===0&&this.loop++;let a=this.planned,o={key:n,s0:a,i:e};this.zones.push(o),o.ev=[];let l=Math.min(1,e/6);a+=r?this.tut?330:190:130;let c=i.ev.slice();for(let f=c.length-1;f>0;f--){let u=Math.floor(t()*(f+1));[c[f],c[u]]=[c[u],c[f]]}let h=r?3:3+(e>2?1:0);c=c.slice(0,h),r&&(c[0]="curve"),this.mod.work&&(c[0]="work"),this.mod.wind&&(c[1]="wind");let d=this.mod.chase||e>0&&(e%2===1||t.chance(.3))?t()*h|0:-1;c.forEach((f,u)=>{if(u===d&&(o.ev.push({k:"chase",s0:a,s1:a+420}),a+=440),f==="curve"){let p=t.chance(.45)?2:1,x=t.chance(.5)?1:-1,m=a;for(let g=0;g<p;g++){let _=t.range(120,190),y=x*Tt(.0021,.0037,Math.min(1,l+t()*.4));this.curves.push({s0:a,s1:a+_,k:y}),a+=_+24,x=-x}o.ev.push({k:"curve",s0:m,s1:a,d:-x}),a+=60}else if(f==="work"){let p=t.range(110,170),x=t.chance(.5)?0:2,g=l>.45&&t.chance(.5)?[x,1]:[x];o.ev.push({k:"work",s0:a,s1:a+p+30,lanes:g});for(let _ of g)for(let y=0;y<p;y+=9)this.things.push({id:++this.id,t:y===0?"board":"cone",lane:_,s:a+34+y+(_===1?26:0),fix:1});a+=p+90}else f==="jump"?(this.ramps.push({s:a,gap:t.range(26,34+l*16),id:++this.id}),o.ev.push({k:"jump",s0:a-60,s1:a+90}),a+=170):f==="wind"?(o.ev.push({k:"wind",s0:a,s1:a+260,d:t.chance(.5)?1:-1}),a+=290):f==="storm"?(o.ev.push({k:"storm",s0:a,s1:a+260}),this.strikes(a+50,a+260,"bolt",l),a+=290):f==="strike"&&(o.ev.push({k:"strike",s0:a,s1:a+250}),this.strikes(a+30,a+240,i.strike,l),a+=280);if(this.mod.curve){let p=t.chance(.5)?1:-1;this.curves.push({s0:a,s1:a+130,k:p*.0026}),a+=150}a+=Tt(90,40,l)}),this.tunnels.push({s0:a,s1:a+190}),a+=120,this.planned=a,o.s1=a}strikes(t,e,n,i){let r=t,a=1;for(;r<e;){let o=this.r()*3|0;o===a&&(o=(o+1)%3),this.things.push({id:++this.id,t:n,lane:o,s:r,fix:1,tele:1}),i>.55&&this.r.chance(.45)&&this.things.push({id:++this.id,t:n,lane:(o+1)%3,s:r+2,fix:1,tele:1}),a=o,r+=Tt(62,44,i)}}curv(t){let e=0;for(let n of this.curves)if(t>n.s0&&t<n.s1){let i=(t-n.s0)/(n.s1-n.s0);e+=n.k*Ds(Math.min(1,Math.min(i,1-i)/.28))}return e}inTunnel(t=this.s){return this.tunnels.some(e=>t>e.s0&&t<e.s1)}busy(t){for(let e of this.zones)for(let n of e.ev)if(t>n.s0-24&&t<n.s1+14&&(n.k==="work"||n.k==="jump"||n.k==="strike"||n.k==="storm"))return n.k;return null}steer(t,e=.5){if(this.over)return!1;let n=this.lc?this.lc.to:this.lane,i=Ut(n+t,0,2);if(i===n)return this.emit("wall",{d:t}),!1;let r=je[this.stage].grip,a=Tt(.82,.42,e)/Math.sqrt(r)*(this.air>0?1.25:1);return this.fromLane=n,this.lcT=this.t,this.lc={x0:this.x,v0:this.vx,to:i,x1:Ui(i),t:0,T:a,q:e},this.lane=i,this.emit("steer",{d:t,q:e}),!0}step(t,e){if(this.ev.length=0,this.t+=t,this.over)return this.dead+=t,this.coast(t);let n=je[this.stage],i=this.P,r=this.mod,a=this.L;this.hold=e;let o=this.slowK=this.edge>0?.5:1;t*=o;let l=ba*(r.fast||1),c=this.v;this.air>0?this.v+=(e?.6:-.8)*t:e?this.v+=(l-this.v)*.24*i.acc*t+1.2*t:this.v-=(4.5+this.v*.19)*t,this.v=Ut(this.v,_r,l);let h=(this.v-c)/t;this.s+=this.v*t,this.vmax=Math.max(this.vmax,this.v*Ad);let d=0;if(this.lc){let A=this.lc;A.t+=t;let L=Math.min(1,A.t/A.T),F=V=>V*V*V*(V*(V*6-15)+10),P=V=>V*(1-V)**3*(1+3*V),O=A.x0+(A.x1-A.x0)*F(L)+A.v0*A.T*P(L),k=(O-this.x)/t;d=(k-this.vx)/t,this.vx=k,this.x=O,L>=1&&(this.lc=null,d=0,this.vx=0,this.x=A.x1)}let f=this.curv(this.s),u=f*this.v*this.v,p=0;if(this.windOn){this.windT+=t;let A=Math.max(0,Math.sin(this.windT*1.9))**2;this.wind=this.windDir*A*(r.wind||1),p=this.wind*6.2}else this.wind*=Math.exp(-t*3);let x=0;if(this.air>0){this.air+=t;let A=Xl*(n.g===1?1.25:.8)*(r.grav||1);this.vy-=A*t,this.y+=this.vy*t,x=-A*.8,this.y<=0&&this.vy<0&&this.land()}let m=-d*.108-u*.52+p,g=-h*.3,_=i.w*2*Math.PI*Math.sqrt(Tt(1,n.g*(r.grav||1),.45)),y=_*_,M=i.c*2.95*_/7.41;this.acc.x=m,this.acc.z=g,this.acc.y=x;let S=2,b=t/S;for(let A=0;A<S;A++){let L=a.x*a.x+a.z*a.z,F=y*(1-.72*Math.min(L,1.5)+(this.edge>0?Yl.k:0)),P=2*i.z*_;a.vx+=(-F*a.x-P*a.vx+m*M)*b,a.vz+=(-F*a.z*1.15-P*a.vz+g*M)*b,a.x+=a.vx*b,a.z+=a.vz*b}this.sqv+=(-this.sq*210-this.sqv*6.5+x*3.4)*t,this.sq+=this.sqv*t;let v=this.r0=Math.hypot(a.x,a.z);if(v>.62?this.hurt((v-.62)*t*26/i.hard):v<.22&&this.form<100&&(this.form=Math.min(100,this.form+2.2*t)),this.edge<=0&&v>Yl.on)this.edge=1,this.edgeT=0,this.emit("edge",{x:a.x,z:a.z});else if(this.edge>0){if(this.edgeT+=t,v<Yl.off){this.edge=0,this.saves++;let A=this.pts(600);this.emit("save",{p:A})}else if(v>Yl.max||this.edgeT>2.6)return this.fail("topple")}let w=Ut((this.v-_r)/(ba-_r),0,1);this.mult=Math.round((1+4*Math.pow(w,1.35))*10)/10*(this.cherry?1.5:1),this.score+=this.v*t*this.mult*i.mul,this.comboT>0&&(this.comboT-=t)<=0&&(this.emit("comboEnd",{n:this.combo}),this.combo=0),this.cherry&&(this.cherry+=this.v*t,this.cherryBest=Math.max(this.cherryBest,this.cherry),v>.86&&(this.cherry=0,this.emit("cherryLost")));let C=this.stageAt(this.s);for(C!==this.zone&&(this.zone=C,this.stage=C.key,this.stages[C.key]=1,this.emit("stage",{key:C.key,i:C.i}));this.planned<this.s+900;)this.plan();this.events(C),this.jumping(),this.traffic(t),this.pickups(t),!this.over&&(this.chaser(t),!this.over&&this.form<=0&&this.fail("form"))}pts(t){let e=Math.round(t*this.P.mul*(1+this.combo*.15)/10)*10;return this.score+=e,e}hurt(t,e){this.form-=t,e&&this.emit("hurt",{d:t})}kick(t,e){this.L.vx+=t,this.L.vz+=e}fail(t,e={}){if(!this.over){if(this.cup){this.cup=!1,this.edge=0,this.L.x*=.3,this.L.z*=.3,this.L.vx=this.L.vz=0,this.sqv-=9,this.form=100,this.safe=this.t+1.6,this.emit("puchin",{cause:t});return}this.over={cause:t,...e,L:{...this.L},v:this.v},this.emit("over",this.over)}}coast(t){this.over.cause==="crash"?this.v*=Math.exp(-t*3.4):this.v*=Math.exp(-t*1.1),this.s+=this.v*t;for(let e of this.cars)e.s+=e.v*t*(e.hit?.4:1);this.over.cause==="fall"&&(this.vy-=Xl*t,this.y+=this.vy*t)}events(t){let e=!1,n=!1;for(let i of t.ev){let r=i.s0-this.s,a=Math.max(70,this.v*1.9);!i.warn&&r<a&&(i.warn=1,i.k!=="strike"?this.emit("warn",{e:i.k,d:i.d}):this.emit("warn",{e:"strike",t:je[t.key].strike})),this.s>i.s0&&this.s<i.s1&&(i.k==="wind"&&(e=!0,this.windDir=i.d),i.k==="storm"&&(n=!0),i.k==="chase"&&!i.on&&(i.on=1,this.chase={st:"come",t:0,side:this.lane===0?1:this.lane===2?-1:this.r.chance(.5)?1:-1,x:0,z:16,n:0,y:0,vy:0,max:this.mod.chase?4:3},this.chase.x=Ui(1)+this.chase.side*5,this.emit("chase")))}e&&!this.windOn&&(this.windT=0),this.windOn=e,this.storm+=((n?1:0)-this.storm)*.03}jumping(){for(let t of this.ramps)if(!t.done&&this.s>=t.s&&this.air<=0){t.done=1;let e=Math.sqrt(t.gap*Xl*1.25*.5)*1.28;t.need=e,this.air=.001,this.y=.02;let n=Math.max(.95,t.gap/this.v*1.18)*(je[this.stage].g<1?1.35:1),i=Xl*(je[this.stage].g===1?1.25:.8)*(this.mod.grav||1);this.vy=i*n/2,t.T=n,this.jq=t,this.sqv-=5,this.emit("jump",{}),this.v<22&&(this.jq.short=1)}}land(){this.y=0;let t=-this.vy;this.vy=0;let e=this.air;this.air=0,this.jumps++;let n=this.jq;if(n&&this.s<n.s+n.gap*.8)return this.fail("fall");let i=Ut(t/9,.4,1.5)*(this.lc?1.35:1);this.sqv-=7.5*i,this.kick((this.r()-.5)*1.6*i,-1.2*i),this.hurt(3.5*i/this.P.hard);let r=this.pts(300);this.emit("land",{hard:i,T:e,p:r})}traffic(t){let e=this.stage,n=(this.mod.dense||1)*Tt(1,1.5,Math.min(1,this.diff()));this.spawnRel+=Math.max(4,this.v-18)*t;let i=Math.max(30,this.v*Tt(1.55,1.02,Math.min(1,this.diff())))/(this.mod.dense||1),r=this.s+230;if(this.spawnRel>i&&this.s>(this.tut?90:20)&&!this.busy(r-20)&&!this.busy(this.s+230*this.v/Math.max(6,this.v-18))){this.spawnRel=0;let o=Ut(this.lastFree+(this.r()*3|0)-1,0,2);this.lastFree=o;let l=this.r.chance(Ut(.16+this.diff()*.42,0,.62)*n),c=[0,1,2].filter(d=>d!==o);l||c.splice(this.r.chance(.5)?0:1,1);let h=17.5+this.r()*1.2;for(let d of c){let f=this.r.weighted(r_[e]),u=s_[f],p={id:++this.id,k:f,lane:d,s:r+this.r.range(-2,5),v:h,len:u[0],w:u[1],x:Ui(d),skin:this.r()*1e6|0,near:0};!l&&this.diff()>.22&&this.r.chance(.22)&&(p.merge={d:o>d?1:-1,at:this.r.range(46,70),t:0}),this.cars.push(p)}}let a=this.safe>this.t;for(let o=this.cars.length-1;o>=0;o--){let l=this.cars[o];l.s+=l.v*t;let c=l.s-this.s;if(c<-40||c>20&&this.busy(l.s)==="jump"){this.cars.splice(o,1);continue}if(l.merge){let f=l.merge;if(!f.on&&c<f.at&&(f.on=1),f.on&&(f.t+=t,f.t>.75)){let u=Ds(Ut((f.t-.75)/1.1,0,1));l.x=Ui(l.lane)+f.d*Mi*u}}let h=Math.abs(c)-(l.len+4.4)/2,d=Math.abs(l.x-this.x)-(l.w+1.85)/2;if(h<0&&d<-.12&&this.y<1.4&&!a)return l.hit=1,this.fail("crash",{car:l});!l.near&&h<0&&d<1.75&&(this.fromLane!==void 0&&this.t-this.lcT<1.05&&Math.abs(Ui(this.fromLane)-l.x)<1.2||d<.55)&&(l.near=1,this.nearMiss(Math.sign(l.x-this.x),d<.55?2:1)),!l.pass&&c<0&&(l.pass=1,this.emit("pass",{x:Math.sign(l.x-this.x),k:l.k,v:this.v-l.v}))}}nearMiss(t,e=1){this.near++,this.combo++,this.comboT=5,this.bestCombo=Math.max(this.bestCombo,this.combo);let n=this.pts(200*e);this.emit("near",{x:t,p:n,n:this.combo,big:e>1})}pickups(t){if(this.s>this.pickT*20+40){this.pickT+=this.r.range(11,20);let n=this.s+190;if(!this.busy(n)){let i=this.r()*3|0;this.things.push({id:++this.id,t:!this.cherry&&this.r.chance(.55)?"cherry":"cream",lane:i,s:n,fix:1,good:1})}}let e=this.safe>this.t;for(let n=this.things.length-1;n>=0;n--){let i=this.things[n],r=i.s-this.s;if(r<-30){this.things.splice(n,1);continue}if(r>60)continue;let a=Ui(i.lane),o=Math.abs(a-this.x);if(i.tele&&!i.warn&&r<this.v*1.7&&(i.warn=1,this.emit("tele",{q:i})),i.tele&&!i.fell&&r<Math.max(12,this.v*.34)&&(i.fell=1,this.emit("fell",{q:i,x:Math.sign(a-this.x)})),!(i.done||Math.abs(r)>2.6))if(i.good)o<1.9&&this.y<2.4&&(i.done=1,i.t==="cherry"?this.cherry=1:(this.form=Math.min(100,this.form+30),this.cream=1),this.emit("got",{t:i.t,p:this.pts(150)}));else if(o<(i.t==="cone"||i.t==="board"?1.35:1.75)&&this.y<1.1&&!e){if(i.done=1,i.t==="cone"||i.t==="board")i.hit=1,i.hv=this.v,this.kick((this.x-a||.1)*1.4,1.6),this.hurt((i.t==="board"?26:13)/this.P.hard,1),this.v*=.9,this.combo=0,this.emit("cone",{q:i});else if(this.hurt(44/this.P.hard,1),this.kick((this.r()<.5?-1:1)*3.2,2),this.v*=.8,this.combo=0,this.emit("struck",{q:i}),this.form<=0)return this.fail("strike",{q:i})}else!i.good&&i.tele&&!i.near&&o<Mi+.3&&r<0&&(i.near=1,this.t-(this.lcT??-9)<.9&&this.nearMiss(Math.sign(a-this.x)))}}chaser(t){let e=this.chase;if(!e)return;e.t+=t;let n=this.x+e.side*2.45;if(this.cars.concat(this.things.filter(r=>!r.good)).some(r=>{let a=r.s-(this.s-e.z),o=r.x??Ui(r.lane);return a>-2&&a<this.v*.28+5&&Math.abs(o-e.x)<1.6})&&e.y<=0&&e.st!=="away"&&(e.vy=11,e.y=.01,this.emit("hop",{x:e.side})),e.y>0&&(e.vy-=30*t,e.y=Math.max(0,e.y+e.vy*t)),e.st==="come")e.z+=(.6-e.z)*Math.min(1,t*1.6),e.x+=(n-e.x)*Math.min(1,t*3),e.t>2.3&&(e.st="run",e.t=0,e.wait=this.r.range(.5,1.3));else if(e.st==="run")e.z+=(-.1-e.z)*Math.min(1,t*3),e.x+=(n-e.x)*Math.min(1,t*(2.6+this.diff())),this.v*Ad>222&&(e.fast=(e.fast||0)+t),e.fast>2.6||e.n>=e.max?(e.st="away",e.t=0,this.escapes++,this.emit("escape",{p:this.pts(1200)})):e.t>e.wait&&Math.abs(e.x-n)<.8&&(e.st="wind",e.t=0,e.lock=this.x,this.emit("spoonUp",{x:e.side}));else if(e.st==="wind")e.x+=(e.lock+e.side*2.45-e.x)*Math.min(1,t*5),e.t>.85&&(e.st="swing",e.t=0);else if(e.st==="swing"){if(e.t>.13&&!e.hitDone)if(e.hitDone=1,Math.abs(this.x-e.x)<3.7&&this.y<2&&!(this.safe>this.t)){if(this.hurt(30/Math.sqrt(this.P.hard),1),this.bites.push({side:e.side,y:.45+this.r()*.35}),this.kick(-e.side*2.2,0),this.emit("bite",{x:e.side}),this.form<=0)return this.fail("spoon")}else{let a=this.pts(800);this.combo++,this.comboT=5,this.emit("dodge",{p:a,x:e.side})}e.t>.55&&(e.st="run",e.t=0,e.n++,e.hitDone=0,e.wait=this.r.range(.6,1.4),this.lane===0?e.side=1:this.lane===2&&(e.side=-1))}else e.st==="away"&&(e.z+=(6+e.t*14)*t,e.t>2.6&&(this.chase=null))}};var ie=(s,t,e)=>new zt(s,t,e),a_=le,Xh=Math.PI*2,Se=Mi*1.5+.9,Zl=460,Yh={tokyo:{top:ie(.006,.008,.034),hor:ie(.075,.032,.105),glow:ie(.55,.16,.34),fog:ie(.04,.02,.058),fd:.0044,lamp:[1,.66,.34,34,8.6,6.5],neon:1,hemi:[5991128,3478828,.62],key:[10466047,.8],wet:1,stars:.25,moon:[.32,.34,.035],road:ie(.026,.027,.034),line:ie(1,.96,.86),kind:0,bar:0},snow:{top:ie(.004,.018,.052),hor:ie(.045,.115,.2),glow:ie(.1,.42,.46),fog:ie(.055,.115,.19),fd:.006,lamp:[.72,.86,1,40,7.6,6.6],neon:0,hemi:[9422079,7375016,1.15],key:[13624575,1.25],wet:.22,stars:1,moon:[-.3,.42,.05],aurora:1,road:ie(.085,.1,.125),line:ie(1,.92,.7),kind:1,bar:1},desert:{top:ie(.012,.01,.055),hor:ie(.3,.105,.1),glow:ie(1,.36,.12),fog:ie(.155,.062,.07),fd:.004,lamp:[1,.52,.2,46,5.4,6.4],neon:0,hemi:[9073368,11033648,.95],key:[16757370,1.5],wet:.1,stars:1,moon:[.26,.3,.075],road:ie(.06,.043,.04),line:ie(1,.86,.5),kind:2,bar:2},sea:{top:ie(.004,.014,.036),hor:ie(.03,.095,.125),glow:ie(.18,.46,.46),fog:ie(.022,.058,.078),fd:.0038,lamp:[.62,.95,1,30,9.2,6.4],neon:.12,hemi:[6268112,797240,.8],key:[12905727,1.2],wet:.85,stars:.7,moon:[-.1,.27,.07],road:ie(.028,.034,.04),line:ie(1,1,.95),kind:3,bar:3},volcano:{top:ie(.016,.004,.006),hor:ie(.24,.036,.01),glow:ie(1.6,.3,.03),fog:ie(.115,.02,.01),fd:.005,lamp:[1,.34,.08,38,6,6.6],neon:0,hemi:[10502192,16730640,.8],key:[16747088,1],wet:.3,stars:.12,road:ie(.022,.018,.018),line:ie(1,.7,.35),kind:4,bar:4},space:{top:ie(.002,.001,.01),hor:ie(.012,.004,.04),glow:ie(.2,.04,.42),fog:ie(.012,.005,.034),fd:.0022,lamp:[.55,.75,1,26,8.2,7],neon:.35,hemi:[9072895,2121920,.8],key:[16771272,1.7],wet:1.2,stars:2.2,nebula:1,road:ie(.012,.012,.03),line:ie(.7,1,1),kind:5,bar:5}},o_=`uniform vec3 top, hor, glow, moon, moonC; uniform float uStorm; uniform float stars, aurora, nebula, uTime, uFlash, planet, erupt, tower; varying vec3 d; ${ni}
void main(){ vec3 v = normalize(d); float y = max(v.y,0.); vec3 c = mix(hor, top, 1.-exp(-y*5.5)); c += glow*exp(-abs(v.y)*13.)*(.55+.45*exp(-v.x*v.x*3.)); float az = atan(v.x,-v.z);
  if(nebula>.01){ vec2 q = vec2(az*1.6, v.y*2.6); float a = fbm(q*1.7+vec2(uTime*.004,3.)), b = fbm(q*2.6+a*2.2+9.); c += nebula*.42*(pow(a,2.2)*vec3(.62,.10,.95)*1.5+pow(b,2.6)*vec3(.05,.55,1.)*1.7+pow(a*b*2.2,3.)*vec3(1.6,.7,.4))*smoothstep(-.7,.25,v.y+.4); }
  if(stars>.01 && (v.y>.0||nebula>.5)){ vec2 g = vec2(az*70., v.y*90.); vec2 i = floor(g), f = fract(g)-.5; float r = h2(i); vec2 o = vec2(h2(i+7.),h2(i+13.))-.5; float s = smoothstep(.13*(.4+r),0.,length(f-o*.6))*step(.87,r); c += s*stars*(.4+1.6*h2(i+3.))*mix(vec3(.7,.85,1.),vec3(1.,.8,.6),h2(i+21.))*(.75+.25*sin(uTime*3.+r*90.))*smoothstep(0.,.18,v.y+nebula); }
  if(aurora>.01){ for(int k=0;k<3;k++){ float fk = float(k); float x = az*(1.6+fk*.5)+fk*1.7; float w = .23+.09*fk+.07*sin(x*2.3+uTime*.12+fk)+.05*fbm(vec2(x*3.,uTime*.07)); float h = (v.y-w)/(.20+.06*fk); float ray = .55+.45*n2(vec2(x*34.,uTime*.6+fk*5.)); c += aurora*ray*smoothstep(-.04,.04,h)*exp(-max(h,0.)*3.2)*mix(vec3(.10,1.,.55),vec3(.55,.2,1.),clamp(h*1.4+fk*.15,0.,1.))*.42; } }
  if(moon.z>0.){ vec3 m = normalize(vec3(moon.x,moon.y,-1.)); float a = acos(clamp(dot(v,m),-1.,1.)); float s = smoothstep(moon.z,moon.z*.94,a); vec2 q = (v.xy-m.xy)/moon.z; float cr = .80+.3*fbm(q*2.2+4.)-.25*smoothstep(.45,.7,n2(q*2.6)); c = mix(c, moonC*.95*cr, s); c += moonC*(.22*exp(-a/moon.z*.75)+.05*exp(-a*3.)); }
  if(planet>.01){ vec3 m = normalize(vec3(.42,.36,-1.)); vec2 q = vec2(dot(v,normalize(cross(vec3(0.,1.,0.),m))), dot(v,normalize(cross(m,normalize(cross(vec3(0.,1.,0.),m))))))*vec2(-1.,1.); float fr = step(0.,dot(v,m)); float R = .23, r = length(q); mat2 T = mat2(.93,.36,-.36,.93); vec2 rq = T*q; float el = length(vec2(rq.x, rq.y*4.2)); float ring = smoothstep(.27,.285,el)*smoothstep(.44,.42,el)*(.55+.45*sin(el*210.)*n2(vec2(el*120.,1.)))*fr; float front = step(rq.y,0.);
    if(r<R && fr>.5){ float z = sqrt(max(0.,R*R-r*r))/R; vec3 n = vec3(q/R,z); float lit = max(0.,dot(n,normalize(vec3(-.6,.45,.5)))); vec2 b = T*q/R; float band = fbm(vec2(b.x*1.2,b.y*7.+fbm(b*3.)*1.3)); vec3 pc = mix(vec3(.95,.42,.12),vec3(1.,.85,.55),band*1.4); c = pc*lit*1.35+vec3(.5,.25,1.)*pow(clamp(1.-z,0.,1.),3.)*.5; c = mix(c, vec3(1.,.8,.6)*.85, ring*front*.9); } else { c = mix(c, vec3(1.,.78,.55)*.8, ring*.85); c += vec3(.4,.2,.9)*.25*exp(-(r-R)*16.)*fr; } }
  if(erupt>.01){ float hx = az-.06; float cone = .235-abs(hx)*.62-.03*fbm(vec2(az*20.,1.))+.012*sin(az*60.); cone = min(cone,.185); float in_ = smoothstep(.004,-.004,v.y-cone); float pl = exp(-hx*hx*380./(1.+max(0.,v.y-.17)*22.))*smoothstep(.16,.2,v.y)*exp(-max(0.,v.y-.18)*5.5); float f = fbm(vec2(hx*42., v.y*19.-uTime*1.5)); c += erupt*pl*(vec3(3.4,.8,.08)*pow(f*1.5,2.)+vec3(.7,.10,.02)); c += erupt*vec3(.9,.16,.03)*exp(-length(vec2(hx,v.y-.2))*6.)*.7; vec3 rk = vec3(.016,.006,.006); float vein = smoothstep(.035,.0,abs(hx+.035*sin(v.y*52.)+.02*sin(v.y*23.))-.001-(.19-v.y)*.05)+smoothstep(.02,.0,abs(hx*1.0-.13*(.2-v.y)/.12-.02*sin(v.y*70.)))*.7; rk += vec3(2.6,.42,.03)*vein*smoothstep(.0,.03,v.y); c = mix(c, rk, in_*erupt); }
  if(uStorm>.01){ float cl = fbm(vec2(az*2.4+uTime*.05, v.y*5.)+fbm(vec2(az*3.,v.y*3.-uTime*.03))*1.2); vec3 k = mix(hor*.5, vec3(.035,.04,.075), .55)*(.25+cl*cl*3.2); c = mix(c, k, uStorm*.93*smoothstep(-.04,.10,v.y)); }
  if(tower>.01){ vec2 q = vec2(az+.30, v.y); float h = q.y/.44; if(h>0.&&h<1.){ float w = .072*pow(clamp(1.-h,0.,1.),2.1)+.0035; float x = abs(q.x)/w; float leg = smoothstep(.22,.05,abs(x-.86))+smoothstep(.10,.0,abs(fract(h*26.)-.5)-.38)*step(x,1.)*.8+smoothstep(.12,.0,abs(fract(h*13.+q.x/w*.5)-.5)-.36)*step(x,1.)*.5; float deck = step(abs(h-.36),.018)*step(x,1.35)+step(abs(h-.68),.012)*step(x,1.8); vec3 tc = mix(vec3(1.5,.34,.05),vec3(1.5,1.0,.6),step(.5,fract(h*3.5))); c = mix(c, tc*(.5+.7*(1.-h)), clamp(leg,0.,1.)*.95*tower); c = mix(c, vec3(1.9,1.6,1.1), deck*tower); } c += vec3(1.,.32,.10)*tower*.13*exp(-abs(q.x)*14.)*exp(-max(0.,q.y)*4.); }
  c += vec3(.55,.62,1.)*uFlash*(.30+1.5*uStorm*fbm(v.xy*4.+uTime*.2)+.6*fbm(v.xy*5.+uTime)); gl_FragColor = vec4(c,1.); }`,$l=class{constructor(t,e){this.s=t,this.r=e,this.sets={},this.cur=null,this.u={kind:{value:0},roadC:{value:ie(0,0,0)},lineC:{value:ie(1,1,1)},tRefl:{value:null},mRefl:{value:new fe},gap:{value:new a_(-1e4,0,-1e4,0)},puddle:{value:1},sLow:{value:0}},this.build()}ribbon(t,e=150,n=26){let i=new Ae,r=[],a=[],o=[],l=[];for(let h=0;h<e;h++){let d=h/(e-1),f=n-(n+Zl)*(d*.35+d*d*.65);t.forEach(([u,p,x=0,m=1],g)=>{r.push(u,p,f),o.push(g/(t.length-1),0),l.push(x,m,0)})}let c=t.length;for(let h=0;h<e-1;h++)for(let d=0;d<c-1;d++){let f=h*c+d;a.push(f,f+1,f+c,f+1,f+c+1,f+c)}return i.setAttribute("position",new Nt(r,3)),i.setAttribute("uv",new Nt(o,2)),i.setAttribute("normal",new Nt(l,3)),i.setIndex(a),i}build(){let t=this.s,e=ii(4242);this.skyU={top:{value:ie(0,0,0)},hor:{value:ie(0,0,0)},glow:{value:ie(0,0,0)},moon:{value:new D},moonC:{value:ie(.92,.9,.82)},stars:{value:0},aurora:{value:0},nebula:{value:0},planet:{value:0},erupt:{value:0},tower:{value:0},uTime:he.uTime,uFlash:he.uFlash,uStorm:he.uStorm},this.sky=new Bt(new De(600,40,24),new We({side:un,depthWrite:!1,uniforms:this.skyU,vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:o_})),this.sky.renderOrder=-10,this.sky.frustumCulled=!1,t.add(this.sky),this.hemi=new na(16777215,0,1),t.add(this.hemi);let n=this.key=new sa(16777215,1);n.position.set(-5,9,5),n.castShadow=!0,n.shadow.mapSize.set(1024,1024);let i=n.shadow.camera;i.left=i.bottom=-5,i.right=i.top=5,i.near=1,i.far=26,n.shadow.bias=-.002,n.shadow.normalBias=.03,n.shadow.radius=5,t.add(n,n.target);let r=this.u,a=new Qn({roughness:.5,metalness:0,envMapIntensity:.25});Ni(a,{lit:!1,key:"road",uni:r,vpre:"uniform mat4 mRefl; varying vec4 vR;",vert:"vR = mRefl*vec4(bend(wp_.xyz),1.);",pre:"uniform float kind, puddle, uWet, sLow; uniform vec3 roadC, lineC; uniform sampler2D tRefl; uniform vec4 gap; varying vec4 vR;",frag:`{
      float s = uS - vWp.z, x = vWp.x; if((s>gap.x&&s<gap.y)||(s>gap.z&&s<gap.w)) discard; float dist = length(vWp-cameraPosition), aa = .012+dist*.0016; vec2 q = vec2(x, s);
      float g = n2(q*vec2(38.,30.))*smoothstep(40.,4.,dist), m = fbm(q*vec2(.55,.16)), wear = .5+.5*cos((abs(mod(x+${(Mi*1.5).toFixed(2)},${Mi.toFixed(2)})-${(Mi/2).toFixed(2)})-.85)*4.2); vec3 c = roadC*(.72+.55*g+.4*m-.18*wear); float seam = smoothstep(.10,.0,abs(mod(s+20.,40.)-20.)-.16); c = mix(c, roadC*.35+vec3(.02), seam*step(kind,.5+3.)*.8);
      float e = abs(x)-${(Mi*1.5).toFixed(2)}, ed = smoothstep(.09+aa,.09-aa,abs(e)), l1 = abs(abs(x)-${(Mi/2).toFixed(2)}), dash = smoothstep(-aa*6.,aa*6.,4.-abs(mod(s,16.)-8.)*1.0), ln = max(ed, smoothstep(.075+aa,.075-aa,l1)*dash); ln *= .72+.4*n2(q*9.); 
      float wet = uWet, pd = smoothstep(.50,.72,m+puddle*.10)*min(wet,1.); float cover = 0.;
      if(kind>.5&&kind<1.5){ float w = fbm(q*vec2(.9,.07)+3.); cover = smoothstep(.42,.62, w*.75+.42*smoothstep(1.2,.1,abs(wear-.0))*.35+smoothstep(-1.6,.6,e)*.65); c = mix(c, vec3(.62,.72,.85)*(.55+.3*g), cover); ln *= 1.-cover*.9; }
      if(kind>1.5&&kind<2.5){ float w = fbm(q*vec2(.35,.10)+vec2(uTime*.25,0.)); cover = smoothstep(.44,.62,w*.8+smoothstep(-2.4,.8,e)*.5); c = mix(c, vec3(.62,.30,.13)*(.4+.3*g+.25*sin(q.x*9.+w*22.)*.2), cover*.9); ln *= 1.-cover*.8; }
      vec3 N = normalize(vec3((n2(q*vec2(7.,5.))-.5)*.10*(1.-pd)+(g-.5)*.10*(1.-pd), 1., (n2(q*vec2(6.,8.)+4.)-.5)*.10*(1.-pd))); if(wet>.5&&puddle>.4){ vec2 rq = q*1.7; vec2 ri = floor(rq); float rt = fract(uTime*1.3+h2(ri)); vec2 rf_ = fract(rq)-.5-(vec2(h2(ri+3.),h2(ri+5.))-.5)*.5; float rr = length(rf_); float rip = sin((rr-rt*.45)*60.)*smoothstep(.06,.0,abs(rr-rt*.45))*(1.-rt); N.xz += rf_/max(rr,.01)*rip*.22*puddle*smoothstep(26.,8.,dist); }
      vec3 V = normalize(vWp-cameraPosition); float nv = max(.0,-dot(V,N)); c += lineC*ln*.42; vec3 lit = roadLight(vWp,N,.0); vec3 o = c*(lit*1.05+vec3(.35)*(hemiK));
      float ro = mix(mix(.62,.30,min(wet,1.)), .04, pd); float fr = .035+.965*pow(clamp(1.-nv,0.,1.),4.4); vec3 rf = vec3(0.); vec2 pq = vR.xy/vR.w; float w = 0.; for(int i=0;i<7;i++){ float t = float(i)-1.5; vec2 p = pq + vec2(N.x*.55*(1.-ro*.3), t*(.003+.030*ro)*(1.+8./(dist+4.))+N.z*.4); float gk = exp(-t*t*.12); vec3 tx = texture2D(tRefl, clamp(p,vec2(.002),vec2(.998))).rgb; rf += min(tx,vec3(3.))*gk; w += gk; } rf /= w; rf += roadRefl(vWp,reflect(V,N),ro+.05)*.10;
      o = o*(1.-fr*.5*min(wet,1.)) + rf*fr*(wet*1.10+.10)*(1.-cover*.85)*(1.-ro*.45);
      o += vec3(1.,.93,.80)*c*4.2*smoothstep(3.6,.6,abs(x-uTailP.x)-(-vWp.z)*.10)*smoothstep(-2.6,-7.,vWp.z)*exp(vWp.z*.052)*1.25; o += vec3(1.,.04,.01)*(uTail.a*.5+.06)*exp(-length((vWp.xz-uTailP.xz)*vec2(.6,.5)))*(min(c,vec3(.12))*4.+fr*.35);
      { vec2 b = (vWp.xz-vec2(uTailP.x,0.)); float sh = smoothstep(1.25,.55,abs(b.x))*smoothstep(2.9,1.9,abs(b.y)); o *= 1.-.86*sh*smoothstep(1.6,.1,uTailP.y-.6); }
      if(kind>4.5){ float ry = fract(s*.012-uTime*.12+x*.03); vec3 rb = .5+.5*cos(6.28318*(ry+vec3(0.,.33,.67))); float gr = smoothstep(.07,.0,abs(mod(s,6.)-3.)-.0)+smoothstep(.05,.0,abs(mod(x+.85,1.7)-.85))*.6; o = o*.8+rb*.07*(.5+m)+rb*gr*.22; o += lineC*ln*.8+rb*ed*1.4; }
      if(kind>3.5&&kind<4.5){ float cr = fbm(q*vec2(.8,.5)); float v_ = smoothstep(.022,.0,abs(cr-.47))*smoothstep(-4.2,.6,e+n2(q*.3)*2.); o += vec3(2.6,.42,.04)*v_*(.6+.4*sin(uTime*2.+s*.3)); }
      outgoingLight = o; }`.replace("hemiK","vec3(.10,.10,.16)")}),this.road=new Bt(this.ribbon([-Se,-3.4,0,3.4,Se].map(f=>[f,0])),a),this.road.frustumCulled=!1,this.road.receiveShadow=!1,t.add(this.road);let o=new Qn({roughness:.55,metalness:.1,side:Ue,envMapIntensity:.4});Ni(o,{key:"bar",refl:.8,uni:r,pre:"uniform float kind; uniform vec4 gap; uniform vec3 lineC;",frag:`{ float s = uS-vWp.z, y = vWp.y; if((s>gap.x&&s<gap.y)||(s>gap.z&&s<gap.w)) discard; float inn = step(.5,normal.y+1.); float n = fbm(vec2(s*.8,y*3.)); vec3 l = outgoingLight;
        if(kind<.5){ l *= .55+.6*n; float r = step(.93,fract(s/2.4)); l *= 1.-r*.5; float rd = smoothstep(.09,.05,length(vec2(mod(s,8.)-4.,(y-.78)*1.0))); l += vec3(1.,.42,.05)*rd*3.; l += vec3(1.,.62,.2)*.0; }
        else if(kind<1.5){ l = mix(l, vec3(.55,.66,.80)*(.30+.5*n)*(.5+roadLight(vWp,vec3(0.,1.,0.),.6)*.4), smoothstep(.45,.62,y+n*.4)); float rd = smoothstep(.10,.05,length(vec2(mod(s,10.)-5.,y-.6))); l += vec3(1.,.15,.05)*rd*3.; }
        else if(kind<2.5){ float w = step(.12,abs(y-.55)); l *= mix(1.2,.5,w); l += vec3(1.,.55,.12)*smoothstep(.10,.04,length(vec2(mod(s,12.)-6.,y-.7)))*3.; }
        else if(kind<3.5){ float b = smoothstep(.035,.02,abs(y-.98)); l += vec3(.2,.9,1.)*b*1.8; l *= .7+.4*n; }
        else if(kind<4.5){ float v_ = smoothstep(.05,.0,abs(fbm(vec2(s*.5,y*1.4))-.46)); l = l*.6+vec3(2.4,.36,.03)*v_; }
        else { vec3 rb = .5+.5*cos(6.28318*(s*.006-uTime*.1+vec3(0.,.33,.67))); l = l*.15+rb*(smoothstep(.05,.02,abs(y-.96))*3.+smoothstep(.03,.01,abs(y-.10))*2.+.05); }
        outgoingLight = l; }`}),this.bars=[-1,1].map(f=>{let u=new Bt(this.ribbon([[f*Se,0,-f,0],[f*(Se+.1),.28,-f,.25],[f*(Se+.2),.98,-f,.1],[f*(Se+.22),1,0,1],[f*(Se+.5),1,0,1],[f*(Se+.55),.8,f,0],[f*(Se+.6),-3,f,0]]),o);return u.frustumCulled=!1,t.add(u),u}),this.slab=new Bt(this.ribbon([[-Se-.6,-3,0,-1],[Se+.6,-3,0,-1]]),o),this.lampK=Re({}),this.lampI=this.rep((f,u)=>{f.cyl(.09,9,u*(Se+.35),4.5,0,5264476,{metal:.8,rough:.35,r2:.06,seg:10}),f.box(2.1,.09,.12,u*(Se-.7),8.86,0,5264476,{metal:.8,rough:.35,rz:-u*.08}),f.box(1,.1,.34,u*(Se-1.5),8.74,0,3159098,{metal:.6,rough:.4}),f.box(.86,.03,.26,u*(Se-1.5),8.68,0,16777215,{glow:7})},"lamp");let l=[],c=Se+1.1;l.push([-c,0,1,0],[-c,3.2,1,.1]);for(let f=0;f<=12;f++){let u=Math.PI-f/12*Math.PI;l.push([Math.cos(u)*c,3.2+Math.sin(u)*4.3,-Math.cos(u),-Math.sin(u)])}l.push([c,3.2,-1,.1],[c,0,-1,0]);let h=new Ae;{let f=[],u=[],p=[],m=l.length;for(let g=0;g<60;g++)l.forEach(([_,y,M,S])=>{f.push(_,y,-g/59),u.push(M,S,0)});for(let g=0;g<59;g++)for(let _=0;_<m-1;_++){let y=g*m+_;p.push(y,y+m,y+1,y+1,y+m,y+m+1)}h.setAttribute("position",new Nt(f,3)),h.setAttribute("normal",new Nt(u,3)),h.setIndex(p)}let d=new Qn({color:9077368,roughness:.35,metalness:0,side:Ue,envMapIntensity:.2});Ni(d,{key:"tun",refl:.9,uni:r,pre:"uniform float kind;",frag:"{ float s = uS-vWp.z, y = vWp.y; vec2 tl = abs(fract(vec2(s*.5,y*1.1))-.5); float gl = smoothstep(.47,.5,max(tl.x,tl.y)); vec3 l = outgoingLight*.5*(1.-gl*.45)*(.75+.35*n2(vec2(s*.4,y*2.))); vec3 w = vec3(1.,.50,.16); if(kind>4.5) w = vec3(.4,.6,1.); if(kind>.5&&kind<1.5) w = vec3(.7,.85,1.); if(kind>2.5&&kind<3.5) w = vec3(.4,1.,.95); l *= mix(vec3(1.),w,.6)*1.5; l = mix(l, l*.35, step(y,.95)); l += w*smoothstep(.08,.04,abs(y-1.35))*.55; float ln = smoothstep(.30,.16,abs(abs(vWp.x)-3.4))*step(6.4,y); l += w*ln*smoothstep(3.0,2.3,abs(mod(s,8.)-4.))*7.; l += vec3(.1,1.,.45)*smoothstep(.9,.8,abs(mod(s,56.)-28.))*smoothstep(.28,.22,abs(y-2.2))*step(vWp.x,0.)*1.6; outgoingLight = l; }"}),this.tun=[0,1].map(()=>{let f=new Ce,u=new Bt(h,d);u.frustumCulled=!1,f.add(u);let p=new ue,x=new Jn;x.moveTo(-30,-4),x.lineTo(30,-4),x.lineTo(30,13),x.lineTo(-30,13),x.lineTo(-30,-4);let m=new _s;m.moveTo(-c,0),m.lineTo(-c,3.2),m.absellipse(0,3.2,c,4.3,Math.PI,0,!0),m.lineTo(c,0),m.lineTo(-c,0),x.holes.push(m);let g=new Ms(x,24);p.add(g,4867648,{rough:.8});for(let y=0;y<=26;y++){let M=Math.PI*y/26;p.box(.5,.18,.3,Math.cos(M)*(c+.3),3.2+Math.sin(M)*4.6,.1,16760944,{glow:1.7,rz:M+Math.PI/2})}let _=new Bt(p.geo(),Re({side:Ue}));return _.frustumCulled=!1,f.add(_),f.userData={a:u,fr:_},f.visible=!1,t.add(f),f});{let f=new ue,u=new Ae,p=Se-.3,x=[],m=[],g=14;for(let _=0;_<=g;_++){let y=_/g,M=y*y*1.25;for(let S of[-p,p])x.push(S,M+.015,-y*9)}for(let _=0;_<g;_++){let y=_*2;m.push(y,y+1,y+2,y+1,y+3,y+2)}u.setAttribute("position",new Nt(x,3)),u.setIndex(m),u.computeVertexNormals(),f.add(u,2106412,{rough:.4,metal:.7});for(let _=0;_<5;_++){let y=.12+_*.19,M=y*y*1.25+.05;for(let S of[-1,1])for(let b=0;b<9;b++){let v=S*(b*.62+.1);f.box(.5,.02,.38,v,M-0,-y*9+b*.16,16752656,{glow:2.4+_*.5,ry:-S*.28,rx:-y*.26})}}for(let _ of[-1,1])f.box(.14,1.2,.14,_*p,.7,-9,16719888,{glow:4});this.rampG=f.geo(),this.ramps=[0,1].map(()=>{let _=new Bt(this.rampG,this.lampK);return _.frustumCulled=!1,_.visible=!1,t.add(_),_})}this.gantries();for(let f in Yh)this.sets[f]=new Ce,this.sets[f].visible=!1,t.add(this.sets[f]);this.tokyo(e),this.snow(e),this.desert(e),this.sea(e),this.volcano(e),this.space(e),t.traverse(f=>{f.isMesh&&f!==this.sky&&(f.frustumCulled=!1)}),this.envs={}}rep(t,e){let n=new gi,i=new ue;for(let h of[-1,1])t(i,h);let r=i.geo();n.index=r.index;for(let h in r.attributes)n.setAttribute(h,r.attributes[h]);let a=14;n.setAttribute("k",new En(new Float32Array(a).map((h,d)=>d),1)),n.instanceCount=a;let o=Re({key:e,vert:"float G_ = uLampG.x; { float s_ = k*G_-G_-mod(uS,G_)+uS; if((s_>uTR.x-3.&&s_<uTR.y+3.)||(s_>uTR.z-3.&&s_<uTR.w+3.)) wp_.xyz *= 0.; } wp_.z += mod(uS,G_) - k*G_ + G_; wp_.y *= uLampG.y/8.6;"}),l=o.onBeforeCompile;o.onBeforeCompile=h=>{l(h),h.vertexShader=h.vertexShader.replace("attribute vec3 aux;","attribute vec3 aux; attribute float k; uniform vec4 uLampG, uTR;"),h.fragmentShader=h.fragmentShader.replace("outgoingLight = diffuseColor.rgb*(vAux.z>8.","outgoingLight = (vAux.z>6.?uLamp.rgb*1.6*uLamp.a:diffuseColor.rgb)*(vAux.z>8.")};let c=new Bt(n,o);return c.frustumCulled=!1,this.s.add(c),c}field(t,e,n,i,r,a={}){let o=new gi;o.index=t.index;for(let f in t.attributes)o.setAttribute(f,t.attributes[f]);let l=new Float32Array(e.length*4),c=new Float32Array(e.length*4);e.forEach((f,u)=>{l.set([f[0],f[1],f[2],f[6]||0],u*4),c.set([f[3],f[4],f[5],f[7]??Math.random()],u*4)}),o.setAttribute("iA",new En(l,4)),o.setAttribute("iB",new En(c,4)),o.instanceCount=e.length;let h=i.onBeforeCompile;if(!i.userData.f){i.userData.f=1;let f=i.customProgramCacheKey();i.customProgramCacheKey=()=>f+"f"+n+(a.spin||"")+(a.sway||""),i.onBeforeCompile=u=>{h(u),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 iA, iB; uniform vec4 uTR; flat varying vec4 vI; varying vec3 vL;`).replace("#include <beginnormal_vertex>",`float ca_ = cos(iA.w${a.spin?"+uTime*(iB.w-.5)*"+a.spin:""}), sa_ = sin(iA.w${a.spin?"+uTime*(iB.w-.5)*"+a.spin:""}); vec3 objectNormal = normalize(normal/iB.xyz); objectNormal.xz = mat2(ca_,-sa_,sa_,ca_)*objectNormal.xz;`).replace("#include <begin_vertex>",`vec3 transformed = position*iB.xyz; vL = position; { float c2_ = cos(iA.w${a.spin?"+uTime*(iB.w-.5)*"+a.spin:""}), s2_ = sin(iA.w${a.spin?"+uTime*(iB.w-.5)*"+a.spin:""}); transformed.xz = mat2(c2_,-s2_,s2_,c2_)*transformed.xz; } vI = iB; float z_ = mod(iA.z+uS, ${n.toFixed(1)})-${(n-40).toFixed(1)}; { float s_ = uS-z_; if((s_>uTR.x-2.&&s_<uTR.y+2.)||(s_>uTR.z-2.&&s_<uTR.w+2.)) transformed *= 0.; } transformed += vec3(iA.x, iA.y${a.sway?"+sin(uTime*.7+iB.w*40.)*"+a.sway:""}, z_);`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
flat varying vec4 vI; varying vec3 vL;`)}}let d=new Bt(o,i);return d.frustumCulled=!1,r.add(d),d}gantries(){let t=document.createElement("canvas");t.width=1024,t.height=1024;let e=t.getContext("2d");this.signC=t;let n='"Zen",sans-serif';[["\u6771\u4EAC","\u7518\u5473","TOKYO","KANMI","2-26"],["\u9280\u5EA7","\u30AB\u30E9\u30E1\u30EB\u5742","GINZA","CARAMEL","C1"],["\u51B7\u8535\u5EAB","\u8CDE\u5473\u671F\u9650","FRIDGE","BEST BEFORE","\u51FA\u53E3"],["\u3053\u306E\u5148","\u63FA\u308C\u308B","AHEAD","WOBBLE","\u6CE8\u610F"]].forEach(([c,h,d,f,u],p)=>{let x=p*256;e.fillStyle="#0a5a3c",e.fillRect(0,x,1024,256),e.strokeStyle="#eef4ee",e.lineWidth=7,e.beginPath(),e.roundRect(12,x+12,1e3,232,22),e.stroke(),e.fillStyle="#f2f6f0",e.textBaseline="middle",e.textAlign="left";let m=(g,_,y)=>{e.font=`900 104px ${n}`,e.fillText(g,_,x+104,y)};m(c,190,320),m(h,580,400),e.font=`700 40px ${n}`,e.fillText(d,194,x+196),e.fillText(f,584,x+196),e.beginPath(),e.moveTo(100,x+52),e.lineTo(152,x+118),e.lineTo(118,x+118),e.lineTo(118,x+206),e.lineTo(82,x+206),e.lineTo(82,x+118),e.lineTo(48,x+118),e.fill()});let r=this.signT=new $i(t);r.colorSpace=an,r.anisotropy=4;let a=new $n({map:r});Ni(a,{lit:!1,key:"sign",frag:"outgoingLight *= 1.5;"});let o=new ue;for(let c of[-1,1])o.cyl(.16,8.2,c*(Se+.8),4.1,0,9080984,{metal:.7,rough:.4});for(let c of[7.1,8.1])o.box(Se*2+1.8,.13,.13,0,c,0,9080984,{metal:.7,rough:.4});for(let c=0;c<12;c++)o.box(.06,1.35,.06,-Se+c*Se/5.5,7.6,0,9080984,{metal:.7,rough:.4,rz:c%2?.7:-.7});let l=o.geo();this.gant=[0,1,2].map(c=>{let h=new Ce,d=new Bt(l,this.lampK),f=new hn(8.4,2.1),u=f.attributes.uv;for(let x=0;x<4;x++)u.setY(x,(u.getY(x)+3-c)/4);let p=new Bt(f,a);return p.position.set(0,7.45,.2),h.add(d,p),h.userData={p,i:c},h.traverse(x=>x.frustumCulled=!1),this.s.add(h),h})}refreshSigns(){let t=this.gant;this.s.remove(...t),this.gantries()}boxGeo(){let t=new On(1,1,1);return t.translate(0,.5,0),t}tokyo(t){let e=this.sets.tokyo,n=new Qn({color:1710628,roughness:.5,envMapIntensity:.3});Ni(n,{lit:!1,key:"bld",frag:`{ vec3 a = abs(vL); vec3 sc = vI.xyz; float r = vI.w; bool side = abs(vL.x)>.499; bool top = vL.y>.999; vec2 q = side ? vec2(vL.z*sc.z, vL.y*sc.y) : vec2(vL.x*sc.x, vL.y*sc.y); float dist = length(vWp-cameraPosition); vec3 c = mix(vec3(.018,.018,.030),vec3(.045,.036,.050),h1(r*77.))*(.6+.4*vL.y);
        if(!top){ float st = floor(r*4.); vec2 cell = st<1. ? vec2(1.5,3.1) : st<2. ? vec2(2.6,3.3) : st<3. ? vec2(1.1,3.6) : vec2(5.2,3.1); vec2 i = floor(q/cell), f = fract(q/cell); float fl = h2(vec2(i.y, r*91.)); float lit = step(mix(.45,.80,h1(r*13.)), h2(i+r*57.)*.8+fl*.38); vec2 m = st<3. ? vec2(.16,.22) : vec2(.04,.26); float aa = clamp(dist*.004,.02,.3); float w = smoothstep(m.x-aa,m.x+aa,f.x)*smoothstep(1.-m.x+aa,1.-m.x-aa,f.x)*smoothstep(m.y-aa,m.y+aa,f.y)*smoothstep(1.-.1+aa,1.-.1-aa,f.y); vec3 wc = mix(vec3(1.,.70,.36),vec3(.72,.88,1.),step(.62,h2(vec2(i.y,r*31.)))); wc = mix(wc, vec3(1.,.42,.62), step(.965,h2(i+3.))); float in_ = .55+.45*n2(f*3.+i*7.); c += wc*w*lit*in_*(.75+.7*h2(i+9.)); c += vec3(.06,.08,.14)*w*(1.-lit)*.5; if(q.y<5.) c += pow(hue(r*7.+floor(q.x/6.)*.37),vec3(1.5))*smoothstep(1.2,.4,abs(q.y-3.4))*smoothstep(.5,.4,abs(fract(q.x/6.)-.5))*1.6; float eg = smoothstep(.4,.1,min(q.x+.5*(side?sc.z:sc.x), .5*(side?sc.z:sc.x)-q.x)); if(r>.82) c += pow(hue(r*40.),vec3(1.7))*eg*2.2; } else c *= .5; if(vL.y>.965&&r>.5) c += vec3(1.,.08,.03)*step(.5,fract(uTime*.45+r*9.))*smoothstep(.02,.0,1.-vL.y)*1.5; outgoingLight = c; }`});let i=[];for(let d of[-1,1]){for(let f=0;f<440;f+=15){let u=t.range(16,46);i.push([d*t.range(17,22)+d*3,-16,f+t.range(-2,2),t.range(10,15),u+6,t.range(10,14),0,t()])}for(let f=0;f<440;f+=20)i.push([d*t.range(40,58),-16,f+t.range(-5,5),t.range(14,24),t.range(38,92),t.range(14,22),0,t()]);for(let f=0;f<440;f+=30)i.push([d*t.range(76,150),-16,f+t.range(-8,8),t.range(20,36),t.range(60,150),t.range(20,32),0,t()])}this.field(this.boxGeo(),i,440,n,e);let r=["\u30D7\u30EA\u30F3","\u63FA","\u55AB\u8336\u3077\u308B","\u30AB\u30E9\u30E1\u30EB","\u6DF1\u591C\u98DF\u5802","\u5375","\u9EBA","\u7518\u5473","\u9152\u5834\u3086\u308C","BAR \u5F3E\u529B","\u8CEA\u5C4B","\u30B5\u30A6\u30CA","\u305F\u307E\u3054\u5BFF\u53F8","\u6B4C","24H","\u713C\u9CE5"],a=document.createElement("canvas");a.width=a.height=1024;let o=a.getContext("2d");this.neonC=a;let l=[330,190,45,12,280,150,210,0];r.forEach((d,f)=>{let u=f%8*128,p=(f>>3)*512;o.fillStyle="#07060c",o.fillRect(u,p,128,512);let x=l[f%8];o.strokeStyle=`hsl(${x},100%,62%)`,o.lineWidth=7,o.shadowColor=`hsl(${x},100%,50%)`,o.shadowBlur=16,o.beginPath(),o.roundRect(u+12,p+12,104,488,18),o.stroke();let m=[...d.replace(" ","")],g=Math.min(92,460/m.length);o.fillStyle=`hsl(${(x+f%3*40)%360},100%,82%)`,o.textAlign="center",o.textBaseline="middle",m.forEach((_,y)=>{o.font=`900 ${g*.9}px "Dela",sans-serif`,o.save(),o.translate(u+64,p+256+(y-(m.length-1)/2)*g),_==="\u30FC"&&o.rotate(Math.PI/2),o.fillText(_,0,0),o.restore()}),o.shadowBlur=0});let c=new $i(a);c.colorSpace=an,c.anisotropy=4;let h=new $n({map:c,side:Ue});Ni(h,{lit:!1,key:"neon",frag:"outgoingLight *= 2.0*(vI.w>.93 ? step(.2,fract(uTime*3.1+sin(uTime*9.)*.3)) : 1.);"});for(let d=0;d<16;d++){let f=new hn(1,1),u=f.attributes.uv;for(let x=0;x<4;x++)u.setXY(x,(d%8+u.getX(x))/8,1-((d>>3)+1-u.getY(x))/2);let p=[];for(let x=0;x<3;x++){let m=(d+x)%2?1:-1,g=t.range(5,10);p.push([m*t.range(12.4,15),t.range(3,15),(d*27.5+x*146+t.range(-6,6))%440,g*.25,g,1,m*-.32,t()])}this.field(f,p,440,h,e)}}land(t,e,n,i,r=Se+.4){let a=new Ae,o=[],l=[],c=34,h=110;for(let u of[-1,1]){let p=o.length/3;for(let x=0;x<h;x++)for(let m=0;m<c;m++){let g=m/(c-1);o.push(u*(r+230*g*g),0,24-(24+Zl)*Math.pow(x/(h-1),1.5))}for(let x=0;x<h-1;x++)for(let m=0;m<c-1;m++){let g=p+x*c+m;u>0?l.push(g,g+1,g+c,g+1,g+c+1,g+c):l.push(g,g+c,g+1,g+1,g+c,g+c+1)}}a.setAttribute("position",new Nt(o,3)),a.setIndex(l);let d=new We({uniforms:{...he,kc:{value:ie(1,1,1)}},side:Ue,vertexShader:`${ni}${Hl} uniform float uS, uTime; varying vec3 w, nn; varying float hh; float H(vec2 p){ float x = max(0., abs(p.x)-${r.toFixed(2)}); ${n} } void main(){ vec3 p = position; vec2 q = vec2(p.x, uS-p.z); float h = H(q), e = .6+abs(p.x)*.02; nn = normalize(vec3(h-H(q+vec2(e,0.)), e, H(q+vec2(0.,e))-h)); hh = h; p.y = h; w = p; gl_Position = projectionMatrix*viewMatrix*vec4(bend(p),1.); }`,fragmentShader:`${ni}${Ls} uniform vec3 uFog; uniform float uFogD; varying vec3 w, nn; varying float hh; void main(){ vec3 n = normalize(nn); vec2 q = vec2(w.x, uS-w.z); vec3 c; float dist = length(w-cameraPosition); ${i} float fd = dist*uFogD; c = mix(uFog, c, exp(-fd*fd)); gl_FragColor = vec4(c,1.); }`}),f=new Bt(a,d);return f.frustumCulled=!1,t.add(f),f}snow(t){let e=this.sets.snow;this.land(e,"s","float r = fbm(p*.045); return .5+smoothstep(0.,7.,x)*1.3+r*x*.22+pow(max(0.,x-22.)*.016,1.6)*9.*(.15+r*1.7)-.4;","float g = n2(q*3.)*.5+n2(q*11.)*.3; float d = max(0.,dot(n,normalize(vec3(-.45,.75,.35)))); c = vec3(.40,.52,.74)*(.07+.34*d+.06*g); float rk = smoothstep(.62,.45,n.y+n2(q*.6)*.2)*smoothstep(8.,20.,hh); c = mix(c, vec3(.035,.045,.07)*(.6+d), rk); c += vec3(.4,.52,.74)*roadLight(w,n,.4)*.30; c += vec3(.8,.95,1.)*pow(n2(q*37.),26.)*2.*smoothstep(60.,6.,dist); c += vec3(.05,.4,.3)*.10*n.y;");let n=new ue;n.cyl(.12,1.2,0,.6,0,2759700,{rough:.9,seg:8});for(let l=0;l<6;l++){let c=1.5*(1-l/6.6),h=.8+l*.72,d=new sr(c,1.25,11,3,!0),f=d.attributes.position;for(let p=0;p<f.count;p++){let x=Math.atan2(f.getZ(p),f.getX(p)),m=Math.hypot(f.getX(p),f.getZ(p))/c;f.setY(p,f.getY(p)-m*m*.22*(1+.6*Math.sin(x*5+l)))}d.computeVertexNormals(),d.translate(0,h+.5,0),n.add(d,797218,{rough:.9});let u=d.clone();u.scale(.93,1,.93),u.translate(0,.16,0),n.add(u,12900592,{rough:.8})}let i=Re({side:Ue,key:"pine",refl:.1}),r=[];for(let l of[-1,1])for(let c=0;c<120;c++){let h=9.5+Math.pow(t(),1.6)*60,d=t.range(1.1,2.6);r.push([l*h,.1+h*.06+Math.max(0,h-22)*.14,t()*440,d,d*t.range(1,1.4),d,t()*6,t()])}this.field(n.geo(),r,440,i,e);let a=new ue;a.cyl(.05,2.6,0,1.3,0,16777215,{rough:.6});for(let l=0;l<3;l++)a.cyl(.056,.4,0,.7+l*.8,0,14689304,{rough:.5,glow:.5});a.box(.34,.34,.03,0,2.7,0,16752656,{glow:1.6,rz:Math.PI/4});let o=[];for(let l=0;l<22;l++)for(let c of[-1,1])o.push([c*(Se+.9),.4,l*20,1,1,1,0,0]);this.field(a.geo(),o,440,Re({key:"pole"}),e)}desert(t){let e=this.sets.desert;this.land(e,"d","float r = n2(p*vec2(.030,.022)+3.), a = abs(sin(p.x*.05+p.y*.021+r*4.)); return .25+smoothstep(0.,10.,x)*(pow(1.-a,1.6)*(2.+min(x,60.)*.17)+r*2.)-.3;","float rp = sin(q.x*3.1+q.y*1.1+n2(q*.6)*7.)*.5+.5; float d = max(0.,dot(normalize(n+vec3(rp-.5,0.,rp-.5)*.18),normalize(vec3(.62,.42,-.62)))); c = vec3(.70,.30,.115)*(.035+.62*d*d+.08*rp*d); c += vec3(.22,.08,.24)*.35*(1.-d)*.5; c += vec3(.7,.36,.17)*roadLight(w,n,.3)*.28; c += vec3(1.,.5,.2)*.25*pow(clamp(1.-max(0.,dot(normalize(cameraPosition-w),n)),0.,1.),5.);");let n=new ue,i={rough:.75},r=3959354,a=(f,u,p,x,m,g)=>{let _=new vs(f,u,6,14),y=_.attributes.position;for(let M=0;M<y.count;M++){let S=Math.atan2(y.getZ(M),y.getX(M)),b=1+.09*Math.cos(S*7);y.setX(M,y.getX(M)*b),y.setZ(M,y.getZ(M)*b)}_.computeVertexNormals(),g&&_.applyMatrix4(g),_.translate(p,x,m),n.add(_,r,i)};a(.34,3,0,1.6,0),a(.2,.5,.62,1.7,0,new fe().makeRotationZ(1.57)),a(.2,1,.95,2.3,0),a(.18,.4,-.55,2.2,0,new fe().makeRotationZ(1.57)),a(.18,.7,-.8,2.65,0),n.add(new De(.13,8,6).translate(.1,3.45,.05),16730768,{glow:.8});let o=[];for(let f of[-1,1])for(let u=0;u<26;u++){let p=t.range(.7,1.5);o.push([f*t.range(9,40),-.1,t()*440,p,p,p,t()*6,t()])}this.field(n.geo(),o,440,Re({key:"cac",refl:.2}),e);let l=new ue;for(let f=0;f<4;f++){let u=9-f*1.7;l.add(new en(u*.88,u,3.4,40).translate(0,1.7+f*3.4,0),11038780,{rough:.8})}l.add(new en(3.4,3.55,.8,40).translate(0,13.9,0),3807754,{rough:.4});for(let f=0;f<14;f++){let u=f/14*Xh;l.box(.5,1.6,.3,Math.cos(u)*8.7,.8,Math.sin(u)*8.7,16752688,{glow:2.2,ry:-u})}let c=[];for(let f of[-1,1])for(let u=0;u<3;u++)c.push([f*t.range(44,80),0,u*147+(f>0?70:0),1.6,1.6,1.6,t()*6,0]);this.field(l.geo(),c,440,Re({key:"pyr",refl:.1}),e);let h=new ue;h.cyl(.07,2.2,0,1.1,0,3810326,{rough:.9}),h.cyl(.2,.26,0,2.25,0,2758672,{rough:.8,r2:.28}),h.add(new sr(.2,.75,12).translate(0,2.7,0),16752688,{glow:6});let d=[];for(let f=0;f<20;f++)for(let u of[-1,1])d.push([u*(Se+1.2),0,f*22,1,1,1,0,t()]);this.field(h.geo(),d,440,Re({key:"torch"}),e)}sea(t){let e=this.sets.sea,n=new hn(900,Zl+40,1,60).rotateX(-Math.PI/2);n.translate(0,0,-Zl/2+20);let i=new We({uniforms:{...he,hor:this.skyU.hor,glow:this.skyU.glow,moon:this.skyU.moon},vertexShader:`${Hl} varying vec3 w; void main(){ w = position; gl_Position = projectionMatrix*viewMatrix*vec4(bend(position)-vec3(0.,9.,0.),1.); }`,fragmentShader:`${ni} uniform float uS, uTime, uFlash; uniform vec3 hor, glow, moon, uFog; uniform float uFogD; varying vec3 w; float W(vec2 p){ return n2(p*.16+uTime*.22)*1.6+n2(p*.43-uTime*.4)*.7+n2(p*1.2+uTime*.7)*.28; } void main(){ vec3 p = vec3(w.x,-9.,w.z); vec2 q = vec2(w.x,uS-w.z); float dist = length(p-cameraPosition), e = .25+dist*.006; float a = W(q); vec3 n = normalize(vec3(a-W(q+vec2(e,0.)), e*2.2+dist*.006, W(q+vec2(0.,e))-a)); vec3 v = normalize(p-cameraPosition), r = reflect(v,n); float f = .03+.97*pow(clamp(1.-max(0.,-dot(v,n)),0.,1.),5.); vec3 sky = mix(hor+glow*.55, hor*.35, smoothstep(0.,.5,r.y)); vec3 c = vec3(.004,.022,.034)*(1.+a*.6)+sky*f*1.2; vec3 M = normalize(vec3(moon.x,moon.y,-1.)); c += vec3(1.,.96,.84)*pow(max(0.,dot(r,M)),260.)*7.+vec3(.8,.9,.9)*pow(max(0.,dot(r,M)),28.)*.22; c += vec3(.5,.75,.8)*smoothstep(2.05,2.35,a)*.12; c += vec3(.4,.5,.8)*uFlash*f; float fd = dist*uFogD; c = mix(uFog, c, exp(-fd*fd*.7)); gl_FragColor = vec4(c,1.); }`}),r=new Bt(n,i);r.frustumCulled=!1,e.add(r);let a=new ue;for(let h of[-1,1])a.box(1.5,62,2.2,h*(Se+2.4),21,0,9083044,{rough:.5,metal:.3,r:.2}),a.box(.12,46,.1,h*(Se+1.62),26,1.12,5302527,{glow:2.2});for(let h of[14,28,42])a.box(Se*2+4,1.6,1.4,0,h,0,9083044,{rough:.5,metal:.3,r:.15}),a.box(Se*2+2,.12,.1,0,h-.5,.75,5302527,{glow:2.4});a.add(new De(.4,10,8).translate(0,44,0),16719888,{glow:6}),this.field(a.geo(),[[0,0,100,1,1,1,0,0],[0,0,320,1,1,1,0,0]],440,Re({key:"brt"}),e);let o=h=>{let d=Math.abs((h%220+220)%220-110)/110;return 7+40*d*d},l=new ue;for(let h=0;h<440;h+=5.5)for(let d of[-1,1]){let f=o(h+10),u=d*(Se+2.4);l.add(new De(.16,6,5).translate(u,f,h),16773320,{glow:5}),l.box(.045,f,.045,u,f/2,h,10137788,{rough:.4,metal:.5});let p=o(h+15.5),x=Math.atan2(p-f,5.5);l.box(.16,.16,5.5/Math.cos(x),u,(f+p)/2,h+2.75,11057348,{rough:.4,metal:.4,rx:-x})}this.field(l.geo(),[[0,0,0,1,1,1,0,0]],440,this.whole(Re({key:"brc"}),440),e);let c=new ue;c.box(26,4,7,0,2,0,1713200,{rough:.5,r:.5}),c.box(16,3,5,2,5.4,0,13161692,{rough:.5,r:.3}),c.box(9,2.6,4,3,8,0,13161692,{rough:.5,r:.3});for(let h=0;h<14;h++)for(let d of[2.9,5.6,8])c.box(.7,.6,.1,-7+h*1.3+(d>7?2:0),d,d>7?2.06:d>5?2.56:3.56,16767120,{glow:3});c.cyl(.9,4,6,11,0,13641752,{rough:.5}),this.field(c.geo(),[[-90,-9,60,1,1,1,.4,0],[130,-9,260,1.2,1.2,1.2,-.5,0],[-170,-9,330,1.3,1.3,1.3,.2,0]],440,Re({key:"ship"}),e)}whole(t,e){let n=t.onBeforeCompile;return t.userData.f=1,t.customProgramCacheKey=()=>"whole"+e,t.onBeforeCompile=i=>{n(i),i.vertexShader=i.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; float c_ = floor(position.z/5.5+.01)*5.5; transformed.z = mod(c_+uS,${e}.)-${e-40}.+(position.z-c_);`)},t}volcano(t){let e=this.sets.volcano;this.land(e,"v","float r = fbm(p*.07), q2 = n2(p*.021); return -1.2+smoothstep(0.,12.,x)*(r*9.*(.3+min(x,70.)*.028)-3.6)+pow(max(0.,x-60.)*.015,1.6)*24.*q2;","float cr = fbm(q*.21+3.), c2 = fbm(q*.9); float lv = smoothstep(.35,-1.9,hh+c2*1.6); float d = max(0.,dot(n,normalize(vec3(.1,.6,-.8)))); c = vec3(.030,.020,.020)*(.5+1.6*d+.6*c2); float v_ = smoothstep(.030,.0,abs(cr-.47))*(.5+.5*n2(q*.4)); c += vec3(3.,.46,.03)*v_*smoothstep(8.,0.,hh)*1.1; float fl = fbm(q*.33+vec2(uTime*.10,uTime*.23)); vec3 la = mix(vec3(.55,.035,.004),vec3(4.2,1.05,.10),pow(fl*1.5,3.)); c = mix(c, la, lv); c += vec3(.5,.07,.01)*smoothstep(4.,-1.,hh)*.35; c += vec3(.5,.3,.2)*roadLight(w,n,.2)*.10;");let n=new ue,i=ii(3);for(let a=0;a<7;a++){let o=i.range(2.5,8),l=i()*Xh,c=i.range(0,1.4);n.add(new en(.62,.7,o,6).toNonIndexed().rotateY(i()*2).translate(Math.cos(l)*c,o/2,Math.sin(l)*c),1840148,{rough:.75})}let r=[];for(let a of[-1,1])for(let o=0;o<30;o++){let l=t.range(.7,2.2);r.push([a*t.range(11,60),-2.4,t()*440,l,l*t.range(.8,1.5),l,t()*6,t()])}this.field(n.geo(),r,440,Re({key:"bas",refl:.4,frag:"outgoingLight += vec3(1.6,.22,.02)*exp(-max(0.,vWp.y+1.4)*.9)*(.6+.4*n2(vWp.xy*3.));"}),e)}space(t){let e=this.sets.space,n=new jn(1,4),i=n.attributes.position,r=(f,u,p)=>Math.sin(f*2.1+u)*Math.cos(u*1.7+p*1.3)*Math.sin(p*2.3+f*.7);for(let f=0;f<i.count;f++){let u=new D().fromBufferAttribute(i,f),p=1+.32*r(u.x*1.5,u.y*1.5,u.z*1.5)+.12*r(u.x*4,u.y*4+2,u.z*4)+.05*r(u.x*9,u.y*9,u.z*9);i.setXYZ(f,u.x*p,u.y*p,u.z*p)}n.computeVertexNormals();let a=new ue;a.add(n,6969976,{rough:.8});let o=[];for(let f of[-1,1])for(let u=0;u<46;u++){let p=Math.pow(t(),2.4)*7+.5;o.push([f*t.range(13+p,100),t.range(-26,34),t()*440,p,p*t.range(.7,1),p*t.range(.7,1.3),t()*6,t()])}this.field(a.geo(),o,440,Re({key:"ast",refl:.2}),e,{spin:"1.1",sway:".8"});let l=new ue,c=13,h=new Xe(c,.75,14,80);l.add(h,12107984,{rough:.25,metal:.8}),l.add(new Xe(c-.72,.07,8,90),6353151,{glow:5}),l.add(new Xe(c+.72,.07,8,90),16732368,{glow:4});for(let f=0;f<24;f++){let u=f/24*Xh;l.box(1,.5,1.9,Math.cos(u)*c,Math.sin(u)*c,0,7897232,{rough:.4,metal:.7,rz:u,r:.06}),f%2&&l.box(.3,.25,.1,Math.cos(u)*c,Math.sin(u)*c,.98,16767120,{glow:4,rz:u})}this.field(l.geo(),[[0,3,60,1,1,1,0,0],[0,3,206,1,1,1,0,0],[0,3,353,1,1,1,0,0]],440,Re({key:"rng",refl:.8}),e);let d=new ue;d.cyl(1.4,8,0,0,0,13159640,{ax:"x",rough:.35,metal:.6,seg:26});for(let f of[-1,1]){for(let u=0;u<3;u++)d.box(2.4,.06,6,f*(7+u*2.7),0,0,1321592,{rough:.15,metal:.6});d.box(8.6,.14,.2,f*8,0,0,13685980,{metal:.8,rough:.3})}for(let f=0;f<7;f++)d.box(.45,.35,.1,-3+f,.2,1.38,16769184,{glow:3.5});d.add(new De(1.5,20,14).translate(0,2.2,0),13159640,{rough:.3,metal:.6}),this.field(d.geo(),[[-36,16,120,1.3,1.3,1.3,.5,.3],[44,24,330,1.6,1.6,1.6,-.7,.6]],440,Re({key:"sat"}),e)}env(t){if(this.envs[t])return this.envs[t];let e=this.s.children.map(l=>[l,l.visible]);for(let[l]of e)l.isLight||(l.visible=!1);this.sky.visible=!0;let n=this.apply(Yh[t],1,!0),i=new gr(this.r),r=this.s,a=r.environment;r.environment=null;let o=i.fromScene(r,.02,1,700);r.environment=a,i.dispose();for(let[l,c]of e)l.visible=c;return this.apply(n,1,!0),this.envs[t]=o.texture}apply(t,e,n){let i=this.skyU,r={top:i.top.value.clone(),hor:i.hor.value.clone(),glow:i.glow.value.clone(),moon:i.moon.value.toArray(),stars:i.stars.value,aurora:i.aurora.value,nebula:i.nebula.value,kind:this.u.kind.value};if(i.top.value.copy(t.top),i.hor.value.copy(t.hor),i.glow.value.copy(t.glow),i.moon.value.set(...t.moon||[0,0,0]),i.stars.value=t.stars||0,i.aurora.value=t.aurora||0,i.nebula.value=t.nebula||0,i.planet.value=t.kind===5?1:0,i.erupt.value=t.kind===4?1:0,i.tower.value=t.kind===0?1:0,n)return r}setStage(t){if(this.cur===t)return;let e=this.L=Yh[t];this.cur=t;for(let i in this.sets)this.sets[i].visible=i===t;let n=this.env(t);this.apply(e),this.s.environment=n,this.s.environmentIntensity=1,he.uFog.value.copy(e.fog),this.u.kind.value=e.kind,this.u.roadC.value.copy(e.road),this.u.lineC.value.copy(e.line),this.hemi.color.set(e.hemi[0]),this.hemi.groundColor.set(e.hemi[1]),this.key.color.set(e.key[0])}update(t,e,n,i){let r=this.L,a=he;a.uS.value=e;let o=this.tk=Pe(this.tk||0,t.inTunnel(e)?1:0,9,n),l=[[1,.5,.17],[.7,.85,1],[1,.5,.17],[.4,1,.95],[1,.42,.12],[.45,.62,1]][r.kind],c=t.inTunnel(e);a.uLamp.value.set(...c?l:r.lamp.slice(0,3),c?.85:1),a.uLampG.value.set(c?8:r.lamp[3],c?6.9:r.lamp[4],c?3.4:r.lamp[5],c?1.6:1),a.uNeon.value=r.neon*(1-o),a.uFogD.value=r.fd,a.uWet.value=r.wet*(1-o*.75),this.u.puddle.value=i*(1-o),this.hemi.intensity=r.hemi[2]*Tt(1,.45,o),this.key.intensity=r.key[1]*Tt(1,.15,o),this.lampI.visible=!c;let h=this.u.gap.value,d=0;h.set(-1e4,0,-1e4,0),this.ramps.forEach(u=>u.visible=!1);for(let u of t.ramps){let p=u.s-e;if(p<-90||p>440||d>1)continue;h.setComponent(d*2,u.s),h.setComponent(d*2+1,u.s+u.gap);let x=this.ramps[d++];x.visible=!0,x.position.z=-(p-9)}this.tun.forEach(u=>u.visible=!1),he.uTR.value.set(-1e5,-1e5,-1e5,-1e5);let f=0;for(let u of t.tunnels){if(u.s1<e-30||u.s0>e+440||f>1)continue;he.uTR.value.setComponent(f*2,u.s0),he.uTR.value.setComponent(f*2+1,u.s1);let p=this.tun[f++];p.visible=!0,p.userData.a.scale.z=u.s1-u.s0,p.position.z=-(u.s0-e),p.userData.fr.visible=u.s0>e-4}this.gant.forEach((u,p)=>{let m=130+p*240,_=-(720-((e-m)%720+720)%720)+0,y=_<-430?_+720:_;u.position.z=y;let M=e-y;u.visible=y>-430&&y<14&&r.kind!==5&&!t.tunnels.some(S=>M>S.s0-16&&M<S.s1+12)&&!t.ramps.some(S=>M>S.s-30&&M<S.s+S.gap+8)})}};var ln=9,ke=14,Kl=class{constructor(t){this.set(t)}set(t){this.P=t;let e=ln*ke;this.d=new Float32Array(e*3),this.v=new Float32Array(e*3),this.c=new Float32Array(ln*3),this.cv=new Float32Array(ln*3),this.my=new Float32Array(ln),this.lx=0,this.lz=0,this.sq=0,this.tw=0,this.twv=0}reset(){this.d.fill(0),this.v.fill(0),this.c.fill(0),this.cv.fill(0),this.tw=this.twv=0,this.my.fill(0)}goal(t,e){let n=this.P.H,i=Math.min(1.35,Math.hypot(this.lx,this.lz)),r=Math.pow(t,1.7)*n*.5;e[0]=this.lx*r,e[2]=this.lz*r,e[1]=-i*i*r*.3+this.sq*t*n*.62}step(t,e,n,i,r=0,a=0){this.lx=e,this.lz=n,this.sq=Ut(i,-.42,.22);let o=this.P,l=o.w*2*Math.PI,c=[0,0,0],h=3,d=t/h,f=l*l*11,u=l*o.z*6.5,p=l*l*5.2,x=l*o.z*2.1,m=l*l*7;for(let g=0;g<h;g++){this.twv+=(-this.tw*l*l*1.5-this.twv*l*o.z*2)*d,this.tw+=this.twv*d;for(let _=0;_<ln;_++){let y=_/(ln-1);this.goal(y,c);let M=_*3;for(let A=0;A<3;A++)this.cv[M+A]+=((c[A]-this.c[M+A])*f-this.cv[M+A]*u)*d,this.c[M+A]+=this.cv[M+A]*d;_===0&&(this.c[0]=this.c[1]=this.c[2]=0);let S=Math.pow(y,.55),b=-this.sq*.5*(.35+Math.sin(Math.PI*Math.min(1,y*.8+.12))*.9),v=Math.min(ln-1,_+1),w=(this.c[v*3]-this.c[Math.max(0,_-1)*3])/((v-Math.max(0,_-1))*o.H/(ln-1)),C=(this.c[v*3+2]-this.c[Math.max(0,_-1)*3+2])/((v-Math.max(0,_-1))*o.H/(ln-1));for(let A=0;A<ke;A++){let L=A/ke*6.28318,F=Math.cos(L),P=Math.sin(L),O=(_*ke+A)*3,k=(_*ke+(A+1)%ke)*3,V=(_*ke+(A+ke-1)%ke)*3,B=Math.min(ln-1,_+1)*ke+A,Y=Math.max(0,_-1)*ke+A,W=o.R,j=-P*this.tw*y*W,ct=F*this.tw*y*W,Et=-(w*F+C*P)*W*.82,jt=w*F+C*P,Z=Ut(jt,-1,1)*.16*Math.sin(Math.PI*y)*W,xt=this.c[_*3]+F*(b*W+Z)+j,Rt=this.c[_*3+1]+Et*S,Ht=this.c[_*3+2]+P*(b*W+Z)+ct;for(let st=0;st<3;st++){let Gt=st===0?xt:st===1?Rt:Ht,Me=this.d,Wt=(Me[k+st]+Me[V+st]+Me[B*3+st]+Me[Y*3+st])*.25,se=r?r*Math.sin(a*(47+st*13)+A*1.9+_*1.3)*l*l*.02*S:0;this.v[O+st]+=((Gt-Me[O+st])*p+(Wt-Me[O+st])*m*.35-this.v[O+st]*x+se)*d}}}for(let _=0;_<this.d.length;_++)this.d[_]+=this.v[_]*d;for(let _=0;_<ke*3;_++)this.d[_]*=.82,this.v[_]*=.82}this.mean()}mean(){for(let t=0;t<ln;t++){let e=0;for(let n=0;n<ke;n++)e+=this.d[(t*ke+n)*3+1];this.my[t]=Tt(this.c[t*3+1],e/ke,.88)}}poke(t,e,n,i,r){let a=this.P;for(let o=1;o<ln;o++)for(let l=0;l<ke;l++){let c=l/ke*6.28318,h=Math.cos(c)*a.R,d=o/(ln-1)*a.H,f=Math.sin(c)*a.R,u=Math.hypot(h-t,d-e,f-n),p=Math.exp(-((u/i)**2))*r,x=(o*ke+l)*3,m=Math.max(u,.1);this.v[x]+=(h-t)/m*p,this.v[x+1]+=(d-e)/m*p,this.v[x+2]+=(f-n)/m*p}}ripple(t){for(let e=1;e<ln;e++)for(let n=0;n<ke;n++){let i=(e*ke+n)*3,r=n/ke*6.28318,a=t*Math.sin(e*1.5)*e/ln;this.v[i]+=Math.cos(r)*a,this.v[i+2]+=Math.sin(r)*a,this.v[i+1]+=t*.6*Math.cos(r*2+e)}}at(t,e,n,i){let r=Ut(e,0,1)*(ln-1),a=Math.min(ln-2,r|0),o=r-a,l=(t/6.28318%1+1)%1*ke,c=l|0,h=l-c,d=this._w||=new Float64Array(8);Rd(o,d,0),Rd(h,d,4);let f=0,u=0,p=0,x=0,m=0,g=0;for(let _=0;_<4;_++){let y=Ut(a+_-1,0,ln-1),M=d[_];if(x+=this.c[y*3]*M,m+=this.my[y]*M,g+=this.c[y*3+2]*M,n>0)for(let S=0;S<4;S++){let b=(y*ke+(c+S-1+ke)%ke)*3,v=M*d[4+S];f+=this.d[b]*v,u+=this.d[b+1]*v,p+=this.d[b+2]*v}}return i[0]=Tt(x,f,n),i[1]=Tt(m,u,n),i[2]=Tt(g,p,n),i}snap(){let t=new Float32Array(this.d.length+this.c.length);return t.set(this.d),t.set(this.c,this.d.length),t}load(t,e,n){let i=this.d.length;for(let r=0;r<i;r++)this.d[r]=e?Tt(t[r],e[r],n):t[r];for(let r=0;r<this.c.length;r++)this.c[r]=e?Tt(t[i+r],e[i+r],n):t[i+r];this.mean()}};function Rd(s,t,e){let n=s*s,i=n*s;t[e]=-.5*i+n-.5*s,t[e+1]=1.5*i-2.5*n+1,t[e+2]=-1.5*i+2*n+.5*s,t[e+3]=.5*i-.5*n}var bi=112,Oi=Math.PI*2,we=(s,t,e)=>new zt(s,t,e),yr=(s,t=1,e=.1,n=0)=>{let i=[];i.push([t*.97,0],[t,.025]);for(let r=1;r<=14;r++){let a=.025+(1-e-.025)*r/15;i.push([Tt(t,s,a)+Math.sin(a*Math.PI)*.018,a])}for(let r=0;r<=8;r++){let a=r/8*Math.PI/2;i.push([Tt(t,s,1-e)-e*.8*(1-Math.cos(a)),1-e+e*Math.sin(a)])}return i},l_=()=>{let s=[[.98,0],[1,.02]],t=[[1,.93,.36],[.76,.7,.69],[.52,.46,1]],e=.02;return t.forEach(([n,i,r],a)=>{for(let o=a?0:1;o<=6;o++)s.push([Tt(n,i,o/7)+(a&&o===0?.035:0),Tt(e,r-.05,o/7)+(a&&o===0?.004:0)]);for(let o=0;o<=5;o++){let l=o/5*Math.PI/2;s.push([i-.055*(1-Math.cos(l)),r-.05+.05*Math.sin(l)])}e=r}),s},c_=()=>{let s=[[1.06,0],[1.075,.02],[1.06,.045],[1,.06]];for(let t=1;t<=16;t++){let e=.06+.85*t/17;s.push([Tt(1,.76,e)+(Math.abs(e-.3)<.035||Math.abs(e-.7)<.035?.022:0),e])}for(let t=0;t<=7;t++){let e=t/7*Math.PI/2;s.push([.765-.07*(1-Math.cos(e)),.925+.075*Math.sin(e)])}return s},h_={purin:{prof:yr(.7),col:we(1,.69,.15),sss:we(1,.56,.1),sauce:we(.085,.018,.003),thin:we(.62,.17,.012),k:1},tofu:{prof:yr(.985,1,.055),sq:5,col:we(.9,.87,.76),sss:we(1,.93,.82),sauce:we(.045,.012,.004),thin:we(.3,.1,.02),k:.75,rough:.38,drip:.75,top:"negi"},jelly:{prof:yr(.72,1,.16),flute:9,col:we(.8,.012,.03),sss:we(1,.03,.05),sauce:we(1,.9,.8),thin:we(1,.9,.8),k:1.5,clear:1,rough:.05,drip:0,top:"mint"},kyodai:{prof:yr(.72,1,.09),col:we(1,.67,.14),sss:we(1,.54,.09),sauce:we(.075,.016,.003),thin:we(.6,.16,.012),k:1,drips:20},sandan:{prof:l_(),col:we(1,.7,.16),sss:we(1,.57,.11),sauce:we(.085,.018,.003),thin:we(.62,.17,.012),k:1,tier:1},bucket:{prof:c_(),col:we(1,.66,.13),sss:we(1,.53,.08),sauce:we(.07,.014,.003),thin:we(.58,.15,.01),k:1,drips:18},gold:{prof:yr(.7),col:we(1,.56,.09),sss:we(1,.55,.1),sauce:we(.32,.09,.008),thin:we(.9,.32,.03),k:.7,metal:.86,rough:.17},legend:{prof:yr(.76,1,.06),flute:24,fl:.012,col:we(1,.74,.22),sss:we(1,.62,.15),sauce:we(.09,.02,.003),thin:we(.66,.19,.014),k:1.1,drip:.16}};var Cd=(s,t)=>{let e=1;if(s.sq){let n=Math.abs(Math.cos(t)),i=Math.abs(Math.sin(t));e=Math.pow(n**s.sq+i**s.sq,-1/s.sq)*.93}return e},u_=`
uniform sampler2D uDrip; uniform vec3 uCol, uSss, uSauce, uThin; uniform float uK, uClear, uTopR, uInside, uTier, uH, uGlow, uFill; varying vec4 vRest; varying vec3 vWp; varying float vSkin;
float dl(float a){ return texture2D(uDrip, vec2(a,.5)).r; }
// thickness of the sauce at a rest point: distance above the running edge of the drips
float sauceT(vec4 r){ float top = smoothstep(.9,.985,r.y); float d = 1.-r.y; if(uTier>.5){ float t1 = .355, t2 = .685; d = r.y>t2+.004 ? 1.-r.y : r.y>t1+.004 ? (t2-r.y)*1.05 : (t1-r.y)*1.1; } float l = dl(r.x); return mix(l-d*uH, .6, smoothstep(.975,.998,r.y)); }
float beadH(float t){ return smoothstep(0.,.10,t)*(1.-.35*smoothstep(.10,.34,t))*.05; }`,f_=`
  float sT = sauceT(vRest), sM = 0.; if(uSauceOn>.5 && vSkin>.5){ sM = smoothstep(0.,.022,sT); vec2 e = vec2(.0045,.006); vec2 dg = vec2(beadH(sauceT(vRest+vec4(e.x,0.,0.,0.)))-beadH(sauceT(vRest-vec4(e.x,0.,0.,0.))), beadH(sauceT(vRest+vec4(0.,e.y,0.,0.)))-beadH(sauceT(vRest-vec4(0.,e.y,0.,0.))))/(2.*e); vec3 dpx = dFdx(vWp), dpy = dFdy(vWp); vec3 wn = inverseTransformDirection(normal,viewMatrix); float bx = dot(dg,dFdx(vRest.xy)), by = dot(dg,dFdy(vRest.xy)); vec3 r1 = cross(dpy,wn), r2 = cross(wn,dpx); float det = dot(dpx,r1); vec3 g = sign(det)*(bx*r1+by*r2)/max(abs(det),1e-9); float gl = length(g); g *= min(1.,1.6/max(gl,1e-5)); wn = normalize(wn - g); normal = normalize((viewMatrix*vec4(wn,0.)).xyz); }
  { vec3 wq = vRest.z>9. ? vWp : vec3(vRest.x*7.,vRest.y*3.,vRest.z*3.); float pr = n2(wq.xy*26.+wq.z*9.); float pit = smoothstep(.80,.93,n2(vec2(vRest.x*150.,vRest.y*42.)))*smoothstep(.36,.05,vRest.y)*(1.-uClear)*(1.-sM); normal = normalize(normal + (viewMatrix*vec4((pr-.5)*.018*(1.-sM), -pit*.35, (n2(wq.yz*23.)-.5)*.018*(1.-sM),0.)).xyz); if(vSkin<.5){ float a = n2(vWp.xy*17.+vWp.z*11.), b = n2(vWp.zy*19.-vWp.x*13.); normal = normalize(normal+(viewMatrix*vec4(a-.5,b-.5,a-b,0.)).xyz*.55); } }`,d_=`
  { vec3 wn = inverseTransformDirection(normal,viewMatrix), V = normalize(cameraPosition-vWp), R = reflect(-V,wn); float nv = max(0.,dot(wn,V)); float rim = pow(clamp(1.-nv,0.,1.),2.2); float body = 1.-sM; float H = vRest.y; vec3 S = uSss;
    // light that has travelled through the flesh: strongest where it is thin (rim, shoulders) and towards the lamps
    vec3 tr = roadLight(vWp, normalize(-V+vec3(0.,.55,0.)-wn*.25), .75); vec3 di = roadLight(vWp, wn, .55);
    float thin = .16+1.05*rim+.30*smoothstep(.5,1.,H); vec3 add = vec3(0.);
    add += diffuseColor.rgb*di*.17*body*(1.-uMetal*.7); add += S*tr*thin*.26*uK*body*(1.-uMetal);
    { vec3 L = uTailP-vWp; float d2 = dot(L,L); L *= inversesqrt(d2); float b = pow(max(0.,dot(V,-normalize(L+wn*.3))),2.)*.6 + max(0.,dot(wn,L)*.7+.3); add += (uTail.rgb*S*1.4+uTail.rgb*.10)*uTail.a*b*1.5/(d2*.7+.6)*uK*(body*.92+.08); }
    add += S*uGlow*(.012+.05*rim+.015*H)*body*uK; add += S*vec3(1.,1.,1.1)*uFlash*(.35+thin*.9)*body;
    if(uClear>.5){ vec3 rr = refract(-V,wn,.74); float dp = 1.1*nv+.2; vec3 seen = roadRefl(vWp,rr,.12)*1.3+roadRefl(vWp,normalize(rr+vec3(0.,.35,0.)),.4)*.8+uSss*.05; outgoingLight = outgoingLight*.42 + seen*pow(uSss*.96+.02, vec3(dp*.55))*.85 + uSss*tr*.36; float sp = smoothstep(.55,1.,n2(vRest.xy*vec2(40.,14.)))*0.; add += sp; }
    float ro = mix(uRough*1.1+.04, .07, sM); ro = clamp(max(ro, .7*length(fwidth(wn))*sM), 0., .6); float f0 = mix(.045,.09,sM); float fr = f0+(1.-f0)*pow(clamp(1.-nv,0.,1.),5.); fr = mix(fr, .55+.45*fr, uMetal*body); vec3 rf = roadRefl(vWp,R,ro)*mix(1.,.75,ro*2.)*mix(smoothstep(.16,.62,abs(R.x+.12)), 1., max(sM, uMetal)); add += rf*(fr*1.5+.02)*mix(vec3(1.),uCol*1.2,uMetal*body)*(vSkin<.5?.35:1.25);
    float ao = mix(.45,1.,smoothstep(0.,.22,H)); outgoingLight = outgoingLight*mix(ao,1.,sM*.5)+add*ao; if(vSkin<.5) outgoingLight += uSss*.05*uGlow; outgoingLight *= uFill; }`;function p_(s,t,e){let n=new Bn({color:16777215,roughness:.3,metalness:0,clearcoat:.7,clearcoatRoughness:.08,envMapIntensity:.55,side:kn}),i=n.userData.u={uDrip:{value:t},uCol:{value:s.col},uSss:{value:s.sss},uSauce:{value:s.sauce},uThin:{value:s.thin},uK:{value:s.k},uClear:{value:s.clear||0},uTier:{value:s.tier||0},uH:{value:e},uSauceOn:{value:s.drip===0?0:1},uMetal:{value:s.metal||0},uRough:{value:s.rough??.24},uGlow:{value:1},uFill:{value:1}};return n.onBeforeCompile=r=>{Object.assign(r.uniforms,he,i),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 rest; varying vec4 vRest; varying vec3 vWp; varying float vSkin;`).replace("#include <project_vertex>",`#include <project_vertex>
vRest = rest; vSkin = rest.w; vWp = (modelMatrix*vec4(transformed,1.)).xyz;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
${ni}
${Ls}
uniform float uSauceOn, uMetal, uRough; ${u_.replace("uniform float uK, uClear, uTopR, uInside,","uniform float uK, uClear,")}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${f_}
        { vec3 flesh = uCol*(.86+.14*vRest.y); flesh = mix(flesh, uCol*vec3(1.,.93,.80), (vSkin<.5?.6:0.)); vec3 sc = mix(uThin, uSauce, smoothstep(.0,.13,sT)); diffuseColor.rgb = mix(flesh, sc, sM); }`).replace("#include <roughnessmap_fragment>","float roughnessFactor = uRough;").replace("#include <metalnessmap_fragment>","float metalnessFactor = uMetal;").replace("#include <lights_physical_fragment>",`roughnessFactor = mix(vSkin<.5?.62:roughnessFactor, .06, sM); metalnessFactor *= 1.-sM;
#include <lights_physical_fragment>
material.clearcoat = vSkin<.5 ? .15 : material.clearcoat; material.clearcoatRoughness = mix(.36, material.clearcoatRoughness, max(sM, uMetal));`).replace("#include <opaque_fragment>",`${d_}
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>"pud",n}var Jl=class{constructor(t,e){this.key=t,this.P=Sn[t],this.L=h_[t],this.soft=new Kl(this.P),this.group=new Ce,this.build(e)}prof(t){let e=this.L.prof;for(let n=1;n<e.length;n++)if(e[n][1]>=t){let i=e[n-1],r=e[n];return Tt(i[0],r[0],(t-i[1])/Math.max(1e-6,r[1]-i[1]))}return e[e.length-1][0]*.5}R(t){let e=this.L;return Cd(e,t)*(1+(e.flute?Math.cos(t*e.flute)*(e.fl||.045):0))}build(t){let{R:e,H:n}=this.P,i=this.L,r=[],a=i.prof;for(let M=0;M<a.length;M++)r.push([a[M][0],a[M][1],1]),M<a.length-1&&a[M+1][1]-a[M][1]>.04&&r.push([(a[M][0]+a[M+1][0])/2,(a[M][1]+a[M+1][1])/2,1]);let o=a[a.length-1];for(let M of[.93,.8,.62,.42,.2,0])r.push([o[0]*M,1+(1-M*M)*.012,1]);let l=r.length,c=bi+1,h=this.geo=new Ae;this.rows=r;let d=new Float32Array(l*c*4),f=this.base=new Float32Array(l*c*3),u=this.par=new Float32Array(l*c*3),p=[];for(let M=0;M<l;M++)for(let S=0;S<=bi;S++){let b=M*c+S,v=S/bi*Oi,w=r[M][0]*this.R(v)*e,C=r[M][1]*n;f[b*3]=Math.cos(v)*w,f[b*3+1]=C,f[b*3+2]=Math.sin(v)*w,u[b*3]=v,u[b*3+1]=Math.min(1,r[M][1]),u[b*3+2]=Ut(r[M][0],0,1),d[b*4]=S/bi,d[b*4+1]=Math.min(1,r[M][1]),d[b*4+2]=r[M][0],d[b*4+3]=1,M<l-1&&S<bi&&p.push(b,b+c,b+1,b+1,b+c,b+c+1)}h.setIndex(p);let x=new on(new Float32Array(f),3),m=new on(new Float32Array(l*c*3),3);x.setUsage(Cs),m.setUsage(Cs),h.setAttribute("position",x),h.setAttribute("normal",m),h.setAttribute("rest",new on(d,4)),h.boundingSphere=new pi(new D(0,n/2,0),n*2),this.dripN=256,this.dripD=new Float32Array(256),this.dripT=new Yi(this.dripD,256,1,Rs,bn),this.dripT.wrapS=ms;let g=this.dripH=new Uint16Array(256);this.dripT=new Yi(g,256,1,Rs,fn),this.dripT.wrapS=ms,this.dripT.magFilter=this.dripT.minFilter=Je;let _=ii(77+this.key.length*13),y=i.drips||14;this.drips=Array.from({length:y},(M,S)=>({a:(S+_.range(-.32,.32))/y,w:_.range(.017,.034),l:_.range(.3,1)**1.2*(i.tier?.5:.74)*(i.drip||1)*Math.min(1.25,n/1.5),v:_.range(.004,.016),o:_()*9,g:0})),this.sauce(0),this.mat=p_(i,this.dripT,n),this.mesh=new Bt(h,this.mat),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,this.group.add(this.mesh),this.deform(),this.toppings()}sauce(t,e=0,n=0,i=0){let r=this.dripD,a=this.L,o=this.P.H,l=.1*(a.drip===void 0?1:Math.max(.5,a.drip));for(let c of this.drips)c.g=Math.min(c.g+c.v*t*(1+n*3),.32*o);for(let c=0;c<256;c++){let h=c/256;r[c]=l+.022*Math.sin(h*Oi*3+1)+.016*Math.sin(h*Oi*7)}for(let c of this.drips){let h=c.a+.012*n*Math.sin(Oi*c.a-i+Math.PI/2),d=(c.l+c.g)*(1+.22*n*Math.cos(Oi*c.a-i))+.008*Math.sin(e*2+c.o),f=c.w;for(let u=Math.floor((h-f*2.2)*256);u<=(h+f*2.2)*256;u++){let p=Math.abs(u/256-h)/f,x=(u%256+256)%256,m=p<1?Math.sqrt(1-p*p*p)*d:0,g=l+(d-l)*.3*Math.exp(-((p/1.15)**2)*1.6);r[x]=Math.max(r[x],m,g)}}for(let c=0;c<256;c++)this.dripH[c]=ra.toHalfFloat(r[c]);this.dripT.needsUpdate=!0}deform(){let t=this.geo.attributes.position,e=this.geo.attributes.normal,n=t.array,i=this.base,r=this.par,a=bi+1,o=this.rows.length,l=[0,0,0],c=this.soft;for(let d=0;d<n.length;d+=3)c.at(r[d],r[d+1],r[d+2],l),n[d]=i[d]+l[0],n[d+1]=Math.max(0,i[d+1]+l[1]),n[d+2]=i[d+2]+l[2];t.needsUpdate=!0;let h=e.array;for(let d=0;d<o;d++)for(let f=0;f<=bi;f++){let u=(d*a+f)*3,p=(d*a+(f+bi-1)%bi)*3,x=(d*a+(f+1)%bi)*3,m=(Math.min(o-1,d+1)*a+f)*3,g=(Math.max(0,d-1)*a+f)*3,_=n[x]-n[p],y=n[x+1]-n[p+1],M=n[x+2]-n[p+2],S=n[m]-n[g],b=n[m+1]-n[g+1],v=n[m+2]-n[g+2],w=b*M-v*y,C=v*_-S*M,A=S*y-b*_,L=Math.hypot(w,C,A);d===o-1||L<1e-9?(h[u]=h[u-a*3],h[u+1]=h[u+1-a*3],h[u+2]=h[u+2-a*3]):(h[u]=w/L,h[u+1]=C/L,h[u+2]=A/L)}e.needsUpdate=!0}toppings(){let t=this.top=new Ce,e=this.L.top,n=this.P.H;this.group.add(t);let i=(d,f=.12,u={})=>new Bn({color:d,roughness:f,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1,...u});if(e==="negi"){let d=i(7319084,.4),f=i(15331264,.4),u=ii(5),p=new Xe(.055,.02,8,16);for(let m=0;m<26;m++){let g=new Bt(p,m%3?d:f),_=u()*Oi,y=Math.sqrt(u())*.42;g.position.set(Math.cos(_)*y,.03+u()*.05,Math.sin(_)*y),g.rotation.set(Math.PI/2+u.range(-.7,.7),u.range(-.7,.7),0),g.scale.setScalar(u.range(.8,1.5)),t.add(g)}let x=new Bt(new De(.17,20,14),i(15783306,.6));x.scale.y=.8,x.position.y=.1,t.add(x)}if(e==="mint"){let d=new Jn;d.moveTo(0,0),d.bezierCurveTo(.16,.08,.17,.3,0,.46),d.bezierCurveTo(-.17,.3,-.16,.08,0,0);let f=new Ms(d,10);{let p=f.attributes.position;for(let x=0;x<p.count;x++)p.setZ(x,.09*Math.sin(p.getY(x)*7)-Math.abs(p.getX(x))*.5);f.computeVertexNormals()}let u=i(2067002,.35,{side:Ue});for(let p=0;p<4;p++){let x=new Ce,m=new Bt(f,u);m.rotation.x=-1.05-p%2*.25,x.rotation.y=p*1.7,x.add(m),t.add(x)}}let r=[];for(let d=0;d<=26;d++){let f=d/26;r.push(new tt(.36*(1-f)**.75*(1+.13*Math.cos(f*19))+.002,f*.42))}let a=new Tn(r,40),o=a.attributes.position;for(let d=0;d<o.count;d++){let f=o.getX(d),u=o.getY(d),p=o.getZ(d),x=Math.atan2(p,f),m=1+.12*Math.cos(x*7+u*12);o.setXYZ(d,f*m,u,p*m)}a.computeVertexNormals(),this.cream=new Bt(a,i(16774364,.42,{sheen:1,emissive:3812376})),this.cream.visible=!1,t.add(this.cream),this.cherry=new Ce;let l=new De(.2,32,24),c=l.attributes.position;for(let d=0;d<c.count;d++){let f=c.getX(d),u=c.getY(d),p=c.getZ(d),x=Math.hypot(f,p);c.setY(d,u*.94-(u>0?.07*Math.exp(-x*x*130):0))}l.computeVertexNormals(),this.cherry.add(new Bt(l,i(11534354,.08,{emissive:2752514})));let h=new Bt(new mi(new Kn(new D(0,.13,0),new D(.02,.4,0),new D(.2,.56,.03)),12,.013,6),i(6060572,.5));if(this.cherry.add(h),this.cherry.visible=!1,t.add(this.cherry),this.P.cup){let d=this.L,f=[],u=this.P.R;for(let[m,g]of d.prof)f.push(new tt((m+.03)*u,g*n*1.015));f.push(new tt(.001,n*1.03)),f.unshift(new tt(1.13*u,.01),new tt(1.13*u,.045),new tt(1.04*u,.05));let p=new Tn(f,96),x=p.attributes.position;for(let m=0;m<x.count;m++){let g=x.getX(m),_=x.getZ(m),y=Math.atan2(_,g),M=x.getY(m)>.06?1+.016*Math.cos(y*24):1;x.setX(m,g*M),x.setZ(m,_*M)}p.computeVertexNormals(),this.cup=new Bt(p,new Bn({color:16777215,transparent:!0,opacity:.2,roughness:.05,clearcoat:1,clearcoatRoughness:.02,side:Ue,depthWrite:!1,envMapIntensity:2.6,specularIntensity:1})),this.cup.renderOrder=4,this.group.add(this.cup)}}placeTop(){let t=[0,0,0],e=[0,0,0],n=this.soft,i=this.P.H;n.at(0,1,0,t),n.at(0,.8,0,e);let r=this.top;r.position.set(t[0],i*1.005+t[1],t[2]);let a=(t[0]-e[0])/(i*.2),o=(t[2]-e[2])/(i*.2);r.rotation.set(Ut(o*.8,-1,1),0,Ut(-a*.8,-1,1)),this.cherry.position.y=this.cream.visible?.55:.17}update(t,e,n,i,r){let a=this.soft;t>0&&a.step(Math.min(t,1/30),n.x,n.z,i,r,e),this.sauce(t,e,Math.hypot(n.x,n.z),Math.atan2(n.z,n.x)),this.deform(),this.placeTop()}dispose(){this.geo.dispose(),this.mat.dispose(),this.dripT.dispose(),this.chunks?.forEach(t=>t.geo.dispose())}prepare(t=26,e=3){if(this.chunks)return this.chunks;let{R:n,H:i}=this.P,r=ii(9+t),a=[],o=0;for(;a.length<t&&o++<4e3;){let p=r()**.9*.96+.02,x=r()*Oi,m=Math.sqrt(r())*this.prof(p)*.86*Cd(this.L,x)*n,g=[Math.cos(x)*m,p*i,Math.sin(x)*m];a.every(_=>Math.hypot(_[0]-g[0],_[1]-g[1],_[2]-g[2])>.52*Math.cbrt(n*n*i*3/t)*1.25)&&a.push(g)}let l=new jn(1,e*3+2),c=l.attributes.position,h=new Map,d=[],f=[];for(let p=0;p<c.count;p++){let x=c.getX(p),m=c.getY(p),g=c.getZ(p),_=`${x.toFixed(4)},${m.toFixed(4)},${g.toFixed(4)}`;h.has(_)||(h.set(_,d.length),d.push([x,m,g])),f.push(h.get(_))}let u=(p,x,m)=>{let g=x/i;if(g<0||g>1)return!1;let _=Math.atan2(m,p);return Math.hypot(p,m)<this.prof(g)*this.R(_)*n};this.chunks=a.map((p,x)=>{let m=new Float32Array(d.length*3),g=new Float32Array(d.length*4),_=a.map((S,b)=>b===x?null:[S[0]-p[0],S[1]-p[1],S[2]-p[2]]).filter(Boolean).map(S=>{let b=Math.hypot(...S);return[S[0]/b,S[1]/b,S[2]/b,b/2]});d.forEach((S,b)=>{let v=0,w=1+.05*Math.sin(S[0]*9+x)*Math.sin(S[1]*11+x*2)+.03*Math.sin(S[2]*23+x);for(let k of _){let V=S[0]*k[0]+S[1]*k[1]+S[2]*k[2];V>.01&&(v+=Math.pow(V/k[3],13))}let C=Math.min(v>0?Math.pow(v,-1/13):9,4)*w*.985,A=0;if(!u(p[0]+S[0]*C,p[1]+S[1]*C,p[2]+S[2]*C)){let k=0,V=C;for(let B=0;B<14;B++){let Y=(k+V)/2;u(p[0]+S[0]*Y,p[1]+S[1]*Y,p[2]+S[2]*Y)?k=Y:V=Y}C=k,A=1}m[b*3]=S[0]*C,m[b*3+1]=S[1]*C,m[b*3+2]=S[2]*C;let L=p[0]+S[0]*C,F=p[1]+S[1]*C,P=p[2]+S[2]*C,O=Math.atan2(P,L);g[b*4]=(O/Oi%1+1)%1,g[b*4+1]=Ut(F/i,0,1),g[b*4+2]=Math.hypot(L,P)/n,g[b*4+3]=A});let y=new Ae;y.setIndex(f),y.setAttribute("position",new on(new Float32Array(m),3)),y.setAttribute("rest",new on(g,4)),y.setAttribute("normal",new on(new Float32Array(m.length),3));let M=0;for(let S=0;S<m.length;S+=3)M+=Math.hypot(m[S],m[S+1],m[S+2]);return{s:p,pos:m,rest:g,geo:y,rad:M/d.length}});for(let p of this.chunks)p.near=this.chunks.map((x,m)=>[m,Math.hypot(x.s[0]-p.s[0],x.s[1]-p.s[1],x.s[2]-p.s[2])]).filter(([x,m])=>m>0&&m<(p.rad+this.chunks[x].rad)*1.25).map(([x])=>x);return this.chunks}bake(){let t=this.soft,{R:e,H:n}=this.P,i=[0,0,0],r=[0,0,0];for(let a of this.chunks){let o=a.s,l=Math.atan2(o[2],o[0]);t.at(l,o[1]/n,Math.min(1,Math.hypot(o[0],o[2])/(this.prof(o[1]/n)*e)),r),a.at=[o[0]+r[0],o[1]+r[1],o[2]+r[2]];let c=a.geo.attributes.position.array;for(let h=0,d=0;h<c.length;h+=3,d+=4){let f=a.rest[d+1];t.at(a.rest[d]*Oi,f,Ut(a.rest[d+2]/Math.max(.05,this.prof(f)),0,1),i),c[h]=a.pos[h]+i[0]-r[0],c[h+1]=a.pos[h+1]+i[1]-r[1],c[h+2]=a.pos[h+2]+i[2]-r[2]}a.geo.attributes.position.needsUpdate=!0,a.geo.computeVertexNormals(),a.geo.computeBoundingSphere()}}};var es=(s,t)=>s+Math.random()*(t-s),jl=class{constructor(t,e=1100){let n=new gi;n.setAttribute("position",new Nt([-.5,0,0,.5,0,0,-.5,1,0,.5,1,0],3)),n.setIndex([0,1,2,1,3,2]);let i=new Float32Array(e*4);for(let r=0;r<i.length;r++)i[r]=Math.random();n.setAttribute("sd",new En(i,4)),this.n=e,this.g=n,this.u={off:{value:new D},vel:{value:new D},w:{value:.02},len:{value:.02},col:{value:new zt},a:{value:0},soft:{value:0},sw:{value:0},uTime:he.uTime,uLamp:he.uLamp,uLampG:he.uLampG,uS:he.uS},this.m=new Bt(n,new We({transparent:!0,depthWrite:!1,blending:aa,blendSrc:oa,blendDst:fr,uniforms:this.u,vertexShader:"attribute vec4 sd; uniform vec3 off, vel; uniform float w, len, uTime, sw, uS; uniform vec4 uLamp, uLampG; varying vec2 v; varying float f; varying vec3 lc; void main(){ vec3 B = vec3(34.,17.,70.); vec3 p = mod(sd.xyz*B+off*(.75+.5*sd.w), B)-vec3(17.,0.,58.); p.xz += vec2(cameraPosition.x,0.); p.x += sin(uTime*(1.+sd.w)+sd.y*40.)*sw; vec3 tail = -vel*len; vec3 c = cameraPosition-p; vec3 s = normalize(cross(tail,c)); float W = w*(.6+sd.w*.9); vec3 q = p + tail*position.y + s*position.x*W; if(sw>.001){ q = p + (vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0])*position.x + vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1])*(position.y-.5))*W; } v = vec2(position.x*2.,position.y); f = smoothstep(58.,20.,length(c))*smoothstep(.6,2.4,length(c)); float G = uLampG.x; float dz = mod(p.z-uS+G*.5,G)-G*.5; float dx = abs(p.x)-uLampG.z; lc = vec3(.28)+uLamp.rgb*3.2/(1.+(dz*dz+dx*dx+(p.y-uLampG.y)*(p.y-uLampG.y))*.05); gl_Position = projectionMatrix*viewMatrix*vec4(q,1.); }",fragmentShader:"uniform vec3 col; uniform float a, soft; varying vec2 v; varying float f; varying vec3 lc; void main(){ float k = soft>.5 ? smoothstep(1.,.2,length(vec2(v.x,v.y*2.-1.))) : (1.-v.x*v.x)*smoothstep(0.,.3,v.y)*smoothstep(1.,.6,v.y); k = clamp(k,0.,1.)*a*f; gl_FragColor = vec4(col*lc*k, k*(soft>.5?.4:.06)); }"})),this.m.frustumCulled=!1,this.m.renderOrder=6,t.add(this.m),this.kind=""}set(t,e,n,i,r,a){let o=this.u,l={rain:[.014,.034,[.62,.72,.95],.42,0,0,[i*9,-24,n]],snow:[.11,.02,[.95,1.1,1.3],.85,1,.35,[i*6-1.2,-3.4,n]],sand:[.03,.02,[1.1,.62,.3],.36,0,0,[i*12+5,-.5,n]],ember:[.07,.016,[6,1.5,.2],.95,1,.6,[i*6,2.2,n]],star:[.03,.035,[.7,.9,1.4],.55,0,0,[0,0,n]],spray:[.05,.014,[.7,.95,1.05],.3,1,.3,[i*14,-2,n]]}[t];if(this.m.visible=!!l&&e>.02,!l)return;o.w.value=l[0],o.len.value=l[1],o.col.value.setRGB(...l[2]),o.a.value=l[3]*e,o.soft.value=l[4],o.sw.value=l[5],o.vel.value.set(...l[6]),o.off.value.addScaledVector(o.vel.value,r);let c=o.off.value;c.set(c.x%3400,c.y%1700,c.z%7e3),this.g.instanceCount=Math.round(this.n*[.4,.7,1][a]*(t==="rain"?1:t==="snow"?.8:.45))}},Ql=class{constructor(t,e=260){this.n=e;let n=new jn(1,2),i=n.attributes.position;for(let l=0;l<i.count;l++){let c=i.getX(l),h=i.getY(l),d=i.getZ(l),f=1+.2*Math.sin(c*4+h*3)*Math.cos(d*5);i.setXYZ(l,c*f,h*f*.8,d*f)}n.computeVertexNormals();let r=(l,c)=>{let h=new Pi(l,c,e);return h.instanceMatrix.setUsage(Cs),h.frustumCulled=!1,h.count=0,t.add(h),h};this.mc=new Bn({color:16756784,roughness:.3,clearcoat:.8,clearcoatRoughness:.1,emissive:3807746}),this.ms=new Bn({color:2755074,roughness:.05,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.6,emissive:1180672}),this.crumb=r(n,this.mc),this.drop=r(new De(1,14,10),this.ms),this.list=[],this.M=new fe,this.q=new cn,this.v=new D,this.u=new D(0,1,0),this.sc=new D,this.p=new D;let a=90;this.sN=a;let o=new gi;o.setAttribute("position",new Nt([-1,0,-1,1,0,-1,-1,0,1,1,0,1],3)),o.setIndex([0,2,1,1,2,3]),this.sa=new En(new Float32Array(a*4),4),this.sb=new En(new Float32Array(a*4),4),o.setAttribute("a",this.sa),o.setAttribute("b",this.sb),o.instanceCount=a,this.splat=new Bt(o,new We({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,uniforms:{...he,cc:{value:this.mc.color},sc:{value:new zt(.09,.02,.003)}},vertexShader:"attribute vec4 a, b; uniform float uS; varying vec2 v; varying vec4 vb; varying vec3 vWp; void main(){ v = position.xz; vb = b; vec3 p = vec3(a.x, a.w, uS-a.y); p.xz += position.xz*a.z; vWp = p; gl_Position = projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:`${ni}${Ls} uniform vec3 cc, sc; varying vec2 v; varying vec4 vb; varying vec3 vWp; float S(vec2 q){ float an = atan(q.y,q.x), r = length(q); float e = .55+.20*n2(vec2(an*2.2+vb.x*40.,vb.x*9.))+.24*pow(n2(vec2(an*5.+vb.x*70.,3.)),3.); return smoothstep(e,e-.16,r)+.0; } void main(){ if(vb.w<.01) discard; float h = S(v); if(h<.02) discard; float e = .04; vec3 n = normalize(vec3(S(v)-S(v+vec2(e,0.)), .30, S(v)-S(v+vec2(0.,e)))); vec3 V = normalize(vWp-cameraPosition), R = reflect(V,n); vec3 c = mix(cc*vec3(1.,.8,.55), sc, vb.y); float f = .05+.95*pow(clamp(1.-max(0.,-dot(V,n)),0.,1.),4.); vec3 o = c*(roadLight(vWp,n,.3)*.42+.04)+roadRefl(vWp,R,.08)*f; gl_FragColor = vec4(o, smoothstep(.02,.35,h)*vb.w); }`})),this.splat.frustumCulled=!1,this.splat.renderOrder=1,t.add(this.splat),this.si=0,this.splats=[]}look(t){this.mc.color.copy(t.col).multiplyScalar(.95),this.mc.emissive.copy(t.sss).multiplyScalar(.05),this.ms.color.copy(t.drip===0?t.col:t.sauce),this.splat.material.uniforms.sc.value.copy(t.drip===0?t.col:t.sauce)}clear(){this.list.length=0,this.sb.array.fill(0),this.sb.needsUpdate=!0,this.si=0,this.draw(0)}add(t,e,n,i,r,a,o,l){this.list.length>=this.n*1.6&&this.list.shift(),this.list.push({kind:t,x:e,y:n,s:i,vx:r,vy:a,vs:o,r:l,a:es(0,6),w:es(-9,9),t:0,b:0})}mark(t,e,n,i,r=.012){let a=this.si++%this.sN;this.sa.setXYZW(a,t,e,n,r+a%17*7e-4),this.sb.setXYZW(a,Math.random(),i,0,.96),this.sa.needsUpdate=this.sb.needsUpdate=!0}step(t,e,n=9.8){for(let i=this.list.length-1;i>=0;i--){let r=this.list[i];if(r.t+=t,r.t>7){this.list.splice(i,1);continue}if(r.rest)continue;r.vy-=n*t,r.x+=r.vx*t,r.y+=r.vy*t,r.s+=r.vs*t,r.a+=r.w*t;let a=e.floor(r.x,r.s);if(r.y<a+r.r*.6&&r.vy<0){if(a<-3){this.list.splice(i,1);continue}r.y=a+r.r*.5,r.kind?(a<.05&&this.mark(r.x,r.s,r.r*es(3,5.5),1),this.list.splice(i,1)):(r.vy*=-.32,r.vx*=.6,r.vs*=.72,r.w*=.5,++r.b>3&&(r.rest=1,a>.05&&(r.stuck=1)))}}}draw(t,e=0){let n=0,i=0,{M:r,q:a,v:o,u:l,sc:c,p:h}=this;for(let d of this.list){let f=d.kind?this.drop:this.crumb,u=d.kind?i:n;if(!(u>=this.n)){if(h.set(d.x,d.y,-(d.s-t)),d.kind){o.set(d.vx,d.vy,-(d.vs-(this.refV||0)));let p=o.length();p>.01&&a.setFromUnitVectors(l,o.multiplyScalar(1/p));let x=1+Math.min(1.1,p*.1);c.set(d.r/Math.sqrt(x),d.r*x,d.r/Math.sqrt(x)),i++}else a.setFromAxisAngle(o.set(.6,.5,.62),d.a),c.setScalar(d.r),n++;r.compose(h,a,c),f.setMatrixAt(u,r)}}this.crumb.count=n,this.drop.count=i,this.crumb.instanceMatrix.needsUpdate=this.drop.instanceMatrix.needsUpdate=!0}},tc=class{constructor(t,e=220){this.n=e,this.l=[];let n=new gi;n.setAttribute("position",new Nt([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),n.setIndex([0,1,2,1,3,2]);let i=a=>{let o=new En(new Float32Array(e*4),4);return o.setUsage(Cs),n.setAttribute(a,o),o};this.a=i("a"),this.b=i("b"),this.c=i("c"),n.instanceCount=0,this.g=n;let r=new Bt(n,new We({transparent:!0,depthWrite:!1,blending:aa,blendSrc:oa,blendDst:fr,vertexShader:"attribute vec4 a, b, c; varying vec2 v; varying vec4 vb; varying float vk; void main(){ v = position.xy; vb = b; vk = c.w; vec4 p = viewMatrix*vec4(a.xyz,1.); vec3 d = (viewMatrix*vec4(c.xyz,0.)).xyz; float l = length(d.xy); vec2 u = l>.001 ? d.xy/l : vec2(0.,1.); vec2 r = vec2(u.y,-u.x); p.xy += r*position.x*a.w + u*position.y*(a.w+l); gl_Position = projectionMatrix*p; }",fragmentShader:`${ni} varying vec2 v; varying vec4 vb; varying float vk; void main(){ float r = length(v); float k = vk>.5 ? smoothstep(1.,.1,r)*(.4+.6*n2(v*2.+vb.xy*9.)) : pow(max(0.,1.-r),1.6); gl_FragColor = vec4(vb.rgb*k*vb.a, vk>.5 ? k*vb.a*.55 : 0.); }`}));r.frustumCulled=!1,r.renderOrder=7,t.add(r)}add(t){this.l.length>=this.n&&this.l.shift(),this.l.push({t:0,life:.5,vx:0,vy:0,vz:0,g:0,r:.05,gr:0,c:[1,1,1],k:0,st:0,...t})}step(t,e){let n=0;for(let i=this.l.length-1;i>=0;i--){let r=this.l[i];if(r.t+=t,r.t>r.life){this.l.splice(i,1);continue}r.vy-=r.g*t,r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t,r.y<.02&&r.g&&(r.y=.02,r.vy*=-.35)}for(let i of this.l){let r=i.t/i.life,a=i.k?Math.min(1,r*6)*(1-r):1-r*r;this.a.setXYZW(n,i.x,i.y,i.z,i.r+i.gr*i.t),this.b.setXYZW(n,i.c[0],i.c[1],i.c[2],a),this.c.setXYZW(n,i.vx*i.st,i.vy*i.st,i.vz*i.st,i.k),n++}this.g.instanceCount=n,this.a.needsUpdate=this.b.needsUpdate=this.c.needsUpdate=!0}};function Zh(){let s=new ue,t=(e,n,i,r,a)=>{for(;n>0&&r>.012;){let o=e+es(-1.5,1.5),l=Math.max(0,n-es(1.2,3)),c=i+es(-1.2,1.2),h=Math.hypot(o-e,l-n,c-i),d=new en(r,r*.9,h,5,1,!0);d.translate(0,h/2,0),d.applyQuaternion(new cn().setFromUnitVectors(new D(0,1,0),new D(o-e,l-n,c-i).divideScalar(h))),d.translate(e,n,i),s.add(d,13688063,{glow:14}),a<2&&Math.random()<.28&&t(o,l,c,r*.45,a+1),e=a?o:o*(l/34),n=l,i=a?c:c*(l/34)}};return t(es(-5,5),34,es(-4,4),.13,0),s.geo()}var ns=D,Bi=new ns,Pd=new ns,Mr=new ns,m_=1.402,Id=.36,ne=(s,t)=>s+Math.random()*(t-s),ec=class{constructor(t){let e=this.r=new Fl({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1});e.toneMapping=zn,e.outputColorSpace=gs,e.info.autoReset=!1,e.shadowMap.enabled=!0,e.shadowMap.type=Ss,e.shadowMap.autoUpdate=!0,this.scene=new xs,this.cam=new xn(60,.5,.15,700),this.mirror=new xn,this.mirror.layers.set(1),this.post=new zl(e),this.q=2,this.scale=1,this.t=0,this.fx={shake:0,flash:0,fc:[1,1,1],kick:0,reduce:!1},this.cs={x:0,y:4,z:8,lx:0,ly:2,fov:60,roll:0,init:0},this.sq=0,this.puds={},this.rec=[],this.mode="title"}async load(t){this.W=new $l(this.scene,this.r),await t?.(.4);let e=this.scene;this.car=bd(),this.carB=new Ce,this.carB.add(this.car),e.add(this.carB),this.brake=this.car.userData.brake,this.tm=Re({refl:1}),this.tg={},this.pool={},this.cars=new Map,await t?.(.55),this.cone=new Pi(wd(),this.tm,60),this.board=new Pi(Ed(),this.tm,6);for(let n of[this.cone,this.board])n.frustumCulled=!1,n.count=0,e.add(n);this.chaser=new Vl,e.add(this.chaser.g),this.weather=new jl(e),this.bits=new Ql(e),this.glow=new tc(e),this.hazards(),this.aim(),this.carB.traverse(n=>{n.frustumCulled=!1}),e.traverse(n=>{n.isLight&&n.layers.enable(1),n.isMesh&&n!==this.W.road&&n!==this.W.slab&&n!==this.weather.m&&n!==this.bits.splat&&n.layers.enable(1)}),this.W.sky.layers.enable(1),await t?.(.7)}hazards(){let t=this.scene,e=(i,r,a)=>{let o=new Pi(i,r,a);return o.frustumCulled=!1,o.count=0,t.add(o),o},n=(i,r,a={})=>new Bn({color:i,roughness:r,clearcoat:1,clearcoatRoughness:.05,...a});{let i=new ue;i.add(new De(.42,30,22),12582936,{rough:.08,glow:0});let r=new mi(new Kn(new ns(0,.34,0),new ns(.03,.9,0),new ns(.42,1.2,.05)),12,.028,6);i.add(r,6982176,{rough:.5}),this.iCherry=e(i.geo(),Re({refl:2,frag:"outgoingLight += diffuseColor.rgb*.35;",key:"ch"}),3)}{let i=[];for(let l=0;l<=26;l++){let c=l/26;i.push(new tt(.62*(1-c)**.75*(1+.13*Math.cos(c*19))+.002,c*.95))}let r=new Tn(i,36),a=r.attributes.position;for(let l=0;l<a.count;l++){let c=a.getX(l),h=a.getY(l),d=a.getZ(l),f=1+.13*Math.cos(Math.atan2(d,c)*7+h*6);a.setXYZ(l,c*f,h,d*f)}r.computeVertexNormals();let o=new ue;o.add(r,16773850,{rough:.4}),this.iCream=e(o.geo(),Re({refl:.6,frag:"outgoingLight += diffuseColor.rgb*.30;",key:"cr"}),3)}{let i=new jn(1,3),r=i.attributes.position;for(let c=0;c<r.count;c++){let h=new ns().fromBufferAttribute(r,c),d=1+.16*Math.sin(h.x*5+h.y*3)+.1*Math.sin(h.z*9+h.x*4);h.multiplyScalar(d),r.setXYZ(c,h.x,h.y,h.z)}i.computeVertexNormals();let a=new ue;a.add(i,16777215,{rough:.8});let o=a.geo(),l=(c,h,d)=>{let f=Re({key:c,refl:.2,frag:d});return f.color.set(h),f};this.iRock={snow:e(o,l("sb",13163764,""),6),lava:e(o,l("lb",2364948,"float c_ = fbm(vWp.xy*2.+vWp.zz*2.); outgoingLight += vec3(5.,.8,.06)*smoothstep(.07,.0,abs(c_-.47))+vec3(.5,.06,.01);"),6),meteor:e(o,l("mb",4866648,"outgoingLight += vec3(.9,.4,2.6)*pow(1.-abs(dot(normalize(cameraPosition-vWp),inverseTransformDirection(normal,viewMatrix))),2.);"),6)}}{let i=new ue;for(let r=0;r<26;r++){let a=new Xe(ne(.5,.95),.022,5,26);a.rotateX(ne(0,3)),a.rotateY(ne(0,3)),a.translate(ne(-.12,.12),ne(-.12,.12),ne(-.12,.12)),i.add(a,11041348,{rough:.9})}this.iWeed=e(i.geo(),Re({refl:0,frag:"outgoingLight *= 1.5;",key:"wd"}),6)}{let i=new hn(3.3,1,18,16),r=i.attributes.position;for(let o=0;o<r.count;o++){let l=r.getX(o)/1.65,c=r.getY(o)+.5;r.setXYZ(o,r.getX(o),c*2.7*(1-.25*l*l),-.9+Math.sin(c*2.4)*1.5-c*.2)}i.computeVertexNormals();let a=new ue;a.add(i,805468,{rough:.06,metal:.2}),this.iWave=e(a.geo(),Re({side:Ue,refl:1.4,key:"wv",frag:"float f_ = n2(vWp.xy*3.+uTime*5.)*.6+n2(vWp.xy*8.-uTime*7.)*.4; outgoingLight = outgoingLight*1.4+vec3(.02,.16,.20)+vec3(.8,.95,1.)*smoothstep(.55,.8,f_*.7+vWp.y*.17);"}),6)}this.bolts=[0,1,2].map(()=>new Bt(Zh(),new $n({color:new zt(9,10,15),transparent:!0,blending:ur,depthWrite:!1}))),this.bolts.forEach(i=>{i.visible=!1,i.frustumCulled=!1,t.add(i)}),this.boltA=0,this.far=new Bt(Zh(),this.bolts[0].material.clone()),this.far.a=0,this.far.visible=!1,this.far.frustumCulled=!1,this.far.material.fog=!1,t.add(this.far),this.mk=e(new hn(1,1).rotateX(-Math.PI/2),new We({transparent:!0,depthWrite:!1,blending:ur,uniforms:{uTime:he.uTime},vertexShader:"varying vec2 v; varying float k; void main(){ v = uv*2.-1.; k = instanceMatrix[1][1]; mat4 m = instanceMatrix; m[1][1] = 1.; gl_Position = projectionMatrix*viewMatrix*m*vec4(position,1.); }",fragmentShader:"uniform float uTime; varying vec2 v; varying float k; void main(){ float r = max(abs(v.x),abs(v.y)*1.0); float c = length(v); float a = smoothstep(.06,.0,abs(c-.92))+smoothstep(.05,.0,abs(c-.92*(1.-k)))*1.2+smoothstep(.95,.2,c)*.16*(.6+.4*sin(uTime*22.)); gl_FragColor = vec4(vec3(1.,.16+.3*k,.04)*a*2.6, 1.); }"}),8)}aim(){}resize(){let t=innerWidth,e=innerHeight,n=this.q,i=Math.min(devicePixelRatio||1,this.pr||[1,1.5,2,3][n])*this.scale;this.r.setPixelRatio(i),this.r.setSize(t,e,!1);let r=Math.round(t*i),a=Math.round(e*i);this.post.samples=n===0?0:4,this.post.resize(r,a),this.refl?.dispose();let o=[.2,.28,.36,.5][n];this.refl=new tn(Math.round(r*o),Math.round(a*o),{type:fn}),this.W&&(this.W.u.tRefl.value=this.refl.texture),this.cam.aspect=t/e,this.wide=Ut((t/e-.5)/.8,0,1),this.r.shadowMap.enabled=n>0}setQ(t,e=1){this.q=t,this.scale=e,this.resize()}pudding(t){let e=this.puds[t];if(!e){e=this.puds[t]=new Jl(t),e.group.traverse(i=>{i.layers.enable(1),i.frustumCulled=!1});let n=Object.keys(this.puds);if(n.length>3){let i=n.find(r=>r!==t&&this.puds[r]!==this.pd);i&&(this.scene.remove(this.puds[i].group),this.puds[i].group.removeFromParent(),this.puds[i].dispose(),delete this.puds[i])}}return e}equip(t){let e=this.pudding(t);this.pd&&this.pd!==e&&this.pd.group.removeFromParent(),this.pd=e,this.seat||=new Ce,this.carB.add(this.seat),this.seat.position.set(0,m_,Id),this.seat.add(e.group),e.group.visible=!0;let n=Math.max(1,e.P.R*1.06/1.06/1);return this.car.userData.dish.scale.set(Math.max(1,(e.P.R+.02)/.98),1,Math.max(1,(e.P.R+.02)/.98)),this.bits.look(e.L),e}begin(t){this.unwreck();for(let[,e]of this.cars)this.free(e);this.cars.clear(),this.pd.soft.reset();for(let e of this.pd.drips)e.g=0;this.pd.cherry.visible=this.pd.cream.visible=!1,this.pd.cup&&(this.pd.cup.visible=!0),this.pd.mat.userData.u.uFill.value=1,this.bites?.forEach(e=>e.removeFromParent()),this.bites=[],this.bits.clear(),this.rec.length=0,this.cs.init=0,this.sq=0,this.fx.shake=this.fx.flash=0,this.W.setStage(t.stageAt(t.s).key),this.stK=t.stageAt(t.s).key,this.roll=this.pitch=0,this.cupFly=null}free(t){t.visible=!1,(this.pool[t.userData.k]||=[]).push(t)}road(t,e){let n=new Set;for(let c of t.cars){let h=c.id;n.add(h);let d=this.cars.get(h);if(!d){let u=c.k+c.skin%8;d=this.pool[u]?.pop(),d||(d=new Bt(this.tg[u]||=Sd(c.k,c.skin%8),this.tm),d.userData.k=u,d.frustumCulled=!1,d.layers.enable(1),this.scene.add(d)),d.visible=!0,this.cars.set(h,d)}let f=-(c.s-e);d.position.set(c.x,c.k==="ufo"?.3+Math.sin(this.t*3+c.id)*.15:0,f),d.rotation.y=c.merge?.on&&c.merge.t>.75&&c.merge.t<1.85?-c.merge.d*.09:0,c.k==="camel"&&(d.position.y=Math.abs(Math.sin(this.t*9+c.id))*.16,d.rotation.x=Math.sin(this.t*9+c.id)*.06),c.merge?.on&&c.merge.t<1.9&&(this.t*3|0)%2&&f<0&&this.glow.add({x:c.x+c.merge.d*(c.w/2),y:c.k==="truck"?1:.8,z:f+c.len/2+.1,r:.5,life:.034,c:[3,1.3,.1]})}for(let[c,h]of this.cars)n.has(c)||(this.free(h),this.cars.delete(c));let i={cone:0,board:0,cherry:0,cream:0,weed:0,wave:0,snow:0,lava:0,meteor:0,mk:0},r=this._m||=new fe,a=this._q||=new cn,o=this._e||=new Zn,l=(c,h,d,f,u,p,x,m,g,_,y=_,M=_)=>{i[h]>=d||(r.compose(Bi.set(f,u,p),a.setFromEuler(o.set(x,m,g)),Mr.set(_,y,M)),c.setMatrixAt(i[h]++,r))};for(let c of t.things){let h=-(c.s-e),d=Ui(c.lane);if(h<-330||h>24)continue;let f=-h/Math.max(20,t.v);if(c.t==="cone"||c.t==="board")if(c.hit){c.ht=(c.ht||0)+this.dt;let u=c.ht;l(c.t==="cone"?this.cone:this.board,c.t,c.t==="cone"?60:6,d+(c.id%2?1:-1)*u*5,Math.max(0,u*9-u*u*12),h-u*c.hv*.9,-u*9,u*4,u*7,1.15)}else l(c.t==="cone"?this.cone:this.board,c.t,c.t==="cone"?60:6,d,0,h,0,0,0,1.15);else if(c.t==="cherry"&&!c.done)l(this.iCherry,"cherry",3,d,1+Math.sin(this.t*4)*.12,h,0,this.t*2.4,.15,1.15);else if(c.t==="cream"&&!c.done)l(this.iCream,"cream",3,d,.55+Math.sin(this.t*4)*.12,h,0,this.t*2.4,0,1.1);else if(c.tele){if(!c.done&&h<1&&c.warn){let x=Ut(1-(f-.3)/1.45,0,1);l(this.mk,"mk",8,d,.03,h,0,0,0,3.3,Math.max(.001,x),6)}let u=f,p=c.lane===0?-1:c.lane===2||c.id%2?1:-1;if(c.t==="bolt"){if(c.fell&&!c.shown){c.shown=1;let x=this.bolts[c.id%3];x.visible=!0,x.userData={s:c.s,a:1},x.position.set(d,0,h),x.rotation.y=Math.random()*6,he.uFlash.value=1}}else if(c.t==="wave"){let x=Ut((.75-u)/.5,0,1),m=h>0?Ut(h/12,0,1):0;x>0&&l(this.iWave,"wave",6,d,-.1-(1-Ds(x))*2.6-m*2,h,0,p>0?1.2:-1.2,0,1.25,1.1*(.4+x*.6),1.2),x>0&&x<1&&this.glow.add({x:d+ne(-1,1),y:ne(.5,2.4),z:h+ne(-1,1),vx:-p*4,vy:3,vz:4,g:12,r:.12,gr:.5,life:.5,k:1,c:[.5,.7,.8]})}else if(c.t==="weed"){let x=c.done?d:d+p*Math.max(0,u-.25)*7;l(this.iWeed,"weed",6,x,1+Math.abs(Math.sin(this.t*6+c.id))*.9,h,this.t*6,0,p*this.t*8,1.05)}else{let x=Math.max(0,u-.18),m=1+x*34,g=d+p*x*14,_=c.t==="snow"?1.35:1.15,y=c.fell?0:1;if(m<60&&!(c.done&&c.t!=="snow")&&(l(this.iRock[c.t],c.t,6,g,c.t==="snow"?Math.min(m,1.2+x*16):m,h,this.t*7+c.id,0,this.t*4,_),c.t!=="snow"&&x>0))for(let M=0;M<2;M++)this.glow.add({x:g+ne(-.4,.4),y:m+ne(0,1),z:h,vx:p*4,vy:10,r:ne(.4,.9),gr:-.8,life:.5,c:c.t==="lava"?[3,.7,.08]:[.8,.5,2.6]});if(c.fell&&!c.boom&&x<=0){c.boom=1;let M=c.t==="lava"?[4,1,.1]:c.t==="meteor"?[1.2,.8,3.4]:[.7,.85,1];for(let S=0;S<22;S++)this.glow.add({x:d,y:.3,z:h,vx:ne(-7,7),vy:ne(3,11),vz:ne(-4,9),g:16,r:ne(.05,.16),life:ne(.4,.9),c:M,st:.03,k:c.t==="snow"?1:0});this.fx.shake=Math.max(this.fx.shake,.35*Ds(1-Ut(-h/40,0,1)))}}}}for(let[c,h]of[["cone",this.cone],["board",this.board],["cherry",this.iCherry],["cream",this.iCream],["weed",this.iWeed],["wave",this.iWave],["snow",this.iRock.snow],["lava",this.iRock.lava],["meteor",this.iRock.meteor],["mk",this.mk]])h.count=i[c],h.instanceMatrix.needsUpdate=!0;for(let c of this.bolts)if(c.visible){let h=c.userData;h.a-=this.dt*3.2,c.position.z=-(h.s-e),c.material.color.setRGB(9,10,15).multiplyScalar(Math.max(0,h.a)*(.5+.5*Math.sin(h.a*40))),h.a<=0&&(c.visible=!1)}he.uFlash.value*=Math.exp(-this.dt*5.5),he.uFlash.value<.004&&(he.uFlash.value=0),this.fx.reduce&&(he.uFlash.value=Math.min(he.uFlash.value,.3))}pose(t,e,n){let i=this.carB,r=this.car.userData;this.roll=Pe(this.roll||0,Ut(-e.ax*.009,-.1,.1),14,n),this.pitch=Pe(this.pitch||0,Ut(e.az*.006+(e.air>0?-e.vy*.022:0),-.2,.2),9,n);let a=e.air>0?0:.0025+e.v*7e-5;i.position.set(e.x,e.y+Math.sin(this.t*61)*a,0),i.rotation.set(this.pitch,Ut(-e.vx*.016,-.14,.14),this.roll),r.wheels.forEach(([o,l,c,h])=>{l.rotation.x=-e.s/.335*c*1,h&&(o.rotation.y=(c<0?Math.PI:0)+Ut(-e.vx*.03,-.35,.35))}),this.brk=Pe(this.brk||0,e.az<-1.5?1:0,16,n),this.brake.value=Tt(.25,1,this.brk),he.uTail.value.set(1,.05,.015,.5+this.brk*1.7),he.uTailP.value.set(e.x,.85+e.y,2.25)}state(t){return{s:t.s,v:t.v,x:t.x,y:t.y,vx:t.vx,vy:t.vy,ax:t.acc.x===void 0?0:-t.acc.x*9,az:this.azS||0,air:t.air,lx:t.L.x,lz:t.L.z}}floor(t,e){let n=this.simR;if(n){for(let i of n.ramps)if(e>i.s&&e<i.s+i.gap)return-60}return Math.abs(t)>Se+.5?-14:0}wreck(t){let e=t.over,n=this.pd,i=n.P,r=ii(t.s*7|0);this.simR=t,n.prepare(this.q===0?18:26),n.bake(),n.mesh.visible=!1,n.cup&&(n.cup.visible=!1);let a=this.wk={p:n,G:new Ce,c:[],t:0,cause:e.cause,sim:t,broke:0};this.scene.add(a.G);let o=Math.hypot(e.L.x,e.L.z)||1,l=e.L.x/o,c=e.L.z/o,h=e.v,d=i.H,f={topple:[t.vx*.6+l*2.4,.5,h-c*2.4],crash:[t.vx*.4,2.7,h*.93+2],form:[t.vx+l*.5,.1,h-c*.5],fall:[0,4.2,h],strike:[l,.5,h-1.5],spoon:[-(t.chase?.side||1)*2.8,2.1,h-1]}[e.cause],u=e.cause==="crash"?e.car:null;a.stop=h,a.str={topple:1,crash:.55,form:.2,fall:.6,strike:.15,spoon:.5}[e.cause]*i.hard,this.carB.updateMatrixWorld();let p=new fe().copy(this.seat.matrixWorld);for(let m of n.chunks){let g=new Bt(m.geo,n.mat);g.castShadow=!0,g.frustumCulled=!1,g.layers.enable(1),a.G.add(g);let _=Bi.set(...m.at).applyMatrix4(p),y=m.s[1]/d,M={m:g,r:m.rad,c:m,x:_.x,y:_.y,s:t.s-_.z,q:new cn,w:new ns((-c+r()-.5)*1.2*y,(r()-.5)*2,(-l+r()-.5)*1.4*y),sx:0,sv:0,near:m.near,br:{},hit:0},S=e.cause==="topple"?.25+y*1.5:1;if(M.vx=f[0]*(e.cause==="crash"?1:S)+(r()-.5)*.5,M.vy=f[1]*(.5+y)+(r()-.5)*.4,M.vs=h+(f[2]-h)*S+(r()-.5)*.5,e.cause==="crash"&&(M.vs+=y*2.5,M.vy+=y*.8),e.cause==="strike"){let b=Math.atan2(m.s[2],m.s[0]),v=2.2+r()*2.6;M.vx+=Math.cos(b)*v,M.vs-=Math.sin(b)*v,M.vy+=(1-y)*1+r()*3.4-1}if(e.cause==="form"){let b=Math.atan2(m.s[2],m.s[0]);M.vx+=Math.cos(b)*1.4*(1-y*.5),M.vs-=Math.sin(b)*1.4*(1-y*.5)}if(e.cause==="spoon"){let b=y>.35?1:.25;M.vx*=b,M.vy*=b}a.c.push(M)}for(let m of a.c)m.links=m.near.map(g=>{let _=a.c[g];return{o:_,L:Math.hypot(_.x-m.x,_.y-m.y,_.s-m.s)}});a.car=u;let x=e.cause==="topple"?14:34;this.spray(a,x,1),(n.cherry.visible||n.cream.visible||n.L.top)&&(a.top={x:Bi.set(0,d,0).applyMatrix4(p).x+l*.4,y:Bi.y,s:t.s-Bi.z,vx:f[0]*1.5,vy:f[1]+2.2,vs:f[2]+1,w:5})}spray(t,e,n=1){let i=t.c;for(let r=0;r<e;r++){let a=i[Math.random()*i.length|0],o=a.c.s[1]>this.pd.P.H*.55&&Math.random()<.75?1:0,l=Math.random()*6.28,c=ne(.4,3.2)*n;this.bits.add(o,a.x+Math.cos(l)*a.r*.8,a.y+ne(-.2,.3),a.s+Math.sin(l)*a.r*.8,a.vx+Math.cos(l)*c,a.vy+ne(.2,3.4)*n,a.vs+Math.sin(l)*c,o?ne(.012,.05):ne(.02,.085))}}wstep(t,e){let n=this.wk;if(!n||t<=0)return;n.t+=t;let i=n.sim,r=i.x,a=i.s,o=Math.ceil(t/(1/120)),l=t/o;for(let c=0;c<o;c++){for(let h of n.c)for(let d of h.links){if(d.off)continue;let f=d.o,u=f.x-h.x,p=f.y-h.y,x=f.s-h.s,m=Math.hypot(u,p,x)||.001;if(m/d.L>1+.34*n.str||n.t>1.2){d.off=1,Math.random()<.3&&this.bits.add(h.c.s[1]>this.pd.P.H*.6?1:0,(h.x+f.x)/2,(h.y+f.y)/2,(h.s+f.s)/2,h.vx+ne(-1,1),h.vy+ne(0,1.6),h.vs+ne(-1,1),ne(.014,.05));continue}let _=(m-d.L)*130*l,y=(f.vx-h.vx)*.045,M=(f.vy-h.vy)*.045,S=(f.vs-h.vs)*.045;h.vx+=u/m*_+y,h.vy+=p/m*_+M,h.vs+=x/m*_+S}for(let h of n.c){h.vy-=e*l,h.x+=h.vx*l,h.y+=h.vy*l,h.s+=h.vs*l;let d=h.r*.72*(1-(h.fl||0)*.8),f=h.x-r,u=-(h.s-a);if(i.y>-1&&Math.abs(f)<.98&&u>-2.3&&u<2.35){let g=(u>-1&&u<1.7?1.26-Math.max(0,u-.9)*.4-Math.max(0,-u-.2)*.45:.93)+i.y;h.y<g+d&&h.y>g-.55&&h.vy<1&&(this.slap(h,n,h.vy),h.y=g+d,h.vy*=-.12,h.vx+=(f*2.2-h.vx*1.6)*l*2,h.vs+=(i.v-h.vs)*l*5,h.w.multiplyScalar(1-l*5))}let p=n.car;if(p){let g=p.s-h.s,_=h.x-p.x,y={truck:3.45,bus:3.2,van:1.9,tanker:3.05,ufo:1.7,camel:2.1}[p.k]||1.45;if(Math.abs(_)<p.w/2+d*.6&&h.s>p.s-p.len/2-d&&h.s<p.s&&h.y<y){this.slap(h,n,-(h.vs-p.v)*.4),h.s=p.s-p.len/2-d;let M=h.vs-p.v;h.vs=p.v-M*.08,h.vx+=ne(-1,1)*M*.07,h.vy+=ne(-.2,.5)*Math.min(6,M*.1),!h.car&&M>4&&(h.car=1)}else Math.abs(_)<p.w/2&&h.s>p.s-p.len/2&&h.s<p.s+p.len/2&&h.y<y+d&&h.vy<0&&(h.y=y+d,h.vy*=-.1,h.vs+=(p.v-h.vs)*.1)}let x=this.floor(h.x,h.s);if(h.y<x+d&&x>-9){-h.vy>.4&&this.slap(h,n,h.vy,1),h.y=x+d,h.vy<0&&(h.vy*=-.16);let _=Math.exp(-l*2.6);h.vx*=_,h.vs*=_,h.w.x=-h.vs/Math.max(.2,h.r)*.55,h.w.z=-h.vx/Math.max(.2,h.r)*.55,h.gr=1,Math.random()<l*Math.abs(h.vs)*.25&&this.bits.mark(h.x,h.s,h.r*ne(.5,1),0)}let m=h.w.length()*l;m>1e-5&&((this._dq||=new cn).setFromAxisAngle(Pd.copy(h.w).normalize(),m),h.q.premultiply(this._dq)),h.sv+=(-h.sx*420-h.sv*7)*l,h.sx+=h.sv*l,h.sx=Ut(h.sx,-.55,.5)}}if(n.top){let c=n.top;c.vy-=e*t,c.x+=c.vx*t,c.y+=c.vy*t,c.s+=c.vs*t;let h=this.floor(c.x,c.s);c.y<h+.12&&c.vy<0&&h>-9&&(c.y=h+.12,c.vy*=-.42,c.vx*=.8,c.vs*=.8),c.a=(c.a||0)+t*c.w}this.bits.step(t,this,e)}slap(t,e,n,i){let r=Math.abs(n);if(!(r<.7)){if(r>1.6)for(let a of t.links)!a.off&&Math.random()<.3+r*.06&&(a.off=1);if(i&&(t.fl=Math.min(.42,(t.fl||0)+r*.045)),t.sv-=Math.min(14,r*2.6),t.hit++<3){let a=Math.min(9,2+r*1.1|0);for(let o=0;o<a;o++){let l=Math.random()*6.28,c=ne(.5,1)*Math.min(5,r*.75),h=Math.random()<(t.c.s[1]>this.pd.P.H*.6?.6:.12)?1:0;this.bits.add(h,t.x+Math.cos(l)*t.r*.7,t.y-t.r*.3,t.s+Math.sin(l)*t.r*.7,t.vx*.7+Math.cos(l)*c,ne(.4,1)*Math.min(4.5,r*.8),t.vs*.92+Math.sin(l)*c,h?ne(.012,.042):ne(.018,.075))}i&&this.bits.mark(t.x,t.s,t.r*ne(1.5,2.2),0)}}}wdraw(t){let e=this.wk;if(!e)return;for(let i of e.c){i.m.position.set(i.x,i.y,-(i.s-t)),i.m.quaternion.copy(i.q);{let r=i.fl||0;i.m.scale.set((1-i.sx*.5)*(1+r*.35),(1+i.sx)*(1-r),(1-i.sx*.5)*(1+r*.35))}i.m.visible=i.y>-30}let n=this.pd.top;e.top&&(n.parent!==this.scene&&this.scene.add(n),n.position.set(e.top.x,e.top.y,-(e.top.s-t)),n.rotation.set(e.top.a||0,0,(e.top.a||0)*.6)),this.bits.refV=e.sim.v,this.bits.draw(t)}unwreck(){let t=this.wk;t&&(this.scene.remove(t.G),this.wk=null,t.p.mesh.visible=!0,t.p.cup&&(t.p.cup.visible=!0),t.p.group.add(t.p.top),this.bits.clear())}remember(t){let e=this.rec,n=e.length>200?e.shift():{};Object.assign(n,this.state(t)),n.t=t.t,n.sq=this.sq,n.d=this.pd.soft.snap(),n.cars=t.cars.map(i=>({...i,merge:null})),n.chase=t.chase?{...t.chase}:null,n.rx=this.pitch,n.rz=this.roll,n.ry=this.carB.rotation.y,n.brk=this.brk,e.push(n)}follow(t,e,n){let i=this.cs,r=Ut((t.v-_r)/(ba-_r),0,1),a=e.curv(t.s+26),o=this.pd.P.H,l=t.x*.9+(this.chx=Pe(this.chx||0,e.chase&&e.chase.st!=="away"?e.chase.side*.85:0,2.4,n)),c=this.chz=Pe(this.chz||0,e.chase&&e.chase.st!=="away"?1:0,2.2,n),h=4.05+o*.52+t.y*.55+c*.55,d=7.9+o*.55-r*.9+c*3.9,f=Tt(57,73,Math.pow(r,1.15))+(this.wide||0)*-14;i.init||(i.init=1,Object.assign(i,{x:l,y:h,z:d,lx:l,ly:1.4,fov:f,roll:0})),i.x=Pe(i.x,l,9,n),i.y=Pe(i.y,h,6,n),i.z=Pe(i.z,d,3,n),i.fov=Pe(i.fov,f,4,n),i.lx=Pe(i.lx,t.x*.84+Ut(a*900,-3.2,3.2),7,n),i.ly=Pe(i.ly,1.25+t.y*.55,7,n),i.roll=Pe(i.roll,Ut(-a*26+t.vx*.006,-.09,.09),4,n),this.cam.position.set(i.x,i.y,i.z),this.cam.up.set(0,1,0),this.cam.lookAt(i.lx,i.ly,-9.5),this.cam.rotateZ(i.roll),this.cam.fov!==i.fov&&(this.cam.fov=i.fov);let u=this.fx,p=(u.reduce?.25:1)*(u.shake*u.shake*.55+r*r*r*.012);if(p>5e-4){let x=this.t*31;this.cam.position.x+=Math.sin(x*1.3)*p,this.cam.position.y+=Math.sin(x*1.7+2)*p,this.cam.rotateZ(Math.sin(x*1.1+4)*p*.07)}this.cam.updateProjectionMatrix()}mirrorPass(){let t=this.cam,e=this.mirror;t.updateMatrixWorld(),e.projectionMatrix.copy(t.projectionMatrix);let n=t.position,i=t.getWorldDirection(Bi),r=n.x+i.x,a=-(n.y+i.y),o=n.z+i.z;Mr.set(0,1,0).applyQuaternion(t.quaternion),e.position.set(n.x,-n.y,n.z),e.up.set(Mr.x,-Mr.y,Mr.z),e.lookAt(r,a,o),e.updateMatrixWorld(),e.matrixWorldInverse.copy(e.matrixWorld).invert();let l=this.W.u.mRefl.value;l.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),l.multiply(e.projectionMatrix).multiply(e.matrixWorldInverse);let c=this._pl||=new Pn;c.setFromNormalAndCoplanarPoint(Pd.set(0,1,0),Mr.set(0,-.02,0)),c.applyMatrix4(e.matrixWorldInverse);let h=(this._cp||=new le).set(c.normal.x,c.normal.y,c.normal.z,c.constant),d=this._v4||=new le,f=e.projectionMatrix.elements;d.set((Math.sign(h.x)+f[8])/f[0],(Math.sign(h.y)+f[9])/f[5],-1,(1+f[10])/f[14]),h.multiplyScalar(2/h.dot(d)),f[2]=h.x,f[6]=h.y,f[10]=h.z+1,f[14]=h.w,e.projectionMatrixInverse.copy(e.projectionMatrix).invert();let u=this.r,p=u.shadowMap.autoUpdate;u.shadowMap.autoUpdate=!1,u.setRenderTarget(this.refl),u.clear(),u.render(this.scene,e),u.shadowMap.autoUpdate=p}scenery(t,e,n,i){let r=t.stageAt(e.s).key,a=t.tunnels.some(y=>e.s>y.s0+24&&e.s<y.s1),o=t.tunnels.find(y=>e.s>y.s0+24&&e.s<y.s1),l=o?t.stageAt(o.s1+1).key:r;l!==this.W.cur&&this.W.setStage(l),this.W.update(t,e.s,i,this.rainA||0);let c=this.W.L,h=t.inTunnel(e.s),d=t.curv(e.s+10),f=t.curv(e.s+70),u=t.curv(e.s+150),p=he.uB.value;p.x=Pe(p.x,(d*.55+f*.45)*.5,6,i),p.y=Pe(p.y,(u-d)/6/130,5,i),p.z=Pe(p.z,Math.sin(e.s*.0042)*19e-5-(c.kind===5?12e-5:0),2,i),p.w=0;let x={tokyo:"rain",snow:"snow",desert:"sand",sea:t.storm>.3?"rain":"spray",volcano:"ember",space:"star"}[this.W.cur],m=je[this.W.cur].rain;this.rainA=Pe(this.rainA||0,h?0:this.W.cur==="tokyo"?.55+t.storm*1.2:m*.5+t.storm*1.3,5,i);let g=h?0:x==="rain"?this.rainA:1;this.weather.set(x,g,e.v,t.wind||0,n,Math.min(2,this.q));let _=this.W.key;_.position.set(e.x-5,10+e.y,5.5),_.target.position.set(e.x,1+e.y,-.2),_.target.updateMatrixWorld(),he.uStorm.value=h?0:t.storm||0;{let y=this.far;if(y.a=Math.max(0,y.a-i*2.6),y.visible=y.a>.02,y.visible&&y.material.color.setRGB(5,5.6,9).multiplyScalar(y.a*(.55+.45*Math.sin(y.a*38))),t.storm>.3&&!h&&(this.nextBolt=(this.nextBolt??.4)-n)<0){this.nextBolt=ne(.7,2.2);let M=this.fx.reduce?.25:.75;he.uFlash.value=Math.max(he.uFlash.value,M),y.a=1,y.position.set(ne(-16,16),-3,-ne(74,100)),y.scale.set(ne(1.6,2.4)*(Math.random()<.5?-1:1),ne(1.8,2.5),2),this.onThunder?.()}}if(n>0&&!this.wk){let y=c.wet*(h?.3:1),M=y>.5?2:c.kind===1||c.kind===2?1:0;if(e.air<=0){for(let S=0;S<M;S++)if(Math.random()<e.v/60){let b=Math.random()<.5?-1:1,v=c.kind===1?[.55,.65,.8]:c.kind===2?[.55,.3,.15]:c.kind===5?[.25,.3,.5]:[.28,.24,.3];this.glow.add({x:e.x+b*.95,y:.12,z:1.7,vx:b*ne(.4,1.6),vy:ne(.6,2),vz:e.v*.45,r:.13,gr:1.6,life:ne(.25,.5),k:1,c:v.map(w=>w*.55)})}}e.v>52&&Math.random()<.5&&this.glow.add({x:e.x+ne(-7,7),y:ne(.6,6),z:-30,vz:120,r:.012,life:.34,st:.03,c:[.5,.55,.7]})}}frame(t,e,n,i){this.dt=e,this.t+=e,he.uTime.value=this.t;let r=this.state(t);if(this.azS=Pe(this.azS||0,e>0?(t.v-(this.pv??t.v))/Math.max(e,.001):0,10,n),this.pv=t.v,this.sq=t.sq,this.scenery(t,r,e,n),this.pose(t,r,e),this.road(t,r.s),this.chaser.update(t.chase,t.v,this.t),this.wk)this.wstep(e,9.8*(je[t.stage].g<1?.5:1)),this.wdraw(r.s);else{let a=t.edge>0?1:0;if(this.pd.update(e,this.t,t.L,t.sq,(r.air>0?0:r.v/ba*.5)+a*1.6),this.bits.step(e,this),this.bits.draw(r.s),this.pd.cherry.visible=t.cherry>0,this.pd.cream.visible=!!t.cream,e>0&&this.remember(t),this.cupFly){let o=this.cupFly;o.vy-=14*e,o.m.position.x+=o.vx*e,o.m.position.y+=o.vy*e,o.m.position.z+=o.vz*e,o.m.rotation.x+=e*5,o.m.rotation.z+=e*7}}this.glow.step(e),(this.mode==="play"||this.mode==="over")&&this.follow(r,t,n),this.finish(t,r,n)}finish(t,e,n){let i=this.fx,r=this.post.u,a=Ut((e.v-38)/29,0,1),o=this.mode==="play";i.shake=Math.max(0,i.shake-n*1.7),i.flash=Math.max(0,i.flash-n*3.2),r.time.value=this.t%100,r.blur.value=Pe(r.blur.value,o&&!i.reduce?a*a*1.15+i.kick:0,6,n),i.kick*=Math.exp(-n*4),r.ca.value=Pe(r.ca.value,i.reduce?0:t.edge>0&&o?1.1:a*.22,6,n),r.sat.value=Pe(r.sat.value,o&&t.edge>0?.72:1.08,6,n),r.vig.value=1,r.flash.value.set(...i.fc,i.flash*(i.reduce?.3:.75)),r.bloom.value=.34,r.exposure.value=1.18*(this.expo??1)*(1-.16*he.uStorm.value),r.center.value.set(.5,.56),this.W.sky.position.copy(this.cam.position),this.r.info.reset(),this.mirrorPass(),this.post.render(this.scene,this.cam)}look(t,e,n,i,r,a,o,l=0){let c=this.cam;c.position.set(t,e,n),c.up.set(0,1,0),c.lookAt(i,r,a),l&&c.rotateZ(l),c.fov=o,c.updateProjectionMatrix()}replayStart(t){let e=this.rec;this.rp={t:e.length?Math.max(e[0].t,e[e.length-1].t-1.15):0,end:e.length?e[e.length-1].t:0,wt:0,rt:0,phase:0,save:{s:t.s,v:t.v,x:t.x,y:t.y},side:Math.sign(t.over.L.x)||1,cut:0},this.keep=this.wk,this.unwreck(),this.pd.mesh.visible=!0,this.mode="replay"}replay(t,e){let n=this.rp,i=this.rec;n.rt+=e;let r,a=0,o=n.side,l=this.pd.P.H,c=t.over.cause;if(n.phase===0){let A=n.end-n.t,L=Tt(.1,.62,Ds(Ut(A/.75,0,1)));a=e*L,n.t+=a;let F=i.findIndex(B=>B.t>=n.t);F<0&&(F=i.length-1);let P=i[F],O=i[Math.max(0,F-1)],k=P.t>O.t?Ut((n.t-O.t)/(P.t-O.t),0,1):1;r={};for(let B of["s","v","x","y","vx","vy","ax","az","air","lx","lz"])r[B]=Tt(O[B],P[B],k);this.pd.soft.load(O.d,P.d,k),this.pd.sauce(a,n.t,Math.hypot(r.lx,r.lz),Math.atan2(r.lz,r.lx)),this.pd.deform(),this.pd.placeTop(),this.carB.position.set(r.x,r.y,0),this.carB.rotation.set(Tt(O.rx,P.rx,k),Tt(O.ry,P.ry,k),Tt(O.rz,P.rz,k)),this.roll=P.rz,this.pitch=P.rx,he.uTail.value.w=.5+P.brk*1.7,this.brake.value=Tt(.25,1,P.brk),he.uTailP.value.set(r.x,.85+r.y,2.25);let V=P.cars.map(B=>{let Y=O.cars.find(W=>W.id===B.id);return Y?{...B,s:Tt(Y.s,B.s,k),x:Tt(Y.x,B.x,k)}:B});n.fake={...t,cars:V,things:t.things,chase:P.chase,v:r.v,curv:B=>t.curv(B),stageAt:B=>t.stageAt(B),inTunnel:B=>t.inTunnel(B)},this.dt=a,this.t+=a,he.uTime.value=this.t,this.road(n.fake,r.s),this.chaser.update(P.chase,r.v,this.t),n.t>=n.end&&(n.phase=1,Object.assign(t,{s:P.s,v:P.v,x:P.x,y:P.y,vx:P.vx}),this.carB.updateMatrixWorld(),this.wreck(t),this.onBreak?.()),r.s=Tt(O.s,P.s,k)}else{let A=n.wt,L=A<.1?.055:A<.42?.075:A<.9?.13:.22;a=Math.min(e*L,1.7-A>0?1:0),n.wt+=a,this.dt=a,this.t+=a,he.uTime.value=this.t,c==="crash"?t.v*=Math.exp(-a*3.4):t.v*=Math.exp(-a*1.1),t.s+=t.v*a;for(let F of t.cars)F.s+=F.v*a;c==="fall"&&(t.vy-=9.8*a,t.y+=t.vy*a),r=this.state(t),this.pose(t,r,a),this.road(t,t.s),this.chaser.update(t.chase,t.v,this.t),this.wstep(a,9.8*(je[t.stage].g<1?.5:1)),this.wdraw(t.s)}this.scenery(n.fake&&n.phase===0?n.fake:t,r,a,e),this.glow.step(a);let h=this.wk?.c,d=h?h.reduce((A,L)=>L.gr||L.y<-2?A:[A[0]+L.x,A[1]+L.y,A[2]-(L.s-t.s),A[3]+1],[0,0,0,0]):null,f=d?.[3]||0,u=[r.x,1.4+l*.5+r.y,Id],p=n.f||=u.slice(),x=f>3?[d[0]/f,Math.max(.9,d[1]/f),d[2]/f]:h?[p[0],.8,p[2]]:u;for(let A=0;A<3;A++)p[A]=Pe(p[A],Ut(x[A],u[A]-7,u[A]+7),5,e);let m=n.wt,g=n.rt,_=n.phase===0?0:m<.3?1:2,y,M,S,b,v=0,w=Se-.5;if(_===0){let A=g*.1;y=p[0]+o*3.4-o*A,M=p[1]+.15+A*.3,S=p[2]+4.7-A*3,b=40,v=o*.05}else if(_===1){let A=m/.3;y=p[0]+o*Tt(3.5,2.7,A),M=Tt(1.05,1.5,A)+r.y,S=p[2]-Tt(4.4,3.3,A),b=Tt(46,40,A),v=-o*.07}else{let A=Ut((m-.3)/1.1,0,1);y=p[0]+o*Tt(1.4,.4,A),M=Tt(2.2,4.6,A)+Math.max(-3,r.y),S=p[2]+Tt(4.2,5,A),b=48}this.cam.aspect<.8&&(b*=1.26),n.phase&&m>.11&&!n.ph&&(n.ph=1,this.onPhoto?.()),y=Ut(y,-w,w),n.shot!==_&&(n.shot=_,this.onCut?.(_)),this.look(y,Math.max(.35,M),S,p[0],p[1],p[2],b,v);let C=this.post.u.dof.value;return Bi.set(...p).project(this.cam),C.set(Bi.x*.5+.5,Bi.y*.5+.5,.2+.05*(_===2),Pe(C.w,1,3,e)),this.azS=0,this.finish(t,r,e),n}replayEnd(t){this.post.u.dof.value.w=0,this.rp=null}};var nc=class{constructor(t){this.base=t,this.ready=!1,this.vol={music:.8,sfx:.9,voice:.9},this.buf={},this.loops={},this.bags={},this.lastPlay={},this.song=null,this.state="off",this.live=new Set,this.fevFx=[],this.combo=0,this.inten=0,this.log=null}get running(){return!!this.ready&&this.ctx?.state==="running"}now(t=0){return(this.ctx?.currentTime||0)+t}hasSong(t){let e=this.meta?.music?.[t];return!!e&&e.files.every(n=>this.buf[n]&&this.buf[n].org!==void 0)}beatLen(t=this.song){let e=this.meta?.music?.[t];return e?60/e.bpm:.4}muffle(t){if(!this.ctx)return;let e=this.ctx.currentTime;this.bus.music.gain.setTargetAtTime(this.vol.music**2*1.05*(t?.3:1),e,.08),this.muf=t}dip(t){let e=this.ctx.currentTime,n=this.cut.gain;n.cancelScheduledValues(e),n.setTargetAtTime(0,e,.02),n.setTargetAtTime(1,e+t,.12)}init(t){if(this.ctx){this.used=!0,this.ctx.state!=="running"&&this.ctx.resume();return}let e=this.ctx=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"});if(navigator.audioSession)try{navigator.audioSession.type="playback"}catch{}let n=(o=1,l)=>{let c=e.createGain();return c.gain.value=o,l&&c.connect(l),c};this.lim=e.createDynamicsCompressor(),Object.assign(this.lim,{}),this.lim.threshold.value=-3,this.lim.knee.value=0,this.lim.ratio.value=20,this.lim.attack.value=.002,this.lim.release.value=.09,this.lim.connect(e.destination),this.master=n(.92,this.lim),this.glue=e.createDynamicsCompressor(),this.glue.threshold.value=-15,this.glue.knee.value=12,this.glue.ratio.value=2.2,this.glue.attack.value=.012,this.glue.release.value=.16,this.glue.connect(this.master),this.bus={};for(let o of["music","sfx","voice"])this.bus[o]=n(1,this.glue);this.duck=n(1,this.bus.music),this.hp=e.createBiquadFilter(),this.hp.type="highpass",this.hp.frequency.value=20,this.lp=e.createBiquadFilter(),this.lp.type="lowpass",this.lp.frequency.value=2e4,this.hp.connect(this.lp),this.lp.connect(this.duck),this.cut=n(1,this.hp),this.stem={};for(let o of["drums","bass","other","vocals","full","pinch"])this.stem[o]=n(o==="pinch"?0:1,o==="pinch"?this.duck:this.cut);this.olp=e.createBiquadFilter(),this.olp.type="lowpass",this.olp.frequency.value=1500,this.olp.Q.value=.4,this.stem.other.disconnect(),this.stem.other.connect(this.olp),this.olp.connect(this.cut),this.rev={};for(let[o,l,c,h,d]of[["bar",.7,5.5,.008,.75],["hall",2.6,2.6,.03,.45]]){let f=e.createConvolver();f.buffer=this.ir(l,c,h,d);let u=n(o==="bar"?.8:.95,this.glue);f.connect(u),this.rev[o]=f}this.dly=e.createDelay(1),this.dly.delayTime.value=.19;let i=n(.34),r=n(.5,this.glue),a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=1900,a.Q.value=.5,this.dly.connect(a),a.connect(i),i.connect(this.dly),a.connect(r),this.ana=e.createAnalyser(),this.ana.fftSize=512,this.lim.connect(this.ana),this.setVol(this.vol),document.addEventListener("visibilitychange",()=>{document.hidden?e.suspend():this.used&&e.resume()})}ir(t,e,n,i){let r=this.ctx,a=t*r.sampleRate|0,o=r.createBuffer(2,a,r.sampleRate);for(let l=0;l<2;l++){let c=o.getChannelData(l),h=0,d=n*r.sampleRate|0;for(let f=d;f<a;f++){let u=(f-d)/(a-d),p=Tt(i,.12,u);h+=(Math.random()*2-1-h)*p,c[f]=h*Math.pow(1-u,e)}for(let f=0;f<9;f++){let u=d+((.002+Math.random()*.045)*r.sampleRate|0);c[u]+=(Math.random()<.5?-1:1)*(.7-f*.06)}}return o}setVol(t){if(Object.assign(this.vol,t),!this.ctx)return;let e=this.ctx.currentTime;for(let n in this.bus)this.bus[n].gain.setTargetAtTime(this.vol[n]**2*{music:1.05,sfx:1.1,voice:1.35}[n],e,.03)}async fetchBuf(t){if(this.buf[t])return this.buf[t];let e=await fetch(`${this.base}audio/${t}.mp3`);if(!e.ok)throw new Error(t+" "+e.status);let n=await e.arrayBuffer();return this.buf[t]=await new Promise((i,r)=>{this.ctx.decodeAudioData(n,i,r)?.catch?.(r)})}origin(t){let e=t.getChannelData(0),n=Math.min(e.length,t.sampleRate*.3|0),i=0;for(let r=0;r<n;r++)i=Math.max(i,Math.abs(e[r]));for(let r=0;r<n;r++)if(Math.abs(e[r])>i*.5)return r/t.sampleRate-.1;return 0}async load(t){this.meta=await(await fetch(this.base+"audio/meta.json")).json(),await Promise.all(["sfx","voice"].map(async e=>{let n=await this.fetchBuf(e);n.org=this.origin(n),t?.(e==="sfx"?.6:1)})),this.ready=!0}async loadMusic(t){this.meta?.music?.[t]&&await Promise.all(this.meta.music[t].files.map(e=>this.fetchBuf(e).then(n=>{n.org??=this.origin(n)})))}freeMusic(t){for(let[e,n]of Object.entries(this.meta.music))if(!t.includes(e))for(let i of n.files)delete this.buf[i]}pick(t){let e=this.meta.sfx[t];if(!e)return null;let n=this.bags[t];(!n||!n.length)&&(n=this.bags[t]=e.map((r,a)=>a).sort(()=>Math.random()-.5),n.length>1&&n[n.length-1]===this.lastPlay[t+"#"]&&n.unshift(n.pop()));let i=n.pop();return this.lastPlay[t+"#"]=i,e[i]}play(t,{gain:e=1,pan:n=0,rate:i=1,vary:r=.05,room:a=.16,hall:o=0,echo:l=0,when:c=0,bus:h="sfx",gap:d=0}={}){if(!this.ready||this.ctx.state!=="running")return null;let f=this.ctx,u=Math.max(f.currentTime,c);if(d&&u-(this.lastPlay[t]??-9)<d)return null;let p=this.pick(t);if(!p)return null;this.lastPlay[t]=u,this.log?.push([u,t]);let x=this.buf.sfx,m=f.createBufferSource();m.buffer=x,m.playbackRate.value=i*(1+(Math.random()*2-1)*r);let g=f.createGain();g.gain.value=e*(1+(Math.random()*2-1)*Math.min(.18,r*2));let _=f.createStereoPanner();_.pan.value=Ut(n,-1,1),m.connect(g),g.connect(_),_.connect(this.bus[h]);for(let[y,M]of[["bar",a],["hall",o]])if(M){let S=f.createGain();S.gain.value=M,_.connect(S),S.connect(this.rev[y]),m.addEventListener("ended",()=>S.disconnect())}if(l){let y=f.createGain();y.gain.value=l,_.connect(y),y.connect(this.dly),m.addEventListener("ended",()=>y.disconnect())}return m.start(u,x.org+p[0],p[1]),m.onended=()=>{_.disconnect()},m}note(t,e,n={}){let i=this.song&&this.meta.music[this.song],r=i?.root??9,a=i?.scale??[0,3,5,7,10],o=Math.floor(e/a.length),l=r+a[(e%a.length+a.length)%a.length]+o*12;this.play(t,{...n,vary:0,rate:Math.pow(2,(l-12)/12)})}loop(t,e,n=1,i=0){if(!this.ready)return;let r=this.ctx,a=this.loops[t];if(!a){if(e<.004)return;let l=this.meta.loops[t];if(!l)return;let c=r.createBufferSource();c.buffer=this.buf.sfx,c.loop=!0,c.loopStart=this.buf.sfx.org+l[0],c.loopEnd=c.loopStart+l[1];let h=r.createGain();h.gain.value=0;let d=r.createStereoPanner();c.connect(h),h.connect(d),d.connect(this.bus.sfx);let f=r.createGain();f.gain.value=.12,d.connect(f),f.connect(this.rev.bar),c.start(0,c.loopStart+Math.random()*l[1]*.9),a=this.loops[t]={s:c,g:h,p:d,x:f,quiet:0}}let o=r.currentTime;a.g.gain.setTargetAtTime(e,o,e>a.g.gain.value?.025:.07),a.s.playbackRate.setTargetAtTime(n,o,.05),a.p.pan.setTargetAtTime(i,o,.05),e<.004?++a.quiet>90&&(a.s.stop(),a.p.disconnect(),a.x.disconnect(),delete this.loops[t]):a.quiet=0}stopLoops(){for(let t in this.loops){let e=this.loops[t];e.g.gain.setTargetAtTime(0,this.ctx.currentTime,.06),e.s.stop(this.ctx.currentTime+.4)}this.loops={}}async loadVoice(t){let e=await this.fetchBuf("voice_"+t);e.org??=this.origin(e)}trim(t){let e=this.meta?.music||{},n=new Set(["sfx","voice",...t.map(i=>"voice_"+i),...t.flatMap(i=>e[i]?.files||[])]);this.song&&e[this.song]&&e[this.song].files.forEach(i=>n.add(i));for(let i in this.buf)n.has(i)||delete this.buf[i]}nextLen(t){let e=this.meta?.voice?.[t];if(!e)return 0;let n=this.bags["v"+t];return n?.length||(n=this.bags["v"+t]=e.map((i,r)=>r).sort(()=>Math.random()-.5)),e[n[n.length-1]][1]}say(t,{prio:e=1,chance:n=1,gap:i=0,pan:r=0,hall:a=0,rate:o=1,delay:l=0}={}){if(!this.ready||Math.random()>n)return!1;let c=this.meta.voice[t];if(!c||!this.buf["voice"+(c[0][3]||"")])return!1;let h=this.ctx,d=h.currentTime+l;if(this.vcur&&this.vcur.end>d&&this.vcur.prio>=e||d-(this.lastPlay["v"+t]??-99)<i)return!1;let f=this.bags["v"+t];f?.length||(f=this.bags["v"+t]=c.map((M,S)=>S).sort(()=>Math.random()-.5));let u=c[f.pop()];this.lastPlay["v"+t]=d,this.vcur&&this.vcur.end>d&&this.vcur.g.gain.setTargetAtTime(0,d,.03);let p=h.createBufferSource(),x=this.buf["voice"+(u[3]||"")];p.buffer=x,p.playbackRate.value=o;let m=h.createGain(),g=h.createStereoPanner();g.pan.value=r,p.connect(m),m.connect(g),g.connect(this.bus.voice);let _=h.createGain();_.gain.value=a||.07,g.connect(_),_.connect(a?this.rev.hall:this.rev.bar),p.start(d,x.org+u[0],u[1]),p.onended=()=>{g.disconnect(),_.disconnect()};let y=u[1]/o;return this.vcur={end:d+y,prio:e,g:m},this.duckBy(.42,y,d),this.log?.push([d,"v:"+t]),this.onSay?.(u[2],y+l),!0}duckBy(t,e,n=this.ctx.currentTime){let i=this.duck.gain;i.cancelScheduledValues(n),i.setTargetAtTime(t,n,.03),i.setTargetAtTime(1,n+e,.18)}startPart(t,e,n={}){let i=this.meta.music[this.song],r=i.parts[t],a=240/i.bpm,o=r.bars*a,l=[];for(let c of i.files){let h=this.buf[c];if(!h)continue;let d=c.split("_").pop(),f=this.ctx.createBufferSource(),u=this.ctx.createGain();f.buffer=h,f.loop=n.loop!==!1,f.loopStart=h.org+r.t,f.loopEnd=f.loopStart+o,u.gain.setValueAtTime(0,Math.max(0,e-.004)),u.gain.linearRampToValueAtTime(1,e+(n.fade??.004)),f.connect(u),u.connect(this.stem[d]||this.stem.full);let p=n.offset||0;f.start(e,f.loopStart+p),l.push([f,u]),this.live.add(l[l.length-1]);let x=l[l.length-1];f.addEventListener("ended",()=>{this.live.delete(x),u.disconnect()})}return this.stopPart(e),this.cur={part:t,t0:e-(n.offset||0),len:o,bar:a,nodes:l},this.cur}stopPart(t,e=.012){if(this.cur){for(let[n,i]of this.cur.nodes)i.gain.cancelScheduledValues(t),i.gain.setValueAtTime(1,t),i.gain.linearRampToValueAtTime(0,t+e),n.stop(t+e+.02);this.cur=null}}playSong(t,e="A",n={}){if(!this.running)return;let i=this.ctx,r=n.at||i.currentTime+(n.delay??.05);if(!this.hasSong(t)){this.stopPart(r),this.song=null;return}clearTimeout(this.thenT),this.stopPart(r,n.xfade??.05);let a=this.song;return this.song=t,this.resetMix(r),this.startPart(e,r,n),this.state=t,n.then&&(this.thenT=setTimeout(()=>this.state===t&&this.playSong(n.then,"A",{at:Math.max(i.currentTime+.02,r+this.cur.len)}),(r+this.cur.len-i.currentTime)*1e3-250)),r}resetMix(t=this.ctx.currentTime){for(let[e,n]of[[this.hp.frequency,20],[this.lp.frequency,2e4],[this.cut.gain,1],[this.duck.gain,1],[this.stem.pinch.gain,0]])e.cancelScheduledValues(t),e.setValueAtTime(n,t);this.inPinch=!1}nextBar(t=0,e=1){let n=this.ctx,i=this.cur;if(!i)return n.currentTime+t;let r=i.bar*e,a=n.currentTime+t-i.t0;return i.t0+Math.ceil(a/r)*r}beatPhase(){let t=this.cur;if(!t)return null;let e=t.bar/4;return(this.ctx.currentTime-(this.ctx.outputLatency||.02)-t.t0)/e}queueFever(t=this.song){let e=this.cur,n=this.ctx,i=e.bar/4,r=this.nextBar(i*1.15);this.savePos=this.song===t?(r-e.t0)%e.len:0,this.song=t,this.state=t,this.cut.gain.setValueAtTime(1,r-i),this.cut.gain.linearRampToValueAtTime(0,r-i+.015),this.cut.gain.setValueAtTime(0,r-.012),this.cut.gain.linearRampToValueAtTime(1,r),this.stem.pinch.gain.setTargetAtTime(0,r-i,.02),this.fevFx=[this.play("riser",{gain:.8,when:r-Math.min(i*2,r-n.currentTime),vary:0,hall:.3}),this.play("feverHit",{gain:1,when:r,vary:0,hall:.35})].filter(Boolean),this.startPart("B",r),this.inFever=!0;for(let a of["drums","bass","other","vocals"]){let o=this.stem[a].gain;o.cancelScheduledValues(r),o.setValueAtTime(a==="vocals"?1.12:1.04,r)}return this.olp.frequency.cancelScheduledValues(r),this.olp.frequency.setValueAtTime(19e3,r),this.hp.frequency.setTargetAtTime(20,r-.05,.02),r}endFever(){let t=this.nextBar(.02);return this.startPart("A",t,{offset:this.savePos||0,fade:.02}),this.inFever=!1,t}feverLen(t=this.song){let e=this.meta?.music?.[t];return e?.parts?.B?e.parts.B.bars*240/e.bpm:12.3}mix(t,{combo:e=0,drift:n=0,pinch:i=!1,teeter:r=!1}={}){if(!this.ready||!this.cur)return;let a=this.ctx.currentTime;if(!this.inFever&&this.meta.music[this.song].parts.B){let o=Ut(e/6,0,1);this.stem.drums.gain.setTargetAtTime(.92+.12*n,a,.1),this.stem.bass.gain.setTargetAtTime(1,a,.2),this.stem.other.gain.setTargetAtTime(Tt(.66,1,Math.max(o,n*.5)),a,.25),this.olp.frequency.setTargetAtTime(Tt(1700,19e3,Math.pow(Math.max(o,n*.45),1.4)),a,.18),this.stem.vocals.gain.setTargetAtTime(e>=5?1:0,a,.15)}this.lp.frequency.setTargetAtTime(r?420:2e4,a,r?.03:.1),i!==!!this.inPinch&&(this.inPinch=i,this.hp.frequency.setTargetAtTime(i?210:20,a,.2),this.stem.pinch.gain.setTargetAtTime(i?1:0,a,.15),i?this.startPinch():this.pin&&(this.pin.stop(a+1),this.pin=null))}startPinch(){let t=this.meta.loops.pinch;if(!t||!this.cur)return;let e=this.meta.music[this.song],n=this.ctx.createBufferSource();n.buffer=this.buf.sfx,n.loop=!0,n.loopStart=this.buf.sfx.org+t[0],n.loopEnd=n.loopStart+t[1],n.playbackRate.value=e.bpm/150,n.connect(this.stem.pinch),n.start(this.nextBar(0,.25),n.loopStart),this.pin?.stop?.(),this.pin=n}tapeStop(t=.55){let e=this.cur,n=this.ctx.currentTime;this.pin&&(this.pin.stop(n),this.pin=null),this.inFever=!1;for(let i of this.fevFx)try{i.stop(n+.05)}catch{}if(this.fevFx=[],this.cut.gain.cancelScheduledValues(n),this.cut.gain.setTargetAtTime(1,n,.01),!!this.live.size){for(let[i,r]of this.live)i.playbackRate.cancelScheduledValues(n),i.playbackRate.setValueAtTime(1,n),i.playbackRate.exponentialRampToValueAtTime(.08,n+t),r.gain.cancelScheduledValues(n),r.gain.setValueAtTime(1,n+t*.5),r.gain.linearRampToValueAtTime(0,n+t),i.stop(n+t+.05);this.cur=null,this.lp.frequency.cancelScheduledValues(n),this.lp.frequency.setValueAtTime(12e3,n),this.lp.frequency.exponentialRampToValueAtTime(500,n+t)}}stopAll(t=.2){this.ctx&&(this.pin&&(this.pin.stop(),this.pin=null),this.stopPart(this.ctx.currentTime+.01,t),this.inFever=!1)}};var $h="purin-shutoko-1",Ld={best:0,bestDist:0,bestCombo:0,total:0,dist:0,plays:0,near:0,saves:0,jumps:0,bites:0,escapes:0,cherryBest:0,vmax:0,allStages:0,stages:{},deaths:{},ach:{},pud:"purin",unl:{purin:1},seen:{purin:1},daily:{},tut:0,log:[],set:{music:80,sfx:90,voice:90,reduce:matchMedia?.("(prefers-reduced-motion: reduce)").matches||!1,haptic:!0,q:"auto"}},At=(()=>{let s={};try{s=JSON.parse(localStorage.getItem($h))||{}}catch{}return{...structuredClone(Ld),...s,set:{...Ld.set,...s.set||{}}}})(),is=()=>{try{localStorage.setItem($h,JSON.stringify(At))}catch{}},Dd=()=>{try{localStorage.removeItem($h)}catch{}location.reload()};var _t=(s,t=document)=>t.querySelector(s),Nd=s=>{let t=document.createElement("template");return t.innerHTML=s.trim(),t.content.firstElementChild},Fe=s=>Math.floor(s).toLocaleString("en-US"),Us=s=>s<1e3?`${Math.floor(s)} m`:`${(s/1e3).toFixed(2)} km`,ic=class{constructor(t){this.cb=t,this.last={};for(let e of document.querySelectorAll("[data-act]"))this.wire(e)}wire(t,e){let n=0,i=0;t.addEventListener("pointerdown",r=>{r.stopPropagation(),i=r.clientX,n=r.clientY,t.classList.add("dn"),this.cb.down(t)}),t.addEventListener("pointerup",r=>{r.stopPropagation(),t.classList.contains("dn")&&(t.classList.remove("dn"),Math.hypot(r.clientX-i,r.clientY-n)<16&&(e?e():this.cb.act(t.dataset.act,t)))});for(let r of["pointerleave","pointercancel"])t.addEventListener(r,()=>t.classList.remove("dn"))}screen(t){document.body.dataset.scr=t;for(let e of document.querySelectorAll(".scr"))e.classList.toggle("on",e.id==="s-"+t)}set(t,e,n){this.last[t]!==e&&(this.last[t]=e,n(e))}tick(t,e,n){this.set("sc",Math.floor(e),l=>_t("#score b").textContent=Fe(l)),this.set("sp",Math.round(t.v*3.6),l=>_t("#speed b").textContent=l),this.set("ds",Math.floor(t.s/10),()=>_t("#dist").textContent=Us(t.s)),this.set("ml",t.mult.toFixed(1),l=>{_t("#mult b").textContent=l,_t("#mult").style.setProperty("--h",Ut((t.mult-1)/4,0,1))}),this.set("cb",t.combo,l=>{let c=_t("#combo");c.classList.toggle("on",l>1),l>1&&(_t("b",c).textContent=l,c.classList.remove("hit"),c.offsetWidth,c.classList.add("hit"))});let i=t.r0,r=23/1,a=Ut(t.L.x,-1.25,1.25)*r,o=-Ut(t.L.z,-1.25,1.25)*r;if(_t("#gb").setAttribute("transform",`translate(${a.toFixed(1)} ${o.toFixed(1)})`),this.set("fm",Math.round(t.form),l=>{_t("#ga").style.strokeDasharray=`${l*1.885} 200`,_t("#gauge").classList.toggle("low",l<35),_t("#gauge em").textContent=l}),this.set("gc",i>.93?3:i>.62?2:1,l=>_t("#gauge").dataset.l=l),this.set("eg",t.edge>0&&!t.over?1:0,l=>_t("#edge").classList.toggle("on",!!l)),t.edge>0){let l=Math.abs(t.L.x)>Math.abs(t.L.z)*.7?Math.sign(t.L.x):0;this.set("ed",l,c=>_t("#edge").dataset.d=c)}}led(t,e="",n=2.4){let i=_t("#led");clearTimeout(this.ledT),_t("p",i).innerHTML=t,i.className="on "+e;let r=_t("p",i);r.classList.remove("sc"),r.scrollWidth>i.clientWidth-18&&r.classList.add("sc"),this.ledT=setTimeout(()=>i.className="",n*1e3)}pop(t,e="",n="",i=0){let r=Nd(`<div class="pp ${n}" style="--x:${i}"><b>${t}</b>${e?`<i>${e}</i>`:""}</div>`),a=_t("#pops");for(let o of[...a.children])o.remove();a.append(r),r.addEventListener("animationend",o=>o.target===r&&r.remove())}cap(t,e){let n=_t("#cap");n.textContent=t,n.style.setProperty("--d",Math.max(1.2,e+.4)+"s"),n.classList.remove("on"),n.offsetWidth,n.classList.add("on")}toast(t,e){let n=Nd(`<div class="to"><small>${t}</small><b>${e}</b></div>`);_t("#toasts").append(n),setTimeout(()=>n.remove(),3200)}stage(t,e,n){let i=_t("#stg");_t("small",i).textContent=n?`\u7B2C${n+1}\u533A\u9593`:"\u51FA\u767A",_t("b",i).textContent=t,_t("em",i).textContent=e,i.classList.remove("on"),i.offsetWidth,i.classList.add("on")}hint(t){let e=_t("#hint");t&&this.set("hint",t,n=>{_t("p",e).textContent=n[0],e.dataset.k=n[1]}),e.classList.toggle("on",!!t)}title(){_t("#t-t").textContent=Ns(At.best),_t("#t-b").textContent=At.best?Fe(At.best):"\u2015";let t=Ma();_t("#t-d").textContent=At.daily[t.key]?Fe(At.daily[t.key]):t.label,_t("[data-act=fridge]").classList.toggle("new",Dn.some(e=>At.unl[e]&&!At.seen[e]))}prog(t){let e=t.need;return e?Ut((At[e[0]]||0)/e[1],0,1):1}fridge(t){let e=Sn[t],n=At.unl[t],i=Dn.indexOf(t);_t("#f-n").textContent=`${i+1} / ${Dn.length}`,_t("#f-name").textContent=e.name,_t("#f-kana").textContent=n?e.kana:"\u672A\u5165\u8377",_t("#f-note").textContent=n?e.note:`\u5165\u8377\u6761\u4EF6\u3000${e.need[2]}`;let r=(a,o,l)=>`<div><span>${a}</span><p><i style="width:${Math.round(Ut(o,.06,1)*100)}%"></i></p><em>${l}</em></div>`;_t("#f-st").innerHTML=n?r("\u91CD\u3055",(e.c-.8)/.4,e.c>1.09?"\u305A\u3063\u3057\u308A":e.c<.97?"\u304B\u308B\u3044":"\u3075\u3064\u3046")+r("\u5F3E\u529B",(e.w-.75)/1.05,e.w>1.4?"\u3076\u308B\u3093":e.w<1?"\u3086\u3063\u305F\u308A":"\u3077\u308B\u3093")+r("\u5B89\u5B9A",e.hard/1.75,e.hard>1.3?"\u304F\u305A\u308C\u306A\u3044":e.hard<.9?"\u3082\u308D\u3044":"\u3075\u3064\u3046")+`<div class="ml"><span>\u5F97\u70B9</span><b>${e.mul.toFixed(2).replace(/0$/,"")}</b><span>\u500D</span></div>`:r("\u9032\u307F",this.prog(e),Math.floor(this.prog(e)*100)+"%"),_t("#f-pick").textContent=n?At.pud===t?"\u306E\u305B\u3066\u3044\u308B":"\u3053\u308C\u3092\u3001\u306E\u305B\u308B":"\u307E\u3060\u3001\u306E\u305B\u3089\u308C\u306A\u3044",_t("#f-pick").classList.toggle("off",!n),_t("#f-name").classList.toggle("long",e.name.length>9)}daily(){let t=Ma();_t("#d-body").innerHTML=`<small>${t.label}\u306E\u914D\u9054</small><h2>${t.rule.name}</h2><p>${t.rule.desc}</p><dl><dt>\u54C1\u7269</dt><dd>${Sn[t.pud].name}</dd><dt>\u51FA\u767A\u5730</dt><dd>${je[t.first].name}</dd><dt>\u4ECA\u65E5\u306E\u6700\u9AD8</dt><dd>${At.daily[t.key]?Fe(At.daily[t.key]):"\u672A\u914D\u9054"}</dd></dl><p class="nt">\u9053\u8DEF\u306F\u3001\u4ECA\u65E5\u3058\u3085\u3046\u3001\u3060\u308C\u304C\u8D70\u3063\u3066\u3082\u540C\u3058\u3067\u3059\u3002</p>`}records(t="ach"){for(let n of document.querySelectorAll("#r-tabs button"))n.classList.toggle("on",n.dataset.tab===t);let e=_t("#r-body");e.scrollTop=0,t==="ach"&&(e.innerHTML=ql.map(n=>`<div class="ac ${At.ach[n.id]?"ok":""}"><i></i><p><b>${n.n}</b><small>${n.t}</small></p></div>`).join("")),t==="title"&&(e.innerHTML=qh.map(n=>`<div class="ac ${At.best>=n[0]?"ok":""}"><i></i><p><b>${At.best>=n[0]?n[1]:"\uFF1F\uFF1F\uFF1F"}</b><small>1\u56DE\u3067 ${Fe(n[0])} \u3077\u308B</small></p></div>`).join("")),t==="cause"&&(e.innerHTML=Object.entries(Wl).map(([n,i])=>`<div class="ac ${At.deaths[n]?"ok":""}"><i></i><p><b>${At.deaths[n]?i[0]:"\uFF1F\uFF1F\uFF1F"}</b><small>${At.deaths[n]?`${i[1]}\u3000${At.deaths[n]}\u56DE`:"\u307E\u3060\u898B\u3066\u3044\u306A\u3044"}</small></p></div>`).join("")+ya.map(n=>`<div class="ac ${At.stages[n]?"ok":""}"><i></i><p><b>${At.stages[n]?je[n].name:"\uFF1F\uFF1F\uFF1F"}</b><small>${At.stages[n]?"\u8D70\u884C\u305A\u307F":"\u672A\u8E0F"}</small></p></div>`).join("")),t==="log"&&(e.innerHTML=`<div class="tb">${[["\u6700\u9AD8\u5F97\u70B9",Fe(At.best)+" \u3077\u308B"],["\u6700\u9577\u8DDD\u96E2",Us(At.bestDist)],["\u7D2F\u8A08\u8DDD\u96E2",Us(At.dist)],["\u914D\u9054\u56DE\u6570",Fe(At.plays)],["\u6700\u9AD8\u901F\u5EA6",Math.round(At.vmax)+" km/h"],["\u30AE\u30EA\u30AE\u30EA\u56DE\u907F",Fe(At.near)],["\u6700\u9AD8\u9023\u7D9A",Fe(At.bestCombo)],["\u7ACB\u3066\u76F4\u3057",Fe(At.saves)],["\u30B8\u30E3\u30F3\u30D7",Fe(At.jumps)],["\u9003\u3052\u304D\u308A",Fe(At.escapes)],["\u3059\u304F\u308F\u308C\u305F",Fe(At.bites)]].map(([n,i])=>`<p><span>${n}</span><b>${i}</b></p>`).join("")}</div>`)}settings(){let t=At.set;for(let e of["music","sfx","voice"])_t("#v-"+e).value=t[e];_t("#o-reduce").classList.toggle("on",t.reduce),_t("#o-haptic").classList.toggle("on",t.haptic);for(let e of document.querySelectorAll("#o-q button"))e.classList.toggle("on",e.dataset.q===String(t.q))}result(t){let e=Wl[t.cause];_t("#k-cause").textContent=e[0],_t("#k-sub").textContent=e[1],_t("#k-item").textContent=Sn[t.pud].name,_t("#k-dist").textContent=Us(t.dist),_t("#k-v").textContent=Math.round(t.vmax)+" km/h",_t("#k-near").textContent=`${t.near}\u56DE`,_t("#k-save").textContent=`${t.saves}\u56DE`,_t("#k-stage").textContent=je[t.stage].name,_t("#k-title").textContent=Ns(At.best),_t("#slip").classList.toggle("rec",!!t.rec),_t("#k-best").textContent=t.rec?"\u65B0\u8A18\u9332":`\u6700\u9AD8 ${Fe(At.best)}`,_t("#k-day").textContent=t.daily?`${t.daily.label}\u306E\u914D\u9054\u3000${t.daily.rule.name}`:"";let n=_t("#k-score"),i=0,r=a=>{i||=a;let o=Ut((a-i)/800,0,1);n.textContent=Fe(t.score*(1-(1-o)**3)),o<1&&document.body.dataset.scr==="result"?requestAnimationFrame(r):n.textContent=Fe(t.score)};requestAnimationFrame(r)}};function Ud(s,t){let i=document.createElement("canvas");i.width=1080,i.height=1440;let r=i.getContext("2d");if(r.fillStyle="#0b0a10",r.fillRect(0,0,1080,1440),t){let l=.9557522123893806,c=t.width/t.height,h=t.width,d=t.height,f=0,u=0;c>l?(h=d*l,f=(t.width-h)/2):(d=h/l,u=(t.height-d)*.5),r.drawImage(t,f,u,h,d,0,0,1080,1130)}let a=r.createLinearGradient(0,820,0,1130);a.addColorStop(0,"rgba(11,10,16,0)"),a.addColorStop(1,"#0b0a10"),r.fillStyle=a,r.fillRect(0,820,1080,312),a=r.createLinearGradient(0,0,0,250),a.addColorStop(0,"rgba(5,5,12,.75)"),a.addColorStop(1,"rgba(5,5,12,0)"),r.fillStyle=a,r.fillRect(0,0,1080,250),r.fillStyle="#08070a",r.strokeStyle="#4c4a52",r.lineWidth=8,r.beginPath(),r.roundRect(60,930,960,210,14),r.fill(),r.stroke(),r.save(),r.beginPath(),r.rect(70,940,940,190),r.clip(),r.textAlign="center",r.textBaseline="middle",r.shadowColor="#ff7a10",r.shadowBlur=26,r.fillStyle="#ffb02a",r.font="92px Dot",r.fillText(`${Wl[s.cause][0]}\u3000\u30D7\u30EA\u30F3\u306E\u305F\u3081`,1080/2,1e3,900),r.fillStyle="#ff5a34",r.shadowColor="#ff2a10",r.font="52px Dot",r.fillText("\u3053\u306E\u5148\u3000\u7518\u3044\u3082\u306E\u3000\u6563\u4E71",1080/2,1088,900),r.shadowBlur=0,r.fillStyle="rgba(0,0,0,.30)";for(let l=940;l<1140;l+=5)r.fillRect(70,l,940,1.6);for(let l=70;l<1010;l+=5)r.fillRect(l,940,1.6,190);r.restore(),r.textAlign="left",r.fillStyle="#fff6e0",r.font="132px Dela",r.fillText(Fe(s.score),62,1262);let o=r.measureText(Fe(s.score)).width;return r.font="900 46px Zen",r.fillStyle="#ffcf5a",r.fillText("\u3077\u308B",78+o,1262),s.rec&&(r.save(),r.translate(910,1222),r.rotate(-.12),r.strokeStyle=r.fillStyle="#ff4a34",r.lineWidth=7,r.strokeRect(-112,-40,224,80),r.textAlign="center",r.font="900 50px Zen",r.fillText("\u65B0\u8A18\u9332",0,3),r.restore()),r.fillStyle="#cfc9d8",r.font="700 38px Zen",r.textAlign="left",r.fillText(`${Sn[s.pud].name}\u3092 ${Us(s.dist)} \u904B\u3093\u3060`,64,1340,930),r.fillText(`\u6700\u9AD8\u6642\u901F ${Math.round(s.vmax)}km\u3000${je[s.stage].name}`,64,1392,700),r.save(),r.translate(56,52),r.fillStyle="#0a6a46",r.strokeStyle="#f2f6f0",r.lineWidth=6,r.beginPath(),r.roundRect(0,0,520,118,18),r.fill(),r.stroke(),r.fillStyle="#fff",r.textBaseline="middle",r.font="72px Dela",r.fillText("\u30D7\u30EA\u30F3\u9996\u90FD\u9AD8",28,62,464),r.restore(),i}var Sr=new URLSearchParams(location.search),g_=Sr.has("debug"),bt=new ec(_t("#c")),ft=new nc("./"),Jt="gate",Pt=null,jh=0,br=0,wa=0,ss=null,ri=!1;var hc=null,zi=null,Hn=0,ki=0,Kh=null,Ta=0,Qh=9,_n=At.pud,rc=0,ac=1,Ea="title",Ca=0,Ye=s=>{if(At.set.haptic)try{navigator.vibrate?.(s)}catch{}},Kt=new ic({act:(s,t)=>si(s,t),down:s=>{ft.init(),ft.play(s.dataset.snd||"ui",{gain:.7}),Ye(8)}}),qe=(s,t)=>ft.say(s,t);ft.onSay=(s,t)=>Kt.cap(s,t);var x_,v_=s=>{Sr.has("q")||(x_||=new La({save:At,persist:is,post:bt.post,apply:(t,e)=>{bt.pr=t,bt.setQ(e?1:At.set.q==="auto"?2:+At.set.q,1)}})).set(s)};function oc(){let s=At.set;ft.setVol({music:s.music/100,sfx:s.sfx/100,voice:s.voice/100}),bt.fx.reduce=s.reduce,document.body.classList.toggle("reduce",s.reduce),Sr.has("q")?bt.q!==+Sr.get("q")&&bt.setQ(+Sr.get("q"),1):v_(s.q)}function Od(){Pt=new Sa({seed:Math.random()*1e6|0,pud:At.pud}),bt.equip(At.pud),bt.mode="title",bt.begin(Pt),bt.rainA=.6}function __(){let s=Pt,t=[0,1,2].map(n=>{let i=Math.abs(n-s.lane);for(let r of s.cars){let a=r.s-s.s;a>-6&&a<62&&(r.lane===n||r.merge?.on&&r.lane+r.merge.d===n)&&(i+=20-a*.1)}for(let r of s.things){let a=r.s-s.s;a>-3&&a<50&&r.lane===n&&!r.good&&(i+=14)}return i}),e=s.lane;for(let n of[0,1,2])t[n]<t[e]-.5&&(e=n);return e!==s.lane&&s.t>(s.nx||0)&&(s.steer(Math.sign(e-s.lane),.35),s.nx=s.t+.6),s.form=100,s.safe=s.t+1,s.r0>.8&&(s.L.x*=.9,s.L.z*=.9),s.combo=0,s.v<36}function tu(){Jt="title",Bd(),(!Pt||Pt.over||bt.mode!=="title")&&Od(),Kt.title(),Kt.screen("title"),as("title")}function Bd(){bt.replayEnd(Pt),document.body.classList.remove("rp","live"),_t("#led").className="",Kt.hint(null),_t("#edge").classList.remove("on"),_t("#combo").classList.remove("on"),_t("#pops").innerHTML="",ft.stopLoops?.()}function wr(s=null){ft.init(),navigator.wakeLock&&!Kh&&navigator.wakeLock.request("screen").then(e=>{Kh=e,e.addEventListener("release",()=>Kh=null)}).catch(()=>{}),ss=s,Bd(),Jt="play";let t=s?s.pud:At.pud;bt.equip(t),Pt=new Sa({seed:s?s.seed:Math.random()*1e9|0,pud:t,mod:s?s.rule.mod:{},first:s?s.first:"tokyo",tut:At.tut<1}),bt.mode="play",bt.begin(Pt),wa=0,br=0,Kt.last={},hc=null,zi=null,Ta=0,ac=1,rc=0,Qh=14,ri=!1,Fs.clear(),Hn=At.tut<1?1:0,ki=0,document.body.classList.add("live"),Kt.screen("play"),as(lc(Pt.stage)),ft.play("start",{gain:.9,hall:.2}),qe(At.plays?"p_go":"p_title",{delay:.5,prio:2})}var lc=s=>({tokyo:"p1",snow:"p1b",desert:"p2",sea:"p2",volcano:"p3",space:"p3"})[s],rs="";function as(s,t={}){if(rs===s&&ft.song===s&&ft.cur)return;rs=s;let e=()=>rs===s&&ft.playSong(s,"A",{delay:.04,xfade:.3,...t});if(!ft.ready)return;ft.hasSong(s)?e():ft.loadMusic(s).then(e).catch(()=>{});let n={p1:["p1","p1b","chase"],p1b:["p1b","p2","chase"],p2:["p2","p3","chase"],p3:["p3","p1","chase"]}[s];n&&(ft.trim([...n,"over","result","record","title"]),n.concat(["over","result","record"]).reduce((i,r)=>i.then(()=>ft.loadMusic(r)).catch(()=>{}),Promise.resolve()))}var Fs=new Map,Ra=_t("#s-play");Ra.addEventListener("pointerdown",s=>{if(Jt==="replay"||Jt==="over"){Ca&&uc();return}if(Jt==="play"){Fs.set(s.pointerId,{x:s.clientX,y:s.clientY,t:s.timeStamp,sx:s.clientX,st:s.timeStamp});try{Ra.setPointerCapture(s.pointerId)}catch{}ri=!0}});Ra.addEventListener("pointermove",s=>{let t=Fs.get(s.pointerId);if(!t||Jt!=="play")return;let e=s.clientX-t.x,n=s.timeStamp-t.t;if(n>130&&Math.abs(e)<9){t.x=s.clientX,t.t=s.timeStamp;return}let i=Ut(innerWidth*.075,24,44);if(Math.abs(e)>i){let r=Math.abs(e)/Math.max(14,n);eu(Math.sign(e),Ut((r-.28)/1.35,0,1)),t.x=s.clientX,t.t=s.timeStamp}});var kd=s=>{Fs.delete(s.pointerId),ri=Fs.size>0||iu.up};Ra.addEventListener("pointerup",kd);Ra.addEventListener("pointercancel",kd);var iu={};function eu(s,t){Pt.steer(s,t)&&Hn===2&&(Hn=3,ki=0)}addEventListener("keydown",s=>{if(s.repeat)return;let t=s.key;Jt==="play"?((t==="ArrowLeft"||t==="a")&&eu(-1,s.shiftKey?1:.35),(t==="ArrowRight"||t==="d")&&eu(1,s.shiftKey?1:.35),(t==="ArrowUp"||t===" "||t==="w")&&(iu.up=ri=!0),(t==="Escape"||t==="p")&&si("pause")):(t==="Enter"||t===" ")&&(Jt==="title"?(ft.init(),wr()):Jt==="result"?wr(ss):Jt==="replay"&&Ca&&uc())});addEventListener("keyup",s=>{(s.key==="ArrowUp"||s.key===" "||s.key==="w")&&(iu.up=!1,ri=Fs.size>0)});for(let s of["touchmove","gesturestart","dblclick","contextmenu","selectstart"])document.addEventListener(s,t=>{t.target.closest?.(".sc,input")||t.preventDefault()},{passive:!1});function y_(s){let t=Pt,e=n=>Ut(n||0,-1,1)*.6;switch(s.k){case"steer":ft.play("skid",{gain:.25+s.q*.6,pan:s.d*.4,gap:.08}),ft.play("jiggle",{gain:.35+s.q*.3,gap:.1}),s.q>.75&&qe("p_wob",{chance:.35,gap:7});break;case"wall":Ye(6);break;case"near":bt.fx.kick=.5,ft.play("whoosh",{gain:.9,pan:e(s.x)}),ft.play("near",{gain:.55,rate:1+Math.min(s.n,12)*.05,vary:0}),ft.play("horn",{gain:.3,pan:e(s.x),gap:1.2}),Ye(14),Kt.pop(s.big?"\u7D19\u4E00\u91CD":"\u30AE\u30EA\u30AE\u30EA",`+${Fe(s.p)}`,"near",s.x),qe("p_near",{chance:.3,gap:6});break;case"pass":ft.play("whoosh",{gain:Ut(s.v/60,.15,.6),pan:e(s.x),rate:.8+s.v/90,gap:.06});break;case"edge":ft.play("creak",{gain:.9}),ft.play("gasp",{gain:.6}),qe("p_edge",{prio:2,chance:.8,gap:5}),Ye([18,40,18,40,18]),bt.pd.soft.ripple(1.6);break;case"save":ft.play("save",{gain:1,hall:.3}),ft.play("jiggle",{gain:.8}),Kt.pop("\u623B\u3063\u305F",`+${Fe(s.p)}`,"save"),qe("p_save",{prio:2,delay:.25,gap:3}),Ye([10,30,40]),bt.fx.fc=[1,.85,.4],bt.fx.flash=.22;break;case"jump":ft.play("jump",{gain:1,hall:.2}),qe("p_jump",{prio:2,chance:.8,gap:6}),Ye(20),s.short&&Kt.pop("\u9045\u3044","","bad");break;case"land":ft.play("land",{gain:1}),ft.play("splat",{gain:.35}),bt.fx.shake=.75,bt.pd.soft.ripple(3),Ye([30,20,14]),Kt.pop("\u7740\u5730",`+${Fe(s.p)}`,"good"),qe("p_land",{chance:.55,delay:.3,gap:8});break;case"cone":ft.play("cone",{gain:1}),ft.play("splat",{gain:.4}),bt.fx.shake=.7,Ye([40,20,20]),Kt.pop("\u5DE5\u4E8B\u306B\u3001\u63A5\u89E6","","bad"),bt.pd.soft.ripple(3),Jh(10);break;case"struck":ft.play("boom",{gain:1,hall:.3}),ft.play("splat",{gain:1}),bt.fx.shake=1,bt.fx.fc=[1,1,1],bt.fx.flash=.5,Ye([80,30,60]),Kt.pop("\u76F4\u6483","","bad"),bt.pd.soft.ripple(6),Jh(30),qe("p_wob",{prio:2,chance:.7});break;case"tele":ft.play("alarm",{gain:.4,gap:.25,pan:(s.q.lane-1)*.5});break;case"fell":ft.play(s.q.t==="bolt"?"thunder":s.q.t==="wave"?"wave":s.q.t==="weed"?"whoosh":"boom",{gain:.8,pan:e(s.x),hall:.3}),s.q.t==="bolt"&&Ye(30);break;case"warn":{let n={curve:["\u3053\u306E\u5148\u3000\u6025\u30AB\u30FC\u30D6","r_curve"],work:["\u5DE5\u4E8B\u4E2D\u3000\u8ECA\u7DDA\u6E1B\u5C11","r_work"],jump:["\u3053\u306E\u5148\u3000\u9053\u8DEF\u3000\u306A\u3057","r_jump"],wind:["\u6A2A\u98A8\u3000\u6CE8\u610F","r_wind"],storm:["\u96F7\u96E8\u3000\u8B66\u5831","r_storm"],chase:["\u5F8C\u65B9\u3000\u4E0D\u5BE9\u8005","r_chase"],strike:[{snow:"\u843D\u96EA\u3000\u6CE8\u610F",weed:"\u56DE\u8EE2\u8349\u3000\u6CE8\u610F",wave:"\u9AD8\u6CE2\u3000\u6CE8\u610F",lava:"\u706B\u5C71\u5F3E\u3000\u6CE8\u610F",meteor:"\u9695\u77F3\u3000\u6CE8\u610F"}[s.t]||"\u843D\u4E0B\u7269\u3000\u6CE8\u610F",""]}[s.e];ft.play("chime",{gain:.5,gap:1}),Kt.led((s.e==="curve"?`<s>${s.d>0?"\u3009\u3009\u3009":"\u3008\u3008\u3008"}</s>`:"<s>\uFF01</s>")+n[0],s.e==="chase"||s.e==="jump"?"red":""),n[1]&&s.e!=="chase"&&qe(n[1],{gap:24,chance:.8,delay:.5});break}case"stage":t.t>1&&ft.play("stage",{gain:.9,hall:.4}),Kt.stage(je[s.key].name,je[s.key].en,s.i),(s.i||t.t>.1)&&qe(je[s.key].v,{prio:1,delay:1.1,gap:20}),s.i&&(as(lc(s.key)),ss||(At.stages[s.key]=1));break;case"chase":as("chase"),Kt.led("<s>\uFF01</s>\u5F8C\u65B9\u3000\u5DE8\u5927\u30B9\u30D7\u30FC\u30F3","red",3),qe("r_chase",{prio:2}),setTimeout(()=>Jt==="play"&&qe("s_come",{prio:2,pan:t.chase?t.chase.side*.5:0}),2600),ft.play("chase",{gain:.9,hall:.3});break;case"spoonUp":ft.play("spoonUp",{gain:.9,pan:s.x*.6}),Ye([12,30,12]),Kt.pop(s.x>0?"\u5DE6\u3078":"\u53F3\u3078","","dodge",-s.x*.8);break;case"dodge":ft.play("spoonMiss",{gain:1,pan:s.x*.5}),Kt.pop("\u30B9\u30D7\u30FC\u30F3\u56DE\u907F",`+${Fe(s.p)}`,"near",-s.x*.3),qe("s_miss",{chance:.5,gap:5,pan:s.x*.5}),Ye(16);break;case"bite":ft.play("spoonHit",{gain:1,pan:s.x*.4}),ft.play("splat",{gain:.9}),bt.fx.shake=.6,Kt.pop("\u3072\u3068\u304F\u3061\u3001\u3044\u304B\u308C\u305F","","bad"),Ye([60,20,40]),bt.pd.soft.poke(s.x*bt.pd.P.R,bt.pd.P.H*.7,0,.8,9),Jh(18),qe("s_hit",{prio:2,chance:.8,delay:.2});break;case"escape":Kt.pop("\u9003\u3052\u304D\u3063\u305F",`+${Fe(s.p)}`,"save"),Kt.led("\u4E0D\u5BE9\u8005\u3000\u3042\u304D\u3089\u3081\u308B"),qe(Math.random()<.5?"r_free":"s_away",{prio:2,delay:.4}),ft.play("save",{gain:.8}),as(lc(t.stage));break;case"got":ft.play("got",{gain:.9,hall:.2}),Ye(12),Kt.pop(s.t==="cherry"?"\u6B63\u88C5\u30001.5\u500D":"\u88DC\u5F37\u30AF\u30EA\u30FC\u30E0",`+${Fe(s.p)}`,"good"),bt.pd.soft.ripple(1.4);break;case"cherryLost":ft.play("cherry",{gain:.8}),Kt.pop("\u3055\u304F\u3089\u3093\u307C\u3001\u843D\u4E0B","","bad");break;case"puchin":if(ft.play("puchin",{gain:1,hall:.3}),Ye([30,40,90]),bt.fx.fc=[1,1,.9],bt.fx.flash=.7,bt.fx.shake=.5,Kt.pop("\u30D7\u30C3\u30C1\u30F3","\u3082\u3046\u3001\u5B88\u308B\u3082\u306E\u306F\u306A\u3044","save"),bt.pd.cup){bt.pd.cup.visible=!1;let n=bt.pd.cup.clone();n.visible=!0,bt.scene.add(n),n.position.set(t.x,1.4+t.y,.36),bt.cupFly={m:n,vx:3,vy:8,vz:9},setTimeout(()=>n.removeFromParent(),2500)}bt.pd.soft.ripple(7);break;case"comboEnd":break;case"over":M_(s);break}}function Jh(s){let t=bt.pd.P;for(let e=0;e<s;e++){let n=Math.random()*6.28,i=Math.random()<.5?1:0,r=t.R*(i?.8:.95);bt.bits.add(i,Pt.x+Math.cos(n)*r,1.4+Pt.y+t.H*(i?.95:.3+Math.random()*.5),Pt.s-Math.sin(n)*r,Math.cos(n)*2+Pt.vx,1+Math.random()*3,Pt.v-2-Math.sin(n)*2,.02+Math.random()*.05)}}function M_(s){Jt="over",Ta=0,Ca=0,bt.wreck(Pt),bt.mode="over",ac=.32,rc=.09,ft.stopLoops?.(),rs="",ft.tapeStop(.7),ft.play(s.cause==="crash"?"crash":s.cause==="strike"?"boom":"collapse",{gain:1,hall:.35}),ft.play("splat",{gain:1,when:ft.now(.12)}),ft.play("skidLong",{gain:.7}),Ye([120,40,60,40,200]),bt.fx.shake=1,bt.fx.fc=[1,.95,.8],bt.fx.flash=.35,_t("#led").className="",Kt.hint(null),_t("#edge").classList.remove("on"),document.body.classList.remove("live"),b_(s)}function b_(s){let t=At,e=Math.floor(Pt.score);t.plays++,t.dist+=Pt.s,t.total+=e,t.near+=Pt.near,t.saves+=Pt.saves,t.jumps+=Pt.jumps,t.bites+=Pt.bites.length,t.escapes+=Pt.escapes,t.bestDist=Math.max(t.bestDist,Pt.s),t.bestCombo=Math.max(t.bestCombo,Pt.bestCombo),t.cherryBest=Math.max(t.cherryBest,Pt.cherryBest),t.vmax=Math.max(t.vmax,Pt.vmax),t.deaths[s.cause]=(t.deaths[s.cause]||0)+1;for(let a in Pt.stages)t.stages[a]=1;t.allStages=Object.keys(t.stages).length===6||t.stages.space?6:Object.keys(t.stages).length;let n=e>t.best&&t.plays>1,i=Ns(t.best);t.best=Math.max(t.best,e),t.tut<1&&Pt.s>150&&(t.tut=1),ss&&(t.daily[ss.key]=Math.max(t.daily[ss.key]||0,e));let r=[];for(let a of Dn){let o=Sn[a].need;!t.unl[a]&&o&&(t[o[0]]||0)>=o[1]&&(t.unl[a]=1,r.push(["\u51B7\u8535\u5EAB\u306B\u3001\u5165\u8377",Sn[a].name]))}Ns(t.best)!==i&&r.push(["\u79F0\u53F7",Ns(t.best)]);for(let a of ql)!t.ach[a.id]&&a.ok(t)&&(t.ach[a.id]=1,r.push(["\u5B9F\u7E3E",a.n]));t.log.unshift([e,Math.floor(Pt.s),s.cause]),t.log.length=Math.min(t.log.length,20),is(),zi={score:e,dist:Pt.s,cause:s.cause,pud:Pt.pk,vmax:Pt.vmax,near:Pt.near,saves:Pt.saves,stage:Pt.stage,rec:n,daily:ss,news:r}}function zd(){Jt="replay",bt.replayStart(Pt),document.body.classList.add("rp"),ft.playSong&&rs!=="over"&&(rs="over",ft.hasSong("over")&&ft.playSong("over","A",{delay:.05,loop:!1})),ft.play("rewind",{gain:.8}),Ca=1,setTimeout(()=>Jt==="replay"&&qe("p_dead",{prio:3,hall:.5}),3300)}bt.onBreak=()=>{ft.play("collapse",{gain:.9,rate:.42,vary:0,hall:.7}),ft.play("splat",{gain:.8,rate:.38,hall:.6,when:ft.now(.25)}),Ye(60)};bt.onPhoto=()=>cc=1;bt.onThunder=()=>ft.play("thunder",{gain:.5,hall:.5,rate:.8,gap:1.5});var cc=0;function S_(){let s=_t("#c"),t=document.createElement("canvas"),e=Math.min(1,1200/s.width);t.width=s.width*e,t.height=s.height*e,t.getContext("2d").drawImage(s,0,0,t.width,t.height),hc=t}function uc(){if(Jt!=="replay")return;Ca=0,Jt="result",hc||(cc=1),document.body.classList.remove("rp"),Kt.result(zi),Kt.screen("result"),ft.play("slip",{gain:.9});let s=zi.rec?"record":"result";rs="",as(s,s==="record"?{then:"result"}:{}),zi.rec?qe("p_best",{prio:3,delay:.8}):qe("r_over",{prio:1,delay:1.2,chance:.5}),zi.news.forEach((t,e)=>setTimeout(()=>{Jt==="result"&&(Kt.toast(...t),ft.play("unlock",{gain:.8,hall:.3}),Ye(20))},900+e*900))}async function w_(){let s=Ud(zi,hc),t=await new Promise(i=>s.toBlob(i,"image/jpeg",.92)),e=new File([t],"purin-shutoko.jpg",{type:"image/jpeg"}),n=`\u30D7\u30EA\u30F3\u3092${Us(zi.dist)}\u904B\u3093\u3067\u3001${Fe(zi.score)}\u3077\u308B\u3002\u3000#\u30D7\u30EA\u30F3\u9996\u90FD\u9AD8`;_t("#sharev img").src=URL.createObjectURL(t),_t("#sharev").classList.add("on"),si.file=e,si.text=n}var nu=s=>{_n=Dn[(Dn.indexOf(_n)+s+Dn.length)%Dn.length],Hd()};function Hd(){bt.equip(_n),bt.pd.mat.userData.u.uFill.value=At.unl[_n]?1:.035,bt.pd.top.visible=!!At.unl[_n],bt.pd.soft.ripple(1.6),Pt.P=Sn[_n],Pt.kick((Math.random()<.5?-1:1)*2.2,.8),Pt.sqv=-2.6,At.unl[_n]&&!At.seen[_n]&&(At.seen[_n]=1,is()),Kt.fridge(_n),ft.play("jiggle",{gain:.8})}function si(s,t){if(s==="start")wr();else if(s==="retry")wr(ss);else if(s==="home")Jt==="fridge"&&(_n=At.pud,bt.equip(_n),bt.pd.mat.userData.u.uFill.value=1,bt.pd.top.visible=!0,Pt.P=Sn[_n]),(bt.mode!=="title"||Pt.over)&&(Pt=null),tu();else if(s==="fridge")Jt="fridge",_n=At.pud,Kt.screen("fridge"),Hd();else if(s==="prev")nu(-1);else if(s==="next")nu(1);else if(s==="pick")At.unl[_n]?(At.pud=_n,is(),si("home")):(ft.play("no",{gain:.7}),Ye([20,30,20]));else if(s==="daily")Jt="daily",Kt.daily(),Kt.screen("daily");else if(s==="dstart")wr(Ma());else if(s==="records")Jt="records",Kt.records(),Kt.screen("records");else if(s==="tab")Kt.records(t.dataset.tab);else if(s==="settings")Ea=Jt==="pause"||Ea==="pause"&&Jt==="credits"?"pause":"title",Jt="settings",Kt.settings(),Kt.screen("settings");else if(s==="sback")Ea==="pause"?(Jt="pause",Ea="title",Kt.screen("pause")):tu();else if(s==="credits")Jt="credits",Kt.screen("credits");else if(s==="reduce")At.set.reduce=!At.set.reduce;else if(s==="haptic")At.set.haptic=!At.set.haptic,Ye(30);else if(s==="q")At.set.q=t.dataset.q;else if(s==="wipe")confirm("\u8A18\u9332\u3092\u3059\u3079\u3066\u6D88\u3057\u307E\u3059\u304B\uFF1F")&&Dd();else if(s==="pause")Jt==="play"&&(Jt="pause",Fs.clear(),ri=!1,Kt.screen("pause"),ft.muffle(!0),ft.stopLoops?.());else if(s==="resume")Jt="play",ft.muffle(!1),Kt.screen("play"),br=0;else if(s==="share")w_();else if(s==="shclose")_t("#sharev").classList.remove("on");else if(s==="shgo")if(navigator.canShare?.({files:[si.file]}))navigator.share({files:[si.file],text:si.text}).catch(()=>{});else{let e=document.createElement("a");e.href=_t("#sharev img").src,e.download="purin-shutoko.jpg",e.click()}["reduce","haptic","q"].includes(s)&&(is(),oc(),Kt.settings()),["home","retry","start","dstart"].includes(s)&&ft.muffle(!1)}for(let s of["music","sfx","voice"]){let t=_t("#v-"+s);t.addEventListener("input",()=>{At.set[s]=+t.value,oc()}),t.addEventListener("change",()=>{is(),s==="sfx"&&ft.play("save"),s==="voice"&&qe("p_save",{prio:9})})}{let s=null,t=_t("#s-fridge");t.addEventListener("pointerdown",e=>s=e.clientX),t.addEventListener("pointerup",e=>{if(s===null)return;let n=e.clientX-s;s=null,Math.abs(n)>40?nu(n>0?-1:1):(bt.pd.soft.poke((e.clientX/innerWidth-.5)*3,bt.pd.P.H*.6,1.2,.9,7),Pt.kick(-(e.clientX/innerWidth-.5)*4,0),ft.play("jiggle",{gain:.7}),Ye(10))})}function E_(s){if(!Hn)return;ki+=s;let t=Pt;Hn===1?(Kt.hint(["\u753B\u9762\u3092\u62BC\u3057\u3064\u3065\u3051\u3066\u3001\u52A0\u901F","hold"]),t.v>36&&ki>1.2&&(Hn=2,ki=0)):Hn===2?(Kt.hint(["\u6A2A\u306B\u3059\u3079\u3089\u305B\u3066\u3001\u8ECA\u7DDA\u5909\u66F4","slide"]),ki>9&&(Hn=3)):Hn===3?(Kt.hint(["\u3086\u3063\u304F\u308A\u3059\u3079\u3089\u305B\u308B\u3068\u3001\u63FA\u308C\u304C\u5C0F\u3055\u3044","slide"]),ki>4&&(Hn=4,ki=0)):Hn===4&&(Kt.hint(["\u6307\u3092\u96E2\u3059\u3068\u3001\u6E1B\u901F","off"]),ki>3.2&&(Hn=0,Kt.hint(null),At.tut=1,is()))}function T_(s){if(!ft.running)return;let t=Ut((s.v-17)/50,0,1),e=s.v*.092%1,n=Jt==="play",i=s.air>0?1.18:1;ft.loop("engine",n?.2+t*.16+(ri?.1:0):0,(.72+e*.42+t*.34)*i),ft.loop("road",n&&!(s.air>0)?.05+t*.2:0,.8+t*.5),ft.loop("wind",n?t*t*.22+Math.abs(s.wind||0)*.4:0,.8+t*.5,(s.wind||0)*.5),ft.loop("rain",n?Ut((bt.rainA||0)-.25,0,1)*.3:0,1)}function Aa(s){requestAnimationFrame(Aa);let t=Ut((s-jh)/1e3||0,0,.1);if(jh=s,document.hidden||!Pt||(Aa.fix&&(t=Aa.fix),Jt==="pause"||Ea==="pause"&&(Jt==="settings"||Jt==="credits")))return;if(Jt==="replay"||Jt==="result"){let n=bt.replay(Pt,Jt==="result"?t*.5:t);cc&&(cc=0,S_()),Jt==="replay"&&n.phase===1&&(n.wt>1.05||n.rt>13)&&uc();return}let e=0;if(rc>0)rc-=t;else{br+=t*(Jt==="over"?ac:1);let n=0;for(;br>=Fi&&n++<7;)if(br-=Fi,e+=Fi,Jt==="play"||Jt==="over"){Pt.step(Fi,ri);for(let i of Pt.ev.slice())y_(i);if(Jt==="over"&&n>3)break}else Pt.step(Fi,__());n>=7&&(br=0)}if(Jt==="play"&&(wa=Math.abs(Pt.score-wa)<3?Pt.score:Pe(wa,Pt.score,14,t),Kt.tick(Pt,wa,t),E_(t),T_(Pt),(Qh-=t)<0&&(Qh=16+Math.random()*14,Pt.v>60?qe("p_fast",{gap:10}):qe("p_talk",{gap:20})),ft.running&&ft.mix(t,{teeter:Pt.edge>0})),Jt==="over"&&(Ta+=t,ac=Tt(.32,.75,Ut(Ta/1.2,0,1)),Ta>1.5))return zd();bt.frame(Pt,e,t)}var sc={a:0,k:0},A_=bt.finish.bind(bt);bt.finish=(s,t,e)=>{bt.mode==="title"&&R_(e),A_(s,t,e)};function R_(s){sc.a+=s*.5;let t=sc.k=Pe(sc.k,Jt==="fridge"?1:0,5,s),e=sc.a,n=bt.pd.P.H,i=Pt.x,r=Tt(Math.sin(e*.3)*.62+.25,.42+Math.sin(e*.5)*.12,t),a=Tt(8.4,7+n*.5,t),o=Tt(2.5+Math.sin(e*.23)*.5,2.75,t);bt.look(Ut(i*.9+Math.sin(r)*a,-5.4,5.4),o+Pt.y*.6,Math.cos(r)*a,i*.9,Tt(1.95,1.75+n*.28,t)+Pt.y*.6,-1.2*(1-t),Tt(56,50,t))}var Fd=0;addEventListener("resize",()=>{clearTimeout(Fd),Fd=setTimeout(()=>bt.resize(),80)});document.addEventListener("visibilitychange",()=>{document.hidden&&Jt==="play"&&si("pause")});(async()=>{let s=n=>(_t("#gate .ld i").style.transform=`scaleX(${n})`,new Promise(i=>setTimeout(i,0)));await s(.08),await Promise.all([["900 20px Zen","\u9996\u90FD\u9AD8"],["20px Dela","\u30D7\u30EA\u30F3\u9996\u90FD\u9AD8"],["20px Dot","\u6CE8\u610F"]].map(([n,i])=>document.fonts.load(n,i).catch(()=>{}))),await s(.2),await bt.load(s),oc(),bt.resize(),Od(),await s(.85);for(let n=0;n<20;n++)Pt.step(Fi,!0);bt.frame(Pt,Fi,Fi),await s(1),_t("#gate").classList.add("rdy"),_t("#sg").textContent="\u3055\u308F\u308B\u3068\u3001\u51FA\u767A";let t=0,e=()=>{if(t++)return;ft.init(),_t("#gate").classList.add("open"),setTimeout(()=>_t("#gate").remove(),900);let n=Sr.get("go");tu(),n==="daily"&&si("daily"),ft.ready||ft.load().then(()=>{oc(),rs="",Jt==="title"?(as("title"),qe("p_title",{delay:.6})):Jt==="play"&&as(lc(Pt.stage))}).catch(i=>console.warn(i))};_t("#gate").addEventListener("pointerup",e),addEventListener("keydown",e,{once:!0}),requestAnimationFrame(Aa),g_&&(window.G={V:bt,A:ft,ui:Kt,open:e,start:wr,act:si,finish:uc,replay:zd,get sim(){return Pt},get st(){return Jt},set hold(n){ri=n},frame:Aa,step:(n,i)=>{for(let r=0;r<n;r++)ri=i??ri,jh=0}}),"serviceWorker"in navigator&&location.protocol==="https:"&&navigator.serviceWorker.register("sw.js").catch(()=>{})})();
