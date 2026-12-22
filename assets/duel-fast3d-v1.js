function qn(i){return i&&i.atk!=null&&["NORMALE","EFFETTO","MAGO","SPOGLIA"].includes(i.categoria)&&i.occhi<=4}function Ff(i){const e=i.splice(0,5);if(!e.some(qn)){const t=i.findIndex(qn);t>=0&&([e[0],i[t]]=[i[t],e[0]])}return e}import{S as Dt,M as _s,C as Hf,a as Gf,r as Vf,l as Wf,m as Xf}from"./carte_extra-DoSOxt6U.js";/**
* @license
* Copyright 2010-2024 Three.js Authors
* SPDX-License-Identifier: MIT
*/const Yn="170",jf=0,Bh=1,qf=2,kh=1,Yf=2,ca=3,La=0,di=1,_t=2,Ua=0,Hi=1,Be=2,Fh=3,Hh=4,$f=5,Ja=100,Zf=101,Jf=102,Kf=103,Qf=104,ep=200,tp=201,ip=202,ap=203,$n=204,Zn=205,rp=206,sp=207,op=208,np=209,lp=210,cp=211,hp=212,up=213,dp=214,Jn=0,Kn=1,Qn=2,Tr=3,el=4,tl=5,il=6,al=7,Gh=0,fp=1,pp=2,Da=0,mp=1,gp=2,vp=3,_p=4,xp=5,yp=6,Mp=7,Vh=300,Ar=301,Cr=302,rl=303,sl=304,_o=306,ha=1e3,Ka=1001,ol=1002,Ai=1003,Sp=1004,xo=1005,Qi=1006,nl=1007,Qa=1008,ua=1009,Wh=1010,Xh=1011,xs=1012,ll=1013,er=1014,ea=1015,ys=1016,cl=1017,hl=1018,Rr=1020,jh=35902,qh=1021,Yh=1022,Gi=1023,$h=1024,Zh=1025,Pr=1026,Ir=1027,ul=1028,dl=1029,Jh=1030,fl=1031,pl=1033,yo=33776,Mo=33777,So=33778,wo=33779,ml=35840,gl=35841,vl=35842,_l=35843,xl=36196,yl=37492,Ml=37496,Sl=37808,wl=37809,bl=37810,El=37811,Tl=37812,Al=37813,Cl=37814,Rl=37815,Pl=37816,Il=37817,Ll=37818,Ul=37819,Dl=37820,Ol=37821,bo=36492,Nl=36494,zl=36495,Kh=36283,Bl=36284,kl=36285,Fl=36286,wp=3200,bp=3201,Qh=0,Ep=1,Vi="",Ct="srgb",Lr="srgb-linear",Eo="linear",bt="srgb",Ur=7680,eu=519,Tp=512,Ap=513,Cp=514,tu=515,Rp=516,Pp=517,Ip=518,Lp=519,Hl=35044,Ms=35048,iu="300 es",da=2e3,To=2001;class Dr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const a=this._listeners;a[e]===void 0&&(a[e]=[]),a[e].indexOf(t)===-1&&a[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const a=this._listeners;return a[e]!==void 0&&a[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const a=this._listeners[e];if(a!==void 0){const r=a.indexOf(t);r!==-1&&a.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const t=this._listeners[e.type];if(t!==void 0){e.target=this;const a=t.slice(0);for(let r=0,s=a.length;r<s;r++)a[r].call(this,e);e.target=null}}}const ni=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let au=1234567;const Ss=Math.PI/180,ws=180/Math.PI;function ta(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(ni[i&255]+ni[i>>8&255]+ni[i>>16&255]+ni[i>>24&255]+"-"+ni[e&255]+ni[e>>8&255]+"-"+ni[e>>16&15|64]+ni[e>>24&255]+"-"+ni[t&63|128]+ni[t>>8&255]+"-"+ni[t>>16&255]+ni[t>>24&255]+ni[a&255]+ni[a>>8&255]+ni[a>>16&255]+ni[a>>24&255]).toLowerCase()}function Qt(i,e,t){return Math.max(e,Math.min(t,i))}function Gl(i,e){return(i%e+e)%e}function Up(i,e,t,a,r){return a+(i-e)*(r-a)/(t-e)}function Dp(i,e,t){return i!==e?(t-i)/(e-i):0}function bs(i,e,t){return(1-t)*i+t*e}function Op(i,e,t,a){return bs(i,e,1-Math.exp(-t*a))}function Np(i,e=1){return e-Math.abs(Gl(i,e*2)-e)}function zp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Bp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function kp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Fp(i,e){return i+Math.random()*(e-i)}function Hp(i){return i*(.5-Math.random())}function Gp(i){i!==void 0&&(au=i);let e=au+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vp(i){return i*Ss}function Wp(i){return i*ws}function Xp(i){return(i&i-1)===0&&i!==0}function jp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function qp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Yp(i,e,t,a,r){const s=Math.cos,o=Math.sin,n=s(t/2),l=o(t/2),c=s((e+a)/2),h=o((e+a)/2),u=s((e-a)/2),d=o((e-a)/2),f=s((a-e)/2),g=o((a-e)/2);switch(r){case"XYX":i.set(n*h,l*u,l*d,n*c);break;case"YZY":i.set(l*d,n*h,l*u,n*c);break;case"ZXZ":i.set(l*u,l*d,n*h,n*c);break;case"XZX":i.set(n*h,l*g,l*f,n*c);break;case"YXY":i.set(l*f,n*h,l*g,n*c);break;case"ZYZ":i.set(l*g,l*f,n*h,n*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Wi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function St(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const tr={DEG2RAD:Ss,RAD2DEG:ws,generateUUID:ta,clamp:Qt,euclideanModulo:Gl,mapLinear:Up,inverseLerp:Dp,lerp:bs,damp:Op,pingpong:Np,smoothstep:zp,smootherstep:Bp,randInt:kp,randFloat:Fp,randFloatSpread:Hp,seededRandom:Gp,degToRad:Vp,radToDeg:Wp,isPowerOfTwo:Xp,ceilPowerOfTwo:jp,floorPowerOfTwo:qp,setQuaternionFromProperEuler:Yp,normalize:St,denormalize:Wi};class he{constructor(e=0,t=0){he.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,a=this.y,r=e.elements;return this.x=r[0]*t+r[3]*a+r[6],this.y=r[1]*t+r[4]*a+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Math.max(e,Math.min(t,a)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const a=this.dot(e)/t;return Math.acos(Qt(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,a=this.y-e.y;return t*t+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,a){return this.x=e.x+(t.x-e.x)*a,this.y=e.y+(t.y-e.y)*a,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const a=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*a-o*r+e.x,this.y=s*r+o*a+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ot{constructor(e,t,a,r,s,o,n,l,c){ot.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,a,r,s,o,n,l,c)}set(e,t,a,r,s,o,n,l,c){const h=this.elements;return h[0]=e,h[1]=r,h[2]=n,h[3]=t,h[4]=s,h[5]=l,h[6]=a,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,a=e.elements;return t[0]=a[0],t[1]=a[1],t[2]=a[2],t[3]=a[3],t[4]=a[4],t[5]=a[5],t[6]=a[6],t[7]=a[7],t[8]=a[8],this}extractBasis(e,t,a){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const a=e.elements,r=t.elements,s=this.elements,o=a[0],n=a[3],l=a[6],c=a[1],h=a[4],u=a[7],d=a[2],f=a[5],g=a[8],_=r[0],m=r[3],p=r[6],y=r[1],S=r[4],M=r[7],U=r[2],A=r[5],R=r[8];return s[0]=o*_+n*y+l*U,s[3]=o*m+n*S+l*A,s[6]=o*p+n*M+l*R,s[1]=c*_+h*y+u*U,s[4]=c*m+h*S+u*A,s[7]=c*p+h*M+u*R,s[2]=d*_+f*y+g*U,s[5]=d*m+f*S+g*A,s[8]=d*p+f*M+g*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],a=e[1],r=e[2],s=e[3],o=e[4],n=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*n*c-a*s*h+a*n*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],a=e[1],r=e[2],s=e[3],o=e[4],n=e[5],l=e[6],c=e[7],h=e[8],u=h*o-n*c,d=n*l-h*s,f=c*s-o*l,g=t*u+a*d+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=u*_,e[1]=(r*c-h*a)*_,e[2]=(n*a-r*o)*_,e[3]=d*_,e[4]=(h*t-r*l)*_,e[5]=(r*s-n*t)*_,e[6]=f*_,e[7]=(a*l-c*t)*_,e[8]=(o*t-a*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,a,r,s,o,n){const l=Math.cos(s),c=Math.sin(s);return this.set(a*l,a*c,-a*(l*o+c*n)+o+e,-r*c,r*l,-r*(-c*o+l*n)+n+t,0,0,1),this}scale(e,t){return this.premultiply(Vl.makeScale(e,t)),this}rotate(e){return this.premultiply(Vl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Vl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),a=Math.sin(e);return this.set(t,-a,0,a,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,a=e.elements;for(let r=0;r<9;r++)if(t[r]!==a[r])return!1;return!0}fromArray(e,t=0){for(let a=0;a<9;a++)this.elements[a]=e[a+t];return this}toArray(e=[],t=0){const a=this.elements;return e[t]=a[0],e[t+1]=a[1],e[t+2]=a[2],e[t+3]=a[3],e[t+4]=a[4],e[t+5]=a[5],e[t+6]=a[6],e[t+7]=a[7],e[t+8]=a[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Vl=new ot;function ru(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Es(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $p(){const i=Es("canvas");return i.style.display="block",i}const su={};function Ts(i){i in su||(su[i]=!0,console.warn(i))}function Zp(i,e,t){return new Promise(function(a,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:a()}}setTimeout(s,t)})}function Jp(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Kp(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const pt={enabled:!0,workingColorSpace:Lr,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===bt&&(i.r=fa(i.r),i.g=fa(i.g),i.b=fa(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===bt&&(i.r=Or(i.r),i.g=Or(i.g),i.b=Or(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Vi?Eo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function fa(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const ou=[.64,.33,.3,.6,.15,.06],nu=[.2126,.7152,.0722],lu=[.3127,.329],cu=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hu=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);pt.define({[Lr]:{primaries:ou,whitePoint:lu,transfer:Eo,toXYZ:cu,fromXYZ:hu,luminanceCoefficients:nu,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:ou,whitePoint:lu,transfer:bt,toXYZ:cu,fromXYZ:hu,luminanceCoefficients:nu,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}});let Nr;class Qp{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Nr===void 0&&(Nr=Es("canvas")),Nr.width=e.width,Nr.height=e.height;const a=Nr.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),t=Nr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Es("canvas");t.width=e.width,t.height=e.height;const a=t.getContext("2d");a.drawImage(e,0,0,e.width,e.height);const r=a.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=fa(s[o]/255)*255;return a.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let a=0;a<t.length;a++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[a]=Math.floor(fa(t[a]/255)*255):t[a]=fa(t[a]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let e0=0;class uu{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=ta(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const a={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,n=r.length;o<n;o++)r[o].isDataTexture?s.push(Wl(r[o].image)):s.push(Wl(r[o]))}else s=Wl(r);a.url=s}return t||(e.images[this.uuid]=a),a}}function Wl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let t0=0;class si extends Dr{constructor(e=si.DEFAULT_IMAGE,t=si.DEFAULT_MAPPING,a=Ka,r=Ka,s=Qi,o=Qa,n=Gi,l=ua,c=si.DEFAULT_ANISOTROPY,h=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=ta(),this.name="",this.source=new uu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=a,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=n,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const a={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),t||(e.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ha:e.x=e.x-Math.floor(e.x);break;case Ka:e.x=e.x<0?0:1;break;case ol:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ha:e.y=e.y-Math.floor(e.y);break;case Ka:e.y=e.y<0?0:1;break;case ol:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}si.DEFAULT_IMAGE=null,si.DEFAULT_MAPPING=Vh,si.DEFAULT_ANISOTROPY=1;class Et{constructor(e=0,t=0,a=0,r=1){Et.prototype.isVector4=!0,this.x=e,this.y=t,this.z=a,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,a,r){return this.x=e,this.y=t,this.z=a,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,a=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*a+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*a+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*a+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*a+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,a,r,s;const o=e.elements,n=o[0],l=o[4],c=o[8],h=o[1],u=o[5],d=o[9],f=o[2],g=o[6],_=o[10];if(Math.abs(l-h)<.01&&Math.abs(c-f)<.01&&Math.abs(d-g)<.01){if(Math.abs(l+h)<.1&&Math.abs(c+f)<.1&&Math.abs(d+g)<.1&&Math.abs(n+u+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const p=(n+1)/2,y=(u+1)/2,S=(_+1)/2,M=(l+h)/4,U=(c+f)/4,A=(d+g)/4;return p>y&&p>S?p<.01?(a=0,r=.707106781,s=.707106781):(a=Math.sqrt(p),r=M/a,s=U/a):y>S?y<.01?(a=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),a=M/r,s=A/r):S<.01?(a=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),a=U/s,r=A/s),this.set(a,r,s,t),this}let m=Math.sqrt((g-d)*(g-d)+(c-f)*(c-f)+(h-l)*(h-l));return Math.abs(m)<.001&&(m=1),this.x=(g-d)/m,this.y=(c-f)/m,this.z=(h-l)/m,this.w=Math.acos((n+u+_-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Math.max(e,Math.min(t,a)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,a){return this.x=e.x+(t.x-e.x)*a,this.y=e.y+(t.y-e.y)*a,this.z=e.z+(t.z-e.z)*a,this.w=e.w+(t.w-e.w)*a,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class i0 extends Dr{constructor(e=1,t=1,a={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t);const r={width:e,height:t,depth:1};a=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},a);const s=new si(r,a.mapping,a.wrapS,a.wrapT,a.magFilter,a.minFilter,a.format,a.type,a.anisotropy,a.colorSpace);s.flipY=!1,s.generateMipmaps=a.generateMipmaps,s.internalFormat=a.internalFormat,this.textures=[];const o=a.count;for(let n=0;n<o;n++)this.textures[n]=s.clone(),this.textures[n].isRenderTargetTexture=!0;this.depthBuffer=a.depthBuffer,this.stencilBuffer=a.stencilBuffer,this.resolveDepthBuffer=a.resolveDepthBuffer,this.resolveStencilBuffer=a.resolveStencilBuffer,this.depthTexture=a.depthTexture,this.samples=a.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,a=1){if(this.width!==e||this.height!==t||this.depth!==a){this.width=e,this.height=t,this.depth=a;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=a;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let a=0,r=e.textures.length;a<r;a++)this.textures[a]=e.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new uu(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ir extends i0{constructor(e=1,t=1,a={}){super(e,t,a),this.isWebGLRenderTarget=!0}}class du extends si{constructor(e=null,t=1,a=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:a,depth:r},this.magFilter=Ai,this.minFilter=Ai,this.wrapR=Ka,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class a0 extends si{constructor(e=null,t=1,a=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:a,depth:r},this.magFilter=Ai,this.minFilter=Ai,this.wrapR=Ka,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class wi{constructor(e=0,t=0,a=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=a,this._w=r}static slerpFlat(e,t,a,r,s,o,n){let l=a[r+0],c=a[r+1],h=a[r+2],u=a[r+3];const d=s[o+0],f=s[o+1],g=s[o+2],_=s[o+3];if(n===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(n===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-n;const p=l*d+c*f+h*g+u*_,y=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const U=Math.sqrt(S),A=Math.atan2(U,p*y);m=Math.sin(m*A)/U,n=Math.sin(n*A)/U}const M=n*y;if(l=l*m+d*M,c=c*m+f*M,h=h*m+g*M,u=u*m+_*M,m===1-n){const U=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=U,c*=U,h*=U,u*=U}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,a,r,s,o){const n=a[r],l=a[r+1],c=a[r+2],h=a[r+3],u=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return e[t]=n*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-n*f,e[t+2]=c*g+h*f+n*d-l*u,e[t+3]=h*g-n*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,a,r){return this._x=e,this._y=t,this._z=a,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const a=e._x,r=e._y,s=e._z,o=e._order,n=Math.cos,l=Math.sin,c=n(a/2),h=n(r/2),u=n(s/2),d=l(a/2),f=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const a=t/2,r=Math.sin(a);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,a=t[0],r=t[4],s=t[8],o=t[1],n=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=a+n+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(a>n&&a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(h-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-a-n);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let a=e.dot(t)+1;return a<Number.EPSILON?(a=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=a):(this._x=0,this._y=-e.z,this._z=e.y,this._w=a)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=a),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qt(this.dot(e),-1,1)))}rotateTowards(e,t){const a=this.angleTo(e);if(a===0)return this;const r=Math.min(1,t/a);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const a=e._x,r=e._y,s=e._z,o=e._w,n=t._x,l=t._y,c=t._z,h=t._w;return this._x=a*h+o*n+r*c-s*l,this._y=r*h+o*l+s*n-a*c,this._z=s*h+o*c+a*l-r*n,this._w=o*h-a*n-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const a=this._x,r=this._y,s=this._z,o=this._w;let n=o*e._w+a*e._x+r*e._y+s*e._z;if(n<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,n=-n):this.copy(e),n>=1)return this._w=o,this._x=a,this._y=r,this._z=s,this;const l=1-n*n;if(l<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*a+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,n),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=a*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,a){return this.copy(e).slerp(t,a)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),a=Math.random(),r=Math.sqrt(1-a),s=Math.sqrt(a);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,a=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=a}set(e,t,a){return a===void 0&&(a=this.z),this.x=e,this.y=t,this.z=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,a=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*a+s[6]*r,this.y=s[1]*t+s[4]*a+s[7]*r,this.z=s[2]*t+s[5]*a+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,a=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*a+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*a+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*a+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*a+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,a=this.y,r=this.z,s=e.x,o=e.y,n=e.z,l=e.w,c=2*(o*r-n*a),h=2*(n*t-s*r),u=2*(s*a-o*t);return this.x=t+l*c+o*u-n*h,this.y=a+l*h+n*c-s*u,this.z=r+l*u+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,a=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*a+s[8]*r,this.y=s[1]*t+s[5]*a+s[9]*r,this.z=s[2]*t+s[6]*a+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Math.max(e,Math.min(t,a)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,a){return this.x=e.x+(t.x-e.x)*a,this.y=e.y+(t.y-e.y)*a,this.z=e.z+(t.z-e.z)*a,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const a=e.x,r=e.y,s=e.z,o=t.x,n=t.y,l=t.z;return this.x=r*l-s*n,this.y=s*o-a*l,this.z=a*n-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const a=e.dot(this)/t;return this.copy(e).multiplyScalar(a)}projectOnPlane(e){return Xl.copy(this).projectOnVector(e),this.sub(Xl)}reflect(e){return this.sub(Xl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const a=this.dot(e)/t;return Math.acos(Qt(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,a=this.y-e.y,r=this.z-e.z;return t*t+a*a+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,a){const r=Math.sin(t)*e;return this.x=r*Math.sin(a),this.y=Math.cos(t)*e,this.z=r*Math.cos(a),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,a){return this.x=e*Math.sin(t),this.y=a,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),a=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=a,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,a=Math.sqrt(1-t*t);return this.x=a*Math.cos(e),this.y=t,this.z=a*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Xl=new I,fu=new wi;class ar{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,a=e.length;t<a;t+=3)this.expandByPoint(Xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,a=e.count;t<a;t++)this.expandByPoint(Xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,a=e.length;t<a;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const a=Xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(a),this.max.copy(e).add(a),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const a=e.geometry;if(a!==void 0){const s=a.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,n=s.count;o<n;o++)e.isMesh===!0?e.getVertexPosition(o,Xi):Xi.fromBufferAttribute(s,o),Xi.applyMatrix4(e.matrixWorld),this.expandByPoint(Xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ao.copy(e.boundingBox)):(a.boundingBox===null&&a.computeBoundingBox(),Ao.copy(a.boundingBox)),Ao.applyMatrix4(e.matrixWorld),this.union(Ao)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xi),Xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,a;return e.normal.x>0?(t=e.normal.x*this.min.x,a=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,a=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,a+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,a+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,a+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,a+=e.normal.z*this.min.z),t<=-e.constant&&a>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(As),Co.subVectors(this.max,As),zr.subVectors(e.a,As),Br.subVectors(e.b,As),kr.subVectors(e.c,As),Oa.subVectors(Br,zr),Na.subVectors(kr,Br),rr.subVectors(zr,kr);let t=[0,-Oa.z,Oa.y,0,-Na.z,Na.y,0,-rr.z,rr.y,Oa.z,0,-Oa.x,Na.z,0,-Na.x,rr.z,0,-rr.x,-Oa.y,Oa.x,0,-Na.y,Na.x,0,-rr.y,rr.x,0];return!jl(t,zr,Br,kr,Co)||(t=[1,0,0,0,1,0,0,0,1],!jl(t,zr,Br,kr,Co))?!1:(Ro.crossVectors(Oa,Na),t=[Ro.x,Ro.y,Ro.z],jl(t,zr,Br,kr,Co))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const pa=[new I,new I,new I,new I,new I,new I,new I,new I],Xi=new I,Ao=new ar,zr=new I,Br=new I,kr=new I,Oa=new I,Na=new I,rr=new I,As=new I,Co=new I,Ro=new I,sr=new I;function jl(i,e,t,a,r){for(let s=0,o=i.length-3;s<=o;s+=3){sr.fromArray(i,s);const n=r.x*Math.abs(sr.x)+r.y*Math.abs(sr.y)+r.z*Math.abs(sr.z),l=e.dot(sr),c=t.dot(sr),h=a.dot(sr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>n)return!1}return!0}const r0=new ar,Cs=new I,ql=new I;class or{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const a=this.center;t!==void 0?a.copy(t):r0.setFromPoints(e).getCenter(a);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,a.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const a=this.center.distanceToSquared(e);return t.copy(e),a>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cs.subVectors(e,this.center);const t=Cs.lengthSq();if(t>this.radius*this.radius){const a=Math.sqrt(t),r=(a-this.radius)*.5;this.center.addScaledVector(Cs,r/a),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ql.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cs.copy(e.center).add(ql)),this.expandByPoint(Cs.copy(e.center).sub(ql))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ma=new I,Yl=new I,Po=new I,za=new I,$l=new I,Io=new I,Zl=new I;class Lo{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ma)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const a=t.dot(this.direction);return a<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,a)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ma.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ma.copy(this.origin).addScaledVector(this.direction,t),ma.distanceToSquared(e))}distanceSqToSegment(e,t,a,r){Yl.copy(e).add(t).multiplyScalar(.5),Po.copy(t).sub(e).normalize(),za.copy(this.origin).sub(Yl);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Po),n=za.dot(this.direction),l=-za.dot(Po),c=za.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*l-n,d=o*n-l,g=s*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,f=u*(u+o*d+2*n)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+n)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+n)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*s+n)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+n)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+n)),f=-u*u+d*(d+2*l)+c;return a&&a.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Yl).addScaledVector(Po,d),f}intersectSphere(e,t){ma.subVectors(e.center,this.origin);const a=ma.dot(this.direction),r=ma.dot(ma)-a*a,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),n=a-o,l=a+o;return l<0?null:n<0?this.at(l,t):this.at(n,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const a=-(this.origin.dot(e.normal)+e.constant)/t;return a>=0?a:null}intersectPlane(e,t){const a=this.distanceToPlane(e);return a===null?null:this.at(a,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let a,r,s,o,n,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(a=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(a=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),a>o||s>r||((s>a||isNaN(a))&&(a=s),(o<r||isNaN(r))&&(r=o),u>=0?(n=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(n=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),a>l||n>r)||((n>a||a!==a)&&(a=n),(l<r||r!==r)&&(r=l),r<0)?null:this.at(a>=0?a:r,t)}intersectsBox(e){return this.intersectBox(e,ma)!==null}intersectTriangle(e,t,a,r,s){$l.subVectors(t,e),Io.subVectors(a,e),Zl.crossVectors($l,Io);let o=this.direction.dot(Zl),n;if(o>0){if(r)return null;n=1}else if(o<0)n=-1,o=-o;else return null;za.subVectors(this.origin,e);const l=n*this.direction.dot(Io.crossVectors(za,Io));if(l<0)return null;const c=n*this.direction.dot($l.cross(za));if(c<0||l+c>o)return null;const h=-n*za.dot(Zl);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class lt{constructor(e,t,a,r,s,o,n,l,c,h,u,d,f,g,_,m){lt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,a,r,s,o,n,l,c,h,u,d,f,g,_,m)}set(e,t,a,r,s,o,n,l,c,h,u,d,f,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=a,p[12]=r,p[1]=s,p[5]=o,p[9]=n,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lt().fromArray(this.elements)}copy(e){const t=this.elements,a=e.elements;return t[0]=a[0],t[1]=a[1],t[2]=a[2],t[3]=a[3],t[4]=a[4],t[5]=a[5],t[6]=a[6],t[7]=a[7],t[8]=a[8],t[9]=a[9],t[10]=a[10],t[11]=a[11],t[12]=a[12],t[13]=a[13],t[14]=a[14],t[15]=a[15],this}copyPosition(e){const t=this.elements,a=e.elements;return t[12]=a[12],t[13]=a[13],t[14]=a[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,a){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this}makeBasis(e,t,a){return this.set(e.x,t.x,a.x,0,e.y,t.y,a.y,0,e.z,t.z,a.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,a=e.elements,r=1/Fr.setFromMatrixColumn(e,0).length(),s=1/Fr.setFromMatrixColumn(e,1).length(),o=1/Fr.setFromMatrixColumn(e,2).length();return t[0]=a[0]*r,t[1]=a[1]*r,t[2]=a[2]*r,t[3]=0,t[4]=a[4]*s,t[5]=a[5]*s,t[6]=a[6]*s,t[7]=0,t[8]=a[8]*o,t[9]=a[9]*o,t[10]=a[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,a=e.x,r=e.y,s=e.z,o=Math.cos(a),n=Math.sin(a),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const d=o*h,f=o*u,g=n*h,_=n*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-_*c,t[9]=-n*l,t[2]=_-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d+_*n,t[4]=g*n-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-n,t[2]=f*n-g,t[6]=_+d*n,t[10]=o*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d-_*n,t[4]=-o*u,t[8]=g+f*n,t[1]=f+g*n,t[5]=o*h,t[9]=_-d*n,t[2]=-o*c,t[6]=n,t[10]=o*l}else if(e.order==="ZYX"){const d=o*h,f=o*u,g=n*h,_=n*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-g,t[2]=-c,t[6]=n*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,f=o*c,g=n*l,_=n*c;t[0]=l*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-n*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){const d=o*l,f=o*c,g=n*l,_=n*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=n*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(s0,e,o0)}lookAt(e,t,a){const r=this.elements;return Ci.subVectors(e,t),Ci.lengthSq()===0&&(Ci.z=1),Ci.normalize(),Ba.crossVectors(a,Ci),Ba.lengthSq()===0&&(Math.abs(a.z)===1?Ci.x+=1e-4:Ci.z+=1e-4,Ci.normalize(),Ba.crossVectors(a,Ci)),Ba.normalize(),Uo.crossVectors(Ci,Ba),r[0]=Ba.x,r[4]=Uo.x,r[8]=Ci.x,r[1]=Ba.y,r[5]=Uo.y,r[9]=Ci.y,r[2]=Ba.z,r[6]=Uo.z,r[10]=Ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const a=e.elements,r=t.elements,s=this.elements,o=a[0],n=a[4],l=a[8],c=a[12],h=a[1],u=a[5],d=a[9],f=a[13],g=a[2],_=a[6],m=a[10],p=a[14],y=a[3],S=a[7],M=a[11],U=a[15],A=r[0],R=r[4],L=r[8],E=r[12],b=r[1],D=r[5],G=r[9],W=r[13],Z=r[2],re=r[6],Q=r[10],ue=r[14],J=r[3],_e=r[7],Ce=r[11],je=r[15];return s[0]=o*A+n*b+l*Z+c*J,s[4]=o*R+n*D+l*re+c*_e,s[8]=o*L+n*G+l*Q+c*Ce,s[12]=o*E+n*W+l*ue+c*je,s[1]=h*A+u*b+d*Z+f*J,s[5]=h*R+u*D+d*re+f*_e,s[9]=h*L+u*G+d*Q+f*Ce,s[13]=h*E+u*W+d*ue+f*je,s[2]=g*A+_*b+m*Z+p*J,s[6]=g*R+_*D+m*re+p*_e,s[10]=g*L+_*G+m*Q+p*Ce,s[14]=g*E+_*W+m*ue+p*je,s[3]=y*A+S*b+M*Z+U*J,s[7]=y*R+S*D+M*re+U*_e,s[11]=y*L+S*G+M*Q+U*Ce,s[15]=y*E+S*W+M*ue+U*je,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],a=e[4],r=e[8],s=e[12],o=e[1],n=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+s*l*u-r*c*u-s*n*d+a*c*d+r*n*f-a*l*f)+_*(+t*l*f-t*c*d+s*o*d-r*o*f+r*c*h-s*l*h)+m*(+t*c*u-t*n*f-s*o*u+a*o*f+s*n*h-a*c*h)+p*(-r*n*h-t*l*u+t*n*d+r*o*u-a*o*d+a*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,a){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=a),this}invert(){const e=this.elements,t=e[0],a=e[1],r=e[2],s=e[3],o=e[4],n=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],y=u*m*c-_*d*c+_*l*f-n*m*f-u*l*p+n*d*p,S=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,M=h*_*c-g*u*c+g*n*f-o*_*f-h*n*p+o*u*p,U=g*u*l-h*_*l-g*n*d+o*_*d+h*n*m-o*u*m,A=t*y+a*S+r*M+s*U;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return e[0]=y*R,e[1]=(_*d*s-u*m*s-_*r*f+a*m*f+u*r*p-a*d*p)*R,e[2]=(n*m*s-_*l*s+_*r*c-a*m*c-n*r*p+a*l*p)*R,e[3]=(u*l*s-n*d*s-u*r*c+a*d*c+n*r*f-a*l*f)*R,e[4]=S*R,e[5]=(h*m*s-g*d*s+g*r*f-t*m*f-h*r*p+t*d*p)*R,e[6]=(g*l*s-o*m*s-g*r*c+t*m*c+o*r*p-t*l*p)*R,e[7]=(o*d*s-h*l*s+h*r*c-t*d*c-o*r*f+t*l*f)*R,e[8]=M*R,e[9]=(g*u*s-h*_*s-g*a*f+t*_*f+h*a*p-t*u*p)*R,e[10]=(o*_*s-g*n*s+g*a*c-t*_*c-o*a*p+t*n*p)*R,e[11]=(h*n*s-o*u*s-h*a*c+t*u*c+o*a*f-t*n*f)*R,e[12]=U*R,e[13]=(h*_*r-g*u*r+g*a*d-t*_*d-h*a*m+t*u*m)*R,e[14]=(g*n*r-o*_*r-g*a*l+t*_*l+o*a*m-t*n*m)*R,e[15]=(o*u*r-h*n*r+h*a*l-t*u*l-o*a*d+t*n*d)*R,this}scale(e){const t=this.elements,a=e.x,r=e.y,s=e.z;return t[0]*=a,t[4]*=r,t[8]*=s,t[1]*=a,t[5]*=r,t[9]*=s,t[2]*=a,t[6]*=r,t[10]*=s,t[3]*=a,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],a=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,a,r))}makeTranslation(e,t,a){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,a,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),a=Math.sin(e);return this.set(1,0,0,0,0,t,-a,0,0,a,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),a=Math.sin(e);return this.set(t,0,a,0,0,1,0,0,-a,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),a=Math.sin(e);return this.set(t,-a,0,0,a,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const a=Math.cos(t),r=Math.sin(t),s=1-a,o=e.x,n=e.y,l=e.z,c=s*o,h=s*n;return this.set(c*o+a,c*n-r*l,c*l+r*n,0,c*n+r*l,h*n+a,h*l-r*o,0,c*l-r*n,h*l+r*o,s*l*l+a,0,0,0,0,1),this}makeScale(e,t,a){return this.set(e,0,0,0,0,t,0,0,0,0,a,0,0,0,0,1),this}makeShear(e,t,a,r,s,o){return this.set(1,a,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,a){const r=this.elements,s=t._x,o=t._y,n=t._z,l=t._w,c=s+s,h=o+o,u=n+n,d=s*c,f=s*h,g=s*u,_=o*h,m=o*u,p=n*u,y=l*c,S=l*h,M=l*u,U=a.x,A=a.y,R=a.z;return r[0]=(1-(_+p))*U,r[1]=(f+M)*U,r[2]=(g-S)*U,r[3]=0,r[4]=(f-M)*A,r[5]=(1-(d+p))*A,r[6]=(m+y)*A,r[7]=0,r[8]=(g+S)*R,r[9]=(m-y)*R,r[10]=(1-(d+_))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,a){const r=this.elements;let s=Fr.set(r[0],r[1],r[2]).length();const o=Fr.set(r[4],r[5],r[6]).length(),n=Fr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ji.copy(this);const l=1/s,c=1/o,h=1/n;return ji.elements[0]*=l,ji.elements[1]*=l,ji.elements[2]*=l,ji.elements[4]*=c,ji.elements[5]*=c,ji.elements[6]*=c,ji.elements[8]*=h,ji.elements[9]*=h,ji.elements[10]*=h,t.setFromRotationMatrix(ji),a.x=s,a.y=o,a.z=n,this}makePerspective(e,t,a,r,s,o,n=da){const l=this.elements,c=2*s/(t-e),h=2*s/(a-r),u=(t+e)/(t-e),d=(a+r)/(a-r);let f,g;if(n===da)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(n===To)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+n);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,a,r,s,o,n=da){const l=this.elements,c=1/(t-e),h=1/(a-r),u=1/(o-s),d=(t+e)*c,f=(a+r)*h;let g,_;if(n===da)g=(o+s)*u,_=-2*u;else if(n===To)g=s*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+n);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,a=e.elements;for(let r=0;r<16;r++)if(t[r]!==a[r])return!1;return!0}fromArray(e,t=0){for(let a=0;a<16;a++)this.elements[a]=e[a+t];return this}toArray(e=[],t=0){const a=this.elements;return e[t]=a[0],e[t+1]=a[1],e[t+2]=a[2],e[t+3]=a[3],e[t+4]=a[4],e[t+5]=a[5],e[t+6]=a[6],e[t+7]=a[7],e[t+8]=a[8],e[t+9]=a[9],e[t+10]=a[10],e[t+11]=a[11],e[t+12]=a[12],e[t+13]=a[13],e[t+14]=a[14],e[t+15]=a[15],e}}const Fr=new I,ji=new lt,s0=new I(0,0,0),o0=new I(1,1,1),Ba=new I,Uo=new I,Ci=new I,pu=new lt,mu=new wi;class Mi{constructor(e=0,t=0,a=0,r=Mi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=a,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,a,r=this._order){return this._x=e,this._y=t,this._z=a,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,a=!0){const r=e.elements,s=r[0],o=r[4],n=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Qt(n,-1,1)),Math.abs(n)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(n,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(n,f));break;case"XZY":this._z=Math.asin(-Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(n,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,a===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,a){return pu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pu,t,a)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mu.setFromEuler(this),this.setFromQuaternion(mu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Mi.DEFAULT_ORDER="XYZ";class Jl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let n0=0;const gu=new I,Hr=new wi,ga=new lt,Do=new I,Rs=new I,l0=new I,c0=new wi,vu=new I(1,0,0),_u=new I(0,1,0),xu=new I(0,0,1),yu={type:"added"},h0={type:"removed"},Gr={type:"childadded",child:null},Kl={type:"childremoved",child:null};class $t extends Dr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=ta(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$t.DEFAULT_UP.clone();const e=new I,t=new Mi,a=new wi,r=new I(1,1,1);function s(){a.setFromEuler(t,!1)}function o(){t.setFromQuaternion(a,void 0,!1)}t._onChange(s),a._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new lt},normalMatrix:{value:new ot}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=$t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hr.setFromAxisAngle(e,t),this.quaternion.multiply(Hr),this}rotateOnWorldAxis(e,t){return Hr.setFromAxisAngle(e,t),this.quaternion.premultiply(Hr),this}rotateX(e){return this.rotateOnAxis(vu,e)}rotateY(e){return this.rotateOnAxis(_u,e)}rotateZ(e){return this.rotateOnAxis(xu,e)}translateOnAxis(e,t){return gu.copy(e).applyQuaternion(this.quaternion),this.position.add(gu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vu,e)}translateY(e){return this.translateOnAxis(_u,e)}translateZ(e){return this.translateOnAxis(xu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ga.copy(this.matrixWorld).invert())}lookAt(e,t,a){e.isVector3?Do.copy(e):Do.set(e,t,a);const r=this.parent;this.updateWorldMatrix(!0,!1),Rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ga.lookAt(Rs,Do,this.up):ga.lookAt(Do,Rs,this.up),this.quaternion.setFromRotationMatrix(ga),r&&(ga.extractRotation(r.matrixWorld),Hr.setFromRotationMatrix(ga),this.quaternion.premultiply(Hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yu),Gr.child=e,this.dispatchEvent(Gr),Gr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(h0),Kl.child=e,this.dispatchEvent(Kl),Kl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ga.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ga.multiply(e.parent.matrixWorld)),e.applyMatrix4(ga),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yu),Gr.child=e,this.dispatchEvent(Gr),Gr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let a=0,r=this.children.length;a<r;a++){const s=this.children[a].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,a=[]){this[e]===t&&a.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,a);return a}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,e,l0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,c0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let a=0,r=t.length;a<r;a++)t[a].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let a=0,r=t.length;a<r;a++)t[a].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let a=0,r=t.length;a<r;a++)t[a].updateMatrixWorld(e)}updateWorldMatrix(e,t){const a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",a={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(n=>({boxInitialized:n.boxInitialized,boxMin:n.box.min.toArray(),boxMax:n.box.max.toArray(),sphereInitialized:n.sphereInitialized,sphereRadius:n.sphere.radius,sphereCenter:n.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(n,l){return n[l.uuid]===void 0&&(n[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const n=this.geometry.parameters;if(n!==void 0&&n.shapes!==void 0){const l=n.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const n=[];for(let l=0,c=this.material.length;l<c;l++)n.push(s(e.materials,this.material[l]));r.material=n}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let n=0;n<this.children.length;n++)r.children.push(this.children[n].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let n=0;n<this.animations.length;n++){const l=this.animations[n];r.animations.push(s(e.animations,l))}}if(t){const n=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);n.length>0&&(a.geometries=n),l.length>0&&(a.materials=l),c.length>0&&(a.textures=c),h.length>0&&(a.images=h),u.length>0&&(a.shapes=u),d.length>0&&(a.skeletons=d),f.length>0&&(a.animations=f),g.length>0&&(a.nodes=g)}return a.object=r,a;function o(n){const l=[];for(const c in n){const h=n[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let a=0;a<e.children.length;a++){const r=e.children[a];this.add(r.clone())}return this}}$t.DEFAULT_UP=new I(0,1,0),$t.DEFAULT_MATRIX_AUTO_UPDATE=!0,$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const qi=new I,va=new I,Ql=new I,_a=new I,Vr=new I,Wr=new I,Mu=new I,ec=new I,tc=new I,ic=new I,ac=new Et,rc=new Et,sc=new Et;class Bi{constructor(e=new I,t=new I,a=new I){this.a=e,this.b=t,this.c=a}static getNormal(e,t,a,r){r.subVectors(a,t),qi.subVectors(e,t),r.cross(qi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,a,r,s){qi.subVectors(r,t),va.subVectors(a,t),Ql.subVectors(e,t);const o=qi.dot(qi),n=qi.dot(va),l=qi.dot(Ql),c=va.dot(va),h=va.dot(Ql),u=o*c-n*n;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-n*h)*d,g=(o*h-n*l)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,a,r){return this.getBarycoord(e,t,a,r,_a)===null?!1:_a.x>=0&&_a.y>=0&&_a.x+_a.y<=1}static getInterpolation(e,t,a,r,s,o,n,l){return this.getBarycoord(e,t,a,r,_a)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,_a.x),l.addScaledVector(o,_a.y),l.addScaledVector(n,_a.z),l)}static getInterpolatedAttribute(e,t,a,r,s,o){return ac.setScalar(0),rc.setScalar(0),sc.setScalar(0),ac.fromBufferAttribute(e,t),rc.fromBufferAttribute(e,a),sc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(ac,s.x),o.addScaledVector(rc,s.y),o.addScaledVector(sc,s.z),o}static isFrontFacing(e,t,a,r){return qi.subVectors(a,t),va.subVectors(e,t),qi.cross(va).dot(r)<0}set(e,t,a){return this.a.copy(e),this.b.copy(t),this.c.copy(a),this}setFromPointsAndIndices(e,t,a,r){return this.a.copy(e[t]),this.b.copy(e[a]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,a,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,a),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qi.subVectors(this.c,this.b),va.subVectors(this.a,this.b),qi.cross(va).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Bi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Bi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,a,r,s){return Bi.getInterpolation(e,this.a,this.b,this.c,t,a,r,s)}containsPoint(e){return Bi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Bi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const a=this.a,r=this.b,s=this.c;let o,n;Vr.subVectors(r,a),Wr.subVectors(s,a),ec.subVectors(e,a);const l=Vr.dot(ec),c=Wr.dot(ec);if(l<=0&&c<=0)return t.copy(a);tc.subVectors(e,r);const h=Vr.dot(tc),u=Wr.dot(tc);if(h>=0&&u<=h)return t.copy(r);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(a).addScaledVector(Vr,o);ic.subVectors(e,s);const f=Vr.dot(ic),g=Wr.dot(ic);if(g>=0&&f<=g)return t.copy(s);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return n=c/(c-g),t.copy(a).addScaledVector(Wr,n);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Mu.subVectors(s,r),n=(u-h)/(u-h+(f-g)),t.copy(r).addScaledVector(Mu,n);const p=1/(m+_+d);return o=_*p,n=d*p,t.copy(a).addScaledVector(Vr,o).addScaledVector(Wr,n)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ka={h:0,s:0,l:0},Oo={h:0,s:0,l:0};function oc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Le{constructor(e,t,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,a)}set(e,t,a){if(t===void 0&&a===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,a);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.toWorkingColorSpace(this,t),this}setRGB(e,t,a,r=pt.workingColorSpace){return this.r=e,this.g=t,this.b=a,pt.toWorkingColorSpace(this,r),this}setHSL(e,t,a,r=pt.workingColorSpace){if(e=Gl(e,1),t=Qt(t,0,1),a=Qt(a,0,1),t===0)this.r=this.g=this.b=a;else{const s=a<=.5?a*(1+t):a+t-a*t,o=2*a-s;this.r=oc(o,s,e+1/3),this.g=oc(o,s,e),this.b=oc(o,s,e-1/3)}return pt.toWorkingColorSpace(this,r),this}setStyle(e,t=Ct){function a(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],n=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(n))return a(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(n))return a(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(n))return a(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){const a=Su[e.toLowerCase()];return a!==void 0?this.setHex(a,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fa(e.r),this.g=fa(e.g),this.b=fa(e.b),this}copyLinearToSRGB(e){return this.r=Or(e.r),this.g=Or(e.g),this.b=Or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return pt.fromWorkingColorSpace(li.copy(this),e),Math.round(Qt(li.r*255,0,255))*65536+Math.round(Qt(li.g*255,0,255))*256+Math.round(Qt(li.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.fromWorkingColorSpace(li.copy(this),t);const a=li.r,r=li.g,s=li.b,o=Math.max(a,r,s),n=Math.min(a,r,s);let l,c;const h=(n+o)/2;if(n===o)l=0,c=0;else{const u=o-n;switch(c=h<=.5?u/(o+n):u/(2-o-n),o){case a:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-a)/u+2;break;case s:l=(a-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=pt.workingColorSpace){return pt.fromWorkingColorSpace(li.copy(this),t),e.r=li.r,e.g=li.g,e.b=li.b,e}getStyle(e=Ct){pt.fromWorkingColorSpace(li.copy(this),e);const t=li.r,a=li.g,r=li.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${a.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(a*255)},${Math.round(r*255)})`}offsetHSL(e,t,a){return this.getHSL(ka),this.setHSL(ka.h+e,ka.s+t,ka.l+a)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,a){return this.r=e.r+(t.r-e.r)*a,this.g=e.g+(t.g-e.g)*a,this.b=e.b+(t.b-e.b)*a,this}lerpHSL(e,t){this.getHSL(ka),e.getHSL(Oo);const a=bs(ka.h,Oo.h,t),r=bs(ka.s,Oo.s,t),s=bs(ka.l,Oo.l,t);return this.setHSL(a,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,a=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*a+s[6]*r,this.g=s[1]*t+s[4]*a+s[7]*r,this.b=s[2]*t+s[5]*a+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const li=new Le;Le.NAMES=Su;let u0=0;class Fa extends Dr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=ta(),this.name="",this.blending=Hi,this.side=La,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$n,this.blendDst=Zn,this.blendEquation=Ja,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=Tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ur,this.stencilZFail=Ur,this.stencilZPass=Ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const a=e[t];if(a===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(a):r&&r.isVector3&&a&&a.isVector3?r.copy(a):this[t]=a}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const a={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.color&&this.color.isColor&&(a.color=this.color.getHex()),this.roughness!==void 0&&(a.roughness=this.roughness),this.metalness!==void 0&&(a.metalness=this.metalness),this.sheen!==void 0&&(a.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(a.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(a.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(a.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(a.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(a.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(a.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(a.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(a.shininess=this.shininess),this.clearcoat!==void 0&&(a.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(a.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(a.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(a.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,a.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(a.dispersion=this.dispersion),this.iridescence!==void 0&&(a.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(a.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(a.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(a.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(a.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(a.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(a.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(a.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(a.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(a.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(a.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(a.lightMap=this.lightMap.toJSON(e).uuid,a.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(a.aoMap=this.aoMap.toJSON(e).uuid,a.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(a.bumpMap=this.bumpMap.toJSON(e).uuid,a.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(a.normalMap=this.normalMap.toJSON(e).uuid,a.normalMapType=this.normalMapType,a.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(a.displacementMap=this.displacementMap.toJSON(e).uuid,a.displacementScale=this.displacementScale,a.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(a.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(a.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(a.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(a.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(a.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(a.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(a.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(a.combine=this.combine)),this.envMapRotation!==void 0&&(a.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(a.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(a.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(a.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(a.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(a.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(a.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(a.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(a.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(a.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(a.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(a.size=this.size),this.shadowSide!==null&&(a.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(a.sizeAttenuation=this.sizeAttenuation),this.blending!==Hi&&(a.blending=this.blending),this.side!==La&&(a.side=this.side),this.vertexColors===!0&&(a.vertexColors=!0),this.opacity<1&&(a.opacity=this.opacity),this.transparent===!0&&(a.transparent=!0),this.blendSrc!==$n&&(a.blendSrc=this.blendSrc),this.blendDst!==Zn&&(a.blendDst=this.blendDst),this.blendEquation!==Ja&&(a.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(a.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(a.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(a.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(a.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(a.blendAlpha=this.blendAlpha),this.depthFunc!==Tr&&(a.depthFunc=this.depthFunc),this.depthTest===!1&&(a.depthTest=this.depthTest),this.depthWrite===!1&&(a.depthWrite=this.depthWrite),this.colorWrite===!1&&(a.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(a.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==eu&&(a.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(a.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(a.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ur&&(a.stencilFail=this.stencilFail),this.stencilZFail!==Ur&&(a.stencilZFail=this.stencilZFail),this.stencilZPass!==Ur&&(a.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(a.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(a.rotation=this.rotation),this.polygonOffset===!0&&(a.polygonOffset=!0),this.polygonOffsetFactor!==0&&(a.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(a.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(a.linewidth=this.linewidth),this.dashSize!==void 0&&(a.dashSize=this.dashSize),this.gapSize!==void 0&&(a.gapSize=this.gapSize),this.scale!==void 0&&(a.scale=this.scale),this.dithering===!0&&(a.dithering=!0),this.alphaTest>0&&(a.alphaTest=this.alphaTest),this.alphaHash===!0&&(a.alphaHash=!0),this.alphaToCoverage===!0&&(a.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(a.premultipliedAlpha=!0),this.forceSinglePass===!0&&(a.forceSinglePass=!0),this.wireframe===!0&&(a.wireframe=!0),this.wireframeLinewidth>1&&(a.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(a.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(a.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(a.flatShading=!0),this.visible===!1&&(a.visible=!1),this.toneMapped===!1&&(a.toneMapped=!1),this.fog===!1&&(a.fog=!1),Object.keys(this.userData).length>0&&(a.userData=this.userData);function r(s){const o=[];for(const n in s){const l=s[n];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(a.textures=s),o.length>0&&(a.images=o)}return a}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let a=null;if(t!==null){const r=t.length;a=new Array(r);for(let s=0;s!==r;++s)a[s]=t[s].clone()}return this.clippingPlanes=a,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ke extends Fa{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=Gh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const qt=new I,No=new he;class Vt{constructor(e,t,a=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=a,this.usage=Hl,this.updateRanges=[],this.gpuType=ea,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,a){e*=this.itemSize,a*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[a+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,a=this.count;t<a;t++)No.fromBufferAttribute(this,t),No.applyMatrix3(e),this.setXY(t,No.x,No.y);else if(this.itemSize===3)for(let t=0,a=this.count;t<a;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,a=this.count;t<a;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,a=this.count;t<a;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,a=this.count;t<a;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let a=this.array[e*this.itemSize+t];return this.normalized&&(a=Wi(a,this.array)),a}setComponent(e,t,a){return this.normalized&&(a=St(a,this.array)),this.array[e*this.itemSize+t]=a,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Wi(t,this.array)),t}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Wi(t,this.array)),t}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Wi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Wi(t,this.array)),t}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,a){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),a=St(a,this.array)),this.array[e+0]=t,this.array[e+1]=a,this}setXYZ(e,t,a,r){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),a=St(a,this.array),r=St(r,this.array)),this.array[e+0]=t,this.array[e+1]=a,this.array[e+2]=r,this}setXYZW(e,t,a,r,s){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),a=St(a,this.array),r=St(r,this.array),s=St(s,this.array)),this.array[e+0]=t,this.array[e+1]=a,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Hl&&(e.usage=this.usage),e}}class wu extends Vt{constructor(e,t,a){super(new Uint16Array(e),t,a)}}class bu extends Vt{constructor(e,t,a){super(new Uint32Array(e),t,a)}}class ht extends Vt{constructor(e,t,a){super(new Float32Array(e),t,a)}}let d0=0;const Oi=new lt,nc=new $t,Xr=new I,Ri=new ar,Ps=new ar,ei=new I;class At extends Dr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=ta(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ru(e)?bu:wu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,a=0){this.groups.push({start:e,count:t,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const a=this.attributes.normal;if(a!==void 0){const s=new ot().getNormalMatrix(e);a.applyNormalMatrix(s),a.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Oi.makeRotationFromQuaternion(e),this.applyMatrix4(Oi),this}rotateX(e){return Oi.makeRotationX(e),this.applyMatrix4(Oi),this}rotateY(e){return Oi.makeRotationY(e),this.applyMatrix4(Oi),this}rotateZ(e){return Oi.makeRotationZ(e),this.applyMatrix4(Oi),this}translate(e,t,a){return Oi.makeTranslation(e,t,a),this.applyMatrix4(Oi),this}scale(e,t,a){return Oi.makeScale(e,t,a),this.applyMatrix4(Oi),this}lookAt(e){return nc.lookAt(e),nc.updateMatrix(),this.applyMatrix4(nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xr).negate(),this.translate(Xr.x,Xr.y,Xr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const a=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];a.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ht(a,3))}else{for(let a=0,r=t.count;a<r;a++){const s=e[a];t.setXYZ(a,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ar);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const s=t[a];Ri.setFromBufferAttribute(s),this.morphTargetsRelative?(ei.addVectors(this.boundingBox.min,Ri.min),this.boundingBox.expandByPoint(ei),ei.addVectors(this.boundingBox.max,Ri.max),this.boundingBox.expandByPoint(ei)):(this.boundingBox.expandByPoint(Ri.min),this.boundingBox.expandByPoint(Ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new or);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const a=this.boundingSphere.center;if(Ri.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const n=t[s];Ps.setFromBufferAttribute(n),this.morphTargetsRelative?(ei.addVectors(Ri.min,Ps.min),Ri.expandByPoint(ei),ei.addVectors(Ri.max,Ps.max),Ri.expandByPoint(ei)):(Ri.expandByPoint(Ps.min),Ri.expandByPoint(Ps.max))}Ri.getCenter(a);let r=0;for(let s=0,o=e.count;s<o;s++)ei.fromBufferAttribute(e,s),r=Math.max(r,a.distanceToSquared(ei));if(t)for(let s=0,o=t.length;s<o;s++){const n=t[s],l=this.morphTargetsRelative;for(let c=0,h=n.count;c<h;c++)ei.fromBufferAttribute(n,c),l&&(Xr.fromBufferAttribute(e,c),ei.add(Xr)),r=Math.max(r,a.distanceToSquared(ei))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const a=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Vt(new Float32Array(4*a.count),4));const o=this.getAttribute("tangent"),n=[],l=[];for(let L=0;L<a.count;L++)n[L]=new I,l[L]=new I;const c=new I,h=new I,u=new I,d=new he,f=new he,g=new he,_=new I,m=new I;function p(L,E,b){c.fromBufferAttribute(a,L),h.fromBufferAttribute(a,E),u.fromBufferAttribute(a,b),d.fromBufferAttribute(s,L),f.fromBufferAttribute(s,E),g.fromBufferAttribute(s,b),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const D=1/(f.x*g.y-g.x*f.y);isFinite(D)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(D),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(D),n[L].add(_),n[E].add(_),n[b].add(_),l[L].add(m),l[E].add(m),l[b].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let L=0,E=y.length;L<E;++L){const b=y[L],D=b.start,G=b.count;for(let W=D,Z=D+G;W<Z;W+=3)p(e.getX(W+0),e.getX(W+1),e.getX(W+2))}const S=new I,M=new I,U=new I,A=new I;function R(L){U.fromBufferAttribute(r,L),A.copy(U);const E=n[L];S.copy(E),S.sub(U.multiplyScalar(U.dot(E))).normalize(),M.crossVectors(A,E);const b=M.dot(l[L])<0?-1:1;o.setXYZW(L,S.x,S.y,S.z,b)}for(let L=0,E=y.length;L<E;++L){const b=y[L],D=b.start,G=b.count;for(let W=D,Z=D+G;W<Z;W+=3)R(e.getX(W+0)),R(e.getX(W+1)),R(e.getX(W+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let a=this.getAttribute("normal");if(a===void 0)a=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",a);else for(let d=0,f=a.count;d<f;d++)a.setXYZ(d,0,0,0);const r=new I,s=new I,o=new I,n=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.fromBufferAttribute(a,g),l.fromBufferAttribute(a,_),c.fromBufferAttribute(a,m),n.add(h),l.add(h),c.add(h),a.setXYZ(g,n.x,n.y,n.z),a.setXYZ(_,l.x,l.y,l.z),a.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.setXYZ(d+0,h.x,h.y,h.z),a.setXYZ(d+1,h.x,h.y,h.z),a.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,a=e.count;t<a;t++)ei.fromBufferAttribute(e,t),ei.normalize(),e.setXYZ(t,ei.x,ei.y,ei.z)}toNonIndexed(){function e(n,l){const c=n.array,h=n.itemSize,u=n.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){n.isInterleavedBufferAttribute?f=l[_]*n.data.stride+n.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Vt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new At,a=this.index.array,r=this.attributes;for(const n in r){const l=r[n],c=e(l,a);t.setAttribute(n,c)}const s=this.morphAttributes;for(const n in s){const l=[],c=s[n];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,a);l.push(f)}t.morphAttributes[n]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let n=0,l=o.length;n<l;n++){const c=o[n];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const a=this.attributes;for(const l in a){const c=a[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const n=this.boundingSphere;return n!==null&&(e.data.boundingSphere={center:n.center.toArray(),radius:n.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const a=e.index;a!==null&&this.setIndex(a.clone(t));const r=e.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const n=e.boundingBox;n!==null&&(this.boundingBox=n.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Eu=new lt,nr=new Lo,zo=new or,Tu=new I,Bo=new I,ko=new I,Fo=new I,lc=new I,Ho=new I,Au=new I,Go=new I;class ee extends $t{constructor(e=new At,t=new ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const a=e[t[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=a.length;r<s;r++){const o=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const a=this.geometry,r=a.attributes.position,s=a.morphAttributes.position,o=a.morphTargetsRelative;t.fromBufferAttribute(r,e);const n=this.morphTargetInfluences;if(s&&n){Ho.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=n[l],u=s[l];h!==0&&(lc.fromBufferAttribute(u,e),o?Ho.addScaledVector(lc,h):Ho.addScaledVector(lc.sub(t),h))}t.add(Ho)}return t}raycast(e,t){const a=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(a.boundingSphere===null&&a.computeBoundingSphere(),zo.copy(a.boundingSphere),zo.applyMatrix4(s),nr.copy(e.ray).recast(e.near),!(zo.containsPoint(nr.origin)===!1&&(nr.intersectSphere(zo,Tu)===null||nr.origin.distanceToSquared(Tu)>(e.far-e.near)**2))&&(Eu.copy(s).invert(),nr.copy(e.ray).applyMatrix4(Eu),!(a.boundingBox!==null&&nr.intersectsBox(a.boundingBox)===!1)&&this._computeIntersections(e,t,nr)))}_computeIntersections(e,t,a){let r;const s=this.geometry,o=this.material,n=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(n!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),S=Math.min(n.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,U=S;M<U;M+=3){const A=n.getX(M),R=n.getX(M+1),L=n.getX(M+2);r=Vo(this,p,e,a,c,h,u,A,R,L),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),_=Math.min(n.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const y=n.getX(m),S=n.getX(m+1),M=n.getX(m+2);r=Vo(this,o,e,a,c,h,u,y,S,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,U=S;M<U;M+=3){const A=M,R=M+1,L=M+2;r=Vo(this,p,e,a,c,h,u,A,R,L),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const y=m,S=m+1,M=m+2;r=Vo(this,o,e,a,c,h,u,y,S,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function f0(i,e,t,a,r,s,o,n){let l;if(e.side===di?l=a.intersectTriangle(o,s,r,!0,n):l=a.intersectTriangle(r,s,o,e.side===La,n),l===null)return null;Go.copy(n),Go.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Go);return c<t.near||c>t.far?null:{distance:c,point:Go.clone(),object:i}}function Vo(i,e,t,a,r,s,o,n,l,c){i.getVertexPosition(n,Bo),i.getVertexPosition(l,ko),i.getVertexPosition(c,Fo);const h=f0(i,e,t,a,Bo,ko,Fo,Au);if(h){const u=new I;Bi.getBarycoord(Au,Bo,ko,Fo,u),r&&(h.uv=Bi.getInterpolatedAttribute(r,n,l,c,u,new he)),s&&(h.uv1=Bi.getInterpolatedAttribute(s,n,l,c,u,new he)),o&&(h.normal=Bi.getInterpolatedAttribute(o,n,l,c,u,new I),h.normal.dot(a.direction)>0&&h.normal.multiplyScalar(-1));const d={a:n,b:l,c,normal:new I,materialIndex:0};Bi.getNormal(Bo,ko,Fo,d.normal),h.face=d,h.barycoord=u}return h}class Xt extends At{constructor(e=1,t=1,a=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:a,widthSegments:r,heightSegments:s,depthSegments:o};const n=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,a,t,e,o,s,0),g("z","y","x",1,-1,a,t,-e,o,s,1),g("x","z","y",1,1,e,a,t,r,o,2),g("x","z","y",1,-1,e,a,-t,r,o,3),g("x","y","z",1,-1,e,t,a,r,s,4),g("x","y","z",-1,-1,e,t,-a,r,s,5),this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(u,2));function g(_,m,p,y,S,M,U,A,R,L,E){const b=M/R,D=U/L,G=M/2,W=U/2,Z=A/2,re=R+1,Q=L+1;let ue=0,J=0;const _e=new I;for(let Ce=0;Ce<Q;Ce++){const je=Ce*D-W;for(let et=0;et<re;et++){const dt=et*b-G;_e[_]=dt*y,_e[m]=je*S,_e[p]=Z,c.push(_e.x,_e.y,_e.z),_e[_]=0,_e[m]=0,_e[p]=A>0?1:-1,h.push(_e.x,_e.y,_e.z),u.push(et/R),u.push(1-Ce/L),ue+=1}}for(let Ce=0;Ce<L;Ce++)for(let je=0;je<R;je++){const et=d+je+re*Ce,dt=d+je+re*(Ce+1),ie=d+(je+1)+re*(Ce+1),ve=d+(je+1)+re*Ce;l.push(et,dt,ve),l.push(dt,ie,ve),J+=6}n.addGroup(f,J,E),f+=J,d+=ue}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function jr(i){const e={};for(const t in i){e[t]={};for(const a in i[t]){const r=i[t][a];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][a]=null):e[t][a]=r.clone():Array.isArray(r)?e[t][a]=r.slice():e[t][a]=r}}return e}function fi(i){const e={};for(let t=0;t<i.length;t++){const a=jr(i[t]);for(const r in a)e[r]=a[r]}return e}function p0(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Cu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}const m0={clone:jr,merge:fi};var g0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,v0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Bt extends Fa{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=g0,this.fragmentShader=v0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=jr(e.uniforms),this.uniformsGroups=p0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const a={};for(const r in this.extensions)this.extensions[r]===!0&&(a[r]=!0);return Object.keys(a).length>0&&(t.extensions=a),t}}class Ru extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=da}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ha=new I,Pu=new he,Iu=new he;class Pi extends Ru{constructor(e=50,t=1,a=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=a,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ws*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ss*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ws*2*Math.atan(Math.tan(Ss*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,a){Ha.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ha.x,Ha.y).multiplyScalar(-e/Ha.z),Ha.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(Ha.x,Ha.y).multiplyScalar(-e/Ha.z)}getViewSize(e,t){return this.getViewBounds(e,Pu,Iu),t.subVectors(Iu,Pu)}setViewOffset(e,t,a,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=a,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ss*.5*this.fov)/this.zoom,a=2*t,r=this.aspect*a,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*a/c,r*=o.width/l,a*=o.height/c}const n=this.filmOffset;n!==0&&(s+=e*n/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-a,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const qr=-90,Yr=1;class _0 extends $t{constructor(e,t,a){super(),this.type="CubeCamera",this.renderTarget=a,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Pi(qr,Yr,e,t);r.layers=this.layers,this.add(r);const s=new Pi(qr,Yr,e,t);s.layers=this.layers,this.add(s);const o=new Pi(qr,Yr,e,t);o.layers=this.layers,this.add(o);const n=new Pi(qr,Yr,e,t);n.layers=this.layers,this.add(n);const l=new Pi(qr,Yr,e,t);l.layers=this.layers,this.add(l);const c=new Pi(qr,Yr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[a,r,s,o,n,l]=t;for(const c of t)this.remove(c);if(e===da)a.up.set(0,1,0),a.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),n.up.set(0,1,0),n.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===To)a.up.set(0,-1,0),a.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),n.up.set(0,-1,0),n.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:a,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,n,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=a.texture.generateMipmaps;a.texture.generateMipmaps=!1,e.setRenderTarget(a,0,r),e.render(t,s),e.setRenderTarget(a,1,r),e.render(t,o),e.setRenderTarget(a,2,r),e.render(t,n),e.setRenderTarget(a,3,r),e.render(t,l),e.setRenderTarget(a,4,r),e.render(t,c),a.texture.generateMipmaps=_,e.setRenderTarget(a,5,r),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,a.texture.needsPMREMUpdate=!0}}class Lu extends si{constructor(e,t,a,r,s,o,n,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Ar,super(e,t,a,r,s,o,n,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class x0 extends ir{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const a={width:e,height:e,depth:1},r=[a,a,a,a,a,a];this.texture=new Lu(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Qi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const a={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Xt(5,5,5),s=new Bt({name:"CubemapFromEquirect",uniforms:jr(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:di,blending:Ua});s.uniforms.tEquirect.value=t;const o=new ee(r,s),n=t.minFilter;return t.minFilter===Qa&&(t.minFilter=Qi),new _0(1,10,this).update(e,o),t.minFilter=n,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,a,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,a,r);e.setRenderTarget(s)}}const cc=new I,y0=new I,M0=new ot;class xa{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,a,r){return this.normal.set(e,t,a),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,a){const r=cc.subVectors(a,t).cross(y0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const a=e.delta(cc),r=this.normal.dot(a);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(a,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),a=this.distanceToPoint(e.end);return t<0&&a>0||a<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const a=t||M0.getNormalMatrix(e),r=this.coplanarPoint(cc).applyMatrix4(e),s=this.normal.applyMatrix3(a).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const lr=new or,Wo=new I;class hc{constructor(e=new xa,t=new xa,a=new xa,r=new xa,s=new xa,o=new xa){this.planes=[e,t,a,r,s,o]}set(e,t,a,r,s,o){const n=this.planes;return n[0].copy(e),n[1].copy(t),n[2].copy(a),n[3].copy(r),n[4].copy(s),n[5].copy(o),this}copy(e){const t=this.planes;for(let a=0;a<6;a++)t[a].copy(e.planes[a]);return this}setFromProjectionMatrix(e,t=da){const a=this.planes,r=e.elements,s=r[0],o=r[1],n=r[2],l=r[3],c=r[4],h=r[5],u=r[6],d=r[7],f=r[8],g=r[9],_=r[10],m=r[11],p=r[12],y=r[13],S=r[14],M=r[15];if(a[0].setComponents(l-s,d-c,m-f,M-p).normalize(),a[1].setComponents(l+s,d+c,m+f,M+p).normalize(),a[2].setComponents(l+o,d+h,m+g,M+y).normalize(),a[3].setComponents(l-o,d-h,m-g,M-y).normalize(),a[4].setComponents(l-n,d-u,m-_,M-S).normalize(),t===da)a[5].setComponents(l+n,d+u,m+_,M+S).normalize();else if(t===To)a[5].setComponents(n,u,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),lr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),lr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(lr)}intersectsSprite(e){return lr.center.set(0,0,0),lr.radius=.7071067811865476,lr.applyMatrix4(e.matrixWorld),this.intersectsSphere(lr)}intersectsSphere(e){const t=this.planes,a=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(a)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let a=0;a<6;a++){const r=t[a];if(Wo.x=r.normal.x>0?e.max.x:e.min.x,Wo.y=r.normal.y>0?e.max.y:e.min.y,Wo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Wo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let a=0;a<6;a++)if(t[a].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Uu(){let i=null,e=!1,t=null,a=null;function r(s,o){t(s,o),a=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(a=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(a),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function S0(i){const e=new WeakMap;function t(n,l){const c=n.array,h=n.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),n.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)n.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:n.version,size:u}}function a(n,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,n),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(n){return n.isInterleavedBufferAttribute&&(n=n.data),e.get(n)}function s(n){n.isInterleavedBufferAttribute&&(n=n.data);const l=e.get(n);l&&(i.deleteBuffer(l.buffer),e.delete(n))}function o(n,l){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){const h=e.get(n);(!h||h.version<n.version)&&e.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}const c=e.get(n);if(c===void 0)e.set(n,t(n,l));else if(c.version<n.version){if(c.size!==n.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(c.buffer,n,l),c.version=n.version}}return{get:r,remove:s,update:o}}class Ke extends At{constructor(e=1,t=1,a=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:a,heightSegments:r};const s=e/2,o=t/2,n=Math.floor(a),l=Math.floor(r),c=n+1,h=l+1,u=e/n,d=t/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const y=p*d-o;for(let S=0;S<c;S++){const M=S*u-s;g.push(M,-y,0),_.push(0,0,1),m.push(S/n),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<n;y++){const S=y+c*p,M=y+c*(p+1),U=y+1+c*(p+1),A=y+1+c*p;f.push(S,M,A),f.push(M,U,A)}this.setIndex(f),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(_,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ke(e.width,e.height,e.widthSegments,e.heightSegments)}}var w0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,b0=`#ifdef USE_ALPHAHASH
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
#endif`,E0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,T0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,C0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,R0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,P0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,I0=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,L0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,U0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,D0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,O0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,N0=`#ifdef USE_IRIDESCENCE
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
#endif`,z0=`#ifdef USE_BUMPMAP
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
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,G0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,V0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,W0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,X0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,j0=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,q0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Y0=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,$0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,J0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,K0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Q0="gl_FragColor = linearToOutputTexel( gl_FragColor );",em=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,im=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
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
#endif`,rm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,om=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nm=`#ifdef USE_FOG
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
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,um=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fm=`varying vec3 vViewPosition;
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
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,mm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,gm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_m=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xm=`varying vec3 vViewPosition;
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
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Mm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Sm=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,wm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,bm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Em=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Am=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Im=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lm=`#if defined( USE_POINTS_UV )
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
#endif`,Um=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Om=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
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
#endif`,Fm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Hm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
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
#endif`,jm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ym=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$m=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Km=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ig=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ag=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,sg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,og=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,ng=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,lg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cg=`#ifdef USE_SKINNING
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
#endif`,hg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ug=`#ifdef USE_SKINNING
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
#endif`,dg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gg=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,vg=`#ifdef USE_TRANSMISSION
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Sg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wg=`uniform sampler2D t2D;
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
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ag=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`#include <common>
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
}`,Rg=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Pg=`#define DISTANCE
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
}`,Ig=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ug=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dg=`uniform float scale;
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
}`,Og=`uniform vec3 diffuse;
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
}`,Ng=`#include <common>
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
}`,zg=`uniform vec3 diffuse;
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
}`,Bg=`#define LAMBERT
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
}`,kg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Fg=`#define MATCAP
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
}`,Hg=`#define MATCAP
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
}`,Gg=`#define NORMAL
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
}`,Vg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Wg=`#define PHONG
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
}`,Xg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,jg=`#define STANDARD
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
}`,qg=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Yg=`#define TOON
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
}`,$g=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Zg=`uniform float size;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,Kg=`#include <common>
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
}`,Qg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,e1=`uniform float rotation;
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
}`,t1=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:w0,alphahash_pars_fragment:b0,alphamap_fragment:E0,alphamap_pars_fragment:T0,alphatest_fragment:A0,alphatest_pars_fragment:C0,aomap_fragment:R0,aomap_pars_fragment:P0,batching_pars_vertex:I0,batching_vertex:L0,begin_vertex:U0,beginnormal_vertex:D0,bsdfs:O0,iridescence_fragment:N0,bumpmap_pars_fragment:z0,clipping_planes_fragment:B0,clipping_planes_pars_fragment:k0,clipping_planes_pars_vertex:F0,clipping_planes_vertex:H0,color_fragment:G0,color_pars_fragment:V0,color_pars_vertex:W0,color_vertex:X0,common:j0,cube_uv_reflection_fragment:q0,defaultnormal_vertex:Y0,displacementmap_pars_vertex:$0,displacementmap_vertex:Z0,emissivemap_fragment:J0,emissivemap_pars_fragment:K0,colorspace_fragment:Q0,colorspace_pars_fragment:em,envmap_fragment:tm,envmap_common_pars_fragment:im,envmap_pars_fragment:am,envmap_pars_vertex:rm,envmap_physical_pars_fragment:mm,envmap_vertex:sm,fog_vertex:om,fog_pars_vertex:nm,fog_fragment:lm,fog_pars_fragment:cm,gradientmap_pars_fragment:hm,lightmap_pars_fragment:um,lights_lambert_fragment:dm,lights_lambert_pars_fragment:fm,lights_pars_begin:pm,lights_toon_fragment:gm,lights_toon_pars_fragment:vm,lights_phong_fragment:_m,lights_phong_pars_fragment:xm,lights_physical_fragment:ym,lights_physical_pars_fragment:Mm,lights_fragment_begin:Sm,lights_fragment_maps:wm,lights_fragment_end:bm,logdepthbuf_fragment:Em,logdepthbuf_pars_fragment:Tm,logdepthbuf_pars_vertex:Am,logdepthbuf_vertex:Cm,map_fragment:Rm,map_pars_fragment:Pm,map_particle_fragment:Im,map_particle_pars_fragment:Lm,metalnessmap_fragment:Um,metalnessmap_pars_fragment:Dm,morphinstance_vertex:Om,morphcolor_vertex:Nm,morphnormal_vertex:zm,morphtarget_pars_vertex:Bm,morphtarget_vertex:km,normal_fragment_begin:Fm,normal_fragment_maps:Hm,normal_pars_fragment:Gm,normal_pars_vertex:Vm,normal_vertex:Wm,normalmap_pars_fragment:Xm,clearcoat_normal_fragment_begin:jm,clearcoat_normal_fragment_maps:qm,clearcoat_pars_fragment:Ym,iridescence_pars_fragment:$m,opaque_fragment:Zm,packing:Jm,premultiplied_alpha_fragment:Km,project_vertex:Qm,dithering_fragment:eg,dithering_pars_fragment:tg,roughnessmap_fragment:ig,roughnessmap_pars_fragment:ag,shadowmap_pars_fragment:rg,shadowmap_pars_vertex:sg,shadowmap_vertex:og,shadowmask_pars_fragment:ng,skinbase_vertex:lg,skinning_pars_vertex:cg,skinning_vertex:hg,skinnormal_vertex:ug,specularmap_fragment:dg,specularmap_pars_fragment:fg,tonemapping_fragment:pg,tonemapping_pars_fragment:mg,transmission_fragment:gg,transmission_pars_fragment:vg,uv_pars_fragment:_g,uv_pars_vertex:xg,uv_vertex:yg,worldpos_vertex:Mg,background_vert:Sg,background_frag:wg,backgroundCube_vert:bg,backgroundCube_frag:Eg,cube_vert:Tg,cube_frag:Ag,depth_vert:Cg,depth_frag:Rg,distanceRGBA_vert:Pg,distanceRGBA_frag:Ig,equirect_vert:Lg,equirect_frag:Ug,linedashed_vert:Dg,linedashed_frag:Og,meshbasic_vert:Ng,meshbasic_frag:zg,meshlambert_vert:Bg,meshlambert_frag:kg,meshmatcap_vert:Fg,meshmatcap_frag:Hg,meshnormal_vert:Gg,meshnormal_frag:Vg,meshphong_vert:Wg,meshphong_frag:Xg,meshphysical_vert:jg,meshphysical_frag:qg,meshtoon_vert:Yg,meshtoon_frag:$g,points_vert:Zg,points_frag:Jg,shadow_vert:Kg,shadow_frag:Qg,sprite_vert:e1,sprite_frag:t1},be={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},ia={basic:{uniforms:fi([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:fi([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Le(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:fi([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:fi([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:fi([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Le(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:fi([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:fi([be.points,be.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:fi([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:fi([be.common,be.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:fi([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:fi([be.sprite,be.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:fi([be.common,be.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:fi([be.lights,be.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};ia.physical={uniforms:fi([ia.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};const Xo={r:0,b:0,g:0},cr=new Mi,i1=new lt;function a1(i,e,t,a,r,s,o){const n=new Le(0);let l=s===!0?0:1,c,h,u=null,d=0,f=null;function g(y){let S=y.isScene===!0?y.background:null;return S&&S.isTexture&&(S=(y.backgroundBlurriness>0?t:e).get(S)),S}function _(y){let S=!1;const M=g(y);M===null?p(n,l):M&&M.isColor&&(p(M,1),S=!0);const U=i.xr.getEnvironmentBlendMode();U==="additive"?a.buffers.color.setClear(0,0,0,1,o):U==="alpha-blend"&&a.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(a.buffers.depth.setTest(!0),a.buffers.depth.setMask(!0),a.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,S){const M=g(S);M&&(M.isCubeTexture||M.mapping===_o)?(h===void 0&&(h=new ee(new Xt(1,1,1),new Bt({name:"BackgroundCubeMaterial",uniforms:jr(ia.backgroundCube.uniforms),vertexShader:ia.backgroundCube.vertexShader,fragmentShader:ia.backgroundCube.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),cr.copy(S.backgroundRotation),cr.x*=-1,cr.y*=-1,cr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(cr.y*=-1,cr.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(i1.makeRotationFromEuler(cr)),h.material.toneMapped=pt.getTransfer(M.colorSpace)!==bt,(u!==M||d!==M.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new ee(new Ke(2,2),new Bt({name:"BackgroundMaterial",uniforms:jr(ia.background.uniforms),vertexShader:ia.background.vertexShader,fragmentShader:ia.background.fragmentShader,side:La,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=pt.getTransfer(M.colorSpace)!==bt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,S){y.getRGB(Xo,Cu(i)),a.buffers.color.setClear(Xo.r,Xo.g,Xo.b,S,o)}return{getClearColor:function(){return n},setClearColor:function(y,S=1){n.set(y),l=S,p(n,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(n,l)},render:_,addToRenderList:m}}function r1(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),a={},r=d(null);let s=r,o=!1;function n(b,D,G,W,Z){let re=!1;const Q=u(W,G,D);s!==Q&&(s=Q,c(s.object)),re=f(b,W,G,Z),re&&g(b,W,G,Z),Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(re||o)&&(o=!1,M(b,D,G,W),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,D,G){const W=G.wireframe===!0;let Z=a[b.id];Z===void 0&&(Z={},a[b.id]=Z);let re=Z[D.id];re===void 0&&(re={},Z[D.id]=re);let Q=re[W];return Q===void 0&&(Q=d(l()),re[W]=Q),Q}function d(b){const D=[],G=[],W=[];for(let Z=0;Z<t;Z++)D[Z]=0,G[Z]=0,W[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:G,attributeDivisors:W,object:b,attributes:{},index:null}}function f(b,D,G,W){const Z=s.attributes,re=D.attributes;let Q=0;const ue=G.getAttributes();for(const J in ue)if(ue[J].location>=0){const _e=Z[J];let Ce=re[J];if(Ce===void 0&&(J==="instanceMatrix"&&b.instanceMatrix&&(Ce=b.instanceMatrix),J==="instanceColor"&&b.instanceColor&&(Ce=b.instanceColor)),_e===void 0||_e.attribute!==Ce||Ce&&_e.data!==Ce.data)return!0;Q++}return s.attributesNum!==Q||s.index!==W}function g(b,D,G,W){const Z={},re=D.attributes;let Q=0;const ue=G.getAttributes();for(const J in ue)if(ue[J].location>=0){let _e=re[J];_e===void 0&&(J==="instanceMatrix"&&b.instanceMatrix&&(_e=b.instanceMatrix),J==="instanceColor"&&b.instanceColor&&(_e=b.instanceColor));const Ce={};Ce.attribute=_e,_e&&_e.data&&(Ce.data=_e.data),Z[J]=Ce,Q++}s.attributes=Z,s.attributesNum=Q,s.index=W}function _(){const b=s.newAttributes;for(let D=0,G=b.length;D<G;D++)b[D]=0}function m(b){p(b,0)}function p(b,D){const G=s.newAttributes,W=s.enabledAttributes,Z=s.attributeDivisors;G[b]=1,W[b]===0&&(i.enableVertexAttribArray(b),W[b]=1),Z[b]!==D&&(i.vertexAttribDivisor(b,D),Z[b]=D)}function y(){const b=s.newAttributes,D=s.enabledAttributes;for(let G=0,W=D.length;G<W;G++)D[G]!==b[G]&&(i.disableVertexAttribArray(G),D[G]=0)}function S(b,D,G,W,Z,re,Q){Q===!0?i.vertexAttribIPointer(b,D,G,Z,re):i.vertexAttribPointer(b,D,G,W,Z,re)}function M(b,D,G,W){_();const Z=W.attributes,re=G.getAttributes(),Q=D.defaultAttributeValues;for(const ue in re){const J=re[ue];if(J.location>=0){let _e=Z[ue];if(_e===void 0&&(ue==="instanceMatrix"&&b.instanceMatrix&&(_e=b.instanceMatrix),ue==="instanceColor"&&b.instanceColor&&(_e=b.instanceColor)),_e!==void 0){const Ce=_e.normalized,je=_e.itemSize,et=e.get(_e);if(et===void 0)continue;const dt=et.buffer,ie=et.type,ve=et.bytesPerElement,Ie=ie===i.INT||ie===i.UNSIGNED_INT||_e.gpuType===ll;if(_e.isInterleavedBufferAttribute){const Se=_e.data,qe=Se.stride,Ve=_e.offset;if(Se.isInstancedInterleavedBuffer){for(let Je=0;Je<J.locationSize;Je++)p(J.location+Je,Se.meshPerAttribute);b.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Je=0;Je<J.locationSize;Je++)m(J.location+Je);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let Je=0;Je<J.locationSize;Je++)S(J.location+Je,je/J.locationSize,ie,Ce,qe*ve,(Ve+je/J.locationSize*Je)*ve,Ie)}else{if(_e.isInstancedBufferAttribute){for(let Se=0;Se<J.locationSize;Se++)p(J.location+Se,_e.meshPerAttribute);b.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Se=0;Se<J.locationSize;Se++)m(J.location+Se);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let Se=0;Se<J.locationSize;Se++)S(J.location+Se,je/J.locationSize,ie,Ce,je*ve,je/J.locationSize*Se*ve,Ie)}}else if(Q!==void 0){const Ce=Q[ue];if(Ce!==void 0)switch(Ce.length){case 2:i.vertexAttrib2fv(J.location,Ce);break;case 3:i.vertexAttrib3fv(J.location,Ce);break;case 4:i.vertexAttrib4fv(J.location,Ce);break;default:i.vertexAttrib1fv(J.location,Ce)}}}}y()}function U(){L();for(const b in a){const D=a[b];for(const G in D){const W=D[G];for(const Z in W)h(W[Z].object),delete W[Z];delete D[G]}delete a[b]}}function A(b){if(a[b.id]===void 0)return;const D=a[b.id];for(const G in D){const W=D[G];for(const Z in W)h(W[Z].object),delete W[Z];delete D[G]}delete a[b.id]}function R(b){for(const D in a){const G=a[D];if(G[b.id]===void 0)continue;const W=G[b.id];for(const Z in W)h(W[Z].object),delete W[Z];delete G[b.id]}}function L(){E(),o=!0,s!==r&&(s=r,c(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:n,reset:L,resetDefaultState:E,dispose:U,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function s1(i,e,t){let a;function r(c){a=c}function s(c,h){i.drawArrays(a,c,h),t.update(h,a,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(a,c,h,u),t.update(h,a,u))}function n(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,c,0,h,0,u);let d=0;for(let f=0;f<u;f++)d+=h[f];t.update(d,a,1)}function l(c,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(a,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];t.update(g,a,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=n,this.renderMultiDrawInstances=l}function o1(i,e,t,a){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(R){return!(R!==Gi&&a.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function n(R){const L=R===ys&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==ua&&a.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==ea&&!L)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:n,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:U,maxSamples:A}}function n1(i){const e=this;let t=null,a=0,r=!1,s=!1;const o=new xa,n=new ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||a!==0||r;return r=d,a=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{const y=s?0:a,S=y*4;let M=p.clippingState||null;l.value=M,M=h(g,d,S,f);for(let U=0;U!==S;++U)M[U]=t[U];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=a>0),e.numPlanes=a,e.numIntersection=0}function h(u,d,f,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,y=d.matrixWorldInverse;n.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,M=f;S!==_;++S,M+=4)o.copy(u[S]).applyMatrix4(y,n),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function l1(i){let e=new WeakMap;function t(o,n){return n===rl?o.mapping=Ar:n===sl&&(o.mapping=Cr),o}function a(o){if(o&&o.isTexture){const n=o.mapping;if(n===rl||n===sl)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new x0(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const n=o.target;n.removeEventListener("dispose",r);const l=e.get(n);l!==void 0&&(e.delete(n),l.dispose())}function s(){e=new WeakMap}return{get:a,dispose:s}}class Du extends Ru{constructor(e=-1,t=1,a=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=a,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,a,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=a,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=a-e,o=a+e,n=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,n-=h*this.view.offsetY,l=n-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,n,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const $r=4,Ou=[.125,.215,.35,.446,.526,.582],hr=20,uc=new Du,Nu=new Le;let dc=null,fc=0,pc=0,mc=!1;const ur=(1+Math.sqrt(5))/2,Zr=1/ur,zu=[new I(-ur,Zr,0),new I(ur,Zr,0),new I(-Zr,0,ur),new I(Zr,0,ur),new I(0,ur,-Zr),new I(0,ur,Zr),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class Bu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,a=.1,r=100){dc=this._renderer.getRenderTarget(),fc=this._renderer.getActiveCubeFace(),pc=this._renderer.getActiveMipmapLevel(),mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,a,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(dc,fc,pc),this._renderer.xr.enabled=mc,e.scissorTest=!1,jo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ar||e.mapping===Cr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),dc=this._renderer.getRenderTarget(),fc=this._renderer.getActiveCubeFace(),pc=this._renderer.getActiveMipmapLevel(),mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const a=t||this._allocateTargets();return this._textureToCubeUV(e,a),this._applyPMREM(a),this._cleanup(a),a}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,a={magFilter:Qi,minFilter:Qi,generateMipmaps:!1,type:ys,format:Gi,colorSpace:Lr,depthBuffer:!1},r=ku(e,t,a);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ku(e,t,a);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=c1(s)),this._blurMaterial=h1(s,e,t)}return r}_compileMaterial(e){const t=new ee(this._lodPlanes[0],e);this._renderer.compile(t,uc)}_sceneToCubeUV(e,t,a,r){const s=new Pi(90,1,t,a),o=[1,-1,1,1,1,1],n=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Nu),l.toneMapping=Da,l.autoClear=!1;const u=new ke({name:"PMREM.Background",side:di,depthWrite:!1,depthTest:!1}),d=new ee(new Xt,u);let f=!1;const g=e.background;g?g.isColor&&(u.color.copy(g),e.background=null,f=!0):(u.color.copy(Nu),f=!0);for(let _=0;_<6;_++){const m=_%3;m===0?(s.up.set(0,o[_],0),s.lookAt(n[_],0,0)):m===1?(s.up.set(0,0,o[_]),s.lookAt(0,n[_],0)):(s.up.set(0,o[_],0),s.lookAt(0,0,n[_]));const p=this._cubeSize;jo(r,m*p,_>2?p:0,p,p),l.setRenderTarget(r),f&&l.render(d,s),l.render(e,s)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=g}_textureToCubeUV(e,t){const a=this._renderer,r=e.mapping===Ar||e.mapping===Cr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fu());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new ee(this._lodPlanes[0],s),n=s.uniforms;n.envMap.value=e;const l=this._cubeSize;jo(t,0,0,3*l,2*l),a.setRenderTarget(t),a.render(o,uc)}_applyPMREM(e){const t=this._renderer,a=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),n=zu[(r-s-1)%zu.length];this._blur(e,s-1,s,o,n)}t.autoClear=a}_blur(e,t,a,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,a,r,"latitudinal",s),this._halfBlur(o,e,a,a,r,"longitudinal",s)}_halfBlur(e,t,a,r,s,o,n){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ee(this._lodPlanes[r],c),d=c.uniforms,f=this._sizeLods[a]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*hr-1),_=s/g,m=isFinite(s)?1+Math.floor(h*_):hr;m>hr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${hr}`);const p=[];let y=0;for(let R=0;R<hr;++R){const L=R/_,E=Math.exp(-L*L/2);p.push(E),R===0?y+=E:R<m&&(y+=2*E)}for(let R=0;R<p.length;R++)p[R]=p[R]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",n&&(d.poleAxis.value=n);const{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-a;const M=this._sizeLods[r],U=3*M*(r>S-$r?r-S+$r:0),A=4*(this._cubeSize-M);jo(t,U,A,3*M,2*M),l.setRenderTarget(t),l.render(u,uc)}}function c1(i){const e=[],t=[],a=[];let r=i;const s=i-$r+1+Ou.length;for(let o=0;o<s;o++){const n=Math.pow(2,r);t.push(n);let l=1/n;o>i-$r?l=Ou[o-i+$r-1]:o===0&&(l=0),a.push(l);const c=1/(n-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,y=new Float32Array(_*g*f),S=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let A=0;A<f;A++){const R=A%3*2/3-1,L=A>2?0:-1,E=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];y.set(E,_*g*A),S.set(d,m*g*A);const b=[A,A,A,A,A,A];M.set(b,p*g*A)}const U=new At;U.setAttribute("position",new Vt(y,_)),U.setAttribute("uv",new Vt(S,m)),U.setAttribute("faceIndex",new Vt(M,p)),e.push(U),r>$r&&r--}return{lodPlanes:e,sizeLods:t,sigmas:a}}function ku(i,e,t){const a=new ir(i,e,t);return a.texture.mapping=_o,a.texture.name="PMREM.cubeUv",a.scissorTest=!0,a}function jo(i,e,t,a,r){i.viewport.set(e,t,a,r),i.scissor.set(e,t,a,r)}function h1(i,e,t){const a=new Float32Array(hr),r=new I(0,1,0);return new Bt({name:"SphericalGaussianBlur",defines:{n:hr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:a},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:gc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ua,depthTest:!1,depthWrite:!1})}function Fu(){return new Bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ua,depthTest:!1,depthWrite:!1})}function Hu(){return new Bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ua,depthTest:!1,depthWrite:!1})}function gc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function u1(i){let e=new WeakMap,t=null;function a(n){if(n&&n.isTexture){const l=n.mapping,c=l===rl||l===sl,h=l===Ar||l===Cr;if(c||h){let u=e.get(n);const d=u!==void 0?u.texture.pmremVersion:0;if(n.isRenderTargetTexture&&n.pmremVersion!==d)return t===null&&(t=new Bu(i)),u=c?t.fromEquirectangular(n,u):t.fromCubemap(n,u),u.texture.pmremVersion=n.pmremVersion,e.set(n,u),u.texture;if(u!==void 0)return u.texture;{const f=n.image;return c&&f&&f.height>0||h&&f&&r(f)?(t===null&&(t=new Bu(i)),u=c?t.fromEquirectangular(n):t.fromCubemap(n),u.texture.pmremVersion=n.pmremVersion,e.set(n,u),n.addEventListener("dispose",s),u.texture):null}}}return n}function r(n){let l=0;const c=6;for(let h=0;h<c;h++)n[h]!==void 0&&l++;return l===c}function s(n){const l=n.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:a,dispose:o}}function d1(i){const e={};function t(a){if(e[a]!==void 0)return e[a];let r;switch(a){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(a)}return e[a]=r,r}return{has:function(a){return t(a)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(a){const r=t(a);return r===null&&Ts("THREE.WebGLRenderer: "+a+" extension not supported."),r}}}function f1(i,e,t,a){const r={},s=new WeakMap;function o(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);for(const g in d.morphAttributes){const _=d.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)e.remove(_[m])}d.removeEventListener("dispose",o),delete r[d.id];const f=s.get(d);f&&(e.remove(f),s.delete(d)),a.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function n(u,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)e.update(d[g],i.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const _=f[g];for(let m=0,p=_.length;m<p;m++)e.update(_[m],i.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const y=f.array;_=f.version;for(let S=0,M=y.length;S<M;S+=3){const U=y[S+0],A=y[S+1],R=y[S+2];d.push(U,A,A,R,R,U)}}else if(g!==void 0){const y=g.array;_=g.version;for(let S=0,M=y.length/3-1;S<M;S+=3){const U=S+0,A=S+1,R=S+2;d.push(U,A,A,R,R,U)}}else return;const m=new(ru(d)?bu:wu)(d,1);m.version=_;const p=s.get(u);p&&e.remove(p),s.set(u,m)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:n,update:l,getWireframeAttribute:h}}function p1(i,e,t){let a;function r(d){a=d}let s,o;function n(d){s=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(a,f,s,d*o),t.update(f,a,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(a,f,s,d*o,g),t.update(f,a,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,f,0,s,d,0,g);let _=0;for(let m=0;m<g;m++)_+=f[m];t.update(_,a,1)}function u(d,f,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(a,f,0,s,d,0,_,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*_[y];t.update(p,a,1)}}this.setMode=r,this.setIndex=n,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function m1(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function a(s,o,n){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=n*(s/3);break;case i.LINES:t.lines+=n*(s/2);break;case i.LINE_STRIP:t.lines+=n*(s-1);break;case i.LINE_LOOP:t.lines+=n*s;break;case i.POINTS:t.points+=n*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:a}}function g1(i,e,t){const a=new WeakMap,r=new Et;function s(o,n,l){const c=o.morphTargetInfluences,h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,u=h!==void 0?h.length:0;let d=a.get(n);if(d===void 0||d.count!==u){let f=function(){L.dispose(),a.delete(n),n.removeEventListener("dispose",f)};d!==void 0&&d.texture.dispose();const g=n.morphAttributes.position!==void 0,_=n.morphAttributes.normal!==void 0,m=n.morphAttributes.color!==void 0,p=n.morphAttributes.position||[],y=n.morphAttributes.normal||[],S=n.morphAttributes.color||[];let M=0;g===!0&&(M=1),_===!0&&(M=2),m===!0&&(M=3);let U=n.attributes.position.count*M,A=1;U>e.maxTextureSize&&(A=Math.ceil(U/e.maxTextureSize),U=e.maxTextureSize);const R=new Float32Array(U*A*4*u),L=new du(R,U,A,u);L.type=ea,L.needsUpdate=!0;const E=M*4;for(let b=0;b<u;b++){const D=p[b],G=y[b],W=S[b],Z=U*A*4*b;for(let re=0;re<D.count;re++){const Q=re*E;g===!0&&(r.fromBufferAttribute(D,re),R[Z+Q+0]=r.x,R[Z+Q+1]=r.y,R[Z+Q+2]=r.z,R[Z+Q+3]=0),_===!0&&(r.fromBufferAttribute(G,re),R[Z+Q+4]=r.x,R[Z+Q+5]=r.y,R[Z+Q+6]=r.z,R[Z+Q+7]=0),m===!0&&(r.fromBufferAttribute(W,re),R[Z+Q+8]=r.x,R[Z+Q+9]=r.y,R[Z+Q+10]=r.z,R[Z+Q+11]=W.itemSize===4?r.w:1)}}d={count:u,texture:L,size:new he(U,A)},a.set(n,d),n.addEventListener("dispose",f)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const g=n.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function v1(i,e,t,a){let r=new WeakMap;function s(l){const c=a.render.frame,h=l.geometry,u=e.get(l,h);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",n)===!1&&l.addEventListener("dispose",n),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return u}function o(){r=new WeakMap}function n(l){const c=l.target;c.removeEventListener("dispose",n),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}class Gu extends si{constructor(e,t,a,r,s,o,n,l,c,h=Pr){if(h!==Pr&&h!==Ir)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");a===void 0&&h===Pr&&(a=er),a===void 0&&h===Ir&&(a=Rr),super(null,r,s,o,n,l,h,a,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=n!==void 0?n:Ai,this.minFilter=l!==void 0?l:Ai,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Vu=new si,Wu=new Gu(1,1),Xu=new du,ju=new a0,qu=new Lu,Yu=[],$u=[],Zu=new Float32Array(16),Ju=new Float32Array(9),Ku=new Float32Array(4);function Jr(i,e,t){const a=i[0];if(a<=0||a>0)return i;const r=e*t;let s=Yu[r];if(s===void 0&&(s=new Float32Array(r),Yu[r]=s),e!==0){a.toArray(s,0);for(let o=1,n=0;o!==e;++o)n+=t,i[o].toArray(s,n)}return s}function Zt(i,e){if(i.length!==e.length)return!1;for(let t=0,a=i.length;t<a;t++)if(i[t]!==e[t])return!1;return!0}function Jt(i,e){for(let t=0,a=e.length;t<a;t++)i[t]=e[t]}function qo(i,e){let t=$u[e];t===void 0&&(t=new Int32Array(e),$u[e]=t);for(let a=0;a!==e;++a)t[a]=i.allocateTextureUnit();return t}function _1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function x1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2fv(this.addr,e),Jt(t,e)}}function y1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;i.uniform3fv(this.addr,e),Jt(t,e)}}function M1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4fv(this.addr,e),Jt(t,e)}}function S1(i,e){const t=this.cache,a=e.elements;if(a===void 0){if(Zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,a))return;Ku.set(a),i.uniformMatrix2fv(this.addr,!1,Ku),Jt(t,a)}}function w1(i,e){const t=this.cache,a=e.elements;if(a===void 0){if(Zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,a))return;Ju.set(a),i.uniformMatrix3fv(this.addr,!1,Ju),Jt(t,a)}}function b1(i,e){const t=this.cache,a=e.elements;if(a===void 0){if(Zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,a))return;Zu.set(a),i.uniformMatrix4fv(this.addr,!1,Zu),Jt(t,a)}}function E1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function T1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2iv(this.addr,e),Jt(t,e)}}function A1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3iv(this.addr,e),Jt(t,e)}}function C1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4iv(this.addr,e),Jt(t,e)}}function R1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function P1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2uiv(this.addr,e),Jt(t,e)}}function I1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3uiv(this.addr,e),Jt(t,e)}}function L1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4uiv(this.addr,e),Jt(t,e)}}function U1(i,e,t){const a=this.cache,r=t.allocateTextureUnit();a[0]!==r&&(i.uniform1i(this.addr,r),a[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Wu.compareFunction=tu,s=Wu):s=Vu,t.setTexture2D(e||s,r)}function D1(i,e,t){const a=this.cache,r=t.allocateTextureUnit();a[0]!==r&&(i.uniform1i(this.addr,r),a[0]=r),t.setTexture3D(e||ju,r)}function O1(i,e,t){const a=this.cache,r=t.allocateTextureUnit();a[0]!==r&&(i.uniform1i(this.addr,r),a[0]=r),t.setTextureCube(e||qu,r)}function N1(i,e,t){const a=this.cache,r=t.allocateTextureUnit();a[0]!==r&&(i.uniform1i(this.addr,r),a[0]=r),t.setTexture2DArray(e||Xu,r)}function z1(i){switch(i){case 5126:return _1;case 35664:return x1;case 35665:return y1;case 35666:return M1;case 35674:return S1;case 35675:return w1;case 35676:return b1;case 5124:case 35670:return E1;case 35667:case 35671:return T1;case 35668:case 35672:return A1;case 35669:case 35673:return C1;case 5125:return R1;case 36294:return P1;case 36295:return I1;case 36296:return L1;case 35678:case 36198:case 36298:case 36306:case 35682:return U1;case 35679:case 36299:case 36307:return D1;case 35680:case 36300:case 36308:case 36293:return O1;case 36289:case 36303:case 36311:case 36292:return N1}}function B1(i,e){i.uniform1fv(this.addr,e)}function k1(i,e){const t=Jr(e,this.size,2);i.uniform2fv(this.addr,t)}function F1(i,e){const t=Jr(e,this.size,3);i.uniform3fv(this.addr,t)}function H1(i,e){const t=Jr(e,this.size,4);i.uniform4fv(this.addr,t)}function G1(i,e){const t=Jr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function V1(i,e){const t=Jr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function W1(i,e){const t=Jr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function X1(i,e){i.uniform1iv(this.addr,e)}function j1(i,e){i.uniform2iv(this.addr,e)}function q1(i,e){i.uniform3iv(this.addr,e)}function Y1(i,e){i.uniform4iv(this.addr,e)}function $1(i,e){i.uniform1uiv(this.addr,e)}function Z1(i,e){i.uniform2uiv(this.addr,e)}function J1(i,e){i.uniform3uiv(this.addr,e)}function K1(i,e){i.uniform4uiv(this.addr,e)}function Q1(i,e,t){const a=this.cache,r=e.length,s=qo(t,r);Zt(a,s)||(i.uniform1iv(this.addr,s),Jt(a,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Vu,s[o])}function ev(i,e,t){const a=this.cache,r=e.length,s=qo(t,r);Zt(a,s)||(i.uniform1iv(this.addr,s),Jt(a,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||ju,s[o])}function tv(i,e,t){const a=this.cache,r=e.length,s=qo(t,r);Zt(a,s)||(i.uniform1iv(this.addr,s),Jt(a,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||qu,s[o])}function iv(i,e,t){const a=this.cache,r=e.length,s=qo(t,r);Zt(a,s)||(i.uniform1iv(this.addr,s),Jt(a,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Xu,s[o])}function av(i){switch(i){case 5126:return B1;case 35664:return k1;case 35665:return F1;case 35666:return H1;case 35674:return G1;case 35675:return V1;case 35676:return W1;case 5124:case 35670:return X1;case 35667:case 35671:return j1;case 35668:case 35672:return q1;case 35669:case 35673:return Y1;case 5125:return $1;case 36294:return Z1;case 36295:return J1;case 36296:return K1;case 35678:case 36198:case 36298:case 36306:case 35682:return Q1;case 35679:case 36299:case 36307:return ev;case 35680:case 36300:case 36308:case 36293:return tv;case 36289:case 36303:case 36311:case 36292:return iv}}class rv{constructor(e,t,a){this.id=e,this.addr=a,this.cache=[],this.type=t.type,this.setValue=z1(t.type)}}class sv{constructor(e,t,a){this.id=e,this.addr=a,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=av(t.type)}}class ov{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,a){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const n=r[s];n.setValue(e,t[n.id],a)}}}const vc=/(\w+)(\])?(\[|\.)?/g;function Qu(i,e){i.seq.push(e),i.map[e.id]=e}function nv(i,e,t){const a=i.name,r=a.length;for(vc.lastIndex=0;;){const s=vc.exec(a),o=vc.lastIndex;let n=s[1];const l=s[2]==="]",c=s[3];if(l&&(n=n|0),c===void 0||c==="["&&o+2===r){Qu(t,c===void 0?new rv(n,i,e):new sv(n,i,e));break}else{let h=t.map[n];h===void 0&&(h=new ov(n),Qu(t,h)),t=h}}}class Yo{constructor(e,t){this.seq=[],this.map={};const a=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<a;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);nv(s,o,this)}}setValue(e,t,a,r){const s=this.map[t];s!==void 0&&s.setValue(e,a,r)}setOptional(e,t,a){const r=t[a];r!==void 0&&this.setValue(e,a,r)}static upload(e,t,a,r){for(let s=0,o=t.length;s!==o;++s){const n=t[s],l=a[n.id];l.needsUpdate!==!1&&n.setValue(e,l.value,r)}}static seqWithValue(e,t){const a=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&a.push(o)}return a}}function ed(i,e,t){const a=i.createShader(e);return i.shaderSource(a,t),i.compileShader(a),a}const lv=37297;let cv=0;function hv(i,e){const t=i.split(`
`),a=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const n=o+1;a.push(`${n===e?">":" "} ${n}: ${t[o]}`)}return a.join(`
`)}const td=new ot;function uv(i){pt._getMatrix(td,pt.workingColorSpace,i);const e=`mat3( ${td.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case Eo:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function id(i,e,t){const a=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(a&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+hv(i.getShaderSource(e),o)}else return r}function dv(i,e){const t=uv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function fv(i,e){let t;switch(e){case mp:t="Linear";break;case gp:t="Reinhard";break;case vp:t="Cineon";break;case _p:t="ACESFilmic";break;case yp:t="AgX";break;case Mp:t="Neutral";break;case xp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const $o=new I;function pv(){pt.getLuminanceCoefficients($o);const i=$o.x.toFixed(4),e=$o.y.toFixed(4),t=$o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Is).join(`
`)}function gv(i){const e=[];for(const t in i){const a=i[t];a!==!1&&e.push("#define "+t+" "+a)}return e.join(`
`)}function vv(i,e){const t={},a=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<a;r++){const s=i.getActiveAttrib(e,r),o=s.name;let n=1;s.type===i.FLOAT_MAT2&&(n=2),s.type===i.FLOAT_MAT3&&(n=3),s.type===i.FLOAT_MAT4&&(n=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:n}}return t}function Is(i){return i!==""}function ad(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function rd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const _v=/^[ \t]*#include +<([\w\d./]+)>/gm;function _c(i){return i.replace(_v,yv)}const xv=new Map;function yv(i,e){let t=nt[e];if(t===void 0){const a=xv.get(e);if(a!==void 0)t=nt[a],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,a);else throw new Error("Can not resolve #include <"+e+">")}return _c(t)}const Mv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sd(i){return i.replace(Mv,Sv)}function Sv(i,e,t,a){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=a.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function od(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function wv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===kh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Yf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ca&&(e="SHADOWMAP_TYPE_VSM"),e}function bv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ar:case Cr:e="ENVMAP_TYPE_CUBE";break;case _o:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ev(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Cr:e="ENVMAP_MODE_REFRACTION";break}return e}function Tv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Gh:e="ENVMAP_BLENDING_MULTIPLY";break;case fp:e="ENVMAP_BLENDING_MIX";break;case pp:e="ENVMAP_BLENDING_ADD";break}return e}function Av(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,a=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:a,maxMip:t}}function Cv(i,e,t,a){const r=i.getContext(),s=t.defines;let o=t.vertexShader,n=t.fragmentShader;const l=wv(t),c=bv(t),h=Ev(t),u=Tv(t),d=Av(t),f=mv(t),g=gv(s),_=r.createProgram();let m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Is).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Is).join(`
`),p.length>0&&(p+=`
`)):(m=[od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Is).join(`
`),p=[od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Da?"#define TONE_MAPPING":"",t.toneMapping!==Da?nt.tonemapping_pars_fragment:"",t.toneMapping!==Da?fv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,dv("linearToOutputTexel",t.outputColorSpace),pv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Is).join(`
`)),o=_c(o),o=ad(o,t),o=rd(o,t),n=_c(n),n=ad(n,t),n=rd(n,t),o=sd(o),n=sd(n),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=y+m+o,M=y+p+n,U=ed(r,r.VERTEX_SHADER,S),A=ed(r,r.FRAGMENT_SHADER,M);r.attachShader(_,U),r.attachShader(_,A),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function R(D){if(i.debug.checkShaderErrors){const G=r.getProgramInfoLog(_).trim(),W=r.getShaderInfoLog(U).trim(),Z=r.getShaderInfoLog(A).trim();let re=!0,Q=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(re=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,U,A);else{const ue=id(r,U,"vertex"),J=id(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+G+`
`+ue+`
`+J)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(W===""||Z==="")&&(Q=!1);Q&&(D.diagnostics={runnable:re,programLog:G,vertexShader:{log:W,prefix:m},fragmentShader:{log:Z,prefix:p}})}r.deleteShader(U),r.deleteShader(A),L=new Yo(r,_),E=vv(r,_)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(_,lv)),b},this.destroy=function(){a.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=cv++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=U,this.fragmentShader=A,this}let Rv=0;class Pv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,a=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(a),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const a of t)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let a=t.get(e);return a===void 0&&(a=new Set,t.set(e,a)),a}_getShaderStage(e){const t=this.shaderCache;let a=t.get(e);return a===void 0&&(a=new Iv(e),t.set(e,a)),a}}class Iv{constructor(e){this.id=Rv++,this.code=e,this.usedTimes=0}}function Lv(i,e,t,a,r,s,o){const n=new Jl,l=new Pv,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures;let f=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,b,D,G,W){const Z=G.fog,re=W.geometry,Q=E.isMeshStandardMaterial?G.environment:null,ue=(E.isMeshStandardMaterial?t:e).get(E.envMap||Q),J=ue&&ue.mapping===_o?ue.image.height:null,_e=g[E.type];E.precision!==null&&(f=r.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));const Ce=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,je=Ce!==void 0?Ce.length:0;let et=0;re.morphAttributes.position!==void 0&&(et=1),re.morphAttributes.normal!==void 0&&(et=2),re.morphAttributes.color!==void 0&&(et=3);let dt,ie,ve,Ie;if(_e){const Mt=ia[_e];dt=Mt.vertexShader,ie=Mt.fragmentShader}else dt=E.vertexShader,ie=E.fragmentShader,l.update(E),ve=l.getVertexShaderID(E),Ie=l.getFragmentShaderID(E);const Se=i.getRenderTarget(),qe=i.state.buffers.depth.getReversed(),Ve=W.isInstancedMesh===!0,Je=W.isBatchedMesh===!0,le=!!E.map,ne=!!E.matcap,ge=!!ue,O=!!E.aoMap,Ee=!!E.lightMap,Ue=!!E.bumpMap,De=!!E.normalMap,Te=!!E.displacementMap,Qe=!!E.emissiveMap,Pe=!!E.metalnessMap,C=!!E.roughnessMap,w=E.anisotropy>0,V=E.clearcoat>0,ae=E.dispersion>0,oe=E.iridescence>0,te=E.sheen>0,Ne=E.transmission>0,P=w&&!!E.anisotropyMap,B=V&&!!E.clearcoatMap,X=V&&!!E.clearcoatNormalMap,k=V&&!!E.clearcoatRoughnessMap,K=oe&&!!E.iridescenceMap,ce=oe&&!!E.iridescenceThicknessMap,Ae=te&&!!E.sheenColorMap,xe=te&&!!E.sheenRoughnessMap,Ye=!!E.specularMap,We=!!E.specularColorMap,ft=!!E.specularIntensityMap,z=Ne&&!!E.transmissionMap,Me=Ne&&!!E.thicknessMap,Y=!!E.gradientMap,se=!!E.alphaMap,Re=E.alphaTest>0,we=!!E.alphaHash,ct=!!E.extensions;let zt=Da;E.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&(zt=i.toneMapping);const oi={shaderID:_e,shaderType:E.type,shaderName:E.name,vertexShader:dt,fragmentShader:ie,defines:E.defines,customVertexShaderID:ve,customFragmentShaderID:Ie,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:Je,batchingColor:Je&&W._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&W.instanceColor!==null,instancingMorph:Ve&&W.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Se===null?i.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:Lr,alphaToCoverage:!!E.alphaToCoverage,map:le,matcap:ne,envMap:ge,envMapMode:ge&&ue.mapping,envMapCubeUVHeight:J,aoMap:O,lightMap:Ee,bumpMap:Ue,normalMap:De,displacementMap:d&&Te,emissiveMap:Qe,normalMapObjectSpace:De&&E.normalMapType===Ep,normalMapTangentSpace:De&&E.normalMapType===Qh,metalnessMap:Pe,roughnessMap:C,anisotropy:w,anisotropyMap:P,clearcoat:V,clearcoatMap:B,clearcoatNormalMap:X,clearcoatRoughnessMap:k,dispersion:ae,iridescence:oe,iridescenceMap:K,iridescenceThicknessMap:ce,sheen:te,sheenColorMap:Ae,sheenRoughnessMap:xe,specularMap:Ye,specularColorMap:We,specularIntensityMap:ft,transmission:Ne,transmissionMap:z,thicknessMap:Me,gradientMap:Y,opaque:E.transparent===!1&&E.blending===Hi&&E.alphaToCoverage===!1,alphaMap:se,alphaTest:Re,alphaHash:we,combine:E.combine,mapUv:le&&_(E.map.channel),aoMapUv:O&&_(E.aoMap.channel),lightMapUv:Ee&&_(E.lightMap.channel),bumpMapUv:Ue&&_(E.bumpMap.channel),normalMapUv:De&&_(E.normalMap.channel),displacementMapUv:Te&&_(E.displacementMap.channel),emissiveMapUv:Qe&&_(E.emissiveMap.channel),metalnessMapUv:Pe&&_(E.metalnessMap.channel),roughnessMapUv:C&&_(E.roughnessMap.channel),anisotropyMapUv:P&&_(E.anisotropyMap.channel),clearcoatMapUv:B&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:X&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:K&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:xe&&_(E.sheenRoughnessMap.channel),specularMapUv:Ye&&_(E.specularMap.channel),specularColorMapUv:We&&_(E.specularColorMap.channel),specularIntensityMapUv:ft&&_(E.specularIntensityMap.channel),transmissionMapUv:z&&_(E.transmissionMap.channel),thicknessMapUv:Me&&_(E.thicknessMap.channel),alphaMapUv:se&&_(E.alphaMap.channel),vertexTangents:!!re.attributes.tangent&&(De||w),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!re.attributes.uv&&(le||se),fog:!!Z,useFog:E.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:qe,skinning:W.isSkinnedMesh===!0,morphTargets:re.morphAttributes.position!==void 0,morphNormals:re.morphAttributes.normal!==void 0,morphColors:re.morphAttributes.color!==void 0,morphTargetsCount:je,morphTextureStride:et,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:zt,decodeVideoTexture:le&&E.map.isVideoTexture===!0&&pt.getTransfer(E.map.colorSpace)===bt,decodeVideoTextureEmissive:Qe&&E.emissiveMap.isVideoTexture===!0&&pt.getTransfer(E.emissiveMap.colorSpace)===bt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===_t,flipSided:E.side===di,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:ct&&E.extensions.clipCullDistance===!0&&a.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&E.extensions.multiDraw===!0||Je)&&a.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:a.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return oi.vertexUv1s=c.has(1),oi.vertexUv2s=c.has(2),oi.vertexUv3s=c.has(3),c.clear(),oi}function p(E){const b=[];if(E.shaderID?b.push(E.shaderID):(b.push(E.customVertexShaderID),b.push(E.customFragmentShaderID)),E.defines!==void 0)for(const D in E.defines)b.push(D),b.push(E.defines[D]);return E.isRawShaderMaterial===!1&&(y(b,E),S(b,E),b.push(i.outputColorSpace)),b.push(E.customProgramCacheKey),b.join()}function y(E,b){E.push(b.precision),E.push(b.outputColorSpace),E.push(b.envMapMode),E.push(b.envMapCubeUVHeight),E.push(b.mapUv),E.push(b.alphaMapUv),E.push(b.lightMapUv),E.push(b.aoMapUv),E.push(b.bumpMapUv),E.push(b.normalMapUv),E.push(b.displacementMapUv),E.push(b.emissiveMapUv),E.push(b.metalnessMapUv),E.push(b.roughnessMapUv),E.push(b.anisotropyMapUv),E.push(b.clearcoatMapUv),E.push(b.clearcoatNormalMapUv),E.push(b.clearcoatRoughnessMapUv),E.push(b.iridescenceMapUv),E.push(b.iridescenceThicknessMapUv),E.push(b.sheenColorMapUv),E.push(b.sheenRoughnessMapUv),E.push(b.specularMapUv),E.push(b.specularColorMapUv),E.push(b.specularIntensityMapUv),E.push(b.transmissionMapUv),E.push(b.thicknessMapUv),E.push(b.combine),E.push(b.fogExp2),E.push(b.sizeAttenuation),E.push(b.morphTargetsCount),E.push(b.morphAttributeCount),E.push(b.numDirLights),E.push(b.numPointLights),E.push(b.numSpotLights),E.push(b.numSpotLightMaps),E.push(b.numHemiLights),E.push(b.numRectAreaLights),E.push(b.numDirLightShadows),E.push(b.numPointLightShadows),E.push(b.numSpotLightShadows),E.push(b.numSpotLightShadowsWithMaps),E.push(b.numLightProbes),E.push(b.shadowMapType),E.push(b.toneMapping),E.push(b.numClippingPlanes),E.push(b.numClipIntersection),E.push(b.depthPacking)}function S(E,b){n.disableAll(),b.supportsVertexTextures&&n.enable(0),b.instancing&&n.enable(1),b.instancingColor&&n.enable(2),b.instancingMorph&&n.enable(3),b.matcap&&n.enable(4),b.envMap&&n.enable(5),b.normalMapObjectSpace&&n.enable(6),b.normalMapTangentSpace&&n.enable(7),b.clearcoat&&n.enable(8),b.iridescence&&n.enable(9),b.alphaTest&&n.enable(10),b.vertexColors&&n.enable(11),b.vertexAlphas&&n.enable(12),b.vertexUv1s&&n.enable(13),b.vertexUv2s&&n.enable(14),b.vertexUv3s&&n.enable(15),b.vertexTangents&&n.enable(16),b.anisotropy&&n.enable(17),b.alphaHash&&n.enable(18),b.batching&&n.enable(19),b.dispersion&&n.enable(20),b.batchingColor&&n.enable(21),E.push(n.mask),n.disableAll(),b.fog&&n.enable(0),b.useFog&&n.enable(1),b.flatShading&&n.enable(2),b.logarithmicDepthBuffer&&n.enable(3),b.reverseDepthBuffer&&n.enable(4),b.skinning&&n.enable(5),b.morphTargets&&n.enable(6),b.morphNormals&&n.enable(7),b.morphColors&&n.enable(8),b.premultipliedAlpha&&n.enable(9),b.shadowMapEnabled&&n.enable(10),b.doubleSided&&n.enable(11),b.flipSided&&n.enable(12),b.useDepthPacking&&n.enable(13),b.dithering&&n.enable(14),b.transmission&&n.enable(15),b.sheen&&n.enable(16),b.opaque&&n.enable(17),b.pointsUvs&&n.enable(18),b.decodeVideoTexture&&n.enable(19),b.decodeVideoTextureEmissive&&n.enable(20),b.alphaToCoverage&&n.enable(21),E.push(n.mask)}function M(E){const b=g[E.type];let D;if(b){const G=ia[b];D=m0.clone(G.uniforms)}else D=E.uniforms;return D}function U(E,b){let D;for(let G=0,W=h.length;G<W;G++){const Z=h[G];if(Z.cacheKey===b){D=Z,++D.usedTimes;break}}return D===void 0&&(D=new Cv(i,b,E,s),h.push(D)),D}function A(E){if(--E.usedTimes===0){const b=h.indexOf(E);h[b]=h[h.length-1],h.pop(),E.destroy()}}function R(E){l.remove(E)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:U,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:L}}function Uv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let n=i.get(o);return n===void 0&&(n={},i.set(o,n)),n}function a(o){i.delete(o)}function r(o,n,l){i.get(o)[n]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:a,update:r,dispose:s}}function Dv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function nd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ld(){const i=[];let e=0;const t=[],a=[],r=[];function s(){e=0,t.length=0,a.length=0,r.length=0}function o(u,d,f,g,_,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function n(u,d,f,g,_,m){const p=o(u,d,f,g,_,m);f.transmission>0?a.push(p):f.transparent===!0?r.push(p):t.push(p)}function l(u,d,f,g,_,m){const p=o(u,d,f,g,_,m);f.transmission>0?a.unshift(p):f.transparent===!0?r.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||Dv),a.length>1&&a.sort(d||nd),r.length>1&&r.sort(d||nd)}function h(){for(let u=e,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:a,transparent:r,init:s,push:n,unshift:l,finish:h,sort:c}}function Ov(){let i=new WeakMap;function e(a,r){const s=i.get(a);let o;return s===void 0?(o=new ld,i.set(a,[o])):r>=s.length?(o=new ld,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Nv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Le};break;case"SpotLight":t={position:new I,direction:new I,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function zv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Bv=0;function kv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Fv(i){const e=new Nv,t=zv(),a={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)a.probe.push(new I);const r=new I,s=new lt,o=new lt;function n(c){let h=0,u=0,d=0;for(let E=0;E<9;E++)a.probe[E].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,y=0,S=0,M=0,U=0,A=0,R=0;c.sort(kv);for(let E=0,b=c.length;E<b;E++){const D=c[E],G=D.color,W=D.intensity,Z=D.distance,re=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=G.r*W,u+=G.g*W,d+=G.b*W;else if(D.isLightProbe){for(let Q=0;Q<9;Q++)a.probe[Q].addScaledVector(D.sh.coefficients[Q],W);R++}else if(D.isDirectionalLight){const Q=e.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const ue=D.shadow,J=t.get(D);J.shadowIntensity=ue.intensity,J.shadowBias=ue.bias,J.shadowNormalBias=ue.normalBias,J.shadowRadius=ue.radius,J.shadowMapSize=ue.mapSize,a.directionalShadow[f]=J,a.directionalShadowMap[f]=re,a.directionalShadowMatrix[f]=D.shadow.matrix,y++}a.directional[f]=Q,f++}else if(D.isSpotLight){const Q=e.get(D);Q.position.setFromMatrixPosition(D.matrixWorld),Q.color.copy(G).multiplyScalar(W),Q.distance=Z,Q.coneCos=Math.cos(D.angle),Q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Q.decay=D.decay,a.spot[_]=Q;const ue=D.shadow;if(D.map&&(a.spotLightMap[U]=D.map,U++,ue.updateMatrices(D),D.castShadow&&A++),a.spotLightMatrix[_]=ue.matrix,D.castShadow){const J=t.get(D);J.shadowIntensity=ue.intensity,J.shadowBias=ue.bias,J.shadowNormalBias=ue.normalBias,J.shadowRadius=ue.radius,J.shadowMapSize=ue.mapSize,a.spotShadow[_]=J,a.spotShadowMap[_]=re,M++}_++}else if(D.isRectAreaLight){const Q=e.get(D);Q.color.copy(G).multiplyScalar(W),Q.halfWidth.set(D.width*.5,0,0),Q.halfHeight.set(0,D.height*.5,0),a.rectArea[m]=Q,m++}else if(D.isPointLight){const Q=e.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),Q.distance=D.distance,Q.decay=D.decay,D.castShadow){const ue=D.shadow,J=t.get(D);J.shadowIntensity=ue.intensity,J.shadowBias=ue.bias,J.shadowNormalBias=ue.normalBias,J.shadowRadius=ue.radius,J.shadowMapSize=ue.mapSize,J.shadowCameraNear=ue.camera.near,J.shadowCameraFar=ue.camera.far,a.pointShadow[g]=J,a.pointShadowMap[g]=re,a.pointShadowMatrix[g]=D.shadow.matrix,S++}a.point[g]=Q,g++}else if(D.isHemisphereLight){const Q=e.get(D);Q.skyColor.copy(D.color).multiplyScalar(W),Q.groundColor.copy(D.groundColor).multiplyScalar(W),a.hemi[p]=Q,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=be.LTC_FLOAT_1,a.rectAreaLTC2=be.LTC_FLOAT_2):(a.rectAreaLTC1=be.LTC_HALF_1,a.rectAreaLTC2=be.LTC_HALF_2)),a.ambient[0]=h,a.ambient[1]=u,a.ambient[2]=d;const L=a.hash;(L.directionalLength!==f||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==y||L.numPointShadows!==S||L.numSpotShadows!==M||L.numSpotMaps!==U||L.numLightProbes!==R)&&(a.directional.length=f,a.spot.length=_,a.rectArea.length=m,a.point.length=g,a.hemi.length=p,a.directionalShadow.length=y,a.directionalShadowMap.length=y,a.pointShadow.length=S,a.pointShadowMap.length=S,a.spotShadow.length=M,a.spotShadowMap.length=M,a.directionalShadowMatrix.length=y,a.pointShadowMatrix.length=S,a.spotLightMatrix.length=M+U-A,a.spotLightMap.length=U,a.numSpotLightShadowsWithMaps=A,a.numLightProbes=R,L.directionalLength=f,L.pointLength=g,L.spotLength=_,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=y,L.numPointShadows=S,L.numSpotShadows=M,L.numSpotMaps=U,L.numLightProbes=R,a.version=Bv++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const S=c[p];if(S.isDirectionalLight){const M=a.directional[u];M.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),u++}else if(S.isSpotLight){const M=a.spot[f];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),f++}else if(S.isRectAreaLight){const M=a.rectArea[g];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),o.identity(),s.copy(S.matrixWorld),s.premultiply(m),o.extractRotation(s),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){const M=a.point[d];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){const M=a.hemi[_];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:n,setupView:l,state:a}}function cd(i){const e=new Fv(i),t=[],a=[];function r(h){c.camera=h,t.length=0,a.length=0}function s(h){t.push(h)}function o(h){a.push(h)}function n(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:a,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:n,setupLightsView:l,pushLight:s,pushShadow:o}}function Hv(i){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let n;return o===void 0?(n=new cd(i),e.set(r,[n])):s>=o.length?(n=new cd(i),o.push(n)):n=o[s],n}function a(){e=new WeakMap}return{get:t,dispose:a}}class Gv extends Fa{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=wp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Vv extends Fa{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Wv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function jv(i,e,t){let a=new hc;const r=new he,s=new he,o=new Et,n=new Gv({depthPacking:bp}),l=new Vv,c={},h=t.maxTextureSize,u={[La]:di,[di]:La,[_t]:_t},d=new Bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:Wv,fragmentShader:Xv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new At;g.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ee(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kh;let p=this.type;this.render=function(A,R,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const E=i.getRenderTarget(),b=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Ua),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const W=p!==ca&&this.type===ca,Z=p===ca&&this.type!==ca;for(let re=0,Q=A.length;re<Q;re++){const ue=A[re],J=ue.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",ue,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;r.copy(J.mapSize);const _e=J.getFrameExtents();if(r.multiply(_e),s.copy(J.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/_e.x),r.x=s.x*_e.x,J.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/_e.y),r.y=s.y*_e.y,J.mapSize.y=s.y)),J.map===null||W===!0||Z===!0){const je=this.type!==ca?{minFilter:Ai,magFilter:Ai}:{};J.map!==null&&J.map.dispose(),J.map=new ir(r.x,r.y,je),J.map.texture.name=ue.name+".shadowMap",J.camera.updateProjectionMatrix()}i.setRenderTarget(J.map),i.clear();const Ce=J.getViewportCount();for(let je=0;je<Ce;je++){const et=J.getViewport(je);o.set(s.x*et.x,s.y*et.y,s.x*et.z,s.y*et.w),G.viewport(o),J.updateMatrices(ue,je),a=J.getFrustum(),M(R,L,J.camera,ue,this.type)}J.isPointLightShadow!==!0&&this.type===ca&&y(J,L),J.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(E,b,D)};function y(A,R){const L=e.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ir(r.x,r.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,L,d,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,L,f,_,null)}function S(A,R,L,E){let b=null;const D=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)b=D;else if(b=L.isPointLight===!0?l:n,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const G=b.uuid,W=R.uuid;let Z=c[G];Z===void 0&&(Z={},c[G]=Z);let re=Z[W];re===void 0&&(re=b.clone(),Z[W]=re,R.addEventListener("dispose",U)),b=re}if(b.visible=R.visible,b.wireframe=R.wireframe,E===ca?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:u[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,L.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const G=i.properties.get(b);G.light=L}return b}function M(A,R,L,E,b){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===ca)&&(!A.frustumCulled||a.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);const G=e.update(A),W=A.material;if(Array.isArray(W)){const Z=G.groups;for(let re=0,Q=Z.length;re<Q;re++){const ue=Z[re],J=W[ue.materialIndex];if(J&&J.visible){const _e=S(A,J,E,b);A.onBeforeShadow(i,A,R,L,G,_e,ue),i.renderBufferDirect(L,null,G,_e,A,ue),A.onAfterShadow(i,A,R,L,G,_e,ue)}}}else if(W.visible){const Z=S(A,W,E,b);A.onBeforeShadow(i,A,R,L,G,Z,null),i.renderBufferDirect(L,null,G,Z,A,null),A.onAfterShadow(i,A,R,L,G,Z,null)}}const D=A.children;for(let G=0,W=D.length;G<W;G++)M(D[G],R,L,E,b)}function U(A){A.target.removeEventListener("dispose",U);for(const R in c){const L=c[R],E=A.target.uuid;E in L&&(L[E].dispose(),delete L[E])}}}const qv={[Jn]:Kn,[Qn]:il,[el]:al,[Tr]:tl,[Kn]:Jn,[il]:Qn,[al]:el,[tl]:Tr};function Yv(i,e){function t(){let z=!1;const Me=new Et;let Y=null;const se=new Et(0,0,0,0);return{setMask:function(Re){Y!==Re&&!z&&(i.colorMask(Re,Re,Re,Re),Y=Re)},setLocked:function(Re){z=Re},setClear:function(Re,we,ct,zt,oi){oi===!0&&(Re*=zt,we*=zt,ct*=zt),Me.set(Re,we,ct,zt),se.equals(Me)===!1&&(i.clearColor(Re,we,ct,zt),se.copy(Me))},reset:function(){z=!1,Y=null,se.set(-1,0,0,0)}}}function a(){let z=!1,Me=!1,Y=null,se=null,Re=null;return{setReversed:function(we){if(Me!==we){const ct=e.get("EXT_clip_control");Me?ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.ZERO_TO_ONE_EXT):ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.NEGATIVE_ONE_TO_ONE_EXT);const zt=Re;Re=null,this.setClear(zt)}Me=we},getReversed:function(){return Me},setTest:function(we){we?Se(i.DEPTH_TEST):qe(i.DEPTH_TEST)},setMask:function(we){Y!==we&&!z&&(i.depthMask(we),Y=we)},setFunc:function(we){if(Me&&(we=qv[we]),se!==we){switch(we){case Jn:i.depthFunc(i.NEVER);break;case Kn:i.depthFunc(i.ALWAYS);break;case Qn:i.depthFunc(i.LESS);break;case Tr:i.depthFunc(i.LEQUAL);break;case el:i.depthFunc(i.EQUAL);break;case tl:i.depthFunc(i.GEQUAL);break;case il:i.depthFunc(i.GREATER);break;case al:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}se=we}},setLocked:function(we){z=we},setClear:function(we){Re!==we&&(Me&&(we=1-we),i.clearDepth(we),Re=we)},reset:function(){z=!1,Y=null,se=null,Re=null,Me=!1}}}function r(){let z=!1,Me=null,Y=null,se=null,Re=null,we=null,ct=null,zt=null,oi=null;return{setTest:function(Mt){z||(Mt?Se(i.STENCIL_TEST):qe(i.STENCIL_TEST))},setMask:function(Mt){Me!==Mt&&!z&&(i.stencilMask(Mt),Me=Mt)},setFunc:function(Mt,ki,la){(Y!==Mt||se!==ki||Re!==la)&&(i.stencilFunc(Mt,ki,la),Y=Mt,se=ki,Re=la)},setOp:function(Mt,ki,la){(we!==Mt||ct!==ki||zt!==la)&&(i.stencilOp(Mt,ki,la),we=Mt,ct=ki,zt=la)},setLocked:function(Mt){z=Mt},setClear:function(Mt){oi!==Mt&&(i.clearStencil(Mt),oi=Mt)},reset:function(){z=!1,Me=null,Y=null,se=null,Re=null,we=null,ct=null,zt=null,oi=null}}}const s=new t,o=new a,n=new r,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,y=null,S=null,M=null,U=null,A=null,R=new Le(0,0,0),L=0,E=!1,b=null,D=null,G=null,W=null,Z=null;const re=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Q=!1,ue=0;const J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(J)[1]),Q=ue>=1):J.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),Q=ue>=2);let _e=null,Ce={};const je=i.getParameter(i.SCISSOR_BOX),et=i.getParameter(i.VIEWPORT),dt=new Et().fromArray(je),ie=new Et().fromArray(et);function ve(z,Me,Y,se){const Re=new Uint8Array(4),we=i.createTexture();i.bindTexture(z,we),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ct=0;ct<Y;ct++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(Me,0,i.RGBA,1,1,se,0,i.RGBA,i.UNSIGNED_BYTE,Re):i.texImage2D(Me+ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Re);return we}const Ie={};Ie[i.TEXTURE_2D]=ve(i.TEXTURE_2D,i.TEXTURE_2D,1),Ie[i.TEXTURE_CUBE_MAP]=ve(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[i.TEXTURE_2D_ARRAY]=ve(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ie[i.TEXTURE_3D]=ve(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),n.setClear(0),Se(i.DEPTH_TEST),o.setFunc(Tr),Ue(!1),De(Bh),Se(i.CULL_FACE),O(Ua);function Se(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function qe(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Ve(z,Me){return u[z]!==Me?(i.bindFramebuffer(z,Me),u[z]=Me,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Me),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Me),!0):!1}function Je(z,Me){let Y=f,se=!1;if(z){Y=d.get(Me),Y===void 0&&(Y=[],d.set(Me,Y));const Re=z.textures;if(Y.length!==Re.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let we=0,ct=Re.length;we<ct;we++)Y[we]=i.COLOR_ATTACHMENT0+we;Y.length=Re.length,se=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,se=!0);se&&i.drawBuffers(Y)}function le(z){return g!==z?(i.useProgram(z),g=z,!0):!1}const ne={[Ja]:i.FUNC_ADD,[Zf]:i.FUNC_SUBTRACT,[Jf]:i.FUNC_REVERSE_SUBTRACT};ne[Kf]=i.MIN,ne[Qf]=i.MAX;const ge={[ep]:i.ZERO,[tp]:i.ONE,[ip]:i.SRC_COLOR,[$n]:i.SRC_ALPHA,[lp]:i.SRC_ALPHA_SATURATE,[op]:i.DST_COLOR,[rp]:i.DST_ALPHA,[ap]:i.ONE_MINUS_SRC_COLOR,[Zn]:i.ONE_MINUS_SRC_ALPHA,[np]:i.ONE_MINUS_DST_COLOR,[sp]:i.ONE_MINUS_DST_ALPHA,[cp]:i.CONSTANT_COLOR,[hp]:i.ONE_MINUS_CONSTANT_COLOR,[up]:i.CONSTANT_ALPHA,[dp]:i.ONE_MINUS_CONSTANT_ALPHA};function O(z,Me,Y,se,Re,we,ct,zt,oi,Mt){if(z===Ua){_===!0&&(qe(i.BLEND),_=!1);return}if(_===!1&&(Se(i.BLEND),_=!0),z!==$f){if(z!==m||Mt!==E){if((p!==Ja||M!==Ja)&&(i.blendEquation(i.FUNC_ADD),p=Ja,M=Ja),Mt)switch(z){case Hi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Be:i.blendFunc(i.ONE,i.ONE);break;case Fh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Be:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Fh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}y=null,S=null,U=null,A=null,R.set(0,0,0),L=0,m=z,E=Mt}return}Re=Re||Me,we=we||Y,ct=ct||se,(Me!==p||Re!==M)&&(i.blendEquationSeparate(ne[Me],ne[Re]),p=Me,M=Re),(Y!==y||se!==S||we!==U||ct!==A)&&(i.blendFuncSeparate(ge[Y],ge[se],ge[we],ge[ct]),y=Y,S=se,U=we,A=ct),(zt.equals(R)===!1||oi!==L)&&(i.blendColor(zt.r,zt.g,zt.b,oi),R.copy(zt),L=oi),m=z,E=!1}function Ee(z,Me){z.side===_t?qe(i.CULL_FACE):Se(i.CULL_FACE);let Y=z.side===di;Me&&(Y=!Y),Ue(Y),z.blending===Hi&&z.transparent===!1?O(Ua):O(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);const se=z.stencilWrite;n.setTest(se),se&&(n.setMask(z.stencilWriteMask),n.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),n.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Qe(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Se(i.SAMPLE_ALPHA_TO_COVERAGE):qe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(z){b!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),b=z)}function De(z){z!==jf?(Se(i.CULL_FACE),z!==D&&(z===Bh?i.cullFace(i.BACK):z===qf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):qe(i.CULL_FACE),D=z}function Te(z){z!==G&&(Q&&i.lineWidth(z),G=z)}function Qe(z,Me,Y){z?(Se(i.POLYGON_OFFSET_FILL),(W!==Me||Z!==Y)&&(i.polygonOffset(Me,Y),W=Me,Z=Y)):qe(i.POLYGON_OFFSET_FILL)}function Pe(z){z?Se(i.SCISSOR_TEST):qe(i.SCISSOR_TEST)}function C(z){z===void 0&&(z=i.TEXTURE0+re-1),_e!==z&&(i.activeTexture(z),_e=z)}function w(z,Me,Y){Y===void 0&&(_e===null?Y=i.TEXTURE0+re-1:Y=_e);let se=Ce[Y];se===void 0&&(se={type:void 0,texture:void 0},Ce[Y]=se),(se.type!==z||se.texture!==Me)&&(_e!==Y&&(i.activeTexture(Y),_e=Y),i.bindTexture(z,Me||Ie[z]),se.type=z,se.texture=Me)}function V(){const z=Ce[_e];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ae(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function oe(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function te(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ne(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function P(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function B(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function X(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function k(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function K(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ce(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ae(z){dt.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),dt.copy(z))}function xe(z){ie.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),ie.copy(z))}function Ye(z,Me){let Y=c.get(Me);Y===void 0&&(Y=new WeakMap,c.set(Me,Y));let se=Y.get(z);se===void 0&&(se=i.getUniformBlockIndex(Me,z.name),Y.set(z,se))}function We(z,Me){const Y=c.get(Me).get(z);l.get(Me)!==Y&&(i.uniformBlockBinding(Me,Y,z.__bindingPointIndex),l.set(Me,Y))}function ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},_e=null,Ce={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,y=null,S=null,M=null,U=null,A=null,R=new Le(0,0,0),L=0,E=!1,b=null,D=null,G=null,W=null,Z=null,dt.set(0,0,i.canvas.width,i.canvas.height),ie.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),n.reset()}return{buffers:{color:s,depth:o,stencil:n},enable:Se,disable:qe,bindFramebuffer:Ve,drawBuffers:Je,useProgram:le,setBlending:O,setMaterial:Ee,setFlipSided:Ue,setCullFace:De,setLineWidth:Te,setPolygonOffset:Qe,setScissorTest:Pe,activeTexture:C,bindTexture:w,unbindTexture:V,compressedTexImage2D:ae,compressedTexImage3D:oe,texImage2D:K,texImage3D:ce,updateUBOMapping:Ye,uniformBlockBinding:We,texStorage2D:X,texStorage3D:k,texSubImage2D:te,texSubImage3D:Ne,compressedTexSubImage2D:P,compressedTexSubImage3D:B,scissor:Ae,viewport:xe,reset:ft}}function hd(i,e,t,a){const r=$v(a);switch(t){case qh:return i*e;case $h:return i*e;case Zh:return i*e*2;case ul:return i*e/r.components*r.byteLength;case dl:return i*e/r.components*r.byteLength;case Jh:return i*e*2/r.components*r.byteLength;case fl:return i*e*2/r.components*r.byteLength;case Yh:return i*e*3/r.components*r.byteLength;case Gi:return i*e*4/r.components*r.byteLength;case pl:return i*e*4/r.components*r.byteLength;case yo:case Mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case So:case wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gl:case _l:return Math.max(i,16)*Math.max(e,8)/4;case ml:case vl:return Math.max(i,8)*Math.max(e,8)/2;case xl:case yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case bl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case El:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Al:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Il:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Dl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ol:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case bo:case Nl:case zl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Kh:case Bl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case kl:case Fl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $v(i){switch(i){case ua:case Wh:return{byteLength:1,components:1};case xs:case Xh:case ys:return{byteLength:2,components:1};case cl:case hl:return{byteLength:2,components:4};case er:case ll:case ea:return{byteLength:4,components:1};case jh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Zv(i,e,t,a,r,s,o){const n=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,w){return f?new OffscreenCanvas(C,w):Es("canvas")}function _(C,w,V){let ae=1;const oe=Pe(C);if((oe.width>V||oe.height>V)&&(ae=V/Math.max(oe.width,oe.height)),ae<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const te=Math.floor(ae*oe.width),Ne=Math.floor(ae*oe.height);u===void 0&&(u=g(te,Ne));const P=w?g(te,Ne):u;return P.width=te,P.height=Ne,P.getContext("2d").drawImage(C,0,0,te,Ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+te+"x"+Ne+")."),P}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,w,V,ae,oe=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let te=w;if(w===i.RED&&(V===i.FLOAT&&(te=i.R32F),V===i.HALF_FLOAT&&(te=i.R16F),V===i.UNSIGNED_BYTE&&(te=i.R8)),w===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(te=i.R8UI),V===i.UNSIGNED_SHORT&&(te=i.R16UI),V===i.UNSIGNED_INT&&(te=i.R32UI),V===i.BYTE&&(te=i.R8I),V===i.SHORT&&(te=i.R16I),V===i.INT&&(te=i.R32I)),w===i.RG&&(V===i.FLOAT&&(te=i.RG32F),V===i.HALF_FLOAT&&(te=i.RG16F),V===i.UNSIGNED_BYTE&&(te=i.RG8)),w===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(te=i.RG8UI),V===i.UNSIGNED_SHORT&&(te=i.RG16UI),V===i.UNSIGNED_INT&&(te=i.RG32UI),V===i.BYTE&&(te=i.RG8I),V===i.SHORT&&(te=i.RG16I),V===i.INT&&(te=i.RG32I)),w===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(te=i.RGB8UI),V===i.UNSIGNED_SHORT&&(te=i.RGB16UI),V===i.UNSIGNED_INT&&(te=i.RGB32UI),V===i.BYTE&&(te=i.RGB8I),V===i.SHORT&&(te=i.RGB16I),V===i.INT&&(te=i.RGB32I)),w===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),V===i.UNSIGNED_INT&&(te=i.RGBA32UI),V===i.BYTE&&(te=i.RGBA8I),V===i.SHORT&&(te=i.RGBA16I),V===i.INT&&(te=i.RGBA32I)),w===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),w===i.RGBA){const Ne=oe?Eo:pt.getTransfer(ae);V===i.FLOAT&&(te=i.RGBA32F),V===i.HALF_FLOAT&&(te=i.RGBA16F),V===i.UNSIGNED_BYTE&&(te=Ne===bt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function M(C,w){let V;return C?w===null||w===er||w===Rr?V=i.DEPTH24_STENCIL8:w===ea?V=i.DEPTH32F_STENCIL8:w===xs&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===er||w===Rr?V=i.DEPTH_COMPONENT24:w===ea?V=i.DEPTH_COMPONENT32F:w===xs&&(V=i.DEPTH_COMPONENT16),V}function U(C,w){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ai&&C.minFilter!==Qi?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function A(C){const w=C.target;w.removeEventListener("dispose",A),L(w),w.isVideoTexture&&h.delete(w)}function R(C){const w=C.target;w.removeEventListener("dispose",R),b(w)}function L(C){const w=a.get(C);if(w.__webglInit===void 0)return;const V=C.source,ae=d.get(V);if(ae){const oe=ae[w.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&E(C),Object.keys(ae).length===0&&d.delete(V)}a.remove(C)}function E(C){const w=a.get(C);i.deleteTexture(w.__webglTexture);const V=C.source,ae=d.get(V);delete ae[w.__cacheKey],o.memory.textures--}function b(C){const w=a.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),a.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(w.__webglFramebuffer[ae]))for(let oe=0;oe<w.__webglFramebuffer[ae].length;oe++)i.deleteFramebuffer(w.__webglFramebuffer[ae][oe]);else i.deleteFramebuffer(w.__webglFramebuffer[ae]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ae])}else{if(Array.isArray(w.__webglFramebuffer))for(let ae=0;ae<w.__webglFramebuffer.length;ae++)i.deleteFramebuffer(w.__webglFramebuffer[ae]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ae=0;ae<w.__webglColorRenderbuffer.length;ae++)w.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ae]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const V=C.textures;for(let ae=0,oe=V.length;ae<oe;ae++){const te=a.get(V[ae]);te.__webglTexture&&(i.deleteTexture(te.__webglTexture),o.memory.textures--),a.remove(V[ae])}a.remove(C)}let D=0;function G(){D=0}function W(){const C=D;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),D+=1,C}function Z(C){const w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function re(C,w){const V=a.get(C);if(C.isVideoTexture&&Te(C),C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){const ae=C.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ie(V,C,w);return}}t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+w)}function Q(C,w){const V=a.get(C);if(C.version>0&&V.__version!==C.version){ie(V,C,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+w)}function ue(C,w){const V=a.get(C);if(C.version>0&&V.__version!==C.version){ie(V,C,w);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+w)}function J(C,w){const V=a.get(C);if(C.version>0&&V.__version!==C.version){ve(V,C,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+w)}const _e={[ha]:i.REPEAT,[Ka]:i.CLAMP_TO_EDGE,[ol]:i.MIRRORED_REPEAT},Ce={[Ai]:i.NEAREST,[Sp]:i.NEAREST_MIPMAP_NEAREST,[xo]:i.NEAREST_MIPMAP_LINEAR,[Qi]:i.LINEAR,[nl]:i.LINEAR_MIPMAP_NEAREST,[Qa]:i.LINEAR_MIPMAP_LINEAR},je={[Tp]:i.NEVER,[Lp]:i.ALWAYS,[Ap]:i.LESS,[tu]:i.LEQUAL,[Cp]:i.EQUAL,[Ip]:i.GEQUAL,[Rp]:i.GREATER,[Pp]:i.NOTEQUAL};function et(C,w){if(w.type===ea&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Qi||w.magFilter===nl||w.magFilter===xo||w.magFilter===Qa||w.minFilter===Qi||w.minFilter===nl||w.minFilter===xo||w.minFilter===Qa)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,_e[w.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,_e[w.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,_e[w.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Ce[w.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Ce[w.minFilter]),w.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,je[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ai||w.minFilter!==xo&&w.minFilter!==Qa||w.type===ea&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||a.get(w).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),a.get(w).__currentAnisotropy=w.anisotropy}}}function dt(C,w){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",A));const ae=w.source;let oe=d.get(ae);oe===void 0&&(oe={},d.set(ae,oe));const te=Z(w);if(te!==C.__cacheKey){oe[te]===void 0&&(oe[te]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),oe[te].usedTimes++;const Ne=oe[C.__cacheKey];Ne!==void 0&&(oe[C.__cacheKey].usedTimes--,Ne.usedTimes===0&&E(w)),C.__cacheKey=te,C.__webglTexture=oe[te].texture}return V}function ie(C,w,V){let ae=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ae=i.TEXTURE_3D);const oe=dt(C,w),te=w.source;t.bindTexture(ae,C.__webglTexture,i.TEXTURE0+V);const Ne=a.get(te);if(te.version!==Ne.__version||oe===!0){t.activeTexture(i.TEXTURE0+V);const P=pt.getPrimaries(pt.workingColorSpace),B=w.colorSpace===Vi?null:pt.getPrimaries(w.colorSpace),X=w.colorSpace===Vi||P===B?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);let k=_(w.image,!1,r.maxTextureSize);k=Qe(w,k);const K=s.convert(w.format,w.colorSpace),ce=s.convert(w.type);let Ae=S(w.internalFormat,K,ce,w.colorSpace,w.isVideoTexture);et(ae,w);let xe;const Ye=w.mipmaps,We=w.isVideoTexture!==!0,ft=Ne.__version===void 0||oe===!0,z=te.dataReady,Me=U(w,k);if(w.isDepthTexture)Ae=M(w.format===Ir,w.type),ft&&(We?t.texStorage2D(i.TEXTURE_2D,1,Ae,k.width,k.height):t.texImage2D(i.TEXTURE_2D,0,Ae,k.width,k.height,0,K,ce,null));else if(w.isDataTexture)if(Ye.length>0){We&&ft&&t.texStorage2D(i.TEXTURE_2D,Me,Ae,Ye[0].width,Ye[0].height);for(let Y=0,se=Ye.length;Y<se;Y++)xe=Ye[Y],We?z&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,xe.width,xe.height,K,ce,xe.data):t.texImage2D(i.TEXTURE_2D,Y,Ae,xe.width,xe.height,0,K,ce,xe.data);w.generateMipmaps=!1}else We?(ft&&t.texStorage2D(i.TEXTURE_2D,Me,Ae,k.width,k.height),z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,k.width,k.height,K,ce,k.data)):t.texImage2D(i.TEXTURE_2D,0,Ae,k.width,k.height,0,K,ce,k.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){We&&ft&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,Ae,Ye[0].width,Ye[0].height,k.depth);for(let Y=0,se=Ye.length;Y<se;Y++)if(xe=Ye[Y],w.format!==Gi)if(K!==null)if(We){if(z)if(w.layerUpdates.size>0){const Re=hd(xe.width,xe.height,w.format,w.type);for(const we of w.layerUpdates){const ct=xe.data.subarray(we*Re/xe.data.BYTES_PER_ELEMENT,(we+1)*Re/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,we,xe.width,xe.height,1,K,ct)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,xe.width,xe.height,k.depth,K,xe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Ae,xe.width,xe.height,k.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else We?z&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,xe.width,xe.height,k.depth,K,ce,xe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Y,Ae,xe.width,xe.height,k.depth,0,K,ce,xe.data)}else{We&&ft&&t.texStorage2D(i.TEXTURE_2D,Me,Ae,Ye[0].width,Ye[0].height);for(let Y=0,se=Ye.length;Y<se;Y++)xe=Ye[Y],w.format!==Gi?K!==null?We?z&&t.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,xe.width,xe.height,K,xe.data):t.compressedTexImage2D(i.TEXTURE_2D,Y,Ae,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?z&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,xe.width,xe.height,K,ce,xe.data):t.texImage2D(i.TEXTURE_2D,Y,Ae,xe.width,xe.height,0,K,ce,xe.data)}else if(w.isDataArrayTexture)if(We){if(ft&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,Ae,k.width,k.height,k.depth),z)if(w.layerUpdates.size>0){const Y=hd(k.width,k.height,w.format,w.type);for(const se of w.layerUpdates){const Re=k.data.subarray(se*Y/k.data.BYTES_PER_ELEMENT,(se+1)*Y/k.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,se,k.width,k.height,1,K,ce,Re)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,K,ce,k.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ae,k.width,k.height,k.depth,0,K,ce,k.data);else if(w.isData3DTexture)We?(ft&&t.texStorage3D(i.TEXTURE_3D,Me,Ae,k.width,k.height,k.depth),z&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,K,ce,k.data)):t.texImage3D(i.TEXTURE_3D,0,Ae,k.width,k.height,k.depth,0,K,ce,k.data);else if(w.isFramebufferTexture){if(ft)if(We)t.texStorage2D(i.TEXTURE_2D,Me,Ae,k.width,k.height);else{let Y=k.width,se=k.height;for(let Re=0;Re<Me;Re++)t.texImage2D(i.TEXTURE_2D,Re,Ae,Y,se,0,K,ce,null),Y>>=1,se>>=1}}else if(Ye.length>0){if(We&&ft){const Y=Pe(Ye[0]);t.texStorage2D(i.TEXTURE_2D,Me,Ae,Y.width,Y.height)}for(let Y=0,se=Ye.length;Y<se;Y++)xe=Ye[Y],We?z&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,K,ce,xe):t.texImage2D(i.TEXTURE_2D,Y,Ae,K,ce,xe);w.generateMipmaps=!1}else if(We){if(ft){const Y=Pe(k);t.texStorage2D(i.TEXTURE_2D,Me,Ae,Y.width,Y.height)}z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,K,ce,k)}else t.texImage2D(i.TEXTURE_2D,0,Ae,K,ce,k);m(w)&&p(ae),Ne.__version=te.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function ve(C,w,V){if(w.image.length!==6)return;const ae=dt(C,w),oe=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+V);const te=a.get(oe);if(oe.version!==te.__version||ae===!0){t.activeTexture(i.TEXTURE0+V);const Ne=pt.getPrimaries(pt.workingColorSpace),P=w.colorSpace===Vi?null:pt.getPrimaries(w.colorSpace),B=w.colorSpace===Vi||Ne===P?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,B);const X=w.isCompressedTexture||w.image[0].isCompressedTexture,k=w.image[0]&&w.image[0].isDataTexture,K=[];for(let se=0;se<6;se++)!X&&!k?K[se]=_(w.image[se],!0,r.maxCubemapSize):K[se]=k?w.image[se].image:w.image[se],K[se]=Qe(w,K[se]);const ce=K[0],Ae=s.convert(w.format,w.colorSpace),xe=s.convert(w.type),Ye=S(w.internalFormat,Ae,xe,w.colorSpace),We=w.isVideoTexture!==!0,ft=te.__version===void 0||ae===!0,z=oe.dataReady;let Me=U(w,ce);et(i.TEXTURE_CUBE_MAP,w);let Y;if(X){We&&ft&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,Ye,ce.width,ce.height);for(let se=0;se<6;se++){Y=K[se].mipmaps;for(let Re=0;Re<Y.length;Re++){const we=Y[Re];w.format!==Gi?Ae!==null?We?z&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Re,0,0,we.width,we.height,Ae,we.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Re,Ye,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Re,0,0,we.width,we.height,Ae,xe,we.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Re,Ye,we.width,we.height,0,Ae,xe,we.data)}}}else{if(Y=w.mipmaps,We&&ft){Y.length>0&&Me++;const se=Pe(K[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,Ye,se.width,se.height)}for(let se=0;se<6;se++)if(k){We?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,K[se].width,K[se].height,Ae,xe,K[se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Ye,K[se].width,K[se].height,0,Ae,xe,K[se].data);for(let Re=0;Re<Y.length;Re++){const we=Y[Re].image[se].image;We?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Re+1,0,0,we.width,we.height,Ae,xe,we.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Re+1,Ye,we.width,we.height,0,Ae,xe,we.data)}}else{We?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Ae,xe,K[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Ye,Ae,xe,K[se]);for(let Re=0;Re<Y.length;Re++){const we=Y[Re];We?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Re+1,0,0,Ae,xe,we.image[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Re+1,Ye,Ae,xe,we.image[se])}}}m(w)&&p(i.TEXTURE_CUBE_MAP),te.__version=oe.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Ie(C,w,V,ae,oe,te){const Ne=s.convert(V.format,V.colorSpace),P=s.convert(V.type),B=S(V.internalFormat,Ne,P,V.colorSpace),X=a.get(w),k=a.get(V);if(k.__renderTarget=w,!X.__hasExternalTextures){const K=Math.max(1,w.width>>te),ce=Math.max(1,w.height>>te);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,te,B,K,ce,w.depth,0,Ne,P,null):t.texImage2D(oe,te,B,K,ce,0,Ne,P,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),De(w)?n.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,oe,k.__webglTexture,0,Ue(w)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,oe,k.__webglTexture,te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(C,w,V){if(i.bindRenderbuffer(i.RENDERBUFFER,C),w.depthBuffer){const ae=w.depthTexture,oe=ae&&ae.isDepthTexture?ae.type:null,te=M(w.stencilBuffer,oe),Ne=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,P=Ue(w);De(w)?n.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,P,te,w.width,w.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,P,te,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,te,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ne,i.RENDERBUFFER,C)}else{const ae=w.textures;for(let oe=0;oe<ae.length;oe++){const te=ae[oe],Ne=s.convert(te.format,te.colorSpace),P=s.convert(te.type),B=S(te.internalFormat,Ne,P,te.colorSpace),X=Ue(w);V&&De(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,X,B,w.width,w.height):De(w)?n.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,X,B,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,B,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qe(C,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const V=a.get(w.depthTexture);V.__renderTarget=w,(!V.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),re(w.depthTexture,0);const ae=V.__webglTexture,oe=Ue(w);if(w.depthTexture.format===Pr)De(w)?n.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0);else if(w.depthTexture.format===Ir)De(w)?n.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function Ve(C){const w=a.get(C),V=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){const ae=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ae){const oe=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ae.removeEventListener("dispose",oe)};ae.addEventListener("dispose",oe),w.__depthDisposeCallback=oe}w.__boundDepthTexture=ae}if(C.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");qe(w.__webglFramebuffer,C)}else if(V){w.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ae]),w.__webglDepthbuffer[ae]===void 0)w.__webglDepthbuffer[ae]=i.createRenderbuffer(),Se(w.__webglDepthbuffer[ae],C,!1);else{const oe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=w.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,te)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Se(w.__webglDepthbuffer,C,!1);else{const ae=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,oe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(C,w,V){const ae=a.get(C);w!==void 0&&Ie(ae.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Ve(C)}function le(C){const w=C.texture,V=a.get(C),ae=a.get(w);C.addEventListener("dispose",R);const oe=C.textures,te=C.isWebGLCubeRenderTarget===!0,Ne=oe.length>1;if(Ne||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=w.version,o.memory.textures++),te){V.__webglFramebuffer=[];for(let P=0;P<6;P++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[P]=[];for(let B=0;B<w.mipmaps.length;B++)V.__webglFramebuffer[P][B]=i.createFramebuffer()}else V.__webglFramebuffer[P]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let P=0;P<w.mipmaps.length;P++)V.__webglFramebuffer[P]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Ne)for(let P=0,B=oe.length;P<B;P++){const X=a.get(oe[P]);X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&De(C)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let P=0;P<oe.length;P++){const B=oe[P];V.__webglColorRenderbuffer[P]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[P]);const X=s.convert(B.format,B.colorSpace),k=s.convert(B.type),K=S(B.internalFormat,X,k,B.colorSpace,C.isXRRenderTarget===!0),ce=Ue(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,K,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+P,i.RENDERBUFFER,V.__webglColorRenderbuffer[P])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Se(V.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(te){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),et(i.TEXTURE_CUBE_MAP,w);for(let P=0;P<6;P++)if(w.mipmaps&&w.mipmaps.length>0)for(let B=0;B<w.mipmaps.length;B++)Ie(V.__webglFramebuffer[P][B],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+P,B);else Ie(V.__webglFramebuffer[P],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+P,0);m(w)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ne){for(let P=0,B=oe.length;P<B;P++){const X=oe[P],k=a.get(X);t.bindTexture(i.TEXTURE_2D,k.__webglTexture),et(i.TEXTURE_2D,X),Ie(V.__webglFramebuffer,C,X,i.COLOR_ATTACHMENT0+P,i.TEXTURE_2D,0),m(X)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let P=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(P=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(P,ae.__webglTexture),et(P,w),w.mipmaps&&w.mipmaps.length>0)for(let B=0;B<w.mipmaps.length;B++)Ie(V.__webglFramebuffer[B],C,w,i.COLOR_ATTACHMENT0,P,B);else Ie(V.__webglFramebuffer,C,w,i.COLOR_ATTACHMENT0,P,0);m(w)&&p(P),t.unbindTexture()}C.depthBuffer&&Ve(C)}function ne(C){const w=C.textures;for(let V=0,ae=w.length;V<ae;V++){const oe=w[V];if(m(oe)){const te=y(C),Ne=a.get(oe).__webglTexture;t.bindTexture(te,Ne),p(te),t.unbindTexture()}}}const ge=[],O=[];function Ee(C){if(C.samples>0){if(De(C)===!1){const w=C.textures,V=C.width,ae=C.height;let oe=i.COLOR_BUFFER_BIT;const te=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ne=a.get(C),P=w.length>1;if(P)for(let B=0;B<w.length;B++)t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+B,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+B,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let B=0;B<w.length;B++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),P){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[B]);const X=a.get(w[B]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,X,0)}i.blitFramebuffer(0,0,V,ae,0,0,V,ae,oe,i.NEAREST),l===!0&&(ge.length=0,O.length=0,ge.push(i.COLOR_ATTACHMENT0+B),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ge.push(te),O.push(te),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ge))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),P)for(let B=0;B<w.length;B++){t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+B,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[B]);const X=a.get(w[B]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+B,i.TEXTURE_2D,X,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const w=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Ue(C){return Math.min(r.maxSamples,C.samples)}function De(C){const w=a.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Te(C){const w=o.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function Qe(C,w){const V=C.colorSpace,ae=C.format,oe=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==Lr&&V!==Vi&&(pt.getTransfer(V)===bt?(ae!==Gi||oe!==ua)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),w}function Pe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=G,this.setTexture2D=re,this.setTexture2DArray=Q,this.setTexture3D=ue,this.setTextureCube=J,this.rebindTextures=Je,this.setupRenderTarget=le,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=De}function Jv(i,e){function t(a,r=Vi){let s;const o=pt.getTransfer(r);if(a===ua)return i.UNSIGNED_BYTE;if(a===cl)return i.UNSIGNED_SHORT_4_4_4_4;if(a===hl)return i.UNSIGNED_SHORT_5_5_5_1;if(a===jh)return i.UNSIGNED_INT_5_9_9_9_REV;if(a===Wh)return i.BYTE;if(a===Xh)return i.SHORT;if(a===xs)return i.UNSIGNED_SHORT;if(a===ll)return i.INT;if(a===er)return i.UNSIGNED_INT;if(a===ea)return i.FLOAT;if(a===ys)return i.HALF_FLOAT;if(a===qh)return i.ALPHA;if(a===Yh)return i.RGB;if(a===Gi)return i.RGBA;if(a===$h)return i.LUMINANCE;if(a===Zh)return i.LUMINANCE_ALPHA;if(a===Pr)return i.DEPTH_COMPONENT;if(a===Ir)return i.DEPTH_STENCIL;if(a===ul)return i.RED;if(a===dl)return i.RED_INTEGER;if(a===Jh)return i.RG;if(a===fl)return i.RG_INTEGER;if(a===pl)return i.RGBA_INTEGER;if(a===yo||a===Mo||a===So||a===wo)if(o===bt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(a===yo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===Mo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===So)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===wo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(a===yo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===Mo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===So)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===wo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===ml||a===gl||a===vl||a===_l)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(a===ml)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===gl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===vl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===_l)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===xl||a===yl||a===Ml)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(a===xl||a===yl)return o===bt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(a===Ml)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(a===Sl||a===wl||a===bl||a===El||a===Tl||a===Al||a===Cl||a===Rl||a===Pl||a===Il||a===Ll||a===Ul||a===Dl||a===Ol)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(a===Sl)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===wl)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===bl)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===El)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===Tl)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===Al)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===Cl)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===Rl)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===Pl)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===Il)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===Ll)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===Ul)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===Dl)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===Ol)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===bo||a===Nl||a===zl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(a===bo)return o===bt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===Nl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===zl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===Kh||a===Bl||a===kl||a===Fl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(a===bo)return s.COMPRESSED_RED_RGTC1_EXT;if(a===Bl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===kl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===Fl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===Rr?i.UNSIGNED_INT_24_8:i[a]!==void 0?i[a]:null}return{convert:t}}class Kv extends Pi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class ya extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Qv={type:"move"};class xc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ya,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ya,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ya,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const a of e.hand.values())this._getHandJoint(t,a)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,a){let r=null,s=null,o=null;const n=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,a),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,a),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));n!==null&&(r=t.getPose(e.targetRaySpace,a),r===null&&s!==null&&(r=s),r!==null&&(n.matrix.fromArray(r.transform.matrix),n.matrix.decompose(n.position,n.rotation,n.scale),n.matrixWorldNeedsUpdate=!0,r.linearVelocity?(n.hasLinearVelocity=!0,n.linearVelocity.copy(r.linearVelocity)):n.hasLinearVelocity=!1,r.angularVelocity?(n.hasAngularVelocity=!0,n.angularVelocity.copy(r.angularVelocity)):n.hasAngularVelocity=!1,this.dispatchEvent(Qv)))}return n!==null&&(n.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const a=new ya;a.matrixAutoUpdate=!1,a.visible=!1,e.joints[t.jointName]=a,e.add(a)}return e.joints[t.jointName]}}const e_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t_=`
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

}`;class i_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,a){if(this.texture===null){const r=new si,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=a.depthNear||t.depthFar!=a.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,a=new Bt({vertexShader:e_,fragmentShader:t_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ee(new Ke(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class a_ extends Dr{constructor(e,t){super();const a=this;let r=null,s=1,o=null,n="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const _=new i_,m=t.getContextAttributes();let p=null,y=null;const S=[],M=[],U=new he;let A=null;const R=new Pi;R.viewport=new Et;const L=new Pi;L.viewport=new Et;const E=[R,L],b=new Kv;let D=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let ve=S[ie];return ve===void 0&&(ve=new xc,S[ie]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(ie){let ve=S[ie];return ve===void 0&&(ve=new xc,S[ie]=ve),ve.getGripSpace()},this.getHand=function(ie){let ve=S[ie];return ve===void 0&&(ve=new xc,S[ie]=ve),ve.getHandSpace()};function W(ie){const ve=M.indexOf(ie.inputSource);if(ve===-1)return;const Ie=S[ve];Ie!==void 0&&(Ie.update(ie.inputSource,ie.frame,c||o),Ie.dispatchEvent({type:ie.type,data:ie.inputSource}))}function Z(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",Z),r.removeEventListener("inputsourceschange",re);for(let ie=0;ie<S.length;ie++){const ve=M[ie];ve!==null&&(M[ie]=null,S[ie].disconnect(ve))}D=null,G=null,_.reset(),e.setRenderTarget(p),f=null,d=null,u=null,r=null,y=null,dt.stop(),a.isPresenting=!1,e.setPixelRatio(A),e.setSize(U.width,U.height,!1),a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){s=ie,a.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){n=ie,a.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ie){c=ie},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(ie){if(r=ie,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",Z),r.addEventListener("inputsourceschange",re),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(U),r.renderState.layers===void 0){const ve={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,ve),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ir(f.framebufferWidth,f.framebufferHeight,{format:Gi,type:ua,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ve=null,Ie=null,Se=null;m.depth&&(Se=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=m.stencil?Ir:Pr,Ie=m.stencil?Rr:er);const qe={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:s};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(qe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ir(d.textureWidth,d.textureHeight,{format:Gi,type:ua,depthTexture:new Gu(d.textureWidth,d.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(n),dt.setContext(r),dt.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function re(ie){for(let ve=0;ve<ie.removed.length;ve++){const Ie=ie.removed[ve],Se=M.indexOf(Ie);Se>=0&&(M[Se]=null,S[Se].disconnect(Ie))}for(let ve=0;ve<ie.added.length;ve++){const Ie=ie.added[ve];let Se=M.indexOf(Ie);if(Se===-1){for(let Ve=0;Ve<S.length;Ve++)if(Ve>=M.length){M.push(Ie),Se=Ve;break}else if(M[Ve]===null){M[Ve]=Ie,Se=Ve;break}if(Se===-1)break}const qe=S[Se];qe&&qe.connect(Ie)}}const Q=new I,ue=new I;function J(ie,ve,Ie){Q.setFromMatrixPosition(ve.matrixWorld),ue.setFromMatrixPosition(Ie.matrixWorld);const Se=Q.distanceTo(ue),qe=ve.projectionMatrix.elements,Ve=Ie.projectionMatrix.elements,Je=qe[14]/(qe[10]-1),le=qe[14]/(qe[10]+1),ne=(qe[9]+1)/qe[5],ge=(qe[9]-1)/qe[5],O=(qe[8]-1)/qe[0],Ee=(Ve[8]+1)/Ve[0],Ue=Je*O,De=Je*Ee,Te=Se/(-O+Ee),Qe=Te*-O;if(ve.matrixWorld.decompose(ie.position,ie.quaternion,ie.scale),ie.translateX(Qe),ie.translateZ(Te),ie.matrixWorld.compose(ie.position,ie.quaternion,ie.scale),ie.matrixWorldInverse.copy(ie.matrixWorld).invert(),qe[10]===-1)ie.projectionMatrix.copy(ve.projectionMatrix),ie.projectionMatrixInverse.copy(ve.projectionMatrixInverse);else{const Pe=Je+Te,C=le+Te,w=Ue-Qe,V=De+(Se-Qe),ae=ne*le/C*Pe,oe=ge*le/C*Pe;ie.projectionMatrix.makePerspective(w,V,ae,oe,Pe,C),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert()}}function _e(ie,ve){ve===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(ve.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(r===null)return;let ve=ie.near,Ie=ie.far;_.texture!==null&&(_.depthNear>0&&(ve=_.depthNear),_.depthFar>0&&(Ie=_.depthFar)),b.near=L.near=R.near=ve,b.far=L.far=R.far=Ie,(D!==b.near||G!==b.far)&&(r.updateRenderState({depthNear:b.near,depthFar:b.far}),D=b.near,G=b.far),R.layers.mask=ie.layers.mask|2,L.layers.mask=ie.layers.mask|4,b.layers.mask=R.layers.mask|L.layers.mask;const Se=ie.parent,qe=b.cameras;_e(b,Se);for(let Ve=0;Ve<qe.length;Ve++)_e(qe[Ve],Se);qe.length===2?J(b,R,L):b.projectionMatrix.copy(R.projectionMatrix),Ce(ie,b,Se)};function Ce(ie,ve,Ie){Ie===null?ie.matrix.copy(ve.matrixWorld):(ie.matrix.copy(Ie.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(ve.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(ve.projectionMatrix),ie.projectionMatrixInverse.copy(ve.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=ws*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(ie){l=ie,d!==null&&(d.fixedFoveation=ie),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ie)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let je=null;function et(ie,ve){if(h=ve.getViewerPose(c||o),g=ve,h!==null){const Ie=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Se=!1;Ie.length!==b.cameras.length&&(b.cameras.length=0,Se=!0);for(let Ve=0;Ve<Ie.length;Ve++){const Je=Ie[Ve];let le=null;if(f!==null)le=f.getViewport(Je);else{const ge=u.getViewSubImage(d,Je);le=ge.viewport,Ve===0&&(e.setRenderTargetTextures(y,ge.colorTexture,d.ignoreDepthValues?void 0:ge.depthStencilTexture),e.setRenderTarget(y))}let ne=E[Ve];ne===void 0&&(ne=new Pi,ne.layers.enable(Ve),ne.viewport=new Et,E[Ve]=ne),ne.matrix.fromArray(Je.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Je.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(le.x,le.y,le.width,le.height),Ve===0&&(b.matrix.copy(ne.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Se===!0&&b.cameras.push(ne)}const qe=r.enabledFeatures;if(qe&&qe.includes("depth-sensing")){const Ve=u.getDepthInformation(Ie[0]);Ve&&Ve.isValid&&Ve.texture&&_.init(e,Ve,r.renderState)}}for(let Ie=0;Ie<S.length;Ie++){const Se=M[Ie],qe=S[Ie];Se!==null&&qe!==void 0&&qe.update(Se,ve,c||o)}je&&je(ie,ve),ve.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:ve}),g=null}const dt=new Uu;dt.setAnimationLoop(et),this.setAnimationLoop=function(ie){je=ie},this.dispose=function(){}}}const dr=new Mi,r_=new lt;function s_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function a(m,p){p.color.getRGB(m.fogColor.value,Cu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,y,S,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&n(m,p)):p.isPointsMaterial?l(m,p,y,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===di&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===di&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=e.get(p),S=y.envMap,M=y.envMapRotation;S&&(m.envMap.value=S,dr.copy(M),dr.x*=-1,dr.y*=-1,dr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(dr.y*=-1,dr.z*=-1),m.envMapRotation.value.setFromMatrix4(r_.makeRotationFromEuler(dr)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function n(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=S*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===di&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:r}}function o_(i,e,t,a){let r={},s={},o=[];const n=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,S){const M=S.program;a.uniformBlockBinding(y,M)}function c(y,S){let M=r[y.id];M===void 0&&(g(y),M=h(y),r[y.id]=M,y.addEventListener("dispose",m));const U=S.program;a.updateUBOMapping(y,U);const A=e.render.frame;s[y.id]!==A&&(d(y),s[y.id]=A)}function h(y){const S=u();y.__bindingPointIndex=S;const M=i.createBuffer(),U=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,U,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,M),M}function u(){for(let y=0;y<n;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const S=r[y.id],M=y.uniforms,U=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let A=0,R=M.length;A<R;A++){const L=Array.isArray(M[A])?M[A]:[M[A]];for(let E=0,b=L.length;E<b;E++){const D=L[E];if(f(D,A,E,U)===!0){const G=D.__offset,W=Array.isArray(D.value)?D.value:[D.value];let Z=0;for(let re=0;re<W.length;re++){const Q=W[re],ue=_(Q);typeof Q=="number"||typeof Q=="boolean"?(D.__data[0]=Q,i.bufferSubData(i.UNIFORM_BUFFER,G+Z,D.__data)):Q.isMatrix3?(D.__data[0]=Q.elements[0],D.__data[1]=Q.elements[1],D.__data[2]=Q.elements[2],D.__data[3]=0,D.__data[4]=Q.elements[3],D.__data[5]=Q.elements[4],D.__data[6]=Q.elements[5],D.__data[7]=0,D.__data[8]=Q.elements[6],D.__data[9]=Q.elements[7],D.__data[10]=Q.elements[8],D.__data[11]=0):(Q.toArray(D.__data,Z),Z+=ue.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,S,M,U){const A=y.value,R=S+"_"+M;if(U[R]===void 0)return typeof A=="number"||typeof A=="boolean"?U[R]=A:U[R]=A.clone(),!0;{const L=U[R];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return U[R]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function g(y){const S=y.uniforms;let M=0;const U=16;for(let R=0,L=S.length;R<L;R++){const E=Array.isArray(S[R])?S[R]:[S[R]];for(let b=0,D=E.length;b<D;b++){const G=E[b],W=Array.isArray(G.value)?G.value:[G.value];for(let Z=0,re=W.length;Z<re;Z++){const Q=W[Z],ue=_(Q),J=M%U,_e=J%ue.boundary,Ce=J+_e;M+=_e,Ce!==0&&U-Ce<ue.storage&&(M+=U-Ce),G.__data=new Float32Array(ue.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=M,M+=ue.storage}}}const A=M%U;return A>0&&(M+=U-A),y.__size=M,y.__cache={},this}function _(y){const S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=48,S.storage=48):y.isMatrix4?(S.boundary=64,S.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),S}function m(y){const S=y.target;S.removeEventListener("dispose",m);const M=o.indexOf(S.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function p(){for(const y in r)i.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}class n_{constructor(e={}){const{canvas:t=$p(),context:a=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:n=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=a.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const y=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ct,this.toneMapping=Da,this.toneMappingExposure=1;const M=this;let U=!1,A=0,R=0,L=null,E=-1,b=null;const D=new Et,G=new Et;let W=null;const Z=new Le(0);let re=0,Q=t.width,ue=t.height,J=1,_e=null,Ce=null;const je=new Et(0,0,Q,ue),et=new Et(0,0,Q,ue);let dt=!1;const ie=new hc;let ve=!1,Ie=!1;const Se=new lt,qe=new lt,Ve=new I,Je=new Et,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ne=!1;function ge(){return L===null?J:1}let O=a;function Ee(T,H){return t.getContext(T,H)}try{const T={alpha:!0,depth:r,stencil:s,antialias:n,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Yn}`),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",we,!1),O===null){const H="webgl2";if(O=Ee(H,T),O===null)throw Ee(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Ue,De,Te,Qe,Pe,C,w,V,ae,oe,te,Ne,P,B,X,k,K,ce,Ae,xe,Ye,We,ft,z;function Me(){Ue=new d1(O),Ue.init(),We=new Jv(O,Ue),De=new o1(O,Ue,e,We),Te=new Yv(O,Ue),De.reverseDepthBuffer&&d&&Te.buffers.depth.setReversed(!0),Qe=new m1(O),Pe=new Uv,C=new Zv(O,Ue,Te,Pe,De,We,Qe),w=new l1(M),V=new u1(M),ae=new S0(O),ft=new r1(O,ae),oe=new f1(O,ae,Qe,ft),te=new v1(O,oe,ae,Qe),Ae=new g1(O,De,C),k=new n1(Pe),Ne=new Lv(M,w,V,Ue,De,ft,k),P=new s_(M,Pe),B=new Ov,X=new Hv(Ue),ce=new a1(M,w,V,Te,te,f,l),K=new jv(M,te,De),z=new o_(O,Qe,De,Te),xe=new s1(O,Ue,Qe),Ye=new p1(O,Ue,Qe),Qe.programs=Ne.programs,M.capabilities=De,M.extensions=Ue,M.properties=Pe,M.renderLists=B,M.shadowMap=K,M.state=Te,M.info=Qe}Me();const Y=new a_(M,O);this.xr=Y,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const T=Ue.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Ue.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(T){T!==void 0&&(J=T,this.setSize(Q,ue,!1))},this.getSize=function(T){return T.set(Q,ue)},this.setSize=function(T,H,j=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=T,ue=H,t.width=Math.floor(T*J),t.height=Math.floor(H*J),j===!0&&(t.style.width=T+"px",t.style.height=H+"px"),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(Q*J,ue*J).floor()},this.setDrawingBufferSize=function(T,H,j){Q=T,ue=H,J=j,t.width=Math.floor(T*j),t.height=Math.floor(H*j),this.setViewport(0,0,T,H)},this.getCurrentViewport=function(T){return T.copy(D)},this.getViewport=function(T){return T.copy(je)},this.setViewport=function(T,H,j,q){T.isVector4?je.set(T.x,T.y,T.z,T.w):je.set(T,H,j,q),Te.viewport(D.copy(je).multiplyScalar(J).round())},this.getScissor=function(T){return T.copy(et)},this.setScissor=function(T,H,j,q){T.isVector4?et.set(T.x,T.y,T.z,T.w):et.set(T,H,j,q),Te.scissor(G.copy(et).multiplyScalar(J).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(T){Te.setScissorTest(dt=T)},this.setOpaqueSort=function(T){_e=T},this.setTransparentSort=function(T){Ce=T},this.getClearColor=function(T){return T.copy(ce.getClearColor())},this.setClearColor=function(){ce.setClearColor.apply(ce,arguments)},this.getClearAlpha=function(){return ce.getClearAlpha()},this.setClearAlpha=function(){ce.setClearAlpha.apply(ce,arguments)},this.clear=function(T=!0,H=!0,j=!0){let q=0;if(T){let F=!1;if(L!==null){const pe=L.texture.format;F=pe===pl||pe===fl||pe===dl}if(F){const pe=L.texture.type,Oe=pe===ua||pe===er||pe===xs||pe===Rr||pe===cl||pe===hl,Fe=ce.getClearColor(),He=ce.getClearAlpha(),tt=Fe.r,at=Fe.g,$e=Fe.b;Oe?(g[0]=tt,g[1]=at,g[2]=$e,g[3]=He,O.clearBufferuiv(O.COLOR,0,g)):(_[0]=tt,_[1]=at,_[2]=$e,_[3]=He,O.clearBufferiv(O.COLOR,0,_))}else q|=O.COLOR_BUFFER_BIT}H&&(q|=O.DEPTH_BUFFER_BIT),j&&(q|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",we,!1),B.dispose(),X.dispose(),Pe.dispose(),w.dispose(),V.dispose(),te.dispose(),ft.dispose(),z.dispose(),Ne.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Ph),Y.removeEventListener("sessionend",Ih),Ya.stop()};function se(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;const T=Qe.autoReset,H=K.enabled,j=K.autoUpdate,q=K.needsUpdate,F=K.type;Me(),Qe.autoReset=T,K.enabled=H,K.autoUpdate=j,K.needsUpdate=q,K.type=F}function we(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ct(T){const H=T.target;H.removeEventListener("dispose",ct),zt(H)}function zt(T){oi(T),Pe.remove(T)}function oi(T){const H=Pe.get(T).programs;H!==void 0&&(H.forEach(function(j){Ne.releaseProgram(j)}),T.isShaderMaterial&&Ne.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,j,q,F,pe){H===null&&(H=le);const Oe=F.isMesh&&F.matrixWorld.determinant()<0,Fe=zf(T,H,j,q,F);Te.setMaterial(q,Oe);let He=j.index,tt=1;if(q.wireframe===!0){if(He=oe.getWireframeAttribute(j),He===void 0)return;tt=2}const at=j.drawRange,$e=j.attributes.position;let vt=at.start*tt,It=(at.start+at.count)*tt;pe!==null&&(vt=Math.max(vt,pe.start*tt),It=Math.min(It,(pe.start+pe.count)*tt)),He!==null?(vt=Math.max(vt,0),It=Math.min(It,He.count)):$e!=null&&(vt=Math.max(vt,0),It=Math.min(It,$e.count));const Lt=It-vt;if(Lt<0||Lt===1/0)return;ft.setup(F,q,Fe,j,He);let jt,Ut=xe;if(He!==null&&(jt=ae.get(He),Ut=Ye,Ut.setIndex(jt)),F.isMesh)q.wireframe===!0?(Te.setLineWidth(q.wireframeLinewidth*ge()),Ut.setMode(O.LINES)):Ut.setMode(O.TRIANGLES);else if(F.isLine){let Ge=q.linewidth;Ge===void 0&&(Ge=1),Te.setLineWidth(Ge*ge()),F.isLineSegments?Ut.setMode(O.LINES):F.isLineLoop?Ut.setMode(O.LINE_LOOP):Ut.setMode(O.LINE_STRIP)}else F.isPoints?Ut.setMode(O.POINTS):F.isSprite&&Ut.setMode(O.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Ut.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Ue.get("WEBGL_multi_draw"))Ut.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Ge=F._multiDrawStarts,$a=F._multiDrawCounts,Za=F._multiDrawCount,Fi=He?ae.get(He).bytesPerElement:1,Er=Pe.get(q).currentProgram.getUniforms();for(let Ti=0;Ti<Za;Ti++)Er.setValue(O,"_gl_DrawID",Ti),Ut.render(Ge[Ti]/Fi,$a[Ti])}else if(F.isInstancedMesh)Ut.renderInstances(vt,Lt,F.count);else if(j.isInstancedBufferGeometry){const Ge=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,$a=Math.min(j.instanceCount,Ge);Ut.renderInstances(vt,Lt,$a)}else Ut.render(vt,Lt)};function Mt(T,H,j){T.transparent===!0&&T.side===_t&&T.forceSinglePass===!1?(T.side=di,T.needsUpdate=!0,vo(T,H,j),T.side=La,T.needsUpdate=!0,vo(T,H,j),T.side=_t):vo(T,H,j)}this.compile=function(T,H,j=null){j===null&&(j=T),p=X.get(j),p.init(H),S.push(p),j.traverseVisible(function(F){F.isLight&&F.layers.test(H.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),T!==j&&T.traverseVisible(function(F){F.isLight&&F.layers.test(H.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const q=new Set;return T.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const pe=F.material;if(pe)if(Array.isArray(pe))for(let Oe=0;Oe<pe.length;Oe++){const Fe=pe[Oe];Mt(Fe,j,F),q.add(Fe)}else Mt(pe,j,F),q.add(pe)}),S.pop(),p=null,q},this.compileAsync=function(T,H,j=null){const q=this.compile(T,H,j);return new Promise(F=>{function pe(){if(q.forEach(function(Oe){Pe.get(Oe).currentProgram.isReady()&&q.delete(Oe)}),q.size===0){F(T);return}setTimeout(pe,10)}Ue.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let ki=null;function la(T){ki&&ki(T)}function Ph(){Ya.stop()}function Ih(){Ya.start()}const Ya=new Uu;Ya.setAnimationLoop(la),typeof self<"u"&&Ya.setContext(self),this.setAnimationLoop=function(T){ki=T,Y.setAnimationLoop(T),T===null?Ya.stop():Ya.start()},Y.addEventListener("sessionstart",Ph),Y.addEventListener("sessionend",Ih),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(H),H=Y.getCamera()),T.isScene===!0&&T.onBeforeRender(M,T,H,L),p=X.get(T,S.length),p.init(H),S.push(p),qe.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),ie.setFromProjectionMatrix(qe),Ie=this.localClippingEnabled,ve=k.init(this.clippingPlanes,Ie),m=B.get(T,y.length),m.init(),y.push(m),Y.enabled===!0&&Y.isPresenting===!0){const pe=M.xr.getDepthSensingMesh();pe!==null&&jn(pe,H,-1/0,M.sortObjects)}jn(T,H,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(_e,Ce),ne=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,ne&&ce.addToRenderList(m,T),this.info.render.frame++,ve===!0&&k.beginShadows();const j=p.state.shadowsArray;K.render(j,T,H),ve===!0&&k.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=m.opaque,F=m.transmissive;if(p.setupLights(),H.isArrayCamera){const pe=H.cameras;if(F.length>0)for(let Oe=0,Fe=pe.length;Oe<Fe;Oe++){const He=pe[Oe];Uh(q,F,T,He)}ne&&ce.render(T);for(let Oe=0,Fe=pe.length;Oe<Fe;Oe++){const He=pe[Oe];Lh(m,T,He,He.viewport)}}else F.length>0&&Uh(q,F,T,H),ne&&ce.render(T),Lh(m,T,H);L!==null&&(C.updateMultisampleRenderTarget(L),C.updateRenderTargetMipmap(L)),T.isScene===!0&&T.onAfterRender(M,T,H),ft.resetDefaultState(),E=-1,b=null,S.pop(),S.length>0?(p=S[S.length-1],ve===!0&&k.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function jn(T,H,j,q){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)j=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||ie.intersectsSprite(T)){q&&Je.setFromMatrixPosition(T.matrixWorld).applyMatrix4(qe);const pe=te.update(T),Oe=T.material;Oe.visible&&m.push(T,pe,Oe,j,Je.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||ie.intersectsObject(T))){const pe=te.update(T),Oe=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Je.copy(T.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Je.copy(pe.boundingSphere.center)),Je.applyMatrix4(T.matrixWorld).applyMatrix4(qe)),Array.isArray(Oe)){const Fe=pe.groups;for(let He=0,tt=Fe.length;He<tt;He++){const at=Fe[He],$e=Oe[at.materialIndex];$e&&$e.visible&&m.push(T,pe,$e,j,Je.z,at)}}else Oe.visible&&m.push(T,pe,Oe,j,Je.z,null)}}const F=T.children;for(let pe=0,Oe=F.length;pe<Oe;pe++)jn(F[pe],H,j,q)}function Lh(T,H,j,q){const F=T.opaque,pe=T.transmissive,Oe=T.transparent;p.setupLightsView(j),ve===!0&&k.setGlobalState(M.clippingPlanes,j),q&&Te.viewport(D.copy(q)),F.length>0&&go(F,H,j),pe.length>0&&go(pe,H,j),Oe.length>0&&go(Oe,H,j),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Uh(T,H,j,q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new ir(1,1,{generateMipmaps:!0,type:Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float")?ys:ua,minFilter:Qa,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pt.workingColorSpace}));const F=p.state.transmissionRenderTarget[q.id],pe=q.viewport||D;F.setSize(pe.z,pe.w);const Oe=M.getRenderTarget();M.setRenderTarget(F),M.getClearColor(Z),re=M.getClearAlpha(),re<1&&M.setClearColor(16777215,.5),M.clear(),ne&&ce.render(j);const Fe=M.toneMapping;M.toneMapping=Da;const He=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),ve===!0&&k.setGlobalState(M.clippingPlanes,q),go(T,j,q),C.updateMultisampleRenderTarget(F),C.updateRenderTargetMipmap(F),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let at=0,$e=H.length;at<$e;at++){const vt=H[at],It=vt.object,Lt=vt.geometry,jt=vt.material,Ut=vt.group;if(jt.side===_t&&It.layers.test(q.layers)){const Ge=jt.side;jt.side=di,jt.needsUpdate=!0,Dh(It,j,q,Lt,jt,Ut),jt.side=Ge,jt.needsUpdate=!0,tt=!0}}tt===!0&&(C.updateMultisampleRenderTarget(F),C.updateRenderTargetMipmap(F))}M.setRenderTarget(Oe),M.setClearColor(Z,re),He!==void 0&&(q.viewport=He),M.toneMapping=Fe}function go(T,H,j){const q=H.isScene===!0?H.overrideMaterial:null;for(let F=0,pe=T.length;F<pe;F++){const Oe=T[F],Fe=Oe.object,He=Oe.geometry,tt=q===null?Oe.material:q,at=Oe.group;Fe.layers.test(j.layers)&&Dh(Fe,H,j,He,tt,at)}}function Dh(T,H,j,q,F,pe){T.onBeforeRender(M,H,j,q,F,pe),T.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),F.onBeforeRender(M,H,j,q,T,pe),F.transparent===!0&&F.side===_t&&F.forceSinglePass===!1?(F.side=di,F.needsUpdate=!0,M.renderBufferDirect(j,H,q,F,T,pe),F.side=La,F.needsUpdate=!0,M.renderBufferDirect(j,H,q,F,T,pe),F.side=_t):M.renderBufferDirect(j,H,q,F,T,pe),T.onAfterRender(M,H,j,q,F,pe)}function vo(T,H,j){H.isScene!==!0&&(H=le);const q=Pe.get(T),F=p.state.lights,pe=p.state.shadowsArray,Oe=F.state.version,Fe=Ne.getParameters(T,F.state,pe,H,j),He=Ne.getProgramCacheKey(Fe);let tt=q.programs;q.environment=T.isMeshStandardMaterial?H.environment:null,q.fog=H.fog,q.envMap=(T.isMeshStandardMaterial?V:w).get(T.envMap||q.environment),q.envMapRotation=q.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,tt===void 0&&(T.addEventListener("dispose",ct),tt=new Map,q.programs=tt);let at=tt.get(He);if(at!==void 0){if(q.currentProgram===at&&q.lightsStateVersion===Oe)return Nh(T,Fe),at}else Fe.uniforms=Ne.getUniforms(T),T.onBeforeCompile(Fe,M),at=Ne.acquireProgram(Fe,He),tt.set(He,at),q.uniforms=Fe.uniforms;const $e=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&($e.clippingPlanes=k.uniform),Nh(T,Fe),q.needsLights=kf(T),q.lightsStateVersion=Oe,q.needsLights&&($e.ambientLightColor.value=F.state.ambient,$e.lightProbe.value=F.state.probe,$e.directionalLights.value=F.state.directional,$e.directionalLightShadows.value=F.state.directionalShadow,$e.spotLights.value=F.state.spot,$e.spotLightShadows.value=F.state.spotShadow,$e.rectAreaLights.value=F.state.rectArea,$e.ltc_1.value=F.state.rectAreaLTC1,$e.ltc_2.value=F.state.rectAreaLTC2,$e.pointLights.value=F.state.point,$e.pointLightShadows.value=F.state.pointShadow,$e.hemisphereLights.value=F.state.hemi,$e.directionalShadowMap.value=F.state.directionalShadowMap,$e.directionalShadowMatrix.value=F.state.directionalShadowMatrix,$e.spotShadowMap.value=F.state.spotShadowMap,$e.spotLightMatrix.value=F.state.spotLightMatrix,$e.spotLightMap.value=F.state.spotLightMap,$e.pointShadowMap.value=F.state.pointShadowMap,$e.pointShadowMatrix.value=F.state.pointShadowMatrix),q.currentProgram=at,q.uniformsList=null,at}function Oh(T){if(T.uniformsList===null){const H=T.currentProgram.getUniforms();T.uniformsList=Yo.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function Nh(T,H){const j=Pe.get(T);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function zf(T,H,j,q,F){H.isScene!==!0&&(H=le),C.resetTextureUnits();const pe=H.fog,Oe=q.isMeshStandardMaterial?H.environment:null,Fe=L===null?M.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Lr,He=(q.isMeshStandardMaterial?V:w).get(q.envMap||Oe),tt=q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,at=!!j.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),$e=!!j.morphAttributes.position,vt=!!j.morphAttributes.normal,It=!!j.morphAttributes.color;let Lt=Da;q.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Lt=M.toneMapping);const jt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ut=jt!==void 0?jt.length:0,Ge=Pe.get(q),$a=p.state.lights;if(ve===!0&&(Ie===!0||T!==b)){const Si=T===b&&q.id===E;k.setState(q,T,Si)}let Za=!1;q.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==$a.state.version||Ge.outputColorSpace!==Fe||F.isBatchedMesh&&Ge.batching===!1||!F.isBatchedMesh&&Ge.batching===!0||F.isBatchedMesh&&Ge.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ge.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ge.instancing===!1||!F.isInstancedMesh&&Ge.instancing===!0||F.isSkinnedMesh&&Ge.skinning===!1||!F.isSkinnedMesh&&Ge.skinning===!0||F.isInstancedMesh&&Ge.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ge.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ge.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ge.instancingMorph===!1&&F.morphTexture!==null||Ge.envMap!==He||q.fog===!0&&Ge.fog!==pe||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==k.numPlanes||Ge.numIntersection!==k.numIntersection)||Ge.vertexAlphas!==tt||Ge.vertexTangents!==at||Ge.morphTargets!==$e||Ge.morphNormals!==vt||Ge.morphColors!==It||Ge.toneMapping!==Lt||Ge.morphTargetsCount!==Ut)&&(Za=!0):(Za=!0,Ge.__version=q.version);let Fi=Ge.currentProgram;Za===!0&&(Fi=vo(q,H,F));let Er=!1,Ti=!1,ms=!1;const Rt=Fi.getUniforms(),Ki=Ge.uniforms;if(Te.useProgram(Fi.program)&&(Er=!0,Ti=!0,ms=!0),q.id!==E&&(E=q.id,Ti=!0),Er||b!==T){Te.buffers.depth.getReversed()?(Se.copy(T.projectionMatrix),Jp(Se),Kp(Se),Rt.setValue(O,"projectionMatrix",Se)):Rt.setValue(O,"projectionMatrix",T.projectionMatrix),Rt.setValue(O,"viewMatrix",T.matrixWorldInverse);const Si=Rt.map.cameraPosition;Si!==void 0&&Si.setValue(O,Ve.setFromMatrixPosition(T.matrixWorld)),De.logarithmicDepthBuffer&&Rt.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Rt.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,Ti=!0,ms=!0)}if(F.isSkinnedMesh){Rt.setOptional(O,F,"bindMatrix"),Rt.setOptional(O,F,"bindMatrixInverse");const Si=F.skeleton;Si&&(Si.boneTexture===null&&Si.computeBoneTexture(),Rt.setValue(O,"boneTexture",Si.boneTexture,C))}F.isBatchedMesh&&(Rt.setOptional(O,F,"batchingTexture"),Rt.setValue(O,"batchingTexture",F._matricesTexture,C),Rt.setOptional(O,F,"batchingIdTexture"),Rt.setValue(O,"batchingIdTexture",F._indirectTexture,C),Rt.setOptional(O,F,"batchingColorTexture"),F._colorsTexture!==null&&Rt.setValue(O,"batchingColorTexture",F._colorsTexture,C));const gs=j.morphAttributes;if((gs.position!==void 0||gs.normal!==void 0||gs.color!==void 0)&&Ae.update(F,j,Fi),(Ti||Ge.receiveShadow!==F.receiveShadow)&&(Ge.receiveShadow=F.receiveShadow,Rt.setValue(O,"receiveShadow",F.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Ki.envMap.value=He,Ki.flipEnvMap.value=He.isCubeTexture&&He.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&H.environment!==null&&(Ki.envMapIntensity.value=H.environmentIntensity),Ti&&(Rt.setValue(O,"toneMappingExposure",M.toneMappingExposure),Ge.needsLights&&Bf(Ki,ms),pe&&q.fog===!0&&P.refreshFogUniforms(Ki,pe),P.refreshMaterialUniforms(Ki,q,J,ue,p.state.transmissionRenderTarget[T.id]),Yo.upload(O,Oh(Ge),Ki,C)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Yo.upload(O,Oh(Ge),Ki,C),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Rt.setValue(O,"center",F.center),Rt.setValue(O,"modelViewMatrix",F.modelViewMatrix),Rt.setValue(O,"normalMatrix",F.normalMatrix),Rt.setValue(O,"modelMatrix",F.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Si=q.uniformsGroups;for(let vs=0,Ia=Si.length;vs<Ia;vs++){const zh=Si[vs];z.update(zh,Fi),z.bind(zh,Fi)}}return Fi}function Bf(T,H){T.ambientLightColor.needsUpdate=H,T.lightProbe.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function kf(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(T,H,j){Pe.get(T.texture).__webglTexture=H,Pe.get(T.depthTexture).__webglTexture=j;const q=Pe.get(T);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=j===void 0,q.__autoAllocateDepthBuffer||Ue.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,H){const j=Pe.get(T);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(T,H=0,j=0){L=T,A=H,R=j;let q=!0,F=null,pe=!1,Oe=!1;if(T){const Fe=Pe.get(T);if(Fe.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(O.FRAMEBUFFER,null),q=!1;else if(Fe.__webglFramebuffer===void 0)C.setupRenderTarget(T);else if(Fe.__hasExternalTextures)C.rebindTextures(T,Pe.get(T.texture).__webglTexture,Pe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const at=T.depthTexture;if(Fe.__boundDepthTexture!==at){if(at!==null&&Pe.has(at)&&(T.width!==at.image.width||T.height!==at.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(T)}}const He=T.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Oe=!0);const tt=Pe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(tt[H])?F=tt[H][j]:F=tt[H],pe=!0):T.samples>0&&C.useMultisampledRTT(T)===!1?F=Pe.get(T).__webglMultisampledFramebuffer:Array.isArray(tt)?F=tt[j]:F=tt,D.copy(T.viewport),G.copy(T.scissor),W=T.scissorTest}else D.copy(je).multiplyScalar(J).floor(),G.copy(et).multiplyScalar(J).floor(),W=dt;if(Te.bindFramebuffer(O.FRAMEBUFFER,F)&&q&&Te.drawBuffers(T,F),Te.viewport(D),Te.scissor(G),Te.setScissorTest(W),pe){const Fe=Pe.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+H,Fe.__webglTexture,j)}else if(Oe){const Fe=Pe.get(T.texture),He=H||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Fe.__webglTexture,j||0,He)}E=-1},this.readRenderTargetPixels=function(T,H,j,q,F,pe,Oe){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Pe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Oe!==void 0&&(Fe=Fe[Oe]),Fe){Te.bindFramebuffer(O.FRAMEBUFFER,Fe);try{const He=T.texture,tt=He.format,at=He.type;if(!De.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-q&&j>=0&&j<=T.height-F&&O.readPixels(H,j,q,F,We.convert(tt),We.convert(at),pe)}finally{const He=L!==null?Pe.get(L).__webglFramebuffer:null;Te.bindFramebuffer(O.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(T,H,j,q,F,pe,Oe){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Pe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Oe!==void 0&&(Fe=Fe[Oe]),Fe){const He=T.texture,tt=He.format,at=He.type;if(!De.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=T.width-q&&j>=0&&j<=T.height-F){Te.bindFramebuffer(O.FRAMEBUFFER,Fe);const $e=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,$e),O.bufferData(O.PIXEL_PACK_BUFFER,pe.byteLength,O.STREAM_READ),O.readPixels(H,j,q,F,We.convert(tt),We.convert(at),0);const vt=L!==null?Pe.get(L).__webglFramebuffer:null;Te.bindFramebuffer(O.FRAMEBUFFER,vt);const It=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Zp(O,It,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,$e),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,pe),O.deleteBuffer($e),O.deleteSync(It),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,H=null,j=0){T.isTexture!==!0&&(Ts("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,T=arguments[1]);const q=Math.pow(2,-j),F=Math.floor(T.image.width*q),pe=Math.floor(T.image.height*q),Oe=H!==null?H.x:0,Fe=H!==null?H.y:0;C.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,j,0,0,Oe,Fe,F,pe),Te.unbindTexture()},this.copyTextureToTexture=function(T,H,j=null,q=null,F=0){T.isTexture!==!0&&(Ts("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,T=arguments[1],H=arguments[2],F=arguments[3]||0,j=null);let pe,Oe,Fe,He,tt,at,$e,vt,It;const Lt=T.isCompressedTexture?T.mipmaps[F]:T.image;j!==null?(pe=j.max.x-j.min.x,Oe=j.max.y-j.min.y,Fe=j.isBox3?j.max.z-j.min.z:1,He=j.min.x,tt=j.min.y,at=j.isBox3?j.min.z:0):(pe=Lt.width,Oe=Lt.height,Fe=Lt.depth||1,He=0,tt=0,at=0),q!==null?($e=q.x,vt=q.y,It=q.z):($e=0,vt=0,It=0);const jt=We.convert(H.format),Ut=We.convert(H.type);let Ge;H.isData3DTexture?(C.setTexture3D(H,0),Ge=O.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(C.setTexture2DArray(H,0),Ge=O.TEXTURE_2D_ARRAY):(C.setTexture2D(H,0),Ge=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,H.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,H.unpackAlignment);const $a=O.getParameter(O.UNPACK_ROW_LENGTH),Za=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Fi=O.getParameter(O.UNPACK_SKIP_PIXELS),Er=O.getParameter(O.UNPACK_SKIP_ROWS),Ti=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Lt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Lt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,He),O.pixelStorei(O.UNPACK_SKIP_ROWS,tt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,at);const ms=T.isDataArrayTexture||T.isData3DTexture,Rt=H.isDataArrayTexture||H.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const Ki=Pe.get(T),gs=Pe.get(H),Si=Pe.get(Ki.__renderTarget),vs=Pe.get(gs.__renderTarget);Te.bindFramebuffer(O.READ_FRAMEBUFFER,Si.__webglFramebuffer),Te.bindFramebuffer(O.DRAW_FRAMEBUFFER,vs.__webglFramebuffer);for(let Ia=0;Ia<Fe;Ia++)ms&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Pe.get(T).__webglTexture,F,at+Ia),T.isDepthTexture?(Rt&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Pe.get(H).__webglTexture,F,It+Ia),O.blitFramebuffer(He,tt,pe,Oe,$e,vt,pe,Oe,O.DEPTH_BUFFER_BIT,O.NEAREST)):Rt?O.copyTexSubImage3D(Ge,F,$e,vt,It+Ia,He,tt,pe,Oe):O.copyTexSubImage2D(Ge,F,$e,vt,It+Ia,He,tt,pe,Oe);Te.bindFramebuffer(O.READ_FRAMEBUFFER,null),Te.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Rt?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(Ge,F,$e,vt,It,pe,Oe,Fe,jt,Ut,Lt.data):H.isCompressedArrayTexture?O.compressedTexSubImage3D(Ge,F,$e,vt,It,pe,Oe,Fe,jt,Lt.data):O.texSubImage3D(Ge,F,$e,vt,It,pe,Oe,Fe,jt,Ut,Lt):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,F,$e,vt,pe,Oe,jt,Ut,Lt.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,F,$e,vt,Lt.width,Lt.height,jt,Lt.data):O.texSubImage2D(O.TEXTURE_2D,F,$e,vt,pe,Oe,jt,Ut,Lt);O.pixelStorei(O.UNPACK_ROW_LENGTH,$a),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Za),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Fi),O.pixelStorei(O.UNPACK_SKIP_ROWS,Er),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ti),F===0&&H.generateMipmaps&&O.generateMipmap(Ge),Te.unbindTexture()},this.copyTextureToTexture3D=function(T,H,j=null,q=null,F=0){return T.isTexture!==!0&&(Ts("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,q=arguments[1]||null,T=arguments[2],H=arguments[3],F=arguments[4]||0),Ts('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,H,j,q,F)},this.initRenderTarget=function(T){Pe.get(T).__webglFramebuffer===void 0&&C.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?C.setTextureCube(T,0):T.isData3DTexture?C.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?C.setTexture2DArray(T,0):C.setTexture2D(T,0),Te.unbindTexture()},this.resetState=function(){A=0,R=0,L=null,Te.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return da}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}}class po{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Le(e),this.density=t}clone(){return new po(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Eh{constructor(e,t=1,a=1e3){this.isFog=!0,this.name="",this.color=new Le(e),this.near=t,this.far=a}clone(){return new Eh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class l_ extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class c_{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Hl,this.updateRanges=[],this.version=0,this.uuid=ta()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,a){e*=this.stride,a*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[a+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ta()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),a=new this.constructor(t,this.stride);return a.setUsage(this.usage),a}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ta()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const pi=new I;class Gn{constructor(e,t,a,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=a,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,a=this.data.count;t<a;t++)pi.fromBufferAttribute(this,t),pi.applyMatrix4(e),this.setXYZ(t,pi.x,pi.y,pi.z);return this}applyNormalMatrix(e){for(let t=0,a=this.count;t<a;t++)pi.fromBufferAttribute(this,t),pi.applyNormalMatrix(e),this.setXYZ(t,pi.x,pi.y,pi.z);return this}transformDirection(e){for(let t=0,a=this.count;t<a;t++)pi.fromBufferAttribute(this,t),pi.transformDirection(e),this.setXYZ(t,pi.x,pi.y,pi.z);return this}getComponent(e,t){let a=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(a=Wi(a,this.array)),a}setComponent(e,t,a){return this.normalized&&(a=St(a,this.array)),this.data.array[e*this.data.stride+this.offset+t]=a,this}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Wi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Wi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Wi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Wi(t,this.array)),t}setXY(e,t,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),a=St(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=a,this}setXYZ(e,t,a,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),a=St(a,this.array),r=St(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=a,this.data.array[e+2]=r,this}setXYZW(e,t,a,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),a=St(a,this.array),r=St(r,this.array),s=St(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=a,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let a=0;a<this.count;a++){const r=a*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Gn(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let a=0;a<this.count;a++){const r=a*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Zo extends Fa{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Kr;const Ls=new I,Qr=new I,es=new I,ts=new he,Us=new he,ud=new lt,Jo=new I,Ds=new I,Ko=new I,dd=new he,yc=new he,fd=new he;class Mc extends $t{constructor(e=new Zo){if(super(),this.isSprite=!0,this.type="Sprite",Kr===void 0){Kr=new At;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),a=new c_(t,5);Kr.setIndex([0,1,2,0,2,3]),Kr.setAttribute("position",new Gn(a,3,0,!1)),Kr.setAttribute("uv",new Gn(a,2,3,!1))}this.geometry=Kr,this.material=e,this.center=new he(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qr.setFromMatrixScale(this.matrixWorld),ud.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),es.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qr.multiplyScalar(-es.z);const a=this.material.rotation;let r,s;a!==0&&(s=Math.cos(a),r=Math.sin(a));const o=this.center;Qo(Jo.set(-.5,-.5,0),es,o,Qr,r,s),Qo(Ds.set(.5,-.5,0),es,o,Qr,r,s),Qo(Ko.set(.5,.5,0),es,o,Qr,r,s),dd.set(0,0),yc.set(1,0),fd.set(1,1);let n=e.ray.intersectTriangle(Jo,Ds,Ko,!1,Ls);if(n===null&&(Qo(Ds.set(-.5,.5,0),es,o,Qr,r,s),yc.set(0,1),n=e.ray.intersectTriangle(Jo,Ko,Ds,!1,Ls),n===null))return;const l=e.ray.origin.distanceTo(Ls);l<e.near||l>e.far||t.push({distance:l,point:Ls.clone(),uv:Bi.getInterpolation(Ls,Jo,Ds,Ko,dd,yc,fd,new he),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Qo(i,e,t,a,r,s){ts.subVectors(i,t).addScalar(.5).multiply(a),r!==void 0?(Us.x=s*ts.x-r*ts.y,Us.y=r*ts.x+s*ts.y):Us.copy(ts),i.copy(e),i.x+=Us.x,i.y+=Us.y,i.applyMatrix4(ud)}class h_ extends si{constructor(e=null,t=1,a=1,r,s,o,n,l,c=Ai,h=Ai,u,d){super(null,o,n,l,c,h,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:a},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pd extends Vt{constructor(e,t,a,r=1){super(e,t,a),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const is=new lt,md=new lt,en=[],gd=new ar,u_=new lt,Os=new ee,Ns=new or;class Ga extends ee{constructor(e,t,a){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new pd(new Float32Array(a*16),16),this.instanceColor=null,this.morphTexture=null,this.count=a,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<a;r++)this.setMatrixAt(r,u_)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ar),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let a=0;a<t;a++)this.getMatrixAt(a,is),gd.copy(e.boundingBox).applyMatrix4(is),this.boundingBox.union(gd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new or),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let a=0;a<t;a++)this.getMatrixAt(a,is),Ns.copy(e.boundingSphere).applyMatrix4(is),this.boundingSphere.union(Ns)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const a=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=a.length+1,o=e*s+1;for(let n=0;n<a.length;n++)a[n]=r[o+n]}raycast(e,t){const a=this.matrixWorld,r=this.count;if(Os.geometry=this.geometry,Os.material=this.material,Os.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ns.copy(this.boundingSphere),Ns.applyMatrix4(a),e.ray.intersectsSphere(Ns)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,is),md.multiplyMatrices(a,is),Os.matrixWorld=md,Os.raycast(e,en);for(let o=0,n=en.length;o<n;o++){const l=en[o];l.instanceId=s,l.object=this,t.push(l)}en.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new pd(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const a=t.morphTargetInfluences,r=a.length+1;this.morphTexture===null&&(this.morphTexture=new h_(new Float32Array(r*this.count),r,this.count,ul,ea));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<a.length;c++)o+=a[c];const n=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=n,s.set(a,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class vd extends Fa{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const tn=new I,an=new I,_d=new lt,zs=new Lo,rn=new or,Sc=new I,xd=new I;class d_ extends $t{constructor(e=new At,t=new vd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,a=[0];for(let r=1,s=t.count;r<s;r++)tn.fromBufferAttribute(t,r-1),an.fromBufferAttribute(t,r),a[r]=a[r-1],a[r]+=tn.distanceTo(an);e.setAttribute("lineDistance",new ht(a,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const a=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),rn.copy(a.boundingSphere),rn.applyMatrix4(r),rn.radius+=s,e.ray.intersectsSphere(rn)===!1)return;_d.copy(r).invert(),zs.copy(e.ray).applyMatrix4(_d);const n=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=n*n,c=this.isLineSegments?2:1,h=a.index,u=a.attributes.position;if(h!==null){const d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,_=f-1;g<_;g+=c){const m=h.getX(g),p=h.getX(g+1),y=sn(this,e,zs,l,m,p);y&&t.push(y)}if(this.isLineLoop){const g=h.getX(f-1),_=h.getX(d),m=sn(this,e,zs,l,g,_);m&&t.push(m)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f-1;g<_;g+=c){const m=sn(this,e,zs,l,g,g+1);m&&t.push(m)}if(this.isLineLoop){const g=sn(this,e,zs,l,f-1,d);g&&t.push(g)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const a=e[t[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=a.length;r<s;r++){const o=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function sn(i,e,t,a,r,s){const o=i.geometry.attributes.position;if(tn.fromBufferAttribute(o,r),an.fromBufferAttribute(o,s),t.distanceSqToSegment(tn,an,Sc,xd)>a)return;Sc.applyMatrix4(i.matrixWorld);const n=e.ray.origin.distanceTo(Sc);if(!(n<e.near||n>e.far))return{distance:n,point:xd.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}class Bs extends Fa{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const yd=new lt,wc=new Lo,on=new or,nn=new I;class ks extends $t{constructor(e=new At,t=new Bs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const a=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),on.copy(a.boundingSphere),on.applyMatrix4(r),on.radius+=s,e.ray.intersectsSphere(on)===!1)return;yd.copy(r).invert(),wc.copy(e.ray).applyMatrix4(yd);const n=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=n*n,c=a.index,h=a.attributes.position;if(c!==null){const u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let f=u,g=d;f<g;f++){const _=c.getX(f);nn.fromBufferAttribute(h,_),Md(nn,_,l,r,e,t,this)}}else{const u=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let f=u,g=d;f<g;f++)nn.fromBufferAttribute(h,f),Md(nn,f,l,r,e,t,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const a=e[t[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=a.length;r<s;r++){const o=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Md(i,e,t,a,r,s,o){const n=wc.distanceSqToPoint(i);if(n<t){const l=new I;wc.closestPointToPoint(i,l),l.applyMatrix4(a);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(n),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class ii extends si{constructor(e,t,a,r,s,o,n,l,c){super(e,t,a,r,s,o,n,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class aa{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const a=this.getUtoTmapping(e);return this.getPoint(a,t)}getPoints(e=5){const t=[];for(let a=0;a<=e;a++)t.push(this.getPoint(a/e));return t}getSpacedPoints(e=5){const t=[];for(let a=0;a<=e;a++)t.push(this.getPointAt(a/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let a,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)a=this.getPoint(o/e),s+=a.distanceTo(r),t.push(s),r=a;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const a=this.getLengths();let r=0;const s=a.length;let o;t?o=t:o=e*a[s-1];let n=0,l=s-1,c;for(;n<=l;)if(r=Math.floor(n+(l-n)/2),c=a[r]-o,c<0)n=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,a[r]===o)return r/(s-1);const h=a[r],u=a[r+1]-h,d=(o-h)/u;return(r+d)/(s-1)}getTangent(e,t){let a=e-1e-4,r=e+1e-4;a<0&&(a=0),r>1&&(r=1);const s=this.getPoint(a),o=this.getPoint(r),n=t||(s.isVector2?new he:new I);return n.copy(o).sub(s).normalize(),n}getTangentAt(e,t){const a=this.getUtoTmapping(e);return this.getTangent(a,t)}computeFrenetFrames(e,t){const a=new I,r=[],s=[],o=[],n=new I,l=new lt;for(let f=0;f<=e;f++){const g=f/e;r[f]=this.getTangentAt(g,new I)}s[0]=new I,o[0]=new I;let c=Number.MAX_VALUE;const h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,a.set(1,0,0)),u<=c&&(c=u,a.set(0,1,0)),d<=c&&a.set(0,0,1),n.crossVectors(r[0],a).normalize(),s[0].crossVectors(r[0],n),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),n.crossVectors(r[f-1],r[f]),n.length()>Number.EPSILON){n.normalize();const g=Math.acos(Qt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(n,g))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(Qt(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(n.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],f*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class bc extends aa{constructor(e=0,t=0,a=1,r=1,s=0,o=Math.PI*2,n=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=a,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=n,this.aRotation=l}getPoint(e,t=new he){const a=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const n=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(n),c=this.aY+this.yRadius*Math.sin(n);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return a.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class f_ extends bc{constructor(e,t,a,r,s,o){super(e,t,a,a,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ec(){let i=0,e=0,t=0,a=0;function r(s,o,n,l){i=s,e=n,t=-3*s+3*o-2*n-l,a=2*s-2*o+n+l}return{initCatmullRom:function(s,o,n,l,c){r(o,n,c*(n-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,n,l,c,h,u){let d=(o-s)/c-(n-s)/(c+h)+(n-o)/h,f=(n-o)/h-(l-o)/(h+u)+(l-n)/u;d*=h,f*=h,r(o,n,d,f)},calc:function(s){const o=s*s,n=o*s;return i+e*s+t*o+a*n}}}const ln=new I,Tc=new Ec,Ac=new Ec,Cc=new Ec;class Fs extends aa{constructor(e=[],t=!1,a="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=a,this.tension=r}getPoint(e,t=new I){const a=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let n=Math.floor(o),l=o-n;this.closed?n+=n>0?0:(Math.floor(Math.abs(n)/s)+1)*s:l===0&&n===s-1&&(n=s-2,l=1);let c,h;this.closed||n>0?c=r[(n-1)%s]:(ln.subVectors(r[0],r[1]).add(r[0]),c=ln);const u=r[n%s],d=r[(n+1)%s];if(this.closed||n+2<s?h=r[(n+2)%s]:(ln.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=ln),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Tc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),Ac.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),Cc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Tc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Ac.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Cc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return a.set(Tc.calc(l),Ac.calc(l),Cc.calc(l)),a}copy(e){super.copy(e),this.points=[];for(let t=0,a=e.points.length;t<a;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,a=this.points.length;t<a;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,a=e.points.length;t<a;t++){const r=e.points[t];this.points.push(new I().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Sd(i,e,t,a,r){const s=(a-e)*.5,o=(r-t)*.5,n=i*i,l=i*n;return(2*t-2*a+s+o)*l+(-3*t+3*a-2*s-o)*n+s*i+t}function p_(i,e){const t=1-i;return t*t*e}function m_(i,e){return 2*(1-i)*i*e}function g_(i,e){return i*i*e}function Hs(i,e,t,a){return p_(i,e)+m_(i,t)+g_(i,a)}function v_(i,e){const t=1-i;return t*t*t*e}function __(i,e){const t=1-i;return 3*t*t*i*e}function x_(i,e){return 3*(1-i)*i*i*e}function y_(i,e){return i*i*i*e}function Gs(i,e,t,a,r){return v_(i,e)+__(i,t)+x_(i,a)+y_(i,r)}class wd extends aa{constructor(e=new he,t=new he,a=new he,r=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=a,this.v3=r}getPoint(e,t=new he){const a=t,r=this.v0,s=this.v1,o=this.v2,n=this.v3;return a.set(Gs(e,r.x,s.x,o.x,n.x),Gs(e,r.y,s.y,o.y,n.y)),a}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class M_ extends aa{constructor(e=new I,t=new I,a=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=a,this.v3=r}getPoint(e,t=new I){const a=t,r=this.v0,s=this.v1,o=this.v2,n=this.v3;return a.set(Gs(e,r.x,s.x,o.x,n.x),Gs(e,r.y,s.y,o.y,n.y),Gs(e,r.z,s.z,o.z,n.z)),a}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class bd extends aa{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){const a=t;return e===1?a.copy(this.v2):(a.copy(this.v2).sub(this.v1),a.multiplyScalar(e).add(this.v1)),a}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class S_ extends aa{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){const a=t;return e===1?a.copy(this.v2):(a.copy(this.v2).sub(this.v1),a.multiplyScalar(e).add(this.v1)),a}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ed extends aa{constructor(e=new he,t=new he,a=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=a}getPoint(e,t=new he){const a=t,r=this.v0,s=this.v1,o=this.v2;return a.set(Hs(e,r.x,s.x,o.x),Hs(e,r.y,s.y,o.y)),a}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class cn extends aa{constructor(e=new I,t=new I,a=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=a}getPoint(e,t=new I){const a=t,r=this.v0,s=this.v1,o=this.v2;return a.set(Hs(e,r.x,s.x,o.x),Hs(e,r.y,s.y,o.y),Hs(e,r.z,s.z,o.z)),a}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Td extends aa{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){const a=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),n=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return a.set(Sd(n,l.x,c.x,h.x,u.x),Sd(n,l.y,c.y,h.y,u.y)),a}copy(e){super.copy(e),this.points=[];for(let t=0,a=e.points.length;t<a;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,a=this.points.length;t<a;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,a=e.points.length;t<a;t++){const r=e.points[t];this.points.push(new he().fromArray(r))}return this}}var hn=Object.freeze({__proto__:null,ArcCurve:f_,CatmullRomCurve3:Fs,CubicBezierCurve:wd,CubicBezierCurve3:M_,EllipseCurve:bc,LineCurve:bd,LineCurve3:S_,QuadraticBezierCurve:Ed,QuadraticBezierCurve3:cn,SplineCurve:Td});class w_ extends aa{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const a=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hn[a](t,e))}return this}getPoint(e,t){const a=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=a){const o=r[s]-a,n=this.curves[s],l=n.getLength(),c=l===0?0:1-o/l;return n.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let a=0,r=this.curves.length;a<r;a++)t+=this.curves[a].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let a=0;a<=e;a++)t.push(this.getPoint(a/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let a;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],n=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(n);for(let c=0;c<l.length;c++){const h=l[c];a&&a.equals(h)||(t.push(h),a=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,a=e.curves.length;t<a;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,a=this.curves.length;t<a;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,a=e.curves.length;t<a;t++){const r=e.curves[t];this.curves.push(new hn[r.type]().fromJSON(r))}return this}}class un extends w_{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,a=e.length;t<a;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const a=new bd(this.currentPoint.clone(),new he(e,t));return this.curves.push(a),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,a,r){const s=new Ed(this.currentPoint.clone(),new he(e,t),new he(a,r));return this.curves.push(s),this.currentPoint.set(a,r),this}bezierCurveTo(e,t,a,r,s,o){const n=new wd(this.currentPoint.clone(),new he(e,t),new he(a,r),new he(s,o));return this.curves.push(n),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),a=new Td(t);return this.curves.push(a),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,a,r,s,o){const n=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+n,t+l,a,r,s,o),this}absarc(e,t,a,r,s,o){return this.absellipse(e,t,a,a,r,s,o),this}ellipse(e,t,a,r,s,o,n,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,a,r,s,o,n,l),this}absellipse(e,t,a,r,s,o,n,l){const c=new bc(e,t,a,r,s,o,n,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Th extends At{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,a=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:a,phiLength:r},t=Math.floor(t),r=Qt(r,0,Math.PI*2);const s=[],o=[],n=[],l=[],c=[],h=1/t,u=new I,d=new he,f=new I,g=new I,_=new I;let m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let y=0;y<=t;y++){const S=a+y*h*r,M=Math.sin(S),U=Math.cos(S);for(let A=0;A<=e.length-1;A++){u.x=e[A].x*M,u.y=e[A].y,u.z=e[A].x*U,o.push(u.x,u.y,u.z),d.x=y/t,d.y=A/(e.length-1),n.push(d.x,d.y);const R=l[3*A+0]*M,L=l[3*A+1],E=l[3*A+0]*U;c.push(R,L,E)}}for(let y=0;y<t;y++)for(let S=0;S<e.length-1;S++){const M=S+y*e.length,U=M,A=M+e.length,R=M+e.length+1,L=M+1;s.push(U,A,L),s.push(R,L,A)}this.setIndex(s),this.setAttribute("position",new ht(o,3)),this.setAttribute("uv",new ht(n,2)),this.setAttribute("normal",new ht(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Th(e.points,e.segments,e.phiStart,e.phiLength)}}class Ah extends Th{constructor(e=1,t=1,a=4,r=8){const s=new un;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(a),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:a,radialSegments:r}}static fromJSON(e){return new Ah(e.radius,e.length,e.capSegments,e.radialSegments)}}class br extends At{constructor(e=1,t=32,a=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:a,thetaLength:r},t=Math.max(3,t);const s=[],o=[],n=[],l=[],c=new I,h=new he;o.push(0,0,0),n.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=a+u/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),n.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(n,3)),this.setAttribute("uv",new ht(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new br(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ri extends At{constructor(e=1,t=1,a=1,r=32,s=1,o=!1,n=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:a,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:n,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const h=[],u=[],d=[],f=[];let g=0;const _=[],m=a/2;let p=0;y(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ht(u,3)),this.setAttribute("normal",new ht(d,3)),this.setAttribute("uv",new ht(f,2));function y(){const M=new I,U=new I;let A=0;const R=(t-e)/a;for(let L=0;L<=s;L++){const E=[],b=L/s,D=b*(t-e)+e;for(let G=0;G<=r;G++){const W=G/r,Z=W*l+n,re=Math.sin(Z),Q=Math.cos(Z);U.x=D*re,U.y=-b*a+m,U.z=D*Q,u.push(U.x,U.y,U.z),M.set(re,R,Q).normalize(),d.push(M.x,M.y,M.z),f.push(W,1-b),E.push(g++)}_.push(E)}for(let L=0;L<r;L++)for(let E=0;E<s;E++){const b=_[E][L],D=_[E+1][L],G=_[E+1][L+1],W=_[E][L+1];(e>0||E!==0)&&(h.push(b,D,W),A+=3),(t>0||E!==s-1)&&(h.push(D,G,W),A+=3)}c.addGroup(p,A,0),p+=A}function S(M){const U=g,A=new he,R=new I;let L=0;const E=M===!0?e:t,b=M===!0?1:-1;for(let G=1;G<=r;G++)u.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),g++;const D=g;for(let G=0;G<=r;G++){const W=G/r*l+n,Z=Math.cos(W),re=Math.sin(W);R.x=E*re,R.y=m*b,R.z=E*Z,u.push(R.x,R.y,R.z),d.push(0,b,0),A.x=Z*.5+.5,A.y=re*.5*b+.5,f.push(A.x,A.y),g++}for(let G=0;G<r;G++){const W=U+G,Z=D+G;M===!0?h.push(Z,Z+1,W):h.push(Z+1,Z,W),L+=3}c.addGroup(p,L,M===!0?1:2),p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ri(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ei extends ri{constructor(e=1,t=1,a=32,r=1,s=!1,o=0,n=Math.PI*2){super(0,e,t,a,r,s,o,n),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:a,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:n}}static fromJSON(e){return new Ei(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Vn extends At{constructor(e=[],t=[],a=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:a,detail:r};const s=[],o=[];n(r),c(a),h(),this.setAttribute("position",new ht(s,3)),this.setAttribute("normal",new ht(s.slice(),3)),this.setAttribute("uv",new ht(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function n(y){const S=new I,M=new I,U=new I;for(let A=0;A<t.length;A+=3)f(t[A+0],S),f(t[A+1],M),f(t[A+2],U),l(S,M,U,y)}function l(y,S,M,U){const A=U+1,R=[];for(let L=0;L<=A;L++){R[L]=[];const E=y.clone().lerp(M,L/A),b=S.clone().lerp(M,L/A),D=A-L;for(let G=0;G<=D;G++)G===0&&L===A?R[L][G]=E:R[L][G]=E.clone().lerp(b,G/D)}for(let L=0;L<A;L++)for(let E=0;E<2*(A-L)-1;E++){const b=Math.floor(E/2);E%2===0?(d(R[L][b+1]),d(R[L+1][b]),d(R[L][b])):(d(R[L][b+1]),d(R[L+1][b+1]),d(R[L+1][b]))}}function c(y){const S=new I;for(let M=0;M<s.length;M+=3)S.x=s[M+0],S.y=s[M+1],S.z=s[M+2],S.normalize().multiplyScalar(y),s[M+0]=S.x,s[M+1]=S.y,s[M+2]=S.z}function h(){const y=new I;for(let S=0;S<s.length;S+=3){y.x=s[S+0],y.y=s[S+1],y.z=s[S+2];const M=m(y)/2/Math.PI+.5,U=p(y)/Math.PI+.5;o.push(M,1-U)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){const S=o[y+0],M=o[y+2],U=o[y+4],A=Math.max(S,M,U),R=Math.min(S,M,U);A>.9&&R<.1&&(S<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),U<.2&&(o[y+4]+=1))}}function d(y){s.push(y.x,y.y,y.z)}function f(y,S){const M=y*3;S.x=e[M+0],S.y=e[M+1],S.z=e[M+2]}function g(){const y=new I,S=new I,M=new I,U=new I,A=new he,R=new he,L=new he;for(let E=0,b=0;E<s.length;E+=9,b+=6){y.set(s[E+0],s[E+1],s[E+2]),S.set(s[E+3],s[E+4],s[E+5]),M.set(s[E+6],s[E+7],s[E+8]),A.set(o[b+0],o[b+1]),R.set(o[b+2],o[b+3]),L.set(o[b+4],o[b+5]),U.copy(y).add(S).add(M).divideScalar(3);const D=m(U);_(A,b+0,y,D),_(R,b+2,S,D),_(L,b+4,M,D)}}function _(y,S,M,U){U<0&&y.x===1&&(o[S]=y.x-1),M.x===0&&M.z===0&&(o[S]=U/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vn(e.vertices,e.indices,e.radius,e.details)}}class Vs extends un{constructor(e){super(e),this.uuid=ta(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let a=0,r=this.holes.length;a<r;a++)t[a]=this.holes[a].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,a=e.holes.length;t<a;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,a=this.holes.length;t<a;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,a=e.holes.length;t<a;t++){const r=e.holes[t];this.holes.push(new un().fromJSON(r))}return this}}const b_={triangulate:function(i,e,t=2){const a=e&&e.length,r=a?e[0]*t:i.length;let s=Ad(i,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let n,l,c,h,u,d,f;if(a&&(s=R_(i,e,s,t)),i.length>80*t){n=c=i[0],l=h=i[1];for(let g=t;g<r;g+=t)u=i[g],d=i[g+1],u<n&&(n=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-n,h-l),f=f!==0?32767/f:0}return Ws(s,o,t,n,l,f,0),o}};function Ad(i,e,t,a,r){let s,o;if(r===F_(i,e,t,a)>0)for(s=e;s<t;s+=a)o=Pd(s,i[s],i[s+1],o);else for(s=t-a;s>=e;s-=a)o=Pd(s,i[s],i[s+1],o);return o&&dn(o,o.next)&&(js(o),o=o.next),o}function fr(i,e){if(!i)return i;e||(e=i);let t=i,a;do if(a=!1,!t.steiner&&(dn(t,t.next)||Ot(t.prev,t,t.next)===0)){if(js(t),t=e=t.prev,t===t.next)break;a=!0}else t=t.next;while(a||t!==e);return e}function Ws(i,e,t,a,r,s,o){if(!i)return;!o&&s&&D_(i,a,r,s);let n=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,s?T_(i,a,r,s):E_(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),js(i),i=c.next,n=c.next;continue}if(i=c,i===n){o?o===1?(i=A_(fr(i),e,t),Ws(i,e,t,a,r,s,2)):o===2&&C_(i,e,t,a,r,s):Ws(fr(i),e,t,a,r,s,1);break}}}function E_(i){const e=i.prev,t=i,a=i.next;if(Ot(e,t,a)>=0)return!1;const r=e.x,s=t.x,o=a.x,n=e.y,l=t.y,c=a.y,h=r<s?r<o?r:o:s<o?s:o,u=n<l?n<c?n:c:l<c?l:c,d=r>s?r>o?r:o:s>o?s:o,f=n>l?n>c?n:c:l>c?l:c;let g=a.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&as(r,n,s,l,o,c,g.x,g.y)&&Ot(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function T_(i,e,t,a){const r=i.prev,s=i,o=i.next;if(Ot(r,s,o)>=0)return!1;const n=r.x,l=s.x,c=o.x,h=r.y,u=s.y,d=o.y,f=n<l?n<c?n:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,_=n>l?n>c?n:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=Rc(f,g,e,t,a),y=Rc(_,m,e,t,a);let S=i.prevZ,M=i.nextZ;for(;S&&S.z>=p&&M&&M.z<=y;){if(S.x>=f&&S.x<=_&&S.y>=g&&S.y<=m&&S!==r&&S!==o&&as(n,h,l,u,c,d,S.x,S.y)&&Ot(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=f&&M.x<=_&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&as(n,h,l,u,c,d,M.x,M.y)&&Ot(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=p;){if(S.x>=f&&S.x<=_&&S.y>=g&&S.y<=m&&S!==r&&S!==o&&as(n,h,l,u,c,d,S.x,S.y)&&Ot(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=y;){if(M.x>=f&&M.x<=_&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&as(n,h,l,u,c,d,M.x,M.y)&&Ot(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function A_(i,e,t){let a=i;do{const r=a.prev,s=a.next.next;!dn(r,s)&&Cd(r,a,a.next,s)&&Xs(r,s)&&Xs(s,r)&&(e.push(r.i/t|0),e.push(a.i/t|0),e.push(s.i/t|0),js(a),js(a.next),a=i=s),a=a.next}while(a!==i);return fr(a)}function C_(i,e,t,a,r,s){let o=i;do{let n=o.next.next;for(;n!==o.prev;){if(o.i!==n.i&&z_(o,n)){let l=Rd(o,n);o=fr(o,o.next),l=fr(l,l.next),Ws(o,e,t,a,r,s,0),Ws(l,e,t,a,r,s,0);return}n=n.next}o=o.next}while(o!==i)}function R_(i,e,t,a){const r=[];let s,o,n,l,c;for(s=0,o=e.length;s<o;s++)n=e[s]*a,l=s<o-1?e[s+1]*a:i.length,c=Ad(i,n,l,a,!1),c===c.next&&(c.steiner=!0),r.push(N_(c));for(r.sort(P_),s=0;s<r.length;s++)t=I_(r[s],t);return t}function P_(i,e){return i.x-e.x}function I_(i,e){const t=L_(i,e);if(!t)return e;const a=Rd(t,i);return fr(a,a.next),fr(t,t.next)}function L_(i,e){let t=e,a=-1/0,r;const s=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=s&&d>a&&(a=d,r=t.x<t.next.x?t:t.next,d===s))return r}t=t.next}while(t!==e);if(!r)return null;const n=r,l=r.x,c=r.y;let h=1/0,u;t=r;do s>=t.x&&t.x>=l&&s!==t.x&&as(o<c?s:a,o,l,c,o<c?a:s,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(s-t.x),Xs(t,i)&&(u<h||u===h&&(t.x>r.x||t.x===r.x&&U_(r,t)))&&(r=t,h=u)),t=t.next;while(t!==n);return r}function U_(i,e){return Ot(i.prev,i,e.prev)<0&&Ot(e.next,i,i.next)<0}function D_(i,e,t,a){let r=i;do r.z===0&&(r.z=Rc(r.x,r.y,e,t,a)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,O_(r)}function O_(i){let e,t,a,r,s,o,n,l,c=1;do{for(t=i,i=null,s=null,o=0;t;){for(o++,a=t,n=0,e=0;e<c&&(n++,a=a.nextZ,!!a);e++);for(l=c;n>0||l>0&&a;)n!==0&&(l===0||!a||t.z<=a.z)?(r=t,t=t.nextZ,n--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;t=a}s.nextZ=null,c*=2}while(o>1);return i}function Rc(i,e,t,a,r){return i=(i-t)*r|0,e=(e-a)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function N_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function as(i,e,t,a,r,s,o,n){return(r-o)*(e-n)>=(i-o)*(s-n)&&(i-o)*(a-n)>=(t-o)*(e-n)&&(t-o)*(s-n)>=(r-o)*(a-n)}function z_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!B_(i,e)&&(Xs(i,e)&&Xs(e,i)&&k_(i,e)&&(Ot(i.prev,i,e.prev)||Ot(i,e.prev,e))||dn(i,e)&&Ot(i.prev,i,i.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function dn(i,e){return i.x===e.x&&i.y===e.y}function Cd(i,e,t,a){const r=pn(Ot(i,e,t)),s=pn(Ot(i,e,a)),o=pn(Ot(t,a,i)),n=pn(Ot(t,a,e));return!!(r!==s&&o!==n||r===0&&fn(i,t,e)||s===0&&fn(i,a,e)||o===0&&fn(t,i,a)||n===0&&fn(t,e,a))}function fn(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function pn(i){return i>0?1:i<0?-1:0}function B_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Cd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Xs(i,e){return Ot(i.prev,i,i.next)<0?Ot(i,e,i.next)>=0&&Ot(i,i.prev,e)>=0:Ot(i,e,i.prev)<0||Ot(i,i.next,e)<0}function k_(i,e){let t=i,a=!1;const r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(a=!a),t=t.next;while(t!==i);return a}function Rd(i,e){const t=new Pc(i.i,i.x,i.y),a=new Pc(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,a.next=t,t.prev=a,s.next=a,a.prev=s,a}function Pd(i,e,t,a){const r=new Pc(i,e,t);return a?(r.next=a.next,r.prev=a,a.next.prev=r,a.next=r):(r.prev=r,r.next=r),r}function js(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Pc(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function F_(i,e,t,a){let r=0;for(let s=e,o=t-a;s<t;s+=a)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class qa{static area(e){const t=e.length;let a=0;for(let r=t-1,s=0;s<t;r=s++)a+=e[r].x*e[s].y-e[s].x*e[r].y;return a*.5}static isClockWise(e){return qa.area(e)<0}static triangulateShape(e,t){const a=[],r=[],s=[];Id(e),Ld(a,e);let o=e.length;t.forEach(Id);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Ld(a,t[l]);const n=b_.triangulate(a,r);for(let l=0;l<n.length;l+=3)s.push(n.slice(l,l+3));return s}}function Id(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ld(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Wn extends At{constructor(e=new Vs([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const a=this,r=[],s=[];for(let n=0,l=e.length;n<l;n++){const c=e[n];o(c)}this.setAttribute("position",new ht(r,3)),this.setAttribute("uv",new ht(s,2)),this.computeVertexNormals();function o(n){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:H_;let S,M=!1,U,A,R,L;p&&(S=p.getSpacedPoints(h),M=!0,d=!1,U=p.computeFrenetFrames(h,!1),A=new I,R=new I,L=new I),d||(m=0,f=0,g=0,_=0);const E=n.extractPoints(c);let b=E.shape;const D=E.holes;if(!qa.isClockWise(b)){b=b.reverse();for(let le=0,ne=D.length;le<ne;le++){const ge=D[le];qa.isClockWise(ge)&&(D[le]=ge.reverse())}}const G=qa.triangulateShape(b,D),W=b;for(let le=0,ne=D.length;le<ne;le++){const ge=D[le];b=b.concat(ge)}function Z(le,ne,ge){return ne||console.error("THREE.ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(ne,ge)}const re=b.length,Q=G.length;function ue(le,ne,ge){let O,Ee,Ue;const De=le.x-ne.x,Te=le.y-ne.y,Qe=ge.x-le.x,Pe=ge.y-le.y,C=De*De+Te*Te,w=De*Pe-Te*Qe;if(Math.abs(w)>Number.EPSILON){const V=Math.sqrt(C),ae=Math.sqrt(Qe*Qe+Pe*Pe),oe=ne.x-Te/V,te=ne.y+De/V,Ne=ge.x-Pe/ae,P=ge.y+Qe/ae,B=((Ne-oe)*Pe-(P-te)*Qe)/(De*Pe-Te*Qe);O=oe+De*B-le.x,Ee=te+Te*B-le.y;const X=O*O+Ee*Ee;if(X<=2)return new he(O,Ee);Ue=Math.sqrt(X/2)}else{let V=!1;De>Number.EPSILON?Qe>Number.EPSILON&&(V=!0):De<-Number.EPSILON?Qe<-Number.EPSILON&&(V=!0):Math.sign(Te)===Math.sign(Pe)&&(V=!0),V?(O=-Te,Ee=De,Ue=Math.sqrt(C)):(O=De,Ee=Te,Ue=Math.sqrt(C/2))}return new he(O/Ue,Ee/Ue)}const J=[];for(let le=0,ne=W.length,ge=ne-1,O=le+1;le<ne;le++,ge++,O++)ge===ne&&(ge=0),O===ne&&(O=0),J[le]=ue(W[le],W[ge],W[O]);const _e=[];let Ce,je=J.concat();for(let le=0,ne=D.length;le<ne;le++){const ge=D[le];Ce=[];for(let O=0,Ee=ge.length,Ue=Ee-1,De=O+1;O<Ee;O++,Ue++,De++)Ue===Ee&&(Ue=0),De===Ee&&(De=0),Ce[O]=ue(ge[O],ge[Ue],ge[De]);_e.push(Ce),je=je.concat(Ce)}for(let le=0;le<m;le++){const ne=le/m,ge=f*Math.cos(ne*Math.PI/2),O=g*Math.sin(ne*Math.PI/2)+_;for(let Ee=0,Ue=W.length;Ee<Ue;Ee++){const De=Z(W[Ee],J[Ee],O);Ie(De.x,De.y,-ge)}for(let Ee=0,Ue=D.length;Ee<Ue;Ee++){const De=D[Ee];Ce=_e[Ee];for(let Te=0,Qe=De.length;Te<Qe;Te++){const Pe=Z(De[Te],Ce[Te],O);Ie(Pe.x,Pe.y,-ge)}}}const et=g+_;for(let le=0;le<re;le++){const ne=d?Z(b[le],je[le],et):b[le];M?(R.copy(U.normals[0]).multiplyScalar(ne.x),A.copy(U.binormals[0]).multiplyScalar(ne.y),L.copy(S[0]).add(R).add(A),Ie(L.x,L.y,L.z)):Ie(ne.x,ne.y,0)}for(let le=1;le<=h;le++)for(let ne=0;ne<re;ne++){const ge=d?Z(b[ne],je[ne],et):b[ne];M?(R.copy(U.normals[le]).multiplyScalar(ge.x),A.copy(U.binormals[le]).multiplyScalar(ge.y),L.copy(S[le]).add(R).add(A),Ie(L.x,L.y,L.z)):Ie(ge.x,ge.y,u/h*le)}for(let le=m-1;le>=0;le--){const ne=le/m,ge=f*Math.cos(ne*Math.PI/2),O=g*Math.sin(ne*Math.PI/2)+_;for(let Ee=0,Ue=W.length;Ee<Ue;Ee++){const De=Z(W[Ee],J[Ee],O);Ie(De.x,De.y,u+ge)}for(let Ee=0,Ue=D.length;Ee<Ue;Ee++){const De=D[Ee];Ce=_e[Ee];for(let Te=0,Qe=De.length;Te<Qe;Te++){const Pe=Z(De[Te],Ce[Te],O);M?Ie(Pe.x,Pe.y+S[h-1].y,S[h-1].x+ge):Ie(Pe.x,Pe.y,u+ge)}}}dt(),ie();function dt(){const le=r.length/3;if(d){let ne=0,ge=re*ne;for(let O=0;O<Q;O++){const Ee=G[O];Se(Ee[2]+ge,Ee[1]+ge,Ee[0]+ge)}ne=h+m*2,ge=re*ne;for(let O=0;O<Q;O++){const Ee=G[O];Se(Ee[0]+ge,Ee[1]+ge,Ee[2]+ge)}}else{for(let ne=0;ne<Q;ne++){const ge=G[ne];Se(ge[2],ge[1],ge[0])}for(let ne=0;ne<Q;ne++){const ge=G[ne];Se(ge[0]+re*h,ge[1]+re*h,ge[2]+re*h)}}a.addGroup(le,r.length/3-le,0)}function ie(){const le=r.length/3;let ne=0;ve(W,ne),ne+=W.length;for(let ge=0,O=D.length;ge<O;ge++){const Ee=D[ge];ve(Ee,ne),ne+=Ee.length}a.addGroup(le,r.length/3-le,1)}function ve(le,ne){let ge=le.length;for(;--ge>=0;){const O=ge;let Ee=ge-1;Ee<0&&(Ee=le.length-1);for(let Ue=0,De=h+m*2;Ue<De;Ue++){const Te=re*Ue,Qe=re*(Ue+1),Pe=ne+O+Te,C=ne+Ee+Te,w=ne+Ee+Qe,V=ne+O+Qe;qe(Pe,C,w,V)}}}function Ie(le,ne,ge){l.push(le),l.push(ne),l.push(ge)}function Se(le,ne,ge){Ve(le),Ve(ne),Ve(ge);const O=r.length/3,Ee=y.generateTopUV(a,r,O-3,O-2,O-1);Je(Ee[0]),Je(Ee[1]),Je(Ee[2])}function qe(le,ne,ge,O){Ve(le),Ve(ne),Ve(O),Ve(ne),Ve(ge),Ve(O);const Ee=r.length/3,Ue=y.generateSideWallUV(a,r,Ee-6,Ee-3,Ee-2,Ee-1);Je(Ue[0]),Je(Ue[1]),Je(Ue[3]),Je(Ue[1]),Je(Ue[2]),Je(Ue[3])}function Ve(le){r.push(l[le*3+0]),r.push(l[le*3+1]),r.push(l[le*3+2])}function Je(le){s.push(le.x),s.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,a=this.parameters.options;return G_(t,a,e)}static fromJSON(e,t){const a=[];for(let s=0,o=e.shapes.length;s<o;s++){const n=t[e.shapes[s]];a.push(n)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new hn[r.type]().fromJSON(r)),new Wn(a,e.options)}}const H_={generateTopUV:function(i,e,t,a,r){const s=e[t*3],o=e[t*3+1],n=e[a*3],l=e[a*3+1],c=e[r*3],h=e[r*3+1];return[new he(s,o),new he(n,l),new he(c,h)]},generateSideWallUV:function(i,e,t,a,r,s){const o=e[t*3],n=e[t*3+1],l=e[t*3+2],c=e[a*3],h=e[a*3+1],u=e[a*3+2],d=e[r*3],f=e[r*3+1],g=e[r*3+2],_=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(n-h)<Math.abs(o-c)?[new he(o,1-l),new he(c,1-u),new he(d,1-g),new he(_,1-p)]:[new he(n,1-l),new he(h,1-u),new he(f,1-g),new he(m,1-p)]}};function G_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let a=0,r=i.length;a<r;a++){const s=i[a];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Ch extends Vn{constructor(e=1,t=0){const a=(1+Math.sqrt(5))/2,r=[-1,a,0,1,a,0,-1,-a,0,1,-a,0,0,-1,a,0,1,a,0,-1,-a,0,1,-a,a,0,-1,a,0,1,-a,0,-1,-a,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ch(e.radius,e.detail)}}class Xn extends Vn{constructor(e=1,t=0){const a=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(a,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Xn(e.radius,e.detail)}}class Pa extends At{constructor(e=.5,t=1,a=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:a,phiSegments:r,thetaStart:s,thetaLength:o},a=Math.max(3,a),r=Math.max(1,r);const n=[],l=[],c=[],h=[];let u=e;const d=(t-e)/r,f=new I,g=new he;for(let _=0;_<=r;_++){for(let m=0;m<=a;m++){const p=s+m/a*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<r;_++){const m=_*(a+1);for(let p=0;p<a;p++){const y=p+m,S=y,M=y+a+1,U=y+a+2,A=y+1;n.push(S,M,A),n.push(M,U,A)}}this.setIndex(n),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(c,3)),this.setAttribute("uv",new ht(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pa(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Rh extends At{constructor(e=new Vs([new he(0,.5),new he(-.5,-.5),new he(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const a=[],r=[],s=[],o=[];let n=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(n,l,h),n+=l,l=0;this.setIndex(a),this.setAttribute("position",new ht(r,3)),this.setAttribute("normal",new ht(s,3)),this.setAttribute("uv",new ht(o,2));function c(h){const u=r.length/3,d=h.extractPoints(t);let f=d.shape;const g=d.holes;qa.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const y=g[m];qa.isClockWise(y)===!0&&(g[m]=y.reverse())}const _=qa.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const y=g[m];f=f.concat(y)}for(let m=0,p=f.length;m<p;m++){const y=f[m];r.push(y.x,y.y,0),s.push(0,0,1),o.push(y.x,y.y)}for(let m=0,p=_.length;m<p;m++){const y=_[m],S=y[0]+u,M=y[1]+u,U=y[2]+u;a.push(S,M,U),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return V_(t,e)}static fromJSON(e,t){const a=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=t[e.shapes[r]];a.push(o)}return new Rh(a,e.curveSegments)}}function V_(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,a=i.length;t<a;t++){const r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}class Di extends At{constructor(e=1,t=32,a=16,r=0,s=Math.PI*2,o=0,n=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:a,phiStart:r,phiLength:s,thetaStart:o,thetaLength:n},t=Math.max(3,Math.floor(t)),a=Math.max(2,Math.floor(a));const l=Math.min(o+n,Math.PI);let c=0;const h=[],u=new I,d=new I,f=[],g=[],_=[],m=[];for(let p=0;p<=a;p++){const y=[],S=p/a;let M=0;p===0&&o===0?M=.5/t:p===a&&l===Math.PI&&(M=-.5/t);for(let U=0;U<=t;U++){const A=U/t;u.x=-e*Math.cos(r+A*s)*Math.sin(o+S*n),u.y=e*Math.cos(o+S*n),u.z=e*Math.sin(r+A*s)*Math.sin(o+S*n),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(A+M,1-S),y.push(c++)}h.push(y)}for(let p=0;p<a;p++)for(let y=0;y<t;y++){const S=h[p][y+1],M=h[p][y],U=h[p+1][y],A=h[p+1][y+1];(p!==0||o>0)&&f.push(S,M,A),(p!==a-1||l<Math.PI)&&f.push(M,U,A)}this.setIndex(f),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(_,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Di(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class mo extends At{constructor(e=1,t=.4,a=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:a,tubularSegments:r,arc:s},a=Math.floor(a),r=Math.floor(r);const o=[],n=[],l=[],c=[],h=new I,u=new I,d=new I;for(let f=0;f<=a;f++)for(let g=0;g<=r;g++){const _=g/r*s,m=f/a*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),n.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/r),c.push(f/a)}for(let f=1;f<=a;f++)for(let g=1;g<=r;g++){const _=(r+1)*f+g-1,m=(r+1)*(f-1)+g-1,p=(r+1)*(f-1)+g,y=(r+1)*f+g;o.push(_,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new ht(n,3)),this.setAttribute("normal",new ht(l,3)),this.setAttribute("uv",new ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mo(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class na extends At{constructor(e=new cn(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,a=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:a,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const n=new I,l=new I,c=new he;let h=new I;const u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new ht(u,3)),this.setAttribute("normal",new ht(d,3)),this.setAttribute("uv",new ht(f,2));function _(){for(let S=0;S<t;S++)m(S);m(s===!1?t:0),y(),p()}function m(S){h=e.getPointAt(S/t,h);const M=o.normals[S],U=o.binormals[S];for(let A=0;A<=r;A++){const R=A/r*Math.PI*2,L=Math.sin(R),E=-Math.cos(R);l.x=E*M.x+L*U.x,l.y=E*M.y+L*U.y,l.z=E*M.z+L*U.z,l.normalize(),d.push(l.x,l.y,l.z),n.x=h.x+a*l.x,n.y=h.y+a*l.y,n.z=h.z+a*l.z,u.push(n.x,n.y,n.z)}}function p(){for(let S=1;S<=t;S++)for(let M=1;M<=r;M++){const U=(r+1)*(S-1)+(M-1),A=(r+1)*S+(M-1),R=(r+1)*S+M,L=(r+1)*(S-1)+M;g.push(U,A,L),g.push(A,R,L)}}function y(){for(let S=0;S<=t;S++)for(let M=0;M<=r;M++)c.x=S/t,c.y=M/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new na(new hn[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class ai extends Fa{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qh,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}const Ud={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class W_{constructor(e,t,a){const r=this;let s=!1,o=0,n=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=a,this.itemStart=function(h){n++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,n),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,n),o===n&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const X_=new W_;class Ic{constructor(e){this.manager=e!==void 0?e:X_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const a=this;return new Promise(function(r,s){a.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Ic.DEFAULT_MATERIAL_NAME="__DEFAULT";class j_ extends Ic{constructor(e){super(e)}load(e,t,a,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Ud.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;const n=Es("img");function l(){h(),Ud.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),r&&r(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){n.removeEventListener("load",l,!1),n.removeEventListener("error",c,!1)}return n.addEventListener("load",l,!1),n.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(n.crossOrigin=this.crossOrigin),s.manager.itemStart(e),n.src=e,n}}class q_ extends Ic{constructor(e){super(e)}load(e,t,a,r){const s=new si,o=new j_(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(n){s.image=n,s.needsUpdate=!0,t!==void 0&&t(s)},a,r),s}}class Lc extends $t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Y_ extends Lc{constructor(e,t,a){super(e,a),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Uc=new lt,Dd=new I,Od=new I;class Nd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hc,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,a=this.matrix;Dd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dd),Od.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Od),t.updateMatrixWorld(),Uc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uc),a.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),a.multiply(Uc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const zd=new lt,qs=new I,Dc=new I;class $_ extends Nd{constructor(){super(new Pi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new he(4,2),this._viewportCount=6,this._viewports=[new Et(2,1,1,1),new Et(0,1,1,1),new Et(3,1,1,1),new Et(1,1,1,1),new Et(3,0,1,1),new Et(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){const a=this.camera,r=this.matrix,s=e.distance||a.far;s!==a.far&&(a.far=s,a.updateProjectionMatrix()),qs.setFromMatrixPosition(e.matrixWorld),a.position.copy(qs),Dc.copy(a.position),Dc.add(this._cubeDirections[t]),a.up.copy(this._cubeUps[t]),a.lookAt(Dc),a.updateMatrixWorld(),r.makeTranslation(-qs.x,-qs.y,-qs.z),zd.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zd)}}class rs extends Lc{constructor(e,t,a=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=a,this.decay=r,this.shadow=new $_}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Z_ extends Nd{constructor(){super(new Du(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Oc extends Lc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new Z_}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class J_{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Bd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Bd();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Bd(){return performance.now()}const kd=new lt;class K_{constructor(e,t,a=0,r=1/0){this.ray=new Lo(e,t),this.near=a,this.far=r,this.camera=null,this.layers=new Jl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return kd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kd),this}intersectObject(e,t=!0,a=[]){return Nc(e,this,a,t),a.sort(Fd),a}intersectObjects(e,t=!0,a=[]){for(let r=0,s=e.length;r<s;r++)Nc(e[r],this,a,t);return a.sort(Fd),a}}function Fd(i,e){return i.distance-e.distance}function Nc(i,e,t,a){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&a===!0){const s=i.children;for(let o=0,n=s.length;o<n;o++)Nc(s[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yn}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yn);const pr=(i,e,t)=>{const a=document.createElement("canvas");a.width=i,a.height=e,t(a.getContext("2d"),i,e);const r=new ii(a);return r.colorSpace=Ct,r},Tt=(()=>{let i=7;return()=>(i=i*16807%2147483647)/2147483647})();function Ys(i,e,t,a,r,s){i.strokeStyle=a;for(let o=0;o<r;o++){let n=Tt()*e,l=Tt()*t,c=Tt()*6.3;i.lineWidth=s*(.4+Tt()),i.beginPath(),i.moveTo(n,l);for(let h=0;h<40;h++)c+=(Tt()-.5)*.9,n+=Math.cos(c)*12,l+=Math.sin(c)*12,i.lineTo(n,l),Tt()<.05&&(i.lineWidth*=.7);i.stroke()}}function Hd(i,e,t,a,r=22){const s="\u16A0\u16A2\u16A6\u16A8\u16B1\u16B2\u16B7\u16B9\u16BA\u16BE\u16C1\u16C3\u16C7\u16C8\u16C9\u16CA\u16CF\u16D2\u16D6\u16D7\u25EC\u263E\u2299\u232C";i.fillStyle=t,i.font=`bold ${r}px serif`,i.textAlign="center",i.textBaseline="middle";for(let o=0;o<a;o++)i.save(),i.rotate(o/a*6.283),i.fillText(s[o%s.length],0,-e),i.restore()}function zc(i,e,t,a){const r=new At,s=new Float32Array(e*3);for(let l=0;l<e;l++)s[l*3]=(Tt()-.5)*t,s[l*3+1]=Tt()*4,s[l*3+2]=(Tt()-.5)*t*.8;r.setAttribute("position",new Vt(s,3));const o=pr(64,64,(l,c)=>{const h=l.createRadialGradient(32,32,0,32,32,30);h.addColorStop(0,"rgba(255,255,255,1)"),h.addColorStop(.3,"rgba(255,255,255,.5)"),h.addColorStop(1,"rgba(255,255,255,0)"),l.fillStyle=h,l.fillRect(0,0,c,c)}),n=new ks(r,new Bs({map:o,color:a,size:.12,transparent:!0,opacity:.8,blending:Be,depthWrite:!1}));return i.add(n),l=>{for(let c=0;c<e;c++)s[c*3+1]+=l*(.25+c%5*.08),s[c*3]+=Math.sin(s[c*3+1]*2+c)*l*.05,s[c*3+1]>4&&(s[c*3+1]=0);r.attributes.position.needsUpdate=!0}}function Bc(i,e,t,a){const r=pr(256,256,(o,n,l)=>{for(let c=0;c<40;c++){const h=Tt()*n,u=Tt()*l,d=30+Tt()*60,f=o.createRadialGradient(h,u,0,h,u,d);f.addColorStop(0,"rgba(255,255,255,.25)"),f.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=f,o.fillRect(0,0,n,l)}});r.wrapS=r.wrapT=ha;const s=new ee(new Ke(26,20),new ke({map:r,color:e,transparent:!0,opacity:a,depthWrite:!1}));return s.rotation.x=-Math.PI/2,s.position.y=t,s.renderOrder=8,i.add(s),o=>{r.offset.set(o*.01,o*.006)}}function kc(i,e,t,a,r,s,o=.015,n=20){const l=pr(256,256,h=>{h.translate(128,128),h.strokeStyle="#fff",h.shadowColor="#fff",h.shadowBlur=8,h.lineWidth=3,h.beginPath(),h.arc(0,0,120,0,7),h.stroke(),h.lineWidth=1.5,h.beginPath(),h.arc(0,0,96,0,7),h.stroke(),Hd(h,108,"#fff",n,16)}),c=new ee(new Ke(a*2,a*2),new ke({map:l,color:r,transparent:!0,opacity:s,blending:Be,depthWrite:!1}));return c.rotation.x=-Math.PI/2,c.position.set(e,o,t),c.renderOrder=3,i.add(c),c}function Q_(i,e,t){const a=[],r=[];for(const s of["me","opp"])for(let o=0;o<5;o++)r.push(t(s,o));if(e.fog=new po(i===2?395796:525578,.035),i===1){e.background=new Le(459783);const s=pr(1024,1024,(d,f,g)=>{d.fillStyle="#211a18",d.fillRect(0,0,f,g);for(let _=0;_<3e3;_++)d.fillStyle=`rgba(${60+Tt()*40},${50+Tt()*30},${45+Tt()*25},${Tt()*.25})`,d.fillRect(Tt()*f,Tt()*g,2+Tt()*8,2+Tt()*8);Ys(d,f,g,"rgba(0,0,0,.6)",40,3),Ys(d,f,g,"rgba(255,80,30,.35)",10,2),d.translate(f/2,g/2),d.strokeStyle="rgba(160,40,30,.55)",d.lineWidth=4,d.beginPath(),d.ellipse(0,0,470,400,0,0,7),d.stroke(),Hd(d,440,"rgba(200,70,40,.55)",36,26)}),o=new Vs;for(let d=0;d<=11;d++){const f=d/11*6.283,g=1+(d%2?-.04:.03),_=Math.cos(f)*6.2*g,m=Math.sin(f)*5*g;d?o.lineTo(_,m):o.moveTo(_,m)}const n=new ee(new Wn(o,{depth:.5,bevelEnabled:!0,bevelSize:.12,bevelThickness:.1,bevelSegments:2}),new ai({map:s,roughness:.85,metalness:.15}));s.repeat.set(1/12.4,1/10),s.offset.set(.5,.5),n.rotation.x=-Math.PI/2,n.position.y=-.5,e.add(n);const l=new ai({color:14207144,roughness:.7}),c=new ai({color:2762276,roughness:.4,metalness:.9});for(let d=0;d<14;d++){const f=d/14*6.283+.1,g=new ee(new mo(1.1,.07,6,14,2.2),l);g.position.set(Math.cos(f)*6.6,-.1,Math.sin(f)*5.4),g.rotation.y=-f,g.rotation.z=.3,e.add(g);const _=new ee(new Ei(.08,.9,5),c);_.position.set(Math.cos(f+.22)*6.1,.35,Math.sin(f+.22)*4.9),e.add(_)}for(const d of r){const f=new ee(new Pa(.52,.7,24),new ke({color:16732192,transparent:!0,opacity:.55,blending:Be,depthWrite:!1}));f.rotation.x=-Math.PI/2,f.scale.set(1,1.35,1),f.position.set(d.x,.011,d.z),e.add(f);const g=new ee(new br(.62,24),new ke({color:328195,transparent:!0,opacity:.55,depthWrite:!1}));g.rotation.x=-Math.PI/2,g.scale.set(1,1.35,1),g.position.set(d.x,.008,d.z),e.add(g),a.push(_=>f.material.opacity=.4+.2*Math.sin(_*2+d.x))}for(const[d,f]of[[-5.6,3.2],[5.6,3.2],[-5.6,-3.2],[5.6,-3.2],[0,4.6],[0,-4.6]]){const g=new ee(new ri(.09,.11,.5,8),l);g.position.set(d,.25,f),e.add(g);const _=new ee(new Di(.07,8,8),new ke({color:16752704}));_.position.set(d,.58,f),e.add(_);const m=new rs(16740400,2.2,5,1.6);m.position.set(d,.8,f),e.add(m),a.push(p=>{m.intensity=1.8+Math.sin(p*13+d)*.3+Math.sin(p*7.3+f)*.3,_.scale.y=1.2+Math.sin(p*11+d)*.3})}const h=zc(e,160,14,16738858),u=Bc(e,6955056,.25,.35);a.push((d,f)=>{h(f),u(d)})}if(i===2){e.background=new Le(198157);const s=new Ke(40,30,120,90),o=new ee(s,new ai({color:661030,roughness:.15,metalness:.9}));o.rotation.x=-Math.PI/2,o.position.y=-.35,e.add(o);const n=s.attributes.position,l=n.array.slice();a.push(m=>{for(let p=0;p<n.count;p++){const y=l[p*3],S=l[p*3+1];n.array[p*3+2]=Math.sin(y*.6+m*.8)*.06+Math.cos(S*.7+m*.6)*.05}n.needsUpdate=!0,s.computeVertexNormals()});const c=new ai({color:1843760,roughness:.8,metalness:.2});for(const m of r){const p=new ee(new ri(.85,.55,.4,9),c);p.position.set(m.x,-.21,m.z),p.scale.z=1.25,e.add(p);const y=kc(e,m.x,m.z,.95,m.z>0?8376575:11563263,.55,.006);a.push(S=>{y.rotation.z+=.003,p.position.y=-.21+Math.sin(S*1.2+m.x)*.01})}const h=kc(e,0,0,3.2,6267135,.35,-.2,36),u=kc(e,0,0,5.2,9068799,.22,-.25,48);a.push(()=>{h.rotation.z-=.0015,u.rotation.z+=.001});const d=new ee(new br(2.2,48),new ke({color:13623551,fog:!1}));d.position.set(-6,7,-16),e.add(d);const f=new Oc(10139903,1.2);f.position.set(-6,8,-10),e.add(f);const g=zc(e,120,14,9425151),_=Bc(e,10137824,.15,.3);a.push((m,p)=>{g(p),_(m)})}if(i===3){e.background=new Le(656389);const s=pr(1024,1024,(p,y,S)=>{const M=p.createRadialGradient(y/2,S/2,50,y/2,S/2,620);M.addColorStop(0,"#3a1a1c"),M.addColorStop(1,"#120808"),p.fillStyle=M,p.fillRect(0,0,y,S);for(let U=0;U<2500;U++)p.fillStyle=`rgba(${90+Tt()*60},${30+Tt()*20},${30+Tt()*20},${Tt()*.15})`,p.beginPath(),p.arc(Tt()*y,Tt()*S,2+Tt()*10,0,7),p.fill();Ys(p,y,S,"rgba(20,0,0,.7)",50,4)}),o=pr(1024,1024,(p,y,S)=>{p.fillStyle="#000",p.fillRect(0,0,y,S),p.shadowColor="#f30",p.shadowBlur=6,Ys(p,y,S,"rgba(255,60,30,.9)",26,2.5)}),n=new ee(new br(9,64),new ai({map:s,emissiveMap:o,emissive:16724e3,emissiveIntensity:.6,roughness:.6}));n.rotation.x=-Math.PI/2,n.scale.y=.8,e.add(n),a.push(p=>n.material.emissiveIntensity=.35+.35*Math.max(0,Math.sin(p*1.6))**3);const l=pr(512,256,(p,y,S)=>{p.translate(y/2,S/2),p.fillStyle="#d8c8b0",p.beginPath(),p.ellipse(0,0,250,100,0,0,7),p.fill();const M=p.createRadialGradient(0,0,10,0,0,90);M.addColorStop(0,"#000"),M.addColorStop(.25,"#300"),M.addColorStop(.6,"#c02010"),M.addColorStop(1,"#ff8040"),p.fillStyle=M,p.beginPath(),p.arc(0,0,90,0,7),p.fill(),p.fillStyle="#000",p.beginPath(),p.ellipse(0,0,14,70,0,0,7),p.fill(),p.strokeStyle="#2a0808",p.lineWidth=14,p.beginPath(),p.ellipse(0,0,250,100,0,0,7),p.stroke(),Ys(p,0,0,"rgba(180,20,20,.5)",0,1)}),c=new ee(new Ke(3.4,1.7),new ke({map:l,transparent:!0,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.y=.01,c.renderOrder=2,e.add(c);const h=new ai({color:3806744,roughness:.7}),u=new ee(new Di(1,24,12,0,6.283,0,1.2),h),d=u.clone();for(const[p,y]of[[u,1],[d,-1]])p.scale.set(1.8,.25,.5),p.position.set(0,-.05,y*.75),e.add(p);a.push(p=>{const y=.62+.12*Math.sin(p*.5);u.position.z=y+.1,d.position.z=-y-.1});for(const p of r){const y=new ee(new Pa(.55,.66,7),new ke({color:16726560,transparent:!0,opacity:.5,blending:Be,depthWrite:!1}));y.rotation.x=-Math.PI/2,y.scale.set(1,1.35,1),y.position.set(p.x,.012,p.z),e.add(y),a.push(S=>y.material.opacity=.3+.3*Math.max(0,Math.sin(S*1.6))**2)}const f=new ai({color:16734752,emissive:16726544,emissiveIntensity:1.2,roughness:.3,metalness:.2});for(let p=0;p<10;p++){const y=p/10*6.283,S=new ee(new Xn(.18),f);e.add(S),a.push(M=>{const U=y+M*.15;S.position.set(Math.cos(U)*6.4,1.2+Math.sin(M*1.3+p)*.25,Math.sin(U)*4.6),S.rotation.y=M*1.5+p})}const g=new rs(16728096,3,8);g.position.set(0,1.5,0),e.add(g);const _=zc(e,140,14,16728096),m=Bc(e,6295576,.3,.3);a.push((p,y)=>{_(y),m(p)})}return(s,o)=>a.forEach(n=>n(s,o))}function ss(i,e=!1){const t=i[0].index!==null,a=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},n=i[0].morphTargetsRelative,l=new At;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!a.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(n!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(const h in s){const u=Gd(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);const g=Gd(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Gd(i){let e,t,a,r=-1,s=0;for(let c=0;c<i.length;++c){const h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(a===void 0&&(a=h.normalized),a!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}const o=new e(s),n=new Vt(o,t,a);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){const _=h.getComponent(d,g);n.setComponent(d+u,g,_)}}else o.set(h.array,l);l+=h.count*t}return r!==void 0&&(n.gpuType=r),n}let Fc=11;const xt=()=>(Fc=Fc*16807%2147483647)/2147483647,rt=(i,e)=>i+(e-i)*xt(),ra=(i,e,t,a=!0)=>{const r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);const s=new ii(r);return a&&(s.colorSpace=Ct),s.anisotropy=4,s},Hc="#d8ccb0";function mr(i,e,t,a,r,s,o){for(let n=0;n<a;n++)i.fillStyle=r(),i.globalAlpha=xt()*s,i.beginPath(),i.arc(xt()*e,xt()*t,1+xt()*o,0,7),i.fill();i.globalAlpha=1}function mn(i,e,t,a,r,s,o){i.strokeStyle=r,i.shadowColor=o||"transparent",i.shadowBlur=o?8:0;for(let n=0;n<a;n++){let l=xt()*e,c=xt()*t,h=xt()*6.3;i.lineWidth=s*(.5+xt()),i.beginPath(),i.moveTo(l,c);for(let u=0;u<14;u++)h+=(xt()-.5)*1.1,l+=Math.cos(h)*rt(8,22),c+=Math.sin(h)*rt(8,22),i.lineTo(l,c);i.stroke()}i.shadowBlur=0}const ex=()=>{const i=ra(1024,1024,(e,t,a)=>{e.fillStyle="#15100e",e.fillRect(0,0,t,a),mr(e,t,a,5e3,()=>`rgb(${40+xt()*40},${30+xt()*25},${26+xt()*20})`,.35,9),mr(e,t,a,900,()=>"#050303",.6,14),mr(e,t,a,160,()=>Hc,.5,2.5),mn(e,t,a,22,"#050202",3),mn(e,t,a,9,"rgba(255,60,30,.55)",1.6,"#f33")});return i.wrapS=i.wrapT=ha,i.repeat.set(.12,.12),i},Vd=(i=1)=>{const e=ra(256,256,(t,a,r)=>{t.fillStyle=`rgb(${52*i},${48*i},${50*i})`,t.fillRect(0,0,a,r),mr(t,a,r,1800,()=>`rgb(${70*i+xt()*40},${66*i+xt()*36},${68*i+xt()*36})`,.3,4),mr(t,a,r,140,()=>"#26402c",.35,6),mn(t,a,r,7,"#0a090c",1.6)});return e.wrapS=e.wrapT=ha,e},gn=(i,e="rgba(0,0,0,0)")=>ra(128,128,t=>{const a=t.createRadialGradient(64,64,0,64,64,64);a.addColorStop(0,i),a.addColorStop(1,e),t.fillStyle=a,t.fillRect(0,0,128,128)}),tx=()=>ra(256,330,(i,e,t)=>{i.fillStyle="#222126",i.fillRect(0,0,e,t),mr(i,e,t,1500,()=>`rgb(${60+xt()*40},${56+xt()*36},${62+xt()*36})`,.25,3),mn(i,e,t,4,"#07060a",1.5),i.strokeStyle="rgba(216,204,176,.75)",i.lineWidth=4,i.strokeRect(12,12,e-24,t-24),i.lineWidth=2,i.strokeRect(22,22,e-44,t-44);for(const[a,r,s,o]of[[22,22,1,1],[e-22,22,-1,1],[22,t-22,1,-1],[e-22,t-22,-1,-1]])i.beginPath(),i.moveTo(a,r+o*46),i.quadraticCurveTo(a,r,a+s*46,r),i.stroke(),i.beginPath(),i.arc(a+s*20,r+o*20,6,0,7),i.stroke();i.save(),i.translate(e/2,t/2),i.strokeStyle="rgba(176,24,40,.8)",i.shadowColor="#f33",i.shadowBlur=8,i.lineWidth=4,i.beginPath(),i.moveTo(-62,0),i.quadraticCurveTo(0,-48,62,0),i.quadraticCurveTo(0,48,-62,0),i.stroke(),i.beginPath(),i.arc(0,0,20,0,7),i.stroke(),i.fillStyle="#b01828",i.beginPath(),i.arc(0,0,8,0,7),i.fill(),i.lineWidth=2,i.beginPath();for(let a=0;a<12;a+=.2)i.lineTo(Math.cos(a)*(60+a*2.2),Math.sin(a)*(60+a*2.2)*0+0);i.stroke(),i.restore(),i.fillStyle="rgba(216,204,176,.6)",i.font="20px serif",i.textAlign="center";for(let a=0;a<7;a++)i.fillText("\u16A0\u16A2\u16A6\u16A8\u16B1\u16B2\u16B7"[a],34+a*((e-68)/6),t-38),i.fillText("\u16C9\u16CA\u16CF\u16D2\u16D6\u16D7\u16C7"[a],34+a*((e-68)/6),50)}),Wd=()=>ra(512,512,(i,e,t)=>{i.fillStyle="#17090c",i.fillRect(0,0,e,t),mr(i,e,t,2500,()=>`rgb(${60+xt()*40},${28+xt()*20},${30+xt()*20})`,.25,4),i.save(),i.translate(256,256),i.strokeStyle=Hc,i.lineWidth=6;for(const r of[236,212,160])i.beginPath(),i.arc(0,0,r,0,7),i.stroke(),i.lineWidth=3;i.font="bold 22px serif",i.fillStyle=Hc,i.textAlign="center";for(let r=0;r<28;r++)i.save(),i.rotate(r/28*6.283),i.fillText("\u16A0\u16A2\u16A6\u16A8\u16B1\u16B2\u16B7\u16B9\u16BA\u16BE\u16C1\u16C3\u16C7\u16C8\u16C9\u16CA\u16CF\u16D2\u16D6\u16D7\u25EC\u263E\u2299\u232C"[r%24],0,-186),i.restore();i.fillStyle="#220608",i.beginPath(),i.moveTo(-150,0),i.quadraticCurveTo(0,-150,150,0),i.quadraticCurveTo(0,150,-150,0),i.fill(),i.lineWidth=8,i.strokeStyle="#c8bca0",i.stroke();const a=i.createRadialGradient(0,0,10,0,0,92);a.addColorStop(0,"#ff9a60"),a.addColorStop(.45,"#e02a1c"),a.addColorStop(1,"#5a0510"),i.fillStyle=a,i.beginPath(),i.arc(0,0,92,0,7),i.fill(),i.strokeStyle="#ff6a40",i.lineWidth=2;for(let r=0;r<36;r++){const s=r/36*6.283;i.beginPath(),i.moveTo(Math.cos(s)*30,Math.sin(s)*30),i.lineTo(Math.cos(s)*90,Math.sin(s)*90),i.stroke()}i.restore()}),ix=()=>ra(128,256,i=>{i.fillStyle="#000",i.beginPath(),i.moveTo(64,6),i.quadraticCurveTo(112,128,64,250),i.quadraticCurveTo(16,128,64,6),i.fill()}),Ma=i=>new ai(Object.assign({roughness:.9,metalness:.05},i)),ax=(i,e=.03)=>(i.rotation.y+=(xt()-.5)*e*2,i.position.y+=(xt()-.5)*.02,i);function rx({scene:i,camera:e,COLS:t,ROW:a,padTex:r,CARD_W:s,CARD_H:o}){const n=[],l=new ya;i.add(l);const c=P=>(l.add(P),P);i.background=new Le(459786),i.fog=new po(656648,.034),i.traverse(P=>{P.isHemisphereLight&&(P.color.set(6056594),P.groundColor.set(2363919),P.intensity=1.05),P.isDirectionalLight&&(P.color.set(11056344),P.intensity=.95)});const h=Ma({map:Vd(),color:13157580}),u=Ma({map:Vd(.7),color:11578036}),d=Ma({color:1709592,roughness:.55,metalness:.85}),f=Ma({color:13615780,roughness:.8}),g=new Vs;g.moveTo(-20,-15),g.lineTo(20,-15),g.lineTo(20,14),g.lineTo(-20,14),g.closePath();const _=.52,m=.72,p=[];for(const P of["me","opp"])t.forEach(B=>{const X=a[P].tana;p.push({x:B,z:X,side:P});const k=new un;k.moveTo(B-_,-(X-m)),k.lineTo(B+_,-(X-m)),k.lineTo(B+_,-(X+m)),k.lineTo(B-_,-(X+m)),k.closePath(),g.holes.push(k)});const y=ex(),S=c(new ee(new Rh(g),Ma({map:y,roughness:1})));S.rotation.x=-Math.PI/2,S.position.y=-.002;const M=Ma({color:1904396,side:di,roughness:1}),U=gn("rgba(255,255,255,.55)"),A=ra(128,160,(P,B,X)=>{const k=P.createRadialGradient(64,90,4,64,90,80);k.addColorStop(0,"rgba(255,200,120,.9)"),k.addColorStop(.25,"rgba(255,70,25,.6)"),k.addColorStop(.7,"rgba(110,10,8,.12)"),k.addColorStop(1,"rgba(0,0,0,0)"),P.fillStyle=k,P.fillRect(0,0,B,X)});p.forEach((P,B)=>{const X=P.side==="me"?16742960:13641808;c(new ee(new Xt(_*2,.55,m*2),M)).position.set(P.x,-.275,P.z);const k=c(new ee(new Ke(_*2,m*2),new ke({map:A,color:X,transparent:!0,blending:Be,depthWrite:!1})));k.rotation.x=-Math.PI/2,k.position.set(P.x,-.5,P.z);const K=c(new ee(new Ke(1.7,2.2),new ke({map:U,color:X,transparent:!0,opacity:.15,blending:Be,depthWrite:!1})));K.rotation.x=-Math.PI/2,K.position.set(P.x,.006,P.z);const ce=.11,Ae=.15;for(const[xe,Ye,We,ft]of[[-_-ce/2,0,ce,m*2+ce*2],[_+ce/2,0,ce,m*2+ce*2],[0,-m-ce/2,_*2,ce],[0,m+ce/2,_*2,ce]]){const z=ax(c(new ee(new Xt(We,Ae,ft),h)),.035);z.position.x+=P.x+xe,z.position.y+=Ae/2-.01,z.position.z+=P.z+Ye}n.push(xe=>{const Ye=.75+.25*Math.sin(xe*2.1+B*1.7)+.08*Math.sin(xe*9+B);k.material.opacity=Ye*.38,K.material.opacity=.035+.02*Ye})});const R=tx();for(const P of["me","opp"])t.forEach((B,X)=>{const k=a[P].occ,K=c(new ee(new Ke(.96,1.26),new ai({map:R,roughness:.8,emissive:2098184,emissiveMap:R,emissiveIntensity:.5})));K.rotation.x=-Math.PI/2,K.position.set(B,.004,k),P==="opp"&&(K.rotation.z=Math.PI);for(const[ce,Ae,xe,Ye]of[[-.455,0,.05,1.26],[.455,0,.05,1.26],[0,-.605,.96,.05],[0,.605,.96,.05]])c(new ee(new Xt(xe,.04,Ye),u)).position.set(B+ce,.02,k+Ae)});const L=[[4.3,a.me.tana,"MAZZO"],[4.3,a.me.occ,"OSSARIO"],[-4.3,a.me.tana,"TERRENO"],[-4.3,a.me.occ,"ABISSALE"],[-4.3,a.opp.tana,"MAZZO"],[-4.3,a.opp.occ,"OSSARIO"],[4.3,a.opp.tana,"TERRENO"],[4.3,a.opp.occ,"ABISSALE"]],E=(()=>{const P=new Di(.1,8,6);P.scale(1,.95,1.05);const B=new Xt(.11,.05,.09);return B.translate(0,-.1,.04),ss([P,B])})();for(const[P,B,X]of L){const k=c(new ee(new ri(.62,.68,.07,8),u));k.position.set(P,.03,B),k.rotation.y=.39;const K=c(new ee(new Ke(.8,1),new ke({map:r(X),transparent:!0,opacity:.95,depthWrite:!1})));if(K.rotation.x=-Math.PI/2,K.position.set(P,.072,B),B<0&&(K.rotation.z=Math.PI),X==="OSSARIO")for(let ce=0;ce<7;ce++){const Ae=ce/7*6.283,xe=c(new ee(E,f));xe.position.set(P+Math.cos(Ae)*.66,.1,B+Math.sin(Ae)*.66),xe.rotation.y=-Ae+1.5}}const b=ra(512,512,P=>{P.translate(256,256),P.strokeStyle="#fff",P.shadowColor="#fff",P.shadowBlur=8,P.lineWidth=5,P.beginPath(),P.arc(0,0,240,0,7),P.stroke(),P.lineWidth=2.5,P.beginPath(),P.arc(0,0,214,0,7),P.stroke(),P.font="bold 28px serif",P.fillStyle="#fff",P.textAlign="center";for(let B=0;B<24;B++)P.save(),P.rotate(B/24*6.283),P.fillText("\u16A0\u16A2\u16A6\u16A8\u16B1\u16B2\u16B7\u16B9\u16BA\u16BE\u16C1\u16C3\u16C7\u16C8\u16C9\u16CA\u16CF\u16D2\u16D6\u16D7\u25EC\u263E\u2299\u232C"[B],0,-222),P.restore();P.lineWidth=4,P.beginPath(),P.moveTo(-170,0),P.quadraticCurveTo(0,-110,170,0),P.quadraticCurveTo(0,110,-170,0),P.stroke(),P.beginPath(),P.arc(0,0,44,0,7),P.stroke(),P.fillStyle="#fff",P.beginPath(),P.ellipse(0,0,10,36,0,0,7),P.fill()}),D=c(new ee(new Ke(3.4,3.4),new ke({map:b,color:16722480,transparent:!0,opacity:.5,blending:Be,depthWrite:!1})));D.rotation.x=-Math.PI/2,D.position.y=.01,D.scale.y=1,n.push((P,B,X)=>{D.rotation.z+=B*(.12+X*3),D.material.opacity=.32+.14*Math.sin(P*1.8)+X*.5,D.scale.setScalar(1+X*.35)});const G=c(new ya);G.position.set(0,0,-7.2),G.scale.setScalar(.74);for(let P=0;P<3;P++){const B=new ee(new Xt(6.6-P*.5,.22,1.6-P*.35),u);B.position.set(0,.11+P*.22,1.9-P*.1+P*.1),G.add(B)}const W=new ee(new Xt(5.6,3.3,3),h);W.position.y=.66+1.65,G.add(W);const Z=new Vs;Z.moveTo(-3.1,0),Z.lineTo(0,1.9),Z.lineTo(3.1,0),Z.closePath();const re=new ee(new Wn(Z,{depth:3.4,bevelEnabled:!1}),Ma({color:1710112,roughness:.7,metalness:.2}));re.position.set(0,3.96,-1.7),G.add(re);for(const P of[-2.7,-1.35,1.35,2.7]){const B=new ee(new ri(.2,.26,3.2,10),u);B.position.set(P,2.26,1.7),G.add(B);const X=new ee(new Xt(.6,.18,.6),u);X.position.set(P,3.9,1.7),G.add(X)}for(const P of[-3,3]){const B=new ee(new Ei(.2,1.1,6),d);B.position.set(P,4.3,1),G.add(B)}const Q=new ai({map:Wd(),emissive:16722464,emissiveMap:Wd(),emissiveIntensity:1.1,roughness:.5}),ue=new ee(new br(1.2,48),Q);ue.position.set(0,2.55,1.53),G.add(ue);const J=new ee(new Ke(.5,1),new ke({map:ix(),transparent:!0}));J.position.set(0,2.55,1.56),G.add(J);const _e=new ee(new Ke(1.2,1),new ke({color:328196}));_e.position.set(0,1.16,1.52),G.add(_e);const Ce=new ee(new Ke(1.5,1.2),new ke({map:gn("rgba(255,50,30,.8)"),transparent:!0,blending:Be,depthWrite:!1}));Ce.position.set(0,.9,1.6),G.add(Ce);const je=new Mc(new Zo({map:gn("rgba(255,40,30,.9)"),transparent:!0,blending:Be,depthWrite:!1,fog:!1}));je.scale.set(7,7,1),je.position.set(0,2.55,1.9),G.add(je);const et=new rs(16722466,14,16,1.7);et.position.set(0,3.2,-5.2),i.add(et),n.push((P,B,X)=>{const k=1+.18*Math.sin(P*1.7)+X*1.2;Q.emissiveIntensity=.85*k,je.material.opacity=.55+.2*Math.sin(P*1.7)+X*.4,et.intensity=10*k,J.scale.set(1+X*1.6+.08*Math.sin(P*1.3),1+X*.2,1),Ce.material.opacity=.6+.3*Math.sin(P*3.1)});const dt=(P,B,X,k)=>{const K=Math.hypot(X-P,k-B),ce=Math.floor(K/.3),Ae=Math.atan2(k-B,X-P),xe=new Ga(new ri(.025,.03,1.15,5),d,ce),Ye=new Ga(new Ei(.055,.2,4),d,ce),We=new lt,ft=new wi,z=new Mi;for(let Me=0;Me<ce;Me++){const Y=(Me+.5)/ce,se=P+(X-P)*Y,Re=B+(k-B)*Y,we=xt()<.18?rt(-.35,.35):rt(-.04,.04),ct=xt()<.1?.55:1;z.set(0,-Ae,we),ft.setFromEuler(z),We.compose(new I(se,.5*ct,Re),ft,new I(1,ct,1)),xe.setMatrixAt(Me,We),We.compose(new I(se+Math.sin(we)*-.57*ct,1.1*ct,Re),ft,new I(1,1,1)),Ye.setMatrixAt(Me,We)}c(xe),c(Ye);for(const Me of[.25,.8]){const Y=c(new ee(new Xt(K,.04,.04),d));Y.position.set((P+X)/2,Me,(B+k)/2),Y.rotation.y=-Ae}};dt(-7.2,-6.2,-1.4,-6.2),dt(1.4,-6.2,7.2,-6.2),dt(-7.2,-6.2,-7.2,5.4),dt(7.2,-6.2,7.2,5.4);for(const P of[-7.2,7.2,-1.4,1.4]){c(new ee(new Xt(.28,1.9,.28),u)).position.set(P,.95,-6.2);const B=c(new ee(new Ei(.2,.4,4),u));B.position.set(P,2.1,-6.2),B.rotation.y=.78}const ie=P=>{if(P===0){const X=new Xt(.7,.9,.16);X.translate(0,.45,0);const k=new ri(.35,.35,.16,12,1,!1,0,Math.PI);return k.rotateX(Math.PI/2),k.rotateZ(0),k.translate(0,.9,0),ss([X,k.index?k.toNonIndexed():k].map(K=>K.index?K.toNonIndexed():K))}if(P===1){const X=new Xt(.2,1.1,.16);X.translate(0,.55,0);const k=new Xt(.7,.2,.16);return k.translate(0,.8,0),ss([X,k])}const B=new Ei(.28,1.6,4);return B.translate(0,.8,0),B.rotateY(.78),B},ve=[];for(let P=0;P<34;P++){let B,X;do B=rt(-7,7),X=rt(-6,5.6);while(Math.abs(B)<5.1&&X>-5.4&&X<5.3);X>3.8&&Math.abs(B)<6.5||ve.push([B,X])}const Ie=[0,0,1,2],Se=[[],[],[]];ve.forEach((P,B)=>Se[Ie[B%4]].push(P)),Se.forEach((P,B)=>{if(!P.length)return;const X=new Ga(ie(B),u,P.length),k=new lt,K=new wi,ce=new Mi;P.forEach(([Ae,xe],Ye)=>{const We=rt(.8,1.5);ce.set(rt(-.18,.18),rt(-.5,.5),rt(-.3,.3)),K.setFromEuler(ce),k.compose(new I(Ae,-.05,xe),K,new I(We,We*rt(.8,1.2),We)),X.setMatrixAt(Ye,k),X.setColorAt(Ye,new Le().setScalar(rt(.55,1)))}),c(X)});const qe=P=>{Fc=P;const B=[],X=(k,K,ce,Ae,xe)=>{const Ye=new ri(Ae*.65,Ae,ce,5);Ye.translate(0,ce/2,0);const We=new lt,ft=new wi().setFromUnitVectors(new I(0,1,0),K);if(We.compose(k,ft,new I(1,1,1)),Ye.applyMatrix4(We),B.push(Ye),xe<=0)return;const z=k.clone().addScaledVector(K,ce),Me=xe>2?2:2+Math.floor(xt()*2);for(let Y=0;Y<Me;Y++){const se=K.clone().add(new I(rt(-.8,.8),rt(-.1,.55),rt(-.8,.8))).normalize();X(z,se,ce*rt(.62,.8),Ae*.66,xe-1)}};return X(new I(0,0,0),new I(rt(-.1,.1),1,rt(-.1,.1)),1.5,.17,4),ss(B)},Ve=Ma({color:1182988,roughness:1});[[-7.8,-5,11],[7.9,-4.6,22],[-8.4,1.5,33],[8.5,2,44],[-6.8,5.6,55],[-3.4,-9.5,66],[4.5,-9.8,77],[7.4,5.8,88]].forEach(([P,B,X])=>{const k=c(new ee(qe(X),Ve));k.position.set(P,-.1,B),k.rotation.y=rt(0,6),k.scale.setScalar(rt(1.2,1.6))});const Je=(()=>{const P=new Ah(.03,.3,3,6);P.rotateZ(Math.PI/2);const B=new Di(.05,6,5);B.translate(.17,0,.02);const X=B.clone();return X.translate(-.34,0,0),ss([P,B,X].map(k=>k.index?k.toNonIndexed():k))})(),le=[];for(let P=0;P<70;P++){const B=rt(-7,7),X=rt(-6,5.4);Math.abs(B)<4.9&&Math.abs(X)<4.6&&!(Math.abs(X)<.55&&xt()<.5)||le.push([B,X])}{const P=new Ga(Je,f,le.length),B=new lt,X=new wi,k=new Mi;le.forEach(([K,ce],Ae)=>{k.set(rt(-.2,.2),rt(0,6.3),rt(-.15,.15)),X.setFromEuler(k),B.compose(new I(K,.03,ce),X,new I(1,1,1).multiplyScalar(rt(.8,1.5))),P.setMatrixAt(Ae,B)}),c(P)}{const P=new Ga(E,f,16),B=new lt,X=new wi,k=new Mi;for(let K=0;K<16;K++){let ce,Ae;do ce=rt(-7,7),Ae=rt(-6,5.2);while(Math.abs(ce)<4.9&&Math.abs(Ae)<4.6);k.set(rt(-.3,.3),rt(0,6.3),rt(-.3,.3)),X.setFromEuler(k),B.compose(new I(ce,.07,Ae),X,new I(1,1,1).multiplyScalar(rt(.9,1.4))),P.setMatrixAt(K,B)}c(P)}for(const[P,B,X]of[[-5.9,-3,.4],[5.8,3.4,2.2],[-5.6,4,1.1],[6.1,-2.6,3.4]])for(let k=0;k<5;k++){const K=c(new ee(new mo(.42-k*.03,.028,5,12,2.6),f));K.position.set(P+Math.cos(X)*k*.12,.02,B+Math.sin(X)*k*.12),K.rotation.set(Math.PI/2-.5,0,X)}const ne=new Zo({map:gn("rgba(255,210,120,1)","rgba(255,100,20,0)"),transparent:!0,blending:Be,depthWrite:!1}),ge=[];[[-4.9,-2.2],[-4.9,2.4],[4.9,-2.2],[4.9,2.4],[-3.7,-.1],[3.7,.1],[-5.7,.4],[5.6,-.4],[-2.2,-4.7],[2.3,-4.7],[-2.2,4.8],[2.2,4.8],[-6.3,-4.5],[6.2,-4.3],[0,-5.6]].forEach(([P,B],X)=>{const k=rt(.18,.42);c(new ee(new ri(.045,.055,k,7),f)).position.set(P,k/2,B),c(new ee(new ri(.09,.11,.05,7),f)).position.set(P,.025,B);const K=c(new Mc(ne.clone()));K.position.set(P,k+.1,B),K.scale.set(.32,.4,1),ge.push([K,X]);const ce=c(new ee(new Ke(1.1,1.1),new ke({map:U,color:16748592,transparent:!0,opacity:.25,blending:Be,depthWrite:!1})));ce.rotation.x=-Math.PI/2,ce.position.set(P,.008,B),ge[ge.length-1].push(ce)}),n.push(P=>ge.forEach(([B,X,k])=>{const K=1+.22*Math.sin(P*11+X*2.3)+.12*Math.sin(P*23+X);B.scale.set(.3*K,.4*K,1),B.position.x+=Math.sin(P*7+X)*6e-4,k.material.opacity=.18+.1*K}));const O=new rs(16747072,2.2,7,1.8);O.position.set(-4.6,1,0),i.add(O);const Ee=O.clone();Ee.position.set(4.6,1,0),i.add(Ee),n.push(P=>{O.intensity=1.8+.5*Math.sin(P*9),Ee.intensity=1.8+.5*Math.sin(P*8+2)});const Ue=(()=>{const P=new Di(.17,8,6);P.scale(1,.75,1.7);const B=new Di(.09,6,5);B.translate(0,.1,.24);const X=new Ei(.035,.14,4);X.rotateX(Math.PI/2),X.translate(0,.09,.38);const k=new Xt(.12,.02,.26);return k.translate(0,0,-.38),ss([P,B,X,k].map(K=>K.index?K.toNonIndexed():K))})(),De=Ma({color:526090,roughness:.35,metalness:.3}),Te=[[-7.2,2.1,-3.2,1.2],[7.2,1.2,1.4,-1.7],[-1.4,2.25,-6.2,.2],[-7.8,3.6,-5,2.4]].map(([P,B,X,k])=>{const K=c(new ee(Ue,De));return K.position.set(P,B>1.5?B-.15:B,X),K.rotation.y=k,K.userData.a=k,K});n.push(P=>Te.forEach((B,X)=>{B.rotation.y=B.userData.a+Math.sin(P*.6+X*2)*.5*(Math.sin(P*.3+X)>.6?1:.1),B.position.y+=Math.sin(P*5+X)*3e-4}));const Qe=ra(256,256,(P,B,X)=>{for(let k=0;k<46;k++){const K=xt()*B,ce=xt()*X,Ae=30+xt()*70,xe=P.createRadialGradient(K,ce,0,K,ce,Ae);xe.addColorStop(0,"rgba(255,255,255,.3)"),xe.addColorStop(1,"rgba(255,255,255,0)"),P.fillStyle=xe,P.fillRect(0,0,B,X)}},!1);Qe.wrapS=Qe.wrapT=ha;for(const[P,B,X,k]of[[.16,.2,3811888,1],[.7,.08,3158086,-.7],[1.5,.05,2434362,.5]]){const K=Qe.clone();K.needsUpdate=!0,K.wrapS=K.wrapT=ha,K.repeat.set(3,2.4);const ce=c(new ee(new Ke(34,26),new ke({map:K,color:X,transparent:!0,opacity:B,depthWrite:!1,fog:!1})));ce.rotation.x=-Math.PI/2,ce.position.set(0,P,-2),ce.renderOrder=8,n.push(Ae=>K.offset.set(Ae*.006*k,Ae*.004*k))}const Pe=ra(64,64,(P,B)=>{const X=P.createRadialGradient(32,32,0,32,32,30);X.addColorStop(0,"rgba(255,255,255,1)"),X.addColorStop(.3,"rgba(255,255,255,.55)"),X.addColorStop(1,"rgba(255,255,255,0)"),P.fillStyle=X,P.fillRect(0,0,B,B)},!1),C=130,w=new Float32Array(C*3),V=new At;for(let P=0;P<C;P++){const B=p[P%10];w[P*3]=B.x+rt(-.45,.45),w[P*3+1]=rt(0,2.6),w[P*3+2]=B.z+rt(-.6,.6)}V.setAttribute("position",new Vt(w,3)),c(new ks(V,new Bs({map:Pe,color:16746552,size:.13,transparent:!0,opacity:.85,blending:Be,depthWrite:!1}))),n.push((P,B)=>{for(let X=0;X<C;X++)if(w[X*3+1]+=B*(.3+X%5*.1),w[X*3]+=Math.sin(P*1.5+X)*B*.06,w[X*3+1]>2.8){const k=p[X%10];w[X*3]=k.x+rt(-.45,.45),w[X*3+1]=0,w[X*3+2]=k.z+rt(-.6,.6)}V.attributes.position.needsUpdate=!0});const ae=40,oe=new Float32Array(ae*3),te=new At;for(let P=0;P<ae;P++)oe[P*3]=rt(-8,8),oe[P*3+1]=rt(.3,3),oe[P*3+2]=rt(-8,6);te.setAttribute("position",new Vt(oe,3)),c(new ks(te,new Bs({map:Pe,color:9427176,size:.1,transparent:!0,opacity:.55,blending:Be,depthWrite:!1}))),n.push(P=>{for(let B=0;B<ae;B++)oe[B*3]+=Math.sin(P*.4+B)*.002,oe[B*3+1]+=Math.cos(P*.5+B*1.3)*.0015;te.attributes.position.needsUpdate=!0});const Ne={t:0};return l.children.slice().forEach(P=>P.userData.y0=P.position.y),n.push((P,B)=>{if(Ne.t>=3)return;Ne.t+=B;const X=Math.min(1,Ne.t/2.6);l.children.forEach((k,K)=>{if(!k.userData||k.userData.y0==null||k.isInstancedMesh)return;const ce=Math.max(0,Math.min(1,X*1.6-(k.position.z+10)/28));k.userData.y0>.2&&(k.position.y=k.userData.y0-(1-ce)*3.2)})}),(P,B,X=0)=>n.forEach(k=>k(P,B,X))}const mt={TERRA:14260808,ACQUA:4172031,BUIO:10178047,LUCE:16770720,FUOCO:16734750,BESTIA:7328330,ELETTRO:16056154,VENTO:10481880,VUOTO:12103880},os={keywords:[{k:["brina","gelo","ghiaccio","glaciale","congel","brinalupo","sarcofago di brina","veskara","sentinella di brina","veggente di brina"],variant:"frost",label:"Schegge di Brina",fx:"frost_shards",color:7396607},{k:["fiamma","fuoco","brace","fornace","zolfo","cinderak","favillo","caldera","cinerion","ignismor","pira","vulkragor","crogiolo","ignis","ignea"],variant:"fire",label:"Vampata Infernale",fx:"flames",color:16734750},{k:["fulmine","tuono","lampo","kerzath","elettro","vaelstrom","tempesta","folgore","scintilla","parafulmine"],variant:"storm",label:"Folgore Spezzata",fx:"lightning",color:8448255},{k:["spore","veleno","muffa","palude","rovi","radice","radici","corteccia","felci","giungla","spine","acido"],variant:"spores",label:"Nube Tossica",fx:"toxic_cloud",color:7923768},{k:["acciaio","ferro","fabbro","lama","spada","boia","ariete","cavaliere","corsaro"],variant:"steel",label:"Fendente d'Acciaio",fx:"steel_slash",color:14214384},{k:["ossa","osso","catacombe","tomba","tombe","sepolcro","ossario","sfinge","suonatore"],variant:"bone",label:"Sisma d'Ossa",fx:"bone_quake",color:14865588},{k:["alba","raggio","solvyr","velsyr","velsyra","velsyrion","aurakar","nitidra","solythra","serafino","aureola","aegis","lanterna","cherubino","benedizione"],variant:"dawn",label:"Lance dell'Alba",fx:"light_rays",color:16770712},{k:["eclisse","eclissi","ombra","ombre","umbrask","lacrimora","lacrimo","ostrakhel","nyxara","velkharis","incubi","incubo","spettrale","scriba","mietitore","nebbia","abissale","dannati","manticora","divoratore"],variant:"eclipse",label:"Corona d'Eclisse",fx:"shadow_tendrils",color:10178047},{k:["marea","leviatano","thalassor","abyssarc","annegato","nostromo","bruma","maroso"],variant:"tide",label:"Maroso Abissale",fx:"tidal_wave",color:4172031},{k:["vento","brezzolo","brezza","aria","aliante","spirale","khorseth","sylphera","aruspice","campana","piume","corvo","myrveil"],variant:"gale",label:"Turbine Tagliente",fx:"whirlwind",color:10481880},{k:["vuoto","spoglia","oblio"],variant:"void",label:"Frattura del Vuoto",fx:"void_strike",color:12099839}],types:{TERRA:{fx:"rock_eruption",label:"Eruzione di Roccia"},ACQUA:{fx:"tidal_wave",label:"Maroso Abissale"},BUIO:{fx:"shadow_tendrils",label:"Tentacoli d'Ombra"},LUCE:{fx:"light_rays",label:"Raggi Sacri"},FUOCO:{fx:"flames",label:"Lingua di Fiamma"},BESTIA:{fx:"feral_claws",label:"Artigli Ferini"},ELETTRO:{fx:"lightning",label:"Fulmine Spezzato"},VENTO:{fx:"whirlwind",label:"Turbine"},VUOTO:{fx:"void_strike",label:"Colpo Vuoto"}},categories:{MAGO:{fx:"arcane_bolt",label:"Dardo Arcano"},default:{fx:"strike",label:"Assalto"}},formulaShapes:{Dardo:"dardo",Onda:"onda",Velo:"velo"}};function Sa(i){const e=/Formula\s*·\s*(Dardo|Onda|Velo)/.exec(i.effetto||"");return e?e[1]:"Dardo"}function Gc(i){if(!i)return null;const e=i.toLowerCase();for(const t of os.keywords)for(const a of t.k){const r=a.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");if(new RegExp("(^|[^a-z\xE0\xE8\xE9\xEC\xF2\xF9])"+r+(a.length<=5?"($|[^a-z\xE0\xE8\xE9\xEC\xF2\xF9])":""),"i").test(e))return t}return null}function Xd(i,e,t){if(e){const n=Sa(e),l=e.tipo&&e.tipo[0]||"LUCE",c=Gc(e.nome);return{fx:os.formulaShapes[n],shape:n,variant:c?c.variant:null,type:l,color:mt[l]||16770720,label:e.nome.toUpperCase()+" \xB7 "+n.toUpperCase()+" "+l,source:"Formula"}}if(t){const n=t.tipo&&t.tipo[0]||i.tipo&&i.tipo[0]||"LUCE",l=Gc(t.nome),c=os.types[n];return{fx:l?l.fx:c?c.fx:"arcane_bolt",variant:l?l.variant:null,type:n,color:l&&l.color||mt[n]||16770720,label:t.nome.toUpperCase()+" \xB7 "+n,source:"Equipaggiamento"}}const a=i.tipo&&i.tipo[0]||"VUOTO",r=Gc(i.nome);if(r)return a==="FUOCO"&&r.fx!=="flames"?{fx:"flames",variant:"fire",type:a,color:mt.FUOCO,label:"VAMPATA INFERNALE \xB7 FUOCO",source:"tipo"}:{fx:r.fx,variant:r.variant,type:a,color:r.color||mt[a]||16777215,label:r.label.toUpperCase()+" \xB7 "+a,source:"parola chiave"};const s=os.types[a];if(s)return{fx:s.fx,type:a,color:mt[a]||16777215,label:s.label.toUpperCase()+" \xB7 "+a,source:"tipo"};const o=os.categories[i.categoria]||os.categories.default;return{fx:o.fx,type:a,color:mt[a]||16777215,label:o.label.toUpperCase(),source:"categoria"}}function wa(i,e,t){const a=document.createElement("canvas");a.width=i,a.height=e,t(a.getContext("2d"),i,e);const r=new ii(a);return r.colorSpace=Ct,r}const wt={};function sx(){wt.glowDot||(wt.glowDot=wa(128,128,(i,e)=>{const t=i.createRadialGradient(64,64,0,64,64,62);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,255,255,0.88)"),t.addColorStop(.45,"rgba(255,255,255,0.34)"),t.addColorStop(.78,"rgba(255,255,255,0.06)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,e,e)}),wt.glow=wt.glowDot,wt.emberStreak=wa(128,128,(i,e)=>{i.save(),i.translate(64,64),i.rotate(-Math.PI/5),i.scale(.32,1);const t=i.createRadialGradient(0,0,0,0,0,60);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.22,"rgba(255,255,255,0.9)"),t.addColorStop(.55,"rgba(255,255,255,0.32)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.beginPath(),i.arc(0,0,60,0,Math.PI*2),i.fill(),i.restore()}),wt.smokePuff=wa(128,128,(i,e)=>{const t=[[64,64,46,.36],[46,56,34,.28],[82,58,32,.26],[58,80,32,.25],[74,44,28,.24],[48,74,26,.22],[78,76,26,.2],[64,46,24,.22]];for(const[a,r,s,o]of t){const n=i.createRadialGradient(a,r,2,a,r,s);n.addColorStop(0,`rgba(255,255,255,${o})`),n.addColorStop(.55,`rgba(255,255,255,${o*.45})`),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.beginPath(),i.arc(a,r,s,0,Math.PI*2),i.fill()}}),wt.snowCrystal=wa(128,128,(i,e)=>{const t=i.createRadialGradient(64,64,0,64,64,58);t.addColorStop(0,"rgba(255,255,255,0.85)"),t.addColorStop(.35,"rgba(220,248,255,0.28)"),t.addColorStop(1,"rgba(200,240,255,0)"),i.fillStyle=t,i.fillRect(0,0,e,e),i.save(),i.translate(64,64),i.strokeStyle="rgba(255,255,255,0.95)",i.lineCap="round";for(let a=0;a<6;a++)i.rotate(Math.PI/3),i.lineWidth=3.2,i.beginPath(),i.moveTo(0,0),i.lineTo(0,-46),i.stroke(),i.lineWidth=2,i.beginPath(),i.moveTo(0,-24),i.lineTo(-10,-34),i.moveTo(0,-24),i.lineTo(10,-34),i.stroke(),i.beginPath(),i.moveTo(0,-36),i.lineTo(-7,-43),i.moveTo(0,-36),i.lineTo(7,-43),i.stroke();i.restore()}),wt.sparkStar=wa(128,128,(i,e)=>{const t=i.createRadialGradient(64,64,0,64,64,42);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.28,"rgba(255,255,255,0.55)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,e,e);for(const[a,r]of[[1,.14],[.14,1],[.65,.08],[.08,.65]]){i.save(),i.translate(64,64),a<.7&&r<.7&&i.rotate(Math.PI/4),i.scale(a,r);const s=i.createRadialGradient(0,0,0,0,0,60);s.addColorStop(0,"rgba(255,255,255,0.95)"),s.addColorStop(.5,"rgba(255,255,255,0.35)"),s.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=s,i.beginPath(),i.arc(0,0,60,0,Math.PI*2),i.fill(),i.restore()}}),wt.sigil=wa(512,512,i=>{i.translate(256,256),i.strokeStyle="#fff",i.fillStyle="#fff",i.shadowColor="#fff",i.shadowBlur=8;for(const[t,a]of[[246,6],[228,2],[180,4],[166,2],[96,3]])i.lineWidth=a,i.beginPath(),i.arc(0,0,t,0,7),i.stroke();i.lineWidth=3;for(let t=0;t<2;t++){i.beginPath();for(let a=0;a<=3;a++){const r=t*Math.PI/3+a*2*Math.PI/3-Math.PI/2;i.lineTo(Math.cos(r)*180,Math.sin(r)*180)}i.stroke()}i.font="22px serif",i.textAlign="center",i.textBaseline="middle";const e="\u16A0\u16A2\u16A6\u16A8\u16B1\u16B2\u16B7\u16B9\u16BA\u16BE\u16C1\u16C3\u16C7\u16C8\u16C9\u16CA\u16CF\u16D2\u16D6\u16D7\u16DA\u16DC\u16DE\u16DF";for(let t=0;t<36;t++){const a=t/36*Math.PI*2;i.save(),i.rotate(a),i.fillText(e[t%e.length],0,-205),i.restore()}for(let t=0;t<24;t++){const a=t/24*Math.PI*2;i.beginPath(),i.moveTo(Math.cos(a)*166,Math.sin(a)*166),i.lineTo(Math.cos(a)*(t%2?180:228),Math.sin(a)*(t%2?180:228)),i.stroke()}i.lineWidth=4,i.beginPath(),i.ellipse(0,0,60,28,0,0,7),i.stroke(),i.beginPath(),i.arc(0,0,16,0,7),i.fill()}),wt.beam=wa(64,256,(i,e,t)=>{const a=i.createLinearGradient(0,0,0,t);a.addColorStop(0,"rgba(255,255,255,0)"),a.addColorStop(.6,"rgba(255,255,255,.5)"),a.addColorStop(1,"rgba(255,255,255,1)"),i.fillStyle=a,i.fillRect(0,0,e,t);const r=i.createLinearGradient(0,0,e,0);r.addColorStop(0,"rgba(0,0,0,1)"),r.addColorStop(.5,"rgba(0,0,0,0)"),r.addColorStop(1,"rgba(0,0,0,1)"),i.globalCompositeOperation="destination-out",i.fillStyle=r,i.fillRect(0,0,e,t)}),wt.ring=wa(256,256,i=>{const e=i.createRadialGradient(128,128,80,128,128,128);e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.7,"rgba(255,255,255,.9)"),e.addColorStop(.85,"rgba(255,255,255,.4)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,256,256)}),wt.claw=wa(256,256,i=>{i.strokeStyle="#fff",i.lineCap="round",i.shadowColor="#fff",i.shadowBlur=12;for(let e=0;e<3;e++)i.lineWidth=10-e*2,i.beginPath(),i.moveTo(40+e*40,20),i.quadraticCurveTo(150+e*25,110,120+e*45,236),i.stroke()}))}class $s{constructor(e,t,a,r,s){this.n=t,this.i=0;const o=new At;this.pos=new Float32Array(t*3),this.col=new Float32Array(t*3),this.sz=new Float32Array(t),this.al=new Float32Array(t),this.vel=new Float32Array(t*3),this.life=new Float32Array(t),this.max=new Float32Array(t),this.grav=new Float32Array(t),this.drag=new Float32Array(t),this.s0=new Float32Array(t),this.s1=new Float32Array(t),o.setAttribute("position",new Vt(this.pos,3).setUsage(Ms)),o.setAttribute("color",new Vt(this.col,3).setUsage(Ms)),o.setAttribute("size",new Vt(this.sz,1).setUsage(Ms)),o.setAttribute("alpha",new Vt(this.al,1).setUsage(Ms)),this.geo=o;const n=new Bt({uniforms:{map:{value:r||wt.glowDot},scale:{value:400}},transparent:!0,depthWrite:!1,blending:a?Be:Hi,vertexColors:!0,vertexShader:`attribute float size; attribute float alpha; varying vec3 vC; varying float vA; uniform float scale;
        void main(){ vC=color; vA=alpha; vec4 mv=modelViewMatrix*vec4(position,1.); gl_PointSize=clamp(size*scale/-mv.z, 1.0, 220.0); gl_Position=projectionMatrix*mv; }`,fragmentShader:a?"uniform sampler2D map; varying vec3 vC; varying float vA; void main(){ vec4 t=texture2D(map,gl_PointCoord); float a=t.a*vA; if(a<.008)discard; gl_FragColor=vec4(vC*a, a); }":"uniform sampler2D map; varying vec3 vC; varying float vA; void main(){ vec4 t=texture2D(map,gl_PointCoord); float a=t.a*vA; if(a<.01)discard; gl_FragColor=vec4(vC, a); }"});this.mat=n,this.pts=new ks(o,n),this.pts.frustumCulled=!1,this.pts.renderOrder=s??(a?22:16),e.add(this.pts)}emit(e,t,a,r,s,o={}){const n=this.i;this.i=(this.i+1)%this.n;const l=new Le(a);this.pos.set([e.x,e.y,e.z],n*3),this.vel.set([t.x,t.y,t.z],n*3),this.col.set([l.r,l.g,l.b],n*3),this.life[n]=s,this.max[n]=s,this.grav[n]=o.g??0,this.drag[n]=o.drag??1.2,this.s0[n]=r,this.s1[n]=o.s1??r*.35}update(e){for(let t=0;t<this.n;t++){if(this.life[t]<=0){this.al[t]=0;continue}this.life[t]-=e;const a=1-Math.max(this.life[t],0)/this.max[t],r=Math.exp(-this.drag[t]*e);this.vel[t*3]*=r,this.vel[t*3+1]=this.vel[t*3+1]*r-this.grav[t]*e,this.vel[t*3+2]*=r,this.pos[t*3]+=this.vel[t*3]*e,this.pos[t*3+1]+=this.vel[t*3+1]*e,this.pos[t*3+2]+=this.vel[t*3+2]*e,this.pos[t*3+1]<.01&&this.grav[t]>0&&(this.pos[t*3+1]=.01,this.vel[t*3+1]*=-.3),this.sz[t]=this.s0[t]+(this.s1[t]-this.s0[t])*a,this.al[t]=a<.12?a/.12:Math.pow(1-(a-.12)/.88,1.25)}for(const t of["position","color","size","alpha"])this.geo.attributes[t].needsUpdate=!0}}const $=(i,e)=>i+Math.random()*(e-i),Xe=(i,e,t)=>new I(i,e,t),mi=i=>1-Math.pow(1-i,3);class ox{constructor(e,t){sx(),this.scene=e,this.camera=t,this.jobs=[],this.shake=0,this.add=new $s(e,3e3,!0,wt.glowDot,22),this.norm=new $s(e,1400,!1,wt.smokePuff,16),this.sparks=new $s(e,1200,!0,wt.emberStreak,24),this.snow=new $s(e,900,!0,wt.snowCrystal,23),this.stars=new $s(e,800,!0,wt.sparkStar,25),this._pools=[this.add,this.norm,this.sparks,this.snow,this.stars]}setScale(e){for(const t of this._pools)t.mat.uniforms.scale.value=e*.55}job(e,t,a){return new Promise(r=>this.jobs.push({t:0,dur:e,fn:t,end:a,res:r}))}wait(e){return this.job(e,()=>{})}update(e){for(const t of this._pools)t.update(e);for(const t of[...this.jobs]){t.t+=e;const a=Math.min(t.t/t.dur,1);t.fn(a,e),a>=1&&(this.jobs.splice(this.jobs.indexOf(t),1),t.end&&t.end(),t.res())}this.shake*=Math.exp(-6*e)}sprite(e,t,a,r=1){const s=new Zo({map:wt.glow,color:e,blending:Be,depthWrite:!1,transparent:!0,opacity:r}),o=new Mc(s);return o.scale.setScalar(t),o.position.copy(a),o.renderOrder=22,this.scene.add(o),o}kill(e){this.scene.remove(e),e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose()}groundDisc(e,t,a,r,s=1){const o=new ke({map:e,color:t,transparent:!0,blending:Be,depthWrite:!1,opacity:s}),n=new ee(new Ke(1,1),o);return n.rotation.x=-Math.PI/2,n.position.copy(r),n.position.y=.02,n.scale.setScalar(a),n.renderOrder=5,this.scene.add(n),n}flash(e,t,a=2.2){const r=this.sprite(16777215,a*.6,e),s=this.sprite(t,a,e);this.job(.45,o=>{r.material.opacity=1-o,s.material.opacity=1-o,s.scale.setScalar(a*(1+o))},()=>{this.kill(r),this.kill(s)})}shockwave(e,t,a=3,r=.6){const s=this.groundDisc(wt.ring,t,.2,e);this.job(r,o=>{s.scale.setScalar(.2+a*mi(o)),s.material.opacity=1-o},()=>this.kill(s))}burst(e,t,a=40,r=3,s=.25,o={}){for(let n=0;n<a;n++){const l=Xe($(-1,1),$(-.2,1),$(-1,1)).normalize().multiplyScalar($(.3,1)*r);(o.norm?this.norm:this.add).emit(e,l,o.col2&&Math.random()<.5?o.col2:t,s*$(.6,1.3),$(.4,.9)*(o.life||1),{g:o.g??2,drag:2})}}impact(e,t){this.flash(e,t),this.burst(e,t,50,4,.3,{col2:16777215}),this.shockwave(Xe(e.x,0,e.z),t,2.6),this.shake=Math.max(this.shake,.25)}later(e,t){this.job(e,()=>{},t)}summon(e,t,a=2.6){const r=this.groundDisc(wt.sigil,t,.1,e),s=new ee(new ri(.55,.7,8,32,1,!0),new ke({map:wt.beam,color:t,transparent:!0,blending:Be,depthWrite:!1,side:_t,opacity:0}));s.position.set(e.x,4,e.z),s.renderOrder=21,this.scene.add(s);const o=this.sprite(t,.1,Xe(e.x,.3,e.z));this.job(a,(n,l)=>{if(r.scale.setScalar(n<.25?3.6*mi(n/.25):3.6),r.rotation.z+=l*1.4,r.material.opacity=n<.8?1:(1-n)/.2,s.material.opacity=n<.2?0:n<.35?(n-.2)/.15:n<.7?1:Math.max(0,1-(n-.7)/.25),s.scale.set(1+.3*Math.sin(n*40),1,1+.3*Math.sin(n*40)),o.scale.setScalar(n<.3?4*n/.3:4*(1-n)+.5),o.material.opacity=1-n*.8,n>.15&&n<.7)for(let c=0;c<6;c++){const h=$(0,6.28),u=$(1.2,2.2),d=Xe(e.x+Math.cos(h)*u,$(0,.4),e.z+Math.sin(h)*u),f=Xe(-Math.cos(h)*u*1.6,$(2,5),-Math.sin(h)*u*1.6);this.add.emit(d,f,Math.random()<.3?16777215:t,$(.12,.3),$(.5,1),{drag:1.5})}},()=>{this.kill(r),this.kill(s),this.kill(o)})}shatter(e,t,a){for(let r=0;r<160;r++){const s=Xe(e.x+$(-.6,.6),$(.1,t),e.z+$(-.1,.1));this.add.emit(s,Xe($(-3,3),$(0,4),$(-2,2)),Math.random()<.5?a:16777215,$(.1,.3),$(.6,1.3),{g:4,drag:1}),r%2&&this.norm.emit(s,Xe($(-2.5,2.5),$(0,3),$(-2,2)),2761760,$(.12,.25),$(.8,1.4),{g:6,drag:.8})}this.flash(Xe(e.x,t*.5,e.z),a,3),this.shockwave(Xe(e.x,0,e.z),a,3.5,.8),this.shake=.35}play(e,t){return(this["fx_"+e]||this.fx_strike).call(this,t)}ground(e){return Xe(e.x,0,e.z)}mat(e,t={}){return new ke({color:e,transparent:!0,blending:Be,depthWrite:!1,side:_t,...t})}smoke(e,t,a,r=.5,s=1.5){for(let o=0;o<t;o++)this.norm.emit(e,Xe($(-s,s),$(0,s*1.2),$(-s,s)),a,r*$(.6,1.2),$(.7,1.4),{drag:2,s1:r*2})}async fx_strike(e){await this.wait(.15),this.impact(e.to,e.color);for(let t=0;t<4;t++)this.burst(e.to,16777215,8,5,.2)}async fx_rock_eruption(e){const t=this.ground(e.from).addScaledVector(e.dir,1),a=this.ground(e.to),r=t.distanceTo(a),s=9,o=new ee(new Ke(.55,r),this.mat(16751146,{opacity:0}));o.rotation.x=-Math.PI/2,o.rotation.z=Math.atan2(a.x-t.x,a.z-t.z),o.position.copy(t.clone().add(a).multiplyScalar(.5)).setY(.03),o.renderOrder=6,this.scene.add(o),this.job(1.3,h=>{o.material.opacity=h<.2?h*4:(1-h)*1},()=>this.kill(o));const n=new Ei(1,1,5),l=()=>new ai({color:8020810,emissive:16738832,emissiveIntensity:.12,roughness:1,flatShading:!0}),c=(h,u,d,f)=>this.later(f,()=>{const g=l(),_=new ya;for(let m=0;m<4;m++){const p=new ee(n,g),y=u*$(.55,1.1);p.scale.set(d*$(.7,1.2),y,d*$(.7,1.2)),p.position.set($(-.35,.35),y/2-.1,$(-.3,.3)),p.rotation.set($(-.35,.35),$(0,6),$(-.35,.35)),p.userData.h=y,_.add(p)}_.position.copy(h),this.scene.add(_),this.burst(Xe(h.x,.15,h.z),10123858,22,3.5,.28,{norm:!0,g:8}),this.burst(Xe(h.x,.15,h.z),16751146,18,3,.22),this.smoke(Xe(h.x,.2,h.z),6,6969928,.6,1),this.shake=Math.max(this.shake,.22),this.job(1.3,m=>{for(const p of _.children){const y=m<.2?mi(m/.2):m>.72?1-(m-.72)/.28:1;p.scale.y=Math.max(.01,y*p.userData.h),p.position.y=y*p.userData.h/2-.1}},()=>{this.scene.remove(_),g.dispose()})});for(let h=0;h<s;h++){const u=(h+1)/(s+1),d=t.clone().lerp(a,u).add(Xe($(-.25,.25),0,$(-.25,.25)));c(d,1.1+u*1.2,.26+u*.12,h*.06)}await this.wait(s*.06+.1);for(let h=0;h<7;h++){const u=h/7*6.28;c(a.clone().add(Xe(Math.cos(u)*1,0,Math.sin(u)*.8)),2.4,.42,h*.02)}this.impact(e.to,e.color),this.flash(e.to,16756810,4.2),this.shake=.55,await this.wait(.2)}async fx_tidal_wave(e,t=e.color,a=!1){const r=a?5:3,s=2.6,o=new Ke(r,s,28,14),n=o.attributes.position;for(let g=0;g<n.count;g++){const _=n.getY(g)+s/2;n.setZ(g,-Math.pow(_/s,2)*1.5),n.setY(g,_)}const l=new Bt({transparent:!0,depthWrite:!1,side:_t,blending:Be,uniforms:{t:{value:0},c:{value:new Le(t)},o:{value:1}},vertexShader:"varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 vU; uniform float t; uniform vec3 c; uniform float o;
        void main(){ float s=sin(vU.y*22.-t*16.+sin(vU.x*11.+t*4.)*2.)*.5+.5; float edge=smoothstep(.0,.15,vU.x)*smoothstep(1.,.85,vU.x);
        float foam=smoothstep(.72,1.,vU.y); vec3 col=mix(c*.7,vec3(.9,1.,1.),foam*.9+s*.35); float a=(.55+.5*s+foam*1.2)*edge*smoothstep(0.,.1,vU.y)*o; gl_FragColor=vec4(col*a,1.); }`}),c=new ee(o,l);c.renderOrder=21,this.scene.add(c);const h=this.ground(e.from).addScaledVector(e.dir,.8),u=this.ground(e.to);c.rotation.y=Math.atan2(e.dir.x,e.dir.z)+Math.PI;const d=this.groundDisc(wt.ring,t,1,h);let f=!1;await this.job(.85,g=>{l.uniforms.t.value=g*3;const _=Math.min(mi(g)*1.12,1.12),m=h.clone().lerp(u,_);c.position.copy(m),c.scale.set(1,.35+g*.9,1),l.uniforms.o.value=g>.8?(1-g)/.2:1,d.position.copy(m).setY(.03),d.scale.setScalar(3+3*g),d.material.opacity=.8*(1-g*.5);for(let p=0;p<9;p++)this.add.emit(Xe(m.x+$(-r/2,r/2),$(.2,2.2),m.z),Xe($(-1,1),$(1.5,4),$(-1,1)),Math.random()<.5?16777215:t,$(.1,.26),$(.5,.9),{g:7});if(!f&&g>.66){f=!0;for(const p of e.targets)this.impact(p,t),this.burst(p,16777215,70,5.5,.22,{g:8}),this.flash(p,12576511,3.6);this.shake=.5}},()=>{this.kill(c),this.kill(d)})}async fx_shadow_tendrils(e,t=e.color){const a=[],r=e.targets.length?e.targets:[e.to];for(const s of r){const o=this.ground(s);for(let u=0;u<7;u++){const d=u/7*6.28+$(-.2,.2),f=$(1,1.5),g=o.clone().add(Xe(Math.cos(d)*f,0,Math.sin(d)*f)),_=[g,g.clone().add(Xe(-Math.cos(d)*.3,$(.8,1.5),-Math.sin(d)*.3)),s.clone().add(Xe(Math.cos(d+1.2)*.7,$(.4,1.1),Math.sin(d+1.2)*.7)),s.clone().add(Xe($(-.2,.2),$(-.1,.5),$(-.2,.2)))],m=new Fs(_),p=new ee(new na(m,40,.12,7,!1),new ke({color:524816,transparent:!0,depthWrite:!1}));p.renderOrder=18;const y=new ee(new na(m,40,.2,7,!1),this.mat(t,{opacity:.5}));y.renderOrder=19,this.scene.add(p,y),a.push([p,y,m,u*.03])}const n=new Fs([e.from.clone(),e.from.clone().lerp(s,.4).add(Xe(0,1.4,0)),s.clone()]),l=new ee(new na(n,40,.1,7,!1),new ke({color:524816,transparent:!0,depthWrite:!1})),c=new ee(new na(n,40,.17,7,!1),this.mat(t,{opacity:.5}));this.scene.add(l,c),a.push([l,c,n,0]);const h=this.groundDisc(wt.sigil,t,3.2,o,0);this.job(1.4,u=>{h.material.opacity=u<.3?u*2.6:1-u,h.rotation.z+=.05},()=>this.kill(h))}if(e.variant==="eclipse"){const s=this.sprite(t,3,e.from.clone().add(Xe(0,1.1,0)));this.job(1.2,o=>{s.material.opacity=1-o},()=>this.kill(s))}await this.job(.7,s=>{for(const[o,n,l,c]of a){const h=Math.min(1,Math.max(0,(s-c)/.8)),u=Math.floor(mi(h)*o.geometry.index.count/6)*6;o.geometry.setDrawRange(0,u),n.geometry.setDrawRange(0,u);const d=l.getPoint(mi(h));this.norm.emit(d,Xe($(-.4,.4),$(0,.8),$(-.4,.4)),1312798,$(.25,.5),$(.5,1),{drag:2,s1:.9}),this.add.emit(d,Xe(0,.5,0),t,.26,.4)}});for(const s of r){this.impact(s,t),this.flash(s,t,3.4),this.smoke(s,26,1050648,.8,2);for(let o=0;o<40;o++)this.add.emit(s,Xe($(-1.5,1.5),$(0,3),$(-1.5,1.5)),t,$(.1,.22),$(.6,1.2),{g:-1})}this.job(.7,s=>{for(const[o,n]of a)o.material.opacity=1-s,n.material.opacity=.5*(1-s)},()=>a.forEach(([s,o])=>{this.kill(s),this.kill(o)})),await this.wait(.15)}async fx_light_rays(e,t=e.color){const a=[],r=this.ground(e.to);for(let n=0;n<7;n++){const l=n===0?.55:$(.14,.3),c=new ee(new ri(l*.7,l,14,14,1,!0),new ke({map:wt.beam,color:n?t:16777215,transparent:!0,blending:Be,depthWrite:!1,opacity:0,side:_t}));c.position.set(r.x+(n?$(-1.4,1.4):0),7,r.z+(n?$(-.8,.8):0)),c.renderOrder=21,c.userData.d=n*.05,this.scene.add(c),a.push(c)}const s=this.sprite(t,.2,r.clone().setY(.5)),o=this.groundDisc(wt.ring,t,.5,r);await this.job(.5,n=>{a.forEach(l=>l.material.opacity=Math.min(1,Math.max(0,(n-l.userData.d)*5))),s.scale.setScalar(.3+5*n),o.scale.setScalar(.5+2*n)}),this.impact(e.to,t),this.flash(e.to,16777215,5),this.shake=.5;for(let n=0;n<70;n++)this.add.emit(r.clone().add(Xe($(-1.3,1.3),0,$(-.8,.8))),Xe($(-.4,.4),$(2,6),$(-.4,.4)),Math.random()<.5?16777215:t,$(.1,.22),$(.7,1.3),{drag:1});this.job(.7,n=>{a.forEach(l=>l.material.opacity=1-n),s.material.opacity=1-n,o.scale.setScalar(2.5+6*n),o.material.opacity=1-n},()=>{a.forEach(n=>this.kill(n)),this.kill(s),this.kill(o)}),await this.wait(.25)}async fx_flames(e,t=e.color){await this.job(.7,()=>{for(let a=0;a<22;a++){const r=e.to.clone().sub(e.from).multiplyScalar($(1.4,2.2));r.add(Xe($(-.5,.5),$(0,1),$(-.4,.4))),this.add.emit(e.from,r,Math.random()<.3?16765056:t,$(.4,.8),$(.4,.7),{g:-1.5,drag:.6,s1:1.2})}}),this.impact(e.to,t),this.flash(e.to,16747050,4)}async fx_feral_claws(e,t=e.color){await this.wait(.1);for(let a=0;a<3;a++)this.later(a*.13,()=>{const r=new ee(new Ke(3.8,3.8),this.mat(a===1?16777215:t,{map:wt.claw}));r.position.copy(e.to).add(Xe($(-.2,.2),$(-.1,.3),0)),r.quaternion.copy(this.camera.quaternion),r.rotateZ(-.7+a*.55),r.renderOrder=23,this.scene.add(r),this.impact(e.to.clone().add(Xe($(-.5,.5),$(-.3,.5),0)),t);for(let s=0;s<20;s++)this.add.emit(e.to,Xe($(-4,4),$(-1,4),$(-2,2)),s%3?t:16777215,$(.08,.2),$(.5,1),{g:4});this.job(.55,s=>{r.scale.set(1,Math.min(1,s*5),1),r.material.opacity=s<.5?1:(1-s)/.5},()=>this.kill(r))});await this.wait(.55)}async fx_lightning(e,t=e.color){const a=new vd({color:t,transparent:!0,blending:Be}),r=new d_(new At,a);r.renderOrder=22,this.scene.add(r),await this.job(.5,()=>{const s=[];for(let o=0;o<=16;o++)s.push(e.from.clone().lerp(e.to,o/16).add(o&&o<16?Xe($(-.5,.5),$(-.5,.5),$(-.2,.2)):Xe(0,0,0)));r.geometry.setFromPoints(s),a.opacity=Math.random()<.3?.3:1},()=>this.kill(r)),this.impact(e.to,t),this.flash(e.to,t,4)}async fx_whirlwind(e,t=e.color){await this.job(.8,a=>{for(let r=0;r<12;r++){const s=a*25+r*.55,o=1.4*(1-a*.4);this.add.emit(Xe(e.to.x+Math.cos(s)*o,a*2.6,e.to.z+Math.sin(s)*o),Xe(-Math.sin(s)*4,1.5,Math.cos(s)*4),t,.22,.45)}}),this.impact(e.to,t)}async fx_frost_shards(e,t=e.color){const a=new Ei(.14,1.7,5);a.rotateX(Math.PI/2);const r=[];for(let n=0;n<8;n++){const l=new ee(a,new ke({color:15137023,transparent:!0}));l.userData.o=e.from.clone().add(Xe($(-.4,.4),$(-.2,1.1),0)),l.userData.d=n*.04,l.userData.arc=Xe($(-1,1),$(.6,1.8),0),this.scene.add(l),r.push(l)}await this.job(.5,n=>{for(const l of r){const c=Math.min(1,Math.max(0,(n-l.userData.d)/.6)),h=l.userData.o.clone().lerp(e.to,mi(c)).addScaledVector(l.userData.arc,Math.sin(c*Math.PI));l.lookAt(e.to),l.position.copy(h),this.add.emit(h,Xe(0,0,0),11462399,.3,.35,{s1:.05})}},()=>r.forEach(n=>this.kill(n)));const s=this.ground(e.to),o=new Ei(1,1,6);for(let n=0;n<9;n++){const l=n/9*6.28,c=new ke({color:n%2?12577535:16777215,transparent:!0,opacity:.85}),h=new ee(o,c),u=$(1.2,2.4);h.position.set(s.x+Math.cos(l)*$(.6,1.1),0,s.z+Math.sin(l)*$(.4,.8)),h.rotation.set($(-.4,.4),0,$(-.4,.4)),h.scale.set(.18,.01,.18),this.scene.add(h),h.userData.h=u,this.job(1.1,d=>{const f=d<.15?mi(d/.15):d>.8?1-(d-.8)/.2:1;h.scale.y=Math.max(.01,f*u),h.position.y=h.scale.y/2,c.opacity=.85*(d>.8?(1-d)/.2:1)},()=>{this.kill(h)})}this.impact(e.to,t),this.flash(e.to,14677247,4.6),this.burst(e.to,15268095,80,5,.16,{g:5}),this.smoke(e.to,18,13625599,.7,1.6),await this.wait(.25)}async fx_arcane_bolt(e){return this.fx_dardo(e)}async fx_dardo(e,t=e.color){const a=this.sprite(t,1.8,e.from),r=this.sprite(16777215,.7,e.from);let s=null;if(e.variant==="frost"||e.variant==="dawn"){const c=new Ei(.18,2.8,6);c.rotateX(Math.PI/2),s=new ee(c,new ke({color:e.variant==="frost"?15136511:16773296})),this.scene.add(s)}const o=new cn(e.from.clone(),e.from.clone().lerp(e.to,.5).add(Xe(0,1,0)),e.to.clone());await this.job(.5,c=>{const h=o.getPoint(mi(c));a.position.copy(h),r.position.copy(h),s&&(s.position.copy(h),s.lookAt(o.getPoint(Math.min(1,mi(c)+.05))));for(let u=0;u<14;u++)this.add.emit(h.clone().add(Xe($(-.15,.15),$(-.15,.15),$(-.15,.15))),Xe($(-.4,.4),$(-.4,.4),$(-.4,.4)),u%3?t:16777215,$(.25,.5),$(.4,.8),{drag:2.5,s1:.04})},()=>{this.kill(a),this.kill(r),s&&this.kill(s)}),this.impact(e.to,t),this.flash(e.to,t,4.4);const n=e.to.clone().sub(e.from).normalize(),l=new ee(new Ke(.45,7),this.mat(t,{opacity:.8}));l.rotation.x=-Math.PI/2,l.rotation.z=Math.atan2(n.x,n.z),l.position.copy(this.ground(e.to)).addScaledVector(Xe(n.x,0,n.z).normalize(),3).setY(.05),this.scene.add(l),this.job(.6,c=>{l.material.opacity=.8*(1-c)},()=>this.kill(l));for(let c=0;c<50;c++)this.add.emit(e.to,n.clone().multiplyScalar($(4,9)).add(Xe($(-.7,.7),$(-.5,.7),$(-.7,.7))),c%2?t:16777215,$(.14,.3),$(.4,.8),{drag:2});e.variant==="frost"&&(this.burst(e.to,15268095,60,4.5,.16,{g:5}),this.smoke(e.to,14,13625599,.6,1.4)),e.variant==="dawn"?await this.fx_light_rays({...e,targets:[e.to]},t):await this.wait(.2)}async fx_onda(e,t=e.color){const a=e.variant==="eclipse",r=this.ground(e.from);if(a){const d=this.sprite(t,.2,e.from.clone().add(Xe(0,1.3,0))),f=new ee(new br(.6,40),new ke({color:0,transparent:!0}));f.renderOrder=24,this.scene.add(f),await this.job(.55,g=>{d.scale.setScalar(.2+4.2*mi(g)),f.position.copy(d.position),f.quaternion.copy(this.camera.quaternion),f.scale.setScalar(.2+1.8*mi(g))}),this.job(.8,g=>{d.material.opacity=1-g,f.material.opacity=1-g},()=>{this.kill(d),this.kill(f)})}const s=(d,f,g)=>new Bt({transparent:!0,depthWrite:!1,side:_t,blending:d?Be:Hi,uniforms:{c:{value:new Le(f)},o:{value:g},t:{value:0}},vertexShader:"varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 vU; uniform vec3 c; uniform float o; uniform float t; void main(){ float band=sin(vU.x*60.+t*8.)*.5+.5; float a=pow(vU.y,2.2)*(.7+.5*band)*o; ${d?"gl_FragColor=vec4(c*a*1.6,1.);":"gl_FragColor=vec4(c,a*.9);"} }`}),o=new ri(1,1,1,64,1,!0);o.translate(0,.5,0);const n=new ee(o,s(!0,t,1)),l=new ee(o,s(!1,a?393484:2109520,1));[l,n].forEach((d,f)=>{d.position.copy(r),d.renderOrder=20+f,this.scene.add(d)});const c=this.groundDisc(wt.ring,t,1,r),h=r.distanceTo(this.ground(e.to))+2.6,u=new Set;await this.job(.9,(d,f)=>{const g=.6+h*mi(d);n.scale.set(g,2.4*(1-d*.35),g),l.scale.set(g*.985,2.4*(1-d*.35),g*.985),n.material.uniforms.t.value+=f,c.scale.setScalar(g*2.3),c.material.opacity=1-d;const _=d>.75?(1-d)/.25:1;n.material.uniforms.o.value=_,l.material.uniforms.o.value=_;for(let m=0;m<10;m++){const p=$(0,6.28);this.add.emit(Xe(r.x+Math.cos(p)*g,$(0,2),r.z+Math.sin(p)*g),Xe(Math.cos(p)*2,$(.5,2),Math.sin(p)*2),t,$(.15,.3),$(.4,.8))}for(const m of e.targets)!u.has(m)&&r.distanceTo(this.ground(m))<g&&(u.add(m),this.impact(m,t),this.flash(m,t,4),this.smoke(m,14,a?1050648:13625599,.7,1.8),this.shake=.5)},()=>{this.kill(n),this.kill(l),this.kill(c)});for(const d of e.targets)u.has(d)||this.impact(d,t);await this.wait(.2)}async fx_velo(e,t=e.color){const a=new Di(1,36,18,0,Math.PI*2,0,Math.PI/2),r=new Bt({transparent:!0,depthWrite:!1,blending:Be,side:_t,uniforms:{c:{value:new Le(t)},o:{value:0},t:{value:0}},vertexShader:"varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ vP=position; vec4 mv=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }",fragmentShader:`uniform vec3 c; uniform float o; uniform float t; varying vec3 vN; varying vec3 vV; varying vec3 vP;
        void main(){ float f=pow(1.-abs(dot(vN,vV)),1.6); float hex=step(.82,fract((vP.y*7.+atan(vP.z,vP.x)*3.)-t)); gl_FragColor=vec4(c*(f*1.6+hex*.6+.16)*o,1.); }`}),s=this.ground(e.to),o=new ee(a,r);o.position.copy(s),o.renderOrder=21,this.scene.add(o);const n=this.groundDisc(wt.ring,t,1,s);await this.job(.7,l=>{const c=e.from.clone().lerp(e.to,mi(l)).add(Xe(0,Math.sin(l*Math.PI)*.8,0));for(let h=0;h<16;h++)this.add.emit(c.clone().add(Xe($(-.4,.4),$(-.4,.4),$(-.3,.3))),Xe($(-.5,.5),$(0,.8),$(-.4,.4)),t,$(.4,.8),$(.6,1.1),{drag:2,s1:1.2})}),this.flash(e.to,t,3),await this.job(1.3,(l,c)=>{r.uniforms.o.value=l<.2?l/.2:l>.8?(1-l)/.2:1,r.uniforms.t.value+=c*2;const h=mi(Math.min(1,l*3));o.scale.set(2.1*h+.1,2.4*h+.1,2.1*h+.1),n.scale.setScalar(4.4*h),n.material.opacity=l>.8?(1-l)/.2:1;for(let u=0;u<6;u++)this.add.emit(Xe(s.x+$(-1.5,1.5),$(0,2),s.z+$(-1,1)),Xe($(-.3,.3),$(.3,1),$(-.3,.3)),Math.random()<.5?t:e.variant==="spores"?13172592:16777215,$(.14,.3),$(.7,1.3),{drag:1})},()=>{this.kill(o),this.kill(n)})}}const v=(i,e)=>i+Math.random()*(e-i),N=(i,e,t)=>new I(i,e,t),Ze=i=>1-Math.pow(1-i,3),Zs=i=>i*i*i,gr=`float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n2(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return s;}`;function Yi(i,e,t,a=!0){const r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);const s=new ii(r);return a&&(s.colorSpace=Ct),s}function nx(i,e,t,a,r,s=6e3){i.fillStyle=a,i.fillRect(0,0,e,t);for(let o=0;o<s;o++){const n=v(-r,r);i.fillStyle=`rgba(${n>0?255:0},${n>0?240:0},${n>0?220:0},${Math.abs(n)*.08})`;const l=v(1,5);i.fillRect(v(0,e),v(0,t),l,l)}}const me={};function lx(){me.rock=Yi(256,256,(e,t,a)=>{nx(e,t,a,"#6b5338",1,9e3),e.strokeStyle="rgba(20,12,6,.7)",e.lineWidth=2;for(let r=0;r<28;r++){e.beginPath();let s=v(0,t),o=v(0,a);e.moveTo(s,o);for(let n=0;n<6;n++)s+=v(-30,30),o+=v(-30,30),e.lineTo(s,o);e.stroke()}for(let r=0;r<60;r++)e.fillStyle=`rgba(${v(150,210)},${v(110,150)},${v(60,90)},.25)`,e.beginPath(),e.arc(v(0,t),v(0,a),v(2,9),0,7),e.fill()}),me.rock.wrapS=me.rock.wrapT=ha,me.ice=Yi(128,128,(e,t,a)=>{const r=e.createLinearGradient(0,0,t,a);r.addColorStop(0,"#e8fbff"),r.addColorStop(.5,"#7cc8f0"),r.addColorStop(1,"#2a6aa0"),e.fillStyle=r,e.fillRect(0,0,t,a),e.strokeStyle="rgba(255,255,255,.7)";for(let s=0;s<20;s++)e.lineWidth=v(.5,2),e.beginPath(),e.moveTo(v(0,t),v(0,a)),e.lineTo(v(0,t),v(0,a)),e.stroke()});const i=e=>Yi(256,256,(t,a)=>{t.translate(a/2,a/2),e(t,a/2)});me.crack=i((e,t)=>{e.strokeStyle="#fff",e.shadowColor="#fff",e.shadowBlur=6,e.lineCap="round";for(let a=0;a<11;a++){let r=a/11*6.28+v(-.2,.2),s=0,o=0;e.lineWidth=5,e.beginPath(),e.moveTo(0,0);for(let n=0;n<7;n++){r+=v(-.5,.5);const l=v(10,20);s+=Math.cos(r)*l,o+=Math.sin(r)*l,e.lineTo(s,o),e.lineWidth=Math.max(1,5-n*.7),Math.random()<.3&&(e.moveTo(s,o),e.lineTo(s+v(-20,20),o+v(-20,20)),e.moveTo(s,o))}e.stroke()}}),me.scorch=i((e,t)=>{const a=e.createRadialGradient(0,0,0,0,0,t);a.addColorStop(0,"rgba(255,255,255,1)"),a.addColorStop(.5,"rgba(255,255,255,.6)"),a.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=a,e.beginPath();for(let r=0;r<=40;r++){const s=r/40*6.28,o=t*v(.7,1);e.lineTo(Math.cos(s)*o,Math.sin(s)*o)}e.fill()}),me.frost=i((e,t)=>{e.strokeStyle="#fff",e.shadowColor="#bff",e.shadowBlur=5;for(let a=0;a<16;a++){const r=a/16*6.28;e.save(),e.rotate(r),e.lineWidth=3,e.beginPath(),e.moveTo(0,0),e.lineTo(t*.95,0),e.stroke();for(let s=1;s<5;s++){const o=t*s/5;e.lineWidth=1.5,e.beginPath(),e.moveTo(o,0),e.lineTo(o+14,12),e.moveTo(o,0),e.lineTo(o+14,-12),e.stroke()}e.restore()}}),me.claws=i((e,t)=>{e.strokeStyle="#fff",e.lineCap="round",e.shadowColor="#fff",e.shadowBlur=8;for(let a=-1;a<=1;a++)e.lineWidth=9,e.beginPath(),e.moveTo(-t*.8,a*34-40),e.quadraticCurveTo(0,a*34+10,t*.8,a*34+40),e.stroke()}),me.runes=i((e,t)=>{e.strokeStyle="#fff",e.fillStyle="#fff",e.shadowColor="#fff",e.shadowBlur=10;for(const[r,s]of[[t*.96,5],[t*.86,2],[t*.6,3],[t*.3,2]])e.lineWidth=s,e.beginPath(),e.arc(0,0,r,0,7),e.stroke();e.lineWidth=2;for(let r=0;r<2;r++){e.beginPath();for(let s=0;s<=5;s++){const o=s*4*Math.PI/5+r*.63-Math.PI/2;e.lineTo(Math.cos(o)*t*.6,Math.sin(o)*t*.6)}e.stroke()}e.font=`bold ${t*.13}px serif`,e.textAlign="center",e.textBaseline="middle";const a="\u16A0\u16A2\u16A6\u16A8\u16B1\u16B2\u16B7\u16B9\u16BA\u16BE\u16C1\u16C3\u16C7\u16C8\u16C9\u16CA\u16CF\u16D2\u16D6\u16D7\u16DA\u16DC\u16DE\u16DF";for(let r=0;r<24;r++)e.save(),e.rotate(r/24*6.28),e.fillText(a[r],0,-t*.73),e.restore()}),me.ring=i((e,t)=>{const a=e.createRadialGradient(0,0,t*.6,0,0,t);a.addColorStop(0,"rgba(255,255,255,0)"),a.addColorStop(.75,"rgba(255,255,255,1)"),a.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=a,e.fillRect(-t,-t,2*t,2*t)}),me.wing=Yi(512,256,(e,t,a)=>{e.translate(0,a*.85);for(let r=0;r<10;r++){const s=-.1-r*.15,o=470-r*26;e.save(),e.rotate(s);const n=e.createLinearGradient(0,0,o,0);n.addColorStop(0,"rgba(255,255,255,.95)"),n.addColorStop(.7,"rgba(255,255,255,.55)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(o*.5,-24-r*2,o,-3),e.quadraticCurveTo(o*.5,15,0,6),e.fill(),e.restore()}}),me.star=Yi(256,256,(e,t)=>{e.translate(t/2,t/2);for(let a=0;a<16;a++){e.save(),e.rotate(a/16*6.283);const r=t/2*(a%2?.62:1),s=e.createLinearGradient(0,0,r,0);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=s,e.beginPath(),e.moveTo(0,-6),e.lineTo(r,0),e.lineTo(0,6),e.fill(),e.restore()}}),me.slash=Yi(512,128,(e,t,a)=>{const r=e.createLinearGradient(0,0,t,0);r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.7,"rgba(255,255,255,.9)"),r.addColorStop(1,"rgba(255,255,255,1)"),e.fillStyle=r,e.beginPath(),e.moveTo(0,a/2),e.quadraticCurveTo(t/2,a*.1,t,a*.45),e.lineTo(t,a*.55),e.quadraticCurveTo(t/2,a*.32,0,a/2),e.fill()}),me.softGlow=Yi(256,256,(e,t)=>{const a=e.createRadialGradient(128,128,0,128,128,128);a.addColorStop(0,"rgba(255,255,255,1)"),a.addColorStop(.22,"rgba(255,250,235,0.75)"),a.addColorStop(.55,"rgba(255,235,200,0.22)"),a.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=a,e.fillRect(0,0,t,t)}),me.smoke=Yi(256,256,e=>{for(let t=0;t<22;t++){const a=t/22*6.28+v(-.3,.3),r=v(0,58),s=128+Math.cos(a)*r,o=128+Math.sin(a)*r,n=v(36,72),l=e.createRadialGradient(s,o,4,s,o,n);l.addColorStop(0,"rgba(255,255,255,0.28)"),l.addColorStop(.55,"rgba(240,240,240,0.12)"),l.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=l,e.beginPath(),e.arc(s,o,n,0,7),e.fill()}}),me.shard=Yi(128,128,e=>{e.translate(64,64);const t=e.createLinearGradient(-16,-56,18,56);t.addColorStop(0,"#ffffff"),t.addColorStop(.35,"#bff4ff"),t.addColorStop(1,"#3aa0e8"),e.fillStyle=t,e.beginPath(),e.moveTo(0,-58),e.lineTo(18,-8),e.lineTo(8,56),e.lineTo(-14,18),e.lineTo(-18,-22),e.closePath(),e.fill(),e.strokeStyle="rgba(255,255,255,0.9)",e.lineWidth=2,e.stroke()}),me.plasma=Yi(256,64,(e,t,a)=>{const r=e.createLinearGradient(0,0,t,0);r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.25,"rgba(255,255,255,0.95)"),r.addColorStop(.75,"rgba(255,255,255,0.95)"),r.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=r,e.fillRect(0,26,t,12);const s=e.createLinearGradient(0,0,0,a);s.addColorStop(0,"rgba(255,255,255,0)"),s.addColorStop(.5,"rgba(255,255,255,0.55)"),s.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=s,e.fillRect(16,4,t-32,a-8)}),me.shockwave=Yi(256,256,e=>{const t=e.createRadialGradient(128,128,52,128,128,128);t.addColorStop(0,"rgba(255,255,255,0)"),t.addColorStop(.58,"rgba(255,255,255,0.18)"),t.addColorStop(.78,"rgba(255,255,255,0.98)"),t.addColorStop(.88,"rgba(255,255,255,0.42)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,256,256)}),me.voidDecal=i((e,t)=>{const a=e.createRadialGradient(0,0,6,0,0,t);a.addColorStop(0,"rgba(255,255,255,0.95)"),a.addColorStop(.45,"rgba(200,140,255,0.55)"),a.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=a,e.beginPath(),e.arc(0,0,t,0,7),e.fill(),e.strokeStyle="rgba(255,255,255,0.85)",e.lineWidth=3;for(let r=0;r<8;r++){const s=r/8*6.28;e.beginPath();for(let o=0;o<=18;o++){const n=o/18,l=n*t*.92,c=s+n*2.1;o===0?e.moveTo(Math.cos(c)*l,Math.sin(c)*l):e.lineTo(Math.cos(c)*l,Math.sin(c)*l)}e.stroke()}})}function Vc(i,e,t=1){const a=i.attributes.position,r=new I;for(let s=0;s<a.count;s++){r.fromBufferAttribute(a,s);const o=Math.sin(r.x*12.9898*t+r.y*78.233+r.z*37.719)*43758.5453,n=o-Math.floor(o)-.5;r.multiplyScalar(1+n*e),a.setXYZ(s,r.x,r.y,r.z)}return i.computeVertexNormals(),i}const cx="varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",hx=`uniform vec3 c1,c2; uniform float t,o,seed,mode,dist; varying vec2 vUv; ${gr}
void main(){ vec2 p=vUv-.5; float r=length(p)*2.;
  vec2 q=p*3.+vec2(seed); float w=fbm(q+vec2(0.,-t*1.3)); float d=fbm(q*1.7+w*dist+vec2(t*.4,-t*.9));
  float m=smoothstep(1.,.15,r+ (d-.5)*.9);
  if(mode<.5){ float a=m*o*.85; if(a<.01)discard; gl_FragColor=vec4(mix(c2,c1,d),a); }
  else { float core=smoothstep(.55,0.,r+(d-.5)*.6); vec3 col=mix(c1,c2,core)*(m*1.4+core*1.6); gl_FragColor=vec4(col*o,1.); } }`;class ux extends ox{constructor(e,t){super(e,t),lx(),this.light=new rs(16777215,0,9,1.6),this.light.position.set(0,1.5,0),e.add(this.light),this.light2=new rs(16777215,0,7,1.6),e.add(this.light2),this.hit=null;const a=new ai({map:me.rock,bumpMap:me.rock,bumpScale:2.5,roughness:.95,metalness:.05,flatShading:!0,color:15257512,emissive:5909e3,emissiveIntensity:.35});this.spikes=new Ga(Vc(new Ei(.32,1.6,7,5).translate(0,.8,0),.28,1.3),a,24),this.debris=new Ga(Vc(new Ch(.11,1),.45,2.1),a,70);const r=new Bt({transparent:!0,depthWrite:!1,side:_t,uniforms:{uTime:{value:0}},vertexShader:`varying vec3 vN; varying vec3 vV; varying vec3 vP;
        void main(){
          vP = position;
          vec4 wp = vec4(position, 1.0);
          #ifdef USE_INSTANCING
            wp = instanceMatrix * wp;
            mat3 nm = mat3(instanceMatrix);
            vec3 nWorld = normalize(nm * normal);
          #else
            vec3 nWorld = normal;
          #endif
          vec4 mv = modelViewMatrix * wp;
          vN = normalize(normalMatrix * nWorld);
          vV = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`uniform float uTime; varying vec3 vN; varying vec3 vV; varying vec3 vP;
        float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        void main(){
          float ndv = abs(dot(normalize(vN), normalize(vV)));
          float fresnel = pow(1.0 - ndv, 2.35);
          // Internal crystalline facet shimmer & frozen veins
          float vein = pow(abs(sin(vP.y * 16.0 + vP.x * 24.0 + uTime * 2.5) * cos(vP.z * 20.0 - vP.y * 10.0)), 4.0);
          float glint = pow(max(0.0, dot(reflect(-normalize(vV), normalize(vN)), normalize(vec3(0.4, 0.85, 0.35)))), 14.0);
          vec3 deepCore = vec3(0.04, 0.24, 0.42);
          vec3 glacial  = vec3(0.22, 0.74, 0.98);
          vec3 iceRim   = vec3(0.92, 0.98, 1.0);
          vec3 col = mix(deepCore, glacial, smoothstep(0.15, 0.75, 1.0 - ndv) + vein * 0.45);
          col = mix(col, iceRim, clamp(fresnel * 1.15 + glint * 0.9 + vein * 0.3, 0.0, 1.0));
          float alpha = clamp(0.26 + fresnel * 0.68 + vein * 0.22 + glint * 0.35, 0.0, 0.94);
          gl_FragColor = vec4(col, alpha);
        }`});this._iceMat=r,this.shards=new Ga(Vc(new Xn(.11,1).scale(.42,2.25,.42),.16,3.3),r,96);for(const s of[this.spikes,this.debris,this.shards])s.count=0,s.frustumCulled=!1,s.renderOrder=18,e.add(s),s.instanceMatrix.setUsage(Ms);this._m=new lt,this._q=new wi,this._s=new I,this._e=new Mi}cam(){return this.camera}bill(e,t,a,r,s=1,o=1,n=1.4){const l=new Bt({uniforms:{c1:{value:new Le(a)},c2:{value:new Le(r)},t:{value:v(0,9)},o:{value:o},seed:{value:v(0,50)},mode:{value:s},dist:{value:n}},vertexShader:cx,fragmentShader:hx,transparent:!0,depthWrite:!1,blending:s>.5?Be:Hi}),c=new ee(new Ke(1,1),l);return c.position.copy(e),c.scale.setScalar(t),c.renderOrder=s>.5?24:19,c.userData.bill=!0,this.scene.add(c),c}face(e){e.quaternion.copy(this.camera.quaternion)}decal(e,t,a,r,s=1,o=0,n=!0){const l=new ke({map:e,color:t,transparent:!0,opacity:s,depthWrite:!1,blending:n?Be:Hi}),c=new ee(new Ke(1,1),l);return c.rotation.set(-Math.PI/2,0,o),c.position.set(a.x,.025,a.z),c.scale.setScalar(r),c.renderOrder=6,this.scene.add(c),c}fadeKill(e,t,a=1,r=0){const s=e.scale.x;this.job(t,(o,n)=>{e.material.uniforms?(e.material.uniforms.o.value=a*(1-o),e.material.uniforms.t.value+=n):e.material.opacity=a*(1-o),r&&e.scale.setScalar(s*(1+r*o)),e.userData.bill&&this.face(e)},()=>this.kill(e))}smoke(e,t,a=2761760,r=1.2,s=1.6,o=.6){for(let n=0;n<t;n++){const l=this.bill(e.clone().add(N(v(-.5,.5),v(0,.4),v(-.4,.4))),r*v(.7,1.2),a,0,0,0,2.2),c=N(v(-.4,.4),v(.3,1)*o,v(-.3,.3)),h=l.scale.x;this.job(s*v(.8,1.2),(u,d)=>{l.position.addScaledVector(c,d),l.scale.setScalar(h*(1+u*1.2)),l.material.uniforms.o.value=(u<.15?u/.15:1-(u-.15)/.85)*.8,l.material.uniforms.t.value+=d*.6,this.face(l)},()=>this.kill(l))}}lightPulse(e,t,a=40,r=.5,s=0){const o=s?this.light2:this.light;o.position.copy(e).setY(Math.max(.8,e.y)),o.color.set(t),this.job(r,n=>{o.intensity=a*(n<.1?n/.1:Math.pow(1-(n-.1)/.9,2))},()=>o.intensity=0)}setInst(e,t,a,r,s){this._e.set(r.x,r.y,r.z),this._q.setFromEuler(this._e),this._s.set(s.x??s,s.y??s,s.z??s),this._m.compose(a,this._q,this._s),e.setMatrixAt(t,this._m)}debrisBurst(e,t,a=4,r=1.3,s=this.debris){const o=[];for(let l=0;l<t;l++)o.push({p:e.clone().add(N(v(-.2,.2),v(0,.3),v(-.2,.2))),v:N(v(-1,1),v(.6,1.6),v(-1,1)).multiplyScalar(a*v(.4,1)),r:N(v(0,6),v(0,6),v(0,6)),w:N(v(-9,9),v(-9,9),v(-9,9)),s:v(.6,1.8)});const n=s.count;s.count=Math.min(s.instanceMatrix.count,n+t),this.job(r,(l,c)=>{o.forEach((h,u)=>{n+u>=s.instanceMatrix.count||(h.v.y-=9.8*c,h.p.addScaledVector(h.v,c),h.p.y<.05&&(h.p.y=.05,h.v.multiplyScalar(.4),h.v.y=Math.abs(h.v.y)*.5),h.r.addScaledVector(h.w,c),this.setInst(s,n+u,h.p,h.r,h.s*(l>.8?(1-l)/.2:1)))}),s.instanceMatrix.needsUpdate=!0},()=>{s.count=Math.max(0,s.count-t)})}converge(e,t,a=60,r=1.6,s=.5,o=16777215){return this.job(s,()=>{for(let n=0;n<a*.1;n++){const l=N(v(-1,1),v(-.6,1),v(-1,1)).normalize().multiplyScalar(r*v(.7,1));this.add.emit(e.clone().add(l),l.clone().multiplyScalar(-2.2),Math.random()<.3?o:t,v(.08,.18),.45,{drag:0,s1:.02})}})}impactCore(e,t,a=1,r=.5,s=!1){if(s){this.flash(e,t,1.5*a);const n=this.decal(me.ring,t,e,.3,.8);this.job(.55,l=>{n.scale.setScalar(.3+3.6*a*Ze(l)),n.material.opacity=.8*(1-l)},()=>this.kill(n)),this.burst(e,t,22*a,4*a,.16,{g:3}),this.lightPulse(e,t,22*a,.5),this.shake=Math.max(this.shake,r),this.hit&&this.hit(e,t,a*.3);return}this.flash(e,t,2.2*a);const o=this.bill(e,1.5*a,t,16777215,1,.8,1.8);this.fadeKill(o,.45,.8,1.3),this.doubleShockwave(e,t,4.1*a),this.burst(e,t,50*a,5*a,.22,{col2:16777215,g:3}),this.lightPulse(e,t,55*a,.6),this.shake=Math.max(this.shake,r),this.hit&&this.hit(e,t,a*.7)}async windup(e,t,a="VUOTO",r=.14){Dt.windup(a);const s=new ee(new Ke(1,1),new ke({map:me.softGlow,color:t,transparent:!0,opacity:0,blending:Be,depthWrite:!1}));s.position.copy(e),s.renderOrder=22,this.scene.add(s),this.lightPulse(e,t,38,r+.18,1),await this.job(r,o=>{s.scale.setScalar(.7+Ze(o)*2.1),s.material.opacity=Math.sin(o*Math.PI)*.92,this.face(s);for(let n=0;n<4;n++){const l=v(0,6.28),c=v(.9,1.8)*(1-o*.55),h=e.clone().add(N(Math.cos(l)*c,v(-.4,.7),Math.sin(l)*c));this.add.emit(h,e.clone().sub(h).multiplyScalar(3.2),Math.random()<.35?16777215:t,v(.08,.17),.24,{drag:0,s1:.02})}},()=>this.kill(s))}puff(e,t,a,r=.6,s=1.9,o=.9,n=!1,l=.65){const c=new ke({map:me.smoke,color:a,transparent:!0,opacity:0,depthWrite:!1,blending:n?Be:Hi}),h=new ee(new Ke(1,1),c);h.position.copy(e),h.scale.setScalar(r),h.renderOrder=n?21:14;const u=v(-2.2,2.2);this.scene.add(h),this.job(o,(d,f)=>{h.position.addScaledVector(t,f),t.multiplyScalar(1-f*1.1),h.scale.setScalar(r+(s-r)*Ze(d)),c.opacity=(d<.15?d/.15:1-(d-.15)/.85)*l,this.face(h),h.rotation.z+=u*f},()=>this.kill(h))}doubleShockwave(e,t,a=3.8){const r=this.ground(e),s=this.decal(me.shockwave,16777215,r,.35,.95,v(0,6),!0);this.job(.42,o=>{s.scale.setScalar(.35+a*.72*Ze(o)),s.material.opacity=.95*(1-o)},()=>this.kill(s)),this.later(.06,()=>{const o=this.decal(me.shockwave,t,r,.45,.92,v(0,6),!0);this.job(.62,n=>{o.scale.setScalar(.45+a*1.15*Ze(n)),o.material.opacity=.92*(1-n)},()=>this.kill(o))})}persistentDecal(e,t,a,r=3,s=2.2,o=!0,n=.85){const l=this.ground(a),c=this.decal(e,t,l,r*.25,n,v(0,6),o);return this.job(s,h=>{const u=Math.min(1,h/.12);c.scale.setScalar(r*(.25+.75*Ze(u))),c.material.opacity=h<.45?n:n*(1-(h-.45)/.55)},()=>this.kill(c)),c}aftermath(e,t,a,r=1.55){const s=this.ground(e),o=String(t||"").toUpperCase();this.job(r,n=>{const l=1-n;if(!(Math.random()>.65*l+.15))if(o==="FUOCO")this.add.emit(N(s.x+v(-1.1,1.1),v(.08,.4),s.z+v(-.9,.9)),N(v(-.4,.4),v(1,2.5),v(-.4,.4)),Math.random()<.45?16765024:16734750,v(.06,.15),v(.5,1),{drag:.7}),Math.random()<.28&&this.puff(N(s.x+v(-.7,.7),v(.15,.5),s.z+v(-.6,.6)),N(v(-.3,.3),v(.7,1.4),v(-.3,.3)),2498074,.45,1.5,1,!1,.48*l);else if(o==="ACQUA"||o==="GHIACCIO"||o==="FROST")this.norm.emit(N(s.x+v(-1.2,1.2),v(.05,.4),s.z+v(-1,1)),N(v(-.4,.4),v(.25,.75),v(-.4,.4)),10283263,v(.18,.36),v(.6,1.1),{drag:1.5}),this.add.emit(N(s.x+v(-1,1),v(.1,.9),s.z+v(-.9,.9)),N(v(-.3,.3),v(-.4,.3),v(-.3,.3)),15268863,v(.05,.12),v(.4,.8));else if(o==="ELETTRO")Math.random()<.55&&this.add.emit(N(s.x+v(-1.2,1.2),v(.05,.5),s.z+v(-1,1)),N(v(-1.6,1.6),v(.8,2.8),v(-1.6,1.6)),Math.random()<.5?16318328:5626111,v(.05,.13),v(.18,.4),{g:4});else if(o==="LUCE")this.add.emit(N(s.x+v(-1.1,1.1),v(.1,.8),s.z+v(-.9,.9)),N(v(-.2,.2),v(.6,1.5),v(-.2,.2)),Math.random()<.5?16774864:16765544,v(.06,.14),v(.6,1.1));else if(o==="VENTO"){const c=n*14+v(0,6.28),h=v(.5,1.5);this.norm.emit(N(s.x+Math.cos(c)*h,v(.1,.9),s.z+Math.sin(c)*h),N(-Math.sin(c)*2.2,v(.3,.9),Math.cos(c)*2.2),Math.random()<.5?9132587:6187834,v(.09,.16),v(.45,.85))}else o==="TERRA"||o==="BESTIA"?Math.random()<.35&&this.puff(N(s.x+v(-.9,.9),v(.1,.4),s.z+v(-.8,.8)),N(v(-.4,.4),v(.35,.9),v(-.4,.4)),6179382,.5,1.5,.95,!1,.42*l):(this.norm.emit(N(s.x+v(-1.1,1.1),v(.1,.6),s.z+v(-.9,.9)),N(v(-.3,.3),v(.5,1.3),v(-.3,.3)),1970216,v(.14,.28),v(.6,1.1),{drag:.9}),this.add.emit(N(s.x+v(-1,1),v(.1,.7),s.z+v(-.9,.9)),N(v(-.3,.3),v(.6,1.6),v(-.3,.3)),a,v(.05,.12),v(.5,.9)))})}firePlume(e,t,a,r=5.5){const s=new Ke(t,a,1,1);s.translate(0,a*.42,0);const o=new Bt({transparent:!0,depthWrite:!1,blending:Be,side:_t,uniforms:{t:{value:v(0,12)},o:{value:0},spd:{value:r},seed:{value:v(0,50)}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`${gr}
        uniform float t; uniform float o; uniform float spd; uniform float seed; varying vec2 vUv;
        void main(){
          // Center x in [-1, 1], y in [0, 1]
          float x = (vUv.x - 0.5) * 2.0;
          float y = vUv.y;
          // Rising turbulent UV distortion
          vec2 uv1 = vec2(vUv.x * 3.0 + seed, y * 2.8 - t * spd * 0.48);
          vec2 uv2 = vec2(vUv.x * 6.2 - seed * 0.5, y * 5.2 - t * spd * 0.82);
          float n1 = fbm(uv1);
          float n2 = fbm(uv2);
          float turb = n1 * 0.65 + n2 * 0.35;
          // Organic swaying teardrop/tongue profile \u2014 wider at base, flickering jagged licks at top
          float sway = (turb - 0.5) * (0.45 + y * 0.75);
          float halfW = mix(0.68, 0.08, pow(y, 0.85)) + (n2 - 0.5) * 0.28;
          float distX = abs(x + sway) / max(0.06, halfW);
          float shape = (1.0 - smoothstep(0.22, 1.05, distX)) * smoothstep(0.0, 0.26, y) * (1.0 - smoothstep(0.42, 1.0, y + (0.5 - turb) * 0.58));
          float density = clamp(shape * (0.55 + turb * 1.15), 0.0, 1.0);
          float alpha = smoothstep(0.08, 0.72, density) * o;
          if (alpha < 0.015) discard;
          // Blackbody thermal gradient: deep crimson licks -> vivid orange-gold body -> tight warm-gold core (zero whiteout!)
          vec3 crimson = vec3(0.72, 0.08, 0.02);
          vec3 orange  = vec3(0.98, 0.38, 0.03);
          vec3 core    = vec3(1.00, 0.84, 0.36);
          float heat = clamp(density * (1.12 - y * 0.68) + (1.0 - distX) * 0.20, 0.0, 1.0);
          vec3 col = mix(crimson, orange, smoothstep(0.18, 0.58, heat));
          col = mix(col, core, smoothstep(0.70, 0.96, heat));
          gl_FragColor = vec4(col * alpha * 0.78, alpha);
        }`}),n=new ee(s,o);return n.position.copy(e),n.renderOrder=25,n.userData.bill=!0,this.scene.add(n),n}slashRibbon(e,t,a,r,s,o,n){const l=new Pa(t*.52,t,28,1,-Math.PI*.62,Math.PI*1.24),c=new Bt({transparent:!0,depthWrite:!1,blending:Be,side:_t,uniforms:{c1:{value:new Le(a)},c2:{value:new Le(r)},p:{value:0},o:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform vec3 c1; uniform vec3 c2; uniform float p; uniform float o; varying vec2 vUv;
        void main(){
          float r = length(vUv - vec2(0.5)) * 2.0;
          float ang = atan(vUv.y - 0.5, vUv.x - 0.5);
          float edge = smoothstep(0.48, 0.85, r) * (1.0 - smoothstep(0.88, 1.0, r));
          float sweep = smoothstep(p - 0.55, p, (ang + 2.0) / 4.0) * (1.0 - smoothstep(p, p + 0.25, (ang + 2.0) / 4.0));
          float a = edge * sweep * o;
          if (a < 0.01) discard;
          vec3 col = mix(c1, c2, smoothstep(0.72, 0.92, r));
          gl_FragColor = vec4(col * 1.8 * a, a);
        }`}),h=new ee(l,c);return h.position.copy(e),h.rotation.set(s,o,n),h.renderOrder=25,this.scene.add(h),h}ground(e){return N(e.x,0,e.z)}async fx_rock_eruption(e){await this.windup(e.from,14721104,"TERRA",.14),Dt.attack("TERRA",(e.atk||1200)/1100),this.later(.32,()=>{this.persistentDecal(me.crack,14260808,e.to,3.4,2.25,!0,.85),this.persistentDecal(me.scorch,1708554,e.to,3.2,2.25,!1,.78),this.aftermath(e.to,"TERRA",14721104,1.55)});const t=this.ground(e.from),a=this.ground(e.to),r=a.clone().sub(t),s=r.length();r.normalize();const o=14721104,n=this.decal(me.crack,16747056,t,.5,1,v(0,6));this.lightPulse(t.clone().setY(.4),16744496,18,.5,1),this.smoke(t,4,5916210,1,1.1,.5),this.shake=.25,await this.job(.32,_=>{n.scale.setScalar(.5+2.2*Ze(_));for(let m=0;m<4;m++)this.norm.emit(t.clone().add(N(v(-.8,.8),.05,v(-.8,.8))),N(v(-.3,.3),v(.5,1.5),v(-.3,.3)),9072720,v(.1,.2),.7,{g:2})});const l=8,c=this.spikes,h=[];c.count=0;for(let _=0;_<l;_++){const m=(_+1)/(l+1),p=t.clone().addScaledVector(r,s*m).add(N(v(-.25,.25),0,v(-.25,.25)));h.push({p,t:m,h:.45+m*.5,r:N(v(-.35,.35),v(0,6),v(-.35,.35))})}const u=[];await this.job(.42,_=>{c.count=h.length,h.forEach((m,p)=>{const y=Math.max(0,Math.min(1,(_-m.t*.8)/.25));y>0&&!m.done&&(m.done=1,this.debrisBurst(m.p,3,2.2,.8),u.push(this.decal(me.crack,9067056,m.p,.9,.8,v(0,6),!1)),this.shake=Math.max(this.shake,.18));const S=m.h*(y<1?Ze(y)*1.15:1);this.setInst(c,p,m.p,m.r,{x:.8,y:Math.max(.001,S),z:.8})}),c.instanceMatrix.needsUpdate=!0});const d=[];for(let _=0;_<9;_++){const m=_/9*6.28,p=_===0?0:v(.35,.7);d.push({p:a.clone().add(N(Math.cos(m)*p,0,Math.sin(m)*p)),r:N(Math.sin(m)*.45*(_?1:0),v(0,6),-Math.cos(m)*.45*(_?1:0)),h:_?v(.9,1.4):1.9})}c.count=l+d.length;const f=this.decal(me.crack,16742944,a,3.4,1,v(0,6)),g=this.decal(me.scorch,1707784,a,3,.85,0,!1);this.impactCore(e.to,o,1.1,.85),this.debrisBurst(e.to.clone().setY(.3),40,5,1.5),this.smoke(a,7,6179382,1.6,1.8,.7);for(let _=0;_<40;_++)this.add.emit(a.clone().add(N(v(-.6,.6),v(0,1),v(-.6,.6))),N(v(-2,2),v(2,5),v(-2,2)),Math.random()<.5?16752704:16769184,v(.05,.1),v(.5,1),{g:6,drag:.5});await this.job(.16,_=>{d.forEach((m,p)=>this.setInst(c,l+p,m.p,m.r,{x:1.05,y:m.h*Ze(_),z:1.05})),c.instanceMatrix.needsUpdate=!0}),this.job(1.5,_=>{const m=_<.55?1:1-Ze((_-.55)/.45);h.forEach((p,y)=>this.setInst(c,y,p.p.clone().setY(-(1-m)*.6),p.r,{x:.8,y:Math.max(.001,p.h*m),z:.8})),d.forEach((p,y)=>this.setInst(c,l+y,p.p.clone().setY(-(1-m)*.9),p.r,{x:1.05,y:Math.max(.001,p.h*m),z:1.05})),c.instanceMatrix.needsUpdate=!0,f.material.color.setRGB(1-_*.6,.48*(1-_),.12*(1-_)),n.material.opacity=1-_,f.material.opacity=1-_*_,u.forEach(p=>p.material.opacity=.8*(1-_))},()=>{c.count=0,[n,f,g,...u].forEach(_=>this.kill(_))}),this.later(1.2,()=>this.fadeKill(g,.8,.85))}async fx_tidal_wave(e){await this.windup(e.from,4172031,"ACQUA",.14),Dt.attack("ACQUA",(e.atk||1200)/1100),this.later(.32,()=>{this.persistentDecal(me.frost,6080767,e.to,3.4,2.2,!0,.72),this.aftermath(e.to,"ACQUA",4172031,1.5)});const t=this.ground(e.from),a=this.ground(e.to),r=a.clone().sub(t).normalize(),s=N(r.z,0,-r.x),o=4172031;await this.job(.35,(_,m)=>{for(let p=0;p<10;p++){const y=_*18+p*.63,S=1.1-_*.5;this.add.emit(t.clone().add(N(Math.cos(y)*S,_*2+v(0,.4),Math.sin(y)*S)),N(0,1.2,0),p%3?o:14677759,v(.08,.16),.5,{drag:1})}});const n=new Ke(2.8,1.8,40,20),l=n.attributes.position;for(let _=0;_<l.count;_++){const m=l.getY(_)/1.8+.5;l.setZ(_,Math.sin(m*Math.PI*.9)*.9*m-m*m*.4),l.setY(_,(m-.5)*1.8+.9)}n.computeVertexNormals();const c=new Bt({uniforms:{t:{value:0},o:{value:0},c:{value:new Le(o)}},transparent:!0,depthWrite:!1,side:_t,vertexShader:"varying vec2 vUv; uniform float t; void main(){ vUv=uv; vec3 p=position; p.z+=sin(uv.x*9.+t*6.)*.08*uv.y; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }",fragmentShader:`uniform float t,o; uniform vec3 c; varying vec2 vUv; ${gr}
        void main(){ float n=fbm(vec2(vUv.x*5.,vUv.y*3.-t*2.)); float foam=smoothstep(.62,.9,n+vUv.y*.45); float edge=smoothstep(0.,.12,vUv.x)*smoothstep(1.,.88,vUv.x);
          float a=(.55+.45*n)*edge*smoothstep(1.02,.7,vUv.y+ (n-.5)*.3)*o; vec3 col=mix(c*.55,c*1.2,vUv.y)+vec3(foam)*1.1; gl_FragColor=vec4(col,a); }`}),h=new ee(n,c);h.renderOrder=23,this.scene.add(h),h.lookAt(h.position.clone().sub(r));const u=t.clone().addScaledVector(r,.3),d=t.distanceTo(a);await this.job(.5,(_,m)=>{const p=Zs(Math.min(1,_*1.15));h.position.copy(u).addScaledVector(r,(d-.2)*p),h.scale.set(.7+.6*_,.6+.9*_,1),c.uniforms.o.value=Math.min(1,_*3),c.uniforms.t.value+=m;for(let y=0;y<6;y++)this.add.emit(h.position.clone().addScaledVector(s,v(-1.3,1.3)).add(N(0,v(1.2,2.4)*h.scale.y*.9,0)),r.clone().multiplyScalar(v(1,3)).add(N(0,v(0,1.5),0)),15268863,v(.05,.12),.6,{g:4})}),this.impactCore(e.to,o,1.1,.7);for(let _=0;_<90;_++){const m=N(v(-1.6,1.6),v(2.5,6.5),v(-1.6,1.6));this.norm.emit(e.to.clone().add(N(v(-.3,.3),-.3,v(-.3,.3))),m,Math.random()<.4?16777215:8177919,v(.06,.14),v(.8,1.3),{g:9,drag:.3})}const f=this.bill(e.to.clone().add(N(0,.6,0)),2.6,12577023,2783952,1,1,2.4);f.scale.y=3.4,this.job(.7,(_,m)=>{f.material.uniforms.o.value=1-_,f.material.uniforms.t.value+=m*2,f.scale.set(2.6*(1+_*.5),3.4*(1+_),1),this.face(f)},()=>this.kill(f));for(let _=0;_<3;_++)this.later(_*.15,()=>{const m=this.decal(me.ring,10476799,a,.3,.9);this.job(.9,p=>{m.scale.setScalar(.3+4*Ze(p)),m.material.opacity=.9*(1-p)},()=>this.kill(m))});const g=this.decal(me.scorch,866918,a,3.2,.8,0,!1);this.later(.9,()=>this.fadeKill(g,1,.8)),this.job(.45,(_,m)=>{c.uniforms.o.value=1-_,c.uniforms.t.value+=m,h.scale.y*=.97,h.position.addScaledVector(r,m*1.2)},()=>this.kill(h)),this.later(.15,()=>this.smoke(a,4,10139856,1.4,1.4,.5)),await this.wait(.1)}tendril(e,t,a,r=.07){const s=e.clone().lerp(t,.5).add(N(v(-1,1),v(1,2),v(-1,1))),o=new Fs([e,e.clone().lerp(s,.5).add(N(v(-.4,.4),.3,v(-.4,.4))),s,t]),n=new na(o,40,r,6,!1);n.attributes.position;const l=new Bt({uniforms:{k:{value:0},c:{value:new Le(a)},t:{value:0},o:{value:1}},transparent:!0,depthWrite:!1,blending:Be,vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float k,t,o; uniform vec3 c; varying vec2 vUv; ${gr} void main(){ if(vUv.x>k) discard; float n=fbm(vec2(vUv.x*12.-t*3.,vUv.y*3.)); float tip=smoothstep(k-.08,k,vUv.x);
        vec3 col=c*(.5+n*1.4)+vec3(.9,.7,1.)*tip*1.5; gl_FragColor=vec4(col*o*(.6+.4*sin(vUv.y*6.28*2.)),1.); }`}),c=new ee(n,l);return c.renderOrder=23,this.scene.add(c),c}async fx_shadow_tendrils(e){await this.windup(e.from,10178047,"BUIO",.14),Dt.attack("BUIO",(e.atk||1200)/1100),this.later(.34,()=>{this.persistentDecal(me.voidDecal,9976063,e.to,3.8,2.4,!0,.9),this.aftermath(e.to,"BUIO",10178047,1.7)});const t=this.ground(e.from),a=this.ground(e.to),r=e.variant==="eclipse"?12593256:10178047,s=this.decal(me.voidDecal,2492482,t,.2,.95,v(0,6),!1),o=this.decal(me.ring,r,t,.3,.95);this.converge(e.from,8005848,55,1.7,.32,16728200),await this.job(.32,f=>{s.scale.setScalar(.2+2.6*Ze(f)),s.rotation.z+=.06,o.scale.setScalar(.3+2.4*Ze(f)),o.material.opacity=1-f*.4;for(let g=0;g<4;g++)this.norm.emit(t.clone().add(N(v(-1,1),v(0,.5),v(-1,1))),N(v(-.4,.4),v(.4,1.4),v(-.4,.4)),1049630,v(.28,.55),.85)});const n=[];for(let f=0;f<7;f++){const g=f%3===0?16724080:f%2?10178047:2754634,_=this.tendril(e.from.clone().add(N(v(-.5,.5),v(-.35,.45),v(-.3,.3))),e.to.clone().add(N(v(-.5,.5),v(-.4,.5),v(-.3,.3))),g,v(.055,.105));n.push({m:_,d:f*.038})}const l=new ee(new Di(.62,20,16),new ke({color:393486}));l.position.copy(e.to),l.scale.setScalar(.01),l.renderOrder=23,this.scene.add(l);const c=new ee(new mo(.95,.065,10,36),new ke({color:r,transparent:!0,opacity:0,blending:Be,depthWrite:!1}));c.position.copy(e.to),c.rotation.x=Math.PI*.42,c.renderOrder=24,this.scene.add(c),await this.job(.48,(f,g)=>{n.forEach(m=>{const p=Math.max(0,Math.min(1,(f-m.d)/.55));m.m.material.uniforms.p.value=Ze(p)});const _=Math.max(0,(f-.35)/.65);l.scale.setScalar(.01+Ze(_)*1.15),c.scale.setScalar(1.8-Ze(_)*.95),c.material.opacity=_*.95,c.rotation.z+=g*5;for(let m=0;m<4;m++){const p=v(0,6.28),y=v(.8,2);this.add.emit(e.to.clone().add(N(Math.cos(p)*y,v(-.4,.9),Math.sin(p)*y)),N(-Math.cos(p)*2.2,v(.3,1.1),-Math.sin(p)*2.2),Math.random()<.35?16730248:12087551,v(.07,.14),.55)}});const h=this.decal(me.voidDecal,1442600,a,3.6,.95,v(0,6),!1),u=this.decal(me.crack,14170367,a,3.4,1,v(0,6)),d=this.bill(e.to,2.9,13648127,1180452,1,.95,2.2);this.impactCore(e.to,r,1.25,.68),this.smoke(a,7,1180704,1.5,1.7,.75);for(let f=0;f<80;f++){const g=v(0,6.28),_=v(1.5,5.2);this.add.emit(e.to.clone().add(N(v(-.3,.3),v(-.3,.4),v(-.3,.3))),N(Math.cos(g)*_,v(.6,3.2),Math.sin(g)*_),f%3===0?16728200:12085503,v(.07,.15),v(.55,1.1),{drag:1.6})}this.job(1.15,(f,g)=>{l.scale.setScalar(Math.max(.001,(1-f*1.4)*1.15)),c.scale.setScalar(.85+Ze(f)*3.2),c.material.opacity=(1-f)*.9,c.rotation.z+=g*7,d.material.uniforms.o.value=(1-f)*.95,d.material.uniforms.t.value+=g*2.4,d.scale.setScalar(2.9+f*1.4),this.face(d),n.forEach(_=>_.m.material.uniforms.o.value=Math.max(0,1-f*1.6)),s.material.opacity=.95*(1-f),h.material.opacity=.95*(1-f),o.material.opacity=(1-f)*.6,u.material.opacity=1-f},()=>{n.forEach(f=>this.kill(f.m)),[l,c,d,s,h,o,u].forEach(f=>this.kill(f))}),await this.wait(.14)}async fx_feral_claws(e){await this.windup(e.from,7328330,"BESTIA",.14),Dt.attack("BESTIA",(e.atk||1200)/1100),this.later(.28,()=>{this.persistentDecal(me.crack,7328330,e.to,3,2.1,!0,.78),this.aftermath(e.to,"BESTIA",7328330,1.5)});const t=8257354,a=e.from,r=this.ground(e.to),s=this.bill(a.clone().add(N(0,-.1,0)),2.6,4173344,14221200,1,0,2.5);s.scale.y=3.4,await this.job(.34,(c,h)=>{s.material.uniforms.o.value=c*.8,s.material.uniforms.t.value+=h*3,this.face(s);for(let u=0;u<5;u++)this.add.emit(a.clone().add(N(v(-.6,.6),v(-.8,.6),v(-.3,.3))),N(0,v(1.5,3),0),t,v(.06,.14),.5,{drag:.5})}),this.fadeKill(s,.5,.8);const o=[-.6,.05,.7];for(let c=0;c<3;c++)this.later(c*.07,()=>{const h=new ke({map:me.slash,color:c===1?16777215:t,transparent:!0,blending:Be,depthWrite:!1,side:_t}),u=new ee(new Ke(3.4,.85),h);u.position.copy(e.to).add(N(0,.1,0)),u.renderOrder=25,this.face(u),u.rotateZ(o[c]+Math.PI*.1),this.scene.add(u),this.shake=Math.max(this.shake,.45+c*.1),this.lightPulse(e.to,t,30,.25,c%2);for(let d=0;d<24;d++){const f=N(v(-1,1),v(-.3,1),v(-1,1)).multiplyScalar(4);this.add.emit(e.to.clone(),f,d%2?16777215:t,v(.05,.1),v(.3,.6),{g:5,drag:1})}this.job(.35,d=>{h.opacity=1-d*d,u.scale.set(.4+.9*Ze(Math.min(1,d*3)),1-d*.6,1)},()=>this.kill(u))});await this.wait(.2),this.impactCore(e.to,t,.9,.8);const n=this.decal(me.claws,2759178,r,2.4,.9,v(-.4,.4),!1),l=this.decal(me.claws,t,r,2.4,.8,n.rotation.z);this.job(1.2,c=>{l.material.opacity=.8*(1-c)},()=>this.kill(l)),this.later(1,()=>this.fadeKill(n,.9,.9));for(let c=0;c<26;c++)this.norm.emit(e.to.clone().add(N(v(-.4,.4),v(-.2,.4),v(-.3,.3))),N(v(-2,2),v(.5,3),v(-2,2)),Math.random()<.5?3828256:10157920,v(.05,.1),v(.8,1.3),{g:4,drag:.8});await this.wait(.08)}async shardVolley(e,t,a,r,s=.32){const o=this.shards,n=o.count;o.count=Math.min(96,n+a);const l=[];for(let f=0;f<a;f++)l.push({s:e.clone().add(N(v(-.6,.6),v(-.3,.7),v(-.4,.4))),e:t.clone().add(N(v(-.35,.35),v(-.4,.4),v(-.25,.25))),d:v(0,.35),sc:v(.8,1.6)});const c=new wi,h=N(0,1,0),u=new lt,d=new I;return await this.job(s+.35,f=>{const g=f*(s+.35);l.forEach((_,m)=>{const p=Math.max(0,Math.min(1,(g-_.d)/s)),y=_.s.clone().lerp(_.e,Zs(p)*.6+p*.4).add(N(0,Math.sin(p*Math.PI)*.3,0));c.setFromUnitVectors(h,_.e.clone().sub(_.s).normalize()),d.setScalar(p>0?_.sc:.001),u.compose(y,c,d),o.setMatrixAt(n+m,u),p>0&&p<1&&this.add.emit(y,N(0,0,0),r,.12,.25,{s1:.01})}),o.instanceMatrix.needsUpdate=!0}),()=>{o.count=n}}async fx_frost_shards(e){await this.windup(e.from,8448255,"GHIACCIO",.13),Dt.attack("GHIACCIO",(e.atk||1200)/1100);const t=this.ground(e.from),a=this.ground(e.to),r=a.clone().sub(t),s=r.length();r.normalize();const o=this.bill(e.from,2.4,15269119,2787544,1,0,2.2),n=this.decal(me.frost,11072767,t,.35,.85,v(0,6));this.smoke(t,5,13167871,1.35,1.1,.32),await this.job(.26,(A,R)=>{this._iceMat&&(this._iceMat.uniforms.uTime.value+=R),o.material.uniforms.o.value=A*.75,o.material.uniforms.t.value+=R*2,this.face(o),n.scale.setScalar(.35+Ze(A)*2);for(let L=0;L<4;L++)this.snow.emit(e.from.clone().add(N(v(-1,1),v(-.5,.9),v(-.6,.6))),N(v(-.4,.4),v(.1,.6),v(-.4,.4)),L%2?16777215:9496831,v(.16,.3),.75,{drag:1.4});Math.random()<.6&&this.stars.emit(e.from.clone().add(N(v(-.8,.8),v(-.3,.8),v(-.5,.5))),N(0,.3,0),15268863,v(.18,.32),.45)}),this.fadeKill(o,.4,.75),this.fadeKill(n,.4,.85);const l=this.shards,c=l.count,h=6,u=[];for(let A=0;A<h;A++){const R=(A+1)/(h+1),L=t.clone().addScaledVector(r,s*R).add(N(v(-.28,.28),0,v(-.28,.28)));u.push({p:L,t:R,s:v(.55,.95),r:N(v(-.25,.25),v(0,6),v(-.25,.25))})}l.count=Math.min(96,c+h),this.job(.34,(A,R)=>{this._iceMat&&(this._iceMat.uniforms.uTime.value+=R),u.forEach((E,b)=>{if(c+b>=96)return;const D=Math.max(0,Math.min(1,(A-E.t*.62)/.32));this.setInst(l,c+b,E.p,E.r,{x:E.s*.75,y:Math.max(.001,E.s*1.15*Ze(D)),z:E.s*.75})}),l.instanceMatrix.needsUpdate=!0;const L=e.from.clone().lerp(e.to,Ze(A));this.norm.emit(L.clone().add(N(v(-.4,.4),v(-.2,.4),v(-.3,.3))),N(v(-.4,.4),v(.1,.5),v(-.4,.4)),14218495,v(.55,1.05),.85,{s1:1.4,drag:1.5}),this.snow.emit(L.clone().add(N(v(-.5,.5),v(-.3,.5),v(-.4,.4))),r.clone().multiplyScalar(1.8).add(N(v(-.6,.6),v(-.2,.5),v(-.6,.6))),14219519,v(.16,.28),.65)});const d=24,f=Math.min(96-d,c+h);l.count=Math.min(96,f+d);const g=[];for(let A=0;A<d;A++)g.push({s:e.from.clone().add(N(v(-.7,.7),v(-.3,.8),v(-.4,.4))),e:e.to.clone().add(N(v(-.45,.45),v(-.4,.5),v(-.3,.3))),d:v(0,.22),sc:v(.85,1.48)});const _=new wi,m=N(0,1,0),p=new lt,y=new I;await this.job(.56,(A,R)=>{this._iceMat&&(this._iceMat.uniforms.uTime.value+=R);const L=A*.56;g.forEach((E,b)=>{if(f+b>=96)return;const D=Math.max(0,Math.min(1,(L-E.d)/.28)),G=E.s.clone().lerp(E.e,Zs(D)*.6+D*.4).add(N(0,Math.sin(D*Math.PI)*.25,0));_.setFromUnitVectors(m,E.e.clone().sub(E.s).normalize()),y.setScalar(D>0&&D<1?E.sc:.001),p.compose(G,_,y),l.setMatrixAt(f+b,p),D>.05&&D<.95&&Math.random()<.45&&this.stars.emit(G,N(v(-.2,.2),v(-.1,.2),v(-.2,.2)),15268863,v(.12,.24),.32)}),l.instanceMatrix.needsUpdate=!0}),this.impactCore(e.to,4769023,.78,.58,!0),this.lightPulse(e.to,6347007,42,.6,0),this.persistentDecal(me.frost,12121343,e.to,3.8,2.5,!0,.92),this.persistentDecal(me.crack,7396607,e.to,3.4,2.2,!0,.85),this.aftermath(e.to,"GHIACCIO",7396607,1.7);const S=[];for(let A=0;A<16;A++){const R=A/16*6.28+v(-.1,.1),L=A<4?v(.22,.42):v(.5,1.05);S.push({p:a.clone().add(N(Math.cos(R)*L,0,Math.sin(R)*L)),r:N(Math.sin(R)*.42,R,-Math.cos(R)*.42),s:A<4?v(1.35,1.85):v(.95,1.45)})}const M=Math.min(96-S.length,c+h);l.count=Math.min(96,M+S.length);const U=this.bill(e.to.clone().setY(.85),2.5,4770047,1067152,1,.34,2.1);this.smoke(a,7,13955839,1.65,1.6,.35);for(let A=0;A<55;A++){const R=v(0,6.28),L=v(.9,4.2);this.snow.emit(e.to.clone().add(N(v(-.6,.6),v(-.4,.8),v(-.5,.5))),N(Math.cos(R)*L,v(.4,2.6),Math.sin(R)*L),A%3===0?16777215:8447743,v(.24,.46),v(.85,1.45),{g:.8,drag:1.4})}for(let A=0;A<36;A++){const R=v(0,6.28),L=v(1.5,5.2);this.stars.emit(e.to.clone().add(N(v(-.4,.4),v(-.3,.6),v(-.4,.4))),N(Math.cos(R)*L,v(.8,3.4),Math.sin(R)*L),16777215,v(.18,.36),v(.45,.95),{g:2.2,drag:1.2})}await this.job(.32,(A,R)=>{this._iceMat&&(this._iceMat.uniforms.uTime.value+=R),S.forEach((L,E)=>{M+E<96&&this.setInst(l,M+E,L.p,L.r,{x:L.s*.8,y:L.s*1.25*Ze(A),z:L.s*.8})}),l.instanceMatrix.needsUpdate=!0,U.material.uniforms.t.value+=R*1.8,this.face(U)}),this.later(.65,()=>{l.count=c,this.debrisBurst(e.to.clone().setY(.5),24,4.8,1.2,this.shards),this.shake=Math.max(this.shake,.28);for(let A=0;A<40;A++){const R=v(0,6.28),L=v(1.2,4.6);this.stars.emit(e.to.clone().add(N(v(-.6,.6),v(-.5,.7),v(-.4,.4))),N(Math.cos(R)*L,v(.6,3.2),Math.sin(R)*L),A%2?16777215:8448255,v(.14,.28),v(.5,.9),{g:4.5,drag:.8})}}),this.job(1.4,(A,R)=>{this._iceMat&&(this._iceMat.uniforms.uTime.value+=R),U.material.uniforms.o.value=.82*(1-A),U.material.uniforms.t.value+=R*1.2,this.face(U)},()=>this.kill(U)),await this.wait(.08)}async fx_dardo(e){await this.windup(e.from,e.color||10186239,e.variant==="frost"?"GHIACCIO":e.variant==="dawn"?"LUCE":"BUIO",.14),Dt.attack(e.variant==="frost"?"GHIACCIO":e.variant==="dawn"?"LUCE":"BUIO",(e.atk||1200)/1100),this.later(.28,()=>this.aftermath(e.to,e.variant==="frost"?"GHIACCIO":e.variant==="dawn"?"LUCE":"BUIO",e.color||10186239,1.45));const t=e.color,a=e.variant==="dawn",r=e.variant==="frost",s=e.to.clone().sub(e.from).normalize(),o=new ee(new Ke(1,1),new ke({map:me.runes,color:t,transparent:!0,blending:Be,depthWrite:!1,side:_t}));if(o.position.copy(e.from).addScaledVector(s,.55),o.lookAt(o.position.clone().add(s)),o.renderOrder=24,this.scene.add(o),this.lightPulse(e.from,t,20,.7,1),await Promise.all([this.converge(o.position,t,70,1.4,.45),this.job(.45,(u,d)=>{o.scale.setScalar(1.6*Ze(u)),o.rotateZ(d*3)})]),a)return this.kill(o),this.fx_alba(e);const n=this.bill(e.from,r?.9:1.1,t,16777215,1,1.3,1.5);let l=null;if(r){const u=this.shards;l=u.count,u.count=l+1}const c=new wi().setFromUnitVectors(N(0,1,0),s),h=new lt;await this.job(.24,(u,d)=>{const f=e.from.clone().lerp(e.to,Zs(u)*.5+u*.5);n.position.copy(f),this.face(n),n.material.uniforms.t.value+=d*4,l!=null&&(h.compose(f,c,N(3,3.4,3)),this.shards.setMatrixAt(l,h),this.shards.instanceMatrix.needsUpdate=!0);for(let g=0;g<14;g++)this.add.emit(f.clone().addScaledVector(s,-v(0,.4)).add(N(v(-.06,.06),v(-.06,.06),v(-.06,.06))),s.clone().multiplyScalar(-v(.3,1)),g%3?t:16777215,v(.1,.22),v(.2,.45),{drag:2,s1:.01});o.material.opacity=1-u*.5}),this.kill(n),l!=null&&(this.shards.count=l),this.fadeKill(o,.3),this.impactCore(e.to,t,1.1,.6);for(let u=0;u<40;u++)this.add.emit(e.to.clone(),s.clone().multiplyScalar(v(2,6)).add(N(v(-1.5,1.5),v(-1,1.5),v(-1.5,1.5))),u%2?t:16777215,v(.05,.11),v(.3,.6),{drag:1.5});if(r){const u=this.decal(me.frost,12579071,this.ground(e.to),2.6,1);this.job(1.3,d=>u.material.opacity=1-d,()=>this.kill(u)),this.debrisBurst(e.to,0,0,0),this.shardVolley(e.to.clone().add(N(0,.3,0)),e.to.clone().addScaledVector(s,1.2).add(N(0,-.6,0)),8,t,.2).then(d=>d())}await this.wait(.08)}shaft(e,t,a,r,s,o){const n=new ri(a,r,1,10,1,!0),l=new Bt({uniforms:{t:{value:v(0,9)},o:{value:0},c1:{value:new Le(s)},c2:{value:new Le(o)}},transparent:!0,depthWrite:!1,blending:Be,side:_t,vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float t,o; uniform vec3 c1,c2; varying vec2 vUv; ${gr} void main(){ float n=fbm(vec2(vUv.x*6.,vUv.y*2.5-t*1.6)); float e=pow(abs(sin(vUv.x*6.2832)),.6); float f=smoothstep(0.,.25,vUv.y)*.9+.1;
        gl_FragColor=vec4(mix(c1,c2,n)*(.3+n*.9)*e*f*o,1.); }`}),c=new ee(n,l);return c.renderOrder=23,this.scene.add(c),this.placeShaft(c,e,t),c}placeShaft(e,t,a){const r=t.clone().add(a).multiplyScalar(.5);e.position.copy(r),e.scale.set(1,t.distanceTo(a),1),e.quaternion.setFromUnitVectors(N(0,1,0),t.clone().sub(a).normalize())}async fx_alba(e){await this.windup(e.from,16770720,"LUCE",.14),Dt.attack("LUCE",(e.atk||1200)/1100),this.later(.3,()=>{this.persistentDecal(me.runes,16769168,e.to,3.6,2.2,!0,.82),this.aftermath(e.to,"LUCE",16770720,1.6)});const t=16761402,a=16747040,r=16773304,s=this.ground(e.to),o=s.clone().add(N(-.5,7,-.6)),n=this.decal(me.runes,t,s,.3,0),l=this.decal(me.ring,a,s,.3,0),c=[];for(let p=0;p<7;p++){const y=p/7*6.283,S=s.clone().add(N(Math.cos(y)*1.5,0,Math.sin(y)*1.1)),M=this.shaft(o.clone().add(N(v(-.5,.5),0,v(-.5,.5))),S,.06,.3+v(0,.15),a,r);c.push({sh:M,a:y})}const h=this.bill(o.clone().add(N(0,-.3,0)),.1,t,a,1,0,2);this.lightPulse(s.clone().setY(2.5),t,14,1.4,1),await this.job(.55,(p,y)=>{const S=Ze(p);n.scale.setScalar(.3+3.6*S),n.rotation.z+=y*1.6,n.material.opacity=S*.9,l.scale.setScalar(.3+4.2*S),l.material.opacity=S*.5,c.forEach(M=>{M.sh.material.uniforms.o.value=S*.6,M.sh.material.uniforms.t.value+=y}),h.scale.setScalar(2.2*S),h.material.uniforms.o.value=S*.8,this.face(h);for(let M=0;M<3;M++)this.add.emit(s.clone().add(N(v(-1.6,1.6),.05,v(-1.2,1.2))),N(v(-.1,.1),v(.6,1.6),v(-.1,.1)),Math.random()<.4?r:t,v(.05,.1),1.1,{drag:.4})});const u=this.shaft(o,o.clone().lerp(s,.02),.1,.3,a,r);u.material.uniforms.o.value=1,this.shake=.2,await this.job(.16,(p,y)=>{const S=o.clone().lerp(s,Zs(p));this.placeShaft(u,o,S),u.material.uniforms.t.value+=y*3,c.forEach(M=>M.sh.material.uniforms.o.value=.6+p*.5);for(let M=0;M<8;M++)this.add.emit(S.clone().add(N(v(-.15,.15),v(0,1.2),v(-.15,.15))),N(0,v(-1,1),0),M%2?t:r,v(.08,.16),.35,{drag:2})}),this.impactCore(e.to,t,.95,.8),this.lightPulse(e.to,16765024,48,.8,1);const d=this.decal(me.star,t,s,.5,1),f=this.decal(me.scorch,16752688,s,2.6,.95),g=this.decal(me.crack,16765040,s,2.8,.9,v(0,6)),_=[0,1,2].map(()=>this.decal(me.ring,a,s,.3,.9)),m=[];for(const p of[1,-1]){const y=new Ke(1,.5).translate(.5,.12,0),S=new ke({map:me.wing,color:r,transparent:!0,opacity:0,blending:Be,depthWrite:!1,side:_t}),M=new ee(y,S);M.position.copy(e.to).add(N(0,.15,0)),M.renderOrder=26,this.scene.add(M),m.push({w:M,sgn:p})}for(let p=0;p<46;p++)this.norm.emit(e.to.clone().add(N(v(-.4,.4),v(-.2,.6),v(-.4,.4))),N(v(-2.5,2.5),v(.8,3.6),v(-2.5,2.5)),Math.random()<.5?16771488:16756784,v(.07,.13),v(1,1.7),{g:1.2,drag:1.1});this.smoke(s,4,6965784,1.3,1.6,.6),this.job(.75,(p,y)=>{const S=Ze(p);d.scale.setScalar(.5+6*S),d.rotation.z+=y*.8,d.material.opacity=(1-p)*.9,_.forEach((M,U)=>{const A=Math.max(0,p*1.3-U*.15);M.scale.setScalar(.3+(3+U*1.4)*Ze(Math.min(1,A))),M.material.opacity=.9*Math.max(0,1-A)}),m.forEach(({w:M,sgn:U})=>{this.face(M),M.scale.set(U*(.6+2.8*S),.6+2.8*S,1),M.material.opacity=(p<.15?p/.15:1-(p-.15)/.85)*.85});for(let M=0;M<3;M++)this.add.emit(e.to.clone().add(N(v(-.6,.6),v(-.5,1),v(-.4,.4))),N(v(-.6,.6),v(1,3),v(-.3,.3)),t,v(.05,.1),.8,{drag:.6})},()=>{[d,..._].forEach(p=>this.kill(p)),m.forEach(({w:p})=>this.kill(p))}),this.job(1.5,(p,y)=>{const S=1-Ze(p);u.material.uniforms.o.value=1*S*S,u.scale.x=u.scale.z=1+p*2,c.forEach(M=>{M.sh.material.uniforms.o.value=1.1*S,M.sh.material.uniforms.t.value+=y}),n.material.opacity=.9*S,n.rotation.z+=y,l.material.opacity=.5*S,h.material.uniforms.o.value=.8*S,this.face(h),f.material.color.setRGB(1-p*.75,.63-p*.5,.19-p*.15),f.material.opacity=.95*(1-p*p),g.material.opacity=.9*S,Math.random()<.7&&this.add.emit(s.clone().add(N(v(-1.2,1.2),.05,v(-1,1))),N(v(-.2,.2),v(.5,1.3),v(-.2,.2)),Math.random()<.5?a:t,v(.04,.08),1.2,{drag:.3})},()=>{[n,l,f,g].forEach(p=>this.kill(p)),this.kill(u),c.forEach(p=>this.kill(p.sh)),this.kill(h)}),await this.wait(.3)}async fx_onda(e){await this.windup(e.from,e.color||10178047,"BUIO",.14),Dt.attack("BUIO",(e.atk||1300)/1100),this.later(.3,()=>{this.persistentDecal(me.voidDecal,e.color||10178047,e.to,3.8,2.2,!0,.85),this.aftermath(e.to,"BUIO",e.color||10178047,1.55)});const t=e.color,a=e.targets||[e.to],r=a.reduce((u,d)=>u.add(d),N(0,0,0)).multiplyScalar(1/a.length),s=e.from.clone().lerp(r,.35).add(N(0,2.4,0)),o=new ee(new Di(.45,24,16),new ke({color:0}));o.position.copy(s),o.renderOrder=22,this.scene.add(o);const n=this.bill(s,.1,t,9064672,1,.65,2.5);this.lightPulse(s,t,14,1.2,1),await this.job(.5,(u,d)=>{o.scale.setScalar(Ze(u)),n.scale.setScalar(1.8*Ze(u)),n.material.uniforms.t.value+=d*2,n.position.copy(s).addScaledVector(this.camera.position.clone().sub(s).normalize(),-.05),this.face(n);for(let f=0;f<6;f++){const g=v(0,6.28);this.add.emit(s.clone().add(N(Math.cos(g)*.5,Math.sin(g)*.5,0)),N(Math.cos(g),Math.sin(g),0).multiplyScalar(v(.5,1.5)),t,v(.06,.14),.6,{drag:1})}});const l=new ee(new Pa(.1,1,64,1,0,Math.PI*1.15),new Bt({uniforms:{t:{value:0},o:{value:1},c:{value:new Le(t)}},transparent:!0,depthWrite:!1,blending:Be,side:_t,vertexShader:"varying vec2 vUv; varying vec3 vP; void main(){ vUv=uv; vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float t,o; uniform vec3 c; varying vec3 vP; ${gr} void main(){ float r=length(vP.xy); float band=smoothstep(.55,.92,r)*smoothstep(1.,.93,r); float n=fbm(vec2(atan(vP.y,vP.x)*4.-t*5.,r*6.));
        gl_FragColor=vec4((c*(.35+n*.95)+vec3(.8,.6,1.)*pow(band,4.)*.18)*band*o*.8,1.); }`}));l.rotation.x=-Math.PI/2,l.position.copy(this.ground(s)).setY(.5),l.rotation.z=Math.atan2(r.x-s.x,-(r.z-s.z))-Math.PI*.075-Math.PI/2,l.renderOrder=24,this.scene.add(l);const c=this.ground(s).distanceTo(this.ground(r))+1.2,h=new Set;await this.job(.42,(u,d)=>{const f=.3+c*Ze(u);l.scale.set(f,f,1),l.material.uniforms.t.value+=d,l.position.y=.4+.4*Math.sin(u*3.14),a.forEach((g,_)=>{!h.has(_)&&this.ground(g).distanceTo(l.position.clone().setY(0))<f&&(h.add(_),this.impactCore(g,t,_?.8:1,.45,!0),this.smoke(this.ground(g),3,656400,1.3,1.4,.7))})}),a.forEach((u,d)=>{h.has(d)||this.impactCore(u,t,.9,.45,!0)}),this.fadeKill(l,.4),this.job(.6,u=>{o.scale.setScalar(1-u),n.material.uniforms.o.value=.65*(1-u)},()=>{this.kill(o),this.kill(n)}),await this.wait(.1)}async fx_velo(e){await this.windup(e.from,e.color||8448096,"BESTIA",.14),Dt.attack("BESTIA",(e.atk||1100)/1100),this.later(.28,()=>this.aftermath(e.to,"BESTIA",e.color||8448096,1.5));const t=e.color,a=this.ground(e.to),r=[];for(let n=0;n<5;n++){const l=n/5*6.28;r.push(a.clone().add(N(Math.cos(l)*1.2,.1,Math.sin(l)*.9)))}this.converge(e.from,t,40,1.1,.35),await this.job(.35,n=>{r.forEach(l=>{for(let c=0;c<2;c++)this.add.emit(l.clone().add(N(0,n*.4,0)),N(v(-.2,.2),v(.2,.6),v(-.2,.2)),t,v(.08,.16),.4)})}),this.shake=.3,this.lightPulse(a.clone().setY(1.2),10157888,30,1.4,1);const s=[];for(let n=0;n<9;n++){const l=this.bill(e.to.clone().add(N(v(-.7,.7),v(-.6,.7),v(-.4,.4))),v(1.4,2.2),9109296,1722888,n%3?1:0,0,2.6);s.push({b:l,s:l.scale.x,v:N(v(-.2,.2),v(.05,.25),v(-.1,.1))})}const o=this.decal(me.scorch,2775568,a,3.2,0,0,!1);this.impactCore(e.to,t,.8,.35),this.job(1.9,(n,l)=>{s.forEach((c,h)=>{const u=c.b.material.uniforms;u.o.value=(n<.15?n/.15:1-Math.max(0,n-.55)/.45)*(c.b.material.blending===Be?.7:.55),u.t.value+=l*.8,c.b.position.addScaledVector(c.v,l),c.b.scale.setScalar(c.s*(1+n*.6)),this.face(c.b)}),o.material.opacity=Math.min(.8,n*3)*(1-Math.max(0,n-.7)/.3);for(let c=0;c<4;c++)this.add.emit(e.to.clone().add(N(v(-1,1),v(-.8,1),v(-.6,.6))),N(v(-.3,.3),v(-.1,.4),v(-.3,.3)),Math.random()<.5?13172592:7328330,v(.04,.09),v(.6,1.1),{drag:1});Math.random()<.3&&this.norm.emit(e.to.clone().add(N(v(-.4,.4),v(-.2,.4),v(-.2,.2))),N(0,-.5,0),4885008,.07,.9,{g:3})},()=>{s.forEach(n=>this.kill(n.b)),this.kill(o)}),await this.wait(.35)}async fx_light_rays(e){return this.fx_alba(e)}async fx_flames(e){await this.windup(e.from,16738846,"FUOCO",.13),Dt.attack("FUOCO",(e.atk||1200)/1100);const t=this.ground(e.to),a=this.light;a.color.set(16740896);const r=[];for(let n=0;n<4;n++)r.push({m:this.firePlume(e.from,v(1.3,1.9),v(1.6,2.3),v(6.5,9)),lag:n*.08,off:N(v(-.25,.25),v(-.15,.25),v(-.25,.25))});await this.job(.4,(n,l)=>{r.forEach(h=>{const u=Math.max(0,Math.min(1,(n-h.lag)/(1-h.lag))),d=e.from.clone().lerp(e.to,Ze(u)).add(h.off);d.y+=Math.sin(u*Math.PI)*.35-.55,h.m.position.copy(d),h.m.material.uniforms.t.value+=l,h.m.material.uniforms.o.value=Math.sin(u*Math.PI)*1.1,h.m.scale.setScalar(.7+Math.sin(u*Math.PI)*.65),this.face(h.m)});const c=e.from.clone().lerp(e.to,Ze(n));c.y+=Math.sin(n*Math.PI)*.35,a.position.set(c.x,Math.max(1,c.y),c.z),a.intensity=75*(1-n*.15),this.norm.emit(c.clone().add(N(v(-.3,.3),.35,v(-.3,.3))),N(v(-.4,.4),v(1.1,2.2),v(-.4,.4)),1971472,v(.65,1.2),.95,{s1:1.85,drag:1.2});for(let h=0;h<4;h++)this.sparks.emit(c.clone().add(N(v(-.4,.4),v(-.2,.4),v(-.4,.4))),N(v(-1.4,1.4),v(1.5,4),v(-1.4,1.4)),h%2?16773280:16742424,v(.16,.3),v(.45,.95),{g:-.8,drag:.9})},()=>r.forEach(n=>this.kill(n.m))),this.impactCore(e.to,16734738,.88,.75,!0),this.lightPulse(e.to,16747568,58,.75,0),this.persistentDecal(me.scorch,1313285,e.to,3.8,2.6,!1,.88),this.persistentDecal(me.crack,16738328,e.to,3.5,2.4,!0,.92),this.aftermath(e.to,"FUOCO",16738846,1.85);const s=[{m:this.firePlume(t.clone().add(N(0,-.15,0)),2.2,3.3,6.2),s:.95},{m:this.firePlume(t.clone().add(N(-.78,-.1,.3)),1.6,2.5,7.4),s:.85},{m:this.firePlume(t.clone().add(N(.78,-.1,-.22)),1.6,2.6,7.8),s:.86},{m:this.firePlume(t.clone().add(N(.18,-.15,.62)),1.4,2.1,8.6),s:.8}],o=this.decal(me.ring,16750640,t,.55,.95);this.smoke(t.clone().add(N(0,1.4,0)),8,1971214,1.9,2.1,1.15);for(let n=0;n<60;n++){const l=v(0,6.28),c=v(1,5.2);this.sparks.emit(t.clone().add(N(v(-.7,.7),v(.1,1.3),v(-.7,.7))),N(Math.cos(l)*c,v(1.6,5.2),Math.sin(l)*c),n%3===0?16775368:n%2?16750624:16728584,v(.18,.34),v(.55,1.25),{g:2.2,drag:1.1})}for(let n=0;n<40;n++){const l=v(0,6.28),c=v(.6,3.2);this.add.emit(t.clone().add(N(v(-.9,.9),v(.1,1.6),v(-.9,.9))),N(Math.cos(l)*c,v(2,4.8),Math.sin(l)*c),n%2?16770184:16736784,v(.12,.24),v(.8,1.55),{g:-1.3,drag:1})}await this.job(.62,(n,l)=>{const c=n<.16?Ze(n/.16):Math.pow(1-(n-.16)/.84,1.35);s.forEach(h=>{h.m.material.uniforms.t.value+=l,h.m.material.uniforms.o.value=c*.68,h.m.scale.set(h.s*(1+n*.28),h.s*(.6+c*.55),1),this.face(h.m)}),o.scale.setScalar(.55+Ze(n)*4.8),o.material.opacity=(1-n)*.9,Math.random()<.9&&this.sparks.emit(t.clone().add(N(v(-.9,.9),v(.2,2.2),v(-.9,.9))),N(v(-.7,.7),v(2,4.6),v(-.7,.7)),Math.random()<.45?16774840:16740376,v(.15,.28),v(.45,.95),{g:-1.1,drag:.9}),Math.random()<.6&&this.norm.emit(t.clone().add(N(v(-.9,.9),v(1.5,2.8),v(-.9,.9))),N(v(-.5,.5),v(1.2,2.4),v(-.5,.5)),1708557,v(.7,1.3),1.3,{s1:2.2})},()=>{s.forEach(n=>this.kill(n.m)),this.kill(o)}),await this.wait(.08)}_boltMesh(e,t,a,r=.07,s=12,o=.42){const n=[];for(let u=0;u<=s;u++){const d=u/s,f=e.clone().lerp(t,d);if(u>0&&u<s){const g=o*Math.sin(d*Math.PI);f.add(N(v(-g,g),v(-g*.7,g*.7),v(-g,g)))}n.push(f)}const l=new Fs(n,!1,"centripetal",.08),c=new ee(new na(l,s*2,r,8,!1),new ke({color:16777215,transparent:!0,blending:Be,depthWrite:!1})),h=new ee(new na(l,s*2,r*2.6,8,!1),new ke({color:a,transparent:!0,blending:Be,depthWrite:!1,opacity:.35}));return c.renderOrder=24,h.renderOrder=23,this.scene.add(c,h),[c,h]}async fx_lightning(e){await this.windup(e.from,8448255,"ELETTRO",.12),Dt.attack("ELETTRO",(e.atk||1200)/1100);const t=this.ground(e.to),a=e.to.clone().add(N(v(-.3,.3),7.8,v(-.3,.3))),r=5822719,s=3700991,o=()=>{const h=[];h.push(...this._boltMesh(a,e.to,r,.036,20,.52)),h.push(...this._boltMesh(a.clone().add(N(v(-.5,.5),0,v(-.5,.5))),e.to,s,.024,16,.62)),h.push(...this._boltMesh(e.from,e.to,r,.028,16,.42));for(let u=0;u<6;u++){const d=v(.18,.82),f=a.clone().lerp(e.to,d),g=f.clone().add(N(v(-2.4,2.4),v(-2,-.3),v(-2,2)));h.push(...this._boltMesh(f,g,r,.018,10,.38))}for(let u=0;u<4;u++){const d=u/4*6.28+v(-.45,.45),f=t.clone().add(N(Math.cos(d)*v(1.8,3.2),.14,Math.sin(d)*v(1.8,3.2)));h.push(...this._boltMesh(t.clone().setY(.18),f,r,.02,10,.28))}return h};let n=o();this.impactCore(e.to,r,.85,.82,!0),this.lightPulse(e.to,15268863,115,.32,0),this.lightPulse(a.clone().setY(3.5),s,80,.35,1),this.persistentDecal(me.crack,8450303,e.to,3.7,2.2,!0,.92),this.persistentDecal(me.scorch,790556,e.to,3.2,2.3,!1,.85),this.aftermath(e.to,"ELETTRO",r,1.65);const l=this.decal(me.ring,r,t,.6,1);for(let h=0;h<65;h++){const u=v(0,6.28),d=v(2.2,7.2);this.sparks.emit(e.to.clone().add(N(v(-.3,.3),v(-.2,.5),v(-.3,.3))),N(Math.cos(u)*d,v(1.2,5),Math.sin(u)*d),h%3===0?16777215:r,v(.16,.3),v(.35,.85),{g:7.2,drag:.5})}for(let h=0;h<28;h++)this.stars.emit(e.to.clone().add(N(v(-.9,.9),v(0,2),v(-.9,.9))),N(v(-1,1),v(.5,2.2),v(-1,1)),15268863,v(.2,.38),v(.3,.65));this.smoke(t,5,1580076,1.35,1.3,.8);let c=0;await this.job(.48,(h,u)=>{c+=u,c>=.075&&h<.82&&(c=0,n.forEach(f=>this.kill(f)),n=o(),h>.32&&h<.52&&(this.shake=Math.max(this.shake,.55),this.lightPulse(e.to,16777215,95,.2,0)));const d=h<.55?.85+Math.sin(h*45)*.15:Math.pow(1-(h-.55)/.45,1.5);n.forEach((f,g)=>f.material.opacity=d*(g%2===0?1:.35)),l.scale.setScalar(.6+Ze(h)*4.8),l.material.opacity=(1-h)*.9},()=>{n.forEach(h=>this.kill(h)),this.kill(l)}),await this.wait(.08)}async fx_whirlwind(e){await this.windup(e.from,10481880,"VENTO",.14),Dt.attack("VENTO",(e.atk||1200)/1100),this.later(.28,()=>{this.persistentDecal(me.shockwave,10481880,e.to,3.4,2.1,!0,.7),this.aftermath(e.to,"VENTO",10481880,1.6)});const t=10481880,a=15269880,r=this.ground(e.to);this.converge(e.from,t,45,1.6,.3,a);const s=new ee(new ri(1.5,.28,3.6,28,1,!0),new Bt({uniforms:{t:{value:0},o:{value:0},c1:{value:new Le(t)},c2:{value:new Le(a)}},transparent:!0,depthWrite:!1,blending:Be,side:_t,vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float t,o; uniform vec3 c1,c2; varying vec2 vUv; ${gr}
          void main(){ float sw=fbm(vec2(vUv.x*8.+vUv.y*5.-t*6., vUv.y*4.-t*2.));
            float band=smoothstep(.35,.85,sw)*smoothstep(0.,.18,vUv.y)*smoothstep(1.,.78,vUv.y);
            gl_FragColor=vec4(mix(c1,c2,band)*band*o*1.35, 1.); }`}));s.position.copy(this.ground(e.from)).setY(1.7),s.renderOrder=23,this.scene.add(s);const o=[];for(let l=0;l<3;l++){const c=new ee(new Ke(2.6,.42),new ke({map:me.slash,color:l===1?a:t,transparent:!0,blending:Be,depthWrite:!1,side:_t,opacity:0}));c.position.copy(e.to),c.rotation.set(v(-.3,.3),v(0,3),(l-1)*.55),c.renderOrder=24,this.scene.add(c),o.push(c)}await this.job(.48,(l,c)=>{const h=this.ground(e.from).lerp(r,Ze(l));s.position.set(h.x,1.7,h.z),s.rotation.y+=c*11,s.material.uniforms.t.value+=c*2.5,s.material.uniforms.o.value=Math.sin(l*3.14)*1.1;for(let u=0;u<6;u++){const d=l*16+u*1.05,f=.4+u%3*.35;this.add.emit(N(h.x+Math.cos(d)*f,v(.2,2.6),h.z+Math.sin(d)*f),N(-Math.sin(d)*2.5,v(1,2.5),Math.cos(d)*2.5),Math.random()<.4?a:t,v(.07,.15),.45)}}),this.impactCore(e.to,t,1.2,.5),this.lightPulse(e.to,t,45,.5,1);const n=this.decal(me.ring,t,r,.7,1);await this.job(.45,(l,c)=>{s.position.set(r.x,1.7+l*.8,r.z),s.scale.set(1+l*.7,1+l*.3,1+l*.7),s.rotation.y+=c*14,s.material.uniforms.o.value=(1-l)*1,s.material.uniforms.t.value+=c*3,n.scale.setScalar(.7+Ze(l)*4.2),n.material.opacity=1-l,o.forEach((h,u)=>{h.material.opacity=Math.sin(l*3.14),h.scale.setScalar(.7+l*.9),h.rotation.z+=c*(u%2?4:-4)})},()=>{this.kill(s),this.kill(n),o.forEach(l=>this.kill(l))}),await this.wait(.12)}async fx_void_strike(e){await this.windup(e.from,12091647,"BUIO",.14),Dt.attack("BUIO",(e.atk||1200)/1100),this.later(.28,()=>{this.persistentDecal(me.voidDecal,11563263,e.to,3.3,2.2,!0,.82),this.aftermath(e.to,"BUIO",12091647,1.55)});const t=e.color||12103880,a=5781672,r=this.ground(e.to);this.converge(e.to,a,65,2.2,.35,16777215);const s=new ee(new Di(.55,20,16),new ke({color:328202}));s.position.copy(e.to),s.scale.setScalar(.01),s.renderOrder=23,this.scene.add(s);const o=this.bill(e.to,.1,14735615,a,1,.9,2.2),n=this.decal(me.runes,t,r,2.6,0);await this.job(.38,(h,u)=>{const d=Ze(h);s.scale.setScalar(d),o.scale.setScalar(2*d),o.material.uniforms.t.value+=u*3,this.face(o),n.material.opacity=d*.85,n.rotation.z-=u*2.4});const l=new ee(new Ke(3.4,.6),new ke({map:me.slash,color:15788287,transparent:!0,blending:Be,depthWrite:!1,side:_t}));l.position.copy(e.to),l.rotation.z=.55,l.renderOrder=25,this.scene.add(l),this.impactCore(e.to,t,1.25,.6),this.lightPulse(e.to,a,50,.55,1);const c=this.decal(me.crack,a,r,3.2,1);await this.job(.5,(h,u)=>{s.scale.setScalar(Math.max(.01,1-h*1.6)),o.scale.setScalar(2+h*2.4),o.material.uniforms.o.value=.9*(1-h),this.face(o),l.scale.set(1+h*.6,Math.max(.05,1-h*.9),1),l.material.opacity=1-h,n.material.opacity=.85*(1-h),n.rotation.z+=u*3,c.material.opacity=1-h},()=>{this.kill(s),this.kill(o),this.kill(l),this.kill(n),this.kill(c)}),await this.wait(.12)}async fx_strike(e){return this.fx_void_strike(e)}async fx_toxic_cloud(e){await this.windup(e.from,7923768,"BESTIA",.14),Dt.attack("BESTIA",(e.atk||1200)/1100);const t=7923768,a=this.ground(e.to),r=[];for(let l=0;l<6;l++){const c=l/6*6.28;r.push(a.clone().add(N(Math.cos(c)*1.25,.1,Math.sin(c)*1)))}await this.job(.3,l=>{const c=e.from.clone().lerp(e.to,Ze(l));c.y+=Math.sin(l*Math.PI)*.65,this.puff(c,N(v(-.4,.4),v(.2,.8),v(-.4,.4)),Math.random()<.5?10420016:3708952,.35,1.15,.45,!0,.75);for(let h=0;h<3;h++)this.add.emit(c.clone().add(N(v(-.2,.2),v(-.2,.2),v(-.2,.2))),N(v(-1,1),v(.2,1.5),v(-1,1)),13172560,v(.06,.12),.45,{g:3.5})}),this.impactCore(e.to,t,1.05,.45),this.lightPulse(a.clone().setY(1.1),9109296,50,1.2,0),this.persistentDecal(me.scorch,2381836,e.to,3.6,2.5,!1,.85),this.persistentDecal(me.ring,10420024,e.to,3.2,2.2,!0,.78);const s=[];for(let l=0;l<11;l++){const c=this.bill(e.to.clone().add(N(v(-.9,.9),v(-.5,.9),v(-.6,.6))),v(1.5,2.4),10420024,1458696,l%3?1:0,0,2.6);s.push({b:c,s:c.scale.x,v:N(v(-.25,.25),v(.1,.35),v(-.2,.2))})}const o=[],n=new Di(.14,10,8);for(let l=0;l<12;l++){const c=new ke({color:l%2?13172576:6477864,transparent:!0,opacity:.88}),h=new ee(n,c);h.position.set(a.x+v(-1.4,1.4),.08,a.z+v(-1.2,1.2)),h.renderOrder=22,this.scene.add(h),o.push({m:h,vy:v(.6,1.6),phase:v(0,1),sc:v(.6,1.5)})}this.job(1.65,(l,c)=>{s.forEach(h=>{const u=h.b.material.uniforms;u.o.value=(l<.16?l/.16:1-Math.max(0,l-.55)/.45)*(h.b.material.blending===Be?.72:.6),u.t.value+=c*1.1,h.b.position.addScaledVector(h.v,c),h.b.scale.setScalar(h.s*(1+l*.55)),this.face(h.b)}),o.forEach(h=>{const u=(l*2.2+h.phase)%1;h.m.position.y=.08+u*1.4,h.m.scale.setScalar(h.sc*(u<.85?.5+u*.9:Math.max(.01,(1-u)*6))),h.m.material.opacity=(1-l)*.85}),Math.random()<.8&&this.add.emit(e.to.clone().add(N(v(-1.2,1.2),v(-.5,1.1),v(-.8,.8))),N(v(-.4,.4),v(.2,.9),v(-.4,.4)),Math.random()<.5?13696864:6346784,v(.05,.11),.8)},()=>{s.forEach(l=>this.kill(l.b)),o.forEach(l=>this.kill(l.m))}),await this.wait(.25)}async fx_steel_slash(e){await this.windup(e.from,14215423,"TERRA",.12),Dt.attack("TERRA",(e.atk||1200)/1100);const t=14216447,a=16758856;this.ground(e.to);const r=[this.slashRibbon(e.to,2.1,8960255,16777215,.35,.2,.65),this.slashRibbon(e.to,2.2,13165823,16777215,-.35,-.2,-.75),this.slashRibbon(e.to,2.4,16765040,16777215,.1,0,.05)];await this.job(.36,s=>{r.forEach((o,n)=>{const l=Math.max(0,Math.min(1,(s-n*.16)/.52));o.material.uniforms.p.value=l*1.15,o.material.uniforms.o.value=l>0&&l<1?Math.sin(l*Math.PI)*1.15:0,o.scale.setScalar(.85+l*.4)})}),this.impactCore(e.to,t,1.15,.62),this.lightPulse(e.to,16777215,75,.35,0),this.persistentDecal(me.crack,12638448,e.to,3,2,!0,.85);for(let s=0;s<70;s++){const o=v(0,6.28),n=v(2.5,7.5);this.add.emit(e.to.clone().add(N(v(-.3,.3),v(-.2,.4),v(-.3,.3))),N(Math.cos(o)*n,v(.8,4.5),Math.sin(o)*n),s%3===0?16777215:s%2?a:16740384,v(.045,.1),v(.4,.9),{g:8.5,drag:.4})}this.job(.35,s=>r.forEach(o=>o.material.uniforms.o.value=(1-s)*.5),()=>r.forEach(s=>this.kill(s))),await this.wait(.1)}async fx_bone_quake(e){await this.windup(e.from,15259824,"TERRA",.14),Dt.attack("TERRA",(e.atk||1200)/1100);const t=this.ground(e.from),a=this.ground(e.to),r=a.clone().sub(t),s=r.length();r.normalize();const o=15259832,n=this.spikes,l=[];for(let h=0;h<7;h++){const u=(h+1)/8;l.push({p:t.clone().addScaledVector(r,s*u).add(N(v(-.25,.25),0,v(-.25,.25))),t:u,h:.5+u*.65,r:N(v(-.3,.3),v(0,6),v(-.3,.3))})}n.count=l.length,await this.job(.36,h=>{l.forEach((u,d)=>{const f=Math.max(0,Math.min(1,(h-u.t*.7)/.28));this.setInst(n,d,u.p,u.r,{x:.7,y:Math.max(.001,u.h*Ze(f)),z:.7}),f>.2&&f<.9&&Math.random()<.4&&this.norm.emit(u.p.clone().setY(.2),N(v(-.5,.5),v(.5,1.5),v(-.5,.5)),14208180,.22,.6)}),n.instanceMatrix.needsUpdate=!0});const c=[];for(let h=0;h<10;h++){const u=h/10*6.28;c.push({p:a.clone().add(N(Math.cos(u)*v(.35,.85),0,Math.sin(u)*v(.35,.85))),r:N(Math.sin(u)*.5,u,-Math.cos(u)*.5),h:v(1,1.8)})}n.count=Math.min(24,l.length+c.length),this.impactCore(e.to,o,1.2,.75),this.debrisBurst(e.to.clone().setY(.35),42,5.5,1.45),this.smoke(a,7,4735032,1.6,1.7,.75),this.persistentDecal(me.crack,15259824,e.to,3.6,2.3,!0,.88),this.persistentDecal(me.scorch,1709586,e.to,3.2,2.3,!1,.8);for(let h=0;h<45;h++)this.add.emit(a.clone().add(N(v(-.7,.7),v(0,1.1),v(-.7,.7))),N(v(-2.2,2.2),v(1.6,4.4),v(-2.2,2.2)),h%2?16774360:10186984,v(.06,.12),v(.5,1),{g:4.5});await this.job(.18,h=>{c.forEach((u,d)=>{l.length+d<24&&this.setInst(n,l.length+d,u.p,u.r,{x:.95,y:u.h*Ze(h),z:.95})}),n.instanceMatrix.needsUpdate=!0}),this.job(1.3,h=>{const u=h<.5?1:1-Ze((h-.5)/.5);l.forEach((d,f)=>this.setInst(n,f,d.p.clone().setY(-(1-u)*.5),d.r,{x:.7,y:Math.max(.001,d.h*u),z:.7})),c.forEach((d,f)=>{l.length+f<24&&this.setInst(n,l.length+f,d.p.clone().setY(-(1-u)*.8),d.r,{x:.95,y:Math.max(.001,d.h*u),z:.95})}),n.instanceMatrix.needsUpdate=!0},()=>{n.count=0})}async fx_mutation(e,t=10178047){const a=this.ground(e),r=this.decal(me.runes,t,a,3.6,0),s=this.decal(me.ring,16777215,a,2.2,0);this.lightPulse(e,t,55,1.2,0),this.converge(e,t,70,2.2,.45,16777215),await this.job(.55,(o,n)=>{r.material.opacity=Math.min(1,o*2.4),r.rotation.z+=n*3.2,r.scale.setScalar(.8+Ze(o)*2.8),s.material.opacity=Math.sin(o*3.14),s.rotation.z-=n*4,s.scale.setScalar(3.2*(1-o*.5));for(let l=0;l<6;l++){const c=o*14+l*1.05,h=1.2*(1-o*.5);this.add.emit(N(a.x+Math.cos(c)*h,o*2.4,a.z+Math.sin(c)*h),N(-Math.cos(c)*.6,1.8,-Math.sin(c)*.6),l%2?16777215:t,v(.09,.18),.55)}}),this.impactCore(e,t,1.4,.55),this.shockwave(a,t,4.6,.8),this.shockwave(a,16777215,3.2,.55),this.fadeKill(r,.65),this.fadeKill(s,.35)}async fx_arcano(e,t,a=11567359){const r=this.ground(e),s=this.decal(me.runes,a,r.clone().setY(.35),2.4,0);this.lightPulse(e,a,42,.8,0);const o=t&&t.distanceTo(e)>.3,n=o?this.tendril(e.clone().setY(.8),t.clone(),a,.085):null;await this.job(.48,(c,h)=>{s.material.opacity=Math.sin(c*3.14)*1.1,s.rotation.z+=h*3.5,s.scale.setScalar(.8+Ze(c)*1.8),n&&(n.material.uniforms.k.value=Math.min(1,c*1.5),n.material.uniforms.t.value+=h*3);for(let u=0;u<4;u++){const d=o?e.clone().lerp(t,c):e.clone();this.add.emit(d.add(N(v(-.4,.4),v(0,.6),v(-.4,.4))),N(v(-.5,.5),v(1,2.5),v(-.5,.5)),Math.random()<.4?16777215:a,v(.07,.16),.55)}});const l=t||e;this.flash(l,a,2.8),this.shockwave(this.ground(l),a,3.4,.65),this.fadeKill(s,.4),n&&this.fadeKill(n,.35)}async fx_insidia(e,t=12591176){const a=this.ground(e),r=this.decal(me.runes,t,a,2.8,1),s=this.decal(me.ring,16732272,a,.5,1);this.lightPulse(e,t,55,.75,1),this.shake=Math.max(this.shake,.4);const o=[];for(let n=0;n<6;n++){const l=n/6*6.283,c=new ee(new Ei(.14,1.3,4),new ke({color:n%2?t:16736384,transparent:!0,blending:Be,depthWrite:!1}));c.position.set(a.x+Math.cos(l)*.9,.6,a.z+Math.sin(l)*.9),c.rotation.z=Math.cos(l)*.45,c.rotation.x=-Math.sin(l)*.45,c.renderOrder=23,this.scene.add(c),o.push({m:c,a:l})}for(let n=0;n<60;n++){const l=v(0,6.28),c=v(1.5,4.5);this.add.emit(a.clone().setY(.3),N(Math.cos(l)*c,v(1,4),Math.sin(l)*c),Math.random()<.4?16777215:t,v(.07,.16),.6)}await this.job(.55,(n,l)=>{r.rotation.z-=l*4,r.scale.setScalar(1+Ze(n)*2.2),r.material.opacity=1-n,s.scale.setScalar(.5+Ze(n)*3.8),s.material.opacity=1-n,o.forEach(c=>{const h=.9-n*.65;c.m.position.set(a.x+Math.cos(c.a)*h,.5+n*.6,a.z+Math.sin(c.a)*h),c.m.material.opacity=1-n})},()=>{this.kill(r),this.kill(s),o.forEach(n=>this.kill(n.m))})}async fx_reliquia(e,t,a=7393535){const r=this.ground(t),s=this.tendril(e.clone().setY(.25),t.clone(),a,.06),o=this.decal(me.runes,a,r.clone().setY(.05),2.2,0);this.lightPulse(t,a,38,.7,0),await this.job(.55,(n,l)=>{s.material.uniforms.k.value=Math.min(1,n*1.6),s.material.uniforms.t.value+=l*3,o.material.opacity=Math.sin(n*3.14),o.rotation.z+=l*4.5,o.scale.setScalar(.6+Ze(n)*1.8);for(let c=0;c<4;c++){const h=n*12+c*1.57;this.add.emit(N(r.x+Math.cos(h)*.9,.5+n*1.2,r.z+Math.sin(h)*.9),N(0,1,0),c%2?16777215:a,v(.07,.14),.5)}}),this.flash(t,a,2.5),this.shockwave(r,a,2.6,.55),this.fadeKill(s,.35),this.fadeKill(o,.35)}async fx_formula_load(e,t,a=10186239){const r=this.ground(e),s=this.ground(t),o=this.decal(me.runes,a,r,2.6,0),n=this.decal(me.runes,a,s,1.8,0),l=this.tendril(s.clone().setY(.3),e.clone(),a,.07);this.lightPulse(e,a,40,.8,0),await this.job(.55,(c,h)=>{o.material.opacity=Math.sin(c*3.14),o.rotation.z+=h*3.5,n.material.opacity=Math.sin(c*3.14),n.rotation.z-=h*3.5,l.material.uniforms.k.value=Math.min(1,c*1.5),l.material.uniforms.t.value+=h*3;for(let u=0;u<4;u++){const d=s.clone().lerp(e,Math.min(1,c*1.2));this.add.emit(d.add(N(v(-.3,.3),v(.1,.5),v(-.3,.3))),N(0,1.2,0),Math.random()<.4?16777215:a,v(.06,.13),.5)}}),this.flash(e,a,2.6),this.fadeKill(o,.4),this.fadeKill(n,.4),this.fadeKill(l,.4)}async fx_terreno(e=7328330,t=N(0,0,0)){const a=this.decal(me.ring,e,N(0,.04,0),.8,1),r=this.decal(me.runes,e,N(0,.03,0),5.5,0);this.lightPulse(N(0,3.2,0),e,55,1.1,0),this.shake=Math.max(this.shake,.28),await this.job(.75,(s,o)=>{a.scale.setScalar(.8+Ze(s)*11.5),a.material.opacity=(1-s)*.9,r.material.opacity=Math.sin(s*3.14)*.55,r.rotation.z+=o*1.2;for(let n=0;n<8;n++)this.add.emit(N(v(-3.8,3.8),.1,v(-2.8,2.8)),N(v(-.2,.2),v(1.2,2.8),v(-.2,.2)),Math.random()<.35?16777215:e,v(.08,.18),.9)},()=>{this.kill(a),this.kill(r)})}fx_heal(e){const t=this.ground(e),a=this.decal(me.ring,7405464,t,.7,.9);this.lightPulse(e,9502634,30,.6,1);for(let r=0;r<42;r++){const s=v(0,6.28),o=v(.15,1);this.add.emit(N(t.x+Math.cos(s)*o,v(.1,.8),t.z+Math.sin(s)*o),N(v(-.2,.2),v(1.4,3.2),v(-.2,.2)),r%3===0?16774320:7405464,v(.07,.16),v(.6,1.1))}this.job(.75,r=>{a.scale.setScalar(.7+Ze(r)*2.6),a.material.opacity=.9*(1-r)},()=>this.kill(a))}fx_damage(e,t=16721976){this.flash(e,t,2.6),this.shockwave(this.ground(e),t,2.4,.45),this.shake=Math.max(this.shake,.32);for(let a=0;a<36;a++){const r=v(0,6.28),s=v(1.5,4.5);this.add.emit(e.clone(),N(Math.cos(r)*s,v(.5,3.5),Math.sin(r)*s),a%3===0?16777215:t,v(.07,.16),.5,{g:3})}}async fx_ritual(e,t=14262527){const a=this.ground(e),r=this.decal(me.runes,16769680,a,3.2,0),s=this.decal(me.ring,t,a,1.2,0);this.lightPulse(e.clone().setY(1.4),16769680,70,1.1,0),this.shake=Math.max(this.shake,.38),Dt&&Dt.playSummon&&Dt.playSummon("LUCE"),await this.job(.82,(o,n)=>{r.material.opacity=Math.sin(o*3.14)*.95,r.rotation.z+=n*3.2,s.scale.setScalar(1.2+Ze(o)*3.6),s.material.opacity=(1-o)*.95;for(let l=0;l<10;l++){const c=v(0,6.28),h=v(.25,1.35*(1-o*.5));this.add.emit(N(a.x+Math.cos(c)*h,.1+o*.5,a.z+Math.sin(c)*h),N(0,v(2.4,5.2),0),l%2?16769680:t,v(.08,.2),.75)}}),this.flash(e.clone().setY(1.1),16773296,3.2),this.shockwave(a,t,3.4,.55),this.fadeKill(r,.35),this.fadeKill(s,.3)}async fx_fusion(e,t,a,r=11555071){const s=this.ground(e||a),o=this.ground(t||a),n=this.ground(a),l=this.decal(me.runes,r,n,3.6,0),c=this.tendril(s.clone().setY(.7),n.clone().setY(.9),16738864,.11),h=this.tendril(o.clone().setY(.7),n.clone().setY(.9),r,.11);this.lightPulse(n.clone().setY(1.2),r,75,1,0),this.shake=Math.max(this.shake,.42),Dt&&Dt.playSummon&&Dt.playSummon("BUIO"),await this.job(.85,(u,d)=>{l.material.opacity=Math.sin(u*3.14)*.95,l.rotation.z-=d*5.2,c.material.uniforms.k.value=Math.min(1,u*1.4),c.material.uniforms.t.value+=d*4,h.material.uniforms.k.value=Math.min(1,u*1.4),h.material.uniforms.t.value+=d*4;for(let f=0;f<12;f++){const g=u*12+f*.52,_=Math.max(.08,(1-u)*1.8);this.add.emit(N(n.x+Math.cos(g)*_,.25+u*1.4,n.z+Math.sin(g)*_),N(-Math.sin(g)*1.8,1.8,Math.cos(g)*1.8),f%2?16740416:r,v(.09,.22),.65)}}),this.flash(n.clone().setY(1),16777215,3.4),this.shockwave(n,r,3.8,.6),this.fadeKill(l,.35),this.fadeKill(c,.3),this.fadeKill(h,.3)}}const jd={radura_alba:{name:"Radura dell'Alba",bg:1708814,fog:2497041,fogDensity:.022,hemiSky:16766880,hemiGnd:2759182,hemiInt:1.5,sunCol:16762480,sunInt:1.85,rimCol:16770216,rimInt:1.1,trimCol:15120476,style:"dawn",particle:{col:16768922,mode:"drift",speed:.35}},via_pellegrino:{name:"Via del Pellegrino",bg:724250,fog:1185322,fogDensity:.026,hemiSky:9348312,hemiGnd:1315362,hemiInt:1.35,sunCol:12768511,sunInt:1.45,rimCol:14411519,rimInt:1.35,trimCol:10138344,style:"twilight",particle:{col:13162751,mode:"drift",speed:.28}},cripta_scribi:{name:"Cripta degli Scribi",bg:591626,fog:1314314,fogDensity:.032,hemiSky:12094032,hemiGnd:1182214,hemiInt:1.15,sunCol:16757591,sunInt:1.55,rimCol:16764792,rimInt:1.25,trimCol:13933128,style:"crypt",particle:{col:16764016,mode:"rise",speed:.25}},valbruma:{name:"Valbruma",bg:1117722,fog:1840936,fogDensity:.028,hemiSky:10917064,hemiGnd:1906196,hemiInt:1.35,sunCol:16760171,sunInt:1.55,rimCol:12886271,rimInt:1.15,trimCol:13212760,style:"gothic",particle:{col:16765064,mode:"drift",speed:.26}},ossario_campane:{name:"Ossario delle Campane",bg:1446930,fog:2367515,fogDensity:.029,hemiSky:14076600,hemiGnd:2235156,hemiInt:1.3,sunCol:15119480,sunInt:1.5,rimCol:16764816,rimInt:1.1,trimCol:13149298,style:"bone",particle:{col:15063750,mode:"fall",speed:.25}},sagrato_occhio:{name:"Sagrato dell'Occhio",bg:919580,fog:1576494,fogDensity:.025,hemiSky:11041023,hemiGnd:923688,hemiInt:1.4,sunCol:13213951,sunInt:1.5,rimCol:5828863,rimInt:1.5,trimCol:7006463,style:"arcane",particle:{col:7402239,mode:"rise",speed:.42}},porto_brina:{name:"Porto di Brina",bg:529182,fog:1057332,fogDensity:.027,hemiSky:10410239,hemiGnd:793126,hemiInt:1.45,sunCol:13430527,sunInt:1.65,rimCol:7919871,rimInt:1.4,trimCol:8312063,style:"frost",particle:{col:14218495,mode:"fall",speed:.65}},bosco_forche:{name:"Bosco delle Forche",bg:331788,fog:728341,fogDensity:.03,hemiSky:6600842,hemiGnd:529420,hemiInt:1.3,sunCol:9627312,sunInt:1.4,rimCol:5963672,rimInt:1.35,trimCol:5822600,style:"forest",particle:{col:8257438,mode:"firefly",speed:.5}},cittadella_cenere:{name:"Cittadella di Cenere",bg:1575176,fog:2756620,fogDensity:.026,hemiSky:16747104,hemiGnd:2362118,hemiInt:1.4,sunCol:16739898,sunInt:1.75,rimCol:16752712,rimInt:1.45,trimCol:16738360,style:"magma",particle:{col:16743480,mode:"rise",speed:.85}},altare_eclissi:{name:"Altare dell'Eclissi",bg:1180938,fog:2230288,fogDensity:.024,hemiSky:16734824,hemiGnd:1311754,hemiInt:1.35,sunCol:16762980,sunInt:1.75,rimCol:16723012,rimInt:1.65,trimCol:16726868,style:"eclipse",particle:{col:16732776,mode:"rise",speed:.7}}};function dx(i){if(!i)return null;const e=((i.nome||"")+" "+(i.tipo||[]).join(" ")+" "+(i.effetto||"")).toUpperCase();return/ECLISSI|SANGUE/.test(e)?{bg:1836304,fog:3016728,fogDensity:.026,hemiSky:16738440,hemiGnd:2229264,hemiInt:1.5,sunCol:16732776,sunInt:1.9,rimCol:13658367,rimInt:1.65,trimCol:16726868,style:"eclipse",particle:{col:16732776,mode:"rise",speed:.78}}:/NEBBIA|VALBRUMA|BRUMA/.test(e)?{bg:660508,fog:1320498,fogDensity:.029,hemiSky:9492712,hemiGnd:793124,hemiInt:1.48,sunCol:11593972,sunInt:1.65,rimCol:7395528,rimInt:1.5,trimCol:7915220,style:"mist",particle:{col:11464438,mode:"firefly",speed:.52}}:/FUOCO|CALDERA|BRACE|VULC|CENERE|FIAMM|FORNACE|CITTADELLA/.test(e)?{bg:1968390,fog:3280906,fogDensity:.027,hemiSky:16744520,hemiGnd:2820612,hemiInt:1.5,sunCol:16738352,sunInt:1.9,rimCol:16758856,rimInt:1.6,trimCol:16734248,style:"magma",particle:{col:16740392,mode:"rise",speed:1.05}}:/ACQUA|GHIACCIO|BRINA|BANCHISA|GELO|MARE|ABISSO MARIN|ARTIC/.test(e)?{bg:398886,fog:862270,fogDensity:.027,hemiSky:10020095,hemiGnd:532016,hemiInt:1.55,sunCol:13694207,sunInt:1.75,rimCol:5823743,rimInt:1.55,trimCol:6479103,style:"frost",particle:{col:14350079,mode:"fall",speed:.85}}:/TERRA|VENTO|SELVA|BOSCO|FORCHE|ROVI|BESTIA|SPORE|RADIC|FORESTA/.test(e)?{bg:398348,fog:861206,fogDensity:.028,hemiSky:7657624,hemiGnd:595981,hemiInt:1.45,sunCol:10809528,sunInt:1.6,rimCol:5570450,rimInt:1.45,trimCol:5826180,style:"forest",particle:{col:8847260,mode:"firefly",speed:.6}}:/ELETTRO|TEMPESTA|FULMIN|TUON|SAETT|OCCHIO|ASTRAL/.test(e)?{bg:527388,fog:1054774,fogDensity:.025,hemiSky:8960255,hemiGnd:856614,hemiInt:1.5,sunCol:12116223,sunInt:1.85,rimCol:16770152,rimInt:1.65,trimCol:7915775,style:"storm",particle:{col:16771192,mode:"rise",speed:1.15}}:/LUCE|ALBA|SANTUARIO|CATTEDRALE|SOLAR|SACR/.test(e)?{bg:1906188,fog:3023634,fogDensity:.021,hemiSky:16770736,hemiGnd:2957328,hemiInt:1.65,sunCol:16768912,sunInt:2,rimCol:16773312,rimInt:1.5,trimCol:16174962,style:"dawn",particle:{col:16771744,mode:"rise",speed:.42}}:{bg:1050394,fog:1838126,fogDensity:.027,hemiSky:11827455,hemiGnd:1181212,hemiInt:1.4,sunCol:13671679,sunInt:1.65,rimCol:16729720,rimInt:1.55,trimCol:12086527,style:"void",particle:{col:13140223,mode:"rise",speed:.55}}}function qd(i,e){const t=document.createElement("canvas");t.width=1024,t.height=512;const a=t.getContext("2d"),r="#"+new Le(e).getHexString();a.clearRect(0,0,1024,512);const s=a.createRadialGradient(512,256,30,512,256,510);s.addColorStop(0,r+"36"),s.addColorStop(.65,r+"18"),s.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=s,a.fillRect(0,0,1024,512),a.strokeStyle=r,a.shadowColor=r,a.shadowBlur=14,a.lineWidth=5,a.strokeRect(22,22,980,468),a.lineWidth=2,a.strokeRect(34,34,956,444),a.beginPath(),a.moveTo(34,256),a.lineTo(430,256),a.moveTo(594,256),a.lineTo(990,256),a.stroke(),a.beginPath(),a.arc(512,256,78,0,Math.PI*2),a.stroke(),a.beginPath(),a.arc(512,256,56,0,Math.PI*2),a.stroke();let o=42;const n=()=>(o=o*16807%2147483647)/2147483647;if(a.lineWidth=i==="storm"?2.5:3,i==="magma"||i==="eclipse"||i==="storm")for(let c=0;c<16;c++){let h=80+n()*860,u=60+n()*390,d=n()*Math.PI*2;a.beginPath(),a.moveTo(h,u);for(let f=0;f<8;f++)d+=(n()-.5)*1.4,h+=Math.cos(d)*(18+n()*28),u+=Math.sin(d)*(18+n()*28),a.lineTo(h,u);a.stroke()}else if(i==="frost")for(let c=0;c<12;c++){const h=100+n()*824,u=80+n()*352,d=24+n()*36;for(let f=0;f<6;f++){const g=f*Math.PI/3;a.beginPath(),a.moveTo(h,u),a.lineTo(h+Math.cos(g)*d,u+Math.sin(g)*d),a.stroke()}}else if(i==="forest")for(let c=0;c<20;c++){const h=80+n()*860,u=60+n()*390;a.beginPath(),a.arc(h,u,10+n()*22,0,Math.PI*1.4),a.stroke()}else for(let c=140;c<=884;c+=186)for(const h of[136,376])a.beginPath(),a.moveTo(c,h-22),a.lineTo(c+22,h),a.lineTo(c,h+22),a.lineTo(c-22,h),a.closePath(),a.stroke();a.shadowBlur=0;const l=new ii(t);return l.colorSpace=Ct,l}class fx{constructor(e,t,a){this.scene=e,this.hemi=t,this.sun=a,this.rim=new Oc(16769192,1.2),this.rim.position.set(4.5,6.5,-5.5),e.add(this.rim),this.fog=new po(1051928,.024),e.fog=this.fog,this.target={bg:new Le(854804),fog:new Le(1314848),fogDensity:.024,hemiSky:new Le(10137816),hemiGnd:new Le(1708040),hemiInt:1.4,sunCol:new Le(16769728),sunInt:1.6,rimCol:new Le(16769192),rimInt:1.2},this.overlayMat=new ke({transparent:!0,opacity:0,blending:Be,depthWrite:!1}),this.overlay=new ee(new Ke(10.6,5.8),this.overlayMat),this.overlay.rotation.x=-Math.PI/2,this.overlay.position.set(0,.025,0),this.overlay.renderOrder=3,e.add(this.overlay),this.overlayTargetOpacity=0,this.waveMat=new ke({color:16765040,transparent:!0,opacity:0,blending:Be,depthWrite:!1,side:_t}),this.wave=new ee(new Pa(.6,.95,48),this.waveMat),this.wave.rotation.x=-Math.PI/2,this.wave.position.set(0,.08,0),this.wave.renderOrder=9,e.add(this.wave),this.waveT=-1,this.pCount=90;const r=new Float32Array(this.pCount*3);this.pSeeds=new Float32Array(this.pCount);for(let c=0;c<this.pCount;c++)r[c*3]=(Math.random()-.5)*14,r[c*3+1]=Math.random()*5.2,r[c*3+2]=(Math.random()-.5)*9,this.pSeeds[c]=Math.random()*Math.PI*2;this.pGeo=new At,this.pGeo.setAttribute("position",new Vt(r,3));const s=document.createElement("canvas");s.width=64,s.height=64;const o=s.getContext("2d"),n=o.createRadialGradient(32,32,0,32,32,30);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.28,"rgba(255,255,255,0.55)"),n.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=n,o.fillRect(0,0,64,64);const l=new ii(s);l.colorSpace=Ct,this.pMat=new Bs({map:l,color:16767120,size:.22,transparent:!0,opacity:.72,blending:Be,depthWrite:!1}),this.particles=new ks(this.pGeo,this.pMat),this.particles.renderOrder=8,e.add(this.particles),this.pMode="drift",this.pSpeed=.3,this.beamGroup=new ya,this.beamGroup.renderOrder=10,e.add(this.beamGroup),this.beamKey=""}applyTheme(e,{immediate:t=!1,showOverlay:a=!1,shockwave:r=!1}={}){e&&(this.target.bg.setHex(e.bg),this.target.fog.setHex(e.fog),this.target.fogDensity=e.fogDensity||.024,this.target.hemiSky.setHex(e.hemiSky),this.target.hemiGnd.setHex(e.hemiGnd),this.target.hemiInt=e.hemiInt||1.4,this.target.sunCol.setHex(e.sunCol),this.target.sunInt=e.sunInt||1.6,this.target.rimCol.setHex(e.rimCol),this.target.rimInt=e.rimInt||1.2,e.particle&&(this.pMat.color.setHex(e.particle.col),this.pMode=e.particle.mode||"drift",this.pSpeed=e.particle.speed||.35),a?(this.overlayMat.map&&this.overlayMat.map.dispose(),this.overlayMat.map=qd(e.style||"gothic",e.trimCol||15120476),this.overlayMat.needsUpdate=!0,this.overlayTargetOpacity=.72):(this.overlayTargetOpacity=.22,this.overlayMat.map||(this.overlayMat.map=qd(e.style||"gothic",e.trimCol||15120476),this.overlayMat.needsUpdate=!0)),r&&(this.waveMat.color.setHex(e.trimCol||16765040),this.waveT=0),t&&(this.scene.background.copy(this.target.bg),this.fog.color.copy(this.target.fog),this.fog.density=this.target.fogDensity,this.hemi.color.copy(this.target.hemiSky),this.hemi.groundColor.copy(this.target.hemiGnd),this.hemi.intensity=this.target.hemiInt,this.sun.color.copy(this.target.sunCol),this.sun.intensity=this.target.sunInt,this.rim.color.copy(this.target.rimCol),this.rim.intensity=this.target.rimInt,this.overlayMat.opacity=this.overlayTargetOpacity))}applyZone(e,t=!0){const a=jd[e]||jd.radura_alba;this.baseZoneTheme=a,this.applyTheme(a,{immediate:t,showOverlay:!1,shockwave:!1})}applyTerrainCard(e){if(!e){this.baseZoneTheme&&this.applyTheme(this.baseZoneTheme,{immediate:!1,showOverlay:!1,shockwave:!1});return}const t=dx(e);this.applyTheme(t,{immediate:!1,showOverlay:!0,shockwave:!0})}updateAttackBeams(e,t,a=!1){const r=e?e.x.toFixed(1)+","+e.z.toFixed(1)+"|"+t.map(o=>o.x.toFixed(1)).join(",")+"|"+(a?"D":""):"";if(r===this.beamKey)return;for(this.beamKey=r;this.beamGroup.children.length;){const o=this.beamGroup.children.pop();o.geometry&&o.geometry.dispose(),o.material&&o.material.dispose()}if(!e)return;const s=(o,n,l)=>{const c=o.clone().lerp(n,.5);c.y+=1.35;const h=new cn(o.clone().setY(.55),c,n.clone().setY(.55)),u=new na(h,22,.045,6,!1),d=new ke({color:l,transparent:!0,opacity:.85,blending:Be,depthWrite:!1});this.beamGroup.add(new ee(u,d));const f=new Pa(.42,.56,28),g=new ke({color:l,transparent:!0,opacity:.9,blending:Be,depthWrite:!1,side:_t}),_=new ee(f,g);_.rotation.x=-Math.PI/2,_.position.set(n.x,.09,n.z),_.userData.isReticle=!0,this.beamGroup.add(_)};if(a)s(e,new I(0,.2,-3.25),16765016);else for(const o of t)s(e,o,16733256)}tick(e,t){const a=Math.min(1,t*2.4);this.scene.background.lerp(this.target.bg,a),this.fog.color.lerp(this.target.fog,a),this.fog.density+=(this.target.fogDensity-this.fog.density)*a,this.hemi.color.lerp(this.target.hemiSky,a),this.hemi.groundColor.lerp(this.target.hemiGnd,a),this.hemi.intensity+=(this.target.hemiInt-this.hemi.intensity)*a,this.sun.color.lerp(this.target.sunCol,a),this.sun.intensity+=(this.target.sunInt-this.sun.intensity)*a,this.rim.color.lerp(this.target.rimCol,a),this.rim.intensity+=(this.target.rimInt-this.rim.intensity)*a;const r=.9+.1*Math.sin(e*2.2);if(this.overlayMat.opacity+=(this.overlayTargetOpacity*r-this.overlayMat.opacity)*Math.min(1,t*3),this.waveT>=0)if(this.waveT+=t*1.45,this.waveT>=1)this.waveT=-1,this.waveMat.opacity=0;else{const o=.5+this.waveT*8.5;this.wave.scale.set(o,o,1),this.waveMat.opacity=(1-this.waveT)*.85}const s=this.pGeo.attributes.position;for(let o=0;o<this.pCount;o++){let n=s.getX(o),l=s.getY(o),c=s.getZ(o);const h=this.pSeeds[o];this.pMode==="rise"?(l+=t*this.pSpeed*(.7+.5*Math.sin(h)),n+=Math.sin(e*1.4+h)*t*.25,l>5.4&&(l=.1,n=(Math.random()-.5)*14,c=(Math.random()-.5)*9)):this.pMode==="fall"?(l-=t*this.pSpeed*(.8+.4*Math.cos(h)),n+=Math.cos(e*1.2+h)*t*.35,l<.05&&(l=5.4,n=(Math.random()-.5)*14,c=(Math.random()-.5)*9)):this.pMode==="firefly"?(n+=Math.sin(e*.9+h)*t*.45,l+=Math.cos(e*1.3+h*2)*t*.25,c+=Math.cos(e*.8+h)*t*.35,l<.2&&(l=.4),l>4.6&&(l=4.4)):(n+=t*this.pSpeed*.45,l+=Math.sin(e*.8+h)*t*.12,n>7.2&&(n=-7.2)),s.setXYZ(o,n,l,c)}s.needsUpdate=!0;for(const o of this.beamGroup.children)if(o.userData.isReticle){const n=.92+.14*Math.sin(e*7.5);o.scale.set(n,n,1),o.rotation.z=e*1.8}else o.material&&(o.material.opacity=.62+.28*Math.sin(e*8))}}const ye=i=>document.getElementById(i),kt=i=>de.wait(i),Va=i=>1-Math.pow(1-i,3),vr="./",Yt=new URLSearchParams(location.search),Yd=Yt.has("debug"),ci=Yt.get("da")==="mappa";if(Yt.get("safe")){const[i,e,t,a]=Yt.get("safe").split(",").map(Number),r=document.documentElement.style;r.setProperty("--sal",i+"px"),r.setProperty("--sar",e+"px"),r.setProperty("--sat",t+"px"),r.setProperty("--sab",a+"px")}if(!Yd)for(const i of["btn-fx","fxmenu"]){const e=document.getElementById(i);e&&e.remove()}const _r=ye("gl"),ns=(()=>{const i=_r.getContext("webgl2",{antialias:!0,powerPreference:"high-performance"})||_r.getContext("webgl2",{antialias:!1,powerPreference:"default",failIfMajorPerformanceCaveat:!1});if(!i)throw window.startupIssue("WebGL 2 non disponibile. Riapri il gioco in Safari o Chrome con accelerazione grafica attiva."),Error("WebGL2 unavailable");return new n_({canvas:_r,context:i,antialias:i.getContextAttributes()?.antialias})})();ns.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),ns.outputColorSpace=Ct;const st=new l_;st.background=new Le(395277),st.fog=new Eh(395277,18,40);const Wt=new Pi(40,2,.1,60),xr=new I(0,9.9,7.2),ls=new I(0,0,.45),Wc=new URLSearchParams(location.search).get("campo"),$d=!(Wc&&/^[0-9]$/.test(Wc));$d&&(xr.set(0,8.7,9),ls.set(0,0,-.8));const hi={pos:xr.clone(),look:ls.clone(),tpos:xr.clone(),tlook:ls.clone()};let $i=1,Xc=0;const Zd=new Y_(9085128,1708040,1.4);st.add(Zd);const jc=new Oc(16769728,1.6);jc.position.set(-3,8,4),st.add(jc);const yr=new fx(st,Zd,jc),vn=Yt.get("zona")||"radura_alba",px=Yt.get("boss")==="1"||vn==="altare_eclissi"||/boss|eclissi/i.test(Yt.get("sfida")||"");yr.applyZone(vn,!0),_s.setTheme(px?"boss":"duello");const de=new ux(st,Wt);de.hit=(i,e,t)=>{for(const a of us)a.alphaT>.5&&a.chest().distanceTo(i)<1.3&&(a.u.flash.value=Math.min(1,.7*t),a.u.tcol.value.set(e))};function Js(){const i=window.innerWidth,e=window.innerHeight;ns.setSize(i,e,!1),Wt.aspect=i/e;const t=y=>{const S=document.getElementById(y);return S?S.getBoundingClientRect():null},a=t("plate-me"),r=t("plate-opp"),s=t("btn-end"),o=Math.max(a?a.right:0,r?r.right:0)+6,n=s&&s.width?i-s.left+6:90,l=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--sat"))||0,c=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--sab"))||0,h=28+l,u=36+c,d=Math.max(300,i-o-n),f=Math.max(200,e-h-u),g=xr.distanceTo(ls),_=3.7*i/d,m=2*Math.atan(_/g),p=tr.radToDeg(2*Math.atan(Math.tan(tr.degToRad(35)/2)*e/f));Wt.fov=Math.max(p,tr.radToDeg(2*Math.atan(Math.tan(m/2)/Wt.aspect))),Wt.setViewOffset(i,e,-(o-n)/2,-(h-u)/2,i,e),Wt.updateProjectionMatrix(),de.setScale(e*ns.getPixelRatio()*Math.tan(tr.degToRad(19))/Math.tan(tr.degToRad(Wt.fov/2)))}window.addEventListener("resize",Js);const Ks=[-2.8,-1.4,0,1.4,2.8],gi={me:{tana:1.6,occ:3.5},opp:{tana:-1.6,occ:-3.5}},cs=.88,hs=1.23,Kt=(i,e)=>new I(Ks[e],0,gi[i].tana),Ii=(i,e)=>new I(Ks[e],0,gi[i].occ);function mx(){const i=document.createElement("canvas");i.width=2048,i.height=1755;const e=i.getContext("2d"),t=d=>(d+4.9)/9.8*2048,a=d=>(d+4.2)/8.4*1755,r=2048/9.8,s=e.createRadialGradient(2048/2,1755/2,100,2048/2,1755/2,2048*.7);s.addColorStop(0,"#1d1c26"),s.addColorStop(1,"#08080c"),e.fillStyle=s,e.fillRect(0,0,2048,1755);for(let d=0;d<9e3;d++){e.fillStyle=`rgba(${150+Math.random()*60},${150+Math.random()*60},${190+Math.random()*60},${Math.random()*.035})`;const f=Math.random()*6;e.fillRect(Math.random()*2048,Math.random()*1755,f,f)}e.strokeStyle="rgba(120,90,160,.10)",e.lineWidth=2;for(let d=0;d<40;d++){e.beginPath();let f=Math.random()*2048,g=Math.random()*1755;e.moveTo(f,g);for(let _=0;_<8;_++)f+=(Math.random()-.5)*160,g+=(Math.random()-.5)*160,e.lineTo(f,g);e.stroke()}const o=a(0),n=e.createLinearGradient(0,o-20,0,o+20);n.addColorStop(0,"rgba(160,20,30,0)"),n.addColorStop(.5,"rgba(200,30,40,.55)"),n.addColorStop(1,"rgba(160,20,30,0)"),e.fillStyle=n,e.fillRect(t(-4.4),o-20,t(4.4)-t(-4.4),40),e.strokeStyle="rgba(210,60,60,.7)",e.lineWidth=4,e.beginPath(),e.ellipse(2048/2,o,120,46,0,0,7),e.stroke(),e.fillStyle="rgba(230,40,40,.8)",e.beginPath(),e.arc(2048/2,o,20,0,7),e.fill(),e.fillStyle="#000",e.beginPath(),e.ellipse(2048/2,o,5,16,0,0,7),e.fill();const l=(d,f,g)=>{const _=(cs+.14)*r,m=(hs+.14)*r,p=t(d),y=a(f),S=34;for(const[M,U]of[[14,.15],[5,.9]])e.strokeStyle=g.replace("A",U),e.lineWidth=M,e.beginPath(),e.moveTo(p-_/2+S,y-m/2),e.lineTo(p-20,y-m/2),e.lineTo(p,y-m/2-16),e.lineTo(p+20,y-m/2),e.lineTo(p+_/2-S,y-m/2),e.lineTo(p+_/2,y-m/2+S),e.lineTo(p+_/2,y+m/2-S),e.lineTo(p+_/2-S,y+m/2),e.lineTo(p+20,y+m/2),e.lineTo(p,y+m/2+16),e.lineTo(p-20,y+m/2),e.lineTo(p-_/2+S,y+m/2),e.lineTo(p-_/2,y+m/2-S),e.lineTo(p-_/2,y-m/2+S),e.closePath(),e.stroke();e.fillStyle=g.replace("A",.06),e.fill(),e.strokeStyle=g.replace("A",.28),e.lineWidth=3,e.beginPath(),e.arc(p,y,_*.36,0,7),e.stroke(),e.beginPath(),e.arc(p,y,_*.3,0,7),e.stroke();for(let M=0;M<6;M++){const U=M*Math.PI/3;e.beginPath(),e.moveTo(p+Math.cos(U)*_*.3,y+Math.sin(U)*_*.3),e.lineTo(p+Math.cos(U+2.1)*_*.3,y+Math.sin(U+2.1)*_*.3),e.stroke()}},c=(d,f,g)=>{const _=.8*r,m=1.05*r,p=t(d),y=a(f),S=22;e.strokeStyle=g,e.lineWidth=4,e.beginPath(),e.moveTo(p-_/2+S,y-m/2),e.lineTo(p+_/2-S,y-m/2),e.lineTo(p+_/2,y-m/2+S),e.lineTo(p+_/2,y+m/2-S),e.lineTo(p+_/2-S,y+m/2),e.lineTo(p-_/2+S,y+m/2),e.lineTo(p-_/2,y+m/2-S),e.lineTo(p-_/2,y-m/2+S),e.closePath(),e.stroke(),e.fillStyle="rgba(90,50,140,.10)",e.fill(),e.beginPath(),e.moveTo(p,y-26),e.lineTo(p+16,y),e.lineTo(p,y+26),e.lineTo(p-16,y),e.closePath(),e.stroke()};for(const d of["me","opp"]){const f=d==="me"?"rgba(222,160,80,A)":"rgba(210,60,70,A)";Ks.forEach(g=>{l(g,gi[d].tana,f),c(g,gi[d].occ,"rgba(150,100,220,.75)")})}e.font="38px CinzelDec",e.textAlign="center",e.fillStyle="rgba(232,206,160,.9)",e.shadowColor="rgba(255,160,80,.6)";const h=(d,f,g)=>{const _=t(d),m=a(f),p=.8*r,y=1.1*r;e.strokeStyle="rgba(200,150,90,.6)",e.lineWidth=3,e.beginPath(),e.moveTo(_-p/2,m-y/2+18),e.lineTo(_-p/2+18,m-y/2),e.lineTo(_+p/2-18,m-y/2),e.lineTo(_+p/2,m-y/2+18),e.lineTo(_+p/2,m+y/2-18),e.lineTo(_+p/2-18,m+y/2),e.lineTo(_-p/2+18,m+y/2),e.lineTo(_-p/2,m+y/2-18),e.closePath(),e.stroke(),e.save(),e.translate(_,m),e.strokeStyle="rgba(230,180,110,.55)",e.lineWidth=3,Jd(e,g,p*.3),e.restore(),e.shadowBlur=10,e.fillText(g,_,m+y/2+40),e.shadowBlur=0};h(4.3,gi.me.tana,"MAZZO"),h(4.3,gi.me.occ,"OSSARIO"),h(-4.3,gi.me.tana,"TERRENO"),h(-4.3,gi.me.occ,"ABISSALE"),h(-4.3,gi.opp.tana,"MAZZO"),h(-4.3,gi.opp.occ,"OSSARIO"),h(4.3,gi.opp.tana,"TERRENO"),h(4.3,gi.opp.occ,"ABISSALE");const u=new ii(i);return u.colorSpace=Ct,u.anisotropy=4,u}function Jd(i,e,t){if(i.beginPath(),e==="MAZZO")for(let a=0;a<3;a++)i.moveTo(0,-t+a*10),i.lineTo(t*.7,a*10),i.lineTo(0,t+a*10-10),i.lineTo(-t*.7,a*10),i.closePath();else if(e==="OSSARIO")i.arc(0,-t*.15,t*.7,Math.PI*.85,Math.PI*2.15),i.lineTo(t*.4,t*.8),i.lineTo(-t*.4,t*.8),i.closePath(),i.moveTo(-t*.15,-t*.1),i.arc(-t*.3,-t*.1,t*.15,0,7),i.moveTo(t*.45,-t*.1),i.arc(t*.3,-t*.1,t*.15,0,7);else if(e==="TERRENO")i.moveTo(-t,t*.6),i.lineTo(-t*.3,-t*.5),i.lineTo(0,0),i.lineTo(t*.35,-t*.8),i.lineTo(t,t*.6),i.closePath(),i.moveTo(-t*1.1,t*.85),i.lineTo(t*1.1,t*.85);else for(let a=0;a<14;a+=.2){const r=t*a/14;i.lineTo(Math.cos(a)*r,Math.sin(a)*r)}i.stroke()}const qc=[];let _n=null;const xn=$d?"cimitero":+Wc,gx=i=>{const e=document.createElement("canvas");e.width=256,e.height=320;const t=e.getContext("2d");t.translate(128,120),t.strokeStyle="rgba(224,190,140,.9)",t.lineWidth=7,t.shadowColor="rgba(255,120,50,.8)",t.shadowBlur=10,Jd(t,i,60),t.setTransform(1,0,0,1,0,0),t.font="34px CinzelDec",t.textAlign="center",t.fillStyle="rgba(236,212,170,.95)",t.fillText(i,128,285);const a=new ii(e);return a.colorSpace=Ct,a};function vx(){if(xn==="cimitero"?_n=rx({scene:st,camera:Wt,COLS:Ks,ROW:gi,padTex:gx,CARD_W:cs,CARD_H:hs}):xn&&(_n=Q_(xn,st,Kt)),!xn){const t=new ee(new Ke(9.8,8.4),new ai({map:mx(),roughness:.55,metalness:.25}));t.rotation.x=-Math.PI/2,st.add(t);const a=new ee(new Xt(10.1,.3,8.7),new ai({color:1775380,roughness:.6,metalness:.6}));a.position.y=-.2,st.add(a);const r=new ee(new Xt(10.16,.04,8.76),new ai({color:9071164,roughness:.4,metalness:.9}));r.position.y=-.06,st.add(r)}const i=(()=>{const t=document.createElement("canvas");t.width=t.height=256;const a=t.getContext("2d");a.translate(128,128),a.strokeStyle="#fff",a.fillStyle="#fff",a.shadowColor="#fff",a.shadowBlur=6,a.lineWidth=3,a.beginPath(),a.arc(0,0,118,0,7),a.stroke(),a.lineWidth=1.5,a.beginPath(),a.arc(0,0,100,0,7),a.stroke(),a.font="bold 15px serif",a.textAlign="center",a.textBaseline="middle";const r="\u16A0\u16A2\u16A6\u16A8\u16B1\u16B2\u16B7\u16B9\u16BA\u16BE\u16C1\u16C3\u16C7\u16C8\u16C9\u16CA\u16CF\u16D2\u16D6\u16D7";for(let s=0;s<20;s++)a.save(),a.rotate(s/20*6.28),a.fillText(r[s],0,-109),a.restore();for(let s=0;s<3;s++){a.beginPath();for(let o=0;o<=3;o++){const n=o*2.094+s*.35;a.lineTo(Math.cos(n)*92,Math.sin(n)*92)}a.stroke()}return new ii(t)})();for(const t of["me","opp"])for(let a=0;a<5;a++){const r=new ee(new Ke(.95,.95),new ke({map:i,color:t==="me"?16754768:16728144,transparent:!0,opacity:.25,blending:Be,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.copy(Kt(t,a)),r.position.y=.02,r.renderOrder=4,r.userData.ph=a*.7+(t==="me"?0:3),st.add(r),qc.push(r)}const e=new ee(new Ke(1.5,1.5),new ke({map:i,color:16724032,transparent:!0,opacity:.5,blending:Be,depthWrite:!1}));e.rotation.x=-Math.PI/2,e.position.y=.022,e.userData.eye=1,st.add(e),qc.push(e)}const _x=new q_,ba={Vornakil:"vornakil",Abyssarc:"abyssarc",Serakoth:"serakoth",Corazzon:"corazzon",Lacrimora:"lacrimora",Myrmorax:"myrmorax","Veskara, Tessitrice di Brina":"veskara","Lancia di Brina":"lancia_di_brina","Nube di Spore":"nube_di_spore","Onda d'Eclisse":"onda_declisse","Raggio dell'Alba":"raggio_dellalba",Solvyr:"solvyr","Velsyra, Crisalide dell'Alba":"velsyra",Umbrask:"umbrask"},yn=Gf.mazzi,Mn={sevrin:{nome:"SEVRIN",mazzo:"sevrin"},via:{nome:"TRASCRITTORE",mazzo:"via"},selvatico:{nome:"SOGNATO SELVATICO",mazzo:"selvatici"},becchino:{nome:"BECCHINO ULFO",mazzo:"brace"},lapide:{nome:"SPETTRO DELLA LAPIDE",mazzo:"via"}};function Yc(i){const e=[];for(const[t,a]of Object.entries(i||{}))for(let r=0;r<a;r++)yt[t]&&e.push(yt[t]);return e}function Kd(i){for(let e=i.length-1;e>0;e--){const t=Math.floor(Math.random()*(e+1));[i[e],i[t]]=[i[t],i[e]]}return i}function xx(){try{const i=JSON.parse(localStorage.getItem("nekrovahl_save_v1"));if(i&&i.mazzoCarte&&Object.keys(i.mazzoCarte).length)return{mazzo:i.mazzoCarte,abissale:i.abissale||{}}}catch{}return yn[Yt.get("mazzo")]||yn.alba}function Qd(i){const e=i==="player"?xx():yn[i]||yn.alba;return{deck:Kd(Yc(e.mazzo)),abiss:Yc(e.abissale)}}const Li={};let $c={},yt={},sa={};const yx=i=>new Promise(e=>_x.load(i,t=>{t.colorSpace=Ct,e(t)},void 0,()=>e(null))),Mx=(()=>{const i=document.createElement("canvas");i.width=i.height=4;const e=i.getContext("2d");e.fillStyle="#666",e.fillRect(0,0,4,4);const t=new ii(i);return t.colorSpace=Vi,t})();let Sn=null;function ef(i){const e=Mn[Yt.get("sfida")]||Mn.sevrin,t=Qd("player"),a=i&&i.mazzo?{deck:Kd(Yc(i.mazzo)),abiss:[]}:Qd(i&&i.mazzoKey||e.mazzo);if(Yt.get("tutorial")==="1"){const r=Ff(t.deck);t.deck.unshift(...r)}return[t,a]}async function Sx(){const[i,e,t,a]=await Promise.all([fetch(vr+"assets/carte_demo.json").then(u=>u.json()).catch(()=>[]),fetch(vr+"assets/mostri/meta.json").then(u=>u.json()).catch(()=>({})),fetch(vr+"assets/carte_db.json").then(u=>u.json()).catch(()=>({carte:[]})),fetch(vr+"assets/carte/indice.json").then(u=>u.json()).catch(()=>({}))]);i.forEach(u=>yt[u.nome]=u),$c=e,sa={...a};for(const u of t.carte||[])yt[u.nome]=Object.assign(yt[u.nome]||{},u);for(const u of Hf)yt[u.nome]=Object.assign(yt[u.nome]||{},u),sa[u.nome]=u.slug;if(!Object.keys(t.carte||{}).length)throw Error("Database carte non disponibile");let r=null;try{r=JSON.parse(localStorage.getItem("nekrovahl_duel_cfg"))}catch{}const s=new Map,o=new Map;function n(u,d){u&&(d.set("c_"+u,"carte/"+u+".webp"),e[u]&&(d.set("m_"+u,"mostri/"+u+".webp"),d.set("d_"+u,"mostri/"+u+"_depth.png")))}if(ci){Sn=ef(r);for(const d of Sn){for(const f of d.deck.slice(0,5))n(ba[f.nome]||sa[f.nome],s);for(const f of[...d.deck,...d.abiss])n(ba[f.nome]||sa[f.nome],o)}const u=Yt.get("leader")||r?.leader||"Brezzolo";n(ba[u]||sa[u],s)}else for(const u of Object.values(ba))n(u,s);n("retro",s);for(const u of[...Object.values(ba),...Object.values(sa)])n(u,o);for(const u of s.keys())o.delete(u);async function l([u,d]){const f=await yx(vr+"assets/"+d);f&&(u.startsWith("d_")&&(f.colorSpace=Vi),Li[u]=f)}await Promise.race([Promise.all([...s].map(l)),new Promise(u=>setTimeout(u,4500))]);const c=o.entries();async function h(){for(const u of c)await l(u)}setTimeout(()=>{for(let u=0;u<5;u++)h()},100)}function wx(i){const e=document.createElement("canvas");e.width=300,e.height=419;const t=e.getContext("2d"),a="#"+new Le(mt[i.tipo[0]]).getHexString(),r=t.createLinearGradient(0,0,0,419);return r.addColorStop(0,"#2a2238"),r.addColorStop(1,"#0d0a14"),t.fillStyle=r,t.fillRect(0,0,300,419),t.strokeStyle=a,t.lineWidth=6,t.strokeRect(8,8,284,403),t.fillStyle="#f2e6ff",t.textAlign="center",t.font="bold 26px serif",t.fillText(i.nome,150,52),i.atk!=null?(t.font="17px serif",t.fillStyle=a,t.fillText(i.categoria+" \xB7 "+i.tipo.join("/")+" \xB7 "+"\u25C9".repeat(i.occhi||0),150,82),t.save(),t.translate(150,190),t.strokeStyle=a,t.lineWidth=4,t.beginPath(),t.ellipse(0,0,80,40,0,0,7),t.stroke(),t.fillStyle="#8a0f18",t.beginPath(),t.arc(0,0,22,0,7),t.fill(),t.fillStyle="#000",t.beginPath(),t.ellipse(0,0,5,18,0,0,7),t.fill(),t.restore(),t.fillStyle="#ddd",t.font="14px serif",tf(t,i.effetto||"",150,268,260,18),t.fillStyle="#f2e6ff",t.font="bold 22px serif",t.fillText("ASS "+i.atk+"  \xB7  GUA "+i.def,150,396),t.font="italic 12px serif",t.fillStyle="#9a8fb0",t.fillText("illustrazione in arrivo",150,120),e):(t.font="18px serif",t.fillStyle=a,t.fillText("FORMULA \xB7 "+Sa(i).toUpperCase()+" \xB7 "+i.tipo[0],150,82),t.beginPath(),t.arc(150,190,70,0,7),t.strokeStyle=a,t.lineWidth=4,t.stroke(),t.font="70px serif",t.fillText(Sa(i)==="Onda"?"\u224B":Sa(i)==="Velo"?"\u25CC":"\u27B6",150,214),t.fillStyle="#ddd",t.font="15px serif",tf(t,i.effetto,150,296,260,19),e)}function tf(i,e,t,a,r,s){let o="";for(const n of e.split(" ")){const l=o+n+" ";i.measureText(l).width>r?(i.fillText(o,t,a),o=n+" ",a+=s):o=l}i.fillText(o,t,a)}function Qs(i){const e=ba[i.nome]||sa[i.nome];if(e&&Li["c_"+e])return Li["c_"+e];if(!Li["g_"+i.nome]){const t=new ii(wx(i));t.colorSpace=Ct,Li["g_"+i.nome]=t}return Li["g_"+i.nome]}const bx=`uniform sampler2D dmap; uniform float depthAmt, time, phase, breath, guard, lunge; varying vec2 vUv; varying float vD;
void main(){ vUv=uv; vec3 p=position; float d=texture2D(dmap,uv).r; vD=d;
  p.z += (d-.25)*depthAmt;                                   // volume from the depth map
  float anchor = smoothstep(0.0, 0.85, uv.y);                // feet stay anchored at uv.y = 0
  float chest = sin(clamp(uv.y, 0.0, 1.0) * 3.14159);        // torso breathing mask
  float b = sin(time * 1.9 + phase) * breath;
  p.y *= 1.0 + b * .018 * anchor;                            // subtle vertical rise on inhale
  p.x *= 1.0 + b * .015 * chest;                             // organic chest expansion
  p.z += b * .032 * chest * (0.4 + 0.6 * d);                 // subtle forward chest swell
  float swayMask = smoothstep(0.28, 1.0, uv.y);              // gentle upper-body sway (y > 0.35)
  p.x += (sin(time * 1.15 + phase) * .026 + sin(time * 2.3 + phase * 1.7) * .007) * swayMask;
  p.z += cos(time * 0.95 + phase) * .016 * swayMask;
  p.y *= 1.0 - guard * .12;                                  // crouch in Guardia
  p.x += lunge * uv.y * uv.y * .16;                          // predators lean forward (posa protesa)
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,Ex=`uniform sampler2D map; uniform float dissolve, flash, guard, time, alpha, flip; uniform vec3 tcol; uniform vec2 px; varying vec2 vUv; varying float vD;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float lum(vec3 c){return dot(c,vec3(.299,.587,.114));}
void main(){
  vec4 c = texture2D(map, vUv);
  float a = smoothstep(0.16, 0.56, c.a);                     // clean feathered alpha cutout
  if (a < 0.01) discard;

  // De-fringing semi-transparent cutout edge pixels toward dark arena tones
  float fringe = 1.0 - smoothstep(0.20, 0.78, c.a);
  vec3 baseCol = mix(c.rgb, mix(vec3(lum(c.rgb)), vec3(0.055, 0.045, 0.075), 0.74), fringe * 0.88);

  // Soft pseudo-normal from 4-tap local luminance gradient (micro-relief bump)
  vec2 st = px * 2.4;
  float lL = lum(texture2D(map, vUv - vec2(st.x, 0.0)).rgb);
  float lR = lum(texture2D(map, vUv + vec2(st.x, 0.0)).rgb);
  float lD = lum(texture2D(map, vUv - vec2(0.0, st.y)).rgb);
  float lU = lum(texture2D(map, vUv + vec2(0.0, st.y)).rgb);
  vec3 N = normalize(vec3((lL - lR) * 2.1 * flip, (lD - lU) * 2.1, 0.74));

  // Arena directional lights: warm amber-gold torch (right/top) + cool slate-blue fill (left)
  vec3 Lwarm = normalize(vec3(0.62, 0.58, 0.52));
  vec3 Lcool = normalize(vec3(-0.68, 0.36, 0.63));
  float nWarm = max(dot(N, Lwarm), 0.0);
  float nCool = max(dot(N, Lcool), 0.0);

  // Sculpted lighting + depth shading + dark-gothic atmospheric cohesion
  vec3 arenaLight = vec3(0.44, 0.41, 0.48)
                  + vec3(0.74, 0.57, 0.39) * nWarm
                  + vec3(0.22, 0.29, 0.44) * nCool;
  vec3 col = baseCol * arenaLight * (0.80 + 0.34 * vD);

  // Subtle internal relief specular & fresnel (strictly inside solid interior, never on alpha edge)
  float inner = smoothstep(0.76, 0.96, c.a);
  vec3 H = normalize(Lwarm + vec3(0.0, 0.0, 1.0));
  float spec = pow(max(dot(N, H), 0.0), 14.0) * inner * (0.35 + 0.65 * vD);
  float reliefFres = pow(1.0 - max(N.z, 0.0), 2.2) * inner * smoothstep(0.25, 0.80, vD);
  col += vec3(1.0, 0.82, 0.56) * spec * 0.22 + vec3(0.86, 0.68, 0.48) * reliefFres * 0.14;

  // Grounding contact AO at the feet + very soft base bounce from the card below
  float footAO = mix(0.40, 1.0, smoothstep(0.0, 0.25, vUv.y));
  col *= footAO;
  col += tcol * 0.08 * (1.0 - smoothstep(0.0, 0.26, vUv.y)) * inner;
  float footBlend = mix(0.72, 1.0, smoothstep(0.0, 0.05, vUv.y));

  // Guard defensive tint
  col = mix(col, col * vec3(0.74, 0.89, 1.24), guard * 0.5);

  // Summon / destroy dissolve effect
  float v = (1.0 - vUv.y) * 0.55 + n(vUv * vec2(14.0, 18.0)) * 0.45;
  float e = dissolve * 1.08;
  if (dissolve > 0.0) {
    if (v < e && dissolve >= 0.999) discard;
    float edge = smoothstep(0.07, 0.0, abs(v - e));
    if (v < e - 0.02) discard;
    col += tcol * edge * 3.0 + vec3(edge);
  }
  float scan = dissolve > 0.0 ? 0.85 + 0.15 * step(0.5, fract(vUv.y * 90.0 - time * 4.0)) : 1.0;
  col = mix(col, vec3(1.0), flash) * scan;
  gl_FragColor = vec4(col, a * footBlend * alpha);
  #include <colorspace_fragment>
}`;function Tx(i){const e=i.atk||0,t=i.def||0;return t>=e*1.3?"low":e>=t*1.3?"tall":"mid"}let eo,to;function Ax(){if(eo)return eo;const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d"),t=e.createRadialGradient(64,64,6,64,64,62);return t.addColorStop(0,"rgba(4,2,8,0.92)"),t.addColorStop(.38,"rgba(6,4,12,0.68)"),t.addColorStop(.72,"rgba(6,4,12,0.22)"),t.addColorStop(1,"rgba(6,4,12,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),eo=new ii(i),eo.colorSpace=Ct,eo}function Cx(){if(to)return to;const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d"),t=e.createRadialGradient(64,64,4,64,64,62);return t.addColorStop(0,"rgba(255,255,255,0.85)"),t.addColorStop(.42,"rgba(255,255,255,0.34)"),t.addColorStop(.76,"rgba(255,255,255,0.08)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),to=new ii(i),to.colorSpace=Ct,to}const us=new Set;function Rx(i){const e="p_"+i.nome;if(Li[e])return Li[e];const t=256,a=320,r=document.createElement("canvas");r.width=t,r.height=a;const s=r.getContext("2d"),o="#"+new Le(mt[i.tipo[0]]).getHexString();let n=0;for(const U of i.nome)n=n*31+U.charCodeAt(0)&65535;const l=()=>(n=n*16807%2147483647)/2147483647,c=t/2,h=a-14,u=a*(.68+l()*.16),d=t*(.42+l()*.16),f=3+Math.floor(l()*3),g=s.createLinearGradient(0,h-u,0,h);g.addColorStop(0,o),g.addColorStop(.55,"#181422"),g.addColorStop(1,"#09070e"),s.fillStyle=g,s.beginPath(),s.moveTo(c,h-u),s.bezierCurveTo(c+d*.45,h-u*.95,c+d*.5,h-u*.55,c+d*.5,h-u*.3);for(let U=0;U<=f;U++)s.lineTo(c+d*.5-d/f*U,h-(U%2?18:0));s.lineTo(c-d*.5,h-u*.3),s.bezierCurveTo(c-d*.5,h-u*.55,c-d*.45,h-u*.95,c,h-u),s.fill(),s.strokeStyle=o,s.globalAlpha=.55,s.lineWidth=3,s.stroke(),s.globalAlpha=1,s.fillStyle="#050407",s.beginPath(),s.ellipse(c,h-u*.72,d*.22,u*.12,0,0,7),s.fill(),s.shadowColor=o,s.shadowBlur=14,s.fillStyle=o;const _=h-u*.73,m=i.occhi>=4?3:2;for(let U=0;U<m;U++){const A=c+(U-(m-1)/2)*d*.13;s.beginPath(),s.ellipse(A,_+(U===1&&m===3?-8:0),5,3,0,0,7),s.fill()}s.shadowBlur=0,s.globalAlpha=.35,s.strokeStyle=o,s.lineWidth=2;for(let U=0;U<4;U++){s.beginPath();const A=h-u*(.15+l()*.35);s.moveTo(c-d*.3,A),s.lineTo(c+d*.3,A+(l()-.5)*20),s.stroke()}s.globalAlpha=1;const p=document.createElement("canvas");p.width=p.height=4;const y=p.getContext("2d");y.fillStyle="#555",y.fillRect(0,0,4,4);const S=new ii(r);S.colorSpace=Ct;const M=new ii(p);return M.colorSpace=Vi,Li[e]={t:S,d:M,w:t,h:a}}class Zc{constructor(e,t){let a=ba[e.nome];$c[a]||(a=sa[e.nome]);let r=$c[a],s=Li["m_"+a],o=Li["d_"+a]||Mx;if(!r||!s){const h=Rx(e);r={w:h.w,h:h.h},s=h.t,o=h.d}this.baseCol=mt[e.tipo&&e.tipo[0]||"VUOTO"]||12103880,this.stance=Tx(e),this.sx=1,this.sy=1,this.lean=0,this.stance==="low"?(this.h=Math.min(1.95,2.05*r.h/r.w),this.sx=1.1):this.stance==="tall"?(this.h=Math.min(2.9,3.05*r.h/r.w),this.sy=1.04,this.lean=t==="opp"?-1:1):this.h=Math.min(2.5,2.6*r.h/r.w),this.w=this.h*r.w/r.h;const n=this.stance==="low"?2.05:1.8;this.w>n&&(this.w=n,this.h=this.w*r.h/r.w);const l=new Ke(this.w,this.h,40,40);l.translate(0,this.h/2,0);const c=s.image||{};this.u={map:{value:s},dmap:{value:o},depthAmt:{value:this.h*.35},time:{value:0},phase:{value:Math.random()*6},breath:{value:1},lunge:{value:this.lean},alpha:{value:1},guard:{value:0},dissolve:{value:0},flash:{value:0},flip:{value:t==="opp"?-1:1},px:{value:new he(1/(c.width||512),1/(c.height||512))},tcol:{value:new Le(mt[e.tipo[0]])}},this.mat=new Bt({uniforms:this.u,vertexShader:bx,fragmentShader:Ex,transparent:!0,depthWrite:!1,side:_t}),this.mesh=new ee(l,this.mat),this.root=new ya,this.root.add(this.mesh),t==="opp"&&(this.mesh.scale.x=-1),this.shadow=new ee(new Ke(1.75,1.15),new ke({map:Ax(),transparent:!0,opacity:.88,depthWrite:!1})),this.shadow.rotation.x=-Math.PI/2,this.shadow.position.set(-.08,.018,-.06),this.shadow.scale.set(Math.min(1.45,Math.max(.85,this.w/1.35)),.82,1),this.root.add(this.shadow),this.glow=new ee(new Ke(1.65,1.35),new ke({map:Cx(),color:mt[e.tipo[0]],transparent:!0,opacity:.18,blending:Be,depthWrite:!1})),this.glow.rotation.x=-Math.PI/2,this.glow.position.y=.024,this.root.add(this.glow),this.eqAura=new ee(new Pa(.58,.82,40),new ke({color:15777888,transparent:!0,opacity:0,blending:Be,depthWrite:!1,side:_t})),this.eqAura.rotation.x=-Math.PI/2,this.eqAura.position.y=.045,this.root.add(this.eqAura),this.eqAuraOn=!1,st.add(this.root),this.scale=1,this.offset=new I,this.stage=new I,this.base=new I,this.alphaT=1,us.add(this)}tick(e){this.u.time.value=e,this.u.flash.value*=.9,this.u.alpha.value+=(this.alphaT-this.u.alpha.value)*.2;const t=this.u.alpha.value*(1-this.u.dissolve.value);this.shadow.material.opacity=.88*t,this.glow.material.opacity=(this.eqAuraOn?.42:.18)*t,this.eqAuraOn&&(this.eqAura.rotation.z=e*1.4,this.eqAura.material.opacity=(.58+.24*Math.sin(e*4))*t),this.root.position.copy(this.base).add(this.offset).add(this.stage),this.root.position.z+=.3,this.mesh.quaternion.copy(Wt.quaternion),this.mesh.scale.y=this.scale*this.sy,this.mesh.scale.x=(this.mesh.scale.x<0?-1:1)*this.scale*this.sx,this.mesh.renderOrder=10+Math.round((this.root.position.z+5)*2)}chest(){return this.root.position.clone().add(new I(0,this.h*.5*this.scale,0))}setEquipAura(e){if(!e){this.eqAuraOn=!1,this.eqAura.material.opacity=0,this.glow.material.color.set(this.baseCol),this.glow.material.opacity=.18;return}this.eqAuraOn=!0,this.eqAura.material.color.set(e),this.eqAura.material.opacity=.8,this.glow.material.color.set(e),this.glow.material.opacity=.42}dispose(){us.delete(this),st.remove(this.root),this.mat.dispose(),this.mesh.geometry.dispose(),this.shadow.geometry.dispose(),this.shadow.material.dispose(),this.glow.geometry.dispose(),this.glow.material.dispose(),this.eqAura.geometry.dispose(),this.eqAura.material.dispose()}}function oa(i,e,t=!1,a=!1,r=!1){const s=r?.68:cs,o=r?.95:hs,n=new ee(new Ke(s,o),new ai({map:t?Li.c_retro:Qs(i),roughness:.7,emissive:16777215,emissiveIntensity:0,emissiveMap:t?Li.c_retro:Qs(i)}));return n.rotation.x=-Math.PI/2,a&&(n.rotation.z=Math.PI/2),n.position.copy(e),n.position.y=.012,st.add(n),n}const Px={FUOCO:["BESTIA"],BESTIA:["TERRA"],TERRA:["ELETTRO"],ELETTRO:["ACQUA"],ACQUA:["FUOCO"],VENTO:["TERRA"],LUCE:["BUIO"],BUIO:["LUCE"]},Ix={4:2900,5:3200,6:3900};let x;const af={nome:"Insidia coperta",categoria:"INSIDIA",tipo:["VUOTO"],effetto:"Carta coperta dell'avversario in una Zona Occulta. Si attiva dal suo turno successivo."},Lx=["PESCA","RISVEGLIO","SCRITTURA","SCONTRO","SCRITTURA 2","SONNO"];function Jc(){if(mf=0,x)for(const i of["me","opp"])x.field[i].forEach(e=>e&&io(e,!0)),x.occ[i].forEach(e=>e&&st.remove(e.mesh)),x.trap[i].forEach(e=>e&&st.remove(e.mesh));if(x={turn:1,active:"me",phase:"SCRITTURA",presagi:{me:[],opp:[]},an:{me:6e3,opp:6e3},field:{me:Array(5).fill(null),opp:Array(5).fill(null)},occ:{me:Array(5).fill(null),opp:Array(5).fill(null)},hand:["Myrmorax","Vornakil","Lancia di Brina","Nube di Spore","Onda d'Eclisse"].map(i=>yt[i]),deck:["Abyssarc","Raggio dell'Alba","Corazzon","Serakoth","Lancia di Brina"].map(i=>yt[i]),oppHand:["Lacrimora","Myrmorax","Corazzon","Myrmorax","Serakoth"].map(i=>yt[i]),oppDeck:["Myrmorax","Vornakil","Corazzon"].map(i=>yt[i]),cr:{me:["ACQUA","ACQUA","BESTIA","BUIO","BUIO"],opp:["BUIO","BUIO","ACQUA"]},trap:{me:[],opp:[]},oss:{me:[],opp:[]},oblio:{me:[],opp:[]},summoned:!1,busy:!1,sel:null,over:!1},ci){let i=null;try{i=JSON.parse(localStorage.getItem("nekrovahl_duel_cfg")||"null")}catch{}const e=Mn[Yt.get("sfida")]||Mn.sevrin,[t,a]=Sn||ef(i);Sn=null,x.deck=t.deck,x.hand=x.deck.splice(0,5),x.oppDeck=a.deck,x.oppHand=x.oppDeck.splice(0,5),x.abiss={me:t.abiss,opp:a.abiss},x.terr={me:null,opp:null},x.cr={me:[],opp:[]},i&&i.lp&&(x.an.opp=i.lp),Rn.me=x.an.me,Rn.opp=x.an.opp,Zi.me=x.an.me,Zi.opp=x.an.opp,Zi._tme=void 0,Zi._topp=void 0;const r=document.querySelector("#plate-opp .who");r&&(r.textContent=i&&i.nome||e.nome);const s=Yt.get("leader")||i&&i.leader;if(s&&yt[s]){const o=yt[s];x.leader=o.nome,Ui("opp",2,o,"A"),r&&(Yt.get("sfida")==="selvatico"||Yt.get("sfida")==="lapide")&&(r.textContent=o.nome.split(",")[0].toUpperCase())}else if(Yt.get("sfida")==="selvatico"||Yt.get("sfida")==="lapide"){const o=yt.Brezzolo;x.leader=o.nome,x.an.opp=Yt.get("sfida")==="lapide"?4500:3e3,Rn.opp=x.an.opp,Zi.opp=x.an.opp,Zi._topp=void 0,Ui("opp",2,o,"A"),r&&(r.textContent=o.nome.split(",")[0].toUpperCase())}m2(),Yt.get("tutorial")==="1"&&!document.getElementById("tut-bar")&&g2(),ye("banner").classList.add("hidden"),ze(),Mh("me"),Nt("Turno 1: Richiamo gratis (1-4 Occhi) \xB7 niente attacchi");return}Ui("me",2,yt["Veskara, Tessitrice di Brina"],"A");for(const i of[1,3]){const e=oa(af,Ii("opp",i),!0,!1,!0);e.rotation.z=Math.PI,x.trap.opp[i]={card:af,mesh:e}}Ui("opp",1,yt.Corazzon,"D"),Ui("opp",2,yt.Abyssarc,"A"),Ui("opp",3,yt.Serakoth,"D"),ye("banner").classList.add("hidden"),ze(),Mh("me"),Nt("Turno 1: Richiamo (1-4 Occhi gratis) e Formula \xB7 non si attacca")}function Ui(i,e,t,a){const r={card:t,side:i,idx:e,pos:a,atkMod:0,atkTemp:0,frozen:!1,poison:0,attacked:!1,posChanged:!1,formula:null,relics:[],born:x.turn,kills:0};return r.cardMesh=oa(t,Kt(i,e),!1,a==="D"),i==="opp"&&(r.cardMesh.rotation.z+=Math.PI),r.fig=new Zc(t,i),r.fig.base.copy(Kt(i,e)),r.fig.u.guard.value=a==="D"?1:0,x.field[i][e]=r,r}function io(i,e){x.field[i.side][i.idx]=null,st.remove(i.cardMesh),i.fig.dispose(),i.relics&&[...i.relics].forEach(t=>Mf(i,t)),i.base&&!e&&Ji(i.side,i.base),i.formula&&(st.remove(i.formula.mesh),st.remove(i.formula.link),x.occ[i.side][i.formula.slot]=null,e||(x.oss[i.side].push(i.formula.card),wn(i.side,i.formula.card.tipo[0]))),e||(x.oss[i.side].push(i.card),wn(i.side,i.card.tipo[0]))}function wn(i,e){x.cr[i].length<5&&(x.cr[i].push(e),Sh())}function Kc(i,e,t,a){const r=[...x.cr[i]];for(let s=0;s<t;s++){const o=r.indexOf(e);if(o<0)return!1;r.splice(o,1)}for(let s=0;s<a;s++){if(!r.length)return!1;let o=r.findIndex(n=>n!==e);o<0&&(o=0),r.splice(o,1)}return x.cr[i]=r,Sh(),!0}function Qc(i,e,t,a){const r=[...x.cr[i]];for(let s=0;s<t;s++){const o=r.indexOf(e);if(o<0)return!1;r.splice(o,1)}return r.length>=a}function bn(i,e){const t=e.occhi||0;if(t<=4)return[{offer:[],cr:0,label:"Gratis"}];const a=[...new Set(e.tipo||[])].filter(n=>x.cr[i].filter(l=>l===n).length>=2),r=x.field[i].filter(Boolean),s=[],o=n=>n.card.nome.split(",")[0];if(t<=6)a.forEach(n=>s.push({offer:[],cr:2,type:n,label:`2 Cristalli ${n}`})),r.forEach(n=>s.push({offer:[n],cr:0,label:`Offri ${o(n)}`}));else if(t<=8){for(const n of a)r.forEach(l=>s.push({offer:[l],cr:2,type:n,label:`Offri ${o(l)} + 2 Cristalli ${n}`}));for(let n=0;n<r.length;n++)for(let l=n+1;l<r.length;l++)s.push({offer:[r[n],r[l]],cr:0,label:`Offri ${o(r[n])} + ${o(r[l])}`})}else for(let n=0;n<r.length&&s.length<6;n++)for(let l=n+1;l<r.length&&s.length<6;l++)for(let c=l+1;c<r.length&&s.length<6;c++)s.push({offer:[r[n],r[l],r[c]],cr:0,label:`3 Offerte: ${o(r[n])} + ${o(r[l])} + ${o(r[c])}`});return s}const rf=i=>i.offer.reduce((e,t)=>e+t.card.atk+1,0);function sf(i,e){const t=bn(i,e);return t.length?t.sort((a,r)=>rf(a)-rf(r))[0]:null}function Ux(i,e){return new Promise(t=>{const a=ye("pay");a.innerHTML=`<div class="ph">RICHIAMO</div><div class="pn">${i.nome.split(",")[0]}</div><div class="pc">${"\u25C9".repeat(i.occhi)} \xB7 scegli come pagare</div>`+e.map((r,s)=>`<button data-i="${s}">${r.label}</button>`).join("")+'<button class="no" data-i="-1">Annulla</button>',a.classList.remove("hidden"),a.onpointerdown=r=>{r.stopPropagation();const s=r.target.closest("button");s&&(a.classList.add("hidden"),t(+s.dataset.i<0?null:e[+s.dataset.i]))}})}function En(i){const e=i.occhi||0,t=i.tipo&&i.tipo[0]||"";return e<=4?"gratis":e<=6?"1 Offerta o 2 Cristalli "+t:e<=8?"2 Offerte o 1 Offerta + 2 Cristalli "+t:"3 Offerte (o Altare del Triplice Sacrificio)"}function Tn(i,e){const t=/Costo (\d)/.exec(i.effetto),a=t?+t[1]:1,r=(/Scuola ([A-Z/]+)/.exec(e.card.effetto)||[0,""])[1].split("/");return{type:i.tipo[0],n:a,extra:r.includes(i.tipo[0])?0:1}}function of(i,e){const t=i.effetto||"",a=[],r=[];for(const s of t.split(new RegExp("(?<=[.!])\\s+"))){const o=/^(Se [^:]{3,90}):\s*(.+?)\.?$/.exec(s.trim());if(!o)continue;const n=o[1];if(e==="D"?/Guardia/.test(n)&&!/in Assalto/.test(n):/Assalto/.test(n)&&!/in Guardia/.test(n)){let l=o[2].replace(/^l'attaccante resta Congelato/i,"Congela chi lo attacca").replace(/^il mostro attaccante resta Congelato/i,"Congela chi lo attacca");r.push(l.charAt(0).toUpperCase()+l.slice(1))}}return e==="A"?(a.push(`Assalto \xB7 ${i.atk} ATK`,"attacca"),/quando attacca|se attacca|ogni volta che attacca/i.test(t)&&!r.length&&r.push("ha un effetto quando attacca")):a.push(`Guardia \xB7 ${i.def} DEF`,"non attacca, regge con la DEF"),a.join(" \xB7 ")+(r.length?" \xB7 "+r.join(" \xB7 "):"")}function Dx(i,e){return new Promise(t=>{let a=ye("pospick");a||(a=document.createElement("div"),a.id="pospick",ye("hud").appendChild(a)),x.pendPos=e,oh(),a.innerHTML=`<div class="ph">${i.nome.split(",")[0]} \xB7 scegli la posizione</div><div class="pb"><button data-p="A"><b>\u2694 ASSALTO</b><span>${of(i,"A")}</span></button><button data-p="D"><b>\u26E8 GUARDIA</b><span>${of(i,"D")}</span></button></div><button class="px" data-p="X">Annulla</button>`,a.classList.remove("hidden"),Nt("Scegli Assalto o Guardia");const r=s=>{a.classList.add("hidden"),a.onpointerdown=null,x.pendPos=null,t(s)};a.onpointerdown=s=>{s.stopPropagation();const o=s.target.closest("[data-p]");if(!o)return;const n=o.dataset.p;r(n==="X"?null:n)}})}async function eh(i,e,t,a="A",r=sf(i,t)){if(!r||r.cr&&!Kc(i,r.type||t.tipo[0],r.cr,0))return null;for(const o of r.offer)fe(o.fig.chest(),"OFFERTA","small"),await Ni(o);if(x.field[i][e]&&(e=x.field[i].findIndex(o=>!o)),e<0)return null;const s=Ui(i,e,t,a);return s.offered=(r.offer||[]).length,so((i==="me"?"Evocato: ":"Avv evoca: ")+t.nome.split(",")[0]+" ("+(a==="A"?"Assalto":"Guardia")+")",i==="me"?"good":"warn"),await oo(s),!x.over&&(t.occhi||0)>=5&&(i==="me"?rh("Un'evocazione possente\u2026 vediamo se regge il mio gioco!","info"):rh("Ammira il vero cuore del mio mazzo: "+t.nome.split(",")[0]+"!","boss")),await An(s),x.over||await zn(s),s}async function th(i){const e=x.trap[i].findIndex(Boolean);if(e<0)return!1;const t=x.trap[i][e];x.trap[i][e]=null,de.flash(t.mesh.position.clone().setY(.3),4172031,2.2),de.shockwave(t.mesh.position,4172031,2.5,.6),fe(t.mesh.position.clone().setY(.4),"INSIDIA DISTRUTTA","small good");const a=t.mesh;return await ui(.5,r=>{a.material.opacity=1-r,a.material.transparent=!0,a.position.y=.012+r*.5,a.rotation.x=-Math.PI/2+r*.8}),st.remove(a),!0}async function An(i){const e=(i.card.effetto||"").split(".")[0];if(e.startsWith("Se Evocato:")){const a=x.field[Ft(i.side)].filter(Boolean).sort((n,l)=>it(l)-it(n)),r=a[0],s=x.field[i.side].filter(Boolean),o=/guadagni (\d+) Anima/.exec(e);if(o&&(x.an[i.side]+=Number(o[1]),fe(i.fig.chest(),"+"+o[1]),de.fx_heal(i.fig.chest())),e.includes("pesca 1 carta")&&Xa(i.side).length&&(ti(i.side).push(Xa(i.side).shift()),fe(i.fig.chest(),"+1 CARTA")),e.includes("Brucia 1 mostro")&&r&&(r.burn=Math.max(r.burn||0,2),Pt(r,"BRUCIATO","bn")),e.includes("questo mostro guadagna 300 Assalto")&&(i.atkTemp=(i.atkTemp||0)+300),e.includes("tutti i tuoi mostri FUOCO"))for(const n of s)n.card.tipo.includes("FUOCO")&&(n.atkTemp=(n.atkTemp||0)+300);if(e.includes("tutti i mostri avversari perdono 300 Assalto"))for(const n of a)n.atkTemp=(n.atkTemp||0)-300;if(e.includes("dona Scudo")){const n=e.includes("questo mostro")?i:s.filter(l=>!l.shield).sort((l,c)=>it(c)-it(l))[0];n&&(n.shield=!0,Pt(n,"SCUDO","sh"))}if(e.includes("Congela")){const n=e.includes("tutti")?a.filter(l=>it(l)<=1800):a.filter(l=>!e.includes("in Guardia")||l.pos==="D").slice(0,1);for(const l of n)l.frozen=!0,l.keepFrozen=!0,Pt(l,"CONGELATO","fz")}if(e.includes("distruggi 1 mostro avversario con 1500")){const n=a.find(l=>it(l)<=1500);n&&await Ni(n)}}const t=/^Se Evocato: [^.]*?infliggi (\d+) danni all'Anima avversaria/.exec(i.card.effetto||"");if(t){const a=Ft(i.side);if(x.an[a]-=+t[1],de.fx_damage(i.fig.chest(),16732192),fe(i.fig.chest(),"-"+t[1]),ze(),zi())return}if(/^Se Evocato: [^.]*?distruggi 1 Arcano o Insidia avversaria/.test(i.card.effetto)&&(await th(Ft(i.side))||fe(i.fig.chest(),"NESSUN BERSAGLIO","small"),await kt(.25)),/Se Evocato: metti 1 mostro avversario in Guardia/.test(i.card.effetto)){const a=x.field[Ft(i.side)].filter(r=>r&&r.pos==="A").sort((r,s)=>it(s)-it(r))[0];a&&(a.pos="D",a.frozen=!0,await ui(.3,r=>{a.fig.u.guard.value=r,a.cardMesh.rotation.z=(a.side==="opp"?Math.PI:0)+r*Math.PI/2}),de.flash(a.fig.chest(),9429247,2),fe(a.fig.chest(),"GUARDIA \xB7 CONGELATO","small"),Pt(a,"\u2744 CONGELATO","fz"))}ze()}const it=i=>Math.max(0,i.card.atk+i.atkMod+(i.atkTemp||0)+Kx(i)),Ea=i=>Math.max(0,i.card.def+(i.defTemp||0)+Qx(i));function Ox(i){const e=/\+(\d+) Assalto/.exec(i.effetto);return e?+e[1]:0}function Nx(i){var e;return((e=(i&&i.relics||[]).find(t=>t.card.categoria==="EQUIPAGGIAMENTO"))==null?void 0:e.card)||null}function Wa(i,e){return(i&&i.relics||[]).some(t=>typeof e=="string"?t.card.slug===e:e.test(t.card.effetto||""))}function ao(i){const e=i.formula&&i.formula.card,t=Nx(i),a=e?e.tipo:t&&t.tipo&&t.tipo.length?t.tipo:i.card.tipo;let r=it(i),s=!1,o=null;return e?(r=Math.min(r+Ox(e),Ix[i.card.occhi]||99999),o=Sa(e),s=/perforant/.test(e.effetto)):/danni perforanti/i.test(i.card.effetto||"")&&(s="guardia"),{atk:r,types:a,pierce:s,shape:o,formula:e,equip:t,vfx:Xd(i.card,e,t)}}function nf(i,e){return i.some(t=>(Px[t]||[]).some(a=>e.card.tipo.includes(a)))?200:0}function ro(i,e,t,a=!0){const r=t.atk+nf(t.types,e),s={a:r,d:0,destroyDef:!1,destroyAtt:!1,dmgDefOwner:0,dmgAttOwner:0,bonus:r-t.atk};if(t.shape==="Velo")return{...s,veil:!0};if(e.pos==="A"){const o=it(e);s.d=o,r>o?(s.destroyDef=!0,s.dmgDefOwner=r-o):r<o?(s.destroyAtt=a,s.dmgAttOwner=a?o-r:0):(s.destroyDef=!0,s.destroyAtt=a)}else{const o=Ea(e);s.d=o,r>o?(s.destroyDef=!0,t.pierce&&(s.dmgDefOwner=r-o)):r<o&&(s.dmgAttOwner=a?o-r:0)}return e.protect&&(s.destroyDef=!1),i.protect&&(s.destroyAtt=!1),s.destroyDef&&e.shield&&(s.destroyDef=!1,s.shieldAbsorbDef=!0),s.destroyAtt&&i.shield&&(s.destroyAtt=!1,s.shieldAbsorbAtt=!0),s}window.__battleTest={battle:ro,attackProfile:ao,cycleBonus:nf,runDemo:i=>_f(i),getDemos:()=>vf};const Ft=i=>i==="me"?"opp":"me";function Nt(i){ye("hint").textContent=i}function Cn(i){const e=i.clone().project(Wt);return[(e.x*.5+.5)*window.innerWidth,(-e.y*.5+.5)*window.innerHeight]}const Mr=[];let ih=!1;const Ta=[];function so(i,e=""){if(!i)return;const t=typeof x<"u"&&x&&x.turn?x.turn:1;if(Ta.length&&Ta[0].text===i&&Ta[0].turn===t)return;Ta.unshift({turn:t,text:i,cls:e}),Ta.length>20&&(Ta.length=20);const a=ye("log-list");a&&(a.innerHTML=Ta.map(r=>`<div class="log-row ${r.cls}"><small>T${r.turn}</small>${r.text}</div>`).join(""))}function lf(i,e){so(i,e||""),ye("feed")&&(Mr.length&&Mr[Mr.length-1].text===i||(Mr.push({text:i,cls:e}),ih||zx()))}async function zx(){ih=!0;const i=ye("feed");for(;Mr.length;){const e=Mr.shift(),t=document.createElement("div");for(t.className="fe "+(e.cls||""),t.textContent=e.text,i.appendChild(t),t.offsetWidth,t.classList.add("in");i.children.length>3;)i.firstChild.remove();setTimeout(()=>{t.classList.add("out"),setTimeout(()=>t.remove(),400)},3400),await new Promise(a=>setTimeout(a,Mr.length>2?350:700))}ih=!1}let cf=0;function fe(i,e,t=""){if(t.includes("small")){lf(e,t);return}let[a,r]=Cn(i);r-=cf++%3*26,setTimeout(()=>cf--,1200);const s=document.createElement("div");s.className="dmg "+t,s.textContent=e,s.style.left=a+"px",s.style.top=r+"px",ye("floaters").appendChild(s),setTimeout(()=>s.remove(),1500)}function Sr(i){return"#"+new Le(i).getHexString()}function Bx(i,e){const t=ye("title");t.style.setProperty("--c",Sr(mt[i.tipo[0]])),t.innerHTML=`<div class="k">${i.categoria==="MAGO"?"MAGO":"RICHIAMO"} \xB7 ${i.rarita||""} \xB7 ${i.tipo.join("/")}</div><div class="n">${i.nome.split(",")[0].toUpperCase()}</div>
   <div class="s">${"\u25C9".repeat(i.occhi)} &nbsp;<span class="a">ASSALTO ${i.atk}</span><span class="g">GUARDIA ${i.def}</span></div>`,t.classList.remove("hidden"),t.style.animation="none",t.offsetWidth,t.style.animation=""}function kx(){const i=x.sel;i&&i.kind==="hand"&&x.hand[i.i]?Ht(x.hand[i.i]):i&&i.kind==="unit"&&i.u?Ht(i.u.card,i.u):Ht(null)}function Ht(i,e,t){const a=ye("info");if(clearTimeout(a._t),!i){a.classList.add("hidden");return}t&&(a._t=setTimeout(kx,3500));const r=i.atk!=null;let s="";if(r){const c=e?it(e):i.atk,h=e?Ea(e):i.def;s=`<div class="st"><span class="a">ASSALTO ${c}</span> \xB7 <span class="g">GUARDIA ${h}</span>${e&&e.poison?" \xB7 \u2620 Veleno "+e.poison:""}</div>`}let o="";r&&(o=`<div class="fx">${e?"":"RICHIAMO: "+En(i)}${e&&e.formula?"FORMULA CARICATA: "+e.formula.card.nome+" \xB7 cariche "+e.formula.charges:""}${e&&e.frozen?" \xB7 CONGELATO":""}</div>`);const n=e&&e.relics&&e.relics.length?'<div class="fxl" style="color:#ffd878">'+e.relics.map(c=>"\u2726 "+c.card.nome+": "+c.card.effetto).join("<br>")+"</div>":"",l=i.effetto||(i.categoria==="MAGO"?"<i>Mago \xB7 Nessun effetto innato: il potere nasce dall'Equipaggiamento.</i>":i.lore||"");a.innerHTML=`<h3>${i.nome}</h3><div class="meta">${i.categoria} \xB7 ${(i.tipo||[]).join("/")}${i.occhi?" \xB7 "+i.occhi+" OCCHI":""}</div>${s}<div>${l}</div>${n}${o}`,a.classList.remove("hidden")}function hf(){const i=ye("hand");i.innerHTML="";const e=x.hand.length,t=Math.min(window.innerWidth*.092,86);x.hand.forEach((a,r)=>{const s=document.createElement("div");s.className="card";const o=ba[a.nome]||sa[a.nome];o?s.style.backgroundImage=`url(${vr}assets/carte/${o}.webp)`:(s.classList.add("gen"),s.innerHTML=a.atk!=null?`<div class="nm">${a.nome.split(",")[0]}</div><div class="sym" style="color:${Sr(mt[a.tipo[0]])}">\u25C9</div><div class="ty">${"\u25C9".repeat(a.occhi||0)} ${a.tipo[0]}<br>${a.atk} / ${a.def}</div>`:`<div class="nm">${a.nome}</div><div class="sym">${Sa(a)==="Onda"?"\u224B":Sa(a)==="Velo"?"\u25CC":"\u27B6"}</div><div class="ty">FORMULA \xB7 ${Sa(a).toUpperCase()}<br>${a.tipo[0]}</div>`,s.style.borderColor=Sr(mt[a.tipo[0]]));const n=r-(e-1)/2,l=x.sel&&x.sel.kind==="hand"&&x.sel.i===r;if(s.style.left=n*t*(ci?.8:.9)-t/2+(ci?22:0)+"px",s.style.transform=l?"translateY(-54%) scale(1.38)":`rotate(${n*4}deg) translateY(${Math.abs(n)*3}px)`,s.style.zIndex=l?60:10+r,l&&s.classList.add("sel"),ci&&x.active==="me"&&!x.busy){const c=ja(a);c&&(s.classList.add("off"),s.title=c)}s.addEventListener("pointerdown",c=>{c.stopPropagation(),mh(r)}),i.appendChild(s)})}const Zi={me:6e3,opp:6e3},Rn={me:6e3,opp:6e3};let ah=null;function rh(i,e="info"){if(!i)return;let t=document.getElementById("opp-react");t||(t=document.createElement("div"),t.id="opp-react",(document.getElementById("ui")||document.body).appendChild(t));const a=document.querySelector("#plate-opp .who"),r=a?a.textContent:"SFIDANTE";t.className="opp-react "+e,t.innerHTML="<b>"+r+"</b><span>\xAB"+i+"\xBB</span>",t.offsetWidth,t.classList.add("show"),ah&&clearTimeout(ah),ah=setTimeout(()=>t.classList.remove("show"),2700)}function Fx(){de.shake=Math.max(de.shake||0,.92);const i=document.getElementById("ui")||document.body;i.classList.remove("arena-shake"),i.offsetWidth,i.classList.add("arena-shake"),setTimeout(()=>i.classList.remove("arena-shake"),320)}function Hx(i,e){if(Zi["_t"+i]===e)return;const t=Zi[i];Zi["_t"+i]=e;const a=ye("plate-"+i),r=e<t,s=Math.max(1e3,Rn[i]||6e3),o=Math.min(100,Math.max(0,e/s*100));if(ye("bar-"+i).style.width=o+"%",setTimeout(()=>ye("chip-"+i).style.width=o+"%",450),r){const c=t-e,h=c>=1e3;a.classList.remove("hit"),a.offsetWidth,a.classList.add("hit");const u=document.createElement("div");u.className="lpd"+(h?" heavy":""),u.textContent="-"+c,a.appendChild(u),setTimeout(()=>u.remove(),1450),h&&Fx(),i==="opp"&&x&&!x.over&&e>0&&e<=s*.35&&!x.oppLowReacted&&(x.oppLowReacted=!0,rh("Non \xE8 ancora finita\u2026 il mio mazzo arde ancora!","warn"))}else if(e>t){a.classList.remove("heal"),a.offsetWidth,a.classList.add("heal");const c=document.createElement("div");c.className="lph",c.textContent="+"+(e-t),a.appendChild(c),setTimeout(()=>c.remove(),1400)}const n=performance.now(),l=()=>{const c=Math.min(1,(performance.now()-n)/800);Zi[i]=Math.round(t+(e-t)*(1-Math.pow(1-c,3))),ye("an-"+i).textContent=Zi[i],c<1&&requestAnimationFrame(l)};l()}function ze(){for(const n of["me","opp"])Hx(n,Math.max(0,x.an[n]));If(),Sh();const i=!u2()&&x.active==="me"&&!x.busy&&!x.over;ye("btn-end").classList.toggle("ready",i),ye("btn-end").innerHTML=x.active==="me"?"FINE<br>TURNO":"<small>TURNO</small><br>AVVERSARIO",ye("deck-me").textContent=x.deck.length,ye("oss-me").textContent=x.oss.me.length,ye("deck-opp").textContent=x.oppDeck.length,ye("hand-opp").textContent=x.oppHand.length,ye("turn").textContent="TURNO "+x.turn,ye("btn-end").disabled=x.busy||x.active!=="me"||x.over,hf(),oh();const e=x.sel&&x.sel.kind==="unit"?x.sel.u:null;ye("btn-direct").classList.toggle("hidden",!(e&&e.pos==="A"&&!e.attacked&&!e.frozen&&x.phase!=="SCRITTURA 2"&&x.turn>1&&x.field.opp.every(n=>!n)&&!x.busy)),ye("btn-pos").classList.toggle("hidden",!(e&&(!e.posChanged||ci&&/cambiare la posizione di questo mostro anche dopo/.test(e.card.effetto||"")&&!e.aliante)&&!e.formula&&!e.frozen&&!e.locked&&!x.busy&&x.active==="me"));const t=ye("btn-mut");t&&t.classList.toggle("hidden",!(ci&&e&&fs(e)&&!x.busy&&x.active==="me"));const a=x.sel&&x.sel.kind==="hand"?x.hand[x.sel.i]:null,r=ye("btn-play");if(r){const n=!!(a&&Bn.includes(a.categoria)&&!x.busy&&x.active==="me"&&!x.over);if(r.classList.toggle("hidden",!n),n){const l=ja(a);r.classList.toggle("off",!!l),r.textContent="GIOCA "+a.nome.split(",")[0].toUpperCase()}}const s=ye("btn-set");if(s){const n=!!(a&&a.categoria==="ARCANO"&&a.sottotipo==="LAMPO"&&_i("me")>=0&&!x.busy&&x.active==="me"&&!x.over);s.classList.toggle("hidden",!n)}const o=ye("btn-abil");if(o){const n=!!(ci&&e&&/1 volta per turno: fai tornare in mano 1 mostro avversario/.test(e.card.effetto||"")&&!e.velUsed&&x.field.opp.some(Boolean)&&x.phase!=="SCONTRO"&&!x.busy&&x.active==="me"&&!x.over),l=!!(e&&Wa(e,"bastone_ossa_vive")&&!e.abilUsed&&x.field.opp.some(h=>h&&h.pos==="D")&&!x.busy&&x.active==="me"&&!x.over),c=n||l;o.classList.toggle("hidden",!c),l?o.textContent="DISTRUGGI GUARDIA (1/T)":n&&(o.textContent="RIMBALZA (1/T)")}(x.busy||x.active!=="me"||!e)&&x.pend&&(x.pend=null,ye("atkc").classList.add("hidden"))}const ut={me:[],opp:[],occ:[],terr:null};function Gx(){for(const e of["me","opp"])for(let t=0;t<5;t++){const a=new ee(new Ke(cs+.36,hs+.36),new ke({color:16760944,transparent:!0,opacity:0,blending:Be,depthWrite:!1,map:sh()}));a.rotation.x=-Math.PI/2,a.position.copy(Kt(e,t)),a.position.y=.04,a.renderOrder=6,st.add(a),ut[e].push(a)}for(let e=0;e<5;e++){const t=new ee(new Ke(cs*.82+.24,hs*.82+.24),new ke({color:11895039,transparent:!0,opacity:0,blending:Be,depthWrite:!1,map:sh()}));t.rotation.x=-Math.PI/2,t.position.copy(Ii("me",e)),t.position.y=.04,t.renderOrder=6,st.add(t),ut.occ.push(t)}const i=new ee(new Ke(cs*.85+.26,hs*.85+.26),new ke({color:7405464,transparent:!0,opacity:0,blending:Be,depthWrite:!1,map:sh()}));i.rotation.x=-Math.PI/2,i.position.set(-4.05,.04,1),i.renderOrder=6,st.add(i),ut.terr=i}let Pn;function sh(){if(Pn)return Pn;const i=document.createElement("canvas");i.width=128,i.height=160;const e=i.getContext("2d");return e.fillStyle="rgba(255,255,255,.16)",e.fillRect(10,10,108,140),e.strokeStyle="#fff",e.lineWidth=10,e.shadowColor="#fff",e.shadowBlur=14,e.strokeRect(10,10,108,140),Pn=new ii(i),Pn}function oh(){for(const e of["me","opp"])ut[e].forEach(t=>t.userData.on=0);if(ut.occ.forEach(e=>e.userData.on=0),ut.terr&&(ut.terr.userData.on=0),x.busy||x.active!=="me")return;const i=x.sel;if(i&&i.kind==="hand"){const e=x.hand[i.i];if(e.categoria==="FORMULA")x.field.me.forEach((t,a)=>{if(t&&t.card.categoria==="MAGO"&&!t.formula){const r=Tn(e,t);Qc("me",r.type,r.n,r.extra)&&(ut.me[a].userData.on=1,ut.me[a].material.color.set(10186239))}});else if((e.categoria==="RELIQUIA"||e.categoria==="EQUIPAGGIAMENTO")&&_i("me")>=0){const t=e.equip&&e.equip.slot||(/^(TESTA|CORPO|ARMA|TOMO|SCUDO)/.exec(e.effetto||"")||[])[1],a=e.categoria==="EQUIPAGGIAMENTO"||e.solo_maghi||e.equip&&e.equip.bersaglio==="MAGO";x.field.me.forEach((r,s)=>{r&&(!a||r.card.categoria==="MAGO")&&(!t||!r.relics.some(o=>(o.card.equip&&o.card.equip.slot||"")===t||(o.card.effetto||"").startsWith(t)))&&(ut.me[s].userData.on=1,ut.me[s].material.color.set(a?16765024:7393535))})}else if(e.categoria==="ARCANO"){if(/Scegli 1 tuo mostro LUCE/.test(e.effetto||"")&&x.field.me.forEach((t,a)=>{t&&vi(t).includes("LUCE")&&(ut.me[a].userData.on=1,ut.me[a].material.color.set(16770720))}),e.sottotipo==="LAMPO"){const t=_i("me");t>=0&&(ut.occ[t].userData.on=1,ut.occ[t].material.color.set(11895039))}}else if(e.categoria==="INSIDIA"&&!ja(e)){const t=_i("me");t>=0&&(ut.occ[t].userData.on=1,ut.occ[t].material.color.set(13648127))}else e.categoria==="TERRENO"&&ut.terr?(ut.terr.userData.on=1,ut.terr.material.color.set(mt[e.tipo[0]]||7405464)):Gt(e)&&!ja(e)&&x.field.me.forEach((t,a)=>{t||(ut.me[a].userData.on=1,ut.me[a].material.color.set(16762976))})}if(i&&i.kind==="unit"&&!uo(i.u)&&x.field.opp.forEach((e,t)=>{e&&(ut.opp[t].userData.on=1,ut.opp[t].material.color.set(16728128))}),i&&i.kind==="unit"&&(ut.me[i.u.idx].userData.on=1,ut.me[i.u.idx].material.color.set(16777215)),x.pendPos!=null&&ut.me[x.pendPos]&&(ut.me[x.pendPos].userData.on=1,ut.me[x.pendPos].material.color.set(16769168)),i&&i.kind==="unit"&&i.u&&!uo(i.u)){const e=x.field.opp.filter(Boolean).map(a=>a.fig.base),t=x.turn>1&&e.length===0;yr.updateAttackBeams(i.u.fig.base,e,t)}else yr.updateAttackBeams(null,[],!1)}const In=new Map;function Vx(i){const e=[];return i.frozen&&e.push(["fz","\u2744 CONGELATO"]),i.poison&&e.push(["p","\u2620 AVVELENATO"+(i.poison>1?" "+i.poison:"")]),i.locked&&e.push(["lk","\u{1F512} SIGILLATO"]),i.shield&&e.push(["sh","\u2726 SCUDO"]),i.burn&&e.push(["bn","\u{1F525} BRUCIATO"]),e}const Ln=new Map;function Pt(i,e,t=""){if(!i||!i.fig)return;let a=Ln.get(i);a||(a=document.createElement("div"),ye("floaters").appendChild(a),Ln.set(i,a)),a.className="scall "+t,a.textContent=e,a.style.animation="none",a.offsetWidth,a.style.animation="",a._until=performance.now()+1900}function Wx(){const i=performance.now();for(const[e,t]of Ln){if(!x.field.me.includes(e)&&!x.field.opp.includes(e)||i>t._until){t.remove(),Ln.delete(e);continue}const a=e.fig.chest();a.y+=.55;const[r,s]=Cn(a);t.style.transform=`translate(${r}px,${s}px) translate(-50%,-100%)`}}function Xx(){const i=new Set;for(const e of["me","opp"])for(const t of x.field[e]){if(!t)continue;i.add(t);let a=In.get(t);a||(a=document.createElement("div"),a.className="badge",ye("floaters").appendChild(a),In.set(t,a));const r=t.fig.base.clone();r.z+=.98;const[s,o]=Cn(r),n=it(t),l=Ea(t),c=n>t.card.atk?" buff":n<t.card.atk?" debuff":"",h=l>t.card.def?" buff":l<t.card.def?" debuff":"";let u=`<span class="${t.pos==="A"?"on":""} a${c}">\u2694 ${n}</span><span class="${t.pos==="D"?"on":""} g${h}">\u{1F6E1} ${l}</span>${t.formula?'<span class="f">\u25C8</span>':""}`;const d=(t.relics||[]).filter(_=>_.card.categoria==="EQUIPAGGIAMENTO");d.length&&(u+=d.map(_=>`<span class="eq">\u2726 ${_.card.nome.split(" ").slice(0,2).join(" ")}</span>`).join(""));const f=Vx(t),g=f.length?`<div class="sts">${f.map(([_,m])=>`<span class="st ${_}">${m}</span>`).join("")}</div>`:"";u+=g,a._h!==u&&(a.innerHTML=u,a._h=u),a.classList.toggle("hasst",f.length>0),a.style.transform=`translate(${s}px,${o}px) translate(-50%,0)`,a.style.opacity=t.fig.u.dissolve.value>.5?0:1,a.style.setProperty("--c",Sr(mt[t.card.tipo[0]]))}for(const[e,t]of In)i.has(e)||(t.remove(),In.delete(e))}const ui=(i,e)=>de.job(i,e),gt=(i,e,t)=>new I(i,e,t),uf=()=>Math.tan(tr.degToRad(Wt.fov)/2);function df(i){for(const e of us)e.alphaT=!i||i.has(e)?1:0}function ff(i){$i=1,ye("hud").classList.add("action"),ye("skip").classList.remove("hidden"),df(i),x.focus=[...i],Ht(null)}async function Un(){const i=(x.focus||[]).filter(t=>us.has(t));hi.tpos.copy(xr),hi.tlook.copy(ls),df(null),ye("fx-label").classList.add("hidden");const e=i.map(t=>[t.scale,t.stage.clone()]);await ui(.45,t=>{const a=Va(t);i.forEach((r,s)=>{r.scale=e[s][0]+(1-e[s][0])*a,r.stage.copy(e[s][1]).multiplyScalar(1-a)})}),i.forEach(t=>{t.scale=1,t.stage.set(0,0,0),t.offset.set(0,0,0)}),ye("hud").classList.remove("action"),ye("skip").classList.add("hidden"),$i=1,x.focus=[]}ye("skip").addEventListener("pointerdown",i=>{i.stopPropagation(),$i=Math.max($i,5)}),_r.addEventListener("pointerdown",()=>{x&&x.focus&&x.focus.length&&($i=Math.max($i,5))},!0);function jx(i){const e=uf()*Wt.aspect,t=Math.max(4.8,2.6/(e*2)*1.1);hi.tpos.set(i.x*.6,1.9,i.z+t),hi.tlook.set(i.x,1,i.z)}function qx(i,e,t){const a=e.clone().sub(i).setY(0),r=a.length();a.normalize();const s=gt(a.z,0,-a.x).clone().negate(),o=a.clone().negate(),n=tr.degToRad(t==="Onda"?58:28),l=i.clone().add(e).multiplyScalar(.5),c=uf()*Wt.aspect,h=r*Math.cos(n)+3.4,u=Math.max(4.8,h/(2*c)*1.04+r*Math.sin(n)*.45),d=s.multiplyScalar(Math.cos(n)).add(o.multiplyScalar(Math.sin(n))).normalize();hi.tpos.copy(l).addScaledVector(d,u),hi.tpos.y=2,hi.tlook.copy(l).setY(1.05)}function nh(i){bh=Math.max(bh,performance.now()+i*1e3)}function lh(i="#c01020",e=1){const t=ye("vig");t&&(t.style.setProperty("--c",i),t.style.opacity=String(.55*e),t.classList.remove("go"),t.offsetWidth,t.classList.add("go"))}let Dn;function Yx(){if(Dn)return Dn;const i=document.createElement("canvas");i.width=i.height=256;const e=i.getContext("2d");e.translate(128,128);const t=e.createRadialGradient(0,0,4,0,0,90);t.addColorStop(0,"rgba(255,255,255,.9)"),t.addColorStop(.35,"rgba(255,255,255,.25)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.beginPath(),e.ellipse(0,0,60,26,0,0,7),e.fill(),e.strokeStyle="#fff",e.shadowColor="#fff",e.shadowBlur=10;for(let a=0;a<9;a++){let r=a/9*6.283+Math.random()*.4,s=10,o=0,n=0;for(e.lineWidth=4,e.beginPath(),e.moveTo(0,0);s<120;)s+=12+Math.random()*10,r+=(Math.random()-.5)*.6,o=Math.cos(r)*s,n=Math.sin(r)*s*.55,e.lineTo(o,n),e.lineWidth=Math.max(1,e.lineWidth-.5);e.stroke()}return Dn=new ii(i),Dn}function pf(i,e,t,a){const r=de.groundDisc(Yx(),e,.1,i.clone().setY(.03),1);return r.renderOrder=7,de.job(a,s=>{const o=Math.min(1,s*4);r.scale.setScalar(.1+t*Va(o)),r.material.opacity=s<.7?1:(1-s)/.3},()=>de.kill(r)),r}let mf=0;async function oo(i){const e=mf++>0;x.busy=!0,ze();const t=i.fig,a=mt[i.card.tipo[0]],r=Kt(i.side,i.idx);t.u.dissolve.value=1,t.scale=1,i.cardMesh.material.emissiveIntensity=1,ff(new Set([t])),jx(r.clone().setZ(r.z+.3)),e&&($i=1/.55),pf(r,a,3.4,2.6),de.flash(r.clone().setY(.1),a,1.6),de.shake=.25;for(let o=0;o<26;o++)de.add.emit(r.clone().add(gt((Math.random()-.5)*1.4,.05,(Math.random()-.5)*.6)),gt((Math.random()-.5)*.8,1.5+Math.random()*2,0),Math.random()<.5?16752704:a,.12,.9);await kt(.35),de.summon(r,a,2),Bx(i.card,i.pos);const s=(t.h||2)*1.05;await ui(1,o=>{const n=Va(o);t.u.dissolve.value=Math.max(0,1-o*1.6),t.offset.y=-s*(1-n),t.scale=1+.85*n;for(let l=0;l<3;l++)de.norm.emit(r.clone().add(gt((Math.random()-.5)*1.6,.05,(Math.random()-.5)*.5)),gt((Math.random()-.5)*1.2,Math.random()*1.4,(Math.random()-.5)*.4),3813416,.35,.9);Math.random()<.6&&de.add.emit(r.clone().add(gt((Math.random()-.5)*1.2,Math.random()*s*n,0)),gt(0,1.2,0),Math.random()<.5?16760944:a,.1,.7)}),t.offset.y=0,t.u.dissolve.value=0,nh(.07),de.shockwave(r,a,4.2,.7),de.shake=.5,de.flash(t.chest(),a,2.4),de.burst(r.clone().add(gt(0,.1,0)),6969928,50,3,.35,{norm:!0,g:1}),await kt(.55),i.cardMesh.material.emissiveIntensity=.08,ye("title").classList.add("hidden"),await Un(),de.shockwave(r,a,3.2,.5),x.busy=!1,ze()}async function Ni(i){const e=i.fig;if(/Se viene distrutta: l'avversario scarta 1 carta a caso/.test(i.card.effetto)){const s=i.side==="me"?x.oppHand:x.hand;if(s.length){const o=s.splice(Math.floor(Math.random()*s.length),1)[0];x.oss[Ft(i.side)].push(o),fe(e.chest(),"SCARTO: "+o.nome.split(",")[0],"small")}}const t=mt[i.card.tipo[0]],a=e.base.clone(),r=(e.h||2)*e.scale;await ui(.16,s=>{e.u.flash.value=s,e.offset.x=(Math.random()-.5)*.08}),nh(.06),de.shatter(e.root.position,r,t),pf(a,16719904,2.6,1.4),await ui(.95,s=>{e.u.dissolve.value=Math.max(.001,s),e.u.flash.value=.8*(1-s),e.offset.set(0,-s*s*r*.6,0);for(let o=0;o<3;o++)de.norm.emit(a.clone().add(gt((Math.random()-.5)*1,Math.random()*r*(1-s),(Math.random()-.5)*.4)),gt((Math.random()-.5)*.5,.8+Math.random(),0),2762274,.3,1.2);Math.random()<.7&&de.add.emit(a.clone().add(gt((Math.random()-.5)*.9,.3+Math.random()*r*.8,0)),gt(0,-2.2-Math.random()*1.5,0),Math.random()<.5?13691135:16724032,.16,.5)}),io(i)}async function gf(i,e,t,a=[]){const r=t.vfx,s=Ft(i.side),o=i.fig.base.clone(),n=e[0]?e[0].fig.base.clone():gt(o.x,0,s==="me"?gi.me.tana:gi.opp.tana),l=n.clone().sub(o).setY(0).normalize(),c=new Set([i.fig,...e.map(S=>S.fig),...a]);ff(c);const h=.8,u=o.clone().addScaledVector(l,-h),d=n.clone().addScaledVector(l,h);qx(u,d,t.shape);const f=e.map(S=>S.fig),g=1.6;await ui(.42,S=>{const M=Va(S);i.fig.stage.copy(l).multiplyScalar(-h*M),i.fig.scale=1+(g-1)*M,f.forEach(U=>{U.stage.copy(l).multiplyScalar(h*M),U.scale=1+(g-1)*M})});const _=(e[0]?e[0].fig:{chest:()=>d.clone().setY(.9)}).chest(),m=!t.formula&&["rock_eruption","feral_claws","steel_slash","bone_quake","strike"].includes(r.fx),p=m?Math.min(u.distanceTo(d)*.42,2.3):.3;if(i.formula&&i.formula.mesh){const S=i.formula.mesh;S.material.map=Qs(i.formula.card),S.material.emissiveMap=S.material.map,S.material.emissiveIntensity=.6,S.material.needsUpdate=!0}await ui(.22,S=>{const M=Va(S);i.fig.offset.copy(l).multiplyScalar(-.35*M),i.fig.offset.y=m?0:.2*M});const y=de.play(r.fx,{from:i.fig.chest(),to:_,color:r.color,variant:r.variant,atk:t.atk,targets:e.length?e.map(S=>S.fig.chest()):[_],dir:l});ui(.28,S=>{i.fig.offset.copy(l).multiplyScalar(-.35+(p+.35)*Va(S));for(let M=0;M<3;M++)de.add.emit(i.fig.chest().add(gt((Math.random()-.5)*.4,(Math.random()-.5)*.6,(Math.random()-.5)*.4)),l.clone().multiplyScalar(-1.5),r.color,.16,.35)}),await y;{const S=t.atk>=1500,M=Math.min(1.6,Math.max(.65,(t.atk||900)/1100));if(nh(Math.min(.11,.045+(t.atk||800)/3400*.065)),de.shake=Math.min(.95,.38+(t.atk||800)/2600*.52),Dt.impact(M,!e.length),de.doubleShockwave(_.clone().setY(0),r.color,S?4.8:3.5),de.flash(_,16777215,S?2.6:1.8),e.length)S&&(lh(Sr(r.color),.6),Ca=.7);else{lh("#d01020",1),Ca=1;const U=ye("plate-"+s);U&&(U.classList.remove("direct"),U.offsetWidth,U.classList.add("direct"))}}for(const S of e){S.fig.u.flash.value=Math.max(S.fig.u.flash.value,.6);const M=l.clone().multiplyScalar(.5);ui(.45,U=>S.fig.offset.copy(M).multiplyScalar(Math.sin(U*Math.PI)))}await kt(.4),await ui(.25,S=>i.fig.offset.copy(l).multiplyScalar(p*(1-Va(S))).setY(0)),i.fig.offset.set(0,0,0)}async function On(i,e){if(so((i.side==="me"?"Tu: ":"Avv: ")+i.card.nome.split(",")[0]+(e?" attacca "+e.card.nome.split(",")[0]:" ATTACCO DIRETTO!"),e?"warn":"dmg"),!e||it(i)>=1800){const n=xr.clone().lerp(ls,.14);hi.tpos.copy(n),setTimeout(()=>{(!x.focus||!x.focus.length)&&hi.tpos.copy(xr)},520)}x.busy=!0,x.sel=null,ze(),Ht(null);const t=ao(i),a=Ft(i.side);let r=e?[e]:[];if(e&&t.shape==="Onda"&&(r=[e,x.field[a][e.idx-1],x.field[a][e.idx+1]].filter(Boolean)),await a2(i,e)){i.attacked=!0,await Un(),x.busy=!1,ze(),zi();return}if(await gf(i,r,t),!e){const n=i.fig.chest().add(gt(0,0,a==="me"?2.5:-2.5));x.an[a]-=t.atk,de.fx_damage(n,16721976),fe(n,"-"+t.atk)}const s=new Set;let o=0;if(r.forEach((n,l)=>{const c=ro(i,n,t,l===0);if(c.veil){n.poison=3,fe(n.fig.chest(),"VELENO","small good");return}c.bonus&&fe(i.fig.chest(),"+"+c.bonus+" CICLO","small good"),c.destroyDef&&s.add(n),c.destroyAtt&&s.add(i),c.dmgDefOwner&&(x.an[n.side]-=c.dmgDefOwner,de.fx_damage(n.fig.chest(),16721976),fe(n.fig.chest(),"-"+c.dmgDefOwner)),c.dmgAttOwner&&(x.an[i.side]-=c.dmgAttOwner,de.fx_damage(i.fig.chest(),16721976),fe(i.fig.chest(),"-"+c.dmgAttOwner)),c.shieldAbsorbDef&&(n.shield=!1,de.flash(n.fig.chest(),16769136,2.6),Pt(n,"\u2726 SCUDO ASSORBE","sh")),c.shieldAbsorbAtt&&(i.shield=!1,de.flash(i.fig.chest(),16769136,2.6),Pt(i,"\u2726 SCUDO ASSORBE","sh")),!c.dmgDefOwner&&!c.dmgAttOwner&&!c.destroyDef&&!c.shieldAbsorbDef&&fe(n.fig.chest(),"RESPINTO","small"),c.destroyDef&&t.formula&&/guadagni 500 Anima/.test(t.formula.effetto)&&(o+=500)}),r2(i,r,s),o&&(x.an[i.side]+=o,de.fx_heal(i.fig.chest()),fe(i.fig.chest(),"+"+o,"good")),i.extraAtk?(i.extraAtk=!1,i.attacked=!1,fe(i.fig.chest(),"2\xB0 ATTACCO \xB7 FOLGORE","small good")):i.attacked=!0,i.atkTemp=i.atkTemp||0,i.formula&&(i.formula.charges--,i.formula.charges<=0)){const n=i.formula;i.formula=null,x.occ[i.side][n.slot]=null,x.oss[i.side].push(n.card),wn(i.side,n.card.tipo[0]),de.flash(n.mesh.position,10186239,1),st.remove(n.mesh),st.remove(n.link)}ze(),await kt(.35),await Promise.all([...s].map(n=>Ni(n))),await Un(),x.busy=!1,ze(),zi()}const vf=[{label:"FUOCO \xB7 Vampata",att:"Cinerion, Titano di Brace",as:"me",tgt:"Serakoth"},{label:"GHIACCIO \xB7 Brina",att:"Veskara, Tessitrice di Brina",as:"me",tgt:"Abyssarc"},{label:"FULMINE \xB7 Folgore",att:"Kerzath, Pilastro del Fulmine",as:"me",tgt:"Vornakil"},{label:"ROCCIA \xB7 Terra",att:"Vornakil",as:"me",tgt:"Serakoth"},{label:"MAROSO \xB7 Acqua",att:"Abyssarc",as:"opp",tgt:"Vornakil"},{label:"OMBRE \xB7 Buio",att:"Lacrimora",as:"opp",tgt:"Vornakil"},{label:"ARTIGLI \xB7 Bestia",att:"Myrmorax",as:"me",tgt:"Serakoth"},{label:"BRINA \xB7 Congelato",att:"Serakoth",as:"opp",tgt:"Vornakil"},{label:"DARDO \xB7 Lancia Brina",att:"Veskara, Tessitrice di Brina",as:"me",f:"Lancia di Brina",tgt:"Abyssarc"},{label:"DARDO \xB7 Raggio Alba",att:"Veskara, Tessitrice di Brina",as:"me",f:"Raggio dell'Alba",tgt:"Abyssarc"},{label:"ONDA \xB7 Eclisse",att:"Veskara, Tessitrice di Brina",as:"me",f:"Onda d'Eclisse",tgt:"Abyssarc",multi:["Corazzon","Serakoth"]},{label:"VELO \xB7 Spore",att:"Veskara, Tessitrice di Brina",as:"me",f:"Nube di Spore",tgt:"Abyssarc"}];async function _f(i){var e;if(x.busy||x.over)return;x.busy=!0,x.sel=null,ze(),(e=ye("fxmenu"))==null||e.classList.add("hidden");const t=[],a=(c,h,u)=>{const d=new Zc(yt[c],h);return d.base.copy(Kt(h,u)),t.push(d),{fig:d,side:h,card:yt[c]}},r=Ft(i.as),s=a(i.att,i.as,2),o=[a(i.tgt,r,2)];i.multi&&(o.push(a(i.multi[0],r,1)),o.push(a(i.multi[1],r,3)));const n=i.f?yt[i.f]:null;s.formula=n?{card:n,mesh:null}:null;const l={vfx:Xd(yt[i.att],n),formula:n,shape:n?Sa(n):null};await kt(.1),await gf(s,o,l),await kt(.2),await Un(),t.forEach(c=>c.dispose()),x.busy=!1,ze()}function $x(){if(!Yd)return;const i=ye("fxmenu");vf.forEach(e=>{const t=document.createElement("button");t.textContent=e.label,t.addEventListener("pointerdown",a=>{a.stopPropagation(),_f(e)}),i.appendChild(t)}),ye("btn-fx").addEventListener("pointerdown",e=>{e.stopPropagation(),x.busy||i.classList.toggle("hidden")})}function zi(){if(x.an.me>0&&x.an.opp>0)return!1;x.over=!0;const i=ye("banner"),e=x.an.opp<=0&&x.an.me>0;if(ci){try{localStorage.setItem("nekrovahl_esito",JSON.stringify({sfida:Yt.get("sfida")||"sevrin",leader:x.leader||null,esito:e?"vittoria":"sconfitta",turni:x.turn,t:Date.now()}))}catch{}return i.innerHTML=(e?"VITTORIA":"SONNO")+(e&&x.leader?`<small>Hai trascritto ${x.leader.split(",")[0]}</small>`:"")+"<small>Tocca per tornare alla mappa</small>",i.classList.remove("hidden"),i.onpointerdown=()=>{location.href="index.html?ritorno=1"},ze(),!0}return i.innerHTML=(x.an.opp<=0?"VITTORIA":"SCONFITTA")+"<small>Tocca per ricominciare</small>",i.classList.remove("hidden"),i.onpointerdown=()=>Jc(),ze(),!0}const Zx=["NORMALE","EFFETTO","MAGO","SPOGLIA","RITO","AMALGAMA","MUTAZIONE"];function Gt(i){return!!i&&i.atk!=null&&Zx.includes(i.categoria)}const ds={me:gt(-4.15,0,1.6),opp:gt(4.15,0,-1.6)},Ji=(i,e)=>x.oss[i].push(e),ti=i=>i==="me"?x.hand:x.oppHand,Xa=i=>i==="me"?x.deck:x.oppDeck;function vi(i){const e=[...i.card.tipo];if(i.card.categoria==="SPOGLIA")for(const t of i.relics||[])e.push(t.card.tipo[0]);return e}function ch(i){const e=x.terr&&x.terr[i.side];if(!e)return 0;const t=/guadagnano (\d+) Assalto/.exec(e.card.effetto),a=t?+t[1]:300;return e.card.tipo[0]==="VUOTO"?i.card.categoria==="SPOGLIA"?a:0:vi(i).some(r=>e.card.tipo.includes(r))?a:0}function xf(i,e,t){let a=0;if(i.card.equip)a=t==="a"?i.card.equip.atk||0:i.card.equip.def||0;else{const s=/\+(\d+) Assalto/.exec(i.card.effetto||""),o=/\+(\d+) Guardia/.exec(i.card.effetto||"");a=t==="a"?s?+s[1]:0:o?+o[1]:0}const r=/Affinità (\w+): bonus ×1,5/.exec(i.card.effetto||"");return r&&vi(e).includes(r[1])&&(a=Math.round(a*1.5)),a}function hh(i){if(!i)return[];const e=[...vi(i)];return i.card.archetipo&&i.card.archetipo!=="Generica"&&e.push("A:"+i.card.archetipo),e.filter(t=>t!=="VUOTO")}function uh(i){const e=x.field[i.side];let t=[i];for(const a of hh(i)){const r=[i];for(let s=i.idx-1;s>=0&&hh(e[s]).includes(a);s--)r.unshift(e[s]);for(let s=i.idx+1;s<5&&hh(e[s]).includes(a);s++)r.push(e[s]);r.length>t.length&&(t=r)}return t}function Jx(i){const e=uh(i).length;return e>=3?400:e===2?200:0}function Kx(i){let e=ch(i)+Jx(i);for(const t of i.relics||[])e+=xf(t,i,"a");return/Se ha 2 o più Impronte diverse: \+300 Assalto/.test(i.card.effetto||"")&&new Set((i.relics||[]).map(t=>t.card.tipo[0])).size>=2&&(e+=300),e}function Qx(i){let e=ch(i);for(const t of i.relics||[])e+=xf(t,i,"d");return x&&x.field&&vi(i).includes("BUIO")&&x.field[i.side].some(t=>t&&t!==i&&t.pos==="D"&&t.card.slug==="ostrakhel")&&(e+=300),e}function _i(i){for(let e=0;e<5;e++)if(!x.occ[i][e]&&!x.trap[i][e])return e;return-1}function yf(i){const e=ye("terrain-pill");if(!e)return;if(!i){e.classList.add("hidden"),e.textContent="";return}const t=(i.tipo||[]).join("/");e.textContent="\u2726 TERRENO ATTIVO: "+i.nome+(t?" ("+t+" +300)":""),e.classList.remove("hidden")}async function Nn(i,e){const t=x.terr[i];t&&(st.remove(t.mesh),Ji(i,t.card)),x.terreno=e,yf(e),yr.applyTerrainCard(e),so("TERRENO ATTIVATO: "+e.nome+" ("+(e.tipo||[]).join("/")+")","good");const a=oa(e,ds[i].clone(),!1,!1,!0);i==="opp"&&(a.rotation.z=Math.PI),x.terr[i]={card:e,mesh:a};const r=mt[e.tipo[0]]||16777215;fe(ds[i].clone().setY(.6).setX(i==="me"?-3.2:3.2),"TERRENO \xB7 "+e.nome.toUpperCase(),"small good"),await de.fx_terreno(r,ds[i])}async function no(i,e){const t=ti(i),a=t[e];if(!a||x.over)return!1;const r=s=>i==="me"&&Nt(s);if(i==="opp"&&a.categoria!=="INSIDIA"&&await kn(a,"opp"),a.categoria==="TERRENO"){const s=x.terr[i]&&x.terr[i].card.nome;return t.splice(e,1),x.sel=null,s&&fe(ds[i].clone().setY(.9).setX(i==="me"?-3.2:3.2),"SOSTITUISCE "+s.toUpperCase()+" \u2192 OSSARIO","small"),await Nn(i,a),ze(),r(`${s?`1 Terreno per lato: ${s} va all'Ossario. `:""}${a.nome}: mostri ${a.tipo.join("/")} +${ch({side:i,card:{tipo:a.tipo,categoria:""},relics:[]})||300} Assalto e Guardia`),!0}if(a.categoria==="INSIDIA"){const s=_i(i);if(s<0)return r("Zone Occulte piene"),!1;if(!x.cr[i].length)return r("Un'Insidia costa 1 Cristallo qualsiasi: non ne hai"),!1;Kc(i,"-",0,1),t.splice(e,1),x.sel=null;const o=oa(a,Ii(i,s),!0,!1,!0);return i==="opp"&&(o.rotation.z=Math.PI),x.trap[i][s]={card:a,mesh:o,turn:x.turn},de.flash(Ii(i,s).setY(.2),9055202,1.4),ze(),r(a.nome+" occultata (1 Cristallo): si attiva dal turno avversario"),!0}return a.categoria==="ARCANO"?(t.splice(e,1),await fh(i,a)?(Ji(i,a),x.sel=null,ze(),!0):(t.splice(e,0,a),ze(),!1)):!1}async function dh(i,e){const t=ti(i),a=t[e];if(!a||a.categoria!=="ARCANO"||a.sottotipo!=="LAMPO")return!1;const r=_i(i);if(r<0)return i==="me"&&Nt("Zone Occulte piene"),!1;t.splice(e,1),i==="me"&&(x.sel=null);const s=oa(a,Ii(i,r),!0,!1,!0);return i==="opp"&&(s.rotation.z=Math.PI),x.trap[i][r]={card:a,mesh:s,turn:x.turn,lampo:!0},de.flash(Ii(i,r).setY(.25),mt[a.tipo[0]]||16770720,1.6),ze(),i==="me"&&Nt(a.nome+" occultato (Lampo): si attiva anche nel turno avversario"),!0}function e2(i,e){return window.__autoLampo?Promise.resolve(!0):new Promise(t=>{const a=ye("pay");a.innerHTML=`<div class="ph">REPLICA LAMPO</div><div class="pn">${i.nome}</div><div class="pc">Proteggi ${e.card.nome.split(",")[0]} e guadagna +500 Anima?</div><button data-k="1">ATTIVA LAMPO</button><button class="no" data-k="0">Non ora</button>`,a.classList.remove("hidden"),a.onpointerdown=r=>{r.stopPropagation();const s=r.target.closest("button");s&&(a.classList.add("hidden"),t(s.dataset.k==="1"))}})}async function fh(i,e,t=null){const a=e.effetto,r=l=>i==="me"&&Nt(l),s=gt(0,.5,i==="me"?1.2:-1.2),o=mt[e.tipo[0]]||11567359,n=async l=>{Ht(e),fe(s,"ARCANO \xB7 "+e.nome.toUpperCase(),"small good"),await de.fx_arcano(s,l||s,o)};if(/pesca 2 carte/i.test(a)){const l=Xa(i);if(!l.length)return r("Mazzo vuoto"),!1;await n(s);for(let c=0;c<2&&l.length;c++)ti(i).push(l.shift());return/guadagni anche 200 Anima/i.test(a)&&x.oss[i].some(Gt)&&(x.an[i]+=200,de.fx_heal(s),fe(s,"+200","good")),r(e.nome+": peschi 2 carte"),!0}if(/Scegli 1 tuo mostro LUCE/.test(a)){const l=t||x.field[i].filter(c=>c&&vi(c).includes("LUCE")).sort((c,h)=>it(h)-it(c))[0];return l?(await n(l.fig.chest()),l.protect=!0,x.an[i]+=500,de.fx_heal(l.fig.chest()),fe(l.fig.chest(),"+500","good"),fe(l.fig.chest(),"INDISTRUTTIBILE \xB7 +500 ANIMA","small good"),ze(),await kt(.3),!0):(r("Serve un tuo mostro LUCE sul Terreno"),!1)}if(/evocalo (in una tua Tana libera, |sul Terreno )in Guardia/i.test(a)){const l=x.field[i].findIndex(d=>!d),c=/4 o meno Occhi/i.test(a)?4:99,h=x.oss[i].map((d,f)=>[d,f]).filter(([d])=>Gt(d)&&d.categoria!=="MUTAZIONE"&&(d.occhi||0)<=c).sort((d,f)=>f[0].atk-d[0].atk)[0];if(l<0||!h)return r(l<0?"Nessuna Tana libera":"Nessun mostro valido nel tuo Ossario"),!1;await n(Kt(i,l)),x.oss[i].splice(h[1],1);const u=Ui(i,l,h[0],"D");return await oo(u),!0}if(e.slug==="altare_triplice_sacrificio"||/Offri 3 mostri che controlli/.test(a)){if(x.altareUsed)return r("Puoi attivare 1 solo Altare del Triplice Sacrificio per turno"),!1;const l=x.field[i].filter(Boolean);if(l.length<3)return r("Servono 3 mostri sul Terreno da offrire"),!1;const c=ti(i),h=Xa(i),u=c.findIndex(m=>Gt(m)&&(m.occhi||0)>=9),d=u<0?h.findIndex(m=>Gt(m)&&(m.occhi||0)>=9):-1;if(u<0&&d<0)return r("Nessun mostro con 9+ Occhi in mano o nel Mazzo"),!1;const f=u>=0?c.splice(u,1)[0]:h.splice(d,1)[0];x.altareUsed=!0,await n(s);for(const m of l.slice(0,3))fe(m.fig.chest(),"TRIPLICE OFFERTA","small"),await Ni(m);const g=x.field[i].findIndex(m=>!m);if(g<0)return!1;await de.fx_ritual(Kt(i,g),mt[f.tipo[0]]||16769680);const _=Ui(i,g,f,"A");return _.offered=3,await oo(_),await An(_),x.over||await zn(_),r(f.nome.split(",")[0]+" evocato tramite Altare del Triplice Sacrificio!"),!0}if(e.sottotipo==="RITUALE"||e.slug==="patto_sangue_rituale"){const l=ti(i),c=l.findIndex(p=>Gt(p)&&(p.categoria==="RITO"||(p.occhi||0)>=7));if(c<0)return r("Serve un mostro RITO (o 7+ Occhi) in mano"),!1;const h=l[c],u=h.occhi||7,d=[...x.field[i].filter(Boolean).map(p=>({kind:"field",u:p,lv:p.card.occhi||1})),...l.map((p,y)=>({kind:"hand",x:p,idx:y,lv:p.occhi||1})).filter(p=>p.idx!==c&&Gt(p.x))];if(d.reduce((p,y)=>p+y.lv,0)<u)return r(`Servono mostri con almeno ${u} Occhi totali da offrire`),!1;const f=[];let g=0;for(const p of d.sort((y,S)=>y.lv-S.lv))if(f.push(p),g+=p.lv,g>=u)break;l.splice(c,1),await n(s);for(const p of f)if(p.kind==="field")fe(p.u.fig.chest(),"OFFERTA RITUALE","small"),await Ni(p.u);else{const y=l.indexOf(p.x);y>=0&&(l.splice(y,1),Ji(i,p.x))}const _=x.field[i].findIndex(p=>!p);if(_<0)return!1;await de.fx_ritual(Kt(i,_),mt[h.tipo[0]]||14262527);const m=Ui(i,_,h,"A");return m.offered=f.length,await oo(m),await An(m),x.over||await zn(m),r(h.nome.split(",")[0]+" evocato tramite RITO!"),!0}if(e.sottotipo==="AMALGAMA"||e.slug==="amalgama_anime"){const l=ti(i),c=x.field[i].filter(Boolean),h=l.filter(m=>Gt(m));if(c.length+h.length<2)return r("Servono 2 mostri da fondere (Terreno o mano)"),!1;const u=x.abiss&&x.abiss[i]||[];let d=u.find(m=>m.categoria==="AMALGAMA");if(d?u.splice(u.indexOf(d),1):d=Object.values(yt).find(m=>m.categoria==="AMALGAMA")||Object.values(yt).find(m=>m.slug==="ostrakhel"),!d)return r("Nessun mostro Amalgama disponibile"),!1;const f=[];for(const m of c)f.length<2&&f.push({kind:"field",u:m,pos:m.fig.base.clone()});for(const m of h)f.length<2&&f.push({kind:"hand",x:m,pos:s.clone()});await n(s);for(const m of f)if(m.kind==="field")fe(m.u.fig.chest(),"AMALGAMA","small"),await Ni(m.u);else{const p=l.indexOf(m.x);p>=0&&(l.splice(p,1),Ji(i,m.x))}const g=x.field[i].findIndex(m=>!m);if(g<0)return!1;await de.fx_fusion(f[0].pos,f[1].pos,Kt(i,g),mt[d.tipo[0]]||11555071);const _=Ui(i,g,d,"A");return await oo(_),await An(_),x.over||await zn(_),r(d.nome.split(",")[0]+" fuso tramite AMALGAMA!"),!0}if(e.slug==="campana_vespro"||/Rintocco del Vespro/.test(a)){const l=Ft(i);await n(s);const c=x.trap[l].findIndex(Boolean);if(c>=0){const h=x.trap[l][c];x.trap[l][c]=null,st.remove(h.mesh),ti(l).push(h.card),fe(h.mesh.position.clone().setY(.5),"RINTOCCO \xB7 IN MANO","small good")}else if(x.terr[l]){const h=x.terr[l];x.terr[l]=null,st.remove(h.mesh),ti(l).push(h.card),fe(h.mesh.position.clone().setY(.5),"TERRENO IN MANO","small good")}for(const h of x.field[l])h&&(h.atkTemp=(h.atkTemp||0)-300,de.flash(h.fig.chest(),10481880,1.8),fe(h.fig.chest(),"-300 VENTO","small"));return r("Campana del Vespro: tutti i mostri avversari perdono 300 Assalto!"),!0}if(e.slug==="tempesta_cenere"||/Infliggi 500 danni all'Anima avversaria/.test(a)){const l=Ft(i);await n(s),x.an[l]-=500,de.fx_damage(gt(0,.7,l==="me"?1.5:-1.5),16734750),fe(gt(0,.9,l==="me"?1.5:-1.5),"-500");const c=x.field[l].filter(Boolean).sort((h,u)=>it(u)-it(h))[0];return c&&(c.atkTemp=(c.atkTemp||0)-300,c.burn=Math.max(c.burn||0,2),de.flash(c.fig.chest(),16734750,2.2),Pt(c,"\u{1F525} BRUCIATO \xB7 -300","bn")),ze(),zi(),r("Tempesta di Cenere: -500 Anima e Bruciatura!"),!0}if(e.slug==="benedizione_alba"||/Guadagni 700 Anima/i.test(a)){await n(s),x.an[i]+=700,de.fx_heal(s),fe(s,"+700","good");const l=x.field[i].filter(Boolean).sort((c,h)=>it(h)-it(c))[0];return l&&(l.shield=!0,Pt(l,"\u2726 SCUDO ATTIVO","sh"),de.flash(l.fig.chest(),16770720,2.2)),ze(),r("Benedizione dell'Alba: +700 Anima e Scudo!"),!0}if(e.slug==="folgore_sagrato"||/Distruggi 1 Arcano o Insidia avversaria/i.test(a)){const l=Ft(i);return await n(s),await th(l),x.an[l]-=300,de.fx_damage(gt(0,.7,l==="me"?1.5:-1.5),8448255),fe(gt(0,.9,l==="me"?1.5:-1.5),"-300"),ze(),zi(),r("Folgore del Sagrato: -300 Anima!"),!0}if(e.slug==="marea_glaciale"||/Congela 1 mostro avversario fino al prossimo turno/i.test(a)){const l=Ft(i);await n(s);const c=x.field[l].filter(Boolean).sort((h,u)=>it(u)-it(h))[0];c&&(c.frozen=!0,c.keepFrozen=!0,de.flash(c.fig.chest(),7396607,2.4),Pt(c,"\u2744 CONGELATO","fz"));for(const h of x.field[i])h&&vi(h).includes("ACQUA")&&(h.atkTemp=(h.atkTemp||0)+300,de.flash(h.fig.chest(),7396607,1.8),fe(h.fig.chest(),"+300 ACQUA","small good"));return ze(),r("Marea Glaciale attivata!"),!0}if(e.slug==="eclissi_delle_tane"||/distruggi tutti i mostri sul Terreno/i.test(a)){await n(s);const l=[...x.field.me.filter(Boolean),...x.field.opp.filter(Boolean)];return await Promise.all(l.map(c=>Ni(c))),ze(),r("Eclissi delle Tane: tutti i mostri distrutti!"),!0}if(e.slug==="riflusso_dell_anima"||/fai tornare in mano tutti i mostri sul Terreno/i.test(a)){await n(s);for(const l of["me","opp"])for(const c of[...x.field[l]])c&&(ti(l).push(c.card),io(c,!0));return ze(),r("Riflusso dell'Anima: tutti i mostri tornano in mano!"),!0}return r("Questo Arcano non \xE8 ancora disponibile nel duello 3D"),!1}async function lo(i,e,t){const a=ti(i),r=a[e];if(!r||!t)return!1;const s=r.categoria==="EQUIPAGGIAMENTO"||r.solo_maghi||r.equip&&r.equip.bersaglio==="MAGO",o=d=>i==="me"&&Nt(d);if(s&&t.card.categoria!=="MAGO")return o(r.nome.split(",")[0]+" si equipaggia solo su un MAGO"),!1;i==="opp"&&r&&await kn(r,"opp");const n=_i(i);if(n<0)return o("Zone Occulte piene"),!1;const l=r.equip&&r.equip.slot||(/^(TESTA|CORPO|ARMA|TOMO|SCUDO)/.exec(r.effetto||"")||[])[1];if(l&&t.relics.some(d=>(d.card.equip&&d.card.equip.slot||"")===l||(d.card.effetto||"").startsWith(l)))return o(t.card.nome.split(",")[0]+" ha gi\xE0 un equipaggiamento "+l),!1;a.splice(e,1),i==="me"&&(x.sel=null);const c=oa(r,Ii(i,n),!1,!1,!0);i==="opp"&&(c.rotation.z=Math.PI);const h={card:r,mesh:c,slot:n,dur:r.categoria==="EQUIPAGGIAMENTO"?99:+(/Durabilità (\d)/.exec(r.effetto||"")||[0,3])[1],relic:!0};t.relics.push(h),x.occ[i][n]=h;const u=mt[r.tipo&&r.tipo[0]||"LUCE"]||15777888;return r.categoria==="EQUIPAGGIAMENTO"&&t.fig&&t.fig.setEquipAura&&t.fig.setEquipAura(u),(r.slug==="aegis_reliquiario"||/non può essere distrutto/.test(r.effetto||""))&&(t.shield=!0,Pt(t,"\u2726 SCUDO ATTIVO","sh")),fe(t.fig.chest(),(r.categoria==="EQUIPAGGIAMENTO"?"EQUIP \xB7 ":"RELIQUIA \xB7 ")+r.nome.toUpperCase(),"small good"),await de.fx_reliquia(Ii(i,n),t.fig.chest(),u),ze(),o(`${r.nome} su ${t.card.nome.split(",")[0]}: Assalto ${it(t)} \xB7 Guardia ${Ea(t)}`),!0}function Mf(i,e){if(st.remove(e.mesh),x.occ[i.side][e.slot]=null,i.relics=i.relics.filter(t=>t!==e),Ji(i.side,e.card),i.fig&&i.fig.setEquipAura){const t=i.relics.find(a=>a.card.categoria==="EQUIPAGGIAMENTO");i.fig.setEquipAura(t?mt[t.card.tipo&&t.card.tipo[0]||"LUCE"]||15777888:0)}}function fs(i){return!i||!x.abiss||x.active!==i.side||x.phase==="SCONTRO"||i.born>=x.turn?null:x.abiss[i.side].find(e=>(e.effetto||"").includes("Muta da \xAB"+i.card.nome+"\xBB"))||null}async function ph(i){const e=fs(i);if(!e)return;const t=x.busy;x.busy=!0;const a=i.side;x.abiss[a].splice(x.abiss[a].indexOf(e),1);const r=i.card,s=mt[e.tipo[0]],o=de.fx_mutation(i.fig.chest(),s);await ui(.38,n=>{i.fig.scale=1-n*.75,i.fig.u.flash.value=n}),i.fig.dispose(),st.remove(i.cardMesh),i.card=e,i.base=r,i.velUsed=!1,i.cardMesh=oa(e,Kt(a,i.idx),!1,i.pos==="D"),a==="opp"&&(i.cardMesh.rotation.z+=Math.PI),i.fig=new Zc(e,a),i.fig.base.copy(Kt(a,i.idx)),i.fig.u.guard.value=i.pos==="D"?1:0,i.fig.scale=.25,await ui(.48,n=>{i.fig.scale=.25+.75*Va(n),i.fig.u.flash.value=1-n}),await o,fe(i.fig.chest(),"MUTAZIONE \xB7 "+e.nome.split(",")[0].toUpperCase(),"small good"),/i tuoi mostri LUCE guadagnano 200 Assalto fino alla fine del turno/.test(e.effetto)&&x.field[a].forEach(n=>n&&vi(n).includes("LUCE")&&(n.atkTemp+=200,fe(n.fig.chest(),"+200","small good"))),/1 volta per turno: fai tornare in mano 1 mostro avversario/.test(e.effetto)&&(i.velUsed=!0,await co(a,()=>!0)),x.busy=t,a==="me"&&(x.sel=null),ze()}async function co(i,e){const t=Ft(i),a=x.field[t].filter(s=>s&&e(s)).sort((s,o)=>it(o)-it(s))[0];if(!a)return!1;de.flash(a.fig.chest(),9429184,2.6),fe(a.fig.chest(),"TORNA IN MANO","small"),await ui(.4,s=>{a.fig.offset.y=s*1.6,a.fig.alphaT=1-s});const r=a.base||a.card;return a.base&&x.abiss[t].push(a.card),io(a,!0),ti(t).push(r),ze(),!0}function xi(i,e,t=null){if(t&&(t.card.slug==="aurelion_vahl"||/Non può essere bersaglio di Insidie/.test(t.card.effetto||"")||Wa(t,"mantello_eclissi"))||x.field[Ft(i)].some(r=>r&&/I tuoi mostri LUCE non possono essere bersaglio di Insidie/.test(r.card.effetto||""))&&t&&vi(t).includes("LUCE"))return-1;const a=x.trap[i]||[];for(let r=0;r<5;r++){const s=a[r];if(s&&!s.lampo&&s.card.effetto&&e.test(s.card.effetto)&&s.turn<x.turn)return r}return-1}function t2(i,e){const t=x.trap[i]||[];for(let a=0;a<5;a++){const r=t[a];if(r&&r.lampo&&r.card.effetto&&e.test(r.card.effetto)&&r.turn<x.turn)return a}return-1}async function yi(i,e,t=12591176){const a=x.trap[i][e],r=a.mesh;if(!a.open){const s=Qs(a.card);r.material.map=s,r.material.emissiveMap=s,r.material.needsUpdate=!0}lh("#901030",.65),fe(r.position.clone().setY(.5),(a.lampo?"LAMPO \xB7 ":"INSIDIA \xB7 ")+a.card.nome.toUpperCase(),"small"),Ht(a.card),await de.fx_insidia(r.position,t),await kt(.25),(a.card.sottotipo||"")!=="PERSISTENTE"?(x.trap[i][e]=null,st.remove(r),Ji(i,a.card)):a.open=!0}async function i2(i,e){const t=xi(i,/richiudi 1 Occhio aperto/);return t<0||!e||e.occhiAperti<=0?!1:(await yi(i,t,6955184),e.occhiAperti=Math.max(0,e.occhiAperti-1),fe(e.mesh.position.clone().setY(.6),"SIGILLO DEL SONNO \xB7 -1 OCCHIO","small"),de.flash(e.mesh.position.clone().setY(.3),6955184,2.2),ze(),!0)}async function zn(i){const e=i.side,t=Ft(e),a=i.card.effetto||"",r=Xa(e),s=ti(e);if(/^Se Richiamat[oa]: (guarda|rivelate) le prime (\d) carte/.test(a)){const l=+/prime (\d)/.exec(a)[1],c=r.splice(0,l),h=c.findIndex(u=>Gt(u)&&u.tipo.includes("LUCE")||/Arcano/.test(a)&&u.categoria==="ARCANO");if(de.flash(i.fig.chest(),16773280,2.2),h>=0){const u=c.splice(h,1)[0];s.push(u),fe(i.fig.chest(),e==="me"?"+ "+u.nome.split(",")[0].toUpperCase():"+1 CARTA","small good")}else fe(i.fig.chest(),"NESSUNA CARTA ADATTA","small");r.push(...c),await kt(.4)}if(/Se Evocato: fai tornare in mano 1 mostro avversario con 3 o meno Occhi/.test(a)&&(await co(e,l=>(l.card.occhi||0)<=3)||fe(i.fig.chest(),"NESSUN BERSAGLIO","small")),i.card.slug==="ostrakhel"&&(i.offered||0)>0){const l=x.field[t].filter(Boolean).sort((c,h)=>it(h)-it(c))[0];l&&(fe(l.fig.chest(),"OSTRAKHEL \u2192 OSSARIO","small"),await Ni(l))}if(i.card.slug==="solythra"){const l=x.oss[e].findIndex(c=>Gt(c)&&(c.tipo||[]).includes("LUCE"));if(l>=0){const c=x.oss[e].splice(l,1)[0];s.push(c),de.fx_heal(i.fig.chest()),fe(i.fig.chest(),"+ "+c.nome.split(",")[0].toUpperCase(),"small good")}}if(i.card.slug==="vaelstrom"){let l=0;for(;l<2&&await th(t);)l++}if(i.card.slug==="aurelion_vahl")for(const l of x.field[t])l&&(l.atkTemp=(l.atkTemp||0)-500,de.flash(l.fig.chest(),16770720,2.2),fe(l.fig.chest(),"-500 ECLISSI","small"));if(i.card.slug==="vorthun"){const l=x.field[t].filter(c=>c&&(c.card.occhi||0)<=3).sort((c,h)=>it(h)-it(c))[0];l&&(fe(l.fig.chest(),"VORTHUN DIVORA","small"),await Ni(l))}const o=xi(t,/Se un mostro avversario viene Evocato/,i);o>=0&&!x.over&&x.field[e].includes(i)&&(await yi(t,o),i.pos="D",i.locked=!0,i.fig.u.guard.value=1,i.cardMesh.rotation.z=(e==="opp"?Math.PI:0)+Math.PI/2,fe(i.fig.chest(),"GUARDIA \xB7 BLOCCATO","small"));const n=xi(t,/Sigilla quel mostro/i,i);n>=0&&!x.over&&x.field[e].includes(i)&&(await yi(t,n,10178047),i.locked=!0,x.an[e]-=300,de.fx_damage(i.fig.chest(),10178047),fe(i.fig.chest(),"-300"),Pt(i,"\u{1F512} SIGILLATO","lk"),ze(),zi()),ze()}async function a2(i,e){const t=Ft(i.side);if(e&&vi(e).includes("LUCE")){const r=t2(t,/Scegli 1 tuo mostro LUCE/);if(r>=0){const s=x.trap[t][r],o=ro(i,e,ao(i),!0).destroyDef;if(t==="opp"?o:await e2(s.card,e)){const n=s.mesh,l=Qs(s.card);n.material.map=l,n.material.emissiveMap=l,n.material.needsUpdate=!0,x.trap[t][r]=null,st.remove(n),Ji(t,s.card),await fh(t,s.card,e)}}}{const r=xi(t,/Congela l'attaccante/,i);if(r>=0)return await yi(t,r,4172031),i.frozen=!0,i.keepFrozen=!0,Pt(i,"\u2744 CONGELATO","fz"),e&&(e.shield=!0,Pt(e,"\u2726 SCUDO","sh")),!0;const s=xi(t,/nega l'attacco e quel mostro perde 500/,i);if(s>=0)return await yi(t,s,16056154),i.atkTemp=(i.atkTemp||0)-500,de.flash(i.fig.chest(),16056154,2.4),fe(i.fig.chest(),"-500 FOLGORE","small"),!0;const o=xi(t,/metà dell'Assalto dell'attaccante/,i);if(o>=0){await yi(t,o,10178047);const d=Math.floor(it(i)/2);return x.an[i.side]-=d,de.fx_damage(i.fig.chest(),10178047),fe(i.fig.chest(),"-"+d),ze(),zi(),!0}const n=xi(t,/effetti sono annullati e non può attaccare/,i);if(n>=0)return await yi(t,n,9055202),i.locked=!0,Pt(i,"\u{1F512} SIGILLATO","lk"),!0;const l=xi(t,/annulla l'attacco e il mostro attaccante perde/i,i);if(l>=0)return await yi(t,l,14260808),i.atkTemp=(i.atkTemp||0)-400,de.flash(i.fig.chest(),14260808,2.2),fe(i.fig.chest(),"-400 AGGUATO","small"),!0;const c=e?xi(t,/dona Scudo al tuo mostro/i,i):-1;if(c>=0)return await yi(t,c,9429247),e.shield=!0,Pt(e,"\u2726 SCUDO","sh"),await co(t,()=>!0),!0;const h=xi(t,/Avvelena l'attaccante e infliggi 350/i,i);if(h>=0)return await yi(t,h,7923768),i.poison=Math.max(i.poison||0,3),x.an[i.side]-=350,de.fx_damage(i.fig.chest(),7923768),fe(i.fig.chest(),"-350"),Pt(i,"\u2620 AVVELENATO","p"),ze(),zi(),!1;const u=(i.card.occhi||0)>=5?xi(t,/5 o più Occhi dichiara un attacco/i,i):-1;if(u>=0)return await yi(t,u,10178047),i.frozen=!0,i.keepFrozen=!0,Pt(i,"\u2744 SENTENZA","fz"),!0}let a=xi(t,/Quando uno o più mostri avversari attaccano: annulla/,i);if(a>=0)return await yi(t,a),fe(i.fig.chest(),"ATTACCO ANNULLATO","small"),await Ni(i),ze(),!0;if(a=xi(t,/Quando l'avversario attiva una Catena di Risonanza/,i),a>=0&&uh(i).length>=2){const r=uh(i),s=r[Math.floor(r.length/2)];if(await yi(t,a),fe(s.fig.chest(),"CATENA SPEZZATA","small"),await Ni(s),ze(),s===i)return!0}if(a=xi(t,/Quando un mostro avversario attacca, perde 400 Assalto/,i),a>=0){const r=x.trap[t][a];x.field[t].some(s=>s&&vi(s).includes("BUIO"))?(await yi(t,a),i.atkMod-=400,fe(i.fig.chest(),"-400 ASSALTO","small"),de.flash(i.fig.chest(),5251200,2.2)):(st.remove(r.mesh),x.trap[t][a]=null,Ji(t,r.card))}return!1}function r2(i,e,t,a){const r=Ft(i.side);if(Wa(i,"mantello_eclissi")){x.an[r]-=300,de.fx_damage(gt(0,.7,r==="me"?1.5:-1.5),10178047),fe(gt(0,.9,r==="me"?1.5:-1.5),"-300 MANTELLO");for(const s of e)s&&!t.has(s)&&(s.burn=Math.max(s.burn||0,2),Pt(s,"\u{1F525} BRUCIATO","bn"))}if(e.some(s=>t.has(s))){if(!t.has(i)&&Wa(i,"tomo_eclissi_proibita")){const s=Xa(i.side);s.length&&(ti(i.side).push(s.shift()),fe(i.fig.chest(),"+1 CARTA \xB7 TOMO","small good"))}if(!t.has(i)&&Wa(i,"scettro_folgore_astrale")&&!i.usedExtraAtk&&(i.extraAtk=!0,i.usedExtraAtk=!0),!t.has(i)&&it(i)<=2e3){const s=xi(r,/Quando un tuo mostro viene distrutto in battaglia/i,i);s>=0&&(yi(r,s,16734750),t.add(i),fe(i.fig.chest(),"CENERE VENDETTA","small"))}if(i.card.slug==="ignismor"&&(x.an[r]-=500,de.fx_damage(gt(0,.7,r==="me"?1.5:-1.5),16734750),fe(gt(0,.9,r==="me"?1.5:-1.5),"-500 PIRA")),i.card.slug==="gravemorn"&&(i.atkMod+=200,fe(i.fig.chest(),"+200 TOMBA","small good")),i.card.slug==="nostromo_annegato"){const s=x.oss[i.side].findIndex(o=>Gt(o)&&(o.tipo||[]).includes("ACQUA")&&(o.occhi||0)<=4);s>=0&&(ti(i.side).push(x.oss[i.side].splice(s,1)[0]),fe(i.fig.chest(),"+1 ACQUA","small good"))}for(const s of x.field[i.side])if(s&&s.card.slug==="nyxara"&&!s.nyxUsed){s.nyxUsed=!0;const o=Xa(i.side);o.length&&(ti(i.side).push(o.shift()),fe(s.fig.chest(),"+1 CARTA \xB7 NYXARA","small good"))}}if(i.card.slug==="cinerion"){x.an[r]-=400,de.fx_damage(gt(0,.7,r==="me"?1.5:-1.5),16734750),fe(gt(0,.9,r==="me"?1.5:-1.5),"-400 BRACE");for(const s of e)s&&!t.has(s)&&(s.burn=Math.max(s.burn||0,2),Pt(s,"\u{1F525} BRUCIATO","bn"))}for(const s of e)if((Wa(s,"corona_brina_eterna")||(s.card.slug==="thalassor"||s.card.slug==="sentinella_brina")&&s.pos==="D")&&(i.frozen=!0,i.keepFrozen=!0,Pt(i,"\u2744 CONGELATO","fz")),s.card.slug==="carapace_ossidiana"&&s.pos==="D"&&(i.atkTemp=(i.atkTemp||0)-400,fe(i.fig.chest(),"-400 OSSIDIANA","small")),s.card.slug==="sfinge_ossa"&&s.pos==="D"&&(i.locked=!0,Pt(i,"\u{1F512} SEPOLTO","lk")),t.has(s)&&s.card.slug==="statua_velata"&&s.pos==="D"&&(i.atkTemp=(i.atkTemp||0)-300),t.has(s)&&s.card.slug==="brace_sopita"&&(x.an[i.side]-=300,fe(i.fig.chest(),"-300 BRACE")),t.has(s)&&s.card.slug==="divoratore_incubi"&&s.pos==="D"){const o=ti(i.side);o.length&&(Ji(i.side,o.pop()),fe(s.fig.chest(),"SCARTA 1","small"))}for(const s of e){if(t.has(s)&&!t.has(i)){const o=/Quando distrugge un mostro in battaglia: infliggi (\d+) danni/.exec(i.card.effetto||"");o&&(x.an[r]-=+o[1],fe(i.fig.chest().add(gt(0,.5,0)),"-"+o[1]+" ANIMA","small"),de.flash(i.fig.chest(),16736288,2)),(i.relics||[]).some(n=>/guadagni 1 Cristallo BUIO/.test(n.card.effetto))&&(wn(i.side,"BUIO"),fe(i.fig.chest(),"+1 CRISTALLO BUIO","small good"))}!t.has(s)&&s.pos==="D"&&/Se viene attaccato mentre è in Guardia: l'attaccante resta Congelato/.test(s.card.effetto||"")&&!t.has(i)&&(i.frozen=!0,fe(i.fig.chest(),"CONGELATO","small"),Pt(i,"\u2744 CONGELATO","fz"),de.flash(i.fig.chest(),9429247,2.2)),!t.has(s)&&(i.relics||[]).some(o=>/il mostro che subisce danni da questo mostro resta Congelato/.test(o.card.effetto))&&(s.frozen=!0,s.keepFrozen=!0,fe(s.fig.chest(),"CONGELATO","small"),Pt(s,"\u2744 CONGELATO","fz"))}for(const s of t)x.field[Ft(s.side)].forEach(o=>o&&!t.has(o)&&/Ogni volta che un mostro avversario viene distrutto: \+200 Assalto \(massimo \+600\)/.test(o.card.effetto||"")&&(o.sdo||0)<3&&(o.sdo=(o.sdo||0)+1,o.atkMod+=200,fe(o.fig.chest(),"+200 ASSALTO ("+o.sdo+"/3)","small good"),de.flash(o.fig.chest(),6957744,2)));for(const s of[i,...e])for(const o of s.relics||[])o.card.categoria!=="EQUIPAGGIAMENTO"&&o.dur--}function s2(i){const e=Ft(i);x.field[i].forEach(o=>{if(o){o.locked=!1;for(const n of[...o.relics])n.dur<=0&&(Mf(o,n),fe(o.fig.chest(),n.card.nome+" consumata","small"))}});const t=x.terr&&x.terr[i];if(!t)return;const a=t.card.effetto,r=o=>x.field[i].some(n=>n&&vi(n).includes(o)),s=ds[i].clone().setY(.5).setX(i==="me"?-3.2:3.2);if(de.flash(ds[i].clone().setY(.3),mt[t.card.tipo[0]]||16777215,1.6),/1 tuo mostro BUIO non può essere bersaglio degli Arcani/.test(a)){const o=x.field[i].find(n=>n&&vi(n).includes("BUIO"));o&&(x.field[i].forEach(n=>n&&(n.arcProt=!1)),o.arcProt=!0,fe(o.fig.chest(),"VELATO \xB7 BOSCO","small good"))}if(/se controlli un mostro LUCE: guadagni 300 Anima/.test(a)&&r("LUCE")&&(x.an[i]+=300,de.fx_heal(s),fe(s,"+300","good"),fe(s,"+300 ANIMA \xB7 RADURA","small good")),/se controlli un mostro FUOCO: infliggi 300 danni/.test(a)&&r("FUOCO")&&(x.an[e]-=300,de.fx_damage(s,16734750),fe(s,"-300"),fe(s,"-300 ANIMA \xB7 CALDERA","small"),zi()),/se controlli un mostro ACQUA: Congela 1 mostro avversario in Guardia/.test(a)&&r("ACQUA")){const o=x.field[e].find(n=>n&&n.pos==="D");o&&(o.frozen=!0,o.keepFrozen=!0,fe(o.fig.chest(),"CONGELATO \xB7 FIORDI","small"))}if(/guarda la prima carta del Mazzo; se è un mostro BESTIA/.test(a)&&r("BESTIA")){const o=Xa(i);o[0]&&Gt(o[0])&&o[0].tipo.includes("BESTIA")&&o[0].occhi<=3&&(ti(i).push(o.shift()),fe(s,"+1 CARTA \xB7 GIUNGLA","small good"))}ze()}async function o2(){const i=x.oppHand,e=()=>kt(.45);let t;t=i.findIndex(o=>o.categoria==="TERRENO"),t>=0&&!x.terr.opp&&(ye("think").classList.add("hidden"),await no("opp",t),await e());for(const o of[...x.field.opp])o&&fs(o)&&(await ph(o),await e());const a=i.findIndex(o=>o.categoria==="ARCANO"&&o.sottotipo==="LAMPO");a>=0&&_i("opp")>=0&&x.field.opp.some(o=>o&&vi(o).includes("LUCE"))&&(await dh("opp",a),await e());for(const o of[...x.field.opp])o&&/1 volta per turno: fai tornare in mano 1 mostro avversario/.test(o.card.effetto||"")&&!o.velUsed&&x.field.me.some(n=>n&&it(n)>=1500)&&(o.velUsed=!0,await co("opp",n=>it(n)>=1500),await e());for(let o=0;o<2&&(t=i.findIndex(n=>n.categoria==="ARCANO"&&n.sottotipo!=="LAMPO"&&(/pesca 2/.test(n.effetto)?i.length<=5&&x.oppDeck.length>4:/evocalo/.test(n.effetto)?x.oss.opp.some(Gt)&&x.field.opp.some(l=>!l):!1)),!(t<0||!await no("opp",t)));o++)await e();t=i.findIndex(o=>o.categoria==="EQUIPAGGIAMENTO");const r=x.field.opp.filter(o=>o&&o.card.categoria==="MAGO").sort((o,n)=>it(n)-it(o))[0];t>=0&&r&&await lo("opp",t,r)&&await e(),t=i.findIndex(o=>o.categoria==="RELIQUIA");const s=x.field.opp.filter(Boolean).sort((o,n)=>it(n)-it(o))[0];t>=0&&s&&await lo("opp",t,s)&&await e(),t=i.findIndex(o=>o.categoria==="INSIDIA"),t>=0&&x.cr.opp.length&&_i("opp")>=0&&(await no("opp",t),await e())}{const i=document.getElementById("btn-mut");i&&i.addEventListener("pointerdown",async e=>{e.stopPropagation();const t=x.sel&&x.sel.u;t&&fs(t)&&!x.busy&&await ph(t)})}let Sf="",wf=0;function wr(i){const e=performance.now();return i===Sf&&e-wf<380?!0:(Sf=i,wf=e,!1)}function bi(i){Nt(i),lf(i,"small warn")}async function ho(i){if(!(x.busy||x.over)){x.busy=!0,ze();try{await i()}catch(e){console.error(e),bi("Azione annullata (errore)")}finally{x.busy=!1,ze()}}}function ja(i){if(!i)return" ";const e=x.field.me.some(a=>!a),t=x.field.me.filter(Boolean);if(Gt(i))return i.categoria==="MUTAZIONE"?"Si ottiene solo per Mutazione":x.summoned?"Hai gi\xE0 fatto il Richiamo di questo turno":bn("me",i).length?!e&&!(i.occhi>4)?"Tane piene":"":`${i.occhi} Occhi: serve ${En(i)}`;if(i.categoria==="FORMULA")return x.field.me.some(a=>a&&a.card.categoria==="MAGO")?"":"Serve un Mago sul Terreno";if(i.categoria==="EQUIPAGGIAMENTO")return x.field.me.some(a=>a&&a.card.categoria==="MAGO")?_i("me")<0?"Zone Occulte piene":"":"Serve un tuo Mago sul Terreno";if(i.categoria==="RELIQUIA")return t.length?_i("me")<0?"Zone Occulte piene":"":"Serve un tuo mostro da equipaggiare";if(i.categoria==="INSIDIA")return _i("me")<0?"Zone Occulte piene":x.cr.me.length?"":"Costa 1 Cristallo: non ne hai";if(i.categoria==="TERRENO")return"";if(i.categoria==="ARCANO"){const a=i.effetto||"";if(i.slug==="altare_triplice_sacrificio"||/Offri 3 mostri che controlli/.test(a))return x.altareUsed?"Gi\xE0 usato questo turno":t.length<3?"Servono 3 mostri sul Terreno":x.hand.some(r=>Gt(r)&&(r.occhi||0)>=9)||x.deck.some(r=>Gt(r)&&(r.occhi||0)>=9)?"":"Nessun mostro 9+ Occhi";if(i.sottotipo==="RITUALE"||i.slug==="patto_sangue_rituale")return x.hand.some(r=>Gt(r)&&(r.categoria==="RITO"||(r.occhi||0)>=7))?"":"Serve un mostro RITO (7+ Occhi) in mano";if(i.sottotipo==="AMALGAMA"||i.slug==="amalgama_anime")return t.length+x.hand.filter(r=>Gt(r)).length>=2?"":"Servono 2 mostri da fondere";if(i.slug==="campana_vespro"||/Rintocco del Vespro/.test(a)||i.slug==="tempesta_cenere"||/Infliggi 500 danni/.test(a))return"";if(/pesca 2 carte/i.test(a))return x.deck.length?"":"Mazzo vuoto";if(/Scegli 1 tuo mostro LUCE/.test(a))return t.some(r=>vi(r).includes("LUCE"))?"":"Serve un tuo mostro LUCE sul campo";if(/evocalo (in una tua Tana libera|sul Terreno)/i.test(a)){const r=/4 o meno Occhi/i.test(a)?4:99;return e?x.oss.me.some(s=>Gt(s)&&s.categoria!=="MUTAZIONE"&&(s.occhi||0)<=r)?"":"Nessun mostro valido nel tuo Ossario":"Nessuna Tana libera"}return i.slug==="benedizione_alba"||/Guadagni 700 Anima/i.test(a)||i.slug==="folgore_sagrato"||/Distruggi 1 Arcano o Insidia avversaria/i.test(a)||i.slug==="marea_glaciale"||/Congela 1 mostro avversario/i.test(a)||i.slug==="eclissi_delle_tane"||/distruggi tutti i mostri sul Terreno/i.test(a)||i.slug==="riflusso_dell_anima"||/fai tornare in mano tutti i mostri sul Terreno/i.test(a)?"":"Arcano non ancora disponibile"}return"Carta non giocabile qui"}const Bn=["ARCANO","INSIDIA","TERRENO"];function mh(i){if(x.busy||x.active!=="me"||x.over||wr("h"+i+":"+(x.hand[i]&&x.hand[i].nome)))return;x.sel=x.sel&&x.sel.kind==="hand"&&x.sel.i===i?null:{kind:"hand",i};const e=x.hand[i];if(Ht(x.sel?e:null),x.pend=null,x.sel){const t=ja(e);t?bi(e.nome.split(",")[0]+": "+t):Nt(e.categoria==="FORMULA"?(()=>{const a=x.field.me.find(s=>s&&s.card.categoria==="MAGO"),r=Tn(e,a);return`Costo ${r.n} Cristalli ${r.type}${r.extra?" +1 qualsiasi (fuori Scuola)":""} \xB7 tocca il Mago`})():e.categoria==="EQUIPAGGIAMENTO"?"Tocca un tuo Mago da equipaggiare":e.categoria==="RELIQUIA"?"Tocca un tuo mostro da equipaggiare":e.categoria==="TERRENO"&&x.terr.me?`Tocca GIOCA: sostituisce ${x.terr.me.card.nome} (1 Terreno per lato, il vecchio va all'Ossario)`:Bn.includes(e.categoria)?"Tocca GIOCA per usare "+e.nome.split(",")[0]:`Richiamo (${e.occhi} Occhi: ${En(e)}) \xB7 tocca una Tana illuminata`)}ze()}async function n2(){const i=x.sel;if(!i||i.kind!=="hand"||x.busy||x.active!=="me")return;const e=x.hand[i.i];if(!e||!Bn.includes(e.categoria))return;const t=ja(e);if(t){bi(e.nome.split(",")[0]+": "+t);return}await ho(async()=>{await kn(e,"me"),await no("me",i.i)||bi(e.nome.split(",")[0]+": non giocata"),x.sel=null,Ht(null)})}async function kn(i,e){const t=ye("reveal");if(!t)return;const a=ba[i.nome]||sa[i.nome];t.style.setProperty("--c",Sr(mt[i.tipo[0]]||11567359)),t.innerHTML=`<div class="rc" style="${a?`background-image:url(${vr}assets/carte/${a}.webp)`:""}"></div><div class="rt"><b>${e==="me"?"GIOCHI":"L'AVVERSARIO GIOCA"} \xB7 ${i.categoria}</b><span>${i.nome}</span><i>${i.effetto||""}</i></div>`,t.classList.remove("hidden","out"),t.offsetWidth,t.classList.add("in"),await kt(e==="me"?1:1.3),t.classList.add("out"),await kt(.3),t.classList.add("hidden"),t.classList.remove("in","out")}function bf(i,e){const t=ye("atkc");x.pend={att:i,t:e};const a=ao(i);let r="";if(e){const s=ro(i,e,a,!0);r=s.destroyDef&&s.destroyAtt?"Si distruggono a vicenda":s.destroyDef?e.card.nome.split(",")[0]+" viene distrutto":s.destroyAtt?"Il tuo mostro viene distrutto":"Respinto",s.dmgDefOwner&&(r+=` \xB7 -${s.dmgDefOwner} Anima avversaria`),s.dmgAttOwner&&(r+=` \xB7 -${s.dmgAttOwner} tua Anima`)}else r=`-${a.atk} Anima avversaria`;t.innerHTML=`<div class="ah">ATTACCO</div><div class="an">${i.card.nome.split(",")[0]} <em>\u2694 ${a.atk}</em> \u2192 ${e?e.card.nome.split(",")[0]+(e.pos==="D"?` <em class="g">\u{1F6E1} ${Ea(e)}</em>`:` <em>\u2694 ${it(e)}</em>`):"ANIMA"}</div><div class="ao">${r}${ci&&x.trap.opp.some(Boolean)?"<br><small>Attenzione: ci sono carte coperte</small>":""}</div><button data-k="1">ATTACCA</button><button class="no" data-k="0">Annulla</button>`,t.classList.remove("hidden"),ze()}async function gh(i){const e=x.pend;if(ye("atkc").classList.add("hidden"),x.pend=null,!i||!e){ze();return}const{att:t,t:a}=e;if(x.busy||x.over||t.attacked||!x.field.me.includes(t)||a&&!x.field.opp.includes(a)){ze();return}x.phase==="SCRITTURA"&&Aa("SCONTRO"),x.sel=null;try{await On(t,a)}catch(r){console.error(r),x.busy=!1,bi("Attacco annullato (errore)")}ze(),x.over||Nt(x.field.me.some(r=>r&&!r.attacked&&r.pos==="A"&&!r.frozen)?"Scegli un altro attaccante o FINE TURNO":"Tocca FINE TURNO")}function uo(i){return x.turn===1?"Primo turno: chi inizia non attacca":i.pos==="D"?"In Guardia non attacca: usa CAMBIA POSIZIONE":i.attacked?"Ha gi\xE0 attaccato in questo turno":i.frozen?"Congelato: non pu\xF2 attaccare":x.phase==="SCRITTURA 2"?"Scrittura 2: lo Scontro di questo turno \xE8 finito (hai giocato una carta dopo aver attaccato)":""}async function Ef(i,e){if(x.busy||x.over)return;const t=x.field[i][e],a=x.sel;if(x.active!=="me"){t&&Ht(t.card,t,!0);return}if(a&&a.kind==="hand"){const r=x.hand[a.i];if(r.categoria==="EQUIPAGGIAMENTO"||r.categoria==="RELIQUIA"){if(i==="me"&&t){const s=a.i;await ho(async()=>{await kn(r,"me"),await lo("me",s,t)})}else bi(r.categoria==="EQUIPAGGIAMENTO"?"Tocca un tuo Mago da equipaggiare":"Tocca un tuo mostro da equipaggiare");return}if(Bn.includes(r.categoria)){bi("Tocca GIOCA per usare "+r.nome.split(",")[0]);return}if(r.categoria!=="FORMULA"&&i==="me"&&!t){const s=ja(r);if(s){bi(r.nome.split(",")[0]+": "+s);return}const o=bn("me",r);if(!o.length){bi(`${r.nome}: ${r.occhi} Occhi \xB7 serve ${En(r)}`);return}let n=o[0];if((o.length>1||n.offer.length)&&(x.busy=!0,n=await Ux(r,o),x.busy=!1,!n)){Nt("Richiamo annullato"),ze();return}x.phase==="SCONTRO"&&Aa("SCRITTURA 2");const l=await Dx(r,e);if(!l){Nt("Richiamo annullato"),ze();return}x.hand.splice(a.i,1),x.sel=null,x.summoned=!0,Ht(null),x.busy=!0;try{await eh("me",e,r,l,n)||(x.hand.push(r),x.summoned=!1,bi(r.nome.split(",")[0]+": Richiamo non riuscito (nessuna Tana libera)"))}catch(c){console.error(c),bi("Richiamo annullato (errore)")}x.busy=!1,ze(),Nt(x.turn===1?ci?"Tocca FINE TURNO":"Carica una Formula su Veskara o tocca FINE TURNO":"Tocca un tuo mostro in Assalto, poi un bersaglio");return}if(r.categoria==="FORMULA"&&i==="me"&&t&&t.card.categoria==="MAGO"){if(t.formula){Nt("Canali pieni: Veskara ha 1 solo Canale");return}const s=Tn(r,t);if(!Qc("me",s.type,s.n,s.extra)){Nt(`${r.nome}: servono ${s.n} Cristalli ${s.type}${s.extra?" +1 qualsiasi (fuori Scuola)":""}`);return}Kc("me",s.type,s.n,s.extra),x.phase==="SCONTRO"&&Aa("SCRITTURA 2"),x.hand.splice(a.i,1),x.sel=null,l2(t,r),Ht(t.card,t),ze(),Nt(`${r.nome} caricata: ora fai attaccare ${t.card.nome.split(",")[0]}`);return}}if(a&&a.kind==="unit"&&i==="opp"&&t){const r=uo(a.u);if(r){bi(r);return}if(x.pend&&x.pend.t===t&&x.pend.att===a.u){await gh(!0);return}bf(a.u,t);return}if(t&&i==="me"){if(x.pend&&gh(!1),a&&a.kind==="unit"&&a.u===t&&wr("u"+e))return;x.sel={kind:"unit",u:t},Ht(t.card,t);const r=uo(t);r?bi(t.card.nome.split(",")[0]+": "+r):Nt(x.field.opp.some(Boolean)?"Tocca un bersaglio rosso, poi ATTACCA":"Campo avversario vuoto: tocca ATTACCO DIRETTO"),ze();return}if(t){Ht(t.card,t,!0);return}x.sel=null,Ht(null),ze()}function l2(i,e){if(i.formula){const l=i.formula;st.remove(l.mesh),st.remove(l.link),x.occ[i.side][l.slot]=null,fe(Ii(i.side,l.slot),l.card.nome+" \u2192 Ossario","small")}let t=ci?_i(i.side):x.occ[i.side][i.idx]?x.occ[i.side].findIndex(l=>!l):i.idx;if(t<0)return;const a=oa(e,Ii(i.side,t),!0,!1,!0),r=(/Cariche (\d)/.exec(e.effetto)||[0,1])[1]*1,s=Kt(i.side,i.idx),o=Ii(i.side,t),n=new ee(new Ke(.06,s.distanceTo(o)-1),new ke({color:mt[e.tipo[0]],transparent:!0,opacity:.9,blending:Be,depthWrite:!1}));n.rotation.x=-Math.PI/2,n.rotation.z=Math.atan2(o.x-s.x,o.z-s.z),n.position.set((s.x+o.x)/2,.03,(s.z+o.z)/2+.02),st.add(n),i.formula={card:e,mesh:a,link:n,slot:t,charges:r},x.occ[i.side][t]=i.formula,de.fx_formula_load(i.fig.chest(),o,mt[e.tipo[0]]||10186239)}ye("btn-direct").addEventListener("pointerdown",i=>{if(i.stopPropagation(),!(x.busy||wr("direct"))&&x.sel&&x.sel.kind==="unit"){const e=uo(x.sel.u);if(e){bi(e);return}bf(x.sel.u,null)}}),ye("atkc").addEventListener("pointerdown",i=>{i.stopPropagation();const e=i.target.closest("button");!e||wr("atkc")||gh(e.dataset.k==="1")}),ye("btn-play").addEventListener("pointerdown",i=>{i.stopPropagation(),!wr("play")&&n2()});{const i=ye("btn-set");i&&i.addEventListener("pointerdown",e=>{e.stopPropagation(),!(wr("set")||!x.sel||x.sel.kind!=="hand")&&ho(async()=>{await dh("me",x.sel.i),Ht(null)})})}{const i=ye("btn-abil");i&&i.addEventListener("pointerdown",e=>{if(e.stopPropagation(),wr("abil")||!x.sel||x.sel.kind!=="unit")return;const t=x.sel.u;if(t){if(Wa(t,"bastone_ossa_vive")&&!t.abilUsed){const a=x.field.opp.filter(r=>r&&r.pos==="D").sort((r,s)=>Ea(s)-Ea(r))[0];if(!a)return;ho(async()=>{t.abilUsed=!0,fe(a.fig.chest(),"BASTONE OSSA VIVE","small"),await Ni(a),x.sel=null,Ht(null)});return}!t.velUsed&&x.field.opp.some(Boolean)&&ho(async()=>{t.velUsed=!0,await co("me",()=>!0),x.sel=null,Ht(null)})}})}document.addEventListener("gesturestart",i=>i.preventDefault(),{passive:!1}),document.addEventListener("gesturechange",i=>i.preventDefault(),{passive:!1}),document.addEventListener("touchmove",i=>{i.touches.length>1&&i.preventDefault()},{passive:!1});{let i=0;document.addEventListener("touchend",e=>{const t=Date.now();t-i<350&&e.preventDefault(),i=t},{passive:!1})}document.addEventListener("dblclick",i=>i.preventDefault(),{passive:!1});function Tf(){const i=window.visualViewport;if(!i||i.scale<=1.01)return;const e=document.querySelector("meta[name=viewport]"),t=e.content;e.content=t+", minimum-scale=1",setTimeout(()=>{e.content=t,Js()},60)}window.visualViewport&&window.visualViewport.addEventListener("resize",()=>{Tf(),clearTimeout(window._rz),window._rz=setTimeout(Js,120)}),setInterval(Tf,1500),ye("btn-pos").addEventListener("pointerdown",i=>{i.stopPropagation();const e=x.sel&&x.sel.u;if(!(!e||e.frozen||e.formula||e.locked)){if(e.posChanged){if(!(ci&&/anche dopo che ha attaccato/.test(e.card.effetto||"")&&!e.aliante))return;e.aliante=!0}e.pos=e.pos==="A"?"D":"A",e.posChanged=!0,ui(.3,t=>{e.fig.u.guard.value=e.pos==="D"?t:1-t,e.cardMesh.rotation.z=(e.side==="opp"?Math.PI:0)+(e.pos==="D"?t:1-t)*Math.PI/2}),de.flash(e.fig.chest(),e.pos==="D"?7315711:16740432,1.4),x.sel=null,Ht(null),ze()}}),ye("btn-end").addEventListener("pointerdown",i=>{i.stopPropagation(),!x.busy&&x.active==="me"&&!x.over&&yh("me")}),ye("btn-reset").addEventListener("pointerdown",i=>{if(i.stopPropagation(),!x.busy){yr.applyZone(vn,!1),yf(null),Ta.length=0;const e=ye("log-list");e&&(e.innerHTML=""),Jc()}});const vh=ye("btn-audio-duel");if(vh){const i=()=>{vh.textContent=_s.isMuted()?"\u{1F507}":"\u{1F50A}"};i(),_s.onChange(i),vh.addEventListener("pointerdown",e=>{e.stopPropagation(),_s.toggleMute(),i()})}const fo=ye("btn-log"),Fn=ye("log-drawer"),Af=ye("btn-log-close");fo&&Fn&&fo.addEventListener("pointerdown",i=>{i.stopPropagation();const e=Fn.classList.toggle("hidden");fo.classList.toggle("on",!e)}),Af&&Fn&&Af.addEventListener("pointerdown",i=>{i.stopPropagation(),Fn.classList.add("hidden"),fo&&fo.classList.remove("on")});const ps=new K_,_h=[];function c2(){for(const i of["me","opp"])for(let e=0;e<5;e++){const t=new ee(new Xt(1.3,2,1.5),new ke({visible:!1}));t.position.copy(Kt(i,e)),t.position.y=1.1,t.userData={side:i,i:e},st.add(t),_h.push(t)}}function h2(i,e){const t=new he(i/window.innerWidth*2-1,-(e/window.innerHeight)*2+1);ps.setFromCamera(t,Wt);const a=new I;ps.ray.intersectPlane(new xa(new I(0,1,0),0),a);for(const s of["me","opp"])for(let o=0;o<5;o++){const n=Kt(s,o);if(Math.abs(a.x-n.x)<.68&&Math.abs(a.z-n.z)<.85)return{side:s,i:o}}const r=ps.intersectObjects(_h)[0];return r?r.object.userData:null}function Cf(i,e){const t=_r.getBoundingClientRect(),a=new he((i-t.left)/t.width*2-1,-((e-t.top)/t.height)*2+1);ps.setFromCamera(a,Wt);const r=_h.filter(c=>x.field[c.userData.side][c.userData.i]),s=ps.intersectObjects(r)[0];if(s)return s.object.userData;const o=new I;if(!ps.ray.intersectPlane(new xa(new I(0,1,0),0),o))return null;let n=null,l=1e9;for(const c of["me","opp"])for(let h=0;h<5;h++){const u=Kt(c,h),d=Math.abs(o.x-u.x),f=Math.abs(o.z-u.z);if(d<.68&&f<.85)return{side:c,i:h};const g=d/.68+f/.85;g<l&&(l=g,n={side:c,i:h})}return l<1.6?n:null}let Rf=0;_r.addEventListener("pointerdown",i=>{if(i.isPrimary===!1)return;const e=performance.now();if(e-Rf<120)return;Rf=e;const t=Cf(i.clientX,i.clientY);if(t)return Ef(t.side,t.i);x.busy||(x.sel=null,Ht(null),ze())}),window.__pick=(i,e)=>Cf(i,e),window.__pickOld=(i,e)=>h2(i,e),window.__proj=(i,e,t)=>{const a=Kt(i,e).clone();a.y=t,a.project(Wt);const r=_r.getBoundingClientRect();return[r.left+(a.x+1)/2*r.width,r.top+(1-a.y)/2*r.height]};async function Pf(i){for(const e of x.field[Ft(i)])e&&e.poison>0&&(e.atkMod-=300,e.poison--,fe(e.fig.chest(),"-300 VELENO","small"),de.flash(e.fig.chest(),9109296,1.6));for(const e of x.field[i])e&&(e.keepFrozen?e.keepFrozen=!1:e.frozen=!1,e.velUsed=!1);if(x.presagi&&x.presagi[i]){for(const e of[...x.presagi[i]])if(e.occhiAperti++,fe(e.mesh.position.clone().setY(.5),`PRESAGIO \xB7 ${e.occhiAperti}/${e.occhiMax} OCCHI`,"small good"),await i2(Ft(i),e),e.occhiAperti>=e.occhiMax){x.presagi[i]=x.presagi[i].filter(a=>a!==e),x.occ[i][e.slot]=null,st.remove(e.mesh),Ji(i,e.card);const t=Ft(i);x.an[t]-=800,de.fx_damage(gt(0,.6,t==="me"?1.5:-1.5),10178047),fe(gt(0,.8,t==="me"?1.5:-1.5),"-800"),fe(gt(0,.5,0),"PRESAGIO COMPIUTO \xB7 "+e.card.nome.toUpperCase(),"small"),ze(),zi()}}ci&&s2(i)}function Aa(i){x.phase=i,If(),ze()}async function xh(i){x.active=i,x.summoned=!1,x.altareUsed=!1,x.sel=null,Ht(null);for(const a of["me","opp"])x.field[a].forEach(r=>{r&&(r.protect=!1,r.aliante=!1,r.attacked=!1,r.posChanged=!1,r.atkTemp=0,r.defTemp=0,r.usedExtraAtk=!1,r.nyxUsed=!1,r.abilUsed=!1,Wa(r,"aegis_reliquiario")&&(r.shield=!0))});Mh(i),Aa("PESCA"),await kt(.9);const e=i==="me"?x.deck:x.oppDeck,t=i==="me"?x.hand:x.oppHand;if(e.length)t.push(e.shift()),i==="me"&&Nt("Pesca: "+t[t.length-1].nome);else if(ci){if(x.an[i]-=500,ze(),Nt((i==="me"?"Il tuo":"Il suo")+" Mazzo \xE8 vuoto: niente pesca, -500 Anima"),zi())return}else i==="me"&&Nt("Mazzo vuoto: niente pesca");ze(),await kt(.45),Aa("RISVEGLIO"),await Pf(i),await kt(.5),Aa("SCRITTURA")}async function yh(i){for(const t of x.field[i])if(t&&t.burn>0&&(x.an[i]-=300,t.burn--,de.fx_damage(t.fig.chest(),16734750),fe(t.fig.chest(),"-300"),Pt(t,"\u{1F525} BRUCIATO -300","bn"),ze(),zi()))return;x.busy=!0,Aa("SONNO");const e=i==="me"?x.hand:x.oppHand;for(;e.length>7;){const t=e.pop();x.oss[i].push(t)}if(ze(),await kt(.4),x.turn++,i==="me"){if(await xh("opp"),x.over)return;await Df()}else await xh("me"),x.busy=!1,ze(),Nt("Tocca a te: Richiamo, Formula o attacco")}function Mh(i){so("\u2014 TURNO "+x.turn+" \xB7 "+(i==="me"?"TUO TURNO":"TURNO AVVERSARIO")+" \u2014",i==="me"?"good":"warn");const e=ye("turnbanner");e.className=i,e.innerHTML=`<div class="sig"></div><div class="t">${i==="me"?"TUO TURNO":"TURNO AVVERSARIO"}</div><div class="tb-div">\u2694</div><div class="n">TURNO ${x.turn}</div>`,e.offsetWidth,e.classList.add("show")}function If(){ye("phasebar").innerHTML=Lx.map(e=>`<i class="${e===x.phase?"on":""}${e==="SCONTRO"&&x.turn===1?" off":""}">${e}</i>`).join(""),ye("phasebar").className=x.active;const i=ye("phase-strip");if(i){i.className=x.active;const e=(t=>t==="PESCA"||t==="RISVEGLIO"?"PESCA":t==="SCRITTURA"||t==="SCRITTURA 2"?"PRINCIPALE":t==="SCONTRO"?"BATTAGLIA":"FINE")(x.phase);i.querySelectorAll("i").forEach(t=>{t.classList.toggle("on",t.dataset.p===e),t.classList.toggle("off",t.dataset.p==="BATTAGLIA"&&x.turn===1)})}}function Sh(){for(const i of["me","opp"]){const e=ye("cr-"+i);e&&(e.innerHTML=x.cr[i].map(t=>`<b style="--c:${Sr(mt[t])}" title="${t}"></b>`).join("")+"<i></i>".repeat(5-x.cr[i].length))}}function u2(){if(x.active!=="me"||x.busy||x.over)return!1;const i=x.field.me.some(t=>!t);if(!x.summoned&&i&&x.hand.some(t=>Gt(t)&&sf("me",t)))return!0;const e=x.field.me.find(t=>t&&t.card.categoria==="MAGO"&&!t.formula);return!!(e&&x.hand.some(t=>t.categoria==="FORMULA"&&(()=>{const a=Tn(t,e);return Qc("me",a.type,a.n,a.extra)})())||x.turn>1&&x.phase!=="SCRITTURA 2"&&x.field.me.some(t=>t&&t.pos==="A"&&!t.attacked&&!t.frozen))}const Lf=i=>Math.max(0,...x.field[i].filter(e=>e&&e.pos==="A").map(e=>it(e)));async function Uf(i,e){i.pos=e,i.posChanged=!0,de.flash(i.fig.chest(),e==="D"?7315711:16740432,1.5),fe(i.fig.chest(),e==="D"?"GUARDIA":"ASSALTO","small"),await ui(.3,t=>{i.fig.u.guard.value=e==="D"?t:1-t,i.cardMesh.rotation.z=Math.PI+(e==="D"?t:1-t)*Math.PI/2})}async function Df(){x.busy=!0,ye("think").classList.remove("hidden"),Nt("Turno avversario\u2026");try{if(await kt(.55),x.over)return;for(const a of x.field.opp)if(a&&/bandisci 1 mostro dall'Ossario avversario/.test(a.card.effetto)){const r=x.oss.me.findIndex(s=>s.atk!=null);r>=0&&(x.oblio.me.push(x.oss.me.splice(r,1)[0]),a.atkTemp=300,fe(a.fig.chest(),"+300 \xB7 OBLIO","small good"),de.flash(a.fig.chest(),10178047,2),await kt(.45))}const i=Lf("me");for(const a of[...x.field.opp])!a||a.posChanged||a.frozen||x.over||(a.pos==="A"&&i>=it(a)+200&&Ea(a)>it(a)&&Ea(a)>=i-300?(ye("think").classList.add("hidden"),await Uf(a,"D"),ye("think").classList.remove("hidden")):a.pos==="D"&&x.turn>1&&it(a)>i+300&&Math.random()<.8&&(ye("think").classList.add("hidden"),await Uf(a,"A"),ye("think").classList.remove("hidden")));if(x.over||(ci&&await o2(),x.over))return;const e=x.field.opp.findIndex(a=>!a),t=x.oppHand.filter(a=>Gt(a)).map(a=>({c:a,plan:bn("opp",a).find(r=>!r.offer.length)})).filter(a=>a.plan).sort((a,r)=>r.c.atk-a.c.atk);if(t.length&&e>=0){const{c:a,plan:r}=t[0];x.oppHand.splice(x.oppHand.indexOf(a),1);const s=i>=a.atk+200&&a.def>a.atk?"D":"A";ye("think").classList.add("hidden");const o=await eh("opp",e,a,s,r);x.busy=!0,o&&(o.posChanged=!0),ye("think").classList.remove("hidden")}if(x.over)return;if(await kt(.35),x.turn>1&&!x.over){Aa("SCONTRO");let a=0;const r=x.turn<=2?1:2;for(const s of[...x.field.opp]){if(!s||s.pos!=="A"||s.frozen||x.over||!x.field.opp.includes(s))continue;const o=ao(s),n=x.field.me.filter(Boolean);if(!n.length){if(ye("think").classList.add("hidden"),await On(s,null),x.busy=!0,x.over)return;await kt(.35);continue}const l=n.map(d=>({t:d,r:ro(s,d,o)})).filter(d=>d.r.destroyDef&&!d.r.destroyAtt).map(d=>({...d,v:it(d.t)+d.t.card.def*.5+d.r.dmgDefOwner}));if(!l.length)continue;l.sort((d,f)=>f.v-d.v);const c=l[0],h=n.length===1&&x.turn<=4,u=Lf("me")>it(s)&&c.v<1800;if(!(a>=r||h||u&&Math.random()<.6||c.v<1400&&Math.random()<.35)){if(ye("think").classList.add("hidden"),await On(s,c.t),x.busy=!0,a++,x.over)return;await kt(.35),ye("think").classList.remove("hidden")}}}}catch(i){console.error("[aiTurn]",i)}finally{ye("think").classList.add("hidden")}!x.over&&x.active==="opp"&&await yh("opp")}let Hn=Math.min(window.devicePixelRatio||1,2),wh=.016,d2=0;function f2(i){navigator.webdriver||(wh+=(i-wh)*.05,++d2%120===0&&wh>.036&&Hn>1&&(Hn=Math.max(1,Hn-.25),ns.setPixelRatio(Hn),Js()))}let bh=0,Ca=0;const p2=new J_;let Ra=0,Of=1;window.__G=i=>Of=i,window.__ts=()=>$i;function Nf(){const i=p2.getDelta();f2(i);const e=Math.min(i,.05)*Of;Ra+=e,de.update(e*(performance.now()<bh?.04:$i)),Ca>0&&(Ca=Math.max(0,Ca-e*1.2)),x&&x.focus&&x.focus.length?Xc+=e*$i:Xc=0;const t=1-Math.exp(-(x&&x.focus&&x.focus.length?6:5)*e*$i);hi.pos.lerp(hi.tpos,t),hi.look.lerp(hi.tlook,t),Wt.position.copy(hi.pos),de.shake>.01&&(Wt.position.x+=(Math.random()-.5)*de.shake*.3,Wt.position.y+=(Math.random()-.5)*de.shake*.3),Wt.lookAt(hi.look);for(const a of us)a.tick(Ra);for(const a of qc){if(a.userData.eye){a.rotation.z+=e*(.4+Ca*6),a.material.opacity=.35+.25*Math.sin(Ra*2.2)+Ca*.6,a.scale.setScalar(1+Ca*.5),a.material.color.set(x&&x.active==="opp"?16719920:16752704);continue}const r=x&&x.field[a.position.z>0?"me":"opp"][Ks.indexOf(a.position.x)];a.rotation.z+=e*(r?.6:.15),a.material.opacity=(r?.45:.14)+.1*Math.sin(Ra*2+a.userData.ph)}for(const a of["me","opp"])ut[a].forEach(r=>{r.material.opacity+=((r.userData.on?.65+.28*Math.sin(Ra*5):0)-r.material.opacity)*.22});ut.occ.forEach(a=>{a.material.opacity+=((a.userData.on?.65+.28*Math.sin(Ra*5):0)-a.material.opacity)*.22}),ut.terr&&(ut.terr.material.opacity+=((ut.terr.userData.on?.65+.28*Math.sin(Ra*5):0)-ut.terr.material.opacity)*.22),_n&&_n(Ra,e,Ca),yr.tick(Ra,e),ns.render(st,Wt),Xx(),Wx(),requestAnimationFrame(Nf)}(async()=>{const i=Sx();Js(),vx(),Gx(),c2(),$x(),await i,Jc(),Nf(),ye("loading").remove(),window.__S=()=>x,window.__info=e=>Ht(typeof e=="string"&&yt[e]||e),window.__stage=async()=>{const e=yt,t=(r,s,o,n)=>Ui(r,s,e[o],n);t("me",0,"Favillo","A"),t("me",1,"Cinderak","A");const a=t("me",2,"Fornace Mormorante","A");t("me",3,"Zolfaro","D"),t("me",4,"Corazzon","A"),t("opp",0,"Nykris","A"),t("opp",1,"Brinalupo","D"),t("opp",2,"Umbrask","A"),t("opp",3,"Granchio di Brina","A"),t("opp",4,"Serakoth","D"),x.hand=["Solvyr","Calice delle Due Ombre","Elmo di Merlatura","Valanga","Brezzolo","Kerzath, Pilastro del Fulmine","Radura dell'Alba"].map(r=>e[r]),x.turn=3,x.phase="SCRITTURA",x.terr.me=null,await Nn("me",e["Caldera di Vulkragor"]),await lo("me",2,a),ze(),fe(a.fig.chest(),"RELIQUIA \xB7 ELMO DI MERLATURA","small good"),fe(a.fig.chest(),"GUARDIA \xB7 BLOCCATO","small"),fe(a.fig.chest(),"INSIDIA \xB7 VALANGA","small"),fe(a.fig.chest(),"+200 CICLO","small good"),fe(a.fig.chest(),"-700")},window.__duel={arenaTheme:yr,music:_s,log:()=>Ta,state:()=>x,zona:vn,playTerreno:Nn},window.__mut=e=>fs(e),window.__dbg={onHand:mh,onZone:Ef,statusCallout:Pt,DB:()=>yt,summon:(e,t,a)=>eh(e,t,yt[a],"A",{offer:[],cr:0}),attack:(e,t)=>On(e,t),placeUnit:Ui,removeUnit:io,refreshUI:ze,whyNot:ja,isMon:Gt,setPhase:Aa,setLampo:dh,castArcano:fh,playTerreno:Nn,equipRelic:lo,doMutation:ph,mutFor:fs,onHand:mh,renderHand:hf,updateHighlights:oh,fx:de,placePresagio:(e,t,a=2)=>{const r=yt[t]||{nome:t,categoria:"PRESAGIO",tipo:["BUIO"],effetto:"Presagio di prova"},s=_i(e);if(s<0)return null;const o=oa(r,Ii(e,s),!1,!1,!0);e==="opp"&&(o.rotation.z=Math.PI);const n={card:r,mesh:o,slot:s,occhiMax:a,occhiAperti:0};return x.occ[e][s]=n,x.presagi[e].push(n),n},setTrap:(e,t)=>{const a=yt[t],r=_i(e);if(!a||r<0)return!1;const s=oa(a,Ii(e,r),!0,!1,!0);return e==="opp"&&(s.rotation.z=Math.PI),x.trap[e][r]={card:a,mesh:s,turn:Math.max(0,x.turn-1)},!0},risveglio:Pf,endTurn:yh,startTurn:xh,aiTurn:Df},window.__play=e=>no("me",e),window.__DB=()=>yt,window.__refresh=()=>ze(),window.__cam=hi,window.__actT=()=>Xc,window.__zoneXY=(e,t)=>Cn(Kt(e,t).setY(.4)),window.__ready=!0})();async function m2(){try{const i=Vf(),e=await Wf("./"),t=document.getElementById("plate-me");if(!t)return;const a=t.querySelector(".who");a&&(a.textContent=(i.nome||"TU").toUpperCase());const r=t.querySelector(".eye");if(r){const s=Xf(e,i,24);s.style.cssText="width:100%;height:100%;display:block",r.innerHTML="",r.appendChild(s),r.style.cssText+=";background:none!important;border:0!important;box-shadow:none!important;animation:none!important;border-radius:0!important"}}catch(i){console.warn("plate",i)}}function g2(){const i=document.createElement("div");i.id="tut-bar",i.style.cssText="position:fixed;top:6px;left:50%;transform:translateX(-50%);z-index:85;display:flex;align-items:center;gap:10px;padding:5px 12px;border-radius:99px;background:rgba(16,10,22,0.94);border:1.5px solid #e6be6c;color:#fff2d4;font-family:Marcellus,Georgia,serif;font-size:12px;box-shadow:0 6px 20px rgba(0,0,0,0.8);max-width:92vw;";const e=document.createElement("span");e.id="tut-txt",e.textContent="Tutorial 1/4: Tocca una carta mostro nella tua mano";const t=document.createElement("button");t.type="button",t.textContent="Salta Tutorial",t.style.cssText="min-height:34px;padding:6px 14px;border-radius:99px;border:1px solid #d4b06a;background:#5a1422;color:#fff2d4;font-size:12px;cursor:pointer;white-space:nowrap;",t.addEventListener("pointerdown",r=>{r.preventDefault(),r.stopPropagation(),i.remove();try{const s=JSON.parse(localStorage.getItem("nekrovahl_save_v1")||"null");s&&(s.tutorialDone=!0,localStorage.setItem("nekrovahl_save_v1",JSON.stringify(s)))}catch{}}),i.append(e,t),document.body.appendChild(i);const a=setInterval(()=>{if(!document.getElementById("tut-bar")||!x){clearInterval(a);return}const r=x.field.me.some(Boolean),s=x.field.me.some(o=>o&&o.pos==="A"&&!o.attacked);!r&&(!x.sel||x.sel.kind!=="hand"||!qn(x.hand[x.sel.i]))?e.textContent="Tutorial 1/4: Tocca una carta mostro nella tua mano":!r&&x.sel&&x.sel.kind==="hand"?e.textContent="Tutorial 2/4: Tocca una Tana illuminata e scegli Assalto o Guardia":x.turn>1&&s?e.textContent="Tutorial 3/4: Tocca il mostro in Assalto, poi tocca il bersaglio o Attacco Diretto":e.textContent="Tutorial 4/4: Premi \xABFINE TURNO\xBB per passare la mano all'avversario"},350)}
