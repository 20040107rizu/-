var Yh=[3,2.6,2.25,1.9,1.6,1.6],Wf=[1.35,2,3],Wl=20.5,Xf=i=>i.sort((t,e)=>t-e)[i.length>>1],fa=class{constructor(t){Object.assign(this,t),this.f=[],this.last=0,this.skip=30,this.hand=null,this.pend=0,this.rest=0;let e=devicePixelRatio||1;this.lv=Yh.map((o,l)=>({pr:Math.min(e,o),low:l===Yh.length-1})).filter((o,l,c)=>o.low||!l||o.pr!==c[l-1].pr);let n=t.post.render.bind(t.post),s=t.post.resize.bind(t.post),r=t.post;r.render=(...o)=>(this.tick(),n(...o)),r.resize=(o,l)=>{let c=r.samples;c>2&&o>innerWidth*2.45&&(r.samples=2),s(o,l),r.samples=c};let a=t.save.pq;this.search(0),a&&a.d===e&&Date.now()-a.t<864e5&&(this.i=Math.min(a.i,this.lv.length-1),this.goal=a.g||Wl,this.done=!0)}search(t){this.i=t,this.bad=-1,this.good=null,this.goal=Wl,this.from=0,this.done=!1,this.rest=0}set(t){let e=t==="auto"?null:+t;e===this.hand&&this.on||(this.on&&this.search(0),this.on=!0,this.hand=e,this.use())}use(){let t=this.hand===null?this.lv[this.i]:{pr:Math.min(devicePixelRatio||1,Wf[this.hand]),low:!1};this.pr=t.pr,this.f=[],this.skip=24,this.apply(t.pr,t.low)}go(t){this.i=t,!this.pend&&(this.pend=1,setTimeout(()=>{this.pend=0,this.use()},0))}tick(t=performance.now()){let e=t-this.last;if(e<3||(this.last=t,this.fixed||!this.on||this.hand!==null||this.pend||e>200||document.hidden))return;if(this.skip>0){this.skip--;return}if(this.f.push(e),this.f.length<(this.done?150:36))return;let n=Xf(this.f);this.f=[],this.judge(n,t)}judge(t,e){let n=this.lv.length-1,s=t>this.goal;if(this.done){if(!s){this.rest=0;return}if(++this.rest<2||e-(this.at||0)<4e4)return;this.rest=0,this.search(this.i)}if(s&&this.i===n){if(this.from&&t>this.from*.85){this.goal=this.from*1.12,this.bad=-1,this.good=null,this.settle(0,e);return}if(this.goal===Wl&&this.from)this.goal=t*1.15,this.good=n;else return this.settle(n,e)}else if(s){if(this.good===null&&!this.from&&++this.rest<2)return;if(this.bad=Math.max(this.bad,this.i),this.good===null)return this.from=t,this.go(n)}else this.good=this.good===null?this.i:Math.min(this.good,this.i);if(this.good-this.bad<=1)return this.settle(this.good,e);this.go(this.good+this.bad>>1)}settle(t,e){this.done=!0,this.at=e,this.save.pq={i:t,g:this.goal,d:devicePixelRatio||1,t:Date.now()},this.persist(),t!==this.i&&this.go(t)}};var Ru=0,Ac=1,Cu=2;var ts=1,Pu=2,Vs=3,Ni=0,ke=1,pn=2,es=0,Gs=1,zr=2,Rc=3,Cc=4,Iu=5;var ns=100,Lu=101,Du=102,Nu=103,Uu=104,Fu=200,Ou=201,Bu=202,ku=203,Pc=204,Ic=205,zu=206,Hu=207,Vu=208,Gu=209,Wu=210,Xu=211,qu=212,Yu=213,$u=214,Wa=0,Xa=1,qa=2,Rs=3,Ya=4,$a=5,Za=6,Ja=7,yo=0,Zu=1,Ju=2,Dn=0,Lc=1,Dc=2,Nc=3,Uc=4,Fc=5,Oc=6,Bc=7,xc="attached",Ku="detached",kc=300,gi=301,Ui=302,Hr=303,Vr=304,Cs=1e3,Jn=1001,Ka=1002,Te=1003,Mo=1004;var zc=1005;var Xe=1006,ju=1007;var is=1008;var mn=1009,Hc=1010,Vc=1011,Ws=1012,So=1013,Wn=1014,gn=1015,bn=1016,bo=1017,wo=1018,ss=1020,Gc=35902,Wc=35899,Xc=1021,qc=1022,Nn=1023,Kn=1026,ii=1027,To=1028,Eo=1029,Fi=1030,Ao=1031;var Ro=1033,Gr=33776,Wr=33777,Xr=33778,qr=33779,Co=35840,Po=35841,Io=35842,Lo=35843,Do=36196,No=37492,Uo=37496,Fo=37488,Oo=37489,Yr=37490,Bo=37491,ko=37808,zo=37809,Ho=37810,Vo=37811,Go=37812,Wo=37813,Xo=37814,qo=37815,Yo=37816,$o=37817,Zo=37818,Jo=37819,Ko=37820,jo=37821,Qo=36492,tl=36494,el=36495,nl=36283,il=36284,$r=36285,sl=36286;var xr=2300,ja=2301,Ha=2302,_c=2303,vc=2400,yc=2401,Mc=2402;var Qu=3200;var Zr=0,td=1,xi="",Ke="srgb",Zi="srgb-linear",_r="linear",ue="srgb";var Va=7680;var ed=519,nd=512,id=513,sd=514,Yc=515,rd=516,ad=517,$c=518,Zc=519,od=35044,Jc=35048;var Kc="300 es",Pn=2e3,Ps=2001;function qf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Yf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Yf.Float16Array=Float16Array);function $f(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Is(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ld(){let i=Is("canvas");return i.style.display="block",i}var $h={},Ls=null;function jc(...i){let t="THREE."+i.shift();Ls?Ls("log",t,...i):console.log(t,...i)}function cd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ot(...i){i=cd(i);let t="THREE."+i.shift();if(Ls)Ls("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ht(...i){i=cd(i);let t="THREE."+i.shift();if(Ls)Ls("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function In(...i){let t=i.join(" ");t in $h||($h[t]=!0,Ot(...i))}function hd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ud={[Wa]:Wa,[qa]:Za,[Ya]:Ya,[Rs]:$a,[Xa]:Xa,[Za]:qa,[Ja]:Ja,[$a]:Rs},jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Xl=Math.PI/180,vr=180/Math.PI;function Xs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function ee(i,t,e){return Math.max(t,Math.min(e,i))}function Zf(i,t){return(i%t+t)%t}function ql(i,t,e){return(1-e)*i+e*t}function rl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Qc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Qc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Kf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Qc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var sh=class sh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};sh.prototype.isVector2=!0;var Ut=sh,Re=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],p=n[s+3],u=r[a+0],d=r[a+1],g=r[a+2],_=r[a+3];if(p!==_||l!==u||c!==d||h!==g){let m=l*u+c*d+h*g+p*_;m<0&&(u=-u,d=-d,g=-g,_=-_,m=-m);let f=1-o;if(m<.9995){let v=Math.acos(m),S=Math.sin(v);f=Math.sin(f*v)/S,o=Math.sin(o*v)/S,l=l*f+u*o,c=c*f+d*o,h=h*f+g*o,p=p*f+_*o}else{l=l*f+u*o,c=c*f+d*o,h=h*f+g*o,p=p*f+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=v,c*=v,h*=v,p*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],p=r[a],u=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*p+l*d-c*u,t[e+1]=l*g+h*u+c*p-o*d,t[e+2]=c*g+h*d+o*u-l*p,t[e+3]=h*g-o*p-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),p=o(r/2),u=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*p+c*d*g,this._y=c*d*p-u*h*g,this._z=c*h*g+u*d*p,this._w=c*h*p-u*d*g;break;case"YXZ":this._x=u*h*p+c*d*g,this._y=c*d*p-u*h*g,this._z=c*h*g-u*d*p,this._w=c*h*p+u*d*g;break;case"ZXY":this._x=u*h*p-c*d*g,this._y=c*d*p+u*h*g,this._z=c*h*g+u*d*p,this._w=c*h*p-u*d*g;break;case"ZYX":this._x=u*h*p-c*d*g,this._y=c*d*p+u*h*g,this._z=c*h*g-u*d*p,this._w=c*h*p+u*d*g;break;case"YZX":this._x=u*h*p+c*d*g,this._y=c*d*p+u*h*g,this._z=c*h*g-u*d*p,this._w=c*h*p-u*d*g;break;case"XZY":this._x=u*h*p-c*d*g,this._y=c*d*p-u*h*g,this._z=c*h*g+u*d*p,this._w=c*h*p+u*d*g;break;default:Ot("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],p=e[10],u=n+o+p;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>p){let d=2*Math.sqrt(1+n-o-p);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>p){let d=2*Math.sqrt(1+o-n-p);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+p-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},rh=class rh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),p=2*(r*n-a*e);return this.x=e+l*c+a*p-o*h,this.y=n+l*h+o*c-r*p,this.z=s+l*p+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Yl.copy(this).projectOnVector(t),this.sub(Yl)}reflect(t){return this.sub(Yl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};rh.prototype.isVector3=!0;var O=rh,Yl=new O,Zh=new Re,ah=class ah{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],p=n[7],u=n[2],d=n[5],g=n[8],_=s[0],m=s[3],f=s[6],v=s[1],S=s[4],y=s[7],E=s[2],w=s[5],x=s[8];return r[0]=a*_+o*v+l*E,r[3]=a*m+o*S+l*w,r[6]=a*f+o*y+l*x,r[1]=c*_+h*v+p*E,r[4]=c*m+h*S+p*w,r[7]=c*f+h*y+p*x,r[2]=u*_+d*v+g*E,r[5]=u*m+d*S+g*w,r[8]=u*f+d*y+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=h*a-o*c,u=o*l-h*r,d=c*r-a*l,g=e*p+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=p*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return In("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($l.makeScale(t,e)),this}rotate(t){return In("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($l.makeRotation(-t)),this}translate(t,e){return In("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($l.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ah.prototype.isMatrix3=!0;var Gt=ah,$l=new Gt,Jh=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kh=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jf(){let i={enabled:!0,workingColorSpace:Zi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ue&&(s.r=di(s.r),s.g=di(s.g),s.b=di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ue&&(s.r=As(s.r),s.g=As(s.g),s.b=As(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xi?_r:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zi]:{primaries:t,whitePoint:n,transfer:_r,toXYZ:Jh,fromXYZ:Kh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:Jh,fromXYZ:Kh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}}),i}var re=jf();function di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function As(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ds,Qa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ds===void 0&&(ds=Is("canvas")),ds.width=t.width,ds.height=t.height;let s=ds.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ds}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Is("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=di(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(di(e[n]/255)*255):e[n]=di(e[n]);return{data:e,width:t.width,height:t.height}}else return Ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Qf=0,Ds=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=Xs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Zl(s[a].image)):r.push(Zl(s[a]))}else r=Zl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Zl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ot("Texture: Unable to serialize Texture."),{})}var tp=0,Jl=new O,rn=class i extends jn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Jn,s=Jn,r=Xe,a=is,o=Nn,l=mn,c=i.DEFAULT_ANISOTROPY,h=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Xs(),this.name="",this.source=new Ds(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jl).x}get height(){return this.source.getSize(Jl).y}get depth(){return this.source.getSize(Jl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ot(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cs:t.x=t.x-Math.floor(t.x);break;case Jn:t.x=t.x<0?0:1;break;case Ka:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cs:t.y=t.y-Math.floor(t.y);break;case Jn:t.y=t.y<0?0:1;break;case Ka:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=kc;rn.DEFAULT_ANISOTROPY=1;var oh=class oh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ee(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],p=l[8],u=l[1],d=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(p-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,y=(d+1)/2,E=(f+1)/2,w=(h+u)/4,x=(p+_)/4,T=(g+m)/4;return S>y&&S>E?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=w/n,r=x/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=T/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=T/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(p-_)*(p-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(p-_)/v,this.z=(u-h)/v,this.w=Math.acos((c+d+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};oh.prototype.isVector4=!0;var oe=oh,to=class extends jn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new rn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Xe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ds(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},je=class extends to{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},yr=class extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Te,this.minFilter=Te,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var eo=class extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Te,this.minFilter=Te,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var vo=class vo{constructor(t,e,n,s,r,a,o,l,c,h,p,u,d,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,p,u,d,g,_,m)}set(t,e,n,s,r,a,o,l,c,h,p,u,d,g,_,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=p,f[14]=u,f[3]=d,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/fs.setFromMatrixColumn(t,0).length(),r=1/fs.setFromMatrixColumn(t,1).length(),a=1/fs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*p,g=o*h,_=o*p;e[0]=l*h,e[4]=-l*p,e[8]=c,e[1]=d+g*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*p,g=c*h,_=c*p;e[0]=u+_*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*p,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*p,g=c*h,_=c*p;e[0]=u-_*o,e[4]=-a*p,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*p,g=o*h,_=o*p;e[0]=l*h,e[4]=g*c-d,e[8]=u*c+_,e[1]=l*p,e[5]=_*c+u,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-u*p,e[8]=g*p+d,e[1]=p,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*p+g,e[10]=u-_*p}else if(t.order==="XZY"){let u=a*l,d=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-p,e[8]=c*h,e[1]=u*p+_,e[5]=a*h,e[9]=d*p-g,e[2]=g*p-d,e[6]=o*h,e[10]=_*p+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ep,t,np)}lookAt(t,e,n){let s=this.elements;return yn.subVectors(t,e),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Ti.crossVectors(n,yn),Ti.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Ti.crossVectors(n,yn)),Ti.normalize(),pa.crossVectors(yn,Ti),s[0]=Ti.x,s[4]=pa.x,s[8]=yn.x,s[1]=Ti.y,s[5]=pa.y,s[9]=yn.y,s[2]=Ti.z,s[6]=pa.z,s[10]=yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],p=n[5],u=n[9],d=n[13],g=n[2],_=n[6],m=n[10],f=n[14],v=n[3],S=n[7],y=n[11],E=n[15],w=s[0],x=s[4],T=s[8],C=s[12],R=s[1],U=s[5],F=s[9],D=s[13],B=s[2],G=s[6],Y=s[10],V=s[14],K=s[3],X=s[7],Q=s[11],_t=s[15];return r[0]=a*w+o*R+l*B+c*K,r[4]=a*x+o*U+l*G+c*X,r[8]=a*T+o*F+l*Y+c*Q,r[12]=a*C+o*D+l*V+c*_t,r[1]=h*w+p*R+u*B+d*K,r[5]=h*x+p*U+u*G+d*X,r[9]=h*T+p*F+u*Y+d*Q,r[13]=h*C+p*D+u*V+d*_t,r[2]=g*w+_*R+m*B+f*K,r[6]=g*x+_*U+m*G+f*X,r[10]=g*T+_*F+m*Y+f*Q,r[14]=g*C+_*D+m*V+f*_t,r[3]=v*w+S*R+y*B+E*K,r[7]=v*x+S*U+y*G+E*X,r[11]=v*T+S*F+y*Y+E*Q,r[15]=v*C+S*D+y*V+E*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],p=t[6],u=t[10],d=t[14],g=t[3],_=t[7],m=t[11],f=t[15],v=l*d-c*u,S=o*d-c*p,y=o*u-l*p,E=a*d-c*h,w=a*u-l*h,x=a*p-o*h;return e*(_*v-m*S+f*y)-n*(g*v-m*E+f*w)+s*(g*S-_*E+f*x)-r*(g*y-_*w+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=t[9],u=t[10],d=t[11],g=t[12],_=t[13],m=t[14],f=t[15],v=e*o-n*a,S=e*l-s*a,y=e*c-r*a,E=n*l-s*o,w=n*c-r*o,x=s*c-r*l,T=h*_-p*g,C=h*m-u*g,R=h*f-d*g,U=p*m-u*_,F=p*f-d*_,D=u*f-d*m,B=v*D-S*F+y*U+E*R-w*C+x*T;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/B;return t[0]=(o*D-l*F+c*U)*G,t[1]=(s*F-n*D-r*U)*G,t[2]=(_*x-m*w+f*E)*G,t[3]=(u*w-p*x-d*E)*G,t[4]=(l*R-a*D-c*C)*G,t[5]=(e*D-s*R+r*C)*G,t[6]=(m*y-g*x-f*S)*G,t[7]=(h*x-u*y+d*S)*G,t[8]=(a*F-o*R+c*T)*G,t[9]=(n*R-e*F-r*T)*G,t[10]=(g*w-_*y+f*v)*G,t[11]=(p*y-h*w-d*v)*G,t[12]=(o*C-a*U-l*T)*G,t[13]=(e*U-n*C+s*T)*G,t[14]=(_*S-g*E-m*v)*G,t[15]=(h*E-p*S+u*v)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,p=o+o,u=r*c,d=r*h,g=r*p,_=a*h,m=a*p,f=o*p,v=l*c,S=l*h,y=l*p,E=n.x,w=n.y,x=n.z;return s[0]=(1-(_+f))*E,s[1]=(d+y)*E,s[2]=(g-S)*E,s[3]=0,s[4]=(d-y)*w,s[5]=(1-(u+f))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(g+S)*x,s[9]=(m-v)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=fs.set(s[0],s[1],s[2]).length(),o=fs.set(s[4],s[5],s[6]).length(),l=fs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Bn.copy(this);let c=1/a,h=1/o,p=1/l;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=p,Bn.elements[9]*=p,Bn.elements[10]*=p,e.setFromRotationMatrix(Bn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Pn,l=!1){let c=this.elements,h=2*r/(e-t),p=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===Pn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Ps)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Pn,l=!1){let c=this.elements,h=2/(e-t),p=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===Pn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Ps)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};vo.prototype.isMatrix4=!0;var qt=vo,fs=new O,Bn=new qt,ep=new O(0,0,0),np=new O(1,1,1),Ti=new O,pa=new O,yn=new O,jh=new qt,Qh=new Re,Qe=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],p=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ee(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return jh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qh.setFromEuler(this),this.setFromQuaternion(Qh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qe.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ip=0,tu=new O,ps=new Re,oi=new qt,ma=new O,cr=new O,sp=new O,rp=new Re,eu=new O(1,0,0),nu=new O(0,1,0),iu=new O(0,0,1),su={type:"added"},ap={type:"removed"},ms={type:"childadded",child:null},Kl={type:"childremoved",child:null},jl=!0,Ql=!0,qe=class i extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=Xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new Qe,n=new Re,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qt},normalMatrix:{value:new Gt}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=jl,this.matrixWorldAutoUpdate=Ql,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.multiply(ps),this}rotateOnWorldAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.premultiply(ps),this}rotateX(t){return this.rotateOnAxis(eu,t)}rotateY(t){return this.rotateOnAxis(nu,t)}rotateZ(t){return this.rotateOnAxis(iu,t)}translateOnAxis(t,e){return tu.copy(t).applyQuaternion(this.quaternion),this.position.add(tu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(eu,t)}translateY(t){return this.translateOnAxis(nu,t)}translateZ(t){return this.translateOnAxis(iu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ma.copy(t):ma.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(cr,ma,this.up):oi.lookAt(ma,cr,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),ps.setFromRotationMatrix(oi),this.quaternion.premultiply(ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(su),ms.child=t,this.dispatchEvent(ms),ms.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ap),Kl.child=t,this.dispatchEvent(Kl),Kl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(su),ms.child=t,this.dispatchEvent(ms),ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,t,sp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,rp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),p=a(t.shapes),u=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return In('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),jl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){In('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),jl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return In('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ql}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){In('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ql=t}};qe.DEFAULT_UP=new O(0,1,0);var De=class extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},op={type:"move"},Ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new De,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new De,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new De,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=h.position.distanceTo(p.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(op)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new De;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},dd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},Wi={h:0,s:0,l:0};function tc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=re.workingColorSpace){if(t=Zf(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=tc(a,r,t+1/3),this.g=tc(a,r,t),this.b=tc(a,r,t-1/3)}return re.colorSpaceToWorking(this,s),this}setStyle(t,e=Ke){function n(r){r!==void 0&&parseFloat(r)<1&&Ot("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ot("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ot("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){let n=dd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ot("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=di(t.r),this.g=di(t.g),this.b=di(t.b),this}copyLinearToSRGB(t){return this.r=As(t.r),this.g=As(t.g),this.b=As(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return re.workingToColorSpace(sn.copy(this),t),Math.round(ee(sn.r*255,0,255))*65536+Math.round(ee(sn.g*255,0,255))*256+Math.round(ee(sn.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(sn.copy(this),e);let n=sn.r,s=sn.g,r=sn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=Ke){re.workingToColorSpace(sn.copy(this),t);let e=sn.r,n=sn.g,s=sn.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(kn),this.setHSL(kn.h+t,kn.s+e,kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(kn),t.getHSL(Wi),kn.s===0&&(kn.h=Wi.h),Wi.s===0&&(Wi.h=kn.h);let n=ql(kn.h,Wi.h,e),s=ql(kn.s,Wi.s,e),r=ql(kn.l,Wi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new It;It.NAMES=dd;var Sr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new It(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Qn=class extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qe,this.environmentIntensity=1,this.environmentRotation=new Qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},zn=new O,li=new O,ec=new O,ci=new O,gs=new O,xs=new O,ru=new O,nc=new O,ic=new O,sc=new O,rc=new oe,ac=new oe,oc=new oe,br=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),zn.subVectors(t,e),s.cross(zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){zn.subVectors(s,e),li.subVectors(n,e),ec.subVectors(t,e);let a=zn.dot(zn),o=zn.dot(li),l=zn.dot(ec),c=li.dot(li),h=li.dot(ec),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let u=1/p,d=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ci.x),l.addScaledVector(a,ci.y),l.addScaledVector(o,ci.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return rc.setScalar(0),ac.setScalar(0),oc.setScalar(0),rc.fromBufferAttribute(t,e),ac.fromBufferAttribute(t,n),oc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(rc,r.x),a.addScaledVector(ac,r.y),a.addScaledVector(oc,r.z),a}static isFrontFacing(t,e,n,s){return zn.subVectors(n,e),li.subVectors(t,e),zn.cross(li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),zn.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;gs.subVectors(s,n),xs.subVectors(r,n),nc.subVectors(t,n);let l=gs.dot(nc),c=xs.dot(nc);if(l<=0&&c<=0)return e.copy(n);ic.subVectors(t,s);let h=gs.dot(ic),p=xs.dot(ic);if(h>=0&&p<=h)return e.copy(s);let u=l*p-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(gs,a);sc.subVectors(t,r);let d=gs.dot(sc),g=xs.dot(sc);if(g>=0&&d<=g)return e.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(xs,o);let m=h*g-d*p;if(m<=0&&p-h>=0&&d-g>=0)return ru.subVectors(r,s),o=(p-h)/(p-h+(d-g)),e.copy(s).addScaledVector(ru,o);let f=1/(m+_+u);return a=_*f,o=u*f,e.copy(n).addScaledVector(gs,a).addScaledVector(xs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Gn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Hn):Hn.fromBufferAttribute(r,a),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ga.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ga.copy(n.boundingBox)),ga.applyMatrix4(t.matrixWorld),this.union(ga)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(hr),xa.subVectors(this.max,hr),_s.subVectors(t.a,hr),vs.subVectors(t.b,hr),ys.subVectors(t.c,hr),!lc(lp,_s,vs,ys,xa)))return!1;Ei.subVectors(vs,_s),Ai.subVectors(ys,vs),Xi.subVectors(_s,ys);let e=[0,-Ei.z,Ei.y,0,-Ai.z,Ai.y,0,-Xi.z,Xi.y,Ei.z,0,-Ei.x,Ai.z,0,-Ai.x,Xi.z,0,-Xi.x,-Ei.y,Ei.x,0,-Ai.y,Ai.x,0,-Xi.y,Xi.x,0];return lc(e,_s,vs,ys,xa)?(_a.crossVectors(Ei,Ai),e=[_a.x,_a.y,_a.z],lc(e,_s,vs,ys,xa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},hi=[new O,new O,new O,new O,new O,new O,new O,new O],Hn=new O,ga=new Gn,_s=new O,vs=new O,ys=new O,Ei=new O,Ai=new O,Xi=new O,hr=new O,xa=new O,_a=new O,qi=new O,lp=[1,0,0,0,1,0,0,0,1];function lc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){qi.fromArray(i,r);let o=s.x*Math.abs(qi.x)+s.y*Math.abs(qi.y)+s.z*Math.abs(qi.z),l=t.dot(qi),c=e.dot(qi),h=n.dot(qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Le=new O,va=new Ut,cp=0,we=class extends jn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=od,this.updateRanges=[],this.gpuType=gn,this.version=0,this._normalizationScale=t!==void 0?Qc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)va.fromBufferAttribute(this,e),va.applyMatrix3(t),this.setXY(e,va.x,va.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Kf(t,this.array)}};var wr=class extends we{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Tr=class extends we{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ce=class extends we{constructor(t,e,n){super(new Float32Array(t),e,n)}},hp=new Gn,ur=new O,cc=new O,ti=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):hp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ur.subVectors(t,this.center);let e=ur.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ur,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(cc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ur.copy(t.center).add(cc)),this.expandByPoint(ur.copy(t.center).sub(cc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},up=0,Cn=new qt,hc=new qe,Ms=new O,Mn=new Gn,dr=new Gn,$n=new O,ya=new O,Ma=new O,Ce=class i extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qf(t)?Tr:wr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,n){return Cn.makeTranslation(t,e,n),this.applyMatrix4(Cn),this}scale(t,e,n){return Cn.makeScale(t,e,n),this.applyMatrix4(Cn),this}lookAt(t){return hc.lookAt(t),hc.updateMatrix(),this.applyMatrix4(hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ce(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(ya.addVectors(this.boundingBox.min,Mn.min),Ma.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(ya),this.boundingBox.expandByPoint(Ma)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];dr.setFromBufferAttribute(o),this.morphTargetsRelative?(ya.addVectors(Mn.min,dr.min),Ma.addVectors(Mn.max,dr.max),Mn.expandByPoint(ya),Mn.expandByPoint(Ma)):(Mn.expandByPoint(dr.min),Mn.expandByPoint(dr.max))}Mn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)$n.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared($n));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)$n.fromBufferAttribute(o,c),l&&(Ms.fromBufferAttribute(t,c),$n.add(Ms)),s=Math.max(s,n.distanceToSquared($n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new we(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new O,l[C]=new O;let h=new O,p=new O,u=new O,d=new Ut,g=new Ut,_=new Ut,m=new O,f=new O;function v(C,R,U){c[C]=c[R]=c[U]=1,h.fromBufferAttribute(n,C),p.fromBufferAttribute(n,R),u.fromBufferAttribute(n,U),d.fromBufferAttribute(r,C),g.fromBufferAttribute(r,R),_.fromBufferAttribute(r,U),p.sub(h),u.sub(h),g.sub(d),_.sub(d);let F=1/(g.x*_.y-_.x*g.y);isFinite(F)&&(m.copy(p).multiplyScalar(_.y).addScaledVector(u,-g.y).multiplyScalar(F),f.copy(u).multiplyScalar(g.x).addScaledVector(p,-_.x).multiplyScalar(F),o[C].add(m),o[R].add(m),o[U].add(m),l[C].add(f),l[R].add(f),l[U].add(f))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let C=0,R=S.length;C<R;++C){let U=S[C],F=U.start,D=U.count;for(let B=F,G=Math.min(t.count,F+D);B<G;B+=3)v(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let y=new O,E=new O,w=new O,x=new O;function T(C){w.fromBufferAttribute(s,C),x.copy(w);let R=o[C];y.copy(R),y.sub(w.multiplyScalar(w.dot(R))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),E.crossVectors(x,R);let F=E.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,F)}for(let C=0,R=n.count;C<R;++C)c[C]&&T(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,p=new O;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$n.fromBufferAttribute(t,e),$n.normalize(),t.setXYZ(e,$n.x,$n.y,$n.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,p=o.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let f=0;f<h;f++)u[g++]=c[d++]}return new we(u,h,p)}if(this.index===null)return Ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,p=c.length;h<p;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,u=c.length;p<u;p++){let d=c[p];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],p=r[c];for(let u=0,d=p.length;u<d;u++)h.push(p[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var uc=new O,dp=new O,fp=new Gt,Vn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=uc.subVectors(n,e).cross(dp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(uc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||fp.getNormalMatrix(t),s=this.coplanarPoint(uc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},pp=0,fi=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Xs(),this.name="",this.type="Material",this.blending=Gs,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pc,this.blendDst=Ic,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ed,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Va,this.stencilZFail=Va,this.stencilZPass=Va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ot(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new It().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Vn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ut().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ui=new O,dc=new O,Sa=new O,ba=new O,Er=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ui.copy(this.origin).addScaledVector(this.direction,e),ui.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){dc.copy(t).add(e).multiplyScalar(.5),Sa.copy(e).sub(t).normalize(),ba.copy(this.origin).sub(dc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Sa),o=ba.dot(this.direction),l=-ba.dot(Sa),c=ba.lengthSq(),h=Math.abs(1-a*a),p,u,d,g;if(h>0)if(p=a*l-o,u=a*o-l,g=r*h,p>=0)if(u>=-g)if(u<=g){let _=1/h;p*=_,u*=_,d=p*(p+a*u+2*o)+u*(a*p+u+2*l)+c}else u=r,p=Math.max(0,-(a*u+o)),d=-p*p+u*(u+2*l)+c;else u=-r,p=Math.max(0,-(a*u+o)),d=-p*p+u*(u+2*l)+c;else u<=-g?(p=Math.max(0,-(-a*r+o)),u=p>0?-r:Math.min(Math.max(-r,-l),r),d=-p*p+u*(u+2*l)+c):u<=g?(p=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(p=Math.max(0,-(a*r+o)),u=p>0?r:Math.min(Math.max(-r,-l),r),d=-p*p+u*(u+2*l)+c);else u=a>0?-r:r,p=Math.max(0,-(a*u+o)),d=-p*p+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(dc).addScaledVector(Sa,u),d}intersectSphere(t,e){if(t.radius<0)return null;ui.subVectors(t.center,this.origin);let n=ui.dot(this.direction),s=ui.dot(ui)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-u.z)*p,l=(t.max.z-u.z)*p):(o=(t.max.z-u.z)*p,l=(t.min.z-u.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ui)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,p=t.x-a.x,u=t.y-a.y,d=t.z-a.z,g=e.x-a.x,_=e.y-a.y,m=e.z-a.z,f=n.x-a.x,v=n.y-a.y,S=n.z-a.z,y=Math.abs(l),E=Math.abs(c),w=Math.abs(h),x,T,C,R,U,F,D,B,G,Y,V,K;if(y>=E&&y>=w?(C=l,F=p,G=g,K=f,l>=0?(x=c,T=h,R=u,U=d,D=_,B=m,Y=v,V=S):(x=h,T=c,R=d,U=u,D=m,B=_,Y=S,V=v)):E>=w?(C=c,F=u,G=_,K=v,c>=0?(x=h,T=l,R=d,U=p,D=m,B=g,Y=S,V=f):(x=l,T=h,R=p,U=d,D=g,B=m,Y=f,V=S)):(C=h,F=d,G=m,K=S,h>=0?(x=l,T=c,R=p,U=u,D=g,B=_,Y=f,V=v):(x=c,T=l,R=u,U=p,D=_,B=g,Y=v,V=f)),C===0)return null;let X=x/C,Q=T/C,_t=1/C,bt=R-X*F,Kt=U-Q*F,$=D-X*G,lt=B-Q*G,St=Y-X*K,Ft=V-Q*K,vt=St*lt-Ft*$,Yt=bt*Ft-Kt*St,Pe=$*Kt-lt*bt;if(s){if(vt<0||Yt<0||Pe<0)return null}else if((vt<0||Yt<0||Pe<0)&&(vt>0||Yt>0||Pe>0))return null;let Bt=vt+Yt+Pe;if(Bt===0)return null;let de=_t*(vt*F+Yt*G+Pe*K);return(Bt>0?de<0:de>0)?null:this.at(de/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ln=class extends fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=yo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},au=new qt,Yi=new Er,wa=new ti,ou=new O,Ta=new O,Ea=new O,Aa=new O,lu=new O,cu=new O,hu=new O,Ra=new Ut,Ca=new Ut,Pa=new Ut,fc=new oe,Ia=new oe,uu=new O,La=new O,Pt=class extends qe{constructor(t=new Ce,e=new Ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ia.setScalar(0);for(let c=0,h=a.length;c<h;c++){let p=l[c];p!==0&&(fc.fromBufferAttribute(a[c],e),o?Ia.addScaledVector(fc,p):Ia.addScaledVector(fc.sub(n),p))}n.add(Ia)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(r),Yi.copy(t.ray).recast(t.near),!(wa.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(wa,ou)===null||Yi.origin.distanceToSquared(ou)>(t.far-t.near)**2))&&(au.copy(r).invert(),Yi.copy(t.ray).applyMatrix4(au),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Yi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let m=u[g],f=a[m.materialIndex],v=Math.max(m.start,d.start),S=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,E=S;y<E;y+=3){let w=o.getX(y),x=o.getX(y+1),T=o.getX(y+2);s=Da(this,f,t,n,c,h,p,w,x,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=g,f=_;m<f;m+=3){let v=o.getX(m),S=o.getX(m+1),y=o.getX(m+2);s=Da(this,a,t,n,c,h,p,v,S,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let m=u[g],f=a[m.materialIndex],v=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,E=S;y<E;y+=3){let w=y,x=y+1,T=y+2;s=Da(this,f,t,n,c,h,p,w,x,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,f=_;m<f;m+=3){let v=m,S=m+1,y=m+2;s=Da(this,a,t,n,c,h,p,v,S,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function mp(i,t,e,n,s,r,a,o){let l;if(t.side===ke?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ni,o),l===null)return null;La.copy(o),La.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(La);return c<e.near||c>e.far?null:{distance:c,point:La.clone(),object:i}}function Da(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ta),i.getVertexAttribute("position",l,Ea),i.getVertexAttribute("position",c,Aa);let h=mp(i,t,e,n,Ta,Ea,Aa,uu);if(h){let p=new O;br.getBarycoord(uu,Ta,Ea,Aa,p),s&&(i.getVertexAttribute("uv",o,Ra),i.getVertexAttribute("uv",l,Ca),i.getVertexAttribute("uv",c,Pa),h.uv=new Ut().addScaledVector(Ra,p.x).addScaledVector(Ca,p.y).addScaledVector(Pa,p.z)),r&&(i.getVertexAttribute("uv1",o,Ra),i.getVertexAttribute("uv1",l,Ca),i.getVertexAttribute("uv1",c,Pa),h.uv1=new Ut().addScaledVector(Ra,p.x).addScaledVector(Ca,p.y).addScaledVector(Pa,p.z)),a&&(i.getVertexAttribute("normal",o,lu),i.getVertexAttribute("normal",l,cu),i.getVertexAttribute("normal",c,hu),h.normal=new O().addScaledVector(lu,p.x).addScaledVector(cu,p.y).addScaledVector(hu,p.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new O,materialIndex:0};br.getNormal(Ta,Ea,Aa,u.normal),h.face=u,h.barycoord=p}return h}var fr=new oe,du=new oe,fu=new oe,pu=new oe,pr=new oe,Na=new O,pc=new ti,mu=new qt,mc=new Er,Ar=class extends Pt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=xc,this.bindMatrix=new qt,this.bindMatrixInverse=new qt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Na),this.boundingBox.expandByPoint(Na)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ti),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Na),this.boundingSphere.expandByPoint(Na)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pc.copy(this.boundingSphere),pc.applyMatrix4(s),t.ray.intersectsSphere(pc)!==!1&&(mu.copy(s).invert(),mc.copy(t.ray).applyMatrix4(mu),!(this.boundingBox!==null&&mc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,mc)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(pr.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,pr),n.x=pr.x,n.y=pr.y,n.z=pr.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new oe,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===xc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ku?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ot("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;du.fromBufferAttribute(s.attributes.skinIndex,t),fu.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(fr.copy(e),e.set(0,0,0,0)):(fr.set(e.x,e.y,e.z,1),e.set(0,0,0)),fr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=fu.getComponent(r);if(a!==0){let o=du.getComponent(r);pu.copy(fr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(pu,a)}}return e.isVector4&&(e.w=fr.w),e.applyMatrix4(this.bindMatrixInverse)}},Us=class extends qe{constructor(){super(),this.isBone=!0,this.type="Bone"}},Fs=class extends rn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Te,h=Te,p,u){super(null,a,o,l,c,h,s,r,p,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gu=new qt,gp=new qt,Rr=class i{constructor(t=[],e=[]){this.uuid=Xs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Ot("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new qt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new qt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:gp;gu.multiplyMatrices(o,e[r]),gu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Fs(e,t,t,Nn,gn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(Ot("Skeleton: No bone found with UUID:",r),a=new Us),this.bones.push(a),this.boneInverses.push(new qt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Ji=class extends we{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ss=new qt,xu=new qt,Ua=[],_u=new Gn,xp=new qt,mr=new Pt,gr=new ti,ei=class extends Pt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ji(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ss),_u.copy(t.boundingBox).applyMatrix4(Ss),this.boundingBox.union(_u)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ti),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ss),gr.copy(t.boundingSphere).applyMatrix4(Ss),this.boundingSphere.union(gr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(mr.geometry=this.geometry,mr.material=this.material,mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gr.copy(this.boundingSphere),gr.applyMatrix4(n),t.ray.intersectsSphere(gr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ss),xu.multiplyMatrices(n,Ss),mr.matrixWorld=xu,mr.raycast(t,Ua);for(let a=0,o=Ua.length;a<o;a++){let l=Ua[a];l.instanceId=r,l.object=this,e.push(l)}Ua.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ji(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fs(new Float32Array(s*this.count),s,this.count,To,gn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},$i=new ti,_p=new Ut(.5,.5),Fa=new O,Ci=class{constructor(t=new Vn,e=new Vn,n=new Vn,s=new Vn,r=new Vn,a=new Vn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],p=r[5],u=r[6],d=r[7],g=r[8],_=r[9],m=r[10],f=r[11],v=r[12],S=r[13],y=r[14],E=r[15];if(s[0].setComponents(c-a,d-h,f-g,E-v).normalize(),s[1].setComponents(c+a,d+h,f+g,E+v).normalize(),s[2].setComponents(c+o,d+p,f+_,E+S).normalize(),s[3].setComponents(c-o,d-p,f-_,E-S).normalize(),n)s[4].setComponents(l,u,m,y).normalize(),s[5].setComponents(c-l,d-u,f-m,E-y).normalize();else if(s[4].setComponents(c-l,d-u,f-m,E-y).normalize(),e===Pn)s[5].setComponents(c+l,d+u,f+m,E+y).normalize();else if(e===Ps)s[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(t){$i.center.set(0,0,0);let e=_p.distanceTo(t.center);return $i.radius=.7071067811865476+e,$i.applyMatrix4(t.matrixWorld),this.intersectsSphere($i)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Fa.x=s.normal.x>0?t.max.x:t.min.x,Fa.y=s.normal.y>0?t.max.y:t.min.y,Fa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vu=new qt,no=class i{constructor(){this.coordinateSystem=Pn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];vu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ci),n[s].setFromProjectionMatrix(vu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ci),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Cr=class extends rn{constructor(t=[],e=gi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},pi=class extends rn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var mi=class extends rn{constructor(t,e,n=Wn,s,r,a,o=Te,l=Te,c,h=Kn,p=1){if(h!==Kn&&h!==ii)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:p};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ds(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Pr=class extends mi{constructor(t,e=Wn,n=gi,s,r,a=Te,o=Te,l,c=Kn){let h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ir=class extends rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ye=class i extends Ce{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],p=[],u=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(p,2));function g(_,m,f,v,S,y,E,w,x,T,C){let R=y/x,U=E/T,F=y/2,D=E/2,B=w/2,G=x+1,Y=T+1,V=0,K=0,X=new O;for(let Q=0;Q<Y;Q++){let _t=Q*U-D;for(let bt=0;bt<G;bt++){let Kt=bt*R-F;X[_]=Kt*v,X[m]=_t*S,X[f]=B,c.push(X.x,X.y,X.z),X[_]=0,X[m]=0,X[f]=w>0?1:-1,h.push(X.x,X.y,X.z),p.push(bt/x),p.push(1-Q/T),V+=1}}for(let Q=0;Q<T;Q++)for(let _t=0;_t<x;_t++){let bt=u+_t+G*Q,Kt=u+_t+G*(Q+1),$=u+(_t+1)+G*(Q+1),lt=u+(_t+1)+G*Q;l.push(bt,Kt,lt),l.push(Kt,$,lt),K+=6}o.addGroup(d,K,C),d+=K,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ki=class i extends Ce{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,p=Math.PI/2*t,u=e,d=2*p+u,g=n*2+r,_=s+1,m=new O,f=new O;for(let v=0;v<=g;v++){let S=0,y=0,E=0,w=0;if(v<=n){let C=v/n,R=C*Math.PI/2;y=-h-t*Math.cos(R),E=t*Math.sin(R),w=-t*Math.cos(R),S=C*p}else if(v<=n+r){let C=(v-n)/r;y=-h+C*e,E=t,w=0,S=p+C*u}else{let C=(v-n-r)/n,R=C*Math.PI/2;y=h+t*Math.sin(R),E=t*Math.cos(R),w=t*Math.sin(R),S=p+u+C*p}let x=Math.max(0,Math.min(1,S/d)),T=0;v===0?T=-.5/s:v===g&&(T=.5/s);for(let C=0;C<=s;C++){let R=C/s,U=R*Math.PI*2,F=Math.sin(U),D=Math.cos(U);f.x=-E*D,f.y=y,f.z=E*F,o.push(f.x,f.y,f.z),m.set(-E*D,w,E*F),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+T,x)}if(v>0){let C=(v-1)*_;for(let R=0;R<s;R++){let U=C+R,F=C+R+1,D=v*_+R,B=v*_+R+1;a.push(U,F,D),a.push(F,B,D)}}}this.setIndex(a),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(l,3)),this.setAttribute("uv",new ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Lr=class i extends Ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new O,h=new Ut;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,u=3;p<=e;p++,u+=3){let d=n+p/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(o,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},hn=class i extends Ce{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],u=[],d=[],g=0,_=[],m=n/2,f=0;v(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ce(p,3)),this.setAttribute("normal",new ce(u,3)),this.setAttribute("uv",new ce(d,2));function v(){let y=new O,E=new O,w=0,x=(e-t)/n;for(let T=0;T<=r;T++){let C=[],R=T/r,U=R*(e-t)+t;for(let F=0;F<=s;F++){let D=F/s,B=D*l+o,G=Math.sin(B),Y=Math.cos(B);E.x=U*G,E.y=-R*n+m,E.z=U*Y,p.push(E.x,E.y,E.z),y.set(G,x,Y).normalize(),u.push(y.x,y.y,y.z),d.push(D,1-R),C.push(g++)}_.push(C)}for(let T=0;T<s;T++)for(let C=0;C<r;C++){let R=_[C][T],U=_[C+1][T],F=_[C+1][T+1],D=_[C][T+1];(t>0||C!==0)&&(h.push(R,U,D),w+=3),(e>0||C!==r-1)&&(h.push(U,F,D),w+=3)}c.addGroup(f,w,0),f+=w}function S(y){let E=g,w=new Ut,x=new O,T=0,C=y===!0?t:e,R=y===!0?1:-1;for(let F=1;F<=s;F++)p.push(0,m*R,0),u.push(0,R,0),d.push(.5,.5),g++;let U=g;for(let F=0;F<=s;F++){let B=F/s*l+o,G=Math.cos(B),Y=Math.sin(B);x.x=C*Y,x.y=m*R,x.z=C*G,p.push(x.x,x.y,x.z),u.push(0,R,0),w.x=G*.5+.5,w.y=Y*.5*R+.5,d.push(w.x,w.y),g++}for(let F=0;F<s;F++){let D=E+F,B=U+F;y===!0?h.push(B,B+1,D):h.push(B+1,B,D),T+=3}c.addGroup(f,T,y===!0?1:2),f+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var io=class i extends Ce{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ce(r,3)),this.setAttribute("normal",new ce(r.slice(),3)),this.setAttribute("uv",new ce(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let S=new O,y=new O,E=new O;for(let w=0;w<e.length;w+=3)d(e[w+0],S),d(e[w+1],y),d(e[w+2],E),l(S,y,E,v)}function l(v,S,y,E){let w=E+1,x=[];for(let T=0;T<=w;T++){x[T]=[];let C=v.clone().lerp(y,T/w),R=S.clone().lerp(y,T/w),U=w-T;for(let F=0;F<=U;F++)F===0&&T===w?x[T][F]=C:x[T][F]=C.clone().lerp(R,F/U)}for(let T=0;T<w;T++)for(let C=0;C<2*(w-T)-1;C++){let R=Math.floor(C/2);C%2===0?(u(x[T][R+1]),u(x[T+1][R]),u(x[T][R])):(u(x[T][R+1]),u(x[T+1][R+1]),u(x[T+1][R]))}}function c(v){let S=new O;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(v),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function h(){let v=new O;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let y=m(v)/2/Math.PI+.5,E=f(v)/Math.PI+.5;a.push(y,1-E)}g(),p()}function p(){for(let v=0;v<a.length;v+=6){let S=a[v+0],y=a[v+2],E=a[v+4],w=Math.max(S,y,E),x=Math.min(S,y,E);w>.9&&x<.1&&(S<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function d(v,S){let y=v*3;S.x=t[y+0],S.y=t[y+1],S.z=t[y+2]}function g(){let v=new O,S=new O,y=new O,E=new O,w=new Ut,x=new Ut,T=new Ut;for(let C=0,R=0;C<r.length;C+=9,R+=6){v.set(r[C+0],r[C+1],r[C+2]),S.set(r[C+3],r[C+4],r[C+5]),y.set(r[C+6],r[C+7],r[C+8]),w.set(a[R+0],a[R+1]),x.set(a[R+2],a[R+3]),T.set(a[R+4],a[R+5]),E.copy(v).add(S).add(y).divideScalar(3);let U=m(E);_(w,R+0,v,U),_(x,R+2,S,U),_(T,R+4,y,U)}}function _(v,S,y,E){E<0&&v.x===1&&(a[S]=v.x-1),y.x===0&&y.z===0&&(a[S]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function f(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Dr=class i extends io{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ne=class i extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,p=t/o,u=e/l,d=[],g=[],_=[],m=[];for(let f=0;f<h;f++){let v=f*u-a;for(let S=0;S<c;S++){let y=S*p-r;g.push(y,-v,0),_.push(0,0,1),m.push(S/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let v=0;v<o;v++){let S=v+c*f,y=v+c*(f+1),E=v+1+c*(f+1),w=v+1+c*f;d.push(S,y,w),d.push(y,E,w)}this.setIndex(d),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(_,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ni=class i extends Ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],p=new O,u=new O,d=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){let v=[],S=f/n,y=a+S*o,E=t*Math.cos(y),w=Math.sqrt(t*t-E*E),x=0;f===0&&a===0?x=.5/e:f===n&&l===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){let C=T/e,R=s+C*r;p.x=-w*Math.cos(R),p.y=E,p.z=w*Math.sin(R),g.push(p.x,p.y,p.z),u.copy(p).normalize(),_.push(u.x,u.y,u.z),m.push(C+x,1-S),v.push(c++)}h.push(v)}for(let f=0;f<n;f++)for(let v=0;v<e;v++){let S=h[f][v+1],y=h[f][v],E=h[f+1][v],w=h[f+1][v+1];(f!==0||a>0)&&d.push(S,y,w),(f!==n-1||l<Math.PI)&&d.push(y,E,w)}this.setIndex(d),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(_,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Os=class i extends Ce{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],p=[],u=new O,d=new O,g=new O;for(let _=0;_<=n;_++){let m=a+_/n*o;for(let f=0;f<=s;f++){let v=f/s*r;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),g.subVectors(d,u).normalize(),h.push(g.x,g.y,g.z),p.push(f/s),p.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let f=(s+1)*_+m-1,v=(s+1)*(_-1)+m-1,S=(s+1)*(_-1)+m,y=(s+1)*_+m;l.push(f,v,y),l.push(v,S,y)}this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function rs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(yu(s))s.isRenderTargetTexture?(Ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(yu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function an(i){let t={};for(let e=0;e<i.length;e++){let n=rs(i[e]);for(let s in n)t[s]=n[s]}return t}function yu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function vp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function th(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var fd={clone:rs,merge:an},yp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,un=class extends fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yp,this.fragmentShader=Mp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=vp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new It().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new oe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Gt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new qt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},so=class extends un{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ne=class extends fi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zr,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},fn=class extends ne{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ut(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new It(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new It(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new It(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ee(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return In('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){In('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Nr=class extends fi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zr,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=yo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ro=class extends fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ao=class extends fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function bs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Oa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Pi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},oo=class extends Pi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vc,endingEnd:vc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case yc:r=t,o=2*e-n;break;case Mc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case yc:a=t,l=2*n-e;break;case Mc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,f=-u*m+2*u*_-u*g,v=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*g+1,S=(-1-d)*m+(1.5+d)*_+.5*g,y=d*m-d*_;for(let E=0;E!==o;++E)r[E]=f*a[h+E]+v*a[c+E]+S*a[l+E]+y*a[p+E];return r}},lo=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),p=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*p+a[l+u]*h;return r}},co=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ho=class extends Pi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let g=(n-e)/(s-e),_=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*g;return r}let u=o*2,d=t-1;for(let g=0;g!==o;++g){let _=a[c+g],m=a[l+g],f=d*u+g*2,v=p[f],S=p[f+1],y=t*u+g*2,E=h[y],w=h[y+1],x=bp(n,e,v,E,s);r[g]=pd(x,_,S,w,m)}return r}};function pd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Sp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function bp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=pd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Sp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Sn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=bs(e,this.TimeBufferType),this.values=bs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:bs(t.times,Array),values:bs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Oa(t.settings)&&(n.settings={inTangents:bs(t.settings.inTangents,Array),outTangents:bs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new co(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ho(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case xr:e=this.InterpolantFactoryMethodDiscrete;break;case ja:e=this.InterpolantFactoryMethodLinear;break;case Ha:e=this.InterpolantFactoryMethodSmooth;break;case _c:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ot("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xr;case this.InterpolantFactoryMethodLinear:return ja;case this.InterpolantFactoryMethodSmooth:return Ha;case this.InterpolantFactoryMethodBezier:return _c}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Oa(this.settings)&&(Mu(this.settings.inTangents,t),Mu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Oa(this.settings)&&(Su(this.settings.inTangents,t),Su(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ht("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ht("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&$f(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ht("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ha,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*n,u=p-n,d=p+n;for(let g=0;g!==n;++g){let _=e[p+g];if(_!==e[u+g]||_!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[p+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Oa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Mu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Su(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=ja;var Ii=class extends Sn{constructor(t,e,n){super(t,e,n)}};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=xr;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var uo=class extends Sn{constructor(t,e,n,s){super(t,e,n,s)}};uo.prototype.ValueTypeName="color";var fo=class extends Sn{constructor(t,e,n,s){super(t,e,n,s)}};fo.prototype.ValueTypeName="number";var po=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Re.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ur=class extends Sn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new po(this.times,this.values,this.getValueSize(),t)}};Ur.prototype.ValueTypeName="quaternion";Ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends Sn{constructor(t,e,n){super(t,e,n)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=xr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var mo=class extends Sn{constructor(t,e,n,s){super(t,e,n,s)}};mo.prototype.ValueTypeName="vector";var Ga={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(bu(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!bu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function bu(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var go=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=c.length;p<u;p+=2){let d=c[p],g=c[p+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},md=new go,Bs=class{constructor(t){this.manager=t!==void 0?t:md,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Bs.DEFAULT_MATERIAL_NAME="__DEFAULT";var ws=new WeakMap,xo=class extends Bs{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ga.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let p=ws.get(a);p===void 0&&(p=[],ws.set(a,p)),p.push({onLoad:e,onError:s})}return a}let o=Is("img");function l(){h(),e&&e(this);let p=ws.get(this)||[];for(let u=0;u<p.length;u++){let d=p[u];d.onLoad&&d.onLoad(this)}ws.delete(this),r.manager.itemEnd(t)}function c(p){h(),s&&s(p),Ga.remove(`image:${t}`);let u=ws.get(this)||[];for(let d=0;d<u.length;d++){let g=u[d];g.onError&&g.onError(p)}ws.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ga.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Fr=class extends Bs{constructor(t){super(t)}load(t,e,n,s){let r=new rn,a=new xo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},ks=class extends qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var gc=new qt,wu=new O,Tu=new O,zs=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.mapType=mn,this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ci,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;wu.setFromMatrixPosition(t.matrixWorld),e.position.copy(wu),Tu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Tu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){gc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(gc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ps||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(gc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ba=new O,ka=new Re,Zn=new O,Or=class extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ba,ka,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,ka,Zn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ba,ka,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,ka,Zn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ri=new O,Eu=new Ut,Au=new Ut,Be=class extends Or{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vr*2*Math.atan(Math.tan(Xl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z)}getViewSize(t,e){return this.getViewBounds(t,Eu,Au),e.subVectors(Au,Eu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Xl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Sc=class extends zs{constructor(){super(new Be(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=vr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Br=class extends ks{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Sc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},bc=class extends zs{constructor(){super(new Be(90,1,.5,500)),this.isPointLightShadow=!0}},ji=class extends ks{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new bc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Qi=class extends Or{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},wc=class extends zs{constructor(){super(new Qi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Di=class extends ks{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new wc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var kr=class extends Ce{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ts=-90,Es=1,Hs=class extends qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Be(Ts,Es,t,e);s.layers=this.layers,this.add(s);let r=new Be(Ts,Es,t,e);r.layers=this.layers,this.add(r);let a=new Be(Ts,Es,t,e);a.layers=this.layers,this.add(a);let o=new Be(Ts,Es,t,e);o.layers=this.layers,this.add(o);let l=new Be(Ts,Es,t,e);l.layers=this.layers,this.add(l);let c=new Be(Ts,Es,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ps)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,p=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,u,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},_o=class extends Be{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var eh="\\[\\]\\.:\\/",wp=new RegExp("["+eh+"]","g"),nh="[^"+eh+"]",Tp="[^"+eh.replace("\\.","")+"]",Ep=/((?:WC+[\/:])*)/.source.replace("WC",nh),Ap=/(WCOD+)?/.source.replace("WCOD",Tp),Rp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nh),Cp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nh),Pp=new RegExp("^"+Ep+Ap+Rp+Cp+"$"),Ip=["material","materials","bones","map"],za=["__proto__","constructor","prototype"],Tc=class{constructor(t,e,n){let s=n||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(wp,"")}static parseTrackName(t){let e=Pp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ip.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(za.includes(n)||za.includes(e.objectIndex)||za.includes(s)||za.includes(r)){Ht("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ht("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ht("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=Tc;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var av=new Float32Array(1);var lh=class lh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};lh.prototype.isMatrix2=!0;var Ec=lh;function ih(i,t,e,n){let s=Lp(n);switch(e){case Xc:return i*t;case To:return i*t/s.components*s.byteLength;case Eo:return i*t/s.components*s.byteLength;case Fi:return i*t*2/s.components*s.byteLength;case Ao:return i*t*2/s.components*s.byteLength;case qc:return i*t*3/s.components*s.byteLength;case Nn:return i*t*4/s.components*s.byteLength;case Ro:return i*t*4/s.components*s.byteLength;case Gr:case Wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xr:case qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Po:case Lo:return Math.max(i,16)*Math.max(t,8)/4;case Co:case Io:return Math.max(i,8)*Math.max(t,8)/2;case Do:case No:case Fo:case Oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Uo:case Yr:case Bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ho:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Go:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Wo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Xo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case qo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Yo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case $o:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Jo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ko:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case jo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Qo:case tl:case el:return Math.ceil(i/4)*Math.ceil(t/4)*16;case nl:case il:return Math.ceil(i/4)*Math.ceil(t/4)*8;case $r:case sl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Lp(i){switch(i){case mn:case Hc:return{byteLength:1,components:1};case Ws:case Vc:case bn:return{byteLength:2,components:1};case bo:case wo:return{byteLength:2,components:4};case Wn:case So:case gn:return{byteLength:4,components:1};case Gc:case Wc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Od(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Np(i){let t=new WeakMap;function e(l,c){let h=l.array,p=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,p),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let p=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,p);else{u.sort(s);let d=0;for(let g=1;g<u.length;g++){let _=u[d],m=u[g];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++d,u[d]=m)}u.length=d+1;for(let g=0,_=u.length;g<_;g++){let m=u[g];i.bufferSubData(h,m.start*p.BYTES_PER_ELEMENT,p,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Up=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fp=`#ifdef USE_ALPHAHASH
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
#endif`,Op=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hp=`#ifdef USE_AOMAP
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
#endif`,Vp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gp=`#ifdef USE_BATCHING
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
#endif`,Wp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$p=`#ifdef USE_IRIDESCENCE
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
#endif`,Zp=`#ifdef USE_BUMPMAP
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
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sm=`#define PI 3.141592653589793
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
} // validated`,rm=`vec3 transformedNormal = objectNormal;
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
#endif`,am=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hm="gl_FragColor = linearToOutputTexel( gl_FragColor );",um=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dm=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gm=`#ifdef USE_ENVMAP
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
#endif`,xm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_m=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ym=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mm=`#ifdef USE_GRADIENTMAP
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
}`,Sm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Em=`#ifdef USE_ANISOTROPY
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
#endif`,Am=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Im=`PhysicalMaterial material;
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
#endif`,Lm=`uniform sampler2D dfgLUT;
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
}`,Dm=`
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
#endif`,Nm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Um=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,km=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wm=`#if defined( USE_POINTS_UV )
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
#endif`,Xm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ym=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$m=`#if defined( USE_MORPHCOLORS )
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
#endif`,Zm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jm=`#ifdef USE_MORPHTARGETS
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
#endif`,Km=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ng=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ig=`#ifdef USE_NORMALMAP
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
#endif`,sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ag=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,og=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ug=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_g=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vg=`float getShadowMask() {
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
}`,yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mg=`#ifdef USE_SKINNING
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
#endif`,Sg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bg=`#ifdef USE_SKINNING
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
#endif`,wg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Eg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ag=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rg=`#ifdef USE_TRANSMISSION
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
#endif`,Cg=`#ifdef USE_TRANSMISSION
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ng=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ug=`uniform sampler2D t2D;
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Og=`uniform float backgroundBlurriness;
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
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`#include <common>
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
}`,Hg=`#if DEPTH_PACKING == 3200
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
}`,Vg=`#define DISTANCE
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
}`,Gg=`#define DISTANCE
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
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`uniform float scale;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,$g=`#include <common>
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
}`,Zg=`uniform vec3 diffuse;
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
}`,Jg=`#define LAMBERT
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
}`,Kg=`#define LAMBERT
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
}`,jg=`#define MATCAP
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
}`,Qg=`#define MATCAP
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
}`,t0=`#define NORMAL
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
}`,e0=`#define NORMAL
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
}`,n0=`#define PHONG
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
}`,i0=`#define PHONG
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
}`,s0=`#define STANDARD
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
}`,r0=`#define STANDARD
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
}`,a0=`#define TOON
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
}`,o0=`#define TOON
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
}`,l0=`uniform float size;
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
}`,c0=`uniform vec3 diffuse;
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
}`,h0=`#include <common>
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
}`,u0=`uniform vec3 color;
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
}`,d0=`uniform float rotation;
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
}`,f0=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Up,alphahash_pars_fragment:Fp,alphamap_fragment:Op,alphamap_pars_fragment:Bp,alphatest_fragment:kp,alphatest_pars_fragment:zp,aomap_fragment:Hp,aomap_pars_fragment:Vp,batching_pars_vertex:Gp,batching_vertex:Wp,begin_vertex:Xp,beginnormal_vertex:qp,bsdfs:Yp,iridescence_fragment:$p,bumpmap_pars_fragment:Zp,clipping_planes_fragment:Jp,clipping_planes_pars_fragment:Kp,clipping_planes_pars_vertex:jp,clipping_planes_vertex:Qp,color_fragment:tm,color_pars_fragment:em,color_pars_vertex:nm,color_vertex:im,common:sm,defaultnormal_vertex:rm,displacementmap_pars_vertex:am,displacementmap_vertex:om,emissivemap_fragment:lm,emissivemap_pars_fragment:cm,colorspace_fragment:hm,colorspace_pars_fragment:um,envmap_fragment:dm,envmap_common_pars_fragment:fm,envmap_pars_fragment:pm,envmap_pars_vertex:mm,envmap_physical_pars_fragment:Em,envmap_vertex:gm,fog_vertex:xm,fog_pars_vertex:_m,fog_fragment:vm,fog_pars_fragment:ym,gradientmap_pars_fragment:Mm,lightmap_pars_fragment:Sm,lights_lambert_fragment:bm,lights_lambert_pars_fragment:wm,lights_pars_begin:Tm,lights_toon_fragment:Am,lights_toon_pars_fragment:Rm,lights_phong_fragment:Cm,lights_phong_pars_fragment:Pm,lights_physical_fragment:Im,lights_physical_pars_fragment:Lm,lights_fragment_begin:Dm,lights_fragment_maps:Nm,lights_fragment_end:Um,lightprobes_pars_fragment:Fm,logdepthbuf_fragment:Om,logdepthbuf_pars_fragment:Bm,logdepthbuf_pars_vertex:km,logdepthbuf_vertex:zm,map_fragment:Hm,map_pars_fragment:Vm,map_particle_fragment:Gm,map_particle_pars_fragment:Wm,metalnessmap_fragment:Xm,metalnessmap_pars_fragment:qm,morphinstance_vertex:Ym,morphcolor_vertex:$m,morphnormal_vertex:Zm,morphtarget_pars_vertex:Jm,morphtarget_vertex:Km,normal_fragment_begin:jm,normal_fragment_maps:Qm,normal_pars_fragment:tg,normal_pars_vertex:eg,normal_vertex:ng,normalmap_pars_fragment:ig,clearcoat_normal_fragment_begin:sg,clearcoat_normal_fragment_maps:rg,clearcoat_pars_fragment:ag,iridescence_pars_fragment:og,opaque_fragment:lg,packing:cg,premultiplied_alpha_fragment:hg,project_vertex:ug,dithering_fragment:dg,dithering_pars_fragment:fg,roughnessmap_fragment:pg,roughnessmap_pars_fragment:mg,shadowmap_pars_fragment:gg,shadowmap_pars_vertex:xg,shadowmap_vertex:_g,shadowmask_pars_fragment:vg,skinbase_vertex:yg,skinning_pars_vertex:Mg,skinning_vertex:Sg,skinnormal_vertex:bg,specularmap_fragment:wg,specularmap_pars_fragment:Tg,tonemapping_fragment:Eg,tonemapping_pars_fragment:Ag,transmission_fragment:Rg,transmission_pars_fragment:Cg,uv_pars_fragment:Pg,uv_pars_vertex:Ig,uv_vertex:Lg,worldpos_vertex:Dg,background_vert:Ng,background_frag:Ug,backgroundCube_vert:Fg,backgroundCube_frag:Og,cube_vert:Bg,cube_frag:kg,depth_vert:zg,depth_frag:Hg,distance_vert:Vg,distance_frag:Gg,equirect_vert:Wg,equirect_frag:Xg,linedashed_vert:qg,linedashed_frag:Yg,meshbasic_vert:$g,meshbasic_frag:Zg,meshlambert_vert:Jg,meshlambert_frag:Kg,meshmatcap_vert:jg,meshmatcap_frag:Qg,meshnormal_vert:t0,meshnormal_frag:e0,meshphong_vert:n0,meshphong_frag:i0,meshphysical_vert:s0,meshphysical_frag:r0,meshtoon_vert:a0,meshtoon_frag:o0,points_vert:l0,points_frag:c0,shadow_vert:h0,shadow_frag:u0,sprite_vert:d0,sprite_frag:f0},jr=class extends je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Cr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ye(5,5,5),r=new un({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:es});r.uniforms.tEquirect.value=e;let a=new Pt(s,r),o=e.minFilter;return e.minFilter===is&&(e.minFilter=Xe),new Hs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ll=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Hs(1,10,null),this._boxMesh=new Pt(new Ye(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===gi||t.mapping===Ui?(this._cubemapMaterial===null&&(this._cubemapMaterial=xd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function cl(i,t,e){return new jr(i,{minFilter:is,generateMipmaps:t,type:bn,colorSpace:Zi,depthBuffer:e})}function $s(i,t,e){return new un({name:i,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:e,side:ke,blending:es,depthTest:!1,depthWrite:!1})}function gd(i){return $s(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xd(i){return $s(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var p0=256,_d=256,m0=512,uh=class{constructor(t){this._cubeMapGenerator=new ll(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(rl(6/r),16),p0),o=Math.min(2*a,_d),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=cl(a,!1,!1),n.texture.minFilter=Xe);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=g0());let u=this._blurMaterial.uniforms;return u.envMap.value=p.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(p.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===gi||t.mapping===Ui?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(rl(s),_d),m0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=cl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function g0(){return $s("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var xt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},ri={basic:{uniforms:an([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:an([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new It(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:an([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:an([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:an([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new It(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:an([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:an([xt.points,xt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:an([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:an([xt.common,xt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:an([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:an([xt.sprite,xt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:an([xt.common,xt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:an([xt.lights,xt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};ri.physical={uniforms:an([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var al={r:0,b:0,g:0},x0=new qt,Bd=new Gt;Bd.set(-1,0,0,0,1,0,0,0,1);function _0(i,t,e,n,s,r){let a=new It(0),o=s===!0?0:1,l,c,h=null,p=0,u=null,d=new WeakMap,g=null;function _(E){let w=E.isScene===!0?E.background:null;if(w&&w.isTexture){let x=w.mapping;(x===gi||x===Ui||x===Hr||x===Vr)&&E.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(E):w=t.get(w)}return w}function m(E){let w=E.background,x=d.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(E,x));let T=E.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==T){let C=w.image;if(!(C&&(w.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;g===null&&(g=new uh(i)),x.renderTarget=g.fromTexture(w,T,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=T}return x.renderTarget.texture}function f(E){let w=!1,x=_(E);x===null?S(a,o):x&&x.isColor&&(S(x,1),w=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(E,w){let x=_(w);x&&x.isCubeTexture?(c===void 0&&(c=new Pt(new Ye(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:rs(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(x0.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Bd),c.material.toneMapped=re.getTransfer(x.colorSpace)!==ue,(h!==x||p!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,p=x.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Pt(new Ne(2,2),new un({name:"BackgroundMaterial",uniforms:rs(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=re.getTransfer(x.colorSpace)!==ue,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||p!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,p=x.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function S(E,w){E.getRGB(al,th(i)),e.buffers.color.setClear(al.r,al.g,al.b,w,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(E,w=1){a.set(E),o=w,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,S(a,o)},render:f,addToRenderList:v,dispose:y}}function v0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(U,F,D,B,G){let Y=!1,V=p(U,B,D,F);r!==V&&(r=V,c(r.object)),Y=d(U,B,D,G),Y&&g(U,B,D,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,y(U,F,D,B),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function p(U,F,D,B){let G=B.wireframe===!0,Y=n[F.id];Y===void 0&&(Y={},n[F.id]=Y);let V=U.isInstancedMesh===!0?U.id:0,K=Y[V];K===void 0&&(K={},Y[V]=K);let X=K[D.id];X===void 0&&(X={},K[D.id]=X);let Q=X[G];return Q===void 0&&(Q=u(l()),X[G]=Q),Q}function u(U){let F=[],D=[],B=[];for(let G=0;G<e;G++)F[G]=0,D[G]=0,B[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:D,attributeDivisors:B,object:U,attributes:{},index:null}}function d(U,F,D,B){let G=r.attributes,Y=F.attributes,V=0,K=D.getAttributes();for(let X in K)if(K[X].location>=0){let _t=G[X],bt=Y[X];if(bt===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(bt=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(bt=U.instanceColor)),_t===void 0||_t.attribute!==bt||bt&&_t.data!==bt.data)return!0;V++}return r.attributesNum!==V||r.index!==B}function g(U,F,D,B){let G={},Y=F.attributes,V=0,K=D.getAttributes();for(let X in K)if(K[X].location>=0){let _t=Y[X];_t===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(_t=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(_t=U.instanceColor));let bt={};bt.attribute=_t,_t&&_t.data&&(bt.data=_t.data),G[X]=bt,V++}r.attributes=G,r.attributesNum=V,r.index=B}function _(){let U=r.newAttributes;for(let F=0,D=U.length;F<D;F++)U[F]=0}function m(U){f(U,0)}function f(U,F){let D=r.newAttributes,B=r.enabledAttributes,G=r.attributeDivisors;D[U]=1,B[U]===0&&(i.enableVertexAttribArray(U),B[U]=1),G[U]!==F&&(i.vertexAttribDivisor(U,F),G[U]=F)}function v(){let U=r.newAttributes,F=r.enabledAttributes;for(let D=0,B=F.length;D<B;D++)F[D]!==U[D]&&(i.disableVertexAttribArray(D),F[D]=0)}function S(U,F,D,B,G,Y,V){V===!0?i.vertexAttribIPointer(U,F,D,G,Y):i.vertexAttribPointer(U,F,D,B,G,Y)}function y(U,F,D,B){_();let G=B.attributes,Y=D.getAttributes(),V=F.defaultAttributeValues;for(let K in Y){let X=Y[K];if(X.location>=0){let Q=G[K];if(Q===void 0&&(K==="instanceMatrix"&&U.instanceMatrix&&(Q=U.instanceMatrix),K==="instanceColor"&&U.instanceColor&&(Q=U.instanceColor)),Q!==void 0){let _t=Q.normalized,bt=Q.itemSize,Kt=t.get(Q);if(Kt===void 0)continue;let $=Kt.buffer,lt=Kt.type,St=Kt.bytesPerElement,Ft=lt===i.INT||lt===i.UNSIGNED_INT||Q.gpuType===So;if(Q.isInterleavedBufferAttribute){let vt=Q.data,Yt=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,Pe=Q.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let Bt=0;Bt<X.locationSize;Bt++)f(X.location+Bt,vt.meshPerAttribute);U.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Bt=0;Bt<X.locationSize;Bt++)m(X.location+Bt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Bt=0;Bt<X.locationSize;Bt++)S(X.location+Bt,bt/X.locationSize,lt,_t,Yt*St,(Pe+bt/X.locationSize*Bt)*St,Ft)}else{if(Q.isInstancedBufferAttribute){for(let vt=0;vt<X.locationSize;vt++)f(X.location+vt,Q.meshPerAttribute);U.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let vt=0;vt<X.locationSize;vt++)m(X.location+vt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let vt=0;vt<X.locationSize;vt++)S(X.location+vt,bt/X.locationSize,lt,_t,bt*St,bt/X.locationSize*vt*St,Ft)}}else if(V!==void 0){let _t=V[K];if(_t!==void 0)switch(_t.length){case 2:i.vertexAttrib2fv(X.location,_t);break;case 3:i.vertexAttrib3fv(X.location,_t);break;case 4:i.vertexAttrib4fv(X.location,_t);break;default:i.vertexAttrib1fv(X.location,_t)}}}}v()}function E(){C();for(let U in n){let F=n[U];for(let D in F){let B=F[D];for(let G in B){let Y=B[G];for(let V in Y)h(Y[V].object),delete Y[V];delete B[G]}}delete n[U]}}function w(U){if(n[U.id]===void 0)return;let F=n[U.id];for(let D in F){let B=F[D];for(let G in B){let Y=B[G];for(let V in Y)h(Y[V].object),delete Y[V];delete B[G]}}delete n[U.id]}function x(U){for(let F in n){let D=n[F];for(let B in D){let G=D[B];if(G[U.id]===void 0)continue;let Y=G[U.id];for(let V in Y)h(Y[V].object),delete Y[V];delete G[U.id]}}}function T(U){for(let F in n){let D=n[F],B=U.isInstancedMesh===!0?U.id:0,G=D[B];if(G!==void 0){for(let Y in G){let V=G[Y];for(let K in V)h(V[K].object),delete V[K];delete G[Y]}delete D[B],Object.keys(D).length===0&&delete n[F]}}}function C(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function y0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function M0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Nn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let T=x===bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==mn&&x!==gn&&!T&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ot("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&Ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&Ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:y,maxSamples:E,samples:w}}function S0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Vn,o=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let d=p.length!==0||u||n!==0||s;return s=u,n=p.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){e=h(p,u,0)},this.setState=function(p,u,d){let g=p.clippingPlanes,_=p.clipIntersection,m=p.clipShadows,f=i.get(p);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,S=v*4,y=f.clippingState||null;l.value=y,y=h(g,u,S,d);for(let E=0;E!==S;++E)y[E]=e[E];f.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,u,d,g){let _=p!==null?p.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let f=d+_*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<f)&&(m=new Float32Array(f));for(let S=0,y=d;S!==_;++S,y+=4)a.copy(p[S]).applyMatrix4(v,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var vd=256,b0=3,w0=20,kd=256,zd=16,T0=3,E0=new O,A0=new It,Ys=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ll(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=E0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(A0));let m=new Hs(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=p,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(vd,rl(t))}_fromTexture(t,e){t.mapping===gi||t.mapping===Ui?this._setSize(t.image.length===0?vd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=cl(t,!1,!1),n=Math.log2(t)-b0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=cl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=R0(),this._integrationMaterial=C0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/zd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-T0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(kd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=P0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function R0(){return $s("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${kd}u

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
	`)}function C0(){return $s("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zd}},`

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
	`)}function P0(){return $s("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${w0}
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
	`)}function I0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Hr||d===Vr)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let _=new jr(g.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,g=d===Hr||d===Vr,_=d===gi||d===Ui;if(g||_){let m=e.get(u),f=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new Ys(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return g&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new Ys(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===Hr?u.mapping=gi:d===Vr&&(u.mapping=Ui),u}function l(u){let d=0,g=6;for(let _=0;_<g;_++)u[_]!==void 0&&d++;return d===g}function c(u){let d=u.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function L0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&In("WebGLRenderer: "+n+" extension not supported."),s}}}function D0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function p(g){let _=g.index,m=g.attributes.position,f=0;if(m===void 0)return;let v=_!==null?_.count:m.count-1,S=m.count>=65535?Tr:wr,y=new S(Math.ceil(v/3)*6,1),E=y.array;if(_!==null){let x=_.array;f=_.version;for(let T=0,C=0;T<v;T+=3){let R=x[T+0],U=x[T+1],F=x[T+2];E[C++]=R,E[C++]=U,E[C++]=U,E[C++]=F,E[C++]=F,E[C++]=R}}else{f=m.version;for(let x=0,T=0;x<v;x+=3){let C=x+0,R=x+1,U=x+2;E[T++]=C,E[T++]=R,E[T++]=R,E[T++]=U,E[T++]=U,E[T++]=C}}y.version=f;let w=r.get(g);w&&t.remove(w),r.set(g,y)}function u(g){let _=r.get(g);if(_){let m=g.index;m!==null&&_.version<m.version&&p(g)}else p(g);return r.get(g)}function d(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function N0(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,u){i.drawElements(n,u,r,p*a),e.update(u,n,1)}function c(p,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,p*a,d),e.update(u,n,d))}function h(p,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,p,0,d);let _=0;for(let m=0;m<d;m++)_+=u[m];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function U0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ht("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function F0(i,t,e){let n=new WeakMap,s=new oe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==p){let C=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;d===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let y=o.attributes.position.count*S,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*E*4*p),x=new yr(w,y,E,p);x.type=gn,x.needsUpdate=!0;let T=S*4;for(let R=0;R<p;R++){let U=m[R],F=f[R],D=v[R],B=y*E*4*R;for(let G=0;G<U.count;G++){let Y=G*T;d===!0&&(s.fromBufferAttribute(U,G),w[B+Y+0]=s.x,w[B+Y+1]=s.y,w[B+Y+2]=s.z,w[B+Y+3]=0),g===!0&&(s.fromBufferAttribute(F,G),w[B+Y+4]=s.x,w[B+Y+5]=s.y,w[B+Y+6]=s.z,w[B+Y+7]=0),_===!0&&(s.fromBufferAttribute(D,G),w[B+Y+8]=s.x,w[B+Y+9]=s.y,w[B+Y+10]=s.z,w[B+Y+11]=D.itemSize===4?s.w:1)}}u={count:p,texture:x,size:new Ut(y,E)},n.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function O0(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,p=c.geometry,u=t.get(c,p);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var B0={[Lc]:"LINEAR_TONE_MAPPING",[Dc]:"REINHARD_TONE_MAPPING",[Nc]:"CINEON_TONE_MAPPING",[Uc]:"ACES_FILMIC_TONE_MAPPING",[Oc]:"AGX_TONE_MAPPING",[Bc]:"NEUTRAL_TONE_MAPPING",[Fc]:"CUSTOM_TONE_MAPPING"};function k0(i,t,e,n,s,r){let a=new je(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ce;h.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ce([0,2,0,0,2,0],2));let p=new so({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Pt(h,p),d=new Qi(-1,1,1,-1,0,1),g=null,_=null,m=!1,f,v=null,S=[],y=!1,E=performance.now();this.setSize=function(w,x){a.setSize(w,x),o!==null&&o.setSize(w,x),l!==null&&l.setSize(w,x);for(let T=0;T<S.length;T++){let C=S[T];C.setSize&&C.setSize(w,x)}},this.setEffects=function(w){S=w,y=S.length>0&&S[0].isRenderPass===!0;let x=a.width,T=a.height;S.length>0&&o===null&&(o=new je(x,T,{type:bn,depthBuffer:!1,stencilBuffer:!1}),l=new je(x,T,{type:bn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&S.some(R=>R.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new mi(x,T),r===!0&&(c.format=ii,c.type=ss)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let R=0;R<S.length;R++){let U=S[R];U.setSize&&U.setSize(x,T),C&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(w,x){if(m||w.toneMapping===Dn&&S.length===0)return!1;if(v=x,x!==null){let T=x.width,C=x.height;(a.width!==T||a.height!==C)&&this.setSize(T,C)}return y===!1&&w.setRenderTarget(a),f=w.toneMapping,w.toneMapping=Dn,!0},this.hasRenderPass=function(){return y},this.end=function(w){w.toneMapping=f,m=!0;let x=performance.now(),T=(x-E)/1e3;E=x;let C=a,R=o;for(let U=0;U<S.length;U++){let F=S[U];F.enabled!==!1&&(F.render(w,R,C,T),F.needsSwap!==!1&&(C=R,R=R===o?l:o))}if(g!==w.outputColorSpace||_!==w.toneMapping){g=w.outputColorSpace,_=w.toneMapping,p.defines={},re.getTransfer(g)===ue&&(p.defines.SRGB_TRANSFER="");let U=B0[_];U&&(p.defines[U]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=C.texture,w.setRenderTarget(v),w.render(u,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),p.dispose()}}var Hd=new rn,Vd=new mi(1,1),Gd=new Pr(1),Wd=new yr,Xd=new eo,qd=new Cr,yd=[],Md=[],Sd=new Float32Array(16),bd=new Float32Array(9),wd=new Float32Array(4);function Zs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=yd[s];if(r===void 0&&(r=new Float32Array(s),yd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function He(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ul(i,t){let e=Md[t];e===void 0&&(e=new Int32Array(t),Md[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function z0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function H0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2fv(this.addr,t),He(e,t)}}function V0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;i.uniform3fv(this.addr,t),He(e,t)}}function G0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4fv(this.addr,t),He(e,t)}}function W0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(ze(e,n))return;wd.set(n),i.uniformMatrix2fv(this.addr,!1,wd),He(e,n)}}function X0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(ze(e,n))return;bd.set(n),i.uniformMatrix3fv(this.addr,!1,bd),He(e,n)}}function q0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(ze(e,n))return;Sd.set(n),i.uniformMatrix4fv(this.addr,!1,Sd),He(e,n)}}function Y0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function $0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2iv(this.addr,t),He(e,t)}}function Z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3iv(this.addr,t),He(e,t)}}function J0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4iv(this.addr,t),He(e,t)}}function K0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function j0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2uiv(this.addr,t),He(e,t)}}function Q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3uiv(this.addr,t),He(e,t)}}function tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4uiv(this.addr,t),He(e,t)}}function dl(i){return i.version===0&&(i.compareFunction=Zc,i.needsUpdate=!0),i}function ex(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=dl(Vd):r=Hd,e.setTexture2D(t||r,s)}function nx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Xd,s)}function ix(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=dl(Gd):r=qd,e.setTextureCube(t||r,s)}function sx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Wd,s)}function rx(i){switch(i){case 5126:return z0;case 35664:return H0;case 35665:return V0;case 35666:return G0;case 35674:return W0;case 35675:return X0;case 35676:return q0;case 5124:case 35670:return Y0;case 35667:case 35671:return $0;case 35668:case 35672:return Z0;case 35669:case 35673:return J0;case 5125:return K0;case 36294:return j0;case 36295:return Q0;case 36296:return tx;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return sx}}function ax(i,t){i.uniform1fv(this.addr,t)}function ox(i,t){let e=Zs(t,this.size,2);i.uniform2fv(this.addr,e)}function lx(i,t){let e=Zs(t,this.size,3);i.uniform3fv(this.addr,e)}function cx(i,t){let e=Zs(t,this.size,4);i.uniform4fv(this.addr,e)}function hx(i,t){let e=Zs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ux(i,t){let e=Zs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function dx(i,t){let e=Zs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function fx(i,t){i.uniform1iv(this.addr,t)}function px(i,t){i.uniform2iv(this.addr,t)}function mx(i,t){i.uniform3iv(this.addr,t)}function gx(i,t){i.uniform4iv(this.addr,t)}function xx(i,t){i.uniform1uiv(this.addr,t)}function _x(i,t){i.uniform2uiv(this.addr,t)}function vx(i,t){i.uniform3uiv(this.addr,t)}function yx(i,t){i.uniform4uiv(this.addr,t)}function Mx(i,t,e){let n=this.cache,s=t.length,r=ul(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),He(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=dl(Vd):a=Hd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Sx(i,t,e){let n=this.cache,s=t.length,r=ul(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Xd,r[a])}function bx(i,t,e){let n=this.cache,s=t.length,r=ul(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),He(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=dl(Gd):a=qd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function wx(i,t,e){let n=this.cache,s=t.length,r=ul(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Wd,r[a])}function Tx(i){switch(i){case 5126:return ax;case 35664:return ox;case 35665:return lx;case 35666:return cx;case 35674:return hx;case 35675:return ux;case 35676:return dx;case 5124:case 35670:return fx;case 35667:case 35671:return px;case 35668:case 35672:return mx;case 35669:case 35673:return gx;case 5125:return xx;case 36294:return _x;case 36295:return vx;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Mx;case 35679:case 36299:case 36307:return Sx;case 35680:case 36300:case 36308:case 36293:return bx;case 36289:case 36303:case 36311:case 36292:return wx}}var dh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=rx(e.type)}},fh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Tx(e.type)}},ph=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},ch=/(\w+)(\])?(\[|\.)?/g;function Td(i,t){i.seq.push(t),i.map[t.id]=t}function Ex(i,t,e){let n=i.name,s=n.length;for(ch.lastIndex=0;;){let r=ch.exec(n),a=ch.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Td(e,c===void 0?new dh(o,i,t):new fh(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new ph(o),Td(e,p)),e=p}}}var qs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Ex(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Ed(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ax=37297,Rx=0;function Cx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Ad=new Gt;function Px(i){re._getMatrix(Ad,re.workingColorSpace,i);let t=`mat3( ${Ad.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(i)){case _r:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return Ot("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Rd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Cx(i.getShaderSource(t),o)}else return r}function Ix(i,t){let e=Px(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Lx={[Lc]:"Linear",[Dc]:"Reinhard",[Nc]:"Cineon",[Uc]:"ACESFilmic",[Oc]:"AgX",[Bc]:"Neutral",[Fc]:"Custom"};function Dx(i,t){let e=Lx[t];return e===void 0?(Ot("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ol=new O;function Nx(){re.getLuminanceCoefficients(ol);let i=ol.x.toFixed(4),t=ol.y.toFixed(4),e=ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ux(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Kr).join(`
`)}function Fx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ox(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Kr(i){return i!==""}function Cd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Pd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Bx=/^[ \t]*#include +<([\w\d./]+)>/gm;function mh(i){return i.replace(Bx,kx)}function kx(i,t){let e=Jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return mh(e)}var zx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Id(i){return i.replace(zx,Hx)}function Hx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ld(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Vx={[ts]:"SHADOWMAP_TYPE_PCF",[Vs]:"SHADOWMAP_TYPE_VSM"};function Gx(i){return Vx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Wx={[Ui]:"ENVMAP_MODE_REFRACTION"};function Xx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Wx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qx={[yo]:"ENVMAP_BLENDING_MULTIPLY",[Zu]:"ENVMAP_BLENDING_MIX",[Ju]:"ENVMAP_BLENDING_ADD"};function Yx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":qx[i.combine]||"ENVMAP_BLENDING_NONE"}function $x(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Gx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Xx(e),p=Yx(e),u=Ux(e),d=Fx(r),g=s.createProgram(),_,m,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Kr).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Kr).join(`
`),m.length>0&&(m+=`
`)):(_=[Ld(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Kr).join(`
`),m=[Ld(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Dn?"#define TONE_MAPPING":"",e.toneMapping!==Dn?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Dn?Dx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Ix("linearToOutputTexel",e.outputColorSpace),Nx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Kr).join(`
`)),a=mh(a),a=Cd(a,e),a=Pd(a,e),o=mh(o),o=Cd(o,e),o=Pd(o,e),a=Id(a),o=Id(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===Kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=f+_+a,S=f+m+o,y=Ed(s,s.VERTEX_SHADER,v),E=Ed(s,s.FRAGMENT_SHADER,S);s.attachShader(g,y),s.attachShader(g,E),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(R){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(y)||"",D=s.getShaderInfoLog(E)||"",B=U.trim(),G=F.trim(),Y=D.trim(),V=!0,K=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,E);else{let X=Rd(s,y,"vertex"),Q=Rd(s,E,"fragment");Ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+X+`
`+Q)}else B!==""?Ot("WebGLProgram: Program Info Log:",B):(G===""||Y==="")&&(K=!1);K&&(R.diagnostics={runnable:V,programLog:B,vertexShader:{log:G,prefix:_},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(y),s.deleteShader(E),x=new qs(s,g),T=Ox(s,g)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(g,Ax)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Rx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=E,this}var Zx=0,gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new xh(t),e.set(t,n)),n}},xh=class{constructor(t){this.id=Zx++,this.code=t,this.usedTimes=0}};function Jx(i){return i===Fi||i===Yr||i===$r}function Kx(i,t,e,n,s,r){let a=new Mr,o=new gh,l=new Set,c=[],h=new Map,p=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,T,C,R,U,F){let D=R.fog,B=U.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=t.get(x.envMap||G,Y),K=u[x.type],X=n.precision;x.precision!==null&&(X=n.getMaxPrecision(x.precision),X!==x.precision&&Ot("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let Q=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,_t=Q!==void 0?Q.length:0,bt=0;B.morphAttributes.position!==void 0&&(bt=1),B.morphAttributes.normal!==void 0&&(bt=2),B.morphAttributes.color!==void 0&&(bt=3);let Kt,$,lt,St;if(K){let gt=ri[K];Kt=gt.vertexShader,$=gt.fragmentShader}else{Kt=x.vertexShader,$=x.fragmentShader;let gt=o.getVertexShaderStage(x),Zt=o.getFragmentShaderStage(x);o.update(x,gt,Zt),lt=gt.id,St=Zt.id}let Ft=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),Yt=U.isInstancedMesh===!0,Pe=U.isBatchedMesh===!0,Bt=!!x.map,de=!!x.matcap,ve=!!V,ie=ve&&V.isPMREMTexture===!0,Ze=!!x.aoMap,Ee=!!x.lightMap,Tn=!!x.bumpMap&&x.wireframe===!1,ye=!!x.normalMap,Un=!!x.displacementMap,Je=!!x.emissiveMap,vn=!!x.metalnessMap,En=!!x.roughnessMap,An=x.anisotropy>0,N=x.clearcoat>0,Rn=x.diffuseRoughness>0,Me=x.dispersion>0,Se=x.retroreflectivity>0,ht=x.iridescence>0,Fe=x.sheen>0,kt=x.transmission>0,Xt=An&&!!x.anisotropyMap,A=N&&!!x.clearcoatMap,M=N&&!!x.clearcoatNormalMap,k=N&&!!x.clearcoatRoughnessMap,et=Rn&&!!x.diffuseRoughnessMap,j=ht&&!!x.iridescenceMap,ot=ht&&!!x.iridescenceThicknessMap,ut=Fe&&!!x.sheenColorMap,Z=Fe&&!!x.sheenRoughnessMap,J=!!x.specularMap,ct=!!x.specularColorMap,wt=!!x.specularIntensityMap,P=kt&&!!x.transmissionMap,q=kt&&!!x.thicknessMap,nt=!!x.gradientMap,rt=!!x.alphaMap,pt=x.alphaTest>0,mt=!!x.alphaHash,zt=!!x.extensions,it=Dn;x.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(it=i.toneMapping);let $t=ie?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ct={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:Kt,fragmentShader:$,defines:x.defines,customVertexShaderID:lt,customFragmentShaderID:St,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:Pe,batchingColor:Pe&&U._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&U.instanceColor!==null,instancingMorph:Yt&&U.morphTexture!==null,outputColorSpace:Ft===null?i.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:re.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Bt,matcap:de,envMap:ve,envMapMode:ve&&V.mapping,envMapPMREM:ie,envMapMaxLod:ie?$t.length-1:null,envMapSize:ie?$t[0].width:null,aoMap:Ze,lightMap:Ee,bumpMap:Tn,normalMap:ye,displacementMap:Un,emissiveMap:Je,normalMapObjectSpace:ye&&x.normalMapType===td,normalMapTangentSpace:ye&&x.normalMapType===Zr,packedNormalMap:ye&&x.normalMapType===Zr&&Jx(x.normalMap.format),metalnessMap:vn,roughnessMap:En,anisotropy:An,anisotropyMap:Xt,clearcoat:N,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:k,diffuseRoughness:Rn,diffuseRoughnessMap:et,dispersion:Me,retroreflection:Se,iridescence:ht,iridescenceMap:j,iridescenceThicknessMap:ot,sheen:Fe,sheenColorMap:ut,sheenRoughnessMap:Z,specularMap:J,specularColorMap:ct,specularIntensityMap:wt,transmission:kt,transmissionMap:P,thicknessMap:q,gradientMap:nt,opaque:x.transparent===!1&&x.blending===Gs&&x.alphaToCoverage===!1,alphaMap:rt,alphaTest:pt,alphaHash:mt,combine:x.combine,mapUv:Bt&&d(x.map.channel),aoMapUv:Ze&&d(x.aoMap.channel),lightMapUv:Ee&&d(x.lightMap.channel),bumpMapUv:Tn&&d(x.bumpMap.channel),normalMapUv:ye&&d(x.normalMap.channel),displacementMapUv:Un&&d(x.displacementMap.channel),emissiveMapUv:Je&&d(x.emissiveMap.channel),metalnessMapUv:vn&&d(x.metalnessMap.channel),roughnessMapUv:En&&d(x.roughnessMap.channel),anisotropyMapUv:Xt&&d(x.anisotropyMap.channel),clearcoatMapUv:A&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&d(x.sheenRoughnessMap.channel),specularMapUv:J&&d(x.specularMap.channel),specularColorMapUv:ct&&d(x.specularColorMap.channel),specularIntensityMapUv:wt&&d(x.specularIntensityMap.channel),transmissionMapUv:P&&d(x.transmissionMap.channel),thicknessMapUv:q&&d(x.thicknessMap.channel),alphaMapUv:rt&&d(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ye||An),vertexNormals:!!B.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!B.attributes.uv&&(Bt||rt),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||B.attributes.normal===void 0&&ye===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:vt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:bt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Bt&&x.map.isVideoTexture===!0&&re.getTransfer(x.map.colorSpace)===ue,decodeVideoTextureEmissive:Je&&x.emissiveMap.isVideoTexture===!0&&re.getTransfer(x.emissiveMap.colorSpace)===ue,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===pn,flipSided:x.side===ke,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:zt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&x.extensions.multiDraw===!0||Pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ct.vertexUv1s=l.has(1),Ct.vertexUv2s=l.has(2),Ct.vertexUv3s=l.has(3),l.clear(),Ct}function _(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)T.push(C),T.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(m(T,x),f(T,x)),T.push(x.customProgramCacheKey),T.join()}function m(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function f(x,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let T=u[x.type],C;if(T){let R=ri[T];C=fd.clone(R.uniforms)}else C=x.uniforms;return C}function S(x,T){let C=h.get(T);return C!==void 0?++C.usedTimes:(C=new $x(i,T,x,s),c.push(C),h.set(T,C)),C}function y(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:S,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:w}}function jx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Qx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Dd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Nd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,g,_,m,f){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:d,material:g,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:f},i[t]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=g,v.materialVariant=a(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=m,v.group=f),t++,v}function l(u,d,g,_,m,f,v){v.reversedDepth===!0&&(m=-m);let S=o(u,d,g,_,m,f);g.transmission>0?n.push(S):g.transparent===!0?s.push(S):e.push(S)}function c(u,d,g,_,m,f){let v=o(u,d,g,_,m,f);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,d){e.length>1&&e.sort(u||Qx),n.length>1&&n.sort(d||Dd),s.length>1&&s.sort(d||Dd)}function p(){for(let u=t,d=i.length;u<d;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function t_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Nd,i.set(n,[a])):s>=r.length?(a=new Nd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function e_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new It};break;case"SpotLight":e={position:new O,direction:new O,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function n_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var i_=0;function s_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function r_(i){let t=new e_,e=n_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new qt,a=new qt;function o(c){let h=0,p=0,u=0,d=0,g=0,_=0,m=0,f=0,v=0,S=0,y=0,E=0,w=0,x=0,T=0,C=0;c.sort(s_);for(let U=0,F=c.length;U<F;U++){let D=c[U],B=D.color,G=D.intensity,Y=D.distance,V=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Fi?V=D.shadow.map.texture:V=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=B.r*G,p+=B.g*G,u+=B.b*G;else if(D.isSunLight){let K=t.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,Q=e.get(D);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[g]=Q,n.sunShadowMap[g]=V;let _t=X.getViewportCount();for(let bt=0;bt<_t;bt++)n.sunShadowMatrix[_+bt]=X.getMatrix(bt),n.sunShadowCascade[_+bt]=X._cascadeData[bt];_+=_t,g++}n.sun[d]=K,d++}else if(D.isDirectionalLight){let K=t.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,Q=e.get(D);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=V,n.directionalShadowMatrix[m]=D.shadow.matrix,E++}n.directional[m]=K,m++}else if(D.isSpotLight){let K=t.get(D);K.position.setFromMatrixPosition(D.matrixWorld),K.color.copy(B).multiplyScalar(G),K.distance=Y,K.coneCos=Math.cos(D.angle),K.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),K.decay=D.decay,n.spot[v]=K;let X=D.shadow;if(D.map&&(n.spotLightMap[T]=D.map,T++,X.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[v]=X.matrix,D.castShadow){let Q=e.get(D);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,n.spotShadow[v]=Q,n.spotShadowMap[v]=V,x++}v++}else if(D.isRectAreaLight){let K=t.get(D);K.color.copy(B).multiplyScalar(G),K.halfWidth.set(D.width*.5,0,0),K.halfHeight.set(0,D.height*.5,0),n.rectArea[S]=K,S++}else if(D.isPointLight){let K=t.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),K.distance=D.distance,K.decay=D.decay,D.castShadow){let X=D.shadow,Q=e.get(D);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,Q.shadowCameraNear=X.camera.near,Q.shadowCameraFar=X.camera.far,n.pointShadow[f]=Q,n.pointShadowMap[f]=V,n.pointShadowMatrix[f]=D.shadow.matrix,w++}n.point[f]=K,f++}else if(D.isHemisphereLight){let K=t.get(D);K.skyColor.copy(D.color).multiplyScalar(G),K.groundColor.copy(D.groundColor).multiplyScalar(G),n.hemi[y]=K,y++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=u;let R=n.hash;(R.sunLength!==d||R.directionalLength!==m||R.pointLength!==f||R.spotLength!==v||R.rectAreaLength!==S||R.hemiLength!==y||R.numSunShadows!==g||R.numDirectionalShadows!==E||R.numPointShadows!==w||R.numSpotShadows!==x||R.numSpotMaps!==T)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=S,n.point.length=f,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+T-C,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=C,R.sunLength=d,R.directionalLength=m,R.pointLength=f,R.spotLength=v,R.rectAreaLength=S,R.hemiLength=y,R.numSunShadows=g,R.numDirectionalShadows=E,R.numPointShadows=w,R.numSpotShadows=x,R.numSpotMaps=T,n.version=i_++)}function l(c,h){let p=0,u=0,d=0,g=0,_=0,m=0,f=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let y=c[v];if(y.isSunLight){let E=n.sun[p];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(f),p++}else if(y.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),u++}else if(y.isSpotLight){let E=n.spot[g];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),g++}else if(y.isRectAreaLight){let E=n.rectArea[_];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(f),a.identity(),r.copy(y.matrixWorld),r.premultiply(f),a.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(f),d++}else if(y.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(f),m++}}}return{setup:o,setupView:l,state:n}}function Ud(i){let t=new r_(i),e=[],n=[],s=[];function r(p){h.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){n.push(p)}function l(){t.setup(e),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function c(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function a_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Ud(i),t.set(s,[o])):r>=a.length?(o=new Ud(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var o_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l_=`uniform sampler2D shadow_pass;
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
}`,c_=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],h_=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Fd=new qt,Jr=new O,hh=new O;function u_(i,t,e){let n=new Ci,s=new Ut,r=new Ut,a=new oe,o=new ro,l=new ao,c={},h=e.maxTextureSize,p={[Ni]:ke,[ke]:Ni,[pn]:pn},u=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:o_,fragmentShader:l_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ce;g.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Pt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ts;let f=this.type;this.render=function(w,x,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Pu&&(Ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ts);let C=i.getRenderTarget(),R=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),F=i.state;F.setBlending(es),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let D=f!==this.type;D&&x.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(G=>G.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,G=w.length;B<G;B++){let Y=w[B],V=Y.shadow;if(V===void 0){Ot("WebGLShadowMap:",Y,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let K=V.getFrameExtents();s.multiply(K),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,V.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=X,V.map===null||D===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Vs){if(Y.isPointLight){Ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new je(s.x,s.y,{format:Fi,type:bn,minFilter:Xe,magFilter:Xe,generateMipmaps:!1}),V.map.texture.name=Y.name+".shadowMap",V.map.depthTexture=new mi(s.x,s.y,gn),V.map.depthTexture.name=Y.name+".shadowMapDepth",V.map.depthTexture.format=Kn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Te,V.map.depthTexture.magFilter=Te}else Y.isPointLight?(V.map=new jr(s.x),V.map.depthTexture=new Pr(s.x,Wn)):(V.map=new je(s.x,s.y),V.map.depthTexture=new mi(s.x,s.y,Wn)),V.map.depthTexture.name=Y.name+".shadowMap",V.map.depthTexture.format=Kn,this.type===ts?(V.map.depthTexture.compareFunction=X?$c:Yc,V.map.depthTexture.minFilter=Xe,V.map.depthTexture.magFilter=Xe):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Te,V.map.depthTexture.magFilter=Te);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let Q=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Y.isPointLight!==!0&&V.updateMatrices(Y,T);let _t=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:T.layers;for(let bt=0;bt<Q;bt++){let Kt=V.getCamera(bt);if(Y.isPointLight){let $=V.camera,lt=V.matrix,St=Y.distance||$.far;St!==$.far&&($.far=St,$.updateProjectionMatrix()),Jr.setFromMatrixPosition(Y.matrixWorld),$.position.copy(Jr),hh.copy($.position),hh.add(c_[bt]),$.up.copy(h_[bt]),$.lookAt(hh),$.updateMatrixWorld(),lt.makeTranslation(-Jr.x,-Jr.y,-Jr.z),Fd.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Fd,$.coordinateSystem,$.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,bt),i.clear();else{bt===0&&(i.setRenderTarget(V.map),i.clear());let $=V.getViewport(bt);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),F.viewport(a)}n=V.getFrustum(bt),y(x,T,Kt,Y,_t,this.type)}V.isPointLightShadow!==!0&&this.type===Vs&&v(V,T),V.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(C,R,U)};function v(w,x){let T=t.update(_);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new je(s.x,s.y,{format:Fi,type:bn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,T,u,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,T,d,_,null)}function S(w,x,T,C){let R=null,U=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(U!==void 0)R=U;else if(R=T.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=R.uuid,D=x.uuid,B=c[F];B===void 0&&(B={},c[F]=B);let G=B[D];G===void 0&&(G=R.clone(),B[D]=G,x.addEventListener("dispose",E)),R=G}if(R.visible=x.visible,R.wireframe=x.wireframe,C===Vs?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:p[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=i.properties.get(R);F.light=T}return R}function y(w,x,T,C,R,U){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&U===Vs)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let B=t.update(w),G=w.material;if(Array.isArray(G)){let Y=B.groups;for(let V=0,K=Y.length;V<K;V++){let X=Y[V],Q=G[X.materialIndex];if(Q&&Q.visible){let _t=S(w,Q,C,U);w.onBeforeShadow(i,w,x,T,B,_t,X),i.renderBufferDirect(T,null,B,_t,w,X),w.onAfterShadow(i,w,x,T,B,_t,X)}}}else if(G.visible){let Y=S(w,G,C,U);w.onBeforeShadow(i,w,x,T,B,Y,null),i.renderBufferDirect(T,null,B,Y,w,null),w.onAfterShadow(i,w,x,T,B,Y,null)}}let D=w.children;for(let B=0,G=D.length;B<G;B++)y(D[B],x,T,C,R,U)}function E(w){w.target.removeEventListener("dispose",E);for(let T in c){let C=c[T],R=w.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function d_(i,t){function e(){let P=!1,q=new oe,nt=null,rt=new oe(0,0,0,0);return{setMask:function(pt){nt!==pt&&!P&&(i.colorMask(pt,pt,pt,pt),nt=pt)},setLocked:function(pt){P=pt},setClear:function(pt,mt,zt,it,$t){$t===!0&&(pt*=it,mt*=it,zt*=it),q.set(pt,mt,zt,it),rt.equals(q)===!1&&(i.clearColor(pt,mt,zt,it),rt.copy(q))},reset:function(){P=!1,nt=null,rt.set(-1,0,0,0)}}}function n(){let P=!1,q=!1,nt=null,rt=null,pt=null;return{setReversed:function(mt){if(q!==mt){let zt=t.get("EXT_clip_control");mt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),q=mt;let it=pt;pt=null,this.setClear(it)}},getReversed:function(){return q},setTest:function(mt){mt?vt(i.DEPTH_TEST):Yt(i.DEPTH_TEST)},setMask:function(mt){nt!==mt&&!P&&(i.depthMask(mt),nt=mt)},setFunc:function(mt){if(q&&(mt=ud[mt]),rt!==mt){switch(mt){case Wa:i.depthFunc(i.NEVER);break;case Xa:i.depthFunc(i.ALWAYS);break;case qa:i.depthFunc(i.LESS);break;case Rs:i.depthFunc(i.LEQUAL);break;case Ya:i.depthFunc(i.EQUAL);break;case $a:i.depthFunc(i.GEQUAL);break;case Za:i.depthFunc(i.GREATER);break;case Ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=mt}},setLocked:function(mt){P=mt},setClear:function(mt){pt!==mt&&(pt=mt,q&&(mt=1-mt),i.clearDepth(mt))},reset:function(){P=!1,nt=null,rt=null,pt=null,q=!1}}}function s(){let P=!1,q=null,nt=null,rt=null,pt=null,mt=null,zt=null,it=null,$t=null;return{setTest:function(Ct){P||(Ct?vt(i.STENCIL_TEST):Yt(i.STENCIL_TEST))},setMask:function(Ct){q!==Ct&&!P&&(i.stencilMask(Ct),q=Ct)},setFunc:function(Ct,gt,Zt){(nt!==Ct||rt!==gt||pt!==Zt)&&(i.stencilFunc(Ct,gt,Zt),nt=Ct,rt=gt,pt=Zt)},setOp:function(Ct,gt,Zt){(mt!==Ct||zt!==gt||it!==Zt)&&(i.stencilOp(Ct,gt,Zt),mt=Ct,zt=gt,it=Zt)},setLocked:function(Ct){P=Ct},setClear:function(Ct){$t!==Ct&&(i.clearStencil(Ct),$t=Ct)},reset:function(){P=!1,q=null,nt=null,rt=null,pt=null,mt=null,zt=null,it=null,$t=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},p={},u={},d=new WeakMap,g=[],_=null,m=!1,f=null,v=null,S=null,y=null,E=null,w=null,x=null,T=new It(0,0,0),C=0,R=!1,U=null,F=null,D=null,B=null,G=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,K=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=K>=1):X.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=K>=2);let Q=null,_t={},bt=i.getParameter(i.SCISSOR_BOX),Kt=i.getParameter(i.VIEWPORT),$=new oe().fromArray(bt),lt=new oe().fromArray(Kt);function St(P,q,nt,rt){let pt=new Uint8Array(4),mt=i.createTexture();i.bindTexture(P,mt),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<nt;zt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(q+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return mt}let Ft={};Ft[i.TEXTURE_2D]=St(i.TEXTURE_2D,i.TEXTURE_2D,1),Ft[i.TEXTURE_CUBE_MAP]=St(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[i.TEXTURE_2D_ARRAY]=St(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ft[i.TEXTURE_3D]=St(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),vt(i.DEPTH_TEST),a.setFunc(Rs),ye(!1),Un(Ac),vt(i.CULL_FACE),Ee(es);function vt(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Yt(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Pe(P,q){return P===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===q&&u[i.READ_FRAMEBUFFER]===q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,q),u[i.DRAW_FRAMEBUFFER]=q,u[i.READ_FRAMEBUFFER]=q,!0):u[P]===q?!1:(i.bindFramebuffer(P,q),u[P]=q,!0)}function Bt(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),u[P]||null}function de(P,q){let nt=g,rt=!1;if(P){nt=d.get(q),nt===void 0&&(nt=[],d.set(q,nt));let pt=P.textures;if(nt.length!==pt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,zt=pt.length;mt<zt;mt++)nt[mt]=i.COLOR_ATTACHMENT0+mt;nt.length=pt.length,rt=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,rt=!0);rt&&i.drawBuffers(nt)}function ve(P){return _!==P?(i.useProgram(P),_=P,!0):!1}let ie={[ns]:i.FUNC_ADD,[Lu]:i.FUNC_SUBTRACT,[Du]:i.FUNC_REVERSE_SUBTRACT};ie[Nu]=i.MIN,ie[Uu]=i.MAX;let Ze={[Fu]:i.ZERO,[Ou]:i.ONE,[Bu]:i.SRC_COLOR,[Pc]:i.SRC_ALPHA,[Wu]:i.SRC_ALPHA_SATURATE,[Vu]:i.DST_COLOR,[zu]:i.DST_ALPHA,[ku]:i.ONE_MINUS_SRC_COLOR,[Ic]:i.ONE_MINUS_SRC_ALPHA,[Gu]:i.ONE_MINUS_DST_COLOR,[Hu]:i.ONE_MINUS_DST_ALPHA,[Xu]:i.CONSTANT_COLOR,[qu]:i.ONE_MINUS_CONSTANT_COLOR,[Yu]:i.CONSTANT_ALPHA,[$u]:i.ONE_MINUS_CONSTANT_ALPHA};function Ee(P,q,nt,rt,pt,mt,zt,it,$t,Ct){if(P===es){m===!0&&(Yt(i.BLEND),m=!1);return}if(m===!1&&(vt(i.BLEND),m=!0),P!==Iu){if(P!==f||Ct!==R){if((v!==ns||E!==ns)&&(i.blendEquation(i.FUNC_ADD),v=ns,E=ns),Ct)switch(P){case Gs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zr:i.blendFunc(i.ONE,i.ONE);break;case Rc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ht("WebGLState: Invalid blending: ",P);break}else switch(P){case Gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Rc:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cc:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",P);break}S=null,y=null,w=null,x=null,T.set(0,0,0),C=0,f=P,R=Ct}return}pt=pt||q,mt=mt||nt,zt=zt||rt,(q!==v||pt!==E)&&(i.blendEquationSeparate(ie[q],ie[pt]),v=q,E=pt),(nt!==S||rt!==y||mt!==w||zt!==x)&&(i.blendFuncSeparate(Ze[nt],Ze[rt],Ze[mt],Ze[zt]),S=nt,y=rt,w=mt,x=zt),(it.equals(T)===!1||$t!==C)&&(i.blendColor(it.r,it.g,it.b,$t),T.copy(it),C=$t),f=P,R=!1}function Tn(P,q){P.side===pn?Yt(i.CULL_FACE):vt(i.CULL_FACE);let nt=P.side===ke;q&&(nt=!nt),ye(nt),P.blending===Gs&&P.transparent===!1?Ee(es):Ee(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let rt=P.stencilWrite;o.setTest(rt),rt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),vn(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?vt(i.SAMPLE_ALPHA_TO_COVERAGE):Yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ye(P){U!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),U=P)}function Un(P){P!==Ru?(vt(i.CULL_FACE),P!==F&&(P===Ac?i.cullFace(i.BACK):P===Cu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Yt(i.CULL_FACE),F=P}function Je(P){P!==D&&(V&&i.lineWidth(P),D=P)}function vn(P,q,nt){P?(vt(i.POLYGON_OFFSET_FILL),(B!==q||G!==nt)&&(B=q,G=nt,a.getReversed()&&(q=-q,nt=-nt),i.polygonOffset(q,nt))):Yt(i.POLYGON_OFFSET_FILL)}function En(P){P?vt(i.SCISSOR_TEST):Yt(i.SCISSOR_TEST)}function An(P){P===void 0&&(P=i.TEXTURE0+Y-1),Q!==P&&(i.activeTexture(P),Q=P)}function N(P,q,nt){nt===void 0&&(Q===null?nt=i.TEXTURE0+Y-1:nt=Q);let rt=_t[nt];rt===void 0&&(rt={type:void 0,texture:void 0},_t[nt]=rt),(rt.type!==P||rt.texture!==q)&&(Q!==nt&&(i.activeTexture(nt),Q=nt),i.bindTexture(P,q||Ft[P]),rt.type=P,rt.texture=q)}function Rn(){let P=_t[Q];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Me(){try{i.compressedTexImage2D(...arguments)}catch(P){Ht("WebGLState:",P)}}function Se(){try{i.compressedTexImage3D(...arguments)}catch(P){Ht("WebGLState:",P)}}function ht(){try{i.texSubImage2D(...arguments)}catch(P){Ht("WebGLState:",P)}}function Fe(){try{i.texSubImage3D(...arguments)}catch(P){Ht("WebGLState:",P)}}function kt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Ht("WebGLState:",P)}}function Xt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Ht("WebGLState:",P)}}function A(){try{i.texStorage2D(...arguments)}catch(P){Ht("WebGLState:",P)}}function M(){try{i.texStorage3D(...arguments)}catch(P){Ht("WebGLState:",P)}}function k(){try{i.texImage2D(...arguments)}catch(P){Ht("WebGLState:",P)}}function et(){try{i.texImage3D(...arguments)}catch(P){Ht("WebGLState:",P)}}function j(P){return p[P]!==void 0?p[P]:i.getParameter(P)}function ot(P,q){p[P]!==q&&(i.pixelStorei(P,q),p[P]=q)}function ut(P){$.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),$.copy(P))}function Z(P){lt.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),lt.copy(P))}function J(P,q){let nt=c.get(q);nt===void 0&&(nt=new WeakMap,c.set(q,nt));let rt=nt.get(P);rt===void 0&&(rt=i.getUniformBlockIndex(q,P.name),i.uniformBlockBinding(q,rt,rt),nt.set(P,rt))}function ct(P,q,nt){let pt=c.get(q).get(P);l[pt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,pt,nt),l[pt]=nt)}function wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},Q=null,_t={},u={},l={},d=new WeakMap,g=[],_=null,m=!1,f=null,v=null,S=null,y=null,E=null,w=null,x=null,T=new It(0,0,0),C=0,R=!1,U=null,F=null,D=null,B=null,G=null,$.set(0,0,i.canvas.width,i.canvas.height),lt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:vt,disable:Yt,bindFramebuffer:Pe,getBoundFramebuffer:Bt,drawBuffers:de,useProgram:ve,setBlending:Ee,setMaterial:Tn,setFlipSided:ye,setCullFace:Un,setLineWidth:Je,setPolygonOffset:vn,setScissorTest:En,activeTexture:An,bindTexture:N,unbindTexture:Rn,compressedTexImage2D:Me,compressedTexImage3D:Se,texImage2D:k,texImage3D:et,pixelStorei:ot,getParameter:j,updateUBOMapping:J,uniformBlockBinding:ct,texStorage2D:A,texStorage3D:M,texSubImage2D:ht,texSubImage3D:Fe,compressedTexSubImage2D:kt,compressedTexSubImage3D:Xt,scissor:ut,viewport:Z,reset:wt}}function f_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ut,h=new WeakMap,p=new Set,u,d=new WeakMap,g=new Set,_=new FinalizationRegistry(A=>g.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(A,M){return m?new OffscreenCanvas(A,M):Is("canvas")}function v(A,M,k){let et=1,j=Xt(A);if((j.width>k||j.height>k)&&(et=k/Math.max(j.width,j.height)),et<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ot=Math.floor(et*j.width),ut=Math.floor(et*j.height);u===void 0&&(u=f(ot,ut));let Z=M?f(ot,ut):u;return Z.width=ot,Z.height=ut,Z.getContext("2d").drawImage(A,0,0,ot,ut),Ot("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ot+"x"+ut+")."),Z}else return"data"in A&&Ot("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function S(A){return A.type===gn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function y(A){i.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(A,M,k,et,j,ot=!1){if(A!==null){if(i[A]!==void 0)return i[A];Ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ut;et&&(ut=t.get("EXT_texture_norm16"),ut||Ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=M;if(M===i.RED&&(k===i.FLOAT&&(Z=i.R32F),k===i.HALF_FLOAT&&(Z=i.R16F),k===i.UNSIGNED_BYTE&&(Z=i.R8),k===i.UNSIGNED_SHORT&&ut&&(Z=ut.R16_EXT),k===i.SHORT&&ut&&(Z=ut.R16_SNORM_EXT)),M===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.R8UI),k===i.UNSIGNED_SHORT&&(Z=i.R16UI),k===i.UNSIGNED_INT&&(Z=i.R32UI),k===i.BYTE&&(Z=i.R8I),k===i.SHORT&&(Z=i.R16I),k===i.INT&&(Z=i.R32I)),M===i.RG&&(k===i.FLOAT&&(Z=i.RG32F),k===i.HALF_FLOAT&&(Z=i.RG16F),k===i.UNSIGNED_BYTE&&(Z=i.RG8),k===i.UNSIGNED_SHORT&&ut&&(Z=ut.RG16_EXT),k===i.SHORT&&ut&&(Z=ut.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RG8UI),k===i.UNSIGNED_SHORT&&(Z=i.RG16UI),k===i.UNSIGNED_INT&&(Z=i.RG32UI),k===i.BYTE&&(Z=i.RG8I),k===i.SHORT&&(Z=i.RG16I),k===i.INT&&(Z=i.RG32I)),M===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),k===i.UNSIGNED_INT&&(Z=i.RGB32UI),k===i.BYTE&&(Z=i.RGB8I),k===i.SHORT&&(Z=i.RGB16I),k===i.INT&&(Z=i.RGB32I)),M===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),k===i.UNSIGNED_INT&&(Z=i.RGBA32UI),k===i.BYTE&&(Z=i.RGBA8I),k===i.SHORT&&(Z=i.RGBA16I),k===i.INT&&(Z=i.RGBA32I)),M===i.RGB&&(k===i.UNSIGNED_SHORT&&ut&&(Z=ut.RGB16_EXT),k===i.SHORT&&ut&&(Z=ut.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),M===i.RGBA){let J=ot?_r:re.getTransfer(j);k===i.FLOAT&&(Z=i.RGBA32F),k===i.HALF_FLOAT&&(Z=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Z=J===ue?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&ut&&(Z=ut.RGBA16_EXT),k===i.SHORT&&ut&&(Z=ut.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(A,M){let k;return A?M===null||M===Wn||M===ss?k=i.DEPTH24_STENCIL8:M===gn?k=i.DEPTH32F_STENCIL8:M===Ws&&(k=i.DEPTH24_STENCIL8,Ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Wn||M===ss?k=i.DEPTH_COMPONENT24:M===gn?k=i.DEPTH_COMPONENT32F:M===Ws&&(k=i.DEPTH_COMPONENT16),k}function T(A,M){return S(A)===!0||A.isFramebufferTexture&&A.minFilter!==Te&&A.minFilter!==Xe?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function C(A){let M=new WeakRef(A);n.get(A).__ref=M,g.add(M),_.register(A,M,M)}function R(A){let M=n.get(A).__ref;M!==void 0&&(g.delete(M),_.unregister(M))}function U(A){D(A.target)}function F(A){B(A.target)}function D(A){A.removeEventListener("dispose",U),R(A),Y(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&p.delete(A)}function B(A){A.removeEventListener("dispose",F),R(A),K(A)}function G(){for(let A of g){let M=A.deref();M!==void 0&&(M.isRenderTarget===!0?B(M):D(M))}g.clear(),p.clear()}function Y(A){let M=n.get(A);if(M.__webglInit===void 0)return;let k=A.source,et=d.get(k);if(et){let j=et[M.__cacheKey];j.usedTimes--,j.usedTimes===0&&V(A),Object.keys(et).length===0&&d.delete(k)}n.remove(A)}function V(A){let M=n.get(A);i.deleteTexture(M.__webglTexture);let k=A.source,et=d.get(k);delete et[M.__cacheKey],a.memory.textures--}function K(A){let M=n.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();let k=A.depthTexture;if(k&&k.renderTarget===A&&D(k),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let ot=0;ot<M.__webglFramebuffer[j].length;ot++)i.deleteFramebuffer(M.__webglFramebuffer[j][ot]);else i.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)i.deleteFramebuffer(M.__webglFramebuffer[j]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let et=A.textures;for(let j=0,ot=et.length;j<ot;j++){let ut=n.get(et[j]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),a.memory.textures--),n.remove(et[j])}n.remove(A)}let X=0;function Q(){X=0}function _t(){return X}function bt(A){X=A}function Kt(){let A=X;return A>=s.maxTextures&&Ot("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,A}function $(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function lt(A,M){let k=n.get(A);if(A.isVideoTexture&&Fe(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){let et=A.image;if(et===null)Ot("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Ot("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(k,A,M);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+M)}function St(A,M){let k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Ee(k,A,M);return}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+M)}function Ft(A,M){let k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Ee(k,A,M);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+M)}function vt(A,M){let k=n.get(A);if(A.version>0&&k.__version!==A.version){Tn(k,A,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+M)}let Yt={[Cs]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[Ka]:i.MIRRORED_REPEAT},Pe={[Te]:i.NEAREST,[Mo]:i.NEAREST_MIPMAP_NEAREST,[zc]:i.NEAREST_MIPMAP_LINEAR,[Xe]:i.LINEAR,[ju]:i.LINEAR_MIPMAP_NEAREST,[is]:i.LINEAR_MIPMAP_LINEAR},Bt={[nd]:i.NEVER,[Zc]:i.ALWAYS,[id]:i.LESS,[Yc]:i.LEQUAL,[sd]:i.EQUAL,[$c]:i.GEQUAL,[rd]:i.GREATER,[ad]:i.NOTEQUAL};function de(A,M){let k=M.magFilter,et=M.minFilter;if(M.type===gn&&M.format!==Kn&&M.format!==ii&&t.has("OES_texture_float_linear")===!1&&((k!==Te||et!==Te&&et!==Mo)&&In("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Te,et=et!==Te&&et!==Xe&&M.mipmaps.length>0?Mo:Te),i.texParameteri(A,i.TEXTURE_WRAP_S,Yt[M.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Yt[M.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Yt[M.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Pe[k]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Pe[et]),M.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Bt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Te||M.minFilter!==zc&&M.minFilter!==is||M.type===gn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ve(A,M){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",U),C(M));let et=M.source,j=d.get(et);j===void 0&&(j={},d.set(et,j));let ot=$(M);if(ot!==A.__cacheKey){j[ot]===void 0&&(j[ot]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),j[ot].usedTimes++;let ut=j[A.__cacheKey];ut!==void 0&&(j[A.__cacheKey].usedTimes--,ut.usedTimes===0&&V(M)),A.__cacheKey=ot,A.__webglTexture=j[ot].texture}return k}function ie(A,M,k){return Math.floor(Math.floor(A/k)/M)}function Ze(A,M,k,et){let ot=A.updateRanges;if(ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,k,et,M.data);else{ot.sort((wt,P)=>wt.start-P.start);let ut=0;for(let wt=1;wt<ot.length;wt++){let P=ot[ut],q=ot[wt],nt=P.start+P.count,rt=ie(q.start,M.width,4),pt=ie(P.start,M.width,4);q.start<=nt+1&&rt===pt&&ie(q.start+q.count-1,M.width,4)===rt?P.count=Math.max(P.count,q.start+q.count-P.start):(++ut,ot[ut]=q)}ot.length=ut+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let wt=0,P=ot.length;wt<P;wt++){let q=ot[wt],nt=Math.floor(q.start/4),rt=Math.ceil(q.count/4),pt=nt%M.width,mt=Math.floor(nt/M.width),zt=rt,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt),e.texSubImage2D(i.TEXTURE_2D,0,pt,mt,zt,it,k,et,M.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,ct)}}function Ee(A,M,k){let et=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(et=i.TEXTURE_3D);let j=ve(A,M),ot=M.source;e.bindTexture(et,A.__webglTexture,i.TEXTURE0+k);let ut=n.get(ot);if(ot.version!==ut.__version||j===!0){if(e.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let it=re.getPrimaries(re.workingColorSpace),$t=M.colorSpace===xi?null:re.getPrimaries(M.colorSpace),Ct=M.colorSpace===xi||it===$t?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let J=v(M.image,!1,s.maxTextureSize);J=kt(M,J);let ct=r.convert(M.format,M.colorSpace),wt=r.convert(M.type),P=w(M.internalFormat,ct,wt,M.normalized,M.colorSpace,M.isVideoTexture);de(et,M);let q,nt=M.mipmaps,rt=M.isVideoTexture!==!0,pt=ut.__version===void 0||j===!0,mt=ot.dataReady,zt=T(M,J);if(M.isDepthTexture)P=x(M.format===ii,M.type),pt&&(rt?e.texStorage2D(i.TEXTURE_2D,1,P,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,P,J.width,J.height,0,ct,wt,null));else if(M.isDataTexture)if(nt.length>0){rt&&pt&&e.texStorage2D(i.TEXTURE_2D,zt,P,nt[0].width,nt[0].height);for(let it=0,$t=nt.length;it<$t;it++)q=nt[it],rt?mt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,q.width,q.height,ct,wt,q.data):e.texImage2D(i.TEXTURE_2D,it,P,q.width,q.height,0,ct,wt,q.data);M.generateMipmaps=!1}else rt?(pt&&e.texStorage2D(i.TEXTURE_2D,zt,P,J.width,J.height),mt&&Ze(M,J,ct,wt)):e.texImage2D(i.TEXTURE_2D,0,P,J.width,J.height,0,ct,wt,J.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){rt&&pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,P,nt[0].width,nt[0].height,J.depth);for(let it=0,$t=nt.length;it<$t;it++)if(q=nt[it],M.format!==Nn)if(ct!==null)if(rt){if(mt)if(M.layerUpdates.size>0){let Ct=ih(q.width,q.height,M.format,M.type);for(let gt of M.layerUpdates){let Zt=q.data.subarray(gt*Ct/q.data.BYTES_PER_ELEMENT,(gt+1)*Ct/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,gt,q.width,q.height,1,ct,Zt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,q.width,q.height,J.depth,ct,q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,P,q.width,q.height,J.depth,0,q.data,0,0);else Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,q.width,q.height,J.depth,ct,wt,q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,P,q.width,q.height,J.depth,0,ct,wt,q.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{rt&&pt&&e.texStorage2D(i.TEXTURE_2D,zt,P,nt[0].width,nt[0].height);for(let it=0,$t=nt.length;it<$t;it++)q=nt[it],M.format!==Nn?ct!==null?rt?mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,q.width,q.height,ct,q.data):e.compressedTexImage2D(i.TEXTURE_2D,it,P,q.width,q.height,0,q.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?mt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,q.width,q.height,ct,wt,q.data):e.texImage2D(i.TEXTURE_2D,it,P,q.width,q.height,0,ct,wt,q.data)}else if(M.isDataArrayTexture)if(rt){if(pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,P,J.width,J.height,J.depth),mt)if(M.layerUpdates.size>0){let it=ih(J.width,J.height,M.format,M.type);for(let $t of M.layerUpdates){let Ct=J.data.subarray($t*it/J.data.BYTES_PER_ELEMENT,($t+1)*it/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$t,J.width,J.height,1,ct,wt,Ct)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ct,wt,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,J.width,J.height,J.depth,0,ct,wt,J.data);else if(M.isData3DTexture)rt?(pt&&e.texStorage3D(i.TEXTURE_3D,zt,P,J.width,J.height,J.depth),mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ct,wt,J.data)):e.texImage3D(i.TEXTURE_3D,0,P,J.width,J.height,J.depth,0,ct,wt,J.data);else if(M.isFramebufferTexture){if(pt)if(rt)e.texStorage2D(i.TEXTURE_2D,zt,P,J.width,J.height);else{let it=J.width,$t=J.height;for(let Ct=0;Ct<zt;Ct++)e.texImage2D(i.TEXTURE_2D,Ct,P,it,$t,0,ct,wt,null),it>>=1,$t>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let it=i.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==it){it.appendChild(J),p.add(M),it.onpaint=Zt=>{let Ie=Zt.changedElements;for(let Fn of p)Ie.includes(Fn.image)&&(Fn.needsUpdate=!0)},it.requestPaint();return}let $t;try{$t=it.getElementImageDefaultSize(J)}catch(Zt){if(Zt.name!=="InvalidStateError")throw Zt;it.requestPaint();return}let Ct=Math.ceil($t.width),gt=Math.ceil($t.height);if(Ct===0||gt===0)return;(pt||A.__width!==Ct||A.__height!==gt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ct,gt,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Ct,A.__height=gt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Ct,height:gt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(nt.length>0){if(rt&&pt){let it=Xt(nt[0]);e.texStorage2D(i.TEXTURE_2D,zt,P,it.width,it.height)}for(let it=0,$t=nt.length;it<$t;it++)q=nt[it],rt?mt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,ct,wt,q):e.texImage2D(i.TEXTURE_2D,it,P,ct,wt,q);M.generateMipmaps=!1}else if(rt){if(pt){let it=Xt(J);e.texStorage2D(i.TEXTURE_2D,zt,P,it.width,it.height)}mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct,wt,J)}else e.texImage2D(i.TEXTURE_2D,0,P,ct,wt,J);S(M)&&M.mipmapsAutoUpdate===!0&&y(et),ut.__version=ot.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Tn(A,M,k){if(M.image.length!==6)return;let et=ve(A,M),j=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+k);let ot=n.get(j);if(j.version!==ot.__version||et===!0){e.activeTexture(i.TEXTURE0+k);let ut=re.getPrimaries(re.workingColorSpace),Z=M.colorSpace===xi?null:re.getPrimaries(M.colorSpace),J=M.colorSpace===xi||ut===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ct=M.isCompressedTexture||M.image[0].isCompressedTexture,wt=M.image[0]&&M.image[0].isDataTexture,P=[];for(let gt=0;gt<6;gt++)!ct&&!wt?P[gt]=v(M.image[gt],!0,s.maxCubemapSize):P[gt]=wt?M.image[gt].image:M.image[gt],P[gt]=kt(M,P[gt]);let q=P[0],nt=r.convert(M.format,M.colorSpace),rt=r.convert(M.type),pt=w(M.internalFormat,nt,rt,M.normalized,M.colorSpace),mt=M.isVideoTexture!==!0,zt=ot.__version===void 0||et===!0,it=j.dataReady,$t=T(M,q);de(i.TEXTURE_CUBE_MAP,M);let Ct;if(M.isDepthTexture){if(pt=x(M.format===ii,M.type),zt)if(mt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,pt,q.width,q.height);else for(let gt=0;gt<6;gt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,pt,q.width,q.height,0,nt,rt,null)}else if(ct){mt&&zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,pt,q.width,q.height);for(let gt=0;gt<6;gt++){Ct=P[gt].mipmaps;for(let Zt=0;Zt<Ct.length;Zt++){let Ie=Ct[Zt];M.format!==Nn?nt!==null?mt?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Zt,0,0,Ie.width,Ie.height,nt,Ie.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Zt,pt,Ie.width,Ie.height,0,Ie.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Zt,0,0,Ie.width,Ie.height,nt,rt,Ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Zt,pt,Ie.width,Ie.height,0,nt,rt,Ie.data)}}}else{if(Ct=M.mipmaps,mt&&zt){Ct.length>0&&$t++;let gt=Xt(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,pt,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(wt){mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,P[gt].width,P[gt].height,nt,rt,P[gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,pt,P[gt].width,P[gt].height,0,nt,rt,P[gt].data);for(let Zt=0;Zt<Ct.length;Zt++){let Fn=Ct[Zt].image[gt].image;mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Zt+1,0,0,Fn.width,Fn.height,nt,rt,Fn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Zt+1,pt,Fn.width,Fn.height,0,nt,rt,Fn.data)}}else{mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,nt,rt,P[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,pt,nt,rt,P[gt]);for(let Zt=0;Zt<Ct.length;Zt++){let Ie=Ct[Zt];mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Zt+1,0,0,nt,rt,Ie.image[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Zt+1,pt,nt,rt,Ie.image[gt])}}}S(M)&&M.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ot.__version=j.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function ye(A,M,k,et,j,ot){let ut=r.convert(k.format,k.colorSpace),Z=r.convert(k.type),J=w(k.internalFormat,ut,Z,k.normalized,k.colorSpace),ct=n.get(M),wt=n.get(k);if(wt.__renderTarget=M,!ct.__hasExternalTextures){let P=Math.max(1,M.width>>ot),q=Math.max(1,M.height>>ot);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,ot,J,P,q,M.depth,0,ut,Z,null):e.texImage2D(j,ot,J,P,q,0,ut,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),ht(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,j,wt.__webglTexture,0,Se(M)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,j,wt.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Un(A,M,k){if(i.bindRenderbuffer(i.RENDERBUFFER,A),M.depthBuffer){let et=M.depthTexture,j=et&&et.isDepthTexture?et.type:null,ot=x(M.stencilBuffer,j),ut=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ht(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se(M),ot,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se(M),ot,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ot,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,A)}else{let et=M.textures;for(let j=0;j<et.length;j++){let ot=et[j],ut=r.convert(ot.format,ot.colorSpace),Z=r.convert(ot.type),J=w(ot.internalFormat,ut,Z,ot.normalized,ot.colorSpace);ht(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se(M),J,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se(M),J,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,J,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Je(A,M,k){let et=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(M.depthTexture);j.__renderTarget=M;let ot=et?M.depthTexture.image[0]:M.depthTexture.image;(!j.__webglTexture||ot.width!==M.width||ot.height!==M.height)&&(ot.width=M.width,ot.height=M.height,M.depthTexture.needsUpdate=!0),et?vt(M.depthTexture,0):lt(M.depthTexture,0);let ut=j.__webglTexture,Z=Se(M),J=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,ct=M.depthTexture.format===ii?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Kn)ht(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,J,ut,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ct,J,ut,0);else if(M.depthTexture.format===ii)ht(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,J,ut,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ct,J,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function vn(A){let M=n.get(A),k=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let et=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),et){let j=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,et.removeEventListener("dispose",j)};et.addEventListener("dispose",j),M.__depthDisposeCallback=j}M.__boundDepthTexture=et}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(k)for(let et=0;et<6;et++)Je(M.__webglFramebuffer[et],A,et);else A.texture.mipmaps.length>0?Je(M.__webglFramebuffer[0],A,0):Je(M.__webglFramebuffer,A,0);else if(k){M.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[et]),M.__webglDepthbuffer[et]===void 0)M.__webglDepthbuffer[et]=i.createRenderbuffer(),Un(M.__webglDepthbuffer[et],A,!1);else{let j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=M.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ot)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Un(M.__webglDepthbuffer,A,!1);else{let j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function En(A,M,k){let et=n.get(A);M!==void 0&&ye(et.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&vn(A)}function An(A){let M=A.texture,k=n.get(A),et=n.get(M);A.addEventListener("dispose",F),C(A);let j=A.textures,ot=A.isWebGLCubeRenderTarget===!0,ut=j.length>1;if(ut||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=M.version,a.memory.textures++),ot){k.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(M.mipmaps.length>0){k.__webglFramebuffer[Z]=[];for(let J=0;J<M.mipmaps.length;J++)k.__webglFramebuffer[Z][J]=i.createFramebuffer()}else k.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(M.mipmaps.length>0){k.__webglFramebuffer=[];for(let Z=0;Z<M.mipmaps.length;Z++)k.__webglFramebuffer[Z]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(ut)for(let Z=0,J=j.length;Z<J;Z++){let ct=n.get(j[Z]);ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&ht(A)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Z=0;Z<j.length;Z++){let J=j[Z];k.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[Z]);let ct=r.convert(J.format,J.colorSpace),wt=r.convert(J.type),P=w(J.internalFormat,ct,wt,J.normalized,J.colorSpace,A.isXRRenderTarget===!0),q=Se(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,P,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,k.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Un(k.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),de(i.TEXTURE_CUBE_MAP,M);for(let Z=0;Z<6;Z++)if(M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)ye(k.__webglFramebuffer[Z][J],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else ye(k.__webglFramebuffer[Z],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);S(M)?y(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let Z=0,J=j.length;Z<J;Z++){let ct=j[Z],wt=n.get(ct),P=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(P=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,wt.__webglTexture),de(P,ct),ye(k.__webglFramebuffer,A,ct,i.COLOR_ATTACHMENT0+Z,P,0),S(ct)&&y(P)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Z=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,et.__webglTexture),de(Z,M),M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)ye(k.__webglFramebuffer[J],A,M,i.COLOR_ATTACHMENT0,Z,J);else ye(k.__webglFramebuffer,A,M,i.COLOR_ATTACHMENT0,Z,0);S(M)?y(Z):M.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&vn(A)}function N(A){let M=A.textures;for(let k=0,et=M.length;k<et;k++){let j=M[k];if(S(j)&&j.mipmapsAutoUpdate===!0){let ot=E(A),ut=n.get(j).__webglTexture;e.bindTexture(ot,ut),y(ot),e.unbindTexture()}}}let Rn=[];function Me(A){if(A.samples>0){if(ht(A)===!1){let M=A.textures,k=A.width,et=A.height,j=i.COLOR_BUFFER_BIT,ot=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(A),Z=M.length>1;if(Z)for(let ct=0;ct<M.length;ct++)e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let ct=0;ct<M.length;ct++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[ct]);let wt=n.get(M[ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,wt,0)}i.blitFramebuffer(0,0,k,et,0,0,k,et,j,i.NEAREST),l===!0&&(Rn.length=0,Rn.push(i.COLOR_ATTACHMENT0+ct),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Rn.push(ot),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Rn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let ct=0;ct<M.length;ct++){e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,ut.__webglColorRenderbuffer[ct]);let wt=n.get(M[ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let M=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Se(A){return Math.min(s.maxSamples,A.samples)}function ht(A){let M=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Fe(A){let M=a.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function kt(A,M){let k=A.colorSpace,et=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==Zi&&k!==xi&&(re.getTransfer(k)===ue?(et!==Nn||j!==mn)&&Ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",k)),M}function Xt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Kt,this.resetTextureUnits=Q,this.getTextureUnits=_t,this.setTextureUnits=bt,this.setTexture2D=lt,this.setTexture2DArray=St,this.setTexture3D=Ft,this.setTextureCube=vt,this.rebindTextures=En,this.setupRenderTarget=An,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=vn,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=ht,this.dispose=G}function p_(i,t){function e(n,s=xi){let r,a=re.getTransfer(s);if(n===mn)return i.UNSIGNED_BYTE;if(n===bo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Gc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hc)return i.BYTE;if(n===Vc)return i.SHORT;if(n===Ws)return i.UNSIGNED_SHORT;if(n===So)return i.INT;if(n===Wn)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===bn)return i.HALF_FLOAT;if(n===Xc)return i.ALPHA;if(n===qc)return i.RGB;if(n===Nn)return i.RGBA;if(n===Kn)return i.DEPTH_COMPONENT;if(n===ii)return i.DEPTH_STENCIL;if(n===To)return i.RED;if(n===Eo)return i.RED_INTEGER;if(n===Fi)return i.RG;if(n===Ao)return i.RG_INTEGER;if(n===Ro)return i.RGBA_INTEGER;if(n===Gr||n===Wr||n===Xr||n===qr)if(a===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Gr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Gr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Co||n===Po||n===Io||n===Lo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Co)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Po)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Io)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Lo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Do||n===No||n===Uo||n===Fo||n===Oo||n===Yr||n===Bo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Do||n===No)return a===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Uo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Fo)return r.COMPRESSED_R11_EAC;if(n===Oo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Yr)return r.COMPRESSED_RG11_EAC;if(n===Bo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ko||n===zo||n===Ho||n===Vo||n===Go||n===Wo||n===Xo||n===qo||n===Yo||n===$o||n===Zo||n===Jo||n===Ko||n===jo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ko)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ho)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Go)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$o)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ko)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qo||n===tl||n===el)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Qo)return a===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===el)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nl||n===il||n===$r||n===sl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===nl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$r)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var m_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g_=`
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

}`,_h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ir(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new un({vertexShader:m_,fragmentShader:g_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pt(new Ne(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vh=class extends jn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,u=null,d=null,g=null,_=typeof XRWebGLBinding<"u",m=new _h,f={},v=e.getContextAttributes(),S=null,y=null,E=[],w=[],x=new Ut,T=null,C=null,R=new Be;R.viewport=new oe;let U=new Be;U.viewport=new oe;let F=[R,U],D=new _o,B=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let lt=E[$];return lt===void 0&&(lt=new Ns,E[$]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function($){let lt=E[$];return lt===void 0&&(lt=new Ns,E[$]=lt),lt.getGripSpace()},this.getHand=function($){let lt=E[$];return lt===void 0&&(lt=new Ns,E[$]=lt),lt.getHandSpace()};function Y($){let lt=w.indexOf($.inputSource);if(lt===-1)return;let St=E[lt];St!==void 0&&(St.update($.inputSource,$.frame,c||a),St.dispatchEvent({type:$.type,data:$.inputSource}))}function V(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",K);for(let $=0;$<E.length;$++){let lt=w[$];lt!==null&&(w[$]=null,E[$].disconnect(lt))}B=null,G=null,m.reset();for(let $ in f)delete f[$];if(t.setRenderTarget(S),d=null,u=null,p=null,s=null,y=null,Kt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(x.width,x.height,!1),C!==null){let $=C.camera;$.fov=C.fov,$.zoom=C.zoom,$.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",V),s.addEventListener("inputsourceschange",K),v.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Ft=null,vt=null;v.depth&&(vt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=v.stencil?ii:Kn,Ft=v.stencil?ss:Wn);let Yt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};p=this.getBinding(),u=p.createProjectionLayer(Yt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new je(u.textureWidth,u.textureHeight,{format:Nn,type:mn,depthTexture:new mi(u.textureWidth,u.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let St={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new je(d.framebufferWidth,d.framebufferHeight,{format:Nn,type:mn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Kt.setContext(s),Kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K($){for(let lt=0;lt<$.removed.length;lt++){let St=$.removed[lt],Ft=w.indexOf(St);Ft>=0&&(w[Ft]=null,E[Ft].disconnect(St))}for(let lt=0;lt<$.added.length;lt++){let St=$.added[lt],Ft=w.indexOf(St);if(Ft===-1){for(let Yt=0;Yt<E.length;Yt++)if(Yt>=w.length){w.push(St),Ft=Yt;break}else if(w[Yt]===null){w[Yt]=St,Ft=Yt;break}if(Ft===-1)break}let vt=E[Ft];vt&&vt.connect(St)}}function X($,lt){lt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(lt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let lt=$.near,St=$.far;m.texture!==null&&(m.depthNear>0&&(lt=m.depthNear),m.depthFar>0&&(St=m.depthFar)),D.near=U.near=R.near=lt,D.far=U.far=R.far=St,(B!==D.near||G!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),B=D.near,G=D.far),D.layers.mask=$.layers.mask|6,R.layers.mask=D.layers.mask&-5,U.layers.mask=D.layers.mask&-3;let Ft=$.parent,vt=D.cameras;X(D,Ft);for(let Yt=0;Yt<vt.length;Yt++)X(vt[Yt],Ft);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&$.isPerspectiveCamera&&(C={camera:$,fov:$.fov,zoom:$.zoom}),Q($,D,Ft)};function Q($,lt,St){St===null?$.matrix.copy(lt.matrixWorld):($.matrix.copy(St.matrixWorld),$.matrix.invert(),$.matrix.multiply(lt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(lt.projectionMatrix),$.projectionMatrixInverse.copy(lt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=vr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function($){return f[$]};let _t=null;function bt($,lt){if(h=lt.getViewerPose(c||a),g=lt,h!==null){let St=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Ft=!1;St.length!==D.cameras.length&&(D.cameras.length=0,Ft=!0);for(let Bt=0;Bt<St.length;Bt++){let de=St[Bt],ve=null;if(d!==null)ve=d.getViewport(de);else{let Ze=p.getViewSubImage(u,de);ve=Ze.viewport,Bt===0&&(t.setRenderTargetTextures(y,Ze.colorTexture,Ze.depthStencilTexture),t.setRenderTarget(y))}let ie=F[Bt];ie===void 0&&(ie=new Be,ie.layers.enable(Bt),ie.viewport=new oe,F[Bt]=ie),ie.matrix.fromArray(de.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(de.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(ve.x,ve.y,ve.width,ve.height),Bt===0&&(D.matrix.copy(ie.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ft===!0&&D.cameras.push(ie)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){p=n.getBinding();let Bt=p.getDepthInformation(St[0]);Bt&&Bt.isValid&&Bt.texture&&m.init(Bt,s.renderState)}if(vt&&vt.includes("camera-access")&&_){t.state.unbindTexture(),p=n.getBinding();for(let Bt=0;Bt<St.length;Bt++){let de=St[Bt].camera;if(de){let ve=f[de];ve||(ve=new Ir,f[de]=ve);let ie=p.getCameraImage(de);ve.sourceTexture=ie}}}}for(let St=0;St<E.length;St++){let Ft=w[St],vt=E[St];Ft!==null&&vt!==void 0&&vt.update(Ft,lt,c||a)}_t&&_t($,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),g=null}let Kt=new Od;Kt.setAnimationLoop(bt),this.setAnimationLoop=function($){_t=$},this.dispose=function(){}}},x_=new qt,Yd=new Gt;Yd.set(-1,0,0,0,1,0,0,0,1);function __(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,th(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,v,S,y){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(m,f):f.isMeshLambertMaterial?(r(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(m,f),p(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(m,f),u(m,f),f.isMeshPhysicalMaterial&&d(m,f,y)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,v,S):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===ke&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===ke&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let v=t.get(f),S=v.envMap,y=v.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(x_.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Yd),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,v,S){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*v,m.scale.value=S*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function p(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function d(m,f,v){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ke&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){let v=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function v_(i,t,e,n){let s={},r={};function a(v,S){let y=S.program;n.uniformBlockBinding(v,y,s[v.id])}function o(v,S){let y=s[v.id];y===void 0&&(g(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",m));let E=S.program;n.updateUBOMapping(v,E);let w=t.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){let S=i.createBuffer(),y=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,y,E),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(v){let S=s[v.id],y=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let w=0,x=y.length;w<x;w++){let T=y[w];if(Array.isArray(T))for(let C=0,R=T.length;C<R;C++)h(T[C],w,C,E);else h(T,w,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,S,y,E){if(u(v,S,y,E)===!0){let w=v.__offset,x=v.value;if(Array.isArray(x)){let T=0;for(let C=0;C<x.length;C++){let R=x[C],U=_(R,!0);p(R,v.__data,T),T+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else p(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function p(v,S,y){typeof v=="number"||typeof v=="boolean"?S[y]=v:v.isMatrix3?(S[y]=v.elements[0],S[y+1]=v.elements[1],S[y+2]=v.elements[2],S[y+3]=0,S[y+4]=v.elements[3],S[y+5]=v.elements[4],S[y+6]=v.elements[5],S[y+7]=0,S[y+8]=v.elements[6],S[y+9]=v.elements[7],S[y+10]=v.elements[8],S[y+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-y),y):v.toArray(S,y)}function u(v,S,y,E){let w=v.value,x=S+"_"+y;if(Array.isArray(w)){E[x]===void 0&&(E[x]=[]);let T=E[x],C=!1;for(let R=0;R<w.length;R++)d(w[R],T,R)===!0&&(C=!0);return C}return d(w,E,x)}function d(v,S,y){if(S[y]===void 0)return typeof v=="number"||typeof v=="boolean"?S[y]=v:ArrayBuffer.isView(v)?S[y]=v.slice():S[y]=v.clone(),!0;{let E=S[y];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return S[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function g(v){let S=v.uniforms,y=0,E=16;for(let x=0,T=S.length;x<T;x++){let C=Array.isArray(S[x])?S[x]:[S[x]];for(let R=0,U=C.length;R<U;R++){let F=C[R],D=Array.isArray(F.value)?F.value:[F.value],B=Array.isArray(S[x])||Array.isArray(F.value),G=y;for(let V=0,K=D.length;V<K;V++){let X=D[V],Q=_(X,B),_t=y%E,bt=_t%Q.boundary,Kt=_t+bt;y+=bt,Kt!==0&&E-Kt<Q.storage&&(y+=E-Kt),V===0&&(G=y),y+=Q.storage}let Y=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new Y((y-G)/Float32Array.BYTES_PER_ELEMENT),F.__offset=G}}let w=y%E;return w>0&&(y+=E-w),v.__size=y,v.__cache={},this}function _(v,S){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Ot("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let S=v.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:f}}var y_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),si=null;function M_(){return si===null&&(si=new Fs(y_,16,16,Fi,bn),si.name="DFG_LUT",si.minFilter=Xe,si.magFilter=Xe,si.wrapS=Jn,si.wrapT=Jn,si.generateMipmaps=!1,si.needsUpdate=!0),si}var hl=class{constructor(t={}){let{canvas:e=ld(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:d=mn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let _=d,m=new Set([Ro,Ao,Eo]),f=new Set([mn,Wn,Ws,ss,bo,wo]),v=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,w=null,x=[],T=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Dn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,F=null,D=null,B=null,G=null;this._outputColorSpace=Ke;let Y=0,V=0,K=null,X=-1,Q=null,_t=new oe,bt=new oe,Kt=null,$=new It(0),lt=0,St=e.width,Ft=e.height,vt=1,Yt=null,Pe=null,Bt=new oe(0,0,St,Ft),de=new oe(0,0,St,Ft),ve=!1,ie=new Ci,Ze=new no,Ee=!1,Tn=!1,ye=new qt,Un=new O,Je=new oe,vn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},En=!1;function An(){return K===null?vt:1}let N=n;function Rn(b,L){return e.getContext(b,L)}let Me,Se,ht,Fe,kt,Xt,A,M,k,et,j,ot,ut,Z,J,ct,wt,P,q,nt,rt,pt,mt;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",gt,!1),N===null){let L="webgl2";if(N=Rn(L,b),N===null)throw Rn(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}zt()}catch(b){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Ht("WebGLRenderer: "+b.message),b}function zt(){Me=new L0(N),Me.init(),rt=new p_(N,Me),Se=new M0(N,Me,t,rt),ht=new d_(N,Me),Se.reversedDepthBuffer&&u&&ht.buffers.depth.setReversed(!0),D=N.createFramebuffer(),B=N.createFramebuffer(),G=N.createFramebuffer(),Fe=new U0(N),kt=new jx,Xt=new f_(N,Me,ht,kt,Se,rt,Fe),A=new I0(R),M=new Np(N),pt=new v0(N,M),k=new D0(N,M,Fe,pt),et=new O0(N,k,M,pt,Fe),P=new F0(N,Se,Xt),J=new S0(kt),j=new Kx(R,A,Me,Se,pt,J),ot=new __(R,kt),ut=new t_,Z=new a_(Me),wt=new _0(R,A,ht,et,g,l),ct=new u_(R,et,Se),mt=new v_(N,Fe,Se,ht),q=new y0(N,Me,Fe),nt=new N0(N,Me,Fe),Fe.programs=j.programs,R.capabilities=Se,R.extensions=Me,R.properties=kt,R.renderLists=ut,R.shadowMap=ct,R.state=ht,R.info=Fe}_!==mn&&(C=new k0(_,e.width,e.height,o,s,r));let it=new vh(R,N);this.xr=it,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let b=Me.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Me.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(b){b===void 0||b===vt||(vt=b,this.setSize(St,Ft,!1))},this.getSize=function(b){return b.set(St,Ft)},this.setSize=function(b,L,W=!0){if(it.isPresenting){Ot("WebGLRenderer: Can't change size while VR device is presenting.");return}St=b,Ft=L,e.width=Math.floor(b*vt),e.height=Math.floor(L*vt),W===!0&&(e.style.width=b+"px",e.style.height=L+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,b,L)},this.getDrawingBufferSize=function(b){return b.set(St*vt,Ft*vt).floor()},this.setDrawingBufferSize=function(b,L,W){St=b,Ft=L,vt=W,e.width=Math.floor(b*W),e.height=Math.floor(L*W),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,b,L)},this.setEffects=function(b){if(_===mn){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let L=0;L<b.length;L++)if(b[L].isOutputPass===!0){Ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(_t)},this.getViewport=function(b){return b.copy(Bt)},this.setViewport=function(b,L,W,z){b.isVector4?Bt.set(b.x,b.y,b.z,b.w):Bt.set(b,L,W,z),ht.viewport(_t.copy(Bt).multiplyScalar(An()).round())},this.getScissor=function(b){return b.copy(de)},this.setScissor=function(b,L,W,z){b.isVector4?de.set(b.x,b.y,b.z,b.w):de.set(b,L,W,z),ht.scissor(bt.copy(de).multiplyScalar(An()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(b){ht.setScissorTest(ve=b)},this.setOpaqueSort=function(b){Yt=b},this.setTransparentSort=function(b){Pe=b},this.getClearColor=function(b){return b.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(b=!0,L=!0,W=!0){let z=0;if(b){let H=!1;if(K!==null){let dt=K.texture.format;H=m.has(dt)}if(H){let dt=K.texture.type,Tt=f.has(dt),ft=wt.getClearColor(),yt=wt.getClearAlpha(),Nt=ft.r,Vt=ft.g,se=ft.b;Tt?(v[0]=Nt,v[1]=Vt,v[2]=se,v[3]=yt,N.clearBufferuiv(N.COLOR,0,v)):(S[0]=Nt,S[1]=Vt,S[2]=se,S[3]=yt,N.clearBufferiv(N.COLOR,0,S))}else z|=N.COLOR_BUFFER_BIT}L&&(z|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&N.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),F=b},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),C!==null&&C.dispose(),wt.dispose(),ut.dispose(),Z.dispose(),Xt.dispose(),kt.dispose(),A.dispose(),et.dispose(),k.dispose(),pt.dispose(),mt.dispose(),j.dispose(),it.dispose(),it.removeEventListener("sessionstart",Oh),it.removeEventListener("sessionend",Bh),Hi.stop()};function $t(b){b.preventDefault(),jc("WebGLRenderer: Context Lost."),U=!0}function Ct(){jc("WebGLRenderer: Context Restored."),U=!1;let b=Fe.autoReset,L=ct.enabled,W=ct.autoUpdate,z=ct.needsUpdate,H=ct.type;zt(),Fe.autoReset=b,ct.enabled=L,ct.autoUpdate=W,ct.needsUpdate=z,ct.type=H}function gt(b){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Zt(b){let L=b.target;L.removeEventListener("dispose",Zt),Ie(L)}function Ie(b){Fn(b),kt.remove(b)}function Fn(b){let L=kt.get(b).programs;L!==void 0&&(L.forEach(function(W){j.releaseProgram(W)}),(b.isShaderMaterial||b.isNodeMaterial)&&j.releaseShaderCache(b))}this.renderBufferDirect=function(b,L,W,z,H,dt){L===null&&(L=vn);let Tt=H.isMesh&&H.matrixWorld.determinantAffine()<0,ft=Hf(b,L,W,z,H);ht.setMaterial(z,Tt);let yt=W.index,Nt=1;if(z.wireframe===!0){if(yt=k.getWireframeAttribute(W),yt===void 0)return;Nt=2}let Vt=W.drawRange,se=W.attributes.position,Rt=Vt.start*Nt,jt=(Vt.start+Vt.count)*Nt;dt!==null&&(Rt=Math.max(Rt,dt.start*Nt),jt=Math.min(jt,(dt.start+dt.count)*Nt)),yt!==null?(Rt=Math.max(Rt,0),jt=Math.min(jt,yt.count)):se!=null&&(Rt=Math.max(Rt,0),jt=Math.min(jt,se.count));let Ae=jt-Rt;if(Ae<0||Ae===1/0)return;pt.setup(H,z,ft,W,yt);let me,fe=q;if(yt!==null&&(me=M.get(yt),fe=nt,fe.setIndex(me)),H.isMesh)z.wireframe===!0?(ht.setLineWidth(z.wireframeLinewidth*An()),fe.setMode(N.LINES)):fe.setMode(N.TRIANGLES);else if(H.isLine){let tn=z.linewidth;tn===void 0&&(tn=1),ht.setLineWidth(tn*An()),H.isLineSegments?fe.setMode(N.LINES):H.isLineLoop?fe.setMode(N.LINE_LOOP):fe.setMode(N.LINE_STRIP)}else H.isPoints?fe.setMode(N.POINTS):H.isSprite&&fe.setMode(N.TRIANGLES);if(H.isBatchedMesh)if(Me.get("WEBGL_multi_draw"))fe.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let tn=H._multiDrawStarts,Et=H._multiDrawCounts,cn=H._multiDrawCount,he=yt?M.get(yt).bytesPerElement:1,Vi=kt.get(z).currentProgram.getUniforms();for(let en=0;en<cn;en++)Vi.setValue(N,"_gl_DrawID",en),fe.render(tn[en]/he,Et[en])}else if(H.isInstancedMesh)fe.renderInstances(Rt,Ae,H.count);else if(W.isInstancedBufferGeometry){let tn=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Et=Math.min(W.instanceCount,tn);fe.renderInstances(Rt,Ae,Et)}else fe.render(Rt,Ae)};function Fh(b,L,W,z){F!==null&&b.isNodeMaterial&&F.setObject(z,b),Ee===!0&&J.setState(b,W,!1),b.transparent===!0&&b.side===pn&&b.forceSinglePass===!1?(b.side=ke,b.needsUpdate=!0,lr(b,L,z),b.side=Ni,b.needsUpdate=!0,lr(b,L,z),b.side=pn):lr(b,L,z)}this.compile=function(b,L,W=null){W===null&&(W=b),F!==null&&F.renderStart(b,L,W),w=Z.get(W),w.init(L),T.push(w),W.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),b!==W&&b.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),w.setupLights(),F!==null&&F.updateLights(w.state.lightsArray),Tn=this.localClippingEnabled,Ee=J.init(this.clippingPlanes,Tn),Ee===!0&&J.setGlobalState(this.clippingPlanes,L),F!==null&&ct.render(w.state.shadowsArray,W,L);let z=new Set;return b.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let dt=H.material;if(dt)if(Array.isArray(dt))for(let Tt=0;Tt<dt.length;Tt++){let ft=dt[Tt];Fh(ft,W,L,H),z.add(ft)}else Fh(dt,W,L,H),z.add(dt)}),w=T.pop(),F!==null&&F.renderEnd(),z},this.compileAsync=function(b,L,W=null){let z=this.compile(b,L,W);return new Promise(H=>{function dt(){if(z.forEach(function(Tt){let yt=kt.get(Tt).currentProgram;(yt===void 0||yt.isReady())&&z.delete(Tt)}),z.size===0){H(b);return}setTimeout(dt,10)}Me.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let Vl=null;function kf(b){Vl&&Vl(b)}function Oh(){Hi.stop()}function Bh(){Hi.start()}let Hi=new Od;Hi.setAnimationLoop(kf),typeof self<"u"&&Hi.setContext(self),this.setAnimationLoop=function(b){Vl=b,it.setAnimationLoop(b),b===null?Hi.stop():Hi.start()},it.addEventListener("sessionstart",Oh),it.addEventListener("sessionend",Bh),this.render=function(b,L){if(L!==void 0&&L.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;F!==null&&F.renderStart(b,L);let W=it.enabled===!0&&it.isPresenting===!0,z=C!==null&&(K===null||W)&&C.begin(R,K);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(L),L=it.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,L,K),w=Z.get(b,T.length),w.init(L),w.state.textureUnits=Xt.getTextureUnits(),T.push(w),ye.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?Ze.setFromArrayCamera(L):ie.setFromProjectionMatrix(ye,Pn,L.reversedDepth),Tn=this.localClippingEnabled,Ee=J.init(this.clippingPlanes,Tn),E=ut.get(b,x.length),E.init(),x.push(E),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let Tt=R.xr.getDepthSensingMesh();Tt!==null&&Gl(Tt,L,-1/0,R.sortObjects)}Gl(b,L,0,R.sortObjects),E.finish(),F!==null&&F.updateLights(w.state.lightsArray),R.sortObjects===!0&&E.sort(Yt,Pe),En=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,En&&wt.addToRenderList(E,b),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&J.beginShadows();let H=w.state.shadowsArray;if(ct.render(H,b,L),Ee===!0&&J.endShadows(),(z&&C.hasRenderPass())===!1){let Tt=E.opaque,ft=E.transmissive;if(w.setupLights(),L.isArrayCamera){let yt=L.cameras;if(ft.length>0)for(let Nt=0,Vt=yt.length;Nt<Vt;Nt++){let se=yt[Nt];zh(Tt,ft,b,se)}En&&wt.render(b);for(let Nt=0,Vt=yt.length;Nt<Vt;Nt++){let se=yt[Nt];kh(E,b,se,se.viewport)}}else ft.length>0&&zh(Tt,ft,b,L),En&&wt.render(b),kh(E,b,L)}K!==null&&V===0&&(Xt.updateMultisampleRenderTarget(K),Xt.updateRenderTargetMipmap(K)),z&&C.end(R),b.isScene===!0&&b.onAfterRender(R,b,L),pt.resetDefaultState(),X=-1,Q=null,T.pop(),T.length>0?(w=T[T.length-1],Xt.setTextureUnits(w.state.textureUnits),Ee===!0&&J.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,F!==null&&F.renderEnd()};function Gl(b,L,W,z){if(b.visible===!1)return;if(b.layers.test(L.layers)){if(b.isGroup)W=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(L);else if(b.isLight)w.pushLight(b),b.castShadow&&w.pushShadow(b);else if(b.isSprite){let Tt=L.isArrayCamera?Ze:ie;if(!b.frustumCulled||b.intersectsFrustum(Tt)){z&&Je.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ye);let ft=et.update(b),yt=b.material;yt.visible&&E.push(b,ft,yt,W,Je.z,null,L)}}else if(b.isMesh||b.isLine||b.isPoints){let Tt=L.isArrayCamera?Ze:ie;if(!b.frustumCulled||b.intersectsFrustum(Tt)){let ft=et.update(b),yt=b.material;if(z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Je.copy(b.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Je.copy(ft.boundingSphere.center)),Je.applyMatrix4(b.matrixWorld).applyMatrix4(ye)),Array.isArray(yt)){let Nt=ft.groups;for(let Vt=0,se=Nt.length;Vt<se;Vt++){let Rt=Nt[Vt],jt=yt[Rt.materialIndex];jt&&jt.visible&&E.push(b,ft,jt,W,Je.z,Rt,L)}}else yt.visible&&E.push(b,ft,yt,W,Je.z,null,L)}}}let dt=b.children;for(let Tt=0,ft=dt.length;Tt<ft;Tt++)Gl(dt[Tt],L,W,z)}function kh(b,L,W,z){let{opaque:H,transmissive:dt,transparent:Tt}=b;w.setupLightsView(W),Ee===!0&&J.setGlobalState(R.clippingPlanes,W),z&&ht.viewport(_t.copy(z)),H.length>0&&ua(H,L,W),dt.length>0&&ua(dt,L,W),Tt.length>0&&ua(Tt,L,W),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function zh(b,L,W,z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[z.id]===void 0){let Rt=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[z.id]=new je(1,1,{generateMipmaps:!0,type:Rt?bn:mn,minFilter:is,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:re.workingColorSpace})}let dt=w.state.transmissionRenderTarget[z.id],Tt=z.viewport||_t;dt.setSize(Tt.z*R.transmissionResolutionScale,Tt.w*R.transmissionResolutionScale);let ft=R.getRenderTarget(),yt=R.getActiveCubeFace(),Nt=R.getActiveMipmapLevel();R.setRenderTarget(dt),R.getClearColor($),lt=R.getClearAlpha(),lt<1&&R.setClearColor(16777215,.5),R.clear(),En&&wt.render(W);let Vt=R.toneMapping;R.toneMapping=Dn;let se=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),w.setupLightsView(z),Ee===!0&&J.setGlobalState(R.clippingPlanes,z),ua(b,W,z),Xt.updateMultisampleRenderTarget(dt),Xt.updateRenderTargetMipmap(dt),Me.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let jt=0,Ae=L.length;jt<Ae;jt++){let me=L[jt],{object:fe,geometry:tn,material:Et,group:cn}=me;if(Et.side===pn&&fe.layers.test(z.layers)){let he=Et.side;Et.side=ke,Et.needsUpdate=!0,Hh(fe,W,z,tn,Et,cn),Et.side=he,Et.needsUpdate=!0,Rt=!0}}Rt===!0&&(Xt.updateMultisampleRenderTarget(dt),Xt.updateRenderTargetMipmap(dt))}R.setRenderTarget(ft,yt,Nt),R.setClearColor($,lt),se!==void 0&&(z.viewport=se),R.toneMapping=Vt}function ua(b,L,W){let z=L.isScene===!0?L.overrideMaterial:null;for(let H=0,dt=b.length;H<dt;H++){let Tt=b[H],{object:ft,geometry:yt,group:Nt}=Tt,Vt=Tt.material;Vt.allowOverride===!0&&z!==null&&(Vt=z),ft.layers.test(W.layers)&&Hh(ft,L,W,yt,Vt,Nt)}}function Hh(b,L,W,z,H,dt){F!==null&&H.isNodeMaterial&&F.setObject(b,H),b.onBeforeRender(R,L,W,z,H,dt),b.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),H.onBeforeRender(R,L,W,z,b,dt),H.transparent===!0&&H.side===pn&&H.forceSinglePass===!1?(H.side=ke,H.needsUpdate=!0,R.renderBufferDirect(W,L,z,H,b,dt),H.side=Ni,H.needsUpdate=!0,R.renderBufferDirect(W,L,z,H,b,dt),H.side=pn):R.renderBufferDirect(W,L,z,H,b,dt),b.onAfterRender(R,L,W,z,H,dt)}function Vh(b){let L=0;for(let W of b)W.texture!==null&&L++;return L}function lr(b,L,W){L.isScene!==!0&&(L=vn);let z=kt.get(b),H=w.state.lights,dt=w.state.shadowsArray,Tt=H.state.version,ft=j.getParameters(b,H.state,dt,L,W,w.state.lightProbeGridArray),yt=j.getProgramCacheKey(ft),Nt=z.programs;z.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?L.environment:null,z.fog=L.fog;let Vt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;z.envMap=A.get(b.envMap||z.environment,Vt),z.envMapRotation=z.environment!==null&&b.envMap===null?L.environmentRotation:b.envMapRotation,Nt===void 0&&(b.addEventListener("dispose",Zt),Nt=new Map,z.programs=Nt,z.programVariants=new Map);let se=Nt.get(yt);if(se!==void 0){if(z.currentProgram===se&&z.lightsStateVersion===Tt)return Wh(b,ft),se}else ft.uniforms=j.getUniforms(b),F!==null&&b.isNodeMaterial&&F.build(b,W,ft),b.onBeforeCompile(ft,R),se=j.acquireProgram(ft,yt),Nt.set(yt,se),z.uniforms=ft.uniforms;let Rt=z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Rt.clippingPlanes=J.uniform),Wh(b,ft),z.needsLights=Gf(b),z.lightsStateVersion=Tt,z.needsLights&&(Rt.ambientLightColor.value=H.state.ambient,Rt.sunLights.value=H.state.sun,Rt.sunLightShadows.value=H.state.sunShadow,Rt.directionalLights.value=H.state.directional,Rt.directionalLightShadows.value=H.state.directionalShadow,Rt.spotLights.value=H.state.spot,Rt.spotLightShadows.value=H.state.spotShadow,Rt.rectAreaLights.value=H.state.rectArea,Rt.ltc_1.value=H.state.rectAreaLTC1,Rt.ltc_2.value=H.state.rectAreaLTC2,Rt.pointLights.value=H.state.point,Rt.pointLightShadows.value=H.state.pointShadow,Rt.hemisphereLights.value=H.state.hemi,Rt.sunShadowMatrix.value=H.state.sunShadowMatrix,Rt.sunShadowCascade.value=H.state.sunShadowCascade,Rt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Rt.spotLightMatrix.value=H.state.spotLightMatrix,Rt.spotLightMap.value=H.state.spotLightMap,Rt.pointShadowMatrix.value=H.state.pointShadowMatrix),z.numLightProbeGrids=Vh(w.state.lightProbeGridArray),z.currentProgram=se,z.uniformsList=null,se}function zf(b,L,W,z,H){let dt=kt.get(b),Tt=dt.currentProgram.id+","+z+","+H,ft=dt.programVariants.get(Tt);return ft===void 0?(ft=lr(b,L,W),dt.programVariants.set(Tt,ft)):(dt.currentProgram=ft,dt.uniformsList=null,dt.outputColorSpace=z,dt.toneMapping=H),ft}function Gh(b){if(b.uniformsList===null){let L=b.currentProgram.getUniforms();b.uniformsList=qs.seqWithValue(L.seq,b.uniforms)}return b.uniformsList}function Wh(b,L){let W=kt.get(b);W.outputColorSpace=L.outputColorSpace,W.batching=L.batching,W.batchingColor=L.batchingColor,W.instancing=L.instancing,W.instancingColor=L.instancingColor,W.instancingMorph=L.instancingMorph,W.skinning=L.skinning,W.morphTargets=L.morphTargets,W.morphNormals=L.morphNormals,W.morphColors=L.morphColors,W.morphTargetsCount=L.morphTargetsCount,W.numClippingPlanes=L.numClippingPlanes,W.numIntersection=L.numClipIntersection,W.vertexAlphas=L.vertexAlphas,W.vertexTangents=L.vertexTangents,W.toneMapping=L.toneMapping}function Hf(b,L,W,z,H){L.isScene!==!0&&(L=vn),Xt.resetTextureUnits();let dt=L.fog,Tt=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?L.environment:null,ft=K===null?R.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:re.workingColorSpace,yt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Nt=A.get(z.envMap||Tt,yt),Vt=z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,se=!!W.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Rt=!!W.morphAttributes.position,jt=!!W.morphAttributes.normal,Ae=!!W.morphAttributes.color,me=Dn;z.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(me=R.toneMapping);let fe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,tn=fe!==void 0?fe.length:0,Et=kt.get(z),cn=w.state.lights;if(Ee===!0&&(Tn===!0||b!==Q)){let xe=b===Q&&z.id===X;J.setState(z,b,xe)}let he=!1,Vi=!1;z.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==cn.state.version||H.isBatchedMesh&&Et.batching===!1||!H.isBatchedMesh&&Et.batching===!0||H.isBatchedMesh&&Et.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Et.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Et.instancing===!1||!H.isInstancedMesh&&Et.instancing===!0||H.isSkinnedMesh&&Et.skinning===!1||!H.isSkinnedMesh&&Et.skinning===!0||H.isInstancedMesh&&Et.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Et.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Et.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Et.instancingMorph===!1&&H.morphTexture!==null||Et.envMap!==Nt||z.fog===!0&&Et.fog!==dt||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==J.numPlanes||Et.numIntersection!==J.numIntersection)||Et.vertexAlphas!==Vt||Et.vertexTangents!==se||Et.morphTargets!==Rt||Et.morphNormals!==jt||Et.morphColors!==Ae||Et.morphTargetsCount!==tn||Et.numLightProbeGrids!==Vh(w.state.lightProbeGridArray)?he=!0:(Et.outputColorSpace!==ft||Et.toneMapping!==me)&&(Vi=!0):(he=!0,Et.__version=z.version);let en=Et.currentProgram;(he===!0||Vi===!0)&&(en=Vi===!0?zf(z,L,H,ft,me):lr(z,L,H),F&&z.isNodeMaterial&&F.onUpdateProgram(z,en,Et));let da=!1,wi=!1,Gi=!1,le=en.getUniforms(),We=Et.uniforms;if(ht.useProgram(en.program)&&(da=!0,wi=!0,Gi=!0),z.id!==X&&(X=z.id,wi=!0),da||Q!==b){ht.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),le.setValue(N,"projectionMatrix",b.projectionMatrix),le.setValue(N,"viewMatrix",b.matrixWorldInverse);let Oe=le.map.cameraPosition;Oe!==void 0&&Oe.setValue(N,Un.setFromMatrixPosition(b.matrixWorld)),Se.logarithmicDepthBuffer&&le.setValue(N,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&le.setValue(N,"isOrthographic",b.isOrthographicCamera===!0),Q!==b&&(Q=b,wi=!0,Gi=!0)}if(Et.needsLights&&(cn.state.sunShadowMap.length>0&&le.setValue(N,"sunShadowMap",cn.state.sunShadowMap,Xt),cn.state.directionalShadowMap.length>0&&le.setValue(N,"directionalShadowMap",cn.state.directionalShadowMap,Xt),cn.state.spotShadowMap.length>0&&le.setValue(N,"spotShadowMap",cn.state.spotShadowMap,Xt),cn.state.pointShadowMap.length>0&&le.setValue(N,"pointShadowMap",cn.state.pointShadowMap,Xt)),H.isSkinnedMesh){le.setOptional(N,H,"bindMatrix"),le.setOptional(N,H,"bindMatrixInverse");let xe=H.skeleton;xe&&(xe.boneTexture===null&&xe.computeBoneTexture(),le.setValue(N,"boneTexture",xe.boneTexture,Xt))}H.isBatchedMesh&&(le.setOptional(N,H,"batchingTexture"),le.setValue(N,"batchingTexture",H._matricesTexture,Xt),le.setOptional(N,H,"batchingIdTexture"),le.setValue(N,"batchingIdTexture",H._indirectTexture,Xt),le.setOptional(N,H,"batchingColorTexture"),H._colorsTexture!==null&&le.setValue(N,"batchingColorTexture",H._colorsTexture,Xt));let On=W.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&P.update(H,W,en),(wi||Et.receiveShadow!==H.receiveShadow)&&(Et.receiveShadow=H.receiveShadow,le.setValue(N,"receiveShadow",H.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&L.environment!==null&&(We.envMapIntensity.value=L.environmentIntensity),We.dfgLUT!==void 0&&(We.dfgLUT.value=M_()),wi){if(le.setValue(N,"toneMappingExposure",R.toneMappingExposure),Et.needsLights&&Vf(We,Gi),dt&&z.fog===!0&&ot.refreshFogUniforms(We,dt),ot.refreshMaterialUniforms(We,z,vt,Ft,w.state.transmissionRenderTarget[b.id]),Et.needsLights&&Et.numLightProbeGrids>0){let xe=y,Oe=0;for(let Yn of w.state.lightProbeGridArray)Yn.texture!==null&&(xe.textures[Oe]=Yn.texture,xe.min[Oe]=Yn.boundingBox.min,xe.max[Oe]=Yn.boundingBox.max,xe.resolution[Oe]=Yn.resolution,xe.intensity[Oe]=Yn.intensity,Oe++);for(let Yn in xe)xe[Yn].length=Oe;We.probesSH.value=xe.textures,We.probesMin.value=xe.min,We.probesMax.value=xe.max,We.probesResolution.value=xe.resolution,We.probesIntensity.value=xe.intensity}qs.upload(N,Gh(Et),We,Xt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(qs.upload(N,Gh(Et),We,Xt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&le.setValue(N,"center",H.center),le.setValue(N,"modelViewMatrix",H.modelViewMatrix),le.setValue(N,"normalMatrix",H.normalMatrix),le.setValue(N,"modelMatrix",H.matrixWorld),z.uniformsGroups!==void 0){let xe=z.uniformsGroups;for(let Oe=0,Yn=xe.length;Oe<Yn;Oe++){let qh=xe[Oe];mt.update(qh,en),mt.bind(qh,en)}}return en}function Vf(b,L){b.ambientLightColor.needsUpdate=L,b.sunLights.needsUpdate=L,b.sunLightShadows.needsUpdate=L,b.directionalLights.needsUpdate=L,b.directionalLightShadows.needsUpdate=L,b.pointLights.needsUpdate=L,b.pointLightShadows.needsUpdate=L,b.spotLights.needsUpdate=L,b.spotLightShadows.needsUpdate=L,b.rectAreaLights.needsUpdate=L,b.hemisphereLights.needsUpdate=L}function Gf(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(b,L,W){let z=kt.get(b);z.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),kt.get(b.texture).__webglTexture=L,kt.get(b.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:W,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,L){let W=kt.get(b);W.__webglFramebuffer=L,W.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(b,L=0,W=0){K=b,Y=L,V=W;let z=null,H=!1,dt=!1;if(b){let ft=kt.get(b);if(ft.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(N.FRAMEBUFFER,ft.__webglFramebuffer),_t.copy(b.viewport),bt.copy(b.scissor),Kt=b.scissorTest,ht.viewport(_t),ht.scissor(bt),ht.setScissorTest(Kt),X=-1;return}else if(ft.__webglFramebuffer===void 0)Xt.setupRenderTarget(b);else if(ft.__hasExternalTextures)Xt.rebindTextures(b,kt.get(b.texture).__webglTexture,kt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Vt=b.depthTexture;if(ft.__boundDepthTexture!==Vt){if(Vt!==null&&kt.has(Vt)&&(b.width!==Vt.image.width||b.height!==Vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(b)}}let yt=b.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(dt=!0);let Nt=kt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Nt[L])?z=Nt[L][W]:z=Nt[L],H=!0):b.samples>0&&Xt.useMultisampledRTT(b)===!1?z=kt.get(b).__webglMultisampledFramebuffer:Array.isArray(Nt)?z=Nt[W]:z=Nt,_t.copy(b.viewport),bt.copy(b.scissor),Kt=b.scissorTest}else _t.copy(Bt).multiplyScalar(vt).round(),bt.copy(de).multiplyScalar(vt).round(),Kt=ve;if(W!==0&&(z=D),ht.bindFramebuffer(N.FRAMEBUFFER,z)&&ht.drawBuffers(b,z),ht.viewport(_t),ht.scissor(bt),ht.setScissorTest(Kt),H){let ft=kt.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+L,ft.__webglTexture,W)}else if(dt){let ft=L;for(let yt=0;yt<b.textures.length;yt++){let Nt=kt.get(b.textures[yt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+yt,Nt.__webglTexture,W,ft)}}else if(b!==null&&W!==0){let ft=kt.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ft.__webglTexture,W)}X=-1};function Xh(b){let L=kt.get(b);return(L.__readFormat!==b.format||L.__readType!==b.type)&&(L.__readFormat=b.format,L.__readType=b.type,L.__formatReadable=Se.textureFormatReadable(b.format),L.__typeReadable=Se.textureTypeReadable(b.type)),L}this.readRenderTargetPixels=function(b,L,W,z,H,dt,Tt,ft=0){if(!(b&&b.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=kt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Tt!==void 0&&(yt=yt[Tt]),Array.isArray(yt)&&(yt=yt[0]),yt){let Nt=ht.getBoundFramebuffer(N.READ_FRAMEBUFFER);ht.bindFramebuffer(N.READ_FRAMEBUFFER,yt);try{let Vt=b.textures[ft],se=Vt.format,Rt=Vt.type;b.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ft);let jt=Xh(Vt);if(jt.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(jt.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=b.width-z&&W>=0&&W<=b.height-H&&N.readPixels(L,W,z,H,rt.convert(se),rt.convert(Rt),dt)}finally{ht.bindFramebuffer(N.READ_FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(b,L,W,z,H,dt,Tt,ft=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=kt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Tt!==void 0&&(yt=yt[Tt]),Array.isArray(yt)&&(yt=yt[0]),yt)if(L>=0&&L<=b.width-z&&W>=0&&W<=b.height-H){let Nt=ht.getBoundFramebuffer(N.READ_FRAMEBUFFER);ht.bindFramebuffer(N.READ_FRAMEBUFFER,yt);let Vt=b.textures[ft],se=Vt.format,Rt=Vt.type;b.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ft);let jt=Xh(Vt);if(jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ae=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ae),N.bufferData(N.PIXEL_PACK_BUFFER,dt.byteLength,N.STREAM_READ),N.readPixels(L,W,z,H,rt.convert(se),rt.convert(Rt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),ht.bindFramebuffer(N.READ_FRAMEBUFFER,Nt);let me=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await hd(N,me,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ae),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,dt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Ae),N.deleteSync(me),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,L=null,W=0){let z=Math.pow(2,-W),H=Math.floor(b.image.width*z),dt=Math.floor(b.image.height*z),Tt=L!==null?L.x:0,ft=L!==null?L.y:0;Xt.setTexture2D(b,0),ht.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,W,0,0,Tt,ft,H,dt),ht.unbindTexture()},this.copyTextureToTexture=function(b,L,W=null,z=null,H=0,dt=0){let Tt,ft,yt,Nt,Vt,se,Rt,jt,Ae,me=b.isCompressedTexture?b.mipmaps[dt]:b.image;if(W!==null)Tt=W.max.x-W.min.x,ft=W.max.y-W.min.y,yt=W.isBox3?W.max.z-W.min.z:1,Nt=W.min.x,Vt=W.min.y,se=W.isBox3?W.min.z:0;else{let le=Math.pow(2,-H);Tt=Math.floor(b.width*le),ft=Math.floor(b.height*le),b.isDataArrayTexture?yt=me.depth:b.isData3DTexture?yt=Math.floor(me.depth*le):yt=1,Nt=0,Vt=0,se=0}z!==null?(Rt=z.x,jt=z.y,Ae=z.z):(Rt=0,jt=0,Ae=0);let fe=rt.convert(L.format),tn=rt.convert(L.type),Et;L.isData3DTexture?(Xt.setTexture3D(L,0),Et=N.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Xt.setTexture2DArray(L,0),Et=N.TEXTURE_2D_ARRAY):(Xt.setTexture2D(L,0),Et=N.TEXTURE_2D),ht.activeTexture(N.TEXTURE0),ht.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,L.flipY),ht.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ht.pixelStorei(N.UNPACK_ALIGNMENT,L.unpackAlignment);let cn=ht.getParameter(N.UNPACK_ROW_LENGTH),he=ht.getParameter(N.UNPACK_IMAGE_HEIGHT),Vi=ht.getParameter(N.UNPACK_SKIP_PIXELS),en=ht.getParameter(N.UNPACK_SKIP_ROWS),da=ht.getParameter(N.UNPACK_SKIP_IMAGES);ht.pixelStorei(N.UNPACK_ROW_LENGTH,me.width),ht.pixelStorei(N.UNPACK_IMAGE_HEIGHT,me.height),ht.pixelStorei(N.UNPACK_SKIP_PIXELS,Nt),ht.pixelStorei(N.UNPACK_SKIP_ROWS,Vt),ht.pixelStorei(N.UNPACK_SKIP_IMAGES,se);let wi=b.isDataArrayTexture||b.isData3DTexture,Gi=L.isDataArrayTexture||L.isData3DTexture;if(b.isDepthTexture){let le=kt.get(b),We=kt.get(L),On=kt.get(le.__renderTarget),xe=kt.get(We.__renderTarget);ht.bindFramebuffer(N.READ_FRAMEBUFFER,On.__webglFramebuffer),ht.bindFramebuffer(N.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Oe=0;Oe<yt;Oe++)wi&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,kt.get(b).__webglTexture,H,se+Oe),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,kt.get(L).__webglTexture,dt,Ae+Oe)),N.blitFramebuffer(Nt,Vt,Nt+Tt,Vt+ft,Rt,jt,Rt+Tt,jt+ft,N.DEPTH_BUFFER_BIT,N.NEAREST);ht.bindFramebuffer(N.READ_FRAMEBUFFER,null),ht.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(H!==0||b.isRenderTargetTexture||kt.has(b)){let le=kt.get(b),We=kt.get(L);ht.bindFramebuffer(N.READ_FRAMEBUFFER,B),ht.bindFramebuffer(N.DRAW_FRAMEBUFFER,G);for(let On=0;On<yt;On++)wi?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,le.__webglTexture,H,se+On):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,le.__webglTexture,H),Gi?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,We.__webglTexture,dt,Ae+On):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,We.__webglTexture,dt),H!==0?N.blitFramebuffer(Nt,Vt,Nt+Tt,Vt+ft,Rt,jt,Rt+Tt,jt+ft,N.COLOR_BUFFER_BIT,N.NEAREST):Gi?N.copyTexSubImage3D(Et,dt,Rt,jt,Ae+On,Nt,Vt,Tt,ft):N.copyTexSubImage2D(Et,dt,Rt,jt,Nt,Vt,Tt,ft);ht.bindFramebuffer(N.READ_FRAMEBUFFER,null),ht.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Gi?b.isDataTexture||b.isData3DTexture?N.texSubImage3D(Et,dt,Rt,jt,Ae,Tt,ft,yt,fe,tn,me.data):L.isCompressedArrayTexture?N.compressedTexSubImage3D(Et,dt,Rt,jt,Ae,me.width,me.height,yt,fe,me.data):N.texSubImage3D(Et,dt,Rt,jt,Ae,Tt,ft,yt,fe,tn,me):b.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,dt,Rt,jt,Tt,ft,fe,tn,me.data):b.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,dt,Rt,jt,me.width,me.height,fe,me.data):N.texSubImage2D(N.TEXTURE_2D,dt,Rt,jt,Tt,ft,fe,tn,me);ht.pixelStorei(N.UNPACK_ROW_LENGTH,cn),ht.pixelStorei(N.UNPACK_IMAGE_HEIGHT,he),ht.pixelStorei(N.UNPACK_SKIP_PIXELS,Vi),ht.pixelStorei(N.UNPACK_SKIP_ROWS,en),ht.pixelStorei(N.UNPACK_SKIP_IMAGES,da),dt===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&N.generateMipmap(Et),ht.unbindTexture()},this.initRenderTarget=function(b){kt.get(b).__webglFramebuffer===void 0&&Xt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Xt.setTextureCube(b,0):b.isData3DTexture?Xt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Xt.setTexture2DArray(b,0):Xt.setTexture2D(b,0),ht.unbindTexture()},this.resetState=function(){Y=0,V=0,K=null,ht.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}};var fl=class extends Qn{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Ye;t.deleteAttribute("uv");let e=new ne({side:ke}),n=new ne,s=new ji(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Pt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new ei(t,n,6),o=new qe;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Pt(t,Ks(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Pt(t,Ks(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Pt(t,Ks(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let p=new Pt(t,Ks(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let u=new Pt(t,Ks(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let d=new Pt(t,Ks(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Ks(i){return new Nr({color:0,emissive:16777215,emissiveIntensity:i})}var Jd=null,Qr=null,Oi=(i,[t,e])=>new i(Jd,t,e);async function Kd(i){Qr=await(await fetch(i)).json();let t=atob(Qr.bin),e=new Uint8Array(t.length);for(let n=0;n<e.length;n++)e[n]=t.charCodeAt(n);return Jd=e.buffer,delete Qr.bin,Qr}var yh=new Map;function $d(i){if(yh.has(i))return yh.get(i);let t=new Ce,e=Oi(Uint16Array,i.pos),n=new Float32Array(i.nv*3);for(let s=0;s<n.length;s++)n[s]=e[s]*i.sc+i.lo[s%3];return t.setAttribute("position",new we(n,3)),t.setAttribute("normal",new we(Oi(Int8Array,i.nrm),3,!0)),t.setAttribute("uv",new we(Oi(Uint16Array,i.uv),2,!0)),t.setIndex(new we(i.nv<65536?Oi(Uint16Array,i.idx):Oi(Uint32Array,i.idx),1)),t.setAttribute("skinIndex",new we(Oi(Uint8Array,i.ji),4)),t.setAttribute("skinWeight",new we(Oi(Uint8Array,i.jw),4,!0)),i.morph&&(t.morphTargetsRelative=!0,t.morphAttributes.position=Object.entries(i.morph).map(([s,[r,a,o]])=>{let l=Oi(Int8Array,[a,o]),c=new Float32Array(i.nv*3);for(let p=0;p<o;p++)c[p]=l[p]*r;let h=new we(c,3);return h.name=s,h})),yh.set(i,t),t}var Zd=new Qe,S_=new Re,as=class{constructor(t,e,{scale:n=.1,hair:s=null}={}){let r=this.d=Qr.people.find(l=>l.name===t);this.root=new De,this.root.scale.setScalar(n),this.b={},this.rest={},this.face={},this.faces=[],this.hair={};let a=r.bones.map(([l,,c])=>{let h=new Us;return h.name=l,this.b[l]=h,this.rest[l]=new O(...c),h});r.bones.forEach(([l,c,h],p)=>{if(c>=0){let u=r.bones[c][2];a[c].add(a[p]),a[p].position.set(h[0]-u[0],h[1]-u[1],h[2]-u[2])}else this.root.add(a[p]),a[p].position.set(...h)}),this.home=this.b.pelvis.position.clone(),this.root.updateMatrixWorld(!0);let o=r.bones.map(([,,l])=>new qt().makeTranslation(-l[0],-l[1],-l[2]));this.skel=new Rr(a,o);for(let l of r.meshes){if(l.mat.startsWith("hair_")){let h=$d(l),p=new Pt(h,e[l.mat]);p.castShadow=!0;let u=this.rest.head;p.position.set(-u.x,-u.y,-u.z);let d=new De;d.add(p),this.b.head.add(d),d.visible=l.name===s,this.hair[l.name]=d;continue}let c=new Ar($d(l),e[l.mat]);c.frustumCulled=!1,c.castShadow=l.mat==="skin"||l.mat==="suit"||l.mat==="shoe",c.receiveShadow=c.castShadow,c.bind(this.skel,new qt),c.bindMode="attached",this.root.add(c),this[l.mat]=c,l.morph&&(c.morphTargetDictionary=Object.fromEntries(Object.keys(l.morph).map((h,p)=>[h,p])),c.morphTargetInfluences=Object.keys(l.morph).map(()=>0),this.faces.push(c))}this.look={},this.want={}}rot(t,e=0,n=0,s=0){this.b[t].quaternion.setFromEuler(Zd.set(e,n,s,"YXZ"))}addRot(t,e=0,n=0,s=0){this.b[t].quaternion.premultiply(S_.setFromEuler(Zd.set(e,n,s,"YXZ")))}feel(t){this.want=t}tickFace(t,e=9){let n=1-Math.exp(-e*t),s=new Set([...Object.keys(this.look),...Object.keys(this.want)]);for(let r of s)this.look[r]=(this.look[r]||0)+((this.want[r]||0)-(this.look[r]||0))*n;this.applyFace()}applyFace(t={}){for(let e of this.faces)for(let[n,s]of Object.entries(e.morphTargetDictionary))e.morphTargetInfluences[s]=(this.look[n]||0)+(t[n]||0)}};var b_=`float h31(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}`,jd=(i,t,e,n,s)=>(i.onBeforeCompile=r=>{Object.assign(r.uniforms,t),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRest;`+(e.head||"")).replace("#include <begin_vertex>",`#include <begin_vertex>
vRest=position;`+(e.body||""));let a=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vRest;`+b_+n.head);for(let[o,l]of Object.entries(n.at))a=a.replace(o,o+`
`+l);r.fragmentShader=a},i.customProgramCacheKey=()=>s,i.u=t,i);function Qd(i,t,{tone:e=1,alien:n=0}={}){let s={sweat:{value:0},flush:{value:0},tm:{value:0},headY:{value:14},alien:{value:n},tone:{value:e}},r=new fn({map:i,normalMap:t,normalScale:new Ut(1.1,1.1),roughness:.54,metalness:0,envMapIntensity:.75,sheen:.35,sheenRoughness:.5,sheenColor:new It(.9,.35,.25)});return jd(r,s,{},{head:"uniform float sweat,flush,tm,headY,alien,tone;float gBead;",at:{"#include <map_fragment>":`{ vec3 c=diffuseColor.rgb*tone; float cheek=exp(-pow(length((vRest-vec3(sign(vRest.x)*.62,headY,.9))*vec3(1.2,1.1,.6)),2.)*1.6);
      c=mix(c,c*vec3(1.35,.62,.55),clamp(flush*(.35+cheek),0.,.8)); c=mix(c,c*vec3(.86,.93,1.06),clamp(-flush,0.,1.)*.8);
      if(alien>.5){ float l=dot(c,vec3(.3,.6,.1)); c=mix(vec3(.13,.2,.2),vec3(.55,.72,.62),smoothstep(.05,.75,l)); c*=.85+.3*n3(vRest*5.); } diffuseColor.rgb=c; }
      vec3 bp=vRest*vec3(6.5,6.5-0.,6.5)+vec3(0.,tm*.22,0.); vec3 bi=floor(bp); float bh=h31(bi); vec3 bo=vec3(h31(bi+7.),h31(bi+13.),h31(bi+29.))*.5+.25; float bd=length(fract(bp)-bo); gBead=step(1.-sweat*.42,bh)*smoothstep(.24*bh,.1*bh,bd)*step(9.,vRest.y);`,"#include <roughnessmap_fragment>":"roughnessFactor=mix(roughnessFactor,.2,clamp(sweat*.75*smoothstep(.25,.75,n3(vRest*2.3)),0.,1.)); roughnessFactor=mix(roughnessFactor,.04,gBead);","#include <normal_fragment_maps>":"normal=normalize(normal+gBead*(vec3(dFdx(gBead),dFdy(gBead),0.)*-1.4));"}},"skin")}var js={kon:{name:"\u53CD\u7701\u306E\u7D3A",col:[.045,.06,.11],pat:0,tie:[.12,.13,.2]},sumi:{name:"\u55AA\u306B\u670D\u3059\u9ED2",col:[.012,.012,.014],pat:0,tie:[.01,.01,.01]},hai:{name:"\u4E2D\u9593\u7BA1\u7406\u306E\u7070",col:[.2,.21,.23],pat:1,tie:[.35,.06,.08]},stripe:{name:"\u5F37\u6C17\u306E\u30B9\u30C8\u30E9\u30A4\u30D7",col:[.05,.05,.07],pat:2,tie:[.55,.42,.08]},check:{name:"\u662D\u548C\u306E\u30C1\u30A7\u30C3\u30AF",col:[.28,.17,.09],pat:3,tie:[.1,.25,.16]},shiro:{name:"\u767D\u88C5\u675F",col:[.86,.86,.84],pat:0,tie:[.8,.8,.8]},kin:{name:"\u53CD\u7701\u306E\u8272\u304C\u898B\u3048\u306A\u3044\u91D1",col:[.75,.47,.1],pat:4,tie:[.7,.1,.1]},uchu:{name:"\u5B87\u5B99\u793C\u88C5",col:[.32,.36,.45],pat:5,tie:[.1,.5,.75]}};function tf(i,t,e=js.kon,n=9.6){let s={bend:{value:0},col:{value:new O(...e.col)},tie:{value:new O(...e.tie)},pat:{value:e.pat},waist:{value:n},tm:{value:0}},r=new fn({map:i,normalMap:t,normalScale:new Ut(1.2,1.2),roughness:.78,metalness:0,envMapIntensity:.55,sheen:.5,sheenRoughness:.45,sheenColor:new It(.25,.27,.33)});return jd(r,s,{},{head:`uniform float bend,pat,waist,tm;uniform vec3 col,tie; float gJ;
    float crease(vec3 p){ float a=abs(p.x), w=0.; float d=p.y-waist; float belly=exp(-d*d*.55)*smoothstep(-.6,.6,p.z+.2);
      float n=n3(p*vec3(.9,.7,.9))*2.4; w+=sin(p.y*5.2+n*4.5+a*1.7)*belly*bend*.55; w+=sin(p.y*4.5+p.x*2.+n*3.)*.32*exp(-pow(p.y-waist-1.8,2.)*.35)*(.35+bend*.5);
      float arm=smoothstep(1.9,2.6,a); w+=sin((a*.8-p.y*1.1)*3.2+n*5.)*.2*arm*(.3+n3(p*1.7)); float leg=smoothstep(waist-1.5,waist-2.6,p.y); w+=sin(p.y*2.6+n*5.)*.2*leg*exp(-pow(p.y-4.8,2.)*.35)*1.4; return w; }`,at:{"#include <map_fragment>":`{ vec3 t=diffuseColor.rgb; float l=dot(t,vec3(.333)); float white=smoothstep(.22,.5,l); vec2 uw=vec2(vMapUv.x,1.-vMapUv.y); float reg=step(.34,uw.x)*step(uw.x,.492)*step(uw.y,.186)*(1.-step(.425,uw.x)*step(.09,uw.y)); float isTie=reg*step(.355,uw.x)*step(uw.x,.415)*step(.055,uw.y)*step(uw.x+uw.y*.32,.438); float shoe=step(.725,uw.x)*step(.465,uw.y)*step(uw.y,.72); gJ=(1.-white)*(1.-reg)*(1.-shoe); vec3 c=col*(.55+l*7.);
      vec2 q=vec2(vRest.x+vRest.z*.4,vRest.y); if(pat>.5&&pat<1.5) c*=.86+.28*step(.5,fract((q.x+q.y)*9.))*step(.5,fract((q.x-q.y)*9.)); else if(pat<2.5&&pat>1.5) c+=vec3(.2,.2,.24)*smoothstep(.93,.97,fract(q.x*3.6)); else if(pat>2.5&&pat<3.5){ c*=1.+.55*step(.7,fract(q.x*1.7))-.35*step(.7,fract(q.y*1.7)); c+=vec3(.12,.06,0.)*smoothstep(.95,.98,fract(q.x*1.7+.3)); }
      else if(pat>4.5) c*=.7+.6*step(.92,fract(q.y*1.4+.1));
      vec3 tc=mix(tie,tie*2.+.12,smoothstep(.3,.6,l)); vec3 sh=vec3(.8,.82,.86)*smoothstep(0.,.6,l+.25); diffuseColor.rgb=mix(mix(mix(c,sh,max(white,reg)),tc,isTie),vec3(.012)+t*.35,shoe); }`,"#include <roughnessmap_fragment>":"if(pat>3.5&&pat<4.5) roughnessFactor=mix(.75,.26,gJ);","#include <metalnessmap_fragment>":"if(pat>3.5) metalnessFactor=gJ*.9;","#include <normal_fragment_maps>":`{ float c0=crease(vRest); vec3 px=dFdx(vViewPosition),py=dFdy(vViewPosition); vec3 r1=cross(py,normal),r2=cross(normal,px); float dt=dot(px,r1); vec3 g=sign(dt)*(dFdx(c0)*r1+dFdy(c0)*r2); float gl=length(g); g*=min(1.,1.3*abs(dt)/max(gl*.085,1e-6)); normal=normalize(abs(dt)*normal+g*.05);
      float wv=sin(vRest.x*150.)*sin(vRest.y*150.); normal=normalize(normal+vec3(wv,wv,0.)*.03*gJ); }`}},"suit"),r.dress=a=>{s.col.value.set(...a.col),s.tie.value.set(...a.tie),s.pat.value=a.pat},r}var pl=(i,t=16777215,e={})=>new ne({map:i,color:t,roughness:.5,envMapIntensity:.6,alphaTest:.35,side:pn,...e});function ef(i){let t=i>>>0,e=()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return e.range=(n,s)=>n+(s-n)*e(),e.pick=n=>n[Math.floor(e()*n.length)],e.chance=n=>e()<n,e.weighted=n=>{let s=0;for(let a of n)s+=a[1];let r=e()*s;for(let a of n)if((r-=a[1])<=0)return a[0];return n[0][0]},e}var Lt=(i,t,e)=>i<t?t:i>e?e:i,Wt=(i,t,e)=>i+(t-i)*e,Qs=i=>(i=Lt(i,0,1),i*i*(3-2*i)),pe=(i,t,e,n)=>Wt(i,t,1-Math.exp(-e*n));var Ve=()=>new O,ta=Math.PI/180,ea=new Re,T_=new Re,xl=new Re,ls=new Re,E_=new Qe,ml=Ve(),A_=Ve(),Mh=Ve(),cs=Ve(),os=Ve(),nf=Ve(),lf=new qt,sf=new qt,R_=Ve(),rf=Ve(),gl=[{a:0,y:0,z:0,hip:0,sp:0,nk:0,fz:0,fy:0,toe:0,h:[2.15,6.9,.25],fl:0},{a:15,y:0,z:-.22,hip:9,sp:5,nk:4,fz:0,fy:0,toe:0,h:[2.05,6.75,.5],fl:0},{a:45,y:-.05,z:-.75,hip:31,sp:14,nk:6,fz:0,fy:0,toe:0,h:[1.8,6.1,.85],fl:0},{a:90,y:-.2,z:-1.35,hip:64,sp:28,nk:8,fz:0,fy:0,toe:0,h:[1.35,4.6,.8],fl:0},{a:106,y:-2.9,z:-1.5,hip:60,sp:30,nk:2,fz:-1.2,fy:.5,toe:40,h:[1.7,2.6,2.2],fl:.4},{a:122,y:-6.2,z:-2.2,hip:62,sp:34,nk:0,fz:-4.9,fy:.45,toe:78,h:[2.1,.25,4],fl:1},{a:135,y:-6.9,z:-2.3,hip:76,sp:38,nk:4,fz:-5.4,fy:.35,toe:82,h:[2.3,.22,4.4],fl:1},{a:150,y:-5.2,z:-1.2,hip:98,sp:40,nk:6,fz:-5.2,fy:.5,toe:60,h:[2.6,.22,4.2],fl:1},{a:172,y:-1.1,z:.2,hip:134,sp:30,nk:2,fz:-3.4,fy:.7,toe:38,h:[2.7,.2,2.4],fl:1},{a:180,y:-.5,z:.5,hip:142,sp:30,nk:0,fz:-3,fy:.8,toe:38,h:[2.8,.2,2],fl:1}],C_=i=>{let t=0;for(;t<gl.length-2&&gl[t+1].a<i;)t++;let e=gl[t],n=gl[t+1],s=Qs((i-e.a)/(n.a-e.a)),r=Lt((i-e.a)/(n.a-e.a),0,1),a=i<95?r:s,o={};for(let l in e)o[l]=l==="h"?e.h.map((c,h)=>Wt(c,n.h[h],a)):Wt(e[l],n[l],a);return o};function af(i,t,e,n,s,r){let a=i.b[t],o=i.b[e],l=i.rest;i.root.updateMatrixWorld(!0),i.root.matrixWorld.decompose(nf,ls,rf);let c=rf.x;a.matrixWorld.decompose(ml,ea,R_);let h=l[e].distanceTo(l[t])*c,p=l[n].distanceTo(l[e])*c;cs.copy(s).multiplyScalar(c).applyQuaternion(ls).add(nf),os.copy(cs).sub(ml);let u=os.length(),d=(h+p)*.9995;u=Lt(u,Math.abs(h-p)*1.05,d),os.normalize();let g=Lt((h*h+u*u-p*p)/(2*h*u),-1,1),_=A_.copy(r).applyQuaternion(ls);_.addScaledVector(os,-_.dot(os)).normalize(),Mh.copy(os).multiplyScalar(g*h).addScaledVector(_,Math.sqrt(1-g*g)*h);let m=Mh.clone().add(ml),f=os.clone().multiplyScalar(u).add(ml),v=(S,y,E,w)=>{let x=Ve().copy(l[E]).sub(l[y]).normalize().applyQuaternion(ls);ea.setFromUnitVectors(x,w).multiply(ls),S.parent.getWorldQuaternion(xl),S.quaternion.copy(xl.invert().multiply(ea)),S.updateMatrixWorld(!0)};v(a,t,e,Mh.normalize()),v(o,e,n,f.sub(m).normalize())}var of=(i,t)=>{let e=i.clone().normalize(),n=Ve().crossVectors(t,e).normalize(),s=Ve().crossVectors(e,n);return lf.makeBasis(n,s,e).clone()},hs=class{constructor(t,e={}){this.p=t,this.o=e,this.ang=0,this.t=Math.random()*9,this.shake=0,this.breath=1,this.offs={x:0,y:0,z:0,yaw:0,roll:0,pitch:0},this.prone=0,this.lookY=0,this.lookX=0,this.sink=0,this.hb={};for(let n of["l","r"]){let s=t.rest,r=Ve().copy(s["middle_01_"+n]).sub(s["hand_"+n]),a=Ve().copy(s["index_01_"+n]).sub(s["pinky_01_"+n]),o=Ve().crossVectors(r,a);n==="r"&&o.negate(),this.hb[n]=of(r,o)}}pose(t,e=0){let n=this.p,s=n.b,r=C_(Lt(t,0,180)),a=this.prone;this.o.seat&&(r.y=-4.5,r.z=0,r.hip=-4,r.sp=14,r.fz=4.1),this.t+=e,this.ang=t;let o=Math.sin(this.t*1.7)*.012*this.breath,l=this.shake,c=f=>Math.sin(this.t*(31+f*5.3)+f*2)*l,h=Wt(r.hip,88,a)*ta,p=Wt(r.sp,2,a)*ta,u=this.offs,d=Lt((t-118)/12,0,1);s.pelvis.position.set(n.home.x,Wt(n.home.y+r.y*(n.home.y/9.4),1.25,a),n.home.z+Wt(r.z,-1.5,a)),n.rot("pelvis",h+c(1)*.006,0,c(2)*.004),n.rot("spine_01",p*.36+o),n.rot("spine_02",p*.36+o),n.rot("spine_03",p*.28,c(3)*.008);let g=this.lookX;n.rot("neck_01",r.nk*ta*.6+g*.45,this.lookY*.45,0),n.rot("head",r.nk*ta*.4+g*.55+c(4)*.012,this.lookY*.55,c(5)*.012),a>0&&n.addRot("head",-.5*a),n.rot("clavicle_l",0,0,.05*d),n.rot("clavicle_r",0,0,-.05*d);let _=n.rest.foot_l.y,m=1+d*.5;for(let f of["l","r"]){let v=f==="l"?1:-1,S=n.rest["foot_"+f].x*Wt(.72,1,d)*(this.o.wide||1);cs.set(S,Wt(_+r.fy,.5,a),n.rest["foot_"+f].z+Wt(r.fz,-10.2,a)),af(n,"thigh_"+f,"calf_"+f,"foot_"+f,cs.clone(),Ve().set(v*.12*m,d*-.6*(1-Lt((t-150)/20,0,1)),1)),this.world("foot_"+f,T_.setFromEuler(E_.set(Wt(r.toe,80,a)*ta,v*.16,0)));let y=this.o.arms==="front"?1:0,E=Wt(r.h[0],.32,y*(1-r.fl)),w=Wt(r.h[2],r.h[2]+.75,y*(1-r.fl))+this.p.home.z;cs.set(v*Wt(E,1.7,a)+c(6+v)*.05,Wt(r.h[1],.22,a)+c(8+v)*.05*(1-r.fl),Wt(w,12.2,a)+c(7)*.05),this.reachK&&cs.lerp(this.reach[f],this.reachK),af(n,"upperarm_"+f,"lowerarm_"+f,"hand_"+f,cs.clone(),Ve().set(v*Wt(.5,1,r.fl),0,-1+r.fl*.6));let x=Ve().set(-v*.25*r.fl,-1+r.fl*1.02,r.fl).normalize(),T=Ve().set(-v*(1-r.fl),-r.fl,.001).normalize();this.reachK||this.handTo(f,x,T);let C=Wt(.32,.04,r.fl)+Math.abs(c(9))*.1;for(let R of["index","middle","ring","pinky"])this.curl(R,f,C)}n.root.position.set(u.x,u.y+this.sink,u.z),n.root.rotation.set(u.pitch,u.yaw,u.roll,"YXZ")}world(t,e){let n=this.p.b[t];n.parent.getWorldQuaternion(xl),this.p.root.getWorldQuaternion(ls),n.quaternion.copy(xl.invert().multiply(ls).multiply(e)),n.updateMatrixWorld(!0)}handTo(t,e,n){sf.copy(this.hb[t]).transpose(),ea.setFromRotationMatrix(lf.copy(of(e,n)).multiply(sf)),this.world("hand_"+t,ea.clone())}curl(t,e,n){let s=this.p.rest,r=Ve().copy(s["index_01_"+e]).sub(s["pinky_01_"+e]).normalize().multiplyScalar(e==="l"?1:-1);for(let a of["_01_","_02_","_03_"]){let o=this.p.b[t+a+e];o&&o.quaternion.setFromAxisAngle(r,n*(e==="l"?1:-1))}}};var _n=(i,t,e)=>{let n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d"),i,t),n},Ge=(i,t=1,e=1,n=!0)=>{let s=new pi(i);return s.wrapS=s.wrapT=Cs,s.repeat.set(t,e),s.colorSpace=n?Ke:"",s.anisotropy=8,s},na=(i,t,e,n,s)=>{for(let r=0;r<n;r++)i.fillStyle=`rgba(${Math.random()<.5?"0,0,0":"255,255,255"},${Math.random()*s})`,i.fillRect(Math.random()*t,Math.random()*e,1+Math.random()*2,1+Math.random()*2)},be=(i,t=.8,e=0,n={})=>new ne({color:i,roughness:t,metalness:e,...n}),tr='"Shippori Mincho B1","Noto Serif JP",serif',df={kaigi:{name:"\u7B2C\u4E8C\u4F1A\u8B70\u5BA4",need:null,sub:"\u4E88\u7D04\u306F\u4E00\u6642\u9593\u3067\u3059"},hotel:{name:"\u30DB\u30C6\u30EB\u5927\u5BB4\u4F1A\u5834",need:"k",sub:"\u91D1\u5C4F\u98A8\u306F\u3001\u795D\u3044\u4E8B\u306E\u6B8B\u308A"},kokkai:{name:"\u53C2\u8003\u4EBA\u62DB\u81F4\u306E\u9593",need:"k",sub:"\u8A18\u61B6\u306B\u3054\u3056\u3044\u307E\u3059"},houtei:{name:"\u5927\u6CD5\u5EF7",need:"k",sub:"\u7570\u8B70\u306F\u3001\u3042\u308A\u307E\u305B\u3093"},getsumen:{name:"\u6708\u9762\uFF08\u58F2\u5374\u6E08\u307F\uFF09",need:"k",sub:"\u91CD\u529B\u306F\u516D\u5206\u306E\u4E00\u3001\u7F6A\u306F\u516D\u500D"},uchu:{name:"\u9280\u6CB3\u8A55\u8B70\u4F1A",need:"k",sub:"\u4EBA\u985E\u4EE3\u8868\u3001\u5165\u5EF7"}},cf=(i,t,e,n="\u682A\u5F0F\u4F1A\u793E\u30E4\u30E9\u30AB\u30B7",s="\u307E\u3054\u3053\u308D\u3068\u3001\u3075\u3066\u304E\u308F\u3002")=>_n(1024,1024,(r,a,o)=>{let c=a/4;for(let h=0;h<4;h++)for(let p=0;p<4;p++){let u=h+p&1;r.fillStyle=u?i:t,r.fillRect(h*c,p*c,c,c),r.save(),r.translate(h*c+c/2,p*c+c/2),r.fillStyle=u?e:i,r.textAlign="center",u?(r.lineWidth=9,r.strokeStyle=e,r.beginPath(),r.arc(0,-34,40,Math.PI*.95,Math.PI*1.9),r.stroke(),r.beginPath(),r.arc(24,-74,13,0,7),r.fill(),r.font=`800 25px ${tr}`,r.fillText(n,0,46),r.font=`600 14px ${tr}`,r.fillText(s,0,74)):(r.font=`800 34px ${tr}`,r.fillText("\u304A\u8A6B\u3073",0,-6),r.font=`600 17px ${tr}`,r.fillText("OWABI 24\u6642\u9593\u53D7\u4ED8",0,26)),r.restore()}}),hf=(i,t,e)=>_n(512,512,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r);for(let a=0;a<4;a++)for(let o=0;o<4;o++){n.save(),n.translate(a*128+64,o*128+64),n.strokeStyle=t,n.lineWidth=5;for(let l=0;l<4;l++)n.rotate(Math.PI/2),n.beginPath(),n.arc(34,0,30,2,5.2),n.stroke();n.fillStyle=e,n.beginPath(),n.arc(0,0,9,0,7),n.fill(),n.restore()}na(n,s,r,26e3,.09)}),_l=(i,t,e=4)=>_n(512,512,(n,s,r)=>{for(let a=0;a<e;a++){let o=a*s/e;n.fillStyle=a&1?i:t,n.fillRect(o,0,s/e,r);for(let l=0;l<46;l++){n.strokeStyle=`rgba(20,8,0,${.05+Math.random()*.1})`,n.lineWidth=.6+Math.random()*1.6;let c=o+Math.random()*s/e;n.beginPath(),n.moveTo(c,0),n.bezierCurveTo(c+8*Math.random(),r*.3,c-8*Math.random(),r*.7,c,r),n.stroke()}n.fillStyle="rgba(0,0,0,.55)",n.fillRect(o,0,3,r)}na(n,s,r,5e3,.05)}),xn=(i,t,e,n,s,r,a)=>{let o=new Pt(new Ye(i,t,e),n);return o.position.set(s,r,a),o.castShadow=o.receiveShadow=!0,o},_i=(i,t,e,n,s,r,a=0,o=0)=>{let l=new Pt(new Ne(i,t),e);return l.position.set(n,s,r),l.rotation.set(o,a,0),l.receiveShadow=!0,l};function ff(i){let t=new De,e=(...h)=>t.add(...h),n={group:t,key:[1,.93,.82],keyI:1.9,rim:[.55,.7,1],rimI:1.6,env:.3,fog:[.03,.035,.05],ground:"dust",crack:"#111"},s=(h,p=.85,u={})=>{let d=new ne({map:h,roughness:p,...u}),g=_i(26,26,d,0,0,0,0,-Math.PI/2);return e(g),n.floor=d,d},r=(h,p,u=4.4)=>{e(_i(16,u,h,1.5,u/2,-2.9),_i(14,u,p,-3.1,u/2,2,Math.PI/2));let d=p.clone();d.color.multiplyScalar(.5),e(_i(14,u,d,9,u/2,2,-Math.PI/2))},a=(h,p=3.1,u=6.2,d=-2.75,g=-3,_=13)=>{let m=new Ne(_,u,220,1),f=m.attributes.position;for(let S=0;S<f.count;S++){let y=f.getX(S);f.setZ(S,Math.sin(y*11)*.07+Math.sin(y*23.7)*.03)}m.computeVertexNormals();let v=new Pt(m,new fn({color:h,roughness:.75,sheen:1,sheenRoughness:.4,sheenColor:new It(h).multiplyScalar(2)}));v.position.set(g+_/2,p,d),v.receiveShadow=!0,e(v)},o=(h,p)=>{let u=new fn({color:h,roughness:.9,sheen:.6,sheenColor:new It(1,1,1)}),d=new Ye(.6,.74,3.3,1,1,90),g=d.attributes.position;for(let f=0;f<g.count;f++)g.getY(f)<0&&Math.abs(g.getX(f))>.29&&g.setX(f,g.getX(f)+Math.sin(g.getZ(f)*26)*.025);d.computeVertexNormals();let _=new Pt(d,u);_.position.set(-1.05,.37,-.75),_.castShadow=_.receiveShadow=!0,e(_),p&&e(xn(.64,.03,3.34,p,-1.05,.755,-.75));let m=(f,v)=>{let S=_n(256,96,E=>{E.fillStyle="#f6f3ea",E.fillRect(0,0,256,96),E.fillStyle="#111",E.font=`800 40px ${tr}`,E.textAlign="center",E.fillText(f,128,62)}),y=new Pt(new Ye(.03,.1,.27),[be(16184298),be(16184298),be(16184298),be(16184298),be(16777215),be(16777215)]);y.material[0]=new ne({map:Ge(S),roughness:.6}),y.position.set(-.8,.82,v),y.castShadow=!0,e(y)};m("\u793E\u9577 \u5E73\u8B1D",0),m("\u5C02\u52D9 \u4F59\u8A08",-.75),m("\u5E38\u52D9 \u4E00\u8A00",-1.5);for(let f of[.22,-.52,-1.27]){let v=new Pt(new hn(.028,.032,.17,16),new fn({color:13625074,roughness:.08,transmission:0,transparent:!0,opacity:.55}));v.position.set(-.92,.84,f),e(v),e(new Pt(new hn(.016,.016,.02,12),be(15263976)).translateX(-.92).translateY(.935).translateZ(f))}},l=(h,p,u=1.12)=>{let d=be(1381914,.35,.7),g=new De;g.add(new Pt(new hn(.13,.15,.025,24),d));let _=new Pt(new hn(.009,.011,u,10),d);_.position.y=u/2,g.add(_);let m=new Pt(new Ki(.024,.09,6,14),d);m.position.set(-.05,u+.03,0),m.rotation.z=1.05;let f=new Pt(new ni(.034,18,12),be(3948358,.5,.9));f.position.set(-.1,u+.06,0),g.add(m,f),g.traverse(v=>v.castShadow=!0),g.position.set(h,0,p),e(g),n.mic=g},c=(h,p,u=4.2,d=16773590,g=.16)=>{let _=new Pt(new Lr(g,24),new Ln({color:new It(d).multiplyScalar(4)}));_.position.set(h,u,p),_.rotation.x=Math.PI/2,e(_)};if(i==="hotel"){s(Ge(hf("#5c0f16","#b98a3a","#e3c274"),5,5));let h=_n(1024,512,(_,m,f)=>{let v=_.createLinearGradient(0,0,0,f);v.addColorStop(0,"#e6bf63"),v.addColorStop(.6,"#c99232"),v.addColorStop(1,"#8a5a18"),_.fillStyle=v,_.fillRect(0,0,m,f);for(let S=0;S<17;S++)for(let y=0;y<9;y++)_.fillStyle=`rgba(255,235,170,${Math.random()*.16})`,_.fillRect(S*61,y*58,60,57),_.strokeStyle="rgba(110,60,5,.22)",_.strokeRect(S*61,y*58,60,57);_.strokeStyle="#2f4a2c",_.fillStyle="#35532f",_.lineWidth=16,_.beginPath(),_.moveTo(80,512),_.bezierCurveTo(140,330,40,250,260,170),_.bezierCurveTo(420,120,520,200,700,110),_.stroke();for(let S=0;S<26;S++){let y=90+S*25+Math.random()*20,E=230-S*5+Math.sin(S*1.3)*60;_.beginPath(),_.ellipse(y,E,58,20,0,0,7),_.fill()}});r(new ne({color:7296566,roughness:.8}),new ne({color:8020546,roughness:.8}));let p=_=>{let m=Ge(h,.16666666666666666,1);return m.offset.x=_/6,new fn({map:m,metalness:.75,roughness:.38,envMapIntensity:1.6})};for(let _=0;_<6;_++){let m=_i(1.05,2.5,p(_),-2.1+_*.98,1.28,-2.25+(_&1?.16:-.02),_&1?.33:-.33);m.castShadow=!0,e(m,xn(1.06,.05,.05,be(1707272,.3),m.position.x,2.54,m.position.z).rotateY(m.rotation.y))}a(6163732,2.2,4.4,-2.8),o(12433839),l(.62,.18);let u=new De,d=new Ln({color:new It(5,3.6,2)});for(let _=0;_<3;_++)for(let m=0;m<14+_*6;m++){let f=m/(14+_*6)*6.283,v=new Pt(new Dr(.028),d);v.position.set(Math.cos(f)*(.25+_*.2),3.25+_*.16,Math.sin(f)*(.25+_*.2)),u.add(v)}u.position.set(1.1,.1,-1.7),e(u);let g=u.clone();g.position.set(4.6,.1,-1),e(g),n.key=[1,.88,.7],n.env=.34}else if(i==="kokkai"){s(Ge(hf("#7a1420","#94303a","#a8434a"),6,6));let h=Ge(_l("#5a3017","#4a2611"),3,1);r(new ne({map:h,roughness:.42}),new ne({map:h,roughness:.42}));for(let d=0;d<7;d++){let g=-2.7+d*1.35;e(xn(.22,3.6,.22,be(7159068,.35),g,1.8,-2.75)),e(xn(.3,.12,.3,be(12094010,.3,.8),g,3.55,-2.75))}e(xn(12,.28,.3,be(6107670,.4),1.5,3.75,-2.72));for(let d=0;d<3;d++)e(xn(7,.5+d*.32,.3,new ne({map:Ge(_l("#6b3c1c","#613517",8),3,1),roughness:.4}),1.6,(.5+d*.32)/2,-1.95-d*.3));o(3808268,be(8079906,.25)),l(.62,.18);let p=_n(256,256,d=>{d.fillStyle="#f7f1df",d.beginPath(),d.arc(128,128,122,0,7),d.fill(),d.strokeStyle="#b8862f",d.lineWidth=14,d.stroke(),d.fillStyle="#111";for(let g=0;g<12;g++)d.save(),d.translate(128,128),d.rotate(g*.5236),d.fillRect(-4,-102,8,22),d.restore();d.fillRect(124,50,8,80),d.fillRect(124,124,60,9)}),u=_i(.7,.7,new ne({map:Ge(p),transparent:!0,roughness:.4}),.9,3.02,-2.55);e(u),n.key=[1,.88,.72],n.env=.4}else if(i==="houtei"){s(Ge(_l("#8a6844","#7e5e3c",6),5,5),.35);let h=Ge(_n(512,512,(_,m,f)=>{_.fillStyle="#d9d4c8",_.fillRect(0,0,m,f);for(let v=0;v<40;v++){_.strokeStyle=`rgba(110,100,85,${Math.random()*.22})`,_.lineWidth=Math.random()*3,_.beginPath();let S=Math.random()*m,y=0;for(_.moveTo(S,y);y<f;)S+=(Math.random()-.45)*60,y+=40,_.lineTo(S,y);_.stroke()}}),4,1.4);r(new ne({map:h,roughness:.3}),new ne({map:h,roughness:.3}));for(let _=0;_<6;_++){let m=new Pt(new hn(.2,.23,4.4,28),new ne({map:h,roughness:.28}));m.position.set(-2.6+_*1.6,2.2,-2.6),m.castShadow=!0,e(m)}let p=new ne({map:Ge(_l("#4a2411","#3d1d0d"),3,1),roughness:.3});e(xn(5,1.5,.5,p,1.4,.75,-2.1),xn(5.2,.08,.7,be(6961692,.2),1.4,1.52,-2.05));let u=new De,d=be(14067523,.22,1),g=new Pt(new hn(.02,.035,.9,14),d);g.position.y=.45,u.add(g,xn(.8,.025,.025,d,0,.86,0));for(let _ of[-1,1]){let m=new Pt(new ni(.14,24,10,0,7,Math.PI/2,Math.PI/2.6),d);m.material.side=2,m.position.set(_*.38,.62,0),u.add(m)}u.position.set(1.05,1.55,-2.05),u.traverse(_=>_.castShadow=!0),e(u),o(4005133,be(6041622,.2)),l(.62,.18),n.key=[1,.95,.88],n.env=.32}else if(i==="getsumen"){let h=new Ne(40,40,150,150),p=h.attributes.position,u=Array.from({length:46},()=>[Math.random()*34-17,Math.random()*34-17,.3+Math.random()*1.7]);for(let f=0;f<p.count;f++){let v=p.getX(f),S=p.getY(f),y=0;for(let[w,x,T]of u){let C=Math.hypot(v-w,S-x)/T;C<1.4&&(y+=T*.16*(C<1?C*C-.8:.2*(1.4-C)/.4))}let E=Math.min(1,Math.max(0,(Math.hypot(v-.5,S)-1.6)/1.2));p.setZ(f,y*E+(Math.hypot(v,S)>12?(Math.hypot(v,S)-12)*.16:0))}h.computeVertexNormals();let d=Ge(_n(512,512,(f,v,S)=>{f.fillStyle="#8f8d89",f.fillRect(0,0,v,S),na(f,v,S,6e4,.16)}),12,12),g=new Pt(h,new ne({map:d,roughness:.97}));g.rotation.x=-Math.PI/2,g.receiveShadow=!0,e(g),n.floor=g.material,uf(t,900);let _=new Pt(new ni(2.1,64,40),new ne({map:Ge(_n(1024,512,(f,v,S)=>{f.fillStyle="#1b4f9c",f.fillRect(0,0,v,S);for(let y=0;y<70;y++){f.fillStyle=Math.random()<.6?"#4d7a3a":"#8c7a4a",f.beginPath();let E=Math.random()*v,w=70+Math.random()*(S-140);for(let x=0;x<14;x++){let T=x/14*6.3,C=14+Math.random()*46;f.lineTo(E+Math.cos(T)*C,w+Math.sin(T)*C*.7)}f.fill()}for(let y=0;y<160;y++)f.fillStyle=`rgba(255,255,255,${.15+Math.random()*.3})`,f.beginPath(),f.ellipse(Math.random()*v,Math.random()*S,20+Math.random()*90,4+Math.random()*9,Math.random()-.5,0,7),f.fill()})),roughness:.7,emissive:662586,emissiveIntensity:.5}));_.position.set(2.2,5.2,-13),e(_),n.spin=_;let m=_n(256,160,f=>{f.fillStyle="#fff",f.fillRect(0,0,256,160),f.fillStyle="#c1121f",f.font=`800 74px ${tr}`,f.textAlign="center",f.fillText("\u58F2\u7D04",128,78),f.fillText("\u6E08",128,150)});e(xn(.025,1.9,.025,be(14342874,.3,.9),1.75,.95,-1.7),_i(.72,.45,new ne({map:Ge(m),side:2}),2.13,1.65,-1.7)),o(12433839),l(.62,.18),n.key=[1,.98,.94],n.keyI=4,n.env=.12,n.fog=[.002,.002,.005],n.sky=1,n.air=1}else if(i==="uchu"){s(Ge(_n(512,512,(g,_,m)=>{g.fillStyle="#10182a",g.fillRect(0,0,_,m),g.strokeStyle="#2b4d78",g.lineWidth=3;for(let f=0;f<5;f++)for(let v=0;v<5;v++){g.beginPath();for(let S=0;S<7;S++){let y=S*1.0472;g.lineTo((f+(v&1)*.5)*128+Math.cos(y)*70,v*112+Math.sin(y)*70)}g.stroke()}}),5,5),.18,{metalness:.6}),uf(t,1100,!0);let h=new Ln({color:new It(.5,2.4,3)}),p=be(2568778,.25,.8);for(let g=0;g<7;g++){let _=-1.15+g*.38,m=1.2+Math.sin(_)*6.2,f=1-Math.cos(_)*5.4,v=xn(.32,5.4,.32,p,m,2.7,f);e(v,xn(.05,5.2,.05,h,m,2.7,f+.18))}for(let g=0;g<3;g++){let _=new Pt(new Os(1.5+g*.55,.025,8,90),h);_.position.set(1,2.6,-5.5),_.rotation.z=g,e(_),(n.rings||=[]).push(_)}let u=new Pt(new hn(1.35,1.45,.05,64),be(3819620,.2,.9));u.position.set(.3,0,0),e(u);let d=new Pt(new Os(1.4,.018,8,90),h);d.rotation.x=Math.PI/2,d.position.set(.3,.03,0),e(d),o(2503501,be(4876946,.15,.8)),l(.62,.18),n.key=[.75,.92,1],n.rim=[.3,.9,1],n.rimI=3.2,n.env=.4,n.fog=[.004,.01,.02],n.sky=1,n.crack="#4ff"}else{s(Ge(_n(512,512,(d,g,_)=>{d.fillStyle="#4b5460",d.fillRect(0,0,g,_);for(let m=0;m<2;m++)for(let f=0;f<2;f++)d.fillStyle=m+f&1?"#47505c":"#515a66",d.fillRect(m*256,f*256,256,256);na(d,g,_,5e4,.13)}),13,13),.92),r(be(7828847,.9),be(7105125,.9));let h=Ge(cf("#14244a","#a9a8a2","#e9e9e4"),2.4,.8);e(xn(6.4,2.35,.06,new ne({map:h,roughness:.55}),.75,1.32,-2.3));let p=Ge(cf("#14244a","#a9a8a2","#e9e9e4"),1.6,.8);e(_i(4.4,2.35,new ne({map:p,roughness:.55}),-2.4,1.32,-.5,Math.PI/2));for(let d of[-2.3,.2,2.7])e(xn(.05,2.7,.05,be(10066329,.3,.9),d,1.35,-2.36));o(12171443),l(.62,.18);let u=_i(16,14,new ne({map:Ge(_n(256,256,d=>{d.fillStyle="#77756f",d.fillRect(0,0,256,256),d.strokeStyle="#55534e",d.lineWidth=5,d.strokeRect(0,0,256,256),na(d,256,256,1500,.2)}),12,10),roughness:.95}),1.5,3.6,1,0,Math.PI/2);e(u);for(let d=0;d<4;d++){let g=new Pt(new Ne(.35,1.5),new Ln({color:new It(3.2,3.4,3.6)}));g.rotation.x=Math.PI/2,g.position.set(-1.6+d*1.9,3.59,-1.1),e(g)}n.key=[1,.97,.93],n.env=.3}if(!n.sky)for(let h=0;h<4;h++)c(-1.4+h*1.5,-2.2,i==="kaigi"?3.58:4.35);return n}function uf(i,t,e){let n=new ni(38,40,24),s=_n(2048,1024,(a,o,l)=>{if(a.fillStyle="#010208",a.fillRect(0,0,o,l),e)for(let c=0;c<60;c++){let h=Math.random()*o,p=l*.3+Math.random()*l*.4,u=60+Math.random()*220,d=a.createRadialGradient(h,p,0,h,p,u);d.addColorStop(0,["rgba(70,40,150,.12)","rgba(20,120,150,.12)","rgba(160,40,110,.09)"][c%3]),d.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=d,a.fillRect(h-u,p-u,u*2,u*2)}for(let c=0;c<t*3;c++){let h=Math.random()**8*2.4+.5;a.fillStyle=`rgba(${210+Math.random()*45},${220+Math.random()*35},255,${.35+Math.random()*.65})`,a.beginPath(),a.arc(Math.random()*o,Math.random()*l,h,0,7),a.fill()}}),r=new Pt(n,new Ln({map:Ge(s),side:ke,color:new It(1.5,1.5,1.5)}));i.add(r)}var P_="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",vl=(i,t)=>new un({vertexShader:P_,fragmentShader:i,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1}),yl=class{constructor(t){this.r=t,this.quad=new Pt(new Ne(2,2),null),this.quad.frustumCulled=!1,this.scene=new Qn,this.scene.add(this.quad),this.cam=new Qi(-1,1,1,-1,0,1),this.levels=5,this.bloomOn=!0,this.samples=4,this.first=vl(`uniform sampler2D t; uniform vec2 px; varying vec2 vUv;
      void main(){ vec3 c = vec3(0.); float w = 0.;
        for(int i=0;i<4;i++){ vec2 o = vec2(float(i&1)*2.-1., float(i>>1)*2.-1.)*px; vec3 s = min(texture2D(t, vUv+o).rgb, vec3(24.)); float l = max(s.r,max(s.g,s.b)); float k = 1./(1.+l*.35); c += s*k*smoothstep(.62,1.5,l); w += k; }
        gl_FragColor = vec4(c/w, 1.); }`,{t:{value:null},px:{value:new Ut}}),this.down=vl(`uniform sampler2D t; uniform vec2 px; varying vec2 vUv;
      void main(){ vec3 c = texture2D(t,vUv).rgb*4.; c += texture2D(t,vUv+px).rgb + texture2D(t,vUv-px).rgb + texture2D(t,vUv+vec2(px.x,-px.y)).rgb + texture2D(t,vUv+vec2(-px.x,px.y)).rgb; gl_FragColor = vec4(c/8.,1.); }`,{t:{value:null},px:{value:new Ut}}),this.up=vl(`uniform sampler2D t, b; uniform vec2 px; uniform float k; varying vec2 vUv;
      void main(){ vec3 c = texture2D(t,vUv+vec2(-px.x*2.,0.)).rgb + texture2D(t,vUv+vec2(px.x*2.,0.)).rgb + texture2D(t,vUv+vec2(0.,px.y*2.)).rgb + texture2D(t,vUv-vec2(0.,px.y*2.)).rgb;
        c += 2.*(texture2D(t,vUv+px).rgb + texture2D(t,vUv-px).rgb + texture2D(t,vUv+vec2(px.x,-px.y)).rgb + texture2D(t,vUv+vec2(-px.x,px.y)).rgb);
        gl_FragColor = vec4(texture2D(b,vUv).rgb + c/12.*k, 1.); }`,{t:{value:null},b:{value:null},px:{value:new Ut},k:{value:1}}),this.u={t:{value:null},b:{value:null},time:{value:0},bloom:{value:.5},blur:{value:0},ca:{value:0},vig:{value:1},sat:{value:1},flash:{value:new oe(1,1,1,0)},tint:{value:new O(1,1,1)},lift:{value:new O(0,0,0)},center:{value:new Ut(.5,.52)},exposure:{value:1.12},asp:{value:.5}},this.comp=vl(`uniform sampler2D t, b; uniform float time, bloom, blur, ca, vig, sat, exposure, asp; uniform vec4 flash; uniform vec3 tint, lift; uniform vec2 center; varying vec2 vUv;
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
        vec3 bl = texture2D(b, vUv).rgb; c += bl*bloom;
        c *= exposure*tint; c = mix(vec3(dot(c,vec3(.2126,.7152,.0722))), c, sat);
        c = aces(c + lift);
        c *= mix(1., 1.-smoothstep(.08,.62,r2)*.62, vig);
        c = pow(c, vec3(1./2.2));
        c = mix(c, c*c*(3.-2.*c), .28);
        c += (h(gl_FragCoord.xy*.7+fract(time)*61.)-.5)*.022;
        c = mix(c, flash.rgb, flash.a);
        gl_FragColor = vec4(c, 1.); }`,this.u)}resize(t,e){this.dispose(),this.w=t,this.h=e,this.u.asp.value=t/e;let n={type:bn,magFilter:Xe,minFilter:Xe,depthBuffer:!1};this.main=new je(t,e,{...n,depthBuffer:!0,samples:this.samples}),this.d=[],this.p=[];let s=t>>1,r=e>>1;for(let a=0;a<this.levels;a++)this.d.push(new je(Math.max(2,s),Math.max(2,r),n)),a<this.levels-1&&this.p.push(new je(Math.max(2,s),Math.max(2,r),n)),s>>=1,r>>=1}dispose(){this.main?.dispose(),this.d?.forEach(t=>t.dispose()),this.p?.forEach(t=>t.dispose())}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}render(t,e,n=[]){let s=this.r,r=this.main;r.viewport.set(0,0,this.w,this.h),r.scissorTest=!1,s.setRenderTarget(r),s.clear(),s.render(t,e);for(let h of n){let p=Math.round(h.x*this.w),u=Math.round(h.y*this.h),d=Math.round(h.w*this.w),g=Math.round(h.h*this.h);r.viewport.set(p,u,d,g),r.scissor.set(p,u,d,g),r.scissorTest=!0,s.setRenderTarget(r);let _=s.shadowMap.autoUpdate;s.shadowMap.autoUpdate=!1,s.clear(),s.render(h.scene,h.cam),s.shadowMap.autoUpdate=_}r.viewport.set(0,0,this.w,this.h),r.scissorTest=!1;let a=s.autoClear;s.autoClear=!1;let o=this.main.texture,l=this.first;l.uniforms.t.value=o,l.uniforms.px.value.set(1/this.w,1/this.h),this.pass(l,this.d[0]);for(let h=1;h<this.levels;h++){let p=this.d[h-1];this.down.uniforms.t.value=p.texture,this.down.uniforms.px.value.set(.75/p.width,.75/p.height),this.pass(this.down,this.d[h])}let c=this.d[this.levels-1];for(let h=this.levels-2;h>=0;h--)this.up.uniforms.t.value=c.texture,this.up.uniforms.b.value=this.d[h].texture,this.up.uniforms.px.value.set(.6/c.width,.6/c.height),this.up.uniforms.k.value=h===0?.9:1,this.pass(this.up,this.p[h]),c=this.p[h];this.u.t.value=o,this.u.b.value=c.texture,this.pass(this.comp,null),s.autoClear=a}};var I_=["short02","short01","short03","short04","afro01","bob01","bob02","long01","ponytail01"],Qt=()=>new O,Dt=(i,t)=>i+Math.random()*(t-i),F1=Math.PI/180,Sh={std:{name:"\u65E2\u88FD\u54C1\uFF08\u793E\u9577\u7528\uFF09",hair:"short02",col:1512207},nana:{name:"\u4E03\u4E09",hair:"short04",col:1841430},waka:{name:"\u82E5\u624B\u8D77\u696D\u5BB6",hair:"short01",col:2824720},shira:{name:"\u540D\u8A89\u4F1A\u9577",hair:"short04",col:15000800},bob:{name:"\u524D\u4EFB\u306E\u79D8\u66F8\u304B\u3089\u501F\u7528",hair:"bob01",col:2299154},long:{name:"\u98A8\u306B\u306A\u3073\u304F\u9ED2\u9AEA",hair:"long01",col:1708558},afro:{name:"\u53CD\u7701\u30A2\u30D5\u30ED",hair:"afro01",col:2102028},kin:{name:"\u7D14\u91D1\u306E\u30AB\u30C4\u30E9",hair:"short02",col:14721838,metal:1}},L_="varying vec2 vUv; varying vec3 vW; void main(){ vUv=uv; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",Ml=(i,t,e={})=>new un({uniforms:t,vertexShader:L_,fragmentShader:"varying vec2 vUv; varying vec3 vW; "+i,transparent:!0,depthWrite:!1,blending:zr,side:pn,...e}),pf="float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);} float fb(vec2 p){return n2(p)*.5+n2(p*2.1)*.27+n2(p*4.3)*.15+n2(p*8.7)*.08;} ";function D_(i,t){let e=i.attributes.position,n=i.attributes.uv,s=new Map,r=new Uint32Array(e.count),a=[],o=[],l=[];for(let u=0;u<e.count;u++){let d=`${Math.floor(e.getX(u)/t)},${Math.floor(e.getY(u)/t)},${Math.floor(e.getZ(u)/t)},${Math.floor(n.getX(u)*12)},${Math.floor(n.getY(u)*12)}`,g=s.get(d);g===void 0&&(s.set(d,g=l.length),l.push(0),a.push(0,0,0),o.push(n.getX(u),n.getY(u))),r[u]=g,l[g]++,a[g*3]+=e.getX(u),a[g*3+1]+=e.getY(u),a[g*3+2]+=e.getZ(u)}l.forEach((u,d)=>{for(let g=0;g<3;g++)a[d*3+g]/=u});let c=[],h=i.index;for(let u=0;u<h.count;u+=3){let d=r[h.getX(u)],g=r[h.getX(u+1)],_=r[h.getX(u+2)];d!==g&&g!==_&&d!==_&&c.push(d,g,_)}let p=new Ce;return p.setAttribute("position",new ce(a,3)),p.setAttribute("uv",new ce(o,2)),p.setIndex(c),p}var Sl=class{constructor(t){let e=this.r=new hl({canvas:t,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});e.shadowMap.enabled=!0,e.shadowMap.type=ts,e.autoClear=!0,e.toneMapping=Dn,e.outputColorSpace=Zi,this.canvas=t,this.post=new yl(e),this.sc=new Qn,this.ws=new Qn,this.cam=new Be(32,.5,.08,90),this.fcam=new Be(38,1,.05,20),this.wcam=new Be(26,1,.1,20),this.fcam.layers.set(1),this.quality=2,this.scaleK=1,this.time=0,this.shot="main",this.shotT=0,this.shake=0,this.kick=0,this.fx={reduce:!1},this.flashV=0,this.gold=0,this.dark=0,this.red=0,this.cp=Qt().set(2,1.4,5.6),this.ct=Qt().set(.3,.95,0),this.cf=32,this.view={ang:0,trem:0},this.wipe=null,this.face=0,this.off=[0,0],this.crowd={mood:0,bow:0,bowT:0,storm:0};let n=new Ys(e).fromScene(new fl,.04).texture;this.sc.environment=this.ws.environment=n,this.ws.environmentIntensity=.55;let s=this.key=new Di(16777215,2.6);s.position.set(3.2,5.2,3.4),s.castShadow=!0,s.shadow.mapSize.set(1536,1536);let r=s.shadow.camera;r.left=-2.3,r.right=2.3,r.top=2.3,r.bottom=-1.4,r.near=2,r.far=12,s.shadow.normalBias=.018,s.shadow.bias=-4e-4,s.target.position.set(.2,.7,-.4),this.rim=new Di(9417983,1.6),this.rim.position.set(-3.5,3,-3.2),this.fl=new ji(15397631,0,14,1.4),this.fl.position.set(2.6,1.6,1.4),this.god=new Br(16769696,0,12,.5,.7,1),this.god.position.set(.2,6,.4),this.god.target.position.set(.2,.5,0),this.sc.add(s,s.target,this.rim,this.fl,this.god,this.god.target);for(let l of[s,this.rim,this.fl,this.god])l.layers.enable(1);let a=new Di(16773344,3);a.position.set(1.5,2,3);let o=new Di(8956671,2.4);o.position.set(-2,1,-2),this.ws.add(a,o),this.wk=a,this.ws.background=new It(.035,.05,.09),this.sc.background=new It(.02,.02,.03)}tex(t,e=!0){return(this.T||={})[t]||=(()=>{let n=new Fr().load(this.base+"tex/"+t+".webp",()=>{this.loaded++,this.onP?.(this.loaded/this.total)});return this.total++,n.colorSpace=e?Ke:"",n.anisotropy=8,n})()}mats(t,e,n={}){let s=(l,c)=>this.tex(l,c),r=t==="uchu",a=t.startsWith("kisha")?new ne({map:s("cloth_"+t),roughness:.86,side:2}):tf(s("suit"),s("suit_n",!1),js[n.suit||"kon"]),o={skin:Qd(s("skin_"+(r?"yakuin2":t)),s("skin_n",!1),{alien:r?1:0,tone:n.tone||1}),eye:r?new fn({color:328967,roughness:.05,clearcoat:1}):new ne({map:s("eye"),color:12166298,roughness:.1,envMapIntensity:1.2}),brow:pl(s("brow_"+e),n.brow||2892832,{alphaTest:.22}),lash:pl(s("lash"),1118481,{alphaTest:.3}),teeth:new ne({map:s("teeth"),roughness:.25,color:15262940}),suit:a,shoe:new fn({map:s("shoe"),roughness:.3,clearcoat:.6,clearcoatRoughness:.2})};for(let l of I_)o["hair_"+l]=n.hairs?.[l]||(n.hairs=n.hairs||{},n.hairs[l]=pl(s("hair_"+l),n.hair||2103831,{roughness:.42}));return o}async load(t,e){this.base=t,this.loaded=0,this.total=1,this.onP=e,await Kd(t+"people.json"),this.loaded++;let n=this.sc;this.boss=new as("shacho",this.mats("shacho","009"),{hair:"short02"}),this.o1=new as("yakuin1",this.mats("yakuin1","004",{suit:"hai",hair:12105908,brow:9079430,tone:.92}),{hair:"short04"}),this.o2=new as("yakuin2",this.mats("yakuin2","010",{suit:"stripe",hair:1643794}),{hair:"short01"}),n.add(this.boss.root,this.o1.root,this.o2.root),this.ab=new hs(this.boss,{wide:1.05}),this.a1=new hs(this.o1,{arms:"front"}),this.a2=new hs(this.o2,{wide:1.25});for(let s of[this.ab,this.a1,this.a2])s.offs.yaw=Math.PI/2;this.a1.offs.z=-.78,this.a1.offs.x=-.16,this.a2.offs.z=-1.52,this.a2.offs.x=-.12,this.boss.root.traverse(s=>{s.isMesh&&s.layers.enable(1)}),this.off3={ang1:0,ang2:0,v1:0,v2:0},this.wa={};for(let[s,r,a]of[["kisha","008","short01"],["kisha2","011","ponytail01"],["uchu","001",null]]){let o=new as(s,this.mats(s,r,{suit:"uchu",hair:s==="kisha"?1840659:2889490}),{hair:a}),l=new hs(o);if(l.pose(0),o.root.visible=!1,this.ws.add(o.root),this.wa[s]=l,s==="uchu")for(let c of["l","r"])o.b["eye_"+c].scale.set(1.75,1.45,1.15)}this.press(),this.air(),this.halo(),this.dress("kon","std"),await Promise.all([this.venue("kaigi")]),this.pose(0,0),await new Promise(s=>{let r=()=>this.loaded>=this.total?s():setTimeout(r,40);r(),setTimeout(s,15e3)})}bake(t,e,n){let s=this.wa[t],r=s.p,a=s.o;s.o={seat:e},s.ang=0;let o=e?-4.45:0,l=r.rest.head;s.reachK=1,s.reach={l:Qt().set(1.05,l.y+o+.1,l.z+3.1),r:Qt().set(-1.15,l.y+o-.05,l.z+2.5)},n==="pen"&&(s.reach.l.set(.9,l.y+o-5.4,l.z+3.2),s.reach.r.set(-.6,l.y+o-5.1,l.z+3.2),s.lookX=.3),s.offs.yaw=0,s.offs.x=s.offs.z=0,s.breath=0,s.pose(0);for(let d of["l","r"])for(let g of["index","middle","ring","pinky"])s.curl(g,d,.7);r.root.updateMatrixWorld(!0);let c=r.root.matrixWorld.clone().invert(),h=[],p=Qt(),u=[r.skin,r.suit,r.brow,r.shoe,...Object.values(r.hair).filter(d=>d.visible).map(d=>d.children[0])].filter(Boolean);for(let d of u){let g=d.geometry,_=g.attributes.position.count,m=new Float32Array(_*3);d.isSkinnedMesh&&d.skeleton.update();for(let S=0;S<_;S++)d.isSkinnedMesh?(d.getVertexPosition(S,p),p.applyMatrix4(d.matrixWorld)):p.fromBufferAttribute(g.attributes.position,S).applyMatrix4(d.matrixWorld),p.applyMatrix4(r.root.matrixWorld.clone().invert()).multiplyScalar(.1).toArray(m,S*3);let f=new Ce;f.setAttribute("position",new we(m,3)),f.setAttribute("uv",g.attributes.uv),f.setIndex(g.index);let v=D_(f,d===r.suit?.021:d===r.skin?.0125:.016);v.computeVertexNormals(),h.push([v,d.material,d===r.suit])}return s.o=a,s.reachK=0,s.lookX=0,s.breath=1,s.pose(0),{parts:h,cam:Qt().set(-.02,(l.y+o)*.1+.035,(l.z+3)*.1),hasCam:n!=="pen"}}press(){let t=this.pressG=new De;this.sc.add(t);let e=[],n=(S,y,E)=>y.forEach(w=>e.push([S+Dt(-.1,.1),w+Dt(-.1,.1),E]));n(2.55,[-1.75,-.95,-.1],1),n(3.35,[-1.5,-.6,.3,1.2],1),n(4.3,[-1.9,-1,-.1,.8,1.7],0),n(5.1,[-1.4,-.4,.5],0);let s=[["kisha",1,"cam"],["kisha2",1,"cam"],["kisha",1,"pen"],["kisha",0,"cam"],["kisha2",0,"cam"]],r=s.map(S=>this.bake(...S));this.alienK=[this.bakeAlien(1),this.bakeAlien(0)];let a=s.map(()=>[]),o=[[],[]];e.forEach((S,y)=>{let E=S[2],w=E?[0,1,2,0,1][y%5]:[3,4][y%2];a[w].push(S),o[E?0:1].push(S)}),a[0].push([1.78,1.55,1]),a[1].push([1.86,2.75,1]),o[0].push([1.78,1.55,1],[1.86,2.75,1]);let l=this.camGeo();this.flashes=[],this.inst=[];let c=(S,y,E)=>{let w=new De;t.add(w),w.visible=!E;let x=S.parts.map(([C,R,U])=>{let F=new ei(C,R,y.length);return F.frustumCulled=!1,U&&!E&&y.forEach((D,B)=>F.setColorAt(B,new It().setHSL(Dt(0,1),.25,Dt(.45,.95)))),w.add(F),F}),T=null;S.hasCam&&(T=new ei(l,new ne({color:1381914,roughness:.45,metalness:.4}),y.length),T.frustumCulled=!1,w.add(T)),this.inst.push({B:S,L:y.map(C=>({x:C[0],z:C[1],yaw:Math.atan2(-C[0]+.1,-C[1]),ph:Dt(0,6),sc:Dt(.95,1.05)})),im:x,ci:T,alien:E,grp:w})};r.forEach((S,y)=>a[y].length&&c(S,a[y],!1)),this.alienK.forEach((S,y)=>c(S,o[y],!0));let h=new ne({color:2303533,roughness:.6,metalness:.3}),p=[...e.filter(S=>S[2]),[1.78,1.55],[1.86,2.75]],u=new ei(new Ye(.42,.05,.42),h,p.length),d=new ei(new Ye(.42,.42,.035),h,p.length),g=new qt,_=new Qe;p.forEach((S,y)=>{let E=Math.atan2(-S[0]+.1,-S[1]);g.makeRotationFromEuler(_.set(0,E,0)),u.setMatrixAt(y,g.clone().setPosition(S[0],.42,S[1])),d.setMatrixAt(y,g.clone().setPosition(S[0]-Math.sin(E)*.22,.72,S[1]-Math.cos(E)*.22))}),this.chairs=[u,d],t.add(u,d),this.fm=Ml("uniform float a; void main(){ vec2 p=vUv*2.-1.; float r=length(p), s=max(0.,1.-abs(p.x)*22.*(.2+r))*max(0.,1.-abs(p.y)) + max(0.,1.-abs(p.y)*22.*(.2+r))*max(0.,1.-abs(p.x)); float d=max(0.,1.-r); gl_FragColor=vec4(vec3(.85,.93,1.)*(pow(d,5.)*14.+s*2.6+d*d*.5)*a,1.); }",{a:{value:0}}),this.stars=Array.from({length:8},()=>{let S=new Pt(new Ne(1.1,1.1),this.fm.clone());return S.visible=!1,S.renderOrder=5,this.sc.add(S),{m:S,t:9,k:1}});let m=this.boom=new De,f=new Pt(new hn(.012,.016,4,8),new ne({color:2237480,roughness:.3,metalness:.8}));f.rotation.z=Math.PI/2,f.position.x=2.1;let v=new Pt(new Ki(.075,.26,14,30),new ne({color:9145746,roughness:1}));{let S=v.geometry,y=S.attributes.position,E=S.attributes.normal;for(let w=0;w<y.count;w++){let x=Dt(-.006,.02);y.setXYZ(w,y.getX(w)+E.getX(w)*x,y.getY(w)+E.getY(w)*x,y.getZ(w)+E.getZ(w)*x)}S.computeVertexNormals()}v.rotation.z=Math.PI/2,m.add(f,v),m.rotation.z=.35,m.traverse(S=>S.castShadow=!0),this.sc.add(m)}bakeAlien(t){let e=this.wa.uchu,n=this.bake("uchu",t,"pen");e.p.root.updateMatrixWorld(!0);let s=new ni(1,18,12),r=e.p.rest.head,a=t?-4.45:0;for(let o of[-1,1]){let l=e.p.rest.eye_l,c=s.clone();c.scale(.052,.036,.03),c.rotateZ(o*.35),c.translate(o*l.x*.1,(l.y+a)*.1,l.z*.1+.02),c.translate(0,-.012,.03),n.parts.push([c,e.p.eye.material,!1])}return n.hasCam=!1,n}camGeo(){let t=[],e=(c,h,p,u)=>{c=c.toNonIndexed(),c.translate(h,p,u),t.push(c)};e(new Ye(.15,.1,.07),0,0,0);let n=new hn(.036,.042,.12,20);n.rotateX(Math.PI/2),e(n,0,-.005,.09),e(new Ye(.06,.04,.05),0,.068,0),e(new Ye(.075,.055,.05),0,.125,.01);let s=t.reduce((c,h)=>c+h.attributes.position.count,0),r=new Float32Array(s*3),a=new Float32Array(s*3),o=0;for(let c of t)r.set(c.attributes.position.array,o),a.set(c.attributes.normal.array,o),o+=c.attributes.position.array.length;let l=new Ce;return l.setAttribute("position",new we(r,3)),l.setAttribute("normal",new we(a,3)),l}tickPress(t){let e=this.crowd,n=new qt,s=new Re,r=new Qe,a=Qt(),o=Qt();e.bow=pe(e.bow,e.bowT,5,t);for(let c of this.inst)if(c.grp.visible){c.L.forEach((h,p)=>{let u=this.time*(1.1+h.sc*.5)+h.ph,d=e.mood>.5?(e.mood-.5)*2:0;r.set(e.bow*.75+Math.sin(u)*.012+d*Math.abs(Math.sin(u*5))*.06,h.yaw+Math.sin(u*.6)*.05,Math.sin(u*.8)*.01,"YXZ"),s.setFromEuler(r),a.set(h.x,d*Math.abs(Math.sin(u*6))*.04-e.bow*.02,h.z),n.compose(a,s,o.setScalar(h.sc));for(let g of c.im)g.setMatrixAt(p,n);c.ci&&(h.cam=c.B.cam.clone().applyMatrix4(n),c.ci.setMatrixAt(p,n.clone().multiply(new qt().makeTranslation(c.B.cam.x,c.B.cam.y,c.B.cam.z))))});for(let h of c.im)h.instanceMatrix.needsUpdate=!0;c.ci&&(c.ci.instanceMatrix.needsUpdate=!0)}e.rate=pe(e.rate||.6,e.rateT||.6,4,t),Math.random()<t*e.rate*(this.fx.reduce?.35:1)&&this.flash();let l=0;for(let c of this.stars){c.t+=t;let h=c.t<.02?1:Math.exp(-(c.t-.02)*16);c.m.visible=h>.01,c.m.visible&&(c.m.material.uniforms.a.value=h*c.k*(this.fx.reduce?.5:1),c.m.quaternion.copy(this.cam.quaternion),l+=h*c.k)}this.flashV=l,this.fl.intensity=Math.min(3,l)*(this.fx.reduce?3:11)}flash(t=1){let e=this.aliens,n=this.inst.filter(a=>a.ci&&a.grp.visible).flatMap(a=>a.L).filter(a=>a.cam),s=this.stars.reduce((a,o)=>a.t>o.t?a:o),r=e?{cam:Qt().set(Dt(2.4,5),Dt(1,1.9),Dt(-1.8,1.6))}:n[Math.random()*n.length|0];r&&(s.t=0,s.k=t*Dt(.5,1.05),s.m.position.copy(r.cam),s.m.position.y+=.12,s.m.scale.setScalar(Dt(.7,1.3)),this.fl.position.copy(s.m.position),this.onFlash?.(Lt((r.cam.x-1)/4,0,1)))}setAliens(t){this.aliens=t;for(let e of this.inst)e.grp.visible=e.alien===t}dress(t,e){this.suitId=t,this.wigId=e;let n=js[t],s=Sh[e];this.boss.suit.material.dress(n);for(let[o,l]of Object.entries(this.boss.hair))l.visible=o===s.hair;let r=this.wigO=this.boss.hair[s.hair],a=r.children[0].material;a.color.set(s.col),a.metalness=s.metal?.9:0,a.roughness=s.metal?.25:.42,r.position.set(0,0,0),r.rotation.set(0,0,0),this.wigFly=null}async venue(t){if(this.vid===t)return;this.vid=t,this.R&&(this.sc.remove(this.R.group),this.R.group.traverse(n=>{if(n.isMesh){n.geometry.dispose();for(let s of[].concat(n.material))s.map?.dispose(),s.dispose()}})),await Promise.all(["800","600"].map(n=>document.fonts.load(`${n} 40px "Shippori Mincho B1"`,"\u304A\u8A6B\u3073").catch(()=>{})));let e=this.R=ff(t);this.sc.add(e.group),this.key.color.setRGB(...e.key),this.rim.color.setRGB(...e.rim),this.sc.background.setRGB(...e.fog),this.sc.fog=e.sky?null:new Sr(this.sc.background,9,26),this.chairs?.forEach(n=>n.visible=!0),this.crk.material.color?.set(e.crack)}air(){let t=document.createElement("canvas");t.width=512,t.height=64;let e=t.getContext("2d"),n=(d,g)=>{e.save(),e.translate(d*64+32,32),g(),e.restore()},s=(d,g)=>{let _=e.createRadialGradient(0,0,0,0,0,d);_.addColorStop(0,`rgba(255,255,255,${g})`),_.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=_,e.fillRect(-32,-32,64,64)};n(0,()=>{e.fillStyle="#fff",e.beginPath(),e.moveTo(0,-26),e.bezierCurveTo(16,-2,18,22,0,24),e.bezierCurveTo(-18,22,-16,-2,0,-26),e.fill()}),n(1,()=>s(30,.8)),n(2,()=>{e.fillStyle="#fff",e.beginPath(),e.moveTo(0,-24),e.bezierCurveTo(26,-14,20,18,0,25),e.bezierCurveTo(-20,18,-26,-14,0,-24),e.fill(),e.clearRect(-3,-26,6,9)}),n(3,()=>{s(12,1),e.fillStyle="rgba(255,255,255,.9)",e.fillRect(-30,-.8,60,1.6),e.fillRect(-.8,-30,1.6,60)}),n(4,()=>{e.fillStyle="#fff",e.fillRect(-20,-26,40,52),e.fillStyle="#888";for(let d=0;d<7;d++)e.fillRect(-15,-20+d*6,30-d%3*6,2)}),n(5,()=>{e.fillStyle="#fff",e.beginPath();for(let d=0;d<9;d++){let g=d/9*6.28,_=14+Math.random()*13;e.lineTo(Math.cos(g)*_,Math.sin(g)*_)}e.fill()}),n(6,()=>{e.strokeStyle="#fff",e.lineWidth=2,e.beginPath(),e.moveTo(-20,22),e.quadraticCurveTo(0,0,18,-24),e.stroke(),e.fillStyle="rgba(255,255,255,.85)",e.beginPath(),e.moveTo(-14,16),e.quadraticCurveTo(-18,-14,18,-26),e.quadraticCurveTo(20,4,-14,16),e.fill()});let r=new pi(t),a=260,o=new kr;o.index=new Ne(1,1).index,o.setAttribute("position",new Ne(1,1).attributes.position),o.setAttribute("uv",new Ne(1,1).attributes.uv);for(let[d,g]of[["ip",4],["ic",4],["ir",3]])o.setAttribute(d,new Ji(new Float32Array(a*g),g).setUsage(Jc));o.instanceCount=a,this.pm=new un({uniforms:{t:{value:r}},vertexShader:"attribute vec4 ip,ic; attribute vec3 ir; varying vec2 vUv; varying vec4 vC; void main(){ vC=ic; vUv=vec2((uv.x+ir.y)/8.,uv.y); float c=cos(ir.x),s=sin(ir.x); vec2 p=position.xy*vec2(1.,ir.z); p=mat2(c,s,-s,c)*p*ip.w; vec4 w=viewMatrix*vec4(ip.xyz,1.); w.xy+=p; gl_Position=projectionMatrix*w; }",fragmentShader:"uniform sampler2D t; varying vec2 vUv; varying vec4 vC; void main(){ float a=texture2D(t,vUv).a*texture2D(t,vUv).r*min(vC.a,1.); if(a<.01) discard; gl_FragColor=vec4(vC.rgb,a); }",transparent:!0,depthWrite:!1});let l=new Pt(o,this.pm);l.frustumCulled=!1,l.renderOrder=4,l.layers.enable(1),this.sc.add(l),this.pg=o,this.P=Array.from({length:a},()=>({l:0})),this.pi=0;let c=document.createElement("canvas");c.width=c.height=512;let h=c.getContext("2d");h.translate(256,256),h.strokeStyle="#fff";for(let d=0;d<15;d++){let g=d/15*6.283+Math.random()*.3,_=0,m=0;h.lineWidth=9;for(let f=0;f<9;f++)h.lineWidth=8*(1-f/9)+.6,h.beginPath(),h.moveTo(_,m),g+=Dt(-.45,.45),_+=Math.cos(g)*29,m+=Math.sin(g)*29,h.lineTo(_,m),h.stroke(),Math.random()<.5&&(h.lineWidth*=.5,h.beginPath(),h.moveTo(_,m),h.lineTo(_+Math.cos(g+1)*36,m+Math.sin(g+1)*36),h.stroke())}let p=h.createRadialGradient(0,0,0,0,0,60);p.addColorStop(0,"#fff"),p.addColorStop(1,"rgba(255,255,255,0)"),h.fillStyle=p,h.fillRect(-60,-60,120,120);let u=new pi(c);this.crk=new Pt(new Ne(2.1,2.1),new Ln({alphaMap:u,color:657932,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),this.crk.rotation.x=-Math.PI/2,this.crk.position.set(.55,.006,0),this.sc.add(this.crk),this.fire=Ml(pf+"uniform float t,k; void main(){ vec2 u=vUv; u.x*=5.; float n=fb(vec2(u.x*1.6,u.y*1.5-t*1.7)), m=fb(vec2(u.x*3.+9.,u.y*3.-t*2.6)); float f=smoothstep(u.y*1.15,u.y*1.15+.32,(n*.75+m*.4)*k*1.15)*(1.-u.y); vec3 c=mix(vec3(.9,.05,.004),vec3(1.5,.42,.04),smoothstep(.15,.75,f)); c=mix(c,vec3(2.2,1.3,.35),smoothstep(.78,1.,f)); gl_FragColor=vec4(c*f*.85,1.); }",{t:{value:0},k:{value:0}}),this.fires=[[1.2,-2,8,2.8,0],[-2.6,0,6,2.6,Math.PI/2],[1.6,1.15,5,1.1,0]].map(([d,g,_,m,f])=>{let v=new Pt(new Ne(_,m),this.fire);return v.position.set(d,m/2-.02,g),v.rotation.y=f,v.visible=!1,this.sc.add(v),v})}puff(t,e){for(let n=0;n<t;n++){let s=this.P[this.pi++%this.P.length];Object.assign(s,{l:1,d:1,p:Qt(),v:Qt(),g:-4,s:.03,r:Dt(0,6),w:Dt(-3,3),k:1,c:[1,1,1],a:1,dr:1,sy:1,fl:0},e(n))}}tickAir(t){let e=this.pg.attributes;this.P.forEach((n,s)=>{if(n.l>0){n.l-=t/n.d,n.v.y+=n.g*t,n.dr!==1&&n.v.multiplyScalar(Math.exp(-n.dr*t)),n.p.addScaledVector(n.v,t),n.fl&&(n.p.x+=Math.sin(this.time*3+s)*n.fl*t),n.r+=n.w*t,n.p.y<.01&&n.g<0&&(n.p.y=.01,n.v.multiplyScalar(.2));let r=n.a*Math.min(1,n.l*4)*Math.min(1,(1-n.l)*14+.1);e.ip.setXYZW(s,n.p.x,n.p.y,n.p.z,n.s*(n.gr?1+(1-n.l)*n.gr:1)),e.ic.setXYZW(s,...n.c,r),e.ir.setXYZ(s,n.r,n.k,n.sy)}else e.ip.setW(s,0)});for(let n of["ip","ic","ir"])e[n].needsUpdate=!0}sweat(t=3,e=1){let n=this.headPos();this.puff(t,()=>({p:n.clone().add(Qt().set(Dt(-.12,.12),Dt(-.02,.16),Dt(-.13,.13))),v:Qt().set(Dt(-.7,.7)*e,Dt(.2,1.3)*e,Dt(-.7,.7)*e),g:-6,s:Dt(.012,.03),c:[.75,.92,1.15],a:.85,d:.8,w:0,r:0,sy:1.3}))}dust(t,e=16,n=1,s=[.55,.52,.48]){this.puff(e,()=>{let r=Dt(0,6.28);return{p:t.clone(),v:Qt().set(Math.cos(r)*Dt(.4,1.9)*n,Dt(.1,.8)*n,Math.sin(r)*Dt(.4,1.9)*n),g:-.4,dr:2.6,s:Dt(.12,.34),gr:1.8,k:1,c:s,a:.34,d:Dt(.7,1.4)}})}chips(t,e=14){this.puff(e,()=>({p:t.clone(),v:Qt().set(Dt(-1.8,1.8),Dt(1.5,4.5),Dt(-1.8,1.8)),g:-9,s:Dt(.03,.1),k:5,c:[.14,.14,.16],d:1.3,w:Dt(-12,12)}))}sparkle(t,e=0){this.puff(t,()=>({p:Qt().set(Dt(-1,1.5),Dt(e,2.2),Dt(-1.2,.9)),v:Qt().set(0,Dt(.15,.6),0),g:0,s:Dt(.03,.1),k:3,c:[3,2.3,1.1],d:Dt(.8,2),w:0,r:0}))}petals(t,e=2,n=[1.3,.72,.82]){this.puff(t,()=>({p:Qt().set(Dt(-1.6,2),Dt(1.8,3.4),Dt(-1.6,1.4)),v:Qt().set(Dt(-.3,.3),Dt(-.5,-.2),Dt(-.1,.1)),g:-.12,dr:.3,s:Dt(.045,.085),k:e,c:n,d:Dt(2.4,4),fl:.35}))}papers(t){this.puff(t,()=>({p:Qt().set(Dt(.5,3),Dt(.8,1.6),Dt(-1.5,1.5)),v:Qt().set(Dt(-2.4,.4),Dt(1.5,3.6),Dt(-.8,.8)),g:-2.8,dr:.9,s:Dt(.13,.22),k:4,c:[.95,.94,.9],d:Dt(1.6,2.6),w:Dt(-5,5),fl:.6}))}halo(){let t=document.createElement("canvas");t.width=t.height=1024;let e=t.getContext("2d");e.translate(512,512),e.strokeStyle=e.fillStyle="#fff";for(let n=0;n<48;n++){e.save(),e.rotate(n/48*6.2832);let s=n&1?470:500;e.globalAlpha=n&1?.7:1,e.beginPath(),e.moveTo(-5,-270),e.lineTo(0,-s),e.lineTo(5,-270),e.fill(),e.restore()}for(let[n,s]of[[262,12],[236,4],[180,3]])e.lineWidth=s,e.beginPath(),e.arc(0,0,n,0,7),e.stroke();for(let n=0;n<16;n++)e.save(),e.rotate(n/16*6.2832),e.lineWidth=4,e.beginPath(),e.ellipse(0,-208,16,26,0,0,7),e.stroke(),e.restore();this.hl=Ml("uniform sampler2D m; uniform float a,t; void main(){ vec2 p=vUv-.5; float k=texture2D(m,vUv).r, r=length(p); float sw=.75+.25*sin(atan(p.y,p.x)*8.+t*2.); gl_FragColor=vec4((vec3(3.6,2.3,.75)*k*sw+vec3(1.3,.75,.25)*max(0.,.5-r)*1.3)*a,1.); }",{m:{value:new pi(t)},a:{value:0},t:{value:0}}),this.haloM=new Pt(new Ne(2.7,2.7),this.hl),this.haloM.visible=!1,this.sc.add(this.haloM),this.rays=Ml(pf+"uniform float a,t; void main(){ float x=vUv.x, n=n2(vec2(x*9.+t*.25,0.))*n2(vec2(x*23.-t*.4,3.)); float e=smoothstep(0.,.18,x)*smoothstep(1.,.82,x); gl_FragColor=vec4(vec3(1.5,1.08,.5)*n*2.6*e*pow(vUv.y,.7)*a,1.); }",{a:{value:0},t:{value:0}}),this.rayM=[0,1,2].map(n=>{let s=new hn(.35,1.5+n*.35,4.6,40,1,!0),r=new Pt(s,this.rays);return r.position.set(.2,2.3,0),r.rotation.y=n,r.visible=!1,this.sc.add(r),r})}headPos(t=Qt()){return this.boss.b.head.getWorldPosition(t)}dropWig(){let t=this.wigO,e=t.children[0];e.updateWorldMatrix(!0,!1);let n=new De;this.sc.add(n);let s=new Pt(e.geometry,e.material),r=e.geometry.boundingBox||(e.geometry.computeBoundingBox(),e.geometry.boundingBox),a=r.getCenter(Qt());s.position.copy(a).negate();let o=new Re,l=Qt(),c=Qt();e.matrixWorld.decompose(c,o,l),n.position.copy(a.clone().applyMatrix4(e.matrixWorld)),n.quaternion.copy(o),n.scale.copy(l),n.add(s),s.castShadow=!0,t.visible=!1,this.wigFly={g:n,v:Qt().set(1.5,2.9,.5),w:Qt().set(6,3,-8),n:0}}tickWig(t,e){let n=this.wigFly,s=this.wigO;if(n)n.v.y-=7.5*t,n.g.position.addScaledVector(n.v,t),n.g.rotation.x+=n.w.x*t,n.g.rotation.z+=n.w.z*t,n.g.position.y<.1&&(n.g.position.y=.1,n.v.y<-.6?(n.v.y*=-.42,n.v.x*=.6,n.v.z*=.6,n.w.multiplyScalar(.5),n.n++,this.onWigBounce?.(n.n)):(n.v.set(0,0,0),n.w.multiplyScalar(Math.exp(-t*8)),n.g.rotation.x=pe(n.g.rotation.x,Math.round(n.g.rotation.x/6.283)*6.283,8,t),n.g.rotation.z=pe(n.g.rotation.z,Math.round(n.g.rotation.z/6.283)*6.283,8,t)));else if(s){let r=e*e;s.position.set(Math.sin(e*3)*.12*e,.35*r,.95*r+.25*e),s.rotation.set(.75*r+.1*e,.5*r*Math.sin(this.time*9)*.4,.38*e*e)}}clearWig(){this.wigFly&&(this.sc.remove(this.wigFly.g),this.wigFly=null),this.wigO.visible=!0}setWipe(t,e){for(let[n,s]of Object.entries(this.wa))s.p.root.visible=n===t;this.wipe=t?{who:t,mood:e,t:0}:null,t&&this.wa[t].p.feel(ge[e]||{})}mood(t){this.wipe&&this.wipe.mood!==t&&(this.wipe.mood=t,this.wa[this.wipe.who].p.feel(ge[t]||{}))}tickWipe(t){let e=this.wipe;if(!e)return;e.t+=t;let n=this.wa[e.who],s=n.p,r=e.talk>0?Math.abs(Math.sin(e.t*17))*.7+.2:0;e.talk=Math.max(0,(e.talk||0)-t),n.lookX=e.mood==="deep"?-.12:.05+(e.mood==="angry"?Math.sin(e.t*9)*.04:0),n.lookY=Math.sin(e.t*.9)*.08+(e.mood==="deep"?.25:0),n.pose(0,t),s.tickFace(t,11),r&&s.applyFace({open:r});let a=s.b.head.getWorldPosition(Qt());a.y+=.075,this.wcam.position.set(a.x+.12,a.y+.03,a.z+(e.who==="uchu"?1.3:1)-Math.min(.12,e.t*.05)),this.wcam.lookAt(a.x,a.y,a.z)}pose(t,e){let n=this.ab,s=this.view;n.pose(t,e);let r=this.boss.suit.material.u;r.bend.value=Lt(t/60,.15,1.5);let a=this.off3,o=this.offT??t,l=(c,h,p)=>{this.off3[h]+=((o-this.off3[c])*p-this.off3[h]*7)*e,this.off3[c]=Lt(this.off3[c]+this.off3[h]*e,0,172)};e&&(l("ang1","v1",26),l("ang2","v2",14)),this.a1.pose(a.ang1,e),this.a2.pose(a.ang2,e),this.o1.suit.material.u.bend.value=Lt(a.ang1/60,.15,1.4),this.o2.suit.material.u.bend.value=Lt(a.ang2/60,.25,1.4)}setShot(t){this.shot!==t&&(this.shot=t,this.shotT=0)}cameraTick(t){let e=this.shotT+=t,n=this.cam.aspect,s=this.view.ang,r=Qt(),a=Qt(),o=32,l=5,c=Qs((s-85)/60),h=Lt((.62-n)/.16,0,1),p=this.headPos(),u=()=>{let f=this.time;r.set(2+Math.sin(f*.21)*.06,Wt(1.45,1.15,c),Wt(5,4.75,c)),a.set(Wt(.27,.34,c),Wt(1,.74,c),0),o=32};if(this.shot==="main")u();else if(this.shot==="title"){let f=this.time*.12;r.set(1.35+Math.sin(f)*.25,1.42,3),a.set(.16,1.5,-.1),o=33,l=2.5}else if(this.shot==="closet")r.set(2.2,1.5,3.1),a.set(.05,1,0),o=38,l=5;else if(this.shot==="slate")r.set(1.5-e*.05,1.62,2.5-e*.16),a.set(0,1.44,-.05),o=30,l=e<.05?60:3,e<.05&&this.cp.set(1.6,1.62,2.7);else if(this.shot==="perfect"){let f=Math.max(Qs((s-85)/60),this.ab.prone),v=Math.min(1,e/2.4);if(e<.75)r.set(1.5-e*.5,.28+e*.12,2.5),a.set(.18+h*.16,f<.5?1.05:p.y<.5?.66:.8,0),o=40,l=e<.04?99:4;else{let S=-.55+v*.95,y=4.6+f*1.1;r.set(.2+f*.3+Math.sin(S)*y,1.1+v*.8,Math.cos(S)*y);let E=this.boss.b.pelvis.getWorldPosition(Qt()),w=(E.x+p.x)/2-h*.12;a.set(Wt(.18+h*.24,w,f),Wt(1,.72,f),0),r.x+=Wt(0,w-.48,f),o=33,l=e<.8?99:5}}else if(this.shot==="fail")e<.7?(r.copy(p).add(Qt().set(1,-.05,.85)),a.copy(p).add(Qt().set(.02,.05,0)),o=32,l=e<.04?99:6):(u(),o=36,l=7);else if(this.shot==="over")r.set(1.9+e*.12,.9+e*.22,4+e*.42),a.set(.25,.85,0),o=36,l=3;else if(this.shot==="tech")r.set(1.55,.55,4.6),a.set(.25,Lt(p.y*.8,.5,2.1),0),o=40,l=6;else if(this.shot==="end"){let f=e*.16;r.set(Math.sin(-.9+f)*5+.4,1.2+e*.12,Math.cos(-.9+f)*5),a.set(.8,1.15,0),o=38,l=e<.05?99:4}if(["main","title","closet","over","tech"].includes(this.shot)&&h>0){let f=1+h*.06;r.sub(a).multiplyScalar(f).add(a)}if(n>.62){let f=Lt(.62/n+.22,.62,1);r.sub(a).multiplyScalar(Math.max(f,.75)).add(a)}let d=1-Math.exp(-l*t);this.cp.lerp(r,d),this.ct.lerp(a,d),this.cf+=(o-this.cf)*d;let g=this.shake*(this.fx.reduce?.3:1);this.shake*=Math.exp(-t*5),this.kick=pe(this.kick,0,7,t);let _=f=>Math.sin(this.time*f)*g;this.cam.position.copy(this.cp).add(Qt().set(_(71)*.05,_(83)*.06,0)),this.cam.lookAt(this.ct.x+_(61)*.03,this.ct.y+_(77)*.035,this.ct.z);let m=this.cf*(1-this.kick*.12);Math.abs(this.cam.fov-m)>.001&&(this.cam.fov=m,this.cam.updateProjectionMatrix()),this.cam.setViewOffset?.(this.vw,this.vh,this.off[0],this.off[1],this.vw,this.vh)}resize(){let t=innerWidth,e=innerHeight,n=Math.min(devicePixelRatio||1,this.pr||[1.25,1.6,2][this.quality])*this.scaleK;this.vw=t,this.vh=e,this.r.setPixelRatio(1);let s=Math.max(2,Math.round(t*n)),r=Math.max(2,Math.round(e*n));this.r.setSize(s,r,!1),this.canvas.style.width="100%",this.canvas.style.height="100%",this.post.samples=this.quality>0?4:2,this.post.resize(s,r),this.cam.aspect=t/e,this.cam.updateProjectionMatrix()}gaugeAt(){let t=Qt().set(this.ab.offs.x-.02,.93,0).project(this.cam),e=Qt().set(this.ab.offs.x-.02,1.93,0).project(this.cam);return{x:(t.x+1)/2*this.vw,y:(1-t.y)/2*this.vh,m:Math.abs(t.y-e.y)/2*this.vh}}frame(t,e){this.time+=t;let n=this.time,s=this.view,r=this.boss.skin.material.u;this.tickPress(t),this.pose(s.ang,t),this.ab.shake=pe(this.ab.shake,s.trem,8,t),this.boss.tickFace(t),s.talk&&this.boss.applyFace({open:Math.abs(Math.sin(n*15))*.55*s.talk}),this.o1.tickFace(t),this.o2.tickFace(t),this.t1>0&&(this.t1-=t,(this.t1who||this.o1).applyFace({open:Math.abs(Math.sin(n*16))*.6})),r.tm.value=n,r.sweat.value=pe(r.sweat.value,s.sweat||0,3,t),r.flush.value=pe(r.flush.value,s.flush||0,4,t),this.tickWig(t,s.wig||0),this.tickAir(t),this.tickWipe(t);let a=this.goldV=pe(this.goldV||0,this.gold,5,t),o=this.darkV=pe(this.darkV||0,this.dark,14,t),l=this.redV=pe(this.redV||0,this.red,5,t),c=this.R,h=(1-o*.97)*(1-a*.72);this.key.intensity=c.keyI*h*(1-l*.25),this.key.color.setRGB(c.key[0],c.key[1]*(1-l*.4),c.key[2]*(1-l*.55)),this.rim.intensity=c.rimI*h+a*2.2,this.sc.environmentIntensity=c.env*(1-o*.94)*(1-a*.72),this.god.intensity=a*24,this.hl.uniforms.a.value=a*.42,this.hl.uniforms.t.value=this.rays.uniforms.t.value=n,this.rays.uniforms.a.value=a*.13,this.haloM.visible=a>.02;for(let _ of this.rayM)_.visible=a>.02;let p=this.headPos();this.haloM.position.set(this.ab.offs.x*.6-.1,Math.max(.95,p.y+.02),-.62),this.haloM.lookAt(this.cam.position),this.haloM.rotateZ(n*.12);let u=this.fireV=pe(this.fireV||0,this.fireT||0,3,t);this.fire.uniforms.t.value=n,this.fire.uniforms.k.value=u;for(let _ of this.fires)_.visible=u>.02;this.fires[2].visible=u>.02&&this.shot==="over",this.crk.material.opacity=pe(this.crk.material.opacity,this.crack||0,this.crack?30:3,t),this.crk.visible=this.crk.material.opacity>.01,c.spin&&(c.spin.rotation.y+=t*.03),c.rings&&c.rings.forEach((_,m)=>_.rotation.z+=t*(.2+m*.15)*(m&1?-1:1)),this.boom.position.set(Wt(1.05,.95,Lt(s.ang/100,0,1)),Math.max(.42,Wt(2.28,.55,Qs(s.ang/130))+Math.sin(n*1.3)*.02),-.18),this.boom.visible=!["title","closet","slate"].includes(this.shot),this.cameraTick(t);let d=this.post.u;d.time.value=n,d.bloom.value=.2+a*.26,d.sat.value=pe(d.sat.value,(this.satT??1)*(1-o*.4),6,t),d.vig.value=.85+a*.3,d.tint.value.set(1+l*.12,1-l*.12,1-l*.2),d.flash.value.set(1,1,1,Lt((this.flashV-1.2)*.1*(this.fx.reduce?.3:1),0,.3)+(this.white||0)),this.white=Math.max(0,(this.white||0)-t*2.6),d.blur.value=pe(d.blur.value,this.blurT||0,9,t),d.ca.value=this.shake*.5+l*.15;let g=[];if(this.rectW&&this.wipe&&g.push({scene:this.ws,cam:this.wcam,...this.rectW}),this.rectF&&this.faceOn){let _=this.boss.b.head,m=_.getWorldQuaternion(new Re),f=Qt().set(0,0,1).applyQuaternion(m),v=Qt().set(0,1,0).applyQuaternion(m),S=p.clone().addScaledVector(v,.085).addScaledVector(f,.1);this.fcam.position.copy(S).addScaledVector(f,.62).addScaledVector(v,-.12),this.fcam.position.y<.06&&s.ang<130&&(this.fcam.position.y=.06),this.fcam.up.copy(v),this.fcam.lookAt(S),g.push({scene:this.sc,cam:this.fcam,...this.rectF})}for(let _ of g){let m=_.w*this.vw/(_.h*this.vh);Math.abs(_.cam.aspect-m)>.001&&(_.cam.aspect=m,_.cam.updateProjectionMatrix())}this.post.render(this.sc,this.cam,g)}},ge={calm:{press:.25,slit:.15},angry:{browDown:1,sneer:.7,open:.35,grit:.5,neck:.5},shallow:{browDown:.9,frown:.8,slit:.5,sneer:.4},good:{browArch:.5,smile:.25,wide:.1},deep:{browArch:1,wide:.7,open:.55},wow:{browArch:1,wide:.9,smile:.8,open:.5},cry:{browUp:1,close:.8,grit:.5,frown:.6},meek:{browUp:.8,frown:.45,press:.3},strain:{browUp:1,browDown:.3,close:.85,grit:1,neck:1,sneer:.4},bow:{browUp:.7,close:.75,press:.6,frown:.3},bliss:{browArch:.4,close:1,smile:.75},panic:{browUp:1,browArch:.7,wide:1,open:.75,grit:.6,neck:.7},stern:{browDown:.45,press:.5,frown:.3},dead:{close:.5,open:.3,frown:.7,browUp:.8}};var bl=class{constructor(t){this.base=t,this.ready=!1,this.vol={music:.8,sfx:.9,voice:.9},this.buf={},this.loops={},this.bags={},this.lastPlay={},this.song=null,this.state="off",this.live=new Set,this.fevFx=[],this.combo=0,this.inten=0,this.log=null}get running(){return!!this.ready&&this.ctx?.state==="running"}now(t=0){return(this.ctx?.currentTime||0)+t}hasSong(t){let e=this.meta?.music?.[t];return!!e&&e.files.every(n=>this.buf[n]&&this.buf[n].org!==void 0)}beatLen(t=this.song){let e=this.meta?.music?.[t];return e?60/e.bpm:.4}muffle(t){if(!this.ctx)return;let e=this.ctx.currentTime;this.bus.music.gain.setTargetAtTime(this.vol.music**2*1.05*(t?.3:1),e,.08),this.muf=t}dip(t){let e=this.ctx.currentTime,n=this.cut.gain;n.cancelScheduledValues(e),n.setTargetAtTime(0,e,.02),n.setTargetAtTime(1,e+t,.12)}init(t){if(this.ctx){this.used=!0,this.ctx.state!=="running"&&this.ctx.resume();return}let e=this.ctx=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"});if(navigator.audioSession)try{navigator.audioSession.type="playback"}catch{}let n=(o=1,l)=>{let c=e.createGain();return c.gain.value=o,l&&c.connect(l),c};this.lim=e.createDynamicsCompressor(),Object.assign(this.lim,{}),this.lim.threshold.value=-3,this.lim.knee.value=0,this.lim.ratio.value=20,this.lim.attack.value=.002,this.lim.release.value=.09,this.lim.connect(e.destination),this.master=n(.92,this.lim),this.glue=e.createDynamicsCompressor(),this.glue.threshold.value=-15,this.glue.knee.value=12,this.glue.ratio.value=2.2,this.glue.attack.value=.012,this.glue.release.value=.16,this.glue.connect(this.master),this.bus={};for(let o of["music","sfx","voice"])this.bus[o]=n(1,this.glue);this.duck=n(1,this.bus.music),this.hp=e.createBiquadFilter(),this.hp.type="highpass",this.hp.frequency.value=20,this.lp=e.createBiquadFilter(),this.lp.type="lowpass",this.lp.frequency.value=2e4,this.hp.connect(this.lp),this.lp.connect(this.duck),this.cut=n(1,this.hp),this.stem={};for(let o of["drums","bass","other","vocals","full","pinch"])this.stem[o]=n(o==="pinch"?0:1,o==="pinch"?this.duck:this.cut);this.olp=e.createBiquadFilter(),this.olp.type="lowpass",this.olp.frequency.value=1500,this.olp.Q.value=.4,this.stem.other.disconnect(),this.stem.other.connect(this.olp),this.olp.connect(this.cut),this.rev={};for(let[o,l,c,h,p]of[["bar",.7,5.5,.008,.75],["hall",2.6,2.6,.03,.45]]){let u=e.createConvolver();u.buffer=this.ir(l,c,h,p);let d=n(o==="bar"?.8:.95,this.glue);u.connect(d),this.rev[o]=u}this.dly=e.createDelay(1),this.dly.delayTime.value=.19;let s=n(.34),r=n(.5,this.glue),a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=1900,a.Q.value=.5,this.dly.connect(a),a.connect(s),s.connect(this.dly),a.connect(r),this.ana=e.createAnalyser(),this.ana.fftSize=512,this.lim.connect(this.ana),this.setVol(this.vol),document.addEventListener("visibilitychange",()=>{document.hidden?e.suspend():this.used&&e.resume()})}ir(t,e,n,s){let r=this.ctx,a=t*r.sampleRate|0,o=r.createBuffer(2,a,r.sampleRate);for(let l=0;l<2;l++){let c=o.getChannelData(l),h=0,p=n*r.sampleRate|0;for(let u=p;u<a;u++){let d=(u-p)/(a-p),g=Wt(s,.12,d);h+=(Math.random()*2-1-h)*g,c[u]=h*Math.pow(1-d,e)}for(let u=0;u<9;u++){let d=p+((.002+Math.random()*.045)*r.sampleRate|0);c[d]+=(Math.random()<.5?-1:1)*(.7-u*.06)}}return o}setVol(t){if(Object.assign(this.vol,t),!this.ctx)return;let e=this.ctx.currentTime;for(let n in this.bus)this.bus[n].gain.setTargetAtTime(this.vol[n]**2*{music:1.05,sfx:1.1,voice:1.35}[n],e,.03)}async fetchBuf(t){if(this.buf[t])return this.buf[t];let e=await fetch(`${this.base}audio/${t}.mp3`);if(!e.ok)throw new Error(t+" "+e.status);let n=await e.arrayBuffer();return this.buf[t]=await new Promise((s,r)=>{this.ctx.decodeAudioData(n,s,r)?.catch?.(r)})}origin(t){let e=t.getChannelData(0),n=Math.min(e.length,t.sampleRate*.3|0),s=0;for(let r=0;r<n;r++)s=Math.max(s,Math.abs(e[r]));for(let r=0;r<n;r++)if(Math.abs(e[r])>s*.5)return r/t.sampleRate-.1;return 0}async load(t){this.meta=await(await fetch(this.base+"audio/meta.json")).json(),await Promise.all(["sfx","voice"].map(async e=>{let n=await this.fetchBuf(e);n.org=this.origin(n),t?.(e==="sfx"?.6:1)})),this.ready=!0}async loadMusic(t){this.meta?.music?.[t]&&await Promise.all(this.meta.music[t].files.map(e=>this.fetchBuf(e).then(n=>{n.org??=this.origin(n)})))}freeMusic(t){for(let[e,n]of Object.entries(this.meta.music))if(!t.includes(e))for(let s of n.files)delete this.buf[s]}pick(t){let e=this.meta.sfx[t];if(!e)return null;let n=this.bags[t];(!n||!n.length)&&(n=this.bags[t]=e.map((r,a)=>a).sort(()=>Math.random()-.5),n.length>1&&n[n.length-1]===this.lastPlay[t+"#"]&&n.unshift(n.pop()));let s=n.pop();return this.lastPlay[t+"#"]=s,e[s]}play(t,{gain:e=1,pan:n=0,rate:s=1,vary:r=.05,room:a=.16,hall:o=0,echo:l=0,when:c=0,bus:h="sfx",gap:p=0}={}){if(!this.ready||this.ctx.state!=="running")return null;let u=this.ctx,d=Math.max(u.currentTime,c);if(p&&d-(this.lastPlay[t]??-9)<p)return null;let g=this.pick(t);if(!g)return null;this.lastPlay[t]=d,this.log?.push([d,t]);let _=this.buf.sfx,m=u.createBufferSource();m.buffer=_,m.playbackRate.value=s*(1+(Math.random()*2-1)*r);let f=u.createGain();f.gain.value=e*(1+(Math.random()*2-1)*Math.min(.18,r*2));let v=u.createStereoPanner();v.pan.value=Lt(n,-1,1),m.connect(f),f.connect(v),v.connect(this.bus[h]);for(let[S,y]of[["bar",a],["hall",o]])if(y){let E=u.createGain();E.gain.value=y,v.connect(E),E.connect(this.rev[S]),m.addEventListener("ended",()=>E.disconnect())}if(l){let S=u.createGain();S.gain.value=l,v.connect(S),S.connect(this.dly),m.addEventListener("ended",()=>S.disconnect())}return m.start(d,_.org+g[0],g[1]),m.onended=()=>{v.disconnect()},m}note(t,e,n={}){let s=this.song&&this.meta.music[this.song],r=s?.root??9,a=s?.scale??[0,3,5,7,10],o=Math.floor(e/a.length),l=r+a[(e%a.length+a.length)%a.length]+o*12;this.play(t,{...n,vary:0,rate:Math.pow(2,(l-12)/12)})}loop(t,e,n=1,s=0){if(!this.ready)return;let r=this.ctx,a=this.loops[t];if(!a){if(e<.004)return;let l=this.meta.loops[t];if(!l)return;let c=r.createBufferSource();c.buffer=this.buf.sfx,c.loop=!0,c.loopStart=this.buf.sfx.org+l[0],c.loopEnd=c.loopStart+l[1];let h=r.createGain();h.gain.value=0;let p=r.createStereoPanner();c.connect(h),h.connect(p),p.connect(this.bus.sfx);let u=r.createGain();u.gain.value=.12,p.connect(u),u.connect(this.rev.bar),c.start(0,c.loopStart+Math.random()*l[1]*.9),a=this.loops[t]={s:c,g:h,p,x:u,quiet:0}}let o=r.currentTime;a.g.gain.setTargetAtTime(e,o,e>a.g.gain.value?.025:.07),a.s.playbackRate.setTargetAtTime(n,o,.05),a.p.pan.setTargetAtTime(s,o,.05),e<.004?++a.quiet>90&&(a.s.stop(),a.p.disconnect(),a.x.disconnect(),delete this.loops[t]):a.quiet=0}stopLoops(){for(let t in this.loops){let e=this.loops[t];e.g.gain.setTargetAtTime(0,this.ctx.currentTime,.06),e.s.stop(this.ctx.currentTime+.4)}this.loops={}}async loadVoice(t){let e=await this.fetchBuf("voice_"+t);e.org??=this.origin(e)}trim(t){let e=this.meta?.music||{},n=new Set(["sfx","voice",...t.map(s=>"voice_"+s),...t.flatMap(s=>e[s]?.files||[])]);this.song&&e[this.song]&&e[this.song].files.forEach(s=>n.add(s));for(let s in this.buf)n.has(s)||delete this.buf[s]}nextLen(t){let e=this.meta?.voice?.[t];if(!e)return 0;let n=this.bags["v"+t];return n?.length||(n=this.bags["v"+t]=e.map((s,r)=>r).sort(()=>Math.random()-.5)),e[n[n.length-1]][1]}say(t,{prio:e=1,chance:n=1,gap:s=0,pan:r=0,hall:a=0,rate:o=1,delay:l=0}={}){if(!this.ready||Math.random()>n)return!1;let c=this.meta.voice[t];if(!c||!this.buf["voice"+(c[0][3]||"")])return!1;let h=this.ctx,p=h.currentTime+l;if(this.vcur&&this.vcur.end>p&&this.vcur.prio>=e||p-(this.lastPlay["v"+t]??-99)<s)return!1;let u=this.bags["v"+t];u?.length||(u=this.bags["v"+t]=c.map((y,E)=>E).sort(()=>Math.random()-.5));let d=c[u.pop()];this.lastPlay["v"+t]=p,this.vcur&&this.vcur.end>p&&this.vcur.g.gain.setTargetAtTime(0,p,.03);let g=h.createBufferSource(),_=this.buf["voice"+(d[3]||"")];g.buffer=_,g.playbackRate.value=o;let m=h.createGain(),f=h.createStereoPanner();f.pan.value=r,g.connect(m),m.connect(f),f.connect(this.bus.voice);let v=h.createGain();v.gain.value=a||.07,f.connect(v),v.connect(a?this.rev.hall:this.rev.bar),g.start(p,_.org+d[0],d[1]),g.onended=()=>{f.disconnect(),v.disconnect()};let S=d[1]/o;return this.vcur={end:p+S,prio:e,g:m},this.duckBy(.42,S,p),this.log?.push([p,"v:"+t]),this.onSay?.(d[2],S+l),!0}duckBy(t,e,n=this.ctx.currentTime){let s=this.duck.gain;s.cancelScheduledValues(n),s.setTargetAtTime(t,n,.03),s.setTargetAtTime(1,n+e,.18)}startPart(t,e,n={}){let s=this.meta.music[this.song],r=s.parts[t],a=240/s.bpm,o=r.bars*a,l=[];for(let c of s.files){let h=this.buf[c];if(!h)continue;let p=c.split("_").pop(),u=this.ctx.createBufferSource(),d=this.ctx.createGain();u.buffer=h,u.loop=n.loop!==!1,u.loopStart=h.org+r.t,u.loopEnd=u.loopStart+o,d.gain.setValueAtTime(0,Math.max(0,e-.004)),d.gain.linearRampToValueAtTime(1,e+(n.fade??.004)),u.connect(d),d.connect(this.stem[p]||this.stem.full);let g=n.offset||0;u.start(e,u.loopStart+g),l.push([u,d]),this.live.add(l[l.length-1]);let _=l[l.length-1];u.addEventListener("ended",()=>{this.live.delete(_),d.disconnect()})}return this.stopPart(e),this.cur={part:t,t0:e-(n.offset||0),len:o,bar:a,nodes:l},this.cur}stopPart(t,e=.012){if(this.cur){for(let[n,s]of this.cur.nodes)s.gain.cancelScheduledValues(t),s.gain.setValueAtTime(1,t),s.gain.linearRampToValueAtTime(0,t+e),n.stop(t+e+.02);this.cur=null}}playSong(t,e="A",n={}){if(!this.running)return;let s=this.ctx,r=n.at||s.currentTime+(n.delay??.05);if(!this.hasSong(t)){this.stopPart(r),this.song=null;return}clearTimeout(this.thenT),this.stopPart(r,n.xfade??.05);let a=this.song;return this.song=t,this.resetMix(r),this.startPart(e,r,n),this.state=t,n.then&&(this.thenT=setTimeout(()=>this.state===t&&this.playSong(n.then,"A",{at:Math.max(s.currentTime+.02,r+this.cur.len)}),(r+this.cur.len-s.currentTime)*1e3-250)),r}resetMix(t=this.ctx.currentTime){for(let[e,n]of[[this.hp.frequency,20],[this.lp.frequency,2e4],[this.cut.gain,1],[this.duck.gain,1],[this.stem.pinch.gain,0]])e.cancelScheduledValues(t),e.setValueAtTime(n,t);this.inPinch=!1}nextBar(t=0,e=1){let n=this.ctx,s=this.cur;if(!s)return n.currentTime+t;let r=s.bar*e,a=n.currentTime+t-s.t0;return s.t0+Math.ceil(a/r)*r}beatPhase(){let t=this.cur;if(!t)return null;let e=t.bar/4;return(this.ctx.currentTime-(this.ctx.outputLatency||.02)-t.t0)/e}queueFever(t=this.song){let e=this.cur,n=this.ctx,s=e.bar/4,r=this.nextBar(s*1.15);this.savePos=this.song===t?(r-e.t0)%e.len:0,this.song=t,this.state=t,this.cut.gain.setValueAtTime(1,r-s),this.cut.gain.linearRampToValueAtTime(0,r-s+.015),this.cut.gain.setValueAtTime(0,r-.012),this.cut.gain.linearRampToValueAtTime(1,r),this.stem.pinch.gain.setTargetAtTime(0,r-s,.02),this.fevFx=[this.play("riser",{gain:.8,when:r-Math.min(s*2,r-n.currentTime),vary:0,hall:.3}),this.play("feverHit",{gain:1,when:r,vary:0,hall:.35})].filter(Boolean),this.startPart("B",r),this.inFever=!0;for(let a of["drums","bass","other","vocals"]){let o=this.stem[a].gain;o.cancelScheduledValues(r),o.setValueAtTime(a==="vocals"?1.12:1.04,r)}return this.olp.frequency.cancelScheduledValues(r),this.olp.frequency.setValueAtTime(19e3,r),this.hp.frequency.setTargetAtTime(20,r-.05,.02),r}endFever(){let t=this.nextBar(.02);return this.startPart("A",t,{offset:this.savePos||0,fade:.02}),this.inFever=!1,t}feverLen(t=this.song){let e=this.meta?.music?.[t];return e?.parts?.B?e.parts.B.bars*240/e.bpm:12.3}mix(t,{combo:e=0,drift:n=0,pinch:s=!1,teeter:r=!1}={}){if(!this.ready||!this.cur)return;let a=this.ctx.currentTime;if(!this.inFever&&this.meta.music[this.song].parts.B){let o=Lt(e/6,0,1);this.stem.drums.gain.setTargetAtTime(.92+.12*n,a,.1),this.stem.bass.gain.setTargetAtTime(1,a,.2),this.stem.other.gain.setTargetAtTime(Wt(.66,1,Math.max(o,n*.5)),a,.25),this.olp.frequency.setTargetAtTime(Wt(1700,19e3,Math.pow(Math.max(o,n*.45),1.4)),a,.18),this.stem.vocals.gain.setTargetAtTime(e>=5?1:0,a,.15)}this.lp.frequency.setTargetAtTime(r?420:2e4,a,r?.03:.1),s!==!!this.inPinch&&(this.inPinch=s,this.hp.frequency.setTargetAtTime(s?210:20,a,.2),this.stem.pinch.gain.setTargetAtTime(s?1:0,a,.15),s?this.startPinch():this.pin&&(this.pin.stop(a+1),this.pin=null))}startPinch(){let t=this.meta.loops.pinch;if(!t||!this.cur)return;let e=this.meta.music[this.song],n=this.ctx.createBufferSource();n.buffer=this.buf.sfx,n.loop=!0,n.loopStart=this.buf.sfx.org+t[0],n.loopEnd=n.loopStart+t[1],n.playbackRate.value=e.bpm/150,n.connect(this.stem.pinch),n.start(this.nextBar(0,.25),n.loopStart),this.pin?.stop?.(),this.pin=n}tapeStop(t=.55){let e=this.cur,n=this.ctx.currentTime;this.pin&&(this.pin.stop(n),this.pin=null),this.inFever=!1;for(let s of this.fevFx)try{s.stop(n+.05)}catch{}if(this.fevFx=[],this.cut.gain.cancelScheduledValues(n),this.cut.gain.setTargetAtTime(1,n,.01),!!this.live.size){for(let[s,r]of this.live)s.playbackRate.cancelScheduledValues(n),s.playbackRate.setValueAtTime(1,n),s.playbackRate.exponentialRampToValueAtTime(.08,n+t),r.gain.cancelScheduledValues(n),r.gain.setValueAtTime(1,n+t*.5),r.gain.linearRampToValueAtTime(0,n+t),s.stop(n+t+.05);this.cur=null,this.lp.frequency.cancelScheduledValues(n),this.lp.frequency.setValueAtTime(12e3,n),this.lp.frequency.exponentialRampToValueAtTime(500,n+t)}}stopAll(t=.2){this.ctx&&(this.pin&&(this.pin.stop(),this.pin=null),this.stopPart(this.ctx.currentTime+.01,t),this.inFever=!1)}};var Tl=[{id:"office",name:"\u793E\u5185",sub:"\u7B2C\u4E00\u7AE0\u3000\u8EAB\u5185\u306E\u6065",list:[[1,"\u4F1A\u793E\u306E\u30D7\u30EA\u30F3\u3092\u52DD\u624B\u306B\u98DF\u3079\u305F","\u3067\u3082\u3001\u304A\u3044\u3057\u304B\u3063\u305F\u305D\u3046\u3067\u3059","\u30D7\u30EA\u30F3\u306F\u4E09\u500B\u5165\u308A\u3060\u3063\u305F"],[2,"\u30D7\u30EA\u30F3\u306E\u540D\u524D\u3092\u81EA\u5206\u306B\u66F8\u304D\u63DB\u3048\u305F","\u7B46\u8DE1\u306F\u3001\u793E\u9577\u306E\u3082\u306E\u3067\u3059","\u300C\u3057\u3083\u3061\u3087\u304A\u300D\u3068\u66F8\u3044\u3066\u3042\u3063\u305F"],[0,"\u30A8\u30EC\u30D9\u30FC\u30BF\u30FC\u306E\u300C\u9589\u300D\u3092\u9023\u6253\u3057\u305F","","\u6249\u306E\u901F\u3055\u306F\u5909\u308F\u3089\u306A\u304B\u3063\u305F"],[1,"\u4F1A\u8B70\u5BA4\u3092\u663C\u5BDD\u3067\u4E09\u65E5\u9593\u4E88\u7D04\u3057\u305F","\u8B70\u984C\u306F\u300C\u7761\u7720\u300D\u3067\u3057\u305F","\u8B70\u4E8B\u9332\u306B\u306F\u5BDD\u8A00\u304C\u6B8B\u3063\u3066\u3044\u305F"],[0,"\u30E1\u30FC\u30EB\u306E\u8FD4\u4FE1\u3092\u300C\u308A\u3087\u300D\u3067\u6E08\u307E\u305B\u305F","","\u76F8\u624B\u306F\u53D6\u5F15\u5148\u306E\u4F1A\u9577\u3060\u3063\u305F"],[2,"\u671D\u793C\u3067\u4E09\u6642\u9593\u3001\u81EA\u5206\u306E\u5922\u3092\u8A9E\u3063\u305F","\u7D9A\u304D\u306F\u3001\u660E\u65E5\u3067\u3059","\u5922\u306F\u4E8C\u90E8\u69CB\u6210\u3060\u3063\u305F"],[1,"\u30B3\u30D4\u30FC\u7528\u7D19\u3059\u3079\u3066\u306B\u30CD\u30B3\u3092\u5370\u5237\u3057\u305F","\u304B\u308F\u3044\u3044\u3001\u3068\u8A55\u5224\u3067\u3059","\u682A\u4E3B\u7DCF\u4F1A\u306E\u8CC7\u6599\u3082\u30CD\u30B3\u3060\u3063\u305F"],[2,"\u793E\u5185Wi-Fi\u306E\u5408\u8A00\u8449\u3092\u6BCE\u671D\u5909\u3048\u305F","\u4ECA\u671D\u306F\u300C\u304A\u3053\u3063\u3066\u308B\u300D\u3067\u3057\u305F","\u6728\u66DC\u65E5\u306F\u300C\u3072\u307F\u3064\u300D\u3060\u3063\u305F"],[0,"\u89B3\u8449\u690D\u7269\u306B\u8A71\u3057\u304B\u3051\u3066\u3044\u305F","","\u8FD4\u4E8B\u3092\u5F85\u3063\u3066\u3044\u305F"],[1,"\u89B3\u8449\u690D\u7269\u3092\u90E8\u9577\u306B\u6607\u9032\u3055\u305B\u305F","\u4EBA\u671B\u306F\u3001\u3042\u308A\u307E\u3059","\u6709\u7D66\u3082\u53D6\u3063\u3066\u3044\u308B"],[2,"\u7D4C\u8CBB\u3067\u30B2\u30FC\u30DF\u30F3\u30B0\u30C1\u30A7\u30A2\u3092\u8CFC\u5165","\u5149\u308B\u3093\u3067\u3059\u3088\u3001\u3053\u308C\u304C","\u4E03\u8272\u306B\u5149\u308B"],[3,"\u30B2\u30FC\u30DF\u30F3\u30B0\u30C1\u30A7\u30A2\u3092\u793E\u7528\u8ECA\u3068\u3057\u3066\u767B\u9332","\u8ECA\u691C\u306F\u3001\u901A\u308A\u307E\u3057\u305F","\u99D0\u8ECA\u5834\u3082\u4E00\u53F0\u3076\u3093\u501F\u308A\u3066\u3044\u305F"],[3,"\u793E\u54E1\u65C5\u884C\u306E\u884C\u304D\u5148\u3092\u81EA\u5B85\u306B\u3057\u305F","\u5915\u98DF\u306F\u3001\u30AB\u30EC\u30FC\u3067\u3057\u305F","\u4E8C\u6CCA\u4E09\u65E5\u3060\u3063\u305F"],[4,"\u793E\u54E1\u65C5\u884C\u306E\u53C2\u52A0\u8005\u304B\u3089\u5BBF\u6CCA\u8CBB\u3092\u53D6\u3063\u305F","\u671D\u98DF\u306F\u3001\u5225\u6599\u91D1\u3067\u3059","\u5E03\u56E3\u306F\u81EA\u5206\u3067\u6577\u3044\u305F"],[2,"\u6709\u7D66\u306E\u7533\u8ACB\u3092\u4FF3\u53E5\u306B\u9650\u3063\u305F","\u5B63\u8A9E\u304C\u306A\u3044\u3068\u3001\u5374\u4E0B\u3067\u3059","\u300C\u590F\u4F11\u307F\u3000\u3042\u3042\u590F\u4F11\u307F\u3000\u590F\u4F11\u307F\u300D\u306F\u901A\u3063\u305F"],[2,"\u30BF\u30A4\u30E0\u30AB\u30FC\u30C9\u3092\u7802\u6642\u8A08\u306B\u5909\u3048\u305F","\u843D\u3061\u304D\u308B\u307E\u3067\u5E30\u308C\u307E\u305B\u3093","\u7802\u306F\u793E\u9577\u304C\u8DB3\u3057\u3066\u3044\u305F"],[2,"\u793E\u6B4C\u3092\u81EA\u4F5C\u306E\u30E9\u30C3\u30D7\u306B\u5DEE\u3057\u304B\u3048\u305F","\u4E8C\u756A\u304C\u3001\u7279\u306B\u3072\u3069\u3044\u3067\u3059","\u300C\u682A\u4FA1\u300D\u3068\u300C\u30D0\u30AB\u304B\u300D\u3067\u97FB\u3092\u8E0F\u3093\u3060"],[3,"\u793E\u54E1\u8A3C\u306E\u5199\u771F\u3092\u5168\u54E1\u81EA\u5206\u306E\u9854\u306B\u3057\u305F","\u5165\u9928\u306F\u3001\u3067\u304D\u3066\u3057\u307E\u3044\u307E\u3059","\u8B66\u5099\u54E1\u3082\u81EA\u5206\u306E\u9854\u3060\u3063\u305F"],[1,"\u5DEE\u3057\u5165\u308C\u306E\u30C9\u30FC\u30CA\u30C4\u306E\u7A74\u3060\u3051\u914D\u3063\u305F","\u771F\u3093\u4E2D\u306F\u3001\u7121\u4E8B\u3067\u3059","\u5916\u5074\u306F\u793E\u9577\u304C\u4FDD\u7BA1\u3057\u3066\u3044\u308B"],[0,"\u51B7\u623F\u306E\u6E29\u5EA6\u3092\u4E00\u5EA6\u3060\u3051\u4E0B\u3052\u305F","","\u7D4C\u7406\u304C\u6C17\u3065\u3044\u305F"],[1,"\u5168\u54E1\u306E\u30DE\u30B0\u30AB\u30C3\u30D7\u3092\u4E00\u30BB\u30F3\u30C1\u305A\u3089\u3057\u305F","\u72AF\u884C\u306F\u3001\u6DF1\u591C\u3067\u3059","\u51E0\u5E33\u9762\u306A\u72AF\u884C\u3060\u3063\u305F"],[3,"\u793E\u9577\u5BA4\u306B\u6D41\u3057\u305D\u3046\u3081\u3093\u3092\u5F15\u3044\u305F","\u4E0B\u6D41\u304C\u3001\u79C1\u306E\u5E2D\u3067\u3059","\u7AF9\u306F\u7D4C\u8CBB\u3067\u843D\u3061\u3066\u3044\u305F"],[4,"\u30DC\u30FC\u30CA\u30B9\u3092\u300C\u6C17\u6301\u3061\u300D\u3067\u652F\u7D66\u3057\u305F","\u6C17\u6301\u3061\u306F\u3001\u975E\u8AB2\u7A0E\u3067\u3059","\u5C01\u7B52\u306E\u4E2D\u306F\u7A7A\u6C17\u3060\u3063\u305F"],[5,"\u5168\u793E\u54E1\u306E\u7D66\u6599\u3092\u3069\u3093\u3050\u308A\u3067\u652F\u7D66\u3057\u305F","\u5E3D\u5B50\u3064\u304D\u306F\u3001\u9AD8\u3044\u3093\u3067\u3059","\u70BA\u66FF\u30EC\u30FC\u30C8\u306F\u4E00\u7C92\u516B\u5186\u3060\u3063\u305F"]]},{id:"company",name:"\u4F1A\u793E",sub:"\u7B2C\u4E8C\u7AE0\u3000\u4F01\u696D\u306E\u793E\u4F1A\u7684\u8CAC\u4EFB",list:[[2,"\u65B0\u5546\u54C1\u300C\u305F\u3060\u306E\u6C34\u300D\u304C\u3001\u305F\u3060\u306E\u7A7A\u6C17\u3060\u3063\u305F","\u8EFD\u304F\u3066\u3001\u597D\u8A55\u3067\u3059","\u5BB9\u5668\u306F\u3068\u3066\u3082\u7ACB\u6D3E\u3060\u3063\u305F"],[3,"\u8CDE\u5473\u671F\u9650\u3092\u300C\u6C17\u304C\u5411\u3044\u305F\u3089\u300D\u3068\u8868\u793A\u3057\u305F","\u79C1\u306F\u3001\u5411\u3044\u3066\u3044\u307E\u3059","\u4FDD\u5065\u6240\u3082\u5411\u3044\u3066\u3044\u306A\u304B\u3063\u305F"],[1,"\u516C\u5F0F\u30AD\u30E3\u30E9\u306E\u4E2D\u306E\u4EBA\u304C\u793E\u9577\u3060\u3063\u305F","\u8E0A\u308A\u306F\u3001\u4E0A\u624B\u3067\u3059","\u5B50\u3069\u3082\u306B\u4E00\u756A\u4EBA\u6C17\u3060\u3063\u305F"],[3,"\u516C\u5F0F\u30AD\u30E3\u30E9\u306E\u982D\u3060\u3051\u3067\u51FA\u52E4\u3057\u305F","\u524D\u304C\u3001\u898B\u3048\u3066\u3044\u307E\u305B\u3093","\u53D6\u5F15\u5148\u306F\u6C17\u3065\u304B\u306A\u304B\u3063\u305F"],[4,"\u300C\u500B\u4EBA\u306E\u611F\u60F3\u3067\u3059\u300D\u3092\u5168\u90E8\u81EA\u5206\u3067\u66F8\u3044\u305F","\u611F\u60F3\u306F\u3001\u500B\u4EBA\u306E\u3082\u306E\u3067\u3059","\u4E09\u767E\u4EBA\u3076\u3093\u66F8\u304D\u5206\u3051\u3066\u3044\u305F"],[2,"\u304A\u5BA2\u69D8\u76F8\u8AC7\u5BA4\u3092\u7559\u5B88\u756A\u96FB\u8A71\u3060\u3051\u306B\u3057\u305F","\u7559\u5B88\u306F\u3001\u4E03\u5E74\u76EE\u3067\u3059","\u9332\u97F3\u306F\u4E8C\u4E07\u4EF6\u305F\u307E\u3063\u3066\u3044\u305F"],[3,"\u300C\u5168\u7C73\u304C\u6CE3\u3044\u305F\u300D\u306E\u5168\u7C73\u304C\u4E09\u4EBA\u3060\u3063\u305F","\u4E00\u4EBA\u306F\u3001\u82B1\u7C89\u75C7\u3067\u3059","\u6B8B\u308B\u4E8C\u4EBA\u306F\u5144\u5F1F\u3060\u3063\u305F"],[2,"\u6E80\u8DB3\u5EA6\u4E00\u4F4D\u306E\u30A2\u30F3\u30B1\u30FC\u30C8\u5BFE\u8C61\u304C\u6BCD\u3060\u3063\u305F","\u304A\u6BCD\u3055\u307E\u3082\u3001\u4E09\u4F4D\u3068\u8FF7\u3063\u305F\u3068","\u4E8C\u4F4D\u306F\u300C\u4F55\u3082\u3057\u306A\u3044\u300D\u3060\u3063\u305F"],[4,"\u672C\u793E\u30D3\u30EB\u3092\u7D19\u3067\u5EFA\u3066\u305F","\u96E8\u306E\u65E5\u306F\u3001\u4F11\u307F\u3067\u3059","\u5730\u4E0B\u306F\u6298\u308A\u7D19\u3060\u3063\u305F"],[3,"\u9AD8\u7D1A\u30AB\u30CB\u306E\u30CF\u30B5\u30DF\u304C\u6D17\u6FEF\u3070\u3055\u307F\u3060\u3063\u305F","\u306F\u3055\u3080\u529B\u306F\u3001\u672C\u7269\u3067\u3059","\u6D17\u6FEF\u7269\u306F\u3088\u304F\u4E7E\u3044\u305F"],[2,"\u65B0\u5E79\u7DDA\u306E\u5E2D\u3092\u5168\u90E8\u3001\u8377\u7269\u306E\u305F\u3081\u306B\u53D6\u3063\u305F","\u8377\u7269\u306F\u3001\u5098\u4E00\u672C\u3067\u3059","\u5098\u306F\u7A93\u5074\u306B\u5EA7\u3063\u3066\u3044\u305F"],[3,"\u53D6\u6271\u8AAC\u660E\u66F8\u3092\u30DD\u30A8\u30E0\u306B\u3057\u305F","\u611F\u96FB\u306E\u7AE0\u306F\u3001\u540D\u4F5C\u3067\u3059","\u91CD\u7248\u304C\u6C7A\u307E\u3063\u305F"],[4,"\u682A\u4E3B\u306B\u300C\u682A\u300D\u3068\u3057\u3066\u91CE\u83DC\u306E\u30AB\u30D6\u3092\u9001\u3063\u305F","\u914D\u5F53\u306F\u3001\u8449\u3063\u3071\u3067\u3059","\u7FCC\u5E74\u306E\u682A\u4E3B\u306F\u6F2C\u7269\u3092\u9001\u3063\u3066\u304D\u305F"],[1,"\u8B1D\u7F6A\u6587\u306B\u300C\uFF08\u7B11\uFF09\u300D\u3092\u4ED8\u3051\u305F","\u672C\u4EBA\u306F\u3001\u771F\u9854\u3067\u3057\u305F","\uFF08\u7B11\uFF09\u306F\u793E\u9577\u306E\u53E3\u3050\u305B\u3060\u3063\u305F"],[4,"\u8B1D\u7F6A\u6587\u3092\u53BB\u5E74\u306E\u4F7F\u3044\u56DE\u3057\u306B\u3057\u305F","\u65E5\u4ED8\u3060\u3051\u306F\u3001\u76F4\u3057\u307E\u3057\u305F","\u65E5\u4ED8\u3082\u53BB\u5E74\u306E\u307E\u307E\u3060\u3063\u305F"],[5,"\u8B1D\u7F6A\u4F1A\u898B\u306E\u53D7\u4ED8\u3067\u5165\u5834\u6599\u3092\u53D6\u3063\u305F","\u7269\u8CA9\u3082\u3001\u597D\u8ABF\u3067\u3059","\u8A18\u5FF5\u30BF\u30AA\u30EB\u304C\u5B8C\u58F2\u3057\u305F"],[2,"\u7121\u6599\u4F53\u9A13\u306E\u89E3\u7D04\u65B9\u6CD5\u3092\u6D1E\u7A9F\u306B\u96A0\u3057\u305F","\u677E\u660E\u306F\u3001\u5225\u58F2\u308A\u3067\u3059","\u4ECA\u3082\u4E09\u4EBA\u304C\u63A2\u3057\u3066\u3044\u308B"],[3,"\u793E\u540D\u3092\u5BDD\u8A00\u3067\u6C7A\u3081\u305F","\u5019\u88DC\u306F\u3001\u3044\u3073\u304D\u3067\u3057\u305F","\u30E4\u30E9\u30AB\u30B7\u30FB\u30DB\u30FC\u30EB\u30C7\u30A3\u30F3\u30B0\u30B9\u306B\u306A\u3063\u305F"],[3,"\u300C\u624B\u4F5C\u308A\u300D\u306E\u624B\u304C\u30ED\u30DC\u30C3\u30C8\u3060\u3063\u305F","\u771F\u5FC3\u306F\u3001\u5165\u529B\u305A\u307F\u3067\u3059","\u30ED\u30DC\u30C3\u30C8\u306F\u300C\u5FC3\u300D\u306E\u6F22\u5B57\u304C\u66F8\u3051\u308B"],[4,"\u5DE5\u5834\u306E\u7159\u3067\u7A7A\u306B\u81EA\u5206\u306E\u4F3C\u9854\u7D75\u3092\u63CF\u3044\u305F","\u4ECA\u65E5\u306F\u3001\u304F\u3082\u308A\u3067\u3059","\u672C\u4EBA\u3088\u308A\u7537\u524D\u3060\u3063\u305F"],[2,"\u5168\u81EA\u52D5\u30C9\u30A2\u304C\u3001\u793E\u9577\u306E\u624B\u52D5\u3060\u3063\u305F","\u4E00\u65E5\u3001\u516B\u767E\u56DE\u3067\u3059","\u8155\u3060\u3051\u304C\u82E5\u3044"],[4,"\u907F\u96E3\u8A13\u7DF4\u3092\u629C\u304D\u6253\u3061\u3067\u672C\u756A\u306B\u3057\u305F","\u6D88\u9632\u8ECA\u306F\u3001\u672C\u7269\u3067\u3059","\u4E00\u756A\u306B\u9003\u3052\u305F\u306E\u306F\u793E\u9577\u3060\u3063\u305F"],[3,"\u30C6\u30EC\u30D3CM\u3092\u56DB\u5341\u4E94\u5206\u9593\u6D41\u3057\u305F","\u6700\u7D42\u56DE\u306F\u3001\u6CE3\u3051\u307E\u3059","\u30B9\u30D4\u30F3\u30AA\u30D5\u3082\u6C7A\u307E\u3063\u3066\u3044\u305F"],[5,"\u8001\u8217\u306E\u300C\u5275\u696D\u4E09\u767E\u5E74\u300D\u304C\u4E09\u65E5\u3060\u3063\u305F","\u6C17\u6301\u3061\u306F\u3001\u4E09\u767E\u5E74\u3067\u3059","\u306E\u308C\u3093\u306E\u30BF\u30B0\u304C\u4ED8\u3044\u305F\u307E\u307E\u3060\u3063\u305F"]]},{id:"nation",name:"\u5168\u56FD",sub:"\u7B2C\u4E09\u7AE0\u3000\u304A\u8336\u306E\u9593\u306E\u6012\u308A",list:[[3,"\u5168\u56FD\u306E\u4FE1\u53F7\u3092\u6C17\u5206\u3067\u5909\u3048\u3066\u3044\u305F","\u4ECA\u671D\u306F\u3001\u9752\u3044\u6C17\u5206\u3067","\u6E0B\u6EDE\u306F\u300C\u5473\u300D\u3068\u8AAC\u660E\u3057\u305F"],[4,"\u65E5\u66DC\u65E5\u3092\u58F2\u5374\u3057\u305F","\u6708\u66DC\u306F\u3001\u4E8C\u3064\u8CB7\u3044\u307E\u3057\u305F","\u8CB7\u3044\u624B\u3082\u6708\u66DC\u65E5\u306B\u82E6\u3057\u3093\u3067\u3044\u308B"],[3,"\u5BCC\u58EB\u5C71\u306E\u9AD8\u3055\u3092\u52DD\u624B\u306B\u56DB\u6368\u4E94\u5165\u3057\u305F","\u5207\u308A\u304C\u3001\u3044\u3044\u306E\u3067","\u5C71\u306F\u56DB\u5343\u30E1\u30FC\u30C8\u30EB\u3092\u540D\u4E57\u308A\u59CB\u3081\u305F"],[2,"\u685C\u524D\u7DDA\u3092\u8ECA\u3067\u8FFD\u3044\u629C\u3044\u305F","\u5317\u6D77\u9053\u306B\u306F\u3001\u7740\u304D\u307E\u3057\u305F","\u685C\u306F\u307E\u3060\u9759\u5CA1\u306B\u3044\u305F"],[4,"\u56FD\u6C11\u306E\u795D\u65E5\u3092\u5168\u90E8\u3001\u81EA\u5206\u306E\u8A95\u751F\u65E5\u306B\u3057\u305F","\u304A\u3081\u3067\u3068\u3046\u3001\u3054\u3056\u3044\u307E\u3059","\u30B1\u30FC\u30AD\u306F\u56FD\u304C\u7528\u610F\u3057\u305F"],[5,"\u6D88\u8CBB\u7A0E\u3092\u300C\u304A\u6C17\u6301\u3061\u300D\u306B\u3057\u305F","\u79C1\u306F\u3001\u30BC\u30ED\u3067\u3059","\u56FD\u5EAB\u306F\u6298\u308A\u9DB4\u3067\u57CB\u307E\u3063\u305F"],[3,"\u6885\u96E8\u660E\u3051\u3092\u72EC\u65AD\u3067\u5BA3\u8A00\u3057\u305F","\u5098\u306F\u3001\u6301\u3063\u3066\u3044\u307E\u3059","\u5BA3\u8A00\u306E\u4E09\u79D2\u5F8C\u306B\u964D\u3063\u305F"],[4,"\u6771\u4EAC\u30BF\u30EF\u30FC\u3092\u6D17\u6FEF\u7269\u5E72\u3057\u306B\u4F7F\u3063\u305F","\u4E7E\u304D\u306F\u3001\u6700\u9AD8\u3067\u3059","\u304F\u3064\u4E0B\u304C\u4E00\u8DB3\u3001\u4ECA\u3082\u4E0A\u306B\u3042\u308B"],[2,"\u5168\u56FD\u306E\u76C6\u8E0A\u308A\u306E\u66F2\u3092\u30D0\u30E9\u30FC\u30C9\u306B\u3057\u305F","\u307F\u306A\u3001\u6CE3\u304D\u306A\u304C\u3089","\u6AD3\u306E\u4E0A\u3067\u30BD\u30ED\u304C\u3042\u3063\u305F"],[5,"\u56FD\u4F1A\u4E2D\u7D99\u3092\u81EA\u5206\u306E\u30DB\u30FC\u30E0\u30D3\u30C7\u30AA\u306B\u3057\u305F","\u8996\u8074\u7387\u306F\u3001\u904E\u53BB\u6700\u9AD8\u3067\u3059","\u4E3B\u6F14\u306F\u611B\u72AC\u3060\u3063\u305F"],[4,"\u65E5\u672C\u5217\u5CF6\u3092\u53F3\u306B\u4E94\u30BB\u30F3\u30C1\u305A\u3089\u3057\u305F","\u8AA4\u5DEE\u306E\u3001\u7BC4\u56F2\u3067\u3059","\u5DE6\u306E\u6D77\u304C\u3055\u307F\u3057\u304C\u3063\u305F"],[3,"\u5730\u56F3\u306E\u300C\u73FE\u5728\u5730\u300D\u3092\u5168\u90E8\u540C\u3058\u5834\u6240\u306B\u3057\u305F","\u8FF7\u3063\u305F\u3089\u3001\u5F0A\u793E\u3067\u3059","\u5F0A\u793E\u3082\u8FF7\u3063\u3066\u3044\u305F"],[4,"\u4E94\u5341\u97F3\u304B\u3089\u300C\u306C\u300D\u3092\u7121\u65AD\u3067\u5EC3\u6B62\u3057\u305F","\u56F0\u308B\u306E\u306F\u3001\u30A4\u30CC\u3060\u3051\u3067\u3059","\u300C\u3044\u300D\u3068\u547C\u3070\u308C\u305F\u72AC\u304C\u5897\u3048\u305F"],[2,"\u56DE\u89A7\u677F\u3092\u65E2\u8AAD\u3060\u3051\u3067\u6B62\u3081\u305F","\u753A\u5185\u306F\u3001\u5B58\u3058\u307E\u305B\u3093","\u662D\u548C\u516D\u5341\u4E8C\u5E74\u306E\u56DE\u89A7\u677F\u3060\u3063\u305F"],[3,"\u6D77\u306E\u5BB6\u3092\u5C71\u306B\u5EFA\u3066\u305F","\u6CE2\u306F\u3001\u9332\u97F3\u3067\u3059","\u6D6E\u304D\u8F2A\u3067\u767B\u5C71\u3059\u308B\u5BA2\u304C\u5897\u3048\u305F"],[5,"\u6625\u3068\u79CB\u3092\u5728\u5EAB\u51E6\u5206\u3057\u305F","\u590F\u306F\u3001\u5927\u91CF\u306B\u3042\u308A\u307E\u3059","\u590F\u306F\u8FD4\u54C1\u3067\u304D\u306A\u304B\u3063\u305F"],[4,"\u7435\u7436\u6E56\u306E\u6813\u3092\u629C\u3044\u305F","\u6813\u306F\u3001\u3053\u3053\u306B\u3042\u308A\u307E\u3059","\u5E95\u304B\u3089\u5225\u306E\u7435\u7436\u6E56\u304C\u51FA\u3066\u304D\u305F"],[3,"\u5E74\u672B\u306E\u30AB\u30A6\u30F3\u30C8\u30C0\u30A6\u30F3\u3092\u767E\u304B\u3089\u59CB\u3081\u305F","\u5E74\u306F\u3001\u8D8A\u305B\u307E\u3057\u305F","\u5E74\u660E\u3051\u306F\u4E03\u5341\u4E5D\u3042\u305F\u308A\u3060\u3063\u305F"],[4,"\u5168\u56FD\u306E\u67FF\u30D4\u30FC\u304B\u3089\u67FF\u306E\u7A2E\u3092\u629C\u3044\u305F","\u30D4\u30FC\u306F\u3001\u6B8B\u3057\u307E\u3057\u305F","\u300C\u30D4\u30FC\u3060\u3051\u300D\u304C\u72EC\u308A\u7ACB\u3061\u3057\u305F"],[5,"\u304A\u8336\u306E\u9593\u306E\u30EA\u30E2\u30B3\u30F3\u3092\u5168\u90E8\u56DE\u53CE\u3057\u305F","\u96FB\u6C60\u3082\u3001\u3044\u305F\u3060\u304D\u307E\u3057\u305F","\u5168\u56FD\u304C\u305A\u3063\u3068\u901A\u8CA9\u756A\u7D44\u3060\u3063\u305F"],[4,"\u65E5\u672C\u306E\u591C\u660E\u3051\u3092\u4E8C\u5EA6\u5BDD\u3067\u9045\u3089\u305B\u305F","\u4E94\u5206\u3060\u3051\u3001\u3068","\u4E94\u5206\u306F\u56DB\u6642\u9593\u3060\u3063\u305F"],[2,"\u5168\u56FD\u306E\u62DB\u304D\u732B\u3092\u4E21\u624B\u4E0A\u3052\u306B\u3057\u305F","\u964D\u53C2\u3067\u306F\u3001\u3042\u308A\u307E\u305B\u3093","\u5BA2\u3082\u4E00\u7DD2\u306B\u624B\u3092\u4E0A\u3052\u305F"],[5,"\u7FA9\u52D9\u6559\u80B2\u306B\u300C\u793E\u9577\u300D\u3092\u8FFD\u52A0\u3057\u305F","\u5FC5\u4FEE\u3001\u3067\u3059","\u901A\u77E5\u8868\u306F\u5168\u54E1\u300C\u793E\u9577\u300D\u3060\u3063\u305F"],[4,"\u5143\u53F7\u3092\u81EA\u5206\u306E\u3042\u3060\u540D\u306B\u3057\u305F","\u79C1\u306F\u3001\u53CD\u5BFE\u3057\u307E\u3057\u305F","\u4E00\u5E74\u3067\u7D42\u308F\u3063\u305F"]]},{id:"world",name:"\u4E16\u754C",sub:"\u7B2C\u56DB\u7AE0\u3000\u56FD\u969B\u554F\u984C",list:[[4,"\u6642\u5DEE\u3092\u9762\u5012\u306A\u306E\u3067\u5EC3\u6B62\u3057\u305F","\u591C\u52E4\u304C\u3001\u663C\u52E4\u306B\u306A\u308A\u307E\u3057\u305F","\u4E16\u754C\u4E2D\u3067\u540C\u6642\u306B\u663C\u98DF\u304C\u59CB\u307E\u3063\u305F"],[5,"\u4E16\u754C\u5171\u901A\u8A9E\u3092\u300C\u3046\u3063\u3059\u300D\u306B\u7D71\u4E00\u3057\u305F","\u3046\u3063\u3059","\u56FD\u969B\u4F1A\u8B70\u306F\u56DB\u79D2\u3067\u7D42\u308F\u3063\u305F"],[4,"\u8D64\u9053\u306E\u7DDA\u3092\u5F15\u304D\u76F4\u3057\u3066\u306F\u307F\u51FA\u3057\u305F","\u5B9A\u898F\u306F\u3001\u4F7F\u3044\u307E\u3057\u305F","\u8D64\u9053\u306F\u5C11\u3057\u82B1\u304C\u3089\u306B\u306A\u3063\u305F"],[3,"\u30E2\u30CA\u30FB\u30EA\u30B6\u98A8\u306E\u7D75\u306B\u81EA\u5206\u306E\u3072\u3052\u3092\u8DB3\u3057\u305F","\u4F3C\u5408\u3063\u3066\u3001\u3044\u307E\u3059","\u7D75\u306E\u307B\u3046\u304C\u5148\u306B\u7B11\u3063\u305F"],[5,"\u4E03\u3064\u306E\u6D77\u3092\u4E00\u3064\u306B\u307E\u3068\u3081\u305F","\u9001\u6599\u304C\u3001\u6D6E\u304D\u307E\u3059","\u30A4\u30EB\u30AB\u304C\u9053\u306B\u8FF7\u3063\u305F"],[4,"\u7802\u6F20\u306E\u7802\u3092\u6570\u3048\u9593\u9055\u3048\u305F","\u6700\u521D\u304B\u3089\u3001\u6570\u3048\u307E\u3059","\u4E00\u7C92\u591A\u304B\u3063\u305F"],[5,"\u5317\u6975\u3068\u5357\u6975\u3092\u5165\u308C\u304B\u3048\u305F","\u30DA\u30F3\u30AE\u30F3\u306F\u3001\u6642\u5DEE\u307C\u3051\u3067\u3059","\u30B7\u30ED\u30AF\u30DE\u3068\u306F\u548C\u89E3\u3057\u305F"],[4,"\u30D4\u30E9\u30DF\u30C3\u30C9\u3092\u4E38\u304F\u3057\u305F","\u8EE2\u304C\u308A\u3001\u307E\u3057\u305F","\u4E09\u89D2\u306E\u307B\u3046\u304C\u826F\u304B\u3063\u305F"],[5,"\u4E16\u754C\u5E73\u548C\u306E\u7F72\u540D\u3092\u81EA\u5206\u3067\u5168\u90E8\u66F8\u3044\u305F","\u516B\u5341\u5104\u4EBA\u3076\u3093\u3001\u3067\u3059","\u8171\u9798\u708E\u306B\u306A\u3063\u305F"],[3,"\u5404\u56FD\u9996\u8133\u3092\u3042\u3060\u540D\u3067\u547C\u3093\u3060","\u79C1\u306F\u300C\u30E1\u30AC\u30CD\u300D\u3067\u3059","\u300C\u9577\u3044\u307B\u3046\u300D\u304C\u4E09\u4EBA\u3044\u305F"],[5,"\u81EA\u7531\u306E\u50CF\u306B\u81EA\u64AE\u308A\u68D2\u3092\u6301\u305F\u305B\u305F","\u81EA\u7531\u3001\u3067\u3059\u304B\u3089","\u672C\u4EBA\u306F\u6C17\u306B\u5165\u3063\u3066\u3044\u308B"],[4,"\u4E07\u91CC\u306E\u9577\u57CE\u3092\u5343\u91CC\u306B\u307E\u3068\u3081\u305F","\u4E5D\u5343\u91CC\u306F\u3001\u5009\u5EAB\u3067\u3059","\u6B8B\u308A\u306F\u5206\u5272\u6255\u3044\u306B\u306A\u3063\u305F"],[5,"\u4E16\u754C\u4E2D\u306E\u304F\u3064\u4E0B\u3092\u7247\u65B9\u3060\u3051\u96A0\u3057\u305F","\u5DE6\u306F\u3001\u7121\u4E8B\u3067\u3059","\u72AF\u4EBA\u306F\u6D17\u6FEF\u6A5F\u3067\u306F\u306A\u304B\u3063\u305F"],[4,"\u30AA\u30FC\u30ED\u30E9\u3092\u7701\u30A8\u30CD\u3067\u6D88\u706F\u3057\u305F","\u96FB\u6C17\u4EE3\u306F\u3001\u4E0B\u304C\u308A\u307E\u3057\u305F","\u7D10\u3092\u5F15\u304F\u3068\u70B9\u304F"],[5,"\u4E16\u754C\u306E\u97F3\u697D\u3092\u300C\u30C9\u30EC\u30DF\u300D\u307E\u3067\u306B\u3057\u305F","\u30D5\u30A1\u306F\u3001\u9AD8\u3044\u306E\u3067","\u904B\u52D5\u4F1A\u304C\u4E09\u97F3\u3067\u7D42\u308F\u3063\u305F"],[5,"\u6050\u7ADC\u3092\u7D76\u6EC5\u304B\u3089\u547C\u3073\u623B\u3057\u3066\u653E\u7F6E\u3057\u305F","\u3048\u3055\u306F\u3001\u79C1\u3067\u3059","\u540D\u524D\u306F\u300C\u30DD\u30C1\u300D\u306B\u306A\u3063\u305F"],[4,"\u56FD\u5883\u7DDA\u3092\u30C1\u30E7\u30FC\u30AF\u3067\u66F8\u3044\u3066\u3044\u305F","\u96E8\u304C\u3001\u964D\u308A\u307E\u3057\u305F","\u5B50\u3069\u3082\u305F\u3061\u306F\u77F3\u3051\u308A\u3092\u3057\u3066\u3044\u305F"],[5,"\u4E16\u754C\u907A\u7523\u306B\u5B9F\u5BB6\u3092\u767B\u9332\u3057\u305F","\u6BCD\u304C\u3001\u6848\u5185\u3057\u307E\u3059","\u5165\u5834\u6599\u306F\u80A9\u305F\u305F\u304D\u3060\u3063\u305F"],[6,"\u30A4\u30F3\u30BF\u30FC\u30CD\u30C3\u30C8\u306E\u96FB\u6E90\u3092\u629C\u3044\u305F","\u6383\u9664\u6A5F\u3092\u3001\u4F7F\u3044\u305F\u304F\u3066","\u4E16\u754C\u304C\u4E09\u5206\u3060\u3051\u9759\u304B\u306B\u306A\u3063\u305F"],[5,"\u4E16\u754C\u4E2D\u306E\u300C\u518D\u8D77\u52D5\u300D\u3092\u540C\u6642\u306B\u62BC\u3057\u305F","\u66F4\u65B0\u304C\u3001\u4E5D\u5341\u4E5D\u30D1\u30FC\u30BB\u30F3\u30C8\u3067\u3059","\u4E5D\u5341\u4E5D\u304B\u3089\u4E09\u65E5\u52D5\u304B\u306A\u304B\u3063\u305F"],[5,"\u91CD\u529B\u306E\u5951\u7D04\u3092\u66F4\u65B0\u3057\u5FD8\u308C\u305F","\u79C1\u306F\u3001\u6D6E\u3044\u3066\u3044\u307E\u3059","\u5272\u5F15\u3082\u7D42\u308F\u3063\u3066\u3044\u305F"],[4,"\u8679\u3092\u4E94\u8272\u306B\u5024\u4E0B\u3052\u3057\u305F","\u7D2B\u306F\u3001\u5225\u6599\u91D1\u3067\u3059","\u6A59\u306F\u7121\u6599\u4F53\u9A13\u3060\u3063\u305F"],[6,"\u706B\u5C71\u306E\u30D5\u30BF\u3092\u9589\u3081\u5FD8\u308C\u305F","\u30D5\u30BF\u306F\u3001\u934B\u306E\u3067\u3059","\u3088\u304F\u716E\u3048\u305F"],[6,"\u5730\u7403\u306E\u81EA\u8EE2\u3092\u624B\u3067\u6B62\u3081\u305F","\u6307\u3092\u3001\u631F\u307F\u307E\u3057\u305F","\u5168\u54E1\u304C\u5C11\u3057\u6771\u3078\u8EE2\u3093\u3060"]]},{id:"space",name:"\u5B87\u5B99",sub:"\u6700\u7D42\u7AE0\u3000\u4EBA\u985E\u4EE3\u8868",list:[[5,"\u6708\u3092\u7121\u65AD\u3067\u58F2\u5374\u3057\u305F","\u88CF\u5074\u306F\u3001\u304A\u307E\u3051\u3067\u3059","\u8CB7\u3044\u624B\u306F\u72FC\u7537\u3060\u3063\u305F"],[6,"\u5730\u7403\u3092\u8AA4\u3063\u3066\u521D\u671F\u5316\u3057\u305F","\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7\u306F\u3001\u3042\u308A\u307E\u305B\u3093","\u6D77\u3060\u3051\u306F\u624B\u52D5\u3067\u623B\u3057\u305F"],[5,"\u592A\u967D\u3092\u7BC0\u96FB\u306E\u305F\u3081\u5F31\u706B\u306B\u3057\u305F","\u3068\u308D\u706B\u3001\u3067\u3059","\u716E\u8FBC\u307F\u306B\u306F\u3061\u3087\u3046\u3069\u3088\u304B\u3063\u305F"],[4,"\u51A5\u738B\u661F\u306B\u4E0D\u63A1\u7528\u901A\u77E5\u3092\u9001\u3063\u305F","\u4ECA\u5F8C\u306E\u6D3B\u8E8D\u3092\u3001\u304A\u7948\u308A\u3057\u307E\u3057\u305F","\u4E8C\u5EA6\u76EE\u306E\u901A\u77E5\u3060\u3063\u305F"],[5,"\u571F\u661F\u306E\u8F2A\u3067\u8F2A\u6295\u3052\u3092\u3057\u305F","\u666F\u54C1\u306F\u3001\u6728\u661F\u3067\u3059","\u4E09\u56DE\u306B\u4E00\u56DE\u306F\u5165\u3063\u305F"],[6,"\u30D6\u30E9\u30C3\u30AF\u30DB\u30FC\u30EB\u306B\u793E\u54E1\u65C5\u884C\u306E\u4E88\u7D04\u3092\u5165\u308C\u305F","\u30AD\u30E3\u30F3\u30BB\u30EB\u306F\u3001\u3067\u304D\u307E\u305B\u3093","\u5E79\u4E8B\u306F\u3082\u3046\u5411\u3053\u3046\u306B\u3044\u308B"],[5,"\u5929\u306E\u5DDD\u306B\u6D17\u5264\u3092\u6D41\u3057\u305F","\u661F\u306F\u3001\u3074\u304B\u3074\u304B\u3067\u3059","\u7E54\u59EB\u306F\u559C\u3093\u3067\u3044\u305F"],[4,"\u6D41\u308C\u661F\u306B\u81EA\u5206\u306E\u5E83\u544A\u3092\u4ED8\u3051\u305F","\u9858\u3044\u306F\u3001\u5F0A\u793E\u307E\u3067","\u5E83\u544A\u3092\u6D88\u3059\u9858\u3044\u304C\u4E00\u756A\u591A\u304B\u3063\u305F"],[6,"\u5B87\u5B99\u306E\u679C\u3066\u306B\u300C\u3053\u306E\u5148\u3001\u79C1\u6709\u5730\u300D\u3068\u66F8\u3044\u305F","\u770B\u677F\u306F\u3001\u624B\u66F8\u304D\u3067\u3059","\u679C\u3066\u306E\u5C11\u3057\u624B\u524D\u3060\u3063\u305F"],[5,"\u706B\u661F\u4EBA\u306E\u5BB6\u306B\u571F\u8DB3\u3067\u4E0A\u304C\u3063\u305F","\u9774\u4E0B\u3082\u3001\u8131\u304E\u307E\u3057\u305F","\u9006\u306B\u559C\u3070\u308C\u305F"],[6,"\u30D3\u30C3\u30B0\u30D0\u30F3\u306E\u539F\u56E0\u304C\u793E\u9577\u306E\u304F\u3057\u3083\u307F\u3060\u3063\u305F","\u82B1\u7C89\u306E\u3001\u5B63\u7BC0\u3067\u3057\u305F","\u5168\u54E1\u304C\u300C\u304A\u5927\u4E8B\u306B\u300D\u3068\u8A00\u3063\u305F"],[6,"\u5149\u306E\u901F\u3055\u3092\u30B9\u30D4\u30FC\u30C9\u9055\u53CD\u3067\u6B62\u3081\u305F","\u514D\u8A31\u3082\u3001\u4E0D\u643A\u5E2F\u3067\u3057\u305F","\u5149\u306F\u305D\u306E\u5834\u3067\u6CE3\u3044\u305F"],[5,"\u5B87\u5B99\u4EBA\u306E\u30D7\u30EA\u30F3\u3092\u52DD\u624B\u306B\u98DF\u3079\u305F","\u3067\u3082\u3001\u304A\u3044\u3057\u304B\u3063\u305F\u305D\u3046\u3067\u3059","\u6B74\u53F2\u306F\u7E70\u308A\u8FD4\u3057\u305F"],[6,"\u9280\u6CB3\u7CFB\u3092\u307E\u308B\u3054\u3068\u8CEA\u306B\u5165\u308C\u305F","\u5229\u5B50\u306F\u3001\u30A2\u30F3\u30C9\u30ED\u30E1\u30C0\u3067\u3059","\u8CEA\u6D41\u308C\u306F\u56DB\u5341\u516D\u5104\u5E74\u5F8C\u3060\u3063\u305F"],[6,"\u5B87\u5B99\u306E\u6CD5\u5247\u3092\u793E\u5185\u898F\u5B9A\u3067\u4E0A\u66F8\u304D\u3057\u305F","\u7B2C\u4E09\u6761\u306F\u3001\u300C\u7720\u3044\u300D\u3067\u3059","\u300C\u7121\u793C\u8B1B\u300D\u304C\u7269\u7406\u6CD5\u5247\u306B\u306A\u3063\u305F"]]}],wl=[6,"\u4EBA\u985E\u304C\u3001\u3044\u308D\u3044\u308D\u3068\u3059\u307F\u307E\u305B\u3093\u3067\u3057\u305F","\u79C1\u3082\u3001\u3059\u307F\u307E\u305B\u3093\u3067\u3057\u305F","\u5730\u7403\u306E\u5B58\u7D9A\u304C\u3001\u8CDB\u6210\u591A\u6570\u3067\u6C7A\u307E\u3063\u305F"],vi=[{deg:15,name:"\u4F1A\u91C8",tol:8,hold:.7,air:"\u306A\u307E\u306C\u308B\u3044",why:"\u3046\u3063\u304B\u308A"},{deg:30,name:"\u656C\u793C",tol:8,hold:1,air:"\u3056\u308F\u3064\u3044\u3066\u3044\u308B",why:"\u8FF7\u60D1"},{deg:45,name:"\u6700\u656C\u793C",tol:8,hold:1.3,air:"\u30D4\u30EA\u3064\u3044\u3066\u3044\u308B",why:"\u975E\u5E38\u8B58"},{deg:68,name:"\u6DF1\u8B1D",tol:9,hold:1.6,air:"\u51CD\u308A\u3064\u3044\u3066\u3044\u308B",why:"\u4E0D\u6B63"},{deg:90,name:"\u76F4\u89D2",tol:9,hold:1.9,air:"\u6BBA\u6C17\u7ACB\u3063\u3066\u3044\u308B",why:"\u5927\u554F\u984C"},{deg:135,name:"\u571F\u4E0B\u5EA7",tol:14,hold:2.2,air:"\u66B4\u52D5\u5BF8\u524D",why:"\u56FD\u969B\u554F\u984C"},{deg:172,name:"\u3081\u308A\u8FBC\u307F",tol:14,hold:2.5,air:"\u97F3\u304C\u3001\u3057\u306A\u3044",why:"\u6EC5\u4EA1"}],Xn=Tl.flatMap((i,t)=>i.list.map((e,n)=>({id:`${i.id}${String(n+1).padStart(2,"0")}`,ci:t,k:e[0],title:e[1],exec:e[2],note:e[3]})));Xn.push({id:"final",ci:4,k:wl[0],title:wl[1],exec:wl[2],note:wl[3],final:!0});var mf=Object.fromEntries(Xn.map(i=>[i.id,i]));var ia=[{id:"dogeza",name:"\u571F\u4E0B\u5EA7",need:0,mul:2,land:1.05,line:"\u5E8A\u306B\u3001\u3059\u3079\u3066\u3092\u3002"},{id:"jump",name:"\u30B8\u30E3\u30F3\u30D4\u30F3\u30B0\u571F\u4E0B\u5EA7",need:5,mul:2.3,land:1.35,line:"\u9AD8\u3055\u306F\u3001\u53CD\u7701\u306E\u9AD8\u3055\u3002"},{id:"slide",name:"\u30B9\u30E9\u30A4\u30C7\u30A3\u30F3\u30B0\u571F\u4E0B\u5EA7",need:12,mul:2.4,land:1.5,line:"\u9060\u304F\u304B\u3089\u3001\u304A\u8A6B\u3073\u3057\u307E\u3059\u3002"},{id:"kirimomi",name:"\u304D\u308A\u3082\u307F\u571F\u4E0B\u5EA7",need:22,mul:2.7,land:1.7,line:"\u4E09\u56DE\u8EE2\u306E\u3001\u8AA0\u610F\u3002"},{id:"gotai",name:"\u4E94\u4F53\u6295\u5730",need:35,mul:2.6,land:1.25,line:"\u3082\u3046\u3001\u7ACB\u3061\u307E\u305B\u3093\u3002"},{id:"zanzo",name:"\u9023\u7D9A\u6B8B\u50CF\u8B1D\u7F6A",need:50,mul:3,land:1.8,line:"\u4E00\u79D2\u306B\u3001\u767E\u56DE\u3002"},{id:"mujuryoku",name:"\u7121\u91CD\u529B\u571F\u4E0B\u5EA7",need:75,mul:3.2,land:2.1,line:"\u91CD\u529B\u306B\u3082\u3001\u8B1D\u308A\u305F\u3044\u3002"},{id:"kami",name:"\u795E\u30FB\u571F\u4E0B\u5EA7",need:110,mul:4,land:2,line:"\u5149\u3042\u308C\u3002\u3059\u307F\u307E\u305B\u3093\u3002"}],bh={S:{name:"\u5B8C\u74A7\u306A\u8B1D\u7F6A",mul:3,anger:-20},A:{name:"\u8AA0\u610F\u3001\u5C4A\u304F",mul:1.8,anger:-11},B:{name:"\u307E\u3042\u307E\u3042\u306E\u8B1D\u7F6A",mul:1,anger:-3},C:{name:"\u5FC3\u304C\u3053\u3082\u3063\u3066\u3044\u306A\u3044",mul:.4,anger:7},F:{name:"\u708E\u4E0A",mul:0,anger:27}},gf=[0,0,0,1,1,1,2,2,2,3,3,3,4,4],sa=14,N_=(i,t)=>i<0?Math.max(.5,1-t*.025):1,El=class{constructor({seed:t=1,tech:e="dogeza",seen:n={},voice:s=null,start:r=0}={}){this.r=ef(t),this.tech=ia.find(a=>a.id===e)||ia[0],this.seen=n,this.vlen=s||(()=>1.7),this.ev=[],this.t=0,this.n=r-1,this.anger=30,this.score=0,this.combo=0,this.maxCombo=0,this.fever=0,this.ang=0,this.vel=0,this.rel=0,this.gauge=0,this.wig=0,this.bald=!1,this.degs=0,this.best=null,this.counts={S:0,A:0,B:0,C:0,F:0},this.log=[],this.used={},this.techs=0,this.phase="none",this.pt=0,this.cleared=!1,this.quirk=null,this.next()}emit(t,e={}){this.ev.push({type:t,...e})}go(t){this.phase=t,this.pt=0}get lv(){return this.n}pick(){if(this.n===sa)return mf.final;let t=this.n<gf.length?gf[this.n]:this.r.weighted([[4,5],[3,3],[2,1]]),e=Xn.filter(n=>n.ci===t&&!n.final&&!this.used[n.id]);if(e.length||(this.used={},e=Xn.filter(n=>n.ci===t&&!n.final)),this.n===0?e=e.filter(n=>n.k>=1&&n.k<=2):this.n<3&&(e=e.filter(n=>n.k<=3)),this.prevK!=null){let n=e.filter(s=>s.k!==this.prevK);n.length&&(e=n)}return this.r.weighted(e.map(n=>[n,this.seen[n.id]?1:2.4]))}next(){this.n++;let t=this.s=this.pick();this.used[t.id]=1,this.prevK=t.k;let e=this.d=vi[t.k],n=this.n,s=this.r;this.target=e.deg,this.tol=e.tol*(n<2?1.35:n<5?1.12:Math.max(n>sa?.14:.36,1.05-(n-5)*.036)),this.need=e.hold*(n<2?.8:1),this.gold=n>2&&!t.final&&s.chance(1/22),this.fill=0,this.press=null,this.flying=!1,this.off=0,this.offT=0,this.over=0,this.peak=-1,this.tq=null,this.hush=0,this.evs=[],this.seenEv=[],this.quirk=null;let r=n<2?0:Lt(.35+n*.05,0,.92);if(n===2||s.chance(r)){let a=s.weighted([["q",3],["exec",t.exec?3.5:0],["flash",1.6],["dark",n>3?.8:0]]);n===2&&(a=t.exec?"exec":"q"),this.evs.push({k:a,at:s.range(.25,.55)}),n>8&&s.chance(.35)&&this.evs.push({k:"q",at:s.range(.7,.85)})}t.final&&(this.evs=[{k:"exec",at:.3},{k:"q",at:.7}]),this.anger=Lt(this.anger+(n===0?0:3+Math.min(20,n*.95)),0,96),this.slateT=n===0?2.6:t.final?3.4:Math.max(1.55,2.15-n*.04),this.go("slate"),this.emit("slate",{s:t,n,gold:this.gold})}startSpeech(){let t=this.vlen(this.s.k,this.n),e=this.n,n=this.r;this.stall=e>4&&n.chance(.3+Math.min(.3,e*.015))?n.range(.35,.7):0,this.stallAt=n.range(.35,.55),this.lead=Math.max(t,1.15),this.cue=this.lead+this.stall,this.go("speech"),this.emit("speech",{len:this.lead,stall:this.stall,at:this.stallAt*this.lead,k:this.s.k})}get ring(){let t=this.pt,e=this.stallAt*this.lead;return Lt((t<e?t:t<e+this.stall?e:t-this.stall)/this.lead,0,1.4)}useTech(){return this.fever<100||this.tq||!(this.phase==="bow"||this.phase==="speech"&&this.pt>.2)?!1:(this.fever=0,this.techs++,this.tq={t:0,hit:null},this.phase!=="bow"&&(this.press=0,this.go("bow")),this.emit("tech",{tech:this.tech}),!0)}bend(t,e){let n=this.ang;if(e){this.rel=0;let s=45+this.ang*.5;this.vel+=(s-this.vel)*(1-Math.exp(-t*16))}else this.rel+=t,this.vel>0&&(this.vel*=Math.exp(-t*15)),this.rel>.1&&(this.vel-=t*(130+this.ang*1.1)),this.vel=Math.max(this.vel,-(75+this.ang*1.1)),this.phase==="bow"&&this.peak<0&&this.inband&&(this.vel=Math.max(this.vel,-(12+this.n*.8)));if(this.ang=Lt(this.ang+this.vel*t,0,180),(this.ang<=0||this.ang>=180)&&(this.vel=0),this.ang>n&&(this.degs+=this.ang-n),!this.bald&&this.n>0){let s=Math.abs(this.vel-(this.pv||0))/Math.max(t,.001);this.wig=Lt(this.wig+t*((this.ang>55?(this.ang-55)*.0011:-.16)+Math.min(s,1500)*2e-4*(this.ang>30?1:0)),0,1),this.wig>.45&&!this.wigSaid&&(this.wigSaid=1,this.emit("wigslip")),this.wig<.2&&(this.wigSaid=0),this.wig>=1&&(this.bald=!0,this.emit("wigfall"),this.anger=Lt(this.anger-4,0,99))}this.pv=this.vel}step(t,e){this.t+=t,this.pt+=t;let n=this.phase;if(n==="over"||n==="none"){this.bend(t,!1);return}if(this.tq&&n==="bow")return this.stepTech(t,e);if(this.bend(t,n==="slate"||n==="judge"||n==="ending"?!1:e),n==="slate")this.pt>=this.slateT&&this.startSpeech();else if(n==="speech"){let s=this.pt-this.cue;e&&!this.wasHold&&s>-.42?(this.press=s,this.go("bow"),this.emit("bow",{e:s,q:this.timing(s)})):e&&this.ang>9&&!this.flying?(this.flying=!0,this.press=-.5,this.emit("flying"),this.go("bow")):s>.55&&(this.anger=Lt(this.anger+t*9,0,100),this.hush||(this.hush=1,this.emit("silence")),(s>2.6||this.anger>=100)&&this.judge("F","\u6C88\u9ED9"))}else n==="bow"?this.stepBow(t,e):n==="judge"?this.pt>this.judgeT&&(this.anger>=100?(this.go("over"),this.emit("over",this.result())):this.s.final&&this.lastRank!=="F"?(this.cleared=!0,this.go("ending"),this.emit("ending")):this.next()):n==="ending"&&this.pt>9.5&&(this.anger=Math.min(this.anger,40),this.next());this.wasHold=e}skip(){this.phase==="slate"&&this.pt>.45?this.pt=this.slateT:this.phase==="ending"&&this.pt>3&&(this.pt=99)}timing(t){return t<-.24?"\u30D5\u30E9\u30A4\u30F3\u30B0":Math.abs(t)<.15?"\u5B8C\u74A7\u306A\u9593":t<.34?"\u826F\u3044\u9593":"\u9045\u3044"}shift(t,e){this.from=this.target,this.target=Lt(t,15,172),this.tolS=1,this.moveT=.55,this.emit(e,{up:this.target>this.from,to:this.target})}stepBow(t,e){let n=this.fill/this.need;for(let l of this.evs)if(!l.done&&n>=l.at)if(l.done=1,this.seenEv.push(l.k),l.k==="q"){let c=this.target>120?-34:this.target<40?24:this.r.chance(.6)?26:-24;this.shift(this.target+c,"question")}else if(l.k==="exec"){let c=vi[Math.min(6,this.s.k+1)].deg;this.shift(this.s.k>=6?140:c,"exec")}else l.k==="flash"?(this.storm=1.4,this.emit("storm")):l.k==="dark"&&(this.dark=1.7,this.emit("dark"));this.storm>0&&(this.storm-=t),this.dark>0&&(this.dark-=t,this.dark<=0&&this.emit("light")),this.moveT>0&&(this.moveT-=t);let s=this.ang,r=this.target,a=s-r,o=Math.abs(a)<=this.tol;if(this.inband=o,this.peak<0){if(o)this.fill+=t,this.off+=Math.abs(a)/this.tol*t,this.offT+=t,this.wasIn||this.emit("in"),this.fill>=this.need&&(this.peak=0,this.emit("peak"));else if(a>0){if(this.fill=Math.max(0,this.fill-t*.5),this.over+=t,a>this.tol+7&&!this.warnD&&!(this.moveT>0)&&(this.warnD=1,this.emit("deep")),r<150&&a>40&&!(this.moveT>0))return this.judge("F","\u3075\u3056\u3051\u3066\u3044\u308B");this.anger=Lt(this.anger+t*4,0,100)}else this.pt>.9&&(this.anger=Lt(this.anger+t*2.5,0,100),!this.warnS&&s<r-this.tol-6&&this.vel<5&&(this.warnS=1,this.emit("shallow")));if(o&&(this.warnD=this.warnS=0),this.wasIn=o,!e&&s<6&&this.pt>.3)return this.judge(n>.78?"C":"F",n>.78?"\u77ED\u3044":"\u6D45\u3044");if(this.pt>11)return this.judge("F","\u9577\u3059\u304E\u308B")}else{if(this.peak+=t,!e&&this.relAt==null&&(this.relAt=this.peak),e&&(this.relAt=null),this.relAt!=null&&this.peak-this.relAt>.16)return this.finish(this.relAt);if(a>this.tol+14&&r<150)return this.finish(1.2);if(this.peak>1.7)return this.finish(9)}}finish(t){this.relAt=null;let e=this.timing(this.press),n=1-this.off/Math.max(.01,this.offT),s=t<.5?2:t<.95?1:0,r=(e==="\u5B8C\u74A7\u306A\u9593"?2:e==="\u826F\u3044\u9593"?1:0)+s+(n>.5?2:n>.3?1:0)-(this.over>.5?1:0);this.acc=n,this.lateQ=t<.5?"\u5B8C\u74A7\u306A\u982D\u4E0A\u3052":t<.95?"\u982D\u4E0A\u3052":"\u4E0A\u3052\u9045\u308C",this.judge(r>=5?"S":r>=3?"A":r>=1?"B":"C",null,{q:e,acc:n,late:this.lateQ,late0:t})}stepTech(t,e){let n=this.tq,s=this.tech.land;n.t+=t,this.ang+=((n.t>s*.75?176:60)-this.ang)*(1-Math.exp(-t*7)),this.vel=0;let r=e&&!n.was&&n.t>.25;if(n.was=e,n.was0===void 0&&(n.was0=e),r&&n.hit==null&&(n.hit=n.t-s,this.emit("land",{e:n.hit,ok:Math.abs(n.hit)<.14})),n.t>s+.55){let a=n.hit==null?9:Math.abs(n.hit);this.tq=null,this.degs+=176,this.judge(a<.14?"S":a<.32?"A":"B",null,{tech:this.tech,q:a<.14?"\u5B8C\u74A7\u306A\u7740\u5730":a<.32?"\u826F\u3044\u7740\u5730":"\u305F\u3060\u306E\u7740\u5730"})}}judge(t,e,n={}){let s=bh[t],r=this.s.k;this.counts[t]++,this.lastRank=t,this.peak=-1,this.relAt=null,this.dark=0,this.storm=0,this.warnD=this.warnS=0,this.wasIn=!1,t==="S"||t==="A"?(this.combo++,this.maxCombo=Math.max(this.maxCombo,this.combo)):t!=="B"&&(this.combo=0);let a=1+Math.min(20,Math.max(0,this.combo-1))*.15,o=this.gold?3:1,l=this.bald?1.25:1,c=Math.round((100+r*60)*s.mul*a*o*l*(n.tech?n.tech.mul:1)*(1+this.n*.06)/10)*10;this.score+=c;let h=s.anger*(t==="F"?this.n<2?.7:1+Math.min(.6,this.n*.035):N_(s.anger,this.n))*(n.tech&&t==="S"?1.6:1);this.anger=Lt(this.anger+h,0,100),this.fever=Lt(this.fever+(n.tech?0:{S:34,A:20,B:9,C:0,F:0}[t]),0,100);let p={rank:t,why:e,pts:c,k:r,s:this.s,combo:this.combo,bald:this.bald,gold:this.gold,bowBack:t==="S"&&this.r.chance(.09),ang:Math.round(this.ang),target:this.d.deg,evs:this.seenEv,n:this.n,...n};this.log.push(p),(!this.best||c>this.best.pts)&&(this.best=p),this.judgeT=t==="S"?n.tech?3:2.5:t==="F"?1.9:1.35,this.go("judge"),this.emit("judge",p)}result(){return{score:this.score,rounds:this.n+1,ok:this.counts.S+this.counts.A+this.counts.B,counts:this.counts,combo:this.maxCombo,degs:Math.round(this.degs),last:this.s,best:this.best,bald:this.bald,cleared:this.cleared,techs:this.techs,log:this.log,time:this.t}}};var wh="shazai-tatsujin-1",xf={best:0,bestRounds:0,bestCombo:0,plays:0,ok:0,S:0,F:0,degs:0,wigs:0,techs:0,clear:0,time:0,deep:0,seen:{},ach:{},suit:"kon",wig:"std",venue:"kaigi",tech:"dogeza",title:"",newU:{},daily:{},tut:0,days:0,lastDay:"",rares:{},set:{music:80,sfx:90,voice:95,reduce:matchMedia?.("(prefers-reduced-motion: reduce)").matches||!1,haptic:!0,q:"auto"}},st=(()=>{let i={};try{i=JSON.parse(localStorage.getItem(wh))||{}}catch{}return{...structuredClone(xf),...i,set:{...xf.set,...i.set||{}}}})(),ai=()=>{try{localStorage.setItem(wh,JSON.stringify(st))}catch{}},_f=()=>{try{localStorage.removeItem(wh)}catch{}location.reload()};var Bi=i=>Object.keys(i.seen).length,Ue=(i,t,e)=>({t:e.replace("#",t.toLocaleString("en-US")),ok:n=>(typeof i=="function"?i(n):n[i])>=t,now:n=>Math.min(t,typeof i=="function"?i(n):n[i]),n:t}),Al={t:"",ok:()=>!0},er={suit:{kon:Al,hai:Ue("ok",8,"\u8B1D\u7F6A\u3092#\u56DE\u6210\u529F"),sumi:Ue("F",10,"\u708E\u4E0A\u3092#\u56DE\u7D4C\u9A13"),stripe:Ue("bestCombo",5,"#\u9023\u7D9A\u3067\u8B1D\u7F6A\u6210\u529F"),check:Ue(Bi,30,"\u4E0D\u7965\u4E8B\u3092#\u7A2E\u985E"),shiro:Ue("S",30,"\u5B8C\u74A7\u306A\u8B1D\u7F6A\u3092#\u56DE"),kin:Ue("best",6e4,"\u4E00\u5EA6\u306B\u8AA0\u610F#"),uchu:Ue("clear",1,"\u4EBA\u985E\u4EE3\u8868\u3068\u3057\u3066\u8B1D\u7F6A")},wig:{std:Al,nana:Ue("plays",3,"\u4F1A\u898B\u3092#\u56DE\u958B\u304F"),waka:Ue("ok",25,"\u8B1D\u7F6A\u3092#\u56DE\u6210\u529F"),shira:Ue(Bi,45,"\u4E0D\u7965\u4E8B\u3092#\u7A2E\u985E"),bob:Ue("wigs",3,"\u30AB\u30C4\u30E9\u3092#\u56DE\u843D\u3068\u3059"),long:Ue("degs",2e4,"\u7D2F\u8A08#\u5EA6\u3055\u3052\u308B"),afro:Ue("F",30,"\u708E\u4E0A\u3092#\u56DE\u7D4C\u9A13"),kin:Ue(Bi,112,"\u4E0D\u7965\u4E8B\u3092\u5168#\u7A2E\u985E")},venue:{kaigi:Al,hotel:Ue("ok",15,"\u8B1D\u7F6A\u3092#\u56DE\u6210\u529F"),kokkai:Ue("bestRounds",8,"\u4E00\u5EA6\u306B#\u4F1A\u898B"),houtei:Ue("S",20,"\u5B8C\u74A7\u306A\u8B1D\u7F6A\u3092#\u56DE"),getsumen:Ue("bestRounds",13,"\u4E00\u5EA6\u306B#\u4F1A\u898B"),uchu:Ue("clear",1,"\u4EBA\u985E\u4EE3\u8868\u3068\u3057\u3066\u8B1D\u7F6A")},tech:Object.fromEntries(ia.map(i=>[i.id,i.need?Ue("S",i.need,"\u5B8C\u74A7\u306A\u8B1D\u7F6A\u3092#\u56DE"):Al]))},Rl={suit:js,wig:Sh,venue:df,tech:Object.fromEntries(ia.map(i=>[i.id,i]))},ra={suit:"\u30B9\u30FC\u30C4",wig:"\u30AB\u30C4\u30E9",venue:"\u4F1A\u898B\u5834",tech:"\u8B1D\u7F6A\u6280"},Th=[[0,"\u898B\u7FD2\u3044\u793E\u9577"],[1500,"\u4F1A\u91C8\u4FC2\u9577"],[6e3,"\u656C\u793C\u8AB2\u9577"],[15e3,"\u6700\u656C\u793C\u90E8\u9577"],[32e3,"\u6DF1\u8B1D\u5C02\u52D9"],[6e4,"\u76F4\u89D2\u526F\u793E\u9577"],[1e5,"\u571F\u4E0B\u5EA7\u4F1A\u9577"],[16e4,"\u3081\u308A\u8FBC\u307F\u540D\u8A89\u4F1A\u9577"],[26e4,"\u8B1D\u7F6A\u306E\u9054\u4EBA"],[42e4,"\u4EBA\u985E\u4EE3\u8868"]],ki=i=>Th.filter(t=>i>=t[0]).pop()[1],aa=[["first","\u521D\u4F1A\u898B","\u4F1A\u898B\u30921\u56DE\u958B\u304F",i=>i.plays>=1],["s1","\u56FD\u6C11\u304C\u6CE3\u3044\u305F","\u5B8C\u74A7\u306A\u8B1D\u7F6A\u30921\u56DE",i=>i.S>=1],["s50","\u8077\u696D\uFF1A\u8B1D\u7F6A","\u5B8C\u74A7\u306A\u8B1D\u7F6A\u309250\u56DE",i=>i.S>=50],["s200","\u982D\u3088\u308A\u8170","\u5B8C\u74A7\u306A\u8B1D\u7F6A\u3092200\u56DE",i=>i.S>=200],["c5","\u6D41\u308C\u308B\u3088\u3046\u306A\u53CD\u7701","5\u9023\u7D9A\u6210\u529F",i=>i.bestCombo>=5],["c10","\u6B62\u307E\u3089\u306A\u3044\u8AA0\u610F","10\u9023\u7D9A\u6210\u529F",i=>i.bestCombo>=10],["c20","\u8B1D\u7F6A\u304C\u672C\u696D","20\u9023\u7D9A\u6210\u529F",i=>i.bestCombo>=20],["f1","\u521D\u708E\u4E0A","\u708E\u4E0A\u3092\u7D4C\u9A13\u3059\u308B",i=>i.F>=1],["f50","\u71C3\u3048\u306B\u304F\u3044\u4F53\u8CEA","\u708E\u4E0A\u309250\u56DE\u7D4C\u9A13",i=>i.F>=50],["w1","\u771F\u5B9F\u306E\u982D","\u30AB\u30C4\u30E9\u3092\u843D\u3068\u3059",i=>i.wigs>=1],["w10","\u843D\u3068\u3057\u3082\u306E\u5E38\u7FD2\u72AF","\u30AB\u30C4\u30E9\u309210\u56DE\u843D\u3068\u3059",i=>i.wigs>=10],["deep","\u5730\u5C64","\u767E\u4E03\u5341\u5EA6\u307E\u3067\u4E0B\u3052\u308B",i=>i.deep>=170],["d1","\u5730\u7403\u4E00\u5468\u306E\u53CD\u7701","\u7D2F\u8A0836,000\u5EA6",i=>i.degs>=36e3],["t1","\u5965\u7FA9\u958B\u773C","\u8B1D\u7F6A\u6280\u30921\u56DE\u4F7F\u3046",i=>i.techs>=1],["t30","\u6280\u306E\u30C7\u30D1\u30FC\u30C8","\u8B1D\u7F6A\u6280\u309230\u56DE\u4F7F\u3046",i=>i.techs>=30],["r8","\u5168\u56FD\u533A","\u4E00\u5EA6\u306B8\u4F1A\u898B",i=>i.bestRounds>=8],["r15","\u5B87\u5B99\u533A","\u4E00\u5EA6\u306B15\u4F1A\u898B",i=>i.bestRounds>=15],["r25","\u6C38\u4E16\u793E\u9577","\u4E00\u5EA6\u306B25\u4F1A\u898B",i=>i.bestRounds>=25],["clear","\u4EBA\u985E\u3001\u8A31\u3055\u308C\u308B","\u5B87\u5B99\u4EBA\u306B\u8A31\u3057\u3066\u3082\u3089\u3046",i=>i.clear>=1],["clear5","\u4EA4\u6E09\u5F79","\u5B87\u5B99\u4EBA\u306B5\u56DE\u8A31\u3057\u3066\u3082\u3089\u3046",i=>i.clear>=5],["k30","\u3084\u3089\u304B\u3057\u898B\u7FD2\u3044","\u4E0D\u7965\u4E8B30\u7A2E\u985E",i=>Bi(i)>=30],["k60","\u3084\u3089\u304B\u3057\u540D\u4EBA","\u4E0D\u7965\u4E8B60\u7A2E\u985E",i=>Bi(i)>=60],["k112","\u5168\u90E8\u3001\u5F0A\u793E\u3067\u3059","\u4E0D\u7965\u4E8B\u3092\u5168\u7A2E\u985E",i=>Bi(i)>=Xn.length],["day3","\u65E5\u8AB2\uFF1A\u8B1D\u7F6A","\u672C\u65E5\u306E\u4F1A\u898B\u30923\u65E5",i=>Object.keys(i.daily).length>=3]],Cl={shallow:["\u89D2\u5EA6\u304C\u8DB3\u308A\u306A\u3044","\u4ECA\u306E\u4F1A\u91C8\u3058\u3083\u3093","\u9996\u3060\u3051\u4E0B\u3052\u305F\u3088\u306D","\u5E8A\u304C\u9060\u3044","\u5206\u5EA6\u5668\u3067\u6E2C\u3063\u305F\u3002\u7121\u7406","\u3046\u3061\u306E\u72AC\u306E\u307B\u3046\u304C\u4E0B\u304C\u308B","\u6D45\u3044\u3002\u6D77\u306A\u3089\u8DB3\u304C\u3064\u304F","\u305D\u308C\u306F\u3001\u3046\u306A\u305A\u304D","\u982D\u304C\u9AD8\u3044\uFF08\u7269\u7406\uFF09","\u53CD\u7701\u304C\u8170\u306B\u5C4A\u3044\u3066\u306A\u3044"],deep:["\u305D\u3053\u307E\u3067\u306F\u6C42\u3081\u3066\u306A\u3044","\u6DF1\u3059\u304E\u3066\u9006\u306B\u8179\u7ACB\u3064","\u5E8A\u306B\u4F55\u304B\u843D\u3068\u3057\u305F\u306E\uFF1F","\u3075\u3056\u3051\u3066\u308B\u3088\u306D\uFF1F","\u30E8\u30AC\u59CB\u307E\u3063\u305F","\u4F53\u304C\u67D4\u3089\u304B\u3044\u30A2\u30D4\u30FC\u30EB","\u9854\u304C\u898B\u3048\u306A\u3044","\u8B1D\u7F6A\u3092\u901A\u308A\u8D8A\u3057\u3066\u524D\u8EE2","\u89D2\u5EA6\u3067\u7B11\u3044\u3092\u53D6\u308A\u306B\u6765\u305F","\u3053\u308C\u306F\u4F53\u64CD"],silence:["\u7121\u8A00\u306F\u8349\u3082\u751F\u3048\u306A\u3044","\u53F0\u672C\u5FD8\u308C\u3066\u308B","\u5BDD\u3066\u308B\uFF1F","\u6C88\u9ED9\u304C\u9577\u3044","\u9593\u304C\u60AA\u3044","\u653E\u9001\u4E8B\u6545","\u8A18\u8005\u3082\u6C17\u307E\u305A\u3044","\u96FB\u6C60\u5207\u308C\uFF1F"],early:["\u307E\u3060\u8B1D\u308B\u6240\u3058\u3083\u306A\u3044","\u98DF\u3044\u6C17\u5473\u306E\u8B1D\u7F6A","\u65E9\u304F\u5E30\u308A\u305F\u3044\u3060\u3051","\u305B\u3063\u304B\u3061","\u8A71\u3092\u805E\u3051","\u307E\u3060\u4F55\u3082\u8A00\u308F\u308C\u3066\u306A\u3044","\u51FA\u30AA\u30C1"],long:["\u3082\u3046\u4E0A\u3052\u3066\u3044\u3044\u3088","\u5BDD\u3066\u308B\uFF1F","\u4F55\u5206\u3084\u308B\u306E","\u751F\u304D\u3066\u308B\uFF1F","\u9577\u3044\u3002\u64A4\u53CE\u3057\u3066","\u5E8A\u3068\u8A71\u3057\u3066\u308B\uFF1F","\u8840\u3001\u306E\u307C\u3063\u3066\u306A\u3044\uFF1F","\u8A18\u8005\u304C\u5E30\u308A\u59CB\u3081\u305F","\u5BDD\u606F\u304D\u3053\u3048\u305F"],gen:["\u7D76\u5BFE\u306B\u8A31\u3055\u306A\u3044","\u3082\u3046\u8CB7\u308F\u306A\u3044","\u682A\u3001\u58F2\u308A\u307E\u3057\u305F","\u793E\u9577\u306E\u30CD\u30AF\u30BF\u30A4\u3060\u3051\u597D\u304D","\u96A3\u306E\u4EBA\u304C\u4F59\u8A08","\u9332\u753B\u3057\u305F","\u5BB6\u65CF\u3067\u898B\u3066\u308B","\u6B21\u306E\u4F1A\u898B\u3044\u3064\uFF1F","\u30D7\u30EA\u30F3\u8FD4\u3057\u3066","\u96FB\u8A71\u304C\u3064\u306A\u304C\u308A\u307E\u305B\u3093","\u5F0A\u793E\u3082\u6C17\u3092\u3064\u3051\u307E\u3059","\u8AAC\u660E\u306B\u306A\u3063\u3066\u306A\u3044","\u3069\u3093\u3050\u308A\u5024\u4E0A\u304C\u308A\u3057\u305F","\u5C02\u52D9\u3092\u8A31\u3059\u306A","\u4EE4\u548C\u306E\u4E8B\u4EF6\u7C3F","\u30AB\u30C4\u30E9\u304C\u6C17\u306B\u306A\u3063\u3066\u5185\u5BB9\u304C\u5165\u3089\u306A\u3044","\u708E\u4E0A\u4F1A\u5834\u306F\u3053\u3061\u3089","\u66F4\u5730\u306B\u306A\u308B\u306B\u4E00\u7968","\u3082\u3046\u793E\u540D\u5909\u3048\u306A","\u8170\u306F\u5927\u4E8B\u306B","\u663C\u3054\u306F\u3093\u5439\u3044\u305F","\u8A18\u8005\u306E\u5E2D\u306E\u4EBA\u3001\u8FD1\u6240\u306E\u4EBA\u3060","\u8B1D\u308C\u3070\u6E08\u3080\u6642\u4EE3\u306F\u7D9A\u304F","\u673A\u306E\u6C34\u3060\u3051\u6E1B\u3063\u3066\u306A\u3044","\u6821\u9577\u5148\u751F\u3092\u601D\u3044\u51FA\u3057\u305F","\u307E\u3054\u3053\u308D\u3001\u3069\u3053","\u682A\u4E3B\u512A\u5F85\u304C\u3069\u3093\u3050\u308A\u306B","\u6708\u3092\u8FD4\u3057\u3066","\u5F01\u5F53\u304C\u51B7\u3081\u305F","\u901A\u77E5\u304C\u6B62\u307E\u3089\u306A\u3044","\u30DE\u30A4\u30AF\u304C\u304B\u308F\u3044\u305D\u3046","\u3053\u306E\u4F1A\u793E\u307E\u3060\u3042\u3063\u305F\u306E","\u5206\u5EA6\u5668\u3092\u8CB7\u3063\u305F","\u7D9A\u304D\u306F\u5915\u520A\u3067"]},vf=["\u901A\u308A\u3059\u304C\u308A\u306E\u682A\u4E3B","\u305F\u3060\u306E\u4E3B\u5A66\u3067\u3059","\u533F\u540D\u306E\u90E8\u9577","\u8170\u75DB\u6B74\u4E8C\u5341\u5E74","\u89D2\u5EA6\u8B66\u5BDF","\u5206\u5EA6\u5668","\u5143\u30FB\u793E\u54E1","\u6DF1\u591C\u4E8C\u6642\u306E\u4EBA","\u30D7\u30EA\u30F3\u6D3E","\u3069\u3093\u3050\u308A\u9577\u8005","\u4F1A\u898B\u30A6\u30A9\u30C3\u30C1\u30E3\u30FC","\u7121\u8077\uFF08\u304D\u306E\u3046\u304B\u3089\uFF09","\u96A3\u306E\u4F1A\u793E","\u4E09\u5150\u306E\u7236","\u732B\u3067\u3059","\u8B1D\u7F6A\u8A55\u8AD6\u5BB6","\u6708\u306E\u4F4F\u6C11","\u540D\u7121\u3057\u306E\u7D4C\u7406","\u708E\u4E0A\u8ACB\u8CA0\u4EBA","\u663C\u4F11\u307F\u4E2D"],Eh={\u6D45\u3044:["\u300C\u8B1D\u7F6A\u304C\u6D45\u3044\u300D\u3068\u6279\u5224\u6BBA\u5230","\u89D2\u5EA6{d}\u5EA6\u3000\u5C02\u9580\u5BB6\u300C\u3046\u306A\u305A\u304D\u306E\u4E00\u7A2E\u300D"],\u77ED\u3044:["\u793E\u9577\u3001\u6570\u79D2\u3067\u982D\u3092\u4E0A\u3052\u308B","\u300C\u8170\u304C\u9AD8\u304B\u3063\u305F\u300D\u5E02\u6C11\u306E\u58F0"],\u3075\u3056\u3051\u3066\u3044\u308B:["\u6DF1\u3059\u304E\u308B\u8B1D\u7F6A\u306B\u6279\u5224\u306E\u58F0","\u89D2\u5EA6{d}\u5EA6\u3000\u300C\u4F53\u64CD\u3067\u306F\u300D\u3068\u306E\u6307\u6458"],\u6C88\u9ED9:["\u793E\u9577\u3001\u7121\u8A00\u3092\u8CAB\u304F","\u300C\u30DE\u30A4\u30AF\u306E\u6545\u969C\u3067\u306F\u306A\u3044\u300D\u3068\u95A2\u4FC2\u8005"],\u9577\u3059\u304E\u308B:["\u793E\u9577\u3001\u982D\u3092\u4E0A\u3052\u305A","\u4F1A\u5834\u306E\u5229\u7528\u6642\u9593\u3001\u8D85\u904E\u3078"],\u30D5\u30E9\u30A4\u30F3\u30B0:["\u8A71\u306E\u9014\u4E2D\u3067\u8B1D\u7F6A\u304B","\u300C\u98DF\u3044\u6C17\u5473\u3060\u3063\u305F\u300D\u3068\u8A18\u8005\u56E3"],"":["\u8B1D\u7F6A\u4F1A\u898B\u3067\u3001\u3055\u3089\u306B\u708E\u4E0A","\u300C\u5FC3\u304C\u3053\u3082\u3063\u3066\u3044\u306A\u3044\u300D"]},Ah={S:["\u300C\u6559\u79D1\u66F8\u306B\u8F09\u308B\u89D2\u5EA6\u3060\u300D","\u300C\u8170\u3067\u8A9E\u3063\u3066\u3044\u305F\u300D","\u300C\u6CE3\u3044\u3066\u306F\u3044\u307E\u305B\u3093\u300D"],A:["\u300C\u8AA0\u610F\u306F\u3001\u5C4A\u3044\u305F\u300D","\u300C\u3042\u3068\u4E8C\u5EA6\u307B\u3057\u3044\u300D"],B:["\u300C\u60AA\u304F\u306F\u306A\u3044\u3002\u60AA\u304F\u306F\u300D","\u300C\u5408\u683C\u70B9\u306E\u3001\u5C11\u3057\u4E0B\u300D"],F:["\u300C\u307E\u305A\u3001\u8170\u3092\u56DE\u3057\u307E\u3057\u3087\u3046\u300D","\u300C\u732B\u80CC\u3068\u306E\u9055\u3044\u304C\u5206\u304B\u3089\u306A\u3044\u300D","\u300C\u79C1\u306A\u3089\u3001\u65AD\u308B\u300D"]},Pl=["\u672C\u793E\u3001\u66F4\u5730\u306B","\u793E\u9577\u3001\u89D2\u5EA6\u3067\u6557\u308C\u308B","\u8B1D\u7F6A\u3001\u5C4A\u304B\u305A","\u682A\u4E3B\u7DCF\u4F1A\u306F\u713C\u304D\u828B\u5927\u4F1A\u3078","\u5F8C\u4EFB\u306F\u3001\u89B3\u8449\u690D\u7269"],Il=(i=new Date)=>{let t=`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`,e=2166136261;for(let n of"owabi"+t)e=Math.imul(e^n.charCodeAt(0),16777619)>>>0;return{key:t,seed:e,label:`${i.getMonth()+1}\u6708${i.getDate()}\u65E5`}},yi=i=>i[Math.random()*i.length|0];var yf=typeof Intl<"u"&&Intl.Segmenter?new Intl.Segmenter("ja",{granularity:"word"}):null,Mf=/^[ァ-ヶー]+$/,U_=/^[ぁ-ん]+$/,F_=/[一-龠々]$/,O_=/^[0-9０-９一二三四五六七八九十百千万]+$/;function B_(i){if(!yf)return[i];let t=[];for(let{segment:e}of yf.segment(i)){let n=t[t.length-1];n!==void 0&&(/^[、。！？」』）…・-]/.test(e)||/[「『（・-]$/.test(n)||U_.test(e)||/^出し/.test(e)&&/み$/.test(n)||Mf.test(e)&&/[ァ-ヶー]$/.test(n)||/^[一-龠々]/.test(e)&&(e.length===1||O_.test(n)||/(^|[^一-龠々])[一-龠々]$/.test(n))&&F_.test(n)||Mf.test(e)&&/[一-龠々]$/.test(n)&&e.length<=2)?t[t.length-1]+=e:t.push(e)}return t}var Rh=(i,t)=>{i.textContent="";for(let e of B_(t)){let n=document.createElement("span");n.style.display="inline-block",n.textContent=e,i.append(n)}};var at=(i,t=document)=>t.querySelector(i),qn=i=>{let t=document.createElement("template");return t.innerHTML=i.trim(),t.content.firstElementChild},Mi=Math.PI/180,on='"Shippori Mincho B1",serif',k_='"Yuji Boku",serif',dn=i=>Math.floor(i).toLocaleString("en-US"),Ll=class{constructor(t){this.cb=t,this.last={},this.ov=at("#ov"),this.g=this.ov.getContext("2d"),this.bandA=0,this.puls=0,this.inA=0;for(let e of document.querySelectorAll("[data-act]"))this.wire(e)}wire(t,e){let n=0,s=()=>(e||(()=>this.cb.act(t.dataset.act,t)))();t.addEventListener("pointerdown",r=>{r.stopPropagation(),n=r.clientY,t.classList.add("dn"),this.cb.ui("down")}),t.addEventListener("pointerup",r=>{r.stopPropagation(),t.classList.contains("dn")&&(t.classList.remove("dn"),Math.abs(r.clientY-n)<12&&s())});for(let r of["pointerleave","pointercancel"])t.addEventListener(r,()=>t.classList.remove("dn"));t.addEventListener("click",r=>{r.stopPropagation(),r.detail===0&&s()})}screen(t){document.body.dataset.scr=t;for(let e of document.querySelectorAll(".scr"))e.classList.toggle("on",e.id==="s-"+t)}set(t,e,n){this.last[t]!==e&&(this.last[t]=e,n(e))}resize(t,e){let n=Math.min(2,devicePixelRatio||1);this.ov.width=t*n,this.ov.height=e*n,this.g.setTransform(n,0,0,n,0,0),this.w=t,this.h=e}tick(t,e,n){this.set("sc",Math.floor(e),s=>at("#score b").textContent=dn(s)),this.set("an",Math.round(n),s=>{at("#anger i").style.transform=`scaleX(${s/100})`,at("#anger em").textContent=s,at("#anger").classList.toggle("hot",s>=78)}),this.set("cb",t.combo,s=>{let r=at("#combo");r.classList.toggle("on",s>1),s>1&&(at("b",r).textContent=s,r.classList.remove("hit"),r.offsetWidth,r.classList.add("hit"))}),this.set("fv",Math.round(t.fever),s=>{at("#waza .b").style.strokeDasharray=`${s} 100`,at("#waza").classList.toggle("rdy",s>=100)})}gauge(t,e,n,s){let r=this.g;r.clearRect(0,0,this.w,this.h);let a=t.phase==="bow"&&!t.tq,o=t.phase==="speech";if(this.ga=Wt(this.ga||0,s&&(a||o||t.tq)?1:0,1-Math.exp(-n*12)),this.ga<.02)return;let{x:l,y:c}=e,h=Math.min(e.m*1.02,this.w*.47),p=this.ga;r.save(),r.globalAlpha=p,r.translate(l,c),r.lineCap="butt";let u=(m,f,v,S,y,E=1)=>{r.globalAlpha=p*E,r.lineWidth=S,r.strokeStyle=y,r.beginPath(),r.arc(0,0,m,(f-90)*Mi,(v-90)*Mi),r.stroke()};r.shadowColor="rgba(0,0,0,.75)",r.shadowBlur=6,u(h,0,180,2.4,"#fff",.85);for(let m=0;m<=180;m+=15){let f=Math.sin(m*Mi),v=-Math.cos(m*Mi),S=m%45?8:15;r.globalAlpha=p*.85,r.lineWidth=m%45?1.6:2.8,r.beginPath(),r.moveTo(f*(h-S),v*(h-S)),r.lineTo(f*h,v*h),r.stroke()}let d=a&&t.inband,g=t.tq?0:t.n<3?1:t.n<7?a?.55:0:d?.8:t.moveT>0?.5:0;this.bandA=Wt(this.bandA,Math.max(g,d?1:0),1-Math.exp(-n*10));let _=this.tt=this.tt===void 0||t.phase==="slate"?t.target:Wt(this.tt,t.target,1-Math.exp(-n*11));if(this.bandA>.02){let m=Math.max(0,_-t.tol),f=Math.min(180,_+t.tol);r.globalAlpha=p*this.bandA*(d?.42:.26),r.fillStyle=d?"#ffcf4a":"#fff",r.beginPath(),r.moveTo(0,0),r.arc(0,0,h,(m-90)*Mi,(f-90)*Mi),r.fill(),u(h+7,m,f,11,"rgba(20,16,10,.8)",this.bandA),a&&u(h+7,m,m+(f-m)*Lt(t.fill/t.need,0,1),11,t.peak>=0?"#fff6c8":"#ffc02e",1)}if(t.moveT>0){let m=t.target>t.from,f=t.from+(t.target-t.from)*(1-t.moveT/.55);u(h+22,Math.min(t.from,f),Math.max(t.from,f),5,m?"#ff4a2e":"#5fa8ff",1)}if(!o||t.ang>3){let m=Math.sin(t.ang*Mi),f=-Math.cos(t.ang*Mi),v=d?"#ffd34d":t.ang>_+t.tol&&a?"#ff5b3d":"#fff";if(r.globalAlpha=p,r.strokeStyle=r.fillStyle=v,r.lineWidth=3.4,r.beginPath(),r.moveTo(m*14,f*14),r.lineTo(m*h,f*h),r.stroke(),r.save(),r.translate(m*(h+3),f*(h+3)),r.rotate(t.ang*Mi),r.beginPath(),r.moveTo(0,-3),r.lineTo(-8,11),r.lineTo(8,11),r.fill(),r.restore(),a||t.tq){let S=h+36,y=m*S,E=f*S;y=Lt(y,-l+30,this.w-l-34),r.font=`800 25px ${on}`,r.textAlign="center",r.textBaseline="middle",r.lineWidth=5,r.strokeStyle="rgba(0,0,0,.6)",r.strokeText(Math.round(t.ang)+"\xB0",y,E),r.fillText(Math.round(t.ang)+"\xB0",y,E)}}if(o||t.tq&&t.tq.hit==null){let m=t.tq?t.tq.t/t.tech.land:t.ring,f=h*(1+Math.max(0,1-m)*1.15),v=Math.abs(1-m)<.1;r.shadowBlur=v?18:8,r.shadowColor=v?"#ffb52e":"#000",r.globalAlpha=p*Lt(m*3,0,1),r.lineWidth=v?7:4,r.strokeStyle=v?"#ffd34d":"#fff",r.beginPath(),r.arc(0,0,f,0,7),r.stroke(),r.globalAlpha=p*.9,r.lineWidth=2.4,r.strokeStyle="#ffd34d",r.beginPath(),r.arc(0,0,h,0,7),r.stroke()}if(t.phase==="bow"&&t.peak>=0){this.puls+=n;let m=this.puls*2.4%1;r.globalAlpha=p*(1-m),r.lineWidth=5,r.strokeStyle="#ffe58a",r.beginPath(),r.arc(0,0,h*(1+m*.3),0,7),r.stroke()}else this.puls=0;r.restore()}telop(t,e,n){let s=at("#telop");s.classList.toggle("gold",!!n),at("small",s).textContent=(t.final?"\u6700\u7D42\u4F1A\u898B":`\u7B2C${e+1}\u4F1A\u898B`)+`\u3000${Tl[t.ci].name}\u306E\u4E0D\u7965\u4E8B`+(n?"\u3000\u4F1D\u8AAC\u7D1A":""),Rh(at("p",s),t.title),s.classList.add("on")}telopOff(){at("#telop").classList.remove("on"),at("#airt").classList.remove("on")}air(t){let e=at("#airt");e.textContent=t,e.classList.add("on")}slate(t,e,n){let s=at("#slate");s.classList.toggle("gold",!!n),s.classList.toggle("fin",!!t.final),at("small",s).textContent=t.final?"\u6700\u7D42\u4F1A\u898B\u3000\u4EBA\u985E\u4EE3\u8868":n?"\u4F1D\u8AAC\u7D1A\u306E\u4E0D\u7965\u4E8B\u3000\u8AA0\u610F\u4E09\u500D":`\u4E0D\u7965\u4E8B\u3000\u305D\u306E${e+1}`,Rh(at("h2",s),t.title),at("p",s).textContent=t.final?"\u304A\u76F8\u624B\u306F\u3001\u5B87\u5B99\u306E\u7686\u3055\u307E\u3067\u3059\u3002":"",at(".mt",s).innerHTML='<span style="margin-right:8px">\u91CD\u5927\u3055</span>'+[0,1,2,3,4,5,6].map(r=>`<i class="${r<=t.k?"f":""}"></i>`).join("")+`\u3000${vi[t.k].why}`,s.classList.add("on")}slateOff(){at("#slate").classList.remove("on")}pop(t,e=""){at("#pops .bp")?.remove();let s=qn(`<div class="bp ${e}">${t}</div>`);at("#pops").append(s),s.addEventListener("animationend",()=>s.remove())}judge(t,e){this.judgeOff(1),at("#pops").innerHTML="";let n=t.rank==="F"?"":`<b>\u8AA0\u610F +${dn(t.pts)}</b>`+[t.q&&!t.tech?[t.q,t.q==="\u5B8C\u74A7\u306A\u9593"]:null,t.tech?[t.q,t.rank==="S"]:null,t.acc!==void 0?[`\u89D2\u5EA6 ${Math.round(Lt(t.acc,0,1)*100)}\u70B9`,t.acc>.5]:null,t.late?[t.late,t.late0<.5]:null,t.bald?["\u6F54\u3044\u982D 1.25\u500D",1]:null,t.gold?["\u4F1D\u8AAC\u7D1A 3\u500D",1]:null].filter(Boolean).map(([s,r])=>`<u class="${r?"g":""}">${s}</u>`).join("");at("#pops").append(this.jd=qn(`<div class="jd ${t.rank}"><div class="k">${e}</div><div class="m">${n}</div></div>`))}judgeOff(t){let e=this.jd;e&&(this.jd=null,e.classList.add("out"),setTimeout(()=>e.remove(),t?0:240))}caption(t,e){if(!t)return;let n=at("#cap");n.textContent=t,n.classList.remove("on"),n.offsetWidth,n.style.setProperty("--d",Math.max(1,e+.3)+"s"),n.classList.add("on")}hint(t,e){let n=at("#hint");t&&(this.set("hint",t,s=>at("p",n).textContent=s),n.classList.toggle("push",!!e)),n.classList.toggle("on",!!t)}comment(t,e){let n=at("#flood"),s=this.said||=[],r;for(let l=0;l<12&&(r=Math.random()<.5&&Cl[t]?yi(Cl[t]):yi(Cl.gen),!!s.includes(r));l++);s.push(r),s.length>26&&s.shift();let a=n.children.length,o=qn(`<div class="sn"><b>${yi(vf)}</b><p>${r}</p></div>`);o.style.left=Math.random()*62-5+"%",o.style.top=e?6+Math.random()*84+"%":38+Math.random()*52+"%",o.style.fontSize=13+Math.random()*7+"px",o.style.rotate=Math.random()*8-4+"deg",n.classList.remove("out"),n.append(o),a>46&&n.firstElementChild.remove()}floodOff(){let t=at("#flood");t.classList.add("out"),setTimeout(()=>{t.classList.contains("out")&&(t.innerHTML="")},220),at("#news").classList.remove("on")}news(t,e,n,s){let r=Eh[t]||Eh[""],a=at("#news");at("p",a).textContent=s?yi(Pl):yi(r).replace("{d}",n),at(".t span",a).textContent=`\u304A\u308F\u307324\u3000\u300C${e.title.length>16?e.title.slice(0,15)+"\u2026":e.title}\u300D\u4F1A\u898B`,a.classList.add("on")}toast(t,e){let n=qn(`<div class="to"><small>${t}</small><b>${e}</b></div>`);at("#toasts").append(n),setTimeout(()=>n.remove(),2950)}title(){at("#t-best").textContent=st.best?`\u6700\u9AD8\u8AA0\u610F ${dn(st.best)}\u3000${ki(st.best)}`:"\u9577\u62BC\u3057\u3067\u3001\u8170\u304C\u66F2\u304C\u308B";let t=Il();at("#t-daily").textContent=st.daily[t.key]?`${t.label}\u3000${dn(st.daily[t.key])}`:`${t.label}\u3000\u672A\u51FA\u5E2D`,at("[data-act=closet] .dot").classList.toggle("on",Object.keys(st.newU).length>0)}closet(t="suit"){this.tab=t;let e=at("#c-tabs"),n=at("#c-list");e.innerHTML="";for(let r in ra){let a=qn(`<button class="${r===t?"on":""}">${ra[r]}<i class="dot ${Object.keys(st.newU).some(o=>o.startsWith(r+"."))?"on":""}"></i></button>`);this.wire(a,()=>this.closet(r)),e.append(a)}let s=this.keepY?n.scrollTop:0;this.keepY=0,n.innerHTML="";for(let[r,a]of Object.entries(Rl[t])){let o=er[t][r],l=o.ok(st),c=st[t]===r,h=st.newU[t+"."+r],p=t==="suit"?a.col:null,u=p?`<i class="sw" style="background:rgb(${p.map(g=>Math.round(255*Math.pow(g,1/2.2))).join()})"></i>`:t==="wig"?`<i class="sw" style="background:#${a.col.toString(16).padStart(6,"0")}"></i>`:"",d=qn(`<button class="it ${c?"eq":""} ${l?"":"lk"}">${u}<span><b>${a.name}</b><small>${l?a.sub||a.line||"":o.t}</small>${l?"":`<div class="pg"><i style="width:${o.now(st)/o.n*100}%"></i></div>`}</span><span class="st">${c?"\u7740\u7528\u4E2D":h?"\u65B0\u7740":""}</span></button>`);(t==="venue"||t==="tech")&&(at(".st",d).textContent=c?"\u4F7F\u7528\u4E2D":h?"\u65B0\u7740":""),delete st.newU[t+"."+r],this.wire(d,()=>{if(!l)return this.cb.ui("no");this.keepY=1,this.cb.equip(t,r),this.closet(t)}),n.append(d)}n.scrollTop=s,ai()}zukan(t=0){at("#z-n").textContent=`${Bi(st)} / ${Xn.length}`;let e=at("#z-tabs"),n=at("#z-list");e.innerHTML="",Tl.forEach((s,r)=>{let a=Xn.filter(l=>l.ci===r),o=qn(`<button class="${r===t?"on":""}">${s.name}<br><small>${a.filter(l=>st.seen[l.id]).length}/${a.length}</small></button>`);this.wire(o,()=>this.zukan(r)),e.append(o)}),n.innerHTML=Xn.filter(s=>s.ci===t).map((s,r)=>{let a=st.seen[s.id];return a?`<div class="zk"><small>\u305D\u306E${r+1}\u3000${vi[s.k].name}\uFF08${vi[s.k].deg}\u5EA6\uFF09</small><b>${s.title}</b><p>${s.note}</p>${a>1?`<i class="sc">${a>=3?"\u5B8C\u74A7":"\u8A31\u3055\u308C\u305F"}</i>`:""}</div>`:`<div class="zk no"><small>\u305D\u306E${r+1}</small><b>\u307E\u3060\u3001\u3084\u3089\u304B\u3057\u3066\u3044\u307E\u305B\u3093</b></div>`}).join(""),n.scrollTop=0}rec(){at("#r-t").textContent=ki(st.best);let t=Th.find(n=>st.best<n[0]),e=[["\u6700\u9AD8\u8AA0\u610F",dn(st.best)],["\u6B21\u306E\u5F79\u8077",t?`${t[1]}\u3000${dn(t[0])}`:"\u5230\u9054"],["\u6700\u591A\u4F1A\u898B",st.bestRounds+"\u56DE"],["\u6700\u9AD8\u9023\u7D9A",st.bestCombo+"\u9023\u7D9A"],["\u958B\u3044\u305F\u4F1A\u898B",st.plays+"\u65E5"],["\u6210\u529F\u3057\u305F\u8B1D\u7F6A",dn(st.ok)+"\u56DE"],["\u5B8C\u74A7\u306A\u8B1D\u7F6A",dn(st.S)+"\u56DE"],["\u708E\u4E0A",dn(st.F)+"\u56DE"],["\u4E0B\u3052\u305F\u89D2\u5EA6",dn(st.degs)+"\u5EA6"],["\u843D\u3068\u3057\u305F\u30AB\u30C4\u30E9",st.wigs+"\u679A"]];at("#r-list").innerHTML='<h4>\u6210\u7E3E</h4><div class="rc">'+e.map(([n,s])=>`<div><small>${n}</small><b style="${String(s).length>9?"font-size:15px":""}">${s}</b></div>`).join("")+`</div><h4>\u8868\u5F70\u3000${Object.keys(st.ach).length} / ${aa.length}</h4>`+aa.map(([n,s,r])=>`<div class="ac ${st.ach[n]?"ok":""}"><div><b>${s}</b><small>${r}</small></div>${st.ach[n]?"<i>\u6E08</i>":""}</div>`).join(""),at("#r-list").scrollTop=0}settings(){let t=st.set,e=at("#set-list");e.innerHTML="";for(let[o,l]of[["music","\u97F3\u697D"],["sfx","\u52B9\u679C\u97F3"],["voice","\u58F0"]]){let c=qn(`<label class="sl"><span>${l}<em style="font-style:normal">${t[o]}</em></span><input type="range" min="0" max="100" step="5" value="${t[o]}"></label>`),h=at("input",c);for(let p of["pointerdown","touchstart"])h.addEventListener(p,u=>u.stopPropagation());h.addEventListener("input",()=>{t[o]=+h.value,at("em",c).textContent=h.value,this.cb.setting(o)}),h.addEventListener("change",()=>{ai(),this.cb.setting(o,1)}),e.append(c)}let n=(o,l,c)=>{let h=qn(`<button class="tg">${o}<em>${l()}</em></button>`);this.wire(h,()=>{c(),ai(),at("em",h).textContent=l(),this.cb.setting("x")}),e.append(h)};n("\u6F14\u51FA\u3092\u63A7\u3048\u3081\u306B\uFF08\u70B9\u6EC5\u30FB\u3086\u308C\uFF09",()=>t.reduce?"\u5165":"\u5207",()=>t.reduce=!t.reduce),n("\u632F\u52D5",()=>t.haptic?"\u5165":"\u5207",()=>t.haptic=!t.haptic);let s={auto:"\u81EA\u52D5",high:"\u9AD8",mid:"\u4E2D",low:"\u4F4E"};n("\u753B\u8CEA",()=>s[t.q],()=>{let o=Object.keys(s);t.q=o[(o.indexOf(t.q)+1)%o.length]}),n("\u904A\u3073\u65B9\u3092\u3082\u3046\u4E00\u5EA6\u898B\u308B",()=>st.tut?"\u898B\u308B":"\u6B21\u306E\u4F1A\u898B\u3067",()=>st.tut=0);let r=0,a=qn('<button class="tg">\u8A18\u9332\u3092\u3059\u3079\u3066\u6D88\u3059<em></em></button>');this.wire(a,()=>{r++?this.cb.wipe():at("em",a).textContent="\u672C\u5F53\u306B\u6D88\u3059"}),e.append(a),e.append(qn('<div class="cr">\u3053\u306E\u4F5C\u54C1\u306B\u51FA\u3066\u304F\u308B\u4F1A\u793E\u3001\u4EBA\u7269\u3001\u5831\u9053\u3001\u6295\u7A3F\u3001\u5B87\u5B99\u4EBA\u306F\u3001\u3059\u3079\u3066\u67B6\u7A7A\u306E\u3082\u306E\u3067\u3059\u3002<br>\u4EBA\u7269\u306E\u4F53\u3068\u670D\uFF1AMakeHuman\uFF08CC0\uFF09\u3000\u52B9\u679C\u97F3\uFF1AFSD50K \u306E CC0 \u97F3\u6E90\u3001MuseScore General\uFF08MIT\uFF09<br>\u97F3\u697D\uFF1AACE-Step 1.5\uFF08MIT\uFF09\u3067\u751F\u6210\u3057\u7DE8\u96C6\u3000\u58F0\uFF1AIrodori-TTS v5 Small\uFF08MIT\uFF09\u3067\u751F\u6210<br>\u66F8\u4F53\uFF1A\u3057\u3063\u307D\u308A\u660E\u671D B1\u3001\u4F51\u5B57 \u6734\u3001ZEN\u89D2\u30B4\u30B7\u30C3\u30AF NEW\uFF08SIL OFL 1.1\uFF09\u3000\u63CF\u753B\uFF1Athree.js\uFF08MIT\uFF09</div>'))}};function Sf(i,t,e=840){let n=e/.7,s=document.createElement("canvas");s.width=e,s.height=n;let r=s.getContext("2d"),a=e/840;r.scale(a,a);let o=840,l=1200;r.fillStyle="#ece5d2",r.fillRect(0,0,o,l);for(let G=0;G<5200;G++)r.fillStyle=`rgba(${Math.random()<.5?"90,70,40":"255,255,255"},${Math.random()*.1})`,r.fillRect(Math.random()*o,Math.random()*l,1.6,1.6);let c="#17130f";r.fillStyle=r.strokeStyle=c;let h="\u300C\u300D\u300E\u300F\uFF08\uFF09\u30FC\u2026\u3001\u3002",p=(G,Y,V,K,X=on,Q=800,_t=99,bt=1.04,Kt=1.32)=>{r.font=`${Q} ${K}px ${X}`,r.textAlign="center",r.textBaseline="middle";let $=0;for(let lt of G){if((lt===`
`||$>=_t)&&(Y-=K*Kt,$=0,lt===`
`))continue;let St=V+K/2+$*K*bt;"\u30FC\u2026\u300C\u300D\u300E\u300F\uFF08\uFF09\u301C".includes(lt)?(r.save(),r.translate(Y,St),r.rotate(Math.PI/2),lt==="\u30FC"&&r.scale(1,-1),r.fillText(lt,0,0),r.restore()):"\u3001\u3002".includes(lt)?r.fillText(lt,Y+K*.6,St-K*.6):r.fillText(lt,Y,St),$++}return Y},u=i.score,d=i.best&&i.best.pts>0?i.best:null,g=i.log.filter(G=>G.rank==="F").pop(),_=new Date;r.fillRect(o-128,26,100,430),r.fillStyle="#ece5d2",p("\u65E5\u520A\u304A\u308F\u3073\u65B0\u805E",o-78,42,54,k_,400,99,1.03),r.fillStyle=c,r.lineWidth=3,r.strokeRect(o-128,468,100,108),r.textAlign="center",r.textBaseline="middle",r.fillStyle="#b0171b",r.font=`800 41px ${on}`,r.fillText("\u53F7\u5916",o-78,500),r.fillStyle=c,r.font=`600 17px ${on}`,r.fillText(`${_.getFullYear()}\u5E74`,o-78,536),r.fillText(`${_.getMonth()+1}\u6708${_.getDate()}\u65E5`,o-78,558),r.fillStyle=i.cleared?"#b0171b":c;let m=i.head,f=Math.min(112,640/Math.ceil(m.length>9?m.length/2:m.length)),v=m.length>9,S=Math.ceil(m.length/2);v?(p(m.slice(0,S),o-196,34,f),p(m.slice(S),o-196-f*1.12,34,f)):p(m,o-200,34,Math.min(104,612/m.length/1.04)),r.fillStyle=c;let y=v?o-196-f*1.72:o-268,E=28,w=34,x=y-E-14,T=610;if(r.fillStyle="#222",r.fillRect(E,w,x,T),t?.width){let G=x/T,Y=t.width/t.height,V=t.width,K=t.height,X=0,Q=0;Y>G?(V=K*G,X=(t.width-V)*.4):(K=V/G,Q=(t.height-K)*.42),r.filter="contrast(1.1) sepia(.18) saturate(.82)",r.drawImage(t,X,Q,V,K,E,w,x,T),r.filter="none"}r.lineWidth=2,r.strokeRect(E,w,x,T),r.textAlign="left",r.fillStyle="rgba(20,16,12,.82)",r.fillRect(E,w+T-38,x,38),r.fillStyle="#f3ecd9",r.font=`600 19px ${on}`;let C=d?`${d.tech?d.tech.name:d.ang+"\u5EA6\u306E\u8B1D\u7F6A"}\u3092\u898B\u305B\u308B\u5E73\u8B1D\u793E\u9577`:"\u4F1A\u898B\u306B\u81E8\u3080\u5E73\u8B1D\u793E\u9577";r.fillText(C,E+12,w+T-18,x-24),r.fillStyle=c,r.fillRect(28,664,o-184,3),r.textAlign="left",r.font=`800 24px ${on}`,r.fillText("\u3053\u306E\u65E5\u306E\u8AA0\u610F",32,700),r.fillStyle="#b0171b",r.font=`800 98px ${on}`,r.fillText(dn(u),28,768);let R=r.measureText(dn(u)).width;r.fillStyle=c,i.rec&&(r.save(),r.translate(Math.min(R+130,o-260),726),r.rotate(-.12),r.strokeStyle=r.fillStyle="#b0171b",r.lineWidth=5,r.strokeRect(-92,-30,184,60),r.font=`800 34px ${on}`,r.textAlign="center",r.fillText("\u81EA\u5DF1\u65B0\u8A18\u9332",0,1,170),r.restore(),r.fillStyle=r.strokeStyle=c),[["\u4F1A\u898B",i.rounds+"\u56DE"],["\u5B8C\u74A7",i.counts.S+"\u56DE"],["\u9023\u7D9A",i.combo+"\u56DE"],["\u4E0B\u3052\u305F\u89D2\u5EA6",dn(i.degs)+"\u5EA6"]].forEach(([G,Y],V)=>{let K=32+V*164;r.textAlign="left",r.font=`600 19px ${on}`,r.fillText(G,K,842),r.font=`800 36px ${on}`,r.fillText(Y,K,878,150)}),r.fillRect(28,908,o-56,2);let F=i.last,D=i.cleared?"\u682A\u5F0F\u4F1A\u793E\u30E4\u30E9\u30AB\u30B7\u306E\u5E73\u8B1D\u793E\u9577\u306F\u3001\u4EBA\u985E\u3092\u4EE3\u8868\u3057\u3066\u5B87\u5B99\u4EBA\u306B\u8B1D\u7F6A\u3057\u305F\u3002\u8A55\u8B70\u4F1A\u306F\u5168\u4F1A\u4E00\u81F4\u3067\u5730\u7403\u3092\u8A31\u3057\u305F\u3002\u793E\u9577\u306F\u300C\u6B21\u306E\u4F1A\u898B\u304C\u3042\u308A\u307E\u3059\u306E\u3067\u300D\u3068\u8FF0\u3079\u3001\u4F1A\u5834\u3092\u5F8C\u306B\u3057\u305F\u3002":`\u682A\u5F0F\u4F1A\u793E\u30E4\u30E9\u30AB\u30B7\u306F\u300C${F.title}\u300D\u554F\u984C\u3067\u4F1A\u898B\u3092\u958B\u3044\u305F\u3002\u5E73\u8B1D\u793E\u9577\u306F${i.lastAng}\u5EA6\u307E\u3067\u982D\u3092\u4E0B\u3052\u305F\u304C\u3001${g?.why?`\u300C${g.why}\u300D\u3068\u3057\u3066`:""}\u6279\u5224\u3092\u6D74\u3073\u3001\u672C\u793E\u306F\u66F4\u5730\u3068\u306A\u3063\u305F\u3002${F.note}\u3053\u3068\u3082\u5206\u304B\u3063\u305F\u3002`;p("\u4F1A\u898B\u306E\u5168\u5BB9",o-60,926,34,on,800,7),p(D,o-116,926,20.5,on,600,12,1.05,1.4),r.fillRect(292,926,1.5,248),p("\u5C02\u9580\u5BB6\u306E\u76EE",262,926,28,on,800,8),p(i.expert,212,926,25,on,800,9,1.05,1.35),r.strokeStyle="#b0171b",r.lineWidth=4,r.strokeRect(34,1040,104,134),r.fillStyle="#b0171b";let B=ki(st.best);return p(B,B.length>5?104:86,1048,B.length>5?27:23,on,800,B.length>5?4:5,1.03,1.3),r.fillStyle=c,r.font=`600 13px ${on}`,r.textAlign="center",r.fillText("\u73FE\u5728\u306E\u5F79\u8077",86,1028),s}var or=new URLSearchParams(location.search),Lh=or.has("debug"),Af="./",z_=1/120,Ul=at("#gl"),I=new Sl(Ul),tt=new bl(Af);if(Lh){let i={low:0,mid:1,high:2};or.has("q")&&(I.quality=i[or.get("q")])}var te="gate",ae=null,$e=!1,sr=0,oa=0,nr=0,Fl=30,rr=null,At={},ca=null,Si=0,la=null,bf="home",us=0,H_=1,Ch=null,ln=i=>{if(st.set.haptic)try{navigator.vibrate?.(i)}catch{}},V_=()=>st.set.reduce,Mt=new Ll({act:(i,t)=>ar(i,t),ui:i=>{i==="down"?(tt.play("ui",{gain:.6}),ln(8)):i==="no"&&(tt.play("no",{gain:.7}),ln([20,30,20]))},equip:X_,setting:(i,t)=>{Rf(),t&&i==="voice"&&tt.say("p_sorry_l",{prio:9}),t&&i==="sfx"&&tt.play("shutter")},wipe:_f}),G_,W_=i=>{or.has("q")||(G_||=new fa({save:st,persist:ai,post:I.post,apply:(t,e)=>{I.pr=t,I.quality=e?1:{auto:2,high:2,mid:1,low:0}[st.set.q],I.scaleK=1,I.ready&&Uf()}})).set(i)};function Rf(){let i=st.set;tt.setVol({music:i.music/100,sfx:i.sfx/100,voice:i.voice/100}),I.fx.reduce=i.reduce,document.body.classList.toggle("reduce",i.reduce),W_(i.q==="auto"?"auto":{high:2,mid:1,low:0}[i.q])}function X_(i,t){st[i]=t,ai(),i==="suit"||i==="wig"?(I.clearWig(),I.dress(st.suit,st.wig),tt.play("cloth",{gain:.9}),I.sweat(0)):i==="venue"?(I.venue(t).then(()=>{I.white=.5}),tt.play("stamp",{gain:.7})):tt.play("stamp",{gain:.7})}function ha(i){I.setShot(i),Object.assign(I.view,{ang:0,trem:0,sweat:.15,flush:0,wig:0,talk:0}),I.boss.feel(ge.stern),I.o1.feel(ge.meek),I.o2.feel(ge.calm),I.gold=I.red=I.fireT=I.crack=I.dark=0,I.satT=1,I.blurT=0,I.offT=0,I.crowd.mood=0,I.crowd.bowT=0,I.crowd.rateT=.55,I.setWipe(null),I.faceOn=!1,I.setAliens(!1),I.ab.prone=0,I.ab.offs={x:0,y:0,z:0,yaw:Math.PI/2,roll:0,pitch:0},I.ab.sink=0,I.clearWig(),I.dress(st.suit,st.wig)}function wn(i){Mt.screen(i),at("#hud").style.visibility=i==="play"?"visible":""}function Ph(){te="title",ae=null,ha("title"),I.venue(st.venue),Dh(),Mt.title(),wn("title"),tt.song!=="title"&&tt.playSong("title","A",{delay:.1,xfade:.4})}function Dh(){Mt.telopOff(),Mt.slateOff(),Mt.floodOff(),Mt.judgeOff(1),Mt.hint(null),at("#combo").classList.remove("on"),bi(!1,!1),tt.stopLoops(),Mt.g.clearRect(0,0,Mt.w,Mt.h)}function Ol(i){tt.init(),navigator.wakeLock&&!Ch&&navigator.wakeLock.request("screen").then(t=>{Ch=t,t.addEventListener("release",()=>Ch=null)}).catch(()=>{}),rr=i,At={snd:0,seenNew:[],passed:!1,over:0,chat:6},Dh(),ha("slate"),I.venue(st.venue),nr=0,Fl=30,H_=1,Mt.last={},us=st.tut<1?1:0,te="play",wn("play"),ae=new El({seed:i?i.seed:Math.random()*1e9|0,tech:st.tech,seen:st.seen,voice:t=>{let e="p_sorry_"+"lmmhhxx"[t],n=tt.running?tt.nextLen(e):0;return n?n+.04:1.7}}),at("#waza span").textContent=ae.tech.name.replace("\u30B8\u30E3\u30F3\u30D4\u30F3\u30B0",`\u30B8\u30E3\u30F3\u30D4\u30F3\u30B0
`).replace("\u30B9\u30E9\u30A4\u30C7\u30A3\u30F3\u30B0",`\u30B9\u30E9\u30A4\u30C7\u30A3\u30F3\u30B0
`).replace("\u795E\u30FB",`\u795E\u30FB
`).replace("\u304D\u308A\u3082\u307F",`\u304D\u308A\u3082\u307F
`).replace("\u9023\u7D9A\u6B8B\u50CF",`\u9023\u7D9A\u6B8B\u50CF
`).replace("\u7121\u91CD\u529B",`\u7121\u91CD\u529B
`),ca=null,sr=0,Lh&&or.has("n")&&(ae.n=+or.get("n")-1,ae.ev.length=0,ae.next()),Mt.tick(ae,0,30),If()}var Bl=["office","company","nation","world","space","final"],wf="";function Cf(i,t=0){let e=(t>13?"":i)+"/"+(t<6?0:t<12?1:t<14?2:3);if(wf===e||!tt.meta)return;wf=e;let n=t>13?Bl.slice(2):[Bl[i],Bl[i+1],t>11&&"final"].filter((r,a,o)=>r&&o.indexOf(r)===a),s=["title","over","result",...t<6?["p1","p2"]:t<12?["p2","p3"]:["p3","final","record"]];tt.trim([...n,...s]),n.map(r=>()=>tt.loadVoice(r)).concat(s.map(r=>()=>tt.loadMusic(r))).reduce((r,a)=>r.then(a).catch(()=>{}),Promise.resolve())}var q_=(i,t)=>t.final?"p3":i<6?"p1":i<12?"p2":"p3";function Pf(i,t={}){if(tt.song===i&&tt.cur)return;let e=()=>tt.loadMusic(i).then(()=>{At.song===i&&te!=="title"&&tt.playSong(i,"A",{delay:.04,xfade:.25,...t})});At.song=i,tt.hasSong(i)?tt.playSong(i,"A",{delay:.04,xfade:.25,...t}):e()}function If(){let i=ae.ev.splice(0);for(let t of i)$_(t)}var Y_=i=>{I.view.talk=1,clearTimeout(At.mt),At.mt=setTimeout(()=>I.view.talk=0,i*1e3)},zi=(i,t)=>{let e=tt.running?tt.nextLen(i):0;return tt.say(i,t)?e||1:0};function Tf(i,t,e){I.aliens&&(i="uchu"),!I.wipe||I.wipe.who!==i?I.setWipe(i,t):I.mood(t),e&&(I.wipe.talk=e),At.who=i}function bi(i,t){at("#wipeW").classList.toggle("on",!!i),at("#wipeF").classList.toggle("on",!!t),I.rectW=i?Hl("#wipeW"):null,I.rectF=t?Hl("#wipeF"):null,I.faceOn=!!t}var Hl=i=>{let t=at(i).getBoundingClientRect(),e=3;return{x:(t.left+e)/innerWidth,y:1-(t.bottom-e)/innerHeight,w:(t.width-2*e)/innerWidth,h:(t.height-2*e)/innerHeight}};function Lf(){let i=innerWidth,t=innerHeight,e=Math.min(i,560),n=(i-e)/2,s=Lt(e*.285,92,150);Object.assign(at("#wipeW").style,{left:n+e-s-12+"px",top:`calc(var(--st) + ${t<640?118:142}px)`,width:s+"px",height:s*1.12+"px"}),Object.assign(at("#wipeF").style,{left:n+12+"px",bottom:"calc(var(--sb) + 14px)",width:s*.98+"px",height:s*1.08+"px"}),at("#cap").style.bottom=`calc(var(--sb) + ${Math.round(s*1.08)+20}px)`}function Dl(i,t=""){let e=at("#wipeW b");e.textContent=i,e.className="on "+t,clearTimeout(At.bt),At.bt=setTimeout(()=>e.className="",950)}function $_(i){let t=ae,e=I.view;switch(i.type){case"slate":{Mt.judgeOff(),Mt.floodOff(),I.setShot("slate"),I.boss.feel(i.n===0?ge.stern:ge.meek),I.o1.feel(ge.meek),I.o2.feel(ge.calm),I.gold=0,I.red=0,I.fireT=Lt((t.anger-60)/90,0,.4),I.crack=0,I.offT=void 0,I.satT=1,I.blurT=0,e.talk=0,I.crowd.mood=0,I.crowd.bowT=0,I.crowd.rateT=1.2,bi(!1,!1),Mt.telopOff(),at("#waza").classList.remove("go"),i.s.final?(I.setAliens(!0),I.venue("uchu"),tt.say("c_final",{prio:9})):(I.aliens&&I.setAliens(!1),i.n>sa&&i.n===sa+1&&I.venue(st.venue)),Cf(Bl.indexOf(i.s.id.replace(/\d/g,"")),i.n),Mt.slate(i.s,i.n,i.gold),tt.play("slate",{gain:.95,hall:.2,vary:0}),Pf(q_(i.n,i.s));{let n=i.s.final?0:tt.nextLen("t_"+i.s.id);n&&tt.say("t_"+i.s.id,{prio:8,delay:.16})&&(ae.slateT=Math.max(ae.slateT,Math.min(n+.2,3.4)))}}case"speech":{Mt.slateOff(),I.setShot("main"),Mt.telop(t.s,t.n,t.gold),Mt.air("\u4F1A\u5834\u306F\u3001"+(t.s.final?"\u771F\u7A7A":vi[t.s.k].air));let n="p_sorry_"+"lmmhhxx"[i.k],s=zi(n,{prio:8});Y_(i.len+i.stall),I.boss.feel(ge.meek),Tf(Math.random()<.5?"kisha":"kisha2",i.k>3?"angry":"calm"),bi(!0,!1),i.stall&&setTimeout(()=>tt.play("gulp",{gain:.7}),(i.at+.1)*1e3),us===1&&Mt.hint(`\u8F2A\u304C\u91CD\u306A\u3063\u305F\u3089
\u753B\u9762\u3092\u9577\u62BC\u3057`);break}case"bow":{let n=i.q;Mt.pop(n,n==="\u5B8C\u74A7\u306A\u9593"?"good":n==="\u9045\u3044"||n==="\u30D5\u30E9\u30A4\u30F3\u30B0"?"bad":""),tt.play("bow",{gain:.8}),tt.play("cloth",{gain:.6}),n==="\u5B8C\u74A7\u306A\u9593"&&tt.play("tick",{gain:.55,hall:.3}),ln(n==="\u5B8C\u74A7\u306A\u9593"?[12,20,30]:14),I.boss.feel(ge.bow);break}case"flying":Mt.pop("\u30D5\u30E9\u30A4\u30F3\u30B0","bad"),tt.play("murmur",{gain:.8}),I.boss.feel(ge.bow),I.mood("shallow"),I.crowd.rateT=5;break;case"silence":Mt.pop("\u6C88\u9ED9","bad"),tt.play("murmur",{gain:.7}),zi("k_late",{prio:3,pan:.4})&&(I.wipe.talk=.8),I.boss.feel(ge.panic),I.mood("angry");break;case"in":tt.play("in",{gain:.5,gap:.25}),I.mood("good"),I.crowd.rateT=9,ln(10);break;case"shallow":{I.mood("shallow");let n=zi(I.aliens?"u_talk":At.who==="kisha2"?"k2_up":"k_up",{prio:4,pan:.5});n&&(I.wipe.talk=n),Dl("\u3082\u3063\u3068\u4E0B\u3052\u308D"),tt.play("murmur",{gain:.6,gap:1});break}case"deep":{I.mood("deep");let n=zi(I.aliens?"u_talk":At.who==="kisha2"?"k2_dn":"k_dn",{prio:4,pan:.5});n&&(I.wipe.talk=n),Dl("\u4E0B\u3052\u3059\u304E","dn"),tt.play("laugh",{gain:.35,gap:1});break}case"question":{Tf(Math.random()<.5?"kisha":"kisha2",i.up?"angry":"deep",1.2);let n=At.who==="kisha2"?"k2_":"k_";zi(I.aliens?"u_talk":n+(Math.random()<.45?"q":i.up?"up":"dn"),{prio:7,pan:.5}),Dl(i.up?"\u3082\u3063\u3068\u4E0B\u3052\u308D":"\u5C11\u3057\u4E0A\u3052\u308D",i.up?"":"dn"),Mt.pop("\u8A18\u8005\u304B\u3089\u8CEA\u554F",""),tt.play("stand",{gain:.8,pan:.5}),I.flash(1.2),I.kick=.5,ln([10,40,10]);break}case"exec":{Mt.pop("\u5F79\u54E1\u304C\u3001\u4F59\u8A08\u306A\u3053\u3068\u3092","bad");let n=zi("e_"+t.s.id,{prio:7,pan:-.25});I.t1who=Math.random()<.5?I.o1:I.o2,I.t1=n||1.6,Mt.caption("\u5C02\u52D9\u300C"+t.s.exec+"\u300D",n||1.6),I.boss.feel(ge.panic),setTimeout(()=>ae?.phase==="bow"&&I.boss.feel(ge.strain),700),I.mood("angry"),Dl(i.up?"\u3082\u3063\u3068\u4E0B\u3052\u308D":"\u5C11\u3057\u4E0A\u3052\u308D",i.up?"":"dn"),tt.play("murmur",{gain:.85}),I.sweat(8,1.4),I.kick=.7,ln([15,30,40]);break}case"storm":I.crowd.rateT=34,tt.play("shutters",{gain:.9,pan:.4}),Mt.pop("\u30D5\u30E9\u30C3\u30B7\u30E5\u306E\u5D50",""),setTimeout(()=>I.crowd.rateT=9,1400);break;case"dark":I.dark=1,tt.play("breaker",{gain:1}),Mt.pop("\u505C\u96FB","");break;case"light":I.dark=0,tt.play("breaker",{gain:.6});break;case"wigslip":tt.play("slip",{gain:.75}),Mt.pop("\u30AB\u30C4\u30E9\u3001\u5371\u967A","bad"),I.mood("deep");break;case"wigfall":I.dropWig(),tt.play("wig",{gain:1}),tt.play("gasp",{gain:.8,hall:.15}),Mt.pop("\u843D\u3061\u305F","bad"),zi("k_wig",{prio:6,pan:.5,delay:.25}),st.wigs++,I.mood("wow"),I.crowd.rateT=30,setTimeout(()=>I.crowd.rateT=8,1e3),oa=110,ln([30,30,60]);break;case"peak":tt.play("peak",{gain:.7,hall:.35,vary:0}),I.crowd.rateT=26,I.kick=1,ln([10,15,25]),I.mood("good"),us===2&&Mt.hint(null);break;case"tech":{let n=i.tech;I.setShot("tech"),zi("p_waza",{prio:9}),tt.play("techGo",{gain:1,hall:.3}),Mt.pop(n.name,"good"),I.kick=1,I.white=.4,I.gold=.35,I.boss.feel(ge.stern),At.tx=0,bi(!1,!1),ln(40),Mt.caption(n.line,1.6);break}case"land":Mt.pop(i.ok?"\u7740\u5730":i.e<0?"\u65E9\u3044":"\u9045\u3044",i.ok?"good":"bad");break;case"judge":Z_(i);break;case"over":K_(i);break;case"ending":J_();break}}function Z_(i){let t=I.view,e=i.rank==="F";if(Mt.telopOff(),I.crowd.rateT=2,Si=0,st[i.rank==="F"?"F":"ok"]+=1,i.rank==="S"&&st.S++,i.tech&&st.techs++,st.deep=Math.max(st.deep,Math.round(i.tech?176:i.ang)),e||(st.seen[i.s.id]=Math.max(st.seen[i.s.id]||1,i.rank==="S"?3:2)),I.dark=0,us&&!e&&(us=0,st.tut=1),Mt.hint(null),i.rank==="S")i.tech||(At.techAng=i.ang),Mt.judge(i,i.tech?i.tech.name.replace(/(?<=.{3})土下座$|(?<=残像)/,`
$&`):"\u5B8C\u74A7\u306A\u8B1D\u7F6A"),I.setShot("perfect"),I.gold=1,I.boss.feel(ge.bliss),I.white=.55,oa=90,I.sparkle(50),I.petals(i.combo>2?60:34,2,I.vid==="uchu"?[.7,1.8,2.2]:[1.35,.74,.84]),bi(!1,!1),tt.play("halle",{gain:.95,vary:0}),tt.play("perfHit",{gain:.85,hall:.35,vary:0}),tt.duckBy(.16,i.tech?2.6:2),setTimeout(()=>tt.say(I.aliens?"u_ok":i.combo%3===0&&i.combo?"c_combo":Math.random()<.6?"c_perfect":"k_wow",{prio:5,hall:.1}),650),setTimeout(()=>tt.play("applause",{gain:.5}),500),I.crowd.rateT=30,i.bowBack&&(I.crowd.bowT=1,setTimeout(()=>Mt.pop("\u8A18\u8005\u3082\u3001\u982D\u3092\u4E0B\u3052\u305F","good"),900),st.rares.bow=1),Si=!At.bestPts||i.pts>At.bestPts?.72:0,At.bestPts=Math.max(At.bestPts||0,i.pts),ln([20,40,20,40,60]);else if(e){Mt.judge(i,"\u708E\u4E0A"),Mt.news(i.why,i.s,i.ang),I.setShot("fail"),I.red=1,I.fireT=.8,I.satT=1.1,I.boss.feel(ge.panic),I.shake=1,I.sweat(16,1.8),I.papers(18),I.crowd.mood=1,I.crowd.rateT=24,bi(!1,!1),tt.play("flame",{gain:.95}),tt.play("newsSting",{gain:.9,vary:0}),tt.duckBy(.2,1.5),setTimeout(()=>tt.say(i.why==="\u6D45\u3044"||i.why==="\u77ED\u3044"?"c_shallow":i.why==="\u3075\u3056\u3051\u3066\u3044\u308B"?"c_deep":"c_flame",{prio:7}),380);let n={\u6D45\u3044:"shallow",\u77ED\u3044:"shallow",\u3075\u3056\u3051\u3066\u3044\u308B:"deep",\u6C88\u9ED9:"silence",\u30D5\u30E9\u30A4\u30F3\u30B0:"early",\u9577\u3059\u304E\u308B:"long"}[i.why]||"gen";At.fl={kind:n,n:26,t:.25,full:!1},At.bestPts||(Si=.55),at("#anger").classList.remove("hit"),at("#anger").offsetWidth,at("#anger").classList.add("hit"),ln([60,40,90])}else{let n=i.rank==="C";Mt.judge(i,bh[i.rank].name),I.boss.feel(n?ge.meek:ge.calm),tt.play(n?"meh":i.rank==="A"?"good":"okay",{gain:.8,hall:.2,vary:0}),i.rank==="A"?(I.sparkle(14),I.gold=.3,tt.play("applause",{gain:.22}),I.crowd.rateT=14,At.bestPts||(Si=.2)):tt.play("murmur",{gain:.4}),I.mood(n?"shallow":"good"),ln(18)}!rr&&!At.passed&&st.best>1500&&ae.score>st.best&&(At.passed=!0,setTimeout(()=>{Mt.toast("\u81EA\u5DF1\u65B0\u8A18\u9332","\u66F4\u65B0\u4E2D"),tt.play("record",{gain:.8}),tt.say("c_best",{prio:6,delay:.8})},900)),I.sweat(5),ai()}function J_(){st.clear++,ai(),Mt.judgeOff(),I.setShot("end"),I.gold=.5,I.petals(120,2,[.7,1.6,2]),I.sparkle(60),I.crowd.bowT=1,I.boss.feel(ge.cry),bi(!1,!1),Pf("final"),At.song="final",Mt.hint("\u5730\u7403\u306F\u3001\u8A31\u3055\u308C\u307E\u3057\u305F"),setTimeout(()=>Mt.hint(null),5200),setTimeout(()=>tt.say("c_win",{prio:9}),700),setTimeout(()=>I.petals(80,2,[1.3,.8,.9]),2500),At.cont=1,Si=2.4}function K_(i){te="over",At.over=0,la=i,I.setShot("over"),I.red=1,I.fireT=1.35,I.crowd.mood=1,I.boss.feel(ge.dead),I.off3.v1=0,I.offT=0,Mt.judgeOff(),Mt.news("",i.last,i.last&&Math.round(ae.ang),!0),at("#combo").classList.remove("on"),tt.tapeStop(.7),tt.play("collapse",{gain:1,hall:.3}),At.fl={kind:"gen",n:60,t:.1,full:!0},setTimeout(()=>tt.say("c_over",{prio:9}),500),ln([80,60,160]),!ca&&!(Si>0)&&(Si=.4)}function Nh(){te="result";let i=la,t=!st.plays,e=st.best;Mt.floodOff(),Dh(),i.rec=i.score>e&&i.score>0,st.plays++,st.best=Math.max(st.best,i.score),st.bestRounds=Math.max(st.bestRounds,i.rounds),st.bestCombo=Math.max(st.bestCombo,i.combo),st.degs+=i.degs,st.time+=i.time,st.tut=1,rr&&(st.daily[rr.key]=Math.max(st.daily[rr.key]||0,i.score)),i.lastAng=Math.round((i.log[i.log.length-1]||{}).ang||0),i.head=i.cleared?"\u5B87\u5B99\u4EBA\u3001\u4EBA\u985E\u3092\u8A31\u3059":i.rec&&!t?"\u8B1D\u7F6A\u3001\u904E\u53BB\u6700\u9AD8\u306E\u51FA\u6765":yi(Pl),i.expert=yi(Ah[i.cleared||i.counts.S>i.counts.F?"S":i.counts.S+i.counts.A>i.counts.F?"A":"F"]);let n=[];for(let[o,l,,c]of aa)!st.ach[o]&&c(st)&&(st.ach[o]=1,n.push(["\u8868\u5F70",l]));for(let o in er)for(let l in er[o]){let c=er[o][l];c.n&&c.ok(st)&&!(st.unl||={})[o+l]&&(st.unl[o+l]=1,st.newU[o+"."+l]=1,n.push([`\u65B0\u3057\u3044${ra[o]}`,Rl[o][l].name]))}ki(st.best)!==ki(e)&&n.unshift(["\u6607\u9032",ki(st.best)]),ai();let s=at("#paper");s.innerHTML="";let r=Sf(i,ca);r.style.width=r.style.height="100%",s.append(r),At.paper=r,ha("closet"),wn("result"),tt.play("paper",{gain:.95}),setTimeout(()=>tt.play("stamp",{gain:.8}),480);let a=i.cleared||i.rec&&!t?"record":"over";At.song=a,tt.loadMusic(a).then(()=>te==="result"&&tt.playSong(a,"A",{delay:.15,then:"result"})),n.slice(0,5).forEach(([o,l],c)=>setTimeout(()=>{te==="result"&&(Mt.toast(o,l),tt.play("unlock",{gain:.6}))},900+c*700)),At.at=performance.now()}function j_(i){let t=ae.tq,e=I.ab,n=e.offs;if(!t){let h=I.ab;(te==="play"||te==="over")&&(n.x=pe(n.x,0,6,i),n.y=pe(n.y,0,9,i),n.yaw=Math.PI/2+(n.yaw-Math.PI/2)*Math.exp(-i*8),n.roll=pe(n.roll,0,8,i),n.pitch=pe(n.pitch,0,8,i),At.byTech&&ae.phase==="judge"&&ae.pt<ae.judgeT-1.5||(h.prone=pe(h.prone,0,3.4,i))),At.landed=0;return}let s=ae.tech.land,r=Lt(t.t/s,0,1),a=ae.tech.id,o=Math.sin(Math.PI*Lt((r-.25)/.75,0,1)),l=Math.PI/2,c=r<.22?r/.22*40:Wt(20,135,Lt((r-.5)/.45,0,1));if(n.yaw=l,n.y=0,e.prone=0,a==="dogeza"?c=Wt(0,135,Math.pow(r,1.6)):a==="jump"?(n.y=o*1.25,n.x=Wt(-.5,0,r)):a==="slide"?(n.x=Wt(-3.4,0,1-(1-r)**2),c=Wt(60,135,Lt(r*2.2,0,1)),Math.random()<.5&&I.dust(I.boss.root.position.clone().setX(n.x-.3),2,.5)):a==="kirimomi"?(n.y=o*1.5,n.yaw=l+Lt((r-.2)/.8,0,1)*Math.PI*6):a==="gotai"?(c=20*(1-r),e.prone=Lt((r-.3)/.65,0,1)**1.5,n.y=0):a==="zanzo"?(c=45+55*Math.sin(t.t*34),r>.9&&(c=135),n.x=Math.sin(t.t*29)*.13):a==="mujuryoku"?(n.y=Math.sin(Math.PI*r**.8)*1.35,n.roll=Math.sin(r*Math.PI*2)*.7,c=Wt(10,135,r)):a==="kami"&&(n.y=r<.8?Wt(0,1.5,Math.min(1,r*1.8)):1.5*(1-((r-.8)/.2)**2),c=Wt(0,135,r),n.yaw=l+Math.sin(r*5)*.3,I.gold=.9,Math.random()<.5&&I.sparkle(2)),r>=1&&!At.landed){At.landed=1;let h=I.headPos().clone();h.y=.05,I.shake=1.3,I.kick=1,I.dust(h,26,1.5),I.chips(h,16),I.crk.position.set(h.x,.008,h.z),I.crack=1,tt.play("impact",{gain:1,hall:.3,vary:.02}),I.papers(10),ln(70)}r>=1&&(n.y=0,c=a==="gotai"?0:137),At.techAng=c,I.view.ang=c,At.byTech=1}function ar(i){switch(i){case"start":Ol(null);break;case"daily":Ol(Il());break;case"retry":Ol(te==="result"||te==="pause"?rr:null);break;case"home":Ph();break;case"closet":ha("closet"),Mt.closet(Mt.tab),wn("closet");break;case"zukan":Mt.zukan(),wn("zukan");break;case"rec":Mt.rec(),wn("rec");break;case"set":bf=te==="pause"?"pause":"home",Mt.settings(),wn("set");break;case"setback":bf==="pause"?wn("pause"):Ph();break;case"pause":Uh();break;case"resume":te="play",wn("play"),sr=0,tt.ctx?.resume(),tt.muffle(!1);break;case"quit":tt.muffle(!1),Ph();break;case"share":Q_();break;case"shclose":wn("result");break;case"dl":{let t=document.createElement("a");t.href=at("#sh-img").src,t.download="owabi-gogai.png",t.click(),at("#sh-msg").textContent="\u4FDD\u5B58\u3067\u304D\u306A\u3044\u3068\u304D\u306F\u3001\u753B\u50CF\u3092\u9577\u62BC\u3057\u3067\u4FDD\u5B58";break}}}function Uh(){te==="play"&&(te="pause",$e=!1,wn("pause"),tt.stopLoops(),tt.muffle(!0))}async function Q_(){let i=At.paper;if(!i)return;let t=await new Promise(r=>i.toBlob(r,"image/png")),e=new File([t],"owabi-gogai.png",{type:"image/png"}),n=`\u8B1D\u7F6A\u306E\u9054\u4EBA\u3000\u8AA0\u610F${dn(la.score)}\u3000\u5B8C\u74A7\u306A\u8B1D\u7F6A${la.counts.S}\u56DE`,s=location.protocol==="https:"&&!/claude/.test(location.hostname)?location.href.split(/[?#]/)[0]:void 0;if(navigator.canShare?.({files:[e]}))try{await navigator.share({files:[e],text:s?n+`
`+s:n});return}catch(r){if(r.name==="AbortError")return}at("#sh-img").src=URL.createObjectURL(t),at("#sh-msg").textContent="\u753B\u50CF\u3092\u9577\u62BC\u3057\u3067\u4FDD\u5B58\u3067\u304D\u307E\u3059",wn("share")}var kl=null,Df=()=>{te==="play"?($e=!0,(ae.phase==="slate"||ae.phase==="ending")&&ae.skip()):te==="over"&&At.over>.9&&Nh()};addEventListener("pointerdown",i=>{if(at("#gate").classList.contains("ready")&&!at("#gate").classList.contains("open"))return Bf();i.target.closest?.("button,label,.long,nav")||(kl=i.pointerId,Df())});var Nf=i=>{(kl===null||i.pointerId===kl)&&(kl=null,$e=!1)};addEventListener("pointerup",Nf);addEventListener("pointercancel",Nf);at("#waza").addEventListener("pointerdown",i=>{i.stopPropagation(),te==="play"&&ae.useTech()&&(at("#waza").classList.remove("rdy"),$e=!1)});addEventListener("keydown",i=>{if(!i.repeat){if(i.key===" "||i.key==="Enter"){let t=at("#gate").classList;if(!t.contains("open"))return t.contains("ready")&&Bf();te==="play"||te==="over"?(Df(),i.preventDefault()):te==="result"?ar("retry"):te==="title"&&document.body.dataset.scr==="title"&&ar("start")}(i.key==="x"||i.key==="Shift")&&te==="play"&&ae.useTech(),i.key==="Escape"&&(te==="play"?Uh():te==="pause"&&ar("resume"))}});addEventListener("keyup",i=>{(i.key===" "||i.key==="Enter")&&($e=!1)});for(let i of["contextmenu","gesturestart","dblclick","selectstart"])document.addEventListener(i,t=>{t.target instanceof HTMLImageElement||t.preventDefault()});document.addEventListener("touchmove",i=>{i.target.closest?.(".long,input")||i.preventDefault()},{passive:!1});addEventListener("blur",()=>$e=!1);document.addEventListener("visibilitychange",()=>{document.hidden&&Uh(),sr=0});function Uf(){I.resize(),Mt.resize(innerWidth,innerHeight),Lf(),I.rectW&&(I.rectW=Hl("#wipeW")),I.rectF&&(I.rectF=Hl("#wipeF"))}var Ef;addEventListener("resize",()=>{clearTimeout(Ef),Ef=setTimeout(Uf,60)});function Ff(i){requestAnimationFrame(Ff);let t=i/1e3,e=sr?t-sr:1/60;sr=t,Of(Math.min(.05,e))}function Of(i){if(te==="pause"||!I.ready)return;let t=i;if(oa>0&&(oa-=i*1e3,t=i*.05),te==="play"){t*=ev(i);let e=Math.max(1,Math.ceil(t/z_));for(let n=0;n<e&&te==="play";n++)ae.step(t/e,$e),ae.ev.length&&If();te==="play"&&nv(i,t)}else te==="over"&&(At.over+=i,I.view.ang=pe(I.view.ang,168,1.1,i),I.view.trem=.3,At.over>4.2&&Nh());if(At.fl){let e=At.fl;for(e.t-=i;e&&e.t<=0&&e.n>0;)e.n--,e.t+=e.full?.035:.05,Mt.comment(e.kind,e.full),e.n%3===0&&tt.play("pop",{gain:.35,pan:Math.random()*1.4-.7});e.n<=0&&(At.fl=null),ae?.phase==="slate"&&(At.fl=null)}(te==="title"||te==="result")&&(I.view.ang=Math.max(0,pe(I.view.ang,Math.sin(I.time*.35)>.93?13:0,3,i)),Math.random()<i*.25&&I.sweat(1,.3),te==="title"&&(I.boss.feel(Math.sin(I.time*.27)>.8?ge.meek:ge.stern),I.ab.lookY=pe(I.ab.lookY,Math.sin(I.time*.3)*.35,2,i))),I.frame(oa>0?t:i),Si>0&&(Si-=i)<=0&&tv(),te==="play"&&Mt.gauge(ae,I.gaugeAt(),i,ae.phase==="speech"||ae.phase==="bow")}function tv(){let i=ca||=document.createElement("canvas"),t=640,e=Math.round(t*Ul.height/Ul.width);i.width=t,i.height=e,i.getContext("2d").drawImage(Ul,0,0,t,e)}function ev(){if(!us||ae.tq)return 1;let i=ae;return i.phase==="speech"?i.pt>i.cue-.05&&!$e?(Mt.hint("\u3044\u307E\u3001\u9577\u62BC\u3057",1),0):.85:i.phase==="bow"?(us=2,i.peak>=0?(Mt.hint($e?"\u6307\u3092\u96E2\u3057\u3066\u3001\u982D\u3092\u4E0A\u3052\u308B":null,1),$e?.5:1):i.inband?(Mt.hint($e?"\u5149\u3063\u305F\u3089\u3001\u6307\u3092\u96E2\u3059":"\u305D\u306E\u307E\u307E\u3001\u8AA0\u610F\u3092\u305F\u3081\u308B",$e),$e?.3:.8):i.ang>i.target?(Mt.hint("\u4E0B\u3052\u3059\u304E\u3002\u6307\u3092\u96E2\u3059",1),.7):(Mt.hint($e?"\u62BC\u3057\u3066\u3044\u308B\u3042\u3044\u3060\u3001\u6DF1\u304F\u306A\u308B":"\u5149\u308B\u89D2\u5EA6\u307E\u3067\u3001\u9577\u62BC\u3057",!$e),i.ang<8&&!$e?.25:.7)):(i.phase!=="slate"&&Mt.hint(null),1)}function nv(i,t){let e=ae,n=I.view,s=e.phase==="bow";nr+=(e.score-nr)*(1-Math.exp(-9*i)),e.score-nr<1.5&&(nr=e.score),Fl+=(e.anger-Fl)*(1-Math.exp(-8*i)),Mt.tick(e,nr,Fl),n.ang=e.ang,j_(t),e.phase==="judge"&&At.byTech?n.ang=At.techAng=pe(At.techAng,0,2.2,e.pt<e.judgeT-1.5?0:t):e.phase==="judge"&&e.lastRank==="S"&&At.techAng?(n.ang=Math.max(n.ang,pe(At.techAng,0,1.9,e.pt<e.judgeT-1.7?0:t)),At.techAng=n.ang<3?0:n.ang):!e.tq&&e.phase!=="judge"&&(At.techAng=At.byTech=0),n.wig=e.bald?0:e.wig;let r=s?Lt(e.pt/3+e.ang/220,0,1):0;if(n.trem=r*(e.ang>25?1:.3)*(V_()?.4:1),n.sweat=Lt(.2+e.anger/130+r*.5,0,1),n.flush=e.ang>70?Lt((e.ang-60)/80,0,1):e.anger>80?-.6:0,s&&!e.tq&&e.pt>.35&&e.inband&&I.boss.feel(ge.strain),!e.tq){if(e.ang>126&&!At.fl0){At.fl0=1;let l=I.headPos().clone();l.y=.03,I.dust(l,12,.8),tt.play("knock",{gain:.9}),I.shake=Math.max(I.shake,.45)}if(e.ang>152&&!At.fl1){At.fl1=1;let l=I.headPos().clone();I.crk.position.set(l.x,.008,l.z),I.crack=1,l.y=.04,I.dust(l,22,1.3),I.chips(l,16),tt.play("impact",{gain:.95}),I.shake=1,ln(60)}e.ang<90&&(At.fl0=At.fl1=0,e.phase!=="judge"&&(I.crack=0))}s&&Math.random()<i*(1+r*9)&&I.sweat(1+(r>.7?1:0),.7);let a=s&&!e.tq&&e.ang>(I.faceOn?14:24)&&e.ang<(I.faceOn?150:140);if(e.phase==="bow"&&!e.tq?I.faceOn!==a&&bi(!0,a):I.faceOn&&e.phase!=="speech"&&bi(!!I.rectW&&e.phase!=="judge",!1),s&&!e.tq&&!(I.wipe?.talk>0)){let l=e.ang-e.target;l<-e.tol&&e.pt>.5?I.mood(l<-30?"angry":"shallow"):l>e.tol?I.mood("deep"):e.inband&&I.mood("good")}let o=e.vel;if(tt.loop("creak",s||e.phase==="speech"?Lt(Math.abs(o)/90,0,1)*(.16+e.ang/420):0,.8+e.ang/200,0),tt.loop("sincere",e.inband&&s&&e.peak<0?.2:0,1+e.fill/e.need*.5,0),tt.loop("room",.16,1,0),tt.loop("crowd",Lt((e.anger-25)/90,0,.55)+(e.phase==="judge"&&e.lastRank==="F"?.25:0),1,.2),tt.loop("fire",Lt((e.anger-70)/60,0,.4),1,0),tt.loop("heart",e.anger>78&&e.phase!=="judge"?.5:0,1,0),I.fireT=e.phase==="judge"&&e.lastRank==="F"?.8:Lt((e.anger-62)/85,0,.42),tt.cur){let l=tt.ctx.currentTime;tt.lp.frequency.setTargetAtTime(e.dark>0?500:2e4,l,.08)}if(s&&r>.75){if(At.chat-=i,At.chat<0){At.chat=6+Math.random()*6;{let l=Math.random()<.03;tt.say(l?"p_rare":Math.random()<.5?"p_strain":"p_mono",{prio:l?7:0})}}}else At.chat-=i*.3}I.onFlash=i=>{te!=="gate"&&tt.running&&tt.play("shutter",{gain:te==="play"?.26:.12,pan:i*.9-.1,gap:.03})};I.onWigBounce=i=>tt.play("wig",{gain:.5/i});tt.onSay=(i,t)=>{i&&!i.startsWith("*")&&Mt.caption(i,t)};var ir=at("#gate"),iv=at(".ld i"),Ih=0,zl=0,Nl=()=>iv.style.width=(Ih*.65+zl*.35)*100+"%";function Bf(){if(!ir.classList.contains("ready")||ir.classList.contains("open"))return;tt.init(),ir.classList.add("open"),ln(20);let i=()=>{tt.play("paper",{gain:.8}),tt.playSong("title","A",{delay:.25}),tt.say("p_title",{prio:9,delay:.5,hall:.35})};tt.running?i():tt.ctx.resume().then(i).catch(()=>{}),te="title",Mt.title(),wn("title"),setTimeout(()=>ir.style.display="none",900),/go=daily/.test(location.search)&&ar("daily")}async function sv(){Rf(),I.resize(),Mt.resize(innerWidth,innerHeight),Lf(),tt.init(!0);let i=tt.load(t=>{zl=t*.8,Nl()}).then(()=>tt.loadMusic("title")).then(()=>{zl=1,Nl(),Cf(0)}).catch(t=>console.warn("audio",t));await Promise.all([I.load(Af,t=>{Ih=t,Nl()}),Promise.all(['800 20px "Shippori Mincho B1"','700 20px "Zen Kaku Gothic New"','400 20px "Yuji Boku"'].map(t=>document.fonts.load(t,"\u8B1D\u7F6A"))).catch(()=>{})]),await I.venue(st.venue),I.ready=!0,ha("title"),I.cp.set(1.6,1.5,3.3),I.ct.set(.02,1.28,-.1),requestAnimationFrame(Ff),await Promise.race([i,new Promise(t=>setTimeout(t,15e3))]),zl=Ih=1,Nl(),ir.classList.add("ready"),at("#g-1").textContent=`\u3053\u306E\u305F\u3073\u306F\u3001\u591A\u5927\u306A\u308B\u3054\u8FF7\u60D1\u3092
\u304A\u304B\u3051\u3057\u3066\u304A\u308A\u307E\u3059\u3053\u3068\u3092
\u6DF1\u304F\u304A\u8A6B\u3073\u7533\u3057\u4E0A\u3052\u307E\u3059\u3002`,at("#g-2").textContent="\u753B\u9762\u306B\u89E6\u308C\u3066\u3001\u5165\u5834",at(".ld").style.display="none","serviceWorker"in navigator&&location.protocol==="https:"&&navigator.serviceWorker.register("sw.js").catch(()=>{})}sv().catch(i=>{console.error(i),at("#g-1").textContent=`\u6E96\u5099\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002
\u91CD\u306D\u3066\u3001\u304A\u8A6B\u3073\u7533\u3057\u4E0A\u3052\u307E\u3059\u3002`,at("#g-2").textContent="\u89E6\u308C\u3066\u3001\u3082\u3046\u4E00\u5EA6",ir.addEventListener("pointerdown",()=>location.reload())});Lh&&(window.G={get sim(){return ae},get st(){return te},set hold(i){$e=i},get hold(){return $e},W:I,A:tt,ui:Mt,save:st,act:ar,tick:Of,start:Ol,result:Nh,get run(){return At},get r(){return la},get photo(){return ca}});
