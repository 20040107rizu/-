var Ah=[3,2.6,2.25,1.9,1.6,1.6],tf=[1.35,2,3],Tl=20.5,ef=n=>n.sort((t,e)=>t-e)[n.length>>1],jr=class{constructor(t){Object.assign(this,t),this.f=[],this.last=0,this.skip=30,this.hand=null,this.pend=0,this.rest=0;let e=devicePixelRatio||1;this.lv=Ah.map((o,l)=>({pr:Math.min(e,o),low:l===Ah.length-1})).filter((o,l,c)=>o.low||!l||o.pr!==c[l-1].pr);let i=t.post.render.bind(t.post),s=t.post.resize.bind(t.post),r=t.post;r.render=(...o)=>(this.tick(),i(...o)),r.resize=(o,l)=>{let c=r.samples;c>2&&o>innerWidth*2.45&&(r.samples=2),s(o,l),r.samples=c};let a=t.save.pq;this.search(0),a&&a.d===e&&Date.now()-a.t<864e5&&(this.i=Math.min(a.i,this.lv.length-1),this.goal=a.g||Tl,this.done=!0)}search(t){this.i=t,this.bad=-1,this.good=null,this.goal=Tl,this.from=0,this.done=!1,this.rest=0}set(t){let e=t==="auto"?null:+t;e===this.hand&&this.on||(this.on&&this.search(0),this.on=!0,this.hand=e,this.use())}use(){let t=this.hand===null?this.lv[this.i]:{pr:Math.min(devicePixelRatio||1,tf[this.hand]),low:!1};this.pr=t.pr,this.f=[],this.skip=24,this.apply(t.pr,t.low)}go(t){this.i=t,!this.pend&&(this.pend=1,setTimeout(()=>{this.pend=0,this.use()},0))}tick(t=performance.now()){let e=t-this.last;if(e<3||(this.last=t,this.fixed||!this.on||this.hand!==null||this.pend||e>200||document.hidden))return;if(this.skip>0){this.skip--;return}if(this.f.push(e),this.f.length<(this.done?150:36))return;let i=ef(this.f);this.f=[],this.judge(i,t)}judge(t,e){let i=this.lv.length-1,s=t>this.goal;if(this.done){if(!s){this.rest=0;return}if(++this.rest<2||e-(this.at||0)<4e4)return;this.rest=0,this.search(this.i)}if(s&&this.i===i){if(this.from&&t>this.from*.85){this.goal=this.from*1.12,this.bad=-1,this.good=null,this.settle(0,e);return}if(this.goal===Tl&&this.from)this.goal=t*1.15,this.good=i;else return this.settle(i,e)}else if(s){if(this.good===null&&!this.from&&++this.rest<2)return;if(this.bad=Math.max(this.bad,this.i),this.good===null)return this.from=t,this.go(i)}else this.good=this.good===null?this.i:Math.min(this.good,this.i);if(this.good-this.bad<=1)return this.settle(this.good,e);this.go(this.good+this.bad>>1)}settle(t,e){this.done=!0,this.at=e,this.save.pq={i:t,g:this.goal,d:devicePixelRatio||1,t:Date.now()},this.persist(),t!==this.i&&this.go(t)}};var jh=0,ec=1,tu=2;var Tr=1,eu=2,Xs=3,Ai=0,ii=1,li=2,rs=0,Ys=1,ic=2,nc=3,sc=4,ao=5;var as=100,iu=101,nu=102,su=103,ru=104,oo=200,Er=201,au=202,ou=203,rc=204,Ar=205,lu=206,cu=207,hu=208,uu=209,du=210,fu=211,pu=212,mu=213,gu=214,Ra=0,Ca=1,Pa=2,Fs=3,Ia=4,La=5,Da=6,Na=7,ac=0,xu=1,vu=2,Ri=0,oc=1,lc=2,cc=3,hc=4,uc=5,dc=6,fc=7;var pc=300,xn=301,Nn=302,Rr=303,Cr=304,Ua=1e3,Ki=1001,Fa=1002,we=1003,lo=1004;var mc=1005;var De=1006,_u=1007;var os=1008;var mi=1009,gc=1010,xc=1011,$s=1012,co=1013,Hi=1014,Ci=1015,gi=1016,ho=1017,uo=1018,ls=1020,vc=35902,_c=35899,yc=1021,Mc=1022,Wi=1023,ji=1026,sn=1027,Sc=1028,fo=1029,Un=1030,po=1031;var mo=1033,Pr=33776,Ir=33777,Lr=33778,Dr=33779,go=35840,xo=35841,vo=35842,_o=35843,yo=36196,Mo=37492,So=37496,bo=37488,wo=37489,Nr=37490,To=37491,Eo=37808,Ao=37809,Ro=37810,Co=37811,Po=37812,Io=37813,Lo=37814,Do=37815,No=37816,Uo=37817,Fo=37818,Oo=37819,Bo=37820,zo=37821,ko=36492,Vo=36494,Go=36495,Ho=36283,Wo=36284,Ur=36285,qo=36286;var hr=2300,Oa=2301,Ta=2302,Zl=2303,Jl=2400,Kl=2401,Ql=2402;var yu=3200;var bc=0,Mu=1,vn="",je="srgb",es="srgb-linear",ur="linear",re="srgb";var Ea=7680;var Su=519,bu=512,wu=513,Tu=514,Fr=515,Eu=516,Au=517,wc=518,Tc=519,Ru=35044,Ec=35048;var Ac="300 es",Ei=2e3,dr=2001;function nf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var sf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(sf.Float16Array=Float16Array);function rf(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Os(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Cu(){let n=Os("canvas");return n.style.display="block",n}var Rh={},Bs=null;function Rc(...n){let t="THREE."+n.shift();Bs?Bs("log",t,...n):console.log(t,...n)}function Pu(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Bt(...n){n=Pu(n);let t="THREE."+n.shift();if(Bs)Bs("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Ut(...n){n=Pu(n);let t="THREE."+n.shift();if(Bs)Bs("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Qi(...n){let t=n.join(" ");t in Rh||(Rh[t]=!0,Bt(...n))}function Iu(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Lu={[Ra]:Ra,[Pa]:Da,[Ia]:Ia,[Fs]:La,[Ca]:Ca,[Da]:Pa,[Na]:Na,[La]:Fs},tn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var El=Math.PI/180,Ba=180/Math.PI;function Or(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]).toLowerCase()}function jt(n,t,e){return Math.max(t,Math.min(e,n))}function af(n,t){return(n%t+t)%t}function Al(n,t,e){return(1-e)*n+e*t}function Xo(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Cc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function of(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Cc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function lf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Cc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Wt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},en=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],d=i[s+2],m=i[s+3],u=r[a+0],p=r[a+1],x=r[a+2],y=r[a+3];if(m!==y||l!==u||c!==p||d!==x){let h=l*u+c*p+d*x+m*y;h<0&&(u=-u,p=-p,x=-x,y=-y,h=-h);let f=1-o;if(h<.9995){let M=Math.acos(h),E=Math.sin(M);f=Math.sin(f*M)/E,o=Math.sin(o*M)/E,l=l*f+u*o,c=c*f+p*o,d=d*f+x*o,m=m*f+y*o}else{l=l*f+u*o,c=c*f+p*o,d=d*f+x*o,m=m*f+y*o;let M=1/Math.sqrt(l*l+c*c+d*d+m*m);l*=M,c*=M,d*=M,m*=M}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=m}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],d=i[s+3],m=r[a],u=r[a+1],p=r[a+2],x=r[a+3];return t[e]=o*x+d*m+l*p-c*u,t[e+1]=l*x+d*u+c*m-o*p,t[e+2]=c*x+d*p+o*u-l*m,t[e+3]=d*x-o*m-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(s/2),m=o(r/2),u=l(i/2),p=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=u*d*m+c*p*x,this._y=c*p*m-u*d*x,this._z=c*d*x+u*p*m,this._w=c*d*m-u*p*x;break;case"YXZ":this._x=u*d*m+c*p*x,this._y=c*p*m-u*d*x,this._z=c*d*x-u*p*m,this._w=c*d*m+u*p*x;break;case"ZXY":this._x=u*d*m-c*p*x,this._y=c*p*m+u*d*x,this._z=c*d*x+u*p*m,this._w=c*d*m-u*p*x;break;case"ZYX":this._x=u*d*m-c*p*x,this._y=c*p*m+u*d*x,this._z=c*d*x-u*p*m,this._w=c*d*m+u*p*x;break;case"YZX":this._x=u*d*m+c*p*x,this._y=c*p*m+u*d*x,this._z=c*d*x-u*p*m,this._w=c*d*m-u*p*x;break;case"XZY":this._x=u*d*m-c*p*x,this._y=c*p*m-u*d*x,this._z=c*d*x+u*p*m,this._w=c*d*m+u*p*x;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],d=e[6],m=e[10],u=i+o+m;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(d-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>m){let p=2*Math.sqrt(1+i-o-m);this._w=(d-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>m){let p=2*Math.sqrt(1+o-i-m);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+d)/p}else{let p=2*Math.sqrt(1+m-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,d=e._w;return this._x=i*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-i*c,this._z=r*d+a*c+i*l-s*o,this._w=a*d-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,e=Math.sin(e*c)/d,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ch.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ch.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),d=2*(o*e-r*s),m=2*(r*i-a*e);return this.x=e+l*c+a*m-o*d,this.y=i+l*d+o*c-r*m,this.z=s+l*m+r*d-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Rl.copy(this).projectOnVector(t),this.sub(Rl)}reflect(t){return this.sub(Rl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rl=new k,Ch=new en,zt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let d=this.elements;return d[0]=t,d[1]=s,d[2]=o,d[3]=e,d[4]=r,d[5]=l,d[6]=i,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],d=i[4],m=i[7],u=i[2],p=i[5],x=i[8],y=s[0],h=s[3],f=s[6],M=s[1],E=s[4],T=s[7],A=s[2],S=s[5],g=s[8];return r[0]=a*y+o*M+l*A,r[3]=a*h+o*E+l*S,r[6]=a*f+o*T+l*g,r[1]=c*y+d*M+m*A,r[4]=c*h+d*E+m*S,r[7]=c*f+d*T+m*g,r[2]=u*y+p*M+x*A,r[5]=u*h+p*E+x*S,r[8]=u*f+p*T+x*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8];return e*a*d-e*o*c-i*r*d+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],m=d*a-o*c,u=o*l-d*r,p=c*r-a*l,x=e*m+i*u+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return t[0]=m*y,t[1]=(s*c-d*i)*y,t[2]=(o*i-s*a)*y,t[3]=u*y,t[4]=(d*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=p*y,t[7]=(i*l-c*e)*y,t[8]=(a*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Qi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cl.makeScale(t,e)),this}rotate(t){return Qi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cl.makeRotation(-t)),this}translate(t,e){return Qi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Cl=new zt,Ph=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ih=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cf(){let n={enabled:!0,workingColorSpace:es,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===re&&(s.r=gn(s.r),s.g=gn(s.g),s.b=gn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===re&&(s.r=Us(s.r),s.g=Us(s.g),s.b=Us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vn?ur:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[es]:{primaries:t,whitePoint:i,transfer:ur,toXYZ:Ph,fromXYZ:Ih,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:i,transfer:re,toXYZ:Ph,fromXYZ:Ih,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),n}var Qt=cf();function gn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Us(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ms,za=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ms===void 0&&(Ms=Os("canvas")),Ms.width=t.width,Ms.height=t.height;let s=Ms.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ms}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Os("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=gn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(gn(e[i]/255)*255):e[i]=gn(e[i]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},hf=0,zs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=Or(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Pl(s[a].image)):r.push(Pl(s[a]))}else r=Pl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Pl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?za.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}var uf=0,Il=new k,ei=class n extends tn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ki,s=Ki,r=De,a=os,o=Wi,l=mi,c=n.DEFAULT_ANISOTROPY,d=vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=Or(),this.name="",this.source=new zs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Il).x}get height(){return this.source.getSize(Il).y}get depth(){return this.source.getSize(Il).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ua:t.x=t.x-Math.floor(t.x);break;case Ki:t.x=t.x<0?0:1;break;case Fa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ua:t.y=t.y-Math.floor(t.y);break;case Ki:t.y=t.y<0?0:1;break;case Fa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ei.DEFAULT_IMAGE=null;ei.DEFAULT_MAPPING=pc;ei.DEFAULT_ANISOTROPY=1;var ie=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=jt(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],d=l[4],m=l[8],u=l[1],p=l[5],x=l[9],y=l[2],h=l[6],f=l[10];if(Math.abs(d-u)<.01&&Math.abs(m-y)<.01&&Math.abs(x-h)<.01){if(Math.abs(d+u)<.1&&Math.abs(m+y)<.1&&Math.abs(x+h)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,T=(p+1)/2,A=(f+1)/2,S=(d+u)/4,g=(m+y)/4,b=(x+h)/4;return E>T&&E>A?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=S/i,r=g/i):T>A?T<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),i=S/s,r=b/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=g/r,s=b/r),this.set(i,s,r,e),this}let M=Math.sqrt((h-x)*(h-x)+(m-y)*(m-y)+(u-d)*(u-d));return Math.abs(M)<.001&&(M=1),this.x=(h-x)/M,this.y=(m-y)/M,this.z=(u-d)/M,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ka=class extends tn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:De,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ei({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:De,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new zs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Be=class extends ka{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},fr=class extends ei{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Va=class extends ei{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Se=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,d,m,u,p,x,y,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,d,m,u,p,x,y,h)}set(t,e,i,s,r,a,o,l,c,d,m,u,p,x,y,h){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=d,f[10]=m,f[14]=u,f[3]=p,f[7]=x,f[11]=y,f[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Ss.setFromMatrixColumn(t,0).length(),r=1/Ss.setFromMatrixColumn(t,1).length(),a=1/Ss.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let u=a*d,p=a*m,x=o*d,y=o*m;e[0]=l*d,e[4]=-l*m,e[8]=c,e[1]=p+x*c,e[5]=u-y*c,e[9]=-o*l,e[2]=y-u*c,e[6]=x+p*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*d,p=l*m,x=c*d,y=c*m;e[0]=u+y*o,e[4]=x*o-p,e[8]=a*c,e[1]=a*m,e[5]=a*d,e[9]=-o,e[2]=p*o-x,e[6]=y+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*d,p=l*m,x=c*d,y=c*m;e[0]=u-y*o,e[4]=-a*m,e[8]=x+p*o,e[1]=p+x*o,e[5]=a*d,e[9]=y-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*d,p=a*m,x=o*d,y=o*m;e[0]=l*d,e[4]=x*c-p,e[8]=u*c+y,e[1]=l*m,e[5]=y*c+u,e[9]=p*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,p=a*c,x=o*l,y=o*c;e[0]=l*d,e[4]=y-u*m,e[8]=x*m+p,e[1]=m,e[5]=a*d,e[9]=-o*d,e[2]=-c*d,e[6]=p*m+x,e[10]=u-y*m}else if(t.order==="XZY"){let u=a*l,p=a*c,x=o*l,y=o*c;e[0]=l*d,e[4]=-m,e[8]=c*d,e[1]=u*m+y,e[5]=a*d,e[9]=p*m-x,e[2]=x*m-p,e[6]=o*d,e[10]=y*m+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(df,t,ff)}lookAt(t,e,i){let s=this.elements;return ui.subVectors(t,e),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),bn.crossVectors(i,ui),bn.lengthSq()===0&&(Math.abs(i.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),bn.crossVectors(i,ui)),bn.normalize(),ta.crossVectors(ui,bn),s[0]=bn.x,s[4]=ta.x,s[8]=ui.x,s[1]=bn.y,s[5]=ta.y,s[9]=ui.y,s[2]=bn.z,s[6]=ta.z,s[10]=ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],d=i[1],m=i[5],u=i[9],p=i[13],x=i[2],y=i[6],h=i[10],f=i[14],M=i[3],E=i[7],T=i[11],A=i[15],S=s[0],g=s[4],b=s[8],N=s[12],C=s[1],D=s[5],B=s[9],I=s[13],U=s[2],G=s[6],$=s[10],V=s[14],Z=s[3],W=s[7],Q=s[11],dt=s[15];return r[0]=a*S+o*C+l*U+c*Z,r[4]=a*g+o*D+l*G+c*W,r[8]=a*b+o*B+l*$+c*Q,r[12]=a*N+o*I+l*V+c*dt,r[1]=d*S+m*C+u*U+p*Z,r[5]=d*g+m*D+u*G+p*W,r[9]=d*b+m*B+u*$+p*Q,r[13]=d*N+m*I+u*V+p*dt,r[2]=x*S+y*C+h*U+f*Z,r[6]=x*g+y*D+h*G+f*W,r[10]=x*b+y*B+h*$+f*Q,r[14]=x*N+y*I+h*V+f*dt,r[3]=M*S+E*C+T*U+A*Z,r[7]=M*g+E*D+T*G+A*W,r[11]=M*b+E*B+T*$+A*Q,r[15]=M*N+E*I+T*V+A*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],d=t[2],m=t[6],u=t[10],p=t[14],x=t[3],y=t[7],h=t[11],f=t[15],M=l*p-c*u,E=o*p-c*m,T=o*u-l*m,A=a*p-c*d,S=a*u-l*d,g=a*m-o*d;return e*(y*M-h*E+f*T)-i*(x*M-h*A+f*S)+s*(x*E-y*A+f*g)-r*(x*T-y*S+h*g)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],d=t[10];return e*(a*d-o*c)-i*(r*d-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],m=t[9],u=t[10],p=t[11],x=t[12],y=t[13],h=t[14],f=t[15],M=e*o-i*a,E=e*l-s*a,T=e*c-r*a,A=i*l-s*o,S=i*c-r*o,g=s*c-r*l,b=d*y-m*x,N=d*h-u*x,C=d*f-p*x,D=m*h-u*y,B=m*f-p*y,I=u*f-p*h,U=M*I-E*B+T*D+A*C-S*N+g*b;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/U;return t[0]=(o*I-l*B+c*D)*G,t[1]=(s*B-i*I-r*D)*G,t[2]=(y*g-h*S+f*A)*G,t[3]=(u*S-m*g-p*A)*G,t[4]=(l*C-a*I-c*N)*G,t[5]=(e*I-s*C+r*N)*G,t[6]=(h*T-x*g-f*E)*G,t[7]=(d*g-u*T+p*E)*G,t[8]=(a*B-o*C+c*b)*G,t[9]=(i*C-e*B-r*b)*G,t[10]=(x*S-y*T+f*M)*G,t[11]=(m*T-d*S-p*M)*G,t[12]=(o*N-a*D-l*b)*G,t[13]=(e*D-i*N+s*b)*G,t[14]=(y*E-x*A-h*M)*G,t[15]=(d*A-m*E+u*M)*G,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,d=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+i,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,d=a+a,m=o+o,u=r*c,p=r*d,x=r*m,y=a*d,h=a*m,f=o*m,M=l*c,E=l*d,T=l*m,A=i.x,S=i.y,g=i.z;return s[0]=(1-(y+f))*A,s[1]=(p+T)*A,s[2]=(x-E)*A,s[3]=0,s[4]=(p-T)*S,s[5]=(1-(u+f))*S,s[6]=(h+M)*S,s[7]=0,s[8]=(x+E)*g,s[9]=(h-M)*g,s[10]=(1-(u+y))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Ss.set(s[0],s[1],s[2]).length(),o=Ss.set(s[4],s[5],s[6]).length(),l=Ss.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ui.copy(this);let c=1/a,d=1/o,m=1/l;return Ui.elements[0]*=c,Ui.elements[1]*=c,Ui.elements[2]*=c,Ui.elements[4]*=d,Ui.elements[5]*=d,Ui.elements[6]*=d,Ui.elements[8]*=m,Ui.elements[9]*=m,Ui.elements[10]*=m,e.setFromRotationMatrix(Ui),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Ei,l=!1){let c=this.elements,d=2*r/(e-t),m=2*r/(i-s),u=(e+t)/(e-t),p=(i+s)/(i-s),x,y;if(l)x=r/(a-r),y=a*r/(a-r);else if(o===Ei)x=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===dr)x=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=m,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Ei,l=!1){let c=this.elements,d=2/(e-t),m=2/(i-s),u=-(e+t)/(e-t),p=-(i+s)/(i-s),x,y;if(l)x=1/(a-r),y=a/(a-r);else if(o===Ei)x=-2/(a-r),y=-(a+r)/(a-r);else if(o===dr)x=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=m,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ss=new k,Ui=new Se,df=new k(0,0,0),ff=new k(1,1,1),bn=new k,ta=new k,ui=new k,Lh=new Se,Dh=new en,An=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],m=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-m,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Lh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Lh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dh.setFromEuler(this),this.setFromQuaternion(Dh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";var pr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},pf=0,Nh=new k,bs=new en,un=new Se,ea=new k,ar=new k,mf=new k,gf=new en,Uh=new k(1,0,0),Fh=new k(0,1,0),Oh=new k(0,0,1),Bh={type:"added"},xf={type:"removed"},ws={type:"childadded",child:null},Ll={type:"childremoved",child:null},Dl=!0,Nl=!0,nn=class n extends tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=Or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new k,e=new An,i=new en,s=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new zt}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=Dl,this.matrixWorldAutoUpdate=Nl,this.matrixWorldNeedsUpdate=!1,this.layers=new pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.multiply(bs),this}rotateOnWorldAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.premultiply(bs),this}rotateX(t){return this.rotateOnAxis(Uh,t)}rotateY(t){return this.rotateOnAxis(Fh,t)}rotateZ(t){return this.rotateOnAxis(Oh,t)}translateOnAxis(t,e){return Nh.copy(t).applyQuaternion(this.quaternion),this.position.add(Nh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Uh,t)}translateY(t){return this.translateOnAxis(Fh,t)}translateZ(t){return this.translateOnAxis(Oh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(un.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ea.copy(t):ea.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?un.lookAt(ar,ea,this.up):un.lookAt(ea,ar,this.up),this.quaternion.setFromRotationMatrix(un),s&&(un.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(un),this.quaternion.premultiply(bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ut("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bh),ws.child=t,this.dispatchEvent(ws),ws.child=null):Ut("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xf),Ll.child=t,this.dispatchEvent(Ll),Ll.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),un.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),un.multiply(t.parent.matrixWorld)),t.applyMatrix4(un),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bh),ws.child=t,this.dispatchEvent(ws),ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,t,mf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,gf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let m=l[c];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),d=a(t.images),m=a(t.shapes),u=a(t.skeletons),p=a(t.animations),x=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),m.length>0&&(i.shapes=m),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Nl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Nl=t}};nn.DEFAULT_UP=new k(0,1,0);var ki=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},vf={type:"move"},ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ki,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ki,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ki,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let h=e.getJointPose(y,i),f=this._getHandJoint(c,y);h!==null&&(f.matrix.fromArray(h.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=h.radius),f.visible=h!==null}let d=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],u=d.position.distanceTo(m.position),p=.02,x=.005;c.inputState.pinching&&u>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ki;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},Jn={h:0,s:0,l:0};function Ul(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ee=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Qt.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Qt.workingColorSpace){if(t=af(t,1),e=jt(e,0,1),i=jt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Ul(a,r,t+1/3),this.g=Ul(a,r,t),this.b=Ul(a,r,t-1/3)}return Qt.colorSpaceToWorking(this,s),this}setStyle(t,e=je){function i(r){r!==void 0&&parseFloat(r)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let i=Du[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gn(t.r),this.g=gn(t.g),this.b=gn(t.b),this}copyLinearToSRGB(t){return this.r=Us(t.r),this.g=Us(t.g),this.b=Us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return Qt.workingToColorSpace(Je.copy(this),t),Math.round(jt(Je.r*255,0,255))*65536+Math.round(jt(Je.g*255,0,255))*256+Math.round(jt(Je.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.workingToColorSpace(Je.copy(this),e);let i=Je.r,s=Je.g,r=Je.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let m=a-o;switch(c=d<=.5?m/(a+o):m/(2-a-o),a){case i:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-i)/m+2;break;case r:l=(i-s)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=Qt.workingColorSpace){return Qt.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=je){Qt.workingToColorSpace(Je.copy(this),t);let e=Je.r,i=Je.g,s=Je.b;return t!==je?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Fi),this.setHSL(Fi.h+t,Fi.s+e,Fi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Fi),t.getHSL(Jn),Fi.s===0&&(Fi.h=Jn.h),Jn.s===0&&(Jn.h=Fi.h);let i=Al(Fi.h,Jn.h,e),s=Al(Fi.s,Jn.s,e),r=Al(Fi.l,Jn.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Je=new ee;ee.NAMES=Du;var is=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Oi=new k,dn=new k,Fl=new k,fn=new k,Ts=new k,Es=new k,zh=new k,Ol=new k,Bl=new k,zl=new k,kl=new ie,Vl=new ie,Gl=new ie,mr=class n{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Oi.subVectors(t,e),s.cross(Oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Oi.subVectors(s,e),dn.subVectors(i,e),Fl.subVectors(t,e);let a=Oi.dot(Oi),o=Oi.dot(dn),l=Oi.dot(Fl),c=dn.dot(dn),d=dn.dot(Fl),m=a*c-o*o;if(m===0)return r.set(0,0,0),null;let u=1/m,p=(c*l-o*d)*u,x=(a*d-o*l)*u;return r.set(1-p-x,x,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,fn)===null?!1:fn.x>=0&&fn.y>=0&&fn.x+fn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fn.x),l.addScaledVector(a,fn.y),l.addScaledVector(o,fn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return kl.setScalar(0),Vl.setScalar(0),Gl.setScalar(0),kl.fromBufferAttribute(t,e),Vl.fromBufferAttribute(t,i),Gl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(kl,r.x),a.addScaledVector(Vl,r.y),a.addScaledVector(Gl,r.z),a}static isFrontFacing(t,e,i,s){return Oi.subVectors(i,e),dn.subVectors(t,e),Oi.cross(dn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Oi.subVectors(this.c,this.b),dn.subVectors(this.a,this.b),Oi.cross(dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Ts.subVectors(s,i),Es.subVectors(r,i),Ol.subVectors(t,i);let l=Ts.dot(Ol),c=Es.dot(Ol);if(l<=0&&c<=0)return e.copy(i);Bl.subVectors(t,s);let d=Ts.dot(Bl),m=Es.dot(Bl);if(d>=0&&m<=d)return e.copy(s);let u=l*m-d*c;if(u<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),e.copy(i).addScaledVector(Ts,a);zl.subVectors(t,r);let p=Ts.dot(zl),x=Es.dot(zl);if(x>=0&&p<=x)return e.copy(r);let y=p*c-l*x;if(y<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(i).addScaledVector(Es,o);let h=d*x-p*m;if(h<=0&&m-d>=0&&p-x>=0)return zh.subVectors(r,s),o=(m-d)/(m-d+(p-x)),e.copy(s).addScaledVector(zh,o);let f=1/(h+y+u);return a=y*f,o=u*f,e.copy(i).addScaledVector(Ts,a).addScaledVector(Es,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Rn=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Bi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Bi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Bi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Bi):Bi.fromBufferAttribute(r,a),Bi.applyMatrix4(t.matrixWorld),this.expandByPoint(Bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ia.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ia.copy(i.boundingBox)),ia.applyMatrix4(t.matrixWorld),this.union(ia)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Bi),Bi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(or),na.subVectors(this.max,or),As.subVectors(t.a,or),Rs.subVectors(t.b,or),Cs.subVectors(t.c,or),!Hl(_f,As,Rs,Cs,na)))return!1;wn.subVectors(Rs,As),Tn.subVectors(Cs,Rs),Kn.subVectors(As,Cs);let e=[0,-wn.z,wn.y,0,-Tn.z,Tn.y,0,-Kn.z,Kn.y,wn.z,0,-wn.x,Tn.z,0,-Tn.x,Kn.z,0,-Kn.x,-wn.y,wn.x,0,-Tn.y,Tn.x,0,-Kn.y,Kn.x,0];return Hl(e,As,Rs,Cs,na)?(sa.crossVectors(wn,Tn),e=[sa.x,sa.y,sa.z],Hl(e,As,Rs,Cs,na)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},pn=[new k,new k,new k,new k,new k,new k,new k,new k],Bi=new k,ia=new Rn,As=new k,Rs=new k,Cs=new k,wn=new k,Tn=new k,Kn=new k,or=new k,na=new k,sa=new k,Qn=new k,_f=[1,0,0,0,1,0,0,0,1];function Hl(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Qn.fromArray(n,r);let o=s.x*Math.abs(Qn.x)+s.y*Math.abs(Qn.y)+s.z*Math.abs(Qn.z),l=t.dot(Qn),c=e.dot(Qn),d=i.dot(Qn);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var Le=new k,ra=new Wt,yf=0,fi=class extends tn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ru,this.updateRanges=[],this.gpuType=Ci,this.version=0,this._normalizationScale=t!==void 0?Cc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ra.fromBufferAttribute(this,e),ra.applyMatrix3(t),this.setXY(e,ra.x,ra.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):of(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):lf(t,this.array)}};var gr=class extends fi{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var xr=class extends fi{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Xe=class extends fi{constructor(t,e,i){super(new Float32Array(t),e,i)}},Mf=new Rn,lr=new k,Wl=new k,Cn=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Mf.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;lr.subVectors(t,this.center);let e=lr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(lr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(lr.copy(t.center).add(Wl)),this.expandByPoint(lr.copy(t.center).sub(Wl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Sf=0,Ti=new Se,ql=new nn,Ps=new k,di=new Rn,cr=new Rn,Zi=new k,aa=new k,oa=new k,oi=class n extends tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=Or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(nf(t)?xr:gr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ti.makeRotationFromQuaternion(t),this.applyMatrix4(Ti),this}rotateX(t){return Ti.makeRotationX(t),this.applyMatrix4(Ti),this}rotateY(t){return Ti.makeRotationY(t),this.applyMatrix4(Ti),this}rotateZ(t){return Ti.makeRotationZ(t),this.applyMatrix4(Ti),this}translate(t,e,i){return Ti.makeTranslation(t,e,i),this.applyMatrix4(Ti),this}scale(t,e,i){return Ti.makeScale(t,e,i),this.applyMatrix4(Ti),this}lookAt(t){return ql.lookAt(t),ql.updateMatrix(),this.applyMatrix4(ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xe(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];di.setFromBufferAttribute(r),this.morphTargetsRelative?(aa.addVectors(this.boundingBox.min,di.min),oa.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(aa),this.boundingBox.expandByPoint(oa)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(di.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];cr.setFromBufferAttribute(o),this.morphTargetsRelative?(aa.addVectors(di.min,cr.min),oa.addVectors(di.max,cr.max),di.expandByPoint(aa),di.expandByPoint(oa)):(di.expandByPoint(cr.min),di.expandByPoint(cr.max))}di.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Zi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Zi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Zi.fromBufferAttribute(o,c),l&&(Ps.fromBufferAttribute(t,c),Zi.add(Ps)),s=Math.max(s,i.distanceToSquared(Zi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new fi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let N=0;N<i.count;N++)o[N]=new k,l[N]=new k;let d=new k,m=new k,u=new k,p=new Wt,x=new Wt,y=new Wt,h=new k,f=new k;function M(N,C,D){c[N]=c[C]=c[D]=1,d.fromBufferAttribute(i,N),m.fromBufferAttribute(i,C),u.fromBufferAttribute(i,D),p.fromBufferAttribute(r,N),x.fromBufferAttribute(r,C),y.fromBufferAttribute(r,D),m.sub(d),u.sub(d),x.sub(p),y.sub(p);let B=1/(x.x*y.y-y.x*x.y);isFinite(B)&&(h.copy(m).multiplyScalar(y.y).addScaledVector(u,-x.y).multiplyScalar(B),f.copy(u).multiplyScalar(x.x).addScaledVector(m,-y.x).multiplyScalar(B),o[N].add(h),o[C].add(h),o[D].add(h),l[N].add(f),l[C].add(f),l[D].add(f))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let N=0,C=E.length;N<C;++N){let D=E[N],B=D.start,I=D.count;for(let U=B,G=Math.min(t.count,B+I);U<G;U+=3)M(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let T=new k,A=new k,S=new k,g=new k;function b(N){S.fromBufferAttribute(s,N),g.copy(S);let C=o[N];T.copy(C),T.sub(S.multiplyScalar(S.dot(C))).normalize(),T.lengthSq()===0&&(Math.abs(g.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(g,T).normalize()),A.crossVectors(g,C);let B=A.dot(l[N])<0?-1:1;a.setXYZW(N,T.x,T.y,T.z,B)}for(let N=0,C=i.count;N<C;++N)c[N]&&b(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new fi(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,d=new k,m=new k;if(t)for(let u=0,p=t.count;u<p;u+=3){let x=t.getX(u+0),y=t.getX(u+1),h=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,h),d.subVectors(a,r),m.subVectors(s,r),d.cross(m),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,h),o.add(d),l.add(d),c.add(d),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(h,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),d.subVectors(a,r),m.subVectors(s,r),d.cross(m),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Zi.fromBufferAttribute(t,e),Zi.normalize(),t.setXYZ(e,Zi.x,Zi.y,Zi.z)}toNonIndexed(){function t(o,l){let c=o.array,d=o.itemSize,m=o.normalized,u=new c.constructor(l.length*d),p=0,x=0;for(let y=0,h=l.length;y<h;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*d;for(let f=0;f<d;f++)u[x++]=c[p++]}return new fi(u,d,m)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let d=0,m=c.length;d<m;d++){let u=c[d],p=t(u,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let m=0,u=c.length;m<u;m++){let p=c[m];d.push(p.toJSON(t.data))}d.length>0&&(s[l]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(e))}let r=t.morphAttributes;for(let c in r){let d=[],m=r[c];for(let u=0,p=m.length;u<p;u++)d.push(m[u].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,d=a.length;c<d;c++){let m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Xl=new k,bf=new k,wf=new zt,zi=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Xl.subVectors(i,e).cross(bf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Xl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||wf.getNormalMatrix(t),s=this.coplanarPoint(Xl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Tf=0,ns=class extends tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=Or(),this.name="",this.type="Material",this.blending=Ys,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rc,this.blendDst=Ar,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Su,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ea,this.stencilZFail=Ea,this.stencilZPass=Ea,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ee().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new zi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Wt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var mn=new k,Yl=new k,la=new k,ca=new k,Ga=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,mn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=mn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(mn.copy(this.origin).addScaledVector(this.direction,e),mn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Yl.copy(t).add(e).multiplyScalar(.5),la.copy(e).sub(t).normalize(),ca.copy(this.origin).sub(Yl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(la),o=ca.dot(this.direction),l=-ca.dot(la),c=ca.lengthSq(),d=Math.abs(1-a*a),m,u,p,x;if(d>0)if(m=a*l-o,u=a*o-l,x=r*d,m>=0)if(u>=-x)if(u<=x){let y=1/d;m*=y,u*=y,p=m*(m+a*u+2*o)+u*(a*m+u+2*l)+c}else u=r,m=Math.max(0,-(a*u+o)),p=-m*m+u*(u+2*l)+c;else u=-r,m=Math.max(0,-(a*u+o)),p=-m*m+u*(u+2*l)+c;else u<=-x?(m=Math.max(0,-(-a*r+o)),u=m>0?-r:Math.min(Math.max(-r,-l),r),p=-m*m+u*(u+2*l)+c):u<=x?(m=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(m=Math.max(0,-(a*r+o)),u=m>0?r:Math.min(Math.max(-r,-l),r),p=-m*m+u*(u+2*l)+c);else u=a>0?-r:r,m=Math.max(0,-(a*u+o)),p=-m*m+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Yl).addScaledVector(la,u),p}intersectSphere(t,e){if(t.radius<0)return null;mn.subVectors(t.center,this.origin);let i=mn.dot(this.direction),s=mn.dot(mn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,d=1/this.direction.y,m=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),d>=0?(r=(t.min.y-u.y)*d,a=(t.max.y-u.y)*d):(r=(t.max.y-u.y)*d,a=(t.min.y-u.y)*d),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(t.min.z-u.z)*m,l=(t.max.z-u.z)*m):(o=(t.max.z-u.z)*m,l=(t.min.z-u.z)*m),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,mn)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,m=t.x-a.x,u=t.y-a.y,p=t.z-a.z,x=e.x-a.x,y=e.y-a.y,h=e.z-a.z,f=i.x-a.x,M=i.y-a.y,E=i.z-a.z,T=Math.abs(l),A=Math.abs(c),S=Math.abs(d),g,b,N,C,D,B,I,U,G,$,V,Z;if(T>=A&&T>=S?(N=l,B=m,G=x,Z=f,l>=0?(g=c,b=d,C=u,D=p,I=y,U=h,$=M,V=E):(g=d,b=c,C=p,D=u,I=h,U=y,$=E,V=M)):A>=S?(N=c,B=u,G=y,Z=M,c>=0?(g=d,b=l,C=p,D=m,I=h,U=x,$=E,V=f):(g=l,b=d,C=m,D=p,I=x,U=h,$=f,V=E)):(N=d,B=p,G=h,Z=E,d>=0?(g=l,b=c,C=m,D=u,I=x,U=y,$=f,V=M):(g=c,b=l,C=u,D=m,I=y,U=x,$=M,V=f)),N===0)return null;let W=g/N,Q=b/N,dt=1/N,_t=C-W*B,Zt=D-Q*B,J=I-W*G,gt=U-Q*G,St=$-W*Z,Pt=V-Q*Z,xt=St*gt-Pt*J,Gt=_t*Pt-Zt*St,Pe=J*Zt-gt*_t;if(s){if(xt<0||Gt<0||Pe<0)return null}else if((xt<0||Gt<0||Pe<0)&&(xt>0||Gt>0||Pe>0))return null;let Lt=xt+Gt+Pe;if(Lt===0)return null;let oe=dt*(xt*B+Gt*G+Pe*Z);return(Lt>0?oe<0:oe>0)?null:this.at(oe/Lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ha=class extends ns{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},kh=new Se,jn=new Ga,ha=new Cn,Vh=new k,ua=new k,da=new k,fa=new k,Gh=new k,Hh=new k,Wh=new k,pa=new Wt,ma=new Wt,ga=new Wt,$l=new ie,xa=new ie,qh=new k,va=new k,xe=class extends nn{constructor(t=new oi,e=new Ha){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){xa.setScalar(0);for(let c=0,d=a.length;c<d;c++){let m=l[c];m!==0&&($l.fromBufferAttribute(a[c],e),o?xa.addScaledVector($l,m):xa.addScaledVector($l.sub(i),m))}i.add(xa)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ha.copy(i.boundingSphere),ha.applyMatrix4(r),jn.copy(t.ray).recast(t.near),!(ha.containsPoint(jn.origin)===!1&&(jn.intersectSphere(ha,Vh)===null||jn.origin.distanceToSquared(Vh)>(t.far-t.near)**2))&&(kh.copy(r).invert(),jn.copy(t.ray).applyMatrix4(kh),!(i.boundingBox!==null&&jn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,jn)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,m=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,y=u.length;x<y;x++){let h=u[x],f=a[h.materialIndex],M=Math.max(h.start,p.start),E=Math.min(o.count,Math.min(h.start+h.count,p.start+p.count));for(let T=M,A=E;T<A;T+=3){let S=o.getX(T),g=o.getX(T+1),b=o.getX(T+2);s=_a(this,f,t,i,c,d,m,S,g,b),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=h.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let h=x,f=y;h<f;h+=3){let M=o.getX(h),E=o.getX(h+1),T=o.getX(h+2);s=_a(this,a,t,i,c,d,m,M,E,T),s&&(s.faceIndex=Math.floor(h/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,y=u.length;x<y;x++){let h=u[x],f=a[h.materialIndex],M=Math.max(h.start,p.start),E=Math.min(l.count,Math.min(h.start+h.count,p.start+p.count));for(let T=M,A=E;T<A;T+=3){let S=T,g=T+1,b=T+2;s=_a(this,f,t,i,c,d,m,S,g,b),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=h.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let h=x,f=y;h<f;h+=3){let M=h,E=h+1,T=h+2;s=_a(this,a,t,i,c,d,m,M,E,T),s&&(s.faceIndex=Math.floor(h/3),e.push(s))}}}};function Ef(n,t,e,i,s,r,a,o){let l;if(t.side===ii?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Ai,o),l===null)return null;va.copy(o),va.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(va);return c<e.near||c>e.far?null:{distance:c,point:va.clone(),object:n}}function _a(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,ua),n.getVertexAttribute("position",l,da),n.getVertexAttribute("position",c,fa);let d=Ef(n,t,e,i,ua,da,fa,qh);if(d){let m=new k;mr.getBarycoord(qh,ua,da,fa,m),s&&(n.getVertexAttribute("uv",o,pa),n.getVertexAttribute("uv",l,ma),n.getVertexAttribute("uv",c,ga),d.uv=new Wt().addScaledVector(pa,m.x).addScaledVector(ma,m.y).addScaledVector(ga,m.z)),r&&(n.getVertexAttribute("uv1",o,pa),n.getVertexAttribute("uv1",l,ma),n.getVertexAttribute("uv1",c,ga),d.uv1=new Wt().addScaledVector(pa,m.x).addScaledVector(ma,m.y).addScaledVector(ga,m.z)),a&&(n.getVertexAttribute("normal",o,Gh),n.getVertexAttribute("normal",l,Hh),n.getVertexAttribute("normal",c,Wh),d.normal=new k().addScaledVector(Gh,m.x).addScaledVector(Hh,m.y).addScaledVector(Wh,m.z),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new k,materialIndex:0};mr.getNormal(ua,da,fa,u.normal),d.face=u,d.barycoord=m}return d}var Wa=class extends ei{constructor(t=null,e=1,i=1,s,r,a,o,l,c=we,d=we,m,u){super(null,a,o,l,c,d,s,r,m,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vs=class extends fi{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var ts=new Cn,Af=new Wt(.5,.5),ya=new k,ss=class{constructor(t=new zi,e=new zi,i=new zi,s=new zi,r=new zi,a=new zi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ei,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],m=r[5],u=r[6],p=r[7],x=r[8],y=r[9],h=r[10],f=r[11],M=r[12],E=r[13],T=r[14],A=r[15];if(s[0].setComponents(c-a,p-d,f-x,A-M).normalize(),s[1].setComponents(c+a,p+d,f+x,A+M).normalize(),s[2].setComponents(c+o,p+m,f+y,A+E).normalize(),s[3].setComponents(c-o,p-m,f-y,A-E).normalize(),i)s[4].setComponents(l,u,h,T).normalize(),s[5].setComponents(c-l,p-u,f-h,A-T).normalize();else if(s[4].setComponents(c-l,p-u,f-h,A-T).normalize(),e===Ei)s[5].setComponents(c+l,p+u,f+h,A+T).normalize();else if(e===dr)s[5].setComponents(l,u,h,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(t){ts.center.set(0,0,0);let e=Af.distanceTo(t.center);return ts.radius=.7071067811865476+e,ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ya.x=s.normal.x>0?t.max.x:t.min.x,ya.y=s.normal.y>0?t.max.y:t.min.y,ya.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ya)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xh=new Se,qa=class n{constructor(){this.coordinateSystem=Ei,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Xh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ss),i[s].setFromProjectionMatrix(Xh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ss),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var vr=class extends ei{constructor(t=[],e=xn,i,s,r,a,o,l,c,d){super(t,e,i,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Vi=class extends ei{constructor(t,e,i=Hi,s,r,a,o=we,l=we,c,d=ji,m=1){if(d!==ji&&d!==sn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:m};super(u,s,r,a,o,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new zs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},_r=class extends Vi{constructor(t,e=Hi,i=xn,s,r,a=we,o=we,l,c=ji){let d={width:t,height:t,depth:1},m=[d,d,d,d,d,d];super(t,t,e,i,s,r,a,o,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},yr=class extends ei{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Gs=class n extends oi{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],d=[],m=[],u=0,p=0;x("z","y","x",-1,-1,i,e,t,a,r,0),x("z","y","x",1,-1,i,e,-t,a,r,1),x("x","z","y",1,1,t,i,e,s,a,2),x("x","z","y",1,-1,t,i,-e,s,a,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(d,3)),this.setAttribute("uv",new Xe(m,2));function x(y,h,f,M,E,T,A,S,g,b,N){let C=T/g,D=A/b,B=T/2,I=A/2,U=S/2,G=g+1,$=b+1,V=0,Z=0,W=new k;for(let Q=0;Q<$;Q++){let dt=Q*D-I;for(let _t=0;_t<G;_t++){let Zt=_t*C-B;W[y]=Zt*M,W[h]=dt*E,W[f]=U,c.push(W.x,W.y,W.z),W[y]=0,W[h]=0,W[f]=S>0?1:-1,d.push(W.x,W.y,W.z),m.push(_t/g),m.push(1-Q/b),V+=1}}for(let Q=0;Q<b;Q++)for(let dt=0;dt<g;dt++){let _t=u+dt+G*Q,Zt=u+dt+G*(Q+1),J=u+(dt+1)+G*(Q+1),gt=u+(dt+1)+G*Q;l.push(_t,Zt,gt),l.push(Zt,J,gt),Z+=6}o.addGroup(p,Z,N),p+=Z,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Gi=class n extends oi{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,d=l+1,m=t/o,u=e/l,p=[],x=[],y=[],h=[];for(let f=0;f<d;f++){let M=f*u-a;for(let E=0;E<c;E++){let T=E*m-r;x.push(T,-M,0),y.push(0,0,1),h.push(E/o),h.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<o;M++){let E=M+c*f,T=M+c*(f+1),A=M+1+c*(f+1),S=M+1+c*f;p.push(E,T,S),p.push(T,A,S)}this.setIndex(p),this.setAttribute("position",new Xe(x,3)),this.setAttribute("normal",new Xe(y,3)),this.setAttribute("uv",new Xe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Mr=class n extends oi{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,d=[],m=new k,u=new k,p=[],x=[],y=[],h=[];for(let f=0;f<=i;f++){let M=[],E=f/i,T=a+E*o,A=t*Math.cos(T),S=Math.sqrt(t*t-A*A),g=0;f===0&&a===0?g=.5/e:f===i&&l===Math.PI&&(g=-.5/e);for(let b=0;b<=e;b++){let N=b/e,C=s+N*r;m.x=-S*Math.cos(C),m.y=A,m.z=S*Math.sin(C),x.push(m.x,m.y,m.z),u.copy(m).normalize(),y.push(u.x,u.y,u.z),h.push(N+g,1-E),M.push(c++)}d.push(M)}for(let f=0;f<i;f++)for(let M=0;M<e;M++){let E=d[f][M+1],T=d[f][M],A=d[f+1][M],S=d[f+1][M+1];(f!==0||a>0)&&p.push(E,T,S),(f!==i-1||l<Math.PI)&&p.push(T,A,S)}this.setIndex(p),this.setAttribute("position",new Xe(x,3)),this.setAttribute("normal",new Xe(y,3)),this.setAttribute("uv",new Xe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function cs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Yh(s))s.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Yh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Ke(n){let t={};for(let e=0;e<n.length;e++){let i=cs(n[e]);for(let s in i)t[s]=i[s]}return t}function Yh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Rf(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Pc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var Nu={clone:cs,merge:Ke},Cf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,be=class extends ns{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cf,this.fragmentShader=Pf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cs(t.uniforms),this.uniformsGroups=Rf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new ee().setHex(s.value);break;case"v2":this.uniforms[i].value=new Wt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new k().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ie().fromArray(s.value);break;case"m3":this.uniforms[i].value=new zt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Se().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Xa=class extends be{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ya=class extends ns{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},$a=class extends ns{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Is(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ma(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Pn=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Za=class extends Pn{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jl,endingEnd:Jl}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kl:r=t,o=2*e-i;break;case Ql:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Kl:a=t,l=2*i-e;break;case Ql:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,d=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=this._offsetPrev,m=this._offsetNext,u=this._weightPrev,p=this._weightNext,x=(i-e)/(s-e),y=x*x,h=y*x,f=-u*h+2*u*y-u*x,M=(1+u)*h+(-1.5-2*u)*y+(-.5+u)*x+1,E=(-1-p)*h+(1.5+p)*y+.5*x,T=p*h-p*y;for(let A=0;A!==o;++A)r[A]=f*a[d+A]+M*a[c+A]+E*a[l+A]+T*a[m+A];return r}},Ja=class extends Pn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=(i-e)/(s-e),m=1-d;for(let u=0;u!==o;++u)r[u]=a[c+u]*m+a[l+u]*d;return r}},Ka=class extends Pn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Qa=class extends Pn{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=this.inTangents,m=this.outTangents;if(!d||!m){let x=(i-e)/(s-e),y=1-x;for(let h=0;h!==o;++h)r[h]=a[c+h]*y+a[l+h]*x;return r}let u=o*2,p=t-1;for(let x=0;x!==o;++x){let y=a[c+x],h=a[l+x],f=p*u+x*2,M=m[f],E=m[f+1],T=t*u+x*2,A=d[T],S=d[T+1],g=Lf(i,e,M,A,s);r[x]=Uu(g,y,E,S,h)}return r}};function Uu(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function If(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Lf(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Uu(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=If(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var pi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Is(e,this.TimeBufferType),this.values=Is(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Is(t.times,Array),values:Is(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Ma(t.settings)&&(i.settings={inTangents:Is(t.settings.inTangents,Array),outTangents:Is(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Qa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case hr:e=this.InterpolantFactoryMethodDiscrete;break;case Oa:e=this.InterpolantFactoryMethodLinear;break;case Ta:e=this.InterpolantFactoryMethodSmooth;break;case Zl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Bt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hr;case this.InterpolantFactoryMethodLinear:return Oa;case this.InterpolantFactoryMethodSmooth:return Ta;case this.InterpolantFactoryMethodBezier:return Zl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Ma(this.settings)&&($h(this.settings.inTangents,t),$h(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Ma(this.settings)&&(Zh(this.settings.inTangents,t),Zh(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ut("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ut("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ut("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ut("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&rf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ut("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ta,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],d=t[o+1];if(c!==d&&(o!==1||c!==t[0]))if(s)l=!0;else{let m=o*i,u=m-i,p=m+i;for(let x=0;x!==i;++x){let y=e[m+x];if(y!==e[u+x]||y!==e[p+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let m=o*i,u=a*i;for(let p=0;p!==i;++p)e[u+p]=e[m+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ma(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function $h(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Zh(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}pi.prototype.ValueTypeName="";pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=Oa;var In=class extends pi{constructor(t,e,i){super(t,e,i)}};In.prototype.ValueTypeName="bool";In.prototype.ValueBufferType=Array;In.prototype.DefaultInterpolation=hr;In.prototype.InterpolantFactoryMethodLinear=void 0;In.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends pi{constructor(t,e,i,s){super(t,e,i,s)}};ja.prototype.ValueTypeName="color";var to=class extends pi{constructor(t,e,i,s){super(t,e,i,s)}};to.prototype.ValueTypeName="number";var eo=class extends Pn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let d=c+o;c!==d;c+=4)en.slerpFlat(r,0,a,c-o,a,c,l);return r}},Sr=class extends pi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new eo(this.times,this.values,this.getValueSize(),t)}};Sr.prototype.ValueTypeName="quaternion";Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ln=class extends pi{constructor(t,e,i){super(t,e,i)}};Ln.prototype.ValueTypeName="string";Ln.prototype.ValueBufferType=Array;Ln.prototype.DefaultInterpolation=hr;Ln.prototype.InterpolantFactoryMethodLinear=void 0;Ln.prototype.InterpolantFactoryMethodSmooth=void 0;var io=class extends pi{constructor(t,e,i,s){super(t,e,i,s)}};io.prototype.ValueTypeName="vector";var Aa={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(Jh(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!Jh(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Jh(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var no=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,m){return c.push(d,m),this},this.removeHandler=function(d){let m=c.indexOf(d);return m!==-1&&c.splice(m,2),this},this.getHandler=function(d){for(let m=0,u=c.length;m<u;m+=2){let p=c[m],x=c[m+1];if(p.global&&(p.lastIndex=0),p.test(d))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fu=new no,Hs=class{constructor(t){this.manager=t!==void 0?t:Fu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Hs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ls=new WeakMap,so=class extends Hs{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Aa.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let m=Ls.get(a);m===void 0&&(m=[],Ls.set(a,m)),m.push({onLoad:e,onError:s})}return a}let o=Os("img");function l(){d(),e&&e(this);let m=Ls.get(this)||[];for(let u=0;u<m.length;u++){let p=m[u];p.onLoad&&p.onLoad(this)}Ls.delete(this),r.manager.itemEnd(t)}function c(m){d(),s&&s(m),Aa.remove(`image:${t}`);let u=Ls.get(this)||[];for(let p=0;p<u.length;p++){let x=u[p];x.onError&&x.onError(m)}Ls.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Aa.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var br=class extends Hs{constructor(t){super(t)}load(t,e,i,s){let r=new ei,a=new so(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}};var Sa=new k,ba=new en,Ji=new k,wr=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Sa,ba,Ji),Ji.x===1&&Ji.y===1&&Ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,ba,Ji.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Sa,ba,Ji),Ji.x===1&&Ji.y===1&&Ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,ba,Ji.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},En=new k,Kh=new Wt,Qh=new Wt,ti=class extends wr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ba*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(El*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ba*2*Math.atan(Math.tan(El*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){En.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(En.x,En.y).multiplyScalar(-t/En.z),En.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(En.x,En.y).multiplyScalar(-t/En.z)}getViewSize(t,e){return this.getViewBounds(t,Kh,Qh),e.subVectors(Qh,Kh)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(El*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Dn=class extends wr{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Ws=class extends oi{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ds=-90,Ns=1,qs=class extends nn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ti(Ds,Ns,t,e);s.layers=this.layers,this.add(s);let r=new ti(Ds,Ns,t,e);r.layers=this.layers,this.add(r);let a=new ti(Ds,Ns,t,e);a.layers=this.layers,this.add(a);let o=new ti(Ds,Ns,t,e);o.layers=this.layers,this.add(o);let l=new ti(Ds,Ns,t,e);l.layers=this.layers,this.add(l);let c=new ti(Ds,Ns,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===dr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,d]=this.children,m=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let h=!1;t.isWebGLRenderer===!0?h=t.state.buffers.depth.getReversed():h=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(m,u,p),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},ro=class extends ti{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ic="\\[\\]\\.:\\/",Df=new RegExp("["+Ic+"]","g"),Lc="[^"+Ic+"]",Nf="[^"+Ic.replace("\\.","")+"]",Uf=/((?:WC+[\/:])*)/.source.replace("WC",Lc),Ff=/(WCOD+)?/.source.replace("WCOD",Nf),Of=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lc),Bf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lc),zf=new RegExp("^"+Uf+Ff+Of+Bf+"$"),kf=["material","materials","bones","map"],wa=["__proto__","constructor","prototype"],jl=class{constructor(t,e,i){let s=i||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ge=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Df,"")}static parseTrackName(t){let e=zf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);kf.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(wa.includes(i)||wa.includes(e.objectIndex)||wa.includes(s)||wa.includes(r)){Ut("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===c){c=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ut("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ut("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=jl;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vv=new Float32Array(1);var tc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Dc(n,t,e,i){let s=Vf(i);switch(e){case yc:return n*t;case Sc:return n*t/s.components*s.byteLength;case fo:return n*t/s.components*s.byteLength;case Un:return n*t*2/s.components*s.byteLength;case po:return n*t*2/s.components*s.byteLength;case Mc:return n*t*3/s.components*s.byteLength;case Wi:return n*t*4/s.components*s.byteLength;case mo:return n*t*4/s.components*s.byteLength;case Pr:case Ir:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Lr:case Dr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xo:case _o:return Math.max(n,16)*Math.max(t,8)/4;case go:case vo:return Math.max(n,8)*Math.max(t,8)/2;case yo:case Mo:case bo:case wo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case So:case Nr:case To:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Eo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ao:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ro:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Co:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Po:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Io:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Lo:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Do:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case No:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Uo:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Fo:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Oo:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Bo:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case zo:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ko:case Vo:case Go:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ho:case Wo:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ur:case qo:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vf(n){switch(n){case mi:case gc:return{byteLength:1,components:1};case $s:case xc:case gi:return{byteLength:2,components:1};case ho:case uo:return{byteLength:2,components:4};case Hi:case co:case Ci:return{byteLength:4,components:1};case vc:case _c:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function sd(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Hf(n){let t=new WeakMap;function e(l,c){let d=l.array,m=l.usage,u=d.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,d,m),l.onUploadCallback();let x;if(d instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)x=n.HALF_FLOAT;else if(d instanceof Uint16Array)x=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=n.SHORT;else if(d instanceof Uint32Array)x=n.UNSIGNED_INT;else if(d instanceof Int32Array)x=n.INT;else if(d instanceof Int8Array)x=n.BYTE;else if(d instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:p,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,d){let m=c.array,u=c.updateRanges;if(n.bindBuffer(d,l),u.length===0)n.bufferSubData(d,0,m);else{u.sort(s);let p=0;for(let x=1;x<u.length;x++){let y=u[p],h=u[x];h.start<=y.start+y.count+1?y.count=Math.max(y.count,h.start+h.count-y.start):(++p,u[p]=h)}u.length=p+1;for(let x=0,y=u.length;x<y;x++){let h=u[x];n.bufferSubData(d,h.start*m.BYTES_PER_ELEMENT,m,h.start,h.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let m=t.get(l);(!m||m.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let d=t.get(l);if(d===void 0)t.set(l,e(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,l,c),d.version=l.version}}return{get:r,remove:a,update:o}}var Wf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qf=`#ifdef USE_ALPHAHASH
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
#endif`,Xf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$f=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jf=`#ifdef USE_AOMAP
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
#endif`,Kf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qf=`#ifdef USE_BATCHING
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
#endif`,jf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ep=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ip=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,np=`#ifdef USE_IRIDESCENCE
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
#endif`,sp=`#ifdef USE_BUMPMAP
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
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,fp=`#define PI 3.141592653589793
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
} // validated`,pp=`vec3 transformedNormal = objectNormal;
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
#endif`,mp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_p="gl_FragColor = linearToOutputTexel( gl_FragColor );",yp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bp=`#ifdef USE_ENVMAP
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
#endif`,wp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tp=`#ifdef USE_ENVMAP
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
#endif`,Ep=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ap=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pp=`#ifdef USE_GRADIENTMAP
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
}`,Ip=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Np=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Up=`#ifdef USE_ANISOTROPY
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
#endif`,Fp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kp=`PhysicalMaterial material;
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
#endif`,Vp=`uniform sampler2D dfgLUT;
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
}`,Gp=`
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
#endif`,Hp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Xp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$p=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jp=`#if defined( USE_POINTS_UV )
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
#endif`,tm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,em=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,im=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nm=`#if defined( USE_MORPHCOLORS )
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
#endif`,sm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rm=`#ifdef USE_MORPHTARGETS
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
#endif`,am=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dm=`#ifdef USE_NORMALMAP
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
#endif`,fm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_m=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Am=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rm=`float getShadowMask() {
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
}`,Cm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pm=`#ifdef USE_SKINNING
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
#endif`,Im=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lm=`#ifdef USE_SKINNING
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
#endif`,Dm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Um=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Om=`#ifdef USE_TRANSMISSION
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
#endif`,Bm=`#ifdef USE_TRANSMISSION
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wm=`uniform sampler2D t2D;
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xm=`uniform float backgroundBlurriness;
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
}`,Ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$m=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zm=`#include <common>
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
}`,Jm=`#if DEPTH_PACKING == 3200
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
}`,Km=`#define DISTANCE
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
}`,Qm=`#define DISTANCE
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
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`uniform float scale;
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
}`,ig=`uniform vec3 diffuse;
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
}`,ng=`#include <common>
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
}`,sg=`uniform vec3 diffuse;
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
}`,rg=`#define LAMBERT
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
}`,ag=`#define LAMBERT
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
}`,og=`#define MATCAP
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
}`,lg=`#define MATCAP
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
}`,cg=`#define NORMAL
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
}`,hg=`#define NORMAL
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
}`,ug=`#define PHONG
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
}`,dg=`#define PHONG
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
}`,fg=`#define STANDARD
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
}`,pg=`#define STANDARD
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
}`,mg=`#define TOON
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
}`,gg=`#define TOON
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
}`,xg=`uniform float size;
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
}`,vg=`uniform vec3 diffuse;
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
}`,_g=`#include <common>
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
}`,yg=`uniform vec3 color;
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
}`,Mg=`uniform float rotation;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:Wf,alphahash_pars_fragment:qf,alphamap_fragment:Xf,alphamap_pars_fragment:Yf,alphatest_fragment:$f,alphatest_pars_fragment:Zf,aomap_fragment:Jf,aomap_pars_fragment:Kf,batching_pars_vertex:Qf,batching_vertex:jf,begin_vertex:tp,beginnormal_vertex:ep,bsdfs:ip,iridescence_fragment:np,bumpmap_pars_fragment:sp,clipping_planes_fragment:rp,clipping_planes_pars_fragment:ap,clipping_planes_pars_vertex:op,clipping_planes_vertex:lp,color_fragment:cp,color_pars_fragment:hp,color_pars_vertex:up,color_vertex:dp,common:fp,defaultnormal_vertex:pp,displacementmap_pars_vertex:mp,displacementmap_vertex:gp,emissivemap_fragment:xp,emissivemap_pars_fragment:vp,colorspace_fragment:_p,colorspace_pars_fragment:yp,envmap_fragment:Mp,envmap_common_pars_fragment:Sp,envmap_pars_fragment:bp,envmap_pars_vertex:wp,envmap_physical_pars_fragment:Up,envmap_vertex:Tp,fog_vertex:Ep,fog_pars_vertex:Ap,fog_fragment:Rp,fog_pars_fragment:Cp,gradientmap_pars_fragment:Pp,lightmap_pars_fragment:Ip,lights_lambert_fragment:Lp,lights_lambert_pars_fragment:Dp,lights_pars_begin:Np,lights_toon_fragment:Fp,lights_toon_pars_fragment:Op,lights_phong_fragment:Bp,lights_phong_pars_fragment:zp,lights_physical_fragment:kp,lights_physical_pars_fragment:Vp,lights_fragment_begin:Gp,lights_fragment_maps:Hp,lights_fragment_end:Wp,lightprobes_pars_fragment:qp,logdepthbuf_fragment:Xp,logdepthbuf_pars_fragment:Yp,logdepthbuf_pars_vertex:$p,logdepthbuf_vertex:Zp,map_fragment:Jp,map_pars_fragment:Kp,map_particle_fragment:Qp,map_particle_pars_fragment:jp,metalnessmap_fragment:tm,metalnessmap_pars_fragment:em,morphinstance_vertex:im,morphcolor_vertex:nm,morphnormal_vertex:sm,morphtarget_pars_vertex:rm,morphtarget_vertex:am,normal_fragment_begin:om,normal_fragment_maps:lm,normal_pars_fragment:cm,normal_pars_vertex:hm,normal_vertex:um,normalmap_pars_fragment:dm,clearcoat_normal_fragment_begin:fm,clearcoat_normal_fragment_maps:pm,clearcoat_pars_fragment:mm,iridescence_pars_fragment:gm,opaque_fragment:xm,packing:vm,premultiplied_alpha_fragment:_m,project_vertex:ym,dithering_fragment:Mm,dithering_pars_fragment:Sm,roughnessmap_fragment:bm,roughnessmap_pars_fragment:wm,shadowmap_pars_fragment:Tm,shadowmap_pars_vertex:Em,shadowmap_vertex:Am,shadowmask_pars_fragment:Rm,skinbase_vertex:Cm,skinning_pars_vertex:Pm,skinning_vertex:Im,skinnormal_vertex:Lm,specularmap_fragment:Dm,specularmap_pars_fragment:Nm,tonemapping_fragment:Um,tonemapping_pars_fragment:Fm,transmission_fragment:Om,transmission_pars_fragment:Bm,uv_pars_fragment:zm,uv_pars_vertex:km,uv_vertex:Vm,worldpos_vertex:Gm,background_vert:Hm,background_frag:Wm,backgroundCube_vert:qm,backgroundCube_frag:Xm,cube_vert:Ym,cube_frag:$m,depth_vert:Zm,depth_frag:Jm,distance_vert:Km,distance_frag:Qm,equirect_vert:jm,equirect_frag:tg,linedashed_vert:eg,linedashed_frag:ig,meshbasic_vert:ng,meshbasic_frag:sg,meshlambert_vert:rg,meshlambert_frag:ag,meshmatcap_vert:og,meshmatcap_frag:lg,meshnormal_vert:cg,meshnormal_frag:hg,meshphong_vert:ug,meshphong_frag:dg,meshphysical_vert:fg,meshphysical_frag:pg,meshtoon_vert:mg,meshtoon_frag:gg,points_vert:xg,points_frag:vg,shadow_vert:_g,shadow_frag:yg,sprite_vert:Mg,sprite_frag:Sg},kr=class extends Be{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new vr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gs(5,5,5),r=new be({name:"CubemapFromEquirect",uniforms:cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ii,blending:rs});r.uniforms.tEquirect.value=e;let a=new xe(s,r),o=e.minFilter;return e.minFilter===os&&(e.minFilter=De),new qs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Zo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new qs(1,10,null),this._boxMesh=new xe(new Gs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===xn||t.mapping===Nn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bu(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ou(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ou(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Jo(n,t,e){return new kr(n,{minFilter:os,generateMipmaps:t,type:gi,colorSpace:es,depthBuffer:e})}function Js(n,t,e){return new be({name:n,uniforms:t,vertexShader:Xt.cube_vert,fragmentShader:e,side:ii,blending:rs,depthTest:!1,depthWrite:!1})}function Ou(n){return Js(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bu(n){return Js(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var bg=256,zu=256,wg=512,Fc=class{constructor(t){this._cubeMapGenerator=new Zo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Xo(6/r),16),bg),o=Math.min(2*a,zu),l=2/o,c=2/a,d=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Jo(a,!1,!1),i.texture.minFilter=De);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Tg());let u=this._blurMaterial.uniforms;return u.envMap.value=m.texture,u.falloff.value=-.5/(d*d),u.level.value=Math.log2(m.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===xn||t.mapping===Nn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Xo(s),zu),wg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Jo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Tg(){return Js("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var mt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},an={basic:{uniforms:Ke([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:Ke([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new ee(0)},envMapIntensity:{value:1}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:Ke([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:Ke([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:Ke([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new ee(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:Ke([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:Ke([mt.points,mt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:Ke([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:Ke([mt.common,mt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:Ke([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:Ke([mt.sprite,mt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distance:{uniforms:Ke([mt.common,mt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distance_vert,fragmentShader:Xt.distance_frag},shadow:{uniforms:Ke([mt.lights,mt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};an.physical={uniforms:Ke([an.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var Yo={r:0,b:0,g:0},Eg=new Se,rd=new zt;rd.set(-1,0,0,0,1,0,0,0,1);function Ag(n,t,e,i,s,r){let a=new ee(0),o=s===!0?0:1,l,c,d=null,m=0,u=null,p=new WeakMap,x=null;function y(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let g=S.mapping;(g===xn||g===Nn||g===Rr||g===Cr)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=h(A):S=t.get(S)}return S}function h(A){let S=A.background,g=p.get(A);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(A,g));let b=A.backgroundBlurriness;if(g.texture!==S||g.version!==S.pmremVersion||g.blurriness!==b){let N=S.image;if(!(N&&(S.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;x===null&&(x=new Fc(n)),g.renderTarget=x.fromTexture(S,b,g.renderTarget),g.texture!==S&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),S.addEventListener("dispose",g.onTextureDispose),g.texture=S),g.version=S.pmremVersion,g.blurriness=b}return g.renderTarget.texture}function f(A){let S=!1,g=y(A);g===null?E(a,o):g&&g.isColor&&(E(g,1),S=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(A,S){let g=y(S);g&&g.isCubeTexture?(c===void 0&&(c=new xe(new Gs(1,1,1),new be({name:"BackgroundCubeMaterial",uniforms:cs(an.backgroundCube.uniforms),vertexShader:an.backgroundCube.vertexShader,fragmentShader:an.backgroundCube.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,N,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Eg.makeRotationFromEuler(S.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(rd),c.material.toneMapped=Qt.getTransfer(g.colorSpace)!==re,(d!==g||m!==g.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,d=g,m=g.version,u=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new xe(new Gi(2,2),new be({name:"BackgroundMaterial",uniforms:cs(an.background.uniforms),vertexShader:an.background.vertexShader,fragmentShader:an.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Qt.getTransfer(g.colorSpace)!==re,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(d!==g||m!==g.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,d=g,m=g.version,u=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function E(A,S){A.getRGB(Yo,Pc(n)),e.buffers.color.setClear(Yo.r,Yo.g,Yo.b,S,r)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),o=S,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,E(a,o)},render:f,addToRenderList:M,dispose:T}}function Rg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(D,B,I,U,G){let $=!1,V=m(D,U,I,B);r!==V&&(r=V,c(r.object)),$=p(D,U,I,G),$&&x(D,U,I,G),G!==null&&t.update(G,n.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,T(D,B,I,U),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function d(D){return n.deleteVertexArray(D)}function m(D,B,I,U){let G=U.wireframe===!0,$=i[B.id];$===void 0&&($={},i[B.id]=$);let V=D.isInstancedMesh===!0?D.id:0,Z=$[V];Z===void 0&&(Z={},$[V]=Z);let W=Z[I.id];W===void 0&&(W={},Z[I.id]=W);let Q=W[G];return Q===void 0&&(Q=u(l()),W[G]=Q),Q}function u(D){let B=[],I=[],U=[];for(let G=0;G<e;G++)B[G]=0,I[G]=0,U[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:I,attributeDivisors:U,object:D,attributes:{},index:null}}function p(D,B,I,U){let G=r.attributes,$=B.attributes,V=0,Z=I.getAttributes();for(let W in Z)if(Z[W].location>=0){let dt=G[W],_t=$[W];if(_t===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(_t=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(_t=D.instanceColor)),dt===void 0||dt.attribute!==_t||_t&&dt.data!==_t.data)return!0;V++}return r.attributesNum!==V||r.index!==U}function x(D,B,I,U){let G={},$=B.attributes,V=0,Z=I.getAttributes();for(let W in Z)if(Z[W].location>=0){let dt=$[W];dt===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(dt=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(dt=D.instanceColor));let _t={};_t.attribute=dt,dt&&dt.data&&(_t.data=dt.data),G[W]=_t,V++}r.attributes=G,r.attributesNum=V,r.index=U}function y(){let D=r.newAttributes;for(let B=0,I=D.length;B<I;B++)D[B]=0}function h(D){f(D,0)}function f(D,B){let I=r.newAttributes,U=r.enabledAttributes,G=r.attributeDivisors;I[D]=1,U[D]===0&&(n.enableVertexAttribArray(D),U[D]=1),G[D]!==B&&(n.vertexAttribDivisor(D,B),G[D]=B)}function M(){let D=r.newAttributes,B=r.enabledAttributes;for(let I=0,U=B.length;I<U;I++)B[I]!==D[I]&&(n.disableVertexAttribArray(I),B[I]=0)}function E(D,B,I,U,G,$,V){V===!0?n.vertexAttribIPointer(D,B,I,G,$):n.vertexAttribPointer(D,B,I,U,G,$)}function T(D,B,I,U){y();let G=U.attributes,$=I.getAttributes(),V=B.defaultAttributeValues;for(let Z in $){let W=$[Z];if(W.location>=0){let Q=G[Z];if(Q===void 0&&(Z==="instanceMatrix"&&D.instanceMatrix&&(Q=D.instanceMatrix),Z==="instanceColor"&&D.instanceColor&&(Q=D.instanceColor)),Q!==void 0){let dt=Q.normalized,_t=Q.itemSize,Zt=t.get(Q);if(Zt===void 0)continue;let J=Zt.buffer,gt=Zt.type,St=Zt.bytesPerElement,Pt=gt===n.INT||gt===n.UNSIGNED_INT||Q.gpuType===co;if(Q.isInterleavedBufferAttribute){let xt=Q.data,Gt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,Pe=Q.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Lt=0;Lt<W.locationSize;Lt++)f(W.location+Lt,xt.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Lt=0;Lt<W.locationSize;Lt++)h(W.location+Lt);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Lt=0;Lt<W.locationSize;Lt++)E(W.location+Lt,_t/W.locationSize,gt,dt,Gt*St,(Pe+_t/W.locationSize*Lt)*St,Pt)}else{if(Q.isInstancedBufferAttribute){for(let xt=0;xt<W.locationSize;xt++)f(W.location+xt,Q.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let xt=0;xt<W.locationSize;xt++)h(W.location+xt);n.bindBuffer(n.ARRAY_BUFFER,J);for(let xt=0;xt<W.locationSize;xt++)E(W.location+xt,_t/W.locationSize,gt,dt,_t*St,_t/W.locationSize*xt*St,Pt)}}else if(V!==void 0){let dt=V[Z];if(dt!==void 0)switch(dt.length){case 2:n.vertexAttrib2fv(W.location,dt);break;case 3:n.vertexAttrib3fv(W.location,dt);break;case 4:n.vertexAttrib4fv(W.location,dt);break;default:n.vertexAttrib1fv(W.location,dt)}}}}M()}function A(){N();for(let D in i){let B=i[D];for(let I in B){let U=B[I];for(let G in U){let $=U[G];for(let V in $)d($[V].object),delete $[V];delete U[G]}}delete i[D]}}function S(D){if(i[D.id]===void 0)return;let B=i[D.id];for(let I in B){let U=B[I];for(let G in U){let $=U[G];for(let V in $)d($[V].object),delete $[V];delete U[G]}}delete i[D.id]}function g(D){for(let B in i){let I=i[B];for(let U in I){let G=I[U];if(G[D.id]===void 0)continue;let $=G[D.id];for(let V in $)d($[V].object),delete $[V];delete G[D.id]}}}function b(D){for(let B in i){let I=i[B],U=D.isInstancedMesh===!0?D.id:0,G=I[U];if(G!==void 0){for(let $ in G){let V=G[$];for(let Z in V)d(V[Z].object),delete V[Z];delete G[$]}delete I[U],Object.keys(I).length===0&&delete i[B]}}}function N(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:h,disableUnusedAttributes:M}}function Cg(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,d){d!==0&&(n.drawArraysInstanced(i,l,c,d),e.update(c,i,d))}function o(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let u=0;for(let p=0;p<d;p++)u+=c[p];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Pg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Wi&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let b=g===gi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==mi&&g!==Ci&&!b&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",d=l(c);d!==c&&(Bt("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),h=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:m,maxTextures:p,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:h,maxAttributes:f,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:T,maxSamples:A,samples:S}}function Ig(n){let t=this,e=null,i=0,s=!1,r=!1,a=new zi,o=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,u){let p=m.length!==0||u||i!==0||s;return s=u,i=m.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,u){e=d(m,u,0)},this.setState=function(m,u,p){let x=m.clippingPlanes,y=m.clipIntersection,h=m.clipShadows,f=n.get(m);if(!s||x===null||x.length===0||r&&!h)r?d(null):c();else{let M=r?0:i,E=M*4,T=f.clippingState||null;l.value=T,T=d(x,u,E,p);for(let A=0;A!==E;++A)T[A]=e[A];f.clippingState=T,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(m,u,p,x){let y=m!==null?m.length:0,h=null;if(y!==0){if(h=l.value,x!==!0||h===null){let f=p+y*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(h===null||h.length<f)&&(h=new Float32Array(f));for(let E=0,T=p;E!==y;++E,T+=4)a.copy(m[E]).applyMatrix4(M,o),a.normal.toArray(h,T),h[T+3]=a.constant}l.value=h,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,h}}var ku=256,Lg=3,Dg=20,ad=256,od=16,Ng=3,Ug=new k,Fg=new ee,Ko=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Zo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Ug}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,x=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(Fg));let h=new qs(i,s,d);return h.position.copy(o),h.update(l,t),l.autoClear=m,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=x,t.background=y,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ku,Xo(t))}_fromTexture(t,e){t.mapping===xn||t.mapping===Nn?this._setSize(t.image.length===0?ku:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Jo(t,!1,!1),i=Math.log2(t)-Lg;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Jo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Og(),this._integrationMaterial=Bg());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/od);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Ng)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(ad*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=zg());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Og(){return Js("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ad}u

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
	`)}function Bg(){return Js("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:od}},`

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
	`)}function zg(){return Js("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Dg}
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
	`)}function kg(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Rr||p===Cr)if(t.has(u)){let x=t.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let y=new kr(x.height);return y.fromEquirectangularTexture(n,u),t.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,x=p===Rr||p===Cr,y=p===xn||p===Nn;if(x||y){let h=e.get(u),f=h!==void 0?h.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return i===null&&(i=new Ko(n)),h=x?i.fromEquirectangular(u,h):i.fromCubemap(u,h),h.texture.pmremVersion=u.pmremVersion,e.set(u,h),h.texture;if(h!==void 0)return h.texture;{let M=u.image;return x&&M&&M.height>0||y&&M&&l(M)?(i===null&&(i=new Ko(n)),h=x?i.fromEquirectangular(u):i.fromCubemap(u),h.texture.pmremVersion=u.pmremVersion,e.set(u,h),u.addEventListener("dispose",d),h.texture):null}}}return u}function o(u,p){return p===Rr?u.mapping=xn:p===Cr&&(u.mapping=Nn),u}function l(u){let p=0,x=6;for(let y=0;y<x;y++)u[y]!==void 0&&p++;return p===x}function c(u){let p=u.target;p.removeEventListener("dispose",c);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function d(u){let p=u.target;p.removeEventListener("dispose",d);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function m(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:m}}function Vg(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Qi("WebGLRenderer: "+i+" extension not supported."),s}}}function Gg(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let h in x.attributes)t.remove(x.attributes[h]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let y=r.get(x);y&&(t.remove(y),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function d(x){let y=x.attributes;for(let h in y)t.update(y[h],n.ARRAY_BUFFER)}function m(x){let y=x.index,h=x.attributes.position,f=0;if(h===void 0)return;let M=y!==null?y.count:h.count-1,E=h.count>=65535?xr:gr,T=new E(Math.ceil(M/3)*6,1),A=T.array;if(y!==null){let g=y.array;f=y.version;for(let b=0,N=0;b<M;b+=3){let C=g[b+0],D=g[b+1],B=g[b+2];A[N++]=C,A[N++]=D,A[N++]=D,A[N++]=B,A[N++]=B,A[N++]=C}}else{f=h.version;for(let g=0,b=0;g<M;g+=3){let N=g+0,C=g+1,D=g+2;A[b++]=N,A[b++]=C,A[b++]=C,A[b++]=D,A[b++]=D,A[b++]=N}}T.version=f;let S=r.get(x);S&&t.remove(S),r.set(x,T)}function u(x){let y=r.get(x);if(y){let h=x.index;h!==null&&y.version<h.version&&m(x)}else m(x);return r.get(x)}function p(){for(let x in s){let y=s[x].deref();y!==void 0&&l(y)}}return{get:c,update:d,getWireframeAttribute:u,dispose:p}}function Hg(n,t,e){let i;function s(m){i=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,u){n.drawElements(i,u,r,m*a),e.update(u,i,1)}function c(m,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,m*a,p),e.update(u,i,p))}function d(m,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,m,0,p);let y=0;for(let h=0;h<p;h++)y+=u[h];e.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function Wg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Ut("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function qg(n,t,e){let i=new WeakMap,s=new ie;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=d!==void 0?d.length:0,u=i.get(o);if(u===void 0||u.count!==m){let N=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],E=0;p===!0&&(E=1),x===!0&&(E=2),y===!0&&(E=3);let T=o.attributes.position.count*E,A=1;T>t.maxTextureSize&&(A=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let S=new Float32Array(T*A*4*m),g=new fr(S,T,A,m);g.type=Ci,g.needsUpdate=!0;let b=E*4;for(let C=0;C<m;C++){let D=h[C],B=f[C],I=M[C],U=T*A*4*C;for(let G=0;G<D.count;G++){let $=G*b;p===!0&&(s.fromBufferAttribute(D,G),S[U+$+0]=s.x,S[U+$+1]=s.y,S[U+$+2]=s.z,S[U+$+3]=0),x===!0&&(s.fromBufferAttribute(B,G),S[U+$+4]=s.x,S[U+$+5]=s.y,S[U+$+6]=s.z,S[U+$+7]=0),y===!0&&(s.fromBufferAttribute(I,G),S[U+$+8]=s.x,S[U+$+9]=s.y,S[U+$+10]=s.z,S[U+$+11]=I.itemSize===4?s.w:1)}}u={count:m,texture:g,size:new Wt(T,A)},i.set(o,u),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Xg(n,t,e,i,s){let r=new WeakMap;function a(c){let d=s.render.frame,m=c.geometry,u=t.get(c,m);if(r.get(u)!==d&&(t.update(u),r.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==d&&(p.update(),r.set(p,d))}return u}function o(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:o}}var Yg={[oc]:"LINEAR_TONE_MAPPING",[lc]:"REINHARD_TONE_MAPPING",[cc]:"CINEON_TONE_MAPPING",[hc]:"ACES_FILMIC_TONE_MAPPING",[dc]:"AGX_TONE_MAPPING",[fc]:"NEUTRAL_TONE_MAPPING",[uc]:"CUSTOM_TONE_MAPPING"};function $g(n,t,e,i,s,r){let a=new Be(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,d=new oi;d.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Xe([0,2,0,0,2,0],2));let m=new Xa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new xe(d,m),p=new Dn(-1,1,1,-1,0,1),x=null,y=null,h=!1,f,M=null,E=[],T=!1,A=performance.now();this.setSize=function(S,g){a.setSize(S,g),o!==null&&o.setSize(S,g),l!==null&&l.setSize(S,g);for(let b=0;b<E.length;b++){let N=E[b];N.setSize&&N.setSize(S,g)}},this.setEffects=function(S){E=S,T=E.length>0&&E[0].isRenderPass===!0;let g=a.width,b=a.height;E.length>0&&o===null&&(o=new Be(g,b,{type:gi,depthBuffer:!1,stencilBuffer:!1}),l=new Be(g,b,{type:gi,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&E.some(C=>C.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new Vi(g,b),r===!0&&(c.format=sn,c.type=ls)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let C=0;C<E.length;C++){let D=E[C];D.setSize&&D.setSize(g,b),N&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(S,g){if(h||S.toneMapping===Ri&&E.length===0)return!1;if(M=g,g!==null){let b=g.width,N=g.height;(a.width!==b||a.height!==N)&&this.setSize(b,N)}return T===!1&&S.setRenderTarget(a),f=S.toneMapping,S.toneMapping=Ri,!0},this.hasRenderPass=function(){return T},this.end=function(S){S.toneMapping=f,h=!0;let g=performance.now(),b=(g-A)/1e3;A=g;let N=a,C=o;for(let D=0;D<E.length;D++){let B=E[D];B.enabled!==!1&&(B.render(S,C,N,b),B.needsSwap!==!1&&(N=C,C=C===o?l:o))}if(x!==S.outputColorSpace||y!==S.toneMapping){x=S.outputColorSpace,y=S.toneMapping,m.defines={},Qt.getTransfer(x)===re&&(m.defines.SRGB_TRANSFER="");let D=Yg[y];D&&(m.defines[D]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=N.texture,S.setRenderTarget(M),S.render(u,p),M=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),m.dispose()}}var ld=new ei,cd=new Vi(1,1),hd=new _r(1),ud=new fr,dd=new Va,fd=new vr,Vu=[],Gu=[],Hu=new Float32Array(16),Wu=new Float32Array(9),qu=new Float32Array(4);function Ks(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Vu[s];if(r===void 0&&(r=new Float32Array(s),Vu[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ke(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function jo(n,t){let e=Gu[t];e===void 0&&(e=new Int32Array(t),Gu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Zg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Jg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2fv(this.addr,t),ke(e,t)}}function Kg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;n.uniform3fv(this.addr,t),ke(e,t)}}function Qg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4fv(this.addr,t),ke(e,t)}}function jg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,i))return;qu.set(i),n.uniformMatrix2fv(this.addr,!1,qu),ke(e,i)}}function t0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,i))return;Wu.set(i),n.uniformMatrix3fv(this.addr,!1,Wu),ke(e,i)}}function e0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,i))return;Hu.set(i),n.uniformMatrix4fv(this.addr,!1,Hu),ke(e,i)}}function i0(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function n0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2iv(this.addr,t),ke(e,t)}}function s0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;n.uniform3iv(this.addr,t),ke(e,t)}}function r0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4iv(this.addr,t),ke(e,t)}}function a0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function o0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2uiv(this.addr,t),ke(e,t)}}function l0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;n.uniform3uiv(this.addr,t),ke(e,t)}}function c0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4uiv(this.addr,t),ke(e,t)}}function tl(n){return n.version===0&&(n.compareFunction=Tc,n.needsUpdate=!0),n}function h0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=tl(cd):r=ld,e.setTexture2D(t||r,s)}function u0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||dd,s)}function d0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=tl(hd):r=fd,e.setTextureCube(t||r,s)}function f0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||ud,s)}function p0(n){switch(n){case 5126:return Zg;case 35664:return Jg;case 35665:return Kg;case 35666:return Qg;case 35674:return jg;case 35675:return t0;case 35676:return e0;case 5124:case 35670:return i0;case 35667:case 35671:return n0;case 35668:case 35672:return s0;case 35669:case 35673:return r0;case 5125:return a0;case 36294:return o0;case 36295:return l0;case 36296:return c0;case 35678:case 36198:case 36298:case 36306:case 35682:return h0;case 35679:case 36299:case 36307:return u0;case 35680:case 36300:case 36308:case 36293:return d0;case 36289:case 36303:case 36311:case 36292:return f0}}function m0(n,t){n.uniform1fv(this.addr,t)}function g0(n,t){let e=Ks(t,this.size,2);n.uniform2fv(this.addr,e)}function x0(n,t){let e=Ks(t,this.size,3);n.uniform3fv(this.addr,e)}function v0(n,t){let e=Ks(t,this.size,4);n.uniform4fv(this.addr,e)}function _0(n,t){let e=Ks(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function y0(n,t){let e=Ks(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function M0(n,t){let e=Ks(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function S0(n,t){n.uniform1iv(this.addr,t)}function b0(n,t){n.uniform2iv(this.addr,t)}function w0(n,t){n.uniform3iv(this.addr,t)}function T0(n,t){n.uniform4iv(this.addr,t)}function E0(n,t){n.uniform1uiv(this.addr,t)}function A0(n,t){n.uniform2uiv(this.addr,t)}function R0(n,t){n.uniform3uiv(this.addr,t)}function C0(n,t){n.uniform4uiv(this.addr,t)}function P0(n,t,e){let i=this.cache,s=t.length,r=jo(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),ke(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=tl(cd):a=ld;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function I0(n,t,e){let i=this.cache,s=t.length,r=jo(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),ke(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||dd,r[a])}function L0(n,t,e){let i=this.cache,s=t.length,r=jo(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),ke(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=tl(hd):a=fd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function D0(n,t,e){let i=this.cache,s=t.length,r=jo(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),ke(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ud,r[a])}function N0(n){switch(n){case 5126:return m0;case 35664:return g0;case 35665:return x0;case 35666:return v0;case 35674:return _0;case 35675:return y0;case 35676:return M0;case 5124:case 35670:return S0;case 35667:case 35671:return b0;case 35668:case 35672:return w0;case 35669:case 35673:return T0;case 5125:return E0;case 36294:return A0;case 36295:return R0;case 36296:return C0;case 35678:case 36198:case 36298:case 36306:case 35682:return P0;case 35679:case 36299:case 36307:return I0;case 35680:case 36300:case 36308:case 36293:return L0;case 36289:case 36303:case 36311:case 36292:return D0}}var Oc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=p0(e.type)}},Bc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=N0(e.type)}},zc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Nc=/(\w+)(\])?(\[|\.)?/g;function Xu(n,t){n.seq.push(t),n.map[t.id]=t}function U0(n,t,e){let i=n.name,s=i.length;for(Nc.lastIndex=0;;){let r=Nc.exec(i),a=Nc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Xu(e,c===void 0?new Oc(o,n,t):new Bc(o,n,t));break}else{let m=e.map[o];m===void 0&&(m=new zc(o),Xu(e,m)),e=m}}}var Zs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);U0(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Yu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var F0=37297,O0=0;function B0(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var $u=new zt;function z0(n){Qt._getMatrix($u,Qt.workingColorSpace,n);let t=`mat3( ${$u.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(n)){case ur:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Zu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+B0(n.getShaderSource(t),o)}else return r}function k0(n,t){let e=z0(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var V0={[oc]:"Linear",[lc]:"Reinhard",[cc]:"Cineon",[hc]:"ACESFilmic",[dc]:"AgX",[fc]:"Neutral",[uc]:"Custom"};function G0(n,t){let e=V0[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $o=new k;function H0(){Qt.getLuminanceCoefficients($o);let n=$o.x.toFixed(4),t=$o.y.toFixed(4),e=$o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function W0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zr).join(`
`)}function q0(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function X0(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function zr(n){return n!==""}function Ju(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ku(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Y0=/^[ \t]*#include +<([\w\d./]+)>/gm;function kc(n){return n.replace(Y0,$0)}function $0(n,t){let e=Xt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return kc(e)}var Z0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qu(n){return n.replace(Z0,J0)}function J0(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ju(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var K0={[Tr]:"SHADOWMAP_TYPE_PCF",[Xs]:"SHADOWMAP_TYPE_VSM"};function Q0(n){return K0[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var j0={[Nn]:"ENVMAP_MODE_REFRACTION"};function tx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":j0[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ex={[ac]:"ENVMAP_BLENDING_MULTIPLY",[xu]:"ENVMAP_BLENDING_MIX",[vu]:"ENVMAP_BLENDING_ADD"};function ix(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":ex[n.combine]||"ENVMAP_BLENDING_NONE"}function nx(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Q0(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=tx(e),m=ix(e),u=W0(e),p=q0(r),x=s.createProgram(),y,h,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(zr).join(`
`),y.length>0&&(y+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(zr).join(`
`),h.length>0&&(h+=`
`)):(y=[ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zr).join(`
`),h=[ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Ri?G0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,k0("linearToOutputTexel",e.outputColorSpace),H0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(zr).join(`
`)),a=kc(a),a=Ju(a,e),a=Ku(a,e),o=kc(o),o=Ju(o,e),o=Ku(o,e),a=Qu(a),o=Qu(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,h=["#define varying in",e.glslVersion===Ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let M=f+y+a,E=f+h+o,T=Yu(s,s.VERTEX_SHADER,M),A=Yu(s,s.FRAGMENT_SHADER,E);s.attachShader(x,T),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(C){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",B=s.getShaderInfoLog(T)||"",I=s.getShaderInfoLog(A)||"",U=D.trim(),G=B.trim(),$=I.trim(),V=!0,Z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,T,A);else{let W=Zu(s,T,"vertex"),Q=Zu(s,A,"fragment");Ut("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+W+`
`+Q)}else U!==""?Bt("WebGLProgram: Program Info Log:",U):(G===""||$==="")&&(Z=!1);Z&&(C.diagnostics={runnable:V,programLog:U,vertexShader:{log:G,prefix:y},fragmentShader:{log:$,prefix:h}})}s.deleteShader(T),s.deleteShader(A),g=new Zs(s,x),b=X0(s,x)}let g;this.getUniforms=function(){return g===void 0&&S(this),g};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(x,F0)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=O0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=A,this}var sx=0,Vc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Gc(t),e.set(t,i)),i}},Gc=class{constructor(t){this.id=sx++,this.code=t,this.usedTimes=0}};function rx(n){return n===Un||n===Nr||n===Ur}function ax(n,t,e,i,s,r){let a=new pr,o=new Vc,l=new Set,c=[],d=new Map,m=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,b,N,C,D,B){let I=C.fog,U=D.geometry,G=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,$=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,V=t.get(g.envMap||G,$),Z=u[g.type],W=i.precision;g.precision!==null&&(W=i.getMaxPrecision(g.precision),W!==g.precision&&Bt("WebGLProgram.getParameters:",g.precision,"not supported, using",W,"instead."));let Q=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,dt=Q!==void 0?Q.length:0,_t=0;U.morphAttributes.position!==void 0&&(_t=1),U.morphAttributes.normal!==void 0&&(_t=2),U.morphAttributes.color!==void 0&&(_t=3);let Zt,J,gt,St;if(Z){let pt=an[Z];Zt=pt.vertexShader,J=pt.fragmentShader}else{Zt=g.vertexShader,J=g.fragmentShader;let pt=o.getVertexShaderStage(g),qt=o.getFragmentShaderStage(g);o.update(g,pt,qt),gt=pt.id,St=qt.id}let Pt=n.getRenderTarget(),xt=n.state.buffers.depth.getReversed(),Gt=D.isInstancedMesh===!0,Pe=D.isBatchedMesh===!0,Lt=!!g.map,oe=!!g.matcap,ve=!!V,Jt=ve&&V.isPMREMTexture===!0,We=!!g.aoMap,Ee=!!g.lightMap,Mi=!!g.bumpMap&&g.wireframe===!1,_e=!!g.normalMap,Li=!!g.displacementMap,qe=!!g.emissiveMap,hi=!!g.metalnessMap,Si=!!g.roughnessMap,bi=g.anisotropy>0,L=g.clearcoat>0,wi=g.diffuseRoughness>0,ye=g.dispersion>0,Me=g.retroreflectivity>0,ot=g.iridescence>0,Fe=g.sheen>0,Dt=g.transmission>0,Vt=bi&&!!g.anisotropyMap,w=L&&!!g.clearcoatMap,v=L&&!!g.clearcoatNormalMap,F=L&&!!g.clearcoatRoughnessMap,tt=wi&&!!g.diffuseRoughnessMap,K=ot&&!!g.iridescenceMap,rt=ot&&!!g.iridescenceThicknessMap,lt=Fe&&!!g.sheenColorMap,X=Fe&&!!g.sheenRoughnessMap,Y=!!g.specularMap,at=!!g.specularColorMap,yt=!!g.specularIntensityMap,R=Dt&&!!g.transmissionMap,q=Dt&&!!g.thicknessMap,et=!!g.gradientMap,st=!!g.alphaMap,ut=g.alphaTest>0,ft=!!g.alphaHash,Nt=!!g.extensions,it=Ri;g.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(it=n.toneMapping);let Ht=Jt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Et={shaderID:Z,shaderType:g.type,shaderName:g.name,vertexShader:Zt,fragmentShader:J,defines:g.defines,customVertexShaderID:gt,customFragmentShaderID:St,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:W,batching:Pe,batchingColor:Pe&&D._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&D.instanceColor!==null,instancingMorph:Gt&&D.morphTexture!==null,outputColorSpace:Pt===null?n.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:Qt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Lt,matcap:oe,envMap:ve,envMapMode:ve&&V.mapping,envMapPMREM:Jt,envMapMaxLod:Jt?Ht.length-1:null,envMapSize:Jt?Ht[0].width:null,aoMap:We,lightMap:Ee,bumpMap:Mi,normalMap:_e,displacementMap:Li,emissiveMap:qe,normalMapObjectSpace:_e&&g.normalMapType===Mu,normalMapTangentSpace:_e&&g.normalMapType===bc,packedNormalMap:_e&&g.normalMapType===bc&&rx(g.normalMap.format),metalnessMap:hi,roughnessMap:Si,anisotropy:bi,anisotropyMap:Vt,clearcoat:L,clearcoatMap:w,clearcoatNormalMap:v,clearcoatRoughnessMap:F,diffuseRoughness:wi,diffuseRoughnessMap:tt,dispersion:ye,retroreflection:Me,iridescence:ot,iridescenceMap:K,iridescenceThicknessMap:rt,sheen:Fe,sheenColorMap:lt,sheenRoughnessMap:X,specularMap:Y,specularColorMap:at,specularIntensityMap:yt,transmission:Dt,transmissionMap:R,thicknessMap:q,gradientMap:et,opaque:g.transparent===!1&&g.blending===Ys&&g.alphaToCoverage===!1,alphaMap:st,alphaTest:ut,alphaHash:ft,combine:g.combine,mapUv:Lt&&p(g.map.channel),aoMapUv:We&&p(g.aoMap.channel),lightMapUv:Ee&&p(g.lightMap.channel),bumpMapUv:Mi&&p(g.bumpMap.channel),normalMapUv:_e&&p(g.normalMap.channel),displacementMapUv:Li&&p(g.displacementMap.channel),emissiveMapUv:qe&&p(g.emissiveMap.channel),metalnessMapUv:hi&&p(g.metalnessMap.channel),roughnessMapUv:Si&&p(g.roughnessMap.channel),anisotropyMapUv:Vt&&p(g.anisotropyMap.channel),clearcoatMapUv:w&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:v&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:K&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:X&&p(g.sheenRoughnessMap.channel),specularMapUv:Y&&p(g.specularMap.channel),specularColorMapUv:at&&p(g.specularColorMap.channel),specularIntensityMapUv:yt&&p(g.specularIntensityMap.channel),transmissionMapUv:R&&p(g.transmissionMap.channel),thicknessMapUv:q&&p(g.thicknessMap.channel),alphaMapUv:st&&p(g.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(_e||bi),vertexNormals:!!U.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!U.attributes.uv&&(Lt||st),fog:!!I,useFog:g.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||U.attributes.normal===void 0&&_e===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:xt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:_t,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(pt=>pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:it,decodeVideoTexture:Lt&&g.map.isVideoTexture===!0&&Qt.getTransfer(g.map.colorSpace)===re,decodeVideoTextureEmissive:qe&&g.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(g.emissiveMap.colorSpace)===re,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===li,flipSided:g.side===ii,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Nt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&g.extensions.multiDraw===!0||Pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function y(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let N in g.defines)b.push(N),b.push(g.defines[N]);return g.isRawShaderMaterial===!1&&(h(b,g),f(b,g)),b.push(g.customProgramCacheKey),b.join()}function h(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function f(g,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function M(g){let b=u[g.type],N;if(b){let C=an[b];N=Nu.clone(C.uniforms)}else N=g.uniforms;return N}function E(g,b){let N=d.get(b);return N!==void 0?++N.usedTimes:(N=new nx(n,b,g,s),c.push(N),d.set(b,N)),N}function T(g){if(--g.usedTimes===0){let b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),d.delete(g.cacheKey),g.destroy()}}function A(g){o.remove(g)}function S(){o.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:M,acquireProgram:E,releaseProgram:T,releaseShaderCache:A,programs:c,dispose:S}}function ox(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function lx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function td(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function ed(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,x,y,h,f){let M=n[t];return M===void 0?(M={id:u.id,object:u,geometry:p,material:x,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:h,group:f},n[t]=M):(M.id=u.id,M.object=u,M.geometry=p,M.material=x,M.materialVariant=a(u),M.groupOrder=y,M.renderOrder=u.renderOrder,M.z=h,M.group=f),t++,M}function l(u,p,x,y,h,f,M){M.reversedDepth===!0&&(h=-h);let E=o(u,p,x,y,h,f);x.transmission>0?i.push(E):x.transparent===!0?s.push(E):e.push(E)}function c(u,p,x,y,h,f){let M=o(u,p,x,y,h,f);x.transmission>0?i.unshift(M):x.transparent===!0?s.unshift(M):e.unshift(M)}function d(u,p){e.length>1&&e.sort(u||lx),i.length>1&&i.sort(p||td),s.length>1&&s.sort(p||td)}function m(){for(let u=t,p=n.length;u<p;u++){let x=n[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:m,sort:d}}function cx(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new ed,n.set(i,[a])):s>=r.length?(a=new ed,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function hx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new ee};break;case"SpotLight":e={position:new k,direction:new k,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function ux(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var dx=0;function fx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function px(n){let t=new hx,e=ux(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new Se,a=new Se;function o(c){let d=0,m=0,u=0,p=0,x=0,y=0,h=0,f=0,M=0,E=0,T=0,A=0,S=0,g=0,b=0,N=0;c.sort(fx);for(let D=0,B=c.length;D<B;D++){let I=c[D],U=I.color,G=I.intensity,$=I.distance,V=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Un?V=I.shadow.map.texture:V=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)d+=U.r*G,m+=U.g*G,u+=U.b*G;else if(I.isSunLight){let Z=t.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,Q=e.get(I);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[x]=Q,i.sunShadowMap[x]=V;let dt=W.getViewportCount();for(let _t=0;_t<dt;_t++)i.sunShadowMatrix[y+_t]=W.getMatrix(_t),i.sunShadowCascade[y+_t]=W._cascadeData[_t];y+=dt,x++}i.sun[p]=Z,p++}else if(I.isDirectionalLight){let Z=t.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,Q=e.get(I);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,i.directionalShadow[h]=Q,i.directionalShadowMap[h]=V,i.directionalShadowMatrix[h]=I.shadow.matrix,A++}i.directional[h]=Z,h++}else if(I.isSpotLight){let Z=t.get(I);Z.position.setFromMatrixPosition(I.matrixWorld),Z.color.copy(U).multiplyScalar(G),Z.distance=$,Z.coneCos=Math.cos(I.angle),Z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Z.decay=I.decay,i.spot[M]=Z;let W=I.shadow;if(I.map&&(i.spotLightMap[b]=I.map,b++,W.updateMatrices(I),I.castShadow&&N++),i.spotLightMatrix[M]=W.matrix,I.castShadow){let Q=e.get(I);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,i.spotShadow[M]=Q,i.spotShadowMap[M]=V,g++}M++}else if(I.isRectAreaLight){let Z=t.get(I);Z.color.copy(U).multiplyScalar(G),Z.halfWidth.set(I.width*.5,0,0),Z.halfHeight.set(0,I.height*.5,0),i.rectArea[E]=Z,E++}else if(I.isPointLight){let Z=t.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),Z.distance=I.distance,Z.decay=I.decay,I.castShadow){let W=I.shadow,Q=e.get(I);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,Q.shadowCameraNear=W.camera.near,Q.shadowCameraFar=W.camera.far,i.pointShadow[f]=Q,i.pointShadowMap[f]=V,i.pointShadowMatrix[f]=I.shadow.matrix,S++}i.point[f]=Z,f++}else if(I.isHemisphereLight){let Z=t.get(I);Z.skyColor.copy(I.color).multiplyScalar(G),Z.groundColor.copy(I.groundColor).multiplyScalar(G),i.hemi[T]=Z,T++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=mt.LTC_FLOAT_1,i.rectAreaLTC2=mt.LTC_FLOAT_2):(i.rectAreaLTC1=mt.LTC_HALF_1,i.rectAreaLTC2=mt.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=m,i.ambient[2]=u;let C=i.hash;(C.sunLength!==p||C.directionalLength!==h||C.pointLength!==f||C.spotLength!==M||C.rectAreaLength!==E||C.hemiLength!==T||C.numSunShadows!==x||C.numDirectionalShadows!==A||C.numPointShadows!==S||C.numSpotShadows!==g||C.numSpotMaps!==b)&&(i.sun.length=p,i.directional.length=h,i.spot.length=M,i.rectArea.length=E,i.point.length=f,i.hemi.length=T,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+b-N,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=N,C.sunLength=p,C.directionalLength=h,C.pointLength=f,C.spotLength=M,C.rectAreaLength=E,C.hemiLength=T,C.numSunShadows=x,C.numDirectionalShadows=A,C.numPointShadows=S,C.numSpotShadows=g,C.numSpotMaps=b,i.version=dx++)}function l(c,d){let m=0,u=0,p=0,x=0,y=0,h=0,f=d.matrixWorldInverse;for(let M=0,E=c.length;M<E;M++){let T=c[M];if(T.isSunLight){let A=i.sun[m];A.direction.setFromMatrixPosition(T.matrixWorld),A.direction.transformDirection(f),m++}else if(T.isDirectionalLight){let A=i.directional[u];A.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(f),u++}else if(T.isSpotLight){let A=i.spot[x];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(f),A.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(f),x++}else if(T.isRectAreaLight){let A=i.rectArea[y];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(f),a.identity(),r.copy(T.matrixWorld),r.premultiply(f),a.extractRotation(r),A.halfWidth.set(T.width*.5,0,0),A.halfHeight.set(0,T.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),y++}else if(T.isPointLight){let A=i.point[p];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(f),p++}else if(T.isHemisphereLight){let A=i.hemi[h];A.direction.setFromMatrixPosition(T.matrixWorld),A.direction.transformDirection(f),h++}}}return{setup:o,setupView:l,state:i}}function id(n){let t=new px(n),e=[],i=[],s=[];function r(m){d.camera=m,e.length=0,i.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):e.push(m)}function o(m){i.push(m)}function l(){t.setup(e),s.sort((m,u)=>m.priority-u.priority||m.id-u.id)}function c(m){t.setupView(e,m)}let d={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function mx(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new id(n),t.set(s,[o])):r>=a.length?(o=new id(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var gx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xx=`uniform sampler2D shadow_pass;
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
}`,vx=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],_x=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],nd=new Se,Br=new k,Uc=new k;function yx(n,t,e){let i=new ss,s=new Wt,r=new Wt,a=new ie,o=new Ya,l=new $a,c={},d=e.maxTextureSize,m={[Ai]:ii,[ii]:Ai,[li]:li},u=new be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:gx,fragmentShader:xx}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let x=new oi;x.setAttribute("position",new fi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new xe(x,u),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tr;let f=this.type;this.render=function(S,g,b){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||S.length===0)return;this.type===eu&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Tr);let N=n.getRenderTarget(),C=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),B=n.state;B.setBlending(rs),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let I=f!==this.type;I&&g.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(G=>G.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,G=S.length;U<G;U++){let $=S[U],V=$.shadow;if(V===void 0){Bt("WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let Z=V.getFrameExtents();s.multiply(Z),r.copy(V.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/Z.x),s.x=r.x*Z.x,V.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/Z.y),s.y=r.y*Z.y,V.mapSize.y=r.y));let W=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=W,V.map===null||I===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Xs){if($.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Be(s.x,s.y,{format:Un,type:gi,minFilter:De,magFilter:De,generateMipmaps:!1}),V.map.texture.name=$.name+".shadowMap",V.map.depthTexture=new Vi(s.x,s.y,Ci),V.map.depthTexture.name=$.name+".shadowMapDepth",V.map.depthTexture.format=ji,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=we,V.map.depthTexture.magFilter=we}else $.isPointLight?(V.map=new kr(s.x),V.map.depthTexture=new _r(s.x,Hi)):(V.map=new Be(s.x,s.y),V.map.depthTexture=new Vi(s.x,s.y,Hi)),V.map.depthTexture.name=$.name+".shadowMap",V.map.depthTexture.format=ji,this.type===Tr?(V.map.depthTexture.compareFunction=W?wc:Fr,V.map.depthTexture.minFilter=De,V.map.depthTexture.magFilter=De):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=we,V.map.depthTexture.magFilter=we);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let Q=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();$.isPointLight!==!0&&V.updateMatrices($,b);let dt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:b.layers;for(let _t=0;_t<Q;_t++){let Zt=V.getCamera(_t);if($.isPointLight){let J=V.camera,gt=V.matrix,St=$.distance||J.far;St!==J.far&&(J.far=St,J.updateProjectionMatrix()),Br.setFromMatrixPosition($.matrixWorld),J.position.copy(Br),Uc.copy(J.position),Uc.add(vx[_t]),J.up.copy(_x[_t]),J.lookAt(Uc),J.updateMatrixWorld(),gt.makeTranslation(-Br.x,-Br.y,-Br.z),nd.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),V._frustum.setFromProjectionMatrix(nd,J.coordinateSystem,J.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,_t),n.clear();else{_t===0&&(n.setRenderTarget(V.map),n.clear());let J=V.getViewport(_t);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),B.viewport(a)}i=V.getFrustum(_t),T(g,b,Zt,$,dt,this.type)}V.isPointLightShadow!==!0&&this.type===Xs&&M(V,b),V.needsUpdate=!1}f=this.type,h.needsUpdate=!1,n.setRenderTarget(N,C,D)};function M(S,g){let b=t.update(y);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new Be(s.x,s.y,{format:Un,type:gi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(g,null,b,u,y,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(g,null,b,p,y,null)}function E(S,g,b,N){let C=null,D=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)C=D;else if(C=b.isPointLight===!0?l:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let B=C.uuid,I=g.uuid,U=c[B];U===void 0&&(U={},c[B]=U);let G=U[I];G===void 0&&(G=C.clone(),U[I]=G,g.addEventListener("dispose",A)),C=G}if(C.visible=g.visible,C.wireframe=g.wireframe,N===Xs?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:m[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let B=n.properties.get(C);B.light=b}return C}function T(S,g,b,N,C,D){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===Xs)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let U=t.update(S),G=S.material;if(Array.isArray(G)){let $=U.groups;for(let V=0,Z=$.length;V<Z;V++){let W=$[V],Q=G[W.materialIndex];if(Q&&Q.visible){let dt=E(S,Q,N,D);S.onBeforeShadow(n,S,g,b,U,dt,W),n.renderBufferDirect(b,null,U,dt,S,W),S.onAfterShadow(n,S,g,b,U,dt,W)}}}else if(G.visible){let $=E(S,G,N,D);S.onBeforeShadow(n,S,g,b,U,$,null),n.renderBufferDirect(b,null,U,$,S,null),S.onAfterShadow(n,S,g,b,U,$,null)}}let I=S.children;for(let U=0,G=I.length;U<G;U++)T(I[U],g,b,N,C,D)}function A(S){S.target.removeEventListener("dispose",A);for(let b in c){let N=c[b],C=S.target.uuid;C in N&&(N[C].dispose(),delete N[C])}}}function Mx(n,t){function e(){let R=!1,q=new ie,et=null,st=new ie(0,0,0,0);return{setMask:function(ut){et!==ut&&!R&&(n.colorMask(ut,ut,ut,ut),et=ut)},setLocked:function(ut){R=ut},setClear:function(ut,ft,Nt,it,Ht){Ht===!0&&(ut*=it,ft*=it,Nt*=it),q.set(ut,ft,Nt,it),st.equals(q)===!1&&(n.clearColor(ut,ft,Nt,it),st.copy(q))},reset:function(){R=!1,et=null,st.set(-1,0,0,0)}}}function i(){let R=!1,q=!1,et=null,st=null,ut=null;return{setReversed:function(ft){if(q!==ft){let Nt=t.get("EXT_clip_control");ft?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),q=ft;let it=ut;ut=null,this.setClear(it)}},getReversed:function(){return q},setTest:function(ft){ft?xt(n.DEPTH_TEST):Gt(n.DEPTH_TEST)},setMask:function(ft){et!==ft&&!R&&(n.depthMask(ft),et=ft)},setFunc:function(ft){if(q&&(ft=Lu[ft]),st!==ft){switch(ft){case Ra:n.depthFunc(n.NEVER);break;case Ca:n.depthFunc(n.ALWAYS);break;case Pa:n.depthFunc(n.LESS);break;case Fs:n.depthFunc(n.LEQUAL);break;case Ia:n.depthFunc(n.EQUAL);break;case La:n.depthFunc(n.GEQUAL);break;case Da:n.depthFunc(n.GREATER);break;case Na:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}st=ft}},setLocked:function(ft){R=ft},setClear:function(ft){ut!==ft&&(ut=ft,q&&(ft=1-ft),n.clearDepth(ft))},reset:function(){R=!1,et=null,st=null,ut=null,q=!1}}}function s(){let R=!1,q=null,et=null,st=null,ut=null,ft=null,Nt=null,it=null,Ht=null;return{setTest:function(Et){R||(Et?xt(n.STENCIL_TEST):Gt(n.STENCIL_TEST))},setMask:function(Et){q!==Et&&!R&&(n.stencilMask(Et),q=Et)},setFunc:function(Et,pt,qt){(et!==Et||st!==pt||ut!==qt)&&(n.stencilFunc(Et,pt,qt),et=Et,st=pt,ut=qt)},setOp:function(Et,pt,qt){(ft!==Et||Nt!==pt||it!==qt)&&(n.stencilOp(Et,pt,qt),ft=Et,Nt=pt,it=qt)},setLocked:function(Et){R=Et},setClear:function(Et){Ht!==Et&&(n.clearStencil(Et),Ht=Et)},reset:function(){R=!1,q=null,et=null,st=null,ut=null,ft=null,Nt=null,it=null,Ht=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,d={},m={},u={},p=new WeakMap,x=[],y=null,h=!1,f=null,M=null,E=null,T=null,A=null,S=null,g=null,b=new ee(0,0,0),N=0,C=!1,D=null,B=null,I=null,U=null,G=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Z=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=Z>=1):W.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=Z>=2);let Q=null,dt={},_t=n.getParameter(n.SCISSOR_BOX),Zt=n.getParameter(n.VIEWPORT),J=new ie().fromArray(_t),gt=new ie().fromArray(Zt);function St(R,q,et,st){let ut=new Uint8Array(4),ft=n.createTexture();n.bindTexture(R,ft),n.texParameteri(R,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(R,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Nt=0;Nt<et;Nt++)R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY?n.texImage3D(q,0,n.RGBA,1,1,st,0,n.RGBA,n.UNSIGNED_BYTE,ut):n.texImage2D(q+Nt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ut);return ft}let Pt={};Pt[n.TEXTURE_2D]=St(n.TEXTURE_2D,n.TEXTURE_2D,1),Pt[n.TEXTURE_CUBE_MAP]=St(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[n.TEXTURE_2D_ARRAY]=St(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pt[n.TEXTURE_3D]=St(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(n.DEPTH_TEST),a.setFunc(Fs),_e(!1),Li(ec),xt(n.CULL_FACE),Ee(rs);function xt(R){d[R]!==!0&&(n.enable(R),d[R]=!0)}function Gt(R){d[R]!==!1&&(n.disable(R),d[R]=!1)}function Pe(R,q){return R===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===q&&u[n.READ_FRAMEBUFFER]===q?!1:(n.bindFramebuffer(n.FRAMEBUFFER,q),u[n.DRAW_FRAMEBUFFER]=q,u[n.READ_FRAMEBUFFER]=q,!0):u[R]===q?!1:(n.bindFramebuffer(R,q),u[R]=q,!0)}function Lt(R){return R===n.FRAMEBUFFER&&(R=n.DRAW_FRAMEBUFFER),u[R]||null}function oe(R,q){let et=x,st=!1;if(R){et=p.get(q),et===void 0&&(et=[],p.set(q,et));let ut=R.textures;if(et.length!==ut.length||et[0]!==n.COLOR_ATTACHMENT0){for(let ft=0,Nt=ut.length;ft<Nt;ft++)et[ft]=n.COLOR_ATTACHMENT0+ft;et.length=ut.length,st=!0}}else et[0]!==n.BACK&&(et[0]=n.BACK,st=!0);st&&n.drawBuffers(et)}function ve(R){return y!==R?(n.useProgram(R),y=R,!0):!1}let Jt={[as]:n.FUNC_ADD,[iu]:n.FUNC_SUBTRACT,[nu]:n.FUNC_REVERSE_SUBTRACT};Jt[su]=n.MIN,Jt[ru]=n.MAX;let We={[oo]:n.ZERO,[Er]:n.ONE,[au]:n.SRC_COLOR,[rc]:n.SRC_ALPHA,[du]:n.SRC_ALPHA_SATURATE,[hu]:n.DST_COLOR,[lu]:n.DST_ALPHA,[ou]:n.ONE_MINUS_SRC_COLOR,[Ar]:n.ONE_MINUS_SRC_ALPHA,[uu]:n.ONE_MINUS_DST_COLOR,[cu]:n.ONE_MINUS_DST_ALPHA,[fu]:n.CONSTANT_COLOR,[pu]:n.ONE_MINUS_CONSTANT_COLOR,[mu]:n.CONSTANT_ALPHA,[gu]:n.ONE_MINUS_CONSTANT_ALPHA};function Ee(R,q,et,st,ut,ft,Nt,it,Ht,Et){if(R===rs){h===!0&&(Gt(n.BLEND),h=!1);return}if(h===!1&&(xt(n.BLEND),h=!0),R!==ao){if(R!==f||Et!==C){if((M!==as||A!==as)&&(n.blendEquation(n.FUNC_ADD),M=as,A=as),Et)switch(R){case Ys:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ic:n.blendFunc(n.ONE,n.ONE);break;case nc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case sc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ut("WebGLState: Invalid blending: ",R);break}else switch(R){case Ys:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ic:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case nc:Ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sc:Ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ut("WebGLState: Invalid blending: ",R);break}E=null,T=null,S=null,g=null,b.set(0,0,0),N=0,f=R,C=Et}return}ut=ut||q,ft=ft||et,Nt=Nt||st,(q!==M||ut!==A)&&(n.blendEquationSeparate(Jt[q],Jt[ut]),M=q,A=ut),(et!==E||st!==T||ft!==S||Nt!==g)&&(n.blendFuncSeparate(We[et],We[st],We[ft],We[Nt]),E=et,T=st,S=ft,g=Nt),(it.equals(b)===!1||Ht!==N)&&(n.blendColor(it.r,it.g,it.b,Ht),b.copy(it),N=Ht),f=R,C=!1}function Mi(R,q){R.side===li?Gt(n.CULL_FACE):xt(n.CULL_FACE);let et=R.side===ii;q&&(et=!et),_e(et),R.blending===Ys&&R.transparent===!1?Ee(rs):Ee(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let st=R.stencilWrite;o.setTest(st),st&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),hi(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?xt(n.SAMPLE_ALPHA_TO_COVERAGE):Gt(n.SAMPLE_ALPHA_TO_COVERAGE)}function _e(R){D!==R&&(R?n.frontFace(n.CW):n.frontFace(n.CCW),D=R)}function Li(R){R!==jh?(xt(n.CULL_FACE),R!==B&&(R===ec?n.cullFace(n.BACK):R===tu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Gt(n.CULL_FACE),B=R}function qe(R){R!==I&&(V&&n.lineWidth(R),I=R)}function hi(R,q,et){R?(xt(n.POLYGON_OFFSET_FILL),(U!==q||G!==et)&&(U=q,G=et,a.getReversed()&&(q=-q,et=-et),n.polygonOffset(q,et))):Gt(n.POLYGON_OFFSET_FILL)}function Si(R){R?xt(n.SCISSOR_TEST):Gt(n.SCISSOR_TEST)}function bi(R){R===void 0&&(R=n.TEXTURE0+$-1),Q!==R&&(n.activeTexture(R),Q=R)}function L(R,q,et){et===void 0&&(Q===null?et=n.TEXTURE0+$-1:et=Q);let st=dt[et];st===void 0&&(st={type:void 0,texture:void 0},dt[et]=st),(st.type!==R||st.texture!==q)&&(Q!==et&&(n.activeTexture(et),Q=et),n.bindTexture(R,q||Pt[R]),st.type=R,st.texture=q)}function wi(){let R=dt[Q];R!==void 0&&R.type!==void 0&&(n.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function ye(){try{n.compressedTexImage2D(...arguments)}catch(R){Ut("WebGLState:",R)}}function Me(){try{n.compressedTexImage3D(...arguments)}catch(R){Ut("WebGLState:",R)}}function ot(){try{n.texSubImage2D(...arguments)}catch(R){Ut("WebGLState:",R)}}function Fe(){try{n.texSubImage3D(...arguments)}catch(R){Ut("WebGLState:",R)}}function Dt(){try{n.compressedTexSubImage2D(...arguments)}catch(R){Ut("WebGLState:",R)}}function Vt(){try{n.compressedTexSubImage3D(...arguments)}catch(R){Ut("WebGLState:",R)}}function w(){try{n.texStorage2D(...arguments)}catch(R){Ut("WebGLState:",R)}}function v(){try{n.texStorage3D(...arguments)}catch(R){Ut("WebGLState:",R)}}function F(){try{n.texImage2D(...arguments)}catch(R){Ut("WebGLState:",R)}}function tt(){try{n.texImage3D(...arguments)}catch(R){Ut("WebGLState:",R)}}function K(R){return m[R]!==void 0?m[R]:n.getParameter(R)}function rt(R,q){m[R]!==q&&(n.pixelStorei(R,q),m[R]=q)}function lt(R){J.equals(R)===!1&&(n.scissor(R.x,R.y,R.z,R.w),J.copy(R))}function X(R){gt.equals(R)===!1&&(n.viewport(R.x,R.y,R.z,R.w),gt.copy(R))}function Y(R,q){let et=c.get(q);et===void 0&&(et=new WeakMap,c.set(q,et));let st=et.get(R);st===void 0&&(st=n.getUniformBlockIndex(q,R.name),n.uniformBlockBinding(q,st,st),et.set(R,st))}function at(R,q,et){let ut=c.get(q).get(R);l[ut]!==et&&(n.bindBufferBase(n.UNIFORM_BUFFER,ut,et),l[ut]=et)}function yt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},m={},Q=null,dt={},u={},l={},p=new WeakMap,x=[],y=null,h=!1,f=null,M=null,E=null,T=null,A=null,S=null,g=null,b=new ee(0,0,0),N=0,C=!1,D=null,B=null,I=null,U=null,G=null,J.set(0,0,n.canvas.width,n.canvas.height),gt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:Gt,bindFramebuffer:Pe,getBoundFramebuffer:Lt,drawBuffers:oe,useProgram:ve,setBlending:Ee,setMaterial:Mi,setFlipSided:_e,setCullFace:Li,setLineWidth:qe,setPolygonOffset:hi,setScissorTest:Si,activeTexture:bi,bindTexture:L,unbindTexture:wi,compressedTexImage2D:ye,compressedTexImage3D:Me,texImage2D:F,texImage3D:tt,pixelStorei:rt,getParameter:K,updateUBOMapping:Y,uniformBlockBinding:at,texStorage2D:w,texStorage3D:v,texSubImage2D:ot,texSubImage3D:Fe,compressedTexSubImage2D:Dt,compressedTexSubImage3D:Vt,scissor:lt,viewport:X,reset:yt}}function Sx(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Wt,d=new WeakMap,m=new Set,u,p=new WeakMap,x=new Set,y=new FinalizationRegistry(w=>x.delete(w)),h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(w,v){return h?new OffscreenCanvas(w,v):Os("canvas")}function M(w,v,F){let tt=1,K=Vt(w);if((K.width>F||K.height>F)&&(tt=F/Math.max(K.width,K.height)),tt<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let rt=Math.floor(tt*K.width),lt=Math.floor(tt*K.height);u===void 0&&(u=f(rt,lt));let X=v?f(rt,lt):u;return X.width=rt,X.height=lt,X.getContext("2d").drawImage(w,0,0,rt,lt),Bt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+rt+"x"+lt+")."),X}else return"data"in w&&Bt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),w;return w}function E(w){return w.type===Ci&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function T(w){n.generateMipmap(w)}function A(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(w,v,F,tt,K,rt=!1){if(w!==null){if(n[w]!==void 0)return n[w];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let lt;tt&&(lt=t.get("EXT_texture_norm16"),lt||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=v;if(v===n.RED&&(F===n.FLOAT&&(X=n.R32F),F===n.HALF_FLOAT&&(X=n.R16F),F===n.UNSIGNED_BYTE&&(X=n.R8),F===n.UNSIGNED_SHORT&&lt&&(X=lt.R16_EXT),F===n.SHORT&&lt&&(X=lt.R16_SNORM_EXT)),v===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&(X=n.R8UI),F===n.UNSIGNED_SHORT&&(X=n.R16UI),F===n.UNSIGNED_INT&&(X=n.R32UI),F===n.BYTE&&(X=n.R8I),F===n.SHORT&&(X=n.R16I),F===n.INT&&(X=n.R32I)),v===n.RG&&(F===n.FLOAT&&(X=n.RG32F),F===n.HALF_FLOAT&&(X=n.RG16F),F===n.UNSIGNED_BYTE&&(X=n.RG8),F===n.UNSIGNED_SHORT&&lt&&(X=lt.RG16_EXT),F===n.SHORT&&lt&&(X=lt.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(F===n.UNSIGNED_BYTE&&(X=n.RG8UI),F===n.UNSIGNED_SHORT&&(X=n.RG16UI),F===n.UNSIGNED_INT&&(X=n.RG32UI),F===n.BYTE&&(X=n.RG8I),F===n.SHORT&&(X=n.RG16I),F===n.INT&&(X=n.RG32I)),v===n.RGB_INTEGER&&(F===n.UNSIGNED_BYTE&&(X=n.RGB8UI),F===n.UNSIGNED_SHORT&&(X=n.RGB16UI),F===n.UNSIGNED_INT&&(X=n.RGB32UI),F===n.BYTE&&(X=n.RGB8I),F===n.SHORT&&(X=n.RGB16I),F===n.INT&&(X=n.RGB32I)),v===n.RGBA_INTEGER&&(F===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),F===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),F===n.UNSIGNED_INT&&(X=n.RGBA32UI),F===n.BYTE&&(X=n.RGBA8I),F===n.SHORT&&(X=n.RGBA16I),F===n.INT&&(X=n.RGBA32I)),v===n.RGB&&(F===n.UNSIGNED_SHORT&&lt&&(X=lt.RGB16_EXT),F===n.SHORT&&lt&&(X=lt.RGB16_SNORM_EXT),F===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),F===n.UNSIGNED_INT_10F_11F_11F_REV&&(X=n.R11F_G11F_B10F)),v===n.RGBA){let Y=rt?ur:Qt.getTransfer(K);F===n.FLOAT&&(X=n.RGBA32F),F===n.HALF_FLOAT&&(X=n.RGBA16F),F===n.UNSIGNED_BYTE&&(X=Y===re?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT&&lt&&(X=lt.RGBA16_EXT),F===n.SHORT&&lt&&(X=lt.RGBA16_SNORM_EXT),F===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function g(w,v){let F;return w?v===null||v===Hi||v===ls?F=n.DEPTH24_STENCIL8:v===Ci?F=n.DEPTH32F_STENCIL8:v===$s&&(F=n.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Hi||v===ls?F=n.DEPTH_COMPONENT24:v===Ci?F=n.DEPTH_COMPONENT32F:v===$s&&(F=n.DEPTH_COMPONENT16),F}function b(w,v){return E(w)===!0||w.isFramebufferTexture&&w.minFilter!==we&&w.minFilter!==De?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function N(w){let v=new WeakRef(w);i.get(w).__ref=v,x.add(v),y.register(w,v,v)}function C(w){let v=i.get(w).__ref;v!==void 0&&(x.delete(v),y.unregister(v))}function D(w){I(w.target)}function B(w){U(w.target)}function I(w){w.removeEventListener("dispose",D),C(w),$(w),w.isVideoTexture&&d.delete(w),w.isHTMLTexture&&m.delete(w)}function U(w){w.removeEventListener("dispose",B),C(w),Z(w)}function G(){for(let w of x){let v=w.deref();v!==void 0&&(v.isRenderTarget===!0?U(v):I(v))}x.clear(),m.clear()}function $(w){let v=i.get(w);if(v.__webglInit===void 0)return;let F=w.source,tt=p.get(F);if(tt){let K=tt[v.__cacheKey];K.usedTimes--,K.usedTimes===0&&V(w),Object.keys(tt).length===0&&p.delete(F)}i.remove(w)}function V(w){let v=i.get(w);n.deleteTexture(v.__webglTexture);let F=w.source,tt=p.get(F);delete tt[v.__cacheKey],a.memory.textures--}function Z(w){let v=i.get(w);v.__depthDisposeCallback&&v.__depthDisposeCallback();let F=w.depthTexture;if(F&&F.renderTarget===w&&I(F),w.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(v.__webglFramebuffer[K]))for(let rt=0;rt<v.__webglFramebuffer[K].length;rt++)n.deleteFramebuffer(v.__webglFramebuffer[K][rt]);else n.deleteFramebuffer(v.__webglFramebuffer[K]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[K])}else{if(Array.isArray(v.__webglFramebuffer))for(let K=0;K<v.__webglFramebuffer.length;K++)n.deleteFramebuffer(v.__webglFramebuffer[K]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let K=0;K<v.__webglColorRenderbuffer.length;K++)v.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[K]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let tt=w.textures;for(let K=0,rt=tt.length;K<rt;K++){let lt=i.get(tt[K]);lt.__webglTexture&&(n.deleteTexture(lt.__webglTexture),a.memory.textures--),i.remove(tt[K])}i.remove(w)}let W=0;function Q(){W=0}function dt(){return W}function _t(w){W=w}function Zt(){let w=W;return w>=s.maxTextures&&Bt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,w}function J(w){let v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.mipmapsAutoUpdate),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function gt(w,v){let F=i.get(w);if(w.isVideoTexture&&Fe(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&F.__version!==w.version){let tt=w.image;if(tt===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(F,w,v);return}}else w.isExternalTexture&&(F.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+v)}function St(w,v){let F=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){Ee(F,w,v);return}else w.isExternalTexture&&(F.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+v)}function Pt(w,v){let F=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){Ee(F,w,v);return}e.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+v)}function xt(w,v){let F=i.get(w);if(w.version>0&&F.__version!==w.version){Mi(F,w,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+v)}let Gt={[Ua]:n.REPEAT,[Ki]:n.CLAMP_TO_EDGE,[Fa]:n.MIRRORED_REPEAT},Pe={[we]:n.NEAREST,[lo]:n.NEAREST_MIPMAP_NEAREST,[mc]:n.NEAREST_MIPMAP_LINEAR,[De]:n.LINEAR,[_u]:n.LINEAR_MIPMAP_NEAREST,[os]:n.LINEAR_MIPMAP_LINEAR},Lt={[bu]:n.NEVER,[Tc]:n.ALWAYS,[wu]:n.LESS,[Fr]:n.LEQUAL,[Tu]:n.EQUAL,[wc]:n.GEQUAL,[Eu]:n.GREATER,[Au]:n.NOTEQUAL};function oe(w,v){let F=v.magFilter,tt=v.minFilter;if(v.type===Ci&&v.format!==ji&&v.format!==sn&&t.has("OES_texture_float_linear")===!1&&((F!==we||tt!==we&&tt!==lo)&&Qi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),F=we,tt=tt!==we&&tt!==De&&v.mipmaps.length>0?lo:we),n.texParameteri(w,n.TEXTURE_WRAP_S,Gt[v.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,Gt[v.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,Gt[v.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,Pe[F]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,Pe[tt]),v.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,Lt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===we||v.minFilter!==mc&&v.minFilter!==os||v.type===Ci&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");n.texParameterf(w,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function ve(w,v){let F=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",D),N(v));let tt=v.source,K=p.get(tt);K===void 0&&(K={},p.set(tt,K));let rt=J(v);if(rt!==w.__cacheKey){K[rt]===void 0&&(K[rt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,F=!0),K[rt].usedTimes++;let lt=K[w.__cacheKey];lt!==void 0&&(K[w.__cacheKey].usedTimes--,lt.usedTimes===0&&V(v)),w.__cacheKey=rt,w.__webglTexture=K[rt].texture}return F}function Jt(w,v,F){return Math.floor(Math.floor(w/F)/v)}function We(w,v,F,tt){let rt=w.updateRanges;if(rt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,F,tt,v.data);else{rt.sort((yt,R)=>yt.start-R.start);let lt=0;for(let yt=1;yt<rt.length;yt++){let R=rt[lt],q=rt[yt],et=R.start+R.count,st=Jt(q.start,v.width,4),ut=Jt(R.start,v.width,4);q.start<=et+1&&st===ut&&Jt(q.start+q.count-1,v.width,4)===st?R.count=Math.max(R.count,q.start+q.count-R.start):(++lt,rt[lt]=q)}rt.length=lt+1;let X=e.getParameter(n.UNPACK_ROW_LENGTH),Y=e.getParameter(n.UNPACK_SKIP_PIXELS),at=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let yt=0,R=rt.length;yt<R;yt++){let q=rt[yt],et=Math.floor(q.start/4),st=Math.ceil(q.count/4),ut=et%v.width,ft=Math.floor(et/v.width),Nt=st,it=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(n.UNPACK_SKIP_ROWS,ft),e.texSubImage2D(n.TEXTURE_2D,0,ut,ft,Nt,it,F,tt,v.data)}w.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,X),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Y),e.pixelStorei(n.UNPACK_SKIP_ROWS,at)}}function Ee(w,v,F){let tt=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(tt=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(tt=n.TEXTURE_3D);let K=ve(w,v),rt=v.source;e.bindTexture(tt,w.__webglTexture,n.TEXTURE0+F);let lt=i.get(rt);if(rt.version!==lt.__version||K===!0){if(e.activeTexture(n.TEXTURE0+F),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let it=Qt.getPrimaries(Qt.workingColorSpace),Ht=v.colorSpace===vn?null:Qt.getPrimaries(v.colorSpace),Et=v.colorSpace===vn||it===Ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et)}e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let Y=M(v.image,!1,s.maxTextureSize);Y=Dt(v,Y);let at=r.convert(v.format,v.colorSpace),yt=r.convert(v.type),R=S(v.internalFormat,at,yt,v.normalized,v.colorSpace,v.isVideoTexture);oe(tt,v);let q,et=v.mipmaps,st=v.isVideoTexture!==!0,ut=lt.__version===void 0||K===!0,ft=rt.dataReady,Nt=b(v,Y);if(v.isDepthTexture)R=g(v.format===sn,v.type),ut&&(st?e.texStorage2D(n.TEXTURE_2D,1,R,Y.width,Y.height):e.texImage2D(n.TEXTURE_2D,0,R,Y.width,Y.height,0,at,yt,null));else if(v.isDataTexture)if(et.length>0){st&&ut&&e.texStorage2D(n.TEXTURE_2D,Nt,R,et[0].width,et[0].height);for(let it=0,Ht=et.length;it<Ht;it++)q=et[it],st?ft&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,q.width,q.height,at,yt,q.data):e.texImage2D(n.TEXTURE_2D,it,R,q.width,q.height,0,at,yt,q.data);v.generateMipmaps=!1}else st?(ut&&e.texStorage2D(n.TEXTURE_2D,Nt,R,Y.width,Y.height),ft&&We(v,Y,at,yt)):e.texImage2D(n.TEXTURE_2D,0,R,Y.width,Y.height,0,at,yt,Y.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){st&&ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Nt,R,et[0].width,et[0].height,Y.depth);for(let it=0,Ht=et.length;it<Ht;it++)if(q=et[it],v.format!==Wi)if(at!==null)if(st){if(ft)if(v.layerUpdates.size>0){let Et=Dc(q.width,q.height,v.format,v.type);for(let pt of v.layerUpdates){let qt=q.data.subarray(pt*Et/q.data.BYTES_PER_ELEMENT,(pt+1)*Et/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,pt,q.width,q.height,1,at,qt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,q.width,q.height,Y.depth,at,q.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,it,R,q.width,q.height,Y.depth,0,q.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?ft&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,q.width,q.height,Y.depth,at,yt,q.data):e.texImage3D(n.TEXTURE_2D_ARRAY,it,R,q.width,q.height,Y.depth,0,at,yt,q.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{st&&ut&&e.texStorage2D(n.TEXTURE_2D,Nt,R,et[0].width,et[0].height);for(let it=0,Ht=et.length;it<Ht;it++)q=et[it],v.format!==Wi?at!==null?st?ft&&e.compressedTexSubImage2D(n.TEXTURE_2D,it,0,0,q.width,q.height,at,q.data):e.compressedTexImage2D(n.TEXTURE_2D,it,R,q.width,q.height,0,q.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?ft&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,q.width,q.height,at,yt,q.data):e.texImage2D(n.TEXTURE_2D,it,R,q.width,q.height,0,at,yt,q.data)}else if(v.isDataArrayTexture)if(st){if(ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Nt,R,Y.width,Y.height,Y.depth),ft)if(v.layerUpdates.size>0){let it=Dc(Y.width,Y.height,v.format,v.type);for(let Ht of v.layerUpdates){let Et=Y.data.subarray(Ht*it/Y.data.BYTES_PER_ELEMENT,(Ht+1)*it/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ht,Y.width,Y.height,1,at,yt,Et)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,at,yt,Y.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,R,Y.width,Y.height,Y.depth,0,at,yt,Y.data);else if(v.isData3DTexture)st?(ut&&e.texStorage3D(n.TEXTURE_3D,Nt,R,Y.width,Y.height,Y.depth),ft&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,at,yt,Y.data)):e.texImage3D(n.TEXTURE_3D,0,R,Y.width,Y.height,Y.depth,0,at,yt,Y.data);else if(v.isFramebufferTexture){if(ut)if(st)e.texStorage2D(n.TEXTURE_2D,Nt,R,Y.width,Y.height);else{let it=Y.width,Ht=Y.height;for(let Et=0;Et<Nt;Et++)e.texImage2D(n.TEXTURE_2D,Et,R,it,Ht,0,at,yt,null),it>>=1,Ht>>=1}}else if(v.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let it=n.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==it){it.appendChild(Y),m.add(v),it.onpaint=qt=>{let Ie=qt.changedElements;for(let Di of m)Ie.includes(Di.image)&&(Di.needsUpdate=!0)},it.requestPaint();return}let Ht;try{Ht=it.getElementImageDefaultSize(Y)}catch(qt){if(qt.name!=="InvalidStateError")throw qt;it.requestPaint();return}let Et=Math.ceil(Ht.width),pt=Math.ceil(Ht.height);if(Et===0||pt===0)return;(ut||w.__width!==Et||w.__height!==pt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Et,pt,0,n.RGBA,n.UNSIGNED_BYTE,null),w.__width=Et,w.__height=pt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Y,{width:Et,height:pt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(et.length>0){if(st&&ut){let it=Vt(et[0]);e.texStorage2D(n.TEXTURE_2D,Nt,R,it.width,it.height)}for(let it=0,Ht=et.length;it<Ht;it++)q=et[it],st?ft&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,at,yt,q):e.texImage2D(n.TEXTURE_2D,it,R,at,yt,q);v.generateMipmaps=!1}else if(st){if(ut){let it=Vt(Y);e.texStorage2D(n.TEXTURE_2D,Nt,R,it.width,it.height)}ft&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,at,yt,Y)}else e.texImage2D(n.TEXTURE_2D,0,R,at,yt,Y);E(v)&&v.mipmapsAutoUpdate===!0&&T(tt),lt.__version=rt.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function Mi(w,v,F){if(v.image.length!==6)return;let tt=ve(w,v),K=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+F);let rt=i.get(K);if(K.version!==rt.__version||tt===!0){e.activeTexture(n.TEXTURE0+F);let lt=Qt.getPrimaries(Qt.workingColorSpace),X=v.colorSpace===vn?null:Qt.getPrimaries(v.colorSpace),Y=v.colorSpace===vn||lt===X?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let at=v.isCompressedTexture||v.image[0].isCompressedTexture,yt=v.image[0]&&v.image[0].isDataTexture,R=[];for(let pt=0;pt<6;pt++)!at&&!yt?R[pt]=M(v.image[pt],!0,s.maxCubemapSize):R[pt]=yt?v.image[pt].image:v.image[pt],R[pt]=Dt(v,R[pt]);let q=R[0],et=r.convert(v.format,v.colorSpace),st=r.convert(v.type),ut=S(v.internalFormat,et,st,v.normalized,v.colorSpace),ft=v.isVideoTexture!==!0,Nt=rt.__version===void 0||tt===!0,it=K.dataReady,Ht=b(v,q);oe(n.TEXTURE_CUBE_MAP,v);let Et;if(v.isDepthTexture){if(ut=g(v.format===sn,v.type),Nt)if(ft)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,ut,q.width,q.height);else for(let pt=0;pt<6;pt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ut,q.width,q.height,0,et,st,null)}else if(at){ft&&Nt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ht,ut,q.width,q.height);for(let pt=0;pt<6;pt++){Et=R[pt].mipmaps;for(let qt=0;qt<Et.length;qt++){let Ie=Et[qt];v.format!==Wi?et!==null?ft?it&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,qt,0,0,Ie.width,Ie.height,et,Ie.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,qt,ut,Ie.width,Ie.height,0,Ie.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ft?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,qt,0,0,Ie.width,Ie.height,et,st,Ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,qt,ut,Ie.width,Ie.height,0,et,st,Ie.data)}}}else{if(Et=v.mipmaps,ft&&Nt){Et.length>0&&Ht++;let pt=Vt(R[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ht,ut,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(yt){ft?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,R[pt].width,R[pt].height,et,st,R[pt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ut,R[pt].width,R[pt].height,0,et,st,R[pt].data);for(let qt=0;qt<Et.length;qt++){let Di=Et[qt].image[pt].image;ft?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,qt+1,0,0,Di.width,Di.height,et,st,Di.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,qt+1,ut,Di.width,Di.height,0,et,st,Di.data)}}else{ft?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,et,st,R[pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ut,et,st,R[pt]);for(let qt=0;qt<Et.length;qt++){let Ie=Et[qt];ft?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,qt+1,0,0,et,st,Ie.image[pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,qt+1,ut,et,st,Ie.image[pt])}}}E(v)&&v.mipmapsAutoUpdate===!0&&T(n.TEXTURE_CUBE_MAP),rt.__version=K.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function _e(w,v,F,tt,K,rt){let lt=r.convert(F.format,F.colorSpace),X=r.convert(F.type),Y=S(F.internalFormat,lt,X,F.normalized,F.colorSpace),at=i.get(v),yt=i.get(F);if(yt.__renderTarget=v,!at.__hasExternalTextures){let R=Math.max(1,v.width>>rt),q=Math.max(1,v.height>>rt);K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?e.texImage3D(K,rt,Y,R,q,v.depth,0,lt,X,null):e.texImage2D(K,rt,Y,R,q,0,lt,X,null)}e.bindFramebuffer(n.FRAMEBUFFER,w),ot(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,tt,K,yt.__webglTexture,0,Me(v)):(K===n.TEXTURE_2D||K>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,tt,K,yt.__webglTexture,rt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Li(w,v,F){if(n.bindRenderbuffer(n.RENDERBUFFER,w),v.depthBuffer){let tt=v.depthTexture,K=tt&&tt.isDepthTexture?tt.type:null,rt=g(v.stencilBuffer,K),lt=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ot(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me(v),rt,v.width,v.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me(v),rt,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,rt,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,w)}else{let tt=v.textures;for(let K=0;K<tt.length;K++){let rt=tt[K],lt=r.convert(rt.format,rt.colorSpace),X=r.convert(rt.type),Y=S(rt.internalFormat,lt,X,rt.normalized,rt.colorSpace);ot(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me(v),Y,v.width,v.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me(v),Y,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Y,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function qe(w,v,F){let tt=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=i.get(v.depthTexture);K.__renderTarget=v;let rt=tt?v.depthTexture.image[0]:v.depthTexture.image;(!K.__webglTexture||rt.width!==v.width||rt.height!==v.height)&&(rt.width=v.width,rt.height=v.height,v.depthTexture.needsUpdate=!0),tt?xt(v.depthTexture,0):gt(v.depthTexture,0);let lt=K.__webglTexture,X=Me(v),Y=tt?n.TEXTURE_CUBE_MAP_POSITIVE_X+F:n.TEXTURE_2D,at=v.depthTexture.format===sn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===ji)ot(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,Y,lt,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,at,Y,lt,0);else if(v.depthTexture.format===sn)ot(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,Y,lt,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,at,Y,lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function hi(w){let v=i.get(w),F=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){let tt=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),tt){let K=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,tt.removeEventListener("dispose",K)};tt.addEventListener("dispose",K),v.__depthDisposeCallback=K}v.__boundDepthTexture=tt}if(w.depthTexture&&!v.__autoAllocateDepthBuffer)if(F)for(let tt=0;tt<6;tt++)qe(v.__webglFramebuffer[tt],w,tt);else w.texture.mipmaps.length>0?qe(v.__webglFramebuffer[0],w,0):qe(v.__webglFramebuffer,w,0);else if(F){v.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[tt]),v.__webglDepthbuffer[tt]===void 0)v.__webglDepthbuffer[tt]=n.createRenderbuffer(),Li(v.__webglDepthbuffer[tt],w,!1);else{let K=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=v.__webglDepthbuffer[tt];n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,rt)}}else if(w.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Li(v.__webglDepthbuffer,w,!1);else{let K=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,rt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Si(w,v,F){let tt=i.get(w);v!==void 0&&_e(tt.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&hi(w)}function bi(w){let v=w.texture,F=i.get(w),tt=i.get(v);w.addEventListener("dispose",B),N(w);let K=w.textures,rt=w.isWebGLCubeRenderTarget===!0,lt=K.length>1;if(lt||(tt.__webglTexture===void 0&&(tt.__webglTexture=n.createTexture()),tt.__version=v.version,a.memory.textures++),rt){F.__webglFramebuffer=[];for(let X=0;X<6;X++)if(v.mipmaps.length>0){F.__webglFramebuffer[X]=[];for(let Y=0;Y<v.mipmaps.length;Y++)F.__webglFramebuffer[X][Y]=n.createFramebuffer()}else F.__webglFramebuffer[X]=n.createFramebuffer()}else{if(v.mipmaps.length>0){F.__webglFramebuffer=[];for(let X=0;X<v.mipmaps.length;X++)F.__webglFramebuffer[X]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if(lt)for(let X=0,Y=K.length;X<Y;X++){let at=i.get(K[X]);at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture(),a.memory.textures++)}if(w.samples>0&&ot(w)===!1){F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let X=0;X<K.length;X++){let Y=K[X];F.__webglColorRenderbuffer[X]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[X]);let at=r.convert(Y.format,Y.colorSpace),yt=r.convert(Y.type),R=S(Y.internalFormat,at,yt,Y.normalized,Y.colorSpace,w.isXRRenderTarget===!0),q=Me(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,q,R,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+X,n.RENDERBUFFER,F.__webglColorRenderbuffer[X])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),Li(F.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(rt){e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture),oe(n.TEXTURE_CUBE_MAP,v);for(let X=0;X<6;X++)if(v.mipmaps.length>0)for(let Y=0;Y<v.mipmaps.length;Y++)_e(F.__webglFramebuffer[X][Y],w,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+X,Y);else _e(F.__webglFramebuffer[X],w,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);E(v)?T(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(lt){for(let X=0,Y=K.length;X<Y;X++){let at=K[X],yt=i.get(at),R=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(R=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(R,yt.__webglTexture),oe(R,at),_e(F.__webglFramebuffer,w,at,n.COLOR_ATTACHMENT0+X,R,0),E(at)&&T(R)}e.unbindTexture()}else{let X=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(X=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(X,tt.__webglTexture),oe(X,v),v.mipmaps.length>0)for(let Y=0;Y<v.mipmaps.length;Y++)_e(F.__webglFramebuffer[Y],w,v,n.COLOR_ATTACHMENT0,X,Y);else _e(F.__webglFramebuffer,w,v,n.COLOR_ATTACHMENT0,X,0);E(v)?T(X):v.mipmaps.length>0&&n.texParameteri(X,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}w.depthBuffer&&hi(w)}function L(w){let v=w.textures;for(let F=0,tt=v.length;F<tt;F++){let K=v[F];if(E(K)&&K.mipmapsAutoUpdate===!0){let rt=A(w),lt=i.get(K).__webglTexture;e.bindTexture(rt,lt),T(rt),e.unbindTexture()}}}let wi=[];function ye(w){if(w.samples>0){if(ot(w)===!1){let v=w.textures,F=w.width,tt=w.height,K=n.COLOR_BUFFER_BIT,rt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=i.get(w),X=v.length>1;if(X)for(let at=0;at<v.length;at++)e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let at=0;at<v.length;at++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(K|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(K|=n.STENCIL_BUFFER_BIT)),X){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,lt.__webglColorRenderbuffer[at]);let yt=i.get(v[at]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,yt,0)}n.blitFramebuffer(0,0,F,tt,0,0,F,tt,K,n.NEAREST),l===!0&&(wi.length=0,wi.push(n.COLOR_ATTACHMENT0+at),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&wi.push(rt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,wi))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),X)for(let at=0;at<v.length;at++){e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.RENDERBUFFER,lt.__webglColorRenderbuffer[at]);let yt=i.get(v[at]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.TEXTURE_2D,yt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let v=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Me(w){return Math.min(s.maxSamples,w.samples)}function ot(w){let v=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Fe(w){let v=a.render.frame;d.get(w)!==v&&(d.set(w,v),w.update())}function Dt(w,v){let F=w.colorSpace,tt=w.format,K=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||F!==es&&F!==vn&&(Qt.getTransfer(F)===re?(tt!==Wi||K!==mi)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ut("WebGLTextures: Unsupported texture color space:",F)),v}function Vt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Zt,this.resetTextureUnits=Q,this.getTextureUnits=dt,this.setTextureUnits=_t,this.setTexture2D=gt,this.setTexture2DArray=St,this.setTexture3D=Pt,this.setTextureCube=xt,this.rebindTextures=Si,this.setupRenderTarget=bi,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=hi,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=ot,this.dispose=G}function bx(n,t){function e(i,s=vn){let r,a=Qt.getTransfer(s);if(i===mi)return n.UNSIGNED_BYTE;if(i===ho)return n.UNSIGNED_SHORT_4_4_4_4;if(i===uo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===vc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===_c)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===gc)return n.BYTE;if(i===xc)return n.SHORT;if(i===$s)return n.UNSIGNED_SHORT;if(i===co)return n.INT;if(i===Hi)return n.UNSIGNED_INT;if(i===Ci)return n.FLOAT;if(i===gi)return n.HALF_FLOAT;if(i===yc)return n.ALPHA;if(i===Mc)return n.RGB;if(i===Wi)return n.RGBA;if(i===ji)return n.DEPTH_COMPONENT;if(i===sn)return n.DEPTH_STENCIL;if(i===Sc)return n.RED;if(i===fo)return n.RED_INTEGER;if(i===Un)return n.RG;if(i===po)return n.RG_INTEGER;if(i===mo)return n.RGBA_INTEGER;if(i===Pr||i===Ir||i===Lr||i===Dr)if(a===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Pr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Pr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ir)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Lr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===go||i===xo||i===vo||i===_o)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===go)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_o)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yo||i===Mo||i===So||i===bo||i===wo||i===Nr||i===To)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===yo||i===Mo)return a===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===So)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===bo)return r.COMPRESSED_R11_EAC;if(i===wo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Nr)return r.COMPRESSED_RG11_EAC;if(i===To)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Eo||i===Ao||i===Ro||i===Co||i===Po||i===Io||i===Lo||i===Do||i===No||i===Uo||i===Fo||i===Oo||i===Bo||i===zo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Eo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ao)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ro)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Co)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Po)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Io)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Lo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Do)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===No)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Uo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Oo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===zo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ko||i===Vo||i===Go)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ko)return a===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Go)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ho||i===Wo||i===Ur||i===qo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ho)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Wo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ur)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===qo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ls?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var wx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tx=`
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

}`,Hc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new yr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new be({vertexShader:wx,fragmentShader:Tx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xe(new Gi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wc=class extends tn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,m=null,u=null,p=null,x=null,y=typeof XRWebGLBinding<"u",h=new Hc,f={},M=e.getContextAttributes(),E=null,T=null,A=[],S=[],g=new Wt,b=null,N=null,C=new ti;C.viewport=new ie;let D=new ti;D.viewport=new ie;let B=[C,D],I=new ro,U=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let gt=A[J];return gt===void 0&&(gt=new ks,A[J]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(J){let gt=A[J];return gt===void 0&&(gt=new ks,A[J]=gt),gt.getGripSpace()},this.getHand=function(J){let gt=A[J];return gt===void 0&&(gt=new ks,A[J]=gt),gt.getHandSpace()};function $(J){let gt=S.indexOf(J.inputSource);if(gt===-1)return;let St=A[gt];St!==void 0&&(St.update(J.inputSource,J.frame,c||a),St.dispatchEvent({type:J.type,data:J.inputSource}))}function V(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",Z);for(let J=0;J<A.length;J++){let gt=S[J];gt!==null&&(S[J]=null,A[J].disconnect(gt))}U=null,G=null,h.reset();for(let J in f)delete f[J];if(t.setRenderTarget(E),p=null,u=null,m=null,s=null,T=null,Zt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(g.width,g.height,!1),N!==null){let J=N.camera;J.fov=N.fov,J.zoom=N.zoom,J.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return m===null&&y&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",V),s.addEventListener("inputsourceschange",Z),M.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Pt=null,xt=null;M.depth&&(xt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=M.stencil?sn:ji,Pt=M.stencil?ls:Hi);let Gt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};m=this.getBinding(),u=m.createProjectionLayer(Gt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),T=new Be(u.textureWidth,u.textureHeight,{format:Wi,type:mi,depthTexture:new Vi(u.textureWidth,u.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let St={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new Be(p.framebufferWidth,p.framebufferHeight,{format:Wi,type:mi,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Zt.setContext(s),Zt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function Z(J){for(let gt=0;gt<J.removed.length;gt++){let St=J.removed[gt],Pt=S.indexOf(St);Pt>=0&&(S[Pt]=null,A[Pt].disconnect(St))}for(let gt=0;gt<J.added.length;gt++){let St=J.added[gt],Pt=S.indexOf(St);if(Pt===-1){for(let Gt=0;Gt<A.length;Gt++)if(Gt>=S.length){S.push(St),Pt=Gt;break}else if(S[Gt]===null){S[Gt]=St,Pt=Gt;break}if(Pt===-1)break}let xt=A[Pt];xt&&xt.connect(St)}}function W(J,gt){gt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(gt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let gt=J.near,St=J.far;h.texture!==null&&(h.depthNear>0&&(gt=h.depthNear),h.depthFar>0&&(St=h.depthFar)),I.near=D.near=C.near=gt,I.far=D.far=C.far=St,(U!==I.near||G!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,G=I.far),I.layers.mask=J.layers.mask|6,C.layers.mask=I.layers.mask&-5,D.layers.mask=I.layers.mask&-3;let Pt=J.parent,xt=I.cameras;W(I,Pt);for(let Gt=0;Gt<xt.length;Gt++)W(xt[Gt],Pt);I.projectionMatrix.copy(C.projectionMatrix),I.projectionMatrixInverse.copy(C.projectionMatrixInverse),N===null&&J.isPerspectiveCamera&&(N={camera:J,fov:J.fov,zoom:J.zoom}),Q(J,I,Pt)};function Q(J,gt,St){St===null?J.matrix.copy(gt.matrixWorld):(J.matrix.copy(St.matrixWorld),J.matrix.invert(),J.matrix.multiply(gt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(gt.projectionMatrix),J.projectionMatrixInverse.copy(gt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ba*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(I)},this.getCameraTexture=function(J){return f[J]};let dt=null;function _t(J,gt){if(d=gt.getViewerPose(c||a),x=gt,d!==null){let St=d.views;p!==null&&(t.setRenderTargetFramebuffer(T,p.framebuffer),t.setRenderTarget(T));let Pt=!1;St.length!==I.cameras.length&&(I.cameras.length=0,Pt=!0);for(let Lt=0;Lt<St.length;Lt++){let oe=St[Lt],ve=null;if(p!==null)ve=p.getViewport(oe);else{let We=m.getViewSubImage(u,oe);ve=We.viewport,Lt===0&&(t.setRenderTargetTextures(T,We.colorTexture,We.depthStencilTexture),t.setRenderTarget(T))}let Jt=B[Lt];Jt===void 0&&(Jt=new ti,Jt.layers.enable(Lt),Jt.viewport=new ie,B[Lt]=Jt),Jt.matrix.fromArray(oe.transform.matrix),Jt.matrix.decompose(Jt.position,Jt.quaternion,Jt.scale),Jt.projectionMatrix.fromArray(oe.projectionMatrix),Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(),Jt.viewport.set(ve.x,ve.y,ve.width,ve.height),Lt===0&&(I.matrix.copy(Jt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Pt===!0&&I.cameras.push(Jt)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){m=i.getBinding();let Lt=m.getDepthInformation(St[0]);Lt&&Lt.isValid&&Lt.texture&&h.init(Lt,s.renderState)}if(xt&&xt.includes("camera-access")&&y){t.state.unbindTexture(),m=i.getBinding();for(let Lt=0;Lt<St.length;Lt++){let oe=St[Lt].camera;if(oe){let ve=f[oe];ve||(ve=new yr,f[oe]=ve);let Jt=m.getCameraImage(oe);ve.sourceTexture=Jt}}}}for(let St=0;St<A.length;St++){let Pt=S[St],xt=A[St];Pt!==null&&xt!==void 0&&xt.update(Pt,gt,c||a)}dt&&dt(J,gt),gt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:gt}),x=null}let Zt=new sd;Zt.setAnimationLoop(_t),this.setAnimationLoop=function(J){dt=J},this.dispose=function(){}}},Ex=new Se,pd=new zt;pd.set(-1,0,0,0,1,0,0,0,1);function Ax(n,t){function e(h,f){h.matrixAutoUpdate===!0&&h.updateMatrix(),f.value.copy(h.matrix)}function i(h,f){f.color.getRGB(h.fogColor.value,Pc(n)),f.isFog?(h.fogNear.value=f.near,h.fogFar.value=f.far):f.isFogExp2&&(h.fogDensity.value=f.density)}function s(h,f,M,E,T){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(h,f):f.isMeshLambertMaterial?(r(h,f),f.envMap&&(h.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(h,f),m(h,f)):f.isMeshPhongMaterial?(r(h,f),d(h,f),f.envMap&&(h.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(h,f),u(h,f),f.isMeshPhysicalMaterial&&p(h,f,T)):f.isMeshMatcapMaterial?(r(h,f),x(h,f)):f.isMeshDepthMaterial?r(h,f):f.isMeshDistanceMaterial?(r(h,f),y(h,f)):f.isMeshNormalMaterial?r(h,f):f.isLineBasicMaterial?(a(h,f),f.isLineDashedMaterial&&o(h,f)):f.isPointsMaterial?l(h,f,M,E):f.isSpriteMaterial?c(h,f):f.isShadowMaterial?(h.color.value.copy(f.color),h.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(h,f){h.opacity.value=f.opacity,f.color&&h.diffuse.value.copy(f.color),f.emissive&&h.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(h.map.value=f.map,e(f.map,h.mapTransform)),f.alphaMap&&(h.alphaMap.value=f.alphaMap,e(f.alphaMap,h.alphaMapTransform)),f.bumpMap&&(h.bumpMap.value=f.bumpMap,e(f.bumpMap,h.bumpMapTransform),h.bumpScale.value=f.bumpScale,f.side===ii&&(h.bumpScale.value*=-1)),f.normalMap&&(h.normalMap.value=f.normalMap,e(f.normalMap,h.normalMapTransform),h.normalScale.value.copy(f.normalScale),f.side===ii&&h.normalScale.value.negate()),f.displacementMap&&(h.displacementMap.value=f.displacementMap,e(f.displacementMap,h.displacementMapTransform),h.displacementScale.value=f.displacementScale,h.displacementBias.value=f.displacementBias),f.emissiveMap&&(h.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,h.emissiveMapTransform)),f.specularMap&&(h.specularMap.value=f.specularMap,e(f.specularMap,h.specularMapTransform)),f.alphaTest>0&&(h.alphaTest.value=f.alphaTest);let M=t.get(f),E=M.envMap,T=M.envMapRotation;E&&(h.envMap.value=E,h.envMapRotation.value.setFromMatrix4(Ex.makeRotationFromEuler(T)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&h.envMapRotation.value.premultiply(pd),h.reflectivity.value=f.reflectivity,h.ior.value=f.ior,h.refractionRatio.value=f.refractionRatio),f.lightMap&&(h.lightMap.value=f.lightMap,h.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,h.lightMapTransform)),f.aoMap&&(h.aoMap.value=f.aoMap,h.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,h.aoMapTransform))}function a(h,f){h.diffuse.value.copy(f.color),h.opacity.value=f.opacity,f.map&&(h.map.value=f.map,e(f.map,h.mapTransform))}function o(h,f){h.dashSize.value=f.dashSize,h.totalSize.value=f.dashSize+f.gapSize,h.scale.value=f.scale}function l(h,f,M,E){h.diffuse.value.copy(f.color),h.opacity.value=f.opacity,h.size.value=f.size*M,h.scale.value=E*.5,f.map&&(h.map.value=f.map,e(f.map,h.uvTransform)),f.alphaMap&&(h.alphaMap.value=f.alphaMap,e(f.alphaMap,h.alphaMapTransform)),f.alphaTest>0&&(h.alphaTest.value=f.alphaTest)}function c(h,f){h.diffuse.value.copy(f.color),h.opacity.value=f.opacity,h.rotation.value=f.rotation,f.map&&(h.map.value=f.map,e(f.map,h.mapTransform)),f.alphaMap&&(h.alphaMap.value=f.alphaMap,e(f.alphaMap,h.alphaMapTransform)),f.alphaTest>0&&(h.alphaTest.value=f.alphaTest)}function d(h,f){h.specular.value.copy(f.specular),h.shininess.value=Math.max(f.shininess,1e-4)}function m(h,f){f.gradientMap&&(h.gradientMap.value=f.gradientMap)}function u(h,f){h.metalness.value=f.metalness,f.metalnessMap&&(h.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,h.metalnessMapTransform)),h.roughness.value=f.roughness,f.roughnessMap&&(h.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,h.roughnessMapTransform)),f.envMap&&(h.envMapIntensity.value=f.envMapIntensity)}function p(h,f,M){h.ior.value=f.ior,f.diffuseRoughness>0&&(h.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(h.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,h.diffuseRoughnessMapTransform))),f.sheen>0&&(h.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),h.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(h.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,h.sheenColorMapTransform)),f.sheenRoughnessMap&&(h.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,h.sheenRoughnessMapTransform))),f.clearcoat>0&&(h.clearcoat.value=f.clearcoat,h.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(h.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,h.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(h.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ii&&h.clearcoatNormalScale.value.negate())),f.dispersion>0&&(h.dispersion.value=f.dispersion),f.retroreflectivity>0&&(h.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(h.iridescence.value=f.iridescence,h.iridescenceIOR.value=f.iridescenceIOR,h.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,h.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(h.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,h.iridescenceMapTransform)),f.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),f.transmission>0&&(h.transmission.value=f.transmission,h.transmissionSamplerMap.value=M.texture,h.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(h.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,h.transmissionMapTransform)),h.thickness.value=f.thickness,f.thicknessMap&&(h.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=f.attenuationDistance,h.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(h.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(h.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=f.specularIntensity,h.specularColor.value.copy(f.specularColor),f.specularColorMap&&(h.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,h.specularColorMapTransform)),f.specularIntensityMap&&(h.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,h.specularIntensityMapTransform))}function x(h,f){f.matcap&&(h.matcap.value=f.matcap)}function y(h,f){let M=t.get(f).light;h.referencePosition.value.setFromMatrixPosition(M.matrixWorld),h.nearDistance.value=M.shadow.camera.near,h.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Rx(n,t,e,i){let s={},r={};function a(M,E){let T=E.program;i.uniformBlockBinding(M,T,s[M.id])}function o(M,E){let T=s[M.id];T===void 0&&(x(M),T=l(M),s[M.id]=T,M.addEventListener("dispose",h));let A=E.program;i.updateUBOMapping(M,A);let S=t.render.frame;r[M.id]!==S&&(c(M),r[M.id]=S)}function l(M){let E=n.createBuffer(),T=M.__size,A=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,T,A),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function c(M){let E=s[M.id],T=M.uniforms,A=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let S=0,g=T.length;S<g;S++){let b=T[S];if(Array.isArray(b))for(let N=0,C=b.length;N<C;N++)d(b[N],S,N,A);else d(b,S,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(M,E,T,A){if(u(M,E,T,A)===!0){let S=M.__offset,g=M.value;if(Array.isArray(g)){let b=0;for(let N=0;N<g.length;N++){let C=g[N],D=y(C,!0);m(C,M.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else m(g,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,M.__data)}}function m(M,E,T){typeof M=="number"||typeof M=="boolean"?E[T]=M:M.isMatrix3?(E[T]=M.elements[0],E[T+1]=M.elements[1],E[T+2]=M.elements[2],E[T+3]=0,E[T+4]=M.elements[3],E[T+5]=M.elements[4],E[T+6]=M.elements[5],E[T+7]=0,E[T+8]=M.elements[6],E[T+9]=M.elements[7],E[T+10]=M.elements[8],E[T+11]=0):ArrayBuffer.isView(M)?E.set(M.subarray(0,E.length-T),T):M.toArray(E,T)}function u(M,E,T,A){let S=M.value,g=E+"_"+T;if(Array.isArray(S)){A[g]===void 0&&(A[g]=[]);let b=A[g],N=!1;for(let C=0;C<S.length;C++)p(S[C],b,C)===!0&&(N=!0);return N}return p(S,A,g)}function p(M,E,T){if(E[T]===void 0)return typeof M=="number"||typeof M=="boolean"?E[T]=M:ArrayBuffer.isView(M)?E[T]=M.slice():E[T]=M.clone(),!0;{let A=E[T];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return E[T]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(A.equals(M)===!1)return A.copy(M),!0}}return!1}function x(M){let E=M.uniforms,T=0,A=16;for(let g=0,b=E.length;g<b;g++){let N=Array.isArray(E[g])?E[g]:[E[g]];for(let C=0,D=N.length;C<D;C++){let B=N[C],I=Array.isArray(B.value)?B.value:[B.value],U=Array.isArray(E[g])||Array.isArray(B.value),G=T;for(let V=0,Z=I.length;V<Z;V++){let W=I[V],Q=y(W,U),dt=T%A,_t=dt%Q.boundary,Zt=dt+_t;T+=_t,Zt!==0&&A-Zt<Q.storage&&(T+=A-Zt),V===0&&(G=T),T+=Q.storage}let $=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new $((T-G)/Float32Array.BYTES_PER_ELEMENT),B.__offset=G}}let S=T%A;return S>0&&(T+=A-S),M.__size=T,M.__cache={},this}function y(M,E){let T={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(T.boundary=4,T.storage=4):M.isVector2?(T.boundary=8,T.storage=8):M.isVector3||M.isColor?(T.boundary=16,T.storage=12):M.isVector4?(T.boundary=16,T.storage=16):M.isMatrix3?(T.boundary=16,T.storage=48):M.isMatrix4?(T.boundary=16,T.storage=64):M.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(T.boundary=16,T.storage=M.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",M),E===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function h(M){let E=M.target;E.removeEventListener("dispose",h),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function f(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:f}}var Cx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),rn=null;function Px(){return rn===null&&(rn=new Wa(Cx,16,16,Un,gi),rn.name="DFG_LUT",rn.minFilter=De,rn.magFilter=De,rn.wrapS=Ki,rn.wrapT=Ki,rn.generateMipmaps=!1,rn.needsUpdate=!0),rn}var Qo=class{constructor(t={}){let{canvas:e=Cu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:u=!1,outputBufferType:p=mi}=t;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;let y=p,h=new Set([mo,po,fo]),f=new Set([mi,Hi,$s,ls,ho,uo]),M=new Uint32Array(4),E=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,g=[],b=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,B=null,I=null,U=null,G=null;this._outputColorSpace=je;let $=0,V=0,Z=null,W=-1,Q=null,dt=new ie,_t=new ie,Zt=null,J=new ee(0),gt=0,St=e.width,Pt=e.height,xt=1,Gt=null,Pe=null,Lt=new ie(0,0,St,Pt),oe=new ie(0,0,St,Pt),ve=!1,Jt=new ss,We=new qa,Ee=!1,Mi=!1,_e=new Se,Li=new k,qe=new ie,hi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Si=!1;function bi(){return Z===null?xt:1}let L=i;function wi(_,P){return e.getContext(_,P)}let ye,Me,ot,Fe,Dt,Vt,w,v,F,tt,K,rt,lt,X,Y,at,yt,R,q,et,st,ut,ft;try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ht,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",pt,!1),L===null){let P="webgl2";if(L=wi(P,_),L===null)throw wi(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Nt()}catch(_){throw e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),Ut("WebGLRenderer: "+_.message),_}function Nt(){ye=new Vg(L),ye.init(),st=new bx(L,ye),Me=new Pg(L,ye,t,st),ot=new Mx(L,ye),Me.reversedDepthBuffer&&u&&ot.buffers.depth.setReversed(!0),I=L.createFramebuffer(),U=L.createFramebuffer(),G=L.createFramebuffer(),Fe=new Wg(L),Dt=new ox,Vt=new Sx(L,ye,ot,Dt,Me,st,Fe),w=new kg(C),v=new Hf(L),ut=new Rg(L,v),F=new Gg(L,v,Fe,ut),tt=new Xg(L,F,v,ut,Fe),R=new qg(L,Me,Vt),Y=new Ig(Dt),K=new ax(C,w,ye,Me,ut,Y),rt=new Ax(C,Dt),lt=new cx,X=new mx(ye),yt=new Ag(C,w,ot,tt,x,l),at=new yx(C,tt,Me),ft=new Rx(L,Fe,Me,ot),q=new Cg(L,ye,Fe),et=new Hg(L,ye,Fe),Fe.programs=K.programs,C.capabilities=Me,C.extensions=ye,C.properties=Dt,C.renderLists=lt,C.shadowMap=at,C.state=ot,C.info=Fe}y!==mi&&(N=new $g(y,e.width,e.height,o,s,r));let it=new Wc(C,L);this.xr=it,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let _=ye.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=ye.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(_){_===void 0||_===xt||(xt=_,this.setSize(St,Pt,!1))},this.getSize=function(_){return _.set(St,Pt)},this.setSize=function(_,P,H=!0){if(it.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}St=_,Pt=P,e.width=Math.floor(_*xt),e.height=Math.floor(P*xt),H===!0&&(e.style.width=_+"px",e.style.height=P+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,_,P)},this.getDrawingBufferSize=function(_){return _.set(St*xt,Pt*xt).floor()},this.setDrawingBufferSize=function(_,P,H){St=_,Pt=P,xt=H,e.width=Math.floor(_*H),e.height=Math.floor(P*H),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,_,P)},this.setEffects=function(_){if(y===mi){Ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let P=0;P<_.length;P++)if(_[P].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(dt)},this.getViewport=function(_){return _.copy(Lt)},this.setViewport=function(_,P,H,O){_.isVector4?Lt.set(_.x,_.y,_.z,_.w):Lt.set(_,P,H,O),ot.viewport(dt.copy(Lt).multiplyScalar(bi()).round())},this.getScissor=function(_){return _.copy(oe)},this.setScissor=function(_,P,H,O){_.isVector4?oe.set(_.x,_.y,_.z,_.w):oe.set(_,P,H,O),ot.scissor(_t.copy(oe).multiplyScalar(bi()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(_){ot.setScissorTest(ve=_)},this.setOpaqueSort=function(_){Gt=_},this.setTransparentSort=function(_){Pe=_},this.getClearColor=function(_){return _.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(_=!0,P=!0,H=!0){let O=0;if(_){let z=!1;if(Z!==null){let ct=Z.texture.format;z=h.has(ct)}if(z){let ct=Z.texture.type,bt=f.has(ct),ht=yt.getClearColor(),vt=yt.getClearAlpha(),Ct=ht.r,Ot=ht.g,Kt=ht.b;bt?(M[0]=Ct,M[1]=Ot,M[2]=Kt,M[3]=vt,L.clearBufferuiv(L.COLOR,0,M)):(E[0]=Ct,E[1]=Ot,E[2]=Kt,E[3]=vt,L.clearBufferiv(L.COLOR,0,E))}else O|=L.COLOR_BUFFER_BIT}P&&(O|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(O|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&L.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),B=_},this.dispose=function(){e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),N!==null&&N.dispose(),yt.dispose(),lt.dispose(),X.dispose(),Vt.dispose(),Dt.dispose(),w.dispose(),tt.dispose(),F.dispose(),ut.dispose(),ft.dispose(),K.dispose(),it.dispose(),it.removeEventListener("sessionstart",xh),it.removeEventListener("sessionend",vh),Yn.stop()};function Ht(_){_.preventDefault(),Rc("WebGLRenderer: Context Lost."),D=!0}function Et(){Rc("WebGLRenderer: Context Restored."),D=!1;let _=Fe.autoReset,P=at.enabled,H=at.autoUpdate,O=at.needsUpdate,z=at.type;Nt(),Fe.autoReset=_,at.enabled=P,at.autoUpdate=H,at.needsUpdate=O,at.type=z}function pt(_){Ut("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function qt(_){let P=_.target;P.removeEventListener("dispose",qt),Ie(P)}function Ie(_){Di(_),Dt.remove(_)}function Di(_){let P=Dt.get(_).programs;P!==void 0&&(P.forEach(function(H){K.releaseProgram(H)}),(_.isShaderMaterial||_.isNodeMaterial)&&K.releaseShaderCache(_))}this.renderBufferDirect=function(_,P,H,O,z,ct){P===null&&(P=hi);let bt=z.isMesh&&z.matrixWorld.determinantAffine()<0,ht=Kd(_,P,H,O,z);ot.setMaterial(O,bt);let vt=H.index,Ct=1;if(O.wireframe===!0){if(vt=F.getWireframeAttribute(H),vt===void 0)return;Ct=2}let Ot=H.drawRange,Kt=H.attributes.position,Tt=Ot.start*Ct,$t=(Ot.start+Ot.count)*Ct;ct!==null&&(Tt=Math.max(Tt,ct.start*Ct),$t=Math.min($t,(ct.start+ct.count)*Ct)),vt!==null?(Tt=Math.max(Tt,0),$t=Math.min($t,vt.count)):Kt!=null&&(Tt=Math.max(Tt,0),$t=Math.min($t,Kt.count));let Ae=$t-Tt;if(Ae<0||Ae===1/0)return;ut.setup(z,O,ht,H,vt);let de,ue=q;if(vt!==null&&(de=v.get(vt),ue=et,ue.setIndex(de)),z.isMesh)O.wireframe===!0?(ot.setLineWidth(O.wireframeLinewidth*bi()),ue.setMode(L.LINES)):ue.setMode(L.TRIANGLES);else if(z.isLine){let Ye=O.linewidth;Ye===void 0&&(Ye=1),ot.setLineWidth(Ye*bi()),z.isLineSegments?ue.setMode(L.LINES):z.isLineLoop?ue.setMode(L.LINE_LOOP):ue.setMode(L.LINE_STRIP)}else z.isPoints?ue.setMode(L.POINTS):z.isSprite&&ue.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))ue.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ye=z._multiDrawStarts,wt=z._multiDrawCounts,Qe=z._multiDrawCount,se=vt?v.get(vt).bytesPerElement:1,$n=Dt.get(O).currentProgram.getUniforms();for(let $e=0;$e<Qe;$e++)$n.setValue(L,"_gl_DrawID",$e),ue.render(Ye[$e]/se,wt[$e])}else if(z.isInstancedMesh)ue.renderInstances(Tt,Ae,z.count);else if(H.isInstancedBufferGeometry){let Ye=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,wt=Math.min(H.instanceCount,Ye);ue.renderInstances(Tt,Ae,wt)}else ue.render(Tt,Ae)};function gh(_,P,H,O){B!==null&&_.isNodeMaterial&&B.setObject(O,_),Ee===!0&&Y.setState(_,H,!1),_.transparent===!0&&_.side===li&&_.forceSinglePass===!1?(_.side=ii,_.needsUpdate=!0,rr(_,P,O),_.side=Ai,_.needsUpdate=!0,rr(_,P,O),_.side=li):rr(_,P,O)}this.compile=function(_,P,H=null){H===null&&(H=_),B!==null&&B.renderStart(_,P,H),S=X.get(H),S.init(P),b.push(S),H.traverseVisible(function(z){z.isLight&&z.layers.test(P.layers)&&(S.pushLight(z),z.castShadow&&S.pushShadow(z))}),_!==H&&_.traverseVisible(function(z){z.isLight&&z.layers.test(P.layers)&&(S.pushLight(z),z.castShadow&&S.pushShadow(z))}),S.setupLights(),B!==null&&B.updateLights(S.state.lightsArray),Mi=this.localClippingEnabled,Ee=Y.init(this.clippingPlanes,Mi),Ee===!0&&Y.setGlobalState(this.clippingPlanes,P),B!==null&&at.render(S.state.shadowsArray,H,P);let O=new Set;return _.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ct=z.material;if(ct)if(Array.isArray(ct))for(let bt=0;bt<ct.length;bt++){let ht=ct[bt];gh(ht,H,P,z),O.add(ht)}else gh(ct,H,P,z),O.add(ct)}),S=b.pop(),B!==null&&B.renderEnd(),O},this.compileAsync=function(_,P,H=null){let O=this.compile(_,P,H);return new Promise(z=>{function ct(){if(O.forEach(function(bt){let vt=Dt.get(bt).currentProgram;(vt===void 0||vt.isReady())&&O.delete(bt)}),O.size===0){z(_);return}setTimeout(ct,10)}ye.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let bl=null;function Zd(_){bl&&bl(_)}function xh(){Yn.stop()}function vh(){Yn.start()}let Yn=new sd;Yn.setAnimationLoop(Zd),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(_){bl=_,it.setAnimationLoop(_),_===null?Yn.stop():Yn.start()},it.addEventListener("sessionstart",xh),it.addEventListener("sessionend",vh),this.render=function(_,P){if(P!==void 0&&P.isCamera!==!0){Ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;B!==null&&B.renderStart(_,P);let H=it.enabled===!0&&it.isPresenting===!0,O=N!==null&&(Z===null||H)&&N.begin(C,Z);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(P),P=it.getCamera()),_.isScene===!0&&_.onBeforeRender(C,_,P,Z),S=X.get(_,b.length),S.init(P),S.state.textureUnits=Vt.getTextureUnits(),b.push(S),_e.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?We.setFromArrayCamera(P):Jt.setFromProjectionMatrix(_e,Ei,P.reversedDepth),Mi=this.localClippingEnabled,Ee=Y.init(this.clippingPlanes,Mi),A=lt.get(_,g.length),A.init(),g.push(A),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let bt=C.xr.getDepthSensingMesh();bt!==null&&wl(bt,P,-1/0,C.sortObjects)}wl(_,P,0,C.sortObjects),A.finish(),B!==null&&B.updateLights(S.state.lightsArray),C.sortObjects===!0&&A.sort(Gt,Pe),Si=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Si&&yt.addToRenderList(A,_),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&Y.beginShadows();let z=S.state.shadowsArray;if(at.render(z,_,P),Ee===!0&&Y.endShadows(),(O&&N.hasRenderPass())===!1){let bt=A.opaque,ht=A.transmissive;if(S.setupLights(),P.isArrayCamera){let vt=P.cameras;if(ht.length>0)for(let Ct=0,Ot=vt.length;Ct<Ot;Ct++){let Kt=vt[Ct];yh(bt,ht,_,Kt)}Si&&yt.render(_);for(let Ct=0,Ot=vt.length;Ct<Ot;Ct++){let Kt=vt[Ct];_h(A,_,Kt,Kt.viewport)}}else ht.length>0&&yh(bt,ht,_,P),Si&&yt.render(_),_h(A,_,P)}Z!==null&&V===0&&(Vt.updateMultisampleRenderTarget(Z),Vt.updateRenderTargetMipmap(Z)),O&&N.end(C),_.isScene===!0&&_.onAfterRender(C,_,P),ut.resetDefaultState(),W=-1,Q=null,b.pop(),b.length>0?(S=b[b.length-1],Vt.setTextureUnits(S.state.textureUnits),Ee===!0&&Y.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,g.pop(),g.length>0?A=g[g.length-1]:A=null,B!==null&&B.renderEnd()};function wl(_,P,H,O){if(_.visible===!1)return;if(_.layers.test(P.layers)){if(_.isGroup)H=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(P);else if(_.isLight)S.pushLight(_),_.castShadow&&S.pushShadow(_);else if(_.isSprite){let bt=P.isArrayCamera?We:Jt;if(!_.frustumCulled||_.intersectsFrustum(bt)){O&&qe.setFromMatrixPosition(_.matrixWorld).applyMatrix4(_e);let ht=tt.update(_),vt=_.material;vt.visible&&A.push(_,ht,vt,H,qe.z,null,P)}}else if(_.isMesh||_.isLine||_.isPoints){let bt=P.isArrayCamera?We:Jt;if(!_.frustumCulled||_.intersectsFrustum(bt)){let ht=tt.update(_),vt=_.material;if(O&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),qe.copy(_.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),qe.copy(ht.boundingSphere.center)),qe.applyMatrix4(_.matrixWorld).applyMatrix4(_e)),Array.isArray(vt)){let Ct=ht.groups;for(let Ot=0,Kt=Ct.length;Ot<Kt;Ot++){let Tt=Ct[Ot],$t=vt[Tt.materialIndex];$t&&$t.visible&&A.push(_,ht,$t,H,qe.z,Tt,P)}}else vt.visible&&A.push(_,ht,vt,H,qe.z,null,P)}}}let ct=_.children;for(let bt=0,ht=ct.length;bt<ht;bt++)wl(ct[bt],P,H,O)}function _h(_,P,H,O){let{opaque:z,transmissive:ct,transparent:bt}=_;S.setupLightsView(H),Ee===!0&&Y.setGlobalState(C.clippingPlanes,H),O&&ot.viewport(dt.copy(O)),z.length>0&&Kr(z,P,H),ct.length>0&&Kr(ct,P,H),bt.length>0&&Kr(bt,P,H),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function yh(_,P,H,O){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[O.id]===void 0){let Tt=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[O.id]=new Be(1,1,{generateMipmaps:!0,type:Tt?gi:mi,minFilter:os,samples:Math.max(4,Me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qt.workingColorSpace})}let ct=S.state.transmissionRenderTarget[O.id],bt=O.viewport||dt;ct.setSize(bt.z*C.transmissionResolutionScale,bt.w*C.transmissionResolutionScale);let ht=C.getRenderTarget(),vt=C.getActiveCubeFace(),Ct=C.getActiveMipmapLevel();C.setRenderTarget(ct),C.getClearColor(J),gt=C.getClearAlpha(),gt<1&&C.setClearColor(16777215,.5),C.clear(),Si&&yt.render(H);let Ot=C.toneMapping;C.toneMapping=Ri;let Kt=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),S.setupLightsView(O),Ee===!0&&Y.setGlobalState(C.clippingPlanes,O),Kr(_,H,O),Vt.updateMultisampleRenderTarget(ct),Vt.updateRenderTargetMipmap(ct),ye.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let $t=0,Ae=P.length;$t<Ae;$t++){let de=P[$t],{object:ue,geometry:Ye,material:wt,group:Qe}=de;if(wt.side===li&&ue.layers.test(O.layers)){let se=wt.side;wt.side=ii,wt.needsUpdate=!0,Mh(ue,H,O,Ye,wt,Qe),wt.side=se,wt.needsUpdate=!0,Tt=!0}}Tt===!0&&(Vt.updateMultisampleRenderTarget(ct),Vt.updateRenderTargetMipmap(ct))}C.setRenderTarget(ht,vt,Ct),C.setClearColor(J,gt),Kt!==void 0&&(O.viewport=Kt),C.toneMapping=Ot}function Kr(_,P,H){let O=P.isScene===!0?P.overrideMaterial:null;for(let z=0,ct=_.length;z<ct;z++){let bt=_[z],{object:ht,geometry:vt,group:Ct}=bt,Ot=bt.material;Ot.allowOverride===!0&&O!==null&&(Ot=O),ht.layers.test(H.layers)&&Mh(ht,P,H,vt,Ot,Ct)}}function Mh(_,P,H,O,z,ct){B!==null&&z.isNodeMaterial&&B.setObject(_,z),_.onBeforeRender(C,P,H,O,z,ct),_.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),z.onBeforeRender(C,P,H,O,_,ct),z.transparent===!0&&z.side===li&&z.forceSinglePass===!1?(z.side=ii,z.needsUpdate=!0,C.renderBufferDirect(H,P,O,z,_,ct),z.side=Ai,z.needsUpdate=!0,C.renderBufferDirect(H,P,O,z,_,ct),z.side=li):C.renderBufferDirect(H,P,O,z,_,ct),_.onAfterRender(C,P,H,O,z,ct)}function Sh(_){let P=0;for(let H of _)H.texture!==null&&P++;return P}function rr(_,P,H){P.isScene!==!0&&(P=hi);let O=Dt.get(_),z=S.state.lights,ct=S.state.shadowsArray,bt=z.state.version,ht=K.getParameters(_,z.state,ct,P,H,S.state.lightProbeGridArray),vt=K.getProgramCacheKey(ht),Ct=O.programs;O.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,O.fog=P.fog;let Ot=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;O.envMap=w.get(_.envMap||O.environment,Ot),O.envMapRotation=O.environment!==null&&_.envMap===null?P.environmentRotation:_.envMapRotation,Ct===void 0&&(_.addEventListener("dispose",qt),Ct=new Map,O.programs=Ct,O.programVariants=new Map);let Kt=Ct.get(vt);if(Kt!==void 0){if(O.currentProgram===Kt&&O.lightsStateVersion===bt)return wh(_,ht),Kt}else ht.uniforms=K.getUniforms(_),B!==null&&_.isNodeMaterial&&B.build(_,H,ht),_.onBeforeCompile(ht,C),Kt=K.acquireProgram(ht,vt),Ct.set(vt,Kt),O.uniforms=ht.uniforms;let Tt=O.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Tt.clippingPlanes=Y.uniform),wh(_,ht),O.needsLights=jd(_),O.lightsStateVersion=bt,O.needsLights&&(Tt.ambientLightColor.value=z.state.ambient,Tt.sunLights.value=z.state.sun,Tt.sunLightShadows.value=z.state.sunShadow,Tt.directionalLights.value=z.state.directional,Tt.directionalLightShadows.value=z.state.directionalShadow,Tt.spotLights.value=z.state.spot,Tt.spotLightShadows.value=z.state.spotShadow,Tt.rectAreaLights.value=z.state.rectArea,Tt.ltc_1.value=z.state.rectAreaLTC1,Tt.ltc_2.value=z.state.rectAreaLTC2,Tt.pointLights.value=z.state.point,Tt.pointLightShadows.value=z.state.pointShadow,Tt.hemisphereLights.value=z.state.hemi,Tt.sunShadowMatrix.value=z.state.sunShadowMatrix,Tt.sunShadowCascade.value=z.state.sunShadowCascade,Tt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Tt.spotLightMatrix.value=z.state.spotLightMatrix,Tt.spotLightMap.value=z.state.spotLightMap,Tt.pointShadowMatrix.value=z.state.pointShadowMatrix),O.numLightProbeGrids=Sh(S.state.lightProbeGridArray),O.currentProgram=Kt,O.uniformsList=null,Kt}function Jd(_,P,H,O,z){let ct=Dt.get(_),bt=ct.currentProgram.id+","+O+","+z,ht=ct.programVariants.get(bt);return ht===void 0?(ht=rr(_,P,H),ct.programVariants.set(bt,ht)):(ct.currentProgram=ht,ct.uniformsList=null,ct.outputColorSpace=O,ct.toneMapping=z),ht}function bh(_){if(_.uniformsList===null){let P=_.currentProgram.getUniforms();_.uniformsList=Zs.seqWithValue(P.seq,_.uniforms)}return _.uniformsList}function wh(_,P){let H=Dt.get(_);H.outputColorSpace=P.outputColorSpace,H.batching=P.batching,H.batchingColor=P.batchingColor,H.instancing=P.instancing,H.instancingColor=P.instancingColor,H.instancingMorph=P.instancingMorph,H.skinning=P.skinning,H.morphTargets=P.morphTargets,H.morphNormals=P.morphNormals,H.morphColors=P.morphColors,H.morphTargetsCount=P.morphTargetsCount,H.numClippingPlanes=P.numClippingPlanes,H.numIntersection=P.numClipIntersection,H.vertexAlphas=P.vertexAlphas,H.vertexTangents=P.vertexTangents,H.toneMapping=P.toneMapping}function Kd(_,P,H,O,z){P.isScene!==!0&&(P=hi),Vt.resetTextureUnits();let ct=P.fog,bt=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?P.environment:null,ht=Z===null?C.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Qt.workingColorSpace,vt=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Ct=w.get(O.envMap||bt,vt),Ot=O.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Kt=!!H.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Tt=!!H.morphAttributes.position,$t=!!H.morphAttributes.normal,Ae=!!H.morphAttributes.color,de=Ri;O.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(de=C.toneMapping);let ue=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Ye=ue!==void 0?ue.length:0,wt=Dt.get(O),Qe=S.state.lights;if(Ee===!0&&(Mi===!0||_!==Q)){let me=_===Q&&O.id===W;Y.setState(O,_,me)}let se=!1,$n=!1;O.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==Qe.state.version||z.isBatchedMesh&&wt.batching===!1||!z.isBatchedMesh&&wt.batching===!0||z.isBatchedMesh&&wt.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&wt.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&wt.instancing===!1||!z.isInstancedMesh&&wt.instancing===!0||z.isSkinnedMesh&&wt.skinning===!1||!z.isSkinnedMesh&&wt.skinning===!0||z.isInstancedMesh&&wt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&wt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&wt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&wt.instancingMorph===!1&&z.morphTexture!==null||wt.envMap!==Ct||O.fog===!0&&wt.fog!==ct||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==Y.numPlanes||wt.numIntersection!==Y.numIntersection)||wt.vertexAlphas!==Ot||wt.vertexTangents!==Kt||wt.morphTargets!==Tt||wt.morphNormals!==$t||wt.morphColors!==Ae||wt.morphTargetsCount!==Ye||wt.numLightProbeGrids!==Sh(S.state.lightProbeGridArray)?se=!0:(wt.outputColorSpace!==ht||wt.toneMapping!==de)&&($n=!0):(se=!0,wt.__version=O.version);let $e=wt.currentProgram;(se===!0||$n===!0)&&($e=$n===!0?Jd(O,P,z,ht,de):rr(O,P,z),B&&O.isNodeMaterial&&B.onUpdateProgram(O,$e,wt));let Qr=!1,Sn=!1,Zn=!1,te=$e.getUniforms(),Ge=wt.uniforms;if(ot.useProgram($e.program)&&(Qr=!0,Sn=!0,Zn=!0),O.id!==W&&(W=O.id,Sn=!0),Qr||Q!==_){ot.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),te.setValue(L,"projectionMatrix",_.projectionMatrix),te.setValue(L,"viewMatrix",_.matrixWorldInverse);let Oe=te.map.cameraPosition;Oe!==void 0&&Oe.setValue(L,Li.setFromMatrixPosition(_.matrixWorld)),Me.logarithmicDepthBuffer&&te.setValue(L,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&te.setValue(L,"isOrthographic",_.isOrthographicCamera===!0),Q!==_&&(Q=_,Sn=!0,Zn=!0)}if(wt.needsLights&&(Qe.state.sunShadowMap.length>0&&te.setValue(L,"sunShadowMap",Qe.state.sunShadowMap,Vt),Qe.state.directionalShadowMap.length>0&&te.setValue(L,"directionalShadowMap",Qe.state.directionalShadowMap,Vt),Qe.state.spotShadowMap.length>0&&te.setValue(L,"spotShadowMap",Qe.state.spotShadowMap,Vt),Qe.state.pointShadowMap.length>0&&te.setValue(L,"pointShadowMap",Qe.state.pointShadowMap,Vt)),z.isSkinnedMesh){te.setOptional(L,z,"bindMatrix"),te.setOptional(L,z,"bindMatrixInverse");let me=z.skeleton;me&&(me.boneTexture===null&&me.computeBoneTexture(),te.setValue(L,"boneTexture",me.boneTexture,Vt))}z.isBatchedMesh&&(te.setOptional(L,z,"batchingTexture"),te.setValue(L,"batchingTexture",z._matricesTexture,Vt),te.setOptional(L,z,"batchingIdTexture"),te.setValue(L,"batchingIdTexture",z._indirectTexture,Vt),te.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&te.setValue(L,"batchingColorTexture",z._colorsTexture,Vt));let Ni=H.morphAttributes;if((Ni.position!==void 0||Ni.normal!==void 0||Ni.color!==void 0)&&R.update(z,H,$e),(Sn||wt.receiveShadow!==z.receiveShadow)&&(wt.receiveShadow=z.receiveShadow,te.setValue(L,"receiveShadow",z.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&P.environment!==null&&(Ge.envMapIntensity.value=P.environmentIntensity),Ge.dfgLUT!==void 0&&(Ge.dfgLUT.value=Px()),Sn){if(te.setValue(L,"toneMappingExposure",C.toneMappingExposure),wt.needsLights&&Qd(Ge,Zn),ct&&O.fog===!0&&rt.refreshFogUniforms(Ge,ct),rt.refreshMaterialUniforms(Ge,O,xt,Pt,S.state.transmissionRenderTarget[_.id]),wt.needsLights&&wt.numLightProbeGrids>0){let me=T,Oe=0;for(let $i of S.state.lightProbeGridArray)$i.texture!==null&&(me.textures[Oe]=$i.texture,me.min[Oe]=$i.boundingBox.min,me.max[Oe]=$i.boundingBox.max,me.resolution[Oe]=$i.resolution,me.intensity[Oe]=$i.intensity,Oe++);for(let $i in me)me[$i].length=Oe;Ge.probesSH.value=me.textures,Ge.probesMin.value=me.min,Ge.probesMax.value=me.max,Ge.probesResolution.value=me.resolution,Ge.probesIntensity.value=me.intensity}Zs.upload(L,bh(wt),Ge,Vt)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Zs.upload(L,bh(wt),Ge,Vt),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&te.setValue(L,"center",z.center),te.setValue(L,"modelViewMatrix",z.modelViewMatrix),te.setValue(L,"normalMatrix",z.normalMatrix),te.setValue(L,"modelMatrix",z.matrixWorld),O.uniformsGroups!==void 0){let me=O.uniformsGroups;for(let Oe=0,$i=me.length;Oe<$i;Oe++){let Eh=me[Oe];ft.update(Eh,$e),ft.bind(Eh,$e)}}return $e}function Qd(_,P){_.ambientLightColor.needsUpdate=P,_.sunLights.needsUpdate=P,_.sunLightShadows.needsUpdate=P,_.directionalLights.needsUpdate=P,_.directionalLightShadows.needsUpdate=P,_.pointLights.needsUpdate=P,_.pointLightShadows.needsUpdate=P,_.spotLights.needsUpdate=P,_.spotLightShadows.needsUpdate=P,_.rectAreaLights.needsUpdate=P,_.hemisphereLights.needsUpdate=P}function jd(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(_,P,H){let O=Dt.get(_);O.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Dt.get(_.texture).__webglTexture=P,Dt.get(_.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:H,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,P){let H=Dt.get(_);H.__webglFramebuffer=P,H.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(_,P=0,H=0){Z=_,$=P,V=H;let O=null,z=!1,ct=!1;if(_){let ht=Dt.get(_);if(ht.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(L.FRAMEBUFFER,ht.__webglFramebuffer),dt.copy(_.viewport),_t.copy(_.scissor),Zt=_.scissorTest,ot.viewport(dt),ot.scissor(_t),ot.setScissorTest(Zt),W=-1;return}else if(ht.__webglFramebuffer===void 0)Vt.setupRenderTarget(_);else if(ht.__hasExternalTextures)Vt.rebindTextures(_,Dt.get(_.texture).__webglTexture,Dt.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Ot=_.depthTexture;if(ht.__boundDepthTexture!==Ot){if(Ot!==null&&Dt.has(Ot)&&(_.width!==Ot.image.width||_.height!==Ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(_)}}let vt=_.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(ct=!0);let Ct=Dt.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Ct[P])?O=Ct[P][H]:O=Ct[P],z=!0):_.samples>0&&Vt.useMultisampledRTT(_)===!1?O=Dt.get(_).__webglMultisampledFramebuffer:Array.isArray(Ct)?O=Ct[H]:O=Ct,dt.copy(_.viewport),_t.copy(_.scissor),Zt=_.scissorTest}else dt.copy(Lt).multiplyScalar(xt).round(),_t.copy(oe).multiplyScalar(xt).round(),Zt=ve;if(H!==0&&(O=I),ot.bindFramebuffer(L.FRAMEBUFFER,O)&&ot.drawBuffers(_,O),ot.viewport(dt),ot.scissor(_t),ot.setScissorTest(Zt),z){let ht=Dt.get(_.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+P,ht.__webglTexture,H)}else if(ct){let ht=P;for(let vt=0;vt<_.textures.length;vt++){let Ct=Dt.get(_.textures[vt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+vt,Ct.__webglTexture,H,ht)}}else if(_!==null&&H!==0){let ht=Dt.get(_.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ht.__webglTexture,H)}W=-1};function Th(_){let P=Dt.get(_);return(P.__readFormat!==_.format||P.__readType!==_.type)&&(P.__readFormat=_.format,P.__readType=_.type,P.__formatReadable=Me.textureFormatReadable(_.format),P.__typeReadable=Me.textureTypeReadable(_.type)),P}this.readRenderTargetPixels=function(_,P,H,O,z,ct,bt,ht=0){if(!(_&&_.isWebGLRenderTarget)){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=Dt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&bt!==void 0&&(vt=vt[bt]),Array.isArray(vt)&&(vt=vt[0]),vt){let Ct=ot.getBoundFramebuffer(L.READ_FRAMEBUFFER);ot.bindFramebuffer(L.READ_FRAMEBUFFER,vt);try{let Ot=_.textures[ht],Kt=Ot.format,Tt=Ot.type;_.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ht);let $t=Th(Ot);if($t.__formatReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($t.__typeReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=_.width-O&&H>=0&&H<=_.height-z&&L.readPixels(P,H,O,z,st.convert(Kt),st.convert(Tt),ct)}finally{ot.bindFramebuffer(L.READ_FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(_,P,H,O,z,ct,bt,ht=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=Dt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&bt!==void 0&&(vt=vt[bt]),Array.isArray(vt)&&(vt=vt[0]),vt)if(P>=0&&P<=_.width-O&&H>=0&&H<=_.height-z){let Ct=ot.getBoundFramebuffer(L.READ_FRAMEBUFFER);ot.bindFramebuffer(L.READ_FRAMEBUFFER,vt);let Ot=_.textures[ht],Kt=Ot.format,Tt=Ot.type;_.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ht);let $t=Th(Ot);if($t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ae=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ae),L.bufferData(L.PIXEL_PACK_BUFFER,ct.byteLength,L.STREAM_READ),L.readPixels(P,H,O,z,st.convert(Kt),st.convert(Tt),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(L.READ_FRAMEBUFFER,Ct);let de=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Iu(L,de,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ae),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ct),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Ae),L.deleteSync(de),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,P=null,H=0){let O=Math.pow(2,-H),z=Math.floor(_.image.width*O),ct=Math.floor(_.image.height*O),bt=P!==null?P.x:0,ht=P!==null?P.y:0;Vt.setTexture2D(_,0),ot.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,H,0,0,bt,ht,z,ct),ot.unbindTexture()},this.copyTextureToTexture=function(_,P,H=null,O=null,z=0,ct=0){let bt,ht,vt,Ct,Ot,Kt,Tt,$t,Ae,de=_.isCompressedTexture?_.mipmaps[ct]:_.image;if(H!==null)bt=H.max.x-H.min.x,ht=H.max.y-H.min.y,vt=H.isBox3?H.max.z-H.min.z:1,Ct=H.min.x,Ot=H.min.y,Kt=H.isBox3?H.min.z:0;else{let te=Math.pow(2,-z);bt=Math.floor(_.width*te),ht=Math.floor(_.height*te),_.isDataArrayTexture?vt=de.depth:_.isData3DTexture?vt=Math.floor(de.depth*te):vt=1,Ct=0,Ot=0,Kt=0}O!==null?(Tt=O.x,$t=O.y,Ae=O.z):(Tt=0,$t=0,Ae=0);let ue=st.convert(P.format),Ye=st.convert(P.type),wt;P.isData3DTexture?(Vt.setTexture3D(P,0),wt=L.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Vt.setTexture2DArray(P,0),wt=L.TEXTURE_2D_ARRAY):(Vt.setTexture2D(P,0),wt=L.TEXTURE_2D),ot.activeTexture(L.TEXTURE0),ot.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,P.flipY),ot.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),ot.pixelStorei(L.UNPACK_ALIGNMENT,P.unpackAlignment);let Qe=ot.getParameter(L.UNPACK_ROW_LENGTH),se=ot.getParameter(L.UNPACK_IMAGE_HEIGHT),$n=ot.getParameter(L.UNPACK_SKIP_PIXELS),$e=ot.getParameter(L.UNPACK_SKIP_ROWS),Qr=ot.getParameter(L.UNPACK_SKIP_IMAGES);ot.pixelStorei(L.UNPACK_ROW_LENGTH,de.width),ot.pixelStorei(L.UNPACK_IMAGE_HEIGHT,de.height),ot.pixelStorei(L.UNPACK_SKIP_PIXELS,Ct),ot.pixelStorei(L.UNPACK_SKIP_ROWS,Ot),ot.pixelStorei(L.UNPACK_SKIP_IMAGES,Kt);let Sn=_.isDataArrayTexture||_.isData3DTexture,Zn=P.isDataArrayTexture||P.isData3DTexture;if(_.isDepthTexture){let te=Dt.get(_),Ge=Dt.get(P),Ni=Dt.get(te.__renderTarget),me=Dt.get(Ge.__renderTarget);ot.bindFramebuffer(L.READ_FRAMEBUFFER,Ni.__webglFramebuffer),ot.bindFramebuffer(L.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let Oe=0;Oe<vt;Oe++)Sn&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Dt.get(_).__webglTexture,z,Kt+Oe),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Dt.get(P).__webglTexture,ct,Ae+Oe)),L.blitFramebuffer(Ct,Ot,Ct+bt,Ot+ht,Tt,$t,Tt+bt,$t+ht,L.DEPTH_BUFFER_BIT,L.NEAREST);ot.bindFramebuffer(L.READ_FRAMEBUFFER,null),ot.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(z!==0||_.isRenderTargetTexture||Dt.has(_)){let te=Dt.get(_),Ge=Dt.get(P);ot.bindFramebuffer(L.READ_FRAMEBUFFER,U),ot.bindFramebuffer(L.DRAW_FRAMEBUFFER,G);for(let Ni=0;Ni<vt;Ni++)Sn?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,te.__webglTexture,z,Kt+Ni):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,te.__webglTexture,z),Zn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ge.__webglTexture,ct,Ae+Ni):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ge.__webglTexture,ct),z!==0?L.blitFramebuffer(Ct,Ot,Ct+bt,Ot+ht,Tt,$t,Tt+bt,$t+ht,L.COLOR_BUFFER_BIT,L.NEAREST):Zn?L.copyTexSubImage3D(wt,ct,Tt,$t,Ae+Ni,Ct,Ot,bt,ht):L.copyTexSubImage2D(wt,ct,Tt,$t,Ct,Ot,bt,ht);ot.bindFramebuffer(L.READ_FRAMEBUFFER,null),ot.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Zn?_.isDataTexture||_.isData3DTexture?L.texSubImage3D(wt,ct,Tt,$t,Ae,bt,ht,vt,ue,Ye,de.data):P.isCompressedArrayTexture?L.compressedTexSubImage3D(wt,ct,Tt,$t,Ae,de.width,de.height,vt,ue,de.data):L.texSubImage3D(wt,ct,Tt,$t,Ae,bt,ht,vt,ue,Ye,de):_.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ct,Tt,$t,bt,ht,ue,Ye,de.data):_.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ct,Tt,$t,de.width,de.height,ue,de.data):L.texSubImage2D(L.TEXTURE_2D,ct,Tt,$t,bt,ht,ue,Ye,de);ot.pixelStorei(L.UNPACK_ROW_LENGTH,Qe),ot.pixelStorei(L.UNPACK_IMAGE_HEIGHT,se),ot.pixelStorei(L.UNPACK_SKIP_PIXELS,$n),ot.pixelStorei(L.UNPACK_SKIP_ROWS,$e),ot.pixelStorei(L.UNPACK_SKIP_IMAGES,Qr),ct===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&L.generateMipmap(wt),ot.unbindTexture()},this.initRenderTarget=function(_){Dt.get(_).__webglFramebuffer===void 0&&Vt.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Vt.setTextureCube(_,0):_.isData3DTexture?Vt.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Vt.setTexture2DArray(_,0):Vt.setTexture2D(_,0),ot.unbindTexture()},this.resetState=function(){$=0,V=0,Z=null,ot.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}};var Ix="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",el=(n,t)=>new be({vertexShader:Ix,fragmentShader:n,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1}),il=class{constructor(t){this.r=t,this.quad=new xe(new Gi(2,2),null),this.quad.frustumCulled=!1,this.scene=new is,this.scene.add(this.quad),this.cam=new Dn(-1,1,1,-1,0,1),this.levels=5,this.bloomOn=!0,this.samples=4,this.first=el(`uniform sampler2D t; uniform vec2 px; varying vec2 vUv;
      void main(){ vec3 c = vec3(0.); float w = 0.;
        for(int i=0;i<4;i++){ vec2 o = vec2(float(i&1)*2.-1., float(i>>1)*2.-1.)*px; vec3 s = texture2D(t, vUv+o).rgb; if(!(s.r+s.g+s.b < 1e5)) s = vec3(0.); s = clamp(s, 0., 24.); float l = max(s.r,max(s.g,s.b)); float k = 1./(1.+l*.35); c += s*k*smoothstep(2.3,5.2,l); w += k; }
        gl_FragColor = vec4(c/w, 1.); }`,{t:{value:null},px:{value:new Wt}}),this.down=el(`uniform sampler2D t; uniform vec2 px; varying vec2 vUv;
      void main(){ vec3 c = texture2D(t,vUv).rgb*4.; c += texture2D(t,vUv+px).rgb + texture2D(t,vUv-px).rgb + texture2D(t,vUv+vec2(px.x,-px.y)).rgb + texture2D(t,vUv+vec2(-px.x,px.y)).rgb; gl_FragColor = vec4(c/8.,1.); }`,{t:{value:null},px:{value:new Wt}}),this.up=el(`uniform sampler2D t, b; uniform vec2 px; uniform float k; varying vec2 vUv;
      void main(){ vec3 c = texture2D(t,vUv+vec2(-px.x*2.,0.)).rgb + texture2D(t,vUv+vec2(px.x*2.,0.)).rgb + texture2D(t,vUv+vec2(0.,px.y*2.)).rgb + texture2D(t,vUv-vec2(0.,px.y*2.)).rgb;
        c += 2.*(texture2D(t,vUv+px).rgb + texture2D(t,vUv-px).rgb + texture2D(t,vUv+vec2(px.x,-px.y)).rgb + texture2D(t,vUv+vec2(-px.x,px.y)).rgb);
        gl_FragColor = vec4(texture2D(b,vUv).rgb + c/12.*k, 1.); }`,{t:{value:null},b:{value:null},px:{value:new Wt},k:{value:1}}),this.u={t:{value:null},b:{value:null},time:{value:0},bloom:{value:.5},blur:{value:0},ca:{value:0},vig:{value:1},sat:{value:1},flash:{value:new ie(1,1,1,0)},tint:{value:new k(1,1,1)},lift:{value:new k(0,0,0)},center:{value:new Wt(.5,.52)},exposure:{value:1.12},asp:{value:.5},spd:{value:0},tx:{value:new Wt},shp:{value:.7},edge:{value:new ie(1,.2,.15,0)},dof:{value:new ie(.5,.5,.2,1)}},this.comp=el(`uniform sampler2D t, b; uniform float time, bloom, blur, ca, vig, sat, exposure, asp; uniform float spd; uniform vec4 flash, dof, edge; uniform vec3 tint, lift; uniform vec2 tx; uniform float shp; uniform vec2 center; varying vec2 vUv;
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
        gl_FragColor = vec4(c, 1.); }`,this.u)}resize(t,e){this.dispose(),this.w=t,this.h=e,this.u.asp.value=t/e,this.u.tx.value.set(1/t,1/e);let i={type:gi,magFilter:De,minFilter:De,depthBuffer:!1};this.main=new Be(t,e,{...i,depthBuffer:!0,samples:this.samples}),this.d=[],this.p=[];let s=t>>1,r=e>>1;for(let a=0;a<this.levels;a++)this.d.push(new Be(Math.max(2,s),Math.max(2,r),i)),a<this.levels-1&&this.p.push(new Be(Math.max(2,s),Math.max(2,r),i)),s>>=1,r>>=1}dispose(){this.main?.dispose(),this.d?.forEach(t=>t.dispose()),this.p?.forEach(t=>t.dispose())}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}render(t,e,i=[]){let s=this.r,r=this.main;r.viewport.set(0,0,this.w,this.h),r.scissorTest=!1,s.setRenderTarget(r),s.clear(),s.render(t,e);for(let d of i){let m=Math.round(d.x*this.w),u=Math.round(d.y*this.h),p=Math.round(d.w*this.w),x=Math.round(d.h*this.h);r.viewport.set(m,u,p,x),r.scissor.set(m,u,p,x),r.scissorTest=!0,s.setRenderTarget(r);let y=s.shadowMap.autoUpdate;s.shadowMap.autoUpdate=!1,s.clear(),s.render(d.scene,d.cam),s.shadowMap.autoUpdate=y}r.viewport.set(0,0,this.w,this.h),r.scissorTest=!1;let a=s.autoClear;s.autoClear=!1;let o=this.main.texture,l=this.first;l.uniforms.t.value=o,l.uniforms.px.value.set(1/this.w,1/this.h),this.pass(l,this.d[0]);for(let d=1;d<this.levels;d++){let m=this.d[d-1];this.down.uniforms.t.value=m.texture,this.down.uniforms.px.value.set(.75/m.width,.75/m.height),this.pass(this.down,this.d[d])}let c=this.d[this.levels-1];for(let d=this.levels-2;d>=0;d--)this.up.uniforms.t.value=c.texture,this.up.uniforms.b.value=this.d[d].texture,this.up.uniforms.px.value.set(.6/c.width,.6/c.height),this.up.uniforms.k.value=d===0?.9:1,this.pass(this.up,this.p[d]),c=this.p[d];this.u.t.value=o,this.u.b.value=c.texture,this.pass(this.comp,null),s.autoClear=a}};var Lx=k,Dx=Se,on=(n=0,t=0,e=0)=>new Lx(n,t,e),qc=()=>new ie(0,0,0,0),md=(n,t)=>Array.from({length:n},t),Xc=n=>{let t=parseInt(n.slice(1),16);return[(t>>16)/255,(t>>8&255)/255,(t&255)/255]},Te={uSun:{value:on(3,2.55,1.95)},uSD:{value:on(-.42,.72,.62).normalize()},uSky:{value:on(.62,.68,.74)},uGnd:{value:on(.4,.3,.22)},uCam:{value:on(0,6,40)},uT:{value:0},uSh:{value:null},uSM:{value:new Dx},uShK:{value:1},uPr:{value:null},uFogC:{value:on(.1,.13,.11)},uPL:{value:md(3,()=>new ie(0,5,3,.001))},uPC:{value:md(3,()=>on())}},Nx=`float h1(float n){ return fract(sin(n*127.1)*43758.5453); } float h2(vec2 p){ p = fract(p*vec2(.1031,.1030)); p += dot(p, p.yx+33.33); return fract((p.x+p.y)*p.x*37.7); } float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
float n3(vec3 p){ float z = floor(p.z), f = fract(p.z); f = f*f*(3.-2.*f); return mix(n2(p.xy+z*17.3), n2(p.xy+(z+1.)*17.3), f); }`,hs=`precision highp sampler2DShadow; uniform vec3 uSun, uSD, uSky, uGnd, uCam, uFogC; uniform float uT, uShK; uniform sampler2DShadow uSh; uniform mat4 uSM; uniform vec4 uPL[3]; uniform vec3 uPC[3];
${Nx}
float shadow(vec3 p, vec3 n){ vec4 q = uSM*vec4(p+n*.07,1.); vec3 c = q.xyz; if (any(lessThan(c, vec3(.002))) || any(greaterThan(c, vec3(.998)))) return 1.; c.z -= .0016; float a = 0., r = h2(gl_FragCoord.xy)*6.283; mat2 R = mat2(cos(r),-sin(r),sin(r),cos(r)); const float k = .0050; a += texture(uSh, c+vec3(R*vec2(-.9,-.3)*k,0.)); a += texture(uSh, c+vec3(R*vec2(.3,-.9)*k,0.)); a += texture(uSh, c+vec3(R*vec2(.9,.3)*k,0.)); a += texture(uSh, c+vec3(R*vec2(-.3,.9)*k,0.)); a += texture(uSh, c+vec3(R*vec2(.0,.4)*k,0.)); return mix(1., a*.2, uShK); }
vec3 env(vec3 r, float ro){ float s = mix(.04,.5,ro); vec3 c = mix(uGnd*.8, uSky*.75, smoothstep(-.5,.6,r.y)); vec2 w = vec2(r.x*1.05+.46, r.y-.50); vec2 a = abs(w); float win = smoothstep(.30+s,.30-s,a.x)*smoothstep(.34+s,.34-s,a.y)*step(-.2,r.z)*(1.-.75*smoothstep(.02+s*.3,.0,min(a.x,a.y))*(1.-ro)); return c + win*uSun*.95*(1.-ro*.55); }
vec3 lamps(vec3 p, vec3 n, float wrap){ vec3 c = vec3(0.); for (int i=0;i<3;i++){ vec3 d = uPL[i].xyz-p; float r2 = dot(d,d); float k = uPL[i].w; float a = k*k/(r2+k*k*.4); a *= smoothstep(k*5.,k*1.2,sqrt(r2)); c += uPC[i]*a*max(0.,(dot(n,d)/sqrt(r2+1e-4)+wrap)/(1.+wrap)); } return c; }`,vd=19,gd=`attribute vec4 nrm, col, mat, skin; varying vec3 vP, vN, vL; varying vec4 vC; varying vec2 vUv; flat varying vec4 vM; varying float vR;
#ifdef BODY
uniform vec4 uB[${vd*3}]; uniform float uLeg, uWide;
#endif
#ifdef BEND
uniform vec4 uBend;
#endif
void main(){ vec3 p = position, n = nrm.xyz; vL = p; vC = vec4(col.rgb*col.rgb, col.a); vM = vec4(floor(mat.x*255.+.5), mat.yzw); vUv = uv; vR = 0.;
#ifdef BODY
{ float w1 = skin.z; int i = int(skin.x*255.+.5)*3, j = int(skin.y*255.+.5)*3; vR = float(i); vec4 a = uB[i]*(1.-w1)+uB[j]*w1, b = uB[i+1]*(1.-w1)+uB[j+1]*w1, c = uB[i+2]*(1.-w1)+uB[j+2]*w1; vec4 q = vec4(p,1.); p = vec3(dot(a,q),dot(b,q),dot(c,q)); n = vec3(dot(a.xyz,n),dot(b.xyz,n),dot(c.xyz,n)); float k = smoothstep(-.50,-.86,vL.y); p.y -= uLeg*k; if (uLeg > .01 && vL.y < -.5 && vL.y > -.86) n.y *= .25; float s = smoothstep(.40,.86,abs(vL.x))*step(vL.y,.15); p.x += sign(vL.x)*uWide*s; }
#endif
#ifdef BEND
{ float a = p.x*uBend.x; p.z += (1.-cos(a))/max(.001,abs(uBend.x))*sign(uBend.x)*-1.+uBend.y*sin(p.x*7.+uBend.z)*.03; n.x += sin(a); }
#endif
mat4 M = modelMatrix;
#ifdef USE_INSTANCING
M = modelMatrix*instanceMatrix;
#endif
vec4 w = M*vec4(p,1.); vN = normalize(mat3(M)*n); vP = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,xd=`${hs}
uniform sampler2D uPr; uniform vec4 uTint, uSpecial; uniform vec3 uCol; uniform float uEm; varying vec3 vP, vN, vL; varying vec4 vC; varying vec2 vUv; flat varying vec4 vM; varying float vR;
vec3 hue(vec3 c, float a){ vec3 k = vec3(.57735); float s = sin(a), q = cos(a); return max(c*q+cross(k,c)*s+k*dot(k,c)*(1.-q), 0.); }
void main(){
#ifdef SHADOW
gl_FragColor = vec4(1.);
#else
vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n; float ty = vM.x, ro = vM.y, pa = vM.z, ao = vC.a; vec3 alb = vC.rgb*uCol, em = vec3(0.), v = normalize(uCam-vP); float me = 0., wrap = .15, coat = .55, sss = 0., fz = 0.;
if (ty > .5 && ty < 1.5) { wrap = .38; sss = 1.; coat = .75; ro = .42; } else if (ty > 1.5 && ty < 2.5) { float w = n2(vL.xy*90.)*.5+n2(vL.yz*90.)*.5; alb *= .94+.12*w; coat = .16; ro = .72; fz = .30; wrap = .22; } else if (ty > 2.5 && ty < 3.5) { coat = .5; ro = .40; fz = .22; wrap = .25; } else if (ty > 3.5 && ty < 4.5) { me = 1.; if (pa > .5) alb = mix(alb, vec3(1.,.66,.16), .35); } else if (ty > 4.5 && ty < 5.5) { em = alb*(1.2+2.4*pa)*uEm; coat = .4; } else if (ty > 5.5 && ty < 6.5) { coat = 1.; ro = max(.06,ro); } else if (ty > 6.5 && ty < 7.5) { float g = n2(vec2(vL.x*2.+vL.z*2.,vL.y*34.)); alb *= .86+.26*g; coat = .35; ro = .5; }
#ifdef PRINT
if (ty > 8.5 && ty < 9.5) { alb = texture2D(uPr, vUv).rgb; coat = .06; ro = .85; wrap = .3; }
#endif
if (uSpecial.x > .5 && uSpecial.x < 1.5) { if (ty < 1.5 && ty > .5) alb = mix(alb, alb*vec3(1.02,1.06,1.14), .6); else if (me < .5 && vR < 24. || vR > 44.) alb = hue(alb, uSpecial.y); coat = max(coat,.8); }
if (uSpecial.x > 1.5) { float l = dot(alb,vec3(.3,.6,.1)); alb = mix(vec3(.30,.17,.07), vec3(.78,.50,.24), smoothstep(.0,.8,l)); float pt = smoothstep(.45,.75,n3(vL*5.))*(1.-ao)*1.6; alb = mix(alb, vec3(.24,.52,.42), clamp(pt,0.,.75)); me = .85; ro = .38; }
float nl = dot(n,uSD), sh = nl > -.35 ? shadow(vP,n) : 0.; float d = max(0.,(nl+wrap)/(1.+wrap)); vec3 li = uSun*d*mix(sh, .5+.5*sh, sss*.25); vec3 hm = mix(uGnd, uSky, n.y*.5+.5); float deep = mix(.62,1.,smoothstep(-.5,7.,vP.y)); vec3 am = hm*(ao*.80+.20*ao*ao)*deep; vec3 lp = lamps(vP,n,.4); vec3 nv = vec3(max(dot(n,v),0.)); float f = pow(1.-nv.x,4.);
vec3 c = alb*(1.-me)*(li*.62*mix(1.,ao,.35)+am+lp); c += alb*vec3(1.,.30,.16)*sss*(.10*smoothstep(-.5,.35,nl)*(1.-smoothstep(.1,.6,nl)))*uSun*mix(.4,1.,sh); c += alb*fz*pow(1.-nv.x,2.2)*(am+uSun*.18*sh);
vec3 r = reflect(-v,n); vec3 h = normalize(v+uSD); float a2 = ro*ro+.02, nh = max(dot(n,h),0.), g = a2/(3.14*pow(nh*nh*(a2*a2-1.)+1.,2.)+.001)*a2; vec3 F = mix(vec3(.045)*coat, alb, me); float fr = f*(1.-ro*.7); vec3 sp = env(r,ro)*(F+(1.-F)*fr*.55*coat)*mix(1.,ao,.8)*mix(1.,.9,me); sp += uSun*min(g,14.)*.10*max(nl,0.)*sh*mix(vec3(coat)*.55, alb*1.6, me); c += sp; c += me*alb*am*.35;
float rim = pow(1.-nv.x,3.)*smoothstep(-.1,.7,n.x*.75+n.y*.35-n.z*.10); c += rim*vec3(.55,.80,1.)*.34*ao*(1.-fz*.6);
if (uSpecial.x > .5 && uSpecial.x < 1.5) { float q = nv.x*4.+vP.x*.6+vP.y*.5+uT*.7; c += (.5+.5*cos(q*2.+vec3(0.,2.1,4.2)))*pow(1.-nv.x,1.4)*.42; }
c += em; c = mix(c, uTint.rgb, uTint.a);
#ifdef FAR
c = mix(c, uFogC, uSpecial.w);
#endif
gl_FragColor = vec4(c,1.);
#endif
}`;function Gr(n={},t={}){let e={uTint:{value:qc()},uSpecial:{value:qc()},uCol:{value:on(1,1,1)},uEm:{value:1},...n.BODY?{uB:{value:new Float32Array(vd*12)},uLeg:{value:0},uWide:{value:0}}:{},...n.BEND?{uBend:{value:qc()}}:{},...t},i=new be({uniforms:{...Te,...e},vertexShader:gd,fragmentShader:xd,defines:{...n},side:n.TWO?li:Ai});return i.o=e,i.dm=new be({uniforms:{...Te,...e},vertexShader:gd,fragmentShader:xd,defines:{...n,SHADOW:1},side:li,colorWrite:!1}),i}var _n={transparent:!0,depthWrite:!1,side:li,blending:ao,blendSrc:Er,blendDst:Ar,blendSrcAlpha:oo,blendDstAlpha:Er},nl=new Set,Fn=n=>(nl.add(n),n),_d=n=>nl.delete(n),sl=class{constructor(t,e=1536){this.r=t;let i=new Vi(e,e);i.compareFunction=Fr,i.minFilter=i.magFilter=De,this.rt=new Be(e,e,{depthTexture:i,depthBuffer:!0,stencilBuffer:!1}),Te.uSh.value=i,this.cam=new Dn(-9.5,9.5,11,-11,.5,44),this.at=on(0,7,0)}span(t,e,i){let s=this.cam;s.left=-t,s.right=t,s.top=e,s.bottom=-e,this.at.set(...i)}render(t){let e=this.cam,i=Te.uSD.value;e.position.copy(this.at).addScaledVector(i,22),e.up.set(0,1,0),e.lookAt(this.at),e.updateMatrixWorld(),e.updateProjectionMatrix(),Te.uSM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(e.projectionMatrix).multiply(e.matrixWorldInverse),t.updateMatrixWorld();let s=this.r,r=[];for(let l of t.children)l.visible&&!nl.has(l)&&!l.userData.group&&(l.visible=!1,r.push(l));let a=[];for(let l of nl)l.material.dm&&(a.push(l,l.material),l.material=l.material.dm);let o=Te.uSh.value;Te.uSh.value=null,s.setRenderTarget(this.rt),s.clear(),s.render(t,e),Te.uSh.value=o;for(let l=0;l<a.length;l+=2)a[l].material=a[l+1];for(let l of r)l.visible=!0;s.setRenderTarget(null)}},Ux=async n=>{let t=await fetch(n);if(!t.ok)throw new Error(n);let e=await t.arrayBuffer(),i=new Uint8Array(e,0,2);return i[0]!==31||i[1]!==139?e:new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()},ni={},Fx={},Ox=(n,t)=>{let[e,i,s,r,a,o,l]=t.o,c=t.n,d=new Int16Array(n,e,c*4),m=new Float32Array(c*3),u=t.s/32767;for(let p=0;p<c;p++)m[p*3]=d[p*4]*u,m[p*3+1]=d[p*4+1]*u,m[p*3+2]=d[p*4+2]*u;return{...t,P:m,N:new Int8Array(n,i,c*4),C:new Uint8Array(n,s,c*4),M:new Uint8Array(n,r,c*4),S:new Uint8Array(n,a,c*4),U:new Uint16Array(n,o,c*2),F:t.big?new Uint32Array(n,l,t.i):new Uint16Array(n,l,t.i)}},On=n=>Fx[n]||=Promise.all([fetch(`data/${n}.json`).then(t=>t.json()),Ux(`data/${n}.bin.gz`)]).then(([t,e])=>{let i={};for(let s in t.m)i[s]=Ox(e,t.m[s]);return ni[n]=i}),Hr=n=>{let t=new oi,e=fi;return t.setAttribute("position",new e(n.P,3)),t.setAttribute("nrm",new e(n.N,4,!0)),t.setAttribute("col",new e(n.C,4,!0)),t.setAttribute("mat",new e(n.M,4,!0)),t.setAttribute("skin",new e(n.S,4,!0)),t.setAttribute("uv",new e(n.U,2,!0)),t.setIndex(new e(n.F,1)),t.boundingSphere=new Cn(on(),60),t};function yd(n,t){let e=0,i=0;for(let[o]of n)e+=o.n,i+=o.F.length;let s={P:new Float32Array(e*3),N:new Int8Array(e*4),C:new Uint8Array(e*4),M:new Uint8Array(e*4),S:new Uint8Array(e*4),U:new Uint16Array(e*2),F:e>65535?new Uint32Array(i):new Uint16Array(i),n:e},r=0,a=0;for(let[o,l,c,d,m,u]of n){for(let p=0;p<o.n;p++){let x=(r+p)*3;s.P[x]=o.P[p*3]*m+l,s.P[x+1]=o.P[p*3+1]*m+c,s.P[x+2]=o.P[p*3+2]*m+d}if(s.N.set(o.N,r*4),s.C.set(o.C,r*4),s.M.set(o.M,r*4),s.S.set(o.S,r*4),s.U.set(o.U,r*2),u>=0)for(let p=0;p<o.n;p++)o.S[p*4]||(s.S[(r+p)*4]=u,s.S[(r+p)*4+1]=u);for(let p=0;p<o.F.length;p++)s.F[a+p]=o.F[p]+r;t&&n[0][0]===o&&t(s,o.n),r+=o.n,a+=o.F.length}return s}var Yc=async n=>{let t=await new br().loadAsync(n);return t.flipY=!1,t.colorSpace=je,t.anisotropy=4,t.generateMipmaps=!0,t},$c=(n,t={},e)=>{let i=new xe(Hr(n),Gr(t,e));return i.frustumCulled=!1,i.o=i.material.o,i};var us=[0,.64,.83,1.04,1.27,1.52,1.8,2.1,2.42,2.76,3.12,3.5],Ne=[null,{n:"\u8FD1\u6240\u306E\u304A\u3058\u3055\u3093",s:"\u8FD1\u6240",act:"roll",c:"#e2a53a",d:"\u3044\u3064\u3082\u3044\u308B\u3002\u3044\u3064\u304B\u3089\u3044\u308B\u304B\u306F\u3001\u3060\u308C\u3082\u77E5\u3089\u306A\u3044\u3002"},{n:"\u30B5\u30E9\u30EA\u30FC\u30DE\u30F3",s:"\u4F1A\u793E\u54E1",act:"paper",c:"#2c4a86",d:"\u6E80\u54E1\u96FB\u8ECA\u3067\u935B\u3048\u305F\u4F53\u306F\u3001\u3069\u3093\u306A\u3059\u304D\u307E\u306B\u3082\u5165\u308B\u3002"},{n:"\u4FC2\u9577",s:"\u4FC2\u9577",act:"golf",c:"#2f8d62",d:"\u4FC2\u304C\u4F55\u306E\u4FC2\u306A\u306E\u304B\u3001\u672C\u4EBA\u3082\u8AAC\u660E\u3067\u304D\u306A\u3044\u3002"},{n:"\u8AB2\u9577",s:"\u8AB2\u9577",act:"talk",c:"#d57a2e",d:"\u6B8B\u3055\u308C\u305F\u9AEA\u306E\u4E00\u672C\u4E00\u672C\u306B\u3001\u540D\u524D\u304C\u3064\u3044\u3066\u3044\u308B\u3002"},{n:"\u90E8\u9577",s:"\u90E8\u9577",act:"stand",c:"#b8283c",d:"\u6025\u306B\u7ACB\u3064\u3002\u7406\u7531\u306F\u3001\u7ACB\u3063\u3066\u304B\u3089\u8003\u3048\u308B\u3002"},{n:"\u793E\u9577",s:"\u793E\u9577",act:"sneeze",c:"#6b43a4",d:"\u304F\u3057\u3083\u307F\u3072\u3068\u3064\u3067\u3001\u682A\u4FA1\u304C\u52D5\u304F\u3002"},{n:"\u8CA1\u95A5\u4F1A\u9577",s:"\u4F1A\u9577",act:"money",c:"#3a3640",d:"\u304A\u672D\u306E\u304A\u3046\u304E\u3067\u3001\u590F\u3092\u3057\u306E\u3044\u3067\u3044\u308B\u3002"},{n:"\u56FD\u738B",s:"\u56FD\u738B",act:"order",c:"#2f7fd6",d:"\u56FD\u571F\u306F\u3053\u306E\u6C34\u305D\u3046\u3002\u56FD\u6C11\u306F\u5168\u54E1\u304A\u3058\u3055\u3093\u3002"},{n:"\u4ED9\u4EBA",s:"\u4ED9\u4EBA",act:"float",c:"#8fc9a8",d:"\u5C71\u306B\u3053\u3082\u3063\u3066\u4E09\u767E\u5E74\u3002\u30B9\u30DE\u30DB\u306F\u6700\u65B0\u3002"},{n:"\u5B87\u5B99\u304A\u3058\u3055\u3093",s:"\u5B87\u5B99",act:"zerog",c:"#9fe0c4",d:"\u5730\u7403\u306B\u306F\u3001\u663C\u3054\u306F\u3093\u3092\u98DF\u3079\u306B\u6765\u3066\u3044\u308B\u3002"},{n:"\u5168\u77E5\u5168\u80FD\u306E\u304A\u3058\u3055\u3093",s:"\u5168\u80FD",act:"create",c:"#ffc83a",d:"\u306A\u3093\u3067\u3082\u77E5\u3063\u3066\u3044\u308B\u3002\u71C3\u3048\u308B\u30B4\u30DF\u306E\u65E5\u4EE5\u5916\u306F\u3002"}],xi={roll:{n:"\u5BDD\u8FD4\u308A",t:"\u77E2\u5370\u306E\u307B\u3046\u3078\u3001\u3054\u308D\u3093\u3068\u8EE2\u304C\u308B",T:1.9,D:1.1,k:"gen"},paper:{n:"\u65B0\u805E",t:"\u6A2A\u306B\u5927\u304D\u304F\u5E83\u304C\u3063\u3066\u3001\u4E21\u3069\u306A\u308A\u3092\u62BC\u3059",T:2,D:3.4,k:"gen"},golf:{n:"\u7D20\u632F\u308A",t:"\u77E2\u5370\u306E\u307B\u3046\u306B\u3044\u308B\u4EBA\u3092\u3001\u6253\u3061\u4E0A\u3052\u308B",T:2.1,D:.7,k:"gen"},talk:{n:"\u8A71\u3057\u304B\u3051",t:"\u540C\u3058\u7A2E\u985E\u306E\u304A\u3058\u3055\u3093\u3092\u3001\u5F15\u304D\u5BC4\u305B\u308B",T:1.7,D:2.6,k:"gen"},stand:{n:"\u8D77\u7ACB",t:"\u6025\u306B\u7ACB\u3063\u3066\u3001\u4E0A\u306E\u4EBA\u3092\u306F\u306D\u4E0A\u3052\u308B",T:1.9,D:1.7,k:"gen"},sneeze:{n:"\u304F\u3057\u3083\u307F",t:"\u307E\u308F\u308A\u3092\u5168\u54E1\u3001\u5439\u304D\u98DB\u3070\u3059",T:2.3,D:.6,k:"gen"},money:{n:"\u672D\u675F\u306E\u98A8",t:"\u77E2\u5370\u306E\u307B\u3046\u3078\u3001\u304A\u672D\u306E\u98A8\u3092\u9001\u308B",T:2,D:1.5,k:"big"},order:{n:"\u53F7\u4EE4",t:"\u5168\u54E1\u304C\u3068\u3073\u4E0A\u304C\u308A\u3001\u540C\u3058\u7A2E\u985E\u304C\u5BC4\u308B",T:2.2,D:1.6,k:"big"},float:{n:"\u6D6E\u904A",t:"\u3075\u308F\u308A\u3068\u6D6E\u3044\u3066\u3001\u4E0A\u3078\u306C\u3051\u51FA\u3059",T:1.8,D:3.2,k:"big"},zerog:{n:"\u7121\u91CD\u529B",t:"\u6C34\u305D\u3046\u306E\u91CD\u529B\u304C\u3001\u3057\u3070\u3089\u304F\u6D88\u3048\u308B",T:2.2,D:2.8,k:"big"},create:{n:"\u5929\u5730\u5275\u9020",t:"\u3044\u3061\u3070\u3093\u5C0F\u3055\u3044\u4EBA\u3092\u3001\u3072\u3068\u3064\u9032\u5316\u3055\u305B\u308B",T:2.2,D:1,k:"big"}},Wr=["roll","paper","golf","talk","stand","sneeze","miracle"],qr={roll:"\u5BDD\u8FD4\u308A\u9032\u5316",paper:"\u65B0\u805E\u9032\u5316",golf:"\u7D20\u632F\u308A\u9032\u5316",talk:"\u304A\u3057\u3083\u3079\u308A\u9032\u5316",stand:"\u8D77\u7ACB\u9032\u5316",sneeze:"\u304F\u3057\u3083\u307F\u9032\u5316",miracle:"\u5947\u8DE1\u306E\u9032\u5316"},Jc={roll:"\u5BDD\u8FD4\u308A\u306E\u6700\u4E2D\u306B\u5408\u4F53",paper:"\u65B0\u805E\u3092\u5E83\u3052\u3066\u3044\u308B\u9593\u306B\u5408\u4F53",golf:"\u7D20\u632F\u308A\u306E\u6700\u4E2D\u306B\u5408\u4F53",talk:"\u8A71\u3057\u304B\u3051\u3066\u3044\u308B\u9593\u306B\u5408\u4F53",stand:"\u7ACB\u3061\u4E0A\u304C\u308B\u9593\u306B\u5408\u4F53",sneeze:"\u304F\u3057\u3083\u307F\u306E\u524D\u5F8C\u306B\u5408\u4F53",miracle:"3\u9023\u9396\u4EE5\u4E0A\u3001\u307E\u305F\u306F\u3048\u3089\u3044\u4EBA\u306E\u308F\u3056\u306E\u9593\u306B\u5408\u4F53"},Bx={2:["\u5BDD\u904E\u3054\u3057\u30B5\u30E9\u30EA\u30FC\u30DE\u30F3|nightcap|#4f79c9|\u7D42\u70B9\u306E\u99C5\u540D\u3092\u3001\u3059\u3079\u3066\u8A00\u3048\u308B\u3002","\u65B0\u805E\u304B\u3076\u3068\u306E\u65B0\u5165\u793E\u54E1|kabuto|#5a5e6e|\u7AEF\u5348\u306E\u7BC0\u53E5\u306B\u5165\u793E\u3057\u305F\u3002","\u63A5\u5F85\u898B\u7FD2\u3044|visor|#3f8a5a|\u300C\u30CA\u30A4\u30B9\u30B7\u30E7\u30C3\u30C8\u300D\u3060\u3051\u304C\u3001\u3046\u307E\u3044\u3002","\u540D\u523A\u304F\u3070\u308A\u540D\u4EBA|meishi|#2f7f8f|\u6628\u65E5\u306F\u3001\u72AC\u306B\u3082\u304F\u3070\u3063\u305F\u3002","\u3064\u308A\u9769\u30B5\u30E9\u30EA\u30FC\u30DE\u30F3|straps|#6a4f8a|\u3064\u304B\u307E\u308B\u306E\u3067\u306F\u306A\u304F\u3001\u751F\u3048\u3066\u304D\u305F\u3002","\u82B1\u7C89\u75C7\u30B5\u30E9\u30EA\u30FC\u30DE\u30F3|mask,tissue|#7a8a3a|\u6625\u306E\u3042\u3044\u3060\u3001\u540D\u524D\u3092\u547C\u3070\u308C\u3066\u3082\u6C17\u3065\u304B\u306A\u3044\u3002","\u5FCD\u8005\u30B5\u30E9\u30EA\u30FC\u30DE\u30F3|ninja,shuriken|#2f3350|\u5B9A\u6642\u306B\u306A\u308B\u3068\u3001\u7159\u3068\u3068\u3082\u306B\u6D88\u3048\u308B\u3002"],3:["\u3053\u305F\u3064\u4FC2\u9577|kotatsu|#8f3a34|\u5341\u6708\u304B\u3089\u56DB\u6708\u307E\u3067\u3001\u3053\u305F\u3064\u3054\u3068\u51FA\u52E4\u3002","\u53F7\u5916\u4FC2\u9577|kabuto,megaphone|#3a4a6a|\u305F\u3044\u3066\u3044\u3001\u4E09\u65E5\u524D\u306E\u30CB\u30E5\u30FC\u30B9\u3002","\u30D0\u30F3\u30AB\u30FC\u4FC2\u9577|bunker,visor|#4aa06a|\u7802\u5834\u304B\u3089\u51FA\u3089\u308C\u306A\u304F\u306A\u3063\u3066\u4E8C\u5E74\u3002","\u4E95\u6238\u3070\u305F\u4FC2\u9577|mug,balloonspk|#b06a3a|\u7D66\u6E6F\u5BA4\u306E\u60C5\u5831\u306F\u3001\u3059\u3079\u3066\u3053\u3053\u306B\u96C6\u307E\u308B\u3002","\u30E9\u30B8\u30AA\u4F53\u64CD\u4FC2\u9577|megaphone,stopwatch|#3a8ac0|\u7B2C\u4E09\u307E\u3067\u3042\u308B\u3001\u3068\u4E3B\u5F35\u3057\u3066\u3044\u308B\u3002","\u30C6\u30A3\u30C3\u30B7\u30E5\u4FC2\u9577|tissue,drip|#5a9a9a|\u99C5\u524D\u3067\u4E00\u65E5\u306B\u56DB\u5341\u500B\u3082\u3089\u3063\u305F\u8A18\u9332\u3092\u3082\u3064\u3002","\u5FDC\u63F4\u56E3\u4FC2\u9577|bancho,megaphone|#20202c|\u4ED6\u4EBA\u306E\u4ED5\u4E8B\u3092\u3001\u5927\u58F0\u3067\u5FDC\u63F4\u3059\u308B\u4FC2\u3002"],4:["\u307E\u304F\u3089\u8AB2\u9577|pillowtop|#a86a8a|\u4F1A\u8B70\u306B\u306F\u3001\u304B\u306A\u3089\u305A\u81EA\u5206\u306E\u307E\u304F\u3089\u3092\u6301\u53C2\u3002","\u5207\u308A\u306C\u304D\u8AB2\u9577|pencil,folder|#8a6a3a|\u81EA\u5206\u304C\u306E\u3063\u305F\u8A18\u4E8B\u306F\u3001\u307E\u3060\u306A\u3044\u3002","\u982D\u304C\u30B0\u30EA\u30FC\u30F3\u306E\u8AB2\u9577|green|#c0a03a|18\u756A\u30DB\u30FC\u30EB\u306F\u3001\u3064\u3080\u3058\u3002","\u9577\u96FB\u8A71\u8AB2\u9577|phone_top,handset|#4a6a9a|\u5207\u308B\u30BF\u30A4\u30DF\u30F3\u30B0\u3092\u3001\u662D\u548C\u304B\u3089\u5F85\u3063\u3066\u3044\u308B\u3002","\u7AF9\u99AC\u8AB2\u9577|stilts|#5a8a3a|\u76EE\u7DDA\u306E\u9AD8\u3044\u63D0\u6848\u3092\u3001\u5FC3\u304C\u3051\u3066\u3044\u308B\u3002","\u9F3B\u3061\u3087\u3046\u3061\u3093\u8AB2\u9577|boogie|#c86a4a|\u5272\u308C\u308B\u3068\u3001\u3044\u3044\u30A2\u30A4\u30C7\u30A2\u304C\u51FA\u308B\u3002","\u3055\u3080\u3089\u3044\u8AB2\u9577|mage,katana|#2f3a5a|\u5207\u308A\u3059\u3066\u308B\u306E\u306F\u3001\u304A\u3082\u306B\u7D4C\u8CBB\u3002"],5:["\u30A2\u30A4\u30DE\u30B9\u30AF\u90E8\u9577|sleepmask|#4a3a7a|\u5BDD\u3066\u3044\u306A\u3044\u3002\u76EE\u3092\u4F11\u3081\u3066\u3044\u308B\u3002","\u682A\u4FA1\u90E8\u9577|stock,pencil|#1f5a4a|\u4E0A\u304C\u308B\u3068\u7ACB\u3064\u3002\u4E0B\u304C\u3063\u3066\u3082\u7ACB\u3064\u3002","\u512A\u52DD\u90E8\u9577|visor,medal,flagstick|#2a7a5a|\u53C2\u52A0\u8005\u306F\u3001\u3072\u3068\u308A\u3060\u3063\u305F\u3002","\u30AB\u30E9\u30AA\u30B1\u90E8\u9577|mic,speaker|#c83a8a|\u4E8C\u756A\u3092\u6B4C\u3044\u304D\u308B\u307E\u3067\u3001\u5E30\u308C\u306A\u3044\u3002","\u8868\u5F70\u53F0\u90E8\u9577|pedestal,medal|#c8802a|\u53F0\u306F\u3001\u6BCE\u671D\u81EA\u5206\u3067\u904B\u3093\u3067\u3044\u308B\u3002","\u7A81\u98A8\u90E8\u9577|windbag|#3a8a9a|\u305B\u304D\u3070\u3089\u3044\u3067\u3001\u7A93\u304C\u3042\u304F\u3002","\u30DE\u30B8\u30B7\u30E3\u30F3\u90E8\u9577|silk,rabbit,wand|#241f34|\u4E88\u7B97\u3092\u6D88\u3059\u306E\u304C\u3001\u5F97\u610F\u3002"],6:["\u3075\u3068\u3093\u793E\u9577|futonwrap,sleepmask|#b85a7a|\u793E\u9577\u5BA4\u306B\u306F\u3001\u3075\u3068\u3093\u3057\u304B\u306A\u3044\u3002","\u65B0\u805E\u738B\u793E\u9577|kabuto,sash,cane|#4a4a5a|\u81EA\u793E\u306E\u8A18\u4E8B\u306F\u3001\u304B\u306A\u3089\u305A\u4E00\u9762\u3002","\u30DB\u30FC\u30EB\u30A4\u30F3\u30EF\u30F3\u793E\u9577|green,flagstick,medal|#2f8a4a|\u304A\u795D\u3044\u3067\u3001\u4F1A\u793E\u304C\u304B\u305F\u3080\u3044\u305F\u3002","\u5927\u6F14\u8AAC\u793E\u9577|goldmic,sash|#a83a3a|\u300C\u6700\u5F8C\u306B\u3072\u3068\u3064\u3060\u3051\u300D\u304C\u3001\u5341\u56DB\u500B\u3042\u308B\u3002","\u30ED\u30B1\u30C3\u30C8\u793E\u9577|rocket,goggles|#3a5ac0|\u53F3\u304B\u305F\u4E0A\u304C\u308A\u3092\u3001\u81EA\u5206\u3067\u3084\u3063\u305F\u3002","\u52A0\u6E7F\u5668\u793E\u9577|mist,mask|#4aa0a8|\u793E\u9577\u5BA4\u304C\u3001\u3064\u306D\u306B\u9727\u3002","\u30B5\u30A4\u30DC\u30FC\u30B0\u793E\u9577|cyber,antenna|#4a5260|\u534A\u5206\u306F\u6A5F\u68B0\u3002\u3082\u3046\u534A\u5206\u306F\u3001\u6C17\u5408\u3044\u3002"],7:["\u7389\u5EA7\u3067\u663C\u5BDD\u306E\u4F1A\u9577|throne,sleepmask|#4a2a3a|\u8D77\u3053\u3057\u305F\u8005\u306F\u3001\u307E\u3060\u3044\u306A\u3044\u3002","\u8001\u773C\u4F1A\u9577|roshi,sheet|#5a4a2a|\u8155\u306E\u9577\u3055\u304C\u3001\u8DB3\u308A\u306A\u304F\u306A\u3063\u3066\u304D\u305F\u3002","\u9EC4\u91D1\u30AF\u30E9\u30D6\u4F1A\u9577|scepterclub,visor|#2a5a3a|\u30AF\u30E9\u30D6\u3082\u3001\u30AB\u30FC\u30C8\u3082\u3001\u829D\u751F\u3082\u91D1\u3002","\u6614\u3070\u306A\u3057\u4F1A\u9577|mug,cloudhat|#6a5a7a|\u300C\u308F\u3057\u304C\u82E5\u3044\u3053\u308D\u300D\u304B\u3089\u3001\u4E09\u6642\u9593\u3002","\u9285\u50CF\u4F1A\u9577|pedestal|bronze|\u5B8C\u6210\u8A18\u5FF5\u306B\u3001\u81EA\u5206\u3082\u9285\u306B\u306A\u3063\u305F\u3002","\u66B4\u98A8\u4F1A\u9577|whirl|#3a5a6a|\u5929\u6C17\u4E88\u5831\u306B\u3001\u540D\u524D\u304C\u306E\u308B\u3002","\u7ADC\u306E\u4F1A\u9577|dragon|#7a1f2a|\u6C60\u306E\u3053\u3044\u304C\u3001\u3042\u308B\u65E5\u306E\u307C\u3063\u305F\u3002"],8:["\u304A\u3084\u3059\u307F\u56FD\u738B|nightcap,cape|#5a6ac8|\u56FD\u6C11\u306E\u4F11\u65E5\u3092\u3001\u6BCE\u65E5\u306B\u3057\u305F\u3002","\u304A\u3075\u308C\u56FD\u738B|crown,cape,bigscroll|#2f8a8a|\u4E00\u3001\u304A\u3058\u3055\u3093\u3092\u5927\u5207\u306B\u3059\u308B\u3053\u3068\u3002","\u30B4\u30EB\u30D5\u56FD\u738B|crown,scepterclub,bluecape|#3a9a5a|\u56FD\u571F\u306E\u516B\u5272\u304C\u3001\u30D5\u30A7\u30A2\u30A6\u30A7\u30A4\u3002","\u6B4C\u3046\u56FD\u738B|crown,cape,goldmic,speaker|#c84a8a|\u56FD\u6B4C\u3092\u3001\u6BCE\u9031\u4F5C\u308A\u306A\u304A\u3059\u3002","\u738B\u51A0\u304C\u9AD8\u3059\u304E\u308B\u56FD\u738B|tallcrown,cape|#3a5ac0|\u5929\u4E95\u306B\u3001\u5C02\u7528\u306E\u7A74\u304C\u3042\u308B\u3002","\u57CE\u3092\u3068\u3070\u3057\u305F\u56FD\u738B|crown,castle,tissue|#7a8ac0|\u304F\u3057\u3083\u307F\u306E\u524D\u306B\u3001\u907F\u96E3\u547D\u4EE4\u304C\u51FA\u308B\u3002","\u6D77\u5E95\u306E\u56FD\u738B|seacrown,trident,bluecape|#1f7a8a|\u606F\u3064\u304E\u306E\u56DE\u6570\u306F\u3001\u56FD\u5BB6\u6A5F\u5BC6\u3002"],9:["\u96F2\u3067\u5BDD\u308B\u4ED9\u4EBA|cloud,nightcap|#a0b8e0|\u96E8\u306E\u65E5\u306F\u3001\u5E03\u56E3\u304C\u308F\u308B\u3044\u3002","\u5DFB\u7269\u4ED9\u4EBA|cloud,bigscroll,roshi|#c8b07a|\u8AAD\u307F\u7D42\u3048\u308B\u3068\u3001\u6700\u521D\u3092\u5FD8\u308C\u3066\u3044\u308B\u3002","\u971E\u30B4\u30EB\u30D5\u4ED9\u4EBA|cloud,scepterclub,visor|#6ab06a|\u30DC\u30FC\u30EB\u306F\u3001\u307E\u3060\u843D\u3061\u3066\u3053\u306A\u3044\u3002","\u5F1F\u5B50\u3092\u4F5C\u308B\u4ED9\u4EBA|cloud,staff,minioji|#c89aa0|\u5F1F\u5B50\u306F\u3001\u3059\u3079\u3066\u81EA\u5206\u306B\u305D\u3063\u304F\u308A\u3002","\u7AF9\u99AC\u4ED9\u4EBA|stilts,staff|#7aa84a|\u4FEE\u884C\u306E\u3059\u3048\u3001\u5C11\u3057\u3060\u3051\u80CC\u304C\u306E\u3073\u305F\u3002","\u3064\u3080\u3058\u98A8\u4ED9\u4EBA|whirl,hauchiwa|#6aa8b8|\u6D17\u305F\u304F\u7269\u304C\u3001\u3088\u304F\u304B\u308F\u304F\u3002","\u3044\u306A\u305A\u307E\u4ED9\u4EBA|cloud,lightning,staff|#4a4a7a|\u6012\u3063\u3066\u306F\u3044\u306A\u3044\u3002\u9759\u96FB\u6C17\u3002"],10:["\u51AC\u7720\u30AB\u30D7\u30BB\u30EB\u5B87\u5B99\u304A\u3058\u3055\u3093|antenna,capsule|#7ab0e0|\u76EE\u3056\u307E\u3057\u306F\u3001\u4E8C\u5343\u5E74\u5F8C\u306B\u30BB\u30C3\u30C8\u3002","\u96FB\u5B50\u7248\u5B87\u5B99\u304A\u3058\u3055\u3093|antenna,helmet,tablet|#5a6a8a|\u5730\u7403\u306E\u30CB\u30E5\u30FC\u30B9\u306F\u3001\u5929\u6C17\u3060\u3051\u898B\u308B\u3002","\u6708\u9762\u30B4\u30EB\u30D5\u30A1\u30FC|visor,moon,flagstick|#f0e8c8|\u98DB\u8DDD\u96E2\u3001\u4E09\u5341\u516B\u4E07\u30AD\u30ED\u3002","\u4EA4\u4FE1\u4E2D\u306E\u5B87\u5B99\u304A\u3058\u3055\u3093|dish,handset|#c8a0e0|\u76F8\u624B\u306F\u3001\u5B9F\u5BB6\u306E\u6BCD\u3002","\u767A\u5C04\u3059\u308B\u5B87\u5B99\u304A\u3058\u3055\u3093|helmet,rocket|#f0a05a|\u5E30\u308A\u306E\u71C3\u6599\u306F\u3001\u8003\u3048\u3066\u3044\u306A\u3044\u3002","\u3059\u3044\u661F\u5B87\u5B99\u304A\u3058\u3055\u3093|antenna,comets|#4a7ac8|\u4E03\u5341\u516D\u5E74\u306B\u4E00\u5EA6\u3001\u304F\u3057\u3083\u307F\u3092\u3059\u308B\u3002","\u9280\u6CB3\u5C06\u8ECD\u304A\u3058\u3055\u3093|helmet,galaxycoat|#2a2050|\u90E8\u4E0B\u306F\u4E00\u4E07\u661F\u96F2\u3002\u5168\u54E1\u6709\u7D66\u4E2D\u3002"],11:["\u5922\u3092\u898B\u308B\u5168\u80FD\u306E\u304A\u3058\u3055\u3093|halo,cloud,sleepmask|#cfd8ff|\u3053\u306E\u4E16\u754C\u306F\u3001\u3053\u306E\u4EBA\u306E\u5922\u3089\u3057\u3044\u3002","\u3059\u3079\u3066\u8AAD\u3093\u3060\u5168\u80FD\u306E\u304A\u3058\u3055\u3093|halo,roshi,bigscroll|#f0dcb0|\u7D50\u672B\u3082\u77E5\u3063\u3066\u3044\u308B\u304C\u3001\u8A00\u308F\u306A\u3044\u3002","\u60D1\u661F\u3092\u6253\u3064\u5168\u80FD\u306E\u304A\u3058\u3055\u3093|planets,scepterclub|#dff0d8|\u9280\u6CB3\u7CFB\u306F\u3001\u30DF\u30B9\u30B7\u30E7\u30C3\u30C8\u306E\u3042\u3068\u3002","\u5168\u54E1\u3068\u8A71\u3059\u5168\u80FD\u306E\u304A\u3058\u3055\u3093|halo,minioji,goldmic|#ffdce8|\u516B\u5341\u5104\u4EF6\u306E\u76F8\u8AC7\u306B\u3001\u540C\u6642\u306B\u3046\u306A\u305A\u304F\u3002","\u5929\u3092\u3064\u304F\u5168\u80FD\u306E\u304A\u3058\u3055\u3093|tower,flowery|#fff0c0|\u7ACB\u3063\u305F\u3089\u3001\u5B87\u5B99\u306B\u982D\u3092\u3076\u3064\u3051\u305F\u3002","\u30D3\u30C3\u30B0\u30D0\u30F3\u304A\u3058\u3055\u3093|mush,comets|#ffd0a8|\u306F\u3058\u307E\u308A\u306F\u3001\u4E00\u56DE\u306E\u304F\u3057\u3083\u307F\u3060\u3063\u305F\u3002","\u592A\u967D\u304A\u3058\u3055\u3093|minisun,bigwings,flowery|#fff6d8|\u6BCE\u671D\u306E\u307C\u308B\u3002\u4F11\u3093\u3060\u3053\u3068\u306F\u3001\u306A\u3044\u3002"]},zx={2:"briefcase",8:"crown,cape,scepterclub,orb",9:"cloud,staff",10:"antenna,helmet",11:"halo,flowery",7:"cane",1:"uchiwa"},ce={},ln=[],Zc=n=>{n.no=ln.length+1,ce[n.id]=n,ln.push(n.id)};for(let n=1;n<=11;n++)Zc({id:"t"+n,t:n,r:null,n:Ne[n].n,a:(zx[n]||"").split(",").filter(Boolean),c:null,d:Ne[n].d}),n>1&&Bx[n].forEach((t,e)=>{let[i,s,r,a]=t.split("|");Zc({id:"t"+n+Wr[e][0]+Wr[e][1],t:n,r:Wr[e],n:i,a:s.split(","),c:r,d:a})});var Sd=(n,t)=>t&&n>1?"t"+n+t[0]+t[1]:"t"+n,al={warm:"\u307E\u308F\u308A\u306E\u5168\u54E1\u304C\u3001\u3074\u3087\u3093\u3068\u3068\u3073\u4E0A\u304C\u308B",feast:"\u5C0F\u3055\u3044\u304A\u3058\u3055\u30933\u4EBA\u304C\u3001\u3072\u3068\u3064\u9032\u5316\u3059\u308B",sweep:"\u8FD1\u6240\u306E\u304A\u3058\u3055\u3093\u3068\u4F1A\u793E\u54E1\u3092\u3001\u70B9\u306B\u5909\u3048\u3066\u7247\u3065\u3051\u308B",double:"15\u79D2\u306E\u3042\u3044\u3060\u3001\u70B9\u304C2\u500D",pat:"\u80A9\u30DD\u30F3\u304C2\u56DE\u3075\u3048\u308B",gather:"\u540C\u3058\u7A2E\u985E\u3069\u3046\u3057\u304C\u3001\u5F15\u304D\u5BC4\u305B\u3042\u3046",calm:"15\u79D2\u306E\u3042\u3044\u3060\u3001\u3060\u308C\u3082\u52D5\u304B\u306A\u3044",lift:"3\u79D2\u9593\u3001\u91CD\u529B\u304C\u6D88\u3048\u308B",time:"10\u79D2\u306E\u3042\u3044\u3060\u3001\u306F\u307F\u51FA\u3057\u3066\u3082\u3044\u3044"},kx=`imo|\u77F3\u713C\u304D\u3044\u3082\u304A\u3058\u3055\u3093|imo,tenugui|warm|\u58F2\u308A\u58F0\u304C\u3001\u4E09\u3064\u5148\u306E\u753A\u307E\u3067\u5C4A\u304F\u3002
ramen|\u5C4B\u53F0\u30E9\u30FC\u30E1\u30F3\u304A\u3058\u3055\u3093|ramenbowl,hachimaki,yatai|feast|\u30B9\u30FC\u30D7\u306E\u79D8\u5BC6\u306F\u3001\u65E5\u306B\u3088\u3063\u3066\u5909\u308F\u308B\u3002
dagashi|\u99C4\u83D3\u5B50\u5C4B\u304A\u3058\u3055\u3093|lolly|pat|\u5F53\u305F\u308A\u306F\u3001\u304B\u306A\u3089\u305A\u81EA\u5206\u3067\u5F15\u304F\u3002
tsuri|\u91E3\u308A\u304A\u3058\u3055\u3093|straw,rod|gather|\u9003\u304C\u3057\u305F\u9B5A\u304C\u3001\u5E74\u3005\u5927\u304D\u304F\u306A\u308B\u3002
shogi|\u5C06\u68CB\u304A\u3058\u3055\u3093|koma|calm|\u9577\u8003\u516B\u6642\u9593\u3002\u663C\u5BDD\u3067\u306F\u306A\u3044\u3001\u3089\u3057\u3044\u3002
bon|\u76C6\u304A\u3069\u308A\u304A\u3058\u3055\u3093|hachimaki,uchiwa|warm|\u66F2\u304C\u7D42\u308F\u3063\u3066\u3082\u3001\u307E\u3060\u8F2A\u306E\u4E2D\u306B\u3044\u308B\u3002
karaoke|\u30AB\u30E9\u30AA\u30B1\u306E\u5E1D\u738B|goldmic,speaker|double|\u63A1\u70B9\u6A5F\u306E\u307B\u3046\u304C\u3001\u5148\u306B\u6CE3\u3044\u305F\u3002
sento|\u92AD\u6E6F\u306E\u4E3B|tenugui,bucket|calm|\u56DB\u5341\u4E8C\u5EA6\u3088\u308A\u4E0B\u3092\u3001\u6C34\u3068\u3088\u3076\u3002
toryo|\u5927\u5DE5\u306E\u68DF\u6881|hachimaki,saw|feast|\u76EE\u5206\u91CF\u3067\u3001\u4E94\u91CD\u5854\u3092\u5EFA\u3066\u305F\u3002
sakana|\u9B5A\u5C4B\u306E\u5927\u5C06|hachimaki,fish|sweep|\u300C\u5965\u3055\u3093\u300D\u3068\u3001\u5168\u54E1\u306B\u8A00\u3046\u3002
sushi|\u3059\u3057\u8077\u4EBA\u304A\u3058\u3055\u3093|sushihat,nigiri|double|\u304A\u307E\u304B\u305B\u3057\u304B\u3001\u53D7\u3051\u3064\u3051\u306A\u3044\u3002
yubin|\u90F5\u4FBF\u5C4B\u304A\u3058\u3055\u3093|cap,letter|gather|\u5B9B\u540D\u306E\u306A\u3044\u624B\u7D19\u3082\u3001\u306A\u305C\u304B\u5C4A\u3051\u308B\u3002
ekicho|\u4F1D\u8AAC\u306E\u99C5\u9577|ekicap,flagstick|time|\u3053\u306E\u4EBA\u304C\u6307\u3092\u3055\u3059\u3068\u3001\u6642\u9593\u304C\u6B62\u307E\u308B\u3002
taxi|\u500B\u4EBA\u30BF\u30AF\u30B7\u30FC\u304A\u3058\u3055\u3093|taxicap,wheel|time|\u8FD1\u9053\u3068\u8A00\u3063\u3066\u3001\u304B\u306A\u3089\u305A\u9060\u56DE\u308A\u3002
kaito|\u602A\u76D7\u304A\u3058\u3055\u3093|silk,domino,rose|sweep|\u4E88\u544A\u72B6\u306B\u3001\u5730\u56F3\u307E\u3067\u3064\u3051\u308B\u3002
tantei|\u540D\u63A2\u5075\u304A\u3058\u3055\u3093|deer,loupe|gather|\u72AF\u4EBA\u306F\u3001\u307E\u3060\u3053\u306E\u4E2D\u306B\u3044\u308B\u3002
kaizoku|\u6D77\u8CCA\u304A\u3058\u3055\u3093|pirate,eyepatch,saber|sweep|\u8239\u3088\u3044\u304C\u3001\u3072\u3069\u3044\u3002
farao|\u30D5\u30A1\u30E9\u30AA\u304A\u3058\u3055\u3093|nemes,crook|calm|\u56DB\u5343\u5E74\u5BDD\u3066\u3001\u307E\u3060\u7720\u3044\u3002
yuki|\u96EA\u3060\u308B\u307E\u304A\u3058\u3055\u3093|bucket,carrot,broom,yukiarms|lift|\u6625\u306B\u306A\u308B\u3068\u3001\u6709\u7D66\u306B\u5165\u308B\u3002
santa|\u30B5\u30F3\u30BF\u304A\u3058\u3055\u3093|santa,sack|feast|\u4E09\u767E\u516D\u5341\u56DB\u65E5\u306F\u3001\u4E0B\u898B\u3002
kappa|\u304B\u3063\u3071\u304A\u3058\u3055\u3093|sara,shell,cucumber|lift|\u76BF\u306E\u304B\u308F\u304D\u306B\u306F\u3001\u4FDD\u6E7F\u30AF\u30EA\u30FC\u30E0\u3002
oni|\u9B3C\u306E\u304A\u3058\u3055\u3093|horns,kanabo|warm|\u7BC0\u5206\u306F\u3001\u6709\u7D66\u3092\u3068\u308B\u3002
tengu|\u5929\u72D7\u304A\u3058\u3055\u3093|tokin,crowwings,hauchiwa|lift|\u9F3B\u304C\u9AD8\u3044\u306E\u306F\u3001\u751F\u307E\u308C\u3064\u304D\u3002
toki|\u6642\u3092\u304B\u3051\u308B\u304A\u3058\u3055\u3093|goggles,pocketwatch|time|\u6628\u65E5\u306E\u3042\u306A\u305F\u306B\u3001\u4F1A\u3063\u3066\u304D\u305F\u3002`,Bn=[];for(let n of kx.split(`
`)){let[t,e,i,s,r]=n.split("|");Bn.push(t),Zc({id:t,t:0,leg:1,r:null,n:e,a:i.split(","),c:null,d:r,p:s})}var Kc=ln.length,Md=[{id:"kafun",n:"\u82B1\u7C89\u306E\u65E5",d:"\u3060\u308C\u3082\u304C\u3001\u304F\u3057\u3083\u307F\u3092\u3059\u308B",all:"sneeze",mix:.5},{id:"moon",n:"\u6708\u9762\u306E\u65E5",d:"\u91CD\u529B\u304C\u3001\u3044\u3064\u3082\u306E\u516D\u5272",g:.6,r:.95},{id:"mannin",n:"\u6E80\u54E1\u96FB\u8ECA\u306E\u65E5",d:"\u6C34\u305D\u3046\u304C\u3001\u305B\u307E\u3044",w:.84},{id:"asa",n:"\u671D\u520A\u306E\u65E5",d:"\u65B0\u805E\u3092\u8AAD\u3080\u4EBA\u3060\u3089\u3051",all:"paper",mix:.55},{id:"open",n:"\u30B4\u30EB\u30D5\u5927\u4F1A\u306E\u65E5",d:"\u5168\u54E1\u304C\u7D20\u632F\u308A\u3092\u3059\u308B",all:"golf",mix:.55},{id:"neboo",n:"\u65E5\u66DC\u306E\u671D",d:"\u307F\u3093\u306A\u3001\u3088\u304F\u5BDD\u8FD4\u308A\u3092\u3046\u3064",all:"roll",mix:.6,cd:.8},{id:"taiso",n:"\u30E9\u30B8\u30AA\u4F53\u64CD\u306E\u65E5",d:"\u7ACB\u3063\u305F\u308A\u3001\u5EA7\u3063\u305F\u308A",all:"stand",mix:.55},{id:"bouncy",n:"\u306F\u305A\u3080\u65E5",d:"\u304A\u3058\u3055\u3093\u304C\u3001\u30DC\u30FC\u30EB\u306E\u3088\u3046\u306B\u306F\u305A\u3080",e:.62},{id:"slip",n:"\u30EF\u30C3\u30AF\u30B9\u304C\u3051\u306E\u65E5",d:"\u3086\u304B\u3082\u3001\u304A\u3058\u3055\u3093\u3082\u3001\u3064\u308B\u3064\u308B",mu:.06},{id:"big",n:"\u98DF\u3079\u3059\u304E\u305F\u65E5",d:"\u5168\u54E1\u3001\u3072\u3068\u307E\u308F\u308A\u5927\u304D\u3044",r:1.1},{id:"slim",n:"\u5065\u5EB7\u8A3A\u65AD\u306E\u65E5",d:"\u5168\u54E1\u3001\u3072\u3068\u307E\u308F\u308A\u7D30\u3044",r:.9,line:-1.4},{id:"legend",n:"\u4F1D\u8AAC\u304C\u3064\u3069\u3046\u65E5",d:"\u4F1D\u8AAC\u306E\u304A\u3058\u3055\u3093\u304C\u3001\u3088\u304F\u73FE\u308C\u308B",leg:5},{id:"kata",n:"\u80A9\u30DD\u30F3\u306E\u65E5",d:"\u80A9\u30DD\u30F3\u304C\u3001\u3059\u3050\u306B\u305F\u307E\u308B",pat:2},{id:"genki",n:"\u5143\u6C17\u3059\u304E\u308B\u65E5",d:"\u5168\u54E1\u304C\u3001\u3044\u3064\u3082\u306E\u500D\u52D5\u304F",cd:.5}],Qc={train:{n:"\u6E80\u54E1\u96FB\u8ECA",d:"\u5DE6\u53F3\u306B\u5927\u304D\u304F\u3086\u308C\u307E\u3059",T:5},lunch:{n:"\u663C\u4F11\u307F",d:"\u307F\u3093\u306A\u3067\u5BDD\u8FD4\u308A",T:3},taiso:{n:"\u30E9\u30B8\u30AA\u4F53\u64CD",d:"\u5DE6\u304B\u3089\u9806\u306B\u3001\u8D77\u7ACB",T:4},bonus:{n:"\u30DC\u30FC\u30CA\u30B9\u652F\u7D66",d:"12\u79D2\u9593\u3001\u70B9\u304C2\u500D",T:12},trip:{n:"\u793E\u54E1\u65C5\u884C",d:"\u5168\u54E1\u3001\u3075\u308F\u308A\u3068\u6D6E\u304D\u307E\u3059",T:3.4},meet:{n:"\u540D\u523A\u4EA4\u63DB\u4F1A",d:"\u540C\u3058\u7A2E\u985E\u3069\u3046\u3057\u304C\u3001\u8FD1\u3065\u304D\u307E\u3059",T:4}},rl=[[0,"\u304A\u3058\u3055\u3093\u306E\u305F\u307E\u3054"],[1500,"\u304A\u3058\u3055\u3093\u898B\u7FD2\u3044"],[5e3,"\u304A\u3058\u3055\u3093\u98FC\u80B2\u54E1"],[12e3,"\u304A\u3058\u3055\u3093\u7814\u7A76\u54E1"],[22e3,"\u304A\u3058\u3055\u3093\u535A\u58EB"],[35e3,"\u304A\u3058\u3055\u3093\u4F7F\u3044"],[55e3,"\u304A\u3058\u3055\u3093\u306E\u7236"],[85e3,"\u304A\u3058\u3055\u3093\u306E\u795E"],[13e4,"\u304A\u3058\u3055\u3093\u305D\u306E\u3082\u306E"]],zn=n=>{let t=rl[0][1];for(let[e,i]of rl)n>=e&&(t=i);return t},Qs=[["first","\u306F\u3058\u3081\u307E\u3057\u3066","\u5408\u4F53\u30921\u56DE\u3059\u308B",n=>n.merges>=1],["m100","\u307E\u3068\u3081\u5F79","\u5408\u4F53\u3092100\u56DE\u3059\u308B",n=>n.merges>=100],["m1000","\u4EBA\u4E8B\u90E8\u9577","\u5408\u4F53\u30921000\u56DE\u3059\u308B",n=>n.merges>=1e3],["chain3","\u30C9\u30DF\u30CE\u5012\u3057","3\u9023\u9396\u3059\u308B",n=>n.chain>=3],["chain5","\u7389\u3064\u304D\u4E8B\u6545","5\u9023\u9396\u3059\u308B",n=>n.chain>=5],["chain7","\u304A\u3058\u3055\u3093\u306E\u6EDD","7\u9023\u9396\u3059\u308B",n=>n.chain>=7],["t6","\u8D77\u696D","\u793E\u9577\u307E\u3067\u9032\u5316\u3055\u305B\u308B",n=>n.top>=6],["t8","\u5EFA\u56FD","\u56FD\u738B\u307E\u3067\u9032\u5316\u3055\u305B\u308B",n=>n.top>=8],["t9","\u5165\u5C71","\u4ED9\u4EBA\u307E\u3067\u9032\u5316\u3055\u305B\u308B",n=>n.top>=9],["t10","\u7B2C\u4E00\u7A2E\u63A5\u8FD1\u906D\u9047","\u5B87\u5B99\u304A\u3058\u3055\u3093\u306B\u4F1A\u3046",n=>n.top>=10],["t11","\u5149\u3042\u308C","\u5168\u77E5\u5168\u80FD\u306E\u304A\u3058\u3055\u3093\u306B\u4F1A\u3046",n=>n.top>=11],["r1","\u306A\u304C\u3089\u9032\u5316","\u7279\u6B8A\u9032\u5316\u30921\u56DE\u3059\u308B",n=>n.routes>=1],["r50","\u5BC4\u308A\u9053\u306E\u9054\u4EBA","\u7279\u6B8A\u9032\u5316\u309250\u56DE\u3059\u308B",n=>n.routes>=50],["r7","\u4E03\u3064\u306E\u9053","7\u7A2E\u985E\u3059\u3079\u3066\u306E\u9032\u5316\u3092\u3059\u308B",n=>Object.keys(n.rk||{}).length>=7],["leg1","\u4F1D\u8AAC\u3068\u306E\u906D\u9047","\u4F1D\u8AAC\u306E\u304A\u3058\u3055\u3093\u30921\u4EBA\u547C\u3076",n=>n.nleg>=1],["leg12","\u4F1D\u8AAC\u306E\u98F2\u307F\u4F1A","\u4F1D\u8AAC\u309212\u4EBA\u96C6\u3081\u308B",n=>n.nleg>=12],["leg24","\u4F1D\u8AAC\u306E\u5FD8\u5E74\u4F1A","\u4F1D\u8AAC\u309224\u4EBA\u96C6\u3081\u308B",n=>n.nleg>=24],["iro1","\u8679\u8272\u306E\u304A\u3058\u3055\u3093","\u8272\u3061\u304C\u3044\u306B1\u56DE\u4F1A\u3046",n=>n.niro>=1],["iro20","\u8272\u3068\u308A\u3069\u308A","\u8272\u3061\u304C\u3044\u309220\u7A2E\u985E\u96C6\u3081\u308B",n=>n.niro>=20],["z30","\u304A\u3058\u3055\u3093\u30B3\u30EC\u30AF\u30BF\u30FC","30\u7A2E\u985E\u96C6\u3081\u308B",n=>n.nz>=30],["z60","\u304A\u3058\u3055\u3093\u535A\u7269\u9928","60\u7A2E\u985E\u96C6\u3081\u308B",n=>n.nz>=60],["z105","\u304A\u3058\u3055\u3093\u5927\u5168","\u5168\u7A2E\u985E\u96C6\u3081\u308B",n=>n.nz>=Kc],["pat30","\u80A9\u305F\u305F\u304D","\u80A9\u30DD\u30F3\u309230\u56DE\u4F7F\u3046",n=>n.pats>=30],["daily3","\u4E09\u65E5\u307C\u3046\u305A\u5352\u696D","\u304D\u3087\u3046\u306E\u6C34\u305D\u3046\u30923\u65E5\u3042\u305D\u3076",n=>Object.keys(n.daily||{}).length>=3],["s10k","1\u4E07\u70B9","1\u56DE\u30671\u4E07\u70B9\u3092\u3068\u308B",n=>n.best>=1e4],["s30k","3\u4E07\u70B9","1\u56DE\u30673\u4E07\u70B9\u3092\u3068\u308B",n=>n.best>=3e4]],jc=(n=new Date)=>n.getFullYear()*1e4+(n.getMonth()+1)*100+n.getDate(),kn=(n=jc())=>{let t=n*2654435761>>>0;t^=t>>>15;let e=Math.floor(Date.UTC(Math.floor(n/1e4),Math.floor(n/100)%100-1,n%100)/864e5);return{...Md[(e*5+3)%Md.length],seed:t||1,key:n}};function th(n){let t=n>>>0,e=()=>{t=t+1831565813>>>0;let i=t;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return e.range=(i,s)=>i+(s-i)*e(),e.pick=i=>i[Math.floor(e()*i.length)],e.chance=i=>e()<i,e.weighted=i=>{let s=0;for(let a of i)s+=a[1];let r=e()*s;for(let a of i)if((r-=a[1])<=0)return a[0];return i[0][0]},e}var It=(n,t,e)=>n<t?t:n>e?e:n,cn=(n,t,e)=>n+(t-n)*e,He=n=>(n=It(n,0,1),n*n*(3-2*n));var Pi=(n,t,e,i)=>cn(n,t,1-Math.exp(-e*i));var Vn=new Map,Vx=new oi;var Gx=new Mr(1,32,24),Hx,Wx=()=>Hx||=new be({uniforms:{...Te},..._n,side:Ai,vertexShader:"varying vec3 vP, vN; void main(){ vec4 w = modelMatrix*vec4(position,1.); vP = w.xyz; vN = normalize(mat3(modelMatrix)*normal); gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:`${hs} varying vec3 vP, vN; void main(){ vec3 n = normalize(vN), v = normalize(uCam-vP); float f = pow(1.-max(dot(n,v),0.),2.2); vec3 r = env(reflect(-v,n),.03); vec3 c = vec3(.55,.80,.95)*(f*.55+.03) + r*f*.35 + max(r-1.2,0.)*.35; float a = clamp(f*.45,0.,1.); gl_FragColor = vec4(c, a); }`}),qx={hat:15,head:1,eye:1,nose:1,mouth:1,handR:5,handL:3,belly:0,back:18,body:0},Xx=new Set("nightcap green silk ninja mage dragon bancho kabuto cap ekicap taxicap pirate bucket santa tokin mush tenugui sushihat rabbit helmet nemes straw deer".split(" "));function Yx(n,t,e){let i=t.n??t.P.length/3,s=e.hat[0]-(e===ni.lo.o_t2||e===ni.h_t2?.o_t2?.15:.02),r=e.hat[1]*.86,a=n.P;for(let o=0;o<i*3;o+=3){if(a[o+1]<=s)continue;let l=Math.hypot(a[o],a[o+2]);l>r&&(a[o]*=r/l,a[o+2]*=r/l),a[o+1]=s+(a[o+1]-s)*.12}}var $x=n=>{if(n.band)return n.band;let t=n.eye[0]+.235,e=n.P,i=0;for(let s=0;s<e.length;s+=3)Math.abs(e[s+1]-t)<.035&&(i=Math.max(i,Math.abs(e[s])));return n.band=[t,i]};function Zx(n,t){let e=ce[n],i="o_"+(e.leg?n:"t"+e.t),s=t&&ni["h_"+i.slice(2)],r=n+(s?"+":"");if(Vn.has(r)){let y=Vn.get(r);return Vn.delete(r),Vn.set(r,y),y}let a=(s||ni.lo)[i],o=t&&ni.acch?ni.acch:ni.accl,l=[[a,0,0,0,1,-1]],c=a,d=c.body;for(let y of e.a){let h=o["a_"+y];if(!h)continue;let f=h.slot,M=h.bone??qx[f],E=y==="mage"?1.45:1,T=y==="visor"||y==="hachimaki"?$x(c):0,A={hat:T?[0,T[0]+T[1]*.36,0,T[1]*1.05]:[0,c.hat[0]-.05,0,c.hat[1]*1.03*E],head:[0,c.headc[0]+.13,0,c.headc[1]*1.06],eye:[0,c.eye[0],c.eye[2]+.035,c.eye[1]/.4],nose:[0,c.nose[0],c.nose[1],1],mouth:[0,c.mouth[0],c.mouth[1]+.02,1],handR:[...c.handR,1.32],handL:[...c.handL,1.25],belly:[0,d[0],c.belly[1]+.03,d[1]/.55],back:[0,d[0]+d[2]*.45,-.24,1],body:[0,0,0,1]}[f];l.push([h,...A,M])}let m=e.c&&e.c[0]==="#"?Xc(e.c):null,u=m&&Xc(c.c1),p=yd(l,m&&((y,h)=>{for(let f=0;f<h*4;f+=4){let M=y.M[f];if(M===1||M===5)continue;let E=y.C[f]/255,T=y.C[f+1]/255,A=y.C[f+2]/255,S=Math.hypot(E-u[0],T-u[1],A-u[2]),g=He(1-(S-.1)/.22);g<=0||(y.C[f]=It(E+(m[0]-u[0])*g,0,1)*255,y.C[f+1]=It(T+(m[1]-u[1])*g,0,1)*255,y.C[f+2]=It(A+(m[2]-u[2])*g,0,1)*255)}}));e.a.some(y=>Xx.has(y))&&Yx(p,a,c);let x=Hr(p);for(x.meta=c,Vn.set(r,x);Vn.size>70;){let[y,h]=Vn.entries().next().value;Vn.delete(y),h.used?h.stale=1:h.dispose()}return x}var Jx=new Float32Array(12),Ft=Math.sin,Xr=Math.cos;function Ve(n,t,e,i,s,r,a=1,o=1,l=1,c=0,d=0,m=0,u=-1){let p=Ft(i),x=Xr(i),y=Ft(s),h=Xr(s),f=Ft(r),M=Xr(r),E=Jx,T=h*M+y*p*f,A=-h*f+y*p*M,S=y*x,g=x*f,b=x*M,N=-p,C=-y*M+h*p*f,D=y*f+h*p*M,B=h*x,[I,U,G]=e;E[0]=T*a,E[1]=A*o,E[2]=S*l,E[4]=g*a,E[5]=b*o,E[6]=N*l,E[8]=C*a,E[9]=D*o,E[10]=B*l,E[3]=I+c-E[0]*I-E[1]*U-E[2]*G,E[7]=U+d-E[4]*I-E[5]*U-E[6]*G,E[11]=G+m-E[8]*I-E[9]*U-E[10]*G;let $=t*12;if(u<0){for(let Z=0;Z<12;Z++)n[$+Z]=E[Z];return}let V=u*12;for(let Z=0;Z<3;Z++){let W=V+Z*4,Q=n[W],dt=n[W+1],_t=n[W+2];n[$+Z*4]=Q*E[0]+dt*E[4]+_t*E[8],n[$+Z*4+1]=Q*E[1]+dt*E[5]+_t*E[9],n[$+Z*4+2]=Q*E[2]+dt*E[6]+_t*E[10],n[$+Z*4+3]=Q*E[3]+dt*E[7]+_t*E[11]+n[W+3]}}var Kx=[0,-1,0],Qx=[0,0,0],ol={hx:0,hy:0,hz:0,lx:0,ly:0,by:0,bz:0,ax:0,ay:0,az:0,bx:0,bby:0,bbz:0,ex:0,fx:0,brow:0,frown:0,mo:0,oo:0,shut:0,sq:0,tilt:0,rise:0},js=class{constructor(t,e={}){this.des=t,this.o3=new ki,this.o3.userData.group=1,this.mt=Gr({BODY:1}),this.mesh=new xe(Vx,this.mt),this.mesh.frustumCulled=!1,this.o3.add(this.mesh),this.fine=e.fine,Fn(this.mesh),this.p={...ol},this.q={...ol},this.t=Math.random()*20,this.blink=Math.random()*3,this.hat=[0,0,0,0],this.sq=0,this.sv=0,this.talk=0,this.spin=0,this.look=[0,0],this.lookT=0,this.wear(t,e.iro)}wear(t,e){this.des=t;let i=ce[t];this.D=i,this.g&&this.g.used--;let s=this.g=Zx(t,this.fine);s.used=(s.used||0)+1,this.mesh.geometry=s,this.m=s.meta,this.mt.o.uSpecial.value.set(e?1:i.c==="bronze"?2:0,2.2+i.no%5*.45,0,0),this.iro=e,this.bub=i.a.includes("boogie");let a=i.a.includes("helmet");a&&!this.gl&&(this.gl=new xe(Gx,Wx()),this.gl.renderOrder=5,this.gl.frustumCulled=!1,this.o3.add(this.gl)),this.gl&&(this.gl.visible=a,this.gl.position.set(0,this.m.headc[0]+.1,.02),this.gl.scale.setScalar(this.m.headc[1]*1.22))}act(t,e,i,s){let r=this.q,a=this.t;if(Object.assign(r,ol),!t)return;let o=Ft(a*9);if(i){let l=He(Math.min(1,e*3));if(r.brow=.4*l,t==="roll"&&(r.shut=1,r.hz=-s*.2*l,r.tilt=-s*.1*l+Ft(a*3)*.03,r.az=-.2,r.bbz=.2,r.oo=.5+.5*Ft(a*3.2)>.6?1:0,r.brow=-.3),t==="paper"&&(r.ax=r.bx=-.9*l,r.ex=r.fx=-.9*l,r.hx=.18*l,r.az=.1*o*l,r.bbz=-.1*o*l,r.brow=.6),t==="golf"&&(r.ax=r.bx=-.75,r.ex=r.fx=-.5,r.az=.55,r.bbz=-.55,r.tilt=-s*.16*l,r.hy=s*.5*l,r.hx=.1,r.frown=.6,r.by=-s*.5*l+.05*o,r.sq=.03*o),t==="talk"&&(r.hy=s*.75*l,r.hz=-s*.08,r.brow=.8,r.mo=0,s>0?(r.bbz=.6*l,r.bx=-.5):(r.az=-.6*l,r.ax=-.5),r.lx=s*.8),t==="stand"&&(r.sq=-.16*l+.018*Ft(a*40)*l,r.frown=1,r.hx=.2*l,r.az=-.25*l,r.bbz=.25*l,r.ex=r.fx=-.5*l),t==="sneeze"){let c=Math.max(0,Ft(e*11));r.hx=-.3*He(e)-.22*c,r.oo=c>.3?1:0,r.mo=0,r.shut=e>.35?1:0,r.brow=1.2*He(e),r.sq=.1*He(e)+.05*c,r.ax=r.bx=-1*He(e),r.ex=r.fx=-.8*He(e)}t==="money"&&(r.bbz=.9*l,r.bx=-.9*l,r.fx=-.7,r.hy=s*.5,r.mo=.5,r.brow=.7,r.by=-s*.3),t==="order"&&(r.hx=-.18*l,r.sq=.05*l,r.az=-.8*l,r.ax=-.3,r.brow=.7,r.frown=.5),t==="float"&&(r.shut=1,r.az=-.9*l,r.bbz=.9*l,r.ax=r.bx=-.6,r.brow=.2,r.rise=.06*Ft(a*2.2)*l),t==="zerog"&&(r.az=-1.7*l+.1*o,r.bbz=1.7*l+.1*o,r.brow=1,r.hx=-.2*l,r.oo=1),t==="create"&&(r.shut=1,r.ax=r.bx=-1.5*l,r.ex=r.fx=-.5,r.hx=.1,r.rise=.05*l)}else{if(t==="roll"&&(r.shut=1,r.az=-.5,r.bbz=.5,r.mo=.6),t==="paper"&&(r.ax=r.bx=-.7,r.az=-.8,r.bbz=.8,r.ex=r.fx=-.4,r.hx=.12,r.hy=Ft(a*1.6)*.22,r.brow=.5+.4*Ft(a*2.1)),t==="golf"){let l=He(Math.min(1,e*5));r.ax=r.bx=-.9,r.az=.55-s*.9*l,r.bbz=-.55-s*.9*l,r.by=s*1*l,r.tilt=s*.15*l,r.hy=s*.5,r.hx=-.2*l,r.mo=1,r.brow=1}if(t==="talk"&&(r.hy=s*.8,r.lx=s,r.mo=.5+.5*Ft(a*13)>.45?1:0,r.brow=.5+.4*Ft(a*4),r.bbz=s>0?.8+.3*Ft(a*8):0,r.az=s<0?-.8-.3*Ft(a*8):0,r.ax=r.bx=-.5,r.sq=.02*Ft(a*13)),t==="stand"&&(r.sq=.05,r.az=-2.4,r.bbz=2.4,r.mo=1,r.brow=1.2,r.hx=-.12),t==="sneeze"){let l=Math.exp(-e*4);r.hx=.55*l,r.mo=1,r.shut=1,r.sq=-.14*l,r.az=.4,r.bbz=-.4,r.frown=1}t==="money"&&(r.bbz=1+.8*Ft(a*17),r.bx=-1,r.fx=-.5,r.hy=s*.5,r.mo=1,r.brow=1),t==="order"&&(r.az=-2.6,r.bbz=.3,r.mo=1,r.hx=-.15,r.frown=.6,r.sq=.06),t==="float"&&(r.shut=1,r.az=-1.2+.2*Ft(a*2),r.bbz=1.2-.2*Ft(a*2),r.ax=r.bx=-.4,r.hz=.08*Ft(a*1.6)),t==="zerog"&&(r.az=-2.3+.3*Ft(a*3),r.bbz=2.3-.3*Ft(a*3),r.brow=1.2,r.mo=1,r.rise=.1),t==="create"&&(r.az=-2.2,r.bbz=2.2,r.ax=r.bx=-.3,r.mo=1,r.brow=1,r.hx=-.2,r.rise=.08)}}mood(t,e=0){let i=this.q,s=this.t;Object.assign(i,ol),t==="held"&&(i.az=-.35+.12*Ft(s*5),i.bbz=.35-.12*Ft(s*5+1),i.ax=i.bx=.15*Ft(s*4),i.brow=.8,i.oo=Ft(s*1.1)>.6?1:0,i.lx=this.look[0],i.ly=-.6,i.hx=.1),t==="fall"&&(i.az=-2.3,i.bbz=2.3,i.mo=1,i.brow=1.3,i.sq=.08),t==="joy"&&(i.az=-2.5+.2*Ft(s*18),i.bbz=2.5-.2*Ft(s*18),i.mo=1,i.brow=1,i.shut=0,i.sq=.05*Ft(s*14),i.hz=.1*Ft(s*9)),t==="fear"&&(i.az=-1.9+.3*Ft(s*22),i.bbz=1.9-.3*Ft(s*22+1),i.oo=1,i.brow=1.4,i.frown=-.8,i.hz=.08*Ft(s*26)),t==="dizzy"&&(i.mo=.7,i.brow=.6,i.frown=-.6,i.hz=.16*Ft(s*7),i.hx=.1*Xr(s*7),i.lx=Ft(s*9),i.ly=Xr(s*9)),t==="pose"&&(i.bbz=.42+.06*Ft(s*2),i.bx=-.42,i.fx=-.05,i.az=-.12,i.ax=-.15,i.hz=.05*Ft(s*1.4),i.brow=.5,i.mo=e),t==="walk"&&(i.ax=-.75*Ft(s*9),i.bx=.75*Ft(s*9),i.ex=i.fx=-.35,i.lx=.5,i.brow=.3,i.hz=.04*Ft(s*9),i.bz=.05*Ft(s*9)),t==="idle"&&(i.lx=this.look[0],i.ly=this.look[1],i.hy=this.look[0]*.35,i.hx=-this.look[1]*.16,i.hz=.03*Ft(s*.9)),t==="wave"&&(i.bbz=2.3+.35*Ft(s*9),i.mo=1,i.brow=.9,i.hz=.1*Ft(s*4.5))}bump(t){this.sv+=t}step(t,e=0){let i=this.p,s=this.q,r=this.m,a=this.mt.o.uB.value,o=r.piv;this.t+=t;let l=this.t,c=1-Math.exp(-t*16);for(let T in i)i[T]+=(s[T]-i[T])*c;(this.lookT-=t)<0&&(this.lookT=1+Math.random()*2.6,this.look=Math.random()<.4?[0,0]:[Math.random()*2-1,(Math.random()-.5)*1.2]);for(let T=0,A=Math.max(1,Math.ceil(t*120)),S=t/A;T<A;T++)this.sv+=(-this.sq*520-this.sv*15)*S,this.sq+=this.sv*S;this.sq=It(this.sq,-.42,.5),this.blink-=t,this.blink<-.13&&(this.blink=1.6+Math.random()*3.4);let d=s.shut>.5||this.blink<0,m=Ft(l*2.1)*.01,u=It(1+i.sq+this.sq+m,.55,1.6),p=1/Math.sqrt(u),x=this.hat;x[2]+=(-x[0]*260-x[2]*11+e*40-this.sv*0+(this.phz||0)*0)*t,x[0]=It(x[0]+x[2]*t,-.35,.35),x[3]+=(-x[1]*300-x[3]*12+this.sv*-6)*t,x[1]=It(x[1]+x[3]*t,-.05,.22),Ve(a,0,Kx,0,i.by*.55,i.tilt,p,u,p,0,i.rise,0),Ve(a,1,o[1],i.hx,i.hy,i.hz,1,1,1,0,0,0,0);let y=[0,0,0];Ve(a,2,o[2],i.ax,0,i.az,1,1,1,0,0,0,0),Ve(a,3,o[3],i.ex,0,0,1,1,1,0,0,0,2),Ve(a,4,o[4],i.bx,0,i.bbz,1,1,1,0,0,0,0),Ve(a,5,o[5],i.fx,0,0,1,1,1,0,0,0,4);let h=this.walk||0;Ve(a,6,o[6],h*Ft(l*9),0,0,1,1,1,0,0,0,0),Ve(a,7,o[7],-h*Ft(l*9),0,0,1,1,1,0,0,0,0),Ve(a,8,o[8],0,0,0,d?0:1,d?0:1,d?0:1,i.lx*.022,i.ly*.016,0,1),Ve(a,9,o[9],0,0,0,d?1:0,d?1:0,d?1:0,0,0,0,1),Ve(a,10,o[10],0,0,-i.frown*.42,1,1,1,0,i.brow*.05,0,1),Ve(a,11,o[11],0,0,i.frown*.42,1,1,1,0,i.brow*.05,0,1);let f=Math.max(s.mo,this.talk>0?Ft(l*15)>-.2?1:.25:0),M=!f&&s.oo>.5?1:0;this.talk>0&&(this.talk-=t),this.mo=Pi(this.mo||0,f,26,t);let E=f>.1||M?0:1;if(Ve(a,12,o[12],0,0,0,E,E,E,0,0,0,1),Ve(a,13,o[13],0,0,0,f>.1?.75+.25*this.mo:0,f>.1?.25+.75*this.mo:0,f>.1?1:0,0,0,0,1),Ve(a,14,o[14],0,0,0,M,M,M,0,0,0,1),Ve(a,15,o[15],x[0]*.5,0,x[0],1,1,1,0,x[1],0,1),this.spin+=t*(this.spinK||1.1),Ve(a,16,Qx,0,this.spin,0,1,1,1,0,0,0,0),this.bub){let T=l*.33%1,A=T<.86?.35+.95*He(T/.86):Math.max(0,1-(T-.86)*30)*1.3;Ve(a,17,[0,r.nose[0],r.nose[1]],0,0,0,A,A,A,0,0,0,1)}Ve(a,18,o[1],.05*Ft(l*2.3)+Math.abs(x[0])*.4,0,x[0]*.5,1,1,1,0,0,0,0)}dispose(){_d(this.mesh),this.g&&(this.g.used--,this.g.stale&&!this.g.used&&this.g.dispose()),this.mt.dispose(),this.mt.dm.dispose(),this.o3.removeFromParent()}};var le=Math.random,bd=n=>(n.setAttribute("position",new Xe([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),n),ll=class{constructor(t,e=640){this.n=e,this.L=[];let i=bd(new Ws);this.A={};for(let s of["a","b","c","d"])this.A[s]=new Vs(new Float32Array(e*4),4).setUsage(Ec),i.setAttribute(s,this.A[s]);i.instanceCount=0,this.g=i,this.m=new xe(i,new be({uniforms:{...Te},..._n,vertexShader:"attribute vec4 a,b,c,d; varying vec2 vQ; varying vec4 vC, vD; varying vec3 vP; varying float vS; void main(){ vQ = position.xy; vC = c; vD = d; vS = 1.; vec3 r = vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]), u = vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]); vec3 p = a.xyz; float k = d.x; if (k > .5 && k < 1.5) { vec3 t = b.xyz; float L = length(t)+1e-5; t /= L; vec3 e = normalize(cross(t, cameraPosition-p)); p += t*position.y*L + e*position.x*a.w; } else { float s = sin(b.w), q = cos(b.w); vec2 z = position.xy*a.w; if (k > 7.5 && k < 9.5) { float f = cos(b.w*1.7+d.y*20.); z *= vec2(1., (k < 8.5 ? .5 : .7)*f); vS = .62+.38*f; } z = mat2(q,s,-s,q)*z; p += r*z.x+u*z.y; } vP = p; gl_Position = projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:`${hs} varying vec2 vQ; varying vec4 vC, vD; varying vec3 vP; varying float vS; float seg(vec2 p, vec2 a, vec2 b){ p -= a; b -= a; return length(p-b*clamp(dot(p,b)/dot(b,b),0.,1.)); } void main(){ float k = vD.x, r = length(vQ), a = 0.; vec3 c = vC.rgb; if (k < .5) { float n = n3(vec3(vQ*1.9+vD.y*7., uT*.5+vD.y*3.)); a = smoothstep(1.,.15,r+n*.55-.18)*.8; c *= .62+.5*smoothstep(-.6,.7,vQ.y-vQ.x*.5); } else if (k < 1.5) { a = pow(1.-abs(vQ.x),1.4)*pow(max(0.,1.-vQ.y*vQ.y),1.1); } else if (k < 2.5) { a = exp(-r*r*7.); } else if (k < 3.5) { a = smoothstep(.17,.0,abs(r-.82))*.9; } else if (k < 4.5) { a = pow(max(0.,1.-r),2.); } else if (k < 5.5) { vec2 q = vQ; q.x *= 1.+max(0.,q.y)*1.6; a = smoothstep(.80,.66,length(q+vec2(0.,.15))); c += smoothstep(.35,.0,length(q-vec2(-.18,.05)))*.8; } else if (k < 7.5) { float s = max(0.,1.-abs(vQ.x*vQ.y)*26.)*max(0.,1.-r); a = s*s+exp(-r*r*22.); } else if (k < 8.5) { a = 1.; float e = max(abs(vQ.x),abs(vQ.y)); c = mix(c, c*.55, step(.86,e)); c = mix(c, c*.5, smoothstep(.40,.34,length(vQ*vec2(1.7,1.)))*.7); c *= vS; } else if (k < 9.5) { a = 1.; c *= vS; } else if (k < 10.5) { float t = atan(vQ.x,vQ.y); float s = cos(floor(.5+t/1.2566)*1.2566-t)*r; float i = .5; float q = max(s, 0.); float m = abs(fract(t/1.2566+.5)-.5)*2.; a = smoothstep(.02,-.02, r-mix(.95,.42,1.-pow(1.-m,1.)*1.) ); a = smoothstep(.03,-.03,r-mix(.95,.44,m)); } else if (k < 11.5) { float s = min(min(seg(vQ,vec2(-.5,.6),vec2(.5,.6)),seg(vQ,vec2(.5,.6),vec2(-.5,-.6))),seg(vQ,vec2(-.5,-.6),vec2(.5,-.6))); a = smoothstep(.24,.18,s); float o = smoothstep(.40,.32,s); c = mix(vec3(.10,.12,.22), c, a); a = o; } else if (k < 12.5) { float s = min(seg(vQ,vec2(.12,-.4),vec2(.12,.7))-.07, length((vQ-vec2(-.10,-.45))*vec2(.8,1.))-.24); s = min(s, seg(vQ,vec2(.12,.7),vec2(.52,.38))-.09); a = smoothstep(.02,-.04,s); } else { float t = atan(vQ.x,vQ.y); a = (.5+.5*sin(t*12.+vD.y*9.))*smoothstep(1.,.2,r)*smoothstep(.0,.25,r); } a *= vC.a; if (a < .003) discard; gl_FragColor = vec4(c*a, a*vD.z); }`})),this.m.frustumCulled=!1,this.m.renderOrder=8,t.add(this.m)}add(t){this.L.length>=this.n&&this.L.shift(),this.L.push({k:0,x:0,y:0,z:1,vx:0,vy:0,vz:0,s:.5,s1:null,g:0,dr:1,t:0,l:1,r:0,vr:0,c:[1,1,1],a:1,ad:0,sd:le(),len:0,...t})}clear(){this.L.length=0}puff(t,e,i,s=8,r=[.93,.91,.84],a=5,o=.5){for(let l=0;l<s;l++){let c=le()*6.28,d=a*(.4+.6*le());this.add({k:0,x:t+Math.cos(c)*o*.5,y:e+Math.sin(c)*o*.4,z:i+(le()-.5),vx:Math.cos(c)*d,vy:Math.sin(c)*d*.8,s:o*.5,s1:o*(1.3+le()),dr:4.4,l:.35+le()*.45,a:.7,c:r,r:le()*6})}}spark(t,e,i,s=10,r=[2.6,2.2,1.3],a=11,o=.1){for(let l=0;l<s;l++){let c=le()*6.28;this.add({k:2,x:t,y:e,z:i,vx:Math.cos(c)*a*(.3+le()),vy:Math.sin(c)*a*(.3+le()),vz:le()*3,s:o*(.7+le()),dr:2.6,g:14,l:.35+le()*.5,c:r,ad:1})}}stars(t,e,i,s,r,a=10,o=.3){for(let l=0;l<s;l++){let c=l/s*6.28+le()*.4;this.add({k:10,x:t+Math.cos(c)*.4,y:e+Math.sin(c)*.4,z:i,vx:Math.cos(c)*a*(.55+.6*le()),vy:Math.sin(c)*a*(.55+.6*le())+2,s:o*(.6+.7*le()),s1:o*.2,dr:3,g:12,l:.5+le()*.45,r:le()*6,vr:(le()-.5)*14,c:r[l%r.length]})}}ring(t,e,i,s,r,a,o=[1,1,1],l=.8){this.add({k:3,x:t,y:e,z:i,s,s1:r,l:a,c:o,a:l,ad:.8})}glow(t,e,i,s,r,a,o=1){this.add({k:4,x:t,y:e,z:i,s,s1:s*1.4,l:r,c:a,a:o,ad:1})}bills(t,e,i,s,r=2){for(let a=0;a<r;a++)this.add({k:8,x:t+(le()-.5),y:e+(le()-.5)*1.4,z:i+le(),vx:s*(9+le()*9),vy:2+le()*6,s:.42,dr:1.2,g:9,l:1.1+le()*.7,r:le()*6,vr:4+le()*6,c:[.8,.86,.66]})}step(t){let e=this.L,i=this.A,s=0;for(let r=0;r<e.length;r++){let a=e[r];if(a.t+=t,a.t>=a.l)continue;if(a.t<0){e[s++]=a;continue}let o=Math.exp(-a.dr*t);a.vx*=o,a.vy=a.vy*o-a.g*t,a.vz*=o,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.r+=a.vr*t,e[s++]=a}e.length=s;for(let r=0;r<s;r++){let a=e[r],o=Math.max(0,a.t/a.l),l=r*4,c=a.t<0?0:a.s1===null?a.s:cn(a.s,a.s1,1-(1-o)**2),d=a.k===0?Math.min(1,o*8)*(1-o):a.k>7&&a.k<13?Math.min(1,(1-o)*5):1-o*o;i.a.array.set([a.x,a.y,a.z,c],l);let m=a.len||.5,u=Math.hypot(a.vx,a.vy,a.vz)||1e-4;a.k===1?i.b.array.set([a.vx/u*m,a.vy/u*m,a.vz/u*m,0],l):i.b.array.set([0,0,0,a.r],l),i.c.array.set([a.c[0],a.c[1],a.c[2],a.a*d],l),i.d.array.set([a.k,a.sd,1-a.ad,0],l)}this.g.instanceCount=s,this.m.visible=s>0;for(let r in i)i[r].clearUpdateRanges(),i[r].addUpdateRange(0,s*4),i[r].needsUpdate=!0}},cl=class{constructor(t,e=130){let i=bd(new Ws),s=new Float32Array(e*4);for(let r=0;r<e*4;r++)s[r]=le();i.setAttribute("a",new Vs(s,4)),i.instanceCount=e,this.k={value:1},this.m=new xe(i,new be({uniforms:{...Te,uK:this.k},..._n,vertexShader:"attribute vec4 a; uniform float uT, uK; varying vec2 vQ; varying float vA; void main(){ vec3 p = vec3((a.x-.5)*22., a.y*22.-2., -7.+a.z*13.); p += vec3(sin(uT*.23+a.w*40.),sin(uT*.17+a.w*70.)-uT*.0,cos(uT*.19+a.w*90.))*1.1; p.y = mod(p.y-uT*.12+2.,22.)-2.; float b = p.x*.8+p.y*.55-6.; vA = (.10+.9*smoothstep(4.5,.0,abs(b)))*(.3+.7*a.w)*uK*(.6+.4*sin(uT*1.3+a.w*50.)); vQ = position.xy; vec3 r = vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]), u = vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]); gl_Position = projectionMatrix*viewMatrix*vec4(p+(r*position.x+u*position.y)*(.035+.05*a.w*a.w),1.); }",fragmentShader:"varying vec2 vQ; varying float vA; void main(){ float a = exp(-dot(vQ,vQ)*4.)*vA; gl_FragColor = vec4(vec3(1.5,1.3,.95)*a*.7, 0.); }"})),this.m.frustumCulled=!1,this.m.renderOrder=7,t.add(this.m)}};var jx=5,tv=12.4,Ed=6,ne=1/60,Gn=ne/Ed,wd=Math.PI*2,Td=n=>n-wd*Math.round(n/wd),ev=[1,1,1.6,2.5,4,6,9,13,18,25],hl=n=>n*(n+1)*5,ul=class{constructor(t={}){let e=this.rule=t.rule||{};this.r=th(t.seed||Math.random()*1e9|0),this.rq=th((t.seed||Math.random()*1e9|0)^23505),this.hw=jx*(e.w||1),this.H=tv+(e.line||0),this.g=36*(e.g||1),this.mu=e.mu??.42,this.e=e.e??.1,this.rk=e.r||1,this.B=[],this.id=1,this.ev=[],this.t=0,this.acc=0,this.score=0,this.chain=0,this.chT=0,this.best=0,this.merges=0,this.drops=0,this.pat=2,this.patK=0,this.over=!1,this.cool=0,this.x=0,this.sway=0,this.gk=1,this.calmT=0,this.dblT=0,this.graceT=0,this.gatherT=0,this.zeroT=0,this.hap=null,this.hapT=48+this.r()*14,this.danger=0,this.top=1,this.slow=1,this.kinds={},this.st={routes:0,rk:{},legs:0,iro:0,pats:0,acts:0},this.bank=t.bank||{},this.q=[];for(let i=0;i<3;i++)this.q.push(this.roll());t.tut&&(this.q=[{t:1},{t:1},{t:2}],this.hapT=90)}emit(t,e={}){this.ev.push({k:t,...e})}roll(){let t=this.rq,e=this.drops+this.q.length,i=Math.min(1,e/70);if(e>14&&t()<.016*(this.rule.leg||1)+(e-(this.lastLeg||0)>85?.06:0)){this.lastLeg=e;let r=Bn.filter(o=>!this.bank[o]),a=r.length&&t()<.7?r:Bn;return{t:0,leg:a[Math.floor(t()*a.length)]}}return{t:t.weighted([[1,34-20*i],[2,30-9*i],[3,20+7*i],[4,11+11*i],[5,e>8?5+9*i:0]]),iro:t()<1/45}}add(t,e,i,s={}){let r=s.leg||Sd(t,s.route),a=ce[r],o=(s.leg?.98:us[t])*this.rk,l={id:this.id++,t,des:r,leg:s.leg||null,route:s.route||null,iro:!!s.iro,x:e,y:i,a:s.a||0,vx:s.vx||0,vy:s.vy||0,w:0,r0:o,r:s.grow?o*.62:o,hl:0,ax:0,m:o*o,age:0,act:null,ph:0,at:0,dir:1,tgt:0,cd:2+this.r()*5,over:0,land:0,near:0,fly:0,mood:0,kick:0};return l.im=1/l.m,l.ii=1/(.42*l.m*o*o),this.B.push(l),this.top=Math.max(this.top,t),l}actOf(t){if(t.leg)return null;let e=this.rule;return e.all&&this.r()<e.mix?e.all:t.route&&t.route!=="miracle"?t.route:Ne[t.t].act}aim(t){let e=this.q[0].leg?.98:us[this.q[0].t];this.x=It(t,-this.hw+e*this.rk+.02,this.hw-e*this.rk-.02)}drop(){if(this.cool>0||this.over)return!1;let t=this.q.shift();this.drops++,this.q.push(this.roll()),this.aimx=this.x;let e=this.add(t.t,It(this.x,-this.hw+1*this.rk*(t.leg?.98:us[t.t]),this.hw-this.rk*(t.leg?.98:us[t.t])),this.H+1.75,{leg:t.leg,iro:t.iro,vy:-7,a:(this.r()-.5)*.3});return e.fresh=1,this.cool=.5,this.aim(this.x),this.emit("drop",{b:e}),e}poke(t){if(this.pat<1||!t||t.leg||t.dead||this.over)return!1;this.pat--,this.st.pats++;let e=t.act&&!t.ph?t.act:this.actOf(t);return t.act&&t.ph&&this.end(t),this.tell(t,e,.38),this.emit("pat",{b:t}),!0}at(t,e){let i=null,s=.25;for(let r of this.B){let a=Math.hypot(r.x-t,r.y-e)-r.r;a<s&&(s=a,i=r)}return i}twin(t,e=7){let i=null,s=e;for(let r of this.B)if(r!==t&&r.t===t.t&&!r.leg&&!r.dead){let a=Math.hypot(r.x-t.x,r.y-t.y)-r.r-t.r;a<s&&(s=a,i=r)}return i}tell(t,e,i){let s=xi[e];t.act=e,t.ph=0,t.at=i??s.T,t.aT=t.at;let r=this.twin(t,9);if(t.tgt=0,t.dir=r&&this.r()<.72?Math.sign(r.x-t.x)||1:this.r()<.5?-1:1,t.x<-this.hw+t.r*1.15&&e==="roll"&&(t.dir=1),t.x>this.hw-t.r*1.15&&e==="roll"&&(t.dir=-1),e==="talk"){let a=r||this.near(t);a&&(t.tgt=a.id,t.dir=Math.sign(a.x-t.x)||1)}if(e==="golf"){let a=this.ball(t)||(t.dir*=-1,this.ball(t));a&&(t.tgt=a.id)}if(e==="create"){let a=this.small(t);a&&(t.tgt=a.id)}this.st.acts++,this.emit("tell",{b:t,a:e})}near(t){let e=null,i=9;for(let s of this.B)if(s!==t&&!s.dead){let r=Math.hypot(s.x-t.x,s.y-t.y)-s.r-t.r;r<i&&(i=r,e=s)}return e}small(t){let e=null;for(let i of this.B)i!==t&&!i.leg&&!i.dead&&i.t<11&&(!e||i.t<e.t)&&(e=i);return e}ball(t){let e=null,i=1.1;for(let s of this.B)if(s!==t&&!s.dead&&(s.x-t.x)*t.dir>-.1*t.r){let r=Math.hypot(s.x-t.x,s.y-t.y)-s.r-t.r;r<i&&(i=r,e=s)}return e}get(t){return this.B.find(e=>e.id===t)}mark(t,e){t.by=e,t.byT=this.t+2.4}kickB(t,e,i,s=0){t.vx+=e,t.vy+=i,t.w+=s,t.kick=.6,t.fly=.5}begin(t){let e=t.act,i=this.B;t.ph=1,t.at=xi[e].D,t.aT=t.at,this.emit("act",{b:t,a:e});let s=Math.sqrt(t.r);if(e==="golf"){let r=this.ball(t);if(r){let a=It(Math.sqrt(t.m/r.m),.55,1.5);this.kickB(r,t.dir*7.5*a,14.5*a,-t.dir*7),this.mark(r,e),this.emit("shot",{b:t,o:r})}else this.emit("whiff",{b:t})}if(e==="sneeze"){for(let r of i)if(r!==t){let a=r.x-t.x,o=r.y-t.y,l=Math.hypot(a,o)||1,c=l-t.r-r.r,d=2.6*s;if(c<d){let m=(1-Math.max(0,c)/d)*12.5*It(Math.sqrt(t.m/r.m),.4,1.35);this.kickB(r,a/l*m,o/l*m*.8+m*.42,(this.r()-.5)*10),this.mark(r,e)}}}if(e==="order"){for(let r of i)r!==t&&(this.kickB(r,0,6.5+this.r()*2),this.mark(r,e));this.gatherT=Math.max(this.gatherT,1.5)}if(e==="zerog")for(let r of i)this.mark(r,e);if(e==="zerog"&&(this.zeroT=Math.max(this.zeroT,xi.zerog.D)),e==="create"){let r=this.small(t);r&&this.up(r,"miracle")}if(e==="stand")for(let r of i)r!==t&&r.y>t.y&&Math.hypot(r.x-t.x,r.y-t.y)-r.r-t.r<.2&&this.mark(r,e)}end(t){this.emit("done",{b:t,a:t.act}),t.act=null,t.ph=0,t.cd=(5.5+this.r()*6)*(this.rule.cd||1)*(1-.34*Math.min(1,this.drops/110))}up(t,e){t.dead=1;let i=this.add(Math.min(11,t.t+1),t.x,t.y,{grow:1,route:t.t<11?e:null,vy:3});return this.gain(hl(i.t),i),this.emit("up",{a:t,n:i}),this.B=this.B.filter(s=>!s.dead),this.note(i),i}note(t){t.leg||(this.kinds[t.des]=(this.kinds[t.des]||0)+1)}life(){let t=this.B.filter(s=>s.act&&!s.ph).length,e=(this.B.length>13?3:this.B.length>5?2:1)-t,i=[];for(let s of this.B){if(s.age+=ne,s.near=0,s.kick>0&&(s.kick-=ne),s.fly>0&&(s.fly-=ne),s.r<s.r0&&(s.r=Math.min(s.r0,s.r+s.r0*ne*2.6)),s.leg){s.at+=s.land?ne:0,s.land&&s.at>1.25&&!s.dead&&this.bless(s);continue}s.act?(s.at-=ne,s.ph?(this.doing(s),s.at<=0&&this.end(s)):s.at<=0&&this.begin(s)):this.calmT<=0&&!this.over&&(s.cd-=ne,s.cd<=0&&s.age>2&&s.land&&i.push(s));let r=s.ph&&s.act==="paper"?s.r0*.95:s.ph&&s.act==="stand"?s.r0*.92*(s.at>.35?1:0):0;r&&(s.ax=s.act==="stand"?1:0),s.hl+=It(r-s.hl,-ne*s.r0*3.2,ne*s.r0*(s.act==="stand"?9.5:3.4)),s.hl<.001&&(s.hl=0)}for(;e>0&&i.length;){let s=i.splice(Math.floor(this.r()*i.length),1)[0];this.tell(s,this.actOf(s)),e--}}doing(t){let e=t.act,i=1-t.at/t.aT;if((e==="roll"||e==="paper")&&this.mark(t,e),e==="roll"){let s=Math.sin(Math.min(1,i*1.25)*Math.PI);t.w+=(-t.dir*7.5/Math.sqrt(t.r)*s-t.w)*.25,t.vx+=t.dir*26*s*ne}if(e==="talk"){let s=this.get(t.tgt);if(s&&s!==t){this.mark(s,e);let r=t.x-s.x,a=t.y-s.y,o=Math.hypot(r,a)||1,l=46*It(Math.sqrt(t.m/s.m),.6,1.4)*ne;s.vx+=r/o*l,s.vy+=a/o*l*.8+9*ne,t.vx-=r/o*l*.35}}if(e==="money"){for(let s of this.B)if(s!==t){let r=(s.x-t.x)*t.dir,a=s.y-t.y;if(r>-.2&&Math.abs(a)<t.r+s.r+.8){let o=62*Math.sin(i*Math.PI)*It(t.r/s.r,.5,1.6)*ne;s.vx+=t.dir*o,s.vy+=o*.38,this.mark(s,e),(!s.paid||this.t-s.paid>2)&&(s.paid=this.t,this.gain(20,s,1),this.emit("coin",{b:s}))}}}if(e==="float"){this.mark(t,e);let s=Math.sin(Math.min(1,i*1.1)*Math.PI);t.vy+=(this.g*.98*this.gk+(5.5*s-t.vy)*5)*ne,t.vx+=Math.sin(this.t*2+t.id)*6*ne,t.lite=1}else t.lite=0}bless(t){let e=null;for(let a of this.B)a!==t&&!a.leg&&!a.dead&&Math.hypot(a.x-t.x,a.y-t.y)-a.r-t.r<.22&&(!e||a.t>e.t)&&(e=a);if(!e){t.at>6&&(this.power(t),t.dead=1,this.gain(500,t),this.emit("bye",{b:t}),this.B=this.B.filter(a=>!a.dead));return}t.dead=1,e.dead=1,this.st.legs++,this.power(t);let i=Math.min(11,e.t+1),s=this.add(i,(e.x*e.m+t.x*t.m)/(e.m+t.m),(e.y*e.m+t.y*t.m)/(e.m+t.m),{grow:1,route:"miracle",vy:4,iro:e.iro||this.r()<.1});this.link();let r=this.gain(300+hl(i)*2,s);this.emit("legend",{a:t,o:e,n:s,p:r,c:this.chain}),this.B=this.B.filter(a=>!a.dead),this.note(s),this.merges++}power(t){let e=ce[t.des].p;if(this.emit("power",{b:t,p:e}),e==="warm")for(let i of this.B)i!==t&&this.kickB(i,(this.r()-.5)*5,7+this.r()*4,(this.r()-.5)*6);if(e==="feast")for(let i=0;i<3;i++){let s=this.small(t);s&&this.up(s,null)}if(e==="sweep"){for(let i of this.B)i.t&&i.t<=2&&i!==t&&!i.dead&&(i.dead=1,this.gain(60,i,1),this.emit("sweep",{b:i}));this.B=this.B.filter(i=>!i.dead||i===t)}e==="double"&&(this.dblT=15),e==="pat"&&(this.pat=Math.min(5,this.pat+2)),e==="gather"&&(this.gatherT=3.2),e==="calm"&&(this.calmT=15),e==="lift"&&(this.zeroT=3),e==="time"&&(this.graceT=10)}gain(t,e,i){let s=Math.round(t*(this.dblT>0?2:1));return this.score+=s,i&&this.emit("pt",{x:e.x,y:e.y,p:s}),s}link(t){for(this.chain=this.chT>0&&!t?this.chain+1:1,this.chT=1.9,this.best=Math.max(this.best,this.chain),this.patK+=(this.chain>1?2:1)*(this.rule.pat||1);this.patK>=14;)this.patK-=14,this.pat<3&&(this.pat++,this.emit("charge"))}merge(t,e){t.dead=e.dead=1,this.merges++,this.link(t.fresh&&t.age<2.5||e.fresh&&e.age<2.5);let i=(t.x+e.x)/2,s=(t.y+e.y)/2,r=t.t+1;if(t.t>=11){let u=this.gain(2e4,t);this.emit("bang",{a:t,b:e,x:i,y:s,p:u});for(let p of this.B)if(!p.dead)if(p.t<=5)p.dead=1,this.gain(hl(p.t),p,1),this.emit("sweep",{b:p});else{let x=Math.hypot(p.x-i,p.y-s)||1;this.kickB(p,(p.x-i)/x*12,12)}this.B=this.B.filter(p=>!p.dead);return}let a=null,o=[t,e].filter(u=>u.act&&(u.ph||u.at<u.aT-.25)).sort((u,p)=>p.ph-u.ph)[0],l=o?o.act:[t,e].filter(u=>u.byT>this.t).sort((u,p)=>p.byT-u.byT)[0]?.by;l&&(a=xi[l].k==="gen"?l:"miracle"),this.chain>=3&&(a="miracle");let c=t.iro||e.iro?this.r()<.5:this.r()<1/60,d=this.add(r,i,s,{grow:1,route:a,iro:c,vx:(t.vx+e.vx)/2,vy:4.4,a:Td(t.a)*.3});d.land=1,d.cd=4+this.r()*6;let m=this.gain(hl(r)*ev[Math.min(9,this.chain)]*(a?2:1)*(c?3:1),d);a&&(this.st.routes++,this.st.rk[a]=1),c&&this.st.iro++,this.B=this.B.filter(u=>!u.dead);for(let u of this.B)if(u!==d){let p=u.x-i,x=u.y-s,y=Math.hypot(p,x)||1;y<d.r0+u.r+.5&&(u.vx+=p/y*2.4,u.vy+=x/y*2.4+.6)}this.note(d),this.emit("merge",{a:t,b:e,n:d,p:m,c:this.chain,route:a})}happen(){if(this.hap){let t=this.hap;if(t.t+=ne,t.t<0)return;if(!t.on){if(t.on=1,this.emit("hap",{a:t.k}),t.k==="bonus"&&(this.dblT=12),t.k==="trip"&&(this.zeroT=3.2),t.k==="meet"&&(this.gatherT=3.6),t.k==="lunch")for(let e of this.B)!e.leg&&!e.act&&e.land&&this.tell(e,"roll",.7+this.r()*1.6);if(t.k==="taiso")for(let e of this.B)!e.leg&&!e.act&&e.land&&e.t<8&&this.tell(e,"stand",.6+(e.x+this.hw)/this.hw*1.3)}t.k==="train"&&(this.sway=Math.sin(t.t*2.5)*17*Math.sin(Math.min(1,t.t/5)*Math.PI)**.5),t.t>t.T&&(this.sway=0,this.emit("hapend",{a:t.k}),this.hap=null,this.hapT=42+this.r()*26);return}if(this.hapT-=ne,this.hapT<=0&&!this.over&&this.B.length>5){let t=["train","lunch","taiso","bonus","trip","meet"].filter(i=>i!==this.lastHap),e=t[Math.floor(this.r()*t.length)];this.lastHap=e,this.hap={k:e,t:-2.6,T:{train:5,lunch:3,taiso:4,bonus:12,trip:3.4,meet:4}[e]},this.emit("warn",{a:e})}}step1(){this.t+=ne,this.cool>0&&(this.cool-=ne),this.chT>0&&(this.chT-=ne)<=0&&(this.chain>1&&this.emit("chainend",{c:this.chain}),this.chain=0);for(let o of["calmT","dblT","graceT","gatherT","zeroT"])this[o]>0&&(this[o]-=ne);this.happen(),this.life();let t=this.B,e=t.length,i=this.g*(this.gk=this.zeroT>0?.04:1);if(this.gatherT>0)for(let o of t){let l=!o.leg&&this.twin(o,6);if(l){let c=l.x-o.x,d=l.y-o.y,m=Math.hypot(c,d)||1;o.vx+=c/m*30*ne,o.vy+=d/m*26*ne+5*ne}}if(this.zeroT>0)for(let o of t)o.vy+=(1.7-o.vy*.8)*ne*(this.zeroT>.6?1.6:0),o.vx+=Math.sin(this.t*1.7+o.id*2.4)*5*ne,o.w*=.995;for(let o of t){let l=Td(o.a),c=o.act&&!o.ph?1:0;o.w+=-It(l,-1.2,1.2)*(c?46:o.ph&&o.act!=="roll"?60:o.land?5.5:9)*ne,o.w*=c?.9:o.fly>0||o.ph&&o.act==="roll"?.995:.965,o.vx*=.998}let s=this.P||=[];s.length=0;for(let o=0;o<e;o++)for(let l=o+1;l<e;l++){let c=t[o],d=t[l],m=c.r+c.hl+d.r+d.hl+.35,u=c.x-d.x,p=c.y-d.y;u*u+p*p<m*m&&s.push(c,d)}for(let o=0;o<Ed;o++){for(let l of t){l.vy-=i*Gn,l.vx+=this.sway*Gn;let c=Math.hypot(l.vx,l.vy);c>34&&(l.vx*=34/c,l.vy*=34/c),l.w=It(l.w,-22,22),l.px=l.x,l.py=l.y,l.pa=l.a,l.x+=l.vx*Gn,l.y+=l.vy*Gn,l.a+=l.w*Gn}for(let l=0;l<s.length;l+=2)this.pair(s[l],s[l+1]);for(let l of t)this.wall(l);for(let l of t)l.vx=(l.x-l.px)/Gn,l.vy=(l.y-l.py)/Gn,l.w=(l.a-l.pa)/Gn;if(this.C){for(let l of this.C)l();this.C.length=0}}for(let o=0;o<s.length;o+=2){let l=s[o],c=s[o+1];l.dead||c.dead||l.t!==c.t||l.leg||c.leg||l.age<.12||c.age<.12||this.gap(l,c)<.03&&this.merge(l,c)}let r=0;for(let o of this.B){let l=o.y+o.r0*.55,c=o.land&&o.age>1.1&&l>this.H&&!(o.fly>0&&Math.abs(o.vy)>5)&&!o.leg&&this.graceT<=0&&this.zeroT<=0;o.over=It(o.over+(c?ne:-ne*1.6),0,9),r=Math.max(r,o.over)}let a=this.danger;this.danger=r/3.2,a<.12&&this.danger>=.12&&this.emit("danger"),a>=.06&&this.danger<.06&&this.emit("safe"),this.danger>=1&&!this.over&&(this.over=!0,this.emit("over",{b:this.B.reduce((o,l)=>l.over>o.over?l:o)}))}seg(t){let e=Math.cos(t.a),i=Math.sin(t.a),s=t.hl;return t.ax?[-i*s,e*s]:[e*s,i*s]}close(t,e){let[i,s]=this.seg(t),[r,a]=this.seg(e),o=t.x-e.x,l=t.y-e.y,c=i*i+s*s,d=r*r+a*a,m=i*r+s*a,u=i*o+s*l,p=r*o+a*l,x=0,y=0;if(c>1e-7&&d>1e-7){let h=c*d-m*m;x=h>1e-6?It((m*p-d*u)/h,-1,1):0,y=It((m*x+p)/d,-1,1),x=It((m*y-u)/c,-1,1)}else c>1e-7?x=It(-u/c,-1,1):d>1e-7&&(y=It(p/d,-1,1));return[i*x,s*x,r*y,a*y]}gap(t,e){if(!t.hl&&!e.hl)return Math.hypot(t.x-e.x,t.y-e.y)-t.r-e.r;let[i,s,r,a]=this.close(t,e);return Math.hypot(t.x+i-e.x-r,t.y+s-e.y-a)-t.r-e.r}pair(t,e){let i=0,s=0,r=0,a=0;(t.hl||e.hl)&&([i,s,r,a]=this.close(t,e));let o=t.x+i-e.x-r,l=t.y+s-e.y-a,c=Math.hypot(o,l),d=c-t.r-e.r;if(d>0)return;c<1e-5&&(o=0,l=1,c=1),o/=c,l/=c,(t.leg||e.leg||!t.land||!e.land)&&(t.land&&this.touch(e),e.land&&this.touch(t));let m=i-o*t.r,u=s-l*t.r,p=r+o*e.r,x=a+l*e.r,y=m*l-u*o,h=p*l-x*o,f=t.im*(t.lite?3:1),M=e.im*(e.lite?3:1),E=f+y*y*t.ii,T=M+h*h*e.ii,A=Math.min(-d,.035)/(E+T)*.92,S=(t.vx-t.w*u-(e.vx-e.w*x))*o+(t.vy+t.w*m-(e.vy+e.w*p))*l;t.x+=o*A*f,t.y+=l*A*f,t.a+=y*A*t.ii,e.x-=o*A*M,e.y-=l*A*M,e.a-=h*A*e.ii;let g=-l,b=o,N=m*b-u*g,C=p*b-x*g,D=t.x-t.px-(t.a-t.pa)*u-(e.x-e.px-(e.a-e.pa)*x),B=t.y-t.py+(t.a-t.pa)*m-(e.y-e.py+(e.a-e.pa)*p),I=D*g+B*b,U=f+N*N*t.ii+M+C*C*e.ii,G=-I/U,$=this.mu*A;if(G=It(G,-$,$),t.x+=g*G*f,t.y+=b*G*f,t.a+=N*G*t.ii,e.x-=g*G*M,e.y-=b*G*M,e.a-=C*G*e.ii,S<-3.2){let V=(-S*(1+this.e)-0)/(f+M)*this.e;(this.C||=[]).push(()=>{t.vx+=o*V*f,t.vy+=l*V*f,e.vx-=o*V*M,e.vy-=l*V*M}),S<-5.5&&this.t-(t.hitT||0)>.12&&(t.hitT=e.hitT=this.t,this.emit("hit",{a:t,b:e,v:-S,x:t.x-o*t.r,y:t.y-l*t.r}))}}touch(t){t.land||(t.land=1,t.leg?(t.at=0,this.emit("hello",{b:t})):this.emit("land",{b:t}))}wall(t){let[e,i]=t.hl?this.seg(t):[0,0];for(let s of t.hl?[1,-1]:[0]){let r=e*s,a=i*s;this.plane(t,r,a,0,1,t.y+a-t.r),this.plane(t,r,a,1,0,t.x+r-t.r+this.hw),this.plane(t,r,a,-1,0,this.hw-t.x-r-t.r)}}plane(t,e,i,s,r,a){if(a>0)return;r&&this.touch(t);let o=e-s*t.r,l=i-r*t.r,c=o*r-l*s,d=t.im+c*c*t.ii,m=Math.min(-a,.035)/d,u=(t.vx-t.w*l)*s+(t.vy+t.w*o)*r;t.x+=s*m*t.im,t.y+=r*m*t.im,t.a+=c*m*t.ii;let p=-r,x=s,y=o*x-l*p,h=t.x-t.px-(t.a-t.pa)*l,f=t.y-t.py+(t.a-t.pa)*o,M=t.im+y*y*t.ii,E=this.mu*m,T=It(-(h*p+f*x)/M,-E,E);if(t.x+=p*T*t.im,t.y+=x*T*t.im,t.a+=y*T*t.ii,u<-3.2){let A=-u*this.e;(this.C||=[]).push(()=>{t.vx+=s*A,t.vy+=r*A}),u<-5.5&&this.t-(t.hitT||0)>.12&&(t.hitT=this.t,this.emit("hit",{a:t,b:null,v:-u,x:t.x-s*t.r,y:t.y-r*t.r}))}}step(t){for(this.acc=Math.min(this.acc+t*this.slow,.1);this.acc>=ne&&(this.acc-=ne,this.step1(),!this.over););}};var vi=(n=0,t=0,e=0)=>new k(n,t,e),fe=Math.random,dl={roll:[.55,.72,1.3],paper:[1.2,1.15,1],golf:[.6,1.5,.7],talk:[1.4,.9,.5],stand:[1.6,.5,.5],sneeze:[1,1.3,1.5],money:[1.3,1.4,.7],order:[1.6,1.3,.4],float:[.9,1.4,1.2],zerog:[.7,1.4,1.3],create:[1.8,1.5,.8],miracle:[1.9,1.4,.5]},fl=class{constructor(t){this.R=new Qo({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1}),this.R.toneMapping=Ri,this.R.outputColorSpace=es,this.R.setClearColor(791056,1),this.post=new il(this.R),this.sc=new is,this.cam=new ti(24,.5,4,90),this.q=2,this.scale=1,this.reduce=!1,this.t=0,this.M=new Map,this.kick=vi(),this.kv=vi(),this.zoom=0,this.zv=0,this.pose="play",this.cp=vi(0,7,44),this.ct=vi(0,6.6,0),this.fly=null,this.pt=0,this.sun=new sl(this.R,1536),this.sets=[],this.night=0}async init(t){let e=0,i=[On("lo"),On("accl"),On("room"),Yc("data/board.webp"),Yc("data/news.webp")];for(let c of i)c.then(()=>t?.(++e/i.length));let[,,,s,r]=await Promise.all(i);this.news=r;let a=ni.room,o=(c,d,m)=>{let u=$c(a[c],d,m);return this.sc.add(u),u};this.board=o("board",{PRINT:1},{uPr:{value:s}}),this.desk=o("desk"),this.tank=o("tank",{PRINT:1},{uPr:{value:s}}),this.chalk=o("chalk"),this.props=o("props"),Fn(this.tank),Fn(this.props),this.arms=[0,1].map(c=>{let d=o("arm");return d.scale.x=c?-1:1,d.material.side=2,Fn(d),d});let l=(c,d,m,u,p,x,y)=>{let h=new xe(new Gi(c,d),new be({uniforms:{...Te,uK:{value:y},uLine:this.line||(this.line={value:0})},..._n,vertexShader:"varying vec3 vP, vN; varying vec2 vUv; void main(){ vUv = uv; vec4 w = modelMatrix*vec4(position,1.); vP = w.xyz; vN = normalize(mat3(modelMatrix)*normal); gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:`${hs} uniform float uK, uLine; varying vec3 vP, vN; varying vec2 vUv; void main(){ vec3 v = normalize(uCam-vP), n = normalize(vN); if (dot(n,v)<0.) n = -n; float f = pow(1.-max(dot(n,v),0.),3.); vec2 q = vP.xy; float s = q.x*.62+q.y*.40; float b = smoothstep(.0,.25,fract(s*.16-.12))*smoothstep(.62,.40,fract(s*.16-.12)); b *= .5+.5*n2(q*vec2(.7,.3)); float s2 = smoothstep(.06,.0,abs(fract(s*.16-.80)-.02)); float e = smoothstep(.985,1.,max(abs(vUv.x*2.-1.),abs(vUv.y*2.-1.))); float a = (.030*b+.045*s2)*smoothstep(0.,.5,vUv.y)*uK + f*.16 + e*.20; vec3 c = mix(uSun*.55, uSky, .35)*a; float ln = smoothstep(.05,.0,abs(vP.y-12.4))*(.25+.75*step(.5,fract(vP.x*1.6))); vec3 lc = mix(vec3(1.,.95,.8)*.28, vec3(2.4,.25,.15)*(.6+.4*sin(uT*14.)), uLine); c += ln*lc*uK*step(.5,n.z*n.z); gl_FragColor = vec4(c, 0.); }`}));return h.position.set(m,u,p),h.rotation.y=x,h.renderOrder=9,this.sc.add(h),h};this.glass=[l(10.2,13.1,0,6.6,2.32,0,1),l(10.2,13.1,0,6.6,-2.32,0,.25),l(4.6,13.1,-5.1,6.6,0,Math.PI/2,.2),l(4.6,13.1,5.1,6.6,0,-Math.PI/2,.2)],this.glass[1].renderOrder=-1,this.fx=new ll(this.sc),this.dust=new cl(this.sc),this.guide=new xe(new Gi(.1,1),new be({uniforms:{...Te,uA:{value:1},uL:{value:10}},..._n,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform float uA, uL, uT; varying vec2 vUv; void main(){ float d = fract(vUv.y*uL*1.4+uT*1.2); float a = smoothstep(.62,.5,d)*smoothstep(.0,.12,d)*uA*smoothstep(0.,.1,vUv.y); a *= smoothstep(1.,.5,abs(vUv.x*2.-1.)); gl_FragColor = vec4(vec3(1.,.95,.78)*a*.62,a*.35); }"})),this.guide.renderOrder=6,this.sc.add(this.guide),this.arrow=[0,1,2].map(()=>{let c=new xe(new Gi(1,1),new be({uniforms:{...Te,uA:{value:0},uK:{value:0},uC:{value:vi(1,1,1)}},..._n,depthTest:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv*2.-1.; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform float uA, uK, uT; uniform vec3 uC; varying vec2 vUv; float tri(vec2 p){ return max(abs(p.y)*.72+p.x*.72, -p.x-.0)-.38; } void main(){ vec2 p = vUv*1.15; float a = 0., o = 0.; if (uK < .5) { for (int i=0;i<2;i++){ vec2 q = p-vec2(-.30+float(i)*.52+.07*sin(uT*9.),0.); float d = abs(q.x+abs(q.y)*.85-.18)-.13; d = max(d, abs(q.y)-.55); a = max(a, smoothstep(.02,-.02,d)); o = max(o, smoothstep(.10,.05,d)); } } else if (uK < 1.5) { for (int i=0;i<2;i++){ float s = float(i)*2.-1.; vec2 q = vec2(p.x*s-.52-.07*sin(uT*9.), p.y); float d = max(abs(q.x+abs(q.y)*.85-.10)-.13, abs(q.y)-.45); a = max(a, smoothstep(.02,-.02,d)); o = max(o, smoothstep(.10,.05,d)); } } else { float r = length(p); float d = abs(r-.72-.10*sin(uT*9.))-.055; float w = step(.35,fract(atan(p.x,p.y)*1.9099+uT*.5)); a = smoothstep(.02,-.02,d)*w; o = smoothstep(.08,.03,d)*w; } gl_FragColor = vec4(mix(vec3(.06,.05,.05), uC, a)*o*uA, o*uA); }"}));return c.renderOrder=12,c.visible=!1,this.sc.add(c),c}),this.papers=[],this.clubs=[],this.line.value=0,this.stage=new ki,this.stage.userData.group=1,this.sc.add(this.stage)}fine(){return this.fineP||=On("acch").catch(()=>0)}setQ(t,e=1){this.q=t,this.scale=e,this.post.samples=t>1?4:t>0?2:0,this.resize()}resize(){let t=this.R.domElement.parentElement,e=t.clientWidth||innerWidth,i=t.clientHeight||innerHeight,s=Math.min(devicePixelRatio||1,this.pr||[1.5,2,2.6][this.q])*this.scale;this.R.setPixelRatio(1);let r=Math.round(e*s),a=Math.round(i*s);this.R.setSize(r,a,!1),this.W=e,this.Hh=i,this.post.resize(r,a),this.cam.aspect=e/i,this.frame()}frame(){let t=this.W/this.Hh,e=this.padT??74,i=this.padB??128,s=Math.tan(this.cam.fov*Math.PI/360)*2,r=17.5,a=1-(e+i)/this.Hh,o=Math.max(r/Math.max(.3,a),11.1/t);this.dist=o/s+1,this.midY=16.6-o*(.5-e/this.Hh)-Math.max(0,o*a-r)*.45}cut(t,e={}){this.pose=t,this.po=e,this.pt=0}jump(){this.snap=1}point(t,e){let i=vi(t/this.W*2-1,1-e/this.Hh*2,.5).unproject(this.cam).sub(this.cam.position),s=-this.cam.position.z/i.z;return[this.cam.position.x+i.x*s,this.cam.position.y+i.y*s]}px(t,e,i=0){let s=vi(t,e,i).project(this.cam);return[(s.x+1)/2*this.W,(1-s.y)/2*this.Hh]}shake(t){this.reduce&&(t*=.25),this.kv.x+=(fe()-.5)*t*22,this.kv.y+=(fe()-.5)*t*22}punch(t){this.reduce||(this.zv+=t)}clear(){for(let t of this.M.values())t.dispose();this.M.clear();for(let t of this.sets)t.dispose();this.sets=[],this.held?.dispose(),this.held=null,this.fx.clear(),this.stage.clear();for(let t of[...this.papers,...this.clubs])t.visible=!1;for(let t of this.arrow)t.visible=!1}oji(t){let e=this.M.get(t.id);return e||(e=new js(t.des,{iro:t.iro,fine:this.q>1&&t.r0>2}),e.joy=t.grow?.55:0,e.b=t,this.M.set(t.id,e),this.sc.add(e.o3),e.step(.001)),e}holdNew(t){if(this.held&&(this.held.dispose(),this.held=null),!t)return;let e=t.leg||"t"+t.t;this.held=new js(e,{iro:t.iro}),this.held.r=t.leg?.98:us[t.t],this.held.in=0,this.sc.add(this.held.o3),this.armO=1}paper(t){let e=this.papers[t];if(!e){let i=ni.accl.a_newspaper,s=new xe(Hr(i),Gr({PRINT:1,BEND:1,TWO:1},{uPr:{value:this.news}}));s.frustumCulled=!1,Fn(s),this.sc.add(s),e=this.papers[t]=s}return e.visible=!0,e}club(t){let e=this.clubs[t];if(!e){let i=$c(ni.accl.a_club);Fn(i),this.sc.add(i),e=this.clubs[t]=i}return e.visible=!0,e}sync(t,e){let i=0,s=0,r=0,a=new Set;this.sway=Pi(this.sway||0,t.sway*.012,9,e);let o=t.zeroT>0;for(let h of t.B){let f=this.oji(h),M=h.r*1.06;a.add(h.id);let E=f.rk=f.rk===void 0?h.r:Pi(f.rk,h.r,22,e);f.o3.position.set(h.x,h.y,h.leg?.5:(h.id%3-1)*.16),f.o3.rotation.z=h.a,f.o3.scale.setScalar(E*1.06);let T=Math.hypot(h.vx,h.vy),A=h.act==="stand"&&h.hl>0,S=h.act==="paper"?h.hl/h.r0:0;f.mt.o.uLeg.value=h.ax&&h.hl?2*h.hl/h.r0:0,f.mt.o.uWide.value=h.ax?0:h.hl/h.r0*.92,f.lift=h.ax&&h.hl?h.hl/h.r0:0;let g=h.act?1-h.at/h.aT:0;h.leg?f.mood(h.land?"wave":"fall"):h.act?f.act(h.act,g,!h.ph,h.dir):f.joy>0?(f.joy-=e,f.mood("joy")):h.over>.3?f.mood("fear"):!h.land||h.fly>0&&T>5?f.mood("fall"):Math.abs(h.w)>5||o?f.mood("dizzy"):f.mood("idle"),h.act&&!h.ph&&h.act==="stand"&&(f.o3.position.x+=Math.sin(this.t*60)*.03),f.q.rise+=f.lift,f.phz=0;let b=h.vx-(f.pvx||0);f.pvx=h.vx,f.step(e,It(-b*.5-h.vx*.02,-4,4)),f.walk=0;let N=f.mt.o.uTint.value;f.fl>0?(f.fl-=e*5,N.set(1.6,1.4,.95,Math.max(0,f.fl)*.8)):h.over>.2?N.set(1.6,.12,.08,.22+.22*Math.sin(this.t*13)):N.w=0;let C=f.mt.o.uSpecial.value;if(C.z=0,h.act==="paper"&&(h.ph||g>.45)){let D=this.paper(i++),B=h.ph?1:He((g-.45)/.5)*.55,I=h.hl+h.r0*.72*B;D.position.set(h.x,h.y,0),D.rotation.z=h.a,D.translateY(-h.r0*.1),D.translateZ(h.r0*.82+.2),D.scale.set(I,h.r0*.86*Math.min(1,B*1.4),h.r0),D.o3=0,D.material.o.uBend.value.set(.35+.1*Math.sin(this.t*2),1,this.t*6,0),D.rotation.x=-.12}if(h.act==="golf"){let D=this.club(s++),B=h.ph?He(Math.min(1,g*4.5)):0,I=h.ph?1:He(Math.min(1,g*2.2)),U=h.ph?cn(-2,2.3,B):-2*I+.1*Math.sin(this.t*9);D.position.set(h.x+h.dir*h.r0*.12,h.y-h.r0*.18,h.r0*.62+.3),D.rotation.set(-.35,h.dir<0?Math.PI:0,h.dir*U*(h.dir<0?-1:1)*1),D.scale.setScalar(h.r0*.95),h.dir<0?D.rotation.set(.35,Math.PI,U):D.rotation.set(-.35,0,U)}if(h.act&&!h.ph&&r<3){let D={roll:0,golf:0,money:0,talk:0,paper:1,stand:3,sneeze:2,order:2,zerog:2,create:2,float:3}[h.act],B=this.arrow[r++],I=B.material.uniforms;B.visible=!0,I.uA.value=Math.min(1,g*4)*(.72+.28*Math.sin(this.t*11)),I.uK.value=D===3?0:D,I.uC.value.set(...dl[h.act]).multiplyScalar(.85);let U=D===2?h.r0*2+2.6*Math.sqrt(h.r0)*.9:D===1?h.r0*3.6:Math.max(1.1,h.r0*.95);B.scale.set(U,U,1),D===0?(B.position.set(h.x+h.dir*(h.r0+U*.42),h.y+(h.act==="golf"?h.r0*.55:0),2.6),B.rotation.z=h.dir>0?h.act==="golf"?.75:0:Math.PI-(h.act==="golf"?.75:0)):D===3?(B.position.set(h.x,h.y+h.r0+U*.42,2.6),B.rotation.z=Math.PI/2):(B.position.set(h.x,h.y,2.6),B.rotation.z=0)}this.acting(h,f,g,e)}for(let[h,f]of this.M)if(!a.has(h))if(f.goT===void 0)f.dispose(),this.M.delete(h);else{f.goT+=e*6;let M=f.go,E=He(Math.min(1,f.goT));f.o3.position.lerp(vi(M[0],M[1],.4),E*.5),f.o3.scale.multiplyScalar(1-E*.35),f.step(e),f.goT>=1&&(f.dispose(),this.M.delete(h))}for(let h=i;h<this.papers.length;h++)this.papers[h].visible=!1;for(let h=s;h<this.clubs.length;h++)this.clubs[h].visible=!1;for(let h=r;h<3;h++)this.arrow[h].visible=!1;let l=this.held,c=this.armX=Pi(this.armX??0,t.x,26,e),d=t.H+1.75;if(l){l.in=Math.min(1,l.in+e*4.2);let h=d+(1-He(l.in))*3.4;l.o3.position.set(c,h,.2),l.o3.scale.setScalar(l.r*t.rk*1.06*(.6+.4*He(l.in)));let f=(c-(this.pax??c))/Math.max(e,.001);this.pax=c,this.swg=Pi(this.swg||0,It(-f*.035,-.55,.55),8,e),l.o3.rotation.z=this.swg+.04*Math.sin(this.t*2.6),l.mood("held"),l.step(e,It(f*-.1,-3,3))}this.armG=Pi(this.armG??.6,l&&l.in>.3?l.r*.52:1.5,20,e);let m=d+(l?l.r*.42+(1-He(l.in))*3.4:1.2+(this.rel=(this.rel||0)+e*6));l&&(this.rel=0),this.arms.forEach((h,f)=>{let M=f?-1:1;h.position.set(c+M*this.armG,m,.25),h.rotation.z=-M*.03,h.visible=this.pose==="play"||this.pose==="over"});let u=0;if(l){let h=l.r;for(let f of t.B){let M=Math.abs(f.x-c);M<f.r+h*.9&&f.y<d-1&&(u=Math.max(u,f.y+Math.sqrt(Math.max(0,(f.r+h)**2-M*M))-h))}}let p=this.guide,x=d-(l?l.r:0)*1.02,y=Math.max(.2,x-u);p.visible=!!l&&this.pose==="play",p.position.set(c,u+y/2,0),p.scale.set(1,y,1),p.material.uniforms.uL.value=y,p.material.uniforms.uA.value=l?l.in:0,this.line.value=Pi(this.line.value,It(t.danger*3,0,1),8,e),Te.uPC.value[0].set(1.6,.16,.08).multiplyScalar(this.line.value*(.5+.5*Math.sin(this.t*8))),Te.uPL.value[0].set(0,13,3,5)}acting(t,e,i,s){let r=this.fx,a=t.act,o=t.r0;if(!a)return e.w&&Math.random()<0,void 0;let l=dl[a];if(!t.ph){if(e.tk=(e.tk||0)-s,e.tk>0)return;let c=t.x-Math.sin(t.a)*o*.5,d=t.y+Math.cos(t.a)*o*.5;if(a==="roll"&&(r.add({k:11,x:c+o*.4,y:d+o*.3,z:2.4,vx:.8,vy:1.6,s:.2,s1:.2+o*.2,dr:.3,l:1.2,c:[.95,.98,1],r:-.2,vr:.3}),e.tk=.55),a==="sneeze"&&(r.add({k:5,x:t.x+(fe()-.5)*o*.3,y:t.y+o*.15,z:o*.8+1,vx:(fe()-.5)*2,vy:1,g:9,s:.1+o*.04,l:.7,c:[.62,.85,1]}),e.tk=.3),a==="stand"&&(r.puff(t.x+(fe()-.5)*o,t.y-o*.8,1.4,1,void 0,2,.4),e.tk=.12),a==="golf"&&(e.tk=.4),a==="talk"&&(r.add({k:12,x:c+t.dir*o*.6,y:d+o*.3,z:2.4,vx:t.dir*1.4,vy:1.3,s:.24+o*.06,l:.9,c:[1,.86,.5],r:(fe()-.5)*.5}),e.tk=.45),a==="money"&&(r.bills(t.x,t.y,2,t.dir*.25,1),e.tk=.2),["order","create","zerog","float"].includes(a)){let m=fe()*6.28;r.add({k:7,x:t.x+Math.cos(m)*o*1.2,y:t.y+Math.sin(m)*o*1.2,z:2.2,vx:-Math.cos(m)*2,vy:-Math.sin(m)*2,s:.5,s1:.1,l:.5,c:l,ad:1}),e.tk=.08}a==="paper"&&(e.tk=.4);return}if(a==="money"&&(r.bills(t.x+t.dir*o*.5,t.y,1.6,t.dir,1),fe()<.6&&r.add({k:1,x:t.x+t.dir*o,y:t.y+(fe()-.5)*o*2,z:1.5,vx:t.dir*26,s:.06,len:1.6,l:.3,c:[1,1,.9],a:.35})),a==="talk"&&fe()<s*5&&r.add({k:12,x:t.x+t.dir*o*.7,y:t.y+o*.5,z:2.4,vx:t.dir*3,vy:1.6,s:.26+o*.05,l:.8,c:[1,.86,.5],r:(fe()-.5)*.6}),a==="roll"&&fe()<s*14&&r.puff(t.x,t.y-o*.9,1,1,void 0,1.5,.35),(a==="float"||a==="zerog")&&fe()<s*26&&r.add({k:2,x:t.x+(fe()-.5)*o*2.4,y:t.y-o,z:1.6,vy:3+fe()*3,s:.12,l:.9,c:l,ad:1,dr:.5}),a==="create"&&fe()<s*60){let c=fe()*6.28;r.add({k:1,x:t.x+Math.cos(c)*o,y:t.y+Math.sin(c)*o,z:1.6,vx:Math.cos(c)*14,vy:Math.sin(c)*14,s:.07,len:.8,l:.35,c:l,ad:.8})}}event(t){let e=this.fx,i=t.b,s=i&&this.M.get(i.id);if(t.k==="drop"&&this.held){let r=this.held;r.b=i,r.fine=0,r.grow=0,this.M.set(i.id,r),r.rk=i.r,r.joy=0,this.held=null}if(t.k==="hit"){let r=It(t.v/18,0,1);for(let a of[t.a,t.b]){let o=a&&this.M.get(a.id);o&&o.bump(-r*5.5)}t.v>11&&(e.puff(t.x,t.y,1.4,3,void 0,3+r*4,.25+r*.3),this.shake(r*r*.22*Math.min(1.6,t.a.r)))}if(t.k==="act"){let r=dl[t.a],a=i.r0;if(s&&s.bump(t.a==="stand"?6:3),t.a==="sneeze"){this.shake(.5+a*.1),this.punch(-.35),e.ring(i.x,i.y,2.2,a*.6,a+2.6*Math.sqrt(a),.34,[1.2,1.3,1.4],.9),e.ring(i.x,i.y,2.2,a*.3,a+1.6*Math.sqrt(a),.28,[1.3,1.3,1.3],.7);for(let o=0;o<26;o++){let l=fe()*6.28;e.add({k:o%3?1:5,x:i.x+Math.cos(l)*a*.5,y:i.y+Math.sin(l)*a*.5,z:2.2,vx:Math.cos(l)*(12+fe()*14),vy:Math.sin(l)*(12+fe()*14),s:o%3?.07:.14,len:.9,dr:3.4,l:.3+fe()*.3,c:o%3?[1.2,1.3,1.35]:[.66,.88,1]})}e.puff(i.x,i.y,2,9,[.95,.97,1],12,.7)}if(t.a==="stand"){e.puff(i.x,i.y-a,1.4,7,void 0,7,.5),this.shake(.25);for(let o=0;o<8;o++)e.add({k:1,x:i.x+(fe()-.5)*a*1.8,y:i.y+a,z:1.8,vy:18+fe()*10,s:.07,len:1.1,l:.3,c:[1.4,1.2,.9],a:.7})}if(t.a==="paper")for(let o=0;o<5;o++)e.add({k:9,x:i.x,y:i.y,z:2.4,vx:(fe()-.5)*16,vy:4+fe()*5,g:13,s:.16,l:.9,vr:8,r:fe()*6,c:[.92,.89,.8]});["order","create","zerog","money","float"].includes(t.a)&&(e.ring(i.x,i.y,2.2,a*.5,a*3.4,.6,r,.9),e.glow(i.x,i.y,2,a*2.2,.5,r,.6),this.shake(.2),this.punch(-.2))}if(t.k==="shot"){let r=t.o;e.stars((i.x+r.x)/2,(i.y+r.y)/2,2.4,8,[[1.5,1.3,.5],[1.3,1.3,1.2]],12,.3),e.ring(r.x,r.y,2.2,.3,1.9,.24,[1.4,1.3,1],.9),this.shake(.35),this.punch(-.25);let a=this.M.get(r.id);a&&a.bump(-7)}if(t.k==="whiff"&&e.puff(i.x+i.dir*i.r0,i.y,1.6,2,void 0,4,.3),t.k==="pat"&&(e.stars(i.x,i.y+i.r0*.4,2.6,6,[[1.4,1.1,.5]],8,.24),s&&s.bump(-7),s&&(s.fl=1)),t.k==="merge"||t.k==="up"||t.k==="legend"){let r=t.n,a=r.r0;for(let u of[t.a,t.k==="merge"?t.b:t.o]){let p=u&&this.M.get(u.id);p&&(p.goT=0,p.go=[r.x,r.y])}let o=this.oji(r);o.joy=.8,o.bump(9),o.fl=1,o.rk=a*.5;let l=Ne[r.t],c=iv(l.c),d=!!t.route||t.k==="legend"||r.iro,m=t.route?dl[t.route]:[1.35,1.2,.8];e.ring(r.x,r.y,2.2,a*.4,a*1.9,.34,m,.9),e.puff(r.x,r.y,1.8,5+(a*2|0),[1,.97,.88],5+a*3,.3+a*.16),e.stars(r.x,r.y,2.4,5+r.t,[c,[1.4,1.25,.8],[1.2,1.2,1.2]],6+a*3.2,.2+a*.06),e.glow(r.x,r.y,1.9,a*1.7,.26,m,.5),d&&(e.add({k:13,x:r.x,y:r.y,z:-1.6,s:a*2.2,s1:a*3.6,l:1,c:m,a:.55,ad:.9,vr:1.1}),e.ring(r.x,r.y,2.2,a,a*3,.55,m,.7)),this.shake(.05+.035*r.t+(d?.12:0)),this.punch(-.06*r.t*.5-(d?.2:0))}if(t.k==="bang"){this.shake(2.4),this.punch(-2),this.white=1,e.stars(t.x,t.y,3,60,[[2,1.6,.6],[.7,1.5,1.8],[1.8,.8,1.3]],26,.5);for(let r=0;r<4;r++)e.ring(t.x,t.y,2.4,1,9+r*4,.6+r*.25,[1.8,1.5,1],.9)}(t.k==="sweep"||t.k==="bye")&&(e.puff(i.x,i.y,2,6,[1,1,.95],6,.5),e.stars(i.x,i.y,2.4,6,[[1.5,1.4,.8]],8,.22)),t.k==="coin"&&e.stars(i.x,i.y,2.4,2,[[1.5,1.2,.3]],7,.2),t.k==="hello"&&(e.add({k:13,x:i.x,y:i.y,z:-1.4,s:2.5,s1:4,l:1.4,c:[1.9,1.5,.5],a:.7,ad:.9,vr:1.4}),e.ring(i.x,i.y,2.2,.5,4,.5,[1.9,1.5,.6],1),this.shake(.4)),t.k==="over"&&this.shake(1.2)}show(t,e={}){for(let i of this.sets)i.dispose();return this.sets=t.map(i=>{let s=new js(i.des,{iro:i.iro,fine:i.fine??!0});return s.st={mood:"idle",ry:0,s:1,x:0,y:1,z:0,...i},this.sc.add(s.o3),s}),this.sets}render(t,e){this.t+=t,Te.uT.value=this.t;for(let y of this.sets){let h=y.st;h.u=(h.u||0)+t,h.act?y.act(h.act,h.u%2.4/2.4,h.tell,h.dir||1):y.mood(h.mood,h.k),y.walk=h.walk||0,y.o3.position.set(h.x,h.y+(h.walk?Math.abs(Math.sin(y.t*9))*.08*h.s:0),h.z),y.o3.rotation.set(0,h.ry,h.rz||0),y.o3.scale.setScalar(h.s),y.step(t),h.tick?.(y,t)}let i=Math.min(t,.04);this.kv.addScaledVector(this.kick,-340*i).multiplyScalar(Math.exp(-13*i)),this.kick.addScaledVector(this.kv,i),this.zv+=(-this.zoom*160-this.zv*15)*i,this.zoom+=this.zv*i,this.pt+=t;let s=this.pose,r=this.po||{},a,o,l=24,c=this.dist,d=this.midY;s==="play"||s==="over"?(a=[(this.sway||0)*1.5,d+2.2,c],o=[0,d,0]):(a=r.p||[0,6,30],o=r.l||[0,4,0],l=r.fov||24,r.drift&&(a=[a[0]+Math.sin(this.t*.22)*r.drift,a[1]+Math.sin(this.t*.17)*r.drift*.3,a[2]]));let m=this.snap?1:1-Math.exp(-t*(r.k||5));this.snap=0,this.cp.lerp(vi(...a),m),this.ct.lerp(vi(...o),m),this.fv=cn(this.fv??l,l,m);let u=this.cam;u.position.copy(this.cp).add(this.kick),u.position.z+=this.zoom,u.fov=this.fv,u.updateProjectionMatrix(),u.up.set(0,1,0),u.lookAt(this.ct.x+this.kick.x*.7,this.ct.y+this.kick.y*.7,this.ct.z),u.updateMatrixWorld(),Te.uCam.value.copy(u.position),s==="play"||s==="over"?this.sun.span(9.5,11.5,[0,7,0]):this.sun.span(r.sw||9,r.sh||11,r.sa||[o[0],o[1],0]);let p=this.post.u;p.time.value=this.t%100,p.bloom.value=this.blm??.42,p.vig.value=this.vig??.85,p.sat.value=1.06,p.exposure.value=1,p.dof.value.w=0;let x=this.line?this.line.value:0;p.edge.value.set(1,.3,.22,x*.75),e?.zeroT>0?p.tint.value.lerp(vi(.84,.94,1.16),.08):e?.dblT>0?p.tint.value.lerp(vi(1.12,1.04,.84),.08):p.tint.value.lerp(vi(1.03,1,.955),.08),this.white=Math.max(0,(this.white||0)-t*.9),p.flash.value.set(1,.97,.88,this.reduce?0:this.white*.9),p.spd.value=0,p.ca.value=Pi(p.ca.value,this.reduce?0:Math.min(.6,Math.abs(this.zoom)*.5),10,t),p.blur.value=0,this.fx.step(t),this.sun.render(this.sc),this.post.render(this.sc,this.cam)}},iv=n=>{let t=parseInt(n.slice(1),16);return[((t>>16)/255)**2*1.4,((t>>8&255)/255)**2*1.4,((t&255)/255)**2*1.4]};var pl=class{constructor(t){this.base=t,this.ready=!1,this.vol={music:.8,sfx:.9,voice:.9},this.buf={},this.loops={},this.bags={},this.lastPlay={},this.song=null,this.state="off",this.live=new Set,this.fevFx=[],this.combo=0,this.inten=0,this.log=null}get running(){return!!this.ready&&this.ctx?.state==="running"}now(t=0){return(this.ctx?.currentTime||0)+t}hasSong(t){let e=this.meta?.music?.[t];return!!e&&e.files.every(i=>this.buf[i]&&this.buf[i].org!==void 0)}beatLen(t=this.song){let e=this.meta?.music?.[t];return e?60/e.bpm:.4}muffle(t){if(!this.ctx)return;let e=this.ctx.currentTime;this.bus.music.gain.setTargetAtTime(this.vol.music**2*1.35*(t?.3:1),e,.08),this.muf=t}dip(t){let e=this.ctx.currentTime,i=this.cut.gain;i.cancelScheduledValues(e),i.setTargetAtTime(0,e,.02),i.setTargetAtTime(1,e+t,.12)}init(t){if(this.ctx){this.used=!0,this.ctx.state!=="running"&&this.ctx.resume();return}let e=this.ctx=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"});if(navigator.audioSession)try{navigator.audioSession.type="playback"}catch{}let i=(o=1,l)=>{let c=e.createGain();return c.gain.value=o,l&&c.connect(l),c};this.lim=e.createDynamicsCompressor(),Object.assign(this.lim,{}),this.lim.threshold.value=-3,this.lim.knee.value=0,this.lim.ratio.value=20,this.lim.attack.value=.002,this.lim.release.value=.09,this.lim.connect(e.destination),this.master=i(.92,this.lim),this.glue=e.createDynamicsCompressor(),this.glue.threshold.value=-15,this.glue.knee.value=12,this.glue.ratio.value=2.2,this.glue.attack.value=.012,this.glue.release.value=.16,this.glue.connect(this.master),this.bus={};for(let o of["music","sfx","voice"])this.bus[o]=i(1,this.glue);this.duck=i(1,this.bus.music),this.hp=e.createBiquadFilter(),this.hp.type="highpass",this.hp.frequency.value=20,this.lp=e.createBiquadFilter(),this.lp.type="lowpass",this.lp.frequency.value=2e4,this.hp.connect(this.lp),this.lp.connect(this.duck),this.cut=i(1,this.hp),this.stem={};for(let o of["drums","bass","other","vocals","full","pinch"])this.stem[o]=i(o==="pinch"?0:1,o==="pinch"?this.duck:this.cut);this.olp=e.createBiquadFilter(),this.olp.type="lowpass",this.olp.frequency.value=1500,this.olp.Q.value=.4,this.stem.other.disconnect(),this.stem.other.connect(this.olp),this.olp.connect(this.cut),this.rev={};for(let[o,l,c,d,m]of[["bar",.7,5.5,.008,.75],["hall",2.6,2.6,.03,.45]]){let u=e.createConvolver();u.buffer=this.ir(l,c,d,m);let p=i(o==="bar"?.8:.95,this.glue);u.connect(p),this.rev[o]=u}this.dly=e.createDelay(1),this.dly.delayTime.value=.19;let s=i(.34),r=i(.5,this.glue),a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=1900,a.Q.value=.5,this.dly.connect(a),a.connect(s),s.connect(this.dly),a.connect(r),this.ana=e.createAnalyser(),this.ana.fftSize=512,this.lim.connect(this.ana),this.setVol(this.vol),document.addEventListener("visibilitychange",()=>{document.hidden?e.suspend():this.used&&e.resume()})}ir(t,e,i,s){let r=this.ctx,a=t*r.sampleRate|0,o=r.createBuffer(2,a,r.sampleRate);for(let l=0;l<2;l++){let c=o.getChannelData(l),d=0,m=i*r.sampleRate|0;for(let u=m;u<a;u++){let p=(u-m)/(a-m),x=cn(s,.12,p);d+=(Math.random()*2-1-d)*x,c[u]=d*Math.pow(1-p,e)}for(let u=0;u<9;u++){let p=m+((.002+Math.random()*.045)*r.sampleRate|0);c[p]+=(Math.random()<.5?-1:1)*(.7-u*.06)}}return o}setVol(t){if(Object.assign(this.vol,t),!this.ctx)return;let e=this.ctx.currentTime;for(let i in this.bus)this.bus[i].gain.setTargetAtTime(this.vol[i]**2*{music:1.35,sfx:1.1,voice:1.6}[i],e,.03)}async fetchBuf(t){if(this.buf[t])return this.buf[t];let e=await fetch(`${this.base}audio/${t}.mp3`);if(!e.ok)throw new Error(t+" "+e.status);let i=await e.arrayBuffer();return this.buf[t]=await new Promise((s,r)=>{this.ctx.decodeAudioData(i,s,r)?.catch?.(r)})}origin(t){let e=t.getChannelData(0),i=Math.min(e.length,t.sampleRate*.3|0),s=0;for(let r=0;r<i;r++)s=Math.max(s,Math.abs(e[r]));for(let r=0;r<i;r++)if(Math.abs(e[r])>s*.5)return r/t.sampleRate-.1;return 0}async load(t){this.meta=await(await fetch(this.base+"audio/meta.json")).json(),await Promise.all(["sfx","voice"].map(async e=>{let i=await this.fetchBuf(e);i.org=this.origin(i),t?.(e==="sfx"?.6:1)})),this.ready=!0}async loadMusic(t){this.meta?.music?.[t]&&await Promise.all(this.meta.music[t].files.map(e=>this.fetchBuf(e).then(i=>{i.org??=this.origin(i)})))}freeMusic(t){for(let[e,i]of Object.entries(this.meta.music))if(!t.includes(e))for(let s of i.files)delete this.buf[s]}pick(t){let e=this.meta.sfx[t];if(!e)return null;let i=this.bags[t];(!i||!i.length)&&(i=this.bags[t]=e.map((r,a)=>a).sort(()=>Math.random()-.5),i.length>1&&i[i.length-1]===this.lastPlay[t+"#"]&&i.unshift(i.pop()));let s=i.pop();return this.lastPlay[t+"#"]=s,e[s]}play(t,{gain:e=1,pan:i=0,rate:s=1,vary:r=.05,room:a=.16,hall:o=0,echo:l=0,when:c=0,bus:d="sfx",gap:m=0}={}){if(!this.ready||this.ctx.state!=="running")return null;let u=this.ctx,p=Math.max(u.currentTime,c);if(m&&p-(this.lastPlay[t]??-9)<m)return null;let x=this.pick(t);if(!x)return null;this.lastPlay[t]=p,this.log?.push([p,t]);let y=this.buf.sfx,h=u.createBufferSource();h.buffer=y,h.playbackRate.value=s*(1+(Math.random()*2-1)*r);let f=u.createGain();f.gain.value=e*(1+(Math.random()*2-1)*Math.min(.18,r*2));let M=u.createStereoPanner();M.pan.value=It(i,-1,1),h.connect(f),f.connect(M),M.connect(this.bus[d]);for(let[E,T]of[["bar",a],["hall",o]])if(T){let A=u.createGain();A.gain.value=T,M.connect(A),A.connect(this.rev[E]),h.addEventListener("ended",()=>A.disconnect())}if(l){let E=u.createGain();E.gain.value=l,M.connect(E),E.connect(this.dly),h.addEventListener("ended",()=>E.disconnect())}return h.start(p,y.org+x[0],x[1]),h.onended=()=>{M.disconnect()},h}note(t,e,i={}){let s=this.song&&this.meta.music[this.song],r=s?.root??9,a=s?.scale??[0,3,5,7,10],o=Math.floor(e/a.length),l=r+a[(e%a.length+a.length)%a.length]+o*12;this.play(t,{...i,vary:0,rate:Math.pow(2,(l-12)/12)})}loop(t,e,i=1,s=0){if(!this.ready)return;let r=this.ctx,a=this.loops[t];if(!a){if(e<.004)return;let l=this.meta.loops[t];if(!l)return;let c=r.createBufferSource();c.buffer=this.buf.sfx,c.loop=!0,c.loopStart=this.buf.sfx.org+l[0],c.loopEnd=c.loopStart+l[1];let d=r.createGain();d.gain.value=0;let m=r.createStereoPanner();c.connect(d),d.connect(m),m.connect(this.bus.sfx);let u=r.createGain();u.gain.value=.12,m.connect(u),u.connect(this.rev.bar),c.start(0,c.loopStart+Math.random()*l[1]*.9),a=this.loops[t]={s:c,g:d,p:m,x:u,quiet:0}}let o=r.currentTime;a.g.gain.setTargetAtTime(e,o,e>a.g.gain.value?.025:.07),a.s.playbackRate.setTargetAtTime(i,o,.05),a.p.pan.setTargetAtTime(s,o,.05),e<.004?++a.quiet>90&&(a.s.stop(),a.p.disconnect(),a.x.disconnect(),delete this.loops[t]):a.quiet=0}stopLoops(){for(let t in this.loops){let e=this.loops[t];e.g.gain.setTargetAtTime(0,this.ctx.currentTime,.06),e.s.stop(this.ctx.currentTime+.4)}this.loops={}}async loadVoice(t){let e=await this.fetchBuf("voice_"+t);e.org??=this.origin(e)}trim(t){let e=this.meta?.music||{},i=new Set(["sfx","voice",...t.map(s=>"voice_"+s),...t.flatMap(s=>e[s]?.files||[])]);this.song&&e[this.song]&&e[this.song].files.forEach(s=>i.add(s));for(let s in this.buf)i.has(s)||delete this.buf[s]}nextLen(t){let e=this.meta?.voice?.[t];if(!e)return 0;let i=this.bags["v"+t];return i?.length||(i=this.bags["v"+t]=e.map((s,r)=>r).sort(()=>Math.random()-.5)),e[i[i.length-1]][1]}say(t,{prio:e=1,chance:i=1,gap:s=0,pan:r=0,hall:a=0,rate:o=1,delay:l=0,i:c=-1}={}){if(!this.ready||Math.random()>i)return!1;let d=this.meta.voice[t];if(!d||!this.buf["voice"+(d[0][3]||"")])return!1;let m=this.ctx,u=m.currentTime+l;if(this.vcur&&this.vcur.end>u&&this.vcur.prio>=e||u-(this.lastPlay["v"+t]??-99)<s)return!1;let p=this.bags["v"+t];p?.length||(p=this.bags["v"+t]=d.map((A,S)=>S).sort(()=>Math.random()-.5));let x=d[c>=0?c:p.pop()];this.lastPlay["v"+t]=u,this.vcur&&this.vcur.end>u&&this.vcur.g.gain.setTargetAtTime(0,u,.03);let y=m.createBufferSource(),h=this.buf["voice"+(x[3]||"")];y.buffer=h,y.playbackRate.value=o;let f=m.createGain(),M=m.createStereoPanner();M.pan.value=r,y.connect(f),f.connect(M),M.connect(this.bus.voice);let E=m.createGain();E.gain.value=a||.07,M.connect(E),E.connect(a?this.rev.hall:this.rev.bar),y.start(u,h.org+x[0],x[1]),y.onended=()=>{M.disconnect(),E.disconnect()};let T=x[1]/o;return this.vcur={end:u+T,prio:e,g:f},this.duckBy(.62,T,u),this.log?.push([u,"v:"+t]),this.onSay?.(x[2],T+l,t),!0}duckBy(t,e,i=this.ctx.currentTime){let s=this.duck.gain;s.cancelScheduledValues(i),s.setTargetAtTime(t,i,.03),s.setTargetAtTime(1,i+e,.18)}startPart(t,e,i={}){let s=this.meta.music[this.song],r=s.parts[t],a=240/s.bpm,o=r.bars*a,l=[];for(let c of s.files){let d=this.buf[c];if(!d)continue;let m=c.split("_").pop(),u=this.ctx.createBufferSource(),p=this.ctx.createGain();u.buffer=d,u.loop=i.loop!==!1,u.loopStart=d.org+r.t,u.loopEnd=u.loopStart+o,p.gain.setValueAtTime(0,Math.max(0,e-.004)),p.gain.linearRampToValueAtTime(1,e+(i.fade??.004)),u.connect(p),p.connect(this.stem[m]||this.stem.full);let x=i.offset||0;u.start(e,u.loopStart+x),l.push([u,p]),this.live.add(l[l.length-1]);let y=l[l.length-1];u.addEventListener("ended",()=>{this.live.delete(y),p.disconnect()})}return this.stopPart(e),this.cur={part:t,t0:e-(i.offset||0),len:o,bar:a,nodes:l},this.cur}stopPart(t,e=.012){if(this.cur){for(let[i,s]of this.cur.nodes)s.gain.cancelScheduledValues(t),s.gain.setValueAtTime(1,t),s.gain.linearRampToValueAtTime(0,t+e),i.stop(t+e+.02);this.cur=null}}playSong(t,e="A",i={}){if(!this.running)return;let s=this.ctx,r=i.at||s.currentTime+(i.delay??.05);if(!this.hasSong(t)){this.stopPart(r),this.song=null;return}clearTimeout(this.thenT),this.stopPart(r,i.xfade??.05);let a=this.song;return this.song=t,this.resetMix(r),this.startPart(e,r,i),this.state=t,i.then&&(this.thenT=setTimeout(()=>this.state===t&&this.playSong(i.then,"A",{at:Math.max(s.currentTime+.02,r+this.cur.len)}),(r+this.cur.len-s.currentTime)*1e3-250)),r}resetMix(t=this.ctx.currentTime){for(let[e,i]of[[this.hp.frequency,20],[this.lp.frequency,2e4],[this.cut.gain,1],[this.duck.gain,1],[this.stem.pinch.gain,0]])e.cancelScheduledValues(t),e.setValueAtTime(i,t);this.inPinch=!1}nextBar(t=0,e=1){let i=this.ctx,s=this.cur;if(!s)return i.currentTime+t;let r=s.bar*e,a=i.currentTime+t-s.t0;return s.t0+Math.ceil(a/r)*r}beatPhase(){let t=this.cur;if(!t)return null;let e=t.bar/4;return(this.ctx.currentTime-(this.ctx.outputLatency||.02)-t.t0)/e}queueFever(t=this.song){let e=this.cur,i=this.ctx,s=e.bar/4,r=this.nextBar(s*1.15);this.savePos=this.song===t?(r-e.t0)%e.len:0,this.song=t,this.state=t,this.cut.gain.setValueAtTime(1,r-s),this.cut.gain.linearRampToValueAtTime(0,r-s+.015),this.cut.gain.setValueAtTime(0,r-.012),this.cut.gain.linearRampToValueAtTime(1,r),this.stem.pinch.gain.setTargetAtTime(0,r-s,.02),this.fevFx=[this.play("riser",{gain:.8,when:r-Math.min(s*2,r-i.currentTime),vary:0,hall:.3}),this.play("feverHit",{gain:1,when:r,vary:0,hall:.35})].filter(Boolean),this.startPart("B",r),this.inFever=!0;for(let a of["drums","bass","other","vocals"]){let o=this.stem[a].gain;o.cancelScheduledValues(r),o.setValueAtTime(a==="vocals"?1.12:1.04,r)}return this.olp.frequency.cancelScheduledValues(r),this.olp.frequency.setValueAtTime(19e3,r),this.hp.frequency.setTargetAtTime(20,r-.05,.02),r}endFever(){let t=this.nextBar(.02);return this.startPart("A",t,{offset:this.savePos||0,fade:.02}),this.inFever=!1,t}feverLen(t=this.song){let e=this.meta?.music?.[t];return e?.parts?.B?e.parts.B.bars*240/e.bpm:12.3}mix(t,{combo:e=0,drift:i=0,pinch:s=!1,teeter:r=!1,open:a=1}={}){if(!this.ready||!this.cur)return;let o=this.ctx.currentTime;if(!this.inFever&&this.meta.music[this.song].parts.B){let l=It(e/6,0,1);this.stem.drums.gain.setTargetAtTime(.92+.12*i,o,.1),this.stem.bass.gain.setTargetAtTime(1,o,.2),this.stem.other.gain.setTargetAtTime(cn(.66,1,Math.max(l,i*.5)),o,.25),this.olp.frequency.setTargetAtTime(cn(1700,19e3,Math.pow(Math.max(l,i*.45),1.4)),o,.18),this.stem.vocals.gain.setTargetAtTime(e>=5?1:0,o,.15)}this.lp.frequency.setTargetAtTime(r?420:3200*Math.pow(6.25,a),o,.12),s!==!!this.inPinch&&(this.inPinch=s,this.hp.frequency.setTargetAtTime(s?210:20,o,.2),this.stem.pinch.gain.setTargetAtTime(s?1:0,o,.15),s?this.startPinch():this.pin&&(this.pin.stop(o+1),this.pin=null))}startPinch(){let t=this.meta.loops.pinch;if(!t||!this.cur)return;let e=this.meta.music[this.song],i=this.ctx.createBufferSource();i.buffer=this.buf.sfx,i.loop=!0,i.loopStart=this.buf.sfx.org+t[0],i.loopEnd=i.loopStart+t[1],i.playbackRate.value=e.bpm/150,i.connect(this.stem.pinch),i.start(this.nextBar(0,.25),i.loopStart),this.pin?.stop?.(),this.pin=i}tapeStop(t=.55){let e=this.cur,i=this.ctx.currentTime;this.pin&&(this.pin.stop(i),this.pin=null),this.inFever=!1;for(let s of this.fevFx)try{s.stop(i+.05)}catch{}if(this.fevFx=[],this.cut.gain.cancelScheduledValues(i),this.cut.gain.setTargetAtTime(1,i,.01),!!this.live.size){for(let[s,r]of this.live)s.playbackRate.cancelScheduledValues(i),s.playbackRate.setValueAtTime(1,i),s.playbackRate.exponentialRampToValueAtTime(.08,i+t),r.gain.cancelScheduledValues(i),r.gain.setValueAtTime(1,i+t*.5),r.gain.linearRampToValueAtTime(0,i+t),s.stop(i+t+.05);this.cur=null,this.lp.frequency.cancelScheduledValues(i),this.lp.frequency.setValueAtTime(12e3,i),this.lp.frequency.exponentialRampToValueAtTime(500,i+t)}}stopAll(t=.2){this.ctx&&(this.pin&&(this.pin.stop(),this.pin=null),this.stopPart(this.ctx.currentTime+.01,t),this.inFever=!1)}};var eh="oji-1",Ad={best:0,runs:0,merges:0,chain:0,top:1,routes:0,rk:{},pats:0,drops:0,acts:0,z:{},iro:{},nleg:0,niro:0,nz:0,daily:{},ach:{},list:[],seen:{},tut:0,set:{music:80,sfx:90,voice:90,reduce:matchMedia?.("(prefers-reduced-motion: reduce)").matches||!1,haptic:!0,q:"auto"}},j=(()=>{let n={};try{n=JSON.parse(localStorage.getItem(eh))||{}}catch{}return{...structuredClone(Ad),...n,set:{...Ad.set,...n.set||{}}}})(),qi=()=>{try{localStorage.setItem(eh,JSON.stringify(j))}catch{}},Rd=()=>{try{localStorage.removeItem(eh)}catch{}location.reload()};var si=(n,t="0 0 48 48")=>`<svg viewBox="${t}">${n}</svg>`,ae=(n,t="")=>`<path d="${n}"${t?` class="${t}"`:""}/>`,Xi={roll:si(ae("M8 32a16 16 0 1130-8","f")+ae("M8 32a16 16 0 1130-8M38 24l-7-2M38 24l3-7")+ae("M17 22h8l-8 9h8M28 13h5l-5 6h5")),paper:si(ae("M5 12l19 4 19-4v25l-19 4-19-4z","f")+ae("M5 12l19 4 19-4v25l-19 4-19-4zM24 16v25M10 20l9 2M10 26l9 2M10 32l9 2M29 22l9-2M29 28l9-2")),golf:si(ae("M14 6l14 30M28 36c6-3 11 1 11 4H27z")+ae("M28 36c6-3 11 1 11 4H27z","f")+ae("M12 34a4 4 0 108 0 4 4 0 00-8 0z","f")+ae("M12 34a4 4 0 108 0 4 4 0 00-8 0z")),talk:si(ae("M7 10h34v22H24l-9 9v-9H7z","f")+ae("M7 10h34v22H24l-9 9v-9H7zM15 21h.1M24 21h.1M33 21h.1")),stand:si(ae("M24 6l10 11h-6v14h-8V17h-6z","f")+ae("M24 6l10 11h-6v14h-8V17h-6zM10 40h28")),sneeze:si(ae("M6 18c6-8 14-6 14 2v12c-6 4-12 2-14-4z","f")+ae("M6 18c6-8 14-6 14 2v12c-6 4-12 2-14-4zM26 24h16M25 16l13-7M25 32l13 7")),miracle:si(ae("M24 5l5 13 14 1-11 9 4 14-12-8-12 8 4-14L5 19l14-1z","f")+ae("M24 5l5 13 14 1-11 9 4 14-12-8-12 8 4-14L5 19l14-1z")),leg:si(ae("M7 16l9 8 8-14 8 14 9-8-4 22H11z","f")+ae("M7 16l9 8 8-14 8 14 9-8-4 22H11zM11 32h26")),pat:si(ae("M17 42c-6-5-10-11-10-16 0-3 4-4 6-1l3 4V11c0-4 6-4 6 0v10-13c0-4 6-4 6 0v13-10c0-4 6-4 6 0v12-7c0-4 6-4 6 0v14c0 7-3 12-7 16z","f")+ae("M17 42c-6-5-10-11-10-16 0-3 4-4 6-1l3 4V11c0-4 6-4 6 0v10-13c0-4 6-4 6 0v13-10c0-4 6-4 6 0v12-7c0-4 6-4 6 0v14c0 7-3 12-7 16z")),pause:si(ae("M17 12v24M31 12v24")),star:si(ae("M24 6l5 13h13l-10 8 4 14-12-8-12 8 4-14L6 19h13z","f")),back:si(ae("M30 10L15 24l15 14")),gear:si(ae("M24 16a8 8 0 100 16 8 8 0 000-16z")+ae("M24 5v6M24 37v6M5 24h6M37 24h6M11 11l4 4M33 33l4 4M37 11l-4 4M15 33l-4 4")),book:si(ae("M24 13c-5-4-11-5-18-4v28c7-1 13 0 18 4 5-4 11-5 18-4V9c-7-1-13 0-18 4z","f")+ae("M24 13c-5-4-11-5-18-4v28c7-1 13 0 18 4 5-4 11-5 18-4V9c-7-1-13 0-18 4zM24 13v28")),sun:si(ae("M24 14a10 10 0 100 20 10 10 0 000-20z","f")+ae("M24 14a10 10 0 100 20 10 10 0 000-20zM24 4v5M24 39v5M4 24h5M39 24h5M10 10l3 3M35 35l3 3M38 10l-3 3M13 35l-3 3"))};var Cd=typeof Intl<"u"&&Intl.Segmenter?new Intl.Segmenter("ja",{granularity:"word"}):null,Pd=/^[ァ-ヶー]+$/,nv=/^[ぁ-ん]+$/,sv=/[一-龠々]$/,rv=/^[0-9０-９一二三四五六七八九十百千万]+$/;function ih(n){if(!Cd)return[n];let t=[];for(let{segment:e}of Cd.segment(n)){let i=t[t.length-1];i!==void 0&&(/^[、。！？」』）…・-]/.test(e)||/[「『（・-]$/.test(i)||nv.test(e)||/^出し/.test(e)&&/み$/.test(i)||Pd.test(e)&&/[ァ-ヶー]$/.test(i)||/^[一-龠々]/.test(e)&&(e.length===1||rv.test(i)||/(^|[^一-龠々])[一-龠々]$/.test(i))&&sv.test(i)||Pd.test(e)&&/[一-龠々]$/.test(i)&&e.length<=2)?t[t.length-1]+=e:t.push(e)}return t}var Id=(n,t)=>{n.textContent="";for(let e of ih(t)){let i=document.createElement("span");i.style.display="inline-block",i.textContent=e,n.append(i)}};var nt=(n,t=document)=>t.querySelector(n),Hn=(n,t=document)=>t.querySelectorAll(n),nh=n=>{let t=document.createElement("template");return t.innerHTML=n.trim(),t.content.firstElementChild},Re=n=>Math.round(n).toLocaleString("en-US"),ds=n=>ih(n).map(t=>`<span style="display:inline-block">${t}</span>`).join(""),av=(n,t,e)=>{try{return n.animate(t,e)}catch{return null}},Dd=n=>{let t=ce[n].no-1;return`--x:${t%11};--y:${Math.floor(t/11)}`},sh=(n,t="")=>`<i class="th ${t}" style="${Dd(n)}"></i>`,Ld=(n,t)=>{n.setAttribute("style",Dd(t))},rh={roll:"#8fb4e8",paper:"#e6d6b0",golf:"#7fcf7a",talk:"#f4a765",stand:"#ef7f70",sneeze:"#8fd6e8",miracle:"#f2b93b",leg:"#e8c23a",money:"#c9d68a",order:"#f2b93b",float:"#a8dcc0",zerog:"#8fe0cc",create:"#ffd24a"},ml=class{constructor(t){this.cb=t,this.last={};for(let e of Hn("[data-act]"))this.wire(e);this.pool=Array.from({length:9},()=>{let e=nh('<div class="pp"><b></b><small></small></div>');return nt("#pops").append(e),e}),this.pi=0,nt("#b-pause").innerHTML=Xi.pause,nt("#pat i").innerHTML=Xi.pat;for(let e of Hn(".bk"))e.innerHTML=Xi.back;for(let e=1;e<=11;e++)nt("#line").append(nh(sh("t"+e)));this.fq=[]}wire(t){t.addEventListener("pointerdown",()=>{this.cb.down(t),t.classList.add("dn")});for(let e of["pointerup","pointercancel","pointerleave"])t.addEventListener(e,()=>t.classList.remove("dn"));t.addEventListener("click",()=>this.cb.act(t.dataset.act,t))}fill(t,e){t.innerHTML=e;for(let i of Hn("[data-act]",t))this.wire(i)}screen(t){document.body.dataset.scr=t;for(let e of Hn(".scr"))e.classList.toggle("on",e.id==="s-"+t||t==="pause"&&e.id==="s-play");nt("#sharev").classList.remove("on")}set(t,e,i){this.last[t]!==e&&(this.last[t]=e,i(e))}begin(t,e){this.last={},this.sc=0,this.fq=[],nt("#find").classList.remove("on"),nt("#shout").classList.remove("on"),nt("#hud").classList.remove("off"),nt("#say").classList.remove("on"),this.sayB=null,this.daily=e;for(let i of this.pool)i.an?.cancel();this.line(1)}line(t){Hn("#line .th").forEach((e,i)=>{e.classList.toggle("un",!j.z["t"+(i+1)]&&i>0),e.classList.toggle("now",i+1===t)})}tick(t,e){this.sc+=(t.score-this.sc)*(1-Math.exp(-e*11)),t.score-this.sc<1&&(this.sc=t.score),this.set("sc",Math.round(this.sc),a=>nt("#sc-n").textContent=Re(a)),this.set("hit",t.merges,()=>{let a=nt("#sc-n");a.classList.remove("hit"),a.offsetWidth,a.classList.add("hit")});let i=t.q[1];this.set("nx",i.leg||i.t,()=>Ld(nt("#nx-a"),i.leg||"t"+i.t)),this.set("top",t.top,a=>this.line(a)),this.set("pat",t.pat,a=>{Hn("#pat s").forEach((o,l)=>o.classList.toggle("on",l<a)),nt("#pat").classList.toggle("no",!a)});let s=t.dblT>0?`\u5F97\u70B92\u500D \u3042\u3068${Math.ceil(t.dblT)}\u79D2`:t.calmT>0?`\u5168\u54E1\u304A\u3068\u306A\u3057\u3044 \u3042\u3068${Math.ceil(t.calmT)}\u79D2`:t.graceT>0?`\u306F\u307F\u51FA\u3057\u7121\u52B9 \u3042\u3068${Math.ceil(t.graceT)}\u79D2`:this.daily?this.daily.n:j.best&&t.score<j.best?`\u6700\u9AD8 ${Re(j.best)}`:j.best?"\u8A18\u9332\u66F4\u65B0\u4E2D":"";this.set("st",s,a=>nt("#sc-r").textContent=a);let r=this.sayB;if(!r||r.dead||!r.act||!t.B.includes(r)){r=null;for(let a of t.B)a.act&&!a.ph&&(!r||a.t>r.t)&&(r=a)}this.sayB=r,this.set("say",r?r.id+r.act:"",()=>{if(nt("#say").classList.toggle("on",!!r),r){let a=xi[r.act];nt("#say i").innerHTML=Xi[r.act]||Xi.miracle,nt("#say i").style.setProperty("--c",rh[r.act]),nt("#say b").textContent=`${Ne[r.t].s}\u306E\u300C${a.n}\u300D`,nt("#say span").textContent=a.t}})}pop(t,e,i,s,r,a=900){let o=this.pool[this.pi=(this.pi+1)%this.pool.length];o.className="pp "+i,o.firstElementChild.textContent=t,o.lastElementChild.textContent=e||"";let l=Math.min(innerWidth/2,o.offsetWidth/2+8);o.style.left=It(s,l,innerWidth-l)+"px",o.style.top=It(r,100,innerHeight-150)+"px",o.an?.cancel(),o.an=av(o,[{opacity:0,transform:"translate(-50%,-20%) scale(1.5)"},{opacity:1,transform:"translate(-50%,-55%) scale(1)",offset:.14},{opacity:1,transform:"translate(-50%,-85%) scale(1)",offset:.7},{opacity:0,transform:"translate(-50%,-140%) scale(.95)"}],{duration:a,easing:"cubic-bezier(.2,.8,.3,1)",fill:"forwards"})}shout(t,e,i="",s=1800){let r=nt("#shout");r.className=i,nt("b",r).textContent=t,nt("p",r).textContent=e||"",r.style.setProperty("--d",s+"ms"),r.offsetWidth,r.classList.add("on")}find(t,e,i){this.fq.push([t,e,i]),this.fq.length===1&&this.findGo()}findGo(){let[t,e]=this.fq[0],i=ce[t],s=nt("#find");Ld(nt(".th",s),t),nt("small",s).textContent=`${e}\u3000No.${i.no}`,nt("b",s).textContent=i.n,s.classList.remove("on"),s.offsetWidth,s.classList.add("on"),this.cb.found?.(t),clearTimeout(this.ft),this.ft=setTimeout(()=>{this.fq.shift(),s.classList.remove("on"),this.fq.length>3&&this.fq.splice(1,this.fq.length-3),this.fq.length&&this.findGo()},this.fq.length>2?1700:2700)}cap(t,e){let i=nt("#cap");nt("#find").classList.contains("on")||nt("#shout").classList.contains("on")||(i.innerHTML=ds(t),i.style.setProperty("--d",Math.max(1.1,e+.4)+"s"),i.classList.remove("on"),i.offsetWidth,i.classList.add("on"))}toast(t,e){let i=nh(`<div class="to"><small>${t}</small><b>${e}</b></div>`);for(nt("#toasts").append(i),setTimeout(()=>i.remove(),3300);nt("#toasts").children.length>3;)nt("#toasts").firstElementChild.remove()}hint(t){this.set("hint",t||"",e=>{e&&Id(nt("#hint p"),e),nt("#hint").classList.toggle("on",!!e)})}title(t){nt("#t-rank").textContent=zn(j.best),nt("#t-best").textContent=Re(j.best),nt("#t-z").textContent=Object.keys(j.z).length,nt("#t-dn").textContent=t.n,nt("#t-day").classList.toggle("new",!j.daily[t.key])}day(t){nt("#d-d").textContent=`${Math.floor(t.key/100)%100}\u6708${t.key%100}\u65E5`,nt("#d-n").textContent=t.n,nt("#d-t").innerHTML=ds(t.d),nt("#d-b").textContent=j.daily[t.key]?Re(j.daily[t.key])+"\u70B9":"\u307E\u3060"}zukan(t=this.zt||"base"){this.zt=t;let e={base:["\u672C\u6D41",ln.filter(r=>ce[r].t&&!ce[r].r)],...Object.fromEntries(Wr.map(r=>[r,[qr[r].replace("\u9032\u5316","").replace("\u306E",""),ln.filter(a=>ce[a].r===r)]])),leg:["\u4F1D\u8AAC",Bn]};this.zt0||(this.zt0=1,this.fill(nt("#z-t"),Object.entries(e).map(([r,[a]])=>`<button data-act="ztab" data-tab="${r}"><i style="--c:${rh[r]||"#c8b48a"}">${Xi[r]||Xi.book}</i>${a}</button>`).join("")));for(let r of Hn("#z-t button"))r.classList.toggle("on",r.dataset.tab===t);let i=e[t][1];this.zl=i,nt("#z-n").textContent=`${Object.keys(j.z).length} / ${Kc}`;let s=t==="base"?"\u540C\u3058\u7A2E\u985E\u3069\u3046\u3057\u304C\u3001\u3075\u3064\u3046\u306B\u5408\u4F53\u3059\u308B\u3068\u9032\u5316\u3059\u308B\u3002":t==="leg"?"\u3054\u304F\u307E\u308C\u306B\u843D\u3061\u3066\u304F\u308B\u3002\u3060\u308C\u3068\u3067\u3082\u5408\u4F53\u3057\u3001\u305D\u306E\u5834\u3092\u52A9\u3051\u3066\u304F\u308C\u308B\u3002":`${Jc[t]}\u3059\u308B\u3068\u3001\u3053\u306E\u59FF\u306B\u306A\u308B\u3002`;this.fill(nt("#z-b"),`<p class="zh">${ds(s)}</p><div class="zg">`+i.map(r=>{let a=j.z[r],o=ce[r];return`<button class="zc ${a?"":"un"} ${j.iro[r]?"st":""}" data-act="one" data-id="${r}" data-snd="${a?"ui":"no"}"><small>${o.no}</small>${sh(r,a?"":"un")}<b>${a?o.n:"\uFF1F\uFF1F\uFF1F"}</b></button>`}).join("")+"</div>"),nt("#z-b").scrollTop=0}one(t,e){let i=ce[t];nt("#o-no").textContent=`No.${i.no}\u3000${i.leg?"\u4F1D\u8AAC":Ne[i.t].s+"\u306E\u6BB5"}`,nt("#o-n").textContent=i.n+(e?"\uFF08\u8272\u3061\u304C\u3044\uFF09":""),nt("#o-d").innerHTML=ds(i.d);let s=i.leg?"leg":i.r||Ne[i.t].act;nt("#o-r").innerHTML=`<i style="--c:${rh[s]}">${Xi[s]||Xi.miracle}</i><p>${ds(i.leg?al[i.p]:i.r==="miracle"?Jc.miracle:i.r?`\u5F97\u610F\u308F\u3056\uFF1A${xi[s].n}\u3002${xi[s].t}`:`\u5F97\u610F\u308F\u3056\uFF1A${xi[s].n}\u3002${xi[s].t}`)}<br>\u51FA\u4F1A\u3063\u305F\u56DE\u6570 ${j.z[t]}\u56DE${j.iro[t]?`\u3000\u8272\u3061\u304C\u3044 ${j.iro[t]}\u56DE`:""}</p>`,nt("#o-iro").disabled=!j.iro[t]}rec(){let t=rl.find(e=>e[0]>j.best);this.fill(nt("#rec-b"),`<h3>\u79F0\u53F7</h3><div class="rw"><b>${zn(j.best)}</b><span>${t?`\u6B21\u306F${Re(t[0])}\u70B9\u3067\u300C${t[1]}\u300D`:"\u3053\u308C\u3088\u308A\u4E0A\u306F\u3001\u3044\u306A\u3044"}</span></div><h3>\u4E0A\u4F4D\u306E\u8A18\u9332</h3>${j.list.length?j.list.map((e,i)=>`<div class="rw"><span>${i+1}\u4F4D\u3000${e.d}</span><span>${Ne[e.t].s}\u307E\u3067</span><b>${Re(e.s)}\u70B9</b></div>`).join(""):"<p>\u307E\u3060\u3001\u8A18\u9332\u304C\u306A\u3044\u3002</p>"}<h3>\u3053\u308C\u307E\u3067</h3>${[["\u3042\u305D\u3093\u3060\u56DE\u6570",Re(j.runs)+"\u56DE"],["\u843D\u3068\u3057\u305F\u304A\u3058\u3055\u3093",Re(j.drops)+"\u4EBA"],["\u5408\u4F53",Re(j.merges)+"\u56DE"],["\u7279\u6B8A\u9032\u5316",Re(j.routes)+"\u56DE"],["\u6700\u9AD8\u306E\u9023\u9396",j.chain+"\u9023\u9396"],["\u3044\u3061\u3070\u3093\u4E0A\u307E\u3067",Ne[j.top].n],["\u4F1D\u8AAC",`${j.nleg} / 24\u4EBA`],["\u8272\u3061\u304C\u3044",j.niro+"\u7A2E\u985E"],["\u80A9\u30DD\u30F3",Re(j.pats)+"\u56DE"],["\u304D\u3087\u3046\u306E\u6C34\u305D\u3046",Object.keys(j.daily).length+"\u65E5"]].map(([e,i])=>`<div class="rw"><span>${e}</span><b>${i}</b></div>`).join("")}<h3>\u5B9F\u7E3E\u3000${Qs.filter(e=>j.ach[e[0]]).length} / ${Qs.length}</h3>${Qs.map(([e,i,s])=>`<div class="ac ${j.ach[e]?"ok":""}"><i>${Xi.star}</i><p><b>${i}</b><small>${ds(s)}</small></p></div>`).join("")}`),nt("#rec-b").scrollTop=0}settings(){let t=j.set;for(let e of["music","sfx","voice"])nt("#v-"+e).value=t[e];for(let e of["reduce","haptic"])nt("#o-"+e).classList.toggle("on",t[e]);for(let e of Hn("#o-q button"))e.classList.toggle("on",e.dataset.q===String(t.q))}result(t){nt("#r-h").textContent=t.daily?`${t.daily.n}\u30FB\u7814\u7A76\u304A\u308F\u308A`:`${Ne[t.top].n}\u307E\u3067 \u9032\u5316\u3057\u305F`,nt("#r-w").hidden=!t.rec,nt("#r-t").textContent=t.rank,nt("#r-s").innerHTML=[["\u843D\u3068\u3057\u305F",t.drops+"\u4EBA"],["\u6700\u9AD8\u9023\u9396",t.chain+"\u9023\u9396"],["\u7279\u6B8A\u9032\u5316",t.routes+"\u56DE"]].map(([r,a])=>`<p>${r}<b>${a}</b></p>`).join(""),nt("#r-f").innerHTML=t.neu.length?t.neu.slice(-5).map(r=>sh(r)).join("")+`<span>\u65B0\u3057\u304F${t.neu.length}\u7A2E\u985E</span>`:`<span>${t.tip}</span>`;let e=performance.now(),i=nt("#r-n"),s=()=>{let r=It((performance.now()-e)/700,0,1);i.textContent=Re(t.score*(1-(1-r)**3)),r<1&&document.body.dataset.scr==="result"?requestAnimationFrame(s):i.textContent=Re(t.score)};s()}news(t){let e=nt("#prom");nt("small",e).textContent=t[0],nt("h2",e).textContent=t[1],nt("p",e).innerHTML=ds(t[2]||""),e.classList.add("on")}};async function Nd(n,t,e,i){let a=document.createElement("canvas");a.width=1080,a.height=1440;let o=a.getContext("2d"),l=(m,u,p,x,y,h="left",f="MaruB",M)=>{o.font=`${x}px ${f}`,o.textAlign=h,o.fillStyle=y,o.fillText(m,u,p,M)},c=(m,u,p,x,y)=>{o.beginPath(),o.roundRect(m,u,p,x,y)};if(o.fillStyle="#1f4a3b",o.fillRect(0,0,1080,1440),o.fillStyle="#fbf3de",c(40,40,1e3,1360,34),o.fill(),o.strokeStyle="#3b2417",o.lineWidth=8,o.stroke(),o.save(),c(76,76,928,760,22),o.clip(),t){let m=1.2210526315789474,u=t.width,p=u/m,x=It(t.height*(n.cy??.52)-p/2,0,Math.max(0,t.height-p));o.drawImage(t,0,x,u,p,76,76,928,760)}if(o.restore(),c(76,76,928,760,22),o.stroke(),e){let u=470*e.height/e.width;o.drawImage(e,540-470/2,812-u*.52,470,u)}let d=1010;return l(n.daily?`\u304D\u3087\u3046\u306E\u6C34\u305D\u3046\u300C${n.daily.n}\u300D`:`${Ne[n.top].n}\u307E\u3067 \u9032\u5316\u3057\u305F`,540,d,36,"#6d5240","center","MaruB",900),l(Re(n.score)+"\u70B9",540,d+116,116,"#3b2417","center","Decol",900),l(`\u79F0\u53F7\u3000${n.rank}`,540,d+182,42,"#c8432b","center","Decol",900),[["\u843D\u3068\u3057\u305F",n.drops+"\u4EBA"],["\u6700\u9AD8\u9023\u9396",n.chain+"\u9023\u9396"],["\u7279\u6B8A\u9032\u5316",n.routes+"\u56DE"],["\u56F3\u9451",`${n.nz} / 105`]].forEach(([m,u],p)=>{let x=180+p*240;l(m,x,d+250,26,"#8a6f52","center","Maru"),l(u,x,d+296,38,"#3b2417","center","MaruB",230)}),n.rec&&(o.save(),o.translate(900,d+28),o.rotate(.14),o.fillStyle="#c8432b",c(-92,-36,184,62,20),o.fill(),l("\u65B0\u8A18\u9332",0,12,40,"#fff","center"),o.restore()),a}var Ud='<div class="cd"><b>three.js 0.188</b><span>\u63CF\u753B</span><i>MIT</i></div><div class="cd"><b>ACE-Step 1.5</b><span>\u66F2\u306E\u751F\u6210\uFF08\u6B4C\u8A5E\u30FB\u7DE8\u96C6\u30FB\u30EB\u30FC\u30D7\u5316\u306F\u81EA\u4F5C\uFF09</span><i>MIT</i></div><div class="cd"><b>Irodori-TTS v5 Small</b><span>\u58F0\u306E\u751F\u6210</span><i>MIT</i></div><div class="cd"><b>FSD50K \u306E\u3046\u3061 CC0 \u306E\u97F3\u3060\u3051</b><span>\u52B9\u679C\u97F3\u306E\u6750\u6599</span><i>CC0 1.0</i></div><div class="cd"><b>MuseScore General.sf3</b><span>\u52B9\u679C\u97F3\u306B\u91CD\u306D\u305F\u697D\u5668</span><i>MIT</i></div><div class="cd"><b>Kaisei Decol\u3001Zen Maru Gothic\u3001Yusei Magic</b><span>\u6587\u5B57\uFF08\u4F7F\u3046\u5B57\u3060\u3051\u306B\u5207\u308A\u51FA\u3057\uFF09</span><i>SIL OFL 1.1</i></div><p>\u304A\u3058\u3055\u3093105\u7A2E\u985E\u30FB\u6301\u3061\u7269\u30FB\u6C34\u305D\u3046\u30FB\u9ED2\u677F\u30FB\u65B0\u805E\u306E3D\u30E2\u30C7\u30EB\u3068\u7D75\u306F\u3001\u3059\u3079\u3066\u3053\u306E\u30B2\u30FC\u30E0\u306E\u305F\u3081\u306B\u30D7\u30ED\u30B0\u30E9\u30E0\u3067\u4F5C\u3063\u305F\u3082\u306E\u3067\u3059\u3002</p><p>\u767B\u5834\u3059\u308B\u304A\u3058\u3055\u3093\u30FB\u4F1A\u793E\u30FB\u56FD\u30FB\u8A18\u4E8B\u306F\u3001\u3059\u3079\u3066\u67B6\u7A7A\u3067\u3059\u3002</p>';var ms=new URLSearchParams(location.search),zd=ms.has("debug"),Yt=new pl("./"),At,Rt=null,he="gate",ah="title",yi="",hn=0,Fd=0,ov=0,Ce=null,Ii=null,Zr=null,vs=[],hh=[],pe=0,Xn=0,lv=0,kd=0,oh=null,_s=0,ci={},xl={},Yi=null,gs=0,uh=0,ch=6,gl=0,Ue=n=>{if(j.set.haptic)try{navigator.vibrate?.(n)}catch{}},kt=(n,t)=>Yt.play(n,t),ri=(n,t)=>Yt.say(n,t),_i=n=>It(n/7,-.7,.7);Yt.onSay=(n,t)=>Mt.cap(n,t);var Mt=new ml({act:(n,t)=>ai(n,t),down:n=>{Yt.init();let t=n.dataset.snd||"ui";t!=="none"&&kt(t,{gain:.7}),Ue(8)},found:()=>{kt("find",{gain:.75,hall:.15})}});j.autoDay!==new Date().toDateString()&&delete j.autoQ;var cv,hv=n=>{ms.has("q")||(cv||=new jr({save:j,persist:qi,post:At.post,apply:(t,e)=>{At.pr=t,At.setQ(e?1:j.set.q==="auto"?2:+j.set.q,1)}})).set(n)};function vl(){let n=j.set;Yt.setVol({music:n.music/100,sfx:n.sfx/100,voice:n.voice/100}),At.reduce=n.reduce,document.body.classList.toggle("reduce",n.reduce),ms.has("q")?At.q!==+ms.get("q")&&At.setQ(+ms.get("q"),1):hv(n.q),At.q>1&&At.fine()}var Od=0,Vd=()=>{At.resize(),At.pose==="play"&&(At.snap=1)};addEventListener("resize",()=>{clearTimeout(Od),Od=setTimeout(Vd,60)});function Mn(n,t={}){if(!n||yi===n&&Yt.song===n&&Yt.cur||(yi=n,!Yt.ready))return;let e=()=>{if(yi!==n)return;let i=t.now||!Yt.cur?void 0:Yt.nextBar(.04,t.every??.5);Yt.playSong(n,"A",{delay:.04,xfade:.06,at:i,...t})};Yt.hasSong(n)?e():Yt.loadMusic(n).then(e).catch(()=>{})}var dh=async n=>{for(let t of n)await Yt.loadMusic(t).catch(()=>{})},yn=()=>Ce?"daily":Rt.top>=10?"space":Rt.top>=8?"p3":Rt.top>=6||Rt.score>9e3?"p2":"p1";function fs(n){Yt.init(),navigator.wakeLock&&!oh&&navigator.wakeLock.request("screen").then(e=>{oh=e,e.addEventListener("release",()=>oh=null)}).catch(()=>{}),hn++,Ce=n||null,Ii=null,Zr=null,vs=[],hh=[],ci={},xl={},_s=0,gs=0,Xn=0,uh=0,ch=7,gl=0,pe=!j.tut&&!Ce?1:0,nt("#prom").classList.remove("on"),At.clear(),Sl(1),Rt=new ul({rule:Ce||{},seed:Ce?Ce.seed:void 0,bank:j.z,tut:!!pe}),At.padT=74,At.padB=128,At.frame();let t=At.pose;At.cut("play",{k:6}),t!=="title"&&At.jump(),At.holdNew(Rt.q[0]),j.runs++,qi(),he="play",Mt.screen("play"),nt("#s-play").classList.remove("pat"),Mt.begin(Rt,Ce),Mt.hint(null),Mt.title(kn()),Yt.ready&&(Yt.muffle(!1),yi="",Mn(yn(),{now:1}),Yt.trim(["title","result","p1",Ce?"daily":"p2","pinch"]),dh(["pinch","result","record",Ce?"daily":"p2"])),kt("go",{gain:.8}),Ce?(Mt.shout(Ce.n,Ce.d,"b",2200),ri("daily",{prio:3,delay:.25})):pe||ri("go",{prio:1,chance:.55,delay:.2}),Ue(14)}function Sl(n){At.tank.visible=n;for(let t of At.glass)t.visible=n;for(let t of At.arms)t.visible=n;At.guide.visible=n,At.props.visible=!0}function $r(n,t){xl[n]=(xl[n]||0)+1;let e=!j.z[n];if(j.z[n]=(j.z[n]||0)+1,t){let i=!j.iro[n];j.iro[n]=(j.iro[n]||0)+1,j.niro=Object.keys(j.iro).length,i&&!e&&Mt.find(n,"\u8272\u3061\u304C\u3044\u3092\u767A\u898B",1)}j.nz=Object.keys(j.z).length,ce[n].leg&&(j.nleg=Bn.filter(i=>j.z[i]).length),e&&(hh.push(n),Mt.find(n,ce[n].leg?"\u4F1D\u8AAC\u3092\u767A\u898B":t?"\u65B0\u7A2E\u30FB\u8272\u3061\u304C\u3044":ce[n].r?"\u7279\u6B8A\u9032\u5316\u3092\u767A\u898B":"\u65B0\u7A2E\u3092\u767A\u898B",t),Mt.line(Rt?Rt.top:1),qi())}function _l(n){for(let t of Qs)!j.ach[t[0]]&&t[3](j)&&(j.ach[t[0]]=jc(),n||(Mt.toast("\u5B9F\u7E3E",t[1]),kt("ach",{gain:.7,hall:.2})))}var Gd=()=>{try{At.render(1/60,Rt);let n=document.createElement("canvas"),t=At.R.domElement;return n.width=t.width,n.height=t.height,n.getContext("2d").drawImage(t,0,0),n}catch{return null}},Jr=(n,t)=>{let e=hn;setTimeout(()=>e===hn&&t(),n*1e3)};function Hd(){let n=Math.round(Rt.score),t=zn(j.best),e=!1;if(Ce){e=n>(j.daily[Ce.key]||0)&&n>0,e&&(j.daily[Ce.key]=n);let r=Object.keys(j.daily).sort();for(;r.length>60;)delete j.daily[r.shift()]}else{e=n>j.best&&n>0,j.best=Math.max(j.best,n);let r=new Date;j.list.push({s:n,t:Rt.top,d:`${r.getMonth()+1}/${r.getDate()}`}),j.list.sort((a,o)=>o.s-a.s),j.list.length=Math.min(8,j.list.length)}j.tut=1,_l(),qi();let i=["\u76F8\u624B\u304C\u52D5\u304F\u76F4\u524D\u306B \u306A\u3089\u3079\u308B\u3068\u3001\u7279\u6B8A\u9032\u5316\u3057\u3084\u3059\u3044","\u80A9\u30DD\u30F3\u306F\u3001\u5371\u306A\u304F\u306A\u3063\u3066\u304B\u3089\u3067\u3082 \u307E\u306B\u3042\u3046","\u8D77\u7ACB\u3059\u308B\u4EBA\u306E\u4E0A\u306B \u306E\u305B\u308B\u3068\u3001\u7DDA\u306E\u4E0B\u3078 \u3082\u3069\u305B\u308B\u3053\u3068\u3082\u3042\u308B","\u304F\u3057\u3083\u307F\u306F\u3001\u3059\u304D\u307E\u3092 \u307E\u3068\u3081\u3066 \u306A\u304F\u3057\u3066\u304F\u308C\u308B","\u540C\u3058\u7A2E\u985E\u3092 \u3068\u306A\u308A\u3069\u3046\u3057\u306B \u3057\u3066\u304A\u304F\u3068\u3001\u8A71\u3057\u304B\u3051\u3067 \u3088\u3063\u3066\u304F\u308B","\u65B0\u805E\u306E\u4EBA\u306F\u3001\u304B\u3079\u304E\u308F\u306B \u7F6E\u304F\u3068 \u5F79\u306B\u7ACB\u3064"],s=Object.keys(xl).filter(r=>ce[r].t).sort((r,a)=>ce[a].t-ce[r].t);Ii={score:n,top:Rt.top,chain:Rt.best,routes:Rt.st.routes,drops:Rt.drops,rec:e,rank:zn(j.best),neu:hh.slice(),nz:j.nz,daily:Ce,tip:i[Math.floor(Math.random()*i.length)],cast:s.slice(0,3)},zn(j.best)!==t&&vs.push(["\u65B0\u3057\u3044\u79F0\u53F7",zn(j.best),"\u7814\u7A76\u306E\u6210\u679C\u304C \u307F\u3068\u3081\u3089\u308C\u305F\u3002"]),he="result",Xd(),Mt.result(Ii),Mt.screen("result"),yi="",Yt.ready&&(Yt.trim(["result","record","title","p1"]),e&&j.runs>1?(Yt.playSong("record","A",{then:"result"}),yi="record",kt("record",{gain:.9,hall:.3}),ri("rec",{prio:4,delay:.7})):(Mn("result",{now:1}),ri(n<4e3?"low":"end",{prio:4,delay:.7})));for(let r=0;r<9;r++)kt("count",{gain:.35,when:Yt.now(.06+r*.075),rate:1+r*.05,vary:0});Jr(.75,()=>kt("stamp",{gain:.8})),vs.length&&Jr(1.5,Wd)}var Wd=()=>{!vs.length||nt("#prom").classList.contains("on")||(Mt.news(vs[0]),kt("unlock",{gain:.9,hall:.4}),Ue([30,30,60]))},uv=n=>"h_"+(ce[n].leg?n:"t"+ce[n].t),fh=-.98;async function ph(n){let t=hn;await Promise.all([On(uv(n.des)),At.fine()]).catch(()=>{}),t===hn&&At.sets.includes(n)&&(n.fine=!0,n.wear(n.des,n.iro))}var ps=null;function dv(){Sl(!1),Rt=null,At.clear();let n=[],t=0,e=i=>{let s=ln.filter(r=>ce[r].t===i&&j.z[r]);return s.length?s[Math.floor(Math.random()*s.length)]:"t"+i};for(let i=1;i<=11;i++){let s=.62+i*.135;t+=s*1.06,n.push({des:e(i),x0:t,y:fh+s,z:3.6-i%2*.5,s,ry:.95,walk:1,mood:"walk",iro:0,fine:!1}),t+=s*1.06+.1}ps={len:t+1.4,u:6.4},At.show(n),At.sets.forEach(i=>ph(i))}function qd(n){dv(),At.cut("title",fv()),n&&At.jump()}var fv=()=>{let n=innerWidth/innerHeight;return{p:[0,4.2,38/(n>.8?1.25:1)],l:[0,n>.8?1.2:1,0],fov:24,drift:.35,k:3,sw:11,sh:9,sa:[0,3,1]}};function Xd(){Sl(!1),At.clear();let n=Ii.cast.length?Ii.cast:["t1"],t=[[0,1.55,3.6,0],[-2.25,1,2.4,.35],[2.25,1,2.4,-.35]];At.show(n.map((i,s)=>({des:i,x:t[s][0],y:fh+t[s][1],z:t[s][2],s:t[s][1],ry:t[s][3],mood:s?"wave":Ii.rec?"joy":"pose",fine:!1}))),At.sets.forEach(ph);let e=innerWidth/innerHeight>.8;At.cut("result",{p:[0,2.4,27],l:[0,e?0:-2.55,0],fov:24,drift:.25,k:4,sw:6,sh:6,sa:[0,2,2]}),At.jump()}function yl(n,t){Yi={id:n,iro:t,ry:0,tr:0},Sl(!1),At.clear();let e=ce[n],i=e.leg?null:e.r&&e.r!=="miracle"?e.r:Ne[e.t].act,s=At.show([{des:n,iro:t,x:0,y:fh+1.5,z:3,s:1.5,ry:0,mood:"wave",k:0,fine:!1,tick:(r,a)=>{let o=r.st;Yi.ry=Pi(Yi.ry,Yi.tr,9,a),o.ry=Yi.ry,o.c=(o.c||0)+a;let l=o.c%6;o.act=null,o.mood=l<1.6?"wave":"idle",i&&l>2.4&&l<5.2&&["stand","talk","sneeze","order","float","create","zerog","golf","paper"].includes(i)&&(o.act=i,o.tell=l<3.8,o.u=l<3.8?(l-2.4)/1.4*2.39:(l-3.8)/1.4*2.39)}}])[0];ph(s),At.cut("one",{p:[0,2.6,18.5],l:[0,innerWidth/innerHeight>.8?.6:-.55,0],fov:24,k:6,sw:5,sh:5,sa:[0,2,2]}),At.jump(),Mt.one(n,t),Mt.screen("one"),he="one",kt("stand",{gain:.35}),ri(e.leg?"l_"+n:e.r?"a_"+e.r:"b_t"+e.t,{prio:2,delay:.15})}var sr=nt("#s-play"),xs=null,ys=()=>he==="play"&&Rt&&!Rt.over&&!_s,mh=n=>{let[t]=At.point(n.clientX,n.clientY);Rt.aim(t)},nr=n=>{Xn=n,sr.classList.toggle("pat",!!n),nt("#pat").classList.toggle("go",!!n),n?Mt.hint("\u3060\u308C\u306E\u80A9\u3092 \u305F\u305F\u304F\uFF1F"):Mt.hint(null)};sr.addEventListener("pointerdown",n=>{if(!(n.target.closest("button")||!ys()||xs!==null)){if(Yt.init(),Xn){let[t,e]=At.point(n.clientX,n.clientY),i=Rt.at(t,e);if(i&&i.leg){kt("no",{gain:.6});return}i&&Rt.poke(i)?(j.pats++,nr(0)):i||nr(0);return}xs=n.pointerId;try{sr.setPointerCapture(xs)}catch{}mh(n)}});sr.addEventListener("pointermove",n=>{n.pointerId===xs&&ys()&&mh(n)});var Yd=(n,t)=>{n.pointerId===xs&&(xs=null,!t&&ys()&&!Xn&&(mh(n),Rt.drop()&&(j.drops++,pe===1?pe=2:pe===2&&(pe=3))))};sr.addEventListener("pointerup",n=>Yd(n));for(let n of["pointercancel","lostpointercapture"])sr.addEventListener(n,t=>Yd(t,1));{let n=null,t=0,e=0,i=nt("#s-one");i.addEventListener("pointerdown",s=>{s.target.closest("button,.oc")||(n=s.pointerId,t=s.clientX,e=Yi.tr)}),i.addEventListener("pointermove",s=>{s.pointerId===n&&(Yi.tr=e+(s.clientX-t)*.012)});for(let s of["pointerup","pointercancel"])i.addEventListener(s,()=>{n=null})}for(let n of["touchmove","gesturestart","dblclick","contextmenu","selectstart"])document.addEventListener(n,t=>{t.target.closest?.(".sc,.tabs,input,#sharev img,.cd")||t.preventDefault()},{passive:!1});var er={};addEventListener("keydown",n=>{if(n.key==="Escape"||n.key==="p"){he==="play"?ai("pause"):he==="pause"&&ai("resume");return}if(!n.repeat){if(n.key==="Enter"&&he==="title")return ai("go");if(n.key==="Enter"&&he==="result")return ai("retry");(n.key===" "||n.key==="ArrowDown")&&ys()&&(Rt.drop()&&j.drops++,n.preventDefault()),er[n.key]=1}});addEventListener("keyup",n=>delete er[n.key]);var Wn=(n,t=.2)=>At.px(n.x,n.y+(n.r0||0)*t),Yr=n=>It(1.32-n*.066,.6,1.25),tr=(n,t,e)=>{if(ri(t,e)){let i=n&&At.M.get(n.id);i&&(i.talk=1.2)}},lh=(n,t)=>{j.set.reduce&&(n*=.25);let e=nt("#flash");e.style.background=t;try{e.animate([{opacity:n},{opacity:0}],{duration:340,easing:"ease-out"})}catch{}},$d={drop({b:n}){kt("drop",{gain:.55,rate:Yr(n.t||4),pan:_i(n.x)}),Ue(6),n.leg||($r(n.des,n.iro),n.iro&&Mt.pop("\u8272\u3061\u304C\u3044","","g",...Wn(n)))},hit({a:n,b:t,v:e,x:i}){let s=n.r0,r=It((e-5)/16,0,1);kt(s>2?"thudL":s>1.2?"thudM":"thudS",{gain:.16+r*.62,pan:_i(i),gap:.045,vary:.08}),r>.35&&Math.random()<.25&&kt("oof",{gain:.3+r*.3,rate:Yr(n.t||3),pan:_i(i),gap:.7}),r>.6&&Ue(8)},land(){},hello({b:n}){let t=ce[n.des];$r(n.des),kt("hello",{gain:1,hall:.4}),Mt.shout(t.n,`\u4F1D\u8AAC\u306E\u304A\u3058\u3055\u3093\u30FB${al[t.p]}`,"g",2300),tr(n,"l_"+n.des,{prio:5,delay:.25}),Ue([20,40,60]),gs=.5},tell({b:n,a:t}){kt("t_"+t,{gain:.5,pan:_i(n.x),rate:t==="sneeze"||t==="talk"?Yr(n.t):1}),(n.t>=3||Math.random()<.4)&&tr(n,"a_"+t,{prio:1,chance:.5,gap:5,rate:It(1.12-(n.t-Ne.findIndex(e=>e?.act===t))*.03,.88,1.12)})},act({b:n,a:t}){let[e,i]=Wn(n,1);kt("x_"+t,{gain:.85,pan:_i(n.x),rate:It(Yr(n.t),.75,1.15),hall:["order","zerog","create","money","float"].includes(t)?.3:0}),j.acts++,t==="sneeze"&&(Ue([30,20,50]),kt("blast",{gain:.55+.04*n.t})),t==="stand"&&Ue(18),["order","zerog","create"].includes(t)&&(Mt.pop(xi[t].n,"","g",e,i,1200),Ue([15,30,15,30,40]))},done(){},shot({b:n,o:t}){let[e,i]=Wn(t,1);kt("shot",{gain:1,pan:_i(t.x)}),Mt.pop("\u30CA\u30A4\u30B9\u30B7\u30E7\u30C3\u30C8","","",e,i,850),Ue([25,10,10]),Math.random()<.3&&ri("fore",{prio:1,gap:9})},whiff({b:n}){kt("whiff",{gain:.6,pan:_i(n.x)})},pat({b:n}){kt("pat",{gain:.95,pan:_i(n.x)}),Ue([14,40,14]);let t=[1,2,3,4,5,6,8].indexOf(n.t);t<0?tr(n,"c_t"+n.t,{prio:2}):tr(n,"pat",{prio:2,i:t}),Mt.pop("\u30DD\u30F3","","g",...Wn(n,1),700)},charge(){kt("charge",{gain:.7});let n=nt("#pat");n.classList.remove("up"),n.offsetWidth,n.classList.add("up")},coin({b:n}){kt("coin",{gain:.3,gap:.05,pan:_i(n.x)})},pt({x:n,y:t,p:e}){Mt.pop("\uFF0B"+Re(e),"",e<50?"s":"",...At.px(n,t),700)},merge({n,p:t,c:e,route:i}){let[s,r]=Wn(n,0);j.merges++,j.top=Math.max(j.top,n.t),j.chain=Math.max(j.chain,e),i&&(j.routes++,j.rk[i]=1),kt("merge",{gain:.82,rate:1.36*Math.pow(2,-(n.t-2)/11),vary:.02,pan:_i(n.x),hall:n.t>6?.2:0}),e>1&&Yt.note("chime",e+1,{gain:It(.34+e*.07,0,.8),hall:.15,pan:_i(n.x)}),n.t>=6&&kt("big",{gain:.5+n.t*.035,rate:Yr(n.t-4),hall:.3}),Ue(n.t>6?[20,20,45]:10+n.t*2),i?(kt("route",{gain:.7,hall:.25}),Mt.pop("\uFF0B"+Re(t),e>2?`${e}\u9023\u9396\u30FB${qr[i]}`:qr[i],"g",s,r,1250)):Mt.pop("\uFF0B"+Re(t),e>1?`${e}\u9023\u9396`:"",e>2?"g big":"",s,r,e>1?1100:850),n.iro&&(kt("iro",{gain:.7,hall:.4}),Mt.pop("\u8272\u3061\u304C\u3044","\u70B9\u304C3\u500D","g",s,r-40,1300)),(e===3||e===5||e===7)&&(Mt.shout(e+"\u9023\u9396",e>5?"\u3082\u3046\u3001\u3060\u308C\u306B\u3082\u6B62\u3081\u3089\u308C\u306A\u3044":e>3?"\u4EBA\u4E8B\u7570\u52D5\u304C\u3001\u6B62\u307E\u3089\u306A\u3044":"",e>4?"g":"",1300),ri("chain"+e,{prio:3,delay:.1}),kt("chainup",{gain:.7,rate:1+(e-3)*.06,hall:.3})),this.born(n),(pe===3||pe===2)&&(pe=4),_l()},born(n){let t=!ci["t"+n.t]&&n.t>=5;$r(n.des,n.iro),t&&(ci["t"+n.t]=1,Mt.shout(Ne[n.t].n,n.t===11?"\u9032\u5316\u306E\u3001\u7D42\u308F\u308A\u3002\u305D\u3057\u3066\u3001\u306F\u3058\u307E\u308A\u3002":"\u307E\u3067 \u9032\u5316\u3057\u305F",n.t>8?"g":"",1700),kt("newtop",{gain:.8,hall:.4,rate:1+(n.t-5)*.03}),gs=n.t>7?.7:.25),tr(n,"b_t"+n.t,{prio:t?4:2,chance:t?1:.22+n.t*.05,gap:t?0:4,delay:.12,hall:n.t>9?.3:0}),n.t===11?(Yt.dip(.3),Yt.ready&&(Yt.playSong("god","A",{then:yn()}),yi=yn()),lh(.8,"#fff3cf")):!Ce&&ci.th!==yn()&&Rt.danger<.3&&(ci.th=yn(),yi!=="pinch"&&Mn(yn(),{every:1}),dh([yn(),n.t>=9?"god":"p3"]))},up({n}){let[t,e]=Wn(n,0);kt("merge",{gain:.7,rate:1.3*Math.pow(2,-(n.t-2)/11),pan:_i(n.x)}),Mt.pop("\u3072\u3068\u3064\u9032\u5316","","g",t,e),$r(n.des,n.iro),j.top=Math.max(j.top,n.t)},legend({n,p:t}){let[e,i]=Wn(n,0);j.merges++,j.top=Math.max(j.top,n.t),kt("legend",{gain:1,hall:.5}),kt("big",{gain:.8}),Mt.pop("\uFF0B"+Re(t),"\u4F1D\u8AAC\u3068\u5408\u4F53","g big",e,i,1500),lh(.35,"#fff0c0"),Ue([30,30,80]),this.born(n),_l()},power({p:n}){n!=="warm"&&kt("power",{gain:.7,hall:.4})},bye({b:n}){kt("bye",{gain:.7}),Mt.pop("\u307E\u305F\u306A","\uFF0B500","g",...Wn(n))},sweep({b:n}){kt("sweep",{gain:.55,gap:.04,pan:_i(n.x)})},bang({p:n}){kt("bang",{gain:1,hall:.6}),Mt.shout("\u30D3\u30C3\u30B0\u30D0\u30F3",`\uFF0B${Re(n)}\u3000\u5B87\u5B99\u304C \u306F\u3058\u307E\u3063\u305F`,"g",3e3),ri("bang",{prio:9,delay:.5}),lh(1,"#fffbe8"),Ue([80,40,80,40,160]),gs=1.2},warn({a:n}){kt("warn",{gain:.75,hall:.3}),Mt.shout(Qc[n].n,Qc[n].d,"b",2400),ri("h_"+n,{prio:4,delay:.15}),Ue([20,60,20])},hap({a:n}){kt("h_"+n,{gain:.8,hall:.15})},hapend(){},chainend(){},danger(){ri("danger",{prio:3,gap:9}),kt("alert",{gain:.7}),Ue([20,30,20])},safe(){uh=1.2,Math.random()<.5&&ri("safe",{prio:1,gap:12,delay:.3})},over({b:n}){_s=1,nr(0),Mt.hint(null),Yt.stopLoops(),Yt.tapeStop(.7),yi="",kt("over",{gain:1,hall:.4}),ri("over",{prio:8,delay:.45}),Ue([120,60,60]),nt("#hud").classList.add("off"),Mt.shout("\u3042\u3075\u308C\u305F",`${Ne[n.t||1].n}\u304C\u3001\u306F\u307F\u51FA\u3057\u305F`,"",1900),Jr(.06,()=>{Zr=Gd(),Zr&&(Zr.cy=.44)}),Jr(1.75,Hd)}},qn=n=>{he=n,Mt.screen(n)};function Ml(n){hn++;let t=he;he="title",Ce=null,_s=0,Yi=null,Yt.stopLoops(),Yt.muffle(!1),Mt.hint(null),(!ps||At.pose!=="title"||t==="result")&&qd(n||t!=="gate"),Mt.title(kn()),Mt.screen("title"),Mn("title",{every:.5}),Yt.ready&&dh(["p1","result","zukan"])}async function pv(){let n=await mv(),t=await Nd(Ii,Zr,n),e=await new Promise(s=>t.toBlob(s,"image/jpeg",.92));ai.file=new File([e],"ojisan.jpg",{type:"image/jpeg"}),ai.text=`\u304A\u3058\u3055\u3093\u9032\u5316\u8AD6\u3067\u300C${Ne[Ii.top].n}\u300D\u307E\u3067\u9032\u5316\u3002${Re(Ii.score)}\u70B9 #\u304A\u3058\u3055\u3093\u9032\u5316\u8AD6`;let i=nt("#sharev img");i.src.startsWith("blob:")&&URL.revokeObjectURL(i.src),i.src=URL.createObjectURL(e),await Promise.race([i.decode().catch(()=>{}),new Promise(s=>setTimeout(s,400))]),he==="result"&&nt("#sharev").classList.add("on")}var mv=async()=>{let n=nt("#s-title .logo svg");if(!n)return null;try{let t=new Image,e=n.viewBox.baseVal,i=n.cloneNode(!0);return i.setAttribute("width",e.width*2),i.setAttribute("height",e.height*2),i.setAttribute("xmlns","http://www.w3.org/2000/svg"),t.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(new XMLSerializer().serializeToString(i)),await t.decode(),t}catch{return null}},Bd=n=>{let t=(Mt.zl||ln).filter(i=>j.z[i]),e=t.indexOf(Yi.id);hn++,yl(t[(e+n+t.length)%t.length],0)};function ai(n,t){if(!(kd>performance.now())){if(n==="go")fs();else if(n==="retry")fs(Ii?.daily?kn():null);else if(n==="again")fs(Ce);else if(n==="daily")Mt.day(kn()),qn("day");else if(n==="dgo")fs(kn());else if(n==="home")he==="pause"&&(j.tut=j.tut||+(Rt?.merges>1),_l(1),qi()),Ml();else if(n==="pat"){if(!ys())return;Xn?(kt("ui",{gain:.6}),nr(0)):Rt.pat<1?(kt("no",{gain:.7}),Mt.hint("\u5408\u4F53\u3059\u308B\u3068 \u305F\u307E\u308A\u307E\u3059"),clearTimeout(ai.ht),ai.ht=setTimeout(()=>Mt.hint(null),1100)):(kt("patOn",{gain:.7}),Ue(12),nr(1),pe&&(pe=6))}else if(n==="zukan")Mt.zukan(),qn("zukan"),Mn("zukan",{every:.5});else if(n==="ztab")Mt.zukan(t.dataset.tab);else if(n==="one")j.z[t.dataset.id]&&(hn++,yl(t.dataset.id,0));else if(n==="zback"){hn++;let e=ai.zy;Mt.zukan(),qn("zukan")}else if(n==="oprev")Bd(-1);else if(n==="onext")Bd(1);else if(n==="oiro")hn++,yl(Yi.id,!Yi.iro);else if(n==="rec")Mt.rec(),qn("rec");else if(n==="settings")he!=="credits"&&(ah=he==="pause"?"pause":"title"),Mt.settings(),qn("settings");else if(n==="sback")ah==="pause"?qn("pause"):Ml();else if(n==="credits")nt("#cr").innerHTML=Ud,qn("credits");else if(n==="tut")j.tut=0,qi(),ah="title",fs();else if(n==="reduce"||n==="haptic")j.set[n]=!j.set[n],n==="haptic"&&Ue(30);else if(n==="q")j.set.q=t.dataset.q;else if(n==="wipe")confirm("\u8A18\u9332\u3092\u3059\u3079\u3066\u6D88\u3057\u307E\u3059\u304B\uFF1F")&&Rd();else if(n==="pause")ys()&&(xs=null,nr(0),he="pause",nt("#p-r").innerHTML=`${Re(Rt.score)}\u70B9${Ce?"<br>"+Ce.n:""}`,Mt.screen("pause"),Yt.muffle(!0));else if(n==="resume")qn("play"),Yt.muffle(!1);else if(n==="prclose")nt("#prom").classList.remove("on"),vs.shift(),vs.length&&setTimeout(Wd,160);else if(n==="share")Ii&&pv();else if(n==="shclose")nt("#sharev").classList.remove("on");else if(n==="shgo")if(navigator.canShare?.({files:[ai.file]}))navigator.share({files:[ai.file],text:ai.text}).catch(()=>{});else{let e=document.createElement("a");e.href=nt("#sharev img").src,e.download="ojisan.jpg",e.click()}["reduce","haptic","q"].includes(n)&&(qi(),vl(),Mt.settings())}}for(let n of["music","sfx","voice"]){let t=nt("#v-"+n);t.addEventListener("input",()=>{j.set[n]=+t.value,vl()}),t.addEventListener("change",()=>{qi(),n==="sfx"&&kt("merge"),n==="voice"&&ri("pat",{prio:9})})}function gv(){if(!pe||Xn||Mt.fq.length){pe&&Mt.fq.length&&Mt.hint(null);return}if(pe<3)return Mt.hint(pe===1?"\u5DE6\u53F3\u306B \u306A\u305E\u3063\u3066\u3001\u306F\u306A\u3059\u3068 \u843D\u3061\u308B":"\u540C\u3058 \u304A\u3058\u3055\u3093\u306E\u4E0A\u3078 \u843D\u3068\u305D\u3046");if(pe===3)return Mt.hint(Rt.cool>0?null:"\u540C\u3058 \u304A\u3058\u3055\u3093\u3069\u3046\u3057\u3092 \u304F\u3063\u3064\u3051\u308B");if(pe===4){Mt.hint("\u304F\u3063\u3064\u304F\u3068\u3001\u9032\u5316\u3059\u308B"),Jr(2,()=>{pe===5&&Mt.hint(null)}),pe=5,ci.t5=Rt.t;return}if(pe===5){if(Rt.t-ci.t5<2.4)return;if(Rt.B.find(t=>t.act&&!t.ph)&&!ci.tl){ci.tl=Rt.t,Mt.hint("\u77E2\u5370\u306F\u3001\u3082\u3046\u3059\u3050\u52D5\u304F \u5408\u56F3");return}if(ci.tl&&Rt.t-ci.tl<2.6)return;if(ci.tl&&Rt.t-ci.tl<6)return Mt.hint("\u80A9\u30DD\u30F3\u3067\u3001\u3059\u304D\u306A\u4EBA\u3092 \u52D5\u304B\u305B\u308B");ci.tl&&(pe=6),Mt.hint(null);return}pe===6&&(Mt.hint(null),pe=0,j.tut=1,qi())}function ir(n){ir.manual||requestAnimationFrame(ir);let t=It((n-Fd)/1e3||0,0,.1);if(Fd=n,document.hidden||!At?.board)return;if(ir.fix&&(t=ir.fix),ov+=t,["zukan","rec","settings","credits","pause","day"].includes(he)&&he!=="day"&&lv++%40){Yt.mix(t,{combo:9});return}let i=Math.min(t,.05);if(Rt&&(he==="play"||he==="result"&&!1)){(er.ArrowLeft||er.a)&&Rt.aim(Rt.x-t*7),(er.ArrowRight||er.d)&&Rt.aim(Rt.x+t*7),gs=Math.max(0,gs-t),Rt.slow=Xn?.12:_s?.22:gs>0?.45:1,Rt.over||Rt.step(i);for(let r of Rt.ev.splice(0))At.event(r),$d[r.k]?.(r);!At.held&&Rt.cool<=0&&!Rt.over&&(At.holdNew(Rt.q[0]),kt("next",{gain:.28})),At.sync(Rt,i*(Rt.slow<1?.5:1)),Mt.tick(Rt,t),gv();let s=Rt.danger;if(!_s&&(s>.34&&yi!=="pinch"?Mn("pinch",{every:.25}):s<.05&&yi==="pinch"&&(uh-=t)<=0&&Mn(yn(),{every:.5}),s>.12&&(gl-=t,gl<=0&&(gl=It(.62-s*.4,.2,.6),kt("tick",{gain:.35+s*.5,rate:1+s*.3,vary:0}),s>.5&&Ue(12))),(ch-=t)<=0)){ch=7+Math.random()*8;let r=Rt.B.filter(o=>o.t&&o.land&&!o.act),a=r[Math.floor(Math.random()*r.length)];a&&tr(a,"c_t"+a.t,{prio:0,chance:.8,gap:9})}}if((he==="title"||he==="gate"||he==="day")&&ps){ps.u+=i*1.15;for(let s of At.sets){let r=s.st,a=(r.x0+ps.u)%ps.len;r.x=a-ps.len*.5,s.o3.visible=Math.abs(r.x)<13}}At.render(i,Rt&&he==="play"?Rt:null),Yt.mix(t,{combo:9,open:Rt?.zeroT>0&&he==="play"?.35:Xn?.4:1})}document.addEventListener("visibilitychange",()=>{document.hidden&&ys()&&ai("pause")});(async()=>{let n=i=>(nt("#load i").style.transform=`scaleX(${i})`,new Promise(s=>setTimeout(s,0)));try{await n(.05),Promise.all(["700 20px Maru","900 20px MaruB","700 20px Decol","20px Chalk"].map(i=>document.fonts.load(i,"\u304A0").catch(()=>{}))),At=new fl(nt("#c")),await At.init(i=>n(.08+i*.8)),vl(),Vd(),qd(1),At.render(.016),await n(1)}catch(i){console.error(i),nt("#g-t").textContent="\u8AAD\u307F\u3053\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044";return}nt("#s-gate").classList.add("ok"),nt("#g-t").textContent="\u3055\u308F\u308B\u3068\u3001\u306F\u3058\u307E\u308B";let t=0,e=()=>{t||(t=1,Yt.init(),kt("ui"),kd=performance.now()+300,ms.get("go")==="daily"?(Mt.title(kn()),fs(kn())):Ml(),Yt.load().then(()=>{vl(),yi="",he==="title"?(Mn("title",{now:1,delay:.3}),ri("title",{delay:.45,prio:4,hall:.2})):Rt&&Mn(yn(),{now:1})}).catch(i=>console.error(i)))};nt("#s-gate").addEventListener("pointerup",e),addEventListener("keydown",e,{once:!0}),requestAnimationFrame(ir),zd&&(window.G={open:e,v:At,A:Yt,ui:Mt,save:j,act:ai,start:fs,home:Ml,frame:ir,finish:Hd,snap:Gd,EV:$d,persist:qi,stageOne:yl,stageResult:Xd,seen:$r,U:Te,RAW:ni,load:On,DES:ce,ORDER:ln,get s(){return Rt},get st(){return he},set st(i){he=i},get res(){return Ii},get tut(){return pe},set tut(i){pe=i},get hold(){return _s},get song(){return yi}})})();("serviceWorker"in navigator&&!zd&&location.protocol==="https:"||ms.has("sw"))&&navigator.serviceWorker?.register("sw.js").catch(()=>{});
