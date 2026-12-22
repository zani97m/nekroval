function jn(i){return i&&i.atk!=null&&["NORMALE","EFFETTO","MAGO","SPOGLIA"].includes(i.categoria)&&i.occhi<=4}function Gf(i){const e=i.splice(0,5);if(!e.some(jn)){const t=i.flatMap((r,s)=>jn(r)?[s]:[]),a=t[Math.floor(Math.random()*t.length)]??-1;a>=0&&([e[0],i[a]]=[i[a],e[0]])}return e}import{S as Ut,M as vs,C as Vf,a as Wf,r as Xf,l as jf,m as qf}from"./carte_extra-DoSOxt6U.js";/**
* @license
* Copyright 2010-2024 Three.js Authors
* SPDX-License-Identifier: MIT
*/const qn="170",Yf=0,Bh=1,$f=2,kh=1,Zf=2,da=3,La=0,fi=1,mt=2,Ua=0,Hi=1,Ne=2,Fh=3,Hh=4,Jf=5,Ja=100,Kf=101,Qf=102,ep=103,tp=104,ip=200,ap=201,rp=202,sp=203,Yn=204,$n=205,op=206,np=207,lp=208,cp=209,hp=210,up=211,dp=212,fp=213,pp=214,Zn=0,Jn=1,Kn=2,Er=3,Qn=4,el=5,tl=6,il=7,Gh=0,mp=1,gp=2,Da=0,vp=1,_p=2,xp=3,yp=4,Mp=5,Sp=6,wp=7,Vh=300,Tr=301,Ar=302,al=303,rl=304,go=306,fa=1e3,Ka=1001,sl=1002,bi=1003,bp=1004,vo=1005,ta=1006,ol=1007,Qa=1008,pa=1009,Wh=1010,Xh=1011,_s=1012,nl=1013,er=1014,ia=1015,xs=1016,ll=1017,cl=1018,Cr=1020,jh=35902,qh=1021,Yh=1022,Gi=1023,$h=1024,Zh=1025,Rr=1026,Pr=1027,hl=1028,ul=1029,Jh=1030,dl=1031,fl=1033,_o=33776,xo=33777,yo=33778,Mo=33779,pl=35840,ml=35841,gl=35842,vl=35843,_l=36196,xl=37492,yl=37496,Ml=37808,Sl=37809,wl=37810,bl=37811,El=37812,Tl=37813,Al=37814,Cl=37815,Rl=37816,Pl=37817,Il=37818,Ll=37819,Ul=37820,Dl=37821,So=36492,Ol=36494,Nl=36495,Kh=36283,zl=36284,Bl=36285,kl=36286,Ep=3200,Tp=3201,Qh=0,Ap=1,Vi="",Ct="srgb",Ir="srgb-linear",wo="linear",wt="srgb",Lr=7680,eu=519,Cp=512,Rp=513,Pp=514,tu=515,Ip=516,Lp=517,Up=518,Dp=519,Fl=35044,ys=35048,iu="300 es",ma=2e3,bo=2001;class Ur{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const a=this._listeners;a[e]===void 0&&(a[e]=[]),a[e].indexOf(t)===-1&&a[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const a=this._listeners;return a[e]!==void 0&&a[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const a=this._listeners[e];if(a!==void 0){const r=a.indexOf(t);r!==-1&&a.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const t=this._listeners[e.type];if(t!==void 0){e.target=this;const a=t.slice(0);for(let r=0,s=a.length;r<s;r++)a[r].call(this,e);e.target=null}}}const ni=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let au=1234567;const Ms=Math.PI/180,Ss=180/Math.PI;function aa(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(ni[i&255]+ni[i>>8&255]+ni[i>>16&255]+ni[i>>24&255]+"-"+ni[e&255]+ni[e>>8&255]+"-"+ni[e>>16&15|64]+ni[e>>24&255]+"-"+ni[t&63|128]+ni[t>>8&255]+"-"+ni[t>>16&255]+ni[t>>24&255]+ni[a&255]+ni[a>>8&255]+ni[a>>16&255]+ni[a>>24&255]).toLowerCase()}function Qt(i,e,t){return Math.max(e,Math.min(t,i))}function Hl(i,e){return(i%e+e)%e}function Op(i,e,t,a,r){return a+(i-e)*(r-a)/(t-e)}function Np(i,e,t){return i!==e?(t-i)/(e-i):0}function ws(i,e,t){return(1-t)*i+t*e}function zp(i,e,t,a){return ws(i,e,1-Math.exp(-t*a))}function Bp(i,e=1){return e-Math.abs(Hl(i,e*2)-e)}function kp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Fp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Hp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Gp(i,e){return i+Math.random()*(e-i)}function Vp(i){return i*(.5-Math.random())}function Wp(i){i!==void 0&&(au=i);let e=au+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Xp(i){return i*Ms}function jp(i){return i*Ss}function qp(i){return(i&i-1)===0&&i!==0}function Yp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function $p(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Zp(i,e,t,a,r){const s=Math.cos,o=Math.sin,n=s(t/2),l=o(t/2),c=s((e+a)/2),h=o((e+a)/2),u=s((e-a)/2),d=o((e-a)/2),f=s((a-e)/2),g=o((a-e)/2);switch(r){case"XYX":i.set(n*h,l*u,l*d,n*c);break;case"YZY":i.set(l*d,n*h,l*u,n*c);break;case"ZXZ":i.set(l*u,l*d,n*h,n*c);break;case"XZX":i.set(n*h,l*g,l*f,n*c);break;case"YXY":i.set(l*f,n*h,l*g,n*c);break;case"ZYZ":i.set(l*g,l*f,n*h,n*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Wi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Mt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const tr={DEG2RAD:Ms,RAD2DEG:Ss,generateUUID:aa,clamp:Qt,euclideanModulo:Hl,mapLinear:Op,inverseLerp:Np,lerp:ws,damp:zp,pingpong:Bp,smoothstep:kp,smootherstep:Fp,randInt:Hp,randFloat:Gp,randFloatSpread:Vp,seededRandom:Wp,degToRad:Xp,radToDeg:jp,isPowerOfTwo:qp,ceilPowerOfTwo:Yp,floorPowerOfTwo:$p,setQuaternionFromProperEuler:Zp,normalize:Mt,denormalize:Wi};class le{constructor(e=0,t=0){le.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,a=this.y,r=e.elements;return this.x=r[0]*t+r[3]*a+r[6],this.y=r[1]*t+r[4]*a+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Math.max(e,Math.min(t,a)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const a=this.dot(e)/t;return Math.acos(Qt(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,a=this.y-e.y;return t*t+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,a){return this.x=e.x+(t.x-e.x)*a,this.y=e.y+(t.y-e.y)*a,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const a=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*a-o*r+e.x,this.y=s*r+o*a+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class st{constructor(e,t,a,r,s,o,n,l,c){st.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,a,r,s,o,n,l,c)}set(e,t,a,r,s,o,n,l,c){const h=this.elements;return h[0]=e,h[1]=r,h[2]=n,h[3]=t,h[4]=s,h[5]=l,h[6]=a,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,a=e.elements;return t[0]=a[0],t[1]=a[1],t[2]=a[2],t[3]=a[3],t[4]=a[4],t[5]=a[5],t[6]=a[6],t[7]=a[7],t[8]=a[8],this}extractBasis(e,t,a){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const a=e.elements,r=t.elements,s=this.elements,o=a[0],n=a[3],l=a[6],c=a[1],h=a[4],u=a[7],d=a[2],f=a[5],g=a[8],v=r[0],m=r[3],p=r[6],y=r[1],S=r[4],M=r[7],U=r[2],T=r[5],R=r[8];return s[0]=o*v+n*y+l*U,s[3]=o*m+n*S+l*T,s[6]=o*p+n*M+l*R,s[1]=c*v+h*y+u*U,s[4]=c*m+h*S+u*T,s[7]=c*p+h*M+u*R,s[2]=d*v+f*y+g*U,s[5]=d*m+f*S+g*T,s[8]=d*p+f*M+g*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],a=e[1],r=e[2],s=e[3],o=e[4],n=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*n*c-a*s*h+a*n*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],a=e[1],r=e[2],s=e[3],o=e[4],n=e[5],l=e[6],c=e[7],h=e[8],u=h*o-n*c,d=n*l-h*s,f=c*s-o*l,g=t*u+a*d+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=u*v,e[1]=(r*c-h*a)*v,e[2]=(n*a-r*o)*v,e[3]=d*v,e[4]=(h*t-r*l)*v,e[5]=(r*s-n*t)*v,e[6]=f*v,e[7]=(a*l-c*t)*v,e[8]=(o*t-a*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,a,r,s,o,n){const l=Math.cos(s),c=Math.sin(s);return this.set(a*l,a*c,-a*(l*o+c*n)+o+e,-r*c,r*l,-r*(-c*o+l*n)+n+t,0,0,1),this}scale(e,t){return this.premultiply(Gl.makeScale(e,t)),this}rotate(e){return this.premultiply(Gl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Gl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),a=Math.sin(e);return this.set(t,-a,0,a,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,a=e.elements;for(let r=0;r<9;r++)if(t[r]!==a[r])return!1;return!0}fromArray(e,t=0){for(let a=0;a<9;a++)this.elements[a]=e[a+t];return this}toArray(e=[],t=0){const a=this.elements;return e[t]=a[0],e[t+1]=a[1],e[t+2]=a[2],e[t+3]=a[3],e[t+4]=a[4],e[t+5]=a[5],e[t+6]=a[6],e[t+7]=a[7],e[t+8]=a[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Gl=new st;function ru(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function bs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jp(){const i=bs("canvas");return i.style.display="block",i}const su={};function Es(i){i in su||(su[i]=!0,console.warn(i))}function Kp(i,e,t){return new Promise(function(a,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:a()}}setTimeout(s,t)})}function Qp(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function e0(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const dt={enabled:!0,workingColorSpace:Ir,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===wt&&(i.r=ga(i.r),i.g=ga(i.g),i.b=ga(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===wt&&(i.r=Dr(i.r),i.g=Dr(i.g),i.b=Dr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Vi?wo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ga(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const ou=[.64,.33,.3,.6,.15,.06],nu=[.2126,.7152,.0722],lu=[.3127,.329],cu=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hu=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);dt.define({[Ir]:{primaries:ou,whitePoint:lu,transfer:wo,toXYZ:cu,fromXYZ:hu,luminanceCoefficients:nu,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:ou,whitePoint:lu,transfer:wt,toXYZ:cu,fromXYZ:hu,luminanceCoefficients:nu,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}});let Or;class t0{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Or===void 0&&(Or=bs("canvas")),Or.width=e.width,Or.height=e.height;const a=Or.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),t=Or}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=bs("canvas");t.width=e.width,t.height=e.height;const a=t.getContext("2d");a.drawImage(e,0,0,e.width,e.height);const r=a.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ga(s[o]/255)*255;return a.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let a=0;a<t.length;a++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[a]=Math.floor(ga(t[a]/255)*255):t[a]=ga(t[a]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let i0=0;class uu{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=aa(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const a={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,n=r.length;o<n;o++)r[o].isDataTexture?s.push(Vl(r[o].image)):s.push(Vl(r[o]))}else s=Vl(r);a.url=s}return t||(e.images[this.uuid]=a),a}}function Vl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?t0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let a0=0;class si extends Ur{constructor(e=si.DEFAULT_IMAGE,t=si.DEFAULT_MAPPING,a=Ka,r=Ka,s=ta,o=Qa,n=Gi,l=pa,c=si.DEFAULT_ANISOTROPY,h=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=aa(),this.name="",this.source=new uu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=a,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=n,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const a={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),t||(e.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fa:e.x=e.x-Math.floor(e.x);break;case Ka:e.x=e.x<0?0:1;break;case sl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fa:e.y=e.y-Math.floor(e.y);break;case Ka:e.y=e.y<0?0:1;break;case sl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}si.DEFAULT_IMAGE=null,si.DEFAULT_MAPPING=Vh,si.DEFAULT_ANISOTROPY=1;class Et{constructor(e=0,t=0,a=0,r=1){Et.prototype.isVector4=!0,this.x=e,this.y=t,this.z=a,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,a,r){return this.x=e,this.y=t,this.z=a,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,a=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*a+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*a+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*a+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*a+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,a,r,s;const o=e.elements,n=o[0],l=o[4],c=o[8],h=o[1],u=o[5],d=o[9],f=o[2],g=o[6],v=o[10];if(Math.abs(l-h)<.01&&Math.abs(c-f)<.01&&Math.abs(d-g)<.01){if(Math.abs(l+h)<.1&&Math.abs(c+f)<.1&&Math.abs(d+g)<.1&&Math.abs(n+u+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const p=(n+1)/2,y=(u+1)/2,S=(v+1)/2,M=(l+h)/4,U=(c+f)/4,T=(d+g)/4;return p>y&&p>S?p<.01?(a=0,r=.707106781,s=.707106781):(a=Math.sqrt(p),r=M/a,s=U/a):y>S?y<.01?(a=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),a=M/r,s=T/r):S<.01?(a=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),a=U/s,r=T/s),this.set(a,r,s,t),this}let m=Math.sqrt((g-d)*(g-d)+(c-f)*(c-f)+(h-l)*(h-l));return Math.abs(m)<.001&&(m=1),this.x=(g-d)/m,this.y=(c-f)/m,this.z=(h-l)/m,this.w=Math.acos((n+u+v-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Math.max(e,Math.min(t,a)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,a){return this.x=e.x+(t.x-e.x)*a,this.y=e.y+(t.y-e.y)*a,this.z=e.z+(t.z-e.z)*a,this.w=e.w+(t.w-e.w)*a,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class r0 extends Ur{constructor(e=1,t=1,a={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t);const r={width:e,height:t,depth:1};a=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ta,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},a);const s=new si(r,a.mapping,a.wrapS,a.wrapT,a.magFilter,a.minFilter,a.format,a.type,a.anisotropy,a.colorSpace);s.flipY=!1,s.generateMipmaps=a.generateMipmaps,s.internalFormat=a.internalFormat,this.textures=[];const o=a.count;for(let n=0;n<o;n++)this.textures[n]=s.clone(),this.textures[n].isRenderTargetTexture=!0;this.depthBuffer=a.depthBuffer,this.stencilBuffer=a.stencilBuffer,this.resolveDepthBuffer=a.resolveDepthBuffer,this.resolveStencilBuffer=a.resolveStencilBuffer,this.depthTexture=a.depthTexture,this.samples=a.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,a=1){if(this.width!==e||this.height!==t||this.depth!==a){this.width=e,this.height=t,this.depth=a;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=a;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let a=0,r=e.textures.length;a<r;a++)this.textures[a]=e.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new uu(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ir extends r0{constructor(e=1,t=1,a={}){super(e,t,a),this.isWebGLRenderTarget=!0}}class du extends si{constructor(e=null,t=1,a=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:a,depth:r},this.magFilter=bi,this.minFilter=bi,this.wrapR=Ka,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class s0 extends si{constructor(e=null,t=1,a=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:a,depth:r},this.magFilter=bi,this.minFilter=bi,this.wrapR=Ka,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Xi{constructor(e=0,t=0,a=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=a,this._w=r}static slerpFlat(e,t,a,r,s,o,n){let l=a[r+0],c=a[r+1],h=a[r+2],u=a[r+3];const d=s[o+0],f=s[o+1],g=s[o+2],v=s[o+3];if(n===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(n===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let m=1-n;const p=l*d+c*f+h*g+u*v,y=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const U=Math.sqrt(S),T=Math.atan2(U,p*y);m=Math.sin(m*T)/U,n=Math.sin(n*T)/U}const M=n*y;if(l=l*m+d*M,c=c*m+f*M,h=h*m+g*M,u=u*m+v*M,m===1-n){const U=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=U,c*=U,h*=U,u*=U}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,a,r,s,o){const n=a[r],l=a[r+1],c=a[r+2],h=a[r+3],u=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return e[t]=n*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-n*f,e[t+2]=c*g+h*f+n*d-l*u,e[t+3]=h*g-n*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,a,r){return this._x=e,this._y=t,this._z=a,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const a=e._x,r=e._y,s=e._z,o=e._order,n=Math.cos,l=Math.sin,c=n(a/2),h=n(r/2),u=n(s/2),d=l(a/2),f=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const a=t/2,r=Math.sin(a);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,a=t[0],r=t[4],s=t[8],o=t[1],n=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=a+n+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(a>n&&a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(h-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-a-n);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let a=e.dot(t)+1;return a<Number.EPSILON?(a=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=a):(this._x=0,this._y=-e.z,this._z=e.y,this._w=a)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=a),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qt(this.dot(e),-1,1)))}rotateTowards(e,t){const a=this.angleTo(e);if(a===0)return this;const r=Math.min(1,t/a);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const a=e._x,r=e._y,s=e._z,o=e._w,n=t._x,l=t._y,c=t._z,h=t._w;return this._x=a*h+o*n+r*c-s*l,this._y=r*h+o*l+s*n-a*c,this._z=s*h+o*c+a*l-r*n,this._w=o*h-a*n-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const a=this._x,r=this._y,s=this._z,o=this._w;let n=o*e._w+a*e._x+r*e._y+s*e._z;if(n<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,n=-n):this.copy(e),n>=1)return this._w=o,this._x=a,this._y=r,this._z=s,this;const l=1-n*n;if(l<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*a+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,n),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=a*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,a){return this.copy(e).slerp(t,a)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),a=Math.random(),r=Math.sqrt(1-a),s=Math.sqrt(a);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,a=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=a}set(e,t,a){return a===void 0&&(a=this.z),this.x=e,this.y=t,this.z=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,a=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*a+s[6]*r,this.y=s[1]*t+s[4]*a+s[7]*r,this.z=s[2]*t+s[5]*a+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,a=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*a+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*a+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*a+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*a+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,a=this.y,r=this.z,s=e.x,o=e.y,n=e.z,l=e.w,c=2*(o*r-n*a),h=2*(n*t-s*r),u=2*(s*a-o*t);return this.x=t+l*c+o*u-n*h,this.y=a+l*h+n*c-s*u,this.z=r+l*u+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,a=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*a+s[8]*r,this.y=s[1]*t+s[5]*a+s[9]*r,this.z=s[2]*t+s[6]*a+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Math.max(e,Math.min(t,a)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,a){return this.x=e.x+(t.x-e.x)*a,this.y=e.y+(t.y-e.y)*a,this.z=e.z+(t.z-e.z)*a,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const a=e.x,r=e.y,s=e.z,o=t.x,n=t.y,l=t.z;return this.x=r*l-s*n,this.y=s*o-a*l,this.z=a*n-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const a=e.dot(this)/t;return this.copy(e).multiplyScalar(a)}projectOnPlane(e){return Wl.copy(this).projectOnVector(e),this.sub(Wl)}reflect(e){return this.sub(Wl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const a=this.dot(e)/t;return Math.acos(Qt(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,a=this.y-e.y,r=this.z-e.z;return t*t+a*a+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,a){const r=Math.sin(t)*e;return this.x=r*Math.sin(a),this.y=Math.cos(t)*e,this.z=r*Math.cos(a),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,a){return this.x=e*Math.sin(t),this.y=a,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),a=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=a,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,a=Math.sqrt(1-t*t);return this.x=a*Math.cos(e),this.y=t,this.z=a*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Wl=new L,fu=new Xi;class ar{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,a=e.length;t<a;t+=3)this.expandByPoint(ji.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,a=e.count;t<a;t++)this.expandByPoint(ji.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,a=e.length;t<a;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const a=ji.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(a),this.max.copy(e).add(a),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const a=e.geometry;if(a!==void 0){const s=a.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,n=s.count;o<n;o++)e.isMesh===!0?e.getVertexPosition(o,ji):ji.fromBufferAttribute(s,o),ji.applyMatrix4(e.matrixWorld),this.expandByPoint(ji);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Eo.copy(e.boundingBox)):(a.boundingBox===null&&a.computeBoundingBox(),Eo.copy(a.boundingBox)),Eo.applyMatrix4(e.matrixWorld),this.union(Eo)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ji),ji.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,a;return e.normal.x>0?(t=e.normal.x*this.min.x,a=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,a=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,a+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,a+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,a+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,a+=e.normal.z*this.min.z),t<=-e.constant&&a>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ts),To.subVectors(this.max,Ts),Nr.subVectors(e.a,Ts),zr.subVectors(e.b,Ts),Br.subVectors(e.c,Ts),Oa.subVectors(zr,Nr),Na.subVectors(Br,zr),rr.subVectors(Nr,Br);let t=[0,-Oa.z,Oa.y,0,-Na.z,Na.y,0,-rr.z,rr.y,Oa.z,0,-Oa.x,Na.z,0,-Na.x,rr.z,0,-rr.x,-Oa.y,Oa.x,0,-Na.y,Na.x,0,-rr.y,rr.x,0];return!Xl(t,Nr,zr,Br,To)||(t=[1,0,0,0,1,0,0,0,1],!Xl(t,Nr,zr,Br,To))?!1:(Ao.crossVectors(Oa,Na),t=[Ao.x,Ao.y,Ao.z],Xl(t,Nr,zr,Br,To))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ji).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ji).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(va[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),va[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),va[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),va[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),va[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),va[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),va[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),va[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(va),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const va=[new L,new L,new L,new L,new L,new L,new L,new L],ji=new L,Eo=new ar,Nr=new L,zr=new L,Br=new L,Oa=new L,Na=new L,rr=new L,Ts=new L,To=new L,Ao=new L,sr=new L;function Xl(i,e,t,a,r){for(let s=0,o=i.length-3;s<=o;s+=3){sr.fromArray(i,s);const n=r.x*Math.abs(sr.x)+r.y*Math.abs(sr.y)+r.z*Math.abs(sr.z),l=e.dot(sr),c=t.dot(sr),h=a.dot(sr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>n)return!1}return!0}const o0=new ar,As=new L,jl=new L;class or{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const a=this.center;t!==void 0?a.copy(t):o0.setFromPoints(e).getCenter(a);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,a.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const a=this.center.distanceToSquared(e);return t.copy(e),a>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;As.subVectors(e,this.center);const t=As.lengthSq();if(t>this.radius*this.radius){const a=Math.sqrt(t),r=(a-this.radius)*.5;this.center.addScaledVector(As,r/a),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(As.copy(e.center).add(jl)),this.expandByPoint(As.copy(e.center).sub(jl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const _a=new L,ql=new L,Co=new L,za=new L,Yl=new L,Ro=new L,$l=new L;class Po{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_a)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const a=t.dot(this.direction);return a<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,a)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=_a.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_a.copy(this.origin).addScaledVector(this.direction,t),_a.distanceToSquared(e))}distanceSqToSegment(e,t,a,r){ql.copy(e).add(t).multiplyScalar(.5),Co.copy(t).sub(e).normalize(),za.copy(this.origin).sub(ql);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Co),n=za.dot(this.direction),l=-za.dot(Co),c=za.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*l-n,d=o*n-l,g=s*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+o*d+2*n)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+n)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+n)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*s+n)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+n)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+n)),f=-u*u+d*(d+2*l)+c;return a&&a.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ql).addScaledVector(Co,d),f}intersectSphere(e,t){_a.subVectors(e.center,this.origin);const a=_a.dot(this.direction),r=_a.dot(_a)-a*a,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),n=a-o,l=a+o;return l<0?null:n<0?this.at(l,t):this.at(n,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const a=-(this.origin.dot(e.normal)+e.constant)/t;return a>=0?a:null}intersectPlane(e,t){const a=this.distanceToPlane(e);return a===null?null:this.at(a,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let a,r,s,o,n,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(a=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(a=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),a>o||s>r||((s>a||isNaN(a))&&(a=s),(o<r||isNaN(r))&&(r=o),u>=0?(n=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(n=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),a>l||n>r)||((n>a||a!==a)&&(a=n),(l<r||r!==r)&&(r=l),r<0)?null:this.at(a>=0?a:r,t)}intersectsBox(e){return this.intersectBox(e,_a)!==null}intersectTriangle(e,t,a,r,s){Yl.subVectors(t,e),Ro.subVectors(a,e),$l.crossVectors(Yl,Ro);let o=this.direction.dot($l),n;if(o>0){if(r)return null;n=1}else if(o<0)n=-1,o=-o;else return null;za.subVectors(this.origin,e);const l=n*this.direction.dot(Ro.crossVectors(za,Ro));if(l<0)return null;const c=n*this.direction.dot(Yl.cross(za));if(c<0||l+c>o)return null;const h=-n*za.dot($l);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class nt{constructor(e,t,a,r,s,o,n,l,c,h,u,d,f,g,v,m){nt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,a,r,s,o,n,l,c,h,u,d,f,g,v,m)}set(e,t,a,r,s,o,n,l,c,h,u,d,f,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=a,p[12]=r,p[1]=s,p[5]=o,p[9]=n,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nt().fromArray(this.elements)}copy(e){const t=this.elements,a=e.elements;return t[0]=a[0],t[1]=a[1],t[2]=a[2],t[3]=a[3],t[4]=a[4],t[5]=a[5],t[6]=a[6],t[7]=a[7],t[8]=a[8],t[9]=a[9],t[10]=a[10],t[11]=a[11],t[12]=a[12],t[13]=a[13],t[14]=a[14],t[15]=a[15],this}copyPosition(e){const t=this.elements,a=e.elements;return t[12]=a[12],t[13]=a[13],t[14]=a[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,a){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this}makeBasis(e,t,a){return this.set(e.x,t.x,a.x,0,e.y,t.y,a.y,0,e.z,t.z,a.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,a=e.elements,r=1/kr.setFromMatrixColumn(e,0).length(),s=1/kr.setFromMatrixColumn(e,1).length(),o=1/kr.setFromMatrixColumn(e,2).length();return t[0]=a[0]*r,t[1]=a[1]*r,t[2]=a[2]*r,t[3]=0,t[4]=a[4]*s,t[5]=a[5]*s,t[6]=a[6]*s,t[7]=0,t[8]=a[8]*o,t[9]=a[9]*o,t[10]=a[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,a=e.x,r=e.y,s=e.z,o=Math.cos(a),n=Math.sin(a),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const d=o*h,f=o*u,g=n*h,v=n*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-v*c,t[9]=-n*l,t[2]=v-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d+v*n,t[4]=g*n-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-n,t[2]=f*n-g,t[6]=v+d*n,t[10]=o*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d-v*n,t[4]=-o*u,t[8]=g+f*n,t[1]=f+g*n,t[5]=o*h,t[9]=v-d*n,t[2]=-o*c,t[6]=n,t[10]=o*l}else if(e.order==="ZYX"){const d=o*h,f=o*u,g=n*h,v=n*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-g,t[2]=-c,t[6]=n*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,f=o*c,g=n*l,v=n*c;t[0]=l*h,t[4]=v-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-n*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-v*u}else if(e.order==="XZY"){const d=o*l,f=o*c,g=n*l,v=n*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=n*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(n0,e,l0)}lookAt(e,t,a){const r=this.elements;return Ei.subVectors(e,t),Ei.lengthSq()===0&&(Ei.z=1),Ei.normalize(),Ba.crossVectors(a,Ei),Ba.lengthSq()===0&&(Math.abs(a.z)===1?Ei.x+=1e-4:Ei.z+=1e-4,Ei.normalize(),Ba.crossVectors(a,Ei)),Ba.normalize(),Io.crossVectors(Ei,Ba),r[0]=Ba.x,r[4]=Io.x,r[8]=Ei.x,r[1]=Ba.y,r[5]=Io.y,r[9]=Ei.y,r[2]=Ba.z,r[6]=Io.z,r[10]=Ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const a=e.elements,r=t.elements,s=this.elements,o=a[0],n=a[4],l=a[8],c=a[12],h=a[1],u=a[5],d=a[9],f=a[13],g=a[2],v=a[6],m=a[10],p=a[14],y=a[3],S=a[7],M=a[11],U=a[15],T=r[0],R=r[4],I=r[8],E=r[12],w=r[1],D=r[5],W=r[9],V=r[13],Y=r[2],te=r[6],J=r[10],ce=r[14],$=r[3],fe=r[7],Ce=r[11],je=r[15];return s[0]=o*T+n*w+l*Y+c*$,s[4]=o*R+n*D+l*te+c*fe,s[8]=o*I+n*W+l*J+c*Ce,s[12]=o*E+n*V+l*ce+c*je,s[1]=h*T+u*w+d*Y+f*$,s[5]=h*R+u*D+d*te+f*fe,s[9]=h*I+u*W+d*J+f*Ce,s[13]=h*E+u*V+d*ce+f*je,s[2]=g*T+v*w+m*Y+p*$,s[6]=g*R+v*D+m*te+p*fe,s[10]=g*I+v*W+m*J+p*Ce,s[14]=g*E+v*V+m*ce+p*je,s[3]=y*T+S*w+M*Y+U*$,s[7]=y*R+S*D+M*te+U*fe,s[11]=y*I+S*W+M*J+U*Ce,s[15]=y*E+S*V+M*ce+U*je,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],a=e[4],r=e[8],s=e[12],o=e[1],n=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+s*l*u-r*c*u-s*n*d+a*c*d+r*n*f-a*l*f)+v*(+t*l*f-t*c*d+s*o*d-r*o*f+r*c*h-s*l*h)+m*(+t*c*u-t*n*f-s*o*u+a*o*f+s*n*h-a*c*h)+p*(-r*n*h-t*l*u+t*n*d+r*o*u-a*o*d+a*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,a){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=a),this}invert(){const e=this.elements,t=e[0],a=e[1],r=e[2],s=e[3],o=e[4],n=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],y=u*m*c-v*d*c+v*l*f-n*m*f-u*l*p+n*d*p,S=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,M=h*v*c-g*u*c+g*n*f-o*v*f-h*n*p+o*u*p,U=g*u*l-h*v*l-g*n*d+o*v*d+h*n*m-o*u*m,T=t*y+a*S+r*M+s*U;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/T;return e[0]=y*R,e[1]=(v*d*s-u*m*s-v*r*f+a*m*f+u*r*p-a*d*p)*R,e[2]=(n*m*s-v*l*s+v*r*c-a*m*c-n*r*p+a*l*p)*R,e[3]=(u*l*s-n*d*s-u*r*c+a*d*c+n*r*f-a*l*f)*R,e[4]=S*R,e[5]=(h*m*s-g*d*s+g*r*f-t*m*f-h*r*p+t*d*p)*R,e[6]=(g*l*s-o*m*s-g*r*c+t*m*c+o*r*p-t*l*p)*R,e[7]=(o*d*s-h*l*s+h*r*c-t*d*c-o*r*f+t*l*f)*R,e[8]=M*R,e[9]=(g*u*s-h*v*s-g*a*f+t*v*f+h*a*p-t*u*p)*R,e[10]=(o*v*s-g*n*s+g*a*c-t*v*c-o*a*p+t*n*p)*R,e[11]=(h*n*s-o*u*s-h*a*c+t*u*c+o*a*f-t*n*f)*R,e[12]=U*R,e[13]=(h*v*r-g*u*r+g*a*d-t*v*d-h*a*m+t*u*m)*R,e[14]=(g*n*r-o*v*r-g*a*l+t*v*l+o*a*m-t*n*m)*R,e[15]=(o*u*r-h*n*r+h*a*l-t*u*l-o*a*d+t*n*d)*R,this}scale(e){const t=this.elements,a=e.x,r=e.y,s=e.z;return t[0]*=a,t[4]*=r,t[8]*=s,t[1]*=a,t[5]*=r,t[9]*=s,t[2]*=a,t[6]*=r,t[10]*=s,t[3]*=a,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],a=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,a,r))}makeTranslation(e,t,a){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,a,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),a=Math.sin(e);return this.set(1,0,0,0,0,t,-a,0,0,a,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),a=Math.sin(e);return this.set(t,0,a,0,0,1,0,0,-a,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),a=Math.sin(e);return this.set(t,-a,0,0,a,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const a=Math.cos(t),r=Math.sin(t),s=1-a,o=e.x,n=e.y,l=e.z,c=s*o,h=s*n;return this.set(c*o+a,c*n-r*l,c*l+r*n,0,c*n+r*l,h*n+a,h*l-r*o,0,c*l-r*n,h*l+r*o,s*l*l+a,0,0,0,0,1),this}makeScale(e,t,a){return this.set(e,0,0,0,0,t,0,0,0,0,a,0,0,0,0,1),this}makeShear(e,t,a,r,s,o){return this.set(1,a,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,a){const r=this.elements,s=t._x,o=t._y,n=t._z,l=t._w,c=s+s,h=o+o,u=n+n,d=s*c,f=s*h,g=s*u,v=o*h,m=o*u,p=n*u,y=l*c,S=l*h,M=l*u,U=a.x,T=a.y,R=a.z;return r[0]=(1-(v+p))*U,r[1]=(f+M)*U,r[2]=(g-S)*U,r[3]=0,r[4]=(f-M)*T,r[5]=(1-(d+p))*T,r[6]=(m+y)*T,r[7]=0,r[8]=(g+S)*R,r[9]=(m-y)*R,r[10]=(1-(d+v))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,a){const r=this.elements;let s=kr.set(r[0],r[1],r[2]).length();const o=kr.set(r[4],r[5],r[6]).length(),n=kr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],qi.copy(this);const l=1/s,c=1/o,h=1/n;return qi.elements[0]*=l,qi.elements[1]*=l,qi.elements[2]*=l,qi.elements[4]*=c,qi.elements[5]*=c,qi.elements[6]*=c,qi.elements[8]*=h,qi.elements[9]*=h,qi.elements[10]*=h,t.setFromRotationMatrix(qi),a.x=s,a.y=o,a.z=n,this}makePerspective(e,t,a,r,s,o,n=ma){const l=this.elements,c=2*s/(t-e),h=2*s/(a-r),u=(t+e)/(t-e),d=(a+r)/(a-r);let f,g;if(n===ma)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(n===bo)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+n);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,a,r,s,o,n=ma){const l=this.elements,c=1/(t-e),h=1/(a-r),u=1/(o-s),d=(t+e)*c,f=(a+r)*h;let g,v;if(n===ma)g=(o+s)*u,v=-2*u;else if(n===bo)g=s*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+n);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,a=e.elements;for(let r=0;r<16;r++)if(t[r]!==a[r])return!1;return!0}fromArray(e,t=0){for(let a=0;a<16;a++)this.elements[a]=e[a+t];return this}toArray(e=[],t=0){const a=this.elements;return e[t]=a[0],e[t+1]=a[1],e[t+2]=a[2],e[t+3]=a[3],e[t+4]=a[4],e[t+5]=a[5],e[t+6]=a[6],e[t+7]=a[7],e[t+8]=a[8],e[t+9]=a[9],e[t+10]=a[10],e[t+11]=a[11],e[t+12]=a[12],e[t+13]=a[13],e[t+14]=a[14],e[t+15]=a[15],e}}const kr=new L,qi=new nt,n0=new L(0,0,0),l0=new L(1,1,1),Ba=new L,Io=new L,Ei=new L,pu=new nt,mu=new Xi;class Ni{constructor(e=0,t=0,a=0,r=Ni.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=a,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,a,r=this._order){return this._x=e,this._y=t,this._z=a,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,a=!0){const r=e.elements,s=r[0],o=r[4],n=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Qt(n,-1,1)),Math.abs(n)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(n,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(n,f));break;case"XZY":this._z=Math.asin(-Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(n,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,a===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,a){return pu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pu,t,a)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mu.setFromEuler(this),this.setFromQuaternion(mu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ni.DEFAULT_ORDER="XYZ";class Zl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let c0=0;const gu=new L,Fr=new Xi,xa=new nt,Lo=new L,Cs=new L,h0=new L,u0=new Xi,vu=new L(1,0,0),_u=new L(0,1,0),xu=new L(0,0,1),yu={type:"added"},d0={type:"removed"},Hr={type:"childadded",child:null},Jl={type:"childremoved",child:null};class Yt extends Ur{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=aa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Yt.DEFAULT_UP.clone();const e=new L,t=new Ni,a=new Xi,r=new L(1,1,1);function s(){a.setFromEuler(t,!1)}function o(){t.setFromQuaternion(a,void 0,!1)}t._onChange(s),a._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new nt},normalMatrix:{value:new st}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=Yt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fr.setFromAxisAngle(e,t),this.quaternion.multiply(Fr),this}rotateOnWorldAxis(e,t){return Fr.setFromAxisAngle(e,t),this.quaternion.premultiply(Fr),this}rotateX(e){return this.rotateOnAxis(vu,e)}rotateY(e){return this.rotateOnAxis(_u,e)}rotateZ(e){return this.rotateOnAxis(xu,e)}translateOnAxis(e,t){return gu.copy(e).applyQuaternion(this.quaternion),this.position.add(gu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vu,e)}translateY(e){return this.translateOnAxis(_u,e)}translateZ(e){return this.translateOnAxis(xu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xa.copy(this.matrixWorld).invert())}lookAt(e,t,a){e.isVector3?Lo.copy(e):Lo.set(e,t,a);const r=this.parent;this.updateWorldMatrix(!0,!1),Cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xa.lookAt(Cs,Lo,this.up):xa.lookAt(Lo,Cs,this.up),this.quaternion.setFromRotationMatrix(xa),r&&(xa.extractRotation(r.matrixWorld),Fr.setFromRotationMatrix(xa),this.quaternion.premultiply(Fr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yu),Hr.child=e,this.dispatchEvent(Hr),Hr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(d0),Jl.child=e,this.dispatchEvent(Jl),Jl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xa.multiply(e.parent.matrixWorld)),e.applyMatrix4(xa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yu),Hr.child=e,this.dispatchEvent(Hr),Hr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let a=0,r=this.children.length;a<r;a++){const s=this.children[a].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,a=[]){this[e]===t&&a.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,a);return a}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,e,h0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,u0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let a=0,r=t.length;a<r;a++)t[a].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let a=0,r=t.length;a<r;a++)t[a].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let a=0,r=t.length;a<r;a++)t[a].updateMatrixWorld(e)}updateWorldMatrix(e,t){const a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",a={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(n=>({boxInitialized:n.boxInitialized,boxMin:n.box.min.toArray(),boxMax:n.box.max.toArray(),sphereInitialized:n.sphereInitialized,sphereRadius:n.sphere.radius,sphereCenter:n.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(n,l){return n[l.uuid]===void 0&&(n[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const n=this.geometry.parameters;if(n!==void 0&&n.shapes!==void 0){const l=n.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const n=[];for(let l=0,c=this.material.length;l<c;l++)n.push(s(e.materials,this.material[l]));r.material=n}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let n=0;n<this.children.length;n++)r.children.push(this.children[n].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let n=0;n<this.animations.length;n++){const l=this.animations[n];r.animations.push(s(e.animations,l))}}if(t){const n=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);n.length>0&&(a.geometries=n),l.length>0&&(a.materials=l),c.length>0&&(a.textures=c),h.length>0&&(a.images=h),u.length>0&&(a.shapes=u),d.length>0&&(a.skeletons=d),f.length>0&&(a.animations=f),g.length>0&&(a.nodes=g)}return a.object=r,a;function o(n){const l=[];for(const c in n){const h=n[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let a=0;a<e.children.length;a++){const r=e.children[a];this.add(r.clone())}return this}}Yt.DEFAULT_UP=new L(0,1,0),Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Yi=new L,ya=new L,Kl=new L,Ma=new L,Gr=new L,Vr=new L,Mu=new L,Ql=new L,ec=new L,tc=new L,ic=new Et,ac=new Et,rc=new Et;class Bi{constructor(e=new L,t=new L,a=new L){this.a=e,this.b=t,this.c=a}static getNormal(e,t,a,r){r.subVectors(a,t),Yi.subVectors(e,t),r.cross(Yi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,a,r,s){Yi.subVectors(r,t),ya.subVectors(a,t),Kl.subVectors(e,t);const o=Yi.dot(Yi),n=Yi.dot(ya),l=Yi.dot(Kl),c=ya.dot(ya),h=ya.dot(Kl),u=o*c-n*n;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-n*h)*d,g=(o*h-n*l)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,a,r){return this.getBarycoord(e,t,a,r,Ma)===null?!1:Ma.x>=0&&Ma.y>=0&&Ma.x+Ma.y<=1}static getInterpolation(e,t,a,r,s,o,n,l){return this.getBarycoord(e,t,a,r,Ma)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ma.x),l.addScaledVector(o,Ma.y),l.addScaledVector(n,Ma.z),l)}static getInterpolatedAttribute(e,t,a,r,s,o){return ic.setScalar(0),ac.setScalar(0),rc.setScalar(0),ic.fromBufferAttribute(e,t),ac.fromBufferAttribute(e,a),rc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(ic,s.x),o.addScaledVector(ac,s.y),o.addScaledVector(rc,s.z),o}static isFrontFacing(e,t,a,r){return Yi.subVectors(a,t),ya.subVectors(e,t),Yi.cross(ya).dot(r)<0}set(e,t,a){return this.a.copy(e),this.b.copy(t),this.c.copy(a),this}setFromPointsAndIndices(e,t,a,r){return this.a.copy(e[t]),this.b.copy(e[a]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,a,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,a),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yi.subVectors(this.c,this.b),ya.subVectors(this.a,this.b),Yi.cross(ya).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Bi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Bi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,a,r,s){return Bi.getInterpolation(e,this.a,this.b,this.c,t,a,r,s)}containsPoint(e){return Bi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Bi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const a=this.a,r=this.b,s=this.c;let o,n;Gr.subVectors(r,a),Vr.subVectors(s,a),Ql.subVectors(e,a);const l=Gr.dot(Ql),c=Vr.dot(Ql);if(l<=0&&c<=0)return t.copy(a);ec.subVectors(e,r);const h=Gr.dot(ec),u=Vr.dot(ec);if(h>=0&&u<=h)return t.copy(r);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(a).addScaledVector(Gr,o);tc.subVectors(e,s);const f=Gr.dot(tc),g=Vr.dot(tc);if(g>=0&&f<=g)return t.copy(s);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return n=c/(c-g),t.copy(a).addScaledVector(Vr,n);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Mu.subVectors(s,r),n=(u-h)/(u-h+(f-g)),t.copy(r).addScaledVector(Mu,n);const p=1/(m+v+d);return o=v*p,n=d*p,t.copy(a).addScaledVector(Gr,o).addScaledVector(Vr,n)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ka={h:0,s:0,l:0},Uo={h:0,s:0,l:0};function sc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Le{constructor(e,t,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,a)}set(e,t,a){if(t===void 0&&a===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,a);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.toWorkingColorSpace(this,t),this}setRGB(e,t,a,r=dt.workingColorSpace){return this.r=e,this.g=t,this.b=a,dt.toWorkingColorSpace(this,r),this}setHSL(e,t,a,r=dt.workingColorSpace){if(e=Hl(e,1),t=Qt(t,0,1),a=Qt(a,0,1),t===0)this.r=this.g=this.b=a;else{const s=a<=.5?a*(1+t):a+t-a*t,o=2*a-s;this.r=sc(o,s,e+1/3),this.g=sc(o,s,e),this.b=sc(o,s,e-1/3)}return dt.toWorkingColorSpace(this,r),this}setStyle(e,t=Ct){function a(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],n=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(n))return a(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(n))return a(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(n))return a(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){const a=Su[e.toLowerCase()];return a!==void 0?this.setHex(a,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ga(e.r),this.g=ga(e.g),this.b=ga(e.b),this}copyLinearToSRGB(e){return this.r=Dr(e.r),this.g=Dr(e.g),this.b=Dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return dt.fromWorkingColorSpace(li.copy(this),e),Math.round(Qt(li.r*255,0,255))*65536+Math.round(Qt(li.g*255,0,255))*256+Math.round(Qt(li.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.fromWorkingColorSpace(li.copy(this),t);const a=li.r,r=li.g,s=li.b,o=Math.max(a,r,s),n=Math.min(a,r,s);let l,c;const h=(n+o)/2;if(n===o)l=0,c=0;else{const u=o-n;switch(c=h<=.5?u/(o+n):u/(2-o-n),o){case a:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-a)/u+2;break;case s:l=(a-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.fromWorkingColorSpace(li.copy(this),t),e.r=li.r,e.g=li.g,e.b=li.b,e}getStyle(e=Ct){dt.fromWorkingColorSpace(li.copy(this),e);const t=li.r,a=li.g,r=li.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${a.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(a*255)},${Math.round(r*255)})`}offsetHSL(e,t,a){return this.getHSL(ka),this.setHSL(ka.h+e,ka.s+t,ka.l+a)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,a){return this.r=e.r+(t.r-e.r)*a,this.g=e.g+(t.g-e.g)*a,this.b=e.b+(t.b-e.b)*a,this}lerpHSL(e,t){this.getHSL(ka),e.getHSL(Uo);const a=ws(ka.h,Uo.h,t),r=ws(ka.s,Uo.s,t),s=ws(ka.l,Uo.l,t);return this.setHSL(a,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,a=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*a+s[6]*r,this.g=s[1]*t+s[4]*a+s[7]*r,this.b=s[2]*t+s[5]*a+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const li=new Le;Le.NAMES=Su;let f0=0;class Fa extends Ur{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=aa(),this.name="",this.blending=Hi,this.side=La,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yn,this.blendDst=$n,this.blendEquation=Ja,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lr,this.stencilZFail=Lr,this.stencilZPass=Lr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const a=e[t];if(a===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(a):r&&r.isVector3&&a&&a.isVector3?r.copy(a):this[t]=a}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const a={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.color&&this.color.isColor&&(a.color=this.color.getHex()),this.roughness!==void 0&&(a.roughness=this.roughness),this.metalness!==void 0&&(a.metalness=this.metalness),this.sheen!==void 0&&(a.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(a.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(a.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(a.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(a.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(a.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(a.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(a.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(a.shininess=this.shininess),this.clearcoat!==void 0&&(a.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(a.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(a.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(a.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,a.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(a.dispersion=this.dispersion),this.iridescence!==void 0&&(a.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(a.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(a.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(a.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(a.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(a.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(a.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(a.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(a.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(a.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(a.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(a.lightMap=this.lightMap.toJSON(e).uuid,a.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(a.aoMap=this.aoMap.toJSON(e).uuid,a.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(a.bumpMap=this.bumpMap.toJSON(e).uuid,a.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(a.normalMap=this.normalMap.toJSON(e).uuid,a.normalMapType=this.normalMapType,a.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(a.displacementMap=this.displacementMap.toJSON(e).uuid,a.displacementScale=this.displacementScale,a.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(a.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(a.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(a.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(a.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(a.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(a.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(a.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(a.combine=this.combine)),this.envMapRotation!==void 0&&(a.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(a.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(a.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(a.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(a.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(a.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(a.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(a.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(a.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(a.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(a.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(a.size=this.size),this.shadowSide!==null&&(a.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(a.sizeAttenuation=this.sizeAttenuation),this.blending!==Hi&&(a.blending=this.blending),this.side!==La&&(a.side=this.side),this.vertexColors===!0&&(a.vertexColors=!0),this.opacity<1&&(a.opacity=this.opacity),this.transparent===!0&&(a.transparent=!0),this.blendSrc!==Yn&&(a.blendSrc=this.blendSrc),this.blendDst!==$n&&(a.blendDst=this.blendDst),this.blendEquation!==Ja&&(a.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(a.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(a.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(a.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(a.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(a.blendAlpha=this.blendAlpha),this.depthFunc!==Er&&(a.depthFunc=this.depthFunc),this.depthTest===!1&&(a.depthTest=this.depthTest),this.depthWrite===!1&&(a.depthWrite=this.depthWrite),this.colorWrite===!1&&(a.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(a.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==eu&&(a.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(a.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(a.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Lr&&(a.stencilFail=this.stencilFail),this.stencilZFail!==Lr&&(a.stencilZFail=this.stencilZFail),this.stencilZPass!==Lr&&(a.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(a.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(a.rotation=this.rotation),this.polygonOffset===!0&&(a.polygonOffset=!0),this.polygonOffsetFactor!==0&&(a.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(a.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(a.linewidth=this.linewidth),this.dashSize!==void 0&&(a.dashSize=this.dashSize),this.gapSize!==void 0&&(a.gapSize=this.gapSize),this.scale!==void 0&&(a.scale=this.scale),this.dithering===!0&&(a.dithering=!0),this.alphaTest>0&&(a.alphaTest=this.alphaTest),this.alphaHash===!0&&(a.alphaHash=!0),this.alphaToCoverage===!0&&(a.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(a.premultipliedAlpha=!0),this.forceSinglePass===!0&&(a.forceSinglePass=!0),this.wireframe===!0&&(a.wireframe=!0),this.wireframeLinewidth>1&&(a.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(a.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(a.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(a.flatShading=!0),this.visible===!1&&(a.visible=!1),this.toneMapped===!1&&(a.toneMapped=!1),this.fog===!1&&(a.fog=!1),Object.keys(this.userData).length>0&&(a.userData=this.userData);function r(s){const o=[];for(const n in s){const l=s[n];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(a.textures=s),o.length>0&&(a.images=o)}return a}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let a=null;if(t!==null){const r=t.length;a=new Array(r);for(let s=0;s!==r;++s)a[s]=t[s].clone()}return this.clippingPlanes=a,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Oe extends Fa{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=Gh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const jt=new L,Do=new le;class Vt{constructor(e,t,a=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=a,this.usage=Fl,this.updateRanges=[],this.gpuType=ia,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,a){e*=this.itemSize,a*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[a+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,a=this.count;t<a;t++)Do.fromBufferAttribute(this,t),Do.applyMatrix3(e),this.setXY(t,Do.x,Do.y);else if(this.itemSize===3)for(let t=0,a=this.count;t<a;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,a=this.count;t<a;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,a=this.count;t<a;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,a=this.count;t<a;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let a=this.array[e*this.itemSize+t];return this.normalized&&(a=Wi(a,this.array)),a}setComponent(e,t,a){return this.normalized&&(a=Mt(a,this.array)),this.array[e*this.itemSize+t]=a,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Wi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Wi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Wi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Wi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,a){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),a=Mt(a,this.array)),this.array[e+0]=t,this.array[e+1]=a,this}setXYZ(e,t,a,r){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),a=Mt(a,this.array),r=Mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=a,this.array[e+2]=r,this}setXYZW(e,t,a,r,s){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),a=Mt(a,this.array),r=Mt(r,this.array),s=Mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=a,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Fl&&(e.usage=this.usage),e}}class wu extends Vt{constructor(e,t,a){super(new Uint16Array(e),t,a)}}class bu extends Vt{constructor(e,t,a){super(new Uint32Array(e),t,a)}}class lt extends Vt{constructor(e,t,a){super(new Float32Array(e),t,a)}}let p0=0;const Di=new nt,oc=new Yt,Wr=new L,Ti=new ar,Rs=new ar,ei=new L;class At extends Ur{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=aa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ru(e)?bu:wu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,a=0){this.groups.push({start:e,count:t,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const a=this.attributes.normal;if(a!==void 0){const s=new st().getNormalMatrix(e);a.applyNormalMatrix(s),a.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Di.makeRotationFromQuaternion(e),this.applyMatrix4(Di),this}rotateX(e){return Di.makeRotationX(e),this.applyMatrix4(Di),this}rotateY(e){return Di.makeRotationY(e),this.applyMatrix4(Di),this}rotateZ(e){return Di.makeRotationZ(e),this.applyMatrix4(Di),this}translate(e,t,a){return Di.makeTranslation(e,t,a),this.applyMatrix4(Di),this}scale(e,t,a){return Di.makeScale(e,t,a),this.applyMatrix4(Di),this}lookAt(e){return oc.lookAt(e),oc.updateMatrix(),this.applyMatrix4(oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wr).negate(),this.translate(Wr.x,Wr.y,Wr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const a=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];a.push(o.x,o.y,o.z||0)}this.setAttribute("position",new lt(a,3))}else{for(let a=0,r=t.count;a<r;a++){const s=e[a];t.setXYZ(a,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ar);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const s=t[a];Ti.setFromBufferAttribute(s),this.morphTargetsRelative?(ei.addVectors(this.boundingBox.min,Ti.min),this.boundingBox.expandByPoint(ei),ei.addVectors(this.boundingBox.max,Ti.max),this.boundingBox.expandByPoint(ei)):(this.boundingBox.expandByPoint(Ti.min),this.boundingBox.expandByPoint(Ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new or);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const a=this.boundingSphere.center;if(Ti.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const n=t[s];Rs.setFromBufferAttribute(n),this.morphTargetsRelative?(ei.addVectors(Ti.min,Rs.min),Ti.expandByPoint(ei),ei.addVectors(Ti.max,Rs.max),Ti.expandByPoint(ei)):(Ti.expandByPoint(Rs.min),Ti.expandByPoint(Rs.max))}Ti.getCenter(a);let r=0;for(let s=0,o=e.count;s<o;s++)ei.fromBufferAttribute(e,s),r=Math.max(r,a.distanceToSquared(ei));if(t)for(let s=0,o=t.length;s<o;s++){const n=t[s],l=this.morphTargetsRelative;for(let c=0,h=n.count;c<h;c++)ei.fromBufferAttribute(n,c),l&&(Wr.fromBufferAttribute(e,c),ei.add(Wr)),r=Math.max(r,a.distanceToSquared(ei))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const a=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Vt(new Float32Array(4*a.count),4));const o=this.getAttribute("tangent"),n=[],l=[];for(let I=0;I<a.count;I++)n[I]=new L,l[I]=new L;const c=new L,h=new L,u=new L,d=new le,f=new le,g=new le,v=new L,m=new L;function p(I,E,w){c.fromBufferAttribute(a,I),h.fromBufferAttribute(a,E),u.fromBufferAttribute(a,w),d.fromBufferAttribute(s,I),f.fromBufferAttribute(s,E),g.fromBufferAttribute(s,w),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const D=1/(f.x*g.y-g.x*f.y);isFinite(D)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(D),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(D),n[I].add(v),n[E].add(v),n[w].add(v),l[I].add(m),l[E].add(m),l[w].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let I=0,E=y.length;I<E;++I){const w=y[I],D=w.start,W=w.count;for(let V=D,Y=D+W;V<Y;V+=3)p(e.getX(V+0),e.getX(V+1),e.getX(V+2))}const S=new L,M=new L,U=new L,T=new L;function R(I){U.fromBufferAttribute(r,I),T.copy(U);const E=n[I];S.copy(E),S.sub(U.multiplyScalar(U.dot(E))).normalize(),M.crossVectors(T,E);const w=M.dot(l[I])<0?-1:1;o.setXYZW(I,S.x,S.y,S.z,w)}for(let I=0,E=y.length;I<E;++I){const w=y[I],D=w.start,W=w.count;for(let V=D,Y=D+W;V<Y;V+=3)R(e.getX(V+0)),R(e.getX(V+1)),R(e.getX(V+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let a=this.getAttribute("normal");if(a===void 0)a=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",a);else for(let d=0,f=a.count;d<f;d++)a.setXYZ(d,0,0,0);const r=new L,s=new L,o=new L,n=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.fromBufferAttribute(a,g),l.fromBufferAttribute(a,v),c.fromBufferAttribute(a,m),n.add(h),l.add(h),c.add(h),a.setXYZ(g,n.x,n.y,n.z),a.setXYZ(v,l.x,l.y,l.z),a.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.setXYZ(d+0,h.x,h.y,h.z),a.setXYZ(d+1,h.x,h.y,h.z),a.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,a=e.count;t<a;t++)ei.fromBufferAttribute(e,t),ei.normalize(),e.setXYZ(t,ei.x,ei.y,ei.z)}toNonIndexed(){function e(n,l){const c=n.array,h=n.itemSize,u=n.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){n.isInterleavedBufferAttribute?f=l[v]*n.data.stride+n.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Vt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new At,a=this.index.array,r=this.attributes;for(const n in r){const l=r[n],c=e(l,a);t.setAttribute(n,c)}const s=this.morphAttributes;for(const n in s){const l=[],c=s[n];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,a);l.push(f)}t.morphAttributes[n]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let n=0,l=o.length;n<l;n++){const c=o[n];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const a=this.attributes;for(const l in a){const c=a[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const n=this.boundingSphere;return n!==null&&(e.data.boundingSphere={center:n.center.toArray(),radius:n.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const a=e.index;a!==null&&this.setIndex(a.clone(t));const r=e.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const n=e.boundingBox;n!==null&&(this.boundingBox=n.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Eu=new nt,nr=new Po,Oo=new or,Tu=new L,No=new L,zo=new L,Bo=new L,nc=new L,ko=new L,Au=new L,Fo=new L;class K extends Yt{constructor(e=new At,t=new Oe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const a=e[t[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=a.length;r<s;r++){const o=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const a=this.geometry,r=a.attributes.position,s=a.morphAttributes.position,o=a.morphTargetsRelative;t.fromBufferAttribute(r,e);const n=this.morphTargetInfluences;if(s&&n){ko.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=n[l],u=s[l];h!==0&&(nc.fromBufferAttribute(u,e),o?ko.addScaledVector(nc,h):ko.addScaledVector(nc.sub(t),h))}t.add(ko)}return t}raycast(e,t){const a=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(a.boundingSphere===null&&a.computeBoundingSphere(),Oo.copy(a.boundingSphere),Oo.applyMatrix4(s),nr.copy(e.ray).recast(e.near),!(Oo.containsPoint(nr.origin)===!1&&(nr.intersectSphere(Oo,Tu)===null||nr.origin.distanceToSquared(Tu)>(e.far-e.near)**2))&&(Eu.copy(s).invert(),nr.copy(e.ray).applyMatrix4(Eu),!(a.boundingBox!==null&&nr.intersectsBox(a.boundingBox)===!1)&&this._computeIntersections(e,t,nr)))}_computeIntersections(e,t,a){let r;const s=this.geometry,o=this.material,n=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(n!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),S=Math.min(n.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,U=S;M<U;M+=3){const T=n.getX(M),R=n.getX(M+1),I=n.getX(M+2);r=Ho(this,p,e,a,c,h,u,T,R,I),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),v=Math.min(n.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const y=n.getX(m),S=n.getX(m+1),M=n.getX(m+2);r=Ho(this,o,e,a,c,h,u,y,S,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,U=S;M<U;M+=3){const T=M,R=M+1,I=M+2;r=Ho(this,p,e,a,c,h,u,T,R,I),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const y=m,S=m+1,M=m+2;r=Ho(this,o,e,a,c,h,u,y,S,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function m0(i,e,t,a,r,s,o,n){let l;if(e.side===fi?l=a.intersectTriangle(o,s,r,!0,n):l=a.intersectTriangle(r,s,o,e.side===La,n),l===null)return null;Fo.copy(n),Fo.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Fo);return c<t.near||c>t.far?null:{distance:c,point:Fo.clone(),object:i}}function Ho(i,e,t,a,r,s,o,n,l,c){i.getVertexPosition(n,No),i.getVertexPosition(l,zo),i.getVertexPosition(c,Bo);const h=m0(i,e,t,a,No,zo,Bo,Au);if(h){const u=new L;Bi.getBarycoord(Au,No,zo,Bo,u),r&&(h.uv=Bi.getInterpolatedAttribute(r,n,l,c,u,new le)),s&&(h.uv1=Bi.getInterpolatedAttribute(s,n,l,c,u,new le)),o&&(h.normal=Bi.getInterpolatedAttribute(o,n,l,c,u,new L),h.normal.dot(a.direction)>0&&h.normal.multiplyScalar(-1));const d={a:n,b:l,c,normal:new L,materialIndex:0};Bi.getNormal(No,zo,Bo,d.normal),h.face=d,h.barycoord=u}return h}class qt extends At{constructor(e=1,t=1,a=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:a,widthSegments:r,heightSegments:s,depthSegments:o};const n=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,a,t,e,o,s,0),g("z","y","x",1,-1,a,t,-e,o,s,1),g("x","z","y",1,1,e,a,t,r,o,2),g("x","z","y",1,-1,e,a,-t,r,o,3),g("x","y","z",1,-1,e,t,a,r,s,4),g("x","y","z",-1,-1,e,t,-a,r,s,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(u,2));function g(v,m,p,y,S,M,U,T,R,I,E){const w=M/R,D=U/I,W=M/2,V=U/2,Y=T/2,te=R+1,J=I+1;let ce=0,$=0;const fe=new L;for(let Ce=0;Ce<J;Ce++){const je=Ce*D-V;for(let Je=0;Je<te;Je++){const ut=Je*w-W;fe[v]=ut*y,fe[m]=je*S,fe[p]=Y,c.push(fe.x,fe.y,fe.z),fe[v]=0,fe[m]=0,fe[p]=T>0?1:-1,h.push(fe.x,fe.y,fe.z),u.push(Je/R),u.push(1-Ce/I),ce+=1}}for(let Ce=0;Ce<I;Ce++)for(let je=0;je<R;je++){const Je=d+je+te*Ce,ut=d+je+te*(Ce+1),Q=d+(je+1)+te*(Ce+1),pe=d+(je+1)+te*Ce;l.push(Je,ut,pe),l.push(ut,Q,pe),$+=6}n.addGroup(f,$,E),f+=$,d+=ce}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Xr(i){const e={};for(const t in i){e[t]={};for(const a in i[t]){const r=i[t][a];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][a]=null):e[t][a]=r.clone():Array.isArray(r)?e[t][a]=r.slice():e[t][a]=r}}return e}function pi(i){const e={};for(let t=0;t<i.length;t++){const a=Xr(i[t]);for(const r in a)e[r]=a[r]}return e}function g0(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Cu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}const v0={clone:Xr,merge:pi};var _0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,x0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Bt extends Fa{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_0,this.fragmentShader=x0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xr(e.uniforms),this.uniformsGroups=g0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const a={};for(const r in this.extensions)this.extensions[r]===!0&&(a[r]=!0);return Object.keys(a).length>0&&(t.extensions=a),t}}class Ru extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=ma}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ha=new L,Pu=new le,Iu=new le;class Ai extends Ru{constructor(e=50,t=1,a=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=a,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ss*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ms*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ss*2*Math.atan(Math.tan(Ms*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,a){Ha.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ha.x,Ha.y).multiplyScalar(-e/Ha.z),Ha.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(Ha.x,Ha.y).multiplyScalar(-e/Ha.z)}getViewSize(e,t){return this.getViewBounds(e,Pu,Iu),t.subVectors(Iu,Pu)}setViewOffset(e,t,a,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=a,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ms*.5*this.fov)/this.zoom,a=2*t,r=this.aspect*a,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*a/c,r*=o.width/l,a*=o.height/c}const n=this.filmOffset;n!==0&&(s+=e*n/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-a,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const jr=-90,qr=1;class y0 extends Yt{constructor(e,t,a){super(),this.type="CubeCamera",this.renderTarget=a,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Ai(jr,qr,e,t);r.layers=this.layers,this.add(r);const s=new Ai(jr,qr,e,t);s.layers=this.layers,this.add(s);const o=new Ai(jr,qr,e,t);o.layers=this.layers,this.add(o);const n=new Ai(jr,qr,e,t);n.layers=this.layers,this.add(n);const l=new Ai(jr,qr,e,t);l.layers=this.layers,this.add(l);const c=new Ai(jr,qr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[a,r,s,o,n,l]=t;for(const c of t)this.remove(c);if(e===ma)a.up.set(0,1,0),a.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),n.up.set(0,1,0),n.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===bo)a.up.set(0,-1,0),a.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),n.up.set(0,-1,0),n.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:a,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,n,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=a.texture.generateMipmaps;a.texture.generateMipmaps=!1,e.setRenderTarget(a,0,r),e.render(t,s),e.setRenderTarget(a,1,r),e.render(t,o),e.setRenderTarget(a,2,r),e.render(t,n),e.setRenderTarget(a,3,r),e.render(t,l),e.setRenderTarget(a,4,r),e.render(t,c),a.texture.generateMipmaps=v,e.setRenderTarget(a,5,r),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,a.texture.needsPMREMUpdate=!0}}class Lu extends si{constructor(e,t,a,r,s,o,n,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Tr,super(e,t,a,r,s,o,n,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class M0 extends ir{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const a={width:e,height:e,depth:1},r=[a,a,a,a,a,a];this.texture=new Lu(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ta}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const a={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new qt(5,5,5),s=new Bt({name:"CubemapFromEquirect",uniforms:Xr(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:fi,blending:Ua});s.uniforms.tEquirect.value=t;const o=new K(r,s),n=t.minFilter;return t.minFilter===Qa&&(t.minFilter=ta),new y0(1,10,this).update(e,o),t.minFilter=n,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,a,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,a,r);e.setRenderTarget(s)}}const lc=new L,S0=new L,w0=new st;class Sa{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,a,r){return this.normal.set(e,t,a),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,a){const r=lc.subVectors(a,t).cross(S0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const a=e.delta(lc),r=this.normal.dot(a);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(a,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),a=this.distanceToPoint(e.end);return t<0&&a>0||a<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const a=t||w0.getNormalMatrix(e),r=this.coplanarPoint(lc).applyMatrix4(e),s=this.normal.applyMatrix3(a).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const lr=new or,Go=new L;class cc{constructor(e=new Sa,t=new Sa,a=new Sa,r=new Sa,s=new Sa,o=new Sa){this.planes=[e,t,a,r,s,o]}set(e,t,a,r,s,o){const n=this.planes;return n[0].copy(e),n[1].copy(t),n[2].copy(a),n[3].copy(r),n[4].copy(s),n[5].copy(o),this}copy(e){const t=this.planes;for(let a=0;a<6;a++)t[a].copy(e.planes[a]);return this}setFromProjectionMatrix(e,t=ma){const a=this.planes,r=e.elements,s=r[0],o=r[1],n=r[2],l=r[3],c=r[4],h=r[5],u=r[6],d=r[7],f=r[8],g=r[9],v=r[10],m=r[11],p=r[12],y=r[13],S=r[14],M=r[15];if(a[0].setComponents(l-s,d-c,m-f,M-p).normalize(),a[1].setComponents(l+s,d+c,m+f,M+p).normalize(),a[2].setComponents(l+o,d+h,m+g,M+y).normalize(),a[3].setComponents(l-o,d-h,m-g,M-y).normalize(),a[4].setComponents(l-n,d-u,m-v,M-S).normalize(),t===ma)a[5].setComponents(l+n,d+u,m+v,M+S).normalize();else if(t===bo)a[5].setComponents(n,u,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),lr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),lr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(lr)}intersectsSprite(e){return lr.center.set(0,0,0),lr.radius=.7071067811865476,lr.applyMatrix4(e.matrixWorld),this.intersectsSphere(lr)}intersectsSphere(e){const t=this.planes,a=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(a)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let a=0;a<6;a++){const r=t[a];if(Go.x=r.normal.x>0?e.max.x:e.min.x,Go.y=r.normal.y>0?e.max.y:e.min.y,Go.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Go)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let a=0;a<6;a++)if(t[a].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Uu(){let i=null,e=!1,t=null,a=null;function r(s,o){t(s,o),a=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(a=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(a),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function b0(i){const e=new WeakMap;function t(n,l){const c=n.array,h=n.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),n.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)n.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:n.version,size:u}}function a(n,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,n),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(n){return n.isInterleavedBufferAttribute&&(n=n.data),e.get(n)}function s(n){n.isInterleavedBufferAttribute&&(n=n.data);const l=e.get(n);l&&(i.deleteBuffer(l.buffer),e.delete(n))}function o(n,l){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){const h=e.get(n);(!h||h.version<n.version)&&e.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}const c=e.get(n);if(c===void 0)e.set(n,t(n,l));else if(c.version<n.version){if(c.size!==n.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(c.buffer,n,l),c.version=n.version}}return{get:r,remove:s,update:o}}class Ze extends At{constructor(e=1,t=1,a=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:a,heightSegments:r};const s=e/2,o=t/2,n=Math.floor(a),l=Math.floor(r),c=n+1,h=l+1,u=e/n,d=t/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const y=p*d-o;for(let S=0;S<c;S++){const M=S*u-s;g.push(M,-y,0),v.push(0,0,1),m.push(S/n),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<n;y++){const S=y+c*p,M=y+c*(p+1),U=y+1+c*(p+1),T=y+1+c*p;f.push(S,M,T),f.push(M,U,T)}this.setIndex(f),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(v,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ze(e.width,e.height,e.widthSegments,e.heightSegments)}}var E0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,T0=`#ifdef USE_ALPHAHASH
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
#endif`,A0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,C0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,R0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,P0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,I0=`#ifdef USE_AOMAP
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
#endif`,L0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,U0=`#ifdef USE_BATCHING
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
#endif`,D0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,O0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,N0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,z0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,B0=`#ifdef USE_IRIDESCENCE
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
#endif`,k0=`#ifdef USE_BUMPMAP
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
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,W0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,X0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,j0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,q0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Y0=`#define PI 3.141592653589793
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
} // validated`,$0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Z0=`vec3 transformedNormal = objectNormal;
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
#endif`,J0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,K0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Q0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tm="gl_FragColor = linearToOutputTexel( gl_FragColor );",im=`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,rm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sm=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_ENVMAP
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
#endif`,lm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,um=`#ifdef USE_FOG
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
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,fm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gm=`uniform bool receiveShadow;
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
#endif`,vm=`#ifdef USE_ENVMAP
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
#endif`,_m=`ToonMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ym=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mm=`varying vec3 vViewPosition;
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
#endif`,wm=`struct PhysicalMaterial {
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
#endif`,Em=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Am=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Im=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lm=`#ifdef USE_MAP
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
#endif`,Om=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fm=`#ifdef USE_MORPHTARGETS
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
#endif`,Hm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qm=`#ifdef USE_NORMALMAP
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
#endif`,Jm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Km=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,eg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ag=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cg=`float getShadowMask() {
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
}`,hg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ug=`#ifdef USE_SKINNING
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
#endif`,dg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fg=`#ifdef USE_SKINNING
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
#endif`,pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_g=`#ifdef USE_TRANSMISSION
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
#endif`,xg=`#ifdef USE_TRANSMISSION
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const bg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Eg=`uniform sampler2D t2D;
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ag=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pg=`#include <common>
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
}`,Ig=`#if DEPTH_PACKING == 3200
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
}`,Lg=`#define DISTANCE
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
}`,Ug=`#define DISTANCE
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ng=`uniform float scale;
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
}`,zg=`uniform vec3 diffuse;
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
}`,Bg=`#include <common>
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
}`,kg=`uniform vec3 diffuse;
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
}`,Fg=`#define LAMBERT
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
}`,Hg=`#define LAMBERT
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
}`,Gg=`#define MATCAP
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
}`,Vg=`#define MATCAP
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
}`,Wg=`#define NORMAL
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
}`,Xg=`#define NORMAL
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
}`,jg=`#define PHONG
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
}`,qg=`#define PHONG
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
}`,Yg=`#define STANDARD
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
}`,$g=`#define STANDARD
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
}`,Zg=`#define TOON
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
}`,Jg=`#define TOON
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
}`,Kg=`uniform float size;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,e1=`#include <common>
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
}`,t1=`uniform vec3 color;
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
}`,i1=`uniform float rotation;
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
}`,a1=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:E0,alphahash_pars_fragment:T0,alphamap_fragment:A0,alphamap_pars_fragment:C0,alphatest_fragment:R0,alphatest_pars_fragment:P0,aomap_fragment:I0,aomap_pars_fragment:L0,batching_pars_vertex:U0,batching_vertex:D0,begin_vertex:O0,beginnormal_vertex:N0,bsdfs:z0,iridescence_fragment:B0,bumpmap_pars_fragment:k0,clipping_planes_fragment:F0,clipping_planes_pars_fragment:H0,clipping_planes_pars_vertex:G0,clipping_planes_vertex:V0,color_fragment:W0,color_pars_fragment:X0,color_pars_vertex:j0,color_vertex:q0,common:Y0,cube_uv_reflection_fragment:$0,defaultnormal_vertex:Z0,displacementmap_pars_vertex:J0,displacementmap_vertex:K0,emissivemap_fragment:Q0,emissivemap_pars_fragment:em,colorspace_fragment:tm,colorspace_pars_fragment:im,envmap_fragment:am,envmap_common_pars_fragment:rm,envmap_pars_fragment:sm,envmap_pars_vertex:om,envmap_physical_pars_fragment:vm,envmap_vertex:nm,fog_vertex:lm,fog_pars_vertex:cm,fog_fragment:hm,fog_pars_fragment:um,gradientmap_pars_fragment:dm,lightmap_pars_fragment:fm,lights_lambert_fragment:pm,lights_lambert_pars_fragment:mm,lights_pars_begin:gm,lights_toon_fragment:_m,lights_toon_pars_fragment:xm,lights_phong_fragment:ym,lights_phong_pars_fragment:Mm,lights_physical_fragment:Sm,lights_physical_pars_fragment:wm,lights_fragment_begin:bm,lights_fragment_maps:Em,lights_fragment_end:Tm,logdepthbuf_fragment:Am,logdepthbuf_pars_fragment:Cm,logdepthbuf_pars_vertex:Rm,logdepthbuf_vertex:Pm,map_fragment:Im,map_pars_fragment:Lm,map_particle_fragment:Um,map_particle_pars_fragment:Dm,metalnessmap_fragment:Om,metalnessmap_pars_fragment:Nm,morphinstance_vertex:zm,morphcolor_vertex:Bm,morphnormal_vertex:km,morphtarget_pars_vertex:Fm,morphtarget_vertex:Hm,normal_fragment_begin:Gm,normal_fragment_maps:Vm,normal_pars_fragment:Wm,normal_pars_vertex:Xm,normal_vertex:jm,normalmap_pars_fragment:qm,clearcoat_normal_fragment_begin:Ym,clearcoat_normal_fragment_maps:$m,clearcoat_pars_fragment:Zm,iridescence_pars_fragment:Jm,opaque_fragment:Km,packing:Qm,premultiplied_alpha_fragment:eg,project_vertex:tg,dithering_fragment:ig,dithering_pars_fragment:ag,roughnessmap_fragment:rg,roughnessmap_pars_fragment:sg,shadowmap_pars_fragment:og,shadowmap_pars_vertex:ng,shadowmap_vertex:lg,shadowmask_pars_fragment:cg,skinbase_vertex:hg,skinning_pars_vertex:ug,skinning_vertex:dg,skinnormal_vertex:fg,specularmap_fragment:pg,specularmap_pars_fragment:mg,tonemapping_fragment:gg,tonemapping_pars_fragment:vg,transmission_fragment:_g,transmission_pars_fragment:xg,uv_pars_fragment:yg,uv_pars_vertex:Mg,uv_vertex:Sg,worldpos_vertex:wg,background_vert:bg,background_frag:Eg,backgroundCube_vert:Tg,backgroundCube_frag:Ag,cube_vert:Cg,cube_frag:Rg,depth_vert:Pg,depth_frag:Ig,distanceRGBA_vert:Lg,distanceRGBA_frag:Ug,equirect_vert:Dg,equirect_frag:Og,linedashed_vert:Ng,linedashed_frag:zg,meshbasic_vert:Bg,meshbasic_frag:kg,meshlambert_vert:Fg,meshlambert_frag:Hg,meshmatcap_vert:Gg,meshmatcap_frag:Vg,meshnormal_vert:Wg,meshnormal_frag:Xg,meshphong_vert:jg,meshphong_frag:qg,meshphysical_vert:Yg,meshphysical_frag:$g,meshtoon_vert:Zg,meshtoon_frag:Jg,points_vert:Kg,points_frag:Qg,shadow_vert:e1,shadow_frag:t1,sprite_vert:i1,sprite_frag:a1},be={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},ra={basic:{uniforms:pi([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:pi([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Le(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:pi([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:pi([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:pi([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Le(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:pi([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:pi([be.points,be.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:pi([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:pi([be.common,be.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:pi([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:pi([be.sprite,be.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:pi([be.common,be.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:pi([be.lights,be.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};ra.physical={uniforms:pi([ra.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};const Vo={r:0,b:0,g:0},cr=new Ni,r1=new nt;function s1(i,e,t,a,r,s,o){const n=new Le(0);let l=s===!0?0:1,c,h,u=null,d=0,f=null;function g(y){let S=y.isScene===!0?y.background:null;return S&&S.isTexture&&(S=(y.backgroundBlurriness>0?t:e).get(S)),S}function v(y){let S=!1;const M=g(y);M===null?p(n,l):M&&M.isColor&&(p(M,1),S=!0);const U=i.xr.getEnvironmentBlendMode();U==="additive"?a.buffers.color.setClear(0,0,0,1,o):U==="alpha-blend"&&a.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(a.buffers.depth.setTest(!0),a.buffers.depth.setMask(!0),a.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,S){const M=g(S);M&&(M.isCubeTexture||M.mapping===go)?(h===void 0&&(h=new K(new qt(1,1,1),new Bt({name:"BackgroundCubeMaterial",uniforms:Xr(ra.backgroundCube.uniforms),vertexShader:ra.backgroundCube.vertexShader,fragmentShader:ra.backgroundCube.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),cr.copy(S.backgroundRotation),cr.x*=-1,cr.y*=-1,cr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(cr.y*=-1,cr.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(r1.makeRotationFromEuler(cr)),h.material.toneMapped=dt.getTransfer(M.colorSpace)!==wt,(u!==M||d!==M.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new K(new Ze(2,2),new Bt({name:"BackgroundMaterial",uniforms:Xr(ra.background.uniforms),vertexShader:ra.background.vertexShader,fragmentShader:ra.background.fragmentShader,side:La,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=dt.getTransfer(M.colorSpace)!==wt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,S){y.getRGB(Vo,Cu(i)),a.buffers.color.setClear(Vo.r,Vo.g,Vo.b,S,o)}return{getClearColor:function(){return n},setClearColor:function(y,S=1){n.set(y),l=S,p(n,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(n,l)},render:v,addToRenderList:m}}function o1(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),a={},r=d(null);let s=r,o=!1;function n(w,D,W,V,Y){let te=!1;const J=u(V,W,D);s!==J&&(s=J,c(s.object)),te=f(w,V,W,Y),te&&g(w,V,W,Y),Y!==null&&e.update(Y,i.ELEMENT_ARRAY_BUFFER),(te||o)&&(o=!1,M(w,D,W,V),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function u(w,D,W){const V=W.wireframe===!0;let Y=a[w.id];Y===void 0&&(Y={},a[w.id]=Y);let te=Y[D.id];te===void 0&&(te={},Y[D.id]=te);let J=te[V];return J===void 0&&(J=d(l()),te[V]=J),J}function d(w){const D=[],W=[],V=[];for(let Y=0;Y<t;Y++)D[Y]=0,W[Y]=0,V[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:W,attributeDivisors:V,object:w,attributes:{},index:null}}function f(w,D,W,V){const Y=s.attributes,te=D.attributes;let J=0;const ce=W.getAttributes();for(const $ in ce)if(ce[$].location>=0){const fe=Y[$];let Ce=te[$];if(Ce===void 0&&($==="instanceMatrix"&&w.instanceMatrix&&(Ce=w.instanceMatrix),$==="instanceColor"&&w.instanceColor&&(Ce=w.instanceColor)),fe===void 0||fe.attribute!==Ce||Ce&&fe.data!==Ce.data)return!0;J++}return s.attributesNum!==J||s.index!==V}function g(w,D,W,V){const Y={},te=D.attributes;let J=0;const ce=W.getAttributes();for(const $ in ce)if(ce[$].location>=0){let fe=te[$];fe===void 0&&($==="instanceMatrix"&&w.instanceMatrix&&(fe=w.instanceMatrix),$==="instanceColor"&&w.instanceColor&&(fe=w.instanceColor));const Ce={};Ce.attribute=fe,fe&&fe.data&&(Ce.data=fe.data),Y[$]=Ce,J++}s.attributes=Y,s.attributesNum=J,s.index=V}function v(){const w=s.newAttributes;for(let D=0,W=w.length;D<W;D++)w[D]=0}function m(w){p(w,0)}function p(w,D){const W=s.newAttributes,V=s.enabledAttributes,Y=s.attributeDivisors;W[w]=1,V[w]===0&&(i.enableVertexAttribArray(w),V[w]=1),Y[w]!==D&&(i.vertexAttribDivisor(w,D),Y[w]=D)}function y(){const w=s.newAttributes,D=s.enabledAttributes;for(let W=0,V=D.length;W<V;W++)D[W]!==w[W]&&(i.disableVertexAttribArray(W),D[W]=0)}function S(w,D,W,V,Y,te,J){J===!0?i.vertexAttribIPointer(w,D,W,Y,te):i.vertexAttribPointer(w,D,W,V,Y,te)}function M(w,D,W,V){v();const Y=V.attributes,te=W.getAttributes(),J=D.defaultAttributeValues;for(const ce in te){const $=te[ce];if($.location>=0){let fe=Y[ce];if(fe===void 0&&(ce==="instanceMatrix"&&w.instanceMatrix&&(fe=w.instanceMatrix),ce==="instanceColor"&&w.instanceColor&&(fe=w.instanceColor)),fe!==void 0){const Ce=fe.normalized,je=fe.itemSize,Je=e.get(fe);if(Je===void 0)continue;const ut=Je.buffer,Q=Je.type,pe=Je.bytesPerElement,Re=Q===i.INT||Q===i.UNSIGNED_INT||fe.gpuType===nl;if(fe.isInterleavedBufferAttribute){const _e=fe.data,Ve=_e.stride,Be=fe.offset;if(_e.isInstancedInterleavedBuffer){for(let qe=0;qe<$.locationSize;qe++)p($.location+qe,_e.meshPerAttribute);w.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let qe=0;qe<$.locationSize;qe++)m($.location+qe);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let qe=0;qe<$.locationSize;qe++)S($.location+qe,je/$.locationSize,Q,Ce,Ve*pe,(Be+je/$.locationSize*qe)*pe,Re)}else{if(fe.isInstancedBufferAttribute){for(let _e=0;_e<$.locationSize;_e++)p($.location+_e,fe.meshPerAttribute);w.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let _e=0;_e<$.locationSize;_e++)m($.location+_e);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let _e=0;_e<$.locationSize;_e++)S($.location+_e,je/$.locationSize,Q,Ce,je*pe,je/$.locationSize*_e*pe,Re)}}else if(J!==void 0){const Ce=J[ce];if(Ce!==void 0)switch(Ce.length){case 2:i.vertexAttrib2fv($.location,Ce);break;case 3:i.vertexAttrib3fv($.location,Ce);break;case 4:i.vertexAttrib4fv($.location,Ce);break;default:i.vertexAttrib1fv($.location,Ce)}}}}y()}function U(){I();for(const w in a){const D=a[w];for(const W in D){const V=D[W];for(const Y in V)h(V[Y].object),delete V[Y];delete D[W]}delete a[w]}}function T(w){if(a[w.id]===void 0)return;const D=a[w.id];for(const W in D){const V=D[W];for(const Y in V)h(V[Y].object),delete V[Y];delete D[W]}delete a[w.id]}function R(w){for(const D in a){const W=a[D];if(W[w.id]===void 0)continue;const V=W[w.id];for(const Y in V)h(V[Y].object),delete V[Y];delete W[w.id]}}function I(){E(),o=!0,s!==r&&(s=r,c(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:n,reset:I,resetDefaultState:E,dispose:U,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function n1(i,e,t){let a;function r(c){a=c}function s(c,h){i.drawArrays(a,c,h),t.update(h,a,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(a,c,h,u),t.update(h,a,u))}function n(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,c,0,h,0,u);let d=0;for(let f=0;f<u;f++)d+=h[f];t.update(d,a,1)}function l(c,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(a,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];t.update(g,a,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=n,this.renderMultiDrawInstances=l}function l1(i,e,t,a){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(R){return!(R!==Gi&&a.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function n(R){const I=R===xs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==pa&&a.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==ia&&!I)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:n,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:U,maxSamples:T}}function c1(i){const e=this;let t=null,a=0,r=!1,s=!1;const o=new Sa,n=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||a!==0||r;return r=d,a=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{const y=s?0:a,S=y*4;let M=p.clippingState||null;l.value=M,M=h(g,d,S,f);for(let U=0;U!==S;++U)M[U]=t[U];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=a>0),e.numPlanes=a,e.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,y=d.matrixWorldInverse;n.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,M=f;S!==v;++S,M+=4)o.copy(u[S]).applyMatrix4(y,n),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function h1(i){let e=new WeakMap;function t(o,n){return n===al?o.mapping=Tr:n===rl&&(o.mapping=Ar),o}function a(o){if(o&&o.isTexture){const n=o.mapping;if(n===al||n===rl)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new M0(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const n=o.target;n.removeEventListener("dispose",r);const l=e.get(n);l!==void 0&&(e.delete(n),l.dispose())}function s(){e=new WeakMap}return{get:a,dispose:s}}class Du extends Ru{constructor(e=-1,t=1,a=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=a,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,a,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=a,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=a-e,o=a+e,n=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,n-=h*this.view.offsetY,l=n-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,n,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Yr=4,Ou=[.125,.215,.35,.446,.526,.582],hr=20,hc=new Du,Nu=new Le;let uc=null,dc=0,fc=0,pc=!1;const ur=(1+Math.sqrt(5))/2,$r=1/ur,zu=[new L(-ur,$r,0),new L(ur,$r,0),new L(-$r,0,ur),new L($r,0,ur),new L(0,ur,-$r),new L(0,ur,$r),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class Bu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,a=.1,r=100){uc=this._renderer.getRenderTarget(),dc=this._renderer.getActiveCubeFace(),fc=this._renderer.getActiveMipmapLevel(),pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,a,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(uc,dc,fc),this._renderer.xr.enabled=pc,e.scissorTest=!1,Wo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Tr||e.mapping===Ar?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),uc=this._renderer.getRenderTarget(),dc=this._renderer.getActiveCubeFace(),fc=this._renderer.getActiveMipmapLevel(),pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const a=t||this._allocateTargets();return this._textureToCubeUV(e,a),this._applyPMREM(a),this._cleanup(a),a}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,a={magFilter:ta,minFilter:ta,generateMipmaps:!1,type:xs,format:Gi,colorSpace:Ir,depthBuffer:!1},r=ku(e,t,a);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ku(e,t,a);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=u1(s)),this._blurMaterial=d1(s,e,t)}return r}_compileMaterial(e){const t=new K(this._lodPlanes[0],e);this._renderer.compile(t,hc)}_sceneToCubeUV(e,t,a,r){const s=new Ai(90,1,t,a),o=[1,-1,1,1,1,1],n=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Nu),l.toneMapping=Da,l.autoClear=!1;const u=new Oe({name:"PMREM.Background",side:fi,depthWrite:!1,depthTest:!1}),d=new K(new qt,u);let f=!1;const g=e.background;g?g.isColor&&(u.color.copy(g),e.background=null,f=!0):(u.color.copy(Nu),f=!0);for(let v=0;v<6;v++){const m=v%3;m===0?(s.up.set(0,o[v],0),s.lookAt(n[v],0,0)):m===1?(s.up.set(0,0,o[v]),s.lookAt(0,n[v],0)):(s.up.set(0,o[v],0),s.lookAt(0,0,n[v]));const p=this._cubeSize;Wo(r,m*p,v>2?p:0,p,p),l.setRenderTarget(r),f&&l.render(d,s),l.render(e,s)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=g}_textureToCubeUV(e,t){const a=this._renderer,r=e.mapping===Tr||e.mapping===Ar;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fu());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new K(this._lodPlanes[0],s),n=s.uniforms;n.envMap.value=e;const l=this._cubeSize;Wo(t,0,0,3*l,2*l),a.setRenderTarget(t),a.render(o,hc)}_applyPMREM(e){const t=this._renderer,a=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),n=zu[(r-s-1)%zu.length];this._blur(e,s-1,s,o,n)}t.autoClear=a}_blur(e,t,a,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,a,r,"latitudinal",s),this._halfBlur(o,e,a,a,r,"longitudinal",s)}_halfBlur(e,t,a,r,s,o,n){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new K(this._lodPlanes[r],c),d=c.uniforms,f=this._sizeLods[a]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*hr-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):hr;m>hr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${hr}`);const p=[];let y=0;for(let R=0;R<hr;++R){const I=R/v,E=Math.exp(-I*I/2);p.push(E),R===0?y+=E:R<m&&(y+=2*E)}for(let R=0;R<p.length;R++)p[R]=p[R]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",n&&(d.poleAxis.value=n);const{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-a;const M=this._sizeLods[r],U=3*M*(r>S-Yr?r-S+Yr:0),T=4*(this._cubeSize-M);Wo(t,U,T,3*M,2*M),l.setRenderTarget(t),l.render(u,hc)}}function u1(i){const e=[],t=[],a=[];let r=i;const s=i-Yr+1+Ou.length;for(let o=0;o<s;o++){const n=Math.pow(2,r);t.push(n);let l=1/n;o>i-Yr?l=Ou[o-i+Yr-1]:o===0&&(l=0),a.push(l);const c=1/(n-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,y=new Float32Array(v*g*f),S=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let T=0;T<f;T++){const R=T%3*2/3-1,I=T>2?0:-1,E=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];y.set(E,v*g*T),S.set(d,m*g*T);const w=[T,T,T,T,T,T];M.set(w,p*g*T)}const U=new At;U.setAttribute("position",new Vt(y,v)),U.setAttribute("uv",new Vt(S,m)),U.setAttribute("faceIndex",new Vt(M,p)),e.push(U),r>Yr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:a}}function ku(i,e,t){const a=new ir(i,e,t);return a.texture.mapping=go,a.texture.name="PMREM.cubeUv",a.scissorTest=!0,a}function Wo(i,e,t,a,r){i.viewport.set(e,t,a,r),i.scissor.set(e,t,a,r)}function d1(i,e,t){const a=new Float32Array(hr),r=new L(0,1,0);return new Bt({name:"SphericalGaussianBlur",defines:{n:hr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:a},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:mc(),fragmentShader:`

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
		`,blending:Ua,depthTest:!1,depthWrite:!1})}function Fu(){return new Bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mc(),fragmentShader:`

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
		`,blending:Ua,depthTest:!1,depthWrite:!1})}function Hu(){return new Bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ua,depthTest:!1,depthWrite:!1})}function mc(){return`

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
	`}function f1(i){let e=new WeakMap,t=null;function a(n){if(n&&n.isTexture){const l=n.mapping,c=l===al||l===rl,h=l===Tr||l===Ar;if(c||h){let u=e.get(n);const d=u!==void 0?u.texture.pmremVersion:0;if(n.isRenderTargetTexture&&n.pmremVersion!==d)return t===null&&(t=new Bu(i)),u=c?t.fromEquirectangular(n,u):t.fromCubemap(n,u),u.texture.pmremVersion=n.pmremVersion,e.set(n,u),u.texture;if(u!==void 0)return u.texture;{const f=n.image;return c&&f&&f.height>0||h&&f&&r(f)?(t===null&&(t=new Bu(i)),u=c?t.fromEquirectangular(n):t.fromCubemap(n),u.texture.pmremVersion=n.pmremVersion,e.set(n,u),n.addEventListener("dispose",s),u.texture):null}}}return n}function r(n){let l=0;const c=6;for(let h=0;h<c;h++)n[h]!==void 0&&l++;return l===c}function s(n){const l=n.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:a,dispose:o}}function p1(i){const e={};function t(a){if(e[a]!==void 0)return e[a];let r;switch(a){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(a)}return e[a]=r,r}return{has:function(a){return t(a)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(a){const r=t(a);return r===null&&Es("THREE.WebGLRenderer: "+a+" extension not supported."),r}}}function m1(i,e,t,a){const r={},s=new WeakMap;function o(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);for(const g in d.morphAttributes){const v=d.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)e.remove(v[m])}d.removeEventListener("dispose",o),delete r[d.id];const f=s.get(d);f&&(e.remove(f),s.delete(d)),a.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function n(u,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)e.update(d[g],i.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const v=f[g];for(let m=0,p=v.length;m<p;m++)e.update(v[m],i.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const y=f.array;v=f.version;for(let S=0,M=y.length;S<M;S+=3){const U=y[S+0],T=y[S+1],R=y[S+2];d.push(U,T,T,R,R,U)}}else if(g!==void 0){const y=g.array;v=g.version;for(let S=0,M=y.length/3-1;S<M;S+=3){const U=S+0,T=S+1,R=S+2;d.push(U,T,T,R,R,U)}}else return;const m=new(ru(d)?bu:wu)(d,1);m.version=v;const p=s.get(u);p&&e.remove(p),s.set(u,m)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:n,update:l,getWireframeAttribute:h}}function g1(i,e,t){let a;function r(d){a=d}let s,o;function n(d){s=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(a,f,s,d*o),t.update(f,a,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(a,f,s,d*o,g),t.update(f,a,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,f,0,s,d,0,g);let v=0;for(let m=0;m<g;m++)v+=f[m];t.update(v,a,1)}function u(d,f,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(a,f,0,s,d,0,v,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*v[y];t.update(p,a,1)}}this.setMode=r,this.setIndex=n,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function v1(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function a(s,o,n){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=n*(s/3);break;case i.LINES:t.lines+=n*(s/2);break;case i.LINE_STRIP:t.lines+=n*(s-1);break;case i.LINE_LOOP:t.lines+=n*s;break;case i.POINTS:t.points+=n*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:a}}function _1(i,e,t){const a=new WeakMap,r=new Et;function s(o,n,l){const c=o.morphTargetInfluences,h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,u=h!==void 0?h.length:0;let d=a.get(n);if(d===void 0||d.count!==u){let f=function(){I.dispose(),a.delete(n),n.removeEventListener("dispose",f)};d!==void 0&&d.texture.dispose();const g=n.morphAttributes.position!==void 0,v=n.morphAttributes.normal!==void 0,m=n.morphAttributes.color!==void 0,p=n.morphAttributes.position||[],y=n.morphAttributes.normal||[],S=n.morphAttributes.color||[];let M=0;g===!0&&(M=1),v===!0&&(M=2),m===!0&&(M=3);let U=n.attributes.position.count*M,T=1;U>e.maxTextureSize&&(T=Math.ceil(U/e.maxTextureSize),U=e.maxTextureSize);const R=new Float32Array(U*T*4*u),I=new du(R,U,T,u);I.type=ia,I.needsUpdate=!0;const E=M*4;for(let w=0;w<u;w++){const D=p[w],W=y[w],V=S[w],Y=U*T*4*w;for(let te=0;te<D.count;te++){const J=te*E;g===!0&&(r.fromBufferAttribute(D,te),R[Y+J+0]=r.x,R[Y+J+1]=r.y,R[Y+J+2]=r.z,R[Y+J+3]=0),v===!0&&(r.fromBufferAttribute(W,te),R[Y+J+4]=r.x,R[Y+J+5]=r.y,R[Y+J+6]=r.z,R[Y+J+7]=0),m===!0&&(r.fromBufferAttribute(V,te),R[Y+J+8]=r.x,R[Y+J+9]=r.y,R[Y+J+10]=r.z,R[Y+J+11]=V.itemSize===4?r.w:1)}}d={count:u,texture:I,size:new le(U,T)},a.set(n,d),n.addEventListener("dispose",f)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];const g=n.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function x1(i,e,t,a){let r=new WeakMap;function s(l){const c=a.render.frame,h=l.geometry,u=e.get(l,h);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",n)===!1&&l.addEventListener("dispose",n),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return u}function o(){r=new WeakMap}function n(l){const c=l.target;c.removeEventListener("dispose",n),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}class Gu extends si{constructor(e,t,a,r,s,o,n,l,c,h=Rr){if(h!==Rr&&h!==Pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");a===void 0&&h===Rr&&(a=er),a===void 0&&h===Pr&&(a=Cr),super(null,r,s,o,n,l,h,a,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=n!==void 0?n:bi,this.minFilter=l!==void 0?l:bi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Vu=new si,Wu=new Gu(1,1),Xu=new du,ju=new s0,qu=new Lu,Yu=[],$u=[],Zu=new Float32Array(16),Ju=new Float32Array(9),Ku=new Float32Array(4);function Zr(i,e,t){const a=i[0];if(a<=0||a>0)return i;const r=e*t;let s=Yu[r];if(s===void 0&&(s=new Float32Array(r),Yu[r]=s),e!==0){a.toArray(s,0);for(let o=1,n=0;o!==e;++o)n+=t,i[o].toArray(s,n)}return s}function $t(i,e){if(i.length!==e.length)return!1;for(let t=0,a=i.length;t<a;t++)if(i[t]!==e[t])return!1;return!0}function Zt(i,e){for(let t=0,a=e.length;t<a;t++)i[t]=e[t]}function Xo(i,e){let t=$u[e];t===void 0&&(t=new Int32Array(e),$u[e]=t);for(let a=0;a!==e;++a)t[a]=i.allocateTextureUnit();return t}function y1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function M1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2fv(this.addr,e),Zt(t,e)}}function S1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;i.uniform3fv(this.addr,e),Zt(t,e)}}function w1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4fv(this.addr,e),Zt(t,e)}}function b1(i,e){const t=this.cache,a=e.elements;if(a===void 0){if($t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if($t(t,a))return;Ku.set(a),i.uniformMatrix2fv(this.addr,!1,Ku),Zt(t,a)}}function E1(i,e){const t=this.cache,a=e.elements;if(a===void 0){if($t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if($t(t,a))return;Ju.set(a),i.uniformMatrix3fv(this.addr,!1,Ju),Zt(t,a)}}function T1(i,e){const t=this.cache,a=e.elements;if(a===void 0){if($t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if($t(t,a))return;Zu.set(a),i.uniformMatrix4fv(this.addr,!1,Zu),Zt(t,a)}}function A1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function C1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2iv(this.addr,e),Zt(t,e)}}function R1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3iv(this.addr,e),Zt(t,e)}}function P1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4iv(this.addr,e),Zt(t,e)}}function I1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function L1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2uiv(this.addr,e),Zt(t,e)}}function U1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3uiv(this.addr,e),Zt(t,e)}}function D1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4uiv(this.addr,e),Zt(t,e)}}function O1(i,e,t){const a=this.cache,r=t.allocateTextureUnit();a[0]!==r&&(i.uniform1i(this.addr,r),a[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Wu.compareFunction=tu,s=Wu):s=Vu,t.setTexture2D(e||s,r)}function N1(i,e,t){const a=this.cache,r=t.allocateTextureUnit();a[0]!==r&&(i.uniform1i(this.addr,r),a[0]=r),t.setTexture3D(e||ju,r)}function z1(i,e,t){const a=this.cache,r=t.allocateTextureUnit();a[0]!==r&&(i.uniform1i(this.addr,r),a[0]=r),t.setTextureCube(e||qu,r)}function B1(i,e,t){const a=this.cache,r=t.allocateTextureUnit();a[0]!==r&&(i.uniform1i(this.addr,r),a[0]=r),t.setTexture2DArray(e||Xu,r)}function k1(i){switch(i){case 5126:return y1;case 35664:return M1;case 35665:return S1;case 35666:return w1;case 35674:return b1;case 35675:return E1;case 35676:return T1;case 5124:case 35670:return A1;case 35667:case 35671:return C1;case 35668:case 35672:return R1;case 35669:case 35673:return P1;case 5125:return I1;case 36294:return L1;case 36295:return U1;case 36296:return D1;case 35678:case 36198:case 36298:case 36306:case 35682:return O1;case 35679:case 36299:case 36307:return N1;case 35680:case 36300:case 36308:case 36293:return z1;case 36289:case 36303:case 36311:case 36292:return B1}}function F1(i,e){i.uniform1fv(this.addr,e)}function H1(i,e){const t=Zr(e,this.size,2);i.uniform2fv(this.addr,t)}function G1(i,e){const t=Zr(e,this.size,3);i.uniform3fv(this.addr,t)}function V1(i,e){const t=Zr(e,this.size,4);i.uniform4fv(this.addr,t)}function W1(i,e){const t=Zr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function X1(i,e){const t=Zr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function j1(i,e){const t=Zr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function q1(i,e){i.uniform1iv(this.addr,e)}function Y1(i,e){i.uniform2iv(this.addr,e)}function $1(i,e){i.uniform3iv(this.addr,e)}function Z1(i,e){i.uniform4iv(this.addr,e)}function J1(i,e){i.uniform1uiv(this.addr,e)}function K1(i,e){i.uniform2uiv(this.addr,e)}function Q1(i,e){i.uniform3uiv(this.addr,e)}function ev(i,e){i.uniform4uiv(this.addr,e)}function tv(i,e,t){const a=this.cache,r=e.length,s=Xo(t,r);$t(a,s)||(i.uniform1iv(this.addr,s),Zt(a,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Vu,s[o])}function iv(i,e,t){const a=this.cache,r=e.length,s=Xo(t,r);$t(a,s)||(i.uniform1iv(this.addr,s),Zt(a,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||ju,s[o])}function av(i,e,t){const a=this.cache,r=e.length,s=Xo(t,r);$t(a,s)||(i.uniform1iv(this.addr,s),Zt(a,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||qu,s[o])}function rv(i,e,t){const a=this.cache,r=e.length,s=Xo(t,r);$t(a,s)||(i.uniform1iv(this.addr,s),Zt(a,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Xu,s[o])}function sv(i){switch(i){case 5126:return F1;case 35664:return H1;case 35665:return G1;case 35666:return V1;case 35674:return W1;case 35675:return X1;case 35676:return j1;case 5124:case 35670:return q1;case 35667:case 35671:return Y1;case 35668:case 35672:return $1;case 35669:case 35673:return Z1;case 5125:return J1;case 36294:return K1;case 36295:return Q1;case 36296:return ev;case 35678:case 36198:case 36298:case 36306:case 35682:return tv;case 35679:case 36299:case 36307:return iv;case 35680:case 36300:case 36308:case 36293:return av;case 36289:case 36303:case 36311:case 36292:return rv}}class ov{constructor(e,t,a){this.id=e,this.addr=a,this.cache=[],this.type=t.type,this.setValue=k1(t.type)}}class nv{constructor(e,t,a){this.id=e,this.addr=a,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sv(t.type)}}class lv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,a){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const n=r[s];n.setValue(e,t[n.id],a)}}}const gc=/(\w+)(\])?(\[|\.)?/g;function Qu(i,e){i.seq.push(e),i.map[e.id]=e}function cv(i,e,t){const a=i.name,r=a.length;for(gc.lastIndex=0;;){const s=gc.exec(a),o=gc.lastIndex;let n=s[1];const l=s[2]==="]",c=s[3];if(l&&(n=n|0),c===void 0||c==="["&&o+2===r){Qu(t,c===void 0?new ov(n,i,e):new nv(n,i,e));break}else{let h=t.map[n];h===void 0&&(h=new lv(n),Qu(t,h)),t=h}}}class jo{constructor(e,t){this.seq=[],this.map={};const a=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<a;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);cv(s,o,this)}}setValue(e,t,a,r){const s=this.map[t];s!==void 0&&s.setValue(e,a,r)}setOptional(e,t,a){const r=t[a];r!==void 0&&this.setValue(e,a,r)}static upload(e,t,a,r){for(let s=0,o=t.length;s!==o;++s){const n=t[s],l=a[n.id];l.needsUpdate!==!1&&n.setValue(e,l.value,r)}}static seqWithValue(e,t){const a=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&a.push(o)}return a}}function ed(i,e,t){const a=i.createShader(e);return i.shaderSource(a,t),i.compileShader(a),a}const hv=37297;let uv=0;function dv(i,e){const t=i.split(`
`),a=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const n=o+1;a.push(`${n===e?">":" "} ${n}: ${t[o]}`)}return a.join(`
`)}const td=new st;function fv(i){dt._getMatrix(td,dt.workingColorSpace,i);const e=`mat3( ${td.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case wo:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function id(i,e,t){const a=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(a&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+dv(i.getShaderSource(e),o)}else return r}function pv(i,e){const t=fv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function mv(i,e){let t;switch(e){case vp:t="Linear";break;case _p:t="Reinhard";break;case xp:t="Cineon";break;case yp:t="ACESFilmic";break;case Sp:t="AgX";break;case wp:t="Neutral";break;case Mp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const qo=new L;function gv(){dt.getLuminanceCoefficients(qo);const i=qo.x.toFixed(4),e=qo.y.toFixed(4),t=qo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ps).join(`
`)}function _v(i){const e=[];for(const t in i){const a=i[t];a!==!1&&e.push("#define "+t+" "+a)}return e.join(`
`)}function xv(i,e){const t={},a=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<a;r++){const s=i.getActiveAttrib(e,r),o=s.name;let n=1;s.type===i.FLOAT_MAT2&&(n=2),s.type===i.FLOAT_MAT3&&(n=3),s.type===i.FLOAT_MAT4&&(n=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:n}}return t}function Ps(i){return i!==""}function ad(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function rd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const yv=/^[ \t]*#include +<([\w\d./]+)>/gm;function vc(i){return i.replace(yv,Sv)}const Mv=new Map;function Sv(i,e){let t=ot[e];if(t===void 0){const a=Mv.get(e);if(a!==void 0)t=ot[a],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,a);else throw new Error("Can not resolve #include <"+e+">")}return vc(t)}const wv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sd(i){return i.replace(wv,bv)}function bv(i,e,t,a){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=a.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function od(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Ev(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===kh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Zf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===da&&(e="SHADOWMAP_TYPE_VSM"),e}function Tv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Tr:case Ar:e="ENVMAP_TYPE_CUBE";break;case go:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Av(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ar:e="ENVMAP_MODE_REFRACTION";break}return e}function Cv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Gh:e="ENVMAP_BLENDING_MULTIPLY";break;case mp:e="ENVMAP_BLENDING_MIX";break;case gp:e="ENVMAP_BLENDING_ADD";break}return e}function Rv(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,a=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:a,maxMip:t}}function Pv(i,e,t,a){const r=i.getContext(),s=t.defines;let o=t.vertexShader,n=t.fragmentShader;const l=Ev(t),c=Tv(t),h=Av(t),u=Cv(t),d=Rv(t),f=vv(t),g=_v(s),v=r.createProgram();let m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ps).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ps).join(`
`),p.length>0&&(p+=`
`)):(m=[od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ps).join(`
`),p=[od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Da?"#define TONE_MAPPING":"",t.toneMapping!==Da?ot.tonemapping_pars_fragment:"",t.toneMapping!==Da?mv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,pv("linearToOutputTexel",t.outputColorSpace),gv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ps).join(`
`)),o=vc(o),o=ad(o,t),o=rd(o,t),n=vc(n),n=ad(n,t),n=rd(n,t),o=sd(o),n=sd(n),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=y+m+o,M=y+p+n,U=ed(r,r.VERTEX_SHADER,S),T=ed(r,r.FRAGMENT_SHADER,M);r.attachShader(v,U),r.attachShader(v,T),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function R(D){if(i.debug.checkShaderErrors){const W=r.getProgramInfoLog(v).trim(),V=r.getShaderInfoLog(U).trim(),Y=r.getShaderInfoLog(T).trim();let te=!0,J=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(te=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,U,T);else{const ce=id(r,U,"vertex"),$=id(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+W+`
`+ce+`
`+$)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(V===""||Y==="")&&(J=!1);J&&(D.diagnostics={runnable:te,programLog:W,vertexShader:{log:V,prefix:m},fragmentShader:{log:Y,prefix:p}})}r.deleteShader(U),r.deleteShader(T),I=new jo(r,v),E=xv(r,v)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=r.getProgramParameter(v,hv)),w},this.destroy=function(){a.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=uv++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=U,this.fragmentShader=T,this}let Iv=0;class Lv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,a=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(a),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const a of t)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let a=t.get(e);return a===void 0&&(a=new Set,t.set(e,a)),a}_getShaderStage(e){const t=this.shaderCache;let a=t.get(e);return a===void 0&&(a=new Uv(e),t.set(e,a)),a}}class Uv{constructor(e){this.id=Iv++,this.code=e,this.usedTimes=0}}function Dv(i,e,t,a,r,s,o){const n=new Zl,l=new Lv,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures;let f=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,w,D,W,V){const Y=W.fog,te=V.geometry,J=E.isMeshStandardMaterial?W.environment:null,ce=(E.isMeshStandardMaterial?t:e).get(E.envMap||J),$=ce&&ce.mapping===go?ce.image.height:null,fe=g[E.type];E.precision!==null&&(f=r.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));const Ce=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,je=Ce!==void 0?Ce.length:0;let Je=0;te.morphAttributes.position!==void 0&&(Je=1),te.morphAttributes.normal!==void 0&&(Je=2),te.morphAttributes.color!==void 0&&(Je=3);let ut,Q,pe,Re;if(fe){const yt=ra[fe];ut=yt.vertexShader,Q=yt.fragmentShader}else ut=E.vertexShader,Q=E.fragmentShader,l.update(E),pe=l.getVertexShaderID(E),Re=l.getFragmentShaderID(E);const _e=i.getRenderTarget(),Ve=i.state.buffers.depth.getReversed(),Be=V.isInstancedMesh===!0,qe=V.isBatchedMesh===!0,oe=!!E.map,re=!!E.matcap,me=!!ce,O=!!E.aoMap,Ee=!!E.lightMap,Pe=!!E.bumpMap,Se=!!E.normalMap,ye=!!E.displacementMap,Ke=!!E.emissiveMap,we=!!E.metalnessMap,P=!!E.roughnessMap,b=E.anisotropy>0,A=E.clearcoat>0,N=E.dispersion>0,H=E.iridescence>0,F=E.sheen>0,ie=E.transmission>0,ee=b&&!!E.anisotropyMap,ge=A&&!!E.clearcoatMap,ke=A&&!!E.clearcoatNormalMap,se=A&&!!E.clearcoatRoughnessMap,Te=H&&!!E.iridescenceMap,Fe=H&&!!E.iridescenceThicknessMap,We=F&&!!E.sheenColorMap,Ae=F&&!!E.sheenRoughnessMap,tt=!!E.specularMap,Qe=!!E.specularColorMap,xt=!!E.specularIntensityMap,B=ie&&!!E.transmissionMap,xe=ie&&!!E.thicknessMap,Z=!!E.gradientMap,ae=!!E.alphaMap,Ie=E.alphaTest>0,Me=!!E.alphaHash,ht=!!E.extensions;let zt=Da;E.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(zt=i.toneMapping);const oi={shaderID:fe,shaderType:E.type,shaderName:E.name,vertexShader:ut,fragmentShader:Q,defines:E.defines,customVertexShaderID:pe,customFragmentShaderID:Re,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:qe,batchingColor:qe&&V._colorsTexture!==null,instancing:Be,instancingColor:Be&&V.instanceColor!==null,instancingMorph:Be&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:_e===null?i.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:Ir,alphaToCoverage:!!E.alphaToCoverage,map:oe,matcap:re,envMap:me,envMapMode:me&&ce.mapping,envMapCubeUVHeight:$,aoMap:O,lightMap:Ee,bumpMap:Pe,normalMap:Se,displacementMap:d&&ye,emissiveMap:Ke,normalMapObjectSpace:Se&&E.normalMapType===Ap,normalMapTangentSpace:Se&&E.normalMapType===Qh,metalnessMap:we,roughnessMap:P,anisotropy:b,anisotropyMap:ee,clearcoat:A,clearcoatMap:ge,clearcoatNormalMap:ke,clearcoatRoughnessMap:se,dispersion:N,iridescence:H,iridescenceMap:Te,iridescenceThicknessMap:Fe,sheen:F,sheenColorMap:We,sheenRoughnessMap:Ae,specularMap:tt,specularColorMap:Qe,specularIntensityMap:xt,transmission:ie,transmissionMap:B,thicknessMap:xe,gradientMap:Z,opaque:E.transparent===!1&&E.blending===Hi&&E.alphaToCoverage===!1,alphaMap:ae,alphaTest:Ie,alphaHash:Me,combine:E.combine,mapUv:oe&&v(E.map.channel),aoMapUv:O&&v(E.aoMap.channel),lightMapUv:Ee&&v(E.lightMap.channel),bumpMapUv:Pe&&v(E.bumpMap.channel),normalMapUv:Se&&v(E.normalMap.channel),displacementMapUv:ye&&v(E.displacementMap.channel),emissiveMapUv:Ke&&v(E.emissiveMap.channel),metalnessMapUv:we&&v(E.metalnessMap.channel),roughnessMapUv:P&&v(E.roughnessMap.channel),anisotropyMapUv:ee&&v(E.anisotropyMap.channel),clearcoatMapUv:ge&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:ke&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:We&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&v(E.sheenRoughnessMap.channel),specularMapUv:tt&&v(E.specularMap.channel),specularColorMapUv:Qe&&v(E.specularColorMap.channel),specularIntensityMapUv:xt&&v(E.specularIntensityMap.channel),transmissionMapUv:B&&v(E.transmissionMap.channel),thicknessMapUv:xe&&v(E.thicknessMap.channel),alphaMapUv:ae&&v(E.alphaMap.channel),vertexTangents:!!te.attributes.tangent&&(Se||b),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!te.attributes.uv&&(oe||ae),fog:!!Y,useFog:E.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ve,skinning:V.isSkinnedMesh===!0,morphTargets:te.morphAttributes.position!==void 0,morphNormals:te.morphAttributes.normal!==void 0,morphColors:te.morphAttributes.color!==void 0,morphTargetsCount:je,morphTextureStride:Je,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:zt,decodeVideoTexture:oe&&E.map.isVideoTexture===!0&&dt.getTransfer(E.map.colorSpace)===wt,decodeVideoTextureEmissive:Ke&&E.emissiveMap.isVideoTexture===!0&&dt.getTransfer(E.emissiveMap.colorSpace)===wt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===mt,flipSided:E.side===fi,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:ht&&E.extensions.clipCullDistance===!0&&a.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&E.extensions.multiDraw===!0||qe)&&a.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:a.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return oi.vertexUv1s=c.has(1),oi.vertexUv2s=c.has(2),oi.vertexUv3s=c.has(3),c.clear(),oi}function p(E){const w=[];if(E.shaderID?w.push(E.shaderID):(w.push(E.customVertexShaderID),w.push(E.customFragmentShaderID)),E.defines!==void 0)for(const D in E.defines)w.push(D),w.push(E.defines[D]);return E.isRawShaderMaterial===!1&&(y(w,E),S(w,E),w.push(i.outputColorSpace)),w.push(E.customProgramCacheKey),w.join()}function y(E,w){E.push(w.precision),E.push(w.outputColorSpace),E.push(w.envMapMode),E.push(w.envMapCubeUVHeight),E.push(w.mapUv),E.push(w.alphaMapUv),E.push(w.lightMapUv),E.push(w.aoMapUv),E.push(w.bumpMapUv),E.push(w.normalMapUv),E.push(w.displacementMapUv),E.push(w.emissiveMapUv),E.push(w.metalnessMapUv),E.push(w.roughnessMapUv),E.push(w.anisotropyMapUv),E.push(w.clearcoatMapUv),E.push(w.clearcoatNormalMapUv),E.push(w.clearcoatRoughnessMapUv),E.push(w.iridescenceMapUv),E.push(w.iridescenceThicknessMapUv),E.push(w.sheenColorMapUv),E.push(w.sheenRoughnessMapUv),E.push(w.specularMapUv),E.push(w.specularColorMapUv),E.push(w.specularIntensityMapUv),E.push(w.transmissionMapUv),E.push(w.thicknessMapUv),E.push(w.combine),E.push(w.fogExp2),E.push(w.sizeAttenuation),E.push(w.morphTargetsCount),E.push(w.morphAttributeCount),E.push(w.numDirLights),E.push(w.numPointLights),E.push(w.numSpotLights),E.push(w.numSpotLightMaps),E.push(w.numHemiLights),E.push(w.numRectAreaLights),E.push(w.numDirLightShadows),E.push(w.numPointLightShadows),E.push(w.numSpotLightShadows),E.push(w.numSpotLightShadowsWithMaps),E.push(w.numLightProbes),E.push(w.shadowMapType),E.push(w.toneMapping),E.push(w.numClippingPlanes),E.push(w.numClipIntersection),E.push(w.depthPacking)}function S(E,w){n.disableAll(),w.supportsVertexTextures&&n.enable(0),w.instancing&&n.enable(1),w.instancingColor&&n.enable(2),w.instancingMorph&&n.enable(3),w.matcap&&n.enable(4),w.envMap&&n.enable(5),w.normalMapObjectSpace&&n.enable(6),w.normalMapTangentSpace&&n.enable(7),w.clearcoat&&n.enable(8),w.iridescence&&n.enable(9),w.alphaTest&&n.enable(10),w.vertexColors&&n.enable(11),w.vertexAlphas&&n.enable(12),w.vertexUv1s&&n.enable(13),w.vertexUv2s&&n.enable(14),w.vertexUv3s&&n.enable(15),w.vertexTangents&&n.enable(16),w.anisotropy&&n.enable(17),w.alphaHash&&n.enable(18),w.batching&&n.enable(19),w.dispersion&&n.enable(20),w.batchingColor&&n.enable(21),E.push(n.mask),n.disableAll(),w.fog&&n.enable(0),w.useFog&&n.enable(1),w.flatShading&&n.enable(2),w.logarithmicDepthBuffer&&n.enable(3),w.reverseDepthBuffer&&n.enable(4),w.skinning&&n.enable(5),w.morphTargets&&n.enable(6),w.morphNormals&&n.enable(7),w.morphColors&&n.enable(8),w.premultipliedAlpha&&n.enable(9),w.shadowMapEnabled&&n.enable(10),w.doubleSided&&n.enable(11),w.flipSided&&n.enable(12),w.useDepthPacking&&n.enable(13),w.dithering&&n.enable(14),w.transmission&&n.enable(15),w.sheen&&n.enable(16),w.opaque&&n.enable(17),w.pointsUvs&&n.enable(18),w.decodeVideoTexture&&n.enable(19),w.decodeVideoTextureEmissive&&n.enable(20),w.alphaToCoverage&&n.enable(21),E.push(n.mask)}function M(E){const w=g[E.type];let D;if(w){const W=ra[w];D=v0.clone(W.uniforms)}else D=E.uniforms;return D}function U(E,w){let D;for(let W=0,V=h.length;W<V;W++){const Y=h[W];if(Y.cacheKey===w){D=Y,++D.usedTimes;break}}return D===void 0&&(D=new Pv(i,w,E,s),h.push(D)),D}function T(E){if(--E.usedTimes===0){const w=h.indexOf(E);h[w]=h[h.length-1],h.pop(),E.destroy()}}function R(E){l.remove(E)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:U,releaseProgram:T,releaseShaderCache:R,programs:h,dispose:I}}function Ov(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let n=i.get(o);return n===void 0&&(n={},i.set(o,n)),n}function a(o){i.delete(o)}function r(o,n,l){i.get(o)[n]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:a,update:r,dispose:s}}function Nv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function nd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ld(){const i=[];let e=0;const t=[],a=[],r=[];function s(){e=0,t.length=0,a.length=0,r.length=0}function o(u,d,f,g,v,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function n(u,d,f,g,v,m){const p=o(u,d,f,g,v,m);f.transmission>0?a.push(p):f.transparent===!0?r.push(p):t.push(p)}function l(u,d,f,g,v,m){const p=o(u,d,f,g,v,m);f.transmission>0?a.unshift(p):f.transparent===!0?r.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||Nv),a.length>1&&a.sort(d||nd),r.length>1&&r.sort(d||nd)}function h(){for(let u=e,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:a,transparent:r,init:s,push:n,unshift:l,finish:h,sort:c}}function zv(){let i=new WeakMap;function e(a,r){const s=i.get(a);let o;return s===void 0?(o=new ld,i.set(a,[o])):r>=s.length?(o=new ld,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Bv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Le};break;case"SpotLight":t={position:new L,direction:new L,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function kv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Fv=0;function Hv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Gv(i){const e=new Bv,t=kv(),a={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)a.probe.push(new L);const r=new L,s=new nt,o=new nt;function n(c){let h=0,u=0,d=0;for(let E=0;E<9;E++)a.probe[E].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,y=0,S=0,M=0,U=0,T=0,R=0;c.sort(Hv);for(let E=0,w=c.length;E<w;E++){const D=c[E],W=D.color,V=D.intensity,Y=D.distance,te=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=W.r*V,u+=W.g*V,d+=W.b*V;else if(D.isLightProbe){for(let J=0;J<9;J++)a.probe[J].addScaledVector(D.sh.coefficients[J],V);R++}else if(D.isDirectionalLight){const J=e.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const ce=D.shadow,$=t.get(D);$.shadowIntensity=ce.intensity,$.shadowBias=ce.bias,$.shadowNormalBias=ce.normalBias,$.shadowRadius=ce.radius,$.shadowMapSize=ce.mapSize,a.directionalShadow[f]=$,a.directionalShadowMap[f]=te,a.directionalShadowMatrix[f]=D.shadow.matrix,y++}a.directional[f]=J,f++}else if(D.isSpotLight){const J=e.get(D);J.position.setFromMatrixPosition(D.matrixWorld),J.color.copy(W).multiplyScalar(V),J.distance=Y,J.coneCos=Math.cos(D.angle),J.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),J.decay=D.decay,a.spot[v]=J;const ce=D.shadow;if(D.map&&(a.spotLightMap[U]=D.map,U++,ce.updateMatrices(D),D.castShadow&&T++),a.spotLightMatrix[v]=ce.matrix,D.castShadow){const $=t.get(D);$.shadowIntensity=ce.intensity,$.shadowBias=ce.bias,$.shadowNormalBias=ce.normalBias,$.shadowRadius=ce.radius,$.shadowMapSize=ce.mapSize,a.spotShadow[v]=$,a.spotShadowMap[v]=te,M++}v++}else if(D.isRectAreaLight){const J=e.get(D);J.color.copy(W).multiplyScalar(V),J.halfWidth.set(D.width*.5,0,0),J.halfHeight.set(0,D.height*.5,0),a.rectArea[m]=J,m++}else if(D.isPointLight){const J=e.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),J.distance=D.distance,J.decay=D.decay,D.castShadow){const ce=D.shadow,$=t.get(D);$.shadowIntensity=ce.intensity,$.shadowBias=ce.bias,$.shadowNormalBias=ce.normalBias,$.shadowRadius=ce.radius,$.shadowMapSize=ce.mapSize,$.shadowCameraNear=ce.camera.near,$.shadowCameraFar=ce.camera.far,a.pointShadow[g]=$,a.pointShadowMap[g]=te,a.pointShadowMatrix[g]=D.shadow.matrix,S++}a.point[g]=J,g++}else if(D.isHemisphereLight){const J=e.get(D);J.skyColor.copy(D.color).multiplyScalar(V),J.groundColor.copy(D.groundColor).multiplyScalar(V),a.hemi[p]=J,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=be.LTC_FLOAT_1,a.rectAreaLTC2=be.LTC_FLOAT_2):(a.rectAreaLTC1=be.LTC_HALF_1,a.rectAreaLTC2=be.LTC_HALF_2)),a.ambient[0]=h,a.ambient[1]=u,a.ambient[2]=d;const I=a.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==y||I.numPointShadows!==S||I.numSpotShadows!==M||I.numSpotMaps!==U||I.numLightProbes!==R)&&(a.directional.length=f,a.spot.length=v,a.rectArea.length=m,a.point.length=g,a.hemi.length=p,a.directionalShadow.length=y,a.directionalShadowMap.length=y,a.pointShadow.length=S,a.pointShadowMap.length=S,a.spotShadow.length=M,a.spotShadowMap.length=M,a.directionalShadowMatrix.length=y,a.pointShadowMatrix.length=S,a.spotLightMatrix.length=M+U-T,a.spotLightMap.length=U,a.numSpotLightShadowsWithMaps=T,a.numLightProbes=R,I.directionalLength=f,I.pointLength=g,I.spotLength=v,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=y,I.numPointShadows=S,I.numSpotShadows=M,I.numSpotMaps=U,I.numLightProbes=R,a.version=Fv++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const S=c[p];if(S.isDirectionalLight){const M=a.directional[u];M.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),u++}else if(S.isSpotLight){const M=a.spot[f];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),f++}else if(S.isRectAreaLight){const M=a.rectArea[g];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),o.identity(),s.copy(S.matrixWorld),s.premultiply(m),o.extractRotation(s),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){const M=a.point[d];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){const M=a.hemi[v];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(m),v++}}}return{setup:n,setupView:l,state:a}}function cd(i){const e=new Gv(i),t=[],a=[];function r(h){c.camera=h,t.length=0,a.length=0}function s(h){t.push(h)}function o(h){a.push(h)}function n(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:a,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:n,setupLightsView:l,pushLight:s,pushShadow:o}}function Vv(i){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let n;return o===void 0?(n=new cd(i),e.set(r,[n])):s>=o.length?(n=new cd(i),o.push(n)):n=o[s],n}function a(){e=new WeakMap}return{get:t,dispose:a}}class Wv extends Fa{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ep,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Xv extends Fa{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const jv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qv=`uniform sampler2D shadow_pass;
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
}`;function Yv(i,e,t){let a=new cc;const r=new le,s=new le,o=new Et,n=new Wv({depthPacking:Tp}),l=new Xv,c={},h=t.maxTextureSize,u={[La]:fi,[fi]:La,[mt]:mt},d=new Bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:jv,fragmentShader:qv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new At;g.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new K(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kh;let p=this.type;this.render=function(T,R,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const E=i.getRenderTarget(),w=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),W=i.state;W.setBlending(Ua),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const V=p!==da&&this.type===da,Y=p===da&&this.type!==da;for(let te=0,J=T.length;te<J;te++){const ce=T[te],$=ce.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;r.copy($.mapSize);const fe=$.getFrameExtents();if(r.multiply(fe),s.copy($.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/fe.x),r.x=s.x*fe.x,$.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/fe.y),r.y=s.y*fe.y,$.mapSize.y=s.y)),$.map===null||V===!0||Y===!0){const je=this.type!==da?{minFilter:bi,magFilter:bi}:{};$.map!==null&&$.map.dispose(),$.map=new ir(r.x,r.y,je),$.map.texture.name=ce.name+".shadowMap",$.camera.updateProjectionMatrix()}i.setRenderTarget($.map),i.clear();const Ce=$.getViewportCount();for(let je=0;je<Ce;je++){const Je=$.getViewport(je);o.set(s.x*Je.x,s.y*Je.y,s.x*Je.z,s.y*Je.w),W.viewport(o),$.updateMatrices(ce,je),a=$.getFrustum(),M(R,I,$.camera,ce,this.type)}$.isPointLightShadow!==!0&&this.type===da&&y($,I),$.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(E,w,D)};function y(T,R){const I=e.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ir(r.x,r.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(R,null,I,d,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(R,null,I,f,v,null)}function S(T,R,I,E){let w=null;const D=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)w=D;else if(w=I.isPointLight===!0?l:n,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const W=w.uuid,V=R.uuid;let Y=c[W];Y===void 0&&(Y={},c[W]=Y);let te=Y[V];te===void 0&&(te=w.clone(),Y[V]=te,R.addEventListener("dispose",U)),w=te}if(w.visible=R.visible,w.wireframe=R.wireframe,E===da?w.side=R.shadowSide!==null?R.shadowSide:R.side:w.side=R.shadowSide!==null?R.shadowSide:u[R.side],w.alphaMap=R.alphaMap,w.alphaTest=R.alphaTest,w.map=R.map,w.clipShadows=R.clipShadows,w.clippingPlanes=R.clippingPlanes,w.clipIntersection=R.clipIntersection,w.displacementMap=R.displacementMap,w.displacementScale=R.displacementScale,w.displacementBias=R.displacementBias,w.wireframeLinewidth=R.wireframeLinewidth,w.linewidth=R.linewidth,I.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const W=i.properties.get(w);W.light=I}return w}function M(T,R,I,E,w){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&w===da)&&(!T.frustumCulled||a.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);const W=e.update(T),V=T.material;if(Array.isArray(V)){const Y=W.groups;for(let te=0,J=Y.length;te<J;te++){const ce=Y[te],$=V[ce.materialIndex];if($&&$.visible){const fe=S(T,$,E,w);T.onBeforeShadow(i,T,R,I,W,fe,ce),i.renderBufferDirect(I,null,W,fe,T,ce),T.onAfterShadow(i,T,R,I,W,fe,ce)}}}else if(V.visible){const Y=S(T,V,E,w);T.onBeforeShadow(i,T,R,I,W,Y,null),i.renderBufferDirect(I,null,W,Y,T,null),T.onAfterShadow(i,T,R,I,W,Y,null)}}const D=T.children;for(let W=0,V=D.length;W<V;W++)M(D[W],R,I,E,w)}function U(T){T.target.removeEventListener("dispose",U);for(const R in c){const I=c[R],E=T.target.uuid;E in I&&(I[E].dispose(),delete I[E])}}}const $v={[Zn]:Jn,[Kn]:tl,[Qn]:il,[Er]:el,[Jn]:Zn,[tl]:Kn,[il]:Qn,[el]:Er};function Zv(i,e){function t(){let B=!1;const xe=new Et;let Z=null;const ae=new Et(0,0,0,0);return{setMask:function(Ie){Z!==Ie&&!B&&(i.colorMask(Ie,Ie,Ie,Ie),Z=Ie)},setLocked:function(Ie){B=Ie},setClear:function(Ie,Me,ht,zt,oi){oi===!0&&(Ie*=zt,Me*=zt,ht*=zt),xe.set(Ie,Me,ht,zt),ae.equals(xe)===!1&&(i.clearColor(Ie,Me,ht,zt),ae.copy(xe))},reset:function(){B=!1,Z=null,ae.set(-1,0,0,0)}}}function a(){let B=!1,xe=!1,Z=null,ae=null,Ie=null;return{setReversed:function(Me){if(xe!==Me){const ht=e.get("EXT_clip_control");xe?ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.ZERO_TO_ONE_EXT):ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.NEGATIVE_ONE_TO_ONE_EXT);const zt=Ie;Ie=null,this.setClear(zt)}xe=Me},getReversed:function(){return xe},setTest:function(Me){Me?_e(i.DEPTH_TEST):Ve(i.DEPTH_TEST)},setMask:function(Me){Z!==Me&&!B&&(i.depthMask(Me),Z=Me)},setFunc:function(Me){if(xe&&(Me=$v[Me]),ae!==Me){switch(Me){case Zn:i.depthFunc(i.NEVER);break;case Jn:i.depthFunc(i.ALWAYS);break;case Kn:i.depthFunc(i.LESS);break;case Er:i.depthFunc(i.LEQUAL);break;case Qn:i.depthFunc(i.EQUAL);break;case el:i.depthFunc(i.GEQUAL);break;case tl:i.depthFunc(i.GREATER);break;case il:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ae=Me}},setLocked:function(Me){B=Me},setClear:function(Me){Ie!==Me&&(xe&&(Me=1-Me),i.clearDepth(Me),Ie=Me)},reset:function(){B=!1,Z=null,ae=null,Ie=null,xe=!1}}}function r(){let B=!1,xe=null,Z=null,ae=null,Ie=null,Me=null,ht=null,zt=null,oi=null;return{setTest:function(yt){B||(yt?_e(i.STENCIL_TEST):Ve(i.STENCIL_TEST))},setMask:function(yt){xe!==yt&&!B&&(i.stencilMask(yt),xe=yt)},setFunc:function(yt,ki,ua){(Z!==yt||ae!==ki||Ie!==ua)&&(i.stencilFunc(yt,ki,ua),Z=yt,ae=ki,Ie=ua)},setOp:function(yt,ki,ua){(Me!==yt||ht!==ki||zt!==ua)&&(i.stencilOp(yt,ki,ua),Me=yt,ht=ki,zt=ua)},setLocked:function(yt){B=yt},setClear:function(yt){oi!==yt&&(i.clearStencil(yt),oi=yt)},reset:function(){B=!1,xe=null,Z=null,ae=null,Ie=null,Me=null,ht=null,zt=null,oi=null}}}const s=new t,o=new a,n=new r,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,y=null,S=null,M=null,U=null,T=null,R=new Le(0,0,0),I=0,E=!1,w=null,D=null,W=null,V=null,Y=null;const te=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let J=!1,ce=0;const $=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec($)[1]),J=ce>=1):$.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),J=ce>=2);let fe=null,Ce={};const je=i.getParameter(i.SCISSOR_BOX),Je=i.getParameter(i.VIEWPORT),ut=new Et().fromArray(je),Q=new Et().fromArray(Je);function pe(B,xe,Z,ae){const Ie=new Uint8Array(4),Me=i.createTexture();i.bindTexture(B,Me),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ht=0;ht<Z;ht++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(xe,0,i.RGBA,1,1,ae,0,i.RGBA,i.UNSIGNED_BYTE,Ie):i.texImage2D(xe+ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ie);return Me}const Re={};Re[i.TEXTURE_2D]=pe(i.TEXTURE_2D,i.TEXTURE_2D,1),Re[i.TEXTURE_CUBE_MAP]=pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[i.TEXTURE_2D_ARRAY]=pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Re[i.TEXTURE_3D]=pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),n.setClear(0),_e(i.DEPTH_TEST),o.setFunc(Er),Pe(!1),Se(Bh),_e(i.CULL_FACE),O(Ua);function _e(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function Ve(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function Be(B,xe){return u[B]!==xe?(i.bindFramebuffer(B,xe),u[B]=xe,B===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=xe),B===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=xe),!0):!1}function qe(B,xe){let Z=f,ae=!1;if(B){Z=d.get(xe),Z===void 0&&(Z=[],d.set(xe,Z));const Ie=B.textures;if(Z.length!==Ie.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let Me=0,ht=Ie.length;Me<ht;Me++)Z[Me]=i.COLOR_ATTACHMENT0+Me;Z.length=Ie.length,ae=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,ae=!0);ae&&i.drawBuffers(Z)}function oe(B){return g!==B?(i.useProgram(B),g=B,!0):!1}const re={[Ja]:i.FUNC_ADD,[Kf]:i.FUNC_SUBTRACT,[Qf]:i.FUNC_REVERSE_SUBTRACT};re[ep]=i.MIN,re[tp]=i.MAX;const me={[ip]:i.ZERO,[ap]:i.ONE,[rp]:i.SRC_COLOR,[Yn]:i.SRC_ALPHA,[hp]:i.SRC_ALPHA_SATURATE,[lp]:i.DST_COLOR,[op]:i.DST_ALPHA,[sp]:i.ONE_MINUS_SRC_COLOR,[$n]:i.ONE_MINUS_SRC_ALPHA,[cp]:i.ONE_MINUS_DST_COLOR,[np]:i.ONE_MINUS_DST_ALPHA,[up]:i.CONSTANT_COLOR,[dp]:i.ONE_MINUS_CONSTANT_COLOR,[fp]:i.CONSTANT_ALPHA,[pp]:i.ONE_MINUS_CONSTANT_ALPHA};function O(B,xe,Z,ae,Ie,Me,ht,zt,oi,yt){if(B===Ua){v===!0&&(Ve(i.BLEND),v=!1);return}if(v===!1&&(_e(i.BLEND),v=!0),B!==Jf){if(B!==m||yt!==E){if((p!==Ja||M!==Ja)&&(i.blendEquation(i.FUNC_ADD),p=Ja,M=Ja),yt)switch(B){case Hi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ne:i.blendFunc(i.ONE,i.ONE);break;case Fh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ne:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Fh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}y=null,S=null,U=null,T=null,R.set(0,0,0),I=0,m=B,E=yt}return}Ie=Ie||xe,Me=Me||Z,ht=ht||ae,(xe!==p||Ie!==M)&&(i.blendEquationSeparate(re[xe],re[Ie]),p=xe,M=Ie),(Z!==y||ae!==S||Me!==U||ht!==T)&&(i.blendFuncSeparate(me[Z],me[ae],me[Me],me[ht]),y=Z,S=ae,U=Me,T=ht),(zt.equals(R)===!1||oi!==I)&&(i.blendColor(zt.r,zt.g,zt.b,oi),R.copy(zt),I=oi),m=B,E=!1}function Ee(B,xe){B.side===mt?Ve(i.CULL_FACE):_e(i.CULL_FACE);let Z=B.side===fi;xe&&(Z=!Z),Pe(Z),B.blending===Hi&&B.transparent===!1?O(Ua):O(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),s.setMask(B.colorWrite);const ae=B.stencilWrite;n.setTest(ae),ae&&(n.setMask(B.stencilWriteMask),n.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),n.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ke(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?_e(i.SAMPLE_ALPHA_TO_COVERAGE):Ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(B){w!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),w=B)}function Se(B){B!==Yf?(_e(i.CULL_FACE),B!==D&&(B===Bh?i.cullFace(i.BACK):B===$f?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ve(i.CULL_FACE),D=B}function ye(B){B!==W&&(J&&i.lineWidth(B),W=B)}function Ke(B,xe,Z){B?(_e(i.POLYGON_OFFSET_FILL),(V!==xe||Y!==Z)&&(i.polygonOffset(xe,Z),V=xe,Y=Z)):Ve(i.POLYGON_OFFSET_FILL)}function we(B){B?_e(i.SCISSOR_TEST):Ve(i.SCISSOR_TEST)}function P(B){B===void 0&&(B=i.TEXTURE0+te-1),fe!==B&&(i.activeTexture(B),fe=B)}function b(B,xe,Z){Z===void 0&&(fe===null?Z=i.TEXTURE0+te-1:Z=fe);let ae=Ce[Z];ae===void 0&&(ae={type:void 0,texture:void 0},Ce[Z]=ae),(ae.type!==B||ae.texture!==xe)&&(fe!==Z&&(i.activeTexture(Z),fe=Z),i.bindTexture(B,xe||Re[B]),ae.type=B,ae.texture=xe)}function A(){const B=Ce[fe];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function N(){try{i.compressedTexImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function H(){try{i.compressedTexImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function F(){try{i.texSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ie(){try{i.texSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ee(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ge(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ke(){try{i.texStorage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function se(){try{i.texStorage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Te(){try{i.texImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Fe(){try{i.texImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function We(B){ut.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),ut.copy(B))}function Ae(B){Q.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),Q.copy(B))}function tt(B,xe){let Z=c.get(xe);Z===void 0&&(Z=new WeakMap,c.set(xe,Z));let ae=Z.get(B);ae===void 0&&(ae=i.getUniformBlockIndex(xe,B.name),Z.set(B,ae))}function Qe(B,xe){const Z=c.get(xe).get(B);l.get(xe)!==Z&&(i.uniformBlockBinding(xe,Z,B.__bindingPointIndex),l.set(xe,Z))}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},fe=null,Ce={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,y=null,S=null,M=null,U=null,T=null,R=new Le(0,0,0),I=0,E=!1,w=null,D=null,W=null,V=null,Y=null,ut.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),n.reset()}return{buffers:{color:s,depth:o,stencil:n},enable:_e,disable:Ve,bindFramebuffer:Be,drawBuffers:qe,useProgram:oe,setBlending:O,setMaterial:Ee,setFlipSided:Pe,setCullFace:Se,setLineWidth:ye,setPolygonOffset:Ke,setScissorTest:we,activeTexture:P,bindTexture:b,unbindTexture:A,compressedTexImage2D:N,compressedTexImage3D:H,texImage2D:Te,texImage3D:Fe,updateUBOMapping:tt,uniformBlockBinding:Qe,texStorage2D:ke,texStorage3D:se,texSubImage2D:F,texSubImage3D:ie,compressedTexSubImage2D:ee,compressedTexSubImage3D:ge,scissor:We,viewport:Ae,reset:xt}}function hd(i,e,t,a){const r=Jv(a);switch(t){case qh:return i*e;case $h:return i*e;case Zh:return i*e*2;case hl:return i*e/r.components*r.byteLength;case ul:return i*e/r.components*r.byteLength;case Jh:return i*e*2/r.components*r.byteLength;case dl:return i*e*2/r.components*r.byteLength;case Yh:return i*e*3/r.components*r.byteLength;case Gi:return i*e*4/r.components*r.byteLength;case fl:return i*e*4/r.components*r.byteLength;case _o:case xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yo:case Mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ml:case vl:return Math.max(i,16)*Math.max(e,8)/4;case pl:case gl:return Math.max(i,8)*Math.max(e,8)/2;case _l:case xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case wl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case bl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case El:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Al:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Il:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ul:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Dl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case So:case Ol:case Nl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Kh:case zl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Bl:case kl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jv(i){switch(i){case pa:case Wh:return{byteLength:1,components:1};case _s:case Xh:case xs:return{byteLength:2,components:1};case ll:case cl:return{byteLength:2,components:4};case er:case nl:case ia:return{byteLength:4,components:1};case jh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Kv(i,e,t,a,r,s,o){const n=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new le,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,b){return f?new OffscreenCanvas(P,b):bs("canvas")}function v(P,b,A){let N=1;const H=we(P);if((H.width>A||H.height>A)&&(N=A/Math.max(H.width,H.height)),N<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const F=Math.floor(N*H.width),ie=Math.floor(N*H.height);u===void 0&&(u=g(F,ie));const ee=b?g(F,ie):u;return ee.width=F,ee.height=ie,ee.getContext("2d").drawImage(P,0,0,F,ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+H.width+"x"+H.height+") to ("+F+"x"+ie+")."),ee}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+H.width+"x"+H.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(P,b,A,N,H=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let F=b;if(b===i.RED&&(A===i.FLOAT&&(F=i.R32F),A===i.HALF_FLOAT&&(F=i.R16F),A===i.UNSIGNED_BYTE&&(F=i.R8)),b===i.RED_INTEGER&&(A===i.UNSIGNED_BYTE&&(F=i.R8UI),A===i.UNSIGNED_SHORT&&(F=i.R16UI),A===i.UNSIGNED_INT&&(F=i.R32UI),A===i.BYTE&&(F=i.R8I),A===i.SHORT&&(F=i.R16I),A===i.INT&&(F=i.R32I)),b===i.RG&&(A===i.FLOAT&&(F=i.RG32F),A===i.HALF_FLOAT&&(F=i.RG16F),A===i.UNSIGNED_BYTE&&(F=i.RG8)),b===i.RG_INTEGER&&(A===i.UNSIGNED_BYTE&&(F=i.RG8UI),A===i.UNSIGNED_SHORT&&(F=i.RG16UI),A===i.UNSIGNED_INT&&(F=i.RG32UI),A===i.BYTE&&(F=i.RG8I),A===i.SHORT&&(F=i.RG16I),A===i.INT&&(F=i.RG32I)),b===i.RGB_INTEGER&&(A===i.UNSIGNED_BYTE&&(F=i.RGB8UI),A===i.UNSIGNED_SHORT&&(F=i.RGB16UI),A===i.UNSIGNED_INT&&(F=i.RGB32UI),A===i.BYTE&&(F=i.RGB8I),A===i.SHORT&&(F=i.RGB16I),A===i.INT&&(F=i.RGB32I)),b===i.RGBA_INTEGER&&(A===i.UNSIGNED_BYTE&&(F=i.RGBA8UI),A===i.UNSIGNED_SHORT&&(F=i.RGBA16UI),A===i.UNSIGNED_INT&&(F=i.RGBA32UI),A===i.BYTE&&(F=i.RGBA8I),A===i.SHORT&&(F=i.RGBA16I),A===i.INT&&(F=i.RGBA32I)),b===i.RGB&&A===i.UNSIGNED_INT_5_9_9_9_REV&&(F=i.RGB9_E5),b===i.RGBA){const ie=H?wo:dt.getTransfer(N);A===i.FLOAT&&(F=i.RGBA32F),A===i.HALF_FLOAT&&(F=i.RGBA16F),A===i.UNSIGNED_BYTE&&(F=ie===wt?i.SRGB8_ALPHA8:i.RGBA8),A===i.UNSIGNED_SHORT_4_4_4_4&&(F=i.RGBA4),A===i.UNSIGNED_SHORT_5_5_5_1&&(F=i.RGB5_A1)}return(F===i.R16F||F===i.R32F||F===i.RG16F||F===i.RG32F||F===i.RGBA16F||F===i.RGBA32F)&&e.get("EXT_color_buffer_float"),F}function M(P,b){let A;return P?b===null||b===er||b===Cr?A=i.DEPTH24_STENCIL8:b===ia?A=i.DEPTH32F_STENCIL8:b===_s&&(A=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===er||b===Cr?A=i.DEPTH_COMPONENT24:b===ia?A=i.DEPTH_COMPONENT32F:b===_s&&(A=i.DEPTH_COMPONENT16),A}function U(P,b){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==bi&&P.minFilter!==ta?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function T(P){const b=P.target;b.removeEventListener("dispose",T),I(b),b.isVideoTexture&&h.delete(b)}function R(P){const b=P.target;b.removeEventListener("dispose",R),w(b)}function I(P){const b=a.get(P);if(b.__webglInit===void 0)return;const A=P.source,N=d.get(A);if(N){const H=N[b.__cacheKey];H.usedTimes--,H.usedTimes===0&&E(P),Object.keys(N).length===0&&d.delete(A)}a.remove(P)}function E(P){const b=a.get(P);i.deleteTexture(b.__webglTexture);const A=P.source,N=d.get(A);delete N[b.__cacheKey],o.memory.textures--}function w(P){const b=a.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),a.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(b.__webglFramebuffer[N]))for(let H=0;H<b.__webglFramebuffer[N].length;H++)i.deleteFramebuffer(b.__webglFramebuffer[N][H]);else i.deleteFramebuffer(b.__webglFramebuffer[N]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[N])}else{if(Array.isArray(b.__webglFramebuffer))for(let N=0;N<b.__webglFramebuffer.length;N++)i.deleteFramebuffer(b.__webglFramebuffer[N]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let N=0;N<b.__webglColorRenderbuffer.length;N++)b.__webglColorRenderbuffer[N]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[N]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const A=P.textures;for(let N=0,H=A.length;N<H;N++){const F=a.get(A[N]);F.__webglTexture&&(i.deleteTexture(F.__webglTexture),o.memory.textures--),a.remove(A[N])}a.remove(P)}let D=0;function W(){D=0}function V(){const P=D;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),D+=1,P}function Y(P){const b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function te(P,b){const A=a.get(P);if(P.isVideoTexture&&ye(P),P.isRenderTargetTexture===!1&&P.version>0&&A.__version!==P.version){const N=P.image;if(N===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(N.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(A,P,b);return}}t.bindTexture(i.TEXTURE_2D,A.__webglTexture,i.TEXTURE0+b)}function J(P,b){const A=a.get(P);if(P.version>0&&A.__version!==P.version){Q(A,P,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,A.__webglTexture,i.TEXTURE0+b)}function ce(P,b){const A=a.get(P);if(P.version>0&&A.__version!==P.version){Q(A,P,b);return}t.bindTexture(i.TEXTURE_3D,A.__webglTexture,i.TEXTURE0+b)}function $(P,b){const A=a.get(P);if(P.version>0&&A.__version!==P.version){pe(A,P,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+b)}const fe={[fa]:i.REPEAT,[Ka]:i.CLAMP_TO_EDGE,[sl]:i.MIRRORED_REPEAT},Ce={[bi]:i.NEAREST,[bp]:i.NEAREST_MIPMAP_NEAREST,[vo]:i.NEAREST_MIPMAP_LINEAR,[ta]:i.LINEAR,[ol]:i.LINEAR_MIPMAP_NEAREST,[Qa]:i.LINEAR_MIPMAP_LINEAR},je={[Cp]:i.NEVER,[Dp]:i.ALWAYS,[Rp]:i.LESS,[tu]:i.LEQUAL,[Pp]:i.EQUAL,[Up]:i.GEQUAL,[Ip]:i.GREATER,[Lp]:i.NOTEQUAL};function Je(P,b){if(b.type===ia&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===ta||b.magFilter===ol||b.magFilter===vo||b.magFilter===Qa||b.minFilter===ta||b.minFilter===ol||b.minFilter===vo||b.minFilter===Qa)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,fe[b.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,fe[b.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,fe[b.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Ce[b.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Ce[b.minFilter]),b.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,je[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===bi||b.minFilter!==vo&&b.minFilter!==Qa||b.type===ia&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||a.get(b).__currentAnisotropy){const A=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,A.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),a.get(b).__currentAnisotropy=b.anisotropy}}}function ut(P,b){let A=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",T));const N=b.source;let H=d.get(N);H===void 0&&(H={},d.set(N,H));const F=Y(b);if(F!==P.__cacheKey){H[F]===void 0&&(H[F]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,A=!0),H[F].usedTimes++;const ie=H[P.__cacheKey];ie!==void 0&&(H[P.__cacheKey].usedTimes--,ie.usedTimes===0&&E(b)),P.__cacheKey=F,P.__webglTexture=H[F].texture}return A}function Q(P,b,A){let N=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(N=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(N=i.TEXTURE_3D);const H=ut(P,b),F=b.source;t.bindTexture(N,P.__webglTexture,i.TEXTURE0+A);const ie=a.get(F);if(F.version!==ie.__version||H===!0){t.activeTexture(i.TEXTURE0+A);const ee=dt.getPrimaries(dt.workingColorSpace),ge=b.colorSpace===Vi?null:dt.getPrimaries(b.colorSpace),ke=b.colorSpace===Vi||ee===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let se=v(b.image,!1,r.maxTextureSize);se=Ke(b,se);const Te=s.convert(b.format,b.colorSpace),Fe=s.convert(b.type);let We=S(b.internalFormat,Te,Fe,b.colorSpace,b.isVideoTexture);Je(N,b);let Ae;const tt=b.mipmaps,Qe=b.isVideoTexture!==!0,xt=ie.__version===void 0||H===!0,B=F.dataReady,xe=U(b,se);if(b.isDepthTexture)We=M(b.format===Pr,b.type),xt&&(Qe?t.texStorage2D(i.TEXTURE_2D,1,We,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,We,se.width,se.height,0,Te,Fe,null));else if(b.isDataTexture)if(tt.length>0){Qe&&xt&&t.texStorage2D(i.TEXTURE_2D,xe,We,tt[0].width,tt[0].height);for(let Z=0,ae=tt.length;Z<ae;Z++)Ae=tt[Z],Qe?B&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,Ae.width,Ae.height,Te,Fe,Ae.data):t.texImage2D(i.TEXTURE_2D,Z,We,Ae.width,Ae.height,0,Te,Fe,Ae.data);b.generateMipmaps=!1}else Qe?(xt&&t.texStorage2D(i.TEXTURE_2D,xe,We,se.width,se.height),B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,se.width,se.height,Te,Fe,se.data)):t.texImage2D(i.TEXTURE_2D,0,We,se.width,se.height,0,Te,Fe,se.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Qe&&xt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,We,tt[0].width,tt[0].height,se.depth);for(let Z=0,ae=tt.length;Z<ae;Z++)if(Ae=tt[Z],b.format!==Gi)if(Te!==null)if(Qe){if(B)if(b.layerUpdates.size>0){const Ie=hd(Ae.width,Ae.height,b.format,b.type);for(const Me of b.layerUpdates){const ht=Ae.data.subarray(Me*Ie/Ae.data.BYTES_PER_ELEMENT,(Me+1)*Ie/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,Me,Ae.width,Ae.height,1,Te,ht)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Ae.width,Ae.height,se.depth,Te,Ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,We,Ae.width,Ae.height,se.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qe?B&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Ae.width,Ae.height,se.depth,Te,Fe,Ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Z,We,Ae.width,Ae.height,se.depth,0,Te,Fe,Ae.data)}else{Qe&&xt&&t.texStorage2D(i.TEXTURE_2D,xe,We,tt[0].width,tt[0].height);for(let Z=0,ae=tt.length;Z<ae;Z++)Ae=tt[Z],b.format!==Gi?Te!==null?Qe?B&&t.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,Ae.width,Ae.height,Te,Ae.data):t.compressedTexImage2D(i.TEXTURE_2D,Z,We,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qe?B&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,Ae.width,Ae.height,Te,Fe,Ae.data):t.texImage2D(i.TEXTURE_2D,Z,We,Ae.width,Ae.height,0,Te,Fe,Ae.data)}else if(b.isDataArrayTexture)if(Qe){if(xt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,We,se.width,se.height,se.depth),B)if(b.layerUpdates.size>0){const Z=hd(se.width,se.height,b.format,b.type);for(const ae of b.layerUpdates){const Ie=se.data.subarray(ae*Z/se.data.BYTES_PER_ELEMENT,(ae+1)*Z/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,se.width,se.height,1,Te,Fe,Ie)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Te,Fe,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,We,se.width,se.height,se.depth,0,Te,Fe,se.data);else if(b.isData3DTexture)Qe?(xt&&t.texStorage3D(i.TEXTURE_3D,xe,We,se.width,se.height,se.depth),B&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Te,Fe,se.data)):t.texImage3D(i.TEXTURE_3D,0,We,se.width,se.height,se.depth,0,Te,Fe,se.data);else if(b.isFramebufferTexture){if(xt)if(Qe)t.texStorage2D(i.TEXTURE_2D,xe,We,se.width,se.height);else{let Z=se.width,ae=se.height;for(let Ie=0;Ie<xe;Ie++)t.texImage2D(i.TEXTURE_2D,Ie,We,Z,ae,0,Te,Fe,null),Z>>=1,ae>>=1}}else if(tt.length>0){if(Qe&&xt){const Z=we(tt[0]);t.texStorage2D(i.TEXTURE_2D,xe,We,Z.width,Z.height)}for(let Z=0,ae=tt.length;Z<ae;Z++)Ae=tt[Z],Qe?B&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,Te,Fe,Ae):t.texImage2D(i.TEXTURE_2D,Z,We,Te,Fe,Ae);b.generateMipmaps=!1}else if(Qe){if(xt){const Z=we(se);t.texStorage2D(i.TEXTURE_2D,xe,We,Z.width,Z.height)}B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,Fe,se)}else t.texImage2D(i.TEXTURE_2D,0,We,Te,Fe,se);m(b)&&p(N),ie.__version=F.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function pe(P,b,A){if(b.image.length!==6)return;const N=ut(P,b),H=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+A);const F=a.get(H);if(H.version!==F.__version||N===!0){t.activeTexture(i.TEXTURE0+A);const ie=dt.getPrimaries(dt.workingColorSpace),ee=b.colorSpace===Vi?null:dt.getPrimaries(b.colorSpace),ge=b.colorSpace===Vi||ie===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);const ke=b.isCompressedTexture||b.image[0].isCompressedTexture,se=b.image[0]&&b.image[0].isDataTexture,Te=[];for(let ae=0;ae<6;ae++)!ke&&!se?Te[ae]=v(b.image[ae],!0,r.maxCubemapSize):Te[ae]=se?b.image[ae].image:b.image[ae],Te[ae]=Ke(b,Te[ae]);const Fe=Te[0],We=s.convert(b.format,b.colorSpace),Ae=s.convert(b.type),tt=S(b.internalFormat,We,Ae,b.colorSpace),Qe=b.isVideoTexture!==!0,xt=F.__version===void 0||N===!0,B=H.dataReady;let xe=U(b,Fe);Je(i.TEXTURE_CUBE_MAP,b);let Z;if(ke){Qe&&xt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,tt,Fe.width,Fe.height);for(let ae=0;ae<6;ae++){Z=Te[ae].mipmaps;for(let Ie=0;Ie<Z.length;Ie++){const Me=Z[Ie];b.format!==Gi?We!==null?Qe?B&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie,0,0,Me.width,Me.height,We,Me.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie,tt,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qe?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie,0,0,Me.width,Me.height,We,Ae,Me.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie,tt,Me.width,Me.height,0,We,Ae,Me.data)}}}else{if(Z=b.mipmaps,Qe&&xt){Z.length>0&&xe++;const ae=we(Te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,tt,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(se){Qe?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Te[ae].width,Te[ae].height,We,Ae,Te[ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,tt,Te[ae].width,Te[ae].height,0,We,Ae,Te[ae].data);for(let Ie=0;Ie<Z.length;Ie++){const Me=Z[Ie].image[ae].image;Qe?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie+1,0,0,Me.width,Me.height,We,Ae,Me.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie+1,tt,Me.width,Me.height,0,We,Ae,Me.data)}}else{Qe?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,We,Ae,Te[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,tt,We,Ae,Te[ae]);for(let Ie=0;Ie<Z.length;Ie++){const Me=Z[Ie];Qe?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie+1,0,0,We,Ae,Me.image[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ie+1,tt,We,Ae,Me.image[ae])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),F.__version=H.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function Re(P,b,A,N,H,F){const ie=s.convert(A.format,A.colorSpace),ee=s.convert(A.type),ge=S(A.internalFormat,ie,ee,A.colorSpace),ke=a.get(b),se=a.get(A);if(se.__renderTarget=b,!ke.__hasExternalTextures){const Te=Math.max(1,b.width>>F),Fe=Math.max(1,b.height>>F);H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?t.texImage3D(H,F,ge,Te,Fe,b.depth,0,ie,ee,null):t.texImage2D(H,F,ge,Te,Fe,0,ie,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),Se(b)?n.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,N,H,se.__webglTexture,0,Pe(b)):(H===i.TEXTURE_2D||H>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&H<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,N,H,se.__webglTexture,F),t.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(P,b,A){if(i.bindRenderbuffer(i.RENDERBUFFER,P),b.depthBuffer){const N=b.depthTexture,H=N&&N.isDepthTexture?N.type:null,F=M(b.stencilBuffer,H),ie=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=Pe(b);Se(b)?n.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee,F,b.width,b.height):A?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,F,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,F,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,P)}else{const N=b.textures;for(let H=0;H<N.length;H++){const F=N[H],ie=s.convert(F.format,F.colorSpace),ee=s.convert(F.type),ge=S(F.internalFormat,ie,ee,F.colorSpace),ke=Pe(b);A&&Se(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,ge,b.width,b.height):Se(b)?n.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ke,ge,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ge,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ve(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const A=a.get(b.depthTexture);A.__renderTarget=b,(!A.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),te(b.depthTexture,0);const N=A.__webglTexture,H=Pe(b);if(b.depthTexture.format===Rr)Se(b)?n.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,N,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,N,0);else if(b.depthTexture.format===Pr)Se(b)?n.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,N,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,N,0);else throw new Error("Unknown depthTexture format")}function Be(P){const b=a.get(P),A=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){const N=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),N){const H=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,N.removeEventListener("dispose",H)};N.addEventListener("dispose",H),b.__depthDisposeCallback=H}b.__boundDepthTexture=N}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(A)throw new Error("target.depthTexture not supported in Cube render targets");Ve(b.__webglFramebuffer,P)}else if(A){b.__webglDepthbuffer=[];for(let N=0;N<6;N++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[N]),b.__webglDepthbuffer[N]===void 0)b.__webglDepthbuffer[N]=i.createRenderbuffer(),_e(b.__webglDepthbuffer[N],P,!1);else{const H=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,F=b.__webglDepthbuffer[N];i.bindRenderbuffer(i.RENDERBUFFER,F),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,F)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),_e(b.__webglDepthbuffer,P,!1);else{const N=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,N,i.RENDERBUFFER,H)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(P,b,A){const N=a.get(P);b!==void 0&&Re(N.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),A!==void 0&&Be(P)}function oe(P){const b=P.texture,A=a.get(P),N=a.get(b);P.addEventListener("dispose",R);const H=P.textures,F=P.isWebGLCubeRenderTarget===!0,ie=H.length>1;if(ie||(N.__webglTexture===void 0&&(N.__webglTexture=i.createTexture()),N.__version=b.version,o.memory.textures++),F){A.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(b.mipmaps&&b.mipmaps.length>0){A.__webglFramebuffer[ee]=[];for(let ge=0;ge<b.mipmaps.length;ge++)A.__webglFramebuffer[ee][ge]=i.createFramebuffer()}else A.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){A.__webglFramebuffer=[];for(let ee=0;ee<b.mipmaps.length;ee++)A.__webglFramebuffer[ee]=i.createFramebuffer()}else A.__webglFramebuffer=i.createFramebuffer();if(ie)for(let ee=0,ge=H.length;ee<ge;ee++){const ke=a.get(H[ee]);ke.__webglTexture===void 0&&(ke.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&Se(P)===!1){A.__webglMultisampledFramebuffer=i.createFramebuffer(),A.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,A.__webglMultisampledFramebuffer);for(let ee=0;ee<H.length;ee++){const ge=H[ee];A.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,A.__webglColorRenderbuffer[ee]);const ke=s.convert(ge.format,ge.colorSpace),se=s.convert(ge.type),Te=S(ge.internalFormat,ke,se,ge.colorSpace,P.isXRRenderTarget===!0),Fe=Pe(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,Te,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,A.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(A.__webglDepthRenderbuffer=i.createRenderbuffer(),_e(A.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(F){t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture),Je(i.TEXTURE_CUBE_MAP,b);for(let ee=0;ee<6;ee++)if(b.mipmaps&&b.mipmaps.length>0)for(let ge=0;ge<b.mipmaps.length;ge++)Re(A.__webglFramebuffer[ee][ge],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge);else Re(A.__webglFramebuffer[ee],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);m(b)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ie){for(let ee=0,ge=H.length;ee<ge;ee++){const ke=H[ee],se=a.get(ke);t.bindTexture(i.TEXTURE_2D,se.__webglTexture),Je(i.TEXTURE_2D,ke),Re(A.__webglFramebuffer,P,ke,i.COLOR_ATTACHMENT0+ee,i.TEXTURE_2D,0),m(ke)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ee=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,N.__webglTexture),Je(ee,b),b.mipmaps&&b.mipmaps.length>0)for(let ge=0;ge<b.mipmaps.length;ge++)Re(A.__webglFramebuffer[ge],P,b,i.COLOR_ATTACHMENT0,ee,ge);else Re(A.__webglFramebuffer,P,b,i.COLOR_ATTACHMENT0,ee,0);m(b)&&p(ee),t.unbindTexture()}P.depthBuffer&&Be(P)}function re(P){const b=P.textures;for(let A=0,N=b.length;A<N;A++){const H=b[A];if(m(H)){const F=y(P),ie=a.get(H).__webglTexture;t.bindTexture(F,ie),p(F),t.unbindTexture()}}}const me=[],O=[];function Ee(P){if(P.samples>0){if(Se(P)===!1){const b=P.textures,A=P.width,N=P.height;let H=i.COLOR_BUFFER_BIT;const F=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=a.get(P),ee=b.length>1;if(ee)for(let ge=0;ge<b.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ie.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let ge=0;ge<b.length;ge++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(H|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(H|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ie.__webglColorRenderbuffer[ge]);const ke=a.get(b[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ke,0)}i.blitFramebuffer(0,0,A,N,0,0,A,N,H,i.NEAREST),l===!0&&(me.length=0,O.length=0,me.push(i.COLOR_ATTACHMENT0+ge),P.depthBuffer&&P.resolveDepthBuffer===!1&&(me.push(F),O.push(F),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,me))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let ge=0;ge<b.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,ie.__webglColorRenderbuffer[ge]);const ke=a.get(b[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,ke,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const b=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Pe(P){return Math.min(r.maxSamples,P.samples)}function Se(P){const b=a.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ye(P){const b=o.render.frame;h.get(P)!==b&&(h.set(P,b),P.update())}function Ke(P,b){const A=P.colorSpace,N=P.format,H=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||A!==Ir&&A!==Vi&&(dt.getTransfer(A)===wt?(N!==Gi||H!==pa)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",A)),b}function we(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=W,this.setTexture2D=te,this.setTexture2DArray=J,this.setTexture3D=ce,this.setTextureCube=$,this.rebindTextures=qe,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=Se}function Qv(i,e){function t(a,r=Vi){let s;const o=dt.getTransfer(r);if(a===pa)return i.UNSIGNED_BYTE;if(a===ll)return i.UNSIGNED_SHORT_4_4_4_4;if(a===cl)return i.UNSIGNED_SHORT_5_5_5_1;if(a===jh)return i.UNSIGNED_INT_5_9_9_9_REV;if(a===Wh)return i.BYTE;if(a===Xh)return i.SHORT;if(a===_s)return i.UNSIGNED_SHORT;if(a===nl)return i.INT;if(a===er)return i.UNSIGNED_INT;if(a===ia)return i.FLOAT;if(a===xs)return i.HALF_FLOAT;if(a===qh)return i.ALPHA;if(a===Yh)return i.RGB;if(a===Gi)return i.RGBA;if(a===$h)return i.LUMINANCE;if(a===Zh)return i.LUMINANCE_ALPHA;if(a===Rr)return i.DEPTH_COMPONENT;if(a===Pr)return i.DEPTH_STENCIL;if(a===hl)return i.RED;if(a===ul)return i.RED_INTEGER;if(a===Jh)return i.RG;if(a===dl)return i.RG_INTEGER;if(a===fl)return i.RGBA_INTEGER;if(a===_o||a===xo||a===yo||a===Mo)if(o===wt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(a===_o)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===xo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===yo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===Mo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(a===_o)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===xo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===yo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===Mo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===pl||a===ml||a===gl||a===vl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(a===pl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===ml)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===gl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===vl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===_l||a===xl||a===yl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(a===_l||a===xl)return o===wt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(a===yl)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(a===Ml||a===Sl||a===wl||a===bl||a===El||a===Tl||a===Al||a===Cl||a===Rl||a===Pl||a===Il||a===Ll||a===Ul||a===Dl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(a===Ml)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===Sl)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===wl)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===bl)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===El)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===Tl)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===Al)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===Cl)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===Rl)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===Pl)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===Il)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===Ll)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===Ul)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===Dl)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===So||a===Ol||a===Nl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(a===So)return o===wt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===Ol)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===Nl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===Kh||a===zl||a===Bl||a===kl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(a===So)return s.COMPRESSED_RED_RGTC1_EXT;if(a===zl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===Bl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===kl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===Cr?i.UNSIGNED_INT_24_8:i[a]!==void 0?i[a]:null}return{convert:t}}class e2 extends Ai{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class wa extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const t2={type:"move"};class _c{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const a of e.hand.values())this._getHandJoint(t,a)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,a){let r=null,s=null,o=null;const n=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,a),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,a),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));n!==null&&(r=t.getPose(e.targetRaySpace,a),r===null&&s!==null&&(r=s),r!==null&&(n.matrix.fromArray(r.transform.matrix),n.matrix.decompose(n.position,n.rotation,n.scale),n.matrixWorldNeedsUpdate=!0,r.linearVelocity?(n.hasLinearVelocity=!0,n.linearVelocity.copy(r.linearVelocity)):n.hasLinearVelocity=!1,r.angularVelocity?(n.hasAngularVelocity=!0,n.angularVelocity.copy(r.angularVelocity)):n.hasAngularVelocity=!1,this.dispatchEvent(t2)))}return n!==null&&(n.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const a=new wa;a.matrixAutoUpdate=!1,a.visible=!1,e.joints[t.jointName]=a,e.add(a)}return e.joints[t.jointName]}}const i2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a2=`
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

}`;class r2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,a){if(this.texture===null){const r=new si,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=a.depthNear||t.depthFar!=a.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,a=new Bt({vertexShader:i2,fragmentShader:a2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new K(new Ze(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class s2 extends Ur{constructor(e,t){super();const a=this;let r=null,s=1,o=null,n="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const v=new r2,m=t.getContextAttributes();let p=null,y=null;const S=[],M=[],U=new le;let T=null;const R=new Ai;R.viewport=new Et;const I=new Ai;I.viewport=new Et;const E=[R,I],w=new e2;let D=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let pe=S[Q];return pe===void 0&&(pe=new _c,S[Q]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(Q){let pe=S[Q];return pe===void 0&&(pe=new _c,S[Q]=pe),pe.getGripSpace()},this.getHand=function(Q){let pe=S[Q];return pe===void 0&&(pe=new _c,S[Q]=pe),pe.getHandSpace()};function V(Q){const pe=M.indexOf(Q.inputSource);if(pe===-1)return;const Re=S[pe];Re!==void 0&&(Re.update(Q.inputSource,Q.frame,c||o),Re.dispatchEvent({type:Q.type,data:Q.inputSource}))}function Y(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",Y),r.removeEventListener("inputsourceschange",te);for(let Q=0;Q<S.length;Q++){const pe=M[Q];pe!==null&&(M[Q]=null,S[Q].disconnect(pe))}D=null,W=null,v.reset(),e.setRenderTarget(p),f=null,d=null,u=null,r=null,y=null,ut.stop(),a.isPresenting=!1,e.setPixelRatio(T),e.setSize(U.width,U.height,!1),a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,a.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){n=Q,a.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",Y),r.addEventListener("inputsourceschange",te),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(U),r.renderState.layers===void 0){const pe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,pe),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ir(f.framebufferWidth,f.framebufferHeight,{format:Gi,type:pa,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let pe=null,Re=null,_e=null;m.depth&&(_e=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=m.stencil?Pr:Rr,Re=m.stencil?Cr:er);const Ve={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:s};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(Ve),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ir(d.textureWidth,d.textureHeight,{format:Gi,type:pa,depthTexture:new Gu(d.textureWidth,d.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(n),ut.setContext(r),ut.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function te(Q){for(let pe=0;pe<Q.removed.length;pe++){const Re=Q.removed[pe],_e=M.indexOf(Re);_e>=0&&(M[_e]=null,S[_e].disconnect(Re))}for(let pe=0;pe<Q.added.length;pe++){const Re=Q.added[pe];let _e=M.indexOf(Re);if(_e===-1){for(let Be=0;Be<S.length;Be++)if(Be>=M.length){M.push(Re),_e=Be;break}else if(M[Be]===null){M[Be]=Re,_e=Be;break}if(_e===-1)break}const Ve=S[_e];Ve&&Ve.connect(Re)}}const J=new L,ce=new L;function $(Q,pe,Re){J.setFromMatrixPosition(pe.matrixWorld),ce.setFromMatrixPosition(Re.matrixWorld);const _e=J.distanceTo(ce),Ve=pe.projectionMatrix.elements,Be=Re.projectionMatrix.elements,qe=Ve[14]/(Ve[10]-1),oe=Ve[14]/(Ve[10]+1),re=(Ve[9]+1)/Ve[5],me=(Ve[9]-1)/Ve[5],O=(Ve[8]-1)/Ve[0],Ee=(Be[8]+1)/Be[0],Pe=qe*O,Se=qe*Ee,ye=_e/(-O+Ee),Ke=ye*-O;if(pe.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Ke),Q.translateZ(ye),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Ve[10]===-1)Q.projectionMatrix.copy(pe.projectionMatrix),Q.projectionMatrixInverse.copy(pe.projectionMatrixInverse);else{const we=qe+ye,P=oe+ye,b=Pe-Ke,A=Se+(_e-Ke),N=re*oe/P*we,H=me*oe/P*we;Q.projectionMatrix.makePerspective(b,A,N,H,we,P),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function fe(Q,pe){pe===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(pe.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let pe=Q.near,Re=Q.far;v.texture!==null&&(v.depthNear>0&&(pe=v.depthNear),v.depthFar>0&&(Re=v.depthFar)),w.near=I.near=R.near=pe,w.far=I.far=R.far=Re,(D!==w.near||W!==w.far)&&(r.updateRenderState({depthNear:w.near,depthFar:w.far}),D=w.near,W=w.far),R.layers.mask=Q.layers.mask|2,I.layers.mask=Q.layers.mask|4,w.layers.mask=R.layers.mask|I.layers.mask;const _e=Q.parent,Ve=w.cameras;fe(w,_e);for(let Be=0;Be<Ve.length;Be++)fe(Ve[Be],_e);Ve.length===2?$(w,R,I):w.projectionMatrix.copy(R.projectionMatrix),Ce(Q,w,_e)};function Ce(Q,pe,Re){Re===null?Q.matrix.copy(pe.matrixWorld):(Q.matrix.copy(Re.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(pe.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(pe.projectionMatrix),Q.projectionMatrixInverse.copy(pe.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Ss*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(w)};let je=null;function Je(Q,pe){if(h=pe.getViewerPose(c||o),g=pe,h!==null){const Re=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let _e=!1;Re.length!==w.cameras.length&&(w.cameras.length=0,_e=!0);for(let Be=0;Be<Re.length;Be++){const qe=Re[Be];let oe=null;if(f!==null)oe=f.getViewport(qe);else{const me=u.getViewSubImage(d,qe);oe=me.viewport,Be===0&&(e.setRenderTargetTextures(y,me.colorTexture,d.ignoreDepthValues?void 0:me.depthStencilTexture),e.setRenderTarget(y))}let re=E[Be];re===void 0&&(re=new Ai,re.layers.enable(Be),re.viewport=new Et,E[Be]=re),re.matrix.fromArray(qe.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(qe.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(oe.x,oe.y,oe.width,oe.height),Be===0&&(w.matrix.copy(re.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),_e===!0&&w.cameras.push(re)}const Ve=r.enabledFeatures;if(Ve&&Ve.includes("depth-sensing")){const Be=u.getDepthInformation(Re[0]);Be&&Be.isValid&&Be.texture&&v.init(e,Be,r.renderState)}}for(let Re=0;Re<S.length;Re++){const _e=M[Re],Ve=S[Re];_e!==null&&Ve!==void 0&&Ve.update(_e,pe,c||o)}je&&je(Q,pe),pe.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:pe}),g=null}const ut=new Uu;ut.setAnimationLoop(Je),this.setAnimationLoop=function(Q){je=Q},this.dispose=function(){}}}const dr=new Ni,o2=new nt;function n2(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function a(m,p){p.color.getRGB(m.fogColor.value,Cu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,y,S,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&n(m,p)):p.isPointsMaterial?l(m,p,y,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===fi&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===fi&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=e.get(p),S=y.envMap,M=y.envMapRotation;S&&(m.envMap.value=S,dr.copy(M),dr.x*=-1,dr.y*=-1,dr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(dr.y*=-1,dr.z*=-1),m.envMapRotation.value.setFromMatrix4(o2.makeRotationFromEuler(dr)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function n(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=S*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===fi&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:r}}function l2(i,e,t,a){let r={},s={},o=[];const n=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,S){const M=S.program;a.uniformBlockBinding(y,M)}function c(y,S){let M=r[y.id];M===void 0&&(g(y),M=h(y),r[y.id]=M,y.addEventListener("dispose",m));const U=S.program;a.updateUBOMapping(y,U);const T=e.render.frame;s[y.id]!==T&&(d(y),s[y.id]=T)}function h(y){const S=u();y.__bindingPointIndex=S;const M=i.createBuffer(),U=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,U,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,M),M}function u(){for(let y=0;y<n;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const S=r[y.id],M=y.uniforms,U=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let T=0,R=M.length;T<R;T++){const I=Array.isArray(M[T])?M[T]:[M[T]];for(let E=0,w=I.length;E<w;E++){const D=I[E];if(f(D,T,E,U)===!0){const W=D.__offset,V=Array.isArray(D.value)?D.value:[D.value];let Y=0;for(let te=0;te<V.length;te++){const J=V[te],ce=v(J);typeof J=="number"||typeof J=="boolean"?(D.__data[0]=J,i.bufferSubData(i.UNIFORM_BUFFER,W+Y,D.__data)):J.isMatrix3?(D.__data[0]=J.elements[0],D.__data[1]=J.elements[1],D.__data[2]=J.elements[2],D.__data[3]=0,D.__data[4]=J.elements[3],D.__data[5]=J.elements[4],D.__data[6]=J.elements[5],D.__data[7]=0,D.__data[8]=J.elements[6],D.__data[9]=J.elements[7],D.__data[10]=J.elements[8],D.__data[11]=0):(J.toArray(D.__data,Y),Y+=ce.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,S,M,U){const T=y.value,R=S+"_"+M;if(U[R]===void 0)return typeof T=="number"||typeof T=="boolean"?U[R]=T:U[R]=T.clone(),!0;{const I=U[R];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return U[R]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function g(y){const S=y.uniforms;let M=0;const U=16;for(let R=0,I=S.length;R<I;R++){const E=Array.isArray(S[R])?S[R]:[S[R]];for(let w=0,D=E.length;w<D;w++){const W=E[w],V=Array.isArray(W.value)?W.value:[W.value];for(let Y=0,te=V.length;Y<te;Y++){const J=V[Y],ce=v(J),$=M%U,fe=$%ce.boundary,Ce=$+fe;M+=fe,Ce!==0&&U-Ce<ce.storage&&(M+=U-Ce),W.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=M,M+=ce.storage}}}const T=M%U;return T>0&&(M+=U-T),y.__size=M,y.__cache={},this}function v(y){const S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=48,S.storage=48):y.isMatrix4?(S.boundary=64,S.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),S}function m(y){const S=y.target;S.removeEventListener("dispose",m);const M=o.indexOf(S.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function p(){for(const y in r)i.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}class c2{constructor(e={}){const{canvas:t=Jp(),context:a=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:n=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=a.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const y=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ct,this.toneMapping=Da,this.toneMappingExposure=1;const M=this;let U=!1,T=0,R=0,I=null,E=-1,w=null;const D=new Et,W=new Et;let V=null;const Y=new Le(0);let te=0,J=t.width,ce=t.height,$=1,fe=null,Ce=null;const je=new Et(0,0,J,ce),Je=new Et(0,0,J,ce);let ut=!1;const Q=new cc;let pe=!1,Re=!1;const _e=new nt,Ve=new nt,Be=new L,qe=new Et,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let re=!1;function me(){return I===null?$:1}let O=a;function Ee(C,G){return t.getContext(C,G)}try{const C={alpha:!0,depth:r,stencil:s,antialias:n,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${qn}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",Me,!1),O===null){const G="webgl2";if(O=Ee(G,C),O===null)throw Ee(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Pe,Se,ye,Ke,we,P,b,A,N,H,F,ie,ee,ge,ke,se,Te,Fe,We,Ae,tt,Qe,xt,B;function xe(){Pe=new p1(O),Pe.init(),Qe=new Qv(O,Pe),Se=new l1(O,Pe,e,Qe),ye=new Zv(O,Pe),Se.reverseDepthBuffer&&d&&ye.buffers.depth.setReversed(!0),Ke=new v1(O),we=new Ov,P=new Kv(O,Pe,ye,we,Se,Qe,Ke),b=new h1(M),A=new f1(M),N=new b0(O),xt=new o1(O,N),H=new m1(O,N,Ke,xt),F=new x1(O,H,N,Ke),We=new _1(O,Se,P),se=new c1(we),ie=new Dv(M,b,A,Pe,Se,xt,se),ee=new n2(M,we),ge=new zv,ke=new Vv(Pe),Fe=new s1(M,b,A,ye,F,f,l),Te=new Yv(M,F,Se),B=new l2(O,Ke,Se,ye),Ae=new n1(O,Pe,Ke),tt=new g1(O,Pe,Ke),Ke.programs=ie.programs,M.capabilities=Se,M.extensions=Pe,M.properties=we,M.renderLists=ge,M.shadowMap=Te,M.state=ye,M.info=Ke}xe();const Z=new s2(M,O);this.xr=Z,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const C=Pe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Pe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(C){C!==void 0&&($=C,this.setSize(J,ce,!1))},this.getSize=function(C){return C.set(J,ce)},this.setSize=function(C,G,X=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=C,ce=G,t.width=Math.floor(C*$),t.height=Math.floor(G*$),X===!0&&(t.style.width=C+"px",t.style.height=G+"px"),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(J*$,ce*$).floor()},this.setDrawingBufferSize=function(C,G,X){J=C,ce=G,$=X,t.width=Math.floor(C*X),t.height=Math.floor(G*X),this.setViewport(0,0,C,G)},this.getCurrentViewport=function(C){return C.copy(D)},this.getViewport=function(C){return C.copy(je)},this.setViewport=function(C,G,X,j){C.isVector4?je.set(C.x,C.y,C.z,C.w):je.set(C,G,X,j),ye.viewport(D.copy(je).multiplyScalar($).round())},this.getScissor=function(C){return C.copy(Je)},this.setScissor=function(C,G,X,j){C.isVector4?Je.set(C.x,C.y,C.z,C.w):Je.set(C,G,X,j),ye.scissor(W.copy(Je).multiplyScalar($).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(C){ye.setScissorTest(ut=C)},this.setOpaqueSort=function(C){fe=C},this.setTransparentSort=function(C){Ce=C},this.getClearColor=function(C){return C.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor.apply(Fe,arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha.apply(Fe,arguments)},this.clear=function(C=!0,G=!0,X=!0){let j=0;if(C){let k=!1;if(I!==null){const ue=I.texture.format;k=ue===fl||ue===dl||ue===ul}if(k){const ue=I.texture.type,Ue=ue===pa||ue===er||ue===_s||ue===Cr||ue===ll||ue===cl,ze=Fe.getClearColor(),He=Fe.getClearAlpha(),it=ze.r,at=ze.g,Ye=ze.b;Ue?(g[0]=it,g[1]=at,g[2]=Ye,g[3]=He,O.clearBufferuiv(O.COLOR,0,g)):(v[0]=it,v[1]=at,v[2]=Ye,v[3]=He,O.clearBufferiv(O.COLOR,0,v))}else j|=O.COLOR_BUFFER_BIT}G&&(j|=O.DEPTH_BUFFER_BIT),X&&(j|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),ge.dispose(),ke.dispose(),we.dispose(),b.dispose(),A.dispose(),F.dispose(),xt.dispose(),B.dispose(),ie.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Ph),Z.removeEventListener("sessionend",Ih),Ya.stop()};function ae(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;const C=Ke.autoReset,G=Te.enabled,X=Te.autoUpdate,j=Te.needsUpdate,k=Te.type;xe(),Ke.autoReset=C,Te.enabled=G,Te.autoUpdate=X,Te.needsUpdate=j,Te.type=k}function Me(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ht(C){const G=C.target;G.removeEventListener("dispose",ht),zt(G)}function zt(C){oi(C),we.remove(C)}function oi(C){const G=we.get(C).programs;G!==void 0&&(G.forEach(function(X){ie.releaseProgram(X)}),C.isShaderMaterial&&ie.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,X,j,k,ue){G===null&&(G=oe);const Ue=k.isMesh&&k.matrixWorld.determinant()<0,ze=kf(C,G,X,j,k);ye.setMaterial(j,Ue);let He=X.index,it=1;if(j.wireframe===!0){if(He=H.getWireframeAttribute(X),He===void 0)return;it=2}const at=X.drawRange,Ye=X.attributes.position;let gt=at.start*it,Pt=(at.start+at.count)*it;ue!==null&&(gt=Math.max(gt,ue.start*it),Pt=Math.min(Pt,(ue.start+ue.count)*it)),He!==null?(gt=Math.max(gt,0),Pt=Math.min(Pt,He.count)):Ye!=null&&(gt=Math.max(gt,0),Pt=Math.min(Pt,Ye.count));const It=Pt-gt;if(It<0||It===1/0)return;xt.setup(k,j,ze,X,He);let Xt,Lt=Ae;if(He!==null&&(Xt=N.get(He),Lt=tt,Lt.setIndex(Xt)),k.isMesh)j.wireframe===!0?(ye.setLineWidth(j.wireframeLinewidth*me()),Lt.setMode(O.LINES)):Lt.setMode(O.TRIANGLES);else if(k.isLine){let Ge=j.linewidth;Ge===void 0&&(Ge=1),ye.setLineWidth(Ge*me()),k.isLineSegments?Lt.setMode(O.LINES):k.isLineLoop?Lt.setMode(O.LINE_LOOP):Lt.setMode(O.LINE_STRIP)}else k.isPoints?Lt.setMode(O.POINTS):k.isSprite&&Lt.setMode(O.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Lt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Pe.get("WEBGL_multi_draw"))Lt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Ge=k._multiDrawStarts,$a=k._multiDrawCounts,Za=k._multiDrawCount,Fi=He?N.get(He).bytesPerElement:1,br=we.get(j).currentProgram.getUniforms();for(let wi=0;wi<Za;wi++)br.setValue(O,"_gl_DrawID",wi),Lt.render(Ge[wi]/Fi,$a[wi])}else if(k.isInstancedMesh)Lt.renderInstances(gt,It,k.count);else if(X.isInstancedBufferGeometry){const Ge=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,$a=Math.min(X.instanceCount,Ge);Lt.renderInstances(gt,It,$a)}else Lt.render(gt,It)};function yt(C,G,X){C.transparent===!0&&C.side===mt&&C.forceSinglePass===!1?(C.side=fi,C.needsUpdate=!0,mo(C,G,X),C.side=La,C.needsUpdate=!0,mo(C,G,X),C.side=mt):mo(C,G,X)}this.compile=function(C,G,X=null){X===null&&(X=C),p=ke.get(X),p.init(G),S.push(p),X.traverseVisible(function(k){k.isLight&&k.layers.test(G.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),C!==X&&C.traverseVisible(function(k){k.isLight&&k.layers.test(G.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const j=new Set;return C.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ue=k.material;if(ue)if(Array.isArray(ue))for(let Ue=0;Ue<ue.length;Ue++){const ze=ue[Ue];yt(ze,X,k),j.add(ze)}else yt(ue,X,k),j.add(ue)}),S.pop(),p=null,j},this.compileAsync=function(C,G,X=null){const j=this.compile(C,G,X);return new Promise(k=>{function ue(){if(j.forEach(function(Ue){we.get(Ue).currentProgram.isReady()&&j.delete(Ue)}),j.size===0){k(C);return}setTimeout(ue,10)}Pe.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let ki=null;function ua(C){ki&&ki(C)}function Ph(){Ya.stop()}function Ih(){Ya.start()}const Ya=new Uu;Ya.setAnimationLoop(ua),typeof self<"u"&&Ya.setContext(self),this.setAnimationLoop=function(C){ki=C,Z.setAnimationLoop(C),C===null?Ya.stop():Ya.start()},Z.addEventListener("sessionstart",Ph),Z.addEventListener("sessionend",Ih),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(G),G=Z.getCamera()),C.isScene===!0&&C.onBeforeRender(M,C,G,I),p=ke.get(C,S.length),p.init(G),S.push(p),Ve.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Q.setFromProjectionMatrix(Ve),Re=this.localClippingEnabled,pe=se.init(this.clippingPlanes,Re),m=ge.get(C,y.length),m.init(),y.push(m),Z.enabled===!0&&Z.isPresenting===!0){const ue=M.xr.getDepthSensingMesh();ue!==null&&Xn(ue,G,-1/0,M.sortObjects)}Xn(C,G,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(fe,Ce),re=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,re&&Fe.addToRenderList(m,C),this.info.render.frame++,pe===!0&&se.beginShadows();const X=p.state.shadowsArray;Te.render(X,C,G),pe===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=m.opaque,k=m.transmissive;if(p.setupLights(),G.isArrayCamera){const ue=G.cameras;if(k.length>0)for(let Ue=0,ze=ue.length;Ue<ze;Ue++){const He=ue[Ue];Uh(j,k,C,He)}re&&Fe.render(C);for(let Ue=0,ze=ue.length;Ue<ze;Ue++){const He=ue[Ue];Lh(m,C,He,He.viewport)}}else k.length>0&&Uh(j,k,C,G),re&&Fe.render(C),Lh(m,C,G);I!==null&&(P.updateMultisampleRenderTarget(I),P.updateRenderTargetMipmap(I)),C.isScene===!0&&C.onAfterRender(M,C,G),xt.resetDefaultState(),E=-1,w=null,S.pop(),S.length>0?(p=S[S.length-1],pe===!0&&se.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Xn(C,G,X,j){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)X=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Q.intersectsSprite(C)){j&&qe.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ve);const ue=F.update(C),Ue=C.material;Ue.visible&&m.push(C,ue,Ue,X,qe.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Q.intersectsObject(C))){const ue=F.update(C),Ue=C.material;if(j&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),qe.copy(C.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),qe.copy(ue.boundingSphere.center)),qe.applyMatrix4(C.matrixWorld).applyMatrix4(Ve)),Array.isArray(Ue)){const ze=ue.groups;for(let He=0,it=ze.length;He<it;He++){const at=ze[He],Ye=Ue[at.materialIndex];Ye&&Ye.visible&&m.push(C,ue,Ye,X,qe.z,at)}}else Ue.visible&&m.push(C,ue,Ue,X,qe.z,null)}}const k=C.children;for(let ue=0,Ue=k.length;ue<Ue;ue++)Xn(k[ue],G,X,j)}function Lh(C,G,X,j){const k=C.opaque,ue=C.transmissive,Ue=C.transparent;p.setupLightsView(X),pe===!0&&se.setGlobalState(M.clippingPlanes,X),j&&ye.viewport(D.copy(j)),k.length>0&&po(k,G,X),ue.length>0&&po(ue,G,X),Ue.length>0&&po(Ue,G,X),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Uh(C,G,X,j){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new ir(1,1,{generateMipmaps:!0,type:Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float")?xs:pa,minFilter:Qa,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));const k=p.state.transmissionRenderTarget[j.id],ue=j.viewport||D;k.setSize(ue.z,ue.w);const Ue=M.getRenderTarget();M.setRenderTarget(k),M.getClearColor(Y),te=M.getClearAlpha(),te<1&&M.setClearColor(16777215,.5),M.clear(),re&&Fe.render(X);const ze=M.toneMapping;M.toneMapping=Da;const He=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),pe===!0&&se.setGlobalState(M.clippingPlanes,j),po(C,X,j),P.updateMultisampleRenderTarget(k),P.updateRenderTargetMipmap(k),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let at=0,Ye=G.length;at<Ye;at++){const gt=G[at],Pt=gt.object,It=gt.geometry,Xt=gt.material,Lt=gt.group;if(Xt.side===mt&&Pt.layers.test(j.layers)){const Ge=Xt.side;Xt.side=fi,Xt.needsUpdate=!0,Dh(Pt,X,j,It,Xt,Lt),Xt.side=Ge,Xt.needsUpdate=!0,it=!0}}it===!0&&(P.updateMultisampleRenderTarget(k),P.updateRenderTargetMipmap(k))}M.setRenderTarget(Ue),M.setClearColor(Y,te),He!==void 0&&(j.viewport=He),M.toneMapping=ze}function po(C,G,X){const j=G.isScene===!0?G.overrideMaterial:null;for(let k=0,ue=C.length;k<ue;k++){const Ue=C[k],ze=Ue.object,He=Ue.geometry,it=j===null?Ue.material:j,at=Ue.group;ze.layers.test(X.layers)&&Dh(ze,G,X,He,it,at)}}function Dh(C,G,X,j,k,ue){C.onBeforeRender(M,G,X,j,k,ue),C.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),k.onBeforeRender(M,G,X,j,C,ue),k.transparent===!0&&k.side===mt&&k.forceSinglePass===!1?(k.side=fi,k.needsUpdate=!0,M.renderBufferDirect(X,G,j,k,C,ue),k.side=La,k.needsUpdate=!0,M.renderBufferDirect(X,G,j,k,C,ue),k.side=mt):M.renderBufferDirect(X,G,j,k,C,ue),C.onAfterRender(M,G,X,j,k,ue)}function mo(C,G,X){G.isScene!==!0&&(G=oe);const j=we.get(C),k=p.state.lights,ue=p.state.shadowsArray,Ue=k.state.version,ze=ie.getParameters(C,k.state,ue,G,X),He=ie.getProgramCacheKey(ze);let it=j.programs;j.environment=C.isMeshStandardMaterial?G.environment:null,j.fog=G.fog,j.envMap=(C.isMeshStandardMaterial?A:b).get(C.envMap||j.environment),j.envMapRotation=j.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,it===void 0&&(C.addEventListener("dispose",ht),it=new Map,j.programs=it);let at=it.get(He);if(at!==void 0){if(j.currentProgram===at&&j.lightsStateVersion===Ue)return Nh(C,ze),at}else ze.uniforms=ie.getUniforms(C),C.onBeforeCompile(ze,M),at=ie.acquireProgram(ze,He),it.set(He,at),j.uniforms=ze.uniforms;const Ye=j.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ye.clippingPlanes=se.uniform),Nh(C,ze),j.needsLights=Hf(C),j.lightsStateVersion=Ue,j.needsLights&&(Ye.ambientLightColor.value=k.state.ambient,Ye.lightProbe.value=k.state.probe,Ye.directionalLights.value=k.state.directional,Ye.directionalLightShadows.value=k.state.directionalShadow,Ye.spotLights.value=k.state.spot,Ye.spotLightShadows.value=k.state.spotShadow,Ye.rectAreaLights.value=k.state.rectArea,Ye.ltc_1.value=k.state.rectAreaLTC1,Ye.ltc_2.value=k.state.rectAreaLTC2,Ye.pointLights.value=k.state.point,Ye.pointLightShadows.value=k.state.pointShadow,Ye.hemisphereLights.value=k.state.hemi,Ye.directionalShadowMap.value=k.state.directionalShadowMap,Ye.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ye.spotShadowMap.value=k.state.spotShadowMap,Ye.spotLightMatrix.value=k.state.spotLightMatrix,Ye.spotLightMap.value=k.state.spotLightMap,Ye.pointShadowMap.value=k.state.pointShadowMap,Ye.pointShadowMatrix.value=k.state.pointShadowMatrix),j.currentProgram=at,j.uniformsList=null,at}function Oh(C){if(C.uniformsList===null){const G=C.currentProgram.getUniforms();C.uniformsList=jo.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function Nh(C,G){const X=we.get(C);X.outputColorSpace=G.outputColorSpace,X.batching=G.batching,X.batchingColor=G.batchingColor,X.instancing=G.instancing,X.instancingColor=G.instancingColor,X.instancingMorph=G.instancingMorph,X.skinning=G.skinning,X.morphTargets=G.morphTargets,X.morphNormals=G.morphNormals,X.morphColors=G.morphColors,X.morphTargetsCount=G.morphTargetsCount,X.numClippingPlanes=G.numClippingPlanes,X.numIntersection=G.numClipIntersection,X.vertexAlphas=G.vertexAlphas,X.vertexTangents=G.vertexTangents,X.toneMapping=G.toneMapping}function kf(C,G,X,j,k){G.isScene!==!0&&(G=oe),P.resetTextureUnits();const ue=G.fog,Ue=j.isMeshStandardMaterial?G.environment:null,ze=I===null?M.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ir,He=(j.isMeshStandardMaterial?A:b).get(j.envMap||Ue),it=j.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,at=!!X.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ye=!!X.morphAttributes.position,gt=!!X.morphAttributes.normal,Pt=!!X.morphAttributes.color;let It=Da;j.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(It=M.toneMapping);const Xt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Lt=Xt!==void 0?Xt.length:0,Ge=we.get(j),$a=p.state.lights;if(pe===!0&&(Re===!0||C!==w)){const Mi=C===w&&j.id===E;se.setState(j,C,Mi)}let Za=!1;j.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==$a.state.version||Ge.outputColorSpace!==ze||k.isBatchedMesh&&Ge.batching===!1||!k.isBatchedMesh&&Ge.batching===!0||k.isBatchedMesh&&Ge.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ge.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ge.instancing===!1||!k.isInstancedMesh&&Ge.instancing===!0||k.isSkinnedMesh&&Ge.skinning===!1||!k.isSkinnedMesh&&Ge.skinning===!0||k.isInstancedMesh&&Ge.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ge.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ge.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ge.instancingMorph===!1&&k.morphTexture!==null||Ge.envMap!==He||j.fog===!0&&Ge.fog!==ue||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==se.numPlanes||Ge.numIntersection!==se.numIntersection)||Ge.vertexAlphas!==it||Ge.vertexTangents!==at||Ge.morphTargets!==Ye||Ge.morphNormals!==gt||Ge.morphColors!==Pt||Ge.toneMapping!==It||Ge.morphTargetsCount!==Lt)&&(Za=!0):(Za=!0,Ge.__version=j.version);let Fi=Ge.currentProgram;Za===!0&&(Fi=mo(j,G,k));let br=!1,wi=!1,ps=!1;const Rt=Fi.getUniforms(),ea=Ge.uniforms;if(ye.useProgram(Fi.program)&&(br=!0,wi=!0,ps=!0),j.id!==E&&(E=j.id,wi=!0),br||w!==C){ye.buffers.depth.getReversed()?(_e.copy(C.projectionMatrix),Qp(_e),e0(_e),Rt.setValue(O,"projectionMatrix",_e)):Rt.setValue(O,"projectionMatrix",C.projectionMatrix),Rt.setValue(O,"viewMatrix",C.matrixWorldInverse);const Mi=Rt.map.cameraPosition;Mi!==void 0&&Mi.setValue(O,Be.setFromMatrixPosition(C.matrixWorld)),Se.logarithmicDepthBuffer&&Rt.setValue(O,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Rt.setValue(O,"isOrthographic",C.isOrthographicCamera===!0),w!==C&&(w=C,wi=!0,ps=!0)}if(k.isSkinnedMesh){Rt.setOptional(O,k,"bindMatrix"),Rt.setOptional(O,k,"bindMatrixInverse");const Mi=k.skeleton;Mi&&(Mi.boneTexture===null&&Mi.computeBoneTexture(),Rt.setValue(O,"boneTexture",Mi.boneTexture,P))}k.isBatchedMesh&&(Rt.setOptional(O,k,"batchingTexture"),Rt.setValue(O,"batchingTexture",k._matricesTexture,P),Rt.setOptional(O,k,"batchingIdTexture"),Rt.setValue(O,"batchingIdTexture",k._indirectTexture,P),Rt.setOptional(O,k,"batchingColorTexture"),k._colorsTexture!==null&&Rt.setValue(O,"batchingColorTexture",k._colorsTexture,P));const ms=X.morphAttributes;if((ms.position!==void 0||ms.normal!==void 0||ms.color!==void 0)&&We.update(k,X,Fi),(wi||Ge.receiveShadow!==k.receiveShadow)&&(Ge.receiveShadow=k.receiveShadow,Rt.setValue(O,"receiveShadow",k.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(ea.envMap.value=He,ea.flipEnvMap.value=He.isCubeTexture&&He.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&G.environment!==null&&(ea.envMapIntensity.value=G.environmentIntensity),wi&&(Rt.setValue(O,"toneMappingExposure",M.toneMappingExposure),Ge.needsLights&&Ff(ea,ps),ue&&j.fog===!0&&ee.refreshFogUniforms(ea,ue),ee.refreshMaterialUniforms(ea,j,$,ce,p.state.transmissionRenderTarget[C.id]),jo.upload(O,Oh(Ge),ea,P)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(jo.upload(O,Oh(Ge),ea,P),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Rt.setValue(O,"center",k.center),Rt.setValue(O,"modelViewMatrix",k.modelViewMatrix),Rt.setValue(O,"normalMatrix",k.normalMatrix),Rt.setValue(O,"modelMatrix",k.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const Mi=j.uniformsGroups;for(let gs=0,Ia=Mi.length;gs<Ia;gs++){const zh=Mi[gs];B.update(zh,Fi),B.bind(zh,Fi)}}return Fi}function Ff(C,G){C.ambientLightColor.needsUpdate=G,C.lightProbe.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function Hf(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(C,G,X){we.get(C.texture).__webglTexture=G,we.get(C.depthTexture).__webglTexture=X;const j=we.get(C);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=X===void 0,j.__autoAllocateDepthBuffer||Pe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,G){const X=we.get(C);X.__webglFramebuffer=G,X.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(C,G=0,X=0){I=C,T=G,R=X;let j=!0,k=null,ue=!1,Ue=!1;if(C){const ze=we.get(C);if(ze.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(O.FRAMEBUFFER,null),j=!1;else if(ze.__webglFramebuffer===void 0)P.setupRenderTarget(C);else if(ze.__hasExternalTextures)P.rebindTextures(C,we.get(C.texture).__webglTexture,we.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const at=C.depthTexture;if(ze.__boundDepthTexture!==at){if(at!==null&&we.has(at)&&(C.width!==at.image.width||C.height!==at.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(C)}}const He=C.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Ue=!0);const it=we.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(it[G])?k=it[G][X]:k=it[G],ue=!0):C.samples>0&&P.useMultisampledRTT(C)===!1?k=we.get(C).__webglMultisampledFramebuffer:Array.isArray(it)?k=it[X]:k=it,D.copy(C.viewport),W.copy(C.scissor),V=C.scissorTest}else D.copy(je).multiplyScalar($).floor(),W.copy(Je).multiplyScalar($).floor(),V=ut;if(ye.bindFramebuffer(O.FRAMEBUFFER,k)&&j&&ye.drawBuffers(C,k),ye.viewport(D),ye.scissor(W),ye.setScissorTest(V),ue){const ze=we.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+G,ze.__webglTexture,X)}else if(Ue){const ze=we.get(C.texture),He=G||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,ze.__webglTexture,X||0,He)}E=-1},this.readRenderTargetPixels=function(C,G,X,j,k,ue,Ue){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=we.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ue!==void 0&&(ze=ze[Ue]),ze){ye.bindFramebuffer(O.FRAMEBUFFER,ze);try{const He=C.texture,it=He.format,at=He.type;if(!Se.textureFormatReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Se.textureTypeReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-j&&X>=0&&X<=C.height-k&&O.readPixels(G,X,j,k,Qe.convert(it),Qe.convert(at),ue)}finally{const He=I!==null?we.get(I).__webglFramebuffer:null;ye.bindFramebuffer(O.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(C,G,X,j,k,ue,Ue){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=we.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ue!==void 0&&(ze=ze[Ue]),ze){const He=C.texture,it=He.format,at=He.type;if(!Se.textureFormatReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Se.textureTypeReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=C.width-j&&X>=0&&X<=C.height-k){ye.bindFramebuffer(O.FRAMEBUFFER,ze);const Ye=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ye),O.bufferData(O.PIXEL_PACK_BUFFER,ue.byteLength,O.STREAM_READ),O.readPixels(G,X,j,k,Qe.convert(it),Qe.convert(at),0);const gt=I!==null?we.get(I).__webglFramebuffer:null;ye.bindFramebuffer(O.FRAMEBUFFER,gt);const Pt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Kp(O,Pt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ye),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ue),O.deleteBuffer(Ye),O.deleteSync(Pt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,G=null,X=0){C.isTexture!==!0&&(Es("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,C=arguments[1]);const j=Math.pow(2,-X),k=Math.floor(C.image.width*j),ue=Math.floor(C.image.height*j),Ue=G!==null?G.x:0,ze=G!==null?G.y:0;P.setTexture2D(C,0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,Ue,ze,k,ue),ye.unbindTexture()},this.copyTextureToTexture=function(C,G,X=null,j=null,k=0){C.isTexture!==!0&&(Es("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,C=arguments[1],G=arguments[2],k=arguments[3]||0,X=null);let ue,Ue,ze,He,it,at,Ye,gt,Pt;const It=C.isCompressedTexture?C.mipmaps[k]:C.image;X!==null?(ue=X.max.x-X.min.x,Ue=X.max.y-X.min.y,ze=X.isBox3?X.max.z-X.min.z:1,He=X.min.x,it=X.min.y,at=X.isBox3?X.min.z:0):(ue=It.width,Ue=It.height,ze=It.depth||1,He=0,it=0,at=0),j!==null?(Ye=j.x,gt=j.y,Pt=j.z):(Ye=0,gt=0,Pt=0);const Xt=Qe.convert(G.format),Lt=Qe.convert(G.type);let Ge;G.isData3DTexture?(P.setTexture3D(G,0),Ge=O.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(P.setTexture2DArray(G,0),Ge=O.TEXTURE_2D_ARRAY):(P.setTexture2D(G,0),Ge=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,G.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,G.unpackAlignment);const $a=O.getParameter(O.UNPACK_ROW_LENGTH),Za=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Fi=O.getParameter(O.UNPACK_SKIP_PIXELS),br=O.getParameter(O.UNPACK_SKIP_ROWS),wi=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,It.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,It.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,He),O.pixelStorei(O.UNPACK_SKIP_ROWS,it),O.pixelStorei(O.UNPACK_SKIP_IMAGES,at);const ps=C.isDataArrayTexture||C.isData3DTexture,Rt=G.isDataArrayTexture||G.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const ea=we.get(C),ms=we.get(G),Mi=we.get(ea.__renderTarget),gs=we.get(ms.__renderTarget);ye.bindFramebuffer(O.READ_FRAMEBUFFER,Mi.__webglFramebuffer),ye.bindFramebuffer(O.DRAW_FRAMEBUFFER,gs.__webglFramebuffer);for(let Ia=0;Ia<ze;Ia++)ps&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,we.get(C).__webglTexture,k,at+Ia),C.isDepthTexture?(Rt&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,we.get(G).__webglTexture,k,Pt+Ia),O.blitFramebuffer(He,it,ue,Ue,Ye,gt,ue,Ue,O.DEPTH_BUFFER_BIT,O.NEAREST)):Rt?O.copyTexSubImage3D(Ge,k,Ye,gt,Pt+Ia,He,it,ue,Ue):O.copyTexSubImage2D(Ge,k,Ye,gt,Pt+Ia,He,it,ue,Ue);ye.bindFramebuffer(O.READ_FRAMEBUFFER,null),ye.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Rt?C.isDataTexture||C.isData3DTexture?O.texSubImage3D(Ge,k,Ye,gt,Pt,ue,Ue,ze,Xt,Lt,It.data):G.isCompressedArrayTexture?O.compressedTexSubImage3D(Ge,k,Ye,gt,Pt,ue,Ue,ze,Xt,It.data):O.texSubImage3D(Ge,k,Ye,gt,Pt,ue,Ue,ze,Xt,Lt,It):C.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,k,Ye,gt,ue,Ue,Xt,Lt,It.data):C.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,k,Ye,gt,It.width,It.height,Xt,It.data):O.texSubImage2D(O.TEXTURE_2D,k,Ye,gt,ue,Ue,Xt,Lt,It);O.pixelStorei(O.UNPACK_ROW_LENGTH,$a),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Za),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Fi),O.pixelStorei(O.UNPACK_SKIP_ROWS,br),O.pixelStorei(O.UNPACK_SKIP_IMAGES,wi),k===0&&G.generateMipmaps&&O.generateMipmap(Ge),ye.unbindTexture()},this.copyTextureToTexture3D=function(C,G,X=null,j=null,k=0){return C.isTexture!==!0&&(Es("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,j=arguments[1]||null,C=arguments[2],G=arguments[3],k=arguments[4]||0),Es('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,G,X,j,k)},this.initRenderTarget=function(C){we.get(C).__webglFramebuffer===void 0&&P.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?P.setTextureCube(C,0):C.isData3DTexture?P.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?P.setTexture2DArray(C,0):P.setTexture2D(C,0),ye.unbindTexture()},this.resetState=function(){T=0,R=0,I=null,ye.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ma}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}}class fo{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Le(e),this.density=t}clone(){return new fo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Th{constructor(e,t=1,a=1e3){this.isFog=!0,this.name="",this.color=new Le(e),this.near=t,this.far=a}clone(){return new Th(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class h2 extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ni,this.environmentIntensity=1,this.environmentRotation=new Ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class u2{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Fl,this.updateRanges=[],this.version=0,this.uuid=aa()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,a){e*=this.stride,a*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[a+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=aa()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),a=new this.constructor(t,this.stride);return a.setUsage(this.usage),a}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=aa()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const mi=new L;class Fn{constructor(e,t,a,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=a,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,a=this.data.count;t<a;t++)mi.fromBufferAttribute(this,t),mi.applyMatrix4(e),this.setXYZ(t,mi.x,mi.y,mi.z);return this}applyNormalMatrix(e){for(let t=0,a=this.count;t<a;t++)mi.fromBufferAttribute(this,t),mi.applyNormalMatrix(e),this.setXYZ(t,mi.x,mi.y,mi.z);return this}transformDirection(e){for(let t=0,a=this.count;t<a;t++)mi.fromBufferAttribute(this,t),mi.transformDirection(e),this.setXYZ(t,mi.x,mi.y,mi.z);return this}getComponent(e,t){let a=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(a=Wi(a,this.array)),a}setComponent(e,t,a){return this.normalized&&(a=Mt(a,this.array)),this.data.array[e*this.data.stride+this.offset+t]=a,this}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Wi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Wi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Wi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Wi(t,this.array)),t}setXY(e,t,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),a=Mt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=a,this}setXYZ(e,t,a,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),a=Mt(a,this.array),r=Mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=a,this.data.array[e+2]=r,this}setXYZW(e,t,a,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),a=Mt(a,this.array),r=Mt(r,this.array),s=Mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=a,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let a=0;a<this.count;a++){const r=a*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Fn(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let a=0;a<this.count;a++){const r=a*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Yo extends Fa{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Jr;const Is=new L,Kr=new L,Qr=new L,es=new le,Ls=new le,ud=new nt,$o=new L,Us=new L,Zo=new L,dd=new le,xc=new le,fd=new le;class yc extends Yt{constructor(e=new Yo){if(super(),this.isSprite=!0,this.type="Sprite",Jr===void 0){Jr=new At;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),a=new u2(t,5);Jr.setIndex([0,1,2,0,2,3]),Jr.setAttribute("position",new Fn(a,3,0,!1)),Jr.setAttribute("uv",new Fn(a,2,3,!1))}this.geometry=Jr,this.material=e,this.center=new le(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Kr.setFromMatrixScale(this.matrixWorld),ud.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Qr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Kr.multiplyScalar(-Qr.z);const a=this.material.rotation;let r,s;a!==0&&(s=Math.cos(a),r=Math.sin(a));const o=this.center;Jo($o.set(-.5,-.5,0),Qr,o,Kr,r,s),Jo(Us.set(.5,-.5,0),Qr,o,Kr,r,s),Jo(Zo.set(.5,.5,0),Qr,o,Kr,r,s),dd.set(0,0),xc.set(1,0),fd.set(1,1);let n=e.ray.intersectTriangle($o,Us,Zo,!1,Is);if(n===null&&(Jo(Us.set(-.5,.5,0),Qr,o,Kr,r,s),xc.set(0,1),n=e.ray.intersectTriangle($o,Zo,Us,!1,Is),n===null))return;const l=e.ray.origin.distanceTo(Is);l<e.near||l>e.far||t.push({distance:l,point:Is.clone(),uv:Bi.getInterpolation(Is,$o,Us,Zo,dd,xc,fd,new le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Jo(i,e,t,a,r,s){es.subVectors(i,t).addScalar(.5).multiply(a),r!==void 0?(Ls.x=s*es.x-r*es.y,Ls.y=r*es.x+s*es.y):Ls.copy(es),i.copy(e),i.x+=Ls.x,i.y+=Ls.y,i.applyMatrix4(ud)}class d2 extends si{constructor(e=null,t=1,a=1,r,s,o,n,l,c=bi,h=bi,u,d){super(null,o,n,l,c,h,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:a},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pd extends Vt{constructor(e,t,a,r=1){super(e,t,a),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ts=new nt,md=new nt,Ko=[],gd=new ar,f2=new nt,Ds=new K,Os=new or;class is extends K{constructor(e,t,a){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new pd(new Float32Array(a*16),16),this.instanceColor=null,this.morphTexture=null,this.count=a,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<a;r++)this.setMatrixAt(r,f2)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ar),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let a=0;a<t;a++)this.getMatrixAt(a,ts),gd.copy(e.boundingBox).applyMatrix4(ts),this.boundingBox.union(gd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new or),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let a=0;a<t;a++)this.getMatrixAt(a,ts),Os.copy(e.boundingSphere).applyMatrix4(ts),this.boundingSphere.union(Os)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const a=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=a.length+1,o=e*s+1;for(let n=0;n<a.length;n++)a[n]=r[o+n]}raycast(e,t){const a=this.matrixWorld,r=this.count;if(Ds.geometry=this.geometry,Ds.material=this.material,Ds.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Os.copy(this.boundingSphere),Os.applyMatrix4(a),e.ray.intersectsSphere(Os)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ts),md.multiplyMatrices(a,ts),Ds.matrixWorld=md,Ds.raycast(e,Ko);for(let o=0,n=Ko.length;o<n;o++){const l=Ko[o];l.instanceId=s,l.object=this,t.push(l)}Ko.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new pd(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const a=t.morphTargetInfluences,r=a.length+1;this.morphTexture===null&&(this.morphTexture=new d2(new Float32Array(r*this.count),r,this.count,hl,ia));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<a.length;c++)o+=a[c];const n=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=n,s.set(a,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class vd extends Fa{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Qo=new L,en=new L,_d=new nt,Ns=new Po,tn=new or,Mc=new L,xd=new L;class p2 extends Yt{constructor(e=new At,t=new vd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,a=[0];for(let r=1,s=t.count;r<s;r++)Qo.fromBufferAttribute(t,r-1),en.fromBufferAttribute(t,r),a[r]=a[r-1],a[r]+=Qo.distanceTo(en);e.setAttribute("lineDistance",new lt(a,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const a=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),tn.copy(a.boundingSphere),tn.applyMatrix4(r),tn.radius+=s,e.ray.intersectsSphere(tn)===!1)return;_d.copy(r).invert(),Ns.copy(e.ray).applyMatrix4(_d);const n=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=n*n,c=this.isLineSegments?2:1,h=a.index,u=a.attributes.position;if(h!==null){const d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,v=f-1;g<v;g+=c){const m=h.getX(g),p=h.getX(g+1),y=an(this,e,Ns,l,m,p);y&&t.push(y)}if(this.isLineLoop){const g=h.getX(f-1),v=h.getX(d),m=an(this,e,Ns,l,g,v);m&&t.push(m)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,v=f-1;g<v;g+=c){const m=an(this,e,Ns,l,g,g+1);m&&t.push(m)}if(this.isLineLoop){const g=an(this,e,Ns,l,f-1,d);g&&t.push(g)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const a=e[t[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=a.length;r<s;r++){const o=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function an(i,e,t,a,r,s){const o=i.geometry.attributes.position;if(Qo.fromBufferAttribute(o,r),en.fromBufferAttribute(o,s),t.distanceSqToSegment(Qo,en,Mc,xd)>a)return;Mc.applyMatrix4(i.matrixWorld);const n=e.ray.origin.distanceTo(Mc);if(!(n<e.near||n>e.far))return{distance:n,point:xd.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}class zs extends Fa{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const yd=new nt,Sc=new Po,rn=new or,sn=new L;class Bs extends Yt{constructor(e=new At,t=new zs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const a=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),rn.copy(a.boundingSphere),rn.applyMatrix4(r),rn.radius+=s,e.ray.intersectsSphere(rn)===!1)return;yd.copy(r).invert(),Sc.copy(e.ray).applyMatrix4(yd);const n=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=n*n,c=a.index,h=a.attributes.position;if(c!==null){const u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let f=u,g=d;f<g;f++){const v=c.getX(f);sn.fromBufferAttribute(h,v),Md(sn,v,l,r,e,t,this)}}else{const u=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let f=u,g=d;f<g;f++)sn.fromBufferAttribute(h,f),Md(sn,f,l,r,e,t,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const a=e[t[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=a.length;r<s;r++){const o=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Md(i,e,t,a,r,s,o){const n=Sc.distanceSqToPoint(i);if(n<t){const l=new L;Sc.closestPointToPoint(i,l),l.applyMatrix4(a);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(n),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class ii extends si{constructor(e,t,a,r,s,o,n,l,c){super(e,t,a,r,s,o,n,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class sa{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const a=this.getUtoTmapping(e);return this.getPoint(a,t)}getPoints(e=5){const t=[];for(let a=0;a<=e;a++)t.push(this.getPoint(a/e));return t}getSpacedPoints(e=5){const t=[];for(let a=0;a<=e;a++)t.push(this.getPointAt(a/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let a,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)a=this.getPoint(o/e),s+=a.distanceTo(r),t.push(s),r=a;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const a=this.getLengths();let r=0;const s=a.length;let o;t?o=t:o=e*a[s-1];let n=0,l=s-1,c;for(;n<=l;)if(r=Math.floor(n+(l-n)/2),c=a[r]-o,c<0)n=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,a[r]===o)return r/(s-1);const h=a[r],u=a[r+1]-h,d=(o-h)/u;return(r+d)/(s-1)}getTangent(e,t){let a=e-1e-4,r=e+1e-4;a<0&&(a=0),r>1&&(r=1);const s=this.getPoint(a),o=this.getPoint(r),n=t||(s.isVector2?new le:new L);return n.copy(o).sub(s).normalize(),n}getTangentAt(e,t){const a=this.getUtoTmapping(e);return this.getTangent(a,t)}computeFrenetFrames(e,t){const a=new L,r=[],s=[],o=[],n=new L,l=new nt;for(let f=0;f<=e;f++){const g=f/e;r[f]=this.getTangentAt(g,new L)}s[0]=new L,o[0]=new L;let c=Number.MAX_VALUE;const h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,a.set(1,0,0)),u<=c&&(c=u,a.set(0,1,0)),d<=c&&a.set(0,0,1),n.crossVectors(r[0],a).normalize(),s[0].crossVectors(r[0],n),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),n.crossVectors(r[f-1],r[f]),n.length()>Number.EPSILON){n.normalize();const g=Math.acos(Qt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(n,g))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(Qt(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(n.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],f*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class wc extends sa{constructor(e=0,t=0,a=1,r=1,s=0,o=Math.PI*2,n=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=a,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=n,this.aRotation=l}getPoint(e,t=new le){const a=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const n=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(n),c=this.aY+this.yRadius*Math.sin(n);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return a.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class m2 extends wc{constructor(e,t,a,r,s,o){super(e,t,a,a,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function bc(){let i=0,e=0,t=0,a=0;function r(s,o,n,l){i=s,e=n,t=-3*s+3*o-2*n-l,a=2*s-2*o+n+l}return{initCatmullRom:function(s,o,n,l,c){r(o,n,c*(n-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,n,l,c,h,u){let d=(o-s)/c-(n-s)/(c+h)+(n-o)/h,f=(n-o)/h-(l-o)/(h+u)+(l-n)/u;d*=h,f*=h,r(o,n,d,f)},calc:function(s){const o=s*s,n=o*s;return i+e*s+t*o+a*n}}}const on=new L,Ec=new bc,Tc=new bc,Ac=new bc;class ks extends sa{constructor(e=[],t=!1,a="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=a,this.tension=r}getPoint(e,t=new L){const a=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let n=Math.floor(o),l=o-n;this.closed?n+=n>0?0:(Math.floor(Math.abs(n)/s)+1)*s:l===0&&n===s-1&&(n=s-2,l=1);let c,h;this.closed||n>0?c=r[(n-1)%s]:(on.subVectors(r[0],r[1]).add(r[0]),c=on);const u=r[n%s],d=r[(n+1)%s];if(this.closed||n+2<s?h=r[(n+2)%s]:(on.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=on),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Ec.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,m),Tc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,m),Ac.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Ec.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Tc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ac.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return a.set(Ec.calc(l),Tc.calc(l),Ac.calc(l)),a}copy(e){super.copy(e),this.points=[];for(let t=0,a=e.points.length;t<a;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,a=this.points.length;t<a;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,a=e.points.length;t<a;t++){const r=e.points[t];this.points.push(new L().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Sd(i,e,t,a,r){const s=(a-e)*.5,o=(r-t)*.5,n=i*i,l=i*n;return(2*t-2*a+s+o)*l+(-3*t+3*a-2*s-o)*n+s*i+t}function g2(i,e){const t=1-i;return t*t*e}function v2(i,e){return 2*(1-i)*i*e}function _2(i,e){return i*i*e}function Fs(i,e,t,a){return g2(i,e)+v2(i,t)+_2(i,a)}function x2(i,e){const t=1-i;return t*t*t*e}function y2(i,e){const t=1-i;return 3*t*t*i*e}function M2(i,e){return 3*(1-i)*i*i*e}function S2(i,e){return i*i*i*e}function Hs(i,e,t,a,r){return x2(i,e)+y2(i,t)+M2(i,a)+S2(i,r)}class wd extends sa{constructor(e=new le,t=new le,a=new le,r=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=a,this.v3=r}getPoint(e,t=new le){const a=t,r=this.v0,s=this.v1,o=this.v2,n=this.v3;return a.set(Hs(e,r.x,s.x,o.x,n.x),Hs(e,r.y,s.y,o.y,n.y)),a}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class w2 extends sa{constructor(e=new L,t=new L,a=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=a,this.v3=r}getPoint(e,t=new L){const a=t,r=this.v0,s=this.v1,o=this.v2,n=this.v3;return a.set(Hs(e,r.x,s.x,o.x,n.x),Hs(e,r.y,s.y,o.y,n.y),Hs(e,r.z,s.z,o.z,n.z)),a}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class bd extends sa{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){const a=t;return e===1?a.copy(this.v2):(a.copy(this.v2).sub(this.v1),a.multiplyScalar(e).add(this.v1)),a}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class b2 extends sa{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){const a=t;return e===1?a.copy(this.v2):(a.copy(this.v2).sub(this.v1),a.multiplyScalar(e).add(this.v1)),a}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ed extends sa{constructor(e=new le,t=new le,a=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=a}getPoint(e,t=new le){const a=t,r=this.v0,s=this.v1,o=this.v2;return a.set(Fs(e,r.x,s.x,o.x),Fs(e,r.y,s.y,o.y)),a}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nn extends sa{constructor(e=new L,t=new L,a=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=a}getPoint(e,t=new L){const a=t,r=this.v0,s=this.v1,o=this.v2;return a.set(Fs(e,r.x,s.x,o.x),Fs(e,r.y,s.y,o.y),Fs(e,r.z,s.z,o.z)),a}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Td extends sa{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){const a=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),n=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return a.set(Sd(n,l.x,c.x,h.x,u.x),Sd(n,l.y,c.y,h.y,u.y)),a}copy(e){super.copy(e),this.points=[];for(let t=0,a=e.points.length;t<a;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,a=this.points.length;t<a;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,a=e.points.length;t<a;t++){const r=e.points[t];this.points.push(new le().fromArray(r))}return this}}var ln=Object.freeze({__proto__:null,ArcCurve:m2,CatmullRomCurve3:ks,CubicBezierCurve:wd,CubicBezierCurve3:w2,EllipseCurve:wc,LineCurve:bd,LineCurve3:b2,QuadraticBezierCurve:Ed,QuadraticBezierCurve3:nn,SplineCurve:Td});class E2 extends sa{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const a=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ln[a](t,e))}return this}getPoint(e,t){const a=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=a){const o=r[s]-a,n=this.curves[s],l=n.getLength(),c=l===0?0:1-o/l;return n.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let a=0,r=this.curves.length;a<r;a++)t+=this.curves[a].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let a=0;a<=e;a++)t.push(this.getPoint(a/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let a;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],n=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(n);for(let c=0;c<l.length;c++){const h=l[c];a&&a.equals(h)||(t.push(h),a=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,a=e.curves.length;t<a;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,a=this.curves.length;t<a;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,a=e.curves.length;t<a;t++){const r=e.curves[t];this.curves.push(new ln[r.type]().fromJSON(r))}return this}}class cn extends E2{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,a=e.length;t<a;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const a=new bd(this.currentPoint.clone(),new le(e,t));return this.curves.push(a),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,a,r){const s=new Ed(this.currentPoint.clone(),new le(e,t),new le(a,r));return this.curves.push(s),this.currentPoint.set(a,r),this}bezierCurveTo(e,t,a,r,s,o){const n=new wd(this.currentPoint.clone(),new le(e,t),new le(a,r),new le(s,o));return this.curves.push(n),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),a=new Td(t);return this.curves.push(a),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,a,r,s,o){const n=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+n,t+l,a,r,s,o),this}absarc(e,t,a,r,s,o){return this.absellipse(e,t,a,a,r,s,o),this}ellipse(e,t,a,r,s,o,n,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,a,r,s,o,n,l),this}absellipse(e,t,a,r,s,o,n,l){const c=new wc(e,t,a,r,s,o,n,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ah extends At{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,a=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:a,phiLength:r},t=Math.floor(t),r=Qt(r,0,Math.PI*2);const s=[],o=[],n=[],l=[],c=[],h=1/t,u=new L,d=new le,f=new L,g=new L,v=new L;let m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let y=0;y<=t;y++){const S=a+y*h*r,M=Math.sin(S),U=Math.cos(S);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*M,u.y=e[T].y,u.z=e[T].x*U,o.push(u.x,u.y,u.z),d.x=y/t,d.y=T/(e.length-1),n.push(d.x,d.y);const R=l[3*T+0]*M,I=l[3*T+1],E=l[3*T+0]*U;c.push(R,I,E)}}for(let y=0;y<t;y++)for(let S=0;S<e.length-1;S++){const M=S+y*e.length,U=M,T=M+e.length,R=M+e.length+1,I=M+1;s.push(U,T,I),s.push(R,I,T)}this.setIndex(s),this.setAttribute("position",new lt(o,3)),this.setAttribute("uv",new lt(n,2)),this.setAttribute("normal",new lt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ah(e.points,e.segments,e.phiStart,e.phiLength)}}class Bf extends Ah{constructor(e=1,t=1,a=4,r=8){const s=new cn;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(a),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:a,radialSegments:r}}static fromJSON(e){return new Bf(e.radius,e.length,e.capSegments,e.radialSegments)}}class wr extends At{constructor(e=1,t=32,a=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:a,thetaLength:r},t=Math.max(3,t);const s=[],o=[],n=[],l=[],c=new L,h=new le;o.push(0,0,0),n.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=a+u/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),n.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(n,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class di extends At{constructor(e=1,t=1,a=1,r=32,s=1,o=!1,n=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:a,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:n,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const h=[],u=[],d=[],f=[];let g=0;const v=[],m=a/2;let p=0;y(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(f,2));function y(){const M=new L,U=new L;let T=0;const R=(t-e)/a;for(let I=0;I<=s;I++){const E=[],w=I/s,D=w*(t-e)+e;for(let W=0;W<=r;W++){const V=W/r,Y=V*l+n,te=Math.sin(Y),J=Math.cos(Y);U.x=D*te,U.y=-w*a+m,U.z=D*J,u.push(U.x,U.y,U.z),M.set(te,R,J).normalize(),d.push(M.x,M.y,M.z),f.push(V,1-w),E.push(g++)}v.push(E)}for(let I=0;I<r;I++)for(let E=0;E<s;E++){const w=v[E][I],D=v[E+1][I],W=v[E+1][I+1],V=v[E][I+1];(e>0||E!==0)&&(h.push(w,D,V),T+=3),(t>0||E!==s-1)&&(h.push(D,W,V),T+=3)}c.addGroup(p,T,0),p+=T}function S(M){const U=g,T=new le,R=new L;let I=0;const E=M===!0?e:t,w=M===!0?1:-1;for(let W=1;W<=r;W++)u.push(0,m*w,0),d.push(0,w,0),f.push(.5,.5),g++;const D=g;for(let W=0;W<=r;W++){const V=W/r*l+n,Y=Math.cos(V),te=Math.sin(V);R.x=E*te,R.y=m*w,R.z=E*Y,u.push(R.x,R.y,R.z),d.push(0,w,0),T.x=Y*.5+.5,T.y=te*.5*w+.5,f.push(T.x,T.y),g++}for(let W=0;W<r;W++){const V=U+W,Y=D+W;M===!0?h.push(Y,Y+1,V):h.push(Y+1,Y,V),I+=3}c.addGroup(p,I,M===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new di(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ui extends di{constructor(e=1,t=1,a=32,r=1,s=!1,o=0,n=Math.PI*2){super(0,e,t,a,r,s,o,n),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:a,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:n}}static fromJSON(e){return new Ui(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Hn extends At{constructor(e=[],t=[],a=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:a,detail:r};const s=[],o=[];n(r),c(a),h(),this.setAttribute("position",new lt(s,3)),this.setAttribute("normal",new lt(s.slice(),3)),this.setAttribute("uv",new lt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function n(y){const S=new L,M=new L,U=new L;for(let T=0;T<t.length;T+=3)f(t[T+0],S),f(t[T+1],M),f(t[T+2],U),l(S,M,U,y)}function l(y,S,M,U){const T=U+1,R=[];for(let I=0;I<=T;I++){R[I]=[];const E=y.clone().lerp(M,I/T),w=S.clone().lerp(M,I/T),D=T-I;for(let W=0;W<=D;W++)W===0&&I===T?R[I][W]=E:R[I][W]=E.clone().lerp(w,W/D)}for(let I=0;I<T;I++)for(let E=0;E<2*(T-I)-1;E++){const w=Math.floor(E/2);E%2===0?(d(R[I][w+1]),d(R[I+1][w]),d(R[I][w])):(d(R[I][w+1]),d(R[I+1][w+1]),d(R[I+1][w]))}}function c(y){const S=new L;for(let M=0;M<s.length;M+=3)S.x=s[M+0],S.y=s[M+1],S.z=s[M+2],S.normalize().multiplyScalar(y),s[M+0]=S.x,s[M+1]=S.y,s[M+2]=S.z}function h(){const y=new L;for(let S=0;S<s.length;S+=3){y.x=s[S+0],y.y=s[S+1],y.z=s[S+2];const M=m(y)/2/Math.PI+.5,U=p(y)/Math.PI+.5;o.push(M,1-U)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){const S=o[y+0],M=o[y+2],U=o[y+4],T=Math.max(S,M,U),R=Math.min(S,M,U);T>.9&&R<.1&&(S<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),U<.2&&(o[y+4]+=1))}}function d(y){s.push(y.x,y.y,y.z)}function f(y,S){const M=y*3;S.x=e[M+0],S.y=e[M+1],S.z=e[M+2]}function g(){const y=new L,S=new L,M=new L,U=new L,T=new le,R=new le,I=new le;for(let E=0,w=0;E<s.length;E+=9,w+=6){y.set(s[E+0],s[E+1],s[E+2]),S.set(s[E+3],s[E+4],s[E+5]),M.set(s[E+6],s[E+7],s[E+8]),T.set(o[w+0],o[w+1]),R.set(o[w+2],o[w+3]),I.set(o[w+4],o[w+5]),U.copy(y).add(S).add(M).divideScalar(3);const D=m(U);v(T,w+0,y,D),v(R,w+2,S,D),v(I,w+4,M,D)}}function v(y,S,M,U){U<0&&y.x===1&&(o[S]=y.x-1),M.x===0&&M.z===0&&(o[S]=U/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hn(e.vertices,e.indices,e.radius,e.details)}}class Gs extends cn{constructor(e){super(e),this.uuid=aa(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let a=0,r=this.holes.length;a<r;a++)t[a]=this.holes[a].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,a=e.holes.length;t<a;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,a=this.holes.length;t<a;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,a=e.holes.length;t<a;t++){const r=e.holes[t];this.holes.push(new cn().fromJSON(r))}return this}}const T2={triangulate:function(i,e,t=2){const a=e&&e.length,r=a?e[0]*t:i.length;let s=Ad(i,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let n,l,c,h,u,d,f;if(a&&(s=I2(i,e,s,t)),i.length>80*t){n=c=i[0],l=h=i[1];for(let g=t;g<r;g+=t)u=i[g],d=i[g+1],u<n&&(n=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-n,h-l),f=f!==0?32767/f:0}return Vs(s,o,t,n,l,f,0),o}};function Ad(i,e,t,a,r){let s,o;if(r===G2(i,e,t,a)>0)for(s=e;s<t;s+=a)o=Pd(s,i[s],i[s+1],o);else for(s=t-a;s>=e;s-=a)o=Pd(s,i[s],i[s+1],o);return o&&hn(o,o.next)&&(Xs(o),o=o.next),o}function fr(i,e){if(!i)return i;e||(e=i);let t=i,a;do if(a=!1,!t.steiner&&(hn(t,t.next)||Ot(t.prev,t,t.next)===0)){if(Xs(t),t=e=t.prev,t===t.next)break;a=!0}else t=t.next;while(a||t!==e);return e}function Vs(i,e,t,a,r,s,o){if(!i)return;!o&&s&&N2(i,a,r,s);let n=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,s?C2(i,a,r,s):A2(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Xs(i),i=c.next,n=c.next;continue}if(i=c,i===n){o?o===1?(i=R2(fr(i),e,t),Vs(i,e,t,a,r,s,2)):o===2&&P2(i,e,t,a,r,s):Vs(fr(i),e,t,a,r,s,1);break}}}function A2(i){const e=i.prev,t=i,a=i.next;if(Ot(e,t,a)>=0)return!1;const r=e.x,s=t.x,o=a.x,n=e.y,l=t.y,c=a.y,h=r<s?r<o?r:o:s<o?s:o,u=n<l?n<c?n:c:l<c?l:c,d=r>s?r>o?r:o:s>o?s:o,f=n>l?n>c?n:c:l>c?l:c;let g=a.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&as(r,n,s,l,o,c,g.x,g.y)&&Ot(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function C2(i,e,t,a){const r=i.prev,s=i,o=i.next;if(Ot(r,s,o)>=0)return!1;const n=r.x,l=s.x,c=o.x,h=r.y,u=s.y,d=o.y,f=n<l?n<c?n:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,v=n>l?n>c?n:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=Cc(f,g,e,t,a),y=Cc(v,m,e,t,a);let S=i.prevZ,M=i.nextZ;for(;S&&S.z>=p&&M&&M.z<=y;){if(S.x>=f&&S.x<=v&&S.y>=g&&S.y<=m&&S!==r&&S!==o&&as(n,h,l,u,c,d,S.x,S.y)&&Ot(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=f&&M.x<=v&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&as(n,h,l,u,c,d,M.x,M.y)&&Ot(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=p;){if(S.x>=f&&S.x<=v&&S.y>=g&&S.y<=m&&S!==r&&S!==o&&as(n,h,l,u,c,d,S.x,S.y)&&Ot(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=y;){if(M.x>=f&&M.x<=v&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&as(n,h,l,u,c,d,M.x,M.y)&&Ot(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function R2(i,e,t){let a=i;do{const r=a.prev,s=a.next.next;!hn(r,s)&&Cd(r,a,a.next,s)&&Ws(r,s)&&Ws(s,r)&&(e.push(r.i/t|0),e.push(a.i/t|0),e.push(s.i/t|0),Xs(a),Xs(a.next),a=i=s),a=a.next}while(a!==i);return fr(a)}function P2(i,e,t,a,r,s){let o=i;do{let n=o.next.next;for(;n!==o.prev;){if(o.i!==n.i&&k2(o,n)){let l=Rd(o,n);o=fr(o,o.next),l=fr(l,l.next),Vs(o,e,t,a,r,s,0),Vs(l,e,t,a,r,s,0);return}n=n.next}o=o.next}while(o!==i)}function I2(i,e,t,a){const r=[];let s,o,n,l,c;for(s=0,o=e.length;s<o;s++)n=e[s]*a,l=s<o-1?e[s+1]*a:i.length,c=Ad(i,n,l,a,!1),c===c.next&&(c.steiner=!0),r.push(B2(c));for(r.sort(L2),s=0;s<r.length;s++)t=U2(r[s],t);return t}function L2(i,e){return i.x-e.x}function U2(i,e){const t=D2(i,e);if(!t)return e;const a=Rd(t,i);return fr(a,a.next),fr(t,t.next)}function D2(i,e){let t=e,a=-1/0,r;const s=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=s&&d>a&&(a=d,r=t.x<t.next.x?t:t.next,d===s))return r}t=t.next}while(t!==e);if(!r)return null;const n=r,l=r.x,c=r.y;let h=1/0,u;t=r;do s>=t.x&&t.x>=l&&s!==t.x&&as(o<c?s:a,o,l,c,o<c?a:s,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(s-t.x),Ws(t,i)&&(u<h||u===h&&(t.x>r.x||t.x===r.x&&O2(r,t)))&&(r=t,h=u)),t=t.next;while(t!==n);return r}function O2(i,e){return Ot(i.prev,i,e.prev)<0&&Ot(e.next,i,i.next)<0}function N2(i,e,t,a){let r=i;do r.z===0&&(r.z=Cc(r.x,r.y,e,t,a)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,z2(r)}function z2(i){let e,t,a,r,s,o,n,l,c=1;do{for(t=i,i=null,s=null,o=0;t;){for(o++,a=t,n=0,e=0;e<c&&(n++,a=a.nextZ,!!a);e++);for(l=c;n>0||l>0&&a;)n!==0&&(l===0||!a||t.z<=a.z)?(r=t,t=t.nextZ,n--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;t=a}s.nextZ=null,c*=2}while(o>1);return i}function Cc(i,e,t,a,r){return i=(i-t)*r|0,e=(e-a)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function B2(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function as(i,e,t,a,r,s,o,n){return(r-o)*(e-n)>=(i-o)*(s-n)&&(i-o)*(a-n)>=(t-o)*(e-n)&&(t-o)*(s-n)>=(r-o)*(a-n)}function k2(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!F2(i,e)&&(Ws(i,e)&&Ws(e,i)&&H2(i,e)&&(Ot(i.prev,i,e.prev)||Ot(i,e.prev,e))||hn(i,e)&&Ot(i.prev,i,i.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function hn(i,e){return i.x===e.x&&i.y===e.y}function Cd(i,e,t,a){const r=dn(Ot(i,e,t)),s=dn(Ot(i,e,a)),o=dn(Ot(t,a,i)),n=dn(Ot(t,a,e));return!!(r!==s&&o!==n||r===0&&un(i,t,e)||s===0&&un(i,a,e)||o===0&&un(t,i,a)||n===0&&un(t,e,a))}function un(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function dn(i){return i>0?1:i<0?-1:0}function F2(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Cd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ws(i,e){return Ot(i.prev,i,i.next)<0?Ot(i,e,i.next)>=0&&Ot(i,i.prev,e)>=0:Ot(i,e,i.prev)<0||Ot(i,i.next,e)<0}function H2(i,e){let t=i,a=!1;const r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(a=!a),t=t.next;while(t!==i);return a}function Rd(i,e){const t=new Rc(i.i,i.x,i.y),a=new Rc(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,a.next=t,t.prev=a,s.next=a,a.prev=s,a}function Pd(i,e,t,a){const r=new Rc(i,e,t);return a?(r.next=a.next,r.prev=a,a.next.prev=r,a.next=r):(r.prev=r,r.next=r),r}function Xs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Rc(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function G2(i,e,t,a){let r=0;for(let s=e,o=t-a;s<t;s+=a)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class qa{static area(e){const t=e.length;let a=0;for(let r=t-1,s=0;s<t;r=s++)a+=e[r].x*e[s].y-e[s].x*e[r].y;return a*.5}static isClockWise(e){return qa.area(e)<0}static triangulateShape(e,t){const a=[],r=[],s=[];Id(e),Ld(a,e);let o=e.length;t.forEach(Id);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Ld(a,t[l]);const n=T2.triangulate(a,r);for(let l=0;l<n.length;l+=3)s.push(n.slice(l,l+3));return s}}function Id(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ld(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Gn extends At{constructor(e=new Gs([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const a=this,r=[],s=[];for(let n=0,l=e.length;n<l;n++){const c=e[n];o(c)}this.setAttribute("position",new lt(r,3)),this.setAttribute("uv",new lt(s,2)),this.computeVertexNormals();function o(n){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:V2;let S,M=!1,U,T,R,I;p&&(S=p.getSpacedPoints(h),M=!0,d=!1,U=p.computeFrenetFrames(h,!1),T=new L,R=new L,I=new L),d||(m=0,f=0,g=0,v=0);const E=n.extractPoints(c);let w=E.shape;const D=E.holes;if(!qa.isClockWise(w)){w=w.reverse();for(let oe=0,re=D.length;oe<re;oe++){const me=D[oe];qa.isClockWise(me)&&(D[oe]=me.reverse())}}const W=qa.triangulateShape(w,D),V=w;for(let oe=0,re=D.length;oe<re;oe++){const me=D[oe];w=w.concat(me)}function Y(oe,re,me){return re||console.error("THREE.ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(re,me)}const te=w.length,J=W.length;function ce(oe,re,me){let O,Ee,Pe;const Se=oe.x-re.x,ye=oe.y-re.y,Ke=me.x-oe.x,we=me.y-oe.y,P=Se*Se+ye*ye,b=Se*we-ye*Ke;if(Math.abs(b)>Number.EPSILON){const A=Math.sqrt(P),N=Math.sqrt(Ke*Ke+we*we),H=re.x-ye/A,F=re.y+Se/A,ie=me.x-we/N,ee=me.y+Ke/N,ge=((ie-H)*we-(ee-F)*Ke)/(Se*we-ye*Ke);O=H+Se*ge-oe.x,Ee=F+ye*ge-oe.y;const ke=O*O+Ee*Ee;if(ke<=2)return new le(O,Ee);Pe=Math.sqrt(ke/2)}else{let A=!1;Se>Number.EPSILON?Ke>Number.EPSILON&&(A=!0):Se<-Number.EPSILON?Ke<-Number.EPSILON&&(A=!0):Math.sign(ye)===Math.sign(we)&&(A=!0),A?(O=-ye,Ee=Se,Pe=Math.sqrt(P)):(O=Se,Ee=ye,Pe=Math.sqrt(P/2))}return new le(O/Pe,Ee/Pe)}const $=[];for(let oe=0,re=V.length,me=re-1,O=oe+1;oe<re;oe++,me++,O++)me===re&&(me=0),O===re&&(O=0),$[oe]=ce(V[oe],V[me],V[O]);const fe=[];let Ce,je=$.concat();for(let oe=0,re=D.length;oe<re;oe++){const me=D[oe];Ce=[];for(let O=0,Ee=me.length,Pe=Ee-1,Se=O+1;O<Ee;O++,Pe++,Se++)Pe===Ee&&(Pe=0),Se===Ee&&(Se=0),Ce[O]=ce(me[O],me[Pe],me[Se]);fe.push(Ce),je=je.concat(Ce)}for(let oe=0;oe<m;oe++){const re=oe/m,me=f*Math.cos(re*Math.PI/2),O=g*Math.sin(re*Math.PI/2)+v;for(let Ee=0,Pe=V.length;Ee<Pe;Ee++){const Se=Y(V[Ee],$[Ee],O);Re(Se.x,Se.y,-me)}for(let Ee=0,Pe=D.length;Ee<Pe;Ee++){const Se=D[Ee];Ce=fe[Ee];for(let ye=0,Ke=Se.length;ye<Ke;ye++){const we=Y(Se[ye],Ce[ye],O);Re(we.x,we.y,-me)}}}const Je=g+v;for(let oe=0;oe<te;oe++){const re=d?Y(w[oe],je[oe],Je):w[oe];M?(R.copy(U.normals[0]).multiplyScalar(re.x),T.copy(U.binormals[0]).multiplyScalar(re.y),I.copy(S[0]).add(R).add(T),Re(I.x,I.y,I.z)):Re(re.x,re.y,0)}for(let oe=1;oe<=h;oe++)for(let re=0;re<te;re++){const me=d?Y(w[re],je[re],Je):w[re];M?(R.copy(U.normals[oe]).multiplyScalar(me.x),T.copy(U.binormals[oe]).multiplyScalar(me.y),I.copy(S[oe]).add(R).add(T),Re(I.x,I.y,I.z)):Re(me.x,me.y,u/h*oe)}for(let oe=m-1;oe>=0;oe--){const re=oe/m,me=f*Math.cos(re*Math.PI/2),O=g*Math.sin(re*Math.PI/2)+v;for(let Ee=0,Pe=V.length;Ee<Pe;Ee++){const Se=Y(V[Ee],$[Ee],O);Re(Se.x,Se.y,u+me)}for(let Ee=0,Pe=D.length;Ee<Pe;Ee++){const Se=D[Ee];Ce=fe[Ee];for(let ye=0,Ke=Se.length;ye<Ke;ye++){const we=Y(Se[ye],Ce[ye],O);M?Re(we.x,we.y+S[h-1].y,S[h-1].x+me):Re(we.x,we.y,u+me)}}}ut(),Q();function ut(){const oe=r.length/3;if(d){let re=0,me=te*re;for(let O=0;O<J;O++){const Ee=W[O];_e(Ee[2]+me,Ee[1]+me,Ee[0]+me)}re=h+m*2,me=te*re;for(let O=0;O<J;O++){const Ee=W[O];_e(Ee[0]+me,Ee[1]+me,Ee[2]+me)}}else{for(let re=0;re<J;re++){const me=W[re];_e(me[2],me[1],me[0])}for(let re=0;re<J;re++){const me=W[re];_e(me[0]+te*h,me[1]+te*h,me[2]+te*h)}}a.addGroup(oe,r.length/3-oe,0)}function Q(){const oe=r.length/3;let re=0;pe(V,re),re+=V.length;for(let me=0,O=D.length;me<O;me++){const Ee=D[me];pe(Ee,re),re+=Ee.length}a.addGroup(oe,r.length/3-oe,1)}function pe(oe,re){let me=oe.length;for(;--me>=0;){const O=me;let Ee=me-1;Ee<0&&(Ee=oe.length-1);for(let Pe=0,Se=h+m*2;Pe<Se;Pe++){const ye=te*Pe,Ke=te*(Pe+1),we=re+O+ye,P=re+Ee+ye,b=re+Ee+Ke,A=re+O+Ke;Ve(we,P,b,A)}}}function Re(oe,re,me){l.push(oe),l.push(re),l.push(me)}function _e(oe,re,me){Be(oe),Be(re),Be(me);const O=r.length/3,Ee=y.generateTopUV(a,r,O-3,O-2,O-1);qe(Ee[0]),qe(Ee[1]),qe(Ee[2])}function Ve(oe,re,me,O){Be(oe),Be(re),Be(O),Be(re),Be(me),Be(O);const Ee=r.length/3,Pe=y.generateSideWallUV(a,r,Ee-6,Ee-3,Ee-2,Ee-1);qe(Pe[0]),qe(Pe[1]),qe(Pe[3]),qe(Pe[1]),qe(Pe[2]),qe(Pe[3])}function Be(oe){r.push(l[oe*3+0]),r.push(l[oe*3+1]),r.push(l[oe*3+2])}function qe(oe){s.push(oe.x),s.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,a=this.parameters.options;return W2(t,a,e)}static fromJSON(e,t){const a=[];for(let s=0,o=e.shapes.length;s<o;s++){const n=t[e.shapes[s]];a.push(n)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new ln[r.type]().fromJSON(r)),new Gn(a,e.options)}}const V2={generateTopUV:function(i,e,t,a,r){const s=e[t*3],o=e[t*3+1],n=e[a*3],l=e[a*3+1],c=e[r*3],h=e[r*3+1];return[new le(s,o),new le(n,l),new le(c,h)]},generateSideWallUV:function(i,e,t,a,r,s){const o=e[t*3],n=e[t*3+1],l=e[t*3+2],c=e[a*3],h=e[a*3+1],u=e[a*3+2],d=e[r*3],f=e[r*3+1],g=e[r*3+2],v=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(n-h)<Math.abs(o-c)?[new le(o,1-l),new le(c,1-u),new le(d,1-g),new le(v,1-p)]:[new le(n,1-l),new le(h,1-u),new le(f,1-g),new le(m,1-p)]}};function W2(i,e,t){if(t.shapes=[],Array.isArray(i))for(let a=0,r=i.length;a<r;a++){const s=i[a];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Ch extends Hn{constructor(e=1,t=0){const a=(1+Math.sqrt(5))/2,r=[-1,a,0,1,a,0,-1,-a,0,1,-a,0,0,-1,a,0,1,a,0,-1,-a,0,1,-a,a,0,-1,a,0,1,-a,0,-1,-a,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ch(e.radius,e.detail)}}class Vn extends Hn{constructor(e=1,t=0){const a=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(a,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Vn(e.radius,e.detail)}}class Pa extends At{constructor(e=.5,t=1,a=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:a,phiSegments:r,thetaStart:s,thetaLength:o},a=Math.max(3,a),r=Math.max(1,r);const n=[],l=[],c=[],h=[];let u=e;const d=(t-e)/r,f=new L,g=new le;for(let v=0;v<=r;v++){for(let m=0;m<=a;m++){const p=s+m/a*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<r;v++){const m=v*(a+1);for(let p=0;p<a;p++){const y=p+m,S=y,M=y+a+1,U=y+a+2,T=y+1;n.push(S,M,T),n.push(M,U,T)}}this.setIndex(n),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pa(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Rh extends At{constructor(e=new Gs([new le(0,.5),new le(-.5,-.5),new le(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const a=[],r=[],s=[],o=[];let n=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(n,l,h),n+=l,l=0;this.setIndex(a),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(s,3)),this.setAttribute("uv",new lt(o,2));function c(h){const u=r.length/3,d=h.extractPoints(t);let f=d.shape;const g=d.holes;qa.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const y=g[m];qa.isClockWise(y)===!0&&(g[m]=y.reverse())}const v=qa.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const y=g[m];f=f.concat(y)}for(let m=0,p=f.length;m<p;m++){const y=f[m];r.push(y.x,y.y,0),s.push(0,0,1),o.push(y.x,y.y)}for(let m=0,p=v.length;m<p;m++){const y=v[m],S=y[0]+u,M=y[1]+u,U=y[2]+u;a.push(S,M,U),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return X2(t,e)}static fromJSON(e,t){const a=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=t[e.shapes[r]];a.push(o)}return new Rh(a,e.curveSegments)}}function X2(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,a=i.length;t<a;t++){const r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}class zi extends At{constructor(e=1,t=32,a=16,r=0,s=Math.PI*2,o=0,n=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:a,phiStart:r,phiLength:s,thetaStart:o,thetaLength:n},t=Math.max(3,Math.floor(t)),a=Math.max(2,Math.floor(a));const l=Math.min(o+n,Math.PI);let c=0;const h=[],u=new L,d=new L,f=[],g=[],v=[],m=[];for(let p=0;p<=a;p++){const y=[],S=p/a;let M=0;p===0&&o===0?M=.5/t:p===a&&l===Math.PI&&(M=-.5/t);for(let U=0;U<=t;U++){const T=U/t;u.x=-e*Math.cos(r+T*s)*Math.sin(o+S*n),u.y=e*Math.cos(o+S*n),u.z=e*Math.sin(r+T*s)*Math.sin(o+S*n),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(T+M,1-S),y.push(c++)}h.push(y)}for(let p=0;p<a;p++)for(let y=0;y<t;y++){const S=h[p][y+1],M=h[p][y],U=h[p+1][y],T=h[p+1][y+1];(p!==0||o>0)&&f.push(S,M,T),(p!==a-1||l<Math.PI)&&f.push(M,U,T)}this.setIndex(f),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(v,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zi(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Wn extends At{constructor(e=1,t=.4,a=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:a,tubularSegments:r,arc:s},a=Math.floor(a),r=Math.floor(r);const o=[],n=[],l=[],c=[],h=new L,u=new L,d=new L;for(let f=0;f<=a;f++)for(let g=0;g<=r;g++){const v=g/r*s,m=f/a*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),n.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/r),c.push(f/a)}for(let f=1;f<=a;f++)for(let g=1;g<=r;g++){const v=(r+1)*f+g-1,m=(r+1)*(f-1)+g-1,p=(r+1)*(f-1)+g,y=(r+1)*f+g;o.push(v,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new lt(n,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ha extends At{constructor(e=new nn(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,a=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:a,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const n=new L,l=new L,c=new le;let h=new L;const u=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(f,2));function v(){for(let S=0;S<t;S++)m(S);m(s===!1?t:0),y(),p()}function m(S){h=e.getPointAt(S/t,h);const M=o.normals[S],U=o.binormals[S];for(let T=0;T<=r;T++){const R=T/r*Math.PI*2,I=Math.sin(R),E=-Math.cos(R);l.x=E*M.x+I*U.x,l.y=E*M.y+I*U.y,l.z=E*M.z+I*U.z,l.normalize(),d.push(l.x,l.y,l.z),n.x=h.x+a*l.x,n.y=h.y+a*l.y,n.z=h.z+a*l.z,u.push(n.x,n.y,n.z)}}function p(){for(let S=1;S<=t;S++)for(let M=1;M<=r;M++){const U=(r+1)*(S-1)+(M-1),T=(r+1)*S+(M-1),R=(r+1)*S+M,I=(r+1)*(S-1)+M;g.push(U,T,I),g.push(T,R,I)}}function y(){for(let S=0;S<=t;S++)for(let M=0;M<=r;M++)c.x=S/t,c.y=M/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new ha(new ln[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class ai extends Fa{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qh,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}const Ud={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class j2{constructor(e,t,a){const r=this;let s=!1,o=0,n=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=a,this.itemStart=function(h){n++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,n),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,n),o===n&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const q2=new j2;class Pc{constructor(e){this.manager=e!==void 0?e:q2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const a=this;return new Promise(function(r,s){a.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Pc.DEFAULT_MATERIAL_NAME="__DEFAULT";class Y2 extends Pc{constructor(e){super(e)}load(e,t,a,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Ud.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;const n=bs("img");function l(){h(),Ud.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),r&&r(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){n.removeEventListener("load",l,!1),n.removeEventListener("error",c,!1)}return n.addEventListener("load",l,!1),n.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(n.crossOrigin=this.crossOrigin),s.manager.itemStart(e),n.src=e,n}}class $2 extends Pc{constructor(e){super(e)}load(e,t,a,r){const s=new si,o=new Y2(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(n){s.image=n,s.needsUpdate=!0,t!==void 0&&t(s)},a,r),s}}class Ic extends Yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Z2 extends Ic{constructor(e,t,a){super(e,a),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Lc=new nt,Dd=new L,Od=new L;class Nd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cc,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,a=this.matrix;Dd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dd),Od.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Od),t.updateMatrixWorld(),Lc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lc),a.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),a.multiply(Lc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const zd=new nt,js=new L,Uc=new L;class J2 extends Nd{constructor(){super(new Ai(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new le(4,2),this._viewportCount=6,this._viewports=[new Et(2,1,1,1),new Et(0,1,1,1),new Et(3,1,1,1),new Et(1,1,1,1),new Et(3,0,1,1),new Et(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){const a=this.camera,r=this.matrix,s=e.distance||a.far;s!==a.far&&(a.far=s,a.updateProjectionMatrix()),js.setFromMatrixPosition(e.matrixWorld),a.position.copy(js),Uc.copy(a.position),Uc.add(this._cubeDirections[t]),a.up.copy(this._cubeUps[t]),a.lookAt(Uc),a.updateMatrixWorld(),r.makeTranslation(-js.x,-js.y,-js.z),zd.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zd)}}class rs extends Ic{constructor(e,t,a=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=a,this.decay=r,this.shadow=new J2}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class K2 extends Nd{constructor(){super(new Du(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Dc extends Ic{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new K2}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Q2{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Bd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Bd();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Bd(){return performance.now()}const kd=new nt;class e_{constructor(e,t,a=0,r=1/0){this.ray=new Po(e,t),this.near=a,this.far=r,this.camera=null,this.layers=new Zl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return kd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kd),this}intersectObject(e,t=!0,a=[]){return Oc(e,this,a,t),a.sort(Fd),a}intersectObjects(e,t=!0,a=[]){for(let r=0,s=e.length;r<s;r++)Oc(e[r],this,a,t);return a.sort(Fd),a}}function Fd(i,e){return i.distance-e.distance}function Oc(i,e,t,a){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&a===!0){const s=i.children;for(let o=0,n=s.length;o<n;o++)Oc(s[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qn}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qn);const pr=(i,e,t)=>{const a=document.createElement("canvas");a.width=i,a.height=e,t(a.getContext("2d"),i,e);const r=new ii(a);return r.colorSpace=Ct,r},Tt=(()=>{let i=7;return()=>(i=i*16807%2147483647)/2147483647})();function qs(i,e,t,a,r,s){i.strokeStyle=a;for(let o=0;o<r;o++){let n=Tt()*e,l=Tt()*t,c=Tt()*6.3;i.lineWidth=s*(.4+Tt()),i.beginPath(),i.moveTo(n,l);for(let h=0;h<40;h++)c+=(Tt()-.5)*.9,n+=Math.cos(c)*12,l+=Math.sin(c)*12,i.lineTo(n,l),Tt()<.05&&(i.lineWidth*=.7);i.stroke()}}function Hd(i,e,t,a,r=22){const s="\u16A0\u16A2\u16A6\u16A8\u16B1\u16B2\u16B7\u16B9\u16BA\u16BE\u16C1\u16C3\u16C7\u16C8\u16C9\u16CA\u16CF\u16D2\u16D6\u16D7\u25EC\u263E\u2299\u232C";i.fillStyle=t,i.font=`bold ${r}px serif`,i.textAlign="center",i.textBaseline="middle";for(let o=0;o<a;o++)i.save(),i.rotate(o/a*6.283),i.fillText(s[o%s.length],0,-e),i.restore()}function Nc(i,e,t,a){const r=new At,s=new Float32Array(e*3);for(let l=0;l<e;l++)s[l*3]=(Tt()-.5)*t,s[l*3+1]=Tt()*4,s[l*3+2]=(Tt()-.5)*t*.8;r.setAttribute("position",new Vt(s,3));const o=pr(64,64,(l,c)=>{const h=l.createRadialGradient(32,32,0,32,32,30);h.addColorStop(0,"rgba(255,255,255,1)"),h.addColorStop(.3,"rgba(255,255,255,.5)"),h.addColorStop(1,"rgba(255,255,255,0)"),l.fillStyle=h,l.fillRect(0,0,c,c)}),n=new Bs(r,new zs({map:o,color:a,size:.12,transparent:!0,opacity:.8,blending:Ne,depthWrite:!1}));return i.add(n),l=>{for(let c=0;c<e;c++)s[c*3+1]+=l*(.25+c%5*.08),s[c*3]+=Math.sin(s[c*3+1]*2+c)*l*.05,s[c*3+1]>4&&(s[c*3+1]=0);r.attributes.position.needsUpdate=!0}}function zc(i,e,t,a){const r=pr(256,256,(o,n,l)=>{for(let c=0;c<40;c++){const h=Tt()*n,u=Tt()*l,d=30+Tt()*60,f=o.createRadialGradient(h,u,0,h,u,d);f.addColorStop(0,"rgba(255,255,255,.25)"),f.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=f,o.fillRect(0,0,n,l)}});r.wrapS=r.wrapT=fa;const s=new K(new Ze(26,20),new Oe({map:r,color:e,transparent:!0,opacity:a,depthWrite:!1}));return s.rotation.x=-Math.PI/2,s.position.y=t,s.renderOrder=8,i.add(s),o=>{r.offset.set(o*.01,o*.006)}}function Bc(i,e,t,a,r,s,o=.015,n=20){const l=pr(256,256,h=>{h.translate(128,128),h.strokeStyle="#fff",h.shadowColor="#fff",h.shadowBlur=8,h.lineWidth=3,h.beginPath(),h.arc(0,0,120,0,7),h.stroke(),h.lineWidth=1.5,h.beginPath(),h.arc(0,0,96,0,7),h.stroke(),Hd(h,108,"#fff",n,16)}),c=new K(new Ze(a*2,a*2),new Oe({map:l,color:r,transparent:!0,opacity:s,blending:Ne,depthWrite:!1}));return c.rotation.x=-Math.PI/2,c.position.set(e,o,t),c.renderOrder=3,i.add(c),c}function t_(i,e,t){const a=[],r=[];for(const s of["me","opp"])for(let o=0;o<5;o++)r.push(t(s,o));if(e.fog=new fo(i===2?395796:525578,.035),i===1){e.background=new Le(459783);const s=pr(1024,1024,(d,f,g)=>{d.fillStyle="#211a18",d.fillRect(0,0,f,g);for(let v=0;v<3e3;v++)d.fillStyle=`rgba(${60+Tt()*40},${50+Tt()*30},${45+Tt()*25},${Tt()*.25})`,d.fillRect(Tt()*f,Tt()*g,2+Tt()*8,2+Tt()*8);qs(d,f,g,"rgba(0,0,0,.6)",40,3),qs(d,f,g,"rgba(255,80,30,.35)",10,2),d.translate(f/2,g/2),d.strokeStyle="rgba(160,40,30,.55)",d.lineWidth=4,d.beginPath(),d.ellipse(0,0,470,400,0,0,7),d.stroke(),Hd(d,440,"rgba(200,70,40,.55)",36,26)}),o=new Gs;for(let d=0;d<=11;d++){const f=d/11*6.283,g=1+(d%2?-.04:.03),v=Math.cos(f)*6.2*g,m=Math.sin(f)*5*g;d?o.lineTo(v,m):o.moveTo(v,m)}const n=new K(new Gn(o,{depth:.5,bevelEnabled:!0,bevelSize:.12,bevelThickness:.1,bevelSegments:2}),new ai({map:s,roughness:.85,metalness:.15}));s.repeat.set(1/12.4,1/10),s.offset.set(.5,.5),n.rotation.x=-Math.PI/2,n.position.y=-.5,e.add(n);const l=new ai({color:14207144,roughness:.7}),c=new ai({color:2762276,roughness:.4,metalness:.9});for(let d=0;d<14;d++){const f=d/14*6.283+.1,g=new K(new Wn(1.1,.07,6,14,2.2),l);g.position.set(Math.cos(f)*6.6,-.1,Math.sin(f)*5.4),g.rotation.y=-f,g.rotation.z=.3,e.add(g);const v=new K(new Ui(.08,.9,5),c);v.position.set(Math.cos(f+.22)*6.1,.35,Math.sin(f+.22)*4.9),e.add(v)}for(const d of r){const f=new K(new Pa(.52,.7,24),new Oe({color:16732192,transparent:!0,opacity:.55,blending:Ne,depthWrite:!1}));f.rotation.x=-Math.PI/2,f.scale.set(1,1.35,1),f.position.set(d.x,.011,d.z),e.add(f);const g=new K(new wr(.62,24),new Oe({color:328195,transparent:!0,opacity:.55,depthWrite:!1}));g.rotation.x=-Math.PI/2,g.scale.set(1,1.35,1),g.position.set(d.x,.008,d.z),e.add(g),a.push(v=>f.material.opacity=.4+.2*Math.sin(v*2+d.x))}for(const[d,f]of[[-5.6,3.2],[5.6,3.2],[-5.6,-3.2],[5.6,-3.2],[0,4.6],[0,-4.6]]){const g=new K(new di(.09,.11,.5,8),l);g.position.set(d,.25,f),e.add(g);const v=new K(new zi(.07,8,8),new Oe({color:16752704}));v.position.set(d,.58,f),e.add(v);const m=new rs(16740400,2.2,5,1.6);m.position.set(d,.8,f),e.add(m),a.push(p=>{m.intensity=1.8+Math.sin(p*13+d)*.3+Math.sin(p*7.3+f)*.3,v.scale.y=1.2+Math.sin(p*11+d)*.3})}const h=Nc(e,160,14,16738858),u=zc(e,6955056,.25,.35);a.push((d,f)=>{h(f),u(d)})}if(i===2){e.background=new Le(198157);const s=new Ze(40,30,120,90),o=new K(s,new ai({color:661030,roughness:.15,metalness:.9}));o.rotation.x=-Math.PI/2,o.position.y=-.35,e.add(o);const n=s.attributes.position,l=n.array.slice();a.push(m=>{for(let p=0;p<n.count;p++){const y=l[p*3],S=l[p*3+1];n.array[p*3+2]=Math.sin(y*.6+m*.8)*.06+Math.cos(S*.7+m*.6)*.05}n.needsUpdate=!0,s.computeVertexNormals()});const c=new ai({color:1843760,roughness:.8,metalness:.2});for(const m of r){const p=new K(new di(.85,.55,.4,9),c);p.position.set(m.x,-.21,m.z),p.scale.z=1.25,e.add(p);const y=Bc(e,m.x,m.z,.95,m.z>0?8376575:11563263,.55,.006);a.push(S=>{y.rotation.z+=.003,p.position.y=-.21+Math.sin(S*1.2+m.x)*.01})}const h=Bc(e,0,0,3.2,6267135,.35,-.2,36),u=Bc(e,0,0,5.2,9068799,.22,-.25,48);a.push(()=>{h.rotation.z-=.0015,u.rotation.z+=.001});const d=new K(new wr(2.2,48),new Oe({color:13623551,fog:!1}));d.position.set(-6,7,-16),e.add(d);const f=new Dc(10139903,1.2);f.position.set(-6,8,-10),e.add(f);const g=Nc(e,120,14,9425151),v=zc(e,10137824,.15,.3);a.push((m,p)=>{g(p),v(m)})}if(i===3){e.background=new Le(656389);const s=pr(1024,1024,(p,y,S)=>{const M=p.createRadialGradient(y/2,S/2,50,y/2,S/2,620);M.addColorStop(0,"#3a1a1c"),M.addColorStop(1,"#120808"),p.fillStyle=M,p.fillRect(0,0,y,S);for(let U=0;U<2500;U++)p.fillStyle=`rgba(${90+Tt()*60},${30+Tt()*20},${30+Tt()*20},${Tt()*.15})`,p.beginPath(),p.arc(Tt()*y,Tt()*S,2+Tt()*10,0,7),p.fill();qs(p,y,S,"rgba(20,0,0,.7)",50,4)}),o=pr(1024,1024,(p,y,S)=>{p.fillStyle="#000",p.fillRect(0,0,y,S),p.shadowColor="#f30",p.shadowBlur=6,qs(p,y,S,"rgba(255,60,30,.9)",26,2.5)}),n=new K(new wr(9,64),new ai({map:s,emissiveMap:o,emissive:16724e3,emissiveIntensity:.6,roughness:.6}));n.rotation.x=-Math.PI/2,n.scale.y=.8,e.add(n),a.push(p=>n.material.emissiveIntensity=.35+.35*Math.max(0,Math.sin(p*1.6))**3);const l=pr(512,256,(p,y,S)=>{p.translate(y/2,S/2),p.fillStyle="#d8c8b0",p.beginPath(),p.ellipse(0,0,250,100,0,0,7),p.fill();const M=p.createRadialGradient(0,0,10,0,0,90);M.addColorStop(0,"#000"),M.addColorStop(.25,"#300"),M.addColorStop(.6,"#c02010"),M.addColorStop(1,"#ff8040"),p.fillStyle=M,p.beginPath(),p.arc(0,0,90,0,7),p.fill(),p.fillStyle="#000",p.beginPath(),p.ellipse(0,0,14,70,0,0,7),p.fill(),p.strokeStyle="#2a0808",p.lineWidth=14,p.beginPath(),p.ellipse(0,0,250,100,0,0,7),p.stroke(),qs(p,0,0,"rgba(180,20,20,.5)",0,1)}),c=new K(new Ze(3.4,1.7),new Oe({map:l,transparent:!0,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.y=.01,c.renderOrder=2,e.add(c);const h=new ai({color:3806744,roughness:.7}),u=new K(new zi(1,24,12,0,6.283,0,1.2),h),d=u.clone();for(const[p,y]of[[u,1],[d,-1]])p.scale.set(1.8,.25,.5),p.position.set(0,-.05,y*.75),e.add(p);a.push(p=>{const y=.62+.12*Math.sin(p*.5);u.position.z=y+.1,d.position.z=-y-.1});for(const p of r){const y=new K(new Pa(.55,.66,7),new Oe({color:16726560,transparent:!0,opacity:.5,blending:Ne,depthWrite:!1}));y.rotation.x=-Math.PI/2,y.scale.set(1,1.35,1),y.position.set(p.x,.012,p.z),e.add(y),a.push(S=>y.material.opacity=.3+.3*Math.max(0,Math.sin(S*1.6))**2)}const f=new ai({color:16734752,emissive:16726544,emissiveIntensity:1.2,roughness:.3,metalness:.2});for(let p=0;p<10;p++){const y=p/10*6.283,S=new K(new Vn(.18),f);e.add(S),a.push(M=>{const U=y+M*.15;S.position.set(Math.cos(U)*6.4,1.2+Math.sin(M*1.3+p)*.25,Math.sin(U)*4.6),S.rotation.y=M*1.5+p})}const g=new rs(16728096,3,8);g.position.set(0,1.5,0),e.add(g);const v=Nc(e,140,14,16728096),m=zc(e,6295576,.3,.3);a.push((p,y)=>{v(y),m(p)})}return(s,o)=>a.forEach(n=>n(s,o))}function kc(i,e=!1){const t=i[0].index!==null,a=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},n=i[0].morphTargetsRelative,l=new At;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!a.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(n!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(const h in s){const u=Gd(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][d]);const g=Gd(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Gd(i){let e,t,a,r=-1,s=0;for(let c=0;c<i.length;++c){const h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(a===void 0&&(a=h.normalized),a!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}const o=new e(s),n=new Vt(o,t,a);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){const v=h.getComponent(d,g);n.setComponent(d+u,g,v)}}else o.set(h.array,l);l+=h.count*t}return r!==void 0&&(n.gpuType=r),n}let Fc=11;const _t=()=>(Fc=Fc*16807%2147483647)/2147483647,Wt=(i,e)=>i+(e-i)*_t(),Ci=(i,e,t,a=!0)=>{const r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);const s=new ii(r);return a&&(s.colorSpace=Ct),s.anisotropy=4,s},Hc="#d8ccb0";function mr(i,e,t,a,r,s,o){for(let n=0;n<a;n++)i.fillStyle=r(),i.globalAlpha=_t()*s,i.beginPath(),i.arc(_t()*e,_t()*t,1+_t()*o,0,7),i.fill();i.globalAlpha=1}function fn(i,e,t,a,r,s,o){i.strokeStyle=r,i.shadowColor=o||"transparent",i.shadowBlur=o?8:0;for(let n=0;n<a;n++){let l=_t()*e,c=_t()*t,h=_t()*6.3;i.lineWidth=s*(.5+_t()),i.beginPath(),i.moveTo(l,c);for(let u=0;u<14;u++)h+=(_t()-.5)*1.1,l+=Math.cos(h)*Wt(8,22),c+=Math.sin(h)*Wt(8,22),i.lineTo(l,c);i.stroke()}i.shadowBlur=0}const i_=()=>{const i=Ci(1024,1024,(e,t,a)=>{xx(e,t),mr(e,t,a,5e3,()=>`rgb(${40+_t()*40},${30+_t()*25},${26+_t()*20})`,.16,5),mr(e,t,a,900,()=>"#050303",.23,8),mr(e,t,a,160,()=>Hc,.5,2.5),fn(e,t,a,22,"#050202",3),fn(e,t,a,9,"rgba(255,60,30,.55)",1.6,"#f33")});return i.wrapS=i.wrapT=fa,i.repeat.set(1/9.6,1/9.6),i},Vd=(i=1)=>{const e=Ci(256,256,(t,a,r)=>{t.fillStyle=`rgb(${52*i},${48*i},${50*i})`,t.fillRect(0,0,a,r),mr(t,a,r,1800,()=>`rgb(${70*i+_t()*40},${66*i+_t()*36},${68*i+_t()*36})`,.3,4),mr(t,a,r,140,()=>"#26402c",.35,6),fn(t,a,r,7,"#0a090c",1.6)});return e.wrapS=e.wrapT=fa,e},pn=(i,e="rgba(0,0,0,0)")=>Ci(128,128,t=>{const a=t.createRadialGradient(64,64,0,64,64,64);a.addColorStop(0,i),a.addColorStop(1,e),t.fillStyle=a,t.fillRect(0,0,128,128)}),a_=()=>Ci(256,330,(i,e,t)=>{i.fillStyle="#222126",i.fillRect(0,0,e,t),mr(i,e,t,1500,()=>`rgb(${60+_t()*40},${56+_t()*36},${62+_t()*36})`,.25,3),fn(i,e,t,4,"#07060a",1.5),i.strokeStyle="rgba(216,204,176,.75)",i.lineWidth=4,i.strokeRect(12,12,e-24,t-24),i.lineWidth=2,i.strokeRect(22,22,e-44,t-44);for(const[a,r,s,o]of[[22,22,1,1],[e-22,22,-1,1],[22,t-22,1,-1],[e-22,t-22,-1,-1]])i.beginPath(),i.moveTo(a,r+o*46),i.quadraticCurveTo(a,r,a+s*46,r),i.stroke(),i.beginPath(),i.arc(a+s*20,r+o*20,6,0,7),i.stroke();i.save(),i.translate(e/2,t/2),i.strokeStyle="rgba(176,24,40,.8)",i.shadowColor="#f33",i.shadowBlur=8,i.lineWidth=4,i.beginPath(),i.moveTo(-62,0),i.quadraticCurveTo(0,-48,62,0),i.quadraticCurveTo(0,48,-62,0),i.stroke(),i.beginPath(),i.arc(0,0,20,0,7),i.stroke(),i.fillStyle="#b01828",i.beginPath(),i.arc(0,0,8,0,7),i.fill(),i.lineWidth=2,i.beginPath();for(let a=0;a<12;a+=.2)i.lineTo(Math.cos(a)*(60+a*2.2),Math.sin(a)*(60+a*2.2)*0+0);i.stroke(),i.restore(),i.fillStyle="rgba(216,204,176,.6)",i.font="20px serif",i.textAlign="center";for(let a=0;a<7;a++)i.fillText("\u16A0\u16A2\u16A6\u16A8\u16B1\u16B2\u16B7"[a],34+a*((e-68)/6),t-38),i.fillText("\u16C9\u16CA\u16CF\u16D2\u16D6\u16D7\u16C7"[a],34+a*((e-68)/6),50)}),Wd=()=>Ci(512,512,(i,e,t)=>{i.fillStyle="#17090c",i.fillRect(0,0,e,t),mr(i,e,t,2500,()=>`rgb(${60+_t()*40},${28+_t()*20},${30+_t()*20})`,.25,4),i.save(),i.translate(256,256),i.strokeStyle=Hc,i.lineWidth=6;for(const r of[236,212,160])i.beginPath(),i.arc(0,0,r,0,7),i.stroke(),i.lineWidth=3;i.font="bold 22px serif",i.fillStyle=Hc,i.textAlign="center";for(let r=0;r<28;r++)i.save(),i.rotate(r/28*6.283),i.fillText("\u16A0\u16A2\u16A6\u16A8\u16B1\u16B2\u16B7\u16B9\u16BA\u16BE\u16C1\u16C3\u16C7\u16C8\u16C9\u16CA\u16CF\u16D2\u16D6\u16D7\u25EC\u263E\u2299\u232C"[r%24],0,-186),i.restore();i.fillStyle="#220608",i.beginPath(),i.moveTo(-150,0),i.quadraticCurveTo(0,-150,150,0),i.quadraticCurveTo(0,150,-150,0),i.fill(),i.lineWidth=8,i.strokeStyle="#c8bca0",i.stroke();const a=i.createRadialGradient(0,0,10,0,0,92);a.addColorStop(0,"#ff9a60"),a.addColorStop(.45,"#e02a1c"),a.addColorStop(1,"#5a0510"),i.fillStyle=a,i.beginPath(),i.arc(0,0,92,0,7),i.fill(),i.strokeStyle="#ff6a40",i.lineWidth=2;for(let r=0;r<36;r++){const s=r/36*6.283;i.beginPath(),i.moveTo(Math.cos(s)*30,Math.sin(s)*30),i.lineTo(Math.cos(s)*90,Math.sin(s)*90),i.stroke()}i.restore()}),r_=()=>Ci(128,256,i=>{i.fillStyle="#000",i.beginPath(),i.moveTo(64,6),i.quadraticCurveTo(112,128,64,250),i.quadraticCurveTo(16,128,64,6),i.fill()}),oa=i=>new ai(Object.assign({roughness:.9,metalness:.05},i)),s_=(i,e=.03)=>(i.rotation.y+=(_t()-.5)*e*2,i.position.y+=(_t()-.5)*.02,i);function o_({scene:i,camera:e,COLS:t,ROW:a,padTex:r,CARD_W:s,CARD_H:o}){const n=[],l=new wa;i.add(l);const c=A=>(l.add(A),A);i.background=new Le(459786),i.fog=new fo(656648,.034),i.traverse(A=>{A.isHemisphereLight&&(A.color.set(6056594),A.groundColor.set(2363919),A.intensity=1.05),A.isDirectionalLight&&(A.color.set(11056344),A.intensity=.95)});const h=oa({map:Vd(),color:13157580}),u=oa({map:Vd(.7),color:11578036}),d=oa({color:1709592,roughness:.55,metalness:.85}),f=oa({color:13615780,roughness:.8}),g=new Gs;g.moveTo(-20,-15),g.lineTo(20,-15),g.lineTo(20,14),g.lineTo(-20,14),g.closePath();const v=.52,m=.72,p=[];for(const A of["me","opp"])t.forEach(N=>{const H=a[A].tana;p.push({x:N,z:H,side:A});const F=new cn;F.moveTo(N-v,-(H-m)),F.lineTo(N+v,-(H-m)),F.lineTo(N+v,-(H+m)),F.lineTo(N-v,-(H+m)),F.closePath(),g.holes.push(F)});const y=i_(),S=c(new K(new Rh(g),oa({map:y,roughness:.82,emissiveMap:y,emissive:10406143,emissiveIntensity:.42})));S.rotation.x=-Math.PI/2,S.position.y=-.002;const M=oa({color:1904396,side:fi,roughness:1}),U=pn("rgba(255,255,255,.55)"),T=Ci(128,160,(A,N,H)=>{const F=A.createRadialGradient(64,90,4,64,90,80);F.addColorStop(0,"rgba(255,245,225,.9)"),F.addColorStop(.25,"rgba(230,210,210,.6)"),F.addColorStop(.7,"rgba(110,10,8,.12)"),F.addColorStop(1,"rgba(0,0,0,0)"),A.fillStyle=F,A.fillRect(0,0,N,H)});p.forEach((A,N)=>{const H=A.side==="me"?4578042:16733238;c(new K(new qt(v*2,.55,m*2),M)).position.set(A.x,-.275,A.z);const F=c(new K(new Ze(v*2,m*2),new Oe({map:T,color:H,transparent:!0,blending:Ne,depthWrite:!1})));F.rotation.x=-Math.PI/2,F.position.set(A.x,-.5,A.z);const ie=c(new K(new Ze(1.7,2.2),new Oe({map:U,color:H,transparent:!0,opacity:.15,blending:Ne,depthWrite:!1})));ie.rotation.x=-Math.PI/2,ie.position.set(A.x,.006,A.z);const ee=.11,ge=.15;for(const[ke,se,Te,Fe]of[[-v-ee/2,0,ee,m*2+ee*2],[v+ee/2,0,ee,m*2+ee*2],[0,-m-ee/2,v*2,ee],[0,m+ee/2,v*2,ee]]){const We=s_(c(new K(new qt(Te,ge,Fe),h)),.035);We.position.x+=A.x+ke,We.position.y+=ge/2-.01,We.position.z+=A.z+se}n.push(ke=>{const se=.75+.25*Math.sin(ke*2.1+N*1.7)+.08*Math.sin(ke*9+N);F.material.opacity=se*.67,ie.material.opacity=.035+.02*se})});const R=a_();for(const A of["me","opp"])t.forEach((N,H)=>{const F=a[A].occ,ie=c(new K(new Ze(.96,1.26),new ai({map:R,roughness:.8,emissive:2098184,emissiveMap:R,emissiveIntensity:.5})));ie.rotation.x=-Math.PI/2,ie.position.set(N,.004,F),A==="opp"&&(ie.rotation.z=Math.PI);for(const[ee,ge,ke,se]of[[-.455,0,.05,1.26],[.455,0,.05,1.26],[0,-.605,.96,.05],[0,.605,.96,.05]])c(new K(new qt(ke,.04,se),u)).position.set(N+ee,.02,F+ge)});const I=[[4.3,a.me.tana,"MAZZO"],[4.3,a.me.occ,"OSSARIO"],[-4.3,a.me.tana,"TERRENO"],[-4.3,a.me.occ,"ABISSALE"],[-4.3,a.opp.tana,"MAZZO"],[-4.3,a.opp.occ,"OSSARIO"],[4.3,a.opp.tana,"TERRENO"],[4.3,a.opp.occ,"ABISSALE"]],E=(()=>{const A=new zi(.1,8,6);A.scale(1,.95,1.05);const N=new qt(.11,.05,.09);return N.translate(0,-.1,.04),kc([A,N])})();for(const[A,N,H]of I){const F=c(new K(new di(.62,.68,.07,8),u));F.position.set(A,.03,N),F.rotation.y=.39;const ie=c(new K(new Ze(.8,1),new Oe({map:r(H),transparent:!0,opacity:.95,depthWrite:!1})));if(ie.rotation.x=-Math.PI/2,ie.position.set(A,.072,N),N<0&&(ie.rotation.z=Math.PI),H==="OSSARIO")for(let ee=0;ee<7;ee++){const ge=ee/7*6.283,ke=c(new K(E,f));ke.position.set(A+Math.cos(ge)*.66,.1,N+Math.sin(ge)*.66),ke.rotation.y=-ge+1.5}}const w=Ci(512,512,A=>{A.translate(256,256),A.strokeStyle="#fff",A.shadowColor="#fff",A.shadowBlur=8,A.lineWidth=5,A.beginPath(),A.arc(0,0,240,0,7),A.stroke(),A.lineWidth=2.5,A.beginPath(),A.arc(0,0,214,0,7),A.stroke(),A.font="bold 28px serif",A.fillStyle="#fff",A.textAlign="center";for(let N=0;N<24;N++)A.save(),A.rotate(N/24*6.283),A.fillText("\u16A0\u16A2\u16A6\u16A8\u16B1\u16B2\u16B7\u16B9\u16BA\u16BE\u16C1\u16C3\u16C7\u16C8\u16C9\u16CA\u16CF\u16D2\u16D6\u16D7\u25EC\u263E\u2299\u232C"[N],0,-222),A.restore();A.lineWidth=4,A.beginPath(),A.moveTo(-170,0),A.quadraticCurveTo(0,-110,170,0),A.quadraticCurveTo(0,110,-170,0),A.stroke(),A.beginPath(),A.arc(0,0,44,0,7),A.stroke(),A.fillStyle="#fff",A.beginPath(),A.ellipse(0,0,10,36,0,0,7),A.fill()}),D=c(new K(new Ze(3.4,3.4),new Oe({map:w,color:16722480,transparent:!0,opacity:.5,blending:Ne,depthWrite:!1})));D.rotation.x=-Math.PI/2,D.position.y=.01,D.scale.y=1,n.push((A,N,H)=>{D.rotation.z+=N*(.12+H*3),D.material.opacity=.12+.06*Math.sin(A*1.8)+H*.5,D.scale.setScalar(1+H*.35)});const W=c(new K(new Ze(10,10),new Oe({map:Ci(1536,1536,yx),transparent:!0,depthWrite:!1})));W.rotation.x=-Math.PI/2,W.position.y=.158,W.renderOrder=2;const V=c(new wa);V.position.set(0,0,-7.2),V.scale.setScalar(.74);for(let A=0;A<3;A++){const N=new K(new qt(6.6-A*.5,.22,1.6-A*.35),u);N.position.set(0,.11+A*.22,1.9-A*.1+A*.1),V.add(N)}const Y=new K(new qt(5.6,3.3,3),h);Y.position.y=.66+1.65,V.add(Y);const te=new Gs;te.moveTo(-3.1,0),te.lineTo(0,1.9),te.lineTo(3.1,0),te.closePath();const J=new K(new Gn(te,{depth:3.4,bevelEnabled:!1}),oa({color:1710112,roughness:.7,metalness:.2}));J.position.set(0,3.96,-1.7),V.add(J);for(const A of[-2.7,-1.35,1.35,2.7]){const N=new K(new di(.2,.26,3.2,10),u);N.position.set(A,2.26,1.7),V.add(N);const H=new K(new qt(.6,.18,.6),u);H.position.set(A,3.9,1.7),V.add(H)}for(const A of[-3,3]){const N=new K(new Ui(.2,1.1,6),d);N.position.set(A,4.3,1),V.add(N)}const ce=new ai({map:Wd(),emissive:16722464,emissiveMap:Wd(),emissiveIntensity:1.1,roughness:.5}),$=new K(new wr(1.2,48),ce);$.position.set(0,2.55,1.53),V.add($);const fe=new K(new Ze(.5,1),new Oe({map:r_(),transparent:!0}));fe.position.set(0,2.55,1.56),V.add(fe);const Ce=new K(new Ze(1.2,1),new Oe({color:328196}));Ce.position.set(0,1.16,1.52),V.add(Ce);const je=new K(new Ze(1.5,1.2),new Oe({map:pn("rgba(255,50,30,.8)"),transparent:!0,blending:Ne,depthWrite:!1}));je.position.set(0,.9,1.6),V.add(je);const Je=new yc(new Yo({map:pn("rgba(255,40,30,.9)"),transparent:!0,blending:Ne,depthWrite:!1,fog:!1}));Je.scale.set(7,7,1),Je.position.set(0,2.55,1.9),V.add(Je);const ut=new rs(16722466,14,16,1.7);ut.position.set(0,3.2,-5.2),i.add(ut),n.push((A,N,H)=>{const F=1+.18*Math.sin(A*1.7)+H*1.2;ce.emissiveIntensity=.85*F,Je.material.opacity=.55+.2*Math.sin(A*1.7)+H*.4,ut.intensity=10*F,fe.scale.set(1+H*1.6+.08*Math.sin(A*1.3),1+H*.2,1),je.material.opacity=.6+.3*Math.sin(A*3.1)});const Q=(A,N,H,F)=>{const ie=Math.hypot(H-A,F-N),ee=Math.floor(ie/.3),ge=Math.atan2(F-N,H-A),ke=new is(new di(.025,.03,1.15,5),d,ee),se=new is(new Ui(.055,.2,4),d,ee),Te=new nt,Fe=new Xi,We=new Ni;for(let Ae=0;Ae<ee;Ae++){const tt=(Ae+.5)/ee,Qe=A+(H-A)*tt,xt=N+(F-N)*tt,B=_t()<.18?Wt(-.35,.35):Wt(-.04,.04),xe=_t()<.1?.55:1;We.set(0,-ge,B),Fe.setFromEuler(We),Te.compose(new L(Qe,.5*xe,xt),Fe,new L(1,xe,1)),ke.setMatrixAt(Ae,Te),Te.compose(new L(Qe+Math.sin(B)*-.57*xe,1.1*xe,xt),Fe,new L(1,1,1)),se.setMatrixAt(Ae,Te)}c(ke),c(se);for(const Ae of[.25,.8]){const tt=c(new K(new qt(ie,.04,.04),d));tt.position.set((A+H)/2,Ae,(N+F)/2),tt.rotation.y=-ge}};Q(-7.2,-6.2,-1.4,-6.2),Q(1.4,-6.2,7.2,-6.2),Q(-7.2,-6.2,-7.2,5.4),Q(7.2,-6.2,7.2,5.4);for(const A of[-7.2,7.2,-1.4,1.4]){c(new K(new qt(.28,1.9,.28),u)).position.set(A,.95,-6.2);const N=c(new K(new Ui(.2,.4,4),u));N.position.set(A,2.1,-6.2),N.rotation.y=.78}wx(c,h,n);const pe=A=>{Fc=A;const N=[],H=(F,ie,ee,ge,ke)=>{const se=new di(ge*.65,ge,ee,5);se.translate(0,ee/2,0);const Te=new nt,Fe=new Xi().setFromUnitVectors(new L(0,1,0),ie);if(Te.compose(F,Fe,new L(1,1,1)),se.applyMatrix4(Te),N.push(se),ke<=0)return;const We=F.clone().addScaledVector(ie,ee),Ae=ke>2?2:2+Math.floor(_t()*2);for(let tt=0;tt<Ae;tt++){const Qe=ie.clone().add(new L(Wt(-.8,.8),Wt(-.1,.55),Wt(-.8,.8))).normalize();H(We,Qe,ee*Wt(.62,.8),ge*.66,ke-1)}};return H(new L(0,0,0),new L(Wt(-.1,.1),1,Wt(-.1,.1)),1.5,.17,4),kc(N)},Re=oa({color:1182988,roughness:1});[[-7.8,-5,11],[7.9,-4.6,22],[-8.4,1.5,33],[8.5,2,44],[-6.8,5.6,55],[-3.4,-9.5,66],[4.5,-9.8,77],[7.4,5.8,88]].forEach(([A,N,H])=>{const F=c(new K(pe(H),Re));F.position.set(A,-.1,N),F.rotation.y=Wt(0,6),F.scale.setScalar(Wt(1.2,1.6))});const _e=new Yo({map:pn("rgba(255,210,120,1)","rgba(255,100,20,0)"),transparent:!0,blending:Ne,depthWrite:!1}),Ve=[];[[-4.9,-2.2],[-4.9,2.4],[4.9,-2.2],[4.9,2.4],[-3.7,-.1],[3.7,.1],[-5.7,.4],[5.6,-.4],[-2.2,-4.7],[2.3,-4.7],[-2.2,4.8],[2.2,4.8],[-6.3,-4.5],[6.2,-4.3],[0,-5.6]].forEach(([A,N],H)=>{const F=Wt(.18,.42);c(new K(new di(.045,.055,F,7),f)).position.set(A,F/2,N),c(new K(new di(.09,.11,.05,7),f)).position.set(A,.025,N);const ie=c(new yc(_e.clone()));ie.position.set(A,F+.1,N),ie.scale.set(.32,.4,1),Ve.push([ie,H]);const ee=c(new K(new Ze(1.1,1.1),new Oe({map:U,color:16748592,transparent:!0,opacity:.25,blending:Ne,depthWrite:!1})));ee.rotation.x=-Math.PI/2,ee.position.set(A,.008,N),Ve[Ve.length-1].push(ee)}),n.push(A=>Ve.forEach(([N,H,F])=>{const ie=1+.22*Math.sin(A*11+H*2.3)+.12*Math.sin(A*23+H);N.scale.set(.3*ie,.4*ie,1),N.position.x+=Math.sin(A*7+H)*6e-4,F.material.opacity=.18+.1*ie}));const Be=new rs(16747072,2.2,7,1.8);Be.position.set(-4.6,1,0),i.add(Be);const qe=Be.clone();qe.position.set(4.6,1,0),i.add(qe),n.push(A=>{Be.intensity=1.8+.5*Math.sin(A*9),qe.intensity=1.8+.5*Math.sin(A*8+2)});const oe=(()=>{const A=new zi(.17,8,6);A.scale(1,.75,1.7);const N=new zi(.09,6,5);N.translate(0,.1,.24);const H=new Ui(.035,.14,4);H.rotateX(Math.PI/2),H.translate(0,.09,.38);const F=new qt(.12,.02,.26);return F.translate(0,0,-.38),kc([A,N,H,F].map(ie=>ie.index?ie.toNonIndexed():ie))})(),re=oa({color:526090,roughness:.35,metalness:.3}),me=[[-7.2,2.1,-3.2,1.2],[7.2,1.2,1.4,-1.7],[-1.4,2.25,-6.2,.2],[-7.8,3.6,-5,2.4]].map(([A,N,H,F])=>{const ie=c(new K(oe,re));return ie.position.set(A,N>1.5?N-.15:N,H),ie.rotation.y=F,ie.userData.a=F,ie});n.push(A=>me.forEach((N,H)=>{N.rotation.y=N.userData.a+Math.sin(A*.6+H*2)*.5*(Math.sin(A*.3+H)>.6?1:.1),N.position.y+=Math.sin(A*5+H)*3e-4}));const O=Ci(256,256,(A,N,H)=>{for(let F=0;F<46;F++){const ie=_t()*N,ee=_t()*H,ge=30+_t()*70,ke=A.createRadialGradient(ie,ee,0,ie,ee,ge);ke.addColorStop(0,"rgba(255,255,255,.3)"),ke.addColorStop(1,"rgba(255,255,255,0)"),A.fillStyle=ke,A.fillRect(0,0,N,H)}},!1);O.wrapS=O.wrapT=fa;for(const[A,N,H,F]of[[.16,.2,3811888,1],[.7,.08,3158086,-.7],[1.5,.05,2434362,.5]]){const ie=O.clone();ie.needsUpdate=!0,ie.wrapS=ie.wrapT=fa,ie.repeat.set(3,2.4);const ee=c(new K(new Ze(34,26),new Oe({map:ie,color:H,transparent:!0,opacity:N,depthWrite:!1,fog:!1})));ee.rotation.x=-Math.PI/2,ee.position.set(0,A,-2),ee.renderOrder=8,n.push(ge=>ie.offset.set(ge*.006*F,ge*.004*F))}const Ee=Ci(64,64,(A,N)=>{const H=A.createRadialGradient(32,32,0,32,32,30);H.addColorStop(0,"rgba(255,255,255,1)"),H.addColorStop(.3,"rgba(255,255,255,.55)"),H.addColorStop(1,"rgba(255,255,255,0)"),A.fillStyle=H,A.fillRect(0,0,N,N)},!1),Pe=130,Se=new Float32Array(Pe*3),ye=new At;for(let A=0;A<Pe;A++){const N=p[A%10];Se[A*3]=N.x+Wt(-.45,.45),Se[A*3+1]=Wt(0,2.6),Se[A*3+2]=N.z+Wt(-.6,.6)}ye.setAttribute("position",new Vt(Se,3)),c(new Bs(ye,new zs({map:Ee,color:16746552,size:.13,transparent:!0,opacity:.85,blending:Ne,depthWrite:!1}))),n.push((A,N)=>{for(let H=0;H<Pe;H++)if(Se[H*3+1]+=N*(.3+H%5*.1),Se[H*3]+=Math.sin(A*1.5+H)*N*.06,Se[H*3+1]>2.8){const F=p[H%10];Se[H*3]=F.x+Wt(-.45,.45),Se[H*3+1]=0,Se[H*3+2]=F.z+Wt(-.6,.6)}ye.attributes.position.needsUpdate=!0});const Ke=40,we=new Float32Array(Ke*3),P=new At;for(let A=0;A<Ke;A++)we[A*3]=Wt(-8,8),we[A*3+1]=Wt(.3,3),we[A*3+2]=Wt(-8,6);P.setAttribute("position",new Vt(we,3)),c(new Bs(P,new zs({map:Ee,color:9427176,size:.1,transparent:!0,opacity:.55,blending:Ne,depthWrite:!1}))),n.push(A=>{for(let N=0;N<Ke;N++)we[N*3]+=Math.sin(A*.4+N)*.002,we[N*3+1]+=Math.cos(A*.5+N*1.3)*.0015;P.attributes.position.needsUpdate=!0});const b={t:0};return l.children.slice().forEach(A=>A.userData.y0=A.position.y),n.push((A,N)=>{if(b.t>=3)return;b.t+=N;const H=Math.min(1,b.t/2.6);l.children.forEach((F,ie)=>{if(!F.userData||F.userData.y0==null||F.isInstancedMesh)return;const ee=Math.max(0,Math.min(1,H*1.6-(F.position.z+10)/28));F.userData.y0>.2&&(F.position.y=F.userData.y0-(1-ee)*3.2)})}),(A,N,H=0)=>n.forEach(F=>F(A,N,H))}const ft={TERRA:14260808,ACQUA:4172031,BUIO:10178047,LUCE:16770720,FUOCO:16734750,BESTIA:7328330,ELETTRO:16056154,VENTO:10481880,VUOTO:12103880},ss={keywords:[{k:["brina","gelo","ghiaccio","glaciale","congel","brinalupo","sarcofago di brina","veskara","sentinella di brina","veggente di brina"],variant:"frost",label:"Schegge di Brina",fx:"frost_shards",color:7396607},{k:["fiamma","fuoco","brace","fornace","zolfo","cinderak","favillo","caldera","cinerion","ignismor","pira","vulkragor","crogiolo","ignis","ignea"],variant:"fire",label:"Vampata Infernale",fx:"flames",color:16734750},{k:["fulmine","tuono","lampo","kerzath","elettro","vaelstrom","tempesta","folgore","scintilla","parafulmine"],variant:"storm",label:"Folgore Spezzata",fx:"lightning",color:8448255},{k:["spore","veleno","muffa","palude","rovi","radice","radici","corteccia","felci","giungla","spine","acido"],variant:"spores",label:"Nube Tossica",fx:"toxic_cloud",color:7923768},{k:["acciaio","ferro","fabbro","lama","spada","boia","ariete","cavaliere","corsaro"],variant:"steel",label:"Fendente d'Acciaio",fx:"steel_slash",color:14214384},{k:["ossa","osso","catacombe","tomba","tombe","sepolcro","ossario","sfinge","suonatore"],variant:"bone",label:"Sisma d'Ossa",fx:"bone_quake",color:14865588},{k:["alba","raggio","solvyr","velsyr","velsyra","velsyrion","aurakar","nitidra","solythra","serafino","aureola","aegis","lanterna","cherubino","benedizione"],variant:"dawn",label:"Lance dell'Alba",fx:"light_rays",color:16770712},{k:["eclisse","eclissi","ombra","ombre","umbrask","lacrimora","lacrimo","ostrakhel","nyxara","velkharis","incubi","incubo","spettrale","scriba","mietitore","nebbia","abissale","dannati","manticora","divoratore"],variant:"eclipse",label:"Corona d'Eclisse",fx:"shadow_tendrils",color:10178047},{k:["marea","leviatano","thalassor","abyssarc","annegato","nostromo","bruma","maroso"],variant:"tide",label:"Maroso Abissale",fx:"tidal_wave",color:4172031},{k:["vento","brezzolo","brezza","aria","aliante","spirale","khorseth","sylphera","aruspice","campana","piume","corvo","myrveil"],variant:"gale",label:"Turbine Tagliente",fx:"whirlwind",color:10481880},{k:["vuoto","spoglia","oblio"],variant:"void",label:"Frattura del Vuoto",fx:"void_strike",color:12099839}],types:{TERRA:{fx:"rock_eruption",label:"Eruzione di Roccia"},ACQUA:{fx:"tidal_wave",label:"Maroso Abissale"},BUIO:{fx:"shadow_tendrils",label:"Tentacoli d'Ombra"},LUCE:{fx:"light_rays",label:"Raggi Sacri"},FUOCO:{fx:"flames",label:"Lingua di Fiamma"},BESTIA:{fx:"feral_claws",label:"Artigli Ferini"},ELETTRO:{fx:"lightning",label:"Fulmine Spezzato"},VENTO:{fx:"whirlwind",label:"Turbine"},VUOTO:{fx:"void_strike",label:"Colpo Vuoto"}},categories:{MAGO:{fx:"arcane_bolt",label:"Dardo Arcano"},default:{fx:"strike",label:"Assalto"}},formulaShapes:{Dardo:"dardo",Onda:"onda",Velo:"velo"}};function ba(i){const e=/Formula\s*·\s*(Dardo|Onda|Velo)/.exec(i.effetto||"");return e?e[1]:"Dardo"}function Gc(i){if(!i)return null;const e=i.toLowerCase();for(const t of ss.keywords)for(const a of t.k){const r=a.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");if(new RegExp("(^|[^a-z\xE0\xE8\xE9\xEC\xF2\xF9])"+r+(a.length<=5?"($|[^a-z\xE0\xE8\xE9\xEC\xF2\xF9])":""),"i").test(e))return t}return null}function Xd(i,e,t){if(e){const n=ba(e),l=e.tipo&&e.tipo[0]||"LUCE",c=Gc(e.nome);return{fx:ss.formulaShapes[n],shape:n,variant:c?c.variant:null,type:l,color:ft[l]||16770720,label:e.nome.toUpperCase()+" \xB7 "+n.toUpperCase()+" "+l,source:"Formula"}}if(t){const n=t.tipo&&t.tipo[0]||i.tipo&&i.tipo[0]||"LUCE",l=Gc(t.nome),c=ss.types[n];return{fx:l?l.fx:c?c.fx:"arcane_bolt",variant:l?l.variant:null,type:n,color:l&&l.color||ft[n]||16770720,label:t.nome.toUpperCase()+" \xB7 "+n,source:"Equipaggiamento"}}const a=i.tipo&&i.tipo[0]||"VUOTO",r=Gc(i.nome);if(r)return a==="FUOCO"&&r.fx!=="flames"?{fx:"flames",variant:"fire",type:a,color:ft.FUOCO,label:"VAMPATA INFERNALE \xB7 FUOCO",source:"tipo"}:{fx:r.fx,variant:r.variant,type:a,color:r.color||ft[a]||16777215,label:r.label.toUpperCase()+" \xB7 "+a,source:"parola chiave"};const s=ss.types[a];if(s)return{fx:s.fx,type:a,color:ft[a]||16777215,label:s.label.toUpperCase()+" \xB7 "+a,source:"tipo"};const o=ss.categories[i.categoria]||ss.categories.default;return{fx:o.fx,type:a,color:ft[a]||16777215,label:o.label.toUpperCase(),source:"categoria"}}function Ea(i,e,t){const a=document.createElement("canvas");a.width=i,a.height=e,t(a.getContext("2d"),i,e);const r=new ii(a);return r.colorSpace=Ct,r}const St={};function n_(){St.glowDot||(St.glowDot=Ea(128,128,(i,e)=>{const t=i.createRadialGradient(64,64,0,64,64,62);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,255,255,0.88)"),t.addColorStop(.45,"rgba(255,255,255,0.34)"),t.addColorStop(.78,"rgba(255,255,255,0.06)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,e,e)}),St.glow=St.glowDot,St.emberStreak=Ea(128,128,(i,e)=>{i.save(),i.translate(64,64),i.rotate(-Math.PI/5),i.scale(.32,1);const t=i.createRadialGradient(0,0,0,0,0,60);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.22,"rgba(255,255,255,0.9)"),t.addColorStop(.55,"rgba(255,255,255,0.32)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.beginPath(),i.arc(0,0,60,0,Math.PI*2),i.fill(),i.restore()}),St.smokePuff=Ea(128,128,(i,e)=>{const t=[[64,64,46,.36],[46,56,34,.28],[82,58,32,.26],[58,80,32,.25],[74,44,28,.24],[48,74,26,.22],[78,76,26,.2],[64,46,24,.22]];for(const[a,r,s,o]of t){const n=i.createRadialGradient(a,r,2,a,r,s);n.addColorStop(0,`rgba(255,255,255,${o})`),n.addColorStop(.55,`rgba(255,255,255,${o*.45})`),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.beginPath(),i.arc(a,r,s,0,Math.PI*2),i.fill()}}),St.snowCrystal=Ea(128,128,(i,e)=>{const t=i.createRadialGradient(64,64,0,64,64,58);t.addColorStop(0,"rgba(255,255,255,0.85)"),t.addColorStop(.35,"rgba(220,248,255,0.28)"),t.addColorStop(1,"rgba(200,240,255,0)"),i.fillStyle=t,i.fillRect(0,0,e,e),i.save(),i.translate(64,64),i.strokeStyle="rgba(255,255,255,0.95)",i.lineCap="round";for(let a=0;a<6;a++)i.rotate(Math.PI/3),i.lineWidth=3.2,i.beginPath(),i.moveTo(0,0),i.lineTo(0,-46),i.stroke(),i.lineWidth=2,i.beginPath(),i.moveTo(0,-24),i.lineTo(-10,-34),i.moveTo(0,-24),i.lineTo(10,-34),i.stroke(),i.beginPath(),i.moveTo(0,-36),i.lineTo(-7,-43),i.moveTo(0,-36),i.lineTo(7,-43),i.stroke();i.restore()}),St.sparkStar=Ea(128,128,(i,e)=>{const t=i.createRadialGradient(64,64,0,64,64,42);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.28,"rgba(255,255,255,0.55)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,e,e);for(const[a,r]of[[1,.14],[.14,1],[.65,.08],[.08,.65]]){i.save(),i.translate(64,64),a<.7&&r<.7&&i.rotate(Math.PI/4),i.scale(a,r);const s=i.createRadialGradient(0,0,0,0,0,60);s.addColorStop(0,"rgba(255,255,255,0.95)"),s.addColorStop(.5,"rgba(255,255,255,0.35)"),s.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=s,i.beginPath(),i.arc(0,0,60,0,Math.PI*2),i.fill(),i.restore()}}),St.sigil=Ea(512,512,i=>{i.translate(256,256),i.strokeStyle="#fff",i.fillStyle="#fff",i.shadowColor="#fff",i.shadowBlur=8;for(const[t,a]of[[246,6],[228,2],[180,4],[166,2],[96,3]])i.lineWidth=a,i.beginPath(),i.arc(0,0,t,0,7),i.stroke();i.lineWidth=3;for(let t=0;t<2;t++){i.beginPath();for(let a=0;a<=3;a++){const r=t*Math.PI/3+a*2*Math.PI/3-Math.PI/2;i.lineTo(Math.cos(r)*180,Math.sin(r)*180)}i.stroke()}i.font="22px serif",i.textAlign="center",i.textBaseline="middle";const e="\u16A0\u16A2\u16A6\u16A8\u16B1\u16B2\u16B7\u16B9\u16BA\u16BE\u16C1\u16C3\u16C7\u16C8\u16C9\u16CA\u16CF\u16D2\u16D6\u16D7\u16DA\u16DC\u16DE\u16DF";for(let t=0;t<36;t++){const a=t/36*Math.PI*2;i.save(),i.rotate(a),i.fillText(e[t%e.length],0,-205),i.restore()}for(let t=0;t<24;t++){const a=t/24*Math.PI*2;i.beginPath(),i.moveTo(Math.cos(a)*166,Math.sin(a)*166),i.lineTo(Math.cos(a)*(t%2?180:228),Math.sin(a)*(t%2?180:228)),i.stroke()}i.lineWidth=4,i.beginPath(),i.ellipse(0,0,60,28,0,0,7),i.stroke(),i.beginPath(),i.arc(0,0,16,0,7),i.fill()}),St.beam=Ea(64,256,(i,e,t)=>{const a=i.createLinearGradient(0,0,0,t);a.addColorStop(0,"rgba(255,255,255,0)"),a.addColorStop(.6,"rgba(255,255,255,.5)"),a.addColorStop(1,"rgba(255,255,255,1)"),i.fillStyle=a,i.fillRect(0,0,e,t);const r=i.createLinearGradient(0,0,e,0);r.addColorStop(0,"rgba(0,0,0,1)"),r.addColorStop(.5,"rgba(0,0,0,0)"),r.addColorStop(1,"rgba(0,0,0,1)"),i.globalCompositeOperation="destination-out",i.fillStyle=r,i.fillRect(0,0,e,t)}),St.ring=Ea(256,256,i=>{const e=i.createRadialGradient(128,128,80,128,128,128);e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.7,"rgba(255,255,255,.9)"),e.addColorStop(.85,"rgba(255,255,255,.4)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,256,256)}),St.claw=Ea(256,256,i=>{i.strokeStyle="#fff",i.lineCap="round",i.shadowColor="#fff",i.shadowBlur=12;for(let e=0;e<3;e++)i.lineWidth=10-e*2,i.beginPath(),i.moveTo(40+e*40,20),i.quadraticCurveTo(150+e*25,110,120+e*45,236),i.stroke()}))}class Ys{constructor(e,t,a,r,s){this.n=t,this.i=0;const o=new At;this.pos=new Float32Array(t*3),this.col=new Float32Array(t*3),this.sz=new Float32Array(t),this.al=new Float32Array(t),this.vel=new Float32Array(t*3),this.life=new Float32Array(t),this.max=new Float32Array(t),this.grav=new Float32Array(t),this.drag=new Float32Array(t),this.s0=new Float32Array(t),this.s1=new Float32Array(t),o.setAttribute("position",new Vt(this.pos,3).setUsage(ys)),o.setAttribute("color",new Vt(this.col,3).setUsage(ys)),o.setAttribute("size",new Vt(this.sz,1).setUsage(ys)),o.setAttribute("alpha",new Vt(this.al,1).setUsage(ys)),this.geo=o;const n=new Bt({uniforms:{map:{value:r||St.glowDot},scale:{value:400}},transparent:!0,depthWrite:!1,blending:a?Ne:Hi,vertexColors:!0,vertexShader:`attribute float size; attribute float alpha; varying vec3 vC; varying float vA; uniform float scale;
        void main(){ vC=color; vA=alpha; vec4 mv=modelViewMatrix*vec4(position,1.); gl_PointSize=clamp(size*scale/-mv.z, 1.0, 220.0); gl_Position=projectionMatrix*mv; }`,fragmentShader:a?"uniform sampler2D map; varying vec3 vC; varying float vA; void main(){ vec4 t=texture2D(map,gl_PointCoord); float a=t.a*vA; if(a<.008)discard; gl_FragColor=vec4(vC*a, a); }":"uniform sampler2D map; varying vec3 vC; varying float vA; void main(){ vec4 t=texture2D(map,gl_PointCoord); float a=t.a*vA; if(a<.01)discard; gl_FragColor=vec4(vC, a); }"});this.mat=n,this.pts=new Bs(o,n),this.pts.frustumCulled=!1,this.pts.renderOrder=s??(a?22:16),e.add(this.pts)}emit(e,t,a,r,s,o={}){const n=this.i;this.i=(this.i+1)%this.n;const l=new Le(a);this.pos.set([e.x,e.y,e.z],n*3),this.vel.set([t.x,t.y,t.z],n*3),this.col.set([l.r,l.g,l.b],n*3),this.life[n]=s,this.max[n]=s,this.grav[n]=o.g??0,this.drag[n]=o.drag??1.2,this.s0[n]=r,this.s1[n]=o.s1??r*.35}update(e){for(let t=0;t<this.n;t++){if(this.life[t]<=0){this.al[t]=0;continue}this.life[t]-=e;const a=1-Math.max(this.life[t],0)/this.max[t],r=Math.exp(-this.drag[t]*e);this.vel[t*3]*=r,this.vel[t*3+1]=this.vel[t*3+1]*r-this.grav[t]*e,this.vel[t*3+2]*=r,this.pos[t*3]+=this.vel[t*3]*e,this.pos[t*3+1]+=this.vel[t*3+1]*e,this.pos[t*3+2]+=this.vel[t*3+2]*e,this.pos[t*3+1]<.01&&this.grav[t]>0&&(this.pos[t*3+1]=.01,this.vel[t*3+1]*=-.3),this.sz[t]=this.s0[t]+(this.s1[t]-this.s0[t])*a,this.al[t]=a<.12?a/.12:Math.pow(1-(a-.12)/.88,1.25)}for(const t of["position","color","size","alpha"])this.geo.attributes[t].needsUpdate=!0}}const q=(i,e)=>i+Math.random()*(e-i),Xe=(i,e,t)=>new L(i,e,t),gi=i=>1-Math.pow(1-i,3);class l_{constructor(e,t){n_(),this.scene=e,this.camera=t,this.jobs=[],this.shake=0,this.add=new Ys(e,3e3,!0,St.glowDot,22),this.norm=new Ys(e,1400,!1,St.smokePuff,16),this.sparks=new Ys(e,1200,!0,St.emberStreak,24),this.snow=new Ys(e,900,!0,St.snowCrystal,23),this.stars=new Ys(e,800,!0,St.sparkStar,25),this._pools=[this.add,this.norm,this.sparks,this.snow,this.stars]}setScale(e){for(const t of this._pools)t.mat.uniforms.scale.value=e*.55}job(e,t,a){return new Promise(r=>this.jobs.push({t:0,dur:e,fn:t,end:a,res:r}))}wait(e){return this.job(e,()=>{})}update(e){for(const t of this._pools)t.update(e);for(const t of[...this.jobs]){t.t+=e;const a=Math.min(t.t/t.dur,1);t.fn(a,e),a>=1&&(this.jobs.splice(this.jobs.indexOf(t),1),t.end&&t.end(),t.res())}this.shake*=Math.exp(-6*e)}sprite(e,t,a,r=1){const s=new Yo({map:St.glow,color:e,blending:Ne,depthWrite:!1,transparent:!0,opacity:r}),o=new yc(s);return o.scale.setScalar(t),o.position.copy(a),o.renderOrder=22,this.scene.add(o),o}kill(e){this.scene.remove(e),e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose()}groundDisc(e,t,a,r,s=1){const o=new Oe({map:e,color:t,transparent:!0,blending:Ne,depthWrite:!1,opacity:s}),n=new K(new Ze(1,1),o);return n.rotation.x=-Math.PI/2,n.position.copy(r),n.position.y=.02,n.scale.setScalar(a),n.renderOrder=5,this.scene.add(n),n}flash(e,t,a=2.2){const r=this.sprite(16777215,a*.6,e),s=this.sprite(t,a,e);this.job(.45,o=>{r.material.opacity=1-o,s.material.opacity=1-o,s.scale.setScalar(a*(1+o))},()=>{this.kill(r),this.kill(s)})}shockwave(e,t,a=3,r=.6){const s=this.groundDisc(St.ring,t,.2,e);this.job(r,o=>{s.scale.setScalar(.2+a*gi(o)),s.material.opacity=1-o},()=>this.kill(s))}burst(e,t,a=40,r=3,s=.25,o={}){for(let n=0;n<a;n++){const l=Xe(q(-1,1),q(-.2,1),q(-1,1)).normalize().multiplyScalar(q(.3,1)*r);(o.norm?this.norm:this.add).emit(e,l,o.col2&&Math.random()<.5?o.col2:t,s*q(.6,1.3),q(.4,.9)*(o.life||1),{g:o.g??2,drag:2})}}impact(e,t){this.flash(e,t),this.burst(e,t,50,4,.3,{col2:16777215}),this.shockwave(Xe(e.x,0,e.z),t,2.6),this.shake=Math.max(this.shake,.25)}later(e,t){this.job(e,()=>{},t)}summon(e,t,a=2.6){const r=this.groundDisc(St.sigil,t,.1,e),s=new K(new di(.55,.7,8,32,1,!0),new Oe({map:St.beam,color:t,transparent:!0,blending:Ne,depthWrite:!1,side:mt,opacity:0}));s.position.set(e.x,4,e.z),s.renderOrder=21,this.scene.add(s);const o=this.sprite(t,.1,Xe(e.x,.3,e.z));this.job(a,(n,l)=>{if(r.scale.setScalar(n<.25?3.6*gi(n/.25):3.6),r.rotation.z+=l*1.4,r.material.opacity=n<.8?1:(1-n)/.2,s.material.opacity=n<.2?0:n<.35?(n-.2)/.15:n<.7?1:Math.max(0,1-(n-.7)/.25),s.scale.set(1+.3*Math.sin(n*40),1,1+.3*Math.sin(n*40)),o.scale.setScalar(n<.3?4*n/.3:4*(1-n)+.5),o.material.opacity=1-n*.8,n>.15&&n<.7)for(let c=0;c<6;c++){const h=q(0,6.28),u=q(1.2,2.2),d=Xe(e.x+Math.cos(h)*u,q(0,.4),e.z+Math.sin(h)*u),f=Xe(-Math.cos(h)*u*1.6,q(2,5),-Math.sin(h)*u*1.6);this.add.emit(d,f,Math.random()<.3?16777215:t,q(.12,.3),q(.5,1),{drag:1.5})}},()=>{this.kill(r),this.kill(s),this.kill(o)})}shatter(e,t,a){for(let r=0;r<160;r++){const s=Xe(e.x+q(-.6,.6),q(.1,t),e.z+q(-.1,.1));this.add.emit(s,Xe(q(-3,3),q(0,4),q(-2,2)),Math.random()<.5?a:16777215,q(.1,.3),q(.6,1.3),{g:4,drag:1}),r%2&&this.norm.emit(s,Xe(q(-2.5,2.5),q(0,3),q(-2,2)),2761760,q(.12,.25),q(.8,1.4),{g:6,drag:.8})}this.flash(Xe(e.x,t*.5,e.z),a,3),this.shockwave(Xe(e.x,0,e.z),a,3.5,.8),this.shake=.35}play(e,t){return(this["fx_"+e]||this.fx_strike).call(this,t)}ground(e){return Xe(e.x,0,e.z)}mat(e,t={}){return new Oe({color:e,transparent:!0,blending:Ne,depthWrite:!1,side:mt,...t})}smoke(e,t,a,r=.5,s=1.5){for(let o=0;o<t;o++)this.norm.emit(e,Xe(q(-s,s),q(0,s*1.2),q(-s,s)),a,r*q(.6,1.2),q(.7,1.4),{drag:2,s1:r*2})}async fx_strike(e){await this.wait(.15),this.impact(e.to,e.color);for(let t=0;t<4;t++)this.burst(e.to,16777215,8,5,.2)}async fx_rock_eruption(e){const t=this.ground(e.from).addScaledVector(e.dir,1),a=this.ground(e.to),r=t.distanceTo(a),s=9,o=new K(new Ze(.55,r),this.mat(16751146,{opacity:0}));o.rotation.x=-Math.PI/2,o.rotation.z=Math.atan2(a.x-t.x,a.z-t.z),o.position.copy(t.clone().add(a).multiplyScalar(.5)).setY(.03),o.renderOrder=6,this.scene.add(o),this.job(1.3,h=>{o.material.opacity=h<.2?h*4:(1-h)*1},()=>this.kill(o));const n=new Ui(1,1,5),l=()=>new ai({color:8020810,emissive:16738832,emissiveIntensity:.12,roughness:1,flatShading:!0}),c=(h,u,d,f)=>this.later(f,()=>{const g=l(),v=new wa;for(let m=0;m<4;m++){const p=new K(n,g),y=u*q(.55,1.1);p.scale.set(d*q(.7,1.2),y,d*q(.7,1.2)),p.position.set(q(-.35,.35),y/2-.1,q(-.3,.3)),p.rotation.set(q(-.35,.35),q(0,6),q(-.35,.35)),p.userData.h=y,v.add(p)}v.position.copy(h),this.scene.add(v),this.burst(Xe(h.x,.15,h.z),10123858,22,3.5,.28,{norm:!0,g:8}),this.burst(Xe(h.x,.15,h.z),16751146,18,3,.22),this.smoke(Xe(h.x,.2,h.z),6,6969928,.6,1),this.shake=Math.max(this.shake,.22),this.job(1.3,m=>{for(const p of v.children){const y=m<.2?gi(m/.2):m>.72?1-(m-.72)/.28:1;p.scale.y=Math.max(.01,y*p.userData.h),p.position.y=y*p.userData.h/2-.1}},()=>{this.scene.remove(v),g.dispose()})});for(let h=0;h<s;h++){const u=(h+1)/(s+1),d=t.clone().lerp(a,u).add(Xe(q(-.25,.25),0,q(-.25,.25)));c(d,1.1+u*1.2,.26+u*.12,h*.06)}await this.wait(s*.06+.1);for(let h=0;h<7;h++){const u=h/7*6.28;c(a.clone().add(Xe(Math.cos(u)*1,0,Math.sin(u)*.8)),2.4,.42,h*.02)}this.impact(e.to,e.color),this.flash(e.to,16756810,4.2),this.shake=.55,await this.wait(.2)}async fx_tidal_wave(e,t=e.color,a=!1){const r=a?5:3,s=2.6,o=new Ze(r,s,28,14),n=o.attributes.position;for(let g=0;g<n.count;g++){const v=n.getY(g)+s/2;n.setZ(g,-Math.pow(v/s,2)*1.5),n.setY(g,v)}const l=new Bt({transparent:!0,depthWrite:!1,side:mt,blending:Ne,uniforms:{t:{value:0},c:{value:new Le(t)},o:{value:1}},vertexShader:"varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 vU; uniform float t; uniform vec3 c; uniform float o;
        void main(){ float s=sin(vU.y*22.-t*16.+sin(vU.x*11.+t*4.)*2.)*.5+.5; float edge=smoothstep(.0,.15,vU.x)*smoothstep(1.,.85,vU.x);
        float foam=smoothstep(.72,1.,vU.y); vec3 col=mix(c*.7,vec3(.9,1.,1.),foam*.9+s*.35); float a=(.55+.5*s+foam*1.2)*edge*smoothstep(0.,.1,vU.y)*o; gl_FragColor=vec4(col*a,1.); }`}),c=new K(o,l);c.renderOrder=21,this.scene.add(c);const h=this.ground(e.from).addScaledVector(e.dir,.8),u=this.ground(e.to);c.rotation.y=Math.atan2(e.dir.x,e.dir.z)+Math.PI;const d=this.groundDisc(St.ring,t,1,h);let f=!1;await this.job(.85,g=>{l.uniforms.t.value=g*3;const v=Math.min(gi(g)*1.12,1.12),m=h.clone().lerp(u,v);c.position.copy(m),c.scale.set(1,.35+g*.9,1),l.uniforms.o.value=g>.8?(1-g)/.2:1,d.position.copy(m).setY(.03),d.scale.setScalar(3+3*g),d.material.opacity=.8*(1-g*.5);for(let p=0;p<9;p++)this.add.emit(Xe(m.x+q(-r/2,r/2),q(.2,2.2),m.z),Xe(q(-1,1),q(1.5,4),q(-1,1)),Math.random()<.5?16777215:t,q(.1,.26),q(.5,.9),{g:7});if(!f&&g>.66){f=!0;for(const p of e.targets)this.impact(p,t),this.burst(p,16777215,70,5.5,.22,{g:8}),this.flash(p,12576511,3.6);this.shake=.5}},()=>{this.kill(c),this.kill(d)})}async fx_shadow_tendrils(e,t=e.color){const a=[],r=e.targets.length?e.targets:[e.to];for(const s of r){const o=this.ground(s);for(let u=0;u<7;u++){const d=u/7*6.28+q(-.2,.2),f=q(1,1.5),g=o.clone().add(Xe(Math.cos(d)*f,0,Math.sin(d)*f)),v=[g,g.clone().add(Xe(-Math.cos(d)*.3,q(.8,1.5),-Math.sin(d)*.3)),s.clone().add(Xe(Math.cos(d+1.2)*.7,q(.4,1.1),Math.sin(d+1.2)*.7)),s.clone().add(Xe(q(-.2,.2),q(-.1,.5),q(-.2,.2)))],m=new ks(v),p=new K(new ha(m,40,.12,7,!1),new Oe({color:524816,transparent:!0,depthWrite:!1}));p.renderOrder=18;const y=new K(new ha(m,40,.2,7,!1),this.mat(t,{opacity:.5}));y.renderOrder=19,this.scene.add(p,y),a.push([p,y,m,u*.03])}const n=new ks([e.from.clone(),e.from.clone().lerp(s,.4).add(Xe(0,1.4,0)),s.clone()]),l=new K(new ha(n,40,.1,7,!1),new Oe({color:524816,transparent:!0,depthWrite:!1})),c=new K(new ha(n,40,.17,7,!1),this.mat(t,{opacity:.5}));this.scene.add(l,c),a.push([l,c,n,0]);const h=this.groundDisc(St.sigil,t,3.2,o,0);this.job(1.4,u=>{h.material.opacity=u<.3?u*2.6:1-u,h.rotation.z+=.05},()=>this.kill(h))}if(e.variant==="eclipse"){const s=this.sprite(t,3,e.from.clone().add(Xe(0,1.1,0)));this.job(1.2,o=>{s.material.opacity=1-o},()=>this.kill(s))}await this.job(.7,s=>{for(const[o,n,l,c]of a){const h=Math.min(1,Math.max(0,(s-c)/.8)),u=Math.floor(gi(h)*o.geometry.index.count/6)*6;o.geometry.setDrawRange(0,u),n.geometry.setDrawRange(0,u);const d=l.getPoint(gi(h));this.norm.emit(d,Xe(q(-.4,.4),q(0,.8),q(-.4,.4)),1312798,q(.25,.5),q(.5,1),{drag:2,s1:.9}),this.add.emit(d,Xe(0,.5,0),t,.26,.4)}});for(const s of r){this.impact(s,t),this.flash(s,t,3.4),this.smoke(s,26,1050648,.8,2);for(let o=0;o<40;o++)this.add.emit(s,Xe(q(-1.5,1.5),q(0,3),q(-1.5,1.5)),t,q(.1,.22),q(.6,1.2),{g:-1})}this.job(.7,s=>{for(const[o,n]of a)o.material.opacity=1-s,n.material.opacity=.5*(1-s)},()=>a.forEach(([s,o])=>{this.kill(s),this.kill(o)})),await this.wait(.15)}async fx_light_rays(e,t=e.color){const a=[],r=this.ground(e.to);for(let n=0;n<7;n++){const l=n===0?.55:q(.14,.3),c=new K(new di(l*.7,l,14,14,1,!0),new Oe({map:St.beam,color:n?t:16777215,transparent:!0,blending:Ne,depthWrite:!1,opacity:0,side:mt}));c.position.set(r.x+(n?q(-1.4,1.4):0),7,r.z+(n?q(-.8,.8):0)),c.renderOrder=21,c.userData.d=n*.05,this.scene.add(c),a.push(c)}const s=this.sprite(t,.2,r.clone().setY(.5)),o=this.groundDisc(St.ring,t,.5,r);await this.job(.5,n=>{a.forEach(l=>l.material.opacity=Math.min(1,Math.max(0,(n-l.userData.d)*5))),s.scale.setScalar(.3+5*n),o.scale.setScalar(.5+2*n)}),this.impact(e.to,t),this.flash(e.to,16777215,5),this.shake=.5;for(let n=0;n<70;n++)this.add.emit(r.clone().add(Xe(q(-1.3,1.3),0,q(-.8,.8))),Xe(q(-.4,.4),q(2,6),q(-.4,.4)),Math.random()<.5?16777215:t,q(.1,.22),q(.7,1.3),{drag:1});this.job(.7,n=>{a.forEach(l=>l.material.opacity=1-n),s.material.opacity=1-n,o.scale.setScalar(2.5+6*n),o.material.opacity=1-n},()=>{a.forEach(n=>this.kill(n)),this.kill(s),this.kill(o)}),await this.wait(.25)}async fx_flames(e,t=e.color){await this.job(.7,()=>{for(let a=0;a<22;a++){const r=e.to.clone().sub(e.from).multiplyScalar(q(1.4,2.2));r.add(Xe(q(-.5,.5),q(0,1),q(-.4,.4))),this.add.emit(e.from,r,Math.random()<.3?16765056:t,q(.4,.8),q(.4,.7),{g:-1.5,drag:.6,s1:1.2})}}),this.impact(e.to,t),this.flash(e.to,16747050,4)}async fx_feral_claws(e,t=e.color){await this.wait(.1);for(let a=0;a<3;a++)this.later(a*.13,()=>{const r=new K(new Ze(3.8,3.8),this.mat(a===1?16777215:t,{map:St.claw}));r.position.copy(e.to).add(Xe(q(-.2,.2),q(-.1,.3),0)),r.quaternion.copy(this.camera.quaternion),r.rotateZ(-.7+a*.55),r.renderOrder=23,this.scene.add(r),this.impact(e.to.clone().add(Xe(q(-.5,.5),q(-.3,.5),0)),t);for(let s=0;s<20;s++)this.add.emit(e.to,Xe(q(-4,4),q(-1,4),q(-2,2)),s%3?t:16777215,q(.08,.2),q(.5,1),{g:4});this.job(.55,s=>{r.scale.set(1,Math.min(1,s*5),1),r.material.opacity=s<.5?1:(1-s)/.5},()=>this.kill(r))});await this.wait(.55)}async fx_lightning(e,t=e.color){const a=new vd({color:t,transparent:!0,blending:Ne}),r=new p2(new At,a);r.renderOrder=22,this.scene.add(r),await this.job(.5,()=>{const s=[];for(let o=0;o<=16;o++)s.push(e.from.clone().lerp(e.to,o/16).add(o&&o<16?Xe(q(-.5,.5),q(-.5,.5),q(-.2,.2)):Xe(0,0,0)));r.geometry.setFromPoints(s),a.opacity=Math.random()<.3?.3:1},()=>this.kill(r)),this.impact(e.to,t),this.flash(e.to,t,4)}async fx_whirlwind(e,t=e.color){await this.job(.8,a=>{for(let r=0;r<12;r++){const s=a*25+r*.55,o=1.4*(1-a*.4);this.add.emit(Xe(e.to.x+Math.cos(s)*o,a*2.6,e.to.z+Math.sin(s)*o),Xe(-Math.sin(s)*4,1.5,Math.cos(s)*4),t,.22,.45)}}),this.impact(e.to,t)}async fx_frost_shards(e,t=e.color){const a=new Ui(.14,1.7,5);a.rotateX(Math.PI/2);const r=[];for(let n=0;n<8;n++){const l=new K(a,new Oe({color:15137023,transparent:!0}));l.userData.o=e.from.clone().add(Xe(q(-.4,.4),q(-.2,1.1),0)),l.userData.d=n*.04,l.userData.arc=Xe(q(-1,1),q(.6,1.8),0),this.scene.add(l),r.push(l)}await this.job(.5,n=>{for(const l of r){const c=Math.min(1,Math.max(0,(n-l.userData.d)/.6)),h=l.userData.o.clone().lerp(e.to,gi(c)).addScaledVector(l.userData.arc,Math.sin(c*Math.PI));l.lookAt(e.to),l.position.copy(h),this.add.emit(h,Xe(0,0,0),11462399,.3,.35,{s1:.05})}},()=>r.forEach(n=>this.kill(n)));const s=this.ground(e.to),o=new Ui(1,1,6);for(let n=0;n<9;n++){const l=n/9*6.28,c=new Oe({color:n%2?12577535:16777215,transparent:!0,opacity:.85}),h=new K(o,c),u=q(1.2,2.4);h.position.set(s.x+Math.cos(l)*q(.6,1.1),0,s.z+Math.sin(l)*q(.4,.8)),h.rotation.set(q(-.4,.4),0,q(-.4,.4)),h.scale.set(.18,.01,.18),this.scene.add(h),h.userData.h=u,this.job(1.1,d=>{const f=d<.15?gi(d/.15):d>.8?1-(d-.8)/.2:1;h.scale.y=Math.max(.01,f*u),h.position.y=h.scale.y/2,c.opacity=.85*(d>.8?(1-d)/.2:1)},()=>{this.kill(h)})}this.impact(e.to,t),this.flash(e.to,14677247,4.6),this.burst(e.to,15268095,80,5,.16,{g:5}),this.smoke(e.to,18,13625599,.7,1.6),await this.wait(.25)}async fx_arcane_bolt(e){return this.fx_dardo(e)}async fx_dardo(e,t=e.color){const a=this.sprite(t,1.8,e.from),r=this.sprite(16777215,.7,e.from);let s=null;if(e.variant==="frost"||e.variant==="dawn"){const c=new Ui(.18,2.8,6);c.rotateX(Math.PI/2),s=new K(c,new Oe({color:e.variant==="frost"?15136511:16773296})),this.scene.add(s)}const o=new nn(e.from.clone(),e.from.clone().lerp(e.to,.5).add(Xe(0,1,0)),e.to.clone());await this.job(.5,c=>{const h=o.getPoint(gi(c));a.position.copy(h),r.position.copy(h),s&&(s.position.copy(h),s.lookAt(o.getPoint(Math.min(1,gi(c)+.05))));for(let u=0;u<14;u++)this.add.emit(h.clone().add(Xe(q(-.15,.15),q(-.15,.15),q(-.15,.15))),Xe(q(-.4,.4),q(-.4,.4),q(-.4,.4)),u%3?t:16777215,q(.25,.5),q(.4,.8),{drag:2.5,s1:.04})},()=>{this.kill(a),this.kill(r),s&&this.kill(s)}),this.impact(e.to,t),this.flash(e.to,t,4.4);const n=e.to.clone().sub(e.from).normalize(),l=new K(new Ze(.45,7),this.mat(t,{opacity:.8}));l.rotation.x=-Math.PI/2,l.rotation.z=Math.atan2(n.x,n.z),l.position.copy(this.ground(e.to)).addScaledVector(Xe(n.x,0,n.z).normalize(),3).setY(.05),this.scene.add(l),this.job(.6,c=>{l.material.opacity=.8*(1-c)},()=>this.kill(l));for(let c=0;c<50;c++)this.add.emit(e.to,n.clone().multiplyScalar(q(4,9)).add(Xe(q(-.7,.7),q(-.5,.7),q(-.7,.7))),c%2?t:16777215,q(.14,.3),q(.4,.8),{drag:2});e.variant==="frost"&&(this.burst(e.to,15268095,60,4.5,.16,{g:5}),this.smoke(e.to,14,13625599,.6,1.4)),e.variant==="dawn"?await this.fx_light_rays({...e,targets:[e.to]},t):await this.wait(.2)}async fx_onda(e,t=e.color){const a=e.variant==="eclipse",r=this.ground(e.from);if(a){const d=this.sprite(t,.2,e.from.clone().add(Xe(0,1.3,0))),f=new K(new wr(.6,40),new Oe({color:0,transparent:!0}));f.renderOrder=24,this.scene.add(f),await this.job(.55,g=>{d.scale.setScalar(.2+4.2*gi(g)),f.position.copy(d.position),f.quaternion.copy(this.camera.quaternion),f.scale.setScalar(.2+1.8*gi(g))}),this.job(.8,g=>{d.material.opacity=1-g,f.material.opacity=1-g},()=>{this.kill(d),this.kill(f)})}const s=(d,f,g)=>new Bt({transparent:!0,depthWrite:!1,side:mt,blending:d?Ne:Hi,uniforms:{c:{value:new Le(f)},o:{value:g},t:{value:0}},vertexShader:"varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 vU; uniform vec3 c; uniform float o; uniform float t; void main(){ float band=sin(vU.x*60.+t*8.)*.5+.5; float a=pow(vU.y,2.2)*(.7+.5*band)*o; ${d?"gl_FragColor=vec4(c*a*1.6,1.);":"gl_FragColor=vec4(c,a*.9);"} }`}),o=new di(1,1,1,64,1,!0);o.translate(0,.5,0);const n=new K(o,s(!0,t,1)),l=new K(o,s(!1,a?393484:2109520,1));[l,n].forEach((d,f)=>{d.position.copy(r),d.renderOrder=20+f,this.scene.add(d)});const c=this.groundDisc(St.ring,t,1,r),h=r.distanceTo(this.ground(e.to))+2.6,u=new Set;await this.job(.9,(d,f)=>{const g=.6+h*gi(d);n.scale.set(g,2.4*(1-d*.35),g),l.scale.set(g*.985,2.4*(1-d*.35),g*.985),n.material.uniforms.t.value+=f,c.scale.setScalar(g*2.3),c.material.opacity=1-d;const v=d>.75?(1-d)/.25:1;n.material.uniforms.o.value=v,l.material.uniforms.o.value=v;for(let m=0;m<10;m++){const p=q(0,6.28);this.add.emit(Xe(r.x+Math.cos(p)*g,q(0,2),r.z+Math.sin(p)*g),Xe(Math.cos(p)*2,q(.5,2),Math.sin(p)*2),t,q(.15,.3),q(.4,.8))}for(const m of e.targets)!u.has(m)&&r.distanceTo(this.ground(m))<g&&(u.add(m),this.impact(m,t),this.flash(m,t,4),this.smoke(m,14,a?1050648:13625599,.7,1.8),this.shake=.5)},()=>{this.kill(n),this.kill(l),this.kill(c)});for(const d of e.targets)u.has(d)||this.impact(d,t);await this.wait(.2)}async fx_velo(e,t=e.color){const a=new zi(1,36,18,0,Math.PI*2,0,Math.PI/2),r=new Bt({transparent:!0,depthWrite:!1,blending:Ne,side:mt,uniforms:{c:{value:new Le(t)},o:{value:0},t:{value:0}},vertexShader:"varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ vP=position; vec4 mv=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }",fragmentShader:`uniform vec3 c; uniform float o; uniform float t; varying vec3 vN; varying vec3 vV; varying vec3 vP;
        void main(){ float f=pow(1.-abs(dot(vN,vV)),1.6); float hex=step(.82,fract((vP.y*7.+atan(vP.z,vP.x)*3.)-t)); gl_FragColor=vec4(c*(f*1.6+hex*.6+.16)*o,1.); }`}),s=this.ground(e.to),o=new K(a,r);o.position.copy(s),o.renderOrder=21,this.scene.add(o);const n=this.groundDisc(St.ring,t,1,s);await this.job(.7,l=>{const c=e.from.clone().lerp(e.to,gi(l)).add(Xe(0,Math.sin(l*Math.PI)*.8,0));for(let h=0;h<16;h++)this.add.emit(c.clone().add(Xe(q(-.4,.4),q(-.4,.4),q(-.3,.3))),Xe(q(-.5,.5),q(0,.8),q(-.4,.4)),t,q(.4,.8),q(.6,1.1),{drag:2,s1:1.2})}),this.flash(e.to,t,3),await this.job(1.3,(l,c)=>{r.uniforms.o.value=l<.2?l/.2:l>.8?(1-l)/.2:1,r.uniforms.t.value+=c*2;const h=gi(Math.min(1,l*3));o.scale.set(2.1*h+.1,2.4*h+.1,2.1*h+.1),n.scale.setScalar(4.4*h),n.material.opacity=l>.8?(1-l)/.2:1;for(let u=0;u<6;u++)this.add.emit(Xe(s.x+q(-1.5,1.5),q(0,2),s.z+q(-1,1)),Xe(q(-.3,.3),q(.3,1),q(-.3,.3)),Math.random()<.5?t:e.variant==="spores"?13172592:16777215,q(.14,.3),q(.7,1.3),{drag:1})},()=>{this.kill(o),this.kill(n)})}}const _=(i,e)=>i+Math.random()*(e-i),z=(i,e,t)=>new L(i,e,t),$e=i=>1-Math.pow(1-i,3),$s=i=>i*i*i,gr=`float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n2(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return s;}`;function $i(i,e,t,a=!0){const r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);const s=new ii(r);return a&&(s.colorSpace=Ct),s}function c_(i,e,t,a,r,s=6e3){i.fillStyle=a,i.fillRect(0,0,e,t);for(let o=0;o<s;o++){const n=_(-r,r);i.fillStyle=`rgba(${n>0?255:0},${n>0?240:0},${n>0?220:0},${Math.abs(n)*.08})`;const l=_(1,5);i.fillRect(_(0,e),_(0,t),l,l)}}const de={};function h_(){de.rock=$i(256,256,(e,t,a)=>{c_(e,t,a,"#6b5338",1,9e3),e.strokeStyle="rgba(20,12,6,.7)",e.lineWidth=2;for(let r=0;r<28;r++){e.beginPath();let s=_(0,t),o=_(0,a);e.moveTo(s,o);for(let n=0;n<6;n++)s+=_(-30,30),o+=_(-30,30),e.lineTo(s,o);e.stroke()}for(let r=0;r<60;r++)e.fillStyle=`rgba(${_(150,210)},${_(110,150)},${_(60,90)},.25)`,e.beginPath(),e.arc(_(0,t),_(0,a),_(2,9),0,7),e.fill()}),de.rock.wrapS=de.rock.wrapT=fa,de.ice=$i(128,128,(e,t,a)=>{const r=e.createLinearGradient(0,0,t,a);r.addColorStop(0,"#e8fbff"),r.addColorStop(.5,"#7cc8f0"),r.addColorStop(1,"#2a6aa0"),e.fillStyle=r,e.fillRect(0,0,t,a),e.strokeStyle="rgba(255,255,255,.7)";for(let s=0;s<20;s++)e.lineWidth=_(.5,2),e.beginPath(),e.moveTo(_(0,t),_(0,a)),e.lineTo(_(0,t),_(0,a)),e.stroke()});const i=e=>$i(256,256,(t,a)=>{t.translate(a/2,a/2),e(t,a/2)});de.crack=i((e,t)=>{e.strokeStyle="#fff",e.shadowColor="#fff",e.shadowBlur=6,e.lineCap="round";for(let a=0;a<11;a++){let r=a/11*6.28+_(-.2,.2),s=0,o=0;e.lineWidth=5,e.beginPath(),e.moveTo(0,0);for(let n=0;n<7;n++){r+=_(-.5,.5);const l=_(10,20);s+=Math.cos(r)*l,o+=Math.sin(r)*l,e.lineTo(s,o),e.lineWidth=Math.max(1,5-n*.7),Math.random()<.3&&(e.moveTo(s,o),e.lineTo(s+_(-20,20),o+_(-20,20)),e.moveTo(s,o))}e.stroke()}}),de.scorch=i((e,t)=>{const a=e.createRadialGradient(0,0,0,0,0,t);a.addColorStop(0,"rgba(255,255,255,1)"),a.addColorStop(.5,"rgba(255,255,255,.6)"),a.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=a,e.beginPath();for(let r=0;r<=40;r++){const s=r/40*6.28,o=t*_(.7,1);e.lineTo(Math.cos(s)*o,Math.sin(s)*o)}e.fill()}),de.frost=i((e,t)=>{e.strokeStyle="#fff",e.shadowColor="#bff",e.shadowBlur=5;for(let a=0;a<16;a++){const r=a/16*6.28;e.save(),e.rotate(r),e.lineWidth=3,e.beginPath(),e.moveTo(0,0),e.lineTo(t*.95,0),e.stroke();for(let s=1;s<5;s++){const o=t*s/5;e.lineWidth=1.5,e.beginPath(),e.moveTo(o,0),e.lineTo(o+14,12),e.moveTo(o,0),e.lineTo(o+14,-12),e.stroke()}e.restore()}}),de.claws=i((e,t)=>{e.strokeStyle="#fff",e.lineCap="round",e.shadowColor="#fff",e.shadowBlur=8;for(let a=-1;a<=1;a++)e.lineWidth=9,e.beginPath(),e.moveTo(-t*.8,a*34-40),e.quadraticCurveTo(0,a*34+10,t*.8,a*34+40),e.stroke()}),de.runes=i((e,t)=>{e.strokeStyle="#fff",e.fillStyle="#fff",e.shadowColor="#fff",e.shadowBlur=10;for(const[r,s]of[[t*.96,5],[t*.86,2],[t*.6,3],[t*.3,2]])e.lineWidth=s,e.beginPath(),e.arc(0,0,r,0,7),e.stroke();e.lineWidth=2;for(let r=0;r<2;r++){e.beginPath();for(let s=0;s<=5;s++){const o=s*4*Math.PI/5+r*.63-Math.PI/2;e.lineTo(Math.cos(o)*t*.6,Math.sin(o)*t*.6)}e.stroke()}e.font=`bold ${t*.13}px serif`,e.textAlign="center",e.textBaseline="middle";const a="\u16A0\u16A2\u16A6\u16A8\u16B1\u16B2\u16B7\u16B9\u16BA\u16BE\u16C1\u16C3\u16C7\u16C8\u16C9\u16CA\u16CF\u16D2\u16D6\u16D7\u16DA\u16DC\u16DE\u16DF";for(let r=0;r<24;r++)e.save(),e.rotate(r/24*6.28),e.fillText(a[r],0,-t*.73),e.restore()}),de.ring=i((e,t)=>{const a=e.createRadialGradient(0,0,t*.6,0,0,t);a.addColorStop(0,"rgba(255,255,255,0)"),a.addColorStop(.75,"rgba(255,255,255,1)"),a.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=a,e.fillRect(-t,-t,2*t,2*t)}),de.wing=$i(512,256,(e,t,a)=>{e.translate(0,a*.85);for(let r=0;r<10;r++){const s=-.1-r*.15,o=470-r*26;e.save(),e.rotate(s);const n=e.createLinearGradient(0,0,o,0);n.addColorStop(0,"rgba(255,255,255,.95)"),n.addColorStop(.7,"rgba(255,255,255,.55)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(o*.5,-24-r*2,o,-3),e.quadraticCurveTo(o*.5,15,0,6),e.fill(),e.restore()}}),de.star=$i(256,256,(e,t)=>{e.translate(t/2,t/2);for(let a=0;a<16;a++){e.save(),e.rotate(a/16*6.283);const r=t/2*(a%2?.62:1),s=e.createLinearGradient(0,0,r,0);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=s,e.beginPath(),e.moveTo(0,-6),e.lineTo(r,0),e.lineTo(0,6),e.fill(),e.restore()}}),de.slash=$i(512,128,(e,t,a)=>{const r=e.createLinearGradient(0,0,t,0);r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.7,"rgba(255,255,255,.9)"),r.addColorStop(1,"rgba(255,255,255,1)"),e.fillStyle=r,e.beginPath(),e.moveTo(0,a/2),e.quadraticCurveTo(t/2,a*.1,t,a*.45),e.lineTo(t,a*.55),e.quadraticCurveTo(t/2,a*.32,0,a/2),e.fill()}),de.softGlow=$i(256,256,(e,t)=>{const a=e.createRadialGradient(128,128,0,128,128,128);a.addColorStop(0,"rgba(255,255,255,1)"),a.addColorStop(.22,"rgba(255,250,235,0.75)"),a.addColorStop(.55,"rgba(255,235,200,0.22)"),a.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=a,e.fillRect(0,0,t,t)}),de.smoke=$i(256,256,e=>{for(let t=0;t<22;t++){const a=t/22*6.28+_(-.3,.3),r=_(0,58),s=128+Math.cos(a)*r,o=128+Math.sin(a)*r,n=_(36,72),l=e.createRadialGradient(s,o,4,s,o,n);l.addColorStop(0,"rgba(255,255,255,0.28)"),l.addColorStop(.55,"rgba(240,240,240,0.12)"),l.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=l,e.beginPath(),e.arc(s,o,n,0,7),e.fill()}}),de.shard=$i(128,128,e=>{e.translate(64,64);const t=e.createLinearGradient(-16,-56,18,56);t.addColorStop(0,"#ffffff"),t.addColorStop(.35,"#bff4ff"),t.addColorStop(1,"#3aa0e8"),e.fillStyle=t,e.beginPath(),e.moveTo(0,-58),e.lineTo(18,-8),e.lineTo(8,56),e.lineTo(-14,18),e.lineTo(-18,-22),e.closePath(),e.fill(),e.strokeStyle="rgba(255,255,255,0.9)",e.lineWidth=2,e.stroke()}),de.plasma=$i(256,64,(e,t,a)=>{const r=e.createLinearGradient(0,0,t,0);r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.25,"rgba(255,255,255,0.95)"),r.addColorStop(.75,"rgba(255,255,255,0.95)"),r.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=r,e.fillRect(0,26,t,12);const s=e.createLinearGradient(0,0,0,a);s.addColorStop(0,"rgba(255,255,255,0)"),s.addColorStop(.5,"rgba(255,255,255,0.55)"),s.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=s,e.fillRect(16,4,t-32,a-8)}),de.shockwave=$i(256,256,e=>{const t=e.createRadialGradient(128,128,52,128,128,128);t.addColorStop(0,"rgba(255,255,255,0)"),t.addColorStop(.58,"rgba(255,255,255,0.18)"),t.addColorStop(.78,"rgba(255,255,255,0.98)"),t.addColorStop(.88,"rgba(255,255,255,0.42)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,256,256)}),de.voidDecal=i((e,t)=>{const a=e.createRadialGradient(0,0,6,0,0,t);a.addColorStop(0,"rgba(255,255,255,0.95)"),a.addColorStop(.45,"rgba(200,140,255,0.55)"),a.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=a,e.beginPath(),e.arc(0,0,t,0,7),e.fill(),e.strokeStyle="rgba(255,255,255,0.85)",e.lineWidth=3;for(let r=0;r<8;r++){const s=r/8*6.28;e.beginPath();for(let o=0;o<=18;o++){const n=o/18,l=n*t*.92,c=s+n*2.1;o===0?e.moveTo(Math.cos(c)*l,Math.sin(c)*l):e.lineTo(Math.cos(c)*l,Math.sin(c)*l)}e.stroke()}})}function Vc(i,e,t=1){const a=i.attributes.position,r=new L;for(let s=0;s<a.count;s++){r.fromBufferAttribute(a,s);const o=Math.sin(r.x*12.9898*t+r.y*78.233+r.z*37.719)*43758.5453,n=o-Math.floor(o)-.5;r.multiplyScalar(1+n*e),a.setXYZ(s,r.x,r.y,r.z)}return i.computeVertexNormals(),i}const u_="varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",d_=`uniform vec3 c1,c2; uniform float t,o,seed,mode,dist; varying vec2 vUv; ${gr}
void main(){ vec2 p=vUv-.5; float r=length(p)*2.;
  vec2 q=p*3.+vec2(seed); float w=fbm(q+vec2(0.,-t*1.3)); float d=fbm(q*1.7+w*dist+vec2(t*.4,-t*.9));
  float m=smoothstep(1.,.15,r+ (d-.5)*.9);
  if(mode<.5){ float a=m*o*.85; if(a<.01)discard; gl_FragColor=vec4(mix(c2,c1,d),a); }
  else { float core=smoothstep(.55,0.,r+(d-.5)*.6); vec3 col=mix(c1,c2,core)*(m*1.4+core*1.6); gl_FragColor=vec4(col*o,1.); } }`;class f_ extends l_{constructor(e,t){super(e,t),h_(),this.light=new rs(16777215,0,9,1.6),this.light.position.set(0,1.5,0),e.add(this.light),this.light2=new rs(16777215,0,7,1.6),e.add(this.light2),this.hit=null;const a=new ai({map:de.rock,bumpMap:de.rock,bumpScale:2.5,roughness:.95,metalness:.05,flatShading:!0,color:15257512,emissive:5909e3,emissiveIntensity:.35});this.spikes=new is(Vc(new Ui(.32,1.6,7,5).translate(0,.8,0),.28,1.3),a,24),this.debris=new is(Vc(new Ch(.11,1),.45,2.1),a,70);const r=new Bt({transparent:!0,depthWrite:!1,side:mt,uniforms:{uTime:{value:0}},vertexShader:`varying vec3 vN; varying vec3 vV; varying vec3 vP;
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
        }`});this._iceMat=r,this.shards=new is(Vc(new Vn(.11,1).scale(.42,2.25,.42),.16,3.3),r,96);for(const s of[this.spikes,this.debris,this.shards])s.count=0,s.frustumCulled=!1,s.renderOrder=18,e.add(s),s.instanceMatrix.setUsage(ys);this._m=new nt,this._q=new Xi,this._s=new L,this._e=new Ni}cam(){return this.camera}bill(e,t,a,r,s=1,o=1,n=1.4){const l=new Bt({uniforms:{c1:{value:new Le(a)},c2:{value:new Le(r)},t:{value:_(0,9)},o:{value:o},seed:{value:_(0,50)},mode:{value:s},dist:{value:n}},vertexShader:u_,fragmentShader:d_,transparent:!0,depthWrite:!1,blending:s>.5?Ne:Hi}),c=new K(new Ze(1,1),l);return c.position.copy(e),c.scale.setScalar(t),c.renderOrder=s>.5?24:19,c.userData.bill=!0,this.scene.add(c),c}face(e){e.quaternion.copy(this.camera.quaternion)}decal(e,t,a,r,s=1,o=0,n=!0){const l=new Oe({map:e,color:t,transparent:!0,opacity:s,depthWrite:!1,blending:n?Ne:Hi}),c=new K(new Ze(1,1),l);return c.rotation.set(-Math.PI/2,0,o),c.position.set(a.x,.025,a.z),c.scale.setScalar(r),c.renderOrder=6,this.scene.add(c),c}fadeKill(e,t,a=1,r=0){const s=e.scale.x;this.job(t,(o,n)=>{e.material.uniforms?(e.material.uniforms.o.value=a*(1-o),e.material.uniforms.t.value+=n):e.material.opacity=a*(1-o),r&&e.scale.setScalar(s*(1+r*o)),e.userData.bill&&this.face(e)},()=>this.kill(e))}smoke(e,t,a=2761760,r=1.2,s=1.6,o=.6){for(let n=0;n<t;n++){const l=this.bill(e.clone().add(z(_(-.5,.5),_(0,.4),_(-.4,.4))),r*_(.7,1.2),a,0,0,0,2.2),c=z(_(-.4,.4),_(.3,1)*o,_(-.3,.3)),h=l.scale.x;this.job(s*_(.8,1.2),(u,d)=>{l.position.addScaledVector(c,d),l.scale.setScalar(h*(1+u*1.2)),l.material.uniforms.o.value=(u<.15?u/.15:1-(u-.15)/.85)*.8,l.material.uniforms.t.value+=d*.6,this.face(l)},()=>this.kill(l))}}lightPulse(e,t,a=40,r=.5,s=0){const o=s?this.light2:this.light;o.position.copy(e).setY(Math.max(.8,e.y)),o.color.set(t),this.job(r,n=>{o.intensity=a*(n<.1?n/.1:Math.pow(1-(n-.1)/.9,2))},()=>o.intensity=0)}setInst(e,t,a,r,s){this._e.set(r.x,r.y,r.z),this._q.setFromEuler(this._e),this._s.set(s.x??s,s.y??s,s.z??s),this._m.compose(a,this._q,this._s),e.setMatrixAt(t,this._m)}debrisBurst(e,t,a=4,r=1.3,s=this.debris){const o=[];for(let l=0;l<t;l++)o.push({p:e.clone().add(z(_(-.2,.2),_(0,.3),_(-.2,.2))),v:z(_(-1,1),_(.6,1.6),_(-1,1)).multiplyScalar(a*_(.4,1)),r:z(_(0,6),_(0,6),_(0,6)),w:z(_(-9,9),_(-9,9),_(-9,9)),s:_(.6,1.8)});const n=s.count;s.count=Math.min(s.instanceMatrix.count,n+t),this.job(r,(l,c)=>{o.forEach((h,u)=>{n+u>=s.instanceMatrix.count||(h.v.y-=9.8*c,h.p.addScaledVector(h.v,c),h.p.y<.05&&(h.p.y=.05,h.v.multiplyScalar(.4),h.v.y=Math.abs(h.v.y)*.5),h.r.addScaledVector(h.w,c),this.setInst(s,n+u,h.p,h.r,h.s*(l>.8?(1-l)/.2:1)))}),s.instanceMatrix.needsUpdate=!0},()=>{s.count=Math.max(0,s.count-t)})}converge(e,t,a=60,r=1.6,s=.5,o=16777215){return this.job(s,()=>{for(let n=0;n<a*.1;n++){const l=z(_(-1,1),_(-.6,1),_(-1,1)).normalize().multiplyScalar(r*_(.7,1));this.add.emit(e.clone().add(l),l.clone().multiplyScalar(-2.2),Math.random()<.3?o:t,_(.08,.18),.45,{drag:0,s1:.02})}})}impactCore(e,t,a=1,r=.5,s=!1){if(s){this.flash(e,t,1.5*a);const n=this.decal(de.ring,t,e,.3,.8);this.job(.55,l=>{n.scale.setScalar(.3+3.6*a*$e(l)),n.material.opacity=.8*(1-l)},()=>this.kill(n)),this.burst(e,t,22*a,4*a,.16,{g:3}),this.lightPulse(e,t,22*a,.5),this.shake=Math.max(this.shake,r),this.hit&&this.hit(e,t,a*.3);return}this.flash(e,t,2.2*a);const o=this.bill(e,1.5*a,t,16777215,1,.8,1.8);this.fadeKill(o,.45,.8,1.3),this.doubleShockwave(e,t,4.1*a),this.burst(e,t,50*a,5*a,.22,{col2:16777215,g:3}),this.lightPulse(e,t,55*a,.6),this.shake=Math.max(this.shake,r),this.hit&&this.hit(e,t,a*.7)}async windup(e,t,a="VUOTO",r=.14){Ut.windup(a);const s=new K(new Ze(1,1),new Oe({map:de.softGlow,color:t,transparent:!0,opacity:0,blending:Ne,depthWrite:!1}));s.position.copy(e),s.renderOrder=22,this.scene.add(s),this.lightPulse(e,t,38,r+.18,1),await this.job(r,o=>{s.scale.setScalar(.7+$e(o)*2.1),s.material.opacity=Math.sin(o*Math.PI)*.92,this.face(s);for(let n=0;n<4;n++){const l=_(0,6.28),c=_(.9,1.8)*(1-o*.55),h=e.clone().add(z(Math.cos(l)*c,_(-.4,.7),Math.sin(l)*c));this.add.emit(h,e.clone().sub(h).multiplyScalar(3.2),Math.random()<.35?16777215:t,_(.08,.17),.24,{drag:0,s1:.02})}},()=>this.kill(s))}puff(e,t,a,r=.6,s=1.9,o=.9,n=!1,l=.65){const c=new Oe({map:de.smoke,color:a,transparent:!0,opacity:0,depthWrite:!1,blending:n?Ne:Hi}),h=new K(new Ze(1,1),c);h.position.copy(e),h.scale.setScalar(r),h.renderOrder=n?21:14;const u=_(-2.2,2.2);this.scene.add(h),this.job(o,(d,f)=>{h.position.addScaledVector(t,f),t.multiplyScalar(1-f*1.1),h.scale.setScalar(r+(s-r)*$e(d)),c.opacity=(d<.15?d/.15:1-(d-.15)/.85)*l,this.face(h),h.rotation.z+=u*f},()=>this.kill(h))}doubleShockwave(e,t,a=3.8){const r=this.ground(e),s=this.decal(de.shockwave,16777215,r,.35,.95,_(0,6),!0);this.job(.42,o=>{s.scale.setScalar(.35+a*.72*$e(o)),s.material.opacity=.95*(1-o)},()=>this.kill(s)),this.later(.06,()=>{const o=this.decal(de.shockwave,t,r,.45,.92,_(0,6),!0);this.job(.62,n=>{o.scale.setScalar(.45+a*1.15*$e(n)),o.material.opacity=.92*(1-n)},()=>this.kill(o))})}persistentDecal(e,t,a,r=3,s=2.2,o=!0,n=.85){const l=this.ground(a),c=this.decal(e,t,l,r*.25,n,_(0,6),o);return this.job(s,h=>{const u=Math.min(1,h/.12);c.scale.setScalar(r*(.25+.75*$e(u))),c.material.opacity=h<.45?n:n*(1-(h-.45)/.55)},()=>this.kill(c)),c}aftermath(e,t,a,r=1.55){const s=this.ground(e),o=String(t||"").toUpperCase();this.job(r,n=>{const l=1-n;if(!(Math.random()>.65*l+.15))if(o==="FUOCO")this.add.emit(z(s.x+_(-1.1,1.1),_(.08,.4),s.z+_(-.9,.9)),z(_(-.4,.4),_(1,2.5),_(-.4,.4)),Math.random()<.45?16765024:16734750,_(.06,.15),_(.5,1),{drag:.7}),Math.random()<.28&&this.puff(z(s.x+_(-.7,.7),_(.15,.5),s.z+_(-.6,.6)),z(_(-.3,.3),_(.7,1.4),_(-.3,.3)),2498074,.45,1.5,1,!1,.48*l);else if(o==="ACQUA"||o==="GHIACCIO"||o==="FROST")this.norm.emit(z(s.x+_(-1.2,1.2),_(.05,.4),s.z+_(-1,1)),z(_(-.4,.4),_(.25,.75),_(-.4,.4)),10283263,_(.18,.36),_(.6,1.1),{drag:1.5}),this.add.emit(z(s.x+_(-1,1),_(.1,.9),s.z+_(-.9,.9)),z(_(-.3,.3),_(-.4,.3),_(-.3,.3)),15268863,_(.05,.12),_(.4,.8));else if(o==="ELETTRO")Math.random()<.55&&this.add.emit(z(s.x+_(-1.2,1.2),_(.05,.5),s.z+_(-1,1)),z(_(-1.6,1.6),_(.8,2.8),_(-1.6,1.6)),Math.random()<.5?16318328:5626111,_(.05,.13),_(.18,.4),{g:4});else if(o==="LUCE")this.add.emit(z(s.x+_(-1.1,1.1),_(.1,.8),s.z+_(-.9,.9)),z(_(-.2,.2),_(.6,1.5),_(-.2,.2)),Math.random()<.5?16774864:16765544,_(.06,.14),_(.6,1.1));else if(o==="VENTO"){const c=n*14+_(0,6.28),h=_(.5,1.5);this.norm.emit(z(s.x+Math.cos(c)*h,_(.1,.9),s.z+Math.sin(c)*h),z(-Math.sin(c)*2.2,_(.3,.9),Math.cos(c)*2.2),Math.random()<.5?9132587:6187834,_(.09,.16),_(.45,.85))}else o==="TERRA"||o==="BESTIA"?Math.random()<.35&&this.puff(z(s.x+_(-.9,.9),_(.1,.4),s.z+_(-.8,.8)),z(_(-.4,.4),_(.35,.9),_(-.4,.4)),6179382,.5,1.5,.95,!1,.42*l):(this.norm.emit(z(s.x+_(-1.1,1.1),_(.1,.6),s.z+_(-.9,.9)),z(_(-.3,.3),_(.5,1.3),_(-.3,.3)),1970216,_(.14,.28),_(.6,1.1),{drag:.9}),this.add.emit(z(s.x+_(-1,1),_(.1,.7),s.z+_(-.9,.9)),z(_(-.3,.3),_(.6,1.6),_(-.3,.3)),a,_(.05,.12),_(.5,.9)))})}firePlume(e,t,a,r=5.5){const s=new Ze(t,a,1,1);s.translate(0,a*.42,0);const o=new Bt({transparent:!0,depthWrite:!1,blending:Ne,side:mt,uniforms:{t:{value:_(0,12)},o:{value:0},spd:{value:r},seed:{value:_(0,50)}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`${gr}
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
        }`}),n=new K(s,o);return n.position.copy(e),n.renderOrder=25,n.userData.bill=!0,this.scene.add(n),n}slashRibbon(e,t,a,r,s,o,n){const l=new Pa(t*.52,t,28,1,-Math.PI*.62,Math.PI*1.24),c=new Bt({transparent:!0,depthWrite:!1,blending:Ne,side:mt,uniforms:{c1:{value:new Le(a)},c2:{value:new Le(r)},p:{value:0},o:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform vec3 c1; uniform vec3 c2; uniform float p; uniform float o; varying vec2 vUv;
        void main(){
          float r = length(vUv - vec2(0.5)) * 2.0;
          float ang = atan(vUv.y - 0.5, vUv.x - 0.5);
          float edge = smoothstep(0.48, 0.85, r) * (1.0 - smoothstep(0.88, 1.0, r));
          float sweep = smoothstep(p - 0.55, p, (ang + 2.0) / 4.0) * (1.0 - smoothstep(p, p + 0.25, (ang + 2.0) / 4.0));
          float a = edge * sweep * o;
          if (a < 0.01) discard;
          vec3 col = mix(c1, c2, smoothstep(0.72, 0.92, r));
          gl_FragColor = vec4(col * 1.8 * a, a);
        }`}),h=new K(l,c);return h.position.copy(e),h.rotation.set(s,o,n),h.renderOrder=25,this.scene.add(h),h}ground(e){return z(e.x,0,e.z)}async fx_rock_eruption(e){await this.windup(e.from,14721104,"TERRA",.14),Ut.attack("TERRA",(e.atk||1200)/1100),this.later(.32,()=>{this.persistentDecal(de.crack,14260808,e.to,3.4,2.25,!0,.85),this.persistentDecal(de.scorch,1708554,e.to,3.2,2.25,!1,.78),this.aftermath(e.to,"TERRA",14721104,1.55)});const t=this.ground(e.from),a=this.ground(e.to),r=a.clone().sub(t),s=r.length();r.normalize();const o=14721104,n=this.decal(de.crack,16747056,t,.5,1,_(0,6));this.lightPulse(t.clone().setY(.4),16744496,18,.5,1),this.smoke(t,4,5916210,1,1.1,.5),this.shake=.25,await this.job(.32,v=>{n.scale.setScalar(.5+2.2*$e(v));for(let m=0;m<4;m++)this.norm.emit(t.clone().add(z(_(-.8,.8),.05,_(-.8,.8))),z(_(-.3,.3),_(.5,1.5),_(-.3,.3)),9072720,_(.1,.2),.7,{g:2})});const l=8,c=this.spikes,h=[];c.count=0;for(let v=0;v<l;v++){const m=(v+1)/(l+1),p=t.clone().addScaledVector(r,s*m).add(z(_(-.25,.25),0,_(-.25,.25)));h.push({p,t:m,h:.45+m*.5,r:z(_(-.35,.35),_(0,6),_(-.35,.35))})}const u=[];await this.job(.42,v=>{c.count=h.length,h.forEach((m,p)=>{const y=Math.max(0,Math.min(1,(v-m.t*.8)/.25));y>0&&!m.done&&(m.done=1,this.debrisBurst(m.p,3,2.2,.8),u.push(this.decal(de.crack,9067056,m.p,.9,.8,_(0,6),!1)),this.shake=Math.max(this.shake,.18));const S=m.h*(y<1?$e(y)*1.15:1);this.setInst(c,p,m.p,m.r,{x:.8,y:Math.max(.001,S),z:.8})}),c.instanceMatrix.needsUpdate=!0});const d=[];for(let v=0;v<9;v++){const m=v/9*6.28,p=v===0?0:_(.35,.7);d.push({p:a.clone().add(z(Math.cos(m)*p,0,Math.sin(m)*p)),r:z(Math.sin(m)*.45*(v?1:0),_(0,6),-Math.cos(m)*.45*(v?1:0)),h:v?_(.9,1.4):1.9})}c.count=l+d.length;const f=this.decal(de.crack,16742944,a,3.4,1,_(0,6)),g=this.decal(de.scorch,1707784,a,3,.85,0,!1);this.impactCore(e.to,o,1.1,.85),this.debrisBurst(e.to.clone().setY(.3),40,5,1.5),this.smoke(a,7,6179382,1.6,1.8,.7);for(let v=0;v<40;v++)this.add.emit(a.clone().add(z(_(-.6,.6),_(0,1),_(-.6,.6))),z(_(-2,2),_(2,5),_(-2,2)),Math.random()<.5?16752704:16769184,_(.05,.1),_(.5,1),{g:6,drag:.5});await this.job(.16,v=>{d.forEach((m,p)=>this.setInst(c,l+p,m.p,m.r,{x:1.05,y:m.h*$e(v),z:1.05})),c.instanceMatrix.needsUpdate=!0}),this.job(1.5,v=>{const m=v<.55?1:1-$e((v-.55)/.45);h.forEach((p,y)=>this.setInst(c,y,p.p.clone().setY(-(1-m)*.6),p.r,{x:.8,y:Math.max(.001,p.h*m),z:.8})),d.forEach((p,y)=>this.setInst(c,l+y,p.p.clone().setY(-(1-m)*.9),p.r,{x:1.05,y:Math.max(.001,p.h*m),z:1.05})),c.instanceMatrix.needsUpdate=!0,f.material.color.setRGB(1-v*.6,.48*(1-v),.12*(1-v)),n.material.opacity=1-v,f.material.opacity=1-v*v,u.forEach(p=>p.material.opacity=.8*(1-v))},()=>{c.count=0,[n,f,g,...u].forEach(v=>this.kill(v))}),this.later(1.2,()=>this.fadeKill(g,.8,.85))}async fx_tidal_wave(e){await this.windup(e.from,4172031,"ACQUA",.14),Ut.attack("ACQUA",(e.atk||1200)/1100),this.later(.32,()=>{this.persistentDecal(de.frost,6080767,e.to,3.4,2.2,!0,.72),this.aftermath(e.to,"ACQUA",4172031,1.5)});const t=this.ground(e.from),a=this.ground(e.to),r=a.clone().sub(t).normalize(),s=z(r.z,0,-r.x),o=4172031;await this.job(.35,(v,m)=>{for(let p=0;p<10;p++){const y=v*18+p*.63,S=1.1-v*.5;this.add.emit(t.clone().add(z(Math.cos(y)*S,v*2+_(0,.4),Math.sin(y)*S)),z(0,1.2,0),p%3?o:14677759,_(.08,.16),.5,{drag:1})}});const n=new Ze(2.8,1.8,40,20),l=n.attributes.position;for(let v=0;v<l.count;v++){const m=l.getY(v)/1.8+.5;l.setZ(v,Math.sin(m*Math.PI*.9)*.9*m-m*m*.4),l.setY(v,(m-.5)*1.8+.9)}n.computeVertexNormals();const c=new Bt({uniforms:{t:{value:0},o:{value:0},c:{value:new Le(o)}},transparent:!0,depthWrite:!1,side:mt,vertexShader:"varying vec2 vUv; uniform float t; void main(){ vUv=uv; vec3 p=position; p.z+=sin(uv.x*9.+t*6.)*.08*uv.y; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }",fragmentShader:`uniform float t,o; uniform vec3 c; varying vec2 vUv; ${gr}
        void main(){ float n=fbm(vec2(vUv.x*5.,vUv.y*3.-t*2.)); float foam=smoothstep(.62,.9,n+vUv.y*.45); float edge=smoothstep(0.,.12,vUv.x)*smoothstep(1.,.88,vUv.x);
          float a=(.55+.45*n)*edge*smoothstep(1.02,.7,vUv.y+ (n-.5)*.3)*o; vec3 col=mix(c*.55,c*1.2,vUv.y)+vec3(foam)*1.1; gl_FragColor=vec4(col,a); }`}),h=new K(n,c);h.renderOrder=23,this.scene.add(h),h.lookAt(h.position.clone().sub(r));const u=t.clone().addScaledVector(r,.3),d=t.distanceTo(a);await this.job(.5,(v,m)=>{const p=$s(Math.min(1,v*1.15));h.position.copy(u).addScaledVector(r,(d-.2)*p),h.scale.set(.7+.6*v,.6+.9*v,1),c.uniforms.o.value=Math.min(1,v*3),c.uniforms.t.value+=m;for(let y=0;y<6;y++)this.add.emit(h.position.clone().addScaledVector(s,_(-1.3,1.3)).add(z(0,_(1.2,2.4)*h.scale.y*.9,0)),r.clone().multiplyScalar(_(1,3)).add(z(0,_(0,1.5),0)),15268863,_(.05,.12),.6,{g:4})}),this.impactCore(e.to,o,1.1,.7);for(let v=0;v<90;v++){const m=z(_(-1.6,1.6),_(2.5,6.5),_(-1.6,1.6));this.norm.emit(e.to.clone().add(z(_(-.3,.3),-.3,_(-.3,.3))),m,Math.random()<.4?16777215:8177919,_(.06,.14),_(.8,1.3),{g:9,drag:.3})}const f=this.bill(e.to.clone().add(z(0,.6,0)),2.6,12577023,2783952,1,1,2.4);f.scale.y=3.4,this.job(.7,(v,m)=>{f.material.uniforms.o.value=1-v,f.material.uniforms.t.value+=m*2,f.scale.set(2.6*(1+v*.5),3.4*(1+v),1),this.face(f)},()=>this.kill(f));for(let v=0;v<3;v++)this.later(v*.15,()=>{const m=this.decal(de.ring,10476799,a,.3,.9);this.job(.9,p=>{m.scale.setScalar(.3+4*$e(p)),m.material.opacity=.9*(1-p)},()=>this.kill(m))});const g=this.decal(de.scorch,866918,a,3.2,.8,0,!1);this.later(.9,()=>this.fadeKill(g,1,.8)),this.job(.45,(v,m)=>{c.uniforms.o.value=1-v,c.uniforms.t.value+=m,h.scale.y*=.97,h.position.addScaledVector(r,m*1.2)},()=>this.kill(h)),this.later(.15,()=>this.smoke(a,4,10139856,1.4,1.4,.5)),await this.wait(.1)}tendril(e,t,a,r=.07){const s=e.clone().lerp(t,.5).add(z(_(-1,1),_(1,2),_(-1,1))),o=new ks([e,e.clone().lerp(s,.5).add(z(_(-.4,.4),.3,_(-.4,.4))),s,t]),n=new ha(o,40,r,6,!1);n.attributes.position;const l=new Bt({uniforms:{k:{value:0},c:{value:new Le(a)},t:{value:0},o:{value:1}},transparent:!0,depthWrite:!1,blending:Ne,vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float k,t,o; uniform vec3 c; varying vec2 vUv; ${gr} void main(){ if(vUv.x>k) discard; float n=fbm(vec2(vUv.x*12.-t*3.,vUv.y*3.)); float tip=smoothstep(k-.08,k,vUv.x);
        vec3 col=c*(.5+n*1.4)+vec3(.9,.7,1.)*tip*1.5; gl_FragColor=vec4(col*o*(.6+.4*sin(vUv.y*6.28*2.)),1.); }`}),c=new K(n,l);return c.renderOrder=23,this.scene.add(c),c}async fx_shadow_tendrils(e){await this.windup(e.from,10178047,"BUIO",.14),Ut.attack("BUIO",(e.atk||1200)/1100),this.later(.34,()=>{this.persistentDecal(de.voidDecal,9976063,e.to,3.8,2.4,!0,.9),this.aftermath(e.to,"BUIO",10178047,1.7)});const t=this.ground(e.from),a=this.ground(e.to),r=e.variant==="eclipse"?12593256:10178047,s=this.decal(de.voidDecal,2492482,t,.2,.95,_(0,6),!1),o=this.decal(de.ring,r,t,.3,.95);this.converge(e.from,8005848,55,1.7,.32,16728200),await this.job(.32,f=>{s.scale.setScalar(.2+2.6*$e(f)),s.rotation.z+=.06,o.scale.setScalar(.3+2.4*$e(f)),o.material.opacity=1-f*.4;for(let g=0;g<4;g++)this.norm.emit(t.clone().add(z(_(-1,1),_(0,.5),_(-1,1))),z(_(-.4,.4),_(.4,1.4),_(-.4,.4)),1049630,_(.28,.55),.85)});const n=[];for(let f=0;f<7;f++){const g=f%3===0?16724080:f%2?10178047:2754634,v=this.tendril(e.from.clone().add(z(_(-.5,.5),_(-.35,.45),_(-.3,.3))),e.to.clone().add(z(_(-.5,.5),_(-.4,.5),_(-.3,.3))),g,_(.055,.105));n.push({m:v,d:f*.038})}const l=new K(new zi(.62,20,16),new Oe({color:393486}));l.position.copy(e.to),l.scale.setScalar(.01),l.renderOrder=23,this.scene.add(l);const c=new K(new Wn(.95,.065,10,36),new Oe({color:r,transparent:!0,opacity:0,blending:Ne,depthWrite:!1}));c.position.copy(e.to),c.rotation.x=Math.PI*.42,c.renderOrder=24,this.scene.add(c),await this.job(.48,(f,g)=>{n.forEach(m=>{const p=Math.max(0,Math.min(1,(f-m.d)/.55));m.m.material.uniforms.p.value=$e(p)});const v=Math.max(0,(f-.35)/.65);l.scale.setScalar(.01+$e(v)*1.15),c.scale.setScalar(1.8-$e(v)*.95),c.material.opacity=v*.95,c.rotation.z+=g*5;for(let m=0;m<4;m++){const p=_(0,6.28),y=_(.8,2);this.add.emit(e.to.clone().add(z(Math.cos(p)*y,_(-.4,.9),Math.sin(p)*y)),z(-Math.cos(p)*2.2,_(.3,1.1),-Math.sin(p)*2.2),Math.random()<.35?16730248:12087551,_(.07,.14),.55)}});const h=this.decal(de.voidDecal,1442600,a,3.6,.95,_(0,6),!1),u=this.decal(de.crack,14170367,a,3.4,1,_(0,6)),d=this.bill(e.to,2.9,13648127,1180452,1,.95,2.2);this.impactCore(e.to,r,1.25,.68),this.smoke(a,7,1180704,1.5,1.7,.75);for(let f=0;f<80;f++){const g=_(0,6.28),v=_(1.5,5.2);this.add.emit(e.to.clone().add(z(_(-.3,.3),_(-.3,.4),_(-.3,.3))),z(Math.cos(g)*v,_(.6,3.2),Math.sin(g)*v),f%3===0?16728200:12085503,_(.07,.15),_(.55,1.1),{drag:1.6})}this.job(1.15,(f,g)=>{l.scale.setScalar(Math.max(.001,(1-f*1.4)*1.15)),c.scale.setScalar(.85+$e(f)*3.2),c.material.opacity=(1-f)*.9,c.rotation.z+=g*7,d.material.uniforms.o.value=(1-f)*.95,d.material.uniforms.t.value+=g*2.4,d.scale.setScalar(2.9+f*1.4),this.face(d),n.forEach(v=>v.m.material.uniforms.o.value=Math.max(0,1-f*1.6)),s.material.opacity=.95*(1-f),h.material.opacity=.95*(1-f),o.material.opacity=(1-f)*.6,u.material.opacity=1-f},()=>{n.forEach(f=>this.kill(f.m)),[l,c,d,s,h,o,u].forEach(f=>this.kill(f))}),await this.wait(.14)}async fx_feral_claws(e){await this.windup(e.from,7328330,"BESTIA",.14),Ut.attack("BESTIA",(e.atk||1200)/1100),this.later(.28,()=>{this.persistentDecal(de.crack,7328330,e.to,3,2.1,!0,.78),this.aftermath(e.to,"BESTIA",7328330,1.5)});const t=8257354,a=e.from,r=this.ground(e.to),s=this.bill(a.clone().add(z(0,-.1,0)),2.6,4173344,14221200,1,0,2.5);s.scale.y=3.4,await this.job(.34,(c,h)=>{s.material.uniforms.o.value=c*.8,s.material.uniforms.t.value+=h*3,this.face(s);for(let u=0;u<5;u++)this.add.emit(a.clone().add(z(_(-.6,.6),_(-.8,.6),_(-.3,.3))),z(0,_(1.5,3),0),t,_(.06,.14),.5,{drag:.5})}),this.fadeKill(s,.5,.8);const o=[-.6,.05,.7];for(let c=0;c<3;c++)this.later(c*.07,()=>{const h=new Oe({map:de.slash,color:c===1?16777215:t,transparent:!0,blending:Ne,depthWrite:!1,side:mt}),u=new K(new Ze(3.4,.85),h);u.position.copy(e.to).add(z(0,.1,0)),u.renderOrder=25,this.face(u),u.rotateZ(o[c]+Math.PI*.1),this.scene.add(u),this.shake=Math.max(this.shake,.45+c*.1),this.lightPulse(e.to,t,30,.25,c%2);for(let d=0;d<24;d++){const f=z(_(-1,1),_(-.3,1),_(-1,1)).multiplyScalar(4);this.add.emit(e.to.clone(),f,d%2?16777215:t,_(.05,.1),_(.3,.6),{g:5,drag:1})}this.job(.35,d=>{h.opacity=1-d*d,u.scale.set(.4+.9*$e(Math.min(1,d*3)),1-d*.6,1)},()=>this.kill(u))});await this.wait(.2),this.impactCore(e.to,t,.9,.8);const n=this.decal(de.claws,2759178,r,2.4,.9,_(-.4,.4),!1),l=this.decal(de.claws,t,r,2.4,.8,n.rotation.z);this.job(1.2,c=>{l.material.opacity=.8*(1-c)},()=>this.kill(l)),this.later(1,()=>this.fadeKill(n,.9,.9));for(let c=0;c<26;c++)this.norm.emit(e.to.clone().add(z(_(-.4,.4),_(-.2,.4),_(-.3,.3))),z(_(-2,2),_(.5,3),_(-2,2)),Math.random()<.5?3828256:10157920,_(.05,.1),_(.8,1.3),{g:4,drag:.8});await this.wait(.08)}async shardVolley(e,t,a,r,s=.32){const o=this.shards,n=o.count;o.count=Math.min(96,n+a);const l=[];for(let f=0;f<a;f++)l.push({s:e.clone().add(z(_(-.6,.6),_(-.3,.7),_(-.4,.4))),e:t.clone().add(z(_(-.35,.35),_(-.4,.4),_(-.25,.25))),d:_(0,.35),sc:_(.8,1.6)});const c=new Xi,h=z(0,1,0),u=new nt,d=new L;return await this.job(s+.35,f=>{const g=f*(s+.35);l.forEach((v,m)=>{const p=Math.max(0,Math.min(1,(g-v.d)/s)),y=v.s.clone().lerp(v.e,$s(p)*.6+p*.4).add(z(0,Math.sin(p*Math.PI)*.3,0));c.setFromUnitVectors(h,v.e.clone().sub(v.s).normalize()),d.setScalar(p>0?v.sc:.001),u.compose(y,c,d),o.setMatrixAt(n+m,u),p>0&&p<1&&this.add.emit(y,z(0,0,0),r,.12,.25,{s1:.01})}),o.instanceMatrix.needsUpdate=!0}),()=>{o.count=n}}async fx_frost_shards(e){await this.windup(e.from,8448255,"GHIACCIO",.13),Ut.attack("GHIACCIO",(e.atk||1200)/1100);const t=this.ground(e.from),a=this.ground(e.to),r=a.clone().sub(t),s=r.length();r.normalize();const o=this.bill(e.from,2.4,15269119,2787544,1,0,2.2),n=this.decal(de.frost,11072767,t,.35,.85,_(0,6));this.smoke(t,5,13167871,1.35,1.1,.32),await this.job(.26,(T,R)=>{this._iceMat&&(this._iceMat.uniforms.uTime.value+=R),o.material.uniforms.o.value=T*.75,o.material.uniforms.t.value+=R*2,this.face(o),n.scale.setScalar(.35+$e(T)*2);for(let I=0;I<4;I++)this.snow.emit(e.from.clone().add(z(_(-1,1),_(-.5,.9),_(-.6,.6))),z(_(-.4,.4),_(.1,.6),_(-.4,.4)),I%2?16777215:9496831,_(.16,.3),.75,{drag:1.4});Math.random()<.6&&this.stars.emit(e.from.clone().add(z(_(-.8,.8),_(-.3,.8),_(-.5,.5))),z(0,.3,0),15268863,_(.18,.32),.45)}),this.fadeKill(o,.4,.75),this.fadeKill(n,.4,.85);const l=this.shards,c=l.count,h=6,u=[];for(let T=0;T<h;T++){const R=(T+1)/(h+1),I=t.clone().addScaledVector(r,s*R).add(z(_(-.28,.28),0,_(-.28,.28)));u.push({p:I,t:R,s:_(.55,.95),r:z(_(-.25,.25),_(0,6),_(-.25,.25))})}l.count=Math.min(96,c+h),this.job(.34,(T,R)=>{this._iceMat&&(this._iceMat.uniforms.uTime.value+=R),u.forEach((E,w)=>{if(c+w>=96)return;const D=Math.max(0,Math.min(1,(T-E.t*.62)/.32));this.setInst(l,c+w,E.p,E.r,{x:E.s*.75,y:Math.max(.001,E.s*1.15*$e(D)),z:E.s*.75})}),l.instanceMatrix.needsUpdate=!0;const I=e.from.clone().lerp(e.to,$e(T));this.norm.emit(I.clone().add(z(_(-.4,.4),_(-.2,.4),_(-.3,.3))),z(_(-.4,.4),_(.1,.5),_(-.4,.4)),14218495,_(.55,1.05),.85,{s1:1.4,drag:1.5}),this.snow.emit(I.clone().add(z(_(-.5,.5),_(-.3,.5),_(-.4,.4))),r.clone().multiplyScalar(1.8).add(z(_(-.6,.6),_(-.2,.5),_(-.6,.6))),14219519,_(.16,.28),.65)});const d=24,f=Math.min(96-d,c+h);l.count=Math.min(96,f+d);const g=[];for(let T=0;T<d;T++)g.push({s:e.from.clone().add(z(_(-.7,.7),_(-.3,.8),_(-.4,.4))),e:e.to.clone().add(z(_(-.45,.45),_(-.4,.5),_(-.3,.3))),d:_(0,.22),sc:_(.85,1.48)});const v=new Xi,m=z(0,1,0),p=new nt,y=new L;await this.job(.56,(T,R)=>{this._iceMat&&(this._iceMat.uniforms.uTime.value+=R);const I=T*.56;g.forEach((E,w)=>{if(f+w>=96)return;const D=Math.max(0,Math.min(1,(I-E.d)/.28)),W=E.s.clone().lerp(E.e,$s(D)*.6+D*.4).add(z(0,Math.sin(D*Math.PI)*.25,0));v.setFromUnitVectors(m,E.e.clone().sub(E.s).normalize()),y.setScalar(D>0&&D<1?E.sc:.001),p.compose(W,v,y),l.setMatrixAt(f+w,p),D>.05&&D<.95&&Math.random()<.45&&this.stars.emit(W,z(_(-.2,.2),_(-.1,.2),_(-.2,.2)),15268863,_(.12,.24),.32)}),l.instanceMatrix.needsUpdate=!0}),this.impactCore(e.to,4769023,.78,.58,!0),this.lightPulse(e.to,6347007,42,.6,0),this.persistentDecal(de.frost,12121343,e.to,3.8,2.5,!0,.92),this.persistentDecal(de.crack,7396607,e.to,3.4,2.2,!0,.85),this.aftermath(e.to,"GHIACCIO",7396607,1.7);const S=[];for(let T=0;T<16;T++){const R=T/16*6.28+_(-.1,.1),I=T<4?_(.22,.42):_(.5,1.05);S.push({p:a.clone().add(z(Math.cos(R)*I,0,Math.sin(R)*I)),r:z(Math.sin(R)*.42,R,-Math.cos(R)*.42),s:T<4?_(1.35,1.85):_(.95,1.45)})}const M=Math.min(96-S.length,c+h);l.count=Math.min(96,M+S.length);const U=this.bill(e.to.clone().setY(.85),2.5,4770047,1067152,1,.34,2.1);this.smoke(a,7,13955839,1.65,1.6,.35);for(let T=0;T<55;T++){const R=_(0,6.28),I=_(.9,4.2);this.snow.emit(e.to.clone().add(z(_(-.6,.6),_(-.4,.8),_(-.5,.5))),z(Math.cos(R)*I,_(.4,2.6),Math.sin(R)*I),T%3===0?16777215:8447743,_(.24,.46),_(.85,1.45),{g:.8,drag:1.4})}for(let T=0;T<36;T++){const R=_(0,6.28),I=_(1.5,5.2);this.stars.emit(e.to.clone().add(z(_(-.4,.4),_(-.3,.6),_(-.4,.4))),z(Math.cos(R)*I,_(.8,3.4),Math.sin(R)*I),16777215,_(.18,.36),_(.45,.95),{g:2.2,drag:1.2})}await this.job(.32,(T,R)=>{this._iceMat&&(this._iceMat.uniforms.uTime.value+=R),S.forEach((I,E)=>{M+E<96&&this.setInst(l,M+E,I.p,I.r,{x:I.s*.8,y:I.s*1.25*$e(T),z:I.s*.8})}),l.instanceMatrix.needsUpdate=!0,U.material.uniforms.t.value+=R*1.8,this.face(U)}),this.later(.65,()=>{l.count=c,this.debrisBurst(e.to.clone().setY(.5),24,4.8,1.2,this.shards),this.shake=Math.max(this.shake,.28);for(let T=0;T<40;T++){const R=_(0,6.28),I=_(1.2,4.6);this.stars.emit(e.to.clone().add(z(_(-.6,.6),_(-.5,.7),_(-.4,.4))),z(Math.cos(R)*I,_(.6,3.2),Math.sin(R)*I),T%2?16777215:8448255,_(.14,.28),_(.5,.9),{g:4.5,drag:.8})}}),this.job(1.4,(T,R)=>{this._iceMat&&(this._iceMat.uniforms.uTime.value+=R),U.material.uniforms.o.value=.82*(1-T),U.material.uniforms.t.value+=R*1.2,this.face(U)},()=>this.kill(U)),await this.wait(.08)}async fx_dardo(e){await this.windup(e.from,e.color||10186239,e.variant==="frost"?"GHIACCIO":e.variant==="dawn"?"LUCE":"BUIO",.14),Ut.attack(e.variant==="frost"?"GHIACCIO":e.variant==="dawn"?"LUCE":"BUIO",(e.atk||1200)/1100),this.later(.28,()=>this.aftermath(e.to,e.variant==="frost"?"GHIACCIO":e.variant==="dawn"?"LUCE":"BUIO",e.color||10186239,1.45));const t=e.color,a=e.variant==="dawn",r=e.variant==="frost",s=e.to.clone().sub(e.from).normalize(),o=new K(new Ze(1,1),new Oe({map:de.runes,color:t,transparent:!0,blending:Ne,depthWrite:!1,side:mt}));if(o.position.copy(e.from).addScaledVector(s,.55),o.lookAt(o.position.clone().add(s)),o.renderOrder=24,this.scene.add(o),this.lightPulse(e.from,t,20,.7,1),await Promise.all([this.converge(o.position,t,70,1.4,.45),this.job(.45,(u,d)=>{o.scale.setScalar(1.6*$e(u)),o.rotateZ(d*3)})]),a)return this.kill(o),this.fx_alba(e);const n=this.bill(e.from,r?.9:1.1,t,16777215,1,1.3,1.5);let l=null;if(r){const u=this.shards;l=u.count,u.count=l+1}const c=new Xi().setFromUnitVectors(z(0,1,0),s),h=new nt;await this.job(.24,(u,d)=>{const f=e.from.clone().lerp(e.to,$s(u)*.5+u*.5);n.position.copy(f),this.face(n),n.material.uniforms.t.value+=d*4,l!=null&&(h.compose(f,c,z(3,3.4,3)),this.shards.setMatrixAt(l,h),this.shards.instanceMatrix.needsUpdate=!0);for(let g=0;g<14;g++)this.add.emit(f.clone().addScaledVector(s,-_(0,.4)).add(z(_(-.06,.06),_(-.06,.06),_(-.06,.06))),s.clone().multiplyScalar(-_(.3,1)),g%3?t:16777215,_(.1,.22),_(.2,.45),{drag:2,s1:.01});o.material.opacity=1-u*.5}),this.kill(n),l!=null&&(this.shards.count=l),this.fadeKill(o,.3),this.impactCore(e.to,t,1.1,.6);for(let u=0;u<40;u++)this.add.emit(e.to.clone(),s.clone().multiplyScalar(_(2,6)).add(z(_(-1.5,1.5),_(-1,1.5),_(-1.5,1.5))),u%2?t:16777215,_(.05,.11),_(.3,.6),{drag:1.5});if(r){const u=this.decal(de.frost,12579071,this.ground(e.to),2.6,1);this.job(1.3,d=>u.material.opacity=1-d,()=>this.kill(u)),this.debrisBurst(e.to,0,0,0),this.shardVolley(e.to.clone().add(z(0,.3,0)),e.to.clone().addScaledVector(s,1.2).add(z(0,-.6,0)),8,t,.2).then(d=>d())}await this.wait(.08)}shaft(e,t,a,r,s,o){const n=new di(a,r,1,10,1,!0),l=new Bt({uniforms:{t:{value:_(0,9)},o:{value:0},c1:{value:new Le(s)},c2:{value:new Le(o)}},transparent:!0,depthWrite:!1,blending:Ne,side:mt,vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float t,o; uniform vec3 c1,c2; varying vec2 vUv; ${gr} void main(){ float n=fbm(vec2(vUv.x*6.,vUv.y*2.5-t*1.6)); float e=pow(abs(sin(vUv.x*6.2832)),.6); float f=smoothstep(0.,.25,vUv.y)*.9+.1;
        gl_FragColor=vec4(mix(c1,c2,n)*(.3+n*.9)*e*f*o,1.); }`}),c=new K(n,l);return c.renderOrder=23,this.scene.add(c),this.placeShaft(c,e,t),c}placeShaft(e,t,a){const r=t.clone().add(a).multiplyScalar(.5);e.position.copy(r),e.scale.set(1,t.distanceTo(a),1),e.quaternion.setFromUnitVectors(z(0,1,0),t.clone().sub(a).normalize())}async fx_alba(e){await this.windup(e.from,16770720,"LUCE",.14),Ut.attack("LUCE",(e.atk||1200)/1100),this.later(.3,()=>{this.persistentDecal(de.runes,16769168,e.to,3.6,2.2,!0,.82),this.aftermath(e.to,"LUCE",16770720,1.6)});const t=16761402,a=16747040,r=16773304,s=this.ground(e.to),o=s.clone().add(z(-.5,7,-.6)),n=this.decal(de.runes,t,s,.3,0),l=this.decal(de.ring,a,s,.3,0),c=[];for(let p=0;p<7;p++){const y=p/7*6.283,S=s.clone().add(z(Math.cos(y)*1.5,0,Math.sin(y)*1.1)),M=this.shaft(o.clone().add(z(_(-.5,.5),0,_(-.5,.5))),S,.06,.3+_(0,.15),a,r);c.push({sh:M,a:y})}const h=this.bill(o.clone().add(z(0,-.3,0)),.1,t,a,1,0,2);this.lightPulse(s.clone().setY(2.5),t,14,1.4,1),await this.job(.55,(p,y)=>{const S=$e(p);n.scale.setScalar(.3+3.6*S),n.rotation.z+=y*1.6,n.material.opacity=S*.9,l.scale.setScalar(.3+4.2*S),l.material.opacity=S*.5,c.forEach(M=>{M.sh.material.uniforms.o.value=S*.6,M.sh.material.uniforms.t.value+=y}),h.scale.setScalar(2.2*S),h.material.uniforms.o.value=S*.8,this.face(h);for(let M=0;M<3;M++)this.add.emit(s.clone().add(z(_(-1.6,1.6),.05,_(-1.2,1.2))),z(_(-.1,.1),_(.6,1.6),_(-.1,.1)),Math.random()<.4?r:t,_(.05,.1),1.1,{drag:.4})});const u=this.shaft(o,o.clone().lerp(s,.02),.1,.3,a,r);u.material.uniforms.o.value=1,this.shake=.2,await this.job(.16,(p,y)=>{const S=o.clone().lerp(s,$s(p));this.placeShaft(u,o,S),u.material.uniforms.t.value+=y*3,c.forEach(M=>M.sh.material.uniforms.o.value=.6+p*.5);for(let M=0;M<8;M++)this.add.emit(S.clone().add(z(_(-.15,.15),_(0,1.2),_(-.15,.15))),z(0,_(-1,1),0),M%2?t:r,_(.08,.16),.35,{drag:2})}),this.impactCore(e.to,t,.95,.8),this.lightPulse(e.to,16765024,48,.8,1);const d=this.decal(de.star,t,s,.5,1),f=this.decal(de.scorch,16752688,s,2.6,.95),g=this.decal(de.crack,16765040,s,2.8,.9,_(0,6)),v=[0,1,2].map(()=>this.decal(de.ring,a,s,.3,.9)),m=[];for(const p of[1,-1]){const y=new Ze(1,.5).translate(.5,.12,0),S=new Oe({map:de.wing,color:r,transparent:!0,opacity:0,blending:Ne,depthWrite:!1,side:mt}),M=new K(y,S);M.position.copy(e.to).add(z(0,.15,0)),M.renderOrder=26,this.scene.add(M),m.push({w:M,sgn:p})}for(let p=0;p<46;p++)this.norm.emit(e.to.clone().add(z(_(-.4,.4),_(-.2,.6),_(-.4,.4))),z(_(-2.5,2.5),_(.8,3.6),_(-2.5,2.5)),Math.random()<.5?16771488:16756784,_(.07,.13),_(1,1.7),{g:1.2,drag:1.1});this.smoke(s,4,6965784,1.3,1.6,.6),this.job(.75,(p,y)=>{const S=$e(p);d.scale.setScalar(.5+6*S),d.rotation.z+=y*.8,d.material.opacity=(1-p)*.9,v.forEach((M,U)=>{const T=Math.max(0,p*1.3-U*.15);M.scale.setScalar(.3+(3+U*1.4)*$e(Math.min(1,T))),M.material.opacity=.9*Math.max(0,1-T)}),m.forEach(({w:M,sgn:U})=>{this.face(M),M.scale.set(U*(.6+2.8*S),.6+2.8*S,1),M.material.opacity=(p<.15?p/.15:1-(p-.15)/.85)*.85});for(let M=0;M<3;M++)this.add.emit(e.to.clone().add(z(_(-.6,.6),_(-.5,1),_(-.4,.4))),z(_(-.6,.6),_(1,3),_(-.3,.3)),t,_(.05,.1),.8,{drag:.6})},()=>{[d,...v].forEach(p=>this.kill(p)),m.forEach(({w:p})=>this.kill(p))}),this.job(1.5,(p,y)=>{const S=1-$e(p);u.material.uniforms.o.value=1*S*S,u.scale.x=u.scale.z=1+p*2,c.forEach(M=>{M.sh.material.uniforms.o.value=1.1*S,M.sh.material.uniforms.t.value+=y}),n.material.opacity=.9*S,n.rotation.z+=y,l.material.opacity=.5*S,h.material.uniforms.o.value=.8*S,this.face(h),f.material.color.setRGB(1-p*.75,.63-p*.5,.19-p*.15),f.material.opacity=.95*(1-p*p),g.material.opacity=.9*S,Math.random()<.7&&this.add.emit(s.clone().add(z(_(-1.2,1.2),.05,_(-1,1))),z(_(-.2,.2),_(.5,1.3),_(-.2,.2)),Math.random()<.5?a:t,_(.04,.08),1.2,{drag:.3})},()=>{[n,l,f,g].forEach(p=>this.kill(p)),this.kill(u),c.forEach(p=>this.kill(p.sh)),this.kill(h)}),await this.wait(.3)}async fx_onda(e){await this.windup(e.from,e.color||10178047,"BUIO",.14),Ut.attack("BUIO",(e.atk||1300)/1100),this.later(.3,()=>{this.persistentDecal(de.voidDecal,e.color||10178047,e.to,3.8,2.2,!0,.85),this.aftermath(e.to,"BUIO",e.color||10178047,1.55)});const t=e.color,a=e.targets||[e.to],r=a.reduce((u,d)=>u.add(d),z(0,0,0)).multiplyScalar(1/a.length),s=e.from.clone().lerp(r,.35).add(z(0,2.4,0)),o=new K(new zi(.45,24,16),new Oe({color:0}));o.position.copy(s),o.renderOrder=22,this.scene.add(o);const n=this.bill(s,.1,t,9064672,1,.65,2.5);this.lightPulse(s,t,14,1.2,1),await this.job(.5,(u,d)=>{o.scale.setScalar($e(u)),n.scale.setScalar(1.8*$e(u)),n.material.uniforms.t.value+=d*2,n.position.copy(s).addScaledVector(this.camera.position.clone().sub(s).normalize(),-.05),this.face(n);for(let f=0;f<6;f++){const g=_(0,6.28);this.add.emit(s.clone().add(z(Math.cos(g)*.5,Math.sin(g)*.5,0)),z(Math.cos(g),Math.sin(g),0).multiplyScalar(_(.5,1.5)),t,_(.06,.14),.6,{drag:1})}});const l=new K(new Pa(.1,1,64,1,0,Math.PI*1.15),new Bt({uniforms:{t:{value:0},o:{value:1},c:{value:new Le(t)}},transparent:!0,depthWrite:!1,blending:Ne,side:mt,vertexShader:"varying vec2 vUv; varying vec3 vP; void main(){ vUv=uv; vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float t,o; uniform vec3 c; varying vec3 vP; ${gr} void main(){ float r=length(vP.xy); float band=smoothstep(.55,.92,r)*smoothstep(1.,.93,r); float n=fbm(vec2(atan(vP.y,vP.x)*4.-t*5.,r*6.));
        gl_FragColor=vec4((c*(.35+n*.95)+vec3(.8,.6,1.)*pow(band,4.)*.18)*band*o*.8,1.); }`}));l.rotation.x=-Math.PI/2,l.position.copy(this.ground(s)).setY(.5),l.rotation.z=Math.atan2(r.x-s.x,-(r.z-s.z))-Math.PI*.075-Math.PI/2,l.renderOrder=24,this.scene.add(l);const c=this.ground(s).distanceTo(this.ground(r))+1.2,h=new Set;await this.job(.42,(u,d)=>{const f=.3+c*$e(u);l.scale.set(f,f,1),l.material.uniforms.t.value+=d,l.position.y=.4+.4*Math.sin(u*3.14),a.forEach((g,v)=>{!h.has(v)&&this.ground(g).distanceTo(l.position.clone().setY(0))<f&&(h.add(v),this.impactCore(g,t,v?.8:1,.45,!0),this.smoke(this.ground(g),3,656400,1.3,1.4,.7))})}),a.forEach((u,d)=>{h.has(d)||this.impactCore(u,t,.9,.45,!0)}),this.fadeKill(l,.4),this.job(.6,u=>{o.scale.setScalar(1-u),n.material.uniforms.o.value=.65*(1-u)},()=>{this.kill(o),this.kill(n)}),await this.wait(.1)}async fx_velo(e){await this.windup(e.from,e.color||8448096,"BESTIA",.14),Ut.attack("BESTIA",(e.atk||1100)/1100),this.later(.28,()=>this.aftermath(e.to,"BESTIA",e.color||8448096,1.5));const t=e.color,a=this.ground(e.to),r=[];for(let n=0;n<5;n++){const l=n/5*6.28;r.push(a.clone().add(z(Math.cos(l)*1.2,.1,Math.sin(l)*.9)))}this.converge(e.from,t,40,1.1,.35),await this.job(.35,n=>{r.forEach(l=>{for(let c=0;c<2;c++)this.add.emit(l.clone().add(z(0,n*.4,0)),z(_(-.2,.2),_(.2,.6),_(-.2,.2)),t,_(.08,.16),.4)})}),this.shake=.3,this.lightPulse(a.clone().setY(1.2),10157888,30,1.4,1);const s=[];for(let n=0;n<9;n++){const l=this.bill(e.to.clone().add(z(_(-.7,.7),_(-.6,.7),_(-.4,.4))),_(1.4,2.2),9109296,1722888,n%3?1:0,0,2.6);s.push({b:l,s:l.scale.x,v:z(_(-.2,.2),_(.05,.25),_(-.1,.1))})}const o=this.decal(de.scorch,2775568,a,3.2,0,0,!1);this.impactCore(e.to,t,.8,.35),this.job(1.9,(n,l)=>{s.forEach((c,h)=>{const u=c.b.material.uniforms;u.o.value=(n<.15?n/.15:1-Math.max(0,n-.55)/.45)*(c.b.material.blending===Ne?.7:.55),u.t.value+=l*.8,c.b.position.addScaledVector(c.v,l),c.b.scale.setScalar(c.s*(1+n*.6)),this.face(c.b)}),o.material.opacity=Math.min(.8,n*3)*(1-Math.max(0,n-.7)/.3);for(let c=0;c<4;c++)this.add.emit(e.to.clone().add(z(_(-1,1),_(-.8,1),_(-.6,.6))),z(_(-.3,.3),_(-.1,.4),_(-.3,.3)),Math.random()<.5?13172592:7328330,_(.04,.09),_(.6,1.1),{drag:1});Math.random()<.3&&this.norm.emit(e.to.clone().add(z(_(-.4,.4),_(-.2,.4),_(-.2,.2))),z(0,-.5,0),4885008,.07,.9,{g:3})},()=>{s.forEach(n=>this.kill(n.b)),this.kill(o)}),await this.wait(.35)}async fx_light_rays(e){return this.fx_alba(e)}async fx_flames(e){await this.windup(e.from,16738846,"FUOCO",.13),Ut.attack("FUOCO",(e.atk||1200)/1100);const t=this.ground(e.to),a=this.light;a.color.set(16740896);const r=[];for(let n=0;n<4;n++)r.push({m:this.firePlume(e.from,_(1.3,1.9),_(1.6,2.3),_(6.5,9)),lag:n*.08,off:z(_(-.25,.25),_(-.15,.25),_(-.25,.25))});await this.job(.4,(n,l)=>{r.forEach(h=>{const u=Math.max(0,Math.min(1,(n-h.lag)/(1-h.lag))),d=e.from.clone().lerp(e.to,$e(u)).add(h.off);d.y+=Math.sin(u*Math.PI)*.35-.55,h.m.position.copy(d),h.m.material.uniforms.t.value+=l,h.m.material.uniforms.o.value=Math.sin(u*Math.PI)*1.1,h.m.scale.setScalar(.7+Math.sin(u*Math.PI)*.65),this.face(h.m)});const c=e.from.clone().lerp(e.to,$e(n));c.y+=Math.sin(n*Math.PI)*.35,a.position.set(c.x,Math.max(1,c.y),c.z),a.intensity=75*(1-n*.15),this.norm.emit(c.clone().add(z(_(-.3,.3),.35,_(-.3,.3))),z(_(-.4,.4),_(1.1,2.2),_(-.4,.4)),1971472,_(.65,1.2),.95,{s1:1.85,drag:1.2});for(let h=0;h<4;h++)this.sparks.emit(c.clone().add(z(_(-.4,.4),_(-.2,.4),_(-.4,.4))),z(_(-1.4,1.4),_(1.5,4),_(-1.4,1.4)),h%2?16773280:16742424,_(.16,.3),_(.45,.95),{g:-.8,drag:.9})},()=>r.forEach(n=>this.kill(n.m))),this.impactCore(e.to,16734738,.88,.75,!0),this.lightPulse(e.to,16747568,58,.75,0),this.persistentDecal(de.scorch,1313285,e.to,3.8,2.6,!1,.88),this.persistentDecal(de.crack,16738328,e.to,3.5,2.4,!0,.92),this.aftermath(e.to,"FUOCO",16738846,1.85);const s=[{m:this.firePlume(t.clone().add(z(0,-.15,0)),2.2,3.3,6.2),s:.95},{m:this.firePlume(t.clone().add(z(-.78,-.1,.3)),1.6,2.5,7.4),s:.85},{m:this.firePlume(t.clone().add(z(.78,-.1,-.22)),1.6,2.6,7.8),s:.86},{m:this.firePlume(t.clone().add(z(.18,-.15,.62)),1.4,2.1,8.6),s:.8}],o=this.decal(de.ring,16750640,t,.55,.95);this.smoke(t.clone().add(z(0,1.4,0)),8,1971214,1.9,2.1,1.15);for(let n=0;n<60;n++){const l=_(0,6.28),c=_(1,5.2);this.sparks.emit(t.clone().add(z(_(-.7,.7),_(.1,1.3),_(-.7,.7))),z(Math.cos(l)*c,_(1.6,5.2),Math.sin(l)*c),n%3===0?16775368:n%2?16750624:16728584,_(.18,.34),_(.55,1.25),{g:2.2,drag:1.1})}for(let n=0;n<40;n++){const l=_(0,6.28),c=_(.6,3.2);this.add.emit(t.clone().add(z(_(-.9,.9),_(.1,1.6),_(-.9,.9))),z(Math.cos(l)*c,_(2,4.8),Math.sin(l)*c),n%2?16770184:16736784,_(.12,.24),_(.8,1.55),{g:-1.3,drag:1})}await this.job(.62,(n,l)=>{const c=n<.16?$e(n/.16):Math.pow(1-(n-.16)/.84,1.35);s.forEach(h=>{h.m.material.uniforms.t.value+=l,h.m.material.uniforms.o.value=c*.68,h.m.scale.set(h.s*(1+n*.28),h.s*(.6+c*.55),1),this.face(h.m)}),o.scale.setScalar(.55+$e(n)*4.8),o.material.opacity=(1-n)*.9,Math.random()<.9&&this.sparks.emit(t.clone().add(z(_(-.9,.9),_(.2,2.2),_(-.9,.9))),z(_(-.7,.7),_(2,4.6),_(-.7,.7)),Math.random()<.45?16774840:16740376,_(.15,.28),_(.45,.95),{g:-1.1,drag:.9}),Math.random()<.6&&this.norm.emit(t.clone().add(z(_(-.9,.9),_(1.5,2.8),_(-.9,.9))),z(_(-.5,.5),_(1.2,2.4),_(-.5,.5)),1708557,_(.7,1.3),1.3,{s1:2.2})},()=>{s.forEach(n=>this.kill(n.m)),this.kill(o)}),await this.wait(.08)}_boltMesh(e,t,a,r=.07,s=12,o=.42){const n=[];for(let u=0;u<=s;u++){const d=u/s,f=e.clone().lerp(t,d);if(u>0&&u<s){const g=o*Math.sin(d*Math.PI);f.add(z(_(-g,g),_(-g*.7,g*.7),_(-g,g)))}n.push(f)}const l=new ks(n,!1,"centripetal",.08),c=new K(new ha(l,s*2,r,8,!1),new Oe({color:16777215,transparent:!0,blending:Ne,depthWrite:!1})),h=new K(new ha(l,s*2,r*2.6,8,!1),new Oe({color:a,transparent:!0,blending:Ne,depthWrite:!1,opacity:.35}));return c.renderOrder=24,h.renderOrder=23,this.scene.add(c,h),[c,h]}async fx_lightning(e){await this.windup(e.from,8448255,"ELETTRO",.12),Ut.attack("ELETTRO",(e.atk||1200)/1100);const t=this.ground(e.to),a=e.to.clone().add(z(_(-.3,.3),7.8,_(-.3,.3))),r=5822719,s=3700991,o=()=>{const h=[];h.push(...this._boltMesh(a,e.to,r,.036,20,.52)),h.push(...this._boltMesh(a.clone().add(z(_(-.5,.5),0,_(-.5,.5))),e.to,s,.024,16,.62)),h.push(...this._boltMesh(e.from,e.to,r,.028,16,.42));for(let u=0;u<6;u++){const d=_(.18,.82),f=a.clone().lerp(e.to,d),g=f.clone().add(z(_(-2.4,2.4),_(-2,-.3),_(-2,2)));h.push(...this._boltMesh(f,g,r,.018,10,.38))}for(let u=0;u<4;u++){const d=u/4*6.28+_(-.45,.45),f=t.clone().add(z(Math.cos(d)*_(1.8,3.2),.14,Math.sin(d)*_(1.8,3.2)));h.push(...this._boltMesh(t.clone().setY(.18),f,r,.02,10,.28))}return h};let n=o();this.impactCore(e.to,r,.85,.82,!0),this.lightPulse(e.to,15268863,115,.32,0),this.lightPulse(a.clone().setY(3.5),s,80,.35,1),this.persistentDecal(de.crack,8450303,e.to,3.7,2.2,!0,.92),this.persistentDecal(de.scorch,790556,e.to,3.2,2.3,!1,.85),this.aftermath(e.to,"ELETTRO",r,1.65);const l=this.decal(de.ring,r,t,.6,1);for(let h=0;h<65;h++){const u=_(0,6.28),d=_(2.2,7.2);this.sparks.emit(e.to.clone().add(z(_(-.3,.3),_(-.2,.5),_(-.3,.3))),z(Math.cos(u)*d,_(1.2,5),Math.sin(u)*d),h%3===0?16777215:r,_(.16,.3),_(.35,.85),{g:7.2,drag:.5})}for(let h=0;h<28;h++)this.stars.emit(e.to.clone().add(z(_(-.9,.9),_(0,2),_(-.9,.9))),z(_(-1,1),_(.5,2.2),_(-1,1)),15268863,_(.2,.38),_(.3,.65));this.smoke(t,5,1580076,1.35,1.3,.8);let c=0;await this.job(.48,(h,u)=>{c+=u,c>=.075&&h<.82&&(c=0,n.forEach(f=>this.kill(f)),n=o(),h>.32&&h<.52&&(this.shake=Math.max(this.shake,.55),this.lightPulse(e.to,16777215,95,.2,0)));const d=h<.55?.85+Math.sin(h*45)*.15:Math.pow(1-(h-.55)/.45,1.5);n.forEach((f,g)=>f.material.opacity=d*(g%2===0?1:.35)),l.scale.setScalar(.6+$e(h)*4.8),l.material.opacity=(1-h)*.9},()=>{n.forEach(h=>this.kill(h)),this.kill(l)}),await this.wait(.08)}async fx_whirlwind(e){await this.windup(e.from,10481880,"VENTO",.14),Ut.attack("VENTO",(e.atk||1200)/1100),this.later(.28,()=>{this.persistentDecal(de.shockwave,10481880,e.to,3.4,2.1,!0,.7),this.aftermath(e.to,"VENTO",10481880,1.6)});const t=10481880,a=15269880,r=this.ground(e.to);this.converge(e.from,t,45,1.6,.3,a);const s=new K(new di(1.5,.28,3.6,28,1,!0),new Bt({uniforms:{t:{value:0},o:{value:0},c1:{value:new Le(t)},c2:{value:new Le(a)}},transparent:!0,depthWrite:!1,blending:Ne,side:mt,vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float t,o; uniform vec3 c1,c2; varying vec2 vUv; ${gr}
          void main(){ float sw=fbm(vec2(vUv.x*8.+vUv.y*5.-t*6., vUv.y*4.-t*2.));
            float band=smoothstep(.35,.85,sw)*smoothstep(0.,.18,vUv.y)*smoothstep(1.,.78,vUv.y);
            gl_FragColor=vec4(mix(c1,c2,band)*band*o*1.35, 1.); }`}));s.position.copy(this.ground(e.from)).setY(1.7),s.renderOrder=23,this.scene.add(s);const o=[];for(let l=0;l<3;l++){const c=new K(new Ze(2.6,.42),new Oe({map:de.slash,color:l===1?a:t,transparent:!0,blending:Ne,depthWrite:!1,side:mt,opacity:0}));c.position.copy(e.to),c.rotation.set(_(-.3,.3),_(0,3),(l-1)*.55),c.renderOrder=24,this.scene.add(c),o.push(c)}await this.job(.48,(l,c)=>{const h=this.ground(e.from).lerp(r,$e(l));s.position.set(h.x,1.7,h.z),s.rotation.y+=c*11,s.material.uniforms.t.value+=c*2.5,s.material.uniforms.o.value=Math.sin(l*3.14)*1.1;for(let u=0;u<6;u++){const d=l*16+u*1.05,f=.4+u%3*.35;this.add.emit(z(h.x+Math.cos(d)*f,_(.2,2.6),h.z+Math.sin(d)*f),z(-Math.sin(d)*2.5,_(1,2.5),Math.cos(d)*2.5),Math.random()<.4?a:t,_(.07,.15),.45)}}),this.impactCore(e.to,t,1.2,.5),this.lightPulse(e.to,t,45,.5,1);const n=this.decal(de.ring,t,r,.7,1);await this.job(.45,(l,c)=>{s.position.set(r.x,1.7+l*.8,r.z),s.scale.set(1+l*.7,1+l*.3,1+l*.7),s.rotation.y+=c*14,s.material.uniforms.o.value=(1-l)*1,s.material.uniforms.t.value+=c*3,n.scale.setScalar(.7+$e(l)*4.2),n.material.opacity=1-l,o.forEach((h,u)=>{h.material.opacity=Math.sin(l*3.14),h.scale.setScalar(.7+l*.9),h.rotation.z+=c*(u%2?4:-4)})},()=>{this.kill(s),this.kill(n),o.forEach(l=>this.kill(l))}),await this.wait(.12)}async fx_void_strike(e){await this.windup(e.from,12091647,"BUIO",.14),Ut.attack("BUIO",(e.atk||1200)/1100),this.later(.28,()=>{this.persistentDecal(de.voidDecal,11563263,e.to,3.3,2.2,!0,.82),this.aftermath(e.to,"BUIO",12091647,1.55)});const t=e.color||12103880,a=5781672,r=this.ground(e.to);this.converge(e.to,a,65,2.2,.35,16777215);const s=new K(new zi(.55,20,16),new Oe({color:328202}));s.position.copy(e.to),s.scale.setScalar(.01),s.renderOrder=23,this.scene.add(s);const o=this.bill(e.to,.1,14735615,a,1,.9,2.2),n=this.decal(de.runes,t,r,2.6,0);await this.job(.38,(h,u)=>{const d=$e(h);s.scale.setScalar(d),o.scale.setScalar(2*d),o.material.uniforms.t.value+=u*3,this.face(o),n.material.opacity=d*.85,n.rotation.z-=u*2.4});const l=new K(new Ze(3.4,.6),new Oe({map:de.slash,color:15788287,transparent:!0,blending:Ne,depthWrite:!1,side:mt}));l.position.copy(e.to),l.rotation.z=.55,l.renderOrder=25,this.scene.add(l),this.impactCore(e.to,t,1.25,.6),this.lightPulse(e.to,a,50,.55,1);const c=this.decal(de.crack,a,r,3.2,1);await this.job(.5,(h,u)=>{s.scale.setScalar(Math.max(.01,1-h*1.6)),o.scale.setScalar(2+h*2.4),o.material.uniforms.o.value=.9*(1-h),this.face(o),l.scale.set(1+h*.6,Math.max(.05,1-h*.9),1),l.material.opacity=1-h,n.material.opacity=.85*(1-h),n.rotation.z+=u*3,c.material.opacity=1-h},()=>{this.kill(s),this.kill(o),this.kill(l),this.kill(n),this.kill(c)}),await this.wait(.12)}async fx_strike(e){return this.fx_void_strike(e)}async fx_toxic_cloud(e){await this.windup(e.from,7923768,"BESTIA",.14),Ut.attack("BESTIA",(e.atk||1200)/1100);const t=7923768,a=this.ground(e.to),r=[];for(let l=0;l<6;l++){const c=l/6*6.28;r.push(a.clone().add(z(Math.cos(c)*1.25,.1,Math.sin(c)*1)))}await this.job(.3,l=>{const c=e.from.clone().lerp(e.to,$e(l));c.y+=Math.sin(l*Math.PI)*.65,this.puff(c,z(_(-.4,.4),_(.2,.8),_(-.4,.4)),Math.random()<.5?10420016:3708952,.35,1.15,.45,!0,.75);for(let h=0;h<3;h++)this.add.emit(c.clone().add(z(_(-.2,.2),_(-.2,.2),_(-.2,.2))),z(_(-1,1),_(.2,1.5),_(-1,1)),13172560,_(.06,.12),.45,{g:3.5})}),this.impactCore(e.to,t,1.05,.45),this.lightPulse(a.clone().setY(1.1),9109296,50,1.2,0),this.persistentDecal(de.scorch,2381836,e.to,3.6,2.5,!1,.85),this.persistentDecal(de.ring,10420024,e.to,3.2,2.2,!0,.78);const s=[];for(let l=0;l<11;l++){const c=this.bill(e.to.clone().add(z(_(-.9,.9),_(-.5,.9),_(-.6,.6))),_(1.5,2.4),10420024,1458696,l%3?1:0,0,2.6);s.push({b:c,s:c.scale.x,v:z(_(-.25,.25),_(.1,.35),_(-.2,.2))})}const o=[],n=new zi(.14,10,8);for(let l=0;l<12;l++){const c=new Oe({color:l%2?13172576:6477864,transparent:!0,opacity:.88}),h=new K(n,c);h.position.set(a.x+_(-1.4,1.4),.08,a.z+_(-1.2,1.2)),h.renderOrder=22,this.scene.add(h),o.push({m:h,vy:_(.6,1.6),phase:_(0,1),sc:_(.6,1.5)})}this.job(1.65,(l,c)=>{s.forEach(h=>{const u=h.b.material.uniforms;u.o.value=(l<.16?l/.16:1-Math.max(0,l-.55)/.45)*(h.b.material.blending===Ne?.72:.6),u.t.value+=c*1.1,h.b.position.addScaledVector(h.v,c),h.b.scale.setScalar(h.s*(1+l*.55)),this.face(h.b)}),o.forEach(h=>{const u=(l*2.2+h.phase)%1;h.m.position.y=.08+u*1.4,h.m.scale.setScalar(h.sc*(u<.85?.5+u*.9:Math.max(.01,(1-u)*6))),h.m.material.opacity=(1-l)*.85}),Math.random()<.8&&this.add.emit(e.to.clone().add(z(_(-1.2,1.2),_(-.5,1.1),_(-.8,.8))),z(_(-.4,.4),_(.2,.9),_(-.4,.4)),Math.random()<.5?13696864:6346784,_(.05,.11),.8)},()=>{s.forEach(l=>this.kill(l.b)),o.forEach(l=>this.kill(l.m))}),await this.wait(.25)}async fx_steel_slash(e){await this.windup(e.from,14215423,"TERRA",.12),Ut.attack("TERRA",(e.atk||1200)/1100);const t=14216447,a=16758856;this.ground(e.to);const r=[this.slashRibbon(e.to,2.1,8960255,16777215,.35,.2,.65),this.slashRibbon(e.to,2.2,13165823,16777215,-.35,-.2,-.75),this.slashRibbon(e.to,2.4,16765040,16777215,.1,0,.05)];await this.job(.36,s=>{r.forEach((o,n)=>{const l=Math.max(0,Math.min(1,(s-n*.16)/.52));o.material.uniforms.p.value=l*1.15,o.material.uniforms.o.value=l>0&&l<1?Math.sin(l*Math.PI)*1.15:0,o.scale.setScalar(.85+l*.4)})}),this.impactCore(e.to,t,1.15,.62),this.lightPulse(e.to,16777215,75,.35,0),this.persistentDecal(de.crack,12638448,e.to,3,2,!0,.85);for(let s=0;s<70;s++){const o=_(0,6.28),n=_(2.5,7.5);this.add.emit(e.to.clone().add(z(_(-.3,.3),_(-.2,.4),_(-.3,.3))),z(Math.cos(o)*n,_(.8,4.5),Math.sin(o)*n),s%3===0?16777215:s%2?a:16740384,_(.045,.1),_(.4,.9),{g:8.5,drag:.4})}this.job(.35,s=>r.forEach(o=>o.material.uniforms.o.value=(1-s)*.5),()=>r.forEach(s=>this.kill(s))),await this.wait(.1)}async fx_bone_quake(e){await this.windup(e.from,15259824,"TERRA",.14),Ut.attack("TERRA",(e.atk||1200)/1100);const t=this.ground(e.from),a=this.ground(e.to),r=a.clone().sub(t),s=r.length();r.normalize();const o=15259832,n=this.spikes,l=[];for(let h=0;h<7;h++){const u=(h+1)/8;l.push({p:t.clone().addScaledVector(r,s*u).add(z(_(-.25,.25),0,_(-.25,.25))),t:u,h:.5+u*.65,r:z(_(-.3,.3),_(0,6),_(-.3,.3))})}n.count=l.length,await this.job(.36,h=>{l.forEach((u,d)=>{const f=Math.max(0,Math.min(1,(h-u.t*.7)/.28));this.setInst(n,d,u.p,u.r,{x:.7,y:Math.max(.001,u.h*$e(f)),z:.7}),f>.2&&f<.9&&Math.random()<.4&&this.norm.emit(u.p.clone().setY(.2),z(_(-.5,.5),_(.5,1.5),_(-.5,.5)),14208180,.22,.6)}),n.instanceMatrix.needsUpdate=!0});const c=[];for(let h=0;h<10;h++){const u=h/10*6.28;c.push({p:a.clone().add(z(Math.cos(u)*_(.35,.85),0,Math.sin(u)*_(.35,.85))),r:z(Math.sin(u)*.5,u,-Math.cos(u)*.5),h:_(1,1.8)})}n.count=Math.min(24,l.length+c.length),this.impactCore(e.to,o,1.2,.75),this.debrisBurst(e.to.clone().setY(.35),42,5.5,1.45),this.smoke(a,7,4735032,1.6,1.7,.75),this.persistentDecal(de.crack,15259824,e.to,3.6,2.3,!0,.88),this.persistentDecal(de.scorch,1709586,e.to,3.2,2.3,!1,.8);for(let h=0;h<45;h++)this.add.emit(a.clone().add(z(_(-.7,.7),_(0,1.1),_(-.7,.7))),z(_(-2.2,2.2),_(1.6,4.4),_(-2.2,2.2)),h%2?16774360:10186984,_(.06,.12),_(.5,1),{g:4.5});await this.job(.18,h=>{c.forEach((u,d)=>{l.length+d<24&&this.setInst(n,l.length+d,u.p,u.r,{x:.95,y:u.h*$e(h),z:.95})}),n.instanceMatrix.needsUpdate=!0}),this.job(1.3,h=>{const u=h<.5?1:1-$e((h-.5)/.5);l.forEach((d,f)=>this.setInst(n,f,d.p.clone().setY(-(1-u)*.5),d.r,{x:.7,y:Math.max(.001,d.h*u),z:.7})),c.forEach((d,f)=>{l.length+f<24&&this.setInst(n,l.length+f,d.p.clone().setY(-(1-u)*.8),d.r,{x:.95,y:Math.max(.001,d.h*u),z:.95})}),n.instanceMatrix.needsUpdate=!0},()=>{n.count=0})}async fx_mutation(e,t=10178047){const a=this.ground(e),r=this.decal(de.runes,t,a,3.6,0),s=this.decal(de.ring,16777215,a,2.2,0);this.lightPulse(e,t,55,1.2,0),this.converge(e,t,70,2.2,.45,16777215),await this.job(.55,(o,n)=>{r.material.opacity=Math.min(1,o*2.4),r.rotation.z+=n*3.2,r.scale.setScalar(.8+$e(o)*2.8),s.material.opacity=Math.sin(o*3.14),s.rotation.z-=n*4,s.scale.setScalar(3.2*(1-o*.5));for(let l=0;l<6;l++){const c=o*14+l*1.05,h=1.2*(1-o*.5);this.add.emit(z(a.x+Math.cos(c)*h,o*2.4,a.z+Math.sin(c)*h),z(-Math.cos(c)*.6,1.8,-Math.sin(c)*.6),l%2?16777215:t,_(.09,.18),.55)}}),this.impactCore(e,t,1.4,.55),this.shockwave(a,t,4.6,.8),this.shockwave(a,16777215,3.2,.55),this.fadeKill(r,.65),this.fadeKill(s,.35)}async fx_arcano(e,t,a=11567359){const r=this.ground(e),s=this.decal(de.runes,a,r.clone().setY(.35),2.4,0);this.lightPulse(e,a,42,.8,0);const o=t&&t.distanceTo(e)>.3,n=o?this.tendril(e.clone().setY(.8),t.clone(),a,.085):null;await this.job(.48,(c,h)=>{s.material.opacity=Math.sin(c*3.14)*1.1,s.rotation.z+=h*3.5,s.scale.setScalar(.8+$e(c)*1.8),n&&(n.material.uniforms.k.value=Math.min(1,c*1.5),n.material.uniforms.t.value+=h*3);for(let u=0;u<4;u++){const d=o?e.clone().lerp(t,c):e.clone();this.add.emit(d.add(z(_(-.4,.4),_(0,.6),_(-.4,.4))),z(_(-.5,.5),_(1,2.5),_(-.5,.5)),Math.random()<.4?16777215:a,_(.07,.16),.55)}});const l=t||e;this.flash(l,a,2.8),this.shockwave(this.ground(l),a,3.4,.65),this.fadeKill(s,.4),n&&this.fadeKill(n,.35)}async fx_insidia(e,t=12591176){const a=this.ground(e),r=this.decal(de.runes,t,a,2.8,1),s=this.decal(de.ring,16732272,a,.5,1);this.lightPulse(e,t,55,.75,1),this.shake=Math.max(this.shake,.4);const o=[];for(let n=0;n<6;n++){const l=n/6*6.283,c=new K(new Ui(.14,1.3,4),new Oe({color:n%2?t:16736384,transparent:!0,blending:Ne,depthWrite:!1}));c.position.set(a.x+Math.cos(l)*.9,.6,a.z+Math.sin(l)*.9),c.rotation.z=Math.cos(l)*.45,c.rotation.x=-Math.sin(l)*.45,c.renderOrder=23,this.scene.add(c),o.push({m:c,a:l})}for(let n=0;n<60;n++){const l=_(0,6.28),c=_(1.5,4.5);this.add.emit(a.clone().setY(.3),z(Math.cos(l)*c,_(1,4),Math.sin(l)*c),Math.random()<.4?16777215:t,_(.07,.16),.6)}await this.job(.55,(n,l)=>{r.rotation.z-=l*4,r.scale.setScalar(1+$e(n)*2.2),r.material.opacity=1-n,s.scale.setScalar(.5+$e(n)*3.8),s.material.opacity=1-n,o.forEach(c=>{const h=.9-n*.65;c.m.position.set(a.x+Math.cos(c.a)*h,.5+n*.6,a.z+Math.sin(c.a)*h),c.m.material.opacity=1-n})},()=>{this.kill(r),this.kill(s),o.forEach(n=>this.kill(n.m))})}async fx_reliquia(e,t,a=7393535){const r=this.ground(t),s=this.tendril(e.clone().setY(.25),t.clone(),a,.06),o=this.decal(de.runes,a,r.clone().setY(.05),2.2,0);this.lightPulse(t,a,38,.7,0),await this.job(.55,(n,l)=>{s.material.uniforms.k.value=Math.min(1,n*1.6),s.material.uniforms.t.value+=l*3,o.material.opacity=Math.sin(n*3.14),o.rotation.z+=l*4.5,o.scale.setScalar(.6+$e(n)*1.8);for(let c=0;c<4;c++){const h=n*12+c*1.57;this.add.emit(z(r.x+Math.cos(h)*.9,.5+n*1.2,r.z+Math.sin(h)*.9),z(0,1,0),c%2?16777215:a,_(.07,.14),.5)}}),this.flash(t,a,2.5),this.shockwave(r,a,2.6,.55),this.fadeKill(s,.35),this.fadeKill(o,.35)}async fx_formula_load(e,t,a=10186239){const r=this.ground(e),s=this.ground(t),o=this.decal(de.runes,a,r,2.6,0),n=this.decal(de.runes,a,s,1.8,0),l=this.tendril(s.clone().setY(.3),e.clone(),a,.07);this.lightPulse(e,a,40,.8,0),await this.job(.55,(c,h)=>{o.material.opacity=Math.sin(c*3.14),o.rotation.z+=h*3.5,n.material.opacity=Math.sin(c*3.14),n.rotation.z-=h*3.5,l.material.uniforms.k.value=Math.min(1,c*1.5),l.material.uniforms.t.value+=h*3;for(let u=0;u<4;u++){const d=s.clone().lerp(e,Math.min(1,c*1.2));this.add.emit(d.add(z(_(-.3,.3),_(.1,.5),_(-.3,.3))),z(0,1.2,0),Math.random()<.4?16777215:a,_(.06,.13),.5)}}),this.flash(e,a,2.6),this.fadeKill(o,.4),this.fadeKill(n,.4),this.fadeKill(l,.4)}async fx_terreno(e=7328330,t=z(0,0,0)){const a=this.decal(de.ring,e,z(0,.04,0),.8,1),r=this.decal(de.runes,e,z(0,.03,0),5.5,0);this.lightPulse(z(0,3.2,0),e,55,1.1,0),this.shake=Math.max(this.shake,.28),await this.job(.75,(s,o)=>{a.scale.setScalar(.8+$e(s)*11.5),a.material.opacity=(1-s)*.9,r.material.opacity=Math.sin(s*3.14)*.55,r.rotation.z+=o*1.2;for(let n=0;n<8;n++)this.add.emit(z(_(-3.8,3.8),.1,_(-2.8,2.8)),z(_(-.2,.2),_(1.2,2.8),_(-.2,.2)),Math.random()<.35?16777215:e,_(.08,.18),.9)},()=>{this.kill(a),this.kill(r)})}fx_heal(e){const t=this.ground(e),a=this.decal(de.ring,7405464,t,.7,.9);this.lightPulse(e,9502634,30,.6,1);for(let r=0;r<42;r++){const s=_(0,6.28),o=_(.15,1);this.add.emit(z(t.x+Math.cos(s)*o,_(.1,.8),t.z+Math.sin(s)*o),z(_(-.2,.2),_(1.4,3.2),_(-.2,.2)),r%3===0?16774320:7405464,_(.07,.16),_(.6,1.1))}this.job(.75,r=>{a.scale.setScalar(.7+$e(r)*2.6),a.material.opacity=.9*(1-r)},()=>this.kill(a))}fx_damage(e,t=16721976){this.flash(e,t,2.6),this.shockwave(this.ground(e),t,2.4,.45),this.shake=Math.max(this.shake,.32);for(let a=0;a<36;a++){const r=_(0,6.28),s=_(1.5,4.5);this.add.emit(e.clone(),z(Math.cos(r)*s,_(.5,3.5),Math.sin(r)*s),a%3===0?16777215:t,_(.07,.16),.5,{g:3})}}async fx_ritual(e,t=14262527){const a=this.ground(e),r=this.decal(de.runes,16769680,a,3.2,0),s=this.decal(de.ring,t,a,1.2,0);this.lightPulse(e.clone().setY(1.4),16769680,70,1.1,0),this.shake=Math.max(this.shake,.38),Ut&&Ut.playSummon&&Ut.playSummon("LUCE"),await this.job(.82,(o,n)=>{r.material.opacity=Math.sin(o*3.14)*.95,r.rotation.z+=n*3.2,s.scale.setScalar(1.2+$e(o)*3.6),s.material.opacity=(1-o)*.95;for(let l=0;l<10;l++){const c=_(0,6.28),h=_(.25,1.35*(1-o*.5));this.add.emit(z(a.x+Math.cos(c)*h,.1+o*.5,a.z+Math.sin(c)*h),z(0,_(2.4,5.2),0),l%2?16769680:t,_(.08,.2),.75)}}),this.flash(e.clone().setY(1.1),16773296,3.2),this.shockwave(a,t,3.4,.55),this.fadeKill(r,.35),this.fadeKill(s,.3)}async fx_fusion(e,t,a,r=11555071){const s=this.ground(e||a),o=this.ground(t||a),n=this.ground(a),l=this.decal(de.runes,r,n,3.6,0),c=this.tendril(s.clone().setY(.7),n.clone().setY(.9),16738864,.11),h=this.tendril(o.clone().setY(.7),n.clone().setY(.9),r,.11);this.lightPulse(n.clone().setY(1.2),r,75,1,0),this.shake=Math.max(this.shake,.42),Ut&&Ut.playSummon&&Ut.playSummon("BUIO"),await this.job(.85,(u,d)=>{l.material.opacity=Math.sin(u*3.14)*.95,l.rotation.z-=d*5.2,c.material.uniforms.k.value=Math.min(1,u*1.4),c.material.uniforms.t.value+=d*4,h.material.uniforms.k.value=Math.min(1,u*1.4),h.material.uniforms.t.value+=d*4;for(let f=0;f<12;f++){const g=u*12+f*.52,v=Math.max(.08,(1-u)*1.8);this.add.emit(z(n.x+Math.cos(g)*v,.25+u*1.4,n.z+Math.sin(g)*v),z(-Math.sin(g)*1.8,1.8,Math.cos(g)*1.8),f%2?16740416:r,_(.09,.22),.65)}}),this.flash(n.clone().setY(1),16777215,3.4),this.shockwave(n,r,3.8,.6),this.fadeKill(l,.35),this.fadeKill(c,.3),this.fadeKill(h,.3)}}const jd={radura_alba:{name:"Radura dell'Alba",bg:1708814,fog:2497041,fogDensity:.022,hemiSky:16766880,hemiGnd:2759182,hemiInt:1.5,sunCol:16762480,sunInt:1.85,rimCol:16770216,rimInt:1.1,trimCol:15120476,style:"dawn",particle:{col:16768922,mode:"drift",speed:.35}},via_pellegrino:{name:"Via del Pellegrino",bg:724250,fog:1185322,fogDensity:.026,hemiSky:9348312,hemiGnd:1315362,hemiInt:1.35,sunCol:12768511,sunInt:1.45,rimCol:14411519,rimInt:1.35,trimCol:10138344,style:"twilight",particle:{col:13162751,mode:"drift",speed:.28}},cripta_scribi:{name:"Cripta degli Scribi",bg:591626,fog:1314314,fogDensity:.032,hemiSky:12094032,hemiGnd:1182214,hemiInt:1.15,sunCol:16757591,sunInt:1.55,rimCol:16764792,rimInt:1.25,trimCol:13933128,style:"crypt",particle:{col:16764016,mode:"rise",speed:.25}},valbruma:{name:"Valbruma",bg:1117722,fog:1840936,fogDensity:.028,hemiSky:10917064,hemiGnd:1906196,hemiInt:1.35,sunCol:16760171,sunInt:1.55,rimCol:12886271,rimInt:1.15,trimCol:13212760,style:"gothic",particle:{col:16765064,mode:"drift",speed:.26}},ossario_campane:{name:"Ossario delle Campane",bg:1446930,fog:2367515,fogDensity:.029,hemiSky:14076600,hemiGnd:2235156,hemiInt:1.3,sunCol:15119480,sunInt:1.5,rimCol:16764816,rimInt:1.1,trimCol:13149298,style:"bone",particle:{col:15063750,mode:"fall",speed:.25}},sagrato_occhio:{name:"Sagrato dell'Occhio",bg:919580,fog:1576494,fogDensity:.025,hemiSky:11041023,hemiGnd:923688,hemiInt:1.4,sunCol:13213951,sunInt:1.5,rimCol:5828863,rimInt:1.5,trimCol:7006463,style:"arcane",particle:{col:7402239,mode:"rise",speed:.42}},porto_brina:{name:"Porto di Brina",bg:529182,fog:1057332,fogDensity:.027,hemiSky:10410239,hemiGnd:793126,hemiInt:1.45,sunCol:13430527,sunInt:1.65,rimCol:7919871,rimInt:1.4,trimCol:8312063,style:"frost",particle:{col:14218495,mode:"fall",speed:.65}},bosco_forche:{name:"Bosco delle Forche",bg:331788,fog:728341,fogDensity:.03,hemiSky:6600842,hemiGnd:529420,hemiInt:1.3,sunCol:9627312,sunInt:1.4,rimCol:5963672,rimInt:1.35,trimCol:5822600,style:"forest",particle:{col:8257438,mode:"firefly",speed:.5}},cittadella_cenere:{name:"Cittadella di Cenere",bg:1575176,fog:2756620,fogDensity:.026,hemiSky:16747104,hemiGnd:2362118,hemiInt:1.4,sunCol:16739898,sunInt:1.75,rimCol:16752712,rimInt:1.45,trimCol:16738360,style:"magma",particle:{col:16743480,mode:"rise",speed:.85}},altare_eclissi:{name:"Altare dell'Eclissi",bg:1180938,fog:2230288,fogDensity:.024,hemiSky:16734824,hemiGnd:1311754,hemiInt:1.35,sunCol:16762980,sunInt:1.75,rimCol:16723012,rimInt:1.65,trimCol:16726868,style:"eclipse",particle:{col:16732776,mode:"rise",speed:.7}}};function p_(i){if(!i)return null;const e=((i.nome||"")+" "+(i.tipo||[]).join(" ")+" "+(i.effetto||"")).toUpperCase();return/ECLISSI|SANGUE/.test(e)?{bg:1836304,fog:3016728,fogDensity:.026,hemiSky:16738440,hemiGnd:2229264,hemiInt:1.5,sunCol:16732776,sunInt:1.9,rimCol:13658367,rimInt:1.65,trimCol:16726868,style:"eclipse",particle:{col:16732776,mode:"rise",speed:.78}}:/NEBBIA|VALBRUMA|BRUMA/.test(e)?{bg:660508,fog:1320498,fogDensity:.029,hemiSky:9492712,hemiGnd:793124,hemiInt:1.48,sunCol:11593972,sunInt:1.65,rimCol:7395528,rimInt:1.5,trimCol:7915220,style:"mist",particle:{col:11464438,mode:"firefly",speed:.52}}:/FUOCO|CALDERA|BRACE|VULC|CENERE|FIAMM|FORNACE|CITTADELLA/.test(e)?{bg:1968390,fog:3280906,fogDensity:.027,hemiSky:16744520,hemiGnd:2820612,hemiInt:1.5,sunCol:16738352,sunInt:1.9,rimCol:16758856,rimInt:1.6,trimCol:16734248,style:"magma",particle:{col:16740392,mode:"rise",speed:1.05}}:/ACQUA|GHIACCIO|BRINA|BANCHISA|GELO|MARE|ABISSO MARIN|ARTIC/.test(e)?{bg:398886,fog:862270,fogDensity:.027,hemiSky:10020095,hemiGnd:532016,hemiInt:1.55,sunCol:13694207,sunInt:1.75,rimCol:5823743,rimInt:1.55,trimCol:6479103,style:"frost",particle:{col:14350079,mode:"fall",speed:.85}}:/TERRA|VENTO|SELVA|BOSCO|FORCHE|ROVI|BESTIA|SPORE|RADIC|FORESTA/.test(e)?{bg:398348,fog:861206,fogDensity:.028,hemiSky:7657624,hemiGnd:595981,hemiInt:1.45,sunCol:10809528,sunInt:1.6,rimCol:5570450,rimInt:1.45,trimCol:5826180,style:"forest",particle:{col:8847260,mode:"firefly",speed:.6}}:/ELETTRO|TEMPESTA|FULMIN|TUON|SAETT|OCCHIO|ASTRAL/.test(e)?{bg:527388,fog:1054774,fogDensity:.025,hemiSky:8960255,hemiGnd:856614,hemiInt:1.5,sunCol:12116223,sunInt:1.85,rimCol:16770152,rimInt:1.65,trimCol:7915775,style:"storm",particle:{col:16771192,mode:"rise",speed:1.15}}:/LUCE|ALBA|SANTUARIO|CATTEDRALE|SOLAR|SACR/.test(e)?{bg:1906188,fog:3023634,fogDensity:.021,hemiSky:16770736,hemiGnd:2957328,hemiInt:1.65,sunCol:16768912,sunInt:2,rimCol:16773312,rimInt:1.5,trimCol:16174962,style:"dawn",particle:{col:16771744,mode:"rise",speed:.42}}:{bg:1050394,fog:1838126,fogDensity:.027,hemiSky:11827455,hemiGnd:1181212,hemiInt:1.4,sunCol:13671679,sunInt:1.65,rimCol:16729720,rimInt:1.55,trimCol:12086527,style:"void",particle:{col:13140223,mode:"rise",speed:.55}}}function qd(i,e){const t=document.createElement("canvas");t.width=1024,t.height=512;const a=t.getContext("2d"),r="#"+new Le(e).getHexString();a.clearRect(0,0,1024,512);const s=a.createRadialGradient(512,256,30,512,256,510);s.addColorStop(0,r+"36"),s.addColorStop(.65,r+"18"),s.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=s,a.fillRect(0,0,1024,512),a.strokeStyle=r,a.shadowColor=r,a.shadowBlur=14,a.lineWidth=5,a.strokeRect(22,22,980,468),a.lineWidth=2,a.strokeRect(34,34,956,444),a.beginPath(),a.moveTo(34,256),a.lineTo(430,256),a.moveTo(594,256),a.lineTo(990,256),a.stroke(),a.beginPath(),a.arc(512,256,78,0,Math.PI*2),a.stroke(),a.beginPath(),a.arc(512,256,56,0,Math.PI*2),a.stroke();let o=42;const n=()=>(o=o*16807%2147483647)/2147483647;if(a.lineWidth=i==="storm"?2.5:3,i==="magma"||i==="eclipse"||i==="storm")for(let c=0;c<16;c++){let h=80+n()*860,u=60+n()*390,d=n()*Math.PI*2;a.beginPath(),a.moveTo(h,u);for(let f=0;f<8;f++)d+=(n()-.5)*1.4,h+=Math.cos(d)*(18+n()*28),u+=Math.sin(d)*(18+n()*28),a.lineTo(h,u);a.stroke()}else if(i==="frost")for(let c=0;c<12;c++){const h=100+n()*824,u=80+n()*352,d=24+n()*36;for(let f=0;f<6;f++){const g=f*Math.PI/3;a.beginPath(),a.moveTo(h,u),a.lineTo(h+Math.cos(g)*d,u+Math.sin(g)*d),a.stroke()}}else if(i==="forest")for(let c=0;c<20;c++){const h=80+n()*860,u=60+n()*390;a.beginPath(),a.arc(h,u,10+n()*22,0,Math.PI*1.4),a.stroke()}else for(let c=140;c<=884;c+=186)for(const h of[136,376])a.beginPath(),a.moveTo(c,h-22),a.lineTo(c+22,h),a.lineTo(c,h+22),a.lineTo(c-22,h),a.closePath(),a.stroke();a.shadowBlur=0;const l=new ii(t);return l.colorSpace=Ct,l}class m_{constructor(e,t,a){this.scene=e,this.hemi=t,this.sun=a,this.rim=new Dc(16769192,1.2),this.rim.position.set(4.5,6.5,-5.5),e.add(this.rim),this.fog=new fo(1051928,.024),e.fog=this.fog,this.target={bg:new Le(854804),fog:new Le(1314848),fogDensity:.024,hemiSky:new Le(10137816),hemiGnd:new Le(1708040),hemiInt:1.4,sunCol:new Le(16769728),sunInt:1.6,rimCol:new Le(16769192),rimInt:1.2},this.overlayMat=new Oe({transparent:!0,opacity:0,blending:Ne,depthWrite:!1}),this.overlay=new K(new Ze(10.6,5.8),this.overlayMat),this.overlay.rotation.x=-Math.PI/2,this.overlay.position.set(0,.025,0),this.overlay.renderOrder=3,e.add(this.overlay),this.overlayTargetOpacity=0,this.waveMat=new Oe({color:16765040,transparent:!0,opacity:0,blending:Ne,depthWrite:!1,side:mt}),this.wave=new K(new Pa(.6,.95,48),this.waveMat),this.wave.rotation.x=-Math.PI/2,this.wave.position.set(0,.08,0),this.wave.renderOrder=9,e.add(this.wave),this.waveT=-1,this.pCount=90;const r=new Float32Array(this.pCount*3);this.pSeeds=new Float32Array(this.pCount);for(let c=0;c<this.pCount;c++)r[c*3]=(Math.random()-.5)*14,r[c*3+1]=Math.random()*5.2,r[c*3+2]=(Math.random()-.5)*9,this.pSeeds[c]=Math.random()*Math.PI*2;this.pGeo=new At,this.pGeo.setAttribute("position",new Vt(r,3));const s=document.createElement("canvas");s.width=64,s.height=64;const o=s.getContext("2d"),n=o.createRadialGradient(32,32,0,32,32,30);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.28,"rgba(255,255,255,0.55)"),n.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=n,o.fillRect(0,0,64,64);const l=new ii(s);l.colorSpace=Ct,this.pMat=new zs({map:l,color:16767120,size:.22,transparent:!0,opacity:.72,blending:Ne,depthWrite:!1}),this.particles=new Bs(this.pGeo,this.pMat),this.particles.renderOrder=8,e.add(this.particles),this.pMode="drift",this.pSpeed=.3,this.beamGroup=new wa,this.beamGroup.renderOrder=10,e.add(this.beamGroup),this.beamKey=""}applyTheme(e,{immediate:t=!1,showOverlay:a=!1,shockwave:r=!1}={}){e&&(this.target.bg.setHex(e.bg),this.target.fog.setHex(e.fog),this.target.fogDensity=e.fogDensity||.024,this.target.hemiSky.setHex(e.hemiSky),this.target.hemiGnd.setHex(e.hemiGnd),this.target.hemiInt=e.hemiInt||1.4,this.target.sunCol.setHex(e.sunCol),this.target.sunInt=e.sunInt||1.6,this.target.rimCol.setHex(e.rimCol),this.target.rimInt=e.rimInt||1.2,e.particle&&(this.pMat.color.setHex(e.particle.col),this.pMode=e.particle.mode||"drift",this.pSpeed=e.particle.speed||.35),a?(this.overlayMat.map&&this.overlayMat.map.dispose(),this.overlayMat.map=qd(e.style||"gothic",e.trimCol||15120476),this.overlayMat.needsUpdate=!0,this.overlayTargetOpacity=.72):(this.overlayTargetOpacity=.22,this.overlayMat.map||(this.overlayMat.map=qd(e.style||"gothic",e.trimCol||15120476),this.overlayMat.needsUpdate=!0)),r&&(this.waveMat.color.setHex(e.trimCol||16765040),this.waveT=0),t&&(this.scene.background.copy(this.target.bg),this.fog.color.copy(this.target.fog),this.fog.density=this.target.fogDensity,this.hemi.color.copy(this.target.hemiSky),this.hemi.groundColor.copy(this.target.hemiGnd),this.hemi.intensity=this.target.hemiInt,this.sun.color.copy(this.target.sunCol),this.sun.intensity=this.target.sunInt,this.rim.color.copy(this.target.rimCol),this.rim.intensity=this.target.rimInt,this.overlayMat.opacity=this.overlayTargetOpacity))}applyZone(e,t=!0){const a=jd[e]||jd.radura_alba;this.baseZoneTheme=a,this.applyTheme(a,{immediate:t,showOverlay:!1,shockwave:!1})}applyTerrainCard(e){if(!e){this.baseZoneTheme&&this.applyTheme(this.baseZoneTheme,{immediate:!1,showOverlay:!1,shockwave:!1});return}const t=p_(e);this.applyTheme(t,{immediate:!1,showOverlay:!0,shockwave:!0})}updateAttackBeams(e,t,a=!1){const r=e?e.x.toFixed(1)+","+e.z.toFixed(1)+"|"+t.map(o=>o.x.toFixed(1)).join(",")+"|"+(a?"D":""):"";if(r===this.beamKey)return;for(this.beamKey=r;this.beamGroup.children.length;){const o=this.beamGroup.children.pop();o.geometry&&o.geometry.dispose(),o.material&&o.material.dispose()}if(!e)return;const s=(o,n,l)=>{const c=o.clone().lerp(n,.5);c.y+=1.35;const h=new nn(o.clone().setY(.55),c,n.clone().setY(.55)),u=new ha(h,22,.045,6,!1),d=new Oe({color:l,transparent:!0,opacity:.85,blending:Ne,depthWrite:!1});this.beamGroup.add(new K(u,d));const f=new Pa(.42,.56,28),g=new Oe({color:l,transparent:!0,opacity:.9,blending:Ne,depthWrite:!1,side:mt}),v=new K(f,g);v.rotation.x=-Math.PI/2,v.position.set(n.x,.09,n.z),v.userData.isReticle=!0,this.beamGroup.add(v)};if(a)s(e,new L(0,.2,-3.25),16765016);else for(const o of t)s(e,o,16733256)}tick(e,t){const a=Math.min(1,t*2.4);this.scene.background.lerp(this.target.bg,a),this.fog.color.lerp(this.target.fog,a),this.fog.density+=(this.target.fogDensity-this.fog.density)*a,this.hemi.color.lerp(this.target.hemiSky,a),this.hemi.groundColor.lerp(this.target.hemiGnd,a),this.hemi.intensity+=(this.target.hemiInt-this.hemi.intensity)*a,this.sun.color.lerp(this.target.sunCol,a),this.sun.intensity+=(this.target.sunInt-this.sun.intensity)*a,this.rim.color.lerp(this.target.rimCol,a),this.rim.intensity+=(this.target.rimInt-this.rim.intensity)*a;const r=.9+.1*Math.sin(e*2.2);if(this.overlayMat.opacity+=(this.overlayTargetOpacity*r-this.overlayMat.opacity)*Math.min(1,t*3),this.waveT>=0)if(this.waveT+=t*1.45,this.waveT>=1)this.waveT=-1,this.waveMat.opacity=0;else{const o=.5+this.waveT*8.5;this.wave.scale.set(o,o,1),this.waveMat.opacity=(1-this.waveT)*.85}const s=this.pGeo.attributes.position;for(let o=0;o<this.pCount;o++){let n=s.getX(o),l=s.getY(o),c=s.getZ(o);const h=this.pSeeds[o];this.pMode==="rise"?(l+=t*this.pSpeed*(.7+.5*Math.sin(h)),n+=Math.sin(e*1.4+h)*t*.25,l>5.4&&(l=.1,n=(Math.random()-.5)*14,c=(Math.random()-.5)*9)):this.pMode==="fall"?(l-=t*this.pSpeed*(.8+.4*Math.cos(h)),n+=Math.cos(e*1.2+h)*t*.35,l<.05&&(l=5.4,n=(Math.random()-.5)*14,c=(Math.random()-.5)*9)):this.pMode==="firefly"?(n+=Math.sin(e*.9+h)*t*.45,l+=Math.cos(e*1.3+h*2)*t*.25,c+=Math.cos(e*.8+h)*t*.35,l<.2&&(l=.4),l>4.6&&(l=4.4)):(n+=t*this.pSpeed*.45,l+=Math.sin(e*.8+h)*t*.12,n>7.2&&(n=-7.2)),s.setXYZ(o,n,l,c)}s.needsUpdate=!0;for(const o of this.beamGroup.children)if(o.userData.isReticle){const n=.92+.14*Math.sin(e*7.5);o.scale.set(n,n,1),o.rotation.z=e*1.8}else o.material&&(o.material.opacity=.62+.28*Math.sin(e*8))}}const ve=i=>document.getElementById(i),kt=i=>ne.wait(i),vr=i=>1-Math.pow(1-i,3),Ga="./",Jt=new URLSearchParams(location.search),Yd=Jt.has("debug"),ci=Jt.get("da")==="mappa";if(Jt.get("safe")){const[i,e,t,a]=Jt.get("safe").split(",").map(Number),r=document.documentElement.style;r.setProperty("--sal",i+"px"),r.setProperty("--sar",e+"px"),r.setProperty("--sat",t+"px"),r.setProperty("--sab",a+"px")}if(!Yd)for(const i of["btn-fx","fxmenu"]){const e=document.getElementById(i);e&&e.remove()}const _r=ve("gl"),os=(()=>{const i=_r.getContext("webgl2",{antialias:!0,powerPreference:"high-performance"})||_r.getContext("webgl2",{antialias:!1,powerPreference:"default",failIfMajorPerformanceCaveat:!1});if(!i)throw window.startupIssue("WebGL 2 non disponibile. Riapri il gioco in Safari o Chrome con accelerazione grafica attiva."),Error("WebGL2 unavailable");return new c2({canvas:_r,context:i,antialias:i.getContextAttributes()?.antialias})})();os.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),os.outputColorSpace=Ct;const rt=new h2;rt.background=new Le(395277),rt.fog=new Th(395277,18,40);const Ft=new Ai(40,2,.1,60),xr=new L(0,9.9,7.2),ns=new L(0,0,.45),Wc=new URLSearchParams(location.search).get("campo"),Xc=!(Wc&&/^[0-9]$/.test(Wc));Xc&&(xr.set(0,8.7,9),ns.set(0,0,-.8));const ri={pos:xr.clone(),look:ns.clone(),tpos:xr.clone(),tlook:ns.clone()};let Zi=1,jc=0;const $d=new Z2(9085128,1708040,1.4);rt.add($d);const qc=new Dc(16769728,1.6);qc.position.set(-3,8,4),rt.add(qc);const yr=new m_(rt,$d,qc),mn=Jt.get("zona")||"radura_alba",g_=Jt.get("boss")==="1"||mn==="altare_eclissi"||/boss|eclissi/i.test(Jt.get("sfida")||"");yr.applyZone(mn,!0),vs.setTheme(g_?"boss":"duello");const ne=new f_(rt,Ft);ne.hit=(i,e,t)=>{for(const a of hs)a.alphaT>.5&&a.chest().distanceTo(i)<1.3&&(a.u.flash.value=Math.min(1,.7*t),a.u.tcol.value.set(e))};function Zs(){const i=window.innerWidth,e=window.innerHeight;os.setSize(i,e,!1),Ft.aspect=i/e;const t=y=>{const S=document.getElementById(y);return S?S.getBoundingClientRect():null},a=t("plate-me"),r=t("plate-opp"),s=t("btn-end"),o=Math.max(a?a.right:0,r?r.right:0)+6,n=s&&s.width?i-s.left+6:90,l=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--sat"))||0,c=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--sab"))||0,h=28+l,u=36+c,d=Math.max(300,i-o-n),f=Math.max(200,e-h-u),g=xr.distanceTo(ns),v=3.7*i/d,m=2*Math.atan(v/g),p=tr.radToDeg(2*Math.atan(Math.tan(tr.degToRad(35)/2)*e/f));Ft.fov=Math.max(p,tr.radToDeg(2*Math.atan(Math.tan(m/2)/Ft.aspect))),Ft.setViewOffset(i,e,-(o-n)/2,-(h-u)/2,i,e),Ft.updateProjectionMatrix(),ne.setScale(e*os.getPixelRatio()*Math.tan(tr.degToRad(19))/Math.tan(tr.degToRad(Ft.fov/2)))}window.addEventListener("resize",Zs);const Js=[-2.8,-1.4,0,1.4,2.8],vi={me:{tana:1.6,occ:3.5},opp:{tana:-1.6,occ:-3.5}},ls=.88,cs=1.23,Kt=(i,e)=>new L(Js[e],0,vi[i].tana),Ri=(i,e)=>new L(Js[e],0,vi[i].occ);function v_(){const i=document.createElement("canvas");i.width=2048,i.height=1755;const e=i.getContext("2d"),t=d=>(d+4.9)/9.8*2048,a=d=>(d+4.2)/8.4*1755,r=2048/9.8,s=e.createRadialGradient(2048/2,1755/2,100,2048/2,1755/2,2048*.7);s.addColorStop(0,"#1d1c26"),s.addColorStop(1,"#08080c"),e.fillStyle=s,e.fillRect(0,0,2048,1755);for(let d=0;d<9e3;d++){e.fillStyle=`rgba(${150+Math.random()*60},${150+Math.random()*60},${190+Math.random()*60},${Math.random()*.035})`;const f=Math.random()*6;e.fillRect(Math.random()*2048,Math.random()*1755,f,f)}e.strokeStyle="rgba(120,90,160,.10)",e.lineWidth=2;for(let d=0;d<40;d++){e.beginPath();let f=Math.random()*2048,g=Math.random()*1755;e.moveTo(f,g);for(let v=0;v<8;v++)f+=(Math.random()-.5)*160,g+=(Math.random()-.5)*160,e.lineTo(f,g);e.stroke()}const o=a(0),n=e.createLinearGradient(0,o-20,0,o+20);n.addColorStop(0,"rgba(160,20,30,0)"),n.addColorStop(.5,"rgba(200,30,40,.55)"),n.addColorStop(1,"rgba(160,20,30,0)"),e.fillStyle=n,e.fillRect(t(-4.4),o-20,t(4.4)-t(-4.4),40),e.strokeStyle="rgba(210,60,60,.7)",e.lineWidth=4,e.beginPath(),e.ellipse(2048/2,o,120,46,0,0,7),e.stroke(),e.fillStyle="rgba(230,40,40,.8)",e.beginPath(),e.arc(2048/2,o,20,0,7),e.fill(),e.fillStyle="#000",e.beginPath(),e.ellipse(2048/2,o,5,16,0,0,7),e.fill();const l=(d,f,g)=>{const v=(ls+.14)*r,m=(cs+.14)*r,p=t(d),y=a(f),S=34;for(const[M,U]of[[14,.15],[5,.9]])e.strokeStyle=g.replace("A",U),e.lineWidth=M,e.beginPath(),e.moveTo(p-v/2+S,y-m/2),e.lineTo(p-20,y-m/2),e.lineTo(p,y-m/2-16),e.lineTo(p+20,y-m/2),e.lineTo(p+v/2-S,y-m/2),e.lineTo(p+v/2,y-m/2+S),e.lineTo(p+v/2,y+m/2-S),e.lineTo(p+v/2-S,y+m/2),e.lineTo(p+20,y+m/2),e.lineTo(p,y+m/2+16),e.lineTo(p-20,y+m/2),e.lineTo(p-v/2+S,y+m/2),e.lineTo(p-v/2,y+m/2-S),e.lineTo(p-v/2,y-m/2+S),e.closePath(),e.stroke();e.fillStyle=g.replace("A",.06),e.fill(),e.strokeStyle=g.replace("A",.28),e.lineWidth=3,e.beginPath(),e.arc(p,y,v*.36,0,7),e.stroke(),e.beginPath(),e.arc(p,y,v*.3,0,7),e.stroke();for(let M=0;M<6;M++){const U=M*Math.PI/3;e.beginPath(),e.moveTo(p+Math.cos(U)*v*.3,y+Math.sin(U)*v*.3),e.lineTo(p+Math.cos(U+2.1)*v*.3,y+Math.sin(U+2.1)*v*.3),e.stroke()}},c=(d,f,g)=>{const v=.8*r,m=1.05*r,p=t(d),y=a(f),S=22;e.strokeStyle=g,e.lineWidth=4,e.beginPath(),e.moveTo(p-v/2+S,y-m/2),e.lineTo(p+v/2-S,y-m/2),e.lineTo(p+v/2,y-m/2+S),e.lineTo(p+v/2,y+m/2-S),e.lineTo(p+v/2-S,y+m/2),e.lineTo(p-v/2+S,y+m/2),e.lineTo(p-v/2,y+m/2-S),e.lineTo(p-v/2,y-m/2+S),e.closePath(),e.stroke(),e.fillStyle="rgba(90,50,140,.10)",e.fill(),e.beginPath(),e.moveTo(p,y-26),e.lineTo(p+16,y),e.lineTo(p,y+26),e.lineTo(p-16,y),e.closePath(),e.stroke()};for(const d of["me","opp"]){const f=d==="me"?"rgba(222,160,80,A)":"rgba(210,60,70,A)";Js.forEach(g=>{l(g,vi[d].tana,f),c(g,vi[d].occ,"rgba(150,100,220,.75)")})}e.font="38px CinzelDec",e.textAlign="center",e.fillStyle="rgba(232,206,160,.9)",e.shadowColor="rgba(255,160,80,.6)";const h=(d,f,g)=>{const v=t(d),m=a(f),p=.8*r,y=1.1*r;e.strokeStyle="rgba(200,150,90,.6)",e.lineWidth=3,e.beginPath(),e.moveTo(v-p/2,m-y/2+18),e.lineTo(v-p/2+18,m-y/2),e.lineTo(v+p/2-18,m-y/2),e.lineTo(v+p/2,m-y/2+18),e.lineTo(v+p/2,m+y/2-18),e.lineTo(v+p/2-18,m+y/2),e.lineTo(v-p/2+18,m+y/2),e.lineTo(v-p/2,m+y/2-18),e.closePath(),e.stroke(),e.save(),e.translate(v,m),e.strokeStyle="rgba(230,180,110,.55)",e.lineWidth=3,Zd(e,g,p*.3),e.restore(),e.shadowBlur=10,e.fillText(g,v,m+y/2+40),e.shadowBlur=0};h(4.3,vi.me.tana,"MAZZO"),h(4.3,vi.me.occ,"OSSARIO"),h(-4.3,vi.me.tana,"TERRENO"),h(-4.3,vi.me.occ,"ABISSALE"),h(-4.3,vi.opp.tana,"MAZZO"),h(-4.3,vi.opp.occ,"OSSARIO"),h(4.3,vi.opp.tana,"TERRENO"),h(4.3,vi.opp.occ,"ABISSALE");const u=new ii(i);return u.colorSpace=Ct,u.anisotropy=4,u}function Zd(i,e,t){if(i.beginPath(),e==="MAZZO")for(let a=0;a<3;a++)i.moveTo(0,-t+a*10),i.lineTo(t*.7,a*10),i.lineTo(0,t+a*10-10),i.lineTo(-t*.7,a*10),i.closePath();else if(e==="OSSARIO")i.arc(0,-t*.15,t*.7,Math.PI*.85,Math.PI*2.15),i.lineTo(t*.4,t*.8),i.lineTo(-t*.4,t*.8),i.closePath(),i.moveTo(-t*.15,-t*.1),i.arc(-t*.3,-t*.1,t*.15,0,7),i.moveTo(t*.45,-t*.1),i.arc(t*.3,-t*.1,t*.15,0,7);else if(e==="TERRENO")i.moveTo(-t,t*.6),i.lineTo(-t*.3,-t*.5),i.lineTo(0,0),i.lineTo(t*.35,-t*.8),i.lineTo(t,t*.6),i.closePath(),i.moveTo(-t*1.1,t*.85),i.lineTo(t*1.1,t*.85);else for(let a=0;a<14;a+=.2){const r=t*a/14;i.lineTo(Math.cos(a)*r,Math.sin(a)*r)}i.stroke()}const Yc=[];let gn=null;const vn=Xc?"cimitero":+Wc,__=i=>{const e=document.createElement("canvas");e.width=256,e.height=320;const t=e.getContext("2d");t.translate(128,120),t.strokeStyle="rgba(224,190,140,.9)",t.lineWidth=7,t.shadowColor="rgba(255,120,50,.8)",t.shadowBlur=10,Zd(t,i,60),t.setTransform(1,0,0,1,0,0),t.font="34px CinzelDec",t.textAlign="center",t.fillStyle="rgba(236,212,170,.95)",t.fillText(i,128,285);const a=new ii(e);return a.colorSpace=Ct,a};function x_(){if(vn==="cimitero"?gn=o_({scene:rt,camera:Ft,COLS:Js,ROW:vi,padTex:__,CARD_W:ls,CARD_H:cs}):vn&&(gn=t_(vn,rt,Kt)),!vn){const t=new K(new Ze(9.8,8.4),new ai({map:v_(),roughness:.55,metalness:.25}));t.rotation.x=-Math.PI/2,rt.add(t);const a=new K(new qt(10.1,.3,8.7),new ai({color:1775380,roughness:.6,metalness:.6}));a.position.y=-.2,rt.add(a);const r=new K(new qt(10.16,.04,8.76),new ai({color:9071164,roughness:.4,metalness:.9}));r.position.y=-.06,rt.add(r)}const i=(()=>{const t=document.createElement("canvas");t.width=t.height=256;const a=t.getContext("2d");a.translate(128,128),a.strokeStyle="#fff",a.fillStyle="#fff",a.shadowColor="#fff",a.shadowBlur=6,a.lineWidth=3,a.beginPath(),a.arc(0,0,118,0,7),a.stroke(),a.lineWidth=1.5,a.beginPath(),a.arc(0,0,100,0,7),a.stroke(),a.font="bold 15px serif",a.textAlign="center",a.textBaseline="middle";const r="\u16A0\u16A2\u16A6\u16A8\u16B1\u16B2\u16B7\u16B9\u16BA\u16BE\u16C1\u16C3\u16C7\u16C8\u16C9\u16CA\u16CF\u16D2\u16D6\u16D7";for(let s=0;s<20;s++)a.save(),a.rotate(s/20*6.28),a.fillText(r[s],0,-109),a.restore();for(let s=0;s<3;s++){a.beginPath();for(let o=0;o<=3;o++){const n=o*2.094+s*.35;a.lineTo(Math.cos(n)*92,Math.sin(n)*92)}a.stroke()}return new ii(t)})();for(const t of["me","opp"])for(let a=0;a<5;a++){const r=new K(new Ze(.95,.95),new Oe({map:i,color:t==="me"?6153983:16741711,transparent:!0,opacity:.25,blending:Ne,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.copy(Kt(t,a)),r.position.y=.02,r.renderOrder=4,r.userData.ph=a*.7+(t==="me"?0:3),rt.add(r),Yc.push(r)}const e=new K(new Ze(1.5,1.5),new Oe({map:i,color:16724032,transparent:!0,opacity:.5,blending:Ne,depthWrite:!1}));e.rotation.x=-Math.PI/2,e.visible=!Xc,e.position.y=.022,e.userData.eye=1,rt.add(e),Yc.push(e)}const y_=new $2,na={Vornakil:"vornakil",Abyssarc:"abyssarc",Serakoth:"serakoth",Corazzon:"corazzon",Lacrimora:"lacrimora",Myrmorax:"myrmorax","Veskara, Tessitrice di Brina":"veskara","Lancia di Brina":"lancia_di_brina","Nube di Spore":"nube_di_spore","Onda d'Eclisse":"onda_declisse","Raggio dell'Alba":"raggio_dellalba",Solvyr:"solvyr","Velsyra, Crisalide dell'Alba":"velsyra",Umbrask:"umbrask"},_n=Wf.mazzi,xn={sevrin:{nome:"SEVRIN",mazzo:"sevrin"},via:{nome:"TRASCRITTORE",mazzo:"via"},selvatico:{nome:"SOGNATO SELVATICO",mazzo:"selvatici"},becchino:{nome:"BECCHINO ULFO",mazzo:"brace"},lapide:{nome:"SPETTRO DELLA LAPIDE",mazzo:"via"}};function $c(i){const e=[];for(const[t,a]of Object.entries(i||{}))for(let r=0;r<a;r++)vt[t]&&e.push(vt[t]);return e}function Jd(i){for(let e=i.length-1;e>0;e--){const t=Math.floor(Math.random()*(e+1));[i[e],i[t]]=[i[t],i[e]]}return i}function M_(){try{const i=JSON.parse(localStorage.getItem("nekrovahl_save_v1"));if(i&&i.mazzoCarte&&Object.keys(i.mazzoCarte).length)return{mazzo:i.mazzoCarte,abissale:i.abissale||{}}}catch{}return _n[Jt.get("mazzo")]||_n.alba}function Kd(i){const e=i==="player"?M_():_n[i]||_n.alba;return{deck:Jd($c(e.mazzo)),abiss:$c(e.abissale)}}const Pi={};let Zc={},vt={},Ji={};const S_=i=>new Promise(e=>y_.load(i,t=>{t.colorSpace=Ct,e(t)},void 0,()=>e(null))),w_=(()=>{const i=document.createElement("canvas");i.width=i.height=4;const e=i.getContext("2d");e.fillStyle="#666",e.fillRect(0,0,4,4);const t=new ii(i);return t.colorSpace=Vi,t})();let yn=null;function Qd(i){const e=xn[Jt.get("sfida")]||xn.sevrin,t=Kd("player"),a=i&&i.mazzo?{deck:Jd($c(i.mazzo)),abiss:[]}:Kd(i&&i.mazzoKey||e.mazzo);for(const r of[t,a]){const s=Gf(r.deck);r.deck.unshift(...s)}return[t,a]}async function b_(){const[i,e,t,a]=await Promise.all([fetch(Ga+"assets/carte_demo.json").then(u=>u.json()).catch(()=>[]),fetch(Ga+"assets/mostri/meta.json").then(u=>u.json()).catch(()=>({})),fetch(Ga+"assets/carte_db.json").then(u=>u.json()).catch(()=>({carte:[]})),fetch(Ga+"assets/carte/indice.json").then(u=>u.json()).catch(()=>({}))]);i.forEach(u=>vt[u.nome]=u),Zc=e,Ji={...a};for(const u of t.carte||[])vt[u.nome]=Object.assign(vt[u.nome]||{},u);for(const u of Vf)vt[u.nome]=Object.assign(vt[u.nome]||{},u),Ji[u.nome]=u.slug;if(!Object.keys(t.carte||{}).length)throw Error("Database carte non disponibile");let r=null;try{r=JSON.parse(localStorage.getItem("nekrovahl_duel_cfg"))}catch{}const s=new Map,o=new Map;function n(u,d){u&&(d.set("c_"+u,"carte/"+u+".webp"),e[u]&&(d.set("m_"+u,"mostri/"+u+".webp"),d.set("d_"+u,"mostri/"+u+"_depth.png")))}if(ci){yn=Qd(r);for(const d of yn){for(const f of d.deck.slice(0,5))n(na[f.nome]||Ji[f.nome],s);for(const f of[...d.deck,...d.abiss])n(na[f.nome]||Ji[f.nome],o)}const u=Jt.get("leader")||r?.leader||"Brezzolo";n(na[u]||Ji[u],s)}else for(const u of Object.values(na))n(u,s);n("retro",s);for(const u of[...Object.values(na),...Object.values(Ji)])n(u,o);for(const u of s.keys())o.delete(u);async function l([u,d]){const f=await S_(Ga+"assets/"+d);f&&(u.startsWith("c_")&&(f.anisotropy=4),u.startsWith("d_")&&(f.colorSpace=Vi),Pi[u]=f)}await Promise.race([Promise.all([...s].map(l)),new Promise(u=>setTimeout(u,4500))]);const c=o.entries();async function h(){for(const u of c)await l(u)}setTimeout(()=>{for(let u=0;u<5;u++)h()},100)}function E_(i){const e=document.createElement("canvas");e.width=300,e.height=419;const t=e.getContext("2d"),a="#"+new Le(ft[i.tipo[0]]).getHexString(),r=t.createLinearGradient(0,0,0,419);return r.addColorStop(0,"#2a2238"),r.addColorStop(1,"#0d0a14"),t.fillStyle=r,t.fillRect(0,0,300,419),t.strokeStyle=a,t.lineWidth=6,t.strokeRect(8,8,284,403),t.fillStyle="#f2e6ff",t.textAlign="center",t.font="bold 26px serif",t.fillText(i.nome,150,52),i.atk!=null?(t.font="17px serif",t.fillStyle=a,t.fillText(i.categoria+" \xB7 "+i.tipo.join("/")+" \xB7 "+"\u25C9".repeat(i.occhi||0),150,82),t.save(),t.translate(150,190),t.strokeStyle=a,t.lineWidth=4,t.beginPath(),t.ellipse(0,0,80,40,0,0,7),t.stroke(),t.fillStyle="#8a0f18",t.beginPath(),t.arc(0,0,22,0,7),t.fill(),t.fillStyle="#000",t.beginPath(),t.ellipse(0,0,5,18,0,0,7),t.fill(),t.restore(),t.fillStyle="#ddd",t.font="14px serif",ef(t,i.effetto||"",150,268,260,18),t.fillStyle="#f2e6ff",t.font="bold 22px serif",t.fillText("ASS "+i.atk+"  \xB7  GUA "+i.def,150,396),t.font="italic 12px serif",t.fillStyle="#9a8fb0",t.fillText("illustrazione in arrivo",150,120),e):(t.font="18px serif",t.fillStyle=a,t.fillText("FORMULA \xB7 "+ba(i).toUpperCase()+" \xB7 "+i.tipo[0],150,82),t.beginPath(),t.arc(150,190,70,0,7),t.strokeStyle=a,t.lineWidth=4,t.stroke(),t.font="70px serif",t.fillText(ba(i)==="Onda"?"\u224B":ba(i)==="Velo"?"\u25CC":"\u27B6",150,214),t.fillStyle="#ddd",t.font="15px serif",ef(t,i.effetto,150,296,260,19),e)}function ef(i,e,t,a,r,s){let o="";for(const n of e.split(" ")){const l=o+n+" ";i.measureText(l).width>r?(i.fillText(o,t,a),o=n+" ",a+=s):o=l}i.fillText(o,t,a)}function Ks(i){const e=na[i.nome]||Ji[i.nome];if(e&&Pi["c_"+e])return bx(Pi["c_"+e],i);if(!Pi["g_"+i.nome]){const t=new ii(E_(i));t.colorSpace=Ct,Pi["g_"+i.nome]=t}return Pi["g_"+i.nome]}const T_=`uniform sampler2D dmap; uniform float depthAmt, time, phase, breath, guard, lunge; varying vec2 vUv; varying float vD;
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
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,A_=`uniform sampler2D map; uniform float dissolve, flash, guard, time, alpha, flip; uniform vec3 tcol; uniform vec2 px; varying vec2 vUv; varying float vD;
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
}`;function C_(i){const e=i.atk||0,t=i.def||0;return t>=e*1.3?"low":e>=t*1.3?"tall":"mid"}let Qs,eo;function R_(){if(Qs)return Qs;const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d"),t=e.createRadialGradient(64,64,6,64,64,62);return t.addColorStop(0,"rgba(4,2,8,0.92)"),t.addColorStop(.38,"rgba(6,4,12,0.68)"),t.addColorStop(.72,"rgba(6,4,12,0.22)"),t.addColorStop(1,"rgba(6,4,12,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),Qs=new ii(i),Qs.colorSpace=Ct,Qs}function P_(){if(eo)return eo;const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d"),t=e.createRadialGradient(64,64,4,64,64,62);return t.addColorStop(0,"rgba(255,255,255,0.85)"),t.addColorStop(.42,"rgba(255,255,255,0.34)"),t.addColorStop(.76,"rgba(255,255,255,0.08)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),eo=new ii(i),eo.colorSpace=Ct,eo}const hs=new Set;function I_(i){const e="p_"+i.nome;if(Pi[e])return Pi[e];const t=256,a=320,r=document.createElement("canvas");r.width=t,r.height=a;const s=r.getContext("2d"),o="#"+new Le(ft[i.tipo[0]]).getHexString();let n=0;for(const U of i.nome)n=n*31+U.charCodeAt(0)&65535;const l=()=>(n=n*16807%2147483647)/2147483647,c=t/2,h=a-14,u=a*(.68+l()*.16),d=t*(.42+l()*.16),f=3+Math.floor(l()*3),g=s.createLinearGradient(0,h-u,0,h);g.addColorStop(0,o),g.addColorStop(.55,"#181422"),g.addColorStop(1,"#09070e"),s.fillStyle=g,s.beginPath(),s.moveTo(c,h-u),s.bezierCurveTo(c+d*.45,h-u*.95,c+d*.5,h-u*.55,c+d*.5,h-u*.3);for(let U=0;U<=f;U++)s.lineTo(c+d*.5-d/f*U,h-(U%2?18:0));s.lineTo(c-d*.5,h-u*.3),s.bezierCurveTo(c-d*.5,h-u*.55,c-d*.45,h-u*.95,c,h-u),s.fill(),s.strokeStyle=o,s.globalAlpha=.55,s.lineWidth=3,s.stroke(),s.globalAlpha=1,s.fillStyle="#050407",s.beginPath(),s.ellipse(c,h-u*.72,d*.22,u*.12,0,0,7),s.fill(),s.shadowColor=o,s.shadowBlur=14,s.fillStyle=o;const v=h-u*.73,m=i.occhi>=4?3:2;for(let U=0;U<m;U++){const T=c+(U-(m-1)/2)*d*.13;s.beginPath(),s.ellipse(T,v+(U===1&&m===3?-8:0),5,3,0,0,7),s.fill()}s.shadowBlur=0,s.globalAlpha=.35,s.strokeStyle=o,s.lineWidth=2;for(let U=0;U<4;U++){s.beginPath();const T=h-u*(.15+l()*.35);s.moveTo(c-d*.3,T),s.lineTo(c+d*.3,T+(l()-.5)*20),s.stroke()}s.globalAlpha=1;const p=document.createElement("canvas");p.width=p.height=4;const y=p.getContext("2d");y.fillStyle="#555",y.fillRect(0,0,4,4);const S=new ii(r);S.colorSpace=Ct;const M=new ii(p);return M.colorSpace=Vi,Pi[e]={t:S,d:M,w:t,h:a}}class Jc{constructor(e,t){let a=na[e.nome];Zc[a]||(a=Ji[e.nome]);let r=Zc[a],s=Pi["m_"+a],o=Pi["d_"+a]||w_;if(!r||!s){const h=I_(e);r={w:h.w,h:h.h},s=h.t,o=h.d}this.baseCol=ft[e.tipo&&e.tipo[0]||"VUOTO"]||12103880,this.stance=C_(e),this.sx=1,this.sy=1,this.lean=0,this.stance==="low"?(this.h=Math.min(1.95,2.05*r.h/r.w),this.sx=1.1):this.stance==="tall"?(this.h=Math.min(2.9,3.05*r.h/r.w),this.sy=1.04,this.lean=t==="opp"?-1:1):this.h=Math.min(2.5,2.6*r.h/r.w),this.w=this.h*r.w/r.h;const n=this.stance==="low"?2.05:1.8;this.w>n&&(this.w=n,this.h=this.w*r.h/r.w);const l=new Ze(this.w,this.h,40,40);l.translate(0,this.h/2,0);const c=s.image||{};this.u={map:{value:s},dmap:{value:o},depthAmt:{value:this.h*.35},time:{value:0},phase:{value:Math.random()*6},breath:{value:1},lunge:{value:this.lean},alpha:{value:1},guard:{value:0},dissolve:{value:0},flash:{value:0},flip:{value:t==="opp"?-1:1},px:{value:new le(1/(c.width||512),1/(c.height||512))},tcol:{value:new Le(ft[e.tipo[0]])}},this.mat=new Bt({uniforms:this.u,vertexShader:T_,fragmentShader:A_,transparent:!0,depthWrite:!1,side:mt}),this.mesh=new K(l,this.mat),this.root=new wa,this.root.add(this.mesh),t==="opp"&&(this.mesh.scale.x=-1),this.shadow=new K(new Ze(1.75,1.15),new Oe({map:R_(),transparent:!0,opacity:.88,depthWrite:!1})),this.shadow.rotation.x=-Math.PI/2,this.shadow.position.set(-.08,.018,-.06),this.shadow.scale.set(Math.min(1.45,Math.max(.85,this.w/1.35)),.82,1),this.root.add(this.shadow),this.glow=new K(new Ze(1.65,1.35),new Oe({map:P_(),color:ft[e.tipo[0]],transparent:!0,opacity:.18,blending:Ne,depthWrite:!1})),this.glow.rotation.x=-Math.PI/2,this.glow.position.y=.024,this.root.add(this.glow),this.eqAura=new K(new Pa(.58,.82,40),new Oe({color:15777888,transparent:!0,opacity:0,blending:Ne,depthWrite:!1,side:mt})),this.eqAura.rotation.x=-Math.PI/2,this.eqAura.position.y=.045,this.root.add(this.eqAura),this.eqAuraOn=!1,rt.add(this.root),this.scale=1,this.offset=new L,this.stage=new L,this.base=new L,this.alphaT=1,hs.add(this)}tick(e){this.u.time.value=e,this.u.flash.value*=.9,this.u.alpha.value+=(this.alphaT-this.u.alpha.value)*.2;const t=this.u.alpha.value*(1-this.u.dissolve.value);this.shadow.scale.set(Math.min(1.45,Math.max(.85,this.w/1.35))*this.scale,.82*this.scale,1),this.shadow.position.y=.17-this.offset.y,this.glow.position.y=.175-this.offset.y,this.glow.scale.setScalar(this.scale),this.shadow.material.opacity=.96*t,this.glow.material.opacity=(this.eqAuraOn?.42:.18)*t,this.eqAuraOn&&(this.eqAura.rotation.z=e*1.4,this.eqAura.material.opacity=(.58+.24*Math.sin(e*4))*t),this.root.position.copy(this.base).add(this.offset).add(this.stage),this.root.position.z+=.3,this.mesh.quaternion.copy(Ft.quaternion),this.mesh.scale.y=this.scale*this.sy*(1+(this.spring||0)),this.mesh.scale.x=(this.mesh.scale.x<0?-1:1)*this.scale*this.sx*(1-(this.spring||0)*.52),this.mesh.renderOrder=10+Math.round((this.root.position.z+5)*2)}chest(){return this.root.position.clone().add(new L(0,this.h*.5*this.scale,0))}setEquipAura(e){if(!e){this.eqAuraOn=!1,this.eqAura.material.opacity=0,this.glow.material.color.set(this.baseCol),this.glow.material.opacity=.18;return}this.eqAuraOn=!0,this.eqAura.material.color.set(e),this.eqAura.material.opacity=.8,this.glow.material.color.set(e),this.glow.material.opacity=.42}dispose(){hs.delete(this),rt.remove(this.root),this.mat.dispose(),this.mesh.geometry.dispose(),this.shadow.geometry.dispose(),this.shadow.material.dispose(),this.glow.geometry.dispose(),this.glow.material.dispose(),this.eqAura.geometry.dispose(),this.eqAura.material.dispose()}}function la(i,e,t=!1,a=!1,r=!1){const s=r?.68:ls,o=r?.95:cs,n=new K(new Ze(s,o),new ai({map:t?Pi.c_retro:Ks(i),roughness:.42,metalness:.1,emissive:16777215,emissiveIntensity:.3,emissiveMap:t?Pi.c_retro:Ks(i)}));return n.rotation.x=-Math.PI/2,a&&(n.rotation.z=Math.PI/2),n.position.copy(e),n.position.y=.012,rt.add(n),n}const L_={FUOCO:["BESTIA"],BESTIA:["TERRA"],TERRA:["ELETTRO"],ELETTRO:["ACQUA"],ACQUA:["FUOCO"],VENTO:["TERRA"],LUCE:["BUIO"],BUIO:["LUCE"]},U_={4:2900,5:3200,6:3900};let x;const tf={nome:"Insidia coperta",categoria:"INSIDIA",tipo:["VUOTO"],effetto:"Carta coperta dell'avversario in una Zona Occulta. Si attiva dal suo turno successivo."},D_=["PESCA","RISVEGLIO","SCRITTURA","SCONTRO","SCRITTURA 2","SONNO"];function Kc(){if(pf=0,x)for(const i of["me","opp"])x.field[i].forEach(e=>e&&to(e,!0)),x.occ[i].forEach(e=>e&&rt.remove(e.mesh)),x.trap[i].forEach(e=>e&&rt.remove(e.mesh));if(x={turn:1,active:"me",phase:"SCRITTURA",presagi:{me:[],opp:[]},an:{me:6e3,opp:6e3},field:{me:Array(5).fill(null),opp:Array(5).fill(null)},occ:{me:Array(5).fill(null),opp:Array(5).fill(null)},hand:["Myrmorax","Vornakil","Lancia di Brina","Nube di Spore","Onda d'Eclisse"].map(i=>vt[i]),deck:["Abyssarc","Raggio dell'Alba","Corazzon","Serakoth","Lancia di Brina"].map(i=>vt[i]),oppHand:["Lacrimora","Myrmorax","Corazzon","Myrmorax","Serakoth"].map(i=>vt[i]),oppDeck:["Myrmorax","Vornakil","Corazzon"].map(i=>vt[i]),cr:{me:["ACQUA","ACQUA","BESTIA","BUIO","BUIO"],opp:["BUIO","BUIO","ACQUA"]},trap:{me:[],opp:[]},oss:{me:[],opp:[]},oblio:{me:[],opp:[]},summoned:!1,busy:!1,sel:null,over:!1},ci){let i=null;try{i=JSON.parse(localStorage.getItem("nekrovahl_duel_cfg")||"null")}catch{}const e=xn[Jt.get("sfida")]||xn.sevrin,[t,a]=yn||Qd(i);yn=null,x.deck=t.deck,x.hand=x.deck.splice(0,5),x.oppDeck=a.deck,x.oppHand=x.oppDeck.splice(0,5),x.abiss={me:t.abiss,opp:a.abiss},x.terr={me:null,opp:null},x.cr={me:[],opp:[]},i&&i.lp&&(x.an.opp=i.lp),An.me=x.an.me,An.opp=x.an.opp,Ki.me=x.an.me,Ki.opp=x.an.opp,Ki._tme=void 0,Ki._topp=void 0;const r=document.querySelector("#plate-opp .who");r&&(r.textContent=i&&i.nome||e.nome);const s=Jt.get("leader")||i&&i.leader;if(s&&vt[s]){const o=vt[s];x.leader=o.nome,Ii("opp",2,o,"A"),r&&(Jt.get("sfida")==="selvatico"||Jt.get("sfida")==="lapide")&&(r.textContent=o.nome.split(",")[0].toUpperCase())}else if(Jt.get("sfida")==="selvatico"||Jt.get("sfida")==="lapide"){const o=vt.Brezzolo;x.leader=o.nome,x.an.opp=Jt.get("sfida")==="lapide"?4500:3e3,An.opp=x.an.opp,Ki.opp=x.an.opp,Ki._topp=void 0,Ii("opp",2,o,"A"),r&&(r.textContent=o.nome.split(",")[0].toUpperCase())}vx(),Jt.get("tutorial")==="1"&&!document.getElementById("tut-bar")&&_x(),ve("banner").classList.add("hidden"),De(),Sh("me"),Nt("Turno 1: Richiamo gratis (1-4 Occhi) \xB7 niente attacchi");return}Ii("me",2,vt["Veskara, Tessitrice di Brina"],"A");for(const i of[1,3]){const e=la(tf,Ri("opp",i),!0,!1,!0);e.rotation.z=Math.PI,x.trap.opp[i]={card:tf,mesh:e}}Ii("opp",1,vt.Corazzon,"D"),Ii("opp",2,vt.Abyssarc,"A"),Ii("opp",3,vt.Serakoth,"D"),ve("banner").classList.add("hidden"),De(),Sh("me"),Nt("Turno 1: Richiamo (1-4 Occhi gratis) e Formula \xB7 non si attacca")}function Ii(i,e,t,a){const r={card:t,side:i,idx:e,pos:a,atkMod:0,atkTemp:0,frozen:!1,poison:0,attacked:!1,posChanged:!1,formula:null,relics:[],born:x.turn,kills:0};return r.cardMesh=la(t,Kt(i,e),!1,a==="D"),i==="opp"&&(r.cardMesh.rotation.z+=Math.PI),r.fig=new Jc(t,i),r.fig.base.copy(Kt(i,e)),r.fig.u.guard.value=a==="D"?1:0,x.field[i][e]=r,r}function to(i,e){x.field[i.side][i.idx]=null,rt.remove(i.cardMesh),i.fig.dispose(),i.relics&&[...i.relics].forEach(t=>Mf(i,t)),i.base&&!e&&Qi(i.side,i.base),i.formula&&(rt.remove(i.formula.mesh),rt.remove(i.formula.link),x.occ[i.side][i.formula.slot]=null,e||(x.oss[i.side].push(i.formula.card),Mn(i.side,i.formula.card.tipo[0]))),e||(x.oss[i.side].push(i.card),Mn(i.side,i.card.tipo[0]))}function Mn(i,e){x.cr[i].length<5&&(x.cr[i].push(e),wh())}function Qc(i,e,t,a){const r=[...x.cr[i]];for(let s=0;s<t;s++){const o=r.indexOf(e);if(o<0)return!1;r.splice(o,1)}for(let s=0;s<a;s++){if(!r.length)return!1;let o=r.findIndex(n=>n!==e);o<0&&(o=0),r.splice(o,1)}return x.cr[i]=r,wh(),!0}function eh(i,e,t,a){const r=[...x.cr[i]];for(let s=0;s<t;s++){const o=r.indexOf(e);if(o<0)return!1;r.splice(o,1)}return r.length>=a}function Sn(i,e){const t=e.occhi||0;if(t<=4)return[{offer:[],cr:0,label:"Gratis"}];const a=[...new Set(e.tipo||[])].filter(n=>x.cr[i].filter(l=>l===n).length>=2),r=x.field[i].filter(Boolean),s=[],o=n=>n.card.nome.split(",")[0];if(t<=6)a.forEach(n=>s.push({offer:[],cr:2,type:n,label:`2 Cristalli ${n}`})),r.forEach(n=>s.push({offer:[n],cr:0,label:`Offri ${o(n)}`}));else if(t<=8){for(const n of a)r.forEach(l=>s.push({offer:[l],cr:2,type:n,label:`Offri ${o(l)} + 2 Cristalli ${n}`}));for(let n=0;n<r.length;n++)for(let l=n+1;l<r.length;l++)s.push({offer:[r[n],r[l]],cr:0,label:`Offri ${o(r[n])} + ${o(r[l])}`})}else for(let n=0;n<r.length&&s.length<6;n++)for(let l=n+1;l<r.length&&s.length<6;l++)for(let c=l+1;c<r.length&&s.length<6;c++)s.push({offer:[r[n],r[l],r[c]],cr:0,label:`3 Offerte: ${o(r[n])} + ${o(r[l])} + ${o(r[c])}`});return s}const af=i=>i.offer.reduce((e,t)=>e+t.card.atk+1,0);function rf(i,e){const t=Sn(i,e);return t.length?t.sort((a,r)=>af(a)-af(r))[0]:null}function O_(i,e){return new Promise(t=>{const a=ve("pay");a.innerHTML=`<div class="ph">RICHIAMO</div><div class="pn">${i.nome.split(",")[0]}</div><div class="pc">${"\u25C9".repeat(i.occhi)} \xB7 scegli come pagare</div>`+e.map((r,s)=>`<button data-i="${s}">${r.label}</button>`).join("")+'<button class="no" data-i="-1">Annulla</button>',a.classList.remove("hidden"),a.onpointerdown=r=>{r.stopPropagation();const s=r.target.closest("button");s&&(a.classList.add("hidden"),t(+s.dataset.i<0?null:e[+s.dataset.i]))}})}function wn(i){const e=i.occhi||0,t=i.tipo&&i.tipo[0]||"";return e<=4?"gratis":e<=6?"1 Offerta o 2 Cristalli "+t:e<=8?"2 Offerte o 1 Offerta + 2 Cristalli "+t:"3 Offerte (o Altare del Triplice Sacrificio)"}function bn(i,e){const t=/Costo (\d)/.exec(i.effetto),a=t?+t[1]:1,r=(/Scuola ([A-Z/]+)/.exec(e.card.effetto)||[0,""])[1].split("/");return{type:i.tipo[0],n:a,extra:r.includes(i.tipo[0])?0:1}}function sf(i,e){const t=i.effetto||"",a=[],r=[];for(const s of t.split(new RegExp("(?<=[.!])\\s+"))){const o=/^(Se [^:]{3,90}):\s*(.+?)\.?$/.exec(s.trim());if(!o)continue;const n=o[1];if(e==="D"?/Guardia/.test(n)&&!/in Assalto/.test(n):/Assalto/.test(n)&&!/in Guardia/.test(n)){let l=o[2].replace(/^l'attaccante resta Congelato/i,"Congela chi lo attacca").replace(/^il mostro attaccante resta Congelato/i,"Congela chi lo attacca");r.push(l.charAt(0).toUpperCase()+l.slice(1))}}return e==="A"?(a.push(`Assalto \xB7 ${i.atk} ATK`,"attacca"),/quando attacca|se attacca|ogni volta che attacca/i.test(t)&&!r.length&&r.push("ha un effetto quando attacca")):a.push(`Guardia \xB7 ${i.def} DEF`,"non attacca, regge con la DEF"),a.join(" \xB7 ")+(r.length?" \xB7 "+r.join(" \xB7 "):"")}function N_(i,e){return new Promise(t=>{let a=ve("pospick");a||(a=document.createElement("div"),a.id="pospick",ve("hud").appendChild(a)),x.pendPos=e,nh(),a.innerHTML=`<div class="ph">${i.nome.split(",")[0]} \xB7 scegli la posizione</div><div class="pb"><button data-p="A"><b>\u2694 ASSALTO</b><span>${sf(i,"A")}</span></button><button data-p="D"><b>\u26E8 GUARDIA</b><span>${sf(i,"D")}</span></button></div><button class="px" data-p="X">Annulla</button>`,a.classList.remove("hidden"),Nt("Scegli Assalto o Guardia");const r=s=>{a.classList.add("hidden"),a.onpointerdown=null,x.pendPos=null,t(s)};a.onpointerdown=s=>{s.stopPropagation();const o=s.target.closest("[data-p]");if(!o)return;const n=o.dataset.p;r(n==="X"?null:n)}})}async function th(i,e,t,a="A",r=rf(i,t)){if(!r||r.cr&&!Qc(i,r.type||t.tipo[0],r.cr,0))return null;for(const o of r.offer)he(o.fig.chest(),"OFFERTA","small"),await Oi(o);if(x.field[i][e]&&(e=x.field[i].findIndex(o=>!o)),e<0)return null;const s=Ii(i,e,t,a);return s.offered=(r.offer||[]).length,ro((i==="me"?"Evocato: ":"Avv evoca: ")+t.nome.split(",")[0]+" ("+(a==="A"?"Assalto":"Guardia")+")",i==="me"?"good":"warn"),await so(s),!x.over&&(t.occhi||0)>=5&&(i==="me"?sh("Un'evocazione possente\u2026 vediamo se regge il mio gioco!","info"):sh("Ammira il vero cuore del mio mazzo: "+t.nome.split(",")[0]+"!","boss")),await En(s),x.over||await On(s),s}async function ih(i){const e=x.trap[i].findIndex(Boolean);if(e<0)return!1;const t=x.trap[i][e];x.trap[i][e]=null,ne.flash(t.mesh.position.clone().setY(.3),4172031,2.2),ne.shockwave(t.mesh.position,4172031,2.5,.6),he(t.mesh.position.clone().setY(.4),"INSIDIA DISTRUTTA","small good");const a=t.mesh;return await hi(.5,r=>{a.material.opacity=1-r,a.material.transparent=!0,a.position.y=.012+r*.5,a.rotation.x=-Math.PI/2+r*.8}),rt.remove(a),!0}async function En(i){const e=(i.card.effetto||"").split(".")[0];if(e.startsWith("Se Evocato:")){const a=x.field[Dt(i.side)].filter(Boolean).sort((n,l)=>et(l)-et(n)),r=a[0],s=x.field[i.side].filter(Boolean),o=/guadagni (\d+) Anima/.exec(e);if(o&&(x.an[i.side]+=Number(o[1]),he(i.fig.chest(),"+"+o[1]),ne.fx_heal(i.fig.chest())),e.includes("pesca 1 carta")&&Xa(i.side).length&&(ti(i.side).push(Xa(i.side).shift()),he(i.fig.chest(),"+1 CARTA")),e.includes("Avvelena 1 mostro avversario")&&r&&(r.poison=Math.max(r.poison||0,3),e.includes("-200 Assalto e -200 Anima")&&(r.wolfVenom=3),bt(r,"VELENO","p")),i.card.nome==="Cervo dell'Alba"&&i.pos==="D"&&!i.shield&&(i.shield=!0,i.dawnShield=!0,bt(i,"SCUDO","sh")),e.includes("Brucia 1 mostro")&&r&&(r.burn=Math.max(r.burn||0,2),bt(r,"BRUCIATO","bn")),e.includes("questo mostro guadagna 300 Assalto")&&(i.atkTemp=(i.atkTemp||0)+300),e.includes("tutti i tuoi mostri FUOCO"))for(const n of s)n.card.tipo.includes("FUOCO")&&(n.atkTemp=(n.atkTemp||0)+300);if(e.includes("tutti i mostri avversari perdono 300 Assalto"))for(const n of a)n.atkTemp=(n.atkTemp||0)-300;if(e.includes("dona Scudo")){const n=e.includes("questo mostro")?i:s.filter(l=>!l.shield).sort((l,c)=>et(c)-et(l))[0];n&&(n.shield=!0,bt(n,"SCUDO","sh"))}if(e.includes("Congela")){const n=e.includes("tutti")?a.filter(l=>et(l)<=1800):a.filter(l=>!e.includes("in Guardia")||l.pos==="D").slice(0,1);for(const l of n)l.frozen=!0,l.keepFrozen=!0,bt(l,"CONGELATO","fz")}if(e.includes("distruggi 1 mostro avversario con 1500")){const n=a.find(l=>et(l)<=1500);n&&await Oi(n)}}const t=/^Se Evocato: [^.]*?infliggi (\d+) danni all'Anima avversaria/.exec(i.card.effetto||"");if(t){const a=Dt(i.side);if(x.an[a]-=+t[1],ne.fx_damage(i.fig.chest(),16732192),he(i.fig.chest(),"-"+t[1]),De(),Li())return}if(/^Se Evocato: [^.]*?distruggi 1 Arcano o Insidia avversaria/.test(i.card.effetto)&&(await ih(Dt(i.side))||he(i.fig.chest(),"NESSUN BERSAGLIO","small"),await kt(.25)),/Se Evocato: metti 1 mostro avversario in Guardia/.test(i.card.effetto)){const a=x.field[Dt(i.side)].filter(r=>r&&r.pos==="A").sort((r,s)=>et(s)-et(r))[0];a&&(a.pos="D",a.frozen=!0,await hi(.3,r=>{a.fig.u.guard.value=r,a.cardMesh.rotation.z=(a.side==="opp"?Math.PI:0)+r*Math.PI/2}),ne.flash(a.fig.chest(),9429247,2),he(a.fig.chest(),"GUARDIA \xB7 CONGELATO","small"),bt(a,"\u2744 CONGELATO","fz"))}De()}const et=i=>Math.max(0,i.card.atk+i.atkMod+(i.atkTemp||0)+ex(i)),ca=i=>Math.max(0,i.card.def+(i.defTemp||0)+tx(i));function z_(i){const e=/\+(\d+) Assalto/.exec(i.effetto);return e?+e[1]:0}function B_(i){var e;return((e=(i&&i.relics||[]).find(t=>t.card.categoria==="EQUIPAGGIAMENTO"))==null?void 0:e.card)||null}function Va(i,e){return(i&&i.relics||[]).some(t=>typeof e=="string"?t.card.slug===e:e.test(t.card.effetto||""))}function io(i){const e=i.formula&&i.formula.card,t=B_(i),a=e?e.tipo:t&&t.tipo&&t.tipo.length?t.tipo:i.card.tipo;let r=et(i),s=!1,o=null;return e?(r=Math.min(r+z_(e),U_[i.card.occhi]||99999),o=ba(e),s=/perforant/.test(e.effetto)):/danni perforanti/i.test(i.card.effetto||"")&&(s="guardia"),{atk:r,types:a,pierce:s,shape:o,formula:e,equip:t,vfx:Xd(i.card,e,t)}}function of(i,e){return i.some(t=>(L_[t]||[]).some(a=>e.card.tipo.includes(a)))?200:0}function ao(i,e,t,a=!0){const r=t.atk+of(t.types,e),s={a:r,d:0,destroyDef:!1,destroyAtt:!1,dmgDefOwner:0,dmgAttOwner:0,bonus:r-t.atk};if(t.shape==="Velo")return{...s,veil:!0};if(e.pos==="A"){const o=et(e);s.d=o,r>o?(s.destroyDef=!0,s.dmgDefOwner=r-o):r<o?(s.destroyAtt=a,s.dmgAttOwner=a?o-r:0):(s.destroyDef=!0,s.destroyAtt=a)}else{const o=ca(e);s.d=o,r>o?(s.destroyDef=!0,t.pierce&&(s.dmgDefOwner=r-o)):r<o&&(s.dmgAttOwner=a?o-r:0)}return e.protect&&(s.destroyDef=!1),i.protect&&(s.destroyAtt=!1),s.destroyDef&&e.shield&&(s.destroyDef=!1,s.shieldAbsorbDef=!0),s.destroyAtt&&i.shield&&(s.destroyAtt=!1,s.shieldAbsorbAtt=!0),s}window.__battleTest={battle:ao,attackProfile:io,cycleBonus:of,runDemo:i=>_f(i),getDemos:()=>vf};const Dt=i=>i==="me"?"opp":"me";function Nt(i){ve("hint").textContent=i}function Tn(i){const e=i.clone().project(Ft);return[(e.x*.5+.5)*window.innerWidth,(-e.y*.5+.5)*window.innerHeight]}const Mr=[];let ah=!1;const Ta=[];function ro(i,e=""){if(!i)return;const t=typeof x<"u"&&x&&x.turn?x.turn:1;if(Ta.length&&Ta[0].text===i&&Ta[0].turn===t)return;Ta.unshift({turn:t,text:i,cls:e}),Ta.length>20&&(Ta.length=20);const a=ve("log-list");a&&(a.innerHTML=Ta.map(r=>`<div class="log-row ${r.cls}"><small>T${r.turn}</small>${r.text}</div>`).join(""))}function nf(i,e){ro(i,e||""),ve("feed")&&(Mr.length&&Mr[Mr.length-1].text===i||(Mr.push({text:i,cls:e}),ah||k_()))}async function k_(){ah=!0;const i=ve("feed");for(;Mr.length;){const e=Mr.shift(),t=document.createElement("div");for(t.className="fe "+(e.cls||""),t.textContent=e.text,i.appendChild(t),t.offsetWidth,t.classList.add("in");i.children.length>3;)i.firstChild.remove();setTimeout(()=>{t.classList.add("out"),setTimeout(()=>t.remove(),400)},3400),await new Promise(a=>setTimeout(a,Mr.length>2?350:700))}ah=!1}let lf=0;function he(i,e,t=""){if(t.includes("small")){nf(e,t);return}let[a,r]=Tn(i);r-=lf++%3*26,setTimeout(()=>lf--,1200);const s=document.createElement("div");s.className="dmg "+t,s.textContent=e,s.style.left=a+"px",s.style.top=r+"px",ve("floaters").appendChild(s),setTimeout(()=>s.remove(),1500)}function Wa(i){return"#"+new Le(i).getHexString()}function F_(i,e){const t=ve("title");t.style.setProperty("--c",Wa(ft[i.tipo[0]])),t.innerHTML=`<div class="k">${i.categoria==="MAGO"?"MAGO":"RICHIAMO"} \xB7 ${i.rarita||""} \xB7 ${i.tipo.join("/")}</div><div class="n">${i.nome.split(",")[0].toUpperCase()}</div>
   <div class="s">${"\u25C9".repeat(i.occhi)} &nbsp;<span class="a">ASSALTO ${i.atk}</span><span class="g">GUARDIA ${i.def}</span></div>`,t.classList.remove("hidden"),t.style.animation="none",t.offsetWidth,t.style.animation=""}function H_(){const i=x.sel;i&&i.kind==="hand"&&x.hand[i.i]?Ht(x.hand[i.i]):i&&i.kind==="unit"&&i.u?Ht(i.u.card,i.u):Ht(null)}function Ht(i,e,t){const a=ve("info");if(clearTimeout(a._t),!i){a.classList.add("hidden");return}t&&(a._t=setTimeout(H_,3500));const r=i.atk!=null;let s="";if(r){const h=e?et(e):i.atk,u=e?ca(e):i.def;s=`<div class="st"><span class="a">ASSALTO ${h}</span> \xB7 <span class="g">GUARDIA ${u}</span>${e&&e.poison?" \xB7 \u2620 Veleno "+e.poison:""}</div>`}let o="";r&&(o=`<div class="fx">${e?"":"RICHIAMO: "+wn(i)}${e&&e.formula?"FORMULA CARICATA: "+e.formula.card.nome+" \xB7 cariche "+e.formula.charges:""}${e&&e.frozen?" \xB7 CONGELATO":""}</div>`);const n=e&&e.relics&&e.relics.length?'<div class="fxl" style="color:#ffd878">'+e.relics.map(h=>"\u2726 "+h.card.nome+": "+h.card.effetto).join("<br>")+"</div>":"",l=i.effetto||(i.categoria==="MAGO"?"<i>Mago \xB7 Nessun effetto innato: il potere nasce dall'Equipaggiamento.</i>":i.lore||"");a.innerHTML=`<h3>${i.nome}</h3><div class="meta">${i.categoria} \xB7 ${(i.tipo||[]).join("/")}${i.occhi?" \xB7 "+i.occhi+" OCCHI":""}</div>${s}<div>${l}</div>${n}${o}`,a.classList.remove("hidden");const c=na[i.nome]||Ji[i.nome];c&&Sx(a,Ga+"assets/carte/"+c+".webp",i.nome,r?(e?"In campo \xB7 ":"")+"Assalto "+(e?et(e):i.atk)+" \xB7 Guardia "+(e?ca(e):i.def):"",i.effetto||i.lore||a.querySelector(".meta").nextElementSibling.textContent,a.querySelector(".meta").textContent)}function cf(){const i=ve("hand");i.innerHTML="";const e=x.hand.length,t=Math.min(window.innerWidth*.092,86);x.hand.forEach((a,r)=>{const s=document.createElement("div");s.className="card",s.style.setProperty("--aura",Wa(ft[a.tipo?.[0]]??16760166)),s.ariaLabel=a.nome;const o=na[a.nome]||Ji[a.nome];if(o?s.style.backgroundImage=`url(${Ga}assets/carte/${o}.webp)`:(s.classList.add("gen"),s.innerHTML=a.atk!=null?`<div class="nm">${a.nome.split(",")[0]}</div><div class="sym" style="color:${Wa(ft[a.tipo[0]])}">\u25C9</div><div class="ty">${"\u25C9".repeat(a.occhi||0)} ${a.tipo[0]}<br>${a.atk} / ${a.def}</div>`:`<div class="nm">${a.nome}</div><div class="sym">${ba(a)==="Onda"?"\u224B":ba(a)==="Velo"?"\u25CC":"\u27B6"}</div><div class="ty">FORMULA \xB7 ${ba(a).toUpperCase()}<br>${a.tipo[0]}</div>`,s.style.borderColor=Wa(ft[a.tipo[0]])),o&&a.atk!=null){const c=document.createElement("span"),h=document.createElement("b");c.className="duelStats",h.textContent=a.def,c.append(String(a.atk),h),s.append(c)}const n=r-(e-1)/2,l=x.sel&&x.sel.kind==="hand"&&x.sel.i===r;if(s.style.left=n*t*(ci?.8:.9)-t/2+(ci?22:0)+"px",s.style.transform=l?"translateY(-54%) scale(1.38)":`rotate(${n*4}deg) translateY(${Math.abs(n)*3}px)`,s.style.zIndex=l?60:10+r,l&&s.classList.add("sel"),ci&&x.active==="me"&&!x.busy){const c=ja(a);c&&(s.classList.add("off"),s.title=c)}s.addEventListener("pointerdown",c=>{c.stopPropagation(),bf(r)}),i.appendChild(s)})}const Ki={me:6e3,opp:6e3},An={me:6e3,opp:6e3};let rh=null;function sh(i,e="info"){if(!i)return;let t=document.getElementById("opp-react");t||(t=document.createElement("div"),t.id="opp-react",(document.getElementById("ui")||document.body).appendChild(t));const a=document.querySelector("#plate-opp .who"),r=a?a.textContent:"SFIDANTE";t.className="opp-react "+e,t.innerHTML="<b>"+r+"</b><span>\xAB"+i+"\xBB</span>",t.offsetWidth,t.classList.add("show"),rh&&clearTimeout(rh),rh=setTimeout(()=>t.classList.remove("show"),2700)}function G_(){ne.shake=Math.max(ne.shake||0,.92);const i=document.getElementById("ui")||document.body;i.classList.remove("arena-shake"),i.offsetWidth,i.classList.add("arena-shake"),setTimeout(()=>i.classList.remove("arena-shake"),320)}function V_(i,e){if(Ki["_t"+i]===e)return;const t=Ki[i];Ki["_t"+i]=e;const a=ve("plate-"+i),r=e<t,s=Math.max(1e3,An[i]||6e3),o=Math.min(100,Math.max(0,e/s*100));if(ve("bar-"+i).style.width=o+"%",setTimeout(()=>ve("chip-"+i).style.width=o+"%",450),r){const c=t-e,h=c>=1e3;a.classList.remove("hit"),a.offsetWidth,a.classList.add("hit");const u=document.createElement("div");u.className="lpd"+(h?" heavy":""),u.textContent="-"+c,a.appendChild(u),setTimeout(()=>u.remove(),1450),h&&G_(),i==="opp"&&x&&!x.over&&e>0&&e<=s*.35&&!x.oppLowReacted&&(x.oppLowReacted=!0,sh("Non \xE8 ancora finita\u2026 il mio mazzo arde ancora!","warn"))}else if(e>t){a.classList.remove("heal"),a.offsetWidth,a.classList.add("heal");const c=document.createElement("div");c.className="lph",c.textContent="+"+(e-t),a.appendChild(c),setTimeout(()=>c.remove(),1400)}const n=performance.now(),l=()=>{const c=Math.min(1,(performance.now()-n)/800);Ki[i]=Math.round(t+(e-t)*(1-Math.pow(1-c,3))),ve("an-"+i).textContent=Ki[i],c<1&&requestAnimationFrame(l)};l()}function De(){for(const n of["me","opp"])V_(n,Math.max(0,x.an[n]));Lf(),wh();const i=!fx()&&x.active==="me"&&!x.busy&&!x.over;ve("btn-end").classList.toggle("ready",i),ve("btn-end").innerHTML=x.active==="me"?"FINE<br>TURNO":"<small>TURNO</small><br>AVVERSARIO",ve("deck-me").textContent=x.deck.length,ve("oss-me").textContent=x.oss.me.length,ve("deck-opp").textContent=x.oppDeck.length,ve("hand-opp").textContent=x.oppHand.length,ve("turn").textContent="TURNO "+x.turn,ve("btn-end").disabled=x.busy||x.active!=="me"||x.over,cf(),nh();const e=x.sel&&x.sel.kind==="unit"?x.sel.u:null;ve("btn-direct").classList.toggle("hidden",!(e&&e.pos==="A"&&!e.attacked&&!e.frozen&&x.phase!=="SCRITTURA 2"&&x.turn>1&&x.field.opp.every(n=>!n)&&!x.busy)),ve("btn-pos").classList.toggle("hidden",!(e&&(!e.posChanged||ci&&/cambiare la posizione di questo mostro anche dopo/.test(e.card.effetto||"")&&!e.aliante)&&!e.formula&&!e.frozen&&!e.locked&&!x.busy&&x.active==="me"));const t=ve("btn-mut");t&&t.classList.toggle("hidden",!(ci&&e&&ds(e)&&!x.busy&&x.active==="me"));const a=x.sel&&x.sel.kind==="hand"?x.hand[x.sel.i]:null,r=ve("btn-play");if(r){const n=!!(a&&Nn.includes(a.categoria)&&!x.busy&&x.active==="me"&&!x.over);if(r.classList.toggle("hidden",!n),n){const l=ja(a);r.classList.toggle("off",!!l),r.textContent="GIOCA "+a.nome.split(",")[0].toUpperCase()}}const s=ve("btn-set");if(s){const n=!!(a&&a.categoria==="ARCANO"&&a.sottotipo==="LAMPO"&&_i("me")>=0&&!x.busy&&x.active==="me"&&!x.over);s.classList.toggle("hidden",!n)}const o=ve("btn-abil");if(o){const n=!!(ci&&e&&/1 volta per turno: fai tornare in mano 1 mostro avversario/.test(e.card.effetto||"")&&!e.velUsed&&x.field.opp.some(Boolean)&&x.phase!=="SCONTRO"&&!x.busy&&x.active==="me"&&!x.over),l=!!(e&&Va(e,"bastone_ossa_vive")&&!e.abilUsed&&x.field.opp.some(h=>h&&h.pos==="D")&&!x.busy&&x.active==="me"&&!x.over),c=n||l;o.classList.toggle("hidden",!c),l?o.textContent="DISTRUGGI GUARDIA (1/T)":n&&(o.textContent="RIMBALZA (1/T)")}(x.busy||x.active!=="me"||!e)&&x.pend&&(x.pend=null,ve("atkc").classList.add("hidden"))}const ct={me:[],opp:[],occ:[],terr:null};function W_(){for(const e of["me","opp"])for(let t=0;t<5;t++){const a=new K(new Ze(ls+.36,cs+.36),new Oe({color:16760944,transparent:!0,opacity:0,blending:Ne,depthWrite:!1,map:oh()}));a.rotation.x=-Math.PI/2,a.position.copy(Kt(e,t)),a.position.y=.04,a.renderOrder=6,rt.add(a),ct[e].push(a)}for(let e=0;e<5;e++){const t=new K(new Ze(ls*.82+.24,cs*.82+.24),new Oe({color:11895039,transparent:!0,opacity:0,blending:Ne,depthWrite:!1,map:oh()}));t.rotation.x=-Math.PI/2,t.position.copy(Ri("me",e)),t.position.y=.04,t.renderOrder=6,rt.add(t),ct.occ.push(t)}const i=new K(new Ze(ls*.85+.26,cs*.85+.26),new Oe({color:7405464,transparent:!0,opacity:0,blending:Ne,depthWrite:!1,map:oh()}));i.rotation.x=-Math.PI/2,i.position.set(-4.05,.04,1),i.renderOrder=6,rt.add(i),ct.terr=i}let Cn;function oh(){if(Cn)return Cn;const i=document.createElement("canvas");i.width=128,i.height=160;const e=i.getContext("2d");return e.fillStyle="rgba(255,255,255,.16)",e.fillRect(10,10,108,140),e.strokeStyle="#fff",e.lineWidth=10,e.shadowColor="#fff",e.shadowBlur=14,e.strokeRect(10,10,108,140),Cn=new ii(i),Cn}function nh(){for(const e of["me","opp"])ct[e].forEach(t=>t.userData.on=0);if(ct.occ.forEach(e=>e.userData.on=0),ct.terr&&(ct.terr.userData.on=0),x.busy||x.active!=="me")return;const i=x.sel;if(i&&i.kind==="hand"){const e=x.hand[i.i];if(e.categoria==="FORMULA")x.field.me.forEach((t,a)=>{if(t&&t.card.categoria==="MAGO"&&!t.formula){const r=bn(e,t);eh("me",r.type,r.n,r.extra)&&(ct.me[a].userData.on=1,ct.me[a].material.color.set(10186239))}});else if((e.categoria==="RELIQUIA"||e.categoria==="EQUIPAGGIAMENTO")&&_i("me")>=0){const t=e.equip&&e.equip.slot||(/^(TESTA|CORPO|ARMA|TOMO|SCUDO)/.exec(e.effetto||"")||[])[1],a=e.categoria==="EQUIPAGGIAMENTO"||e.solo_maghi||e.equip&&e.equip.bersaglio==="MAGO";x.field.me.forEach((r,s)=>{r&&(!a||r.card.categoria==="MAGO")&&(!t||!r.relics.some(o=>(o.card.equip&&o.card.equip.slot||"")===t||(o.card.effetto||"").startsWith(t)))&&(ct.me[s].userData.on=1,ct.me[s].material.color.set(a?16765024:7393535))})}else if(e.categoria==="ARCANO"){if(/Scegli 1 tuo mostro LUCE/.test(e.effetto||"")&&x.field.me.forEach((t,a)=>{t&&ui(t).includes("LUCE")&&(ct.me[a].userData.on=1,ct.me[a].material.color.set(16770720))}),e.sottotipo==="LAMPO"){const t=_i("me");t>=0&&(ct.occ[t].userData.on=1,ct.occ[t].material.color.set(11895039))}}else if(e.categoria==="INSIDIA"&&!ja(e)){const t=_i("me");t>=0&&(ct.occ[t].userData.on=1,ct.occ[t].material.color.set(13648127))}else e.categoria==="TERRENO"&&ct.terr?(ct.terr.userData.on=1,ct.terr.material.color.set(ft[e.tipo[0]]||7405464)):Gt(e)&&!ja(e)&&x.field.me.forEach((t,a)=>{t||(ct.me[a].userData.on=1,ct.me[a].material.color.set(16762976))})}if(i&&i.kind==="unit"&&!ho(i.u)&&x.field.opp.forEach((e,t)=>{e&&(ct.opp[t].userData.on=1,ct.opp[t].material.color.set(16728128))}),i&&i.kind==="unit"&&(ct.me[i.u.idx].userData.on=1,ct.me[i.u.idx].material.color.set(16777215)),x.pendPos!=null&&ct.me[x.pendPos]&&(ct.me[x.pendPos].userData.on=1,ct.me[x.pendPos].material.color.set(16769168)),i&&i.kind==="unit"&&i.u&&!ho(i.u)){const e=x.field.opp.filter(Boolean).map(a=>a.fig.base),t=x.turn>1&&e.length===0;yr.updateAttackBeams(i.u.fig.base,e,t)}else yr.updateAttackBeams(null,[],!1)}const Rn=new Map;function X_(i){const e=[];return i.frozen&&e.push(["fz","\u2744 CONGELATO"]),i.poison&&e.push(["p","\u2620 AVVELENATO"+(i.poison>1?" "+i.poison:"")]),i.locked&&e.push(["lk","\u{1F512} SIGILLATO"]),i.shield&&e.push(["sh","\u2726 SCUDO"]),i.burn&&e.push(["bn","\u{1F525} BRUCIATO"]),e}const Pn=new Map;function bt(i,e,t=""){if(!i||!i.fig)return;let a=Pn.get(i);a||(a=document.createElement("div"),ve("floaters").appendChild(a),Pn.set(i,a)),a.className="scall "+t,a.textContent=e,a.style.animation="none",a.offsetWidth,a.style.animation="",a._until=performance.now()+1900}function j_(){const i=performance.now();for(const[e,t]of Pn){if(!x.field.me.includes(e)&&!x.field.opp.includes(e)||i>t._until){t.remove(),Pn.delete(e);continue}const a=e.fig.chest();a.y+=.55;const[r,s]=Tn(a);t.style.transform=`translate(${r}px,${s}px) translate(-50%,-100%)`}}function q_(){const i=new Set;for(const e of["me","opp"])for(const t of x.field[e]){if(!t)continue;i.add(t);let a=Rn.get(t);a||(a=document.createElement("div"),a.className="badge",ve("floaters").appendChild(a),Rn.set(t,a));const r=t.fig.base.clone();r.z+=e==="me"?.53:.84;const[s,o]=Tn(r),n=et(t),l=ca(t),c=n>t.card.atk?" buff":n<t.card.atk?" debuff":"",h=l>t.card.def?" buff":l<t.card.def?" debuff":"";let u=`<span class="${t.pos==="A"?"on":""} a${c}">\u2694 ${n}</span><span class="${t.pos==="D"?"on":""} g${h}">\u{1F6E1} ${l}</span>${t.formula?'<span class="f">\u25C8</span>':""}`;const d=(t.relics||[]).filter(v=>v.card.categoria==="EQUIPAGGIAMENTO");d.length&&(u+=d.map(v=>`<span class="eq">\u2726 ${v.card.nome.split(" ").slice(0,2).join(" ")}</span>`).join(""));const f=X_(t),g=f.length?`<div class="sts">${f.map(([v,m])=>`<span class="st ${v}">${m}</span>`).join("")}</div>`:"";u+=g,a._h!==u&&(a.innerHTML=u,a._h=u),a.classList.toggle("hasst",f.length>0),a.style.transformOrigin="top center",a.style.transform=`translate(${s}px,${o}px) translate(-50%,0) scale(${Math.min(1,window.innerHeight/(e==="opp"?475:395),window.innerWidth/680)})`,a.style.opacity=t.fig.u.dissolve.value>.5?0:1,a.style.setProperty("--c",Wa(ft[t.card.tipo[0]]))}for(const[e,t]of Rn)i.has(e)||(t.remove(),Rn.delete(e))}const hi=(i,e)=>ne.job(i,e),pt=(i,e,t)=>new L(i,e,t),hf=()=>Math.tan(tr.degToRad(Ft.fov)/2);function uf(i){for(const e of hs)e.alphaT=!i||i.has(e)?1:0}function df(i){Zi=1,ve("hud").classList.add("action"),ve("skip").classList.remove("hidden"),uf(i),x.focus=[...i],Ht(null)}async function In(){const i=(x.focus||[]).filter(t=>hs.has(t));ri.tpos.copy(xr),ri.tlook.copy(ns),uf(null),ve("fx-label").classList.add("hidden");const e=i.map(t=>[t.scale,t.stage.clone()]);await hi(.45,t=>{const a=vr(t);i.forEach((r,s)=>{r.scale=e[s][0]+(1-e[s][0])*a,r.stage.copy(e[s][1]).multiplyScalar(1-a)})}),i.forEach(t=>{t.scale=1,t.stage.set(0,0,0),t.offset.set(0,0,0)}),ve("hud").classList.remove("action"),ve("skip").classList.add("hidden"),Zi=1,x.focus=[]}ve("skip").addEventListener("pointerdown",i=>{i.stopPropagation(),Zi=Math.max(Zi,5)}),_r.addEventListener("pointerdown",()=>{x&&x.focus&&x.focus.length&&(Zi=Math.max(Zi,5))},!0);function Y_(i){const e=hf()*Ft.aspect,t=Math.max(4.8,2.6/(e*2)*1.1);ri.tpos.set(i.x*.6,1.9,i.z+t),ri.tlook.set(i.x,1,i.z)}function $_(i,e,t){const a=e.clone().sub(i).setY(0),r=a.length();a.normalize();const s=pt(a.z,0,-a.x).clone().negate(),o=a.clone().negate(),n=tr.degToRad(t==="Onda"?58:28),l=i.clone().add(e).multiplyScalar(.5),c=hf()*Ft.aspect,h=r*Math.cos(n)+3.4,u=Math.max(4.8,h/(2*c)*1.04+r*Math.sin(n)*.45),d=s.multiplyScalar(Math.cos(n)).add(o.multiplyScalar(Math.sin(n))).normalize();ri.tpos.copy(l).addScaledVector(d,u),ri.tpos.y=2.15,ri.tlook.copy(l).setY(1.2),ri.tpos.addScaledVector(d,.4)}function lh(i){Eh=Math.max(Eh,performance.now()+i*1e3)}function ch(i="#c01020",e=1){const t=ve("vig");t&&(t.style.setProperty("--c",i),t.style.opacity=String(.55*e),t.classList.remove("go"),t.offsetWidth,t.classList.add("go"))}let Ln;function Z_(){if(Ln)return Ln;const i=document.createElement("canvas");i.width=i.height=256;const e=i.getContext("2d");e.translate(128,128);const t=e.createRadialGradient(0,0,4,0,0,90);t.addColorStop(0,"rgba(255,255,255,.9)"),t.addColorStop(.35,"rgba(255,255,255,.25)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.beginPath(),e.ellipse(0,0,60,26,0,0,7),e.fill(),e.strokeStyle="#fff",e.shadowColor="#fff",e.shadowBlur=10;for(let a=0;a<9;a++){let r=a/9*6.283+Math.random()*.4,s=10,o=0,n=0;for(e.lineWidth=4,e.beginPath(),e.moveTo(0,0);s<120;)s+=12+Math.random()*10,r+=(Math.random()-.5)*.6,o=Math.cos(r)*s,n=Math.sin(r)*s*.55,e.lineTo(o,n),e.lineWidth=Math.max(1,e.lineWidth-.5);e.stroke()}return Ln=new ii(i),Ln}function ff(i,e,t,a){const r=ne.groundDisc(Z_(),e,.1,i.clone().setY(.03),1);return r.renderOrder=7,ne.job(a,s=>{const o=Math.min(1,s*4);r.scale.setScalar(.1+t*vr(o)),r.material.opacity=s<.7?1:(1-s)/.3},()=>ne.kill(r)),r}let pf=0;async function so(i){const e=pf++>0;x.busy=!0,De();const t=i.fig,a=ft[i.card.tipo[0]],r=Kt(i.side,i.idx);t.u.dissolve.value=1,t.scale=1,i.cardMesh.material.emissiveIntensity=1,df(new Set([t])),Y_(r.clone().setZ(r.z+.3)),e&&(Zi=1/.55),ff(r,a,3.4,2.6),ne.flash(r.clone().setY(.1),a,1.6),ne.shake=.25;for(let o=0;o<26;o++)ne.add.emit(r.clone().add(pt((Math.random()-.5)*1.4,.05,(Math.random()-.5)*.6)),pt((Math.random()-.5)*.8,1.5+Math.random()*2,0),Math.random()<.5?16752704:a,.12,.9);hh(r,a,3.6,1.35),await kt(.35),ne.summon(r,a,2),F_(i.card,i.pos);const s=(t.h||2)*1.05;await hi(1,o=>{const n=vr(o);t.u.dissolve.value=Math.max(0,1-o*1.6),t.offset.y=-s*(1-n),t.scale=1+.85*n;for(let l=0;l<3;l++)ne.norm.emit(r.clone().add(pt((Math.random()-.5)*1.6,.05,(Math.random()-.5)*.5)),pt((Math.random()-.5)*1.2,Math.random()*1.4,(Math.random()-.5)*.4),3813416,.35,.9);Math.random()<.6&&ne.add.emit(r.clone().add(pt((Math.random()-.5)*1.2,Math.random()*s*n,0)),pt(0,1.2,0),Math.random()<.5?16760944:a,.1,.7)}),t.offset.y=0,t.u.dissolve.value=0,lh(.07),ne.shockwave(r,a,4.2,.7),ne.shake=.5,ne.flash(t.chest(),a,2.4),ne.burst(r.clone().add(pt(0,.1,0)),6969928,50,3,.35,{norm:!0,g:1}),await kt(.55),i.cardMesh.material.emissiveIntensity=.08,ve("title").classList.add("hidden"),await In(),ne.shockwave(r,a,3.2,.5),x.busy=!1,De()}async function Oi(i){const e=i.fig;if(/Se viene distrutta: l'avversario scarta 1 carta a caso/.test(i.card.effetto)){const s=i.side==="me"?x.oppHand:x.hand;if(s.length){const o=s.splice(Math.floor(Math.random()*s.length),1)[0];x.oss[Dt(i.side)].push(o),he(e.chest(),"SCARTO: "+o.nome.split(",")[0],"small")}}const t=ft[i.card.tipo[0]],a=e.base.clone(),r=(e.h||2)*e.scale;await hi(.16,s=>{e.u.flash.value=s,e.offset.x=(Math.random()-.5)*.08}),lh(.06),ne.shatter(e.root.position,r,t),ff(a,16719904,2.6,1.4),await hi(.95,s=>{e.u.dissolve.value=Math.max(.001,s),e.u.flash.value=.8*(1-s),e.offset.set(0,-s*s*r*.6,0);for(let o=0;o<3;o++)ne.norm.emit(a.clone().add(pt((Math.random()-.5)*1,Math.random()*r*(1-s),(Math.random()-.5)*.4)),pt((Math.random()-.5)*.5,.8+Math.random(),0),2762274,.3,1.2);Math.random()<.7&&ne.add.emit(a.clone().add(pt((Math.random()-.5)*.9,.3+Math.random()*r*.8,0)),pt(0,-2.2-Math.random()*1.5,0),Math.random()<.5?13691135:16724032,.16,.5)}),to(i)}let mf;function hh(i,e,t,a,r=!1){mf??=Ci(384,384,o=>{o.translate(192,192),o.strokeStyle="#fff",o.shadowColor="#fff",o.shadowBlur=5;for(const n of[108,147,156])o.lineWidth=n===147?4:1.6,o.beginPath(),o.arc(0,0,n,0,Math.PI*2),o.stroke();for(let n=0;n<24;n++)o.rotate(Math.PI/12),o.beginPath(),o.moveTo(-12,126),o.lineTo(0,n%3?141:176),o.lineTo(12,126),o.lineTo(0,n%3?110:74),o.closePath(),o.stroke()});const s=ne.groundDisc(mf,e,t,i);s.position.y=.18,ne.job(a,o=>{const n=r?1-o:o;s.scale.setScalar(t*(.22+.78*vr(n))),s.rotation.z=o*1.35,s.material.opacity=Math.sin(Math.PI*o)*.93},()=>ne.kill(s))}async function gf(i,e,t,a=[]){const r=t.vfx,s=Dt(i.side),o=i.fig.base.clone(),n=e[0]?e[0].fig.base.clone():pt(o.x,0,s==="me"?vi.me.tana:vi.opp.tana),l=n.clone().sub(o).setY(0).normalize(),c=new Set([i.fig,...e.map(T=>T.fig),...a]);df(c);const h=.8,u=o.clone().addScaledVector(l,-h),d=n.clone().addScaledVector(l,h);$_(u,d,t.shape);const f=e.map(T=>T.fig),g=1.6;await hi(.42,T=>{const R=vr(T);i.fig.stage.copy(l).multiplyScalar(-h*R),i.fig.scale=1+(g-1)*R,f.forEach(I=>{I.stage.copy(l).multiplyScalar(h*R),I.scale=1+(g-1)*R})});const v=(e[0]?e[0].fig:{chest:()=>d.clone().setY(.9)}).chest(),m=!t.formula&&["rock_eruption","feral_claws","steel_slash","bone_quake","strike"].includes(r.fx),p=m?Math.min(u.distanceTo(d)*.42,2.3):.3;if(i.formula&&i.formula.mesh){const T=i.formula.mesh;T.material.map=Ks(i.formula.card),T.material.emissiveMap=T.material.map,T.material.emissiveIntensity=.6,T.material.needsUpdate=!0}hh(u,r.color,3.3,.46,!0);const y=l.dot(new L(1,0,0).applyQuaternion(Ft.quaternion))*(i.fig.mesh.scale.x<0?-1:1),S=m?.34:.17;await hi(.22,T=>{const R=T*T*(3-2*T);i.fig.spring=-.115*R,i.fig.u.lunge.value=i.fig.lean-y*1.5*R,i.fig.offset.copy(l).multiplyScalar(-.35*R),i.fig.offset.y=m?0:.2*R});const M=ne.play(r.fx,{from:i.fig.chest(),to:v,color:r.color,variant:r.variant,atk:t.atk,targets:e.length?e.map(T=>T.fig.chest()):[v],dir:l}),U=hi(.28,T=>{const R=vr(T);i.fig.spring=-.115*(1-R)+.065*Math.sin(Math.PI*T),i.fig.u.lunge.value=i.fig.lean+y*(-1.5+3.4*R),i.fig.offset.copy(l).multiplyScalar(-.35+(p+.35)*R),i.fig.offset.y=(m?0:.2)*(1-R)+S*Math.sin(Math.PI*T);for(let I=0;I<3;I++)ne.add.emit(i.fig.chest().add(pt((Math.random()-.5)*.4,(Math.random()-.5)*.6,(Math.random()-.5)*.4)),l.clone().multiplyScalar(-1.5),r.color,.16,.35)});await M;for(const T of e.length?e.map(R=>R.fig.chest()):[v]){hh(T,r.color,t.atk>=1500?3.9:2.7,.58);for(let R=0;R<16;R++){const I=Math.PI*R/8;ne.add.emit(T.clone(),pt(Math.sin(I)*3,1+2*(R%3),Math.cos(I)*3),R%4?r.color:16770741,.095,.35)}}{const T=t.atk>=1500,R=Math.min(1.6,Math.max(.65,(t.atk||900)/1100));if(lh(Math.min(.11,.045+(t.atk||800)/3400*.065)),ne.shake=Math.min(.95,.38+(t.atk||800)/2600*.52),Ut.impact(R,!e.length),ne.doubleShockwave(v.clone().setY(0),r.color,T?4.8:3.5),ne.flash(v,16777215,T?2.6:1.8),e.length)T&&(ch(Wa(r.color),.6),Ca=.7);else{ch("#d01020",1),Ca=1;const I=ve("plate-"+s);I&&(I.classList.remove("direct"),I.offsetWidth,I.classList.add("direct"))}}for(const T of e){T.fig.u.flash.value=Math.max(T.fig.u.flash.value,.6);const R=T.pos==="D"||T.shield,I=l.clone().multiplyScalar(R?.18:.55);hi(.4,E=>{const w=Math.sin(Math.PI*Math.sqrt(E))*(1-E)*1.6;T.fig.offset.copy(I).multiplyScalar(w),T.fig.spring=-(R?.07:.15)*w,T.fig.offset.y=R?0:.18*w})}await Promise.all([U,kt(.4)]),await hi(.25,T=>{const R=T*T*(3-2*T);i.fig.offset.copy(l).multiplyScalar(p*(1-R)),i.fig.u.lunge.value=i.fig.lean+y*1.9*(1-R),i.fig.spring=-.055*Math.sin(T*Math.PI)}),i.fig.spring=0,i.fig.offset.set(0,0,0),i.fig.u.lunge.value=i.fig.lean}async function Un(i,e){if(ro((i.side==="me"?"Tu: ":"Avv: ")+i.card.nome.split(",")[0]+(e?" attacca "+e.card.nome.split(",")[0]:" ATTACCO DIRETTO!"),e?"warn":"dmg"),!e||et(i)>=1800){const n=xr.clone().lerp(ns,.14);ri.tpos.copy(n),setTimeout(()=>{(!x.focus||!x.focus.length)&&ri.tpos.copy(xr)},520)}x.busy=!0,x.sel=null,De(),Ht(null);const t=io(i),a=Dt(i.side);let r=e?[e]:[];if(e&&t.shape==="Onda"&&(r=[e,x.field[a][e.idx-1],x.field[a][e.idx+1]].filter(Boolean)),await sx(i,e)){i.attacked=!0,await In(),x.busy=!1,De(),Li();return}if(await gf(i,r,t),!e){const n=i.fig.chest().add(pt(0,0,a==="me"?2.5:-2.5));x.an[a]-=t.atk,ne.fx_damage(n,16721976),he(n,"-"+t.atk)}const s=new Set;let o=0;if(r.forEach((n,l)=>{const c=ao(i,n,t,l===0);if(c.veil){n.poison=3,he(n.fig.chest(),"VELENO","small good");return}c.bonus&&he(i.fig.chest(),"+"+c.bonus+" CICLO","small good"),c.destroyDef&&s.add(n),c.destroyAtt&&s.add(i),c.dmgDefOwner&&(x.an[n.side]-=c.dmgDefOwner,ne.fx_damage(n.fig.chest(),16721976),he(n.fig.chest(),"-"+c.dmgDefOwner)),c.dmgAttOwner&&(x.an[i.side]-=c.dmgAttOwner,ne.fx_damage(i.fig.chest(),16721976),he(i.fig.chest(),"-"+c.dmgAttOwner)),c.shieldAbsorbDef&&(n.shield=!1,n.dawnShield=!1,ne.flash(n.fig.chest(),16769136,2.6),bt(n,"\u2726 SCUDO ASSORBE","sh")),c.shieldAbsorbAtt&&(i.shield=!1,i.dawnShield=!1,ne.flash(i.fig.chest(),16769136,2.6),bt(i,"\u2726 SCUDO ASSORBE","sh")),!c.dmgDefOwner&&!c.dmgAttOwner&&!c.destroyDef&&!c.shieldAbsorbDef&&he(n.fig.chest(),"RESPINTO","small"),c.destroyDef&&t.formula&&/guadagni 500 Anima/.test(t.formula.effetto)&&(o+=500)}),ox(i,r,s),o&&(x.an[i.side]+=o,ne.fx_heal(i.fig.chest()),he(i.fig.chest(),"+"+o,"good")),i.extraAtk?(i.extraAtk=!1,i.attacked=!1,he(i.fig.chest(),"2\xB0 ATTACCO \xB7 FOLGORE","small good")):i.attacked=!0,i.atkTemp=i.atkTemp||0,i.formula&&(i.formula.charges--,i.formula.charges<=0)){const n=i.formula;i.formula=null,x.occ[i.side][n.slot]=null,x.oss[i.side].push(n.card),Mn(i.side,n.card.tipo[0]),ne.flash(n.mesh.position,10186239,1),rt.remove(n.mesh),rt.remove(n.link)}De(),await kt(.35),await Promise.all([...s].map(n=>Oi(n))),await In(),x.busy=!1,De(),Li()}const vf=[{label:"FUOCO \xB7 Vampata",att:"Cinerion, Titano di Brace",as:"me",tgt:"Serakoth"},{label:"GHIACCIO \xB7 Brina",att:"Veskara, Tessitrice di Brina",as:"me",tgt:"Abyssarc"},{label:"FULMINE \xB7 Folgore",att:"Kerzath, Pilastro del Fulmine",as:"me",tgt:"Vornakil"},{label:"ROCCIA \xB7 Terra",att:"Vornakil",as:"me",tgt:"Serakoth"},{label:"MAROSO \xB7 Acqua",att:"Abyssarc",as:"opp",tgt:"Vornakil"},{label:"OMBRE \xB7 Buio",att:"Lacrimora",as:"opp",tgt:"Vornakil"},{label:"ARTIGLI \xB7 Bestia",att:"Myrmorax",as:"me",tgt:"Serakoth"},{label:"BRINA \xB7 Congelato",att:"Serakoth",as:"opp",tgt:"Vornakil"},{label:"DARDO \xB7 Lancia Brina",att:"Veskara, Tessitrice di Brina",as:"me",f:"Lancia di Brina",tgt:"Abyssarc"},{label:"DARDO \xB7 Raggio Alba",att:"Veskara, Tessitrice di Brina",as:"me",f:"Raggio dell'Alba",tgt:"Abyssarc"},{label:"ONDA \xB7 Eclisse",att:"Veskara, Tessitrice di Brina",as:"me",f:"Onda d'Eclisse",tgt:"Abyssarc",multi:["Corazzon","Serakoth"]},{label:"VELO \xB7 Spore",att:"Veskara, Tessitrice di Brina",as:"me",f:"Nube di Spore",tgt:"Abyssarc"}];async function _f(i){var e;if(x.busy||x.over)return;x.busy=!0,x.sel=null,De(),(e=ve("fxmenu"))==null||e.classList.add("hidden");const t=[],a=(c,h,u)=>{const d=new Jc(vt[c],h);return d.base.copy(Kt(h,u)),t.push(d),{fig:d,side:h,card:vt[c]}},r=Dt(i.as),s=a(i.att,i.as,2),o=[a(i.tgt,r,2)];i.multi&&(o.push(a(i.multi[0],r,1)),o.push(a(i.multi[1],r,3)));const n=i.f?vt[i.f]:null;s.formula=n?{card:n,mesh:null}:null;const l={vfx:Xd(vt[i.att],n),formula:n,shape:n?ba(n):null};await kt(.1),await gf(s,o,l),await kt(.2),await In(),t.forEach(c=>c.dispose()),x.busy=!1,De()}function J_(){if(!Yd)return;const i=ve("fxmenu");vf.forEach(e=>{const t=document.createElement("button");t.textContent=e.label,t.addEventListener("pointerdown",a=>{a.stopPropagation(),_f(e)}),i.appendChild(t)}),ve("btn-fx").addEventListener("pointerdown",e=>{e.stopPropagation(),x.busy||i.classList.toggle("hidden")})}function Li(){if(x.an.me>0&&x.an.opp>0)return!1;x.over=!0;const i=ve("banner"),e=x.an.opp<=0&&x.an.me>0;if(ci){try{localStorage.setItem("nekrovahl_esito",JSON.stringify({sfida:Jt.get("sfida")||"sevrin",leader:x.leader||null,esito:e?"vittoria":"sconfitta",turni:x.turn,t:Date.now()}))}catch{}return i.innerHTML=(e?"VITTORIA":"SONNO")+(e&&x.leader?`<small>Hai trascritto ${x.leader.split(",")[0]}</small>`:"")+"<small>Tocca per tornare alla mappa</small>",i.classList.remove("hidden"),i.onpointerdown=()=>{location.href="index.html?ritorno=1"},De(),!0}return i.innerHTML=(x.an.opp<=0?"VITTORIA":"SCONFITTA")+"<small>Tocca per ricominciare</small>",i.classList.remove("hidden"),i.onpointerdown=()=>Kc(),De(),!0}const K_=["NORMALE","EFFETTO","MAGO","SPOGLIA","RITO","AMALGAMA","MUTAZIONE"];function Gt(i){return!!i&&i.atk!=null&&K_.includes(i.categoria)}const us={me:pt(-4.15,0,1.6),opp:pt(4.15,0,-1.6)},Qi=(i,e)=>x.oss[i].push(e),ti=i=>i==="me"?x.hand:x.oppHand,Xa=i=>i==="me"?x.deck:x.oppDeck;function ui(i){const e=[...i.card.tipo];if(i.card.categoria==="SPOGLIA")for(const t of i.relics||[])e.push(t.card.tipo[0]);return e}function uh(i){const e=x.terr&&x.terr[i.side];if(!e)return 0;const t=/guadagnano (\d+) Assalto/.exec(e.card.effetto),a=t?+t[1]:300;return e.card.tipo[0]==="VUOTO"?i.card.categoria==="SPOGLIA"?a:0:ui(i).some(r=>e.card.tipo.includes(r))?a:0}function xf(i,e,t){let a=0;if(i.card.equip)a=t==="a"?i.card.equip.atk||0:i.card.equip.def||0;else{const s=/\+(\d+) Assalto/.exec(i.card.effetto||""),o=/\+(\d+) Guardia/.exec(i.card.effetto||"");a=t==="a"?s?+s[1]:0:o?+o[1]:0}const r=/Affinità (\w+): bonus ×1,5/.exec(i.card.effetto||"");return r&&ui(e).includes(r[1])&&(a=Math.round(a*1.5)),a}function dh(i){if(!i)return[];const e=[...ui(i)];return i.card.archetipo&&i.card.archetipo!=="Generica"&&e.push("A:"+i.card.archetipo),e.filter(t=>t!=="VUOTO")}function fh(i){const e=x.field[i.side];let t=[i];for(const a of dh(i)){const r=[i];for(let s=i.idx-1;s>=0&&dh(e[s]).includes(a);s--)r.unshift(e[s]);for(let s=i.idx+1;s<5&&dh(e[s]).includes(a);s++)r.push(e[s]);r.length>t.length&&(t=r)}return t}function Q_(i){const e=fh(i).length;return e>=3?400:e===2?200:0}function ex(i){let e=uh(i)+Q_(i);i.poison&&x.field[Dt(i.side)].some(t=>t&&!t.locked&&t.card.nome==="Strega dei Rovi")&&(e-=300);for(const t of i.relics||[])e+=xf(t,i,"a");return/Se ha 2 o più Impronte diverse: \+300 Assalto/.test(i.card.effetto||"")&&new Set((i.relics||[]).map(t=>t.card.tipo[0])).size>=2&&(e+=300),e}function tx(i){let e=uh(i);ui(i).includes("LUCE")&&x.field[i.side].some(t=>t&&!t.locked&&t.card.nome==="Cavaliere della Lanterna")&&(e+=200);for(const t of i.relics||[])e+=xf(t,i,"d");return x&&x.field&&ui(i).includes("BUIO")&&x.field[i.side].some(t=>t&&t!==i&&t.pos==="D"&&t.card.slug==="ostrakhel")&&(e+=300),e}function _i(i){for(let e=0;e<5;e++)if(!x.occ[i][e]&&!x.trap[i][e])return e;return-1}function yf(i){const e=ve("terrain-pill");if(!e)return;if(!i){e.classList.add("hidden"),e.textContent="";return}const t=(i.tipo||[]).join("/");e.textContent="\u2726 TERRENO ATTIVO: "+i.nome+(t?" ("+t+" +300)":""),e.classList.remove("hidden")}async function Dn(i,e){const t=x.terr[i];t&&(rt.remove(t.mesh),Qi(i,t.card)),x.terreno=e,yf(e),yr.applyTerrainCard(e),ro("TERRENO ATTIVATO: "+e.nome+" ("+(e.tipo||[]).join("/")+")","good");const a=la(e,us[i].clone(),!1,!1,!0);i==="opp"&&(a.rotation.z=Math.PI),x.terr[i]={card:e,mesh:a};const r=ft[e.tipo[0]]||16777215;he(us[i].clone().setY(.6).setX(i==="me"?-3.2:3.2),"TERRENO \xB7 "+e.nome.toUpperCase(),"small good"),await ne.fx_terreno(r,us[i])}async function oo(i,e){const t=ti(i),a=t[e];if(!a||x.over)return!1;const r=s=>i==="me"&&Nt(s);if(i==="opp"&&a.categoria!=="INSIDIA"&&await zn(a,"opp"),a.categoria==="TERRENO"){const s=x.terr[i]&&x.terr[i].card.nome;return t.splice(e,1),x.sel=null,s&&he(us[i].clone().setY(.9).setX(i==="me"?-3.2:3.2),"SOSTITUISCE "+s.toUpperCase()+" \u2192 OSSARIO","small"),await Dn(i,a),De(),r(`${s?`1 Terreno per lato: ${s} va all'Ossario. `:""}${a.nome}: mostri ${a.tipo.join("/")} +${uh({side:i,card:{tipo:a.tipo,categoria:""},relics:[]})||300} Assalto e Guardia`),!0}if(a.categoria==="INSIDIA"){const s=_i(i);if(s<0)return r("Zone Occulte piene"),!1;if(!x.cr[i].length)return r("Un'Insidia costa 1 Cristallo qualsiasi: non ne hai"),!1;Qc(i,"-",0,1),t.splice(e,1),x.sel=null;const o=la(a,Ri(i,s),!0,!1,!0);return i==="opp"&&(o.rotation.z=Math.PI),x.trap[i][s]={card:a,mesh:o,turn:x.turn},ne.flash(Ri(i,s).setY(.2),9055202,1.4),De(),r(a.nome+" occultata (1 Cristallo): si attiva dal turno avversario"),!0}return a.categoria==="ARCANO"?(t.splice(e,1),await mh(i,a)?(Qi(i,a),x.sel=null,De(),!0):(t.splice(e,0,a),De(),!1)):!1}async function ph(i,e){const t=ti(i),a=t[e];if(!a||a.categoria!=="ARCANO"||a.sottotipo!=="LAMPO")return!1;const r=_i(i);if(r<0)return i==="me"&&Nt("Zone Occulte piene"),!1;t.splice(e,1),i==="me"&&(x.sel=null);const s=la(a,Ri(i,r),!0,!1,!0);return i==="opp"&&(s.rotation.z=Math.PI),x.trap[i][r]={card:a,mesh:s,turn:x.turn,lampo:!0},ne.flash(Ri(i,r).setY(.25),ft[a.tipo[0]]||16770720,1.6),De(),i==="me"&&Nt(a.nome+" occultato (Lampo): si attiva anche nel turno avversario"),!0}function ix(i,e){return window.__autoLampo?Promise.resolve(!0):new Promise(t=>{const a=ve("pay");a.innerHTML=`<div class="ph">REPLICA LAMPO</div><div class="pn">${i.nome}</div><div class="pc">Proteggi ${e.card.nome.split(",")[0]} e guadagna +500 Anima?</div><button data-k="1">ATTIVA LAMPO</button><button class="no" data-k="0">Non ora</button>`,a.classList.remove("hidden"),a.onpointerdown=r=>{r.stopPropagation();const s=r.target.closest("button");s&&(a.classList.add("hidden"),t(s.dataset.k==="1"))}})}async function mh(i,e,t=null){const a=e.effetto,r=l=>i==="me"&&Nt(l),s=pt(0,.5,i==="me"?1.2:-1.2),o=ft[e.tipo[0]]||11567359,n=async l=>{Ht(e),he(s,"ARCANO \xB7 "+e.nome.toUpperCase(),"small good"),await ne.fx_arcano(s,l||s,o)};if(/pesca 2 carte/i.test(a)){const l=Xa(i);if(!l.length)return r("Mazzo vuoto"),!1;await n(s);for(let c=0;c<2&&l.length;c++)ti(i).push(l.shift());return/guadagni anche 200 Anima/i.test(a)&&x.oss[i].some(Gt)&&(x.an[i]+=200,ne.fx_heal(s),he(s,"+200","good")),r(e.nome+": peschi 2 carte"),!0}if(/Scegli 1 tuo mostro LUCE/.test(a)){const l=t||x.field[i].filter(c=>c&&ui(c).includes("LUCE")).sort((c,h)=>et(h)-et(c))[0];return l?(await n(l.fig.chest()),l.protect=!0,x.an[i]+=500,ne.fx_heal(l.fig.chest()),he(l.fig.chest(),"+500","good"),he(l.fig.chest(),"INDISTRUTTIBILE \xB7 +500 ANIMA","small good"),De(),await kt(.3),!0):(r("Serve un tuo mostro LUCE sul Terreno"),!1)}if(/evocalo (in una tua Tana libera, |sul Terreno )in Guardia/i.test(a)){const l=x.field[i].findIndex(d=>!d),c=/4 o meno Occhi/i.test(a)?4:99,h=x.oss[i].map((d,f)=>[d,f]).filter(([d])=>Gt(d)&&d.categoria!=="MUTAZIONE"&&(d.occhi||0)<=c).sort((d,f)=>f[0].atk-d[0].atk)[0];if(l<0||!h)return r(l<0?"Nessuna Tana libera":"Nessun mostro valido nel tuo Ossario"),!1;await n(Kt(i,l)),x.oss[i].splice(h[1],1);const u=Ii(i,l,h[0],"D");return await so(u),!0}if(e.slug==="altare_triplice_sacrificio"||/Offri 3 mostri che controlli/.test(a)){if(x.altareUsed)return r("Puoi attivare 1 solo Altare del Triplice Sacrificio per turno"),!1;const l=x.field[i].filter(Boolean);if(l.length<3)return r("Servono 3 mostri sul Terreno da offrire"),!1;const c=ti(i),h=Xa(i),u=c.findIndex(m=>Gt(m)&&(m.occhi||0)>=9),d=u<0?h.findIndex(m=>Gt(m)&&(m.occhi||0)>=9):-1;if(u<0&&d<0)return r("Nessun mostro con 9+ Occhi in mano o nel Mazzo"),!1;const f=u>=0?c.splice(u,1)[0]:h.splice(d,1)[0];x.altareUsed=!0,await n(s);for(const m of l.slice(0,3))he(m.fig.chest(),"TRIPLICE OFFERTA","small"),await Oi(m);const g=x.field[i].findIndex(m=>!m);if(g<0)return!1;await ne.fx_ritual(Kt(i,g),ft[f.tipo[0]]||16769680);const v=Ii(i,g,f,"A");return v.offered=3,await so(v),await En(v),x.over||await On(v),r(f.nome.split(",")[0]+" evocato tramite Altare del Triplice Sacrificio!"),!0}if(e.sottotipo==="RITUALE"||e.slug==="patto_sangue_rituale"){const l=ti(i),c=l.findIndex(p=>Gt(p)&&(p.categoria==="RITO"||(p.occhi||0)>=7));if(c<0)return r("Serve un mostro RITO (o 7+ Occhi) in mano"),!1;const h=l[c],u=h.occhi||7,d=[...x.field[i].filter(Boolean).map(p=>({kind:"field",u:p,lv:p.card.occhi||1})),...l.map((p,y)=>({kind:"hand",x:p,idx:y,lv:p.occhi||1})).filter(p=>p.idx!==c&&Gt(p.x))];if(d.reduce((p,y)=>p+y.lv,0)<u)return r(`Servono mostri con almeno ${u} Occhi totali da offrire`),!1;const f=[];let g=0;for(const p of d.sort((y,S)=>y.lv-S.lv))if(f.push(p),g+=p.lv,g>=u)break;l.splice(c,1),await n(s);for(const p of f)if(p.kind==="field")he(p.u.fig.chest(),"OFFERTA RITUALE","small"),await Oi(p.u);else{const y=l.indexOf(p.x);y>=0&&(l.splice(y,1),Qi(i,p.x))}const v=x.field[i].findIndex(p=>!p);if(v<0)return!1;await ne.fx_ritual(Kt(i,v),ft[h.tipo[0]]||14262527);const m=Ii(i,v,h,"A");return m.offered=f.length,await so(m),await En(m),x.over||await On(m),r(h.nome.split(",")[0]+" evocato tramite RITO!"),!0}if(e.sottotipo==="AMALGAMA"||e.slug==="amalgama_anime"){const l=ti(i),c=x.field[i].filter(Boolean),h=l.filter(m=>Gt(m));if(c.length+h.length<2)return r("Servono 2 mostri da fondere (Terreno o mano)"),!1;const u=x.abiss&&x.abiss[i]||[];let d=u.find(m=>m.categoria==="AMALGAMA");if(d?u.splice(u.indexOf(d),1):d=Object.values(vt).find(m=>m.categoria==="AMALGAMA")||Object.values(vt).find(m=>m.slug==="ostrakhel"),!d)return r("Nessun mostro Amalgama disponibile"),!1;const f=[];for(const m of c)f.length<2&&f.push({kind:"field",u:m,pos:m.fig.base.clone()});for(const m of h)f.length<2&&f.push({kind:"hand",x:m,pos:s.clone()});await n(s);for(const m of f)if(m.kind==="field")he(m.u.fig.chest(),"AMALGAMA","small"),await Oi(m.u);else{const p=l.indexOf(m.x);p>=0&&(l.splice(p,1),Qi(i,m.x))}const g=x.field[i].findIndex(m=>!m);if(g<0)return!1;await ne.fx_fusion(f[0].pos,f[1].pos,Kt(i,g),ft[d.tipo[0]]||11555071);const v=Ii(i,g,d,"A");return await so(v),await En(v),x.over||await On(v),r(d.nome.split(",")[0]+" fuso tramite AMALGAMA!"),!0}if(e.slug==="campana_vespro"||/Rintocco del Vespro/.test(a)){const l=Dt(i);await n(s);const c=x.trap[l].findIndex(Boolean);if(c>=0){const h=x.trap[l][c];x.trap[l][c]=null,rt.remove(h.mesh),ti(l).push(h.card),he(h.mesh.position.clone().setY(.5),"RINTOCCO \xB7 IN MANO","small good")}else if(x.terr[l]){const h=x.terr[l];x.terr[l]=null,rt.remove(h.mesh),ti(l).push(h.card),he(h.mesh.position.clone().setY(.5),"TERRENO IN MANO","small good")}for(const h of x.field[l])h&&(h.atkTemp=(h.atkTemp||0)-300,ne.flash(h.fig.chest(),10481880,1.8),he(h.fig.chest(),"-300 VENTO","small"));return r("Campana del Vespro: tutti i mostri avversari perdono 300 Assalto!"),!0}if(e.slug==="tempesta_cenere"||/Infliggi 500 danni all'Anima avversaria/.test(a)){const l=Dt(i);await n(s),x.an[l]-=500,ne.fx_damage(pt(0,.7,l==="me"?1.5:-1.5),16734750),he(pt(0,.9,l==="me"?1.5:-1.5),"-500");const c=x.field[l].filter(Boolean).sort((h,u)=>et(u)-et(h))[0];return c&&(c.atkTemp=(c.atkTemp||0)-300,c.burn=Math.max(c.burn||0,2),ne.flash(c.fig.chest(),16734750,2.2),bt(c,"\u{1F525} BRUCIATO \xB7 -300","bn")),De(),Li(),r("Tempesta di Cenere: -500 Anima e Bruciatura!"),!0}if(e.slug==="benedizione_alba"||/Guadagni 700 Anima/i.test(a)){await n(s),x.an[i]+=700,ne.fx_heal(s),he(s,"+700","good");const l=x.field[i].filter(Boolean).sort((c,h)=>et(h)-et(c))[0];return l&&(l.shield=!0,bt(l,"\u2726 SCUDO ATTIVO","sh"),ne.flash(l.fig.chest(),16770720,2.2)),De(),r("Benedizione dell'Alba: +700 Anima e Scudo!"),!0}if(e.slug==="folgore_sagrato"||/Distruggi 1 Arcano o Insidia avversaria/i.test(a)){const l=Dt(i);return await n(s),await ih(l),x.an[l]-=300,ne.fx_damage(pt(0,.7,l==="me"?1.5:-1.5),8448255),he(pt(0,.9,l==="me"?1.5:-1.5),"-300"),De(),Li(),r("Folgore del Sagrato: -300 Anima!"),!0}if(e.slug==="marea_glaciale"||/Congela 1 mostro avversario fino al prossimo turno/i.test(a)){const l=Dt(i);await n(s);const c=x.field[l].filter(Boolean).sort((h,u)=>et(u)-et(h))[0];c&&(c.frozen=!0,c.keepFrozen=!0,ne.flash(c.fig.chest(),7396607,2.4),bt(c,"\u2744 CONGELATO","fz"));for(const h of x.field[i])h&&ui(h).includes("ACQUA")&&(h.atkTemp=(h.atkTemp||0)+300,ne.flash(h.fig.chest(),7396607,1.8),he(h.fig.chest(),"+300 ACQUA","small good"));return De(),r("Marea Glaciale attivata!"),!0}if(e.slug==="eclissi_delle_tane"||/distruggi tutti i mostri sul Terreno/i.test(a)){await n(s);const l=[...x.field.me.filter(Boolean),...x.field.opp.filter(Boolean)];return await Promise.all(l.map(c=>Oi(c))),De(),r("Eclissi delle Tane: tutti i mostri distrutti!"),!0}if(e.slug==="riflusso_dell_anima"||/fai tornare in mano tutti i mostri sul Terreno/i.test(a)){await n(s);for(const l of["me","opp"])for(const c of[...x.field[l]])c&&(ti(l).push(c.card),to(c,!0));return De(),r("Riflusso dell'Anima: tutti i mostri tornano in mano!"),!0}return r("Questo Arcano non \xE8 ancora disponibile nel duello 3D"),!1}async function no(i,e,t){const a=ti(i),r=a[e];if(!r||!t)return!1;const s=r.categoria==="EQUIPAGGIAMENTO"||r.solo_maghi||r.equip&&r.equip.bersaglio==="MAGO",o=d=>i==="me"&&Nt(d);if(s&&t.card.categoria!=="MAGO")return o(r.nome.split(",")[0]+" si equipaggia solo su un MAGO"),!1;i==="opp"&&r&&await zn(r,"opp");const n=_i(i);if(n<0)return o("Zone Occulte piene"),!1;const l=r.equip&&r.equip.slot||(/^(TESTA|CORPO|ARMA|TOMO|SCUDO)/.exec(r.effetto||"")||[])[1];if(l&&t.relics.some(d=>(d.card.equip&&d.card.equip.slot||"")===l||(d.card.effetto||"").startsWith(l)))return o(t.card.nome.split(",")[0]+" ha gi\xE0 un equipaggiamento "+l),!1;a.splice(e,1),i==="me"&&(x.sel=null);const c=la(r,Ri(i,n),!1,!1,!0);i==="opp"&&(c.rotation.z=Math.PI);const h={card:r,mesh:c,slot:n,dur:r.categoria==="EQUIPAGGIAMENTO"?99:+(/Durabilità (\d)/.exec(r.effetto||"")||[0,3])[1],relic:!0};t.relics.push(h),x.occ[i][n]=h;const u=ft[r.tipo&&r.tipo[0]||"LUCE"]||15777888;return r.categoria==="EQUIPAGGIAMENTO"&&t.fig&&t.fig.setEquipAura&&t.fig.setEquipAura(u),(r.slug==="aegis_reliquiario"||/non può essere distrutto/.test(r.effetto||""))&&(t.shield=!0,bt(t,"\u2726 SCUDO ATTIVO","sh")),he(t.fig.chest(),(r.categoria==="EQUIPAGGIAMENTO"?"EQUIP \xB7 ":"RELIQUIA \xB7 ")+r.nome.toUpperCase(),"small good"),await ne.fx_reliquia(Ri(i,n),t.fig.chest(),u),De(),o(`${r.nome} su ${t.card.nome.split(",")[0]}: Assalto ${et(t)} \xB7 Guardia ${ca(t)}`),!0}function Mf(i,e){if(rt.remove(e.mesh),x.occ[i.side][e.slot]=null,i.relics=i.relics.filter(t=>t!==e),Qi(i.side,e.card),i.fig&&i.fig.setEquipAura){const t=i.relics.find(a=>a.card.categoria==="EQUIPAGGIAMENTO");i.fig.setEquipAura(t?ft[t.card.tipo&&t.card.tipo[0]||"LUCE"]||15777888:0)}}function ds(i){return!i||!x.abiss||x.active!==i.side||x.phase==="SCONTRO"||i.born>=x.turn?null:x.abiss[i.side].find(e=>(e.effetto||"").includes("Muta da \xAB"+i.card.nome+"\xBB"))||null}async function gh(i){const e=ds(i);if(!e)return;const t=x.busy;x.busy=!0;const a=i.side;x.abiss[a].splice(x.abiss[a].indexOf(e),1);const r=i.card,s=ft[e.tipo[0]],o=ne.fx_mutation(i.fig.chest(),s);await hi(.38,n=>{i.fig.scale=1-n*.75,i.fig.u.flash.value=n}),i.fig.dispose(),rt.remove(i.cardMesh),i.card=e,i.base=r,i.velUsed=!1,i.cardMesh=la(e,Kt(a,i.idx),!1,i.pos==="D"),a==="opp"&&(i.cardMesh.rotation.z+=Math.PI),i.fig=new Jc(e,a),i.fig.base.copy(Kt(a,i.idx)),i.fig.u.guard.value=i.pos==="D"?1:0,i.fig.scale=.25,await hi(.48,n=>{i.fig.scale=.25+.75*vr(n),i.fig.u.flash.value=1-n}),await o,he(i.fig.chest(),"MUTAZIONE \xB7 "+e.nome.split(",")[0].toUpperCase(),"small good"),/i tuoi mostri LUCE guadagnano 200 Assalto fino alla fine del turno/.test(e.effetto)&&x.field[a].forEach(n=>n&&ui(n).includes("LUCE")&&(n.atkTemp+=200,he(n.fig.chest(),"+200","small good"))),/1 volta per turno: fai tornare in mano 1 mostro avversario/.test(e.effetto)&&(i.velUsed=!0,await lo(a,()=>!0)),x.busy=t,a==="me"&&(x.sel=null),De()}async function lo(i,e){const t=Dt(i),a=x.field[t].filter(s=>s&&e(s)).sort((s,o)=>et(o)-et(s))[0];if(!a)return!1;ne.flash(a.fig.chest(),9429184,2.6),he(a.fig.chest(),"TORNA IN MANO","small"),await hi(.4,s=>{a.fig.offset.y=s*1.6,a.fig.alphaT=1-s});const r=a.base||a.card;return a.base&&x.abiss[t].push(a.card),to(a,!0),ti(t).push(r),De(),!0}function xi(i,e,t=null){if(t&&(t.card.slug==="aurelion_vahl"||/Non può essere bersaglio di Insidie/.test(t.card.effetto||"")||Va(t,"mantello_eclissi"))||x.field[Dt(i)].some(r=>r&&/I tuoi mostri LUCE non possono essere bersaglio di Insidie/.test(r.card.effetto||""))&&t&&ui(t).includes("LUCE"))return-1;const a=x.trap[i]||[];for(let r=0;r<5;r++){const s=a[r];if(s&&!s.lampo&&s.card.effetto&&e.test(s.card.effetto)&&s.turn<x.turn)return r}return-1}function ax(i,e){const t=x.trap[i]||[];for(let a=0;a<5;a++){const r=t[a];if(r&&r.lampo&&r.card.effetto&&e.test(r.card.effetto)&&r.turn<x.turn)return a}return-1}async function yi(i,e,t=12591176){const a=x.trap[i][e],r=a.mesh;if(!a.open){const s=Ks(a.card);r.material.map=s,r.material.emissiveMap=s,r.material.needsUpdate=!0}ch("#901030",.65),he(r.position.clone().setY(.5),(a.lampo?"LAMPO \xB7 ":"INSIDIA \xB7 ")+a.card.nome.toUpperCase(),"small"),Ht(a.card),await ne.fx_insidia(r.position,t),await kt(.25),(a.card.sottotipo||"")!=="PERSISTENTE"?(x.trap[i][e]=null,rt.remove(r),Qi(i,a.card)):a.open=!0}async function rx(i,e){const t=xi(i,/richiudi 1 Occhio aperto/);return t<0||!e||e.occhiAperti<=0?!1:(await yi(i,t,6955184),e.occhiAperti=Math.max(0,e.occhiAperti-1),he(e.mesh.position.clone().setY(.6),"SIGILLO DEL SONNO \xB7 -1 OCCHIO","small"),ne.flash(e.mesh.position.clone().setY(.3),6955184,2.2),De(),!0)}async function On(i){const e=i.side,t=Dt(e),a=i.card.effetto||"",r=Xa(e),s=ti(e);if(/^Se Richiamat[oa]: (guarda|rivelate) le prime (\d) carte/.test(a)){const l=+/prime (\d)/.exec(a)[1],c=r.splice(0,l),h=c.findIndex(u=>Gt(u)&&u.tipo.includes("LUCE")||/Arcano/.test(a)&&u.categoria==="ARCANO");if(ne.flash(i.fig.chest(),16773280,2.2),h>=0){const u=c.splice(h,1)[0];s.push(u),he(i.fig.chest(),e==="me"?"+ "+u.nome.split(",")[0].toUpperCase():"+1 CARTA","small good")}else he(i.fig.chest(),"NESSUNA CARTA ADATTA","small");r.push(...c),await kt(.4)}if(/Se Evocato: fai tornare in mano 1 mostro avversario con 3 o meno Occhi/.test(a)&&(await lo(e,l=>(l.card.occhi||0)<=3)||he(i.fig.chest(),"NESSUN BERSAGLIO","small")),i.card.slug==="ostrakhel"&&(i.offered||0)>0){const l=x.field[t].filter(Boolean).sort((c,h)=>et(h)-et(c))[0];l&&(he(l.fig.chest(),"OSTRAKHEL \u2192 OSSARIO","small"),await Oi(l))}if(i.card.slug==="solythra"){const l=x.oss[e].findIndex(c=>Gt(c)&&(c.tipo||[]).includes("LUCE"));if(l>=0){const c=x.oss[e].splice(l,1)[0];s.push(c),ne.fx_heal(i.fig.chest()),he(i.fig.chest(),"+ "+c.nome.split(",")[0].toUpperCase(),"small good")}}if(i.card.slug==="vaelstrom"){let l=0;for(;l<2&&await ih(t);)l++}if(i.card.slug==="aurelion_vahl")for(const l of x.field[t])l&&(l.atkTemp=(l.atkTemp||0)-500,ne.flash(l.fig.chest(),16770720,2.2),he(l.fig.chest(),"-500 ECLISSI","small"));if(i.card.slug==="vorthun"){const l=x.field[t].filter(c=>c&&(c.card.occhi||0)<=3).sort((c,h)=>et(h)-et(c))[0];l&&(he(l.fig.chest(),"VORTHUN DIVORA","small"),await Oi(l))}const o=xi(t,/Se un mostro avversario viene Evocato/,i);o>=0&&!x.over&&x.field[e].includes(i)&&(await yi(t,o),i.pos="D",i.locked=!0,i.fig.u.guard.value=1,i.cardMesh.rotation.z=(e==="opp"?Math.PI:0)+Math.PI/2,he(i.fig.chest(),"GUARDIA \xB7 BLOCCATO","small"));const n=xi(t,/Sigilla quel mostro/i,i);n>=0&&!x.over&&x.field[e].includes(i)&&(await yi(t,n,10178047),i.locked=!0,x.an[e]-=300,ne.fx_damage(i.fig.chest(),10178047),he(i.fig.chest(),"-300"),bt(i,"\u{1F512} SIGILLATO","lk"),De(),Li()),De()}async function sx(i,e){const t=Dt(i.side);if(e&&ui(e).includes("LUCE")){const r=ax(t,/Scegli 1 tuo mostro LUCE/);if(r>=0){const s=x.trap[t][r],o=ao(i,e,io(i),!0).destroyDef;if(t==="opp"?o:await ix(s.card,e)){const n=s.mesh,l=Ks(s.card);n.material.map=l,n.material.emissiveMap=l,n.material.needsUpdate=!0,x.trap[t][r]=null,rt.remove(n),Qi(t,s.card),await mh(t,s.card,e)}}}{const r=xi(t,/Congela l'attaccante/,i);if(r>=0)return await yi(t,r,4172031),i.frozen=!0,i.keepFrozen=!0,bt(i,"\u2744 CONGELATO","fz"),e&&(e.shield=!0,bt(e,"\u2726 SCUDO","sh")),!0;const s=xi(t,/nega l'attacco e quel mostro perde 500/,i);if(s>=0)return await yi(t,s,16056154),i.atkTemp=(i.atkTemp||0)-500,ne.flash(i.fig.chest(),16056154,2.4),he(i.fig.chest(),"-500 FOLGORE","small"),!0;const o=xi(t,/metà dell'Assalto dell'attaccante/,i);if(o>=0){await yi(t,o,10178047);const d=Math.floor(et(i)/2);return x.an[i.side]-=d,ne.fx_damage(i.fig.chest(),10178047),he(i.fig.chest(),"-"+d),De(),Li(),!0}const n=xi(t,/effetti sono annullati e non può attaccare/,i);if(n>=0)return await yi(t,n,9055202),i.locked=!0,bt(i,"\u{1F512} SIGILLATO","lk"),!0;const l=xi(t,/annulla l'attacco e il mostro attaccante perde/i,i);if(l>=0)return await yi(t,l,14260808),i.atkTemp=(i.atkTemp||0)-400,ne.flash(i.fig.chest(),14260808,2.2),he(i.fig.chest(),"-400 AGGUATO","small"),!0;const c=e?xi(t,/dona Scudo al tuo mostro/i,i):-1;if(c>=0)return await yi(t,c,9429247),e.shield=!0,bt(e,"\u2726 SCUDO","sh"),await lo(t,()=>!0),!0;const h=xi(t,/Avvelena l'attaccante e infliggi 350/i,i);if(h>=0)return await yi(t,h,7923768),i.poison=Math.max(i.poison||0,3),x.an[i.side]-=350,ne.fx_damage(i.fig.chest(),7923768),he(i.fig.chest(),"-350"),bt(i,"\u2620 AVVELENATO","p"),De(),Li(),!1;const u=(i.card.occhi||0)>=5?xi(t,/5 o più Occhi dichiara un attacco/i,i):-1;if(u>=0)return await yi(t,u,10178047),i.frozen=!0,i.keepFrozen=!0,bt(i,"\u2744 SENTENZA","fz"),!0}let a=xi(t,/Quando uno o più mostri avversari attaccano: annulla/,i);if(a>=0)return await yi(t,a),he(i.fig.chest(),"ATTACCO ANNULLATO","small"),await Oi(i),De(),!0;if(a=xi(t,/Quando l'avversario attiva una Catena di Risonanza/,i),a>=0&&fh(i).length>=2){const r=fh(i),s=r[Math.floor(r.length/2)];if(await yi(t,a),he(s.fig.chest(),"CATENA SPEZZATA","small"),await Oi(s),De(),s===i)return!0}if(a=xi(t,/Quando un mostro avversario attacca, perde 400 Assalto/,i),a>=0){const r=x.trap[t][a];x.field[t].some(s=>s&&ui(s).includes("BUIO"))?(await yi(t,a),i.atkMod-=400,he(i.fig.chest(),"-400 ASSALTO","small"),ne.flash(i.fig.chest(),5251200,2.2)):(rt.remove(r.mesh),x.trap[t][a]=null,Qi(t,r.card))}return!1}function ox(i,e,t,a){const r=Dt(i.side);if(Va(i,"mantello_eclissi")){x.an[r]-=300,ne.fx_damage(pt(0,.7,r==="me"?1.5:-1.5),10178047),he(pt(0,.9,r==="me"?1.5:-1.5),"-300 MANTELLO");for(const s of e)s&&!t.has(s)&&(s.burn=Math.max(s.burn||0,2),bt(s,"\u{1F525} BRUCIATO","bn"))}if(e.some(s=>t.has(s))){if(!t.has(i)&&Va(i,"tomo_eclissi_proibita")){const s=Xa(i.side);s.length&&(ti(i.side).push(s.shift()),he(i.fig.chest(),"+1 CARTA \xB7 TOMO","small good"))}if(!t.has(i)&&Va(i,"scettro_folgore_astrale")&&!i.usedExtraAtk&&(i.extraAtk=!0,i.usedExtraAtk=!0),!t.has(i)&&et(i)<=2e3){const s=xi(r,/Quando un tuo mostro viene distrutto in battaglia/i,i);s>=0&&(yi(r,s,16734750),t.add(i),he(i.fig.chest(),"CENERE VENDETTA","small"))}if(i.card.slug==="ignismor"&&(x.an[r]-=500,ne.fx_damage(pt(0,.7,r==="me"?1.5:-1.5),16734750),he(pt(0,.9,r==="me"?1.5:-1.5),"-500 PIRA")),i.card.slug==="gravemorn"&&(i.atkMod+=200,he(i.fig.chest(),"+200 TOMBA","small good")),i.card.slug==="nostromo_annegato"){const s=x.oss[i.side].findIndex(o=>Gt(o)&&(o.tipo||[]).includes("ACQUA")&&(o.occhi||0)<=4);s>=0&&(ti(i.side).push(x.oss[i.side].splice(s,1)[0]),he(i.fig.chest(),"+1 ACQUA","small good"))}for(const s of x.field[i.side])if(s&&s.card.slug==="nyxara"&&!s.nyxUsed){s.nyxUsed=!0;const o=Xa(i.side);o.length&&(ti(i.side).push(o.shift()),he(s.fig.chest(),"+1 CARTA \xB7 NYXARA","small good"))}}if(i.card.slug==="cinerion"){x.an[r]-=400,ne.fx_damage(pt(0,.7,r==="me"?1.5:-1.5),16734750),he(pt(0,.9,r==="me"?1.5:-1.5),"-400 BRACE");for(const s of e)s&&!t.has(s)&&(s.burn=Math.max(s.burn||0,2),bt(s,"\u{1F525} BRUCIATO","bn"))}for(const s of e)!s.locked&&s.card.nome==="Fabbro di Cenere"&&!t.has(i)&&(i.burn=Math.max(i.burn||0,2),bt(i,"BRUCIATO","bn"));for(const s of e)if((Va(s,"corona_brina_eterna")||(s.card.slug==="thalassor"||s.card.slug==="sentinella_brina")&&s.pos==="D")&&(i.frozen=!0,i.keepFrozen=!0,bt(i,"\u2744 CONGELATO","fz")),s.card.slug==="carapace_ossidiana"&&s.pos==="D"&&(i.atkTemp=(i.atkTemp||0)-400,he(i.fig.chest(),"-400 OSSIDIANA","small")),s.card.slug==="sfinge_ossa"&&s.pos==="D"&&(i.locked=!0,bt(i,"\u{1F512} SEPOLTO","lk")),t.has(s)&&s.card.slug==="statua_velata"&&s.pos==="D"&&(i.atkTemp=(i.atkTemp||0)-300),t.has(s)&&s.card.slug==="brace_sopita"&&(x.an[i.side]-=300,he(i.fig.chest(),"-300 BRACE")),t.has(s)&&s.card.slug==="divoratore_incubi"&&s.pos==="D"){const o=ti(i.side);o.length&&(Qi(i.side,o.pop()),he(s.fig.chest(),"SCARTA 1","small"))}for(const s of e){if(t.has(s)&&!t.has(i)){const o=/Quando distrugge un mostro in battaglia[:,] infliggi (\d+) danni/.exec(i.card.effetto||"");o&&(x.an[r]-=+o[1],he(i.fig.chest().add(pt(0,.5,0)),"-"+o[1]+" ANIMA","small"),ne.flash(i.fig.chest(),16736288,2)),(i.relics||[]).some(n=>/guadagni 1 Cristallo BUIO/.test(n.card.effetto))&&(Mn(i.side,"BUIO"),he(i.fig.chest(),"+1 CRISTALLO BUIO","small good"))}!t.has(s)&&s.pos==="D"&&/Se viene attaccato mentre è in Guardia: l'attaccante resta Congelato/.test(s.card.effetto||"")&&!t.has(i)&&(i.frozen=!0,he(i.fig.chest(),"CONGELATO","small"),bt(i,"\u2744 CONGELATO","fz"),ne.flash(i.fig.chest(),9429247,2.2)),!t.has(s)&&(i.relics||[]).some(o=>/il mostro che subisce danni da questo mostro resta Congelato/.test(o.card.effetto))&&(s.frozen=!0,s.keepFrozen=!0,he(s.fig.chest(),"CONGELATO","small"),bt(s,"\u2744 CONGELATO","fz"))}for(const s of t)x.field[Dt(s.side)].forEach(o=>o&&!t.has(o)&&/Ogni volta che un mostro avversario viene distrutto: \+200 Assalto \(massimo \+600\)/.test(o.card.effetto||"")&&(o.sdo||0)<3&&(o.sdo=(o.sdo||0)+1,o.atkMod+=200,he(o.fig.chest(),"+200 ASSALTO ("+o.sdo+"/3)","small good"),ne.flash(o.fig.chest(),6957744,2)));for(const s of[i,...e])for(const o of s.relics||[])o.card.categoria!=="EQUIPAGGIAMENTO"&&o.dur--}function nx(i){const e=Dt(i);x.field[i].forEach(o=>{if(o){o.locked=!1;for(const n of[...o.relics])n.dur<=0&&(Mf(o,n),he(o.fig.chest(),n.card.nome+" consumata","small"))}});const t=x.terr&&x.terr[i];if(!t)return;const a=t.card.effetto,r=o=>x.field[i].some(n=>n&&ui(n).includes(o)),s=us[i].clone().setY(.5).setX(i==="me"?-3.2:3.2);if(ne.flash(us[i].clone().setY(.3),ft[t.card.tipo[0]]||16777215,1.6),/1 tuo mostro BUIO non può essere bersaglio degli Arcani/.test(a)){const o=x.field[i].find(n=>n&&ui(n).includes("BUIO"));o&&(x.field[i].forEach(n=>n&&(n.arcProt=!1)),o.arcProt=!0,he(o.fig.chest(),"VELATO \xB7 BOSCO","small good"))}if(/se controlli un mostro LUCE: guadagni 300 Anima/.test(a)&&r("LUCE")&&(x.an[i]+=300,ne.fx_heal(s),he(s,"+300","good"),he(s,"+300 ANIMA \xB7 RADURA","small good")),/se controlli un mostro FUOCO: infliggi 300 danni/.test(a)&&r("FUOCO")&&(x.an[e]-=300,ne.fx_damage(s,16734750),he(s,"-300"),he(s,"-300 ANIMA \xB7 CALDERA","small"),Li()),/se controlli un mostro ACQUA: Congela 1 mostro avversario in Guardia/.test(a)&&r("ACQUA")){const o=x.field[e].find(n=>n&&n.pos==="D");o&&(o.frozen=!0,o.keepFrozen=!0,he(o.fig.chest(),"CONGELATO \xB7 FIORDI","small"))}if(/guarda la prima carta del Mazzo; se è un mostro BESTIA/.test(a)&&r("BESTIA")){const o=Xa(i);o[0]&&Gt(o[0])&&o[0].tipo.includes("BESTIA")&&o[0].occhi<=3&&(ti(i).push(o.shift()),he(s,"+1 CARTA \xB7 GIUNGLA","small good"))}De()}async function lx(){const i=x.oppHand,e=()=>kt(.45);let t;t=i.findIndex(o=>o.categoria==="TERRENO"),t>=0&&!x.terr.opp&&(ve("think").classList.add("hidden"),await oo("opp",t),await e());for(const o of[...x.field.opp])o&&ds(o)&&(await gh(o),await e());const a=i.findIndex(o=>o.categoria==="ARCANO"&&o.sottotipo==="LAMPO");a>=0&&_i("opp")>=0&&x.field.opp.some(o=>o&&ui(o).includes("LUCE"))&&(await ph("opp",a),await e());for(const o of[...x.field.opp])o&&/1 volta per turno: fai tornare in mano 1 mostro avversario/.test(o.card.effetto||"")&&!o.velUsed&&x.field.me.some(n=>n&&et(n)>=1500)&&(o.velUsed=!0,await lo("opp",n=>et(n)>=1500),await e());for(let o=0;o<2&&(t=i.findIndex(n=>n.categoria==="ARCANO"&&n.sottotipo!=="LAMPO"&&(/pesca 2/.test(n.effetto)?i.length<=5&&x.oppDeck.length>4:/evocalo/.test(n.effetto)?x.oss.opp.some(Gt)&&x.field.opp.some(l=>!l):!1)),!(t<0||!await oo("opp",t)));o++)await e();t=i.findIndex(o=>o.categoria==="EQUIPAGGIAMENTO");const r=x.field.opp.filter(o=>o&&o.card.categoria==="MAGO").sort((o,n)=>et(n)-et(o))[0];t>=0&&r&&await no("opp",t,r)&&await e(),t=i.findIndex(o=>o.categoria==="RELIQUIA");const s=x.field.opp.filter(Boolean).sort((o,n)=>et(n)-et(o))[0];t>=0&&s&&await no("opp",t,s)&&await e(),t=i.findIndex(o=>o.categoria==="INSIDIA"),t>=0&&x.cr.opp.length&&_i("opp")>=0&&(await oo("opp",t),await e())}{const i=document.getElementById("btn-mut");i&&i.addEventListener("pointerdown",async e=>{e.stopPropagation();const t=x.sel&&x.sel.u;t&&ds(t)&&!x.busy&&await gh(t)})}let Sf="",wf=0;function Sr(i){const e=performance.now();return i===Sf&&e-wf<380?!0:(Sf=i,wf=e,!1)}function Si(i){Nt(i),nf(i,"small warn")}async function co(i){if(!(x.busy||x.over)){x.busy=!0,De();try{await i()}catch(e){console.error(e),Si("Azione annullata (errore)")}finally{x.busy=!1,De()}}}function ja(i){if(!i)return" ";const e=x.field.me.some(a=>!a),t=x.field.me.filter(Boolean);if(Gt(i))return i.categoria==="MUTAZIONE"?"Si ottiene solo per Mutazione":x.summoned?"Hai gi\xE0 fatto il Richiamo di questo turno":Sn("me",i).length?!e&&!(i.occhi>4)?"Tane piene":"":`${i.occhi} Occhi: serve ${wn(i)}`;if(i.categoria==="FORMULA")return x.field.me.some(a=>a&&a.card.categoria==="MAGO")?"":"Serve un Mago sul Terreno";if(i.categoria==="EQUIPAGGIAMENTO")return x.field.me.some(a=>a&&a.card.categoria==="MAGO")?_i("me")<0?"Zone Occulte piene":"":"Serve un tuo Mago sul Terreno";if(i.categoria==="RELIQUIA")return t.length?_i("me")<0?"Zone Occulte piene":"":"Serve un tuo mostro da equipaggiare";if(i.categoria==="INSIDIA")return _i("me")<0?"Zone Occulte piene":x.cr.me.length?"":"Costa 1 Cristallo: non ne hai";if(i.categoria==="TERRENO")return"";if(i.categoria==="ARCANO"){const a=i.effetto||"";if(i.slug==="altare_triplice_sacrificio"||/Offri 3 mostri che controlli/.test(a))return x.altareUsed?"Gi\xE0 usato questo turno":t.length<3?"Servono 3 mostri sul Terreno":x.hand.some(r=>Gt(r)&&(r.occhi||0)>=9)||x.deck.some(r=>Gt(r)&&(r.occhi||0)>=9)?"":"Nessun mostro 9+ Occhi";if(i.sottotipo==="RITUALE"||i.slug==="patto_sangue_rituale")return x.hand.some(r=>Gt(r)&&(r.categoria==="RITO"||(r.occhi||0)>=7))?"":"Serve un mostro RITO (7+ Occhi) in mano";if(i.sottotipo==="AMALGAMA"||i.slug==="amalgama_anime")return t.length+x.hand.filter(r=>Gt(r)).length>=2?"":"Servono 2 mostri da fondere";if(i.slug==="campana_vespro"||/Rintocco del Vespro/.test(a)||i.slug==="tempesta_cenere"||/Infliggi 500 danni/.test(a))return"";if(/pesca 2 carte/i.test(a))return x.deck.length?"":"Mazzo vuoto";if(/Scegli 1 tuo mostro LUCE/.test(a))return t.some(r=>ui(r).includes("LUCE"))?"":"Serve un tuo mostro LUCE sul campo";if(/evocalo (in una tua Tana libera|sul Terreno)/i.test(a)){const r=/4 o meno Occhi/i.test(a)?4:99;return e?x.oss.me.some(s=>Gt(s)&&s.categoria!=="MUTAZIONE"&&(s.occhi||0)<=r)?"":"Nessun mostro valido nel tuo Ossario":"Nessuna Tana libera"}return i.slug==="benedizione_alba"||/Guadagni 700 Anima/i.test(a)||i.slug==="folgore_sagrato"||/Distruggi 1 Arcano o Insidia avversaria/i.test(a)||i.slug==="marea_glaciale"||/Congela 1 mostro avversario/i.test(a)||i.slug==="eclissi_delle_tane"||/distruggi tutti i mostri sul Terreno/i.test(a)||i.slug==="riflusso_dell_anima"||/fai tornare in mano tutti i mostri sul Terreno/i.test(a)?"":"Arcano non ancora disponibile"}return"Carta non giocabile qui"}const Nn=["ARCANO","INSIDIA","TERRENO"];function bf(i){if(x.busy||x.active!=="me"||x.over||Sr("h"+i+":"+(x.hand[i]&&x.hand[i].nome)))return;x.sel=x.sel&&x.sel.kind==="hand"&&x.sel.i===i?null:{kind:"hand",i};const e=x.hand[i];if(Ht(x.sel?e:null),x.pend=null,x.sel){const t=ja(e);t?Si(e.nome.split(",")[0]+": "+t):Nt(e.categoria==="FORMULA"?(()=>{const a=x.field.me.find(s=>s&&s.card.categoria==="MAGO"),r=bn(e,a);return`Costo ${r.n} Cristalli ${r.type}${r.extra?" +1 qualsiasi (fuori Scuola)":""} \xB7 tocca il Mago`})():e.categoria==="EQUIPAGGIAMENTO"?"Tocca un tuo Mago da equipaggiare":e.categoria==="RELIQUIA"?"Tocca un tuo mostro da equipaggiare":e.categoria==="TERRENO"&&x.terr.me?`Tocca GIOCA: sostituisce ${x.terr.me.card.nome} (1 Terreno per lato, il vecchio va all'Ossario)`:Nn.includes(e.categoria)?"Tocca GIOCA per usare "+e.nome.split(",")[0]:`Richiamo (${e.occhi} Occhi: ${wn(e)}) \xB7 tocca una Tana illuminata`)}De()}async function cx(){const i=x.sel;if(!i||i.kind!=="hand"||x.busy||x.active!=="me")return;const e=x.hand[i.i];if(!e||!Nn.includes(e.categoria))return;const t=ja(e);if(t){Si(e.nome.split(",")[0]+": "+t);return}await co(async()=>{await zn(e,"me"),await oo("me",i.i)||Si(e.nome.split(",")[0]+": non giocata"),x.sel=null,Ht(null)})}async function zn(i,e){const t=ve("reveal");if(!t)return;const a=na[i.nome]||Ji[i.nome];t.style.setProperty("--c",Wa(ft[i.tipo[0]]||11567359)),t.innerHTML=`<div class="rc" style="${a?`background-image:url(${Ga}assets/carte/${a}.webp)`:""}"></div><div class="rt"><b>${e==="me"?"GIOCHI":"L'AVVERSARIO GIOCA"} \xB7 ${i.categoria}</b><span>${i.nome}</span><i>${i.effetto||""}</i></div>`,t.classList.remove("hidden","out"),t.offsetWidth,t.classList.add("in"),await kt(e==="me"?1:1.3),t.classList.add("out"),await kt(.3),t.classList.add("hidden"),t.classList.remove("in","out")}function Ef(i,e){const t=ve("atkc");x.pend={att:i,t:e};const a=io(i);let r="";if(e){const s=ao(i,e,a,!0);r=s.destroyDef&&s.destroyAtt?"Si distruggono a vicenda":s.destroyDef?e.card.nome.split(",")[0]+" viene distrutto":s.destroyAtt?"Il tuo mostro viene distrutto":"Respinto",s.dmgDefOwner&&(r+=` \xB7 -${s.dmgDefOwner} Anima avversaria`),s.dmgAttOwner&&(r+=` \xB7 -${s.dmgAttOwner} tua Anima`)}else r=`-${a.atk} Anima avversaria`;t.innerHTML=`<div class="ah">ATTACCO</div><div class="an">${i.card.nome.split(",")[0]} <em>\u2694 ${a.atk}</em> \u2192 ${e?e.card.nome.split(",")[0]+(e.pos==="D"?` <em class="g">\u{1F6E1} ${ca(e)}</em>`:` <em>\u2694 ${et(e)}</em>`):"ANIMA"}</div><div class="ao">${r}${ci&&x.trap.opp.some(Boolean)?"<br><small>Attenzione: ci sono carte coperte</small>":""}</div><button data-k="1">ATTACCA</button><button class="no" data-k="0">Annulla</button>`,t.classList.remove("hidden"),De()}async function vh(i){const e=x.pend;if(ve("atkc").classList.add("hidden"),x.pend=null,!i||!e){De();return}const{att:t,t:a}=e;if(x.busy||x.over||t.attacked||!x.field.me.includes(t)||a&&!x.field.opp.includes(a)){De();return}x.phase==="SCRITTURA"&&Aa("SCONTRO"),x.sel=null;try{await Un(t,a)}catch(r){console.error(r),x.busy=!1,Si("Attacco annullato (errore)")}De(),x.over||Nt(x.field.me.some(r=>r&&!r.attacked&&r.pos==="A"&&!r.frozen)?"Scegli un altro attaccante o FINE TURNO":"Tocca FINE TURNO")}function ho(i){return x.turn===1?"Primo turno: chi inizia non attacca":i.pos==="D"?"In Guardia non attacca: usa CAMBIA POSIZIONE":i.attacked?"Ha gi\xE0 attaccato in questo turno":i.frozen?"Congelato: non pu\xF2 attaccare":x.phase==="SCRITTURA 2"?"Scrittura 2: lo Scontro di questo turno \xE8 finito (hai giocato una carta dopo aver attaccato)":""}async function Tf(i,e){if(x.busy||x.over)return;const t=x.field[i][e],a=x.sel;if(x.active!=="me"){t&&Ht(t.card,t,!0);return}if(a&&a.kind==="hand"){const r=x.hand[a.i];if(r.categoria==="EQUIPAGGIAMENTO"||r.categoria==="RELIQUIA"){if(i==="me"&&t){const s=a.i;await co(async()=>{await zn(r,"me"),await no("me",s,t)})}else Si(r.categoria==="EQUIPAGGIAMENTO"?"Tocca un tuo Mago da equipaggiare":"Tocca un tuo mostro da equipaggiare");return}if(Nn.includes(r.categoria)){Si("Tocca GIOCA per usare "+r.nome.split(",")[0]);return}if(r.categoria!=="FORMULA"&&i==="me"&&!t){const s=ja(r);if(s){Si(r.nome.split(",")[0]+": "+s);return}const o=Sn("me",r);if(!o.length){Si(`${r.nome}: ${r.occhi} Occhi \xB7 serve ${wn(r)}`);return}let n=o[0];if((o.length>1||n.offer.length)&&(x.busy=!0,n=await O_(r,o),x.busy=!1,!n)){Nt("Richiamo annullato"),De();return}x.phase==="SCONTRO"&&Aa("SCRITTURA 2");const l=await N_(r,e);if(!l){Nt("Richiamo annullato"),De();return}x.hand.splice(a.i,1),x.sel=null,x.summoned=!0,Ht(null),x.busy=!0;try{await th("me",e,r,l,n)||(x.hand.push(r),x.summoned=!1,Si(r.nome.split(",")[0]+": Richiamo non riuscito (nessuna Tana libera)"))}catch(c){console.error(c),Si("Richiamo annullato (errore)")}x.busy=!1,De(),Nt(x.turn===1?ci?"Tocca FINE TURNO":"Carica una Formula su Veskara o tocca FINE TURNO":"Tocca un tuo mostro in Assalto, poi un bersaglio");return}if(r.categoria==="FORMULA"&&i==="me"&&t&&t.card.categoria==="MAGO"){if(t.formula){Nt("Canali pieni: Veskara ha 1 solo Canale");return}const s=bn(r,t);if(!eh("me",s.type,s.n,s.extra)){Nt(`${r.nome}: servono ${s.n} Cristalli ${s.type}${s.extra?" +1 qualsiasi (fuori Scuola)":""}`);return}Qc("me",s.type,s.n,s.extra),x.phase==="SCONTRO"&&Aa("SCRITTURA 2"),x.hand.splice(a.i,1),x.sel=null,hx(t,r),Ht(t.card,t),De(),Nt(`${r.nome} caricata: ora fai attaccare ${t.card.nome.split(",")[0]}`);return}}if(a&&a.kind==="unit"&&i==="opp"&&t){const r=ho(a.u);if(r){Si(r);return}if(x.pend&&x.pend.t===t&&x.pend.att===a.u){await vh(!0);return}Ef(a.u,t);return}if(t&&i==="me"){if(x.pend&&vh(!1),a&&a.kind==="unit"&&a.u===t&&Sr("u"+e))return;x.sel={kind:"unit",u:t},Ht(t.card,t);const r=ho(t);r?Si(t.card.nome.split(",")[0]+": "+r):Nt(x.field.opp.some(Boolean)?"Tocca un bersaglio rosso, poi ATTACCA":"Campo avversario vuoto: tocca ATTACCO DIRETTO"),De();return}if(t){Ht(t.card,t,!0);return}x.sel=null,Ht(null),De()}function hx(i,e){if(i.formula){const l=i.formula;rt.remove(l.mesh),rt.remove(l.link),x.occ[i.side][l.slot]=null,he(Ri(i.side,l.slot),l.card.nome+" \u2192 Ossario","small")}let t=ci?_i(i.side):x.occ[i.side][i.idx]?x.occ[i.side].findIndex(l=>!l):i.idx;if(t<0)return;const a=la(e,Ri(i.side,t),!0,!1,!0),r=(/Cariche (\d)/.exec(e.effetto)||[0,1])[1]*1,s=Kt(i.side,i.idx),o=Ri(i.side,t),n=new K(new Ze(.06,s.distanceTo(o)-1),new Oe({color:ft[e.tipo[0]],transparent:!0,opacity:.9,blending:Ne,depthWrite:!1}));n.rotation.x=-Math.PI/2,n.rotation.z=Math.atan2(o.x-s.x,o.z-s.z),n.position.set((s.x+o.x)/2,.03,(s.z+o.z)/2+.02),rt.add(n),i.formula={card:e,mesh:a,link:n,slot:t,charges:r},x.occ[i.side][t]=i.formula,ne.fx_formula_load(i.fig.chest(),o,ft[e.tipo[0]]||10186239)}ve("btn-direct").addEventListener("pointerdown",i=>{if(i.stopPropagation(),!(x.busy||Sr("direct"))&&x.sel&&x.sel.kind==="unit"){const e=ho(x.sel.u);if(e){Si(e);return}Ef(x.sel.u,null)}}),ve("atkc").addEventListener("pointerdown",i=>{i.stopPropagation();const e=i.target.closest("button");!e||Sr("atkc")||vh(e.dataset.k==="1")}),ve("btn-play").addEventListener("pointerdown",i=>{i.stopPropagation(),!Sr("play")&&cx()});{const i=ve("btn-set");i&&i.addEventListener("pointerdown",e=>{e.stopPropagation(),!(Sr("set")||!x.sel||x.sel.kind!=="hand")&&co(async()=>{await ph("me",x.sel.i),Ht(null)})})}{const i=ve("btn-abil");i&&i.addEventListener("pointerdown",e=>{if(e.stopPropagation(),Sr("abil")||!x.sel||x.sel.kind!=="unit")return;const t=x.sel.u;if(t){if(Va(t,"bastone_ossa_vive")&&!t.abilUsed){const a=x.field.opp.filter(r=>r&&r.pos==="D").sort((r,s)=>ca(s)-ca(r))[0];if(!a)return;co(async()=>{t.abilUsed=!0,he(a.fig.chest(),"BASTONE OSSA VIVE","small"),await Oi(a),x.sel=null,Ht(null)});return}!t.velUsed&&x.field.opp.some(Boolean)&&co(async()=>{t.velUsed=!0,await lo("me",()=>!0),x.sel=null,Ht(null)})}})}document.addEventListener("gesturestart",i=>i.preventDefault(),{passive:!1}),document.addEventListener("gesturechange",i=>i.preventDefault(),{passive:!1}),document.addEventListener("touchmove",i=>{i.touches.length>1&&i.preventDefault()},{passive:!1});{let i=0;document.addEventListener("touchend",e=>{const t=Date.now();t-i<350&&e.preventDefault(),i=t},{passive:!1})}document.addEventListener("dblclick",i=>i.preventDefault(),{passive:!1});function Af(){const i=window.visualViewport;if(!i||i.scale<=1.01)return;const e=document.querySelector("meta[name=viewport]"),t=e.content;e.content=t+", minimum-scale=1",setTimeout(()=>{e.content=t,Zs()},60)}window.visualViewport&&window.visualViewport.addEventListener("resize",()=>{Af(),clearTimeout(window._rz),window._rz=setTimeout(Zs,120)}),setInterval(Af,1500),ve("btn-pos").addEventListener("pointerdown",i=>{i.stopPropagation();const e=x.sel&&x.sel.u;if(!(!e||e.frozen||e.formula||e.locked)){if(e.posChanged){if(!(ci&&/anche dopo che ha attaccato/.test(e.card.effetto||"")&&!e.aliante))return;e.aliante=!0}e.pos=e.pos==="A"?"D":"A",e.posChanged=!0,hi(.3,t=>{e.fig.u.guard.value=e.pos==="D"?t:1-t,e.cardMesh.rotation.z=(e.side==="opp"?Math.PI:0)+(e.pos==="D"?t:1-t)*Math.PI/2}),ne.flash(e.fig.chest(),e.pos==="D"?7315711:16740432,1.4),x.sel=null,Ht(null),De()}}),ve("btn-end").addEventListener("pointerdown",i=>{i.stopPropagation(),!x.busy&&x.active==="me"&&!x.over&&Mh("me")}),ve("btn-reset").addEventListener("pointerdown",i=>{if(i.stopPropagation(),!x.busy){yr.applyZone(mn,!1),yf(null),Ta.length=0;const e=ve("log-list");e&&(e.innerHTML=""),Kc()}});const _h=ve("btn-audio-duel");if(_h){const i=()=>{_h.textContent=vs.isMuted()?"\u{1F507}":"\u{1F50A}"};i(),vs.onChange(i),_h.addEventListener("pointerdown",e=>{e.stopPropagation(),vs.toggleMute(),i()})}const uo=ve("btn-log"),Bn=ve("log-drawer"),Cf=ve("btn-log-close");uo&&Bn&&uo.addEventListener("pointerdown",i=>{i.stopPropagation();const e=Bn.classList.toggle("hidden");uo.classList.toggle("on",!e)}),Cf&&Bn&&Cf.addEventListener("pointerdown",i=>{i.stopPropagation(),Bn.classList.add("hidden"),uo&&uo.classList.remove("on")});const fs=new e_,xh=[];function ux(){for(const i of["me","opp"])for(let e=0;e<5;e++){const t=new K(new qt(1.3,2,1.5),new Oe({visible:!1}));t.position.copy(Kt(i,e)),t.position.y=1.1,t.userData={side:i,i:e},rt.add(t),xh.push(t)}}function dx(i,e){const t=new le(i/window.innerWidth*2-1,-(e/window.innerHeight)*2+1);fs.setFromCamera(t,Ft);const a=new L;fs.ray.intersectPlane(new Sa(new L(0,1,0),0),a);for(const s of["me","opp"])for(let o=0;o<5;o++){const n=Kt(s,o);if(Math.abs(a.x-n.x)<.68&&Math.abs(a.z-n.z)<.85)return{side:s,i:o}}const r=fs.intersectObjects(xh)[0];return r?r.object.userData:null}function Rf(i,e){const t=_r.getBoundingClientRect(),a=new le((i-t.left)/t.width*2-1,-((e-t.top)/t.height)*2+1);fs.setFromCamera(a,Ft);const r=xh.filter(c=>x.field[c.userData.side][c.userData.i]),s=fs.intersectObjects(r)[0];if(s)return s.object.userData;const o=new L;if(!fs.ray.intersectPlane(new Sa(new L(0,1,0),0),o))return null;let n=null,l=1e9;for(const c of["me","opp"])for(let h=0;h<5;h++){const u=Kt(c,h),d=Math.abs(o.x-u.x),f=Math.abs(o.z-u.z);if(d<.68&&f<.85)return{side:c,i:h};const g=d/.68+f/.85;g<l&&(l=g,n={side:c,i:h})}return l<1.6?n:null}let Pf=0;_r.addEventListener("pointerdown",i=>{if(i.isPrimary===!1)return;const e=performance.now();if(e-Pf<120)return;Pf=e;const t=Rf(i.clientX,i.clientY);if(t)return Tf(t.side,t.i);x.busy||(x.sel=null,Ht(null),De())}),window.__pick=(i,e)=>Rf(i,e),window.__pickOld=(i,e)=>dx(i,e),window.__proj=(i,e,t)=>{const a=Kt(i,e).clone();a.y=t,a.project(Ft);const r=_r.getBoundingClientRect();return[r.left+(a.x+1)/2*r.width,r.top+(1-a.y)/2*r.height]};async function If(i){for(const e of x.field[Dt(i)])if(e&&e.poison>0){const t=e.wolfVenom>0,a=t?200:300;if(e.atkMod-=a,e.poison--,t&&(e.wolfVenom--,x.an[Dt(i)]-=200),he(e.fig.chest(),t?"-200 ASSALTO / ANIMA":"-300 VELENO","small"),ne.flash(e.fig.chest(),9109296,1.6),De(),Li())return}for(const e of x.field[i])e&&(e.keepFrozen?e.keepFrozen=!1:e.frozen=!1,e.velUsed=!1);if(x.presagi&&x.presagi[i]){for(const e of[...x.presagi[i]])if(e.occhiAperti++,he(e.mesh.position.clone().setY(.5),`PRESAGIO \xB7 ${e.occhiAperti}/${e.occhiMax} OCCHI`,"small good"),await rx(Dt(i),e),e.occhiAperti>=e.occhiMax){x.presagi[i]=x.presagi[i].filter(a=>a!==e),x.occ[i][e.slot]=null,rt.remove(e.mesh),Qi(i,e.card);const t=Dt(i);x.an[t]-=800,ne.fx_damage(pt(0,.6,t==="me"?1.5:-1.5),10178047),he(pt(0,.8,t==="me"?1.5:-1.5),"-800"),he(pt(0,.5,0),"PRESAGIO COMPIUTO \xB7 "+e.card.nome.toUpperCase(),"small"),De(),Li()}}ci&&nx(i)}function Aa(i){x.phase=i,Lf(),De()}async function yh(i){x.active=i,x.summoned=!1,x.altareUsed=!1,x.sel=null,Ht(null);for(const a of["me","opp"])x.field[a].forEach(r=>{r?.dawnShield&&r.side===i&&(r.shield=!1,r.dawnShield=!1),r&&(r.protect=!1,r.aliante=!1,r.attacked=!1,r.posChanged=!1,r.atkTemp=0,r.defTemp=0,r.usedExtraAtk=!1,r.nyxUsed=!1,r.abilUsed=!1,Va(r,"aegis_reliquiario")&&(r.shield=!0))});Sh(i),Aa("PESCA"),await kt(.9);const e=i==="me"?x.deck:x.oppDeck,t=i==="me"?x.hand:x.oppHand;if(e.length)t.push(e.shift()),i==="me"&&Nt("Pesca: "+t[t.length-1].nome);else if(ci){if(x.an[i]-=500,De(),Nt((i==="me"?"Il tuo":"Il suo")+" Mazzo \xE8 vuoto: niente pesca, -500 Anima"),Li())return}else i==="me"&&Nt("Mazzo vuoto: niente pesca");De(),await kt(.45),Aa("RISVEGLIO"),await If(i),x.over||(await kt(.5),Aa("SCRITTURA"))}async function Mh(i){for(const t of x.field[i])if(t&&t.burn>0&&(x.an[i]-=300,t.burn--,ne.fx_damage(t.fig.chest(),16734750),he(t.fig.chest(),"-300"),bt(t,"\u{1F525} BRUCIATO -300","bn"),De(),Li()))return;x.busy=!0,Aa("SONNO");const e=i==="me"?x.hand:x.oppHand;for(;e.length>7;){const t=e.pop();x.oss[i].push(t)}if(De(),await kt(.4),x.turn++,i==="me"){if(await yh("opp"),x.over)return;await Of()}else await yh("me"),x.busy=!1,De(),Nt("Tocca a te: Richiamo, Formula o attacco")}function Sh(i){ro("\u2014 TURNO "+x.turn+" \xB7 "+(i==="me"?"TUO TURNO":"TURNO AVVERSARIO")+" \u2014",i==="me"?"good":"warn");const e=ve("turnbanner");e.className=i,e.innerHTML=`<div class="sig"></div><div class="t">${i==="me"?"TUO TURNO":"TURNO AVVERSARIO"}</div><div class="tb-div">\u2694</div><div class="n">TURNO ${x.turn}</div>`,e.offsetWidth,e.classList.add("show")}function Lf(){ve("phasebar").innerHTML=D_.map(e=>`<i class="${e===x.phase?"on":""}${e==="SCONTRO"&&x.turn===1?" off":""}">${e}</i>`).join(""),ve("phasebar").className=x.active;const i=ve("phase-strip");if(i){i.className=x.active;const e=(t=>t==="PESCA"||t==="RISVEGLIO"?"PESCA":t==="SCRITTURA"||t==="SCRITTURA 2"?"PRINCIPALE":t==="SCONTRO"?"BATTAGLIA":"FINE")(x.phase);i.querySelectorAll("i").forEach(t=>{t.classList.toggle("on",t.dataset.p===e),t.classList.toggle("off",t.dataset.p==="BATTAGLIA"&&x.turn===1)})}}function wh(){for(const i of["me","opp"]){const e=ve("cr-"+i);e&&(e.innerHTML=x.cr[i].map(t=>`<b style="--c:${Wa(ft[t])}" title="${t}"></b>`).join("")+"<i></i>".repeat(5-x.cr[i].length))}}function fx(){if(x.active!=="me"||x.busy||x.over)return!1;const i=x.field.me.some(t=>!t);if(!x.summoned&&i&&x.hand.some(t=>Gt(t)&&rf("me",t)))return!0;const e=x.field.me.find(t=>t&&t.card.categoria==="MAGO"&&!t.formula);return!!(e&&x.hand.some(t=>t.categoria==="FORMULA"&&(()=>{const a=bn(t,e);return eh("me",a.type,a.n,a.extra)})())||x.turn>1&&x.phase!=="SCRITTURA 2"&&x.field.me.some(t=>t&&t.pos==="A"&&!t.attacked&&!t.frozen))}const Uf=i=>Math.max(0,...x.field[i].filter(e=>e&&e.pos==="A").map(e=>et(e)));async function Df(i,e){i.pos=e,i.posChanged=!0,ne.flash(i.fig.chest(),e==="D"?7315711:16740432,1.5),he(i.fig.chest(),e==="D"?"GUARDIA":"ASSALTO","small"),await hi(.3,t=>{i.fig.u.guard.value=e==="D"?t:1-t,i.cardMesh.rotation.z=Math.PI+(e==="D"?t:1-t)*Math.PI/2})}async function Of(){x.busy=!0,ve("think").classList.remove("hidden"),Nt("Turno avversario\u2026");try{if(await kt(.55),x.over)return;for(const a of x.field.opp)if(a&&/bandisci 1 mostro dall'Ossario avversario/.test(a.card.effetto)){const r=x.oss.me.findIndex(s=>s.atk!=null);r>=0&&(x.oblio.me.push(x.oss.me.splice(r,1)[0]),a.atkTemp=300,he(a.fig.chest(),"+300 \xB7 OBLIO","small good"),ne.flash(a.fig.chest(),10178047,2),await kt(.45))}const i=Uf("me");for(const a of[...x.field.opp])!a||a.posChanged||a.frozen||x.over||(a.pos==="A"&&i>=et(a)+200&&ca(a)>et(a)&&ca(a)>=i-300?(ve("think").classList.add("hidden"),await Df(a,"D"),ve("think").classList.remove("hidden")):a.pos==="D"&&x.turn>1&&et(a)>i+300&&Math.random()<.8&&(ve("think").classList.add("hidden"),await Df(a,"A"),ve("think").classList.remove("hidden")));if(x.over||(ci&&await lx(),x.over))return;const e=x.field.opp.findIndex(a=>!a),t=x.oppHand.filter(a=>Gt(a)).map(a=>({c:a,plan:Sn("opp",a).find(r=>!r.offer.length)})).filter(a=>a.plan).sort((a,r)=>r.c.atk-a.c.atk);if(t.length&&e>=0){const{c:a,plan:r}=t[0];x.oppHand.splice(x.oppHand.indexOf(a),1);const s=i>=a.atk+200&&a.def>a.atk?"D":"A";ve("think").classList.add("hidden");const o=await th("opp",e,a,s,r);x.busy=!0,o&&(o.posChanged=!0),ve("think").classList.remove("hidden")}if(x.over)return;if(await kt(.35),x.turn>1&&!x.over){Aa("SCONTRO");let a=0;const r=x.turn<=2?1:2;for(const s of[...x.field.opp]){if(!s||s.pos!=="A"||s.frozen||x.over||!x.field.opp.includes(s))continue;const o=io(s),n=x.field.me.filter(Boolean);if(!n.length){if(ve("think").classList.add("hidden"),await Un(s,null),x.busy=!0,x.over)return;await kt(.35);continue}const l=n.map(d=>({t:d,r:ao(s,d,o)})).filter(d=>d.r.destroyDef&&!d.r.destroyAtt).map(d=>({...d,v:et(d.t)+d.t.card.def*.5+d.r.dmgDefOwner}));if(!l.length)continue;l.sort((d,f)=>f.v-d.v);const c=l[0],h=n.length===1&&x.turn<=4,u=Uf("me")>et(s)&&c.v<1800;if(!(a>=r||h||u&&Math.random()<.6||c.v<1400&&Math.random()<.35)){if(ve("think").classList.add("hidden"),await Un(s,c.t),x.busy=!0,a++,x.over)return;await kt(.35),ve("think").classList.remove("hidden")}}}}catch(i){console.error("[aiTurn]",i)}finally{ve("think").classList.add("hidden")}!x.over&&x.active==="opp"&&await Mh("opp")}let kn=Math.min(window.devicePixelRatio||1,2),bh=.016,px=0;function mx(i){navigator.webdriver||(bh+=(i-bh)*.05,++px%120===0&&bh>.036&&kn>1&&(kn=Math.max(1,kn-.25),os.setPixelRatio(kn),Zs()))}let Eh=0,Ca=0;const gx=new Q2;let Ra=0,Nf=1;window.__G=i=>Nf=i,window.__ts=()=>Zi;function zf(){const i=gx.getDelta();mx(i);const e=Math.min(i,.05)*Nf;Ra+=e,ne.update(e*(performance.now()<Eh?.04:Zi)),Ca>0&&(Ca=Math.max(0,Ca-e*1.2)),x&&x.focus&&x.focus.length?jc+=e*Zi:jc=0;const t=1-Math.exp(-(x&&x.focus&&x.focus.length?6:5)*e*Zi);ri.pos.lerp(ri.tpos,t),ri.look.lerp(ri.tlook,t),Ft.position.copy(ri.pos),ne.shake>.01&&(Ft.position.x+=(Math.random()-.5)*ne.shake*.3,Ft.position.y+=(Math.random()-.5)*ne.shake*.3),Ft.lookAt(ri.look);for(const a of hs)a.tick(Ra);for(const a of Yc){if(a.userData.eye){a.rotation.z+=e*(.4+Ca*6),a.material.opacity=.35+.25*Math.sin(Ra*2.2)+Ca*.6,a.scale.setScalar(1+Ca*.5),a.material.color.set(x&&x.active==="opp"?16719920:16752704);continue}const r=x&&x.field[a.position.z>0?"me":"opp"][Js.indexOf(a.position.x)];a.rotation.z+=e*(r?.6:.15),a.material.opacity=(r?.45:.14)+.1*Math.sin(Ra*2+a.userData.ph)}for(const a of["me","opp"])ct[a].forEach(r=>{r.material.opacity+=((r.userData.on?.65+.28*Math.sin(Ra*5):0)-r.material.opacity)*.22});ct.occ.forEach(a=>{a.material.opacity+=((a.userData.on?.65+.28*Math.sin(Ra*5):0)-a.material.opacity)*.22}),ct.terr&&(ct.terr.material.opacity+=((ct.terr.userData.on?.65+.28*Math.sin(Ra*5):0)-ct.terr.material.opacity)*.22),gn&&gn(Ra,e,Ca),yr.tick(Ra,e),os.render(rt,Ft),q_(),j_(),requestAnimationFrame(zf)}(async()=>{Mx();const i=b_();Zs(),x_(),W_(),ux(),J_(),await i,Kc(),zf(),ve("loading").remove(),window.__S=()=>x,window.__info=e=>Ht(typeof e=="string"&&vt[e]||e),window.__stage=async()=>{const e=vt,t=(r,s,o,n)=>Ii(r,s,e[o],n);t("me",0,"Favillo","A"),t("me",1,"Cinderak","A");const a=t("me",2,"Fornace Mormorante","A");t("me",3,"Zolfaro","D"),t("me",4,"Corazzon","A"),t("opp",0,"Nykris","A"),t("opp",1,"Brinalupo","D"),t("opp",2,"Umbrask","A"),t("opp",3,"Granchio di Brina","A"),t("opp",4,"Serakoth","D"),x.hand=["Solvyr","Calice delle Due Ombre","Elmo di Merlatura","Valanga","Brezzolo","Kerzath, Pilastro del Fulmine","Radura dell'Alba"].map(r=>e[r]),x.turn=3,x.phase="SCRITTURA",x.terr.me=null,await Dn("me",e["Caldera di Vulkragor"]),await no("me",2,a),De(),he(a.fig.chest(),"RELIQUIA \xB7 ELMO DI MERLATURA","small good"),he(a.fig.chest(),"GUARDIA \xB7 BLOCCATO","small"),he(a.fig.chest(),"INSIDIA \xB7 VALANGA","small"),he(a.fig.chest(),"+200 CICLO","small good"),he(a.fig.chest(),"-700")},window.__duel={arenaTheme:yr,music:vs,log:()=>Ta,state:()=>x,zona:mn,playTerreno:Dn},window.__mut=e=>ds(e),window.__dbg={onHand:bf,onZone:Tf,statusCallout:bt,DB:()=>vt,summon:(e,t,a)=>th(e,t,vt[a],"A",{offer:[],cr:0}),attack:(e,t)=>Un(e,t),placeUnit:Ii,removeUnit:to,refreshUI:De,whyNot:ja,isMon:Gt,setPhase:Aa,setLampo:ph,castArcano:mh,playTerreno:Dn,equipRelic:no,doMutation:gh,mutFor:ds,renderHand:cf,updateHighlights:nh,fx:ne,placePresagio:(e,t,a=2)=>{const r=vt[t]||{nome:t,categoria:"PRESAGIO",tipo:["BUIO"],effetto:"Presagio di prova"},s=_i(e);if(s<0)return null;const o=la(r,Ri(e,s),!1,!1,!0);e==="opp"&&(o.rotation.z=Math.PI);const n={card:r,mesh:o,slot:s,occhiMax:a,occhiAperti:0};return x.occ[e][s]=n,x.presagi[e].push(n),n},setTrap:(e,t)=>{const a=vt[t],r=_i(e);if(!a||r<0)return!1;const s=la(a,Ri(e,r),!0,!1,!0);return e==="opp"&&(s.rotation.z=Math.PI),x.trap[e][r]={card:a,mesh:s,turn:Math.max(0,x.turn-1)},!0},risveglio:If,endTurn:Mh,startTurn:yh,aiTurn:Of},window.__play=e=>oo("me",e),window.__DB=()=>vt,window.__refresh=()=>De(),window.__cam=ri,window.__actT=()=>jc,window.__zoneXY=(e,t)=>Tn(Kt(e,t).setY(.4)),window.__ready=!0})();async function vx(){try{const i=Xf(),e=await jf("./"),t=document.getElementById("plate-me");if(!t)return;const a=t.querySelector(".who");a&&(a.textContent=(i.nome||"TU").toUpperCase());const r=t.querySelector(".eye");if(r){const s=qf(e,i,24);s.style.cssText="width:100%;height:100%;display:block",r.innerHTML="",r.appendChild(s),r.style.cssText+=";background:none!important;border:0!important;box-shadow:none!important;animation:none!important;border-radius:0!important"}}catch(i){console.warn("plate",i)}}function _x(){const i=document.createElement("div");i.id="tut-bar",i.style.cssText="position:fixed;top:6px;left:50%;transform:translateX(-50%);z-index:85;display:flex;align-items:center;gap:10px;padding:5px 12px;border-radius:99px;background:rgba(16,10,22,0.94);border:1.5px solid #e6be6c;color:#fff2d4;font-family:Marcellus,Georgia,serif;font-size:12px;box-shadow:0 6px 20px rgba(0,0,0,0.8);max-width:92vw;";const e=document.createElement("span");e.id="tut-txt",e.textContent="Tutorial 1/4: Tocca una carta mostro nella tua mano";const t=document.createElement("button");t.type="button",t.textContent="Salta Tutorial",t.style.cssText="min-height:34px;padding:6px 14px;border-radius:99px;border:1px solid #d4b06a;background:#5a1422;color:#fff2d4;font-size:12px;cursor:pointer;white-space:nowrap;",t.addEventListener("pointerdown",r=>{r.preventDefault(),r.stopPropagation(),i.remove();try{const s=JSON.parse(localStorage.getItem("nekrovahl_save_v1")||"null");s&&(s.tutorialDone=!0,localStorage.setItem("nekrovahl_save_v1",JSON.stringify(s)))}catch{}}),i.append(e,t),document.body.appendChild(i);const a=setInterval(()=>{if(!document.getElementById("tut-bar")||!x){clearInterval(a);return}const r=x.field.me.some(Boolean),s=x.field.me.some(o=>o&&o.pos==="A"&&!o.attacked);!r&&(!x.sel||x.sel.kind!=="hand"||!jn(x.hand[x.sel.i]))?e.textContent="Tutorial 1/4: Tocca una carta mostro nella tua mano":!r&&x.sel&&x.sel.kind==="hand"?e.textContent="Tutorial 2/4: Tocca una Tana illuminata e scegli Assalto o Guardia":x.turn>1&&s?e.textContent="Tutorial 3/4: Tocca il mostro in Assalto, poi tocca il bersaglio o Attacco Diretto":e.textContent="Tutorial 4/4: Premi \xABFINE TURNO\xBB per passare la mano all'avversario"},350)}function xx(i,e){const t=e/9.6;i.scale(t,t);let a=812;const r=()=>(a=a*16807%2147483647)/2147483647;i.fillStyle="#0c101b",i.fillRect(0,0,9.6,9.6);for(let s=0;s<12;s++)for(let o=-1;o<8;o++){const n=1.2*o+s%2*.6,l=s*.8,c=19+r()*9,h=i.createLinearGradient(n,l,n+.38,l+.9);h.addColorStop(0,"hsl(216 18% "+(c+10)+"%)"),h.addColorStop(.14,"hsl(222 20% "+c+"%)"),h.addColorStop(1,"hsl(232 18% "+(c-8)+"%)"),i.fillStyle=h,i.beginPath(),i.roundRect(n+.009,l+.009,1.18,.78,.045),i.fill(),i.lineWidth=.009,i.strokeStyle="#c1d9ff40",i.stroke()}}function yx(i,e){i.translate(e/2,e/2),i.scale(e/10,e/10);const t="#d3a463",a="#ffe2a3",r="#131324";function s(c,h,u=.015,d){i.beginPath();for(const f of c)i.lineTo(...f);d&&(i.closePath(),i.fillStyle=d,i.fill()),i.lineWidth=u,i.strokeStyle=h,i.stroke()}function o(c,h,u=.015,d){i.beginPath(),i.arc(0,0,c,0,Math.PI*2),d&&(i.fillStyle=d,i.fill()),i.strokeStyle=h,i.lineWidth=u,i.stroke()}function n(c,h,u,d){s([[c-u,h],[c,h-u*1.55],[c+u,h],[c,h+u*1.55]],a,.012,d)}for(const c of[-1,1]){i.save(),i.scale(c,1);for(const h of[-1,1]){i.save(),i.scale(1,h),s([[.6,.68],[3.55,.68],[3.75,.48],[4.83,.48],[4.83,2.51],[3.64,2.51],[3.43,2.72],[0,2.72]],"#b78d59",.022),s([[.6,.62],[3.52,.62],[3.73,.41],[4.88,.41],[4.88,2.57],[3.69,2.57],[3.48,2.78],[0,2.78]],"#795c47");for(let u=0;u<5;u++){const d=.72+u*.49;s([[d,0],[d+.34,.23],[d+.97,.32],[d+.52,.07]],t,.017,"#513a2b95"),s([[d+.27,.1],[d+.77,.255]],a,.009)}i.restore()}s([[.72,0],[4.78,0]],t,.032);for(let h=0;h<4;h++)n(3.55+h*.32,0,h===1?.13:.055,"#b74529");i.restore()}for(let c of[.88,.79,.64,.59])o(c,t,.018,c===.88?r:null);for(let c=0;c<48;c++)i.rotate(Math.PI/24),s([[0,.66],[0,c%3?.72:.78]],t,.016),c%6===0&&n(0,.82,.055,"#9b2516"),c%3===0&&s([[0,.56],[.056,.292],[0,.35],[-.056,.292]],t,.012,"#aa602f");const l=i.createRadialGradient(0,0,.19,0,0,.61);l.addColorStop(0,"#ffb335"),l.addColorStop(.3,"#da361188"),l.addColorStop(1,"#c71a0000"),o(.59,a,.012,l),o(.239,a,.028,"#090815");for(const c of[-1,1]){const h=c===1?"#68dce9":"#ff7450";for(let u=-2;u<=2;u++){i.save(),i.translate(u*1.4,1.6*c);for(const d of[-1,1])i.save(),i.scale(d,d),s([[-.605,.45],[-.605,.79],[.605,.79],[.605,-.45]],t,.026),s([[-.548,.25],[-.548,.74],[.548,.74],[.548,-.25]],h,.018),s([[-.61,.56],[-.61,.8],[-.37,.8]],a,.012,"#89643a"),n(0,.77,.067,h),i.restore();i.restore()}}}function Mx(){const i=document.createElement("style");i.textContent=`
 #hand .card{border:1px solid #d5ac71;box-shadow:0 4px 9px #000,0 0 0 2px #1a1011,inset 0 0 0 1px #fff3;isolation:isolate;overflow:hidden}
 #hand .card.sel{border-color:#ffedc1;box-shadow:0 6px 12px #000,0 0 0 2px #d3974c,0 0 21px var(--aura)}
 #hand .card.sel::after{content:"";position:absolute;inset:0;background:linear-gradient(112deg,transparent 30%,#fffff569 44%,#ffdfa650 48%,transparent 62%);animation:glint .7s ease-out both;pointer-events:none}
 @keyframes glint{from{transform:translateX(-110%)}to{transform:translateX(110%)}}
 #hand .card.off:not(.sel){filter:saturate(.6) brightness(.76)}
 #hand .card.sel.off{filter:brightness(.95)!important}
 #hud #info .inspect{position:static!important;float:right;font-size:12px!important;padding:0;margin:0 0 4px 6px;background:#120d16;color:#ffdfa9;font:11px serif;border:1px solid #b78a51;border-radius:4px;overflow:hidden}
 .inspect img{width:clamp(42px,6vw,72px);display:block}
 #hud .plate .an b{font-size:clamp(14px,1.9vw,19px)!important}
 #info h3{line-height:1.15;overflow-wrap:anywhere}
 dialog.relicView{padding:0;background:#100c15;color:#ffe1a3;border:1px solid #deb577;border-radius:9px;box-shadow:0 0 36px #000;max-height:96dvh}
 .relicView::backdrop{background:#05040bed}
 .relicView img{display:block;width:auto;height:min(81dvh,118vw);margin:auto}
 .relicFace{position:relative}
 .relicRules{position:absolute;inset:59% 5% 4%;display:flex;flex-direction:column;gap:3px;padding:2% 3%;background:linear-gradient(130deg,#27181e,#0b0810 75%);box-shadow:inset 0 0 0 1px #b08459,0 0 5px #140b0b;color:#fcefd7;text-align:left}
 .relicRules strong,.relicRules b{font:600 clamp(10px,2.4dvh,15px) Marcellus,serif;color:#ffda99;text-align:center}
 .relicRules section{min-height:0;flex:1;overflow:auto;touch-action:pan-y;font:clamp(13px,3.3dvh,17px)/1.16 Cardo,serif}
 #hand .card .duelStats{position:absolute;bottom:5%;left:5%;width:90%;display:flex;justify-content:space-evenly;align-items:center;height:11%;border:1px solid #ae885b;background:#130d13;color:#ffbd8b;font:bold clamp(8px,1vw,10px) Georgia,serif}
 .duelStats b{color:#afe4ff}
 .relicView button{background:#221927;color:inherit;width:100%;height:38px;border:none;font:14px Marcellus,serif}
 @media(prefers-reduced-motion:reduce){#hand .card.sel::after{animation:none;display:none}}
 `,document.head.append(i)}function Sx(i,e,t,a,r,s){const o=document.createElement("button"),n=new Image;o.className="inspect",o.type="button",o.ariaLabel="Ingrandisci "+t,n.alt="",n.src=e,o.append(n,"Zoom"),i.prepend(o),o.onpointerdown=l=>l.stopPropagation(),o.onclick=()=>{const l=document.createElement("dialog"),c=document.createElement("button");l.className="relicView",l.ariaLabel=t,c.textContent="Chiudi";const h=document.createElement("div");h.className="relicFace",h.append(n.cloneNode());const u=document.createElement("div");u.className="relicRules";for(const[d,f]of[["strong",s],["section",r],["b",a]]){if(!f)continue;const g=document.createElement(d);g.textContent=f,u.append(g)}h.append(u),l.append(h,c),document.body.append(l),l.onpointerdown=d=>d.stopPropagation(),l.onclick=d=>{(d.target===c||d.target===l||d.target.tagName==="IMG")&&l.close()},l.onclose=()=>l.remove(),l.showModal()}}function wx(i,e,t){const a=Ci(384,640,(c,h,u)=>{const d=(v,m,p,y)=>{c.beginPath(),c.moveTo(v-p,m),c.lineTo(v-p,m-y+p*1.35),c.quadraticCurveTo(v-p,m-y+p*.63,v,m-y),c.quadraticCurveTo(v+p,m-y+p*.63,v+p,m-y+p*1.35),c.lineTo(v+p,m),c.closePath()};function f(v,m){c.strokeStyle=v,c.lineWidth=m,c.stroke()}d(192,633,177,605),c.fillStyle="#161522",c.fill(),f("#070810",25),f("#67616a",14),f("#b48451",4);const g=c.createLinearGradient(0,240,0,615);g.addColorStop(0,"#742e48"),g.addColorStop(.55,"#1d334c"),g.addColorStop(1,"#0e1223");for(const v of[115,269]){d(v,585,65,344),c.fillStyle=g,c.fill(),f("#b4834f",6),c.save(),c.clip();for(let m=0;m<8;m++)c.beginPath(),c.moveTo(v,264+m*52),c.lineTo(v-65,318+m*52),c.lineTo(v,372+m*52),c.lineTo(v+65,318+m*52),c.closePath(),f("#121422",6),f("#b58259",1.8);c.restore()}c.translate(192,182),c.fillStyle="#ffae52",c.shadowColor="#ff4221",c.shadowBlur=19;for(let v=0;v<12;v++)c.rotate(Math.PI/6),c.beginPath(),c.ellipse(0,-48,8,23,0,0,7),c.fill(),f("#e49155",2);for(const v of[78,84,21])c.beginPath(),c.arc(0,0,v,0,7),f("#f3c585",5)}),r=[],s=[],o=[];for(const c of[-1,1]){for(let h=0;h<5;h++)r.push([c*6.92,1.66,-4.95+h*2.15,Math.PI/2,1.98,3.32,1]);for(let h=0;h<2;h++)r.push([c*(3.74+2.13*h),1.66,-6.55,0,1.98,3.32,1]);for(let h=0;h<8;h++){const u=c*(h<6?6.92:2.68+(h-6)*2.13),d=h<6?-6.025+h*2.15:-6.55;s.push([u,1.39,d,0,.32,2.78,.32],[u,.25,d,0,.6,.5,.6],[u,2.87,d,0,.51,.28,.51]);for(const f of[.53,2.65,3.05])o.push([u,f,d,0,.5,.06,.5])}}function n(c,h,u){const d=i(new is(c,h,u.length)),f=new nt;return u.forEach(([g,v,m,p,y,S,M],U)=>{f.makeRotationY(p).scale(new L(y,S,M)).setPosition(g,v,m),d.setMatrixAt(U,f)}),d}const l=new Oe({map:a,side:mt,alphaTest:.3});n(new Ze(1,1),l,r),n(new qt(1,1,1),e,s),n(new qt(1,1,1),oa({color:11896146,emissive:4727828,roughness:.43}),o),t.push(c=>l.color.setScalar(.85+.12*Math.sin(c*1.8)))}function bx(i,e){if(i.userData.framed)return i;const t=document.createElement("canvas"),a=t.getContext("2d");t.width=300,t.height=418,a.drawImage(i.image,0,0,300,418);const r=a.createLinearGradient(0,0,300,418),s={RARA:"#86d2ed","SUPER RARA":"#bd91ef","ULTRA RARA":"#ffd072",PREMIUM:"#ffb260"}[e.rarita]||"#b18b67";for(const[o,n]of[[0,s],[.22,"#fff6db"],[.47,"#473038"],[.68,s],[.85,"#fff5cf"],[1,s]])r.addColorStop(o,n);return a.strokeStyle=r,a.lineWidth=6,a.strokeRect(4,4,292,410),e.atk!=null&&(a.fillStyle="#160f17",a.fillRect(15,355,270,42),a.lineWidth=2,a.strokeRect(15,355,270,42),a.textAlign="center",a.font="bold 27px Georgia",a.fillStyle="#ffc38d",a.fillText(e.atk,82,385),a.fillStyle="#abe6ff",a.fillText(e.def,218,385)),i.image=t,i.userData.framed=!0,i.needsUpdate=!0,i}
