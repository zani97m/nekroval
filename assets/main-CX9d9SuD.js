import{S as Oe,M as Fr,C as Od,a as Nd,r as Fd,l as zd,m as Bd}from"./carte_extra-B00VMnaa.js";/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Gc="170",kd=0,Uh=1,Gd=2,mu=1,Vd=2,xi=3,qi=0,yn=1,xe=2,Hi=0,Zn=1,kt=2,Dh=3,Oh=4,Hd=5,ss=100,Wd=101,Xd=102,qd=103,Yd=104,$d=200,jd=201,Zd=202,Jd=203,Ol=204,Nl=205,Kd=206,Qd=207,tp=208,ep=209,np=210,ip=211,sp=212,rp=213,ap=214,Fl=0,zl=1,Bl=2,Qs=3,kl=4,Gl=5,Vl=6,Hl=7,gu=0,op=1,lp=2,Wi=0,cp=1,hp=2,fp=3,up=4,dp=5,pp=6,mp=7,vu=300,tr=301,er=302,Wl=303,Xl=304,Ao=306,Ci=1e3,os=1001,ql=1002,Dn=1003,gp=1004,xa=1005,ei=1006,Wo=1007,ls=1008,Ri=1009,xu=1010,_u=1011,Wr=1012,Vc=1013,ps=1014,ni=1015,sa=1016,Hc=1017,Wc=1018,nr=1020,yu=35902,Mu=1021,Su=1022,$n=1023,bu=1024,wu=1025,Ys=1026,ir=1027,Xc=1028,qc=1029,Eu=1030,Yc=1031,$c=1033,no=33776,io=33777,so=33778,ro=33779,Yl=35840,$l=35841,jl=35842,Zl=35843,Jl=36196,Kl=37492,Ql=37496,tc=37808,ec=37809,nc=37810,ic=37811,sc=37812,rc=37813,ac=37814,oc=37815,lc=37816,cc=37817,hc=37818,fc=37819,uc=37820,dc=37821,ao=36492,pc=36494,mc=36495,Tu=36283,gc=36284,vc=36285,xc=36286,vp=3200,xp=3201,Au=0,_p=1,qn="",Ie="srgb",fr="srgb-linear",Co="linear",Te="srgb",ws=7680,Nh=519,yp=512,Mp=513,Sp=514,Cu=515,bp=516,wp=517,Ep=518,Tp=519,_c=35044,Ur=35048,Fh="300 es",bi=2e3,fo=2001;class ur{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let zh=1234567;const zr=Math.PI/180,Xr=180/Math.PI;function ri(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function tn(i,t,e){return Math.max(t,Math.min(e,i))}function jc(i,t){return(i%t+t)%t}function Ap(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Cp(i,t,e){return i!==t?(e-i)/(t-i):0}function Br(i,t,e){return(1-e)*i+e*t}function Rp(i,t,e,n){return Br(i,t,1-Math.exp(-e*n))}function Pp(i,t=1){return t-Math.abs(jc(i,t*2)-t)}function Ip(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Lp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Up(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Dp(i,t){return i+Math.random()*(t-i)}function Op(i){return i*(.5-Math.random())}function Np(i){i!==void 0&&(zh=i);let t=zh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Fp(i){return i*zr}function zp(i){return i*Xr}function Bp(i){return(i&i-1)===0&&i!==0}function kp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Gp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Vp(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),f=r((t-n)/2),u=a((t-n)/2),p=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*f,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ee(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const rs={DEG2RAD:zr,RAD2DEG:Xr,generateUUID:ri,clamp:tn,euclideanModulo:jc,mapLinear:Ap,inverseLerp:Cp,lerp:Br,damp:Rp,pingpong:Pp,smoothstep:Ip,smootherstep:Lp,randInt:Up,randFloat:Dp,randFloatSpread:Op,seededRandom:Np,degToRad:Fp,radToDeg:zp,isPowerOfTwo:Bp,ceilPowerOfTwo:kp,floorPowerOfTwo:Gp,setQuaternionFromProperEuler:Vp,normalize:Ee,denormalize:Yn};class ht{constructor(t=0,e=0){ht.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(tn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class re{constructor(t,e,n,s,r,a,o,l,c){re.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],g=n[8],x=s[0],m=s[3],d=s[6],S=s[1],M=s[4],y=s[7],I=s[2],A=s[5],R=s[8];return r[0]=a*x+o*S+l*I,r[3]=a*m+o*M+l*A,r[6]=a*d+o*y+l*R,r[1]=c*x+h*S+f*I,r[4]=c*m+h*M+f*A,r[7]=c*d+h*y+f*R,r[2]=u*x+p*S+g*I,r[5]=u*m+p*M+g*A,r[8]=u*d+p*y+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,p=c*r-a*l,g=e*f+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=f*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Xo.makeScale(t,e)),this}rotate(t){return this.premultiply(Xo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Xo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Xo=new re;function Ru(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hp(){const i=qr("canvas");return i.style.display="block",i}const Bh={};function Dr(i){i in Bh||(Bh[i]=!0,console.warn(i))}function Wp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Xp(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function qp(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const pe={enabled:!0,workingColorSpace:fr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Te&&(i.r=Ei(i.r),i.g=Ei(i.g),i.b=Ei(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Te&&(i.r=$s(i.r),i.g=$s(i.g),i.b=$s(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===qn?Co:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const kh=[.64,.33,.3,.6,.15,.06],Gh=[.2126,.7152,.0722],Vh=[.3127,.329],Hh=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wh=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);pe.define({[fr]:{primaries:kh,whitePoint:Vh,transfer:Co,toXYZ:Hh,fromXYZ:Wh,luminanceCoefficients:Gh,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:kh,whitePoint:Vh,transfer:Te,toXYZ:Hh,fromXYZ:Wh,luminanceCoefficients:Gh,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}});let Es;class Yp{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Es===void 0&&(Es=qr("canvas")),Es.width=t.width,Es.height=t.height;const n=Es.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Es}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=qr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ei(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ei(e[n]/255)*255):e[n]=Ei(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let $p=0;class Pu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=ri(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(qo(s[a].image)):r.push(qo(s[a]))}else r=qo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function qo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let jp=0;class an extends ur{constructor(t=an.DEFAULT_IMAGE,e=an.DEFAULT_MAPPING,n=os,s=os,r=ei,a=ls,o=$n,l=Ri,c=an.DEFAULT_ANISOTROPY,h=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=ri(),this.name="",this.source=new Pu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ci:t.x=t.x-Math.floor(t.x);break;case os:t.x=t.x<0?0:1;break;case ql:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ci:t.y=t.y-Math.floor(t.y);break;case os:t.y=t.y<0?0:1;break;case ql:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=vu;an.DEFAULT_ANISOTROPY=1;class Ae{constructor(t=0,e=0,n=0,s=1){Ae.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,y=(p+1)/2,I=(d+1)/2,A=(h+u)/4,R=(f+x)/4,L=(g+m)/4;return M>y&&M>I?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=A/n,r=R/n):y>I?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=A/s,r=L/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=R/r,s=L/r),this.set(n,s,r,e),this}let S=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(f-x)/S,this.z=(u-h)/S,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Zp extends ur{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new an(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Pu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ms extends Zp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Iu extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jp extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Tn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3];const u=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(f!==x||l!==u||c!==p||h!==g){let m=1-o;const d=l*u+c*p+h*g+f*x,S=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){const I=Math.sqrt(M),A=Math.atan2(I,d*S);m=Math.sin(m*A)/I,o=Math.sin(o*A)/I}const y=o*S;if(l=l*m+u*y,c=c*m+p*y,h=h*m+g*y,f=f*m+x*y,m===1-o){const I=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=I,c*=I,h*=I,f*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*f+l*p-c*u,t[e+1]=l*g+h*u+c*f-o*p,t[e+2]=c*g+h*p+o*u-l*f,t[e+3]=h*g-o*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"YXZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"ZXY":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"ZYX":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"YZX":this._x=u*h*f+c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f-u*p*g;break;case"XZY":this._x=u*h*f-c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>f){const p=2*Math.sqrt(1+n-o-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){const p=2*Math.sqrt(1+o-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(tn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Yo.copy(this).projectOnVector(t),this.sub(Yo)}reflect(t){return this.sub(Yo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(tn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Yo=new P,Xh=new Tn;class ys{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Vn):Vn.fromBufferAttribute(r,a),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_a.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_a.copy(n.boundingBox)),_a.applyMatrix4(t.matrixWorld),this.union(_a)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(gr),ya.subVectors(this.max,gr),Ts.subVectors(t.a,gr),As.subVectors(t.b,gr),Cs.subVectors(t.c,gr),Di.subVectors(As,Ts),Oi.subVectors(Cs,As),Zi.subVectors(Ts,Cs);let e=[0,-Di.z,Di.y,0,-Oi.z,Oi.y,0,-Zi.z,Zi.y,Di.z,0,-Di.x,Oi.z,0,-Oi.x,Zi.z,0,-Zi.x,-Di.y,Di.x,0,-Oi.y,Oi.x,0,-Zi.y,Zi.x,0];return!$o(e,Ts,As,Cs,ya)||(e=[1,0,0,0,1,0,0,0,1],!$o(e,Ts,As,Cs,ya))?!1:(Ma.crossVectors(Di,Oi),e=[Ma.x,Ma.y,Ma.z],$o(e,Ts,As,Cs,ya))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const hi=[new P,new P,new P,new P,new P,new P,new P,new P],Vn=new P,_a=new ys,Ts=new P,As=new P,Cs=new P,Di=new P,Oi=new P,Zi=new P,gr=new P,ya=new P,Ma=new P,Ji=new P;function $o(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ji.fromArray(i,r);const o=s.x*Math.abs(Ji.x)+s.y*Math.abs(Ji.y)+s.z*Math.abs(Ji.z),l=t.dot(Ji),c=e.dot(Ji),h=n.dot(Ji);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Kp=new ys,vr=new P,jo=new P;class Ms{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Kp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vr.subVectors(t,this.center);const e=vr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(vr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vr.copy(t.center).add(jo)),this.expandByPoint(vr.copy(t.center).sub(jo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const fi=new P,Zo=new P,Sa=new P,Ni=new P,Jo=new P,ba=new P,Ko=new P;class Ro{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fi.copy(this.origin).addScaledVector(this.direction,e),fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Zo.copy(t).add(e).multiplyScalar(.5),Sa.copy(e).sub(t).normalize(),Ni.copy(this.origin).sub(Zo);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Sa),o=Ni.dot(this.direction),l=-Ni.dot(Sa),c=Ni.lengthSq(),h=Math.abs(1-a*a);let f,u,p,g;if(h>0)if(f=a*l-o,u=a*o-l,g=r*h,f>=0)if(u>=-g)if(u<=g){const x=1/h;f*=x,u*=x,p=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Zo).addScaledVector(Sa,u),p}intersectSphere(t,e){fi.subVectors(t.center,this.origin);const n=fi.dot(this.direction),s=fi.dot(fi)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,fi)!==null}intersectTriangle(t,e,n,s,r){Jo.subVectors(e,t),ba.subVectors(n,t),Ko.crossVectors(Jo,ba);let a=this.direction.dot(Ko),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ni.subVectors(this.origin,t);const l=o*this.direction.dot(ba.crossVectors(Ni,ba));if(l<0)return null;const c=o*this.direction.dot(Jo.cross(Ni));if(c<0||l+c>a)return null;const h=-o*Ni.dot(Ko);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class le{constructor(t,e,n,s,r,a,o,l,c,h,f,u,p,g,x,m){le.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,p,g,x,m)}set(t,e,n,s,r,a,o,l,c,h,f,u,p,g,x,m){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new le().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Rs.setFromMatrixColumn(t,0).length(),r=1/Rs.setFromMatrixColumn(t,1).length(),a=1/Rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const u=a*h,p=a*f,g=o*h,x=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+g*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*h,p=l*f,g=c*h,x=c*f;e[0]=u+x*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*h,p=l*f,g=c*h,x=c*f;e[0]=u-x*o,e[4]=-a*f,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*h,p=a*f,g=o*h,x=o*f;e[0]=l*h,e[4]=g*c-p,e[8]=u*c+x,e[1]=l*f,e[5]=x*c+u,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,p=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-u*f,e[8]=g*f+p,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*f+g,e[10]=u-x*f}else if(t.order==="XZY"){const u=a*l,p=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=a*h,e[9]=p*f-g,e[2]=g*f-p,e[6]=o*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qp,t,tm)}lookAt(t,e,n){const s=this.elements;return Rn.subVectors(t,e),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Fi.crossVectors(n,Rn),Fi.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Fi.crossVectors(n,Rn)),Fi.normalize(),wa.crossVectors(Rn,Fi),s[0]=Fi.x,s[4]=wa.x,s[8]=Rn.x,s[1]=Fi.y,s[5]=wa.y,s[9]=Rn.y,s[2]=Fi.z,s[6]=wa.z,s[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],g=n[2],x=n[6],m=n[10],d=n[14],S=n[3],M=n[7],y=n[11],I=n[15],A=s[0],R=s[4],L=s[8],E=s[12],w=s[1],D=s[5],H=s[9],W=s[13],$=s[2],st=s[6],Z=s[10],ft=s[14],K=s[3],St=s[7],Ct=s[11],Ut=s[15];return r[0]=a*A+o*w+l*$+c*K,r[4]=a*R+o*D+l*st+c*St,r[8]=a*L+o*H+l*Z+c*Ct,r[12]=a*E+o*W+l*ft+c*Ut,r[1]=h*A+f*w+u*$+p*K,r[5]=h*R+f*D+u*st+p*St,r[9]=h*L+f*H+u*Z+p*Ct,r[13]=h*E+f*W+u*ft+p*Ut,r[2]=g*A+x*w+m*$+d*K,r[6]=g*R+x*D+m*st+d*St,r[10]=g*L+x*H+m*Z+d*Ct,r[14]=g*E+x*W+m*ft+d*Ut,r[3]=S*A+M*w+y*$+I*K,r[7]=S*R+M*D+y*st+I*St,r[11]=S*L+M*H+y*Z+I*Ct,r[15]=S*E+M*W+y*ft+I*Ut,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],g=t[3],x=t[7],m=t[11],d=t[15];return g*(+r*l*f-s*c*f-r*o*u+n*c*u+s*o*p-n*l*p)+x*(+e*l*p-e*c*u+r*a*u-s*a*p+s*c*h-r*l*h)+m*(+e*c*f-e*o*p-r*a*f+n*a*p+r*o*h-n*c*h)+d*(-s*o*h-e*l*f+e*o*u+s*a*f-n*a*u+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],g=t[12],x=t[13],m=t[14],d=t[15],S=f*m*c-x*u*c+x*l*p-o*m*p-f*l*d+o*u*d,M=g*u*c-h*m*c-g*l*p+a*m*p+h*l*d-a*u*d,y=h*x*c-g*f*c+g*o*p-a*x*p-h*o*d+a*f*d,I=g*f*l-h*x*l-g*o*u+a*x*u+h*o*m-a*f*m,A=e*S+n*M+s*y+r*I;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return t[0]=S*R,t[1]=(x*u*r-f*m*r-x*s*p+n*m*p+f*s*d-n*u*d)*R,t[2]=(o*m*r-x*l*r+x*s*c-n*m*c-o*s*d+n*l*d)*R,t[3]=(f*l*r-o*u*r-f*s*c+n*u*c+o*s*p-n*l*p)*R,t[4]=M*R,t[5]=(h*m*r-g*u*r+g*s*p-e*m*p-h*s*d+e*u*d)*R,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*d-e*l*d)*R,t[7]=(a*u*r-h*l*r+h*s*c-e*u*c-a*s*p+e*l*p)*R,t[8]=y*R,t[9]=(g*f*r-h*x*r-g*n*p+e*x*p+h*n*d-e*f*d)*R,t[10]=(a*x*r-g*o*r+g*n*c-e*x*c-a*n*d+e*o*d)*R,t[11]=(h*o*r-a*f*r-h*n*c+e*f*c+a*n*p-e*o*p)*R,t[12]=I*R,t[13]=(h*x*s-g*f*s+g*n*u-e*x*u-h*n*m+e*f*m)*R,t[14]=(g*o*s-a*x*s-g*n*l+e*x*l+a*n*m-e*o*m)*R,t[15]=(a*f*s-h*o*s+h*n*l-e*f*l-a*n*u+e*o*u)*R,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,p=r*h,g=r*f,x=a*h,m=a*f,d=o*f,S=l*c,M=l*h,y=l*f,I=n.x,A=n.y,R=n.z;return s[0]=(1-(x+d))*I,s[1]=(p+y)*I,s[2]=(g-M)*I,s[3]=0,s[4]=(p-y)*A,s[5]=(1-(u+d))*A,s[6]=(m+S)*A,s[7]=0,s[8]=(g+M)*R,s[9]=(m-S)*R,s[10]=(1-(u+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Rs.set(s[0],s[1],s[2]).length();const a=Rs.set(s[4],s[5],s[6]).length(),o=Rs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Hn.copy(this);const c=1/r,h=1/a,f=1/o;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=f,Hn.elements[9]*=f,Hn.elements[10]*=f,e.setFromRotationMatrix(Hn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=bi){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s);let p,g;if(o===bi)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===fo)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=bi){const l=this.elements,c=1/(e-t),h=1/(n-s),f=1/(a-r),u=(e+t)*c,p=(n+s)*h;let g,x;if(o===bi)g=(a+r)*f,x=-2*f;else if(o===fo)g=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Rs=new P,Hn=new le,Qp=new P(0,0,0),tm=new P(1,1,1),Fi=new P,wa=new P,Rn=new P,qh=new le,Yh=new Tn;class _n{constructor(t=0,e=0,n=0,s=_n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(tn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(tn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-tn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(tn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-tn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return qh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yh.setFromEuler(this),this.setFromQuaternion(Yh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_n.DEFAULT_ORDER="XYZ";class Zc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let em=0;const $h=new P,Ps=new Tn,ui=new le,Ea=new P,xr=new P,nm=new P,im=new Tn,jh=new P(1,0,0),Zh=new P(0,1,0),Jh=new P(0,0,1),Kh={type:"added"},sm={type:"removed"},Is={type:"childadded",child:null},Qo={type:"childremoved",child:null};class je extends ur{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=je.DEFAULT_UP.clone();const t=new P,e=new _n,n=new Tn,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new re}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=je.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.premultiply(Ps),this}rotateX(t){return this.rotateOnAxis(jh,t)}rotateY(t){return this.rotateOnAxis(Zh,t)}rotateZ(t){return this.rotateOnAxis(Jh,t)}translateOnAxis(t,e){return $h.copy(t).applyQuaternion(this.quaternion),this.position.add($h.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jh,t)}translateY(t){return this.translateOnAxis(Zh,t)}translateZ(t){return this.translateOnAxis(Jh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ea.copy(t):Ea.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(xr,Ea,this.up):ui.lookAt(Ea,xr,this.up),this.quaternion.setFromRotationMatrix(ui),s&&(ui.extractRotation(s.matrixWorld),Ps.setFromRotationMatrix(ui),this.quaternion.premultiply(Ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kh),Is.child=t,this.dispatchEvent(Is),Is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(sm),Qo.child=t,this.dispatchEvent(Qo),Qo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kh),Is.child=t,this.dispatchEvent(Is),Is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,t,nm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,im,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}je.DEFAULT_UP=new P(0,1,0);je.DEFAULT_MATRIX_AUTO_UPDATE=!0;je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Wn=new P,di=new P,tl=new P,pi=new P,Ls=new P,Us=new P,Qh=new P,el=new P,nl=new P,il=new P,sl=new Ae,rl=new Ae,al=new Ae;class zn{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Wn.subVectors(t,e),s.cross(Wn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Wn.subVectors(s,e),di.subVectors(n,e),tl.subVectors(t,e);const a=Wn.dot(Wn),o=Wn.dot(di),l=Wn.dot(tl),c=di.dot(di),h=di.dot(tl),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const u=1/f,p=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,pi.x),l.addScaledVector(a,pi.y),l.addScaledVector(o,pi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return sl.setScalar(0),rl.setScalar(0),al.setScalar(0),sl.fromBufferAttribute(t,e),rl.fromBufferAttribute(t,n),al.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(sl,r.x),a.addScaledVector(rl,r.y),a.addScaledVector(al,r.z),a}static isFrontFacing(t,e,n,s){return Wn.subVectors(n,e),di.subVectors(t,e),Wn.cross(di).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Wn.cross(di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return zn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return zn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return zn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return zn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return zn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Ls.subVectors(s,n),Us.subVectors(r,n),el.subVectors(t,n);const l=Ls.dot(el),c=Us.dot(el);if(l<=0&&c<=0)return e.copy(n);nl.subVectors(t,s);const h=Ls.dot(nl),f=Us.dot(nl);if(h>=0&&f<=h)return e.copy(s);const u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Ls,a);il.subVectors(t,r);const p=Ls.dot(il),g=Us.dot(il);if(g>=0&&p<=g)return e.copy(r);const x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Us,o);const m=h*g-p*f;if(m<=0&&f-h>=0&&p-g>=0)return Qh.subVectors(r,s),o=(f-h)/(f-h+(p-g)),e.copy(s).addScaledVector(Qh,o);const d=1/(m+x+u);return a=x*d,o=u*d,e.copy(n).addScaledVector(Ls,a).addScaledVector(Us,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Lu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Ta={h:0,s:0,l:0};function ol(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Lt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=jc(t,1),e=tn(e,0,1),n=tn(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ol(a,r,t+1/3),this.g=ol(a,r,t),this.b=ol(a,r,t-1/3)}return pe.toWorkingColorSpace(this,s),this}setStyle(t,e=Ie){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){const n=Lu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ei(t.r),this.g=Ei(t.g),this.b=Ei(t.b),this}copyLinearToSRGB(t){return this.r=$s(t.r),this.g=$s(t.g),this.b=$s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return pe.fromWorkingColorSpace(cn.copy(this),t),Math.round(tn(cn.r*255,0,255))*65536+Math.round(tn(cn.g*255,0,255))*256+Math.round(tn(cn.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.fromWorkingColorSpace(cn.copy(this),e);const n=cn.r,s=cn.g,r=cn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.fromWorkingColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=Ie){pe.fromWorkingColorSpace(cn.copy(this),t);const e=cn.r,n=cn.g,s=cn.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(Ta);const n=Br(zi.h,Ta.h,e),s=Br(zi.s,Ta.s,e),r=Br(zi.l,Ta.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const cn=new Lt;Lt.NAMES=Lu;let rm=0;class $i extends ur{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=ri(),this.name="",this.blending=Zn,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ol,this.blendDst=Nl,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ws,this.stencilZFail=ws,this.stencilZPass=ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zn&&(n.blending=this.blending),this.side!==qi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ol&&(n.blendSrc=this.blendSrc),this.blendDst!==Nl&&(n.blendDst=this.blendDst),this.blendEquation!==ss&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ws&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ws&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ws&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Gt extends $i{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=gu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const $e=new P,Aa=new ht;class qe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=_c,this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Aa.fromBufferAttribute(this,e),Aa.applyMatrix3(t),this.setXY(e,Aa.x,Aa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Yn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ee(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Yn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Yn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Yn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Yn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array),r=Ee(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==_c&&(t.usage=this.usage),t}}class Uu extends qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Du extends qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class fe extends qe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let am=0;const Fn=new le,ll=new je,Ds=new P,Pn=new ys,_r=new ys,Qe=new P;class Re extends ur{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ru(t)?Du:Uu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,n){return Fn.makeTranslation(t,e,n),this.applyMatrix4(Fn),this}scale(t,e,n){return Fn.makeScale(t,e,n),this.applyMatrix4(Fn),this}lookAt(t){return ll.lookAt(t),ll.updateMatrix(),this.applyMatrix4(ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new fe(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ys);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ms);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];_r.setFromBufferAttribute(o),this.morphTargetsRelative?(Qe.addVectors(Pn.min,_r.min),Pn.expandByPoint(Qe),Qe.addVectors(Pn.max,_r.max),Pn.expandByPoint(Qe)):(Pn.expandByPoint(_r.min),Pn.expandByPoint(_r.max))}Pn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Qe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Qe));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Qe.fromBufferAttribute(o,c),l&&(Ds.fromBufferAttribute(t,c),Qe.add(Ds)),s=Math.max(s,n.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qe(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new P,l[L]=new P;const c=new P,h=new P,f=new P,u=new ht,p=new ht,g=new ht,x=new P,m=new P;function d(L,E,w){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,E),f.fromBufferAttribute(n,w),u.fromBufferAttribute(r,L),p.fromBufferAttribute(r,E),g.fromBufferAttribute(r,w),h.sub(c),f.sub(c),p.sub(u),g.sub(u);const D=1/(p.x*g.y-g.x*p.y);isFinite(D)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(D),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(D),o[L].add(x),o[E].add(x),o[w].add(x),l[L].add(m),l[E].add(m),l[w].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let L=0,E=S.length;L<E;++L){const w=S[L],D=w.start,H=w.count;for(let W=D,$=D+H;W<$;W+=3)d(t.getX(W+0),t.getX(W+1),t.getX(W+2))}const M=new P,y=new P,I=new P,A=new P;function R(L){I.fromBufferAttribute(s,L),A.copy(I);const E=o[L];M.copy(E),M.sub(I.multiplyScalar(I.dot(E))).normalize(),y.crossVectors(A,E);const D=y.dot(l[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,D)}for(let L=0,E=S.length;L<E;++L){const w=S[L],D=w.start,H=w.count;for(let W=D,$=D+H;W<$;W+=3)R(t.getX(W+0)),R(t.getX(W+1)),R(t.getX(W+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,f=new P;if(t)for(let u=0,p=t.count;u<p;u+=3){const g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h);let p=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let d=0;d<h;d++)u[g++]=c[p++]}return new qe(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Re,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){const u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){const p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const tf=new le,Ki=new Ro,Ca=new Ms,ef=new P,Ra=new P,Pa=new P,Ia=new P,cl=new P,La=new P,nf=new P,Ua=new P;class tt extends je{constructor(t=new Re,e=new Gt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){La.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],f=r[l];h!==0&&(cl.fromBufferAttribute(f,t),a?La.addScaledVector(cl,h):La.addScaledVector(cl.sub(e),h))}e.add(La)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(r),Ki.copy(t.ray).recast(t.near),!(Ca.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(Ca,ef)===null||Ki.origin.distanceToSquared(ef)>(t.far-t.near)**2))&&(tf.copy(r).invert(),Ki.copy(t.ray).applyMatrix4(tf),!(n.boundingBox!==null&&Ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ki)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){const m=u[g],d=a[m.materialIndex],S=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=S,I=M;y<I;y+=3){const A=o.getX(y),R=o.getX(y+1),L=o.getX(y+2);s=Da(this,d,t,n,c,h,f,A,R,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){const S=o.getX(m),M=o.getX(m+1),y=o.getX(m+2);s=Da(this,a,t,n,c,h,f,S,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){const m=u[g],d=a[m.materialIndex],S=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=S,I=M;y<I;y+=3){const A=y,R=y+1,L=y+2;s=Da(this,d,t,n,c,h,f,A,R,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){const S=m,M=m+1,y=m+2;s=Da(this,a,t,n,c,h,f,S,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function om(i,t,e,n,s,r,a,o){let l;if(t.side===yn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===qi,o),l===null)return null;Ua.copy(o),Ua.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Ua);return c<e.near||c>e.far?null:{distance:c,point:Ua.clone(),object:i}}function Da(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Ra),i.getVertexPosition(l,Pa),i.getVertexPosition(c,Ia);const h=om(i,t,e,n,Ra,Pa,Ia,nf);if(h){const f=new P;zn.getBarycoord(nf,Ra,Pa,Ia,f),s&&(h.uv=zn.getInterpolatedAttribute(s,o,l,c,f,new ht)),r&&(h.uv1=zn.getInterpolatedAttribute(r,o,l,c,f,new ht)),a&&(h.normal=zn.getInterpolatedAttribute(a,o,l,c,f,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new P,materialIndex:0};zn.getNormal(Ra,Pa,Ia,u.normal),h.face=u,h.barycoord=f}return h}class We extends Re{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],f=[];let u=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(f,2));function g(x,m,d,S,M,y,I,A,R,L,E){const w=y/R,D=I/L,H=y/2,W=I/2,$=A/2,st=R+1,Z=L+1;let ft=0,K=0;const St=new P;for(let Ct=0;Ct<Z;Ct++){const Ut=Ct*D-W;for(let Jt=0;Jt<st;Jt++){const ue=Jt*w-H;St[x]=ue*S,St[m]=Ut*M,St[d]=$,c.push(St.x,St.y,St.z),St[x]=0,St[m]=0,St[d]=A>0?1:-1,h.push(St.x,St.y,St.z),f.push(Jt/R),f.push(1-Ct/L),ft+=1}}for(let Ct=0;Ct<L;Ct++)for(let Ut=0;Ut<R;Ut++){const Jt=u+Ut+st*Ct,ue=u+Ut+st*(Ct+1),it=u+(Ut+1)+st*(Ct+1),gt=u+(Ut+1)+st*Ct;l.push(Jt,ue,gt),l.push(ue,it,gt),K+=6}o.addGroup(p,K,E),p+=K,u+=ft}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new We(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function sr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function pn(i){const t={};for(let e=0;e<i.length;e++){const n=sr(i[e]);for(const s in n)t[s]=n[s]}return t}function lm(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ou(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}const cm={clone:sr,merge:pn};var hm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ze extends $i{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hm,this.fragmentShader=fm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=sr(t.uniforms),this.uniformsGroups=lm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Nu extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=bi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Bi=new P,sf=new ht,rf=new ht;class In extends Nu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Xr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(zr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xr*2*Math.atan(Math.tan(zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z)}getViewSize(t,e){return this.getViewBounds(t,sf,rf),e.subVectors(rf,sf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(zr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Os=-90,Ns=1;class um extends je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new In(Os,Ns,t,e);s.layers=this.layers,this.add(s);const r=new In(Os,Ns,t,e);r.layers=this.layers,this.add(r);const a=new In(Os,Ns,t,e);a.layers=this.layers,this.add(a);const o=new In(Os,Ns,t,e);o.layers=this.layers,this.add(o);const l=new In(Os,Ns,t,e);l.layers=this.layers,this.add(l);const c=new In(Os,Ns,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===bi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Fu extends an{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:tr,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class dm extends ms{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Fu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ei}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new We(5,5,5),r=new ze({name:"CubemapFromEquirect",uniforms:sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:Hi});r.uniforms.tEquirect.value=e;const a=new tt(s,r),o=e.minFilter;return e.minFilter===ls&&(e.minFilter=ei),new um(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const hl=new P,pm=new P,mm=new re;class Si{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=hl.subVectors(n,e).cross(pm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(hl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||mm.getNormalMatrix(t),s=this.coplanarPoint(hl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Qi=new Ms,Oa=new P;class Jc{constructor(t=new Si,e=new Si,n=new Si,s=new Si,r=new Si,a=new Si){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=bi){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],p=s[8],g=s[9],x=s[10],m=s[11],d=s[12],S=s[13],M=s[14],y=s[15];if(n[0].setComponents(l-r,u-c,m-p,y-d).normalize(),n[1].setComponents(l+r,u+c,m+p,y+d).normalize(),n[2].setComponents(l+a,u+h,m+g,y+S).normalize(),n[3].setComponents(l-a,u-h,m-g,y-S).normalize(),n[4].setComponents(l-o,u-f,m-x,y-M).normalize(),e===bi)n[5].setComponents(l+o,u+f,m+x,y+M).normalize();else if(e===fo)n[5].setComponents(o,f,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(t){return Qi.center.set(0,0,0),Qi.radius=.7071067811865476,Qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Oa.x=s.normal.x>0?t.max.x:t.min.x,Oa.y=s.normal.y>0?t.max.y:t.min.y,Oa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Oa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function zu(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function gm(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){const h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<f.length;p++){const g=f[u],x=f[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,f[u]=x)}f.length=u+1;for(let p=0,g=f.length;p<g;p++){const x=f[p];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class Qt extends Re{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,p=[],g=[],x=[],m=[];for(let d=0;d<h;d++){const S=d*u-a;for(let M=0;M<c;M++){const y=M*f-r;g.push(y,-S,0),x.push(0,0,1),m.push(M/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let S=0;S<o;S++){const M=S+c*d,y=S+c*(d+1),I=S+1+c*(d+1),A=S+1+c*d;p.push(M,y,A),p.push(y,I,A)}this.setIndex(p),this.setAttribute("position",new fe(g,3)),this.setAttribute("normal",new fe(x,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qt(t.width,t.height,t.widthSegments,t.heightSegments)}}var vm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xm=`#ifdef USE_ALPHAHASH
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
#endif`,_m=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ym=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bm=`#ifdef USE_AOMAP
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
#endif`,wm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Em=`#ifdef USE_BATCHING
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
#endif`,Tm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Am=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pm=`#ifdef USE_IRIDESCENCE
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
#endif`,Im=`#ifdef USE_BUMPMAP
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
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Bm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,km=`#define PI 3.141592653589793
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
} // validated`,Gm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vm=`vec3 transformedNormal = objectNormal;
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
#endif`,Hm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ym="gl_FragColor = linearToOutputTexel( gl_FragColor );",$m=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jm=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jm=`#ifdef USE_ENVMAP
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
#endif`,Km=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qm=`#ifdef USE_ENVMAP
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
#endif`,t0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,e0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,n0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,i0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,s0=`#ifdef USE_GRADIENTMAP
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
}`,r0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,a0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,l0=`uniform bool receiveShadow;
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
#endif`,c0=`#ifdef USE_ENVMAP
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
#endif`,h0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,u0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,p0=`PhysicalMaterial material;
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
#endif`,m0=`struct PhysicalMaterial {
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
}`,g0=`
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
#endif`,v0=`#if defined( RE_IndirectDiffuse )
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
#endif`,x0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,y0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,b0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,w0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,E0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,T0=`#if defined( USE_POINTS_UV )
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
#endif`,A0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,C0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,R0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,P0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,I0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L0=`#ifdef USE_MORPHTARGETS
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
#endif`,U0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,O0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,N0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,B0=`#ifdef USE_NORMALMAP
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
#endif`,k0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,G0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,V0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,H0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,W0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,X0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,q0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,j0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Z0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,eg=`float getShadowMask() {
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
}`,ng=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ig=`#ifdef USE_SKINNING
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
#endif`,sg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rg=`#ifdef USE_SKINNING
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
#endif`,ag=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,og=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hg=`#ifdef USE_TRANSMISSION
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
#endif`,fg=`#ifdef USE_TRANSMISSION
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const gg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vg=`uniform sampler2D t2D;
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
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_g=`#ifdef ENVMAP_TYPE_CUBE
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sg=`#include <common>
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
}`,bg=`#if DEPTH_PACKING == 3200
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
}`,wg=`#define DISTANCE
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
}`,Eg=`#define DISTANCE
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ag=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`uniform float scale;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Pg=`#include <common>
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Lg=`#define LAMBERT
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
}`,Ug=`#define LAMBERT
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
}`,Dg=`#define MATCAP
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
}`,Og=`#define MATCAP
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
}`,Ng=`#define NORMAL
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
}`,Fg=`#define NORMAL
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
}`,zg=`#define PHONG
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
}`,Bg=`#define PHONG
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
}`,kg=`#define STANDARD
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
}`,Gg=`#define STANDARD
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
}`,Vg=`#define TOON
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
}`,Hg=`#define TOON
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
}`,Wg=`uniform float size;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,qg=`#include <common>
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
}`,Yg=`uniform vec3 color;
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
}`,$g=`uniform float rotation;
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
}`,jg=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:vm,alphahash_pars_fragment:xm,alphamap_fragment:_m,alphamap_pars_fragment:ym,alphatest_fragment:Mm,alphatest_pars_fragment:Sm,aomap_fragment:bm,aomap_pars_fragment:wm,batching_pars_vertex:Em,batching_vertex:Tm,begin_vertex:Am,beginnormal_vertex:Cm,bsdfs:Rm,iridescence_fragment:Pm,bumpmap_pars_fragment:Im,clipping_planes_fragment:Lm,clipping_planes_pars_fragment:Um,clipping_planes_pars_vertex:Dm,clipping_planes_vertex:Om,color_fragment:Nm,color_pars_fragment:Fm,color_pars_vertex:zm,color_vertex:Bm,common:km,cube_uv_reflection_fragment:Gm,defaultnormal_vertex:Vm,displacementmap_pars_vertex:Hm,displacementmap_vertex:Wm,emissivemap_fragment:Xm,emissivemap_pars_fragment:qm,colorspace_fragment:Ym,colorspace_pars_fragment:$m,envmap_fragment:jm,envmap_common_pars_fragment:Zm,envmap_pars_fragment:Jm,envmap_pars_vertex:Km,envmap_physical_pars_fragment:c0,envmap_vertex:Qm,fog_vertex:t0,fog_pars_vertex:e0,fog_fragment:n0,fog_pars_fragment:i0,gradientmap_pars_fragment:s0,lightmap_pars_fragment:r0,lights_lambert_fragment:a0,lights_lambert_pars_fragment:o0,lights_pars_begin:l0,lights_toon_fragment:h0,lights_toon_pars_fragment:f0,lights_phong_fragment:u0,lights_phong_pars_fragment:d0,lights_physical_fragment:p0,lights_physical_pars_fragment:m0,lights_fragment_begin:g0,lights_fragment_maps:v0,lights_fragment_end:x0,logdepthbuf_fragment:_0,logdepthbuf_pars_fragment:y0,logdepthbuf_pars_vertex:M0,logdepthbuf_vertex:S0,map_fragment:b0,map_pars_fragment:w0,map_particle_fragment:E0,map_particle_pars_fragment:T0,metalnessmap_fragment:A0,metalnessmap_pars_fragment:C0,morphinstance_vertex:R0,morphcolor_vertex:P0,morphnormal_vertex:I0,morphtarget_pars_vertex:L0,morphtarget_vertex:U0,normal_fragment_begin:D0,normal_fragment_maps:O0,normal_pars_fragment:N0,normal_pars_vertex:F0,normal_vertex:z0,normalmap_pars_fragment:B0,clearcoat_normal_fragment_begin:k0,clearcoat_normal_fragment_maps:G0,clearcoat_pars_fragment:V0,iridescence_pars_fragment:H0,opaque_fragment:W0,packing:X0,premultiplied_alpha_fragment:q0,project_vertex:Y0,dithering_fragment:$0,dithering_pars_fragment:j0,roughnessmap_fragment:Z0,roughnessmap_pars_fragment:J0,shadowmap_pars_fragment:K0,shadowmap_pars_vertex:Q0,shadowmap_vertex:tg,shadowmask_pars_fragment:eg,skinbase_vertex:ng,skinning_pars_vertex:ig,skinning_vertex:sg,skinnormal_vertex:rg,specularmap_fragment:ag,specularmap_pars_fragment:og,tonemapping_fragment:lg,tonemapping_pars_fragment:cg,transmission_fragment:hg,transmission_pars_fragment:fg,uv_pars_fragment:ug,uv_pars_vertex:dg,uv_vertex:pg,worldpos_vertex:mg,background_vert:gg,background_frag:vg,backgroundCube_vert:xg,backgroundCube_frag:_g,cube_vert:yg,cube_frag:Mg,depth_vert:Sg,depth_frag:bg,distanceRGBA_vert:wg,distanceRGBA_frag:Eg,equirect_vert:Tg,equirect_frag:Ag,linedashed_vert:Cg,linedashed_frag:Rg,meshbasic_vert:Pg,meshbasic_frag:Ig,meshlambert_vert:Lg,meshlambert_frag:Ug,meshmatcap_vert:Dg,meshmatcap_frag:Og,meshnormal_vert:Ng,meshnormal_frag:Fg,meshphong_vert:zg,meshphong_frag:Bg,meshphysical_vert:kg,meshphysical_frag:Gg,meshtoon_vert:Vg,meshtoon_frag:Hg,points_vert:Wg,points_frag:Xg,shadow_vert:qg,shadow_frag:Yg,sprite_vert:$g,sprite_frag:jg},At={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},ti={basic:{uniforms:pn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:pn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Lt(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:pn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:pn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:pn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Lt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:pn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:pn([At.points,At.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:pn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:pn([At.common,At.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:pn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:pn([At.sprite,At.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:pn([At.common,At.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:pn([At.lights,At.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};ti.physical={uniforms:pn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};const Na={r:0,b:0,g:0},ts=new _n,Zg=new le;function Jg(i,t,e,n,s,r,a){const o=new Lt(0);let l=r===!0?0:1,c,h,f=null,u=0,p=null;function g(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?e:t).get(M)),M}function x(S){let M=!1;const y=g(S);y===null?d(o,l):y&&y.isColor&&(d(y,1),M=!0);const I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,M){const y=g(M);y&&(y.isCubeTexture||y.mapping===Ao)?(h===void 0&&(h=new tt(new We(1,1,1),new ze({name:"BackgroundCubeMaterial",uniforms:sr(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ts.copy(M.backgroundRotation),ts.x*=-1,ts.y*=-1,ts.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Zg.makeRotationFromEuler(ts)),h.material.toneMapped=pe.getTransfer(y.colorSpace)!==Te,(f!==y||u!==y.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=y,u=y.version,p=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new tt(new Qt(2,2),new ze({name:"BackgroundMaterial",uniforms:sr(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=pe.getTransfer(y.colorSpace)!==Te,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||u!==y.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,f=y,u=y.version,p=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function d(S,M){S.getRGB(Na,Ou(i)),n.buffers.color.setClear(Na.r,Na.g,Na.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(S,M=1){o.set(S),l=M,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,d(o,l)},render:x,addToRenderList:m}}function Kg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(w,D,H,W,$){let st=!1;const Z=f(W,H,D);r!==Z&&(r=Z,c(r.object)),st=p(w,W,H,$),st&&g(w,W,H,$),$!==null&&t.update($,i.ELEMENT_ARRAY_BUFFER),(st||a)&&(a=!1,y(w,D,H,W),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function f(w,D,H){const W=H.wireframe===!0;let $=n[w.id];$===void 0&&($={},n[w.id]=$);let st=$[D.id];st===void 0&&(st={},$[D.id]=st);let Z=st[W];return Z===void 0&&(Z=u(l()),st[W]=Z),Z}function u(w){const D=[],H=[],W=[];for(let $=0;$<e;$++)D[$]=0,H[$]=0,W[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:H,attributeDivisors:W,object:w,attributes:{},index:null}}function p(w,D,H,W){const $=r.attributes,st=D.attributes;let Z=0;const ft=H.getAttributes();for(const K in ft)if(ft[K].location>=0){const Ct=$[K];let Ut=st[K];if(Ut===void 0&&(K==="instanceMatrix"&&w.instanceMatrix&&(Ut=w.instanceMatrix),K==="instanceColor"&&w.instanceColor&&(Ut=w.instanceColor)),Ct===void 0||Ct.attribute!==Ut||Ut&&Ct.data!==Ut.data)return!0;Z++}return r.attributesNum!==Z||r.index!==W}function g(w,D,H,W){const $={},st=D.attributes;let Z=0;const ft=H.getAttributes();for(const K in ft)if(ft[K].location>=0){let Ct=st[K];Ct===void 0&&(K==="instanceMatrix"&&w.instanceMatrix&&(Ct=w.instanceMatrix),K==="instanceColor"&&w.instanceColor&&(Ct=w.instanceColor));const Ut={};Ut.attribute=Ct,Ct&&Ct.data&&(Ut.data=Ct.data),$[K]=Ut,Z++}r.attributes=$,r.attributesNum=Z,r.index=W}function x(){const w=r.newAttributes;for(let D=0,H=w.length;D<H;D++)w[D]=0}function m(w){d(w,0)}function d(w,D){const H=r.newAttributes,W=r.enabledAttributes,$=r.attributeDivisors;H[w]=1,W[w]===0&&(i.enableVertexAttribArray(w),W[w]=1),$[w]!==D&&(i.vertexAttribDivisor(w,D),$[w]=D)}function S(){const w=r.newAttributes,D=r.enabledAttributes;for(let H=0,W=D.length;H<W;H++)D[H]!==w[H]&&(i.disableVertexAttribArray(H),D[H]=0)}function M(w,D,H,W,$,st,Z){Z===!0?i.vertexAttribIPointer(w,D,H,$,st):i.vertexAttribPointer(w,D,H,W,$,st)}function y(w,D,H,W){x();const $=W.attributes,st=H.getAttributes(),Z=D.defaultAttributeValues;for(const ft in st){const K=st[ft];if(K.location>=0){let St=$[ft];if(St===void 0&&(ft==="instanceMatrix"&&w.instanceMatrix&&(St=w.instanceMatrix),ft==="instanceColor"&&w.instanceColor&&(St=w.instanceColor)),St!==void 0){const Ct=St.normalized,Ut=St.itemSize,Jt=t.get(St);if(Jt===void 0)continue;const ue=Jt.buffer,it=Jt.type,gt=Jt.bytesPerElement,Ft=it===i.INT||it===i.UNSIGNED_INT||St.gpuType===Vc;if(St.isInterleavedBufferAttribute){const xt=St.data,qt=xt.stride,Kt=St.offset;if(xt.isInstancedInterleavedBuffer){for(let Zt=0;Zt<K.locationSize;Zt++)d(K.location+Zt,xt.meshPerAttribute);w.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Zt=0;Zt<K.locationSize;Zt++)m(K.location+Zt);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let Zt=0;Zt<K.locationSize;Zt++)M(K.location+Zt,Ut/K.locationSize,it,Ct,qt*gt,(Kt+Ut/K.locationSize*Zt)*gt,Ft)}else{if(St.isInstancedBufferAttribute){for(let xt=0;xt<K.locationSize;xt++)d(K.location+xt,St.meshPerAttribute);w.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let xt=0;xt<K.locationSize;xt++)m(K.location+xt);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let xt=0;xt<K.locationSize;xt++)M(K.location+xt,Ut/K.locationSize,it,Ct,Ut*gt,Ut/K.locationSize*xt*gt,Ft)}}else if(Z!==void 0){const Ct=Z[ft];if(Ct!==void 0)switch(Ct.length){case 2:i.vertexAttrib2fv(K.location,Ct);break;case 3:i.vertexAttrib3fv(K.location,Ct);break;case 4:i.vertexAttrib4fv(K.location,Ct);break;default:i.vertexAttrib1fv(K.location,Ct)}}}}S()}function I(){L();for(const w in n){const D=n[w];for(const H in D){const W=D[H];for(const $ in W)h(W[$].object),delete W[$];delete D[H]}delete n[w]}}function A(w){if(n[w.id]===void 0)return;const D=n[w.id];for(const H in D){const W=D[H];for(const $ in W)h(W[$].object),delete W[$];delete D[H]}delete n[w.id]}function R(w){for(const D in n){const H=n[D];if(H[w.id]===void 0)continue;const W=H[w.id];for(const $ in W)h(W[$].object),delete W[$];delete H[w.id]}}function L(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:E,dispose:I,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function Qg(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let p=0;for(let g=0;g<f;g++)p+=h[g];e.update(p,n,1)}function l(c,h,f,u){if(f===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*u[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function tv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==$n&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const L=R===sa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Ri&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==ni&&!L)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:I,maxSamples:A}}function ev(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Si,o=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){const g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const S=r?0:n,M=S*4;let y=d.clippingState||null;l.value=y,y=h(g,u,M,p);for(let I=0;I!==M;++I)y[I]=e[I];d.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,g){const x=f!==null?f.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const d=p+x*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<d)&&(m=new Float32Array(d));for(let M=0,y=p;M!==x;++M,y+=4)a.copy(f[M]).applyMatrix4(S,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function nv(i){let t=new WeakMap;function e(a,o){return o===Wl?a.mapping=tr:o===Xl&&(a.mapping=er),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Wl||o===Xl)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new dm(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Bu extends Nu{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Xs=4,af=[.125,.215,.35,.446,.526,.582],as=20,fl=new Bu,of=new Lt;let ul=null,dl=0,pl=0,ml=!1;const ns=(1+Math.sqrt(5))/2,Fs=1/ns,lf=[new P(-ns,Fs,0),new P(ns,Fs,0),new P(-Fs,0,ns),new P(Fs,0,ns),new P(0,ns,-Fs),new P(0,ns,Fs),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class cf{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ul=this._renderer.getRenderTarget(),dl=this._renderer.getActiveCubeFace(),pl=this._renderer.getActiveMipmapLevel(),ml=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ff(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ul,dl,pl),this._renderer.xr.enabled=ml,t.scissorTest=!1,Fa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===tr||t.mapping===er?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ul=this._renderer.getRenderTarget(),dl=this._renderer.getActiveCubeFace(),pl=this._renderer.getActiveMipmapLevel(),ml=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ei,minFilter:ei,generateMipmaps:!1,type:sa,format:$n,colorSpace:fr,depthBuffer:!1},s=hf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hf(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=iv(r)),this._blurMaterial=sv(r,t,e)}return s}_compileMaterial(t){const e=new tt(this._lodPlanes[0],t);this._renderer.compile(e,fl)}_sceneToCubeUV(t,e,n,s){const o=new In(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(of),h.toneMapping=Wi,h.autoClear=!1;const p=new Gt({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),g=new tt(new We,p);let x=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,x=!0):(p.color.copy(of),x=!0);for(let d=0;d<6;d++){const S=d%3;S===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):S===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));const M=this._cubeSize;Fa(s,S*M,d>2?M:0,M,M),h.setRenderTarget(s),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===tr||t.mapping===er;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=uf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ff());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new tt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Fa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,fl)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=lf[(s-r-1)%lf.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new tt(this._lodPlanes[s],c),u=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*as-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):as;m>as&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${as}`);const d=[];let S=0;for(let R=0;R<as;++R){const L=R/x,E=Math.exp(-L*L/2);d.push(E),R===0?S+=E:R<m&&(S+=2*E)}for(let R=0;R<d.length;R++)d[R]=d[R]/S;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=d,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:M}=this;u.dTheta.value=g,u.mipInt.value=M-n;const y=this._sizeLods[s],I=3*y*(s>M-Xs?s-M+Xs:0),A=4*(this._cubeSize-y);Fa(e,I,A,3*y,2*y),l.setRenderTarget(e),l.render(f,fl)}}function iv(i){const t=[],e=[],n=[];let s=i;const r=i-Xs+1+af.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Xs?l=af[a-i+Xs-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,g=6,x=3,m=2,d=1,S=new Float32Array(x*g*p),M=new Float32Array(m*g*p),y=new Float32Array(d*g*p);for(let A=0;A<p;A++){const R=A%3*2/3-1,L=A>2?0:-1,E=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];S.set(E,x*g*A),M.set(u,m*g*A);const w=[A,A,A,A,A,A];y.set(w,d*g*A)}const I=new Re;I.setAttribute("position",new qe(S,x)),I.setAttribute("uv",new qe(M,m)),I.setAttribute("faceIndex",new qe(y,d)),t.push(I),s>Xs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function hf(i,t,e){const n=new ms(i,t,e);return n.texture.mapping=Ao,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function sv(i,t,e){const n=new Float32Array(as),s=new P(0,1,0);return new ze({name:"SphericalGaussianBlur",defines:{n:as,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Kc(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function ff(){return new ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kc(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function uf(){return new ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Kc(){return`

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
	`}function rv(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Wl||l===Xl,h=l===tr||l===er;if(c||h){let f=t.get(o);const u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new cf(i)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new cf(i)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function av(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Dr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ov(i,t,e,n){const s={},r=new WeakMap;function a(f){const u=f.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const x=u.morphAttributes[g];for(let m=0,d=x.length;m<d;m++)t.remove(x[m])}u.removeEventListener("dispose",a),delete s[u.id];const p=r.get(u);p&&(t.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(f){const u=f.attributes;for(const g in u)t.update(u[g],i.ARRAY_BUFFER);const p=f.morphAttributes;for(const g in p){const x=p[g];for(let m=0,d=x.length;m<d;m++)t.update(x[m],i.ARRAY_BUFFER)}}function c(f){const u=[],p=f.index,g=f.attributes.position;let x=0;if(p!==null){const S=p.array;x=p.version;for(let M=0,y=S.length;M<y;M+=3){const I=S[M+0],A=S[M+1],R=S[M+2];u.push(I,A,A,R,R,I)}}else if(g!==void 0){const S=g.array;x=g.version;for(let M=0,y=S.length/3-1;M<y;M+=3){const I=M+0,A=M+1,R=M+2;u.push(I,A,A,R,R,I)}}else return;const m=new(Ru(u)?Du:Uu)(u,1);m.version=x;const d=r.get(f);d&&t.remove(d),r.set(f,m)}function h(f){const u=r.get(f);if(u){const p=f.index;p!==null&&u.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function lv(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,p){i.drawElements(n,p,r,u*a),e.update(p,n,1)}function c(u,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,u*a,g),e.update(p,n,g))}function h(u,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,n,1)}function f(u,p,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<u.length;d++)c(u[d]/a,p[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,x,0,g);let d=0;for(let S=0;S<g;S++)d+=p[S]*x[S];e.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function cv(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function hv(i,t,e){const n=new WeakMap,s=new Ae;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==f){let E=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();const p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let M=0;p===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let y=o.attributes.position.count*M,I=1;y>t.maxTextureSize&&(I=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const A=new Float32Array(y*I*4*f),R=new Iu(A,y,I,f);R.type=ni,R.needsUpdate=!0;const L=M*4;for(let w=0;w<f;w++){const D=m[w],H=d[w],W=S[w],$=y*I*4*w;for(let st=0;st<D.count;st++){const Z=st*L;p===!0&&(s.fromBufferAttribute(D,st),A[$+Z+0]=s.x,A[$+Z+1]=s.y,A[$+Z+2]=s.z,A[$+Z+3]=0),g===!0&&(s.fromBufferAttribute(H,st),A[$+Z+4]=s.x,A[$+Z+5]=s.y,A[$+Z+6]=s.z,A[$+Z+7]=0),x===!0&&(s.fromBufferAttribute(W,st),A[$+Z+8]=s.x,A[$+Z+9]=s.y,A[$+Z+10]=s.z,A[$+Z+11]=W.itemSize===4?s.w:1)}}u={count:f,texture:R,size:new ht(y,I)},n.set(o,u),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];const g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function fv(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class ku extends an{constructor(t,e,n,s,r,a,o,l,c,h=Ys){if(h!==Ys&&h!==ir)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ys&&(n=ps),n===void 0&&h===ir&&(n=nr),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Dn,this.minFilter=l!==void 0?l:Dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Gu=new an,df=new ku(1,1),Vu=new Iu,Hu=new Jp,Wu=new Fu,pf=[],mf=[],gf=new Float32Array(16),vf=new Float32Array(9),xf=new Float32Array(4);function dr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=pf[s];if(r===void 0&&(r=new Float32Array(s),pf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Po(i,t){let e=mf[t];e===void 0&&(e=new Int32Array(t),mf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function uv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function dv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2fv(this.addr,t),Ke(e,t)}}function pv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;i.uniform3fv(this.addr,t),Ke(e,t)}}function mv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4fv(this.addr,t),Ke(e,t)}}function gv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;xf.set(n),i.uniformMatrix2fv(this.addr,!1,xf),Ke(e,n)}}function vv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;vf.set(n),i.uniformMatrix3fv(this.addr,!1,vf),Ke(e,n)}}function xv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;gf.set(n),i.uniformMatrix4fv(this.addr,!1,gf),Ke(e,n)}}function _v(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function yv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2iv(this.addr,t),Ke(e,t)}}function Mv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3iv(this.addr,t),Ke(e,t)}}function Sv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4iv(this.addr,t),Ke(e,t)}}function bv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function wv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2uiv(this.addr,t),Ke(e,t)}}function Ev(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3uiv(this.addr,t),Ke(e,t)}}function Tv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4uiv(this.addr,t),Ke(e,t)}}function Av(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(df.compareFunction=Cu,r=df):r=Gu,e.setTexture2D(t||r,s)}function Cv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Hu,s)}function Rv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Wu,s)}function Pv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Vu,s)}function Iv(i){switch(i){case 5126:return uv;case 35664:return dv;case 35665:return pv;case 35666:return mv;case 35674:return gv;case 35675:return vv;case 35676:return xv;case 5124:case 35670:return _v;case 35667:case 35671:return yv;case 35668:case 35672:return Mv;case 35669:case 35673:return Sv;case 5125:return bv;case 36294:return wv;case 36295:return Ev;case 36296:return Tv;case 35678:case 36198:case 36298:case 36306:case 35682:return Av;case 35679:case 36299:case 36307:return Cv;case 35680:case 36300:case 36308:case 36293:return Rv;case 36289:case 36303:case 36311:case 36292:return Pv}}function Lv(i,t){i.uniform1fv(this.addr,t)}function Uv(i,t){const e=dr(t,this.size,2);i.uniform2fv(this.addr,e)}function Dv(i,t){const e=dr(t,this.size,3);i.uniform3fv(this.addr,e)}function Ov(i,t){const e=dr(t,this.size,4);i.uniform4fv(this.addr,e)}function Nv(i,t){const e=dr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Fv(i,t){const e=dr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function zv(i,t){const e=dr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Bv(i,t){i.uniform1iv(this.addr,t)}function kv(i,t){i.uniform2iv(this.addr,t)}function Gv(i,t){i.uniform3iv(this.addr,t)}function Vv(i,t){i.uniform4iv(this.addr,t)}function Hv(i,t){i.uniform1uiv(this.addr,t)}function Wv(i,t){i.uniform2uiv(this.addr,t)}function Xv(i,t){i.uniform3uiv(this.addr,t)}function qv(i,t){i.uniform4uiv(this.addr,t)}function Yv(i,t,e){const n=this.cache,s=t.length,r=Po(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Gu,r[a])}function $v(i,t,e){const n=this.cache,s=t.length,r=Po(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Hu,r[a])}function jv(i,t,e){const n=this.cache,s=t.length,r=Po(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Wu,r[a])}function Zv(i,t,e){const n=this.cache,s=t.length,r=Po(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Vu,r[a])}function Jv(i){switch(i){case 5126:return Lv;case 35664:return Uv;case 35665:return Dv;case 35666:return Ov;case 35674:return Nv;case 35675:return Fv;case 35676:return zv;case 5124:case 35670:return Bv;case 35667:case 35671:return kv;case 35668:case 35672:return Gv;case 35669:case 35673:return Vv;case 5125:return Hv;case 36294:return Wv;case 36295:return Xv;case 36296:return qv;case 35678:case 36198:case 36298:case 36306:case 35682:return Yv;case 35679:case 36299:case 36307:return $v;case 35680:case 36300:case 36308:case 36293:return jv;case 36289:case 36303:case 36311:case 36292:return Zv}}class Kv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Iv(e.type)}}class Qv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jv(e.type)}}class tx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const gl=/(\w+)(\])?(\[|\.)?/g;function _f(i,t){i.seq.push(t),i.map[t.id]=t}function ex(i,t,e){const n=i.name,s=n.length;for(gl.lastIndex=0;;){const r=gl.exec(n),a=gl.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){_f(e,c===void 0?new Kv(o,i,t):new Qv(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new tx(o),_f(e,f)),e=f}}}class oo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);ex(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function yf(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const nx=37297;let ix=0;function sx(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Mf=new re;function rx(i){pe._getMatrix(Mf,pe.workingColorSpace,i);const t=`mat3( ${Mf.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case Co:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Sf(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+sx(i.getShaderSource(t),a)}else return s}function ax(i,t){const e=rx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ox(i,t){let e;switch(t){case cp:e="Linear";break;case hp:e="Reinhard";break;case fp:e="Cineon";break;case up:e="ACESFilmic";break;case pp:e="AgX";break;case mp:e="Neutral";break;case dp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const za=new P;function lx(){pe.getLuminanceCoefficients(za);const i=za.x.toFixed(4),t=za.y.toFixed(4),e=za.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Or).join(`
`)}function hx(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function fx(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Or(i){return i!==""}function bf(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function wf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ux=/^[ \t]*#include +<([\w\d./]+)>/gm;function yc(i){return i.replace(ux,px)}const dx=new Map;function px(i,t){let e=oe[t];if(e===void 0){const n=dx.get(t);if(n!==void 0)e=oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return yc(e)}const mx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ef(i){return i.replace(mx,gx)}function gx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function vx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===mu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Vd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===xi&&(t="SHADOWMAP_TYPE_VSM"),t}function xx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case tr:case er:t="ENVMAP_TYPE_CUBE";break;case Ao:t="ENVMAP_TYPE_CUBE_UV";break}return t}function _x(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case er:t="ENVMAP_MODE_REFRACTION";break}return t}function yx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case gu:t="ENVMAP_BLENDING_MULTIPLY";break;case op:t="ENVMAP_BLENDING_MIX";break;case lp:t="ENVMAP_BLENDING_ADD";break}return t}function Mx(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Sx(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=vx(e),c=xx(e),h=_x(e),f=yx(e),u=Mx(e),p=cx(e),g=hx(r),x=s.createProgram();let m,d,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Or).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Or).join(`
`),d.length>0&&(d+=`
`)):(m=[Tf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Or).join(`
`),d=[Tf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wi?"#define TONE_MAPPING":"",e.toneMapping!==Wi?oe.tonemapping_pars_fragment:"",e.toneMapping!==Wi?ox("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,ax("linearToOutputTexel",e.outputColorSpace),lx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Or).join(`
`)),a=yc(a),a=bf(a,e),a=wf(a,e),o=yc(o),o=bf(o,e),o=wf(o,e),a=Ef(a),o=Ef(o),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===Fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const M=S+m+a,y=S+d+o,I=yf(s,s.VERTEX_SHADER,M),A=yf(s,s.FRAGMENT_SHADER,y);s.attachShader(x,I),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(D){if(i.debug.checkShaderErrors){const H=s.getProgramInfoLog(x).trim(),W=s.getShaderInfoLog(I).trim(),$=s.getShaderInfoLog(A).trim();let st=!0,Z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(st=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,I,A);else{const ft=Sf(s,I,"vertex"),K=Sf(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+H+`
`+ft+`
`+K)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(W===""||$==="")&&(Z=!1);Z&&(D.diagnostics={runnable:st,programLog:H,vertexShader:{log:W,prefix:m},fragmentShader:{log:$,prefix:d}})}s.deleteShader(I),s.deleteShader(A),L=new oo(s,x),E=fx(s,x)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,nx)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ix++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=A,this}let bx=0;class wx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Ex(t),e.set(t,n)),n}}class Ex{constructor(t){this.id=bx++,this.code=t,this.usedTimes=0}}function Tx(i,t,e,n,s,r,a){const o=new Zc,l=new wx,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,w,D,H,W){const $=H.fog,st=W.geometry,Z=E.isMeshStandardMaterial?H.environment:null,ft=(E.isMeshStandardMaterial?e:t).get(E.envMap||Z),K=ft&&ft.mapping===Ao?ft.image.height:null,St=g[E.type];E.precision!==null&&(p=s.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));const Ct=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Ut=Ct!==void 0?Ct.length:0;let Jt=0;st.morphAttributes.position!==void 0&&(Jt=1),st.morphAttributes.normal!==void 0&&(Jt=2),st.morphAttributes.color!==void 0&&(Jt=3);let ue,it,gt,Ft;if(St){const be=ti[St];ue=be.vertexShader,it=be.fragmentShader}else ue=E.vertexShader,it=E.fragmentShader,l.update(E),gt=l.getVertexShaderID(E),Ft=l.getFragmentShaderID(E);const xt=i.getRenderTarget(),qt=i.state.buffers.depth.getReversed(),Kt=W.isInstancedMesh===!0,Zt=W.isBatchedMesh===!0,ce=!!E.map,rt=!!E.matcap,ut=!!ft,U=!!E.aoMap,zt=!!E.lightMap,ct=!!E.bumpMap,Dt=!!E.normalMap,yt=!!E.displacementMap,$t=!!E.emissiveMap,Rt=!!E.metalnessMap,C=!!E.roughnessMap,b=E.anisotropy>0,V=E.clearcoat>0,et=E.dispersion>0,at=E.iridescence>0,Q=E.sheen>0,Nt=E.transmission>0,wt=b&&!!E.anisotropyMap,Ot=V&&!!E.clearcoatMap,O=V&&!!E.clearcoatNormalMap,N=V&&!!E.clearcoatRoughnessMap,B=at&&!!E.iridescenceMap,X=at&&!!E.iridescenceThicknessMap,ot=Q&&!!E.sheenColorMap,lt=Q&&!!E.sheenRoughnessMap,Et=!!E.specularMap,It=!!E.specularColorMap,ne=!!E.specularIntensityMap,F=Nt&&!!E.transmissionMap,Mt=Nt&&!!E.thicknessMap,J=!!E.gradientMap,nt=!!E.alphaMap,bt=E.alphaTest>0,Tt=!!E.alphaHash,te=!!E.extensions;let Le=Wi;E.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(Le=i.toneMapping);const He={shaderID:St,shaderType:E.type,shaderName:E.name,vertexShader:ue,fragmentShader:it,defines:E.defines,customVertexShaderID:gt,customFragmentShaderID:Ft,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:Zt,batchingColor:Zt&&W._colorsTexture!==null,instancing:Kt,instancingColor:Kt&&W.instanceColor!==null,instancingMorph:Kt&&W.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:xt===null?i.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:fr,alphaToCoverage:!!E.alphaToCoverage,map:ce,matcap:rt,envMap:ut,envMapMode:ut&&ft.mapping,envMapCubeUVHeight:K,aoMap:U,lightMap:zt,bumpMap:ct,normalMap:Dt,displacementMap:u&&yt,emissiveMap:$t,normalMapObjectSpace:Dt&&E.normalMapType===_p,normalMapTangentSpace:Dt&&E.normalMapType===Au,metalnessMap:Rt,roughnessMap:C,anisotropy:b,anisotropyMap:wt,clearcoat:V,clearcoatMap:Ot,clearcoatNormalMap:O,clearcoatRoughnessMap:N,dispersion:et,iridescence:at,iridescenceMap:B,iridescenceThicknessMap:X,sheen:Q,sheenColorMap:ot,sheenRoughnessMap:lt,specularMap:Et,specularColorMap:It,specularIntensityMap:ne,transmission:Nt,transmissionMap:F,thicknessMap:Mt,gradientMap:J,opaque:E.transparent===!1&&E.blending===Zn&&E.alphaToCoverage===!1,alphaMap:nt,alphaTest:bt,alphaHash:Tt,combine:E.combine,mapUv:ce&&x(E.map.channel),aoMapUv:U&&x(E.aoMap.channel),lightMapUv:zt&&x(E.lightMap.channel),bumpMapUv:ct&&x(E.bumpMap.channel),normalMapUv:Dt&&x(E.normalMap.channel),displacementMapUv:yt&&x(E.displacementMap.channel),emissiveMapUv:$t&&x(E.emissiveMap.channel),metalnessMapUv:Rt&&x(E.metalnessMap.channel),roughnessMapUv:C&&x(E.roughnessMap.channel),anisotropyMapUv:wt&&x(E.anisotropyMap.channel),clearcoatMapUv:Ot&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:O&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:B&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:X&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:lt&&x(E.sheenRoughnessMap.channel),specularMapUv:Et&&x(E.specularMap.channel),specularColorMapUv:It&&x(E.specularColorMap.channel),specularIntensityMapUv:ne&&x(E.specularIntensityMap.channel),transmissionMapUv:F&&x(E.transmissionMap.channel),thicknessMapUv:Mt&&x(E.thicknessMap.channel),alphaMapUv:nt&&x(E.alphaMap.channel),vertexTangents:!!st.attributes.tangent&&(Dt||b),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!st.attributes.uv&&(ce||nt),fog:!!$,useFog:E.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:qt,skinning:W.isSkinnedMesh===!0,morphTargets:st.morphAttributes.position!==void 0,morphNormals:st.morphAttributes.normal!==void 0,morphColors:st.morphAttributes.color!==void 0,morphTargetsCount:Ut,morphTextureStride:Jt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Le,decodeVideoTexture:ce&&E.map.isVideoTexture===!0&&pe.getTransfer(E.map.colorSpace)===Te,decodeVideoTextureEmissive:$t&&E.emissiveMap.isVideoTexture===!0&&pe.getTransfer(E.emissiveMap.colorSpace)===Te,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===xe,flipSided:E.side===yn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:te&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&E.extensions.multiDraw===!0||Zt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return He.vertexUv1s=c.has(1),He.vertexUv2s=c.has(2),He.vertexUv3s=c.has(3),c.clear(),He}function d(E){const w=[];if(E.shaderID?w.push(E.shaderID):(w.push(E.customVertexShaderID),w.push(E.customFragmentShaderID)),E.defines!==void 0)for(const D in E.defines)w.push(D),w.push(E.defines[D]);return E.isRawShaderMaterial===!1&&(S(w,E),M(w,E),w.push(i.outputColorSpace)),w.push(E.customProgramCacheKey),w.join()}function S(E,w){E.push(w.precision),E.push(w.outputColorSpace),E.push(w.envMapMode),E.push(w.envMapCubeUVHeight),E.push(w.mapUv),E.push(w.alphaMapUv),E.push(w.lightMapUv),E.push(w.aoMapUv),E.push(w.bumpMapUv),E.push(w.normalMapUv),E.push(w.displacementMapUv),E.push(w.emissiveMapUv),E.push(w.metalnessMapUv),E.push(w.roughnessMapUv),E.push(w.anisotropyMapUv),E.push(w.clearcoatMapUv),E.push(w.clearcoatNormalMapUv),E.push(w.clearcoatRoughnessMapUv),E.push(w.iridescenceMapUv),E.push(w.iridescenceThicknessMapUv),E.push(w.sheenColorMapUv),E.push(w.sheenRoughnessMapUv),E.push(w.specularMapUv),E.push(w.specularColorMapUv),E.push(w.specularIntensityMapUv),E.push(w.transmissionMapUv),E.push(w.thicknessMapUv),E.push(w.combine),E.push(w.fogExp2),E.push(w.sizeAttenuation),E.push(w.morphTargetsCount),E.push(w.morphAttributeCount),E.push(w.numDirLights),E.push(w.numPointLights),E.push(w.numSpotLights),E.push(w.numSpotLightMaps),E.push(w.numHemiLights),E.push(w.numRectAreaLights),E.push(w.numDirLightShadows),E.push(w.numPointLightShadows),E.push(w.numSpotLightShadows),E.push(w.numSpotLightShadowsWithMaps),E.push(w.numLightProbes),E.push(w.shadowMapType),E.push(w.toneMapping),E.push(w.numClippingPlanes),E.push(w.numClipIntersection),E.push(w.depthPacking)}function M(E,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reverseDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),E.push(o.mask)}function y(E){const w=g[E.type];let D;if(w){const H=ti[w];D=cm.clone(H.uniforms)}else D=E.uniforms;return D}function I(E,w){let D;for(let H=0,W=h.length;H<W;H++){const $=h[H];if($.cacheKey===w){D=$,++D.usedTimes;break}}return D===void 0&&(D=new Sx(i,w,E,r),h.push(D)),D}function A(E){if(--E.usedTimes===0){const w=h.indexOf(E);h[w]=h[h.length-1],h.pop(),E.destroy()}}function R(E){l.remove(E)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:y,acquireProgram:I,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:L}}function Ax(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Cx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Af(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Cf(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,u,p,g,x,m){let d=i[t];return d===void 0?(d={id:f.id,object:f,geometry:u,material:p,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},i[t]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=p,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=x,d.group=m),t++,d}function o(f,u,p,g,x,m){const d=a(f,u,p,g,x,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function l(f,u,p,g,x,m){const d=a(f,u,p,g,x,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function c(f,u){e.length>1&&e.sort(f||Cx),n.length>1&&n.sort(u||Af),s.length>1&&s.sort(u||Af)}function h(){for(let f=t,u=i.length;f<u;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Rx(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Cf,i.set(n,[a])):s>=r.length?(a=new Cf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Px(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Lt};break;case"SpotLight":e={position:new P,direction:new P,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function Ix(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Lx=0;function Ux(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Dx(i){const t=new Px,e=Ix(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);const s=new P,r=new le,a=new le;function o(c){let h=0,f=0,u=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let p=0,g=0,x=0,m=0,d=0,S=0,M=0,y=0,I=0,A=0,R=0;c.sort(Ux);for(let E=0,w=c.length;E<w;E++){const D=c[E],H=D.color,W=D.intensity,$=D.distance,st=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=H.r*W,f+=H.g*W,u+=H.b*W;else if(D.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(D.sh.coefficients[Z],W);R++}else if(D.isDirectionalLight){const Z=t.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const ft=D.shadow,K=e.get(D);K.shadowIntensity=ft.intensity,K.shadowBias=ft.bias,K.shadowNormalBias=ft.normalBias,K.shadowRadius=ft.radius,K.shadowMapSize=ft.mapSize,n.directionalShadow[p]=K,n.directionalShadowMap[p]=st,n.directionalShadowMatrix[p]=D.shadow.matrix,S++}n.directional[p]=Z,p++}else if(D.isSpotLight){const Z=t.get(D);Z.position.setFromMatrixPosition(D.matrixWorld),Z.color.copy(H).multiplyScalar(W),Z.distance=$,Z.coneCos=Math.cos(D.angle),Z.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Z.decay=D.decay,n.spot[x]=Z;const ft=D.shadow;if(D.map&&(n.spotLightMap[I]=D.map,I++,ft.updateMatrices(D),D.castShadow&&A++),n.spotLightMatrix[x]=ft.matrix,D.castShadow){const K=e.get(D);K.shadowIntensity=ft.intensity,K.shadowBias=ft.bias,K.shadowNormalBias=ft.normalBias,K.shadowRadius=ft.radius,K.shadowMapSize=ft.mapSize,n.spotShadow[x]=K,n.spotShadowMap[x]=st,y++}x++}else if(D.isRectAreaLight){const Z=t.get(D);Z.color.copy(H).multiplyScalar(W),Z.halfWidth.set(D.width*.5,0,0),Z.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=Z,m++}else if(D.isPointLight){const Z=t.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),Z.distance=D.distance,Z.decay=D.decay,D.castShadow){const ft=D.shadow,K=e.get(D);K.shadowIntensity=ft.intensity,K.shadowBias=ft.bias,K.shadowNormalBias=ft.normalBias,K.shadowRadius=ft.radius,K.shadowMapSize=ft.mapSize,K.shadowCameraNear=ft.camera.near,K.shadowCameraFar=ft.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=st,n.pointShadowMatrix[g]=D.shadow.matrix,M++}n.point[g]=Z,g++}else if(D.isHemisphereLight){const Z=t.get(D);Z.skyColor.copy(D.color).multiplyScalar(W),Z.groundColor.copy(D.groundColor).multiplyScalar(W),n.hemi[d]=Z,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const L=n.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==x||L.rectAreaLength!==m||L.hemiLength!==d||L.numDirectionalShadows!==S||L.numPointShadows!==M||L.numSpotShadows!==y||L.numSpotMaps!==I||L.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+I-A,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,L.directionalLength=p,L.pointLength=g,L.spotLength=x,L.rectAreaLength=m,L.hemiLength=d,L.numDirectionalShadows=S,L.numPointShadows=M,L.numSpotShadows=y,L.numSpotMaps=I,L.numLightProbes=R,n.version=Lx++)}function l(c,h){let f=0,u=0,p=0,g=0,x=0;const m=h.matrixWorldInverse;for(let d=0,S=c.length;d<S;d++){const M=c[d];if(M.isDirectionalLight){const y=n.directional[f];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(M.isSpotLight){const y=n.spot[p];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(M.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){const y=n.point[u];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){const y=n.hemi[x];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function Rf(i){const t=new Dx(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Ox(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Rf(i),t.set(s,[o])):r>=a.length?(o=new Rf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class Nx extends $i{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=vp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Fx extends $i{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const zx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bx=`uniform sampler2D shadow_pass;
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
}`;function kx(i,t,e){let n=new Jc;const s=new ht,r=new ht,a=new Ae,o=new Nx({depthPacking:xp}),l=new Fx,c={},h=e.maxTextureSize,f={[qi]:yn,[yn]:qi,[xe]:xe},u=new ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:zx,fragmentShader:Bx}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const g=new Re;g.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new tt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mu;let d=this.type;this.render=function(A,R,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const E=i.getRenderTarget(),w=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Hi),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const W=d!==xi&&this.type===xi,$=d===xi&&this.type!==xi;for(let st=0,Z=A.length;st<Z;st++){const ft=A[st],K=ft.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",ft,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);const St=K.getFrameExtents();if(s.multiply(St),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/St.x),s.x=r.x*St.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/St.y),s.y=r.y*St.y,K.mapSize.y=r.y)),K.map===null||W===!0||$===!0){const Ut=this.type!==xi?{minFilter:Dn,magFilter:Dn}:{};K.map!==null&&K.map.dispose(),K.map=new ms(s.x,s.y,Ut),K.map.texture.name=ft.name+".shadowMap",K.camera.updateProjectionMatrix()}i.setRenderTarget(K.map),i.clear();const Ct=K.getViewportCount();for(let Ut=0;Ut<Ct;Ut++){const Jt=K.getViewport(Ut);a.set(r.x*Jt.x,r.y*Jt.y,r.x*Jt.z,r.y*Jt.w),H.viewport(a),K.updateMatrices(ft,Ut),n=K.getFrustum(),y(R,L,K.camera,ft,this.type)}K.isPointLightShadow!==!0&&this.type===xi&&S(K,L),K.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(E,w,D)};function S(A,R){const L=t.update(x);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ms(s.x,s.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,L,u,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,L,p,x,null)}function M(A,R,L,E){let w=null;const D=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)w=D;else if(w=L.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const H=w.uuid,W=R.uuid;let $=c[H];$===void 0&&($={},c[H]=$);let st=$[W];st===void 0&&(st=w.clone(),$[W]=st,R.addEventListener("dispose",I)),w=st}if(w.visible=R.visible,w.wireframe=R.wireframe,E===xi?w.side=R.shadowSide!==null?R.shadowSide:R.side:w.side=R.shadowSide!==null?R.shadowSide:f[R.side],w.alphaMap=R.alphaMap,w.alphaTest=R.alphaTest,w.map=R.map,w.clipShadows=R.clipShadows,w.clippingPlanes=R.clippingPlanes,w.clipIntersection=R.clipIntersection,w.displacementMap=R.displacementMap,w.displacementScale=R.displacementScale,w.displacementBias=R.displacementBias,w.wireframeLinewidth=R.wireframeLinewidth,w.linewidth=R.linewidth,L.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const H=i.properties.get(w);H.light=L}return w}function y(A,R,L,E,w){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&w===xi)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);const W=t.update(A),$=A.material;if(Array.isArray($)){const st=W.groups;for(let Z=0,ft=st.length;Z<ft;Z++){const K=st[Z],St=$[K.materialIndex];if(St&&St.visible){const Ct=M(A,St,E,w);A.onBeforeShadow(i,A,R,L,W,Ct,K),i.renderBufferDirect(L,null,W,Ct,A,K),A.onAfterShadow(i,A,R,L,W,Ct,K)}}}else if($.visible){const st=M(A,$,E,w);A.onBeforeShadow(i,A,R,L,W,st,null),i.renderBufferDirect(L,null,W,st,A,null),A.onAfterShadow(i,A,R,L,W,st,null)}}const H=A.children;for(let W=0,$=H.length;W<$;W++)y(H[W],R,L,E,w)}function I(A){A.target.removeEventListener("dispose",I);for(const L in c){const E=c[L],w=A.target.uuid;w in E&&(E[w].dispose(),delete E[w])}}}const Gx={[Fl]:zl,[Bl]:Vl,[kl]:Hl,[Qs]:Gl,[zl]:Fl,[Vl]:Bl,[Hl]:kl,[Gl]:Qs};function Vx(i,t){function e(){let F=!1;const Mt=new Ae;let J=null;const nt=new Ae(0,0,0,0);return{setMask:function(bt){J!==bt&&!F&&(i.colorMask(bt,bt,bt,bt),J=bt)},setLocked:function(bt){F=bt},setClear:function(bt,Tt,te,Le,He){He===!0&&(bt*=Le,Tt*=Le,te*=Le),Mt.set(bt,Tt,te,Le),nt.equals(Mt)===!1&&(i.clearColor(bt,Tt,te,Le),nt.copy(Mt))},reset:function(){F=!1,J=null,nt.set(-1,0,0,0)}}}function n(){let F=!1,Mt=!1,J=null,nt=null,bt=null;return{setReversed:function(Tt){if(Mt!==Tt){const te=t.get("EXT_clip_control");Mt?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT);const Le=bt;bt=null,this.setClear(Le)}Mt=Tt},getReversed:function(){return Mt},setTest:function(Tt){Tt?xt(i.DEPTH_TEST):qt(i.DEPTH_TEST)},setMask:function(Tt){J!==Tt&&!F&&(i.depthMask(Tt),J=Tt)},setFunc:function(Tt){if(Mt&&(Tt=Gx[Tt]),nt!==Tt){switch(Tt){case Fl:i.depthFunc(i.NEVER);break;case zl:i.depthFunc(i.ALWAYS);break;case Bl:i.depthFunc(i.LESS);break;case Qs:i.depthFunc(i.LEQUAL);break;case kl:i.depthFunc(i.EQUAL);break;case Gl:i.depthFunc(i.GEQUAL);break;case Vl:i.depthFunc(i.GREATER);break;case Hl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=Tt}},setLocked:function(Tt){F=Tt},setClear:function(Tt){bt!==Tt&&(Mt&&(Tt=1-Tt),i.clearDepth(Tt),bt=Tt)},reset:function(){F=!1,J=null,nt=null,bt=null,Mt=!1}}}function s(){let F=!1,Mt=null,J=null,nt=null,bt=null,Tt=null,te=null,Le=null,He=null;return{setTest:function(be){F||(be?xt(i.STENCIL_TEST):qt(i.STENCIL_TEST))},setMask:function(be){Mt!==be&&!F&&(i.stencilMask(be),Mt=be)},setFunc:function(be,kn,li){(J!==be||nt!==kn||bt!==li)&&(i.stencilFunc(be,kn,li),J=be,nt=kn,bt=li)},setOp:function(be,kn,li){(Tt!==be||te!==kn||Le!==li)&&(i.stencilOp(be,kn,li),Tt=be,te=kn,Le=li)},setLocked:function(be){F=be},setClear:function(be){He!==be&&(i.clearStencil(be),He=be)},reset:function(){F=!1,Mt=null,J=null,nt=null,bt=null,Tt=null,te=null,Le=null,He=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},f={},u=new WeakMap,p=[],g=null,x=!1,m=null,d=null,S=null,M=null,y=null,I=null,A=null,R=new Lt(0,0,0),L=0,E=!1,w=null,D=null,H=null,W=null,$=null;const st=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,ft=0;const K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(ft=parseFloat(/^WebGL (\d)/.exec(K)[1]),Z=ft>=1):K.indexOf("OpenGL ES")!==-1&&(ft=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),Z=ft>=2);let St=null,Ct={};const Ut=i.getParameter(i.SCISSOR_BOX),Jt=i.getParameter(i.VIEWPORT),ue=new Ae().fromArray(Ut),it=new Ae().fromArray(Jt);function gt(F,Mt,J,nt){const bt=new Uint8Array(4),Tt=i.createTexture();i.bindTexture(F,Tt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let te=0;te<J;te++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(Mt,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(Mt+te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return Tt}const Ft={};Ft[i.TEXTURE_2D]=gt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ft[i.TEXTURE_CUBE_MAP]=gt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[i.TEXTURE_2D_ARRAY]=gt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ft[i.TEXTURE_3D]=gt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(i.DEPTH_TEST),a.setFunc(Qs),ct(!1),Dt(Uh),xt(i.CULL_FACE),U(Hi);function xt(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function qt(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function Kt(F,Mt){return f[F]!==Mt?(i.bindFramebuffer(F,Mt),f[F]=Mt,F===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Mt),F===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Mt),!0):!1}function Zt(F,Mt){let J=p,nt=!1;if(F){J=u.get(Mt),J===void 0&&(J=[],u.set(Mt,J));const bt=F.textures;if(J.length!==bt.length||J[0]!==i.COLOR_ATTACHMENT0){for(let Tt=0,te=bt.length;Tt<te;Tt++)J[Tt]=i.COLOR_ATTACHMENT0+Tt;J.length=bt.length,nt=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,nt=!0);nt&&i.drawBuffers(J)}function ce(F){return g!==F?(i.useProgram(F),g=F,!0):!1}const rt={[ss]:i.FUNC_ADD,[Wd]:i.FUNC_SUBTRACT,[Xd]:i.FUNC_REVERSE_SUBTRACT};rt[qd]=i.MIN,rt[Yd]=i.MAX;const ut={[$d]:i.ZERO,[jd]:i.ONE,[Zd]:i.SRC_COLOR,[Ol]:i.SRC_ALPHA,[np]:i.SRC_ALPHA_SATURATE,[tp]:i.DST_COLOR,[Kd]:i.DST_ALPHA,[Jd]:i.ONE_MINUS_SRC_COLOR,[Nl]:i.ONE_MINUS_SRC_ALPHA,[ep]:i.ONE_MINUS_DST_COLOR,[Qd]:i.ONE_MINUS_DST_ALPHA,[ip]:i.CONSTANT_COLOR,[sp]:i.ONE_MINUS_CONSTANT_COLOR,[rp]:i.CONSTANT_ALPHA,[ap]:i.ONE_MINUS_CONSTANT_ALPHA};function U(F,Mt,J,nt,bt,Tt,te,Le,He,be){if(F===Hi){x===!0&&(qt(i.BLEND),x=!1);return}if(x===!1&&(xt(i.BLEND),x=!0),F!==Hd){if(F!==m||be!==E){if((d!==ss||y!==ss)&&(i.blendEquation(i.FUNC_ADD),d=ss,y=ss),be)switch(F){case Zn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kt:i.blendFunc(i.ONE,i.ONE);break;case Dh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Oh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Zn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kt:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Dh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Oh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}S=null,M=null,I=null,A=null,R.set(0,0,0),L=0,m=F,E=be}return}bt=bt||Mt,Tt=Tt||J,te=te||nt,(Mt!==d||bt!==y)&&(i.blendEquationSeparate(rt[Mt],rt[bt]),d=Mt,y=bt),(J!==S||nt!==M||Tt!==I||te!==A)&&(i.blendFuncSeparate(ut[J],ut[nt],ut[Tt],ut[te]),S=J,M=nt,I=Tt,A=te),(Le.equals(R)===!1||He!==L)&&(i.blendColor(Le.r,Le.g,Le.b,He),R.copy(Le),L=He),m=F,E=!1}function zt(F,Mt){F.side===xe?qt(i.CULL_FACE):xt(i.CULL_FACE);let J=F.side===yn;Mt&&(J=!J),ct(J),F.blending===Zn&&F.transparent===!1?U(Hi):U(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);const nt=F.stencilWrite;o.setTest(nt),nt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),$t(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):qt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ct(F){w!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),w=F)}function Dt(F){F!==kd?(xt(i.CULL_FACE),F!==D&&(F===Uh?i.cullFace(i.BACK):F===Gd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):qt(i.CULL_FACE),D=F}function yt(F){F!==H&&(Z&&i.lineWidth(F),H=F)}function $t(F,Mt,J){F?(xt(i.POLYGON_OFFSET_FILL),(W!==Mt||$!==J)&&(i.polygonOffset(Mt,J),W=Mt,$=J)):qt(i.POLYGON_OFFSET_FILL)}function Rt(F){F?xt(i.SCISSOR_TEST):qt(i.SCISSOR_TEST)}function C(F){F===void 0&&(F=i.TEXTURE0+st-1),St!==F&&(i.activeTexture(F),St=F)}function b(F,Mt,J){J===void 0&&(St===null?J=i.TEXTURE0+st-1:J=St);let nt=Ct[J];nt===void 0&&(nt={type:void 0,texture:void 0},Ct[J]=nt),(nt.type!==F||nt.texture!==Mt)&&(St!==J&&(i.activeTexture(J),St=J),i.bindTexture(F,Mt||Ft[F]),nt.type=F,nt.texture=Mt)}function V(){const F=Ct[St];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function et(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function at(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Nt(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function wt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ot(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function O(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function N(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function B(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function X(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ot(F){ue.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),ue.copy(F))}function lt(F){it.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),it.copy(F))}function Et(F,Mt){let J=c.get(Mt);J===void 0&&(J=new WeakMap,c.set(Mt,J));let nt=J.get(F);nt===void 0&&(nt=i.getUniformBlockIndex(Mt,F.name),J.set(F,nt))}function It(F,Mt){const nt=c.get(Mt).get(F);l.get(Mt)!==nt&&(i.uniformBlockBinding(Mt,nt,F.__bindingPointIndex),l.set(Mt,nt))}function ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},St=null,Ct={},f={},u=new WeakMap,p=[],g=null,x=!1,m=null,d=null,S=null,M=null,y=null,I=null,A=null,R=new Lt(0,0,0),L=0,E=!1,w=null,D=null,H=null,W=null,$=null,ue.set(0,0,i.canvas.width,i.canvas.height),it.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:qt,bindFramebuffer:Kt,drawBuffers:Zt,useProgram:ce,setBlending:U,setMaterial:zt,setFlipSided:ct,setCullFace:Dt,setLineWidth:yt,setPolygonOffset:$t,setScissorTest:Rt,activeTexture:C,bindTexture:b,unbindTexture:V,compressedTexImage2D:et,compressedTexImage3D:at,texImage2D:B,texImage3D:X,updateUBOMapping:Et,uniformBlockBinding:It,texStorage2D:O,texStorage3D:N,texSubImage2D:Q,texSubImage3D:Nt,compressedTexSubImage2D:wt,compressedTexSubImage3D:Ot,scissor:ot,viewport:lt,reset:ne}}function Pf(i,t,e,n){const s=Hx(n);switch(e){case Mu:return i*t;case bu:return i*t;case wu:return i*t*2;case Xc:return i*t/s.components*s.byteLength;case qc:return i*t/s.components*s.byteLength;case Eu:return i*t*2/s.components*s.byteLength;case Yc:return i*t*2/s.components*s.byteLength;case Su:return i*t*3/s.components*s.byteLength;case $n:return i*t*4/s.components*s.byteLength;case $c:return i*t*4/s.components*s.byteLength;case no:case io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case so:case ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $l:case Zl:return Math.max(i,16)*Math.max(t,8)/4;case Yl:case jl:return Math.max(i,8)*Math.max(t,8)/2;case Jl:case Kl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ec:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case nc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ic:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case sc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case rc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ac:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case oc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case lc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case cc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case hc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case fc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case uc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case dc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ao:case pc:case mc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Tu:case gc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case vc:case xc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hx(i){switch(i){case Ri:case xu:return{byteLength:1,components:1};case Wr:case _u:case sa:return{byteLength:2,components:1};case Hc:case Wc:return{byteLength:2,components:4};case ps:case Vc:case ni:return{byteLength:4,components:1};case yu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Wx(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,h=new WeakMap;let f;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return p?new OffscreenCanvas(C,b):qr("canvas")}function x(C,b,V){let et=1;const at=Rt(C);if((at.width>V||at.height>V)&&(et=V/Math.max(at.width,at.height)),et<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const Q=Math.floor(et*at.width),Nt=Math.floor(et*at.height);f===void 0&&(f=g(Q,Nt));const wt=b?g(Q,Nt):f;return wt.width=Q,wt.height=Nt,wt.getContext("2d").drawImage(C,0,0,Q,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+Q+"x"+Nt+")."),wt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),C;return C}function m(C){return C.generateMipmaps}function d(C){i.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,b,V,et,at=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Q=b;if(b===i.RED&&(V===i.FLOAT&&(Q=i.R32F),V===i.HALF_FLOAT&&(Q=i.R16F),V===i.UNSIGNED_BYTE&&(Q=i.R8)),b===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.R8UI),V===i.UNSIGNED_SHORT&&(Q=i.R16UI),V===i.UNSIGNED_INT&&(Q=i.R32UI),V===i.BYTE&&(Q=i.R8I),V===i.SHORT&&(Q=i.R16I),V===i.INT&&(Q=i.R32I)),b===i.RG&&(V===i.FLOAT&&(Q=i.RG32F),V===i.HALF_FLOAT&&(Q=i.RG16F),V===i.UNSIGNED_BYTE&&(Q=i.RG8)),b===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RG8UI),V===i.UNSIGNED_SHORT&&(Q=i.RG16UI),V===i.UNSIGNED_INT&&(Q=i.RG32UI),V===i.BYTE&&(Q=i.RG8I),V===i.SHORT&&(Q=i.RG16I),V===i.INT&&(Q=i.RG32I)),b===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),V===i.UNSIGNED_INT&&(Q=i.RGB32UI),V===i.BYTE&&(Q=i.RGB8I),V===i.SHORT&&(Q=i.RGB16I),V===i.INT&&(Q=i.RGB32I)),b===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),V===i.UNSIGNED_INT&&(Q=i.RGBA32UI),V===i.BYTE&&(Q=i.RGBA8I),V===i.SHORT&&(Q=i.RGBA16I),V===i.INT&&(Q=i.RGBA32I)),b===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),b===i.RGBA){const Nt=at?Co:pe.getTransfer(et);V===i.FLOAT&&(Q=i.RGBA32F),V===i.HALF_FLOAT&&(Q=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Q=Nt===Te?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function y(C,b){let V;return C?b===null||b===ps||b===nr?V=i.DEPTH24_STENCIL8:b===ni?V=i.DEPTH32F_STENCIL8:b===Wr&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ps||b===nr?V=i.DEPTH_COMPONENT24:b===ni?V=i.DEPTH_COMPONENT32F:b===Wr&&(V=i.DEPTH_COMPONENT16),V}function I(C,b){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Dn&&C.minFilter!==ei?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function A(C){const b=C.target;b.removeEventListener("dispose",A),L(b),b.isVideoTexture&&h.delete(b)}function R(C){const b=C.target;b.removeEventListener("dispose",R),w(b)}function L(C){const b=n.get(C);if(b.__webglInit===void 0)return;const V=C.source,et=u.get(V);if(et){const at=et[b.__cacheKey];at.usedTimes--,at.usedTimes===0&&E(C),Object.keys(et).length===0&&u.delete(V)}n.remove(C)}function E(C){const b=n.get(C);i.deleteTexture(b.__webglTexture);const V=C.source,et=u.get(V);delete et[b.__cacheKey],a.memory.textures--}function w(C){const b=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(b.__webglFramebuffer[et]))for(let at=0;at<b.__webglFramebuffer[et].length;at++)i.deleteFramebuffer(b.__webglFramebuffer[et][at]);else i.deleteFramebuffer(b.__webglFramebuffer[et]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[et])}else{if(Array.isArray(b.__webglFramebuffer))for(let et=0;et<b.__webglFramebuffer.length;et++)i.deleteFramebuffer(b.__webglFramebuffer[et]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let et=0;et<b.__webglColorRenderbuffer.length;et++)b.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[et]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const V=C.textures;for(let et=0,at=V.length;et<at;et++){const Q=n.get(V[et]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),a.memory.textures--),n.remove(V[et])}n.remove(C)}let D=0;function H(){D=0}function W(){const C=D;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),D+=1,C}function $(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function st(C,b){const V=n.get(C);if(C.isVideoTexture&&yt(C),C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){const et=C.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{it(V,C,b);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+b)}function Z(C,b){const V=n.get(C);if(C.version>0&&V.__version!==C.version){it(V,C,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+b)}function ft(C,b){const V=n.get(C);if(C.version>0&&V.__version!==C.version){it(V,C,b);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+b)}function K(C,b){const V=n.get(C);if(C.version>0&&V.__version!==C.version){gt(V,C,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+b)}const St={[Ci]:i.REPEAT,[os]:i.CLAMP_TO_EDGE,[ql]:i.MIRRORED_REPEAT},Ct={[Dn]:i.NEAREST,[gp]:i.NEAREST_MIPMAP_NEAREST,[xa]:i.NEAREST_MIPMAP_LINEAR,[ei]:i.LINEAR,[Wo]:i.LINEAR_MIPMAP_NEAREST,[ls]:i.LINEAR_MIPMAP_LINEAR},Ut={[yp]:i.NEVER,[Tp]:i.ALWAYS,[Mp]:i.LESS,[Cu]:i.LEQUAL,[Sp]:i.EQUAL,[Ep]:i.GEQUAL,[bp]:i.GREATER,[wp]:i.NOTEQUAL};function Jt(C,b){if(b.type===ni&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===ei||b.magFilter===Wo||b.magFilter===xa||b.magFilter===ls||b.minFilter===ei||b.minFilter===Wo||b.minFilter===xa||b.minFilter===ls)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,St[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,St[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,St[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Ct[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Ct[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Ut[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Dn||b.minFilter!==xa&&b.minFilter!==ls||b.type===ni&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ue(C,b){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",A));const et=b.source;let at=u.get(et);at===void 0&&(at={},u.set(et,at));const Q=$(b);if(Q!==C.__cacheKey){at[Q]===void 0&&(at[Q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),at[Q].usedTimes++;const Nt=at[C.__cacheKey];Nt!==void 0&&(at[C.__cacheKey].usedTimes--,Nt.usedTimes===0&&E(b)),C.__cacheKey=Q,C.__webglTexture=at[Q].texture}return V}function it(C,b,V){let et=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(et=i.TEXTURE_3D);const at=ue(C,b),Q=b.source;e.bindTexture(et,C.__webglTexture,i.TEXTURE0+V);const Nt=n.get(Q);if(Q.version!==Nt.__version||at===!0){e.activeTexture(i.TEXTURE0+V);const wt=pe.getPrimaries(pe.workingColorSpace),Ot=b.colorSpace===qn?null:pe.getPrimaries(b.colorSpace),O=b.colorSpace===qn||wt===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,O);let N=x(b.image,!1,s.maxTextureSize);N=$t(b,N);const B=r.convert(b.format,b.colorSpace),X=r.convert(b.type);let ot=M(b.internalFormat,B,X,b.colorSpace,b.isVideoTexture);Jt(et,b);let lt;const Et=b.mipmaps,It=b.isVideoTexture!==!0,ne=Nt.__version===void 0||at===!0,F=Q.dataReady,Mt=I(b,N);if(b.isDepthTexture)ot=y(b.format===ir,b.type),ne&&(It?e.texStorage2D(i.TEXTURE_2D,1,ot,N.width,N.height):e.texImage2D(i.TEXTURE_2D,0,ot,N.width,N.height,0,B,X,null));else if(b.isDataTexture)if(Et.length>0){It&&ne&&e.texStorage2D(i.TEXTURE_2D,Mt,ot,Et[0].width,Et[0].height);for(let J=0,nt=Et.length;J<nt;J++)lt=Et[J],It?F&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,lt.width,lt.height,B,X,lt.data):e.texImage2D(i.TEXTURE_2D,J,ot,lt.width,lt.height,0,B,X,lt.data);b.generateMipmaps=!1}else It?(ne&&e.texStorage2D(i.TEXTURE_2D,Mt,ot,N.width,N.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,N.width,N.height,B,X,N.data)):e.texImage2D(i.TEXTURE_2D,0,ot,N.width,N.height,0,B,X,N.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){It&&ne&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,ot,Et[0].width,Et[0].height,N.depth);for(let J=0,nt=Et.length;J<nt;J++)if(lt=Et[J],b.format!==$n)if(B!==null)if(It){if(F)if(b.layerUpdates.size>0){const bt=Pf(lt.width,lt.height,b.format,b.type);for(const Tt of b.layerUpdates){const te=lt.data.subarray(Tt*bt/lt.data.BYTES_PER_ELEMENT,(Tt+1)*bt/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,Tt,lt.width,lt.height,1,B,te)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,lt.width,lt.height,N.depth,B,lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,ot,lt.width,lt.height,N.depth,0,lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else It?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,lt.width,lt.height,N.depth,B,X,lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,ot,lt.width,lt.height,N.depth,0,B,X,lt.data)}else{It&&ne&&e.texStorage2D(i.TEXTURE_2D,Mt,ot,Et[0].width,Et[0].height);for(let J=0,nt=Et.length;J<nt;J++)lt=Et[J],b.format!==$n?B!==null?It?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,lt.width,lt.height,B,lt.data):e.compressedTexImage2D(i.TEXTURE_2D,J,ot,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?F&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,lt.width,lt.height,B,X,lt.data):e.texImage2D(i.TEXTURE_2D,J,ot,lt.width,lt.height,0,B,X,lt.data)}else if(b.isDataArrayTexture)if(It){if(ne&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,ot,N.width,N.height,N.depth),F)if(b.layerUpdates.size>0){const J=Pf(N.width,N.height,b.format,b.type);for(const nt of b.layerUpdates){const bt=N.data.subarray(nt*J/N.data.BYTES_PER_ELEMENT,(nt+1)*J/N.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,N.width,N.height,1,B,X,bt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,N.width,N.height,N.depth,B,X,N.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ot,N.width,N.height,N.depth,0,B,X,N.data);else if(b.isData3DTexture)It?(ne&&e.texStorage3D(i.TEXTURE_3D,Mt,ot,N.width,N.height,N.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,N.width,N.height,N.depth,B,X,N.data)):e.texImage3D(i.TEXTURE_3D,0,ot,N.width,N.height,N.depth,0,B,X,N.data);else if(b.isFramebufferTexture){if(ne)if(It)e.texStorage2D(i.TEXTURE_2D,Mt,ot,N.width,N.height);else{let J=N.width,nt=N.height;for(let bt=0;bt<Mt;bt++)e.texImage2D(i.TEXTURE_2D,bt,ot,J,nt,0,B,X,null),J>>=1,nt>>=1}}else if(Et.length>0){if(It&&ne){const J=Rt(Et[0]);e.texStorage2D(i.TEXTURE_2D,Mt,ot,J.width,J.height)}for(let J=0,nt=Et.length;J<nt;J++)lt=Et[J],It?F&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,B,X,lt):e.texImage2D(i.TEXTURE_2D,J,ot,B,X,lt);b.generateMipmaps=!1}else if(It){if(ne){const J=Rt(N);e.texStorage2D(i.TEXTURE_2D,Mt,ot,J.width,J.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,B,X,N)}else e.texImage2D(i.TEXTURE_2D,0,ot,B,X,N);m(b)&&d(et),Nt.__version=Q.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function gt(C,b,V){if(b.image.length!==6)return;const et=ue(C,b),at=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+V);const Q=n.get(at);if(at.version!==Q.__version||et===!0){e.activeTexture(i.TEXTURE0+V);const Nt=pe.getPrimaries(pe.workingColorSpace),wt=b.colorSpace===qn?null:pe.getPrimaries(b.colorSpace),Ot=b.colorSpace===qn||Nt===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);const O=b.isCompressedTexture||b.image[0].isCompressedTexture,N=b.image[0]&&b.image[0].isDataTexture,B=[];for(let nt=0;nt<6;nt++)!O&&!N?B[nt]=x(b.image[nt],!0,s.maxCubemapSize):B[nt]=N?b.image[nt].image:b.image[nt],B[nt]=$t(b,B[nt]);const X=B[0],ot=r.convert(b.format,b.colorSpace),lt=r.convert(b.type),Et=M(b.internalFormat,ot,lt,b.colorSpace),It=b.isVideoTexture!==!0,ne=Q.__version===void 0||et===!0,F=at.dataReady;let Mt=I(b,X);Jt(i.TEXTURE_CUBE_MAP,b);let J;if(O){It&&ne&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,Et,X.width,X.height);for(let nt=0;nt<6;nt++){J=B[nt].mipmaps;for(let bt=0;bt<J.length;bt++){const Tt=J[bt];b.format!==$n?ot!==null?It?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt,0,0,Tt.width,Tt.height,ot,Tt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt,Et,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt,0,0,Tt.width,Tt.height,ot,lt,Tt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt,Et,Tt.width,Tt.height,0,ot,lt,Tt.data)}}}else{if(J=b.mipmaps,It&&ne){J.length>0&&Mt++;const nt=Rt(B[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,Et,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(N){It?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,B[nt].width,B[nt].height,ot,lt,B[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Et,B[nt].width,B[nt].height,0,ot,lt,B[nt].data);for(let bt=0;bt<J.length;bt++){const te=J[bt].image[nt].image;It?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt+1,0,0,te.width,te.height,ot,lt,te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt+1,Et,te.width,te.height,0,ot,lt,te.data)}}else{It?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,ot,lt,B[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Et,ot,lt,B[nt]);for(let bt=0;bt<J.length;bt++){const Tt=J[bt];It?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt+1,0,0,ot,lt,Tt.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt+1,Et,ot,lt,Tt.image[nt])}}}m(b)&&d(i.TEXTURE_CUBE_MAP),Q.__version=at.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Ft(C,b,V,et,at,Q){const Nt=r.convert(V.format,V.colorSpace),wt=r.convert(V.type),Ot=M(V.internalFormat,Nt,wt,V.colorSpace),O=n.get(b),N=n.get(V);if(N.__renderTarget=b,!O.__hasExternalTextures){const B=Math.max(1,b.width>>Q),X=Math.max(1,b.height>>Q);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,Q,Ot,B,X,b.depth,0,Nt,wt,null):e.texImage2D(at,Q,Ot,B,X,0,Nt,wt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Dt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,at,N.__webglTexture,0,ct(b)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,at,N.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(C,b,V){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){const et=b.depthTexture,at=et&&et.isDepthTexture?et.type:null,Q=y(b.stencilBuffer,at),Nt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=ct(b);Dt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt,Q,b.width,b.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,Q,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Q,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Nt,i.RENDERBUFFER,C)}else{const et=b.textures;for(let at=0;at<et.length;at++){const Q=et[at],Nt=r.convert(Q.format,Q.colorSpace),wt=r.convert(Q.type),Ot=M(Q.internalFormat,Nt,wt,Q.colorSpace),O=ct(b);V&&Dt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,O,Ot,b.width,b.height):Dt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,O,Ot,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Ot,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qt(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const et=n.get(b.depthTexture);et.__renderTarget=b,(!et.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),st(b.depthTexture,0);const at=et.__webglTexture,Q=ct(b);if(b.depthTexture.format===Ys)Dt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0);else if(b.depthTexture.format===ir)Dt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function Kt(C){const b=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const et=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),et){const at=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,et.removeEventListener("dispose",at)};et.addEventListener("dispose",at),b.__depthDisposeCallback=at}b.__boundDepthTexture=et}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");qt(b.__webglFramebuffer,C)}else if(V){b.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[et]),b.__webglDepthbuffer[et]===void 0)b.__webglDepthbuffer[et]=i.createRenderbuffer(),xt(b.__webglDepthbuffer[et],C,!1);else{const at=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),xt(b.__webglDepthbuffer,C,!1);else{const et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(C,b,V){const et=n.get(C);b!==void 0&&Ft(et.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Kt(C)}function ce(C){const b=C.texture,V=n.get(C),et=n.get(b);C.addEventListener("dispose",R);const at=C.textures,Q=C.isWebGLCubeRenderTarget===!0,Nt=at.length>1;if(Nt||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=b.version,a.memory.textures++),Q){V.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[wt]=[];for(let Ot=0;Ot<b.mipmaps.length;Ot++)V.__webglFramebuffer[wt][Ot]=i.createFramebuffer()}else V.__webglFramebuffer[wt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let wt=0;wt<b.mipmaps.length;wt++)V.__webglFramebuffer[wt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Nt)for(let wt=0,Ot=at.length;wt<Ot;wt++){const O=n.get(at[wt]);O.__webglTexture===void 0&&(O.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&Dt(C)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let wt=0;wt<at.length;wt++){const Ot=at[wt];V.__webglColorRenderbuffer[wt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[wt]);const O=r.convert(Ot.format,Ot.colorSpace),N=r.convert(Ot.type),B=M(Ot.internalFormat,O,N,Ot.colorSpace,C.isXRRenderTarget===!0),X=ct(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,B,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,V.__webglColorRenderbuffer[wt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),xt(V.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),Jt(i.TEXTURE_CUBE_MAP,b);for(let wt=0;wt<6;wt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ot=0;Ot<b.mipmaps.length;Ot++)Ft(V.__webglFramebuffer[wt][Ot],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ot);else Ft(V.__webglFramebuffer[wt],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);m(b)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let wt=0,Ot=at.length;wt<Ot;wt++){const O=at[wt],N=n.get(O);e.bindTexture(i.TEXTURE_2D,N.__webglTexture),Jt(i.TEXTURE_2D,O),Ft(V.__webglFramebuffer,C,O,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,0),m(O)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let wt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(wt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(wt,et.__webglTexture),Jt(wt,b),b.mipmaps&&b.mipmaps.length>0)for(let Ot=0;Ot<b.mipmaps.length;Ot++)Ft(V.__webglFramebuffer[Ot],C,b,i.COLOR_ATTACHMENT0,wt,Ot);else Ft(V.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,wt,0);m(b)&&d(wt),e.unbindTexture()}C.depthBuffer&&Kt(C)}function rt(C){const b=C.textures;for(let V=0,et=b.length;V<et;V++){const at=b[V];if(m(at)){const Q=S(C),Nt=n.get(at).__webglTexture;e.bindTexture(Q,Nt),d(Q),e.unbindTexture()}}}const ut=[],U=[];function zt(C){if(C.samples>0){if(Dt(C)===!1){const b=C.textures,V=C.width,et=C.height;let at=i.COLOR_BUFFER_BIT;const Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=n.get(C),wt=b.length>1;if(wt)for(let Ot=0;Ot<b.length;Ot++)e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Ot=0;Ot<b.length;Ot++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),wt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[Ot]);const O=n.get(b[Ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,O,0)}i.blitFramebuffer(0,0,V,et,0,0,V,et,at,i.NEAREST),l===!0&&(ut.length=0,U.length=0,ut.push(i.COLOR_ATTACHMENT0+Ot),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ut.push(Q),U.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ut))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),wt)for(let Ot=0;Ot<b.length;Ot++){e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[Ot]);const O=n.get(b[Ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,O,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ct(C){return Math.min(s.maxSamples,C.samples)}function Dt(C){const b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function yt(C){const b=a.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function $t(C,b){const V=C.colorSpace,et=C.format,at=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==fr&&V!==qn&&(pe.getTransfer(V)===Te?(et!==$n||at!==Ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}function Rt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=H,this.setTexture2D=st,this.setTexture2DArray=Z,this.setTexture3D=ft,this.setTextureCube=K,this.rebindTextures=Zt,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=Ft,this.useMultisampledRTT=Dt}function Xx(i,t){function e(n,s=qn){let r;const a=pe.getTransfer(s);if(n===Ri)return i.UNSIGNED_BYTE;if(n===Hc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xu)return i.BYTE;if(n===_u)return i.SHORT;if(n===Wr)return i.UNSIGNED_SHORT;if(n===Vc)return i.INT;if(n===ps)return i.UNSIGNED_INT;if(n===ni)return i.FLOAT;if(n===sa)return i.HALF_FLOAT;if(n===Mu)return i.ALPHA;if(n===Su)return i.RGB;if(n===$n)return i.RGBA;if(n===bu)return i.LUMINANCE;if(n===wu)return i.LUMINANCE_ALPHA;if(n===Ys)return i.DEPTH_COMPONENT;if(n===ir)return i.DEPTH_STENCIL;if(n===Xc)return i.RED;if(n===qc)return i.RED_INTEGER;if(n===Eu)return i.RG;if(n===Yc)return i.RG_INTEGER;if(n===$c)return i.RGBA_INTEGER;if(n===no||n===io||n===so||n===ro)if(a===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===no)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===no)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yl||n===$l||n===jl||n===Zl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jl||n===Kl||n===Ql)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Jl||n===Kl)return a===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ql)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===hc||n===fc||n===uc||n===dc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===tc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ec)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ic)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ac)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ao||n===pc||n===mc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ao)return a===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tu||n===gc||n===vc||n===xc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ao)return r.COMPRESSED_RED_RGTC1_EXT;if(n===gc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===nr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class qx extends In{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class wi extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Yx={type:"move"};class vl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new wi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const $x=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jx=`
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

}`;class Zx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new an,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ze({vertexShader:$x,fragmentShader:jx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new tt(new Qt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Jx extends ur{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,g=null;const x=new Zx,m=e.getContextAttributes();let d=null,S=null;const M=[],y=[],I=new ht;let A=null;const R=new In;R.viewport=new Ae;const L=new In;L.viewport=new Ae;const E=[R,L],w=new qx;let D=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let gt=M[it];return gt===void 0&&(gt=new vl,M[it]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(it){let gt=M[it];return gt===void 0&&(gt=new vl,M[it]=gt),gt.getGripSpace()},this.getHand=function(it){let gt=M[it];return gt===void 0&&(gt=new vl,M[it]=gt),gt.getHandSpace()};function W(it){const gt=y.indexOf(it.inputSource);if(gt===-1)return;const Ft=M[gt];Ft!==void 0&&(Ft.update(it.inputSource,it.frame,c||a),Ft.dispatchEvent({type:it.type,data:it.inputSource}))}function $(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",st);for(let it=0;it<M.length;it++){const gt=y[it];gt!==null&&(y[it]=null,M[it].disconnect(gt))}D=null,H=null,x.reset(),t.setRenderTarget(d),p=null,u=null,f=null,s=null,S=null,ue.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){o=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(it){c=it},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",$),s.addEventListener("inputsourceschange",st),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){const gt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new ms(p.framebufferWidth,p.framebufferHeight,{format:$n,type:Ri,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let gt=null,Ft=null,xt=null;m.depth&&(xt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=m.stencil?ir:Ys,Ft=m.stencil?nr:ps);const qt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(qt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new ms(u.textureWidth,u.textureHeight,{format:$n,type:Ri,depthTexture:new ku(u.textureWidth,u.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ue.setContext(s),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function st(it){for(let gt=0;gt<it.removed.length;gt++){const Ft=it.removed[gt],xt=y.indexOf(Ft);xt>=0&&(y[xt]=null,M[xt].disconnect(Ft))}for(let gt=0;gt<it.added.length;gt++){const Ft=it.added[gt];let xt=y.indexOf(Ft);if(xt===-1){for(let Kt=0;Kt<M.length;Kt++)if(Kt>=y.length){y.push(Ft),xt=Kt;break}else if(y[Kt]===null){y[Kt]=Ft,xt=Kt;break}if(xt===-1)break}const qt=M[xt];qt&&qt.connect(Ft)}}const Z=new P,ft=new P;function K(it,gt,Ft){Z.setFromMatrixPosition(gt.matrixWorld),ft.setFromMatrixPosition(Ft.matrixWorld);const xt=Z.distanceTo(ft),qt=gt.projectionMatrix.elements,Kt=Ft.projectionMatrix.elements,Zt=qt[14]/(qt[10]-1),ce=qt[14]/(qt[10]+1),rt=(qt[9]+1)/qt[5],ut=(qt[9]-1)/qt[5],U=(qt[8]-1)/qt[0],zt=(Kt[8]+1)/Kt[0],ct=Zt*U,Dt=Zt*zt,yt=xt/(-U+zt),$t=yt*-U;if(gt.matrixWorld.decompose(it.position,it.quaternion,it.scale),it.translateX($t),it.translateZ(yt),it.matrixWorld.compose(it.position,it.quaternion,it.scale),it.matrixWorldInverse.copy(it.matrixWorld).invert(),qt[10]===-1)it.projectionMatrix.copy(gt.projectionMatrix),it.projectionMatrixInverse.copy(gt.projectionMatrixInverse);else{const Rt=Zt+yt,C=ce+yt,b=ct-$t,V=Dt+(xt-$t),et=rt*ce/C*Rt,at=ut*ce/C*Rt;it.projectionMatrix.makePerspective(b,V,et,at,Rt,C),it.projectionMatrixInverse.copy(it.projectionMatrix).invert()}}function St(it,gt){gt===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(gt.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let gt=it.near,Ft=it.far;x.texture!==null&&(x.depthNear>0&&(gt=x.depthNear),x.depthFar>0&&(Ft=x.depthFar)),w.near=L.near=R.near=gt,w.far=L.far=R.far=Ft,(D!==w.near||H!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),D=w.near,H=w.far),R.layers.mask=it.layers.mask|2,L.layers.mask=it.layers.mask|4,w.layers.mask=R.layers.mask|L.layers.mask;const xt=it.parent,qt=w.cameras;St(w,xt);for(let Kt=0;Kt<qt.length;Kt++)St(qt[Kt],xt);qt.length===2?K(w,R,L):w.projectionMatrix.copy(R.projectionMatrix),Ct(it,w,xt)};function Ct(it,gt,Ft){Ft===null?it.matrix.copy(gt.matrixWorld):(it.matrix.copy(Ft.matrixWorld),it.matrix.invert(),it.matrix.multiply(gt.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(gt.projectionMatrix),it.projectionMatrixInverse.copy(gt.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=Xr*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(it){l=it,u!==null&&(u.fixedFoveation=it),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=it)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(w)};let Ut=null;function Jt(it,gt){if(h=gt.getViewerPose(c||a),g=gt,h!==null){const Ft=h.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let xt=!1;Ft.length!==w.cameras.length&&(w.cameras.length=0,xt=!0);for(let Kt=0;Kt<Ft.length;Kt++){const Zt=Ft[Kt];let ce=null;if(p!==null)ce=p.getViewport(Zt);else{const ut=f.getViewSubImage(u,Zt);ce=ut.viewport,Kt===0&&(t.setRenderTargetTextures(S,ut.colorTexture,u.ignoreDepthValues?void 0:ut.depthStencilTexture),t.setRenderTarget(S))}let rt=E[Kt];rt===void 0&&(rt=new In,rt.layers.enable(Kt),rt.viewport=new Ae,E[Kt]=rt),rt.matrix.fromArray(Zt.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(Zt.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(ce.x,ce.y,ce.width,ce.height),Kt===0&&(w.matrix.copy(rt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),xt===!0&&w.cameras.push(rt)}const qt=s.enabledFeatures;if(qt&&qt.includes("depth-sensing")){const Kt=f.getDepthInformation(Ft[0]);Kt&&Kt.isValid&&Kt.texture&&x.init(t,Kt,s.renderState)}}for(let Ft=0;Ft<M.length;Ft++){const xt=y[Ft],qt=M[Ft];xt!==null&&qt!==void 0&&qt.update(xt,gt,c||a)}Ut&&Ut(it,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),g=null}const ue=new zu;ue.setAnimationLoop(Jt),this.setAnimationLoop=function(it){Ut=it},this.dispose=function(){}}}const es=new _n,Kx=new le;function Qx(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Ou(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,S,M,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),u(m,d),d.isMeshPhysicalMaterial&&p(m,d,y)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,S,M):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===yn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===yn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const S=t.get(d),M=S.envMap,y=S.envMapRotation;M&&(m.envMap.value=M,es.copy(y),es.x*=-1,es.y*=-1,es.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),m.envMapRotation.value.setFromMatrix4(Kx.makeRotationFromEuler(es)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,S,M){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*S,m.scale.value=M*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,S){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===yn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){const S=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function t1(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,M){const y=M.program;n.uniformBlockBinding(S,y)}function c(S,M){let y=s[S.id];y===void 0&&(g(S),y=h(S),s[S.id]=y,S.addEventListener("dispose",m));const I=M.program;n.updateUBOMapping(S,I);const A=t.render.frame;r[S.id]!==A&&(u(S),r[S.id]=A)}function h(S){const M=f();S.__bindingPointIndex=M;const y=i.createBuffer(),I=S.__size,A=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,I,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function f(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){const M=s[S.id],y=S.uniforms,I=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let A=0,R=y.length;A<R;A++){const L=Array.isArray(y[A])?y[A]:[y[A]];for(let E=0,w=L.length;E<w;E++){const D=L[E];if(p(D,A,E,I)===!0){const H=D.__offset,W=Array.isArray(D.value)?D.value:[D.value];let $=0;for(let st=0;st<W.length;st++){const Z=W[st],ft=x(Z);typeof Z=="number"||typeof Z=="boolean"?(D.__data[0]=Z,i.bufferSubData(i.UNIFORM_BUFFER,H+$,D.__data)):Z.isMatrix3?(D.__data[0]=Z.elements[0],D.__data[1]=Z.elements[1],D.__data[2]=Z.elements[2],D.__data[3]=0,D.__data[4]=Z.elements[3],D.__data[5]=Z.elements[4],D.__data[6]=Z.elements[5],D.__data[7]=0,D.__data[8]=Z.elements[6],D.__data[9]=Z.elements[7],D.__data[10]=Z.elements[8],D.__data[11]=0):(Z.toArray(D.__data,$),$+=ft.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(S,M,y,I){const A=S.value,R=M+"_"+y;if(I[R]===void 0)return typeof A=="number"||typeof A=="boolean"?I[R]=A:I[R]=A.clone(),!0;{const L=I[R];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return I[R]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function g(S){const M=S.uniforms;let y=0;const I=16;for(let R=0,L=M.length;R<L;R++){const E=Array.isArray(M[R])?M[R]:[M[R]];for(let w=0,D=E.length;w<D;w++){const H=E[w],W=Array.isArray(H.value)?H.value:[H.value];for(let $=0,st=W.length;$<st;$++){const Z=W[$],ft=x(Z),K=y%I,St=K%ft.boundary,Ct=K+St;y+=St,Ct!==0&&I-Ct<ft.storage&&(y+=I-Ct),H.__data=new Float32Array(ft.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=y,y+=ft.storage}}}const A=y%I;return A>0&&(y+=I-A),S.__size=y,S.__cache={},this}function x(S){const M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function m(S){const M=S.target;M.removeEventListener("dispose",m);const y=a.indexOf(M.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function d(){for(const S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}class e1{constructor(t={}){const{canvas:e=Hp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,d=null;const S=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ie,this.toneMapping=Wi,this.toneMappingExposure=1;const y=this;let I=!1,A=0,R=0,L=null,E=-1,w=null;const D=new Ae,H=new Ae;let W=null;const $=new Lt(0);let st=0,Z=e.width,ft=e.height,K=1,St=null,Ct=null;const Ut=new Ae(0,0,Z,ft),Jt=new Ae(0,0,Z,ft);let ue=!1;const it=new Jc;let gt=!1,Ft=!1;const xt=new le,qt=new le,Kt=new P,Zt=new Ae,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let rt=!1;function ut(){return L===null?K:1}let U=n;function zt(T,k){return e.getContext(T,k)}try{const T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Gc}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),U===null){const k="webgl2";if(U=zt(k,T),U===null)throw zt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ct,Dt,yt,$t,Rt,C,b,V,et,at,Q,Nt,wt,Ot,O,N,B,X,ot,lt,Et,It,ne,F;function Mt(){ct=new av(U),ct.init(),It=new Xx(U,ct),Dt=new tv(U,ct,t,It),yt=new Vx(U,ct),Dt.reverseDepthBuffer&&u&&yt.buffers.depth.setReversed(!0),$t=new cv(U),Rt=new Ax,C=new Wx(U,ct,yt,Rt,Dt,It,$t),b=new nv(y),V=new rv(y),et=new gm(U),ne=new Kg(U,et),at=new ov(U,et,$t,ne),Q=new fv(U,at,et,$t),ot=new hv(U,Dt,C),N=new ev(Rt),Nt=new Tx(y,b,V,ct,Dt,ne,N),wt=new Qx(y,Rt),Ot=new Rx,O=new Ox(ct),X=new Jg(y,b,V,yt,Q,p,l),B=new kx(y,Q,Dt),F=new t1(U,$t,Dt,yt),lt=new Qg(U,ct,$t),Et=new lv(U,ct,$t),$t.programs=Nt.programs,y.capabilities=Dt,y.extensions=ct,y.properties=Rt,y.renderLists=Ot,y.shadowMap=B,y.state=yt,y.info=$t}Mt();const J=new Jx(y,U);this.xr=J,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const T=ct.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=ct.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(T){T!==void 0&&(K=T,this.setSize(Z,ft,!1))},this.getSize=function(T){return T.set(Z,ft)},this.setSize=function(T,k,q=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=T,ft=k,e.width=Math.floor(T*K),e.height=Math.floor(k*K),q===!0&&(e.style.width=T+"px",e.style.height=k+"px"),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(Z*K,ft*K).floor()},this.setDrawingBufferSize=function(T,k,q){Z=T,ft=k,K=q,e.width=Math.floor(T*q),e.height=Math.floor(k*q),this.setViewport(0,0,T,k)},this.getCurrentViewport=function(T){return T.copy(D)},this.getViewport=function(T){return T.copy(Ut)},this.setViewport=function(T,k,q,Y){T.isVector4?Ut.set(T.x,T.y,T.z,T.w):Ut.set(T,k,q,Y),yt.viewport(D.copy(Ut).multiplyScalar(K).round())},this.getScissor=function(T){return T.copy(Jt)},this.setScissor=function(T,k,q,Y){T.isVector4?Jt.set(T.x,T.y,T.z,T.w):Jt.set(T,k,q,Y),yt.scissor(H.copy(Jt).multiplyScalar(K).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(T){yt.setScissorTest(ue=T)},this.setOpaqueSort=function(T){St=T},this.setTransparentSort=function(T){Ct=T},this.getClearColor=function(T){return T.copy(X.getClearColor())},this.setClearColor=function(){X.setClearColor.apply(X,arguments)},this.getClearAlpha=function(){return X.getClearAlpha()},this.setClearAlpha=function(){X.setClearAlpha.apply(X,arguments)},this.clear=function(T=!0,k=!0,q=!0){let Y=0;if(T){let G=!1;if(L!==null){const vt=L.texture.format;G=vt===$c||vt===Yc||vt===qc}if(G){const vt=L.texture.type,Pt=vt===Ri||vt===ps||vt===Wr||vt===nr||vt===Hc||vt===Wc,Vt=X.getClearColor(),Ht=X.getClearAlpha(),ee=Vt.r,ie=Vt.g,Wt=Vt.b;Pt?(g[0]=ee,g[1]=ie,g[2]=Wt,g[3]=Ht,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=ee,x[1]=ie,x[2]=Wt,x[3]=Ht,U.clearBufferiv(U.COLOR,0,x))}else Y|=U.COLOR_BUFFER_BIT}k&&(Y|=U.DEPTH_BUFFER_BIT),q&&(Y|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Ot.dispose(),O.dispose(),Rt.dispose(),b.dispose(),V.dispose(),Q.dispose(),ne.dispose(),F.dispose(),Nt.dispose(),J.dispose(),J.removeEventListener("sessionstart",Eh),J.removeEventListener("sessionend",Th),ji.stop()};function nt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const T=$t.autoReset,k=B.enabled,q=B.autoUpdate,Y=B.needsUpdate,G=B.type;Mt(),$t.autoReset=T,B.enabled=k,B.autoUpdate=q,B.needsUpdate=Y,B.type=G}function Tt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function te(T){const k=T.target;k.removeEventListener("dispose",te),Le(k)}function Le(T){He(T),Rt.remove(T)}function He(T){const k=Rt.get(T).programs;k!==void 0&&(k.forEach(function(q){Nt.releaseProgram(q)}),T.isShaderMaterial&&Nt.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,q,Y,G,vt){k===null&&(k=ce);const Pt=G.isMesh&&G.matrixWorld.determinant()<0,Vt=Ld(T,k,q,Y,G);yt.setMaterial(Y,Pt);let Ht=q.index,ee=1;if(Y.wireframe===!0){if(Ht=at.getWireframeAttribute(q),Ht===void 0)return;ee=2}const ie=q.drawRange,Wt=q.attributes.position;let me=ie.start*ee,Pe=(ie.start+ie.count)*ee;vt!==null&&(me=Math.max(me,vt.start*ee),Pe=Math.min(Pe,(vt.start+vt.count)*ee)),Ht!==null?(me=Math.max(me,0),Pe=Math.min(Pe,Ht.count)):Wt!=null&&(me=Math.max(me,0),Pe=Math.min(Pe,Wt.count));const Ue=Pe-me;if(Ue<0||Ue===1/0)return;ne.setup(G,Y,Vt,q,Ht);let wn,Me=lt;if(Ht!==null&&(wn=et.get(Ht),Me=Et,Me.setIndex(wn)),G.isMesh)Y.wireframe===!0?(yt.setLineWidth(Y.wireframeLinewidth*ut()),Me.setMode(U.LINES)):Me.setMode(U.TRIANGLES);else if(G.isLine){let Xt=Y.linewidth;Xt===void 0&&(Xt=1),yt.setLineWidth(Xt*ut()),G.isLineSegments?Me.setMode(U.LINES):G.isLineLoop?Me.setMode(U.LINE_LOOP):Me.setMode(U.LINE_STRIP)}else G.isPoints?Me.setMode(U.POINTS):G.isSprite&&Me.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Me.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(ct.get("WEBGL_multi_draw"))Me.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Xt=G._multiDrawStarts,ci=G._multiDrawCounts,Se=G._multiDrawCount,Gn=Ht?et.get(Ht).bytesPerElement:1,bs=Rt.get(Y).currentProgram.getUniforms();for(let Cn=0;Cn<Se;Cn++)bs.setValue(U,"_gl_DrawID",Cn),Me.render(Xt[Cn]/Gn,ci[Cn])}else if(G.isInstancedMesh)Me.renderInstances(me,Ue,G.count);else if(q.isInstancedBufferGeometry){const Xt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,ci=Math.min(q.instanceCount,Xt);Me.renderInstances(me,Ue,ci)}else Me.render(me,Ue)};function be(T,k,q){T.transparent===!0&&T.side===xe&&T.forceSinglePass===!1?(T.side=yn,T.needsUpdate=!0,va(T,k,q),T.side=qi,T.needsUpdate=!0,va(T,k,q),T.side=xe):va(T,k,q)}this.compile=function(T,k,q=null){q===null&&(q=T),d=O.get(q),d.init(k),M.push(d),q.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(d.pushLight(G),G.castShadow&&d.pushShadow(G))}),T!==q&&T.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(d.pushLight(G),G.castShadow&&d.pushShadow(G))}),d.setupLights();const Y=new Set;return T.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const vt=G.material;if(vt)if(Array.isArray(vt))for(let Pt=0;Pt<vt.length;Pt++){const Vt=vt[Pt];be(Vt,q,G),Y.add(Vt)}else be(vt,q,G),Y.add(vt)}),M.pop(),d=null,Y},this.compileAsync=function(T,k,q=null){const Y=this.compile(T,k,q);return new Promise(G=>{function vt(){if(Y.forEach(function(Pt){Rt.get(Pt).currentProgram.isReady()&&Y.delete(Pt)}),Y.size===0){G(T);return}setTimeout(vt,10)}ct.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let kn=null;function li(T){kn&&kn(T)}function Eh(){ji.stop()}function Th(){ji.start()}const ji=new zu;ji.setAnimationLoop(li),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(T){kn=T,J.setAnimationLoop(T),T===null?ji.stop():ji.start()},J.addEventListener("sessionstart",Eh),J.addEventListener("sessionend",Th),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(k),k=J.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,k,L),d=O.get(T,M.length),d.init(k),M.push(d),qt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),it.setFromProjectionMatrix(qt),Ft=this.localClippingEnabled,gt=N.init(this.clippingPlanes,Ft),m=Ot.get(T,S.length),m.init(),S.push(m),J.enabled===!0&&J.isPresenting===!0){const vt=y.xr.getDepthSensingMesh();vt!==null&&Ho(vt,k,-1/0,y.sortObjects)}Ho(T,k,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(St,Ct),rt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,rt&&X.addToRenderList(m,T),this.info.render.frame++,gt===!0&&N.beginShadows();const q=d.state.shadowsArray;B.render(q,T,k),gt===!0&&N.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=m.opaque,G=m.transmissive;if(d.setupLights(),k.isArrayCamera){const vt=k.cameras;if(G.length>0)for(let Pt=0,Vt=vt.length;Pt<Vt;Pt++){const Ht=vt[Pt];Ch(Y,G,T,Ht)}rt&&X.render(T);for(let Pt=0,Vt=vt.length;Pt<Vt;Pt++){const Ht=vt[Pt];Ah(m,T,Ht,Ht.viewport)}}else G.length>0&&Ch(Y,G,T,k),rt&&X.render(T),Ah(m,T,k);L!==null&&(C.updateMultisampleRenderTarget(L),C.updateRenderTargetMipmap(L)),T.isScene===!0&&T.onAfterRender(y,T,k),ne.resetDefaultState(),E=-1,w=null,M.pop(),M.length>0?(d=M[M.length-1],gt===!0&&N.setGlobalState(y.clippingPlanes,d.state.camera)):d=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Ho(T,k,q,Y){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)d.pushLight(T),T.castShadow&&d.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||it.intersectsSprite(T)){Y&&Zt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(qt);const Pt=Q.update(T),Vt=T.material;Vt.visible&&m.push(T,Pt,Vt,q,Zt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||it.intersectsObject(T))){const Pt=Q.update(T),Vt=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Zt.copy(T.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),Zt.copy(Pt.boundingSphere.center)),Zt.applyMatrix4(T.matrixWorld).applyMatrix4(qt)),Array.isArray(Vt)){const Ht=Pt.groups;for(let ee=0,ie=Ht.length;ee<ie;ee++){const Wt=Ht[ee],me=Vt[Wt.materialIndex];me&&me.visible&&m.push(T,Pt,me,q,Zt.z,Wt)}}else Vt.visible&&m.push(T,Pt,Vt,q,Zt.z,null)}}const vt=T.children;for(let Pt=0,Vt=vt.length;Pt<Vt;Pt++)Ho(vt[Pt],k,q,Y)}function Ah(T,k,q,Y){const G=T.opaque,vt=T.transmissive,Pt=T.transparent;d.setupLightsView(q),gt===!0&&N.setGlobalState(y.clippingPlanes,q),Y&&yt.viewport(D.copy(Y)),G.length>0&&ga(G,k,q),vt.length>0&&ga(vt,k,q),Pt.length>0&&ga(Pt,k,q),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Ch(T,k,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Y.id]===void 0&&(d.state.transmissionRenderTarget[Y.id]=new ms(1,1,{generateMipmaps:!0,type:ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float")?sa:Ri,minFilter:ls,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pe.workingColorSpace}));const vt=d.state.transmissionRenderTarget[Y.id],Pt=Y.viewport||D;vt.setSize(Pt.z,Pt.w);const Vt=y.getRenderTarget();y.setRenderTarget(vt),y.getClearColor($),st=y.getClearAlpha(),st<1&&y.setClearColor(16777215,.5),y.clear(),rt&&X.render(q);const Ht=y.toneMapping;y.toneMapping=Wi;const ee=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),d.setupLightsView(Y),gt===!0&&N.setGlobalState(y.clippingPlanes,Y),ga(T,q,Y),C.updateMultisampleRenderTarget(vt),C.updateRenderTargetMipmap(vt),ct.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let Wt=0,me=k.length;Wt<me;Wt++){const Pe=k[Wt],Ue=Pe.object,wn=Pe.geometry,Me=Pe.material,Xt=Pe.group;if(Me.side===xe&&Ue.layers.test(Y.layers)){const ci=Me.side;Me.side=yn,Me.needsUpdate=!0,Rh(Ue,q,Y,wn,Me,Xt),Me.side=ci,Me.needsUpdate=!0,ie=!0}}ie===!0&&(C.updateMultisampleRenderTarget(vt),C.updateRenderTargetMipmap(vt))}y.setRenderTarget(Vt),y.setClearColor($,st),ee!==void 0&&(Y.viewport=ee),y.toneMapping=Ht}function ga(T,k,q){const Y=k.isScene===!0?k.overrideMaterial:null;for(let G=0,vt=T.length;G<vt;G++){const Pt=T[G],Vt=Pt.object,Ht=Pt.geometry,ee=Y===null?Pt.material:Y,ie=Pt.group;Vt.layers.test(q.layers)&&Rh(Vt,k,q,Ht,ee,ie)}}function Rh(T,k,q,Y,G,vt){T.onBeforeRender(y,k,q,Y,G,vt),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),G.onBeforeRender(y,k,q,Y,T,vt),G.transparent===!0&&G.side===xe&&G.forceSinglePass===!1?(G.side=yn,G.needsUpdate=!0,y.renderBufferDirect(q,k,Y,G,T,vt),G.side=qi,G.needsUpdate=!0,y.renderBufferDirect(q,k,Y,G,T,vt),G.side=xe):y.renderBufferDirect(q,k,Y,G,T,vt),T.onAfterRender(y,k,q,Y,G,vt)}function va(T,k,q){k.isScene!==!0&&(k=ce);const Y=Rt.get(T),G=d.state.lights,vt=d.state.shadowsArray,Pt=G.state.version,Vt=Nt.getParameters(T,G.state,vt,k,q),Ht=Nt.getProgramCacheKey(Vt);let ee=Y.programs;Y.environment=T.isMeshStandardMaterial?k.environment:null,Y.fog=k.fog,Y.envMap=(T.isMeshStandardMaterial?V:b).get(T.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,ee===void 0&&(T.addEventListener("dispose",te),ee=new Map,Y.programs=ee);let ie=ee.get(Ht);if(ie!==void 0){if(Y.currentProgram===ie&&Y.lightsStateVersion===Pt)return Ih(T,Vt),ie}else Vt.uniforms=Nt.getUniforms(T),T.onBeforeCompile(Vt,y),ie=Nt.acquireProgram(Vt,Ht),ee.set(Ht,ie),Y.uniforms=Vt.uniforms;const Wt=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Wt.clippingPlanes=N.uniform),Ih(T,Vt),Y.needsLights=Dd(T),Y.lightsStateVersion=Pt,Y.needsLights&&(Wt.ambientLightColor.value=G.state.ambient,Wt.lightProbe.value=G.state.probe,Wt.directionalLights.value=G.state.directional,Wt.directionalLightShadows.value=G.state.directionalShadow,Wt.spotLights.value=G.state.spot,Wt.spotLightShadows.value=G.state.spotShadow,Wt.rectAreaLights.value=G.state.rectArea,Wt.ltc_1.value=G.state.rectAreaLTC1,Wt.ltc_2.value=G.state.rectAreaLTC2,Wt.pointLights.value=G.state.point,Wt.pointLightShadows.value=G.state.pointShadow,Wt.hemisphereLights.value=G.state.hemi,Wt.directionalShadowMap.value=G.state.directionalShadowMap,Wt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Wt.spotShadowMap.value=G.state.spotShadowMap,Wt.spotLightMatrix.value=G.state.spotLightMatrix,Wt.spotLightMap.value=G.state.spotLightMap,Wt.pointShadowMap.value=G.state.pointShadowMap,Wt.pointShadowMatrix.value=G.state.pointShadowMatrix),Y.currentProgram=ie,Y.uniformsList=null,ie}function Ph(T){if(T.uniformsList===null){const k=T.currentProgram.getUniforms();T.uniformsList=oo.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function Ih(T,k){const q=Rt.get(T);q.outputColorSpace=k.outputColorSpace,q.batching=k.batching,q.batchingColor=k.batchingColor,q.instancing=k.instancing,q.instancingColor=k.instancingColor,q.instancingMorph=k.instancingMorph,q.skinning=k.skinning,q.morphTargets=k.morphTargets,q.morphNormals=k.morphNormals,q.morphColors=k.morphColors,q.morphTargetsCount=k.morphTargetsCount,q.numClippingPlanes=k.numClippingPlanes,q.numIntersection=k.numClipIntersection,q.vertexAlphas=k.vertexAlphas,q.vertexTangents=k.vertexTangents,q.toneMapping=k.toneMapping}function Ld(T,k,q,Y,G){k.isScene!==!0&&(k=ce),C.resetTextureUnits();const vt=k.fog,Pt=Y.isMeshStandardMaterial?k.environment:null,Vt=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:fr,Ht=(Y.isMeshStandardMaterial?V:b).get(Y.envMap||Pt),ee=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ie=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Wt=!!q.morphAttributes.position,me=!!q.morphAttributes.normal,Pe=!!q.morphAttributes.color;let Ue=Wi;Y.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ue=y.toneMapping);const wn=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Me=wn!==void 0?wn.length:0,Xt=Rt.get(Y),ci=d.state.lights;if(gt===!0&&(Ft===!0||T!==w)){const Nn=T===w&&Y.id===E;N.setState(Y,T,Nn)}let Se=!1;Y.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==ci.state.version||Xt.outputColorSpace!==Vt||G.isBatchedMesh&&Xt.batching===!1||!G.isBatchedMesh&&Xt.batching===!0||G.isBatchedMesh&&Xt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Xt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Xt.instancing===!1||!G.isInstancedMesh&&Xt.instancing===!0||G.isSkinnedMesh&&Xt.skinning===!1||!G.isSkinnedMesh&&Xt.skinning===!0||G.isInstancedMesh&&Xt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Xt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Xt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Xt.instancingMorph===!1&&G.morphTexture!==null||Xt.envMap!==Ht||Y.fog===!0&&Xt.fog!==vt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==N.numPlanes||Xt.numIntersection!==N.numIntersection)||Xt.vertexAlphas!==ee||Xt.vertexTangents!==ie||Xt.morphTargets!==Wt||Xt.morphNormals!==me||Xt.morphColors!==Pe||Xt.toneMapping!==Ue||Xt.morphTargetsCount!==Me)&&(Se=!0):(Se=!0,Xt.__version=Y.version);let Gn=Xt.currentProgram;Se===!0&&(Gn=va(Y,k,G));let bs=!1,Cn=!1,pr=!1;const De=Gn.getUniforms(),Qn=Xt.uniforms;if(yt.useProgram(Gn.program)&&(bs=!0,Cn=!0,pr=!0),Y.id!==E&&(E=Y.id,Cn=!0),bs||w!==T){yt.buffers.depth.getReversed()?(xt.copy(T.projectionMatrix),Xp(xt),qp(xt),De.setValue(U,"projectionMatrix",xt)):De.setValue(U,"projectionMatrix",T.projectionMatrix),De.setValue(U,"viewMatrix",T.matrixWorldInverse);const Li=De.map.cameraPosition;Li!==void 0&&Li.setValue(U,Kt.setFromMatrixPosition(T.matrixWorld)),Dt.logarithmicDepthBuffer&&De.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&De.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),w!==T&&(w=T,Cn=!0,pr=!0)}if(G.isSkinnedMesh){De.setOptional(U,G,"bindMatrix"),De.setOptional(U,G,"bindMatrixInverse");const Nn=G.skeleton;Nn&&(Nn.boneTexture===null&&Nn.computeBoneTexture(),De.setValue(U,"boneTexture",Nn.boneTexture,C))}G.isBatchedMesh&&(De.setOptional(U,G,"batchingTexture"),De.setValue(U,"batchingTexture",G._matricesTexture,C),De.setOptional(U,G,"batchingIdTexture"),De.setValue(U,"batchingIdTexture",G._indirectTexture,C),De.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&De.setValue(U,"batchingColorTexture",G._colorsTexture,C));const mr=q.morphAttributes;if((mr.position!==void 0||mr.normal!==void 0||mr.color!==void 0)&&ot.update(G,q,Gn),(Cn||Xt.receiveShadow!==G.receiveShadow)&&(Xt.receiveShadow=G.receiveShadow,De.setValue(U,"receiveShadow",G.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Qn.envMap.value=Ht,Qn.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&k.environment!==null&&(Qn.envMapIntensity.value=k.environmentIntensity),Cn&&(De.setValue(U,"toneMappingExposure",y.toneMappingExposure),Xt.needsLights&&Ud(Qn,pr),vt&&Y.fog===!0&&wt.refreshFogUniforms(Qn,vt),wt.refreshMaterialUniforms(Qn,Y,K,ft,d.state.transmissionRenderTarget[T.id]),oo.upload(U,Ph(Xt),Qn,C)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(oo.upload(U,Ph(Xt),Qn,C),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&De.setValue(U,"center",G.center),De.setValue(U,"modelViewMatrix",G.modelViewMatrix),De.setValue(U,"normalMatrix",G.normalMatrix),De.setValue(U,"modelMatrix",G.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const Nn=Y.uniformsGroups;for(let Li=0,Ui=Nn.length;Li<Ui;Li++){const Lh=Nn[Li];F.update(Lh,Gn),F.bind(Lh,Gn)}}return Gn}function Ud(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function Dd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(T,k,q){Rt.get(T.texture).__webglTexture=k,Rt.get(T.depthTexture).__webglTexture=q;const Y=Rt.get(T);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=q===void 0,Y.__autoAllocateDepthBuffer||ct.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,k){const q=Rt.get(T);q.__webglFramebuffer=k,q.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(T,k=0,q=0){L=T,A=k,R=q;let Y=!0,G=null,vt=!1,Pt=!1;if(T){const Ht=Rt.get(T);if(Ht.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(U.FRAMEBUFFER,null),Y=!1;else if(Ht.__webglFramebuffer===void 0)C.setupRenderTarget(T);else if(Ht.__hasExternalTextures)C.rebindTextures(T,Rt.get(T.texture).__webglTexture,Rt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Wt=T.depthTexture;if(Ht.__boundDepthTexture!==Wt){if(Wt!==null&&Rt.has(Wt)&&(T.width!==Wt.image.width||T.height!==Wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(T)}}const ee=T.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(Pt=!0);const ie=Rt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ie[k])?G=ie[k][q]:G=ie[k],vt=!0):T.samples>0&&C.useMultisampledRTT(T)===!1?G=Rt.get(T).__webglMultisampledFramebuffer:Array.isArray(ie)?G=ie[q]:G=ie,D.copy(T.viewport),H.copy(T.scissor),W=T.scissorTest}else D.copy(Ut).multiplyScalar(K).floor(),H.copy(Jt).multiplyScalar(K).floor(),W=ue;if(yt.bindFramebuffer(U.FRAMEBUFFER,G)&&Y&&yt.drawBuffers(T,G),yt.viewport(D),yt.scissor(H),yt.setScissorTest(W),vt){const Ht=Rt.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ht.__webglTexture,q)}else if(Pt){const Ht=Rt.get(T.texture),ee=k||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ht.__webglTexture,q||0,ee)}E=-1},this.readRenderTargetPixels=function(T,k,q,Y,G,vt,Pt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=Rt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pt!==void 0&&(Vt=Vt[Pt]),Vt){yt.bindFramebuffer(U.FRAMEBUFFER,Vt);try{const Ht=T.texture,ee=Ht.format,ie=Ht.type;if(!Dt.textureFormatReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-Y&&q>=0&&q<=T.height-G&&U.readPixels(k,q,Y,G,It.convert(ee),It.convert(ie),vt)}finally{const Ht=L!==null?Rt.get(L).__webglFramebuffer:null;yt.bindFramebuffer(U.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(T,k,q,Y,G,vt,Pt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=Rt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pt!==void 0&&(Vt=Vt[Pt]),Vt){const Ht=T.texture,ee=Ht.format,ie=Ht.type;if(!Dt.textureFormatReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=T.width-Y&&q>=0&&q<=T.height-G){yt.bindFramebuffer(U.FRAMEBUFFER,Vt);const Wt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Wt),U.bufferData(U.PIXEL_PACK_BUFFER,vt.byteLength,U.STREAM_READ),U.readPixels(k,q,Y,G,It.convert(ee),It.convert(ie),0);const me=L!==null?Rt.get(L).__webglFramebuffer:null;yt.bindFramebuffer(U.FRAMEBUFFER,me);const Pe=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Wp(U,Pe,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Wt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,vt),U.deleteBuffer(Wt),U.deleteSync(Pe),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,k=null,q=0){T.isTexture!==!0&&(Dr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,T=arguments[1]);const Y=Math.pow(2,-q),G=Math.floor(T.image.width*Y),vt=Math.floor(T.image.height*Y),Pt=k!==null?k.x:0,Vt=k!==null?k.y:0;C.setTexture2D(T,0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,Pt,Vt,G,vt),yt.unbindTexture()},this.copyTextureToTexture=function(T,k,q=null,Y=null,G=0){T.isTexture!==!0&&(Dr("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,T=arguments[1],k=arguments[2],G=arguments[3]||0,q=null);let vt,Pt,Vt,Ht,ee,ie,Wt,me,Pe;const Ue=T.isCompressedTexture?T.mipmaps[G]:T.image;q!==null?(vt=q.max.x-q.min.x,Pt=q.max.y-q.min.y,Vt=q.isBox3?q.max.z-q.min.z:1,Ht=q.min.x,ee=q.min.y,ie=q.isBox3?q.min.z:0):(vt=Ue.width,Pt=Ue.height,Vt=Ue.depth||1,Ht=0,ee=0,ie=0),Y!==null?(Wt=Y.x,me=Y.y,Pe=Y.z):(Wt=0,me=0,Pe=0);const wn=It.convert(k.format),Me=It.convert(k.type);let Xt;k.isData3DTexture?(C.setTexture3D(k,0),Xt=U.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(C.setTexture2DArray(k,0),Xt=U.TEXTURE_2D_ARRAY):(C.setTexture2D(k,0),Xt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);const ci=U.getParameter(U.UNPACK_ROW_LENGTH),Se=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Gn=U.getParameter(U.UNPACK_SKIP_PIXELS),bs=U.getParameter(U.UNPACK_SKIP_ROWS),Cn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ue.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ue.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ht),U.pixelStorei(U.UNPACK_SKIP_ROWS,ee),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ie);const pr=T.isDataArrayTexture||T.isData3DTexture,De=k.isDataArrayTexture||k.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const Qn=Rt.get(T),mr=Rt.get(k),Nn=Rt.get(Qn.__renderTarget),Li=Rt.get(mr.__renderTarget);yt.bindFramebuffer(U.READ_FRAMEBUFFER,Nn.__webglFramebuffer),yt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Li.__webglFramebuffer);for(let Ui=0;Ui<Vt;Ui++)pr&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Rt.get(T).__webglTexture,G,ie+Ui),T.isDepthTexture?(De&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Rt.get(k).__webglTexture,G,Pe+Ui),U.blitFramebuffer(Ht,ee,vt,Pt,Wt,me,vt,Pt,U.DEPTH_BUFFER_BIT,U.NEAREST)):De?U.copyTexSubImage3D(Xt,G,Wt,me,Pe+Ui,Ht,ee,vt,Pt):U.copyTexSubImage2D(Xt,G,Wt,me,Pe+Ui,Ht,ee,vt,Pt);yt.bindFramebuffer(U.READ_FRAMEBUFFER,null),yt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else De?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(Xt,G,Wt,me,Pe,vt,Pt,Vt,wn,Me,Ue.data):k.isCompressedArrayTexture?U.compressedTexSubImage3D(Xt,G,Wt,me,Pe,vt,Pt,Vt,wn,Ue.data):U.texSubImage3D(Xt,G,Wt,me,Pe,vt,Pt,Vt,wn,Me,Ue):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,G,Wt,me,vt,Pt,wn,Me,Ue.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,G,Wt,me,Ue.width,Ue.height,wn,Ue.data):U.texSubImage2D(U.TEXTURE_2D,G,Wt,me,vt,Pt,wn,Me,Ue);U.pixelStorei(U.UNPACK_ROW_LENGTH,ci),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Se),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Gn),U.pixelStorei(U.UNPACK_SKIP_ROWS,bs),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Cn),G===0&&k.generateMipmaps&&U.generateMipmap(Xt),yt.unbindTexture()},this.copyTextureToTexture3D=function(T,k,q=null,Y=null,G=0){return T.isTexture!==!0&&(Dr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,Y=arguments[1]||null,T=arguments[2],k=arguments[3],G=arguments[4]||0),Dr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,k,q,Y,G)},this.initRenderTarget=function(T){Rt.get(T).__webglFramebuffer===void 0&&C.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?C.setTextureCube(T,0):T.isData3DTexture?C.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?C.setTexture2DArray(T,0):C.setTexture2D(T,0),yt.unbindTexture()},this.resetState=function(){A=0,R=0,L=null,yt.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}}class ra{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Lt(t),this.density=e}clone(){return new ra(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Qc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Lt(t),this.near=e,this.far=n}clone(){return new Qc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class n1 extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class i1{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=_c,this.updateRanges=[],this.version=0,this.uuid=ri()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const un=new P;class uo{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Yn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ee(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Yn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Yn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Yn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Yn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array),r=Ee(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new uo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class po extends $i{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let zs;const yr=new P,Bs=new P,ks=new P,Gs=new ht,Mr=new ht,Xu=new le,Ba=new P,Sr=new P,ka=new P,If=new ht,xl=new ht,Lf=new ht;class Mc extends je{constructor(t=new po){if(super(),this.isSprite=!0,this.type="Sprite",zs===void 0){zs=new Re;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new i1(e,5);zs.setIndex([0,1,2,0,2,3]),zs.setAttribute("position",new uo(n,3,0,!1)),zs.setAttribute("uv",new uo(n,2,3,!1))}this.geometry=zs,this.material=t,this.center=new ht(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Bs.setFromMatrixScale(this.matrixWorld),Xu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ks.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bs.multiplyScalar(-ks.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Ga(Ba.set(-.5,-.5,0),ks,a,Bs,s,r),Ga(Sr.set(.5,-.5,0),ks,a,Bs,s,r),Ga(ka.set(.5,.5,0),ks,a,Bs,s,r),If.set(0,0),xl.set(1,0),Lf.set(1,1);let o=t.ray.intersectTriangle(Ba,Sr,ka,!1,yr);if(o===null&&(Ga(Sr.set(-.5,.5,0),ks,a,Bs,s,r),xl.set(0,1),o=t.ray.intersectTriangle(Ba,ka,Sr,!1,yr),o===null))return;const l=t.ray.origin.distanceTo(yr);l<t.near||l>t.far||e.push({distance:l,point:yr.clone(),uv:zn.getInterpolation(yr,Ba,Sr,ka,If,xl,Lf,new ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ga(i,t,e,n,s,r){Gs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Mr.x=r*Gs.x-s*Gs.y,Mr.y=s*Gs.x+r*Gs.y):Mr.copy(Gs),i.copy(t),i.x+=Mr.x,i.y+=Mr.y,i.applyMatrix4(Xu)}class s1 extends an{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Dn,h=Dn,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Uf extends qe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Vs=new le,Df=new le,Va=[],Of=new ys,r1=new le,br=new tt,wr=new Ms;class ki extends tt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Uf(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,r1)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ys),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),Of.copy(t.boundingBox).applyMatrix4(Vs),this.boundingBox.union(Of)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ms),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),wr.copy(t.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(br.geometry=this.geometry,br.material=this.material,br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wr.copy(this.boundingSphere),wr.applyMatrix4(n),t.ray.intersectsSphere(wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vs),Df.multiplyMatrices(n,Vs),br.matrixWorld=Df,br.raycast(t,Va);for(let a=0,o=Va.length;a<o;a++){const l=Va[a];l.instanceId=r,l.object=this,e.push(l)}Va.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Uf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new s1(new Float32Array(s*this.count),s,this.count,Xc,ni));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class qu extends $i{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const mo=new P,go=new P,Nf=new le,Er=new Ro,Ha=new Ms,_l=new P,Ff=new P;class a1 extends je{constructor(t=new Re,e=new qu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)mo.fromBufferAttribute(e,s-1),go.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=mo.distanceTo(go);t.setAttribute("lineDistance",new fe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(s),Ha.radius+=r,t.ray.intersectsSphere(Ha)===!1)return;Nf.copy(s).invert(),Er.copy(t.ray).applyMatrix4(Nf);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=p,m=g-1;x<m;x+=c){const d=h.getX(x),S=h.getX(x+1),M=Wa(this,t,Er,l,d,S);M&&e.push(M)}if(this.isLineLoop){const x=h.getX(g-1),m=h.getX(p),d=Wa(this,t,Er,l,x,m);d&&e.push(d)}}else{const p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=p,m=g-1;x<m;x+=c){const d=Wa(this,t,Er,l,x,x+1);d&&e.push(d)}if(this.isLineLoop){const x=Wa(this,t,Er,l,g-1,p);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Wa(i,t,e,n,s,r){const a=i.geometry.attributes.position;if(mo.fromBufferAttribute(a,s),go.fromBufferAttribute(a,r),e.distanceSqToSegment(mo,go,_l,Ff)>n)return;_l.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(_l);if(!(l<t.near||l>t.far))return{distance:l,point:Ff.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}class Yr extends $i{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const zf=new le,Sc=new Ro,Xa=new Ms,qa=new P;class $r extends je{constructor(t=new Re,e=new Yr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xa.copy(n.boundingSphere),Xa.applyMatrix4(s),Xa.radius+=r,t.ray.intersectsSphere(Xa)===!1)return;zf.copy(s).invert(),Sc.copy(t.ray).applyMatrix4(zf);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){const u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=u,x=p;g<x;g++){const m=c.getX(g);qa.fromBufferAttribute(f,m),Bf(qa,m,l,s,t,e,this)}}else{const u=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let g=u,x=p;g<x;g++)qa.fromBufferAttribute(f,g),Bf(qa,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Bf(i,t,e,n,s,r,a){const o=Sc.distanceSqToPoint(i);if(o<e){const l=new P;Sc.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class on extends an{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class oi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],u=n[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ht:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new P,s=[],r=[],a=[],o=new P,l=new le;for(let p=0;p<=t;p++){const g=p/t;s[p]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(tn(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(tn(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class th extends oi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ht){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*f+this.aX,c=u*f+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class o1 extends th{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function eh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,p*=h,s(a,o,u,p)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const Ya=new P,yl=new eh,Ml=new eh,Sl=new eh;class jr extends oi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ya.subVectors(s[0],s[1]).add(s[0]),c=Ya);const f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ya.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ya),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(f),p),x=Math.pow(f.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),yl.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,x,m),Ml.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,x,m),Sl.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(yl.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Ml.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Sl.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(yl.calc(l),Ml.calc(l),Sl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function kf(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function l1(i,t){const e=1-i;return e*e*t}function c1(i,t){return 2*(1-i)*i*t}function h1(i,t){return i*i*t}function kr(i,t,e,n){return l1(i,t)+c1(i,e)+h1(i,n)}function f1(i,t){const e=1-i;return e*e*e*t}function u1(i,t){const e=1-i;return 3*e*e*i*t}function d1(i,t){return 3*(1-i)*i*i*t}function p1(i,t){return i*i*i*t}function Gr(i,t,e,n,s){return f1(i,t)+u1(i,e)+d1(i,n)+p1(i,s)}class Yu extends oi{constructor(t=new ht,e=new ht,n=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ht){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Gr(t,s.x,r.x,a.x,o.x),Gr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class m1 extends oi{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Gr(t,s.x,r.x,a.x,o.x),Gr(t,s.y,r.y,a.y,o.y),Gr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class $u extends oi{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class g1 extends oi{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ju extends oi{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(kr(t,s.x,r.x,a.x),kr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Io extends oi{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(kr(t,s.x,r.x,a.x),kr(t,s.y,r.y,a.y),kr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zu extends oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(kf(o,l.x,c.x,h.x,f.x),kf(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ht().fromArray(s))}return this}}var vo=Object.freeze({__proto__:null,ArcCurve:o1,CatmullRomCurve3:jr,CubicBezierCurve:Yu,CubicBezierCurve3:m1,EllipseCurve:th,LineCurve:$u,LineCurve3:g1,QuadraticBezierCurve:ju,QuadraticBezierCurve3:Io,SplineCurve:Zu});class v1 extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new vo[s.type]().fromJSON(s))}return this}}class xo extends v1{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new $u(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new ju(this.currentPoint.clone(),new ht(t,e),new ht(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new Yu(this.currentPoint.clone(),new ht(t,e),new ht(n,s),new ht(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Zu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new th(t,e,n,s,r,a,o,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class nh extends Re{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=tn(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,f=new P,u=new ht,p=new P,g=new P,x=new P;let m=0,d=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:m=t[S+1].x-t[S].x,d=t[S+1].y-t[S].y,p.x=d*1,p.y=-m,p.z=d*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[S+1].x-t[S].x,d=t[S+1].y-t[S].y,p.x=d*1,p.y=-m,p.z=d*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(g)}for(let S=0;S<=e;S++){const M=n+S*h*s,y=Math.sin(M),I=Math.cos(M);for(let A=0;A<=t.length-1;A++){f.x=t[A].x*y,f.y=t[A].y,f.z=t[A].x*I,a.push(f.x,f.y,f.z),u.x=S/e,u.y=A/(t.length-1),o.push(u.x,u.y);const R=l[3*A+0]*y,L=l[3*A+1],E=l[3*A+0]*I;c.push(R,L,E)}}for(let S=0;S<e;S++)for(let M=0;M<t.length-1;M++){const y=M+S*t.length,I=y,A=y+t.length,R=y+t.length+1,L=y+1;r.push(I,A,L),r.push(R,L,A)}this.setIndex(r),this.setAttribute("position",new fe(a,3)),this.setAttribute("uv",new fe(o,2)),this.setAttribute("normal",new fe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nh(t.points,t.segments,t.phiStart,t.phiLength)}}class ih extends nh{constructor(t=1,e=1,n=4,s=8){const r=new xo;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new ih(t.radius,t.length,t.capSegments,t.radialSegments)}}class fs extends Re{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new P,h=new ht;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){const p=n+f/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(o,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fs(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class sn extends Re{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],u=[],p=[];let g=0;const x=[],m=n/2;let d=0;S(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new fe(f,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(p,2));function S(){const y=new P,I=new P;let A=0;const R=(e-t)/n;for(let L=0;L<=r;L++){const E=[],w=L/r,D=w*(e-t)+t;for(let H=0;H<=s;H++){const W=H/s,$=W*l+o,st=Math.sin($),Z=Math.cos($);I.x=D*st,I.y=-w*n+m,I.z=D*Z,f.push(I.x,I.y,I.z),y.set(st,R,Z).normalize(),u.push(y.x,y.y,y.z),p.push(W,1-w),E.push(g++)}x.push(E)}for(let L=0;L<s;L++)for(let E=0;E<r;E++){const w=x[E][L],D=x[E+1][L],H=x[E+1][L+1],W=x[E][L+1];(t>0||E!==0)&&(h.push(w,D,W),A+=3),(e>0||E!==r-1)&&(h.push(D,H,W),A+=3)}c.addGroup(d,A,0),d+=A}function M(y){const I=g,A=new ht,R=new P;let L=0;const E=y===!0?t:e,w=y===!0?1:-1;for(let H=1;H<=s;H++)f.push(0,m*w,0),u.push(0,w,0),p.push(.5,.5),g++;const D=g;for(let H=0;H<=s;H++){const $=H/s*l+o,st=Math.cos($),Z=Math.sin($);R.x=E*Z,R.y=m*w,R.z=E*st,f.push(R.x,R.y,R.z),u.push(0,w,0),A.x=st*.5+.5,A.y=Z*.5*w+.5,p.push(A.x,A.y),g++}for(let H=0;H<s;H++){const W=I+H,$=D+H;y===!0?h.push($,$+1,W):h.push($+1,$,W),L+=3}c.addGroup(d,L,y===!0?1:2),d+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class An extends sn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new An(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Lo extends Re{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(r.slice(),3)),this.setAttribute("uv",new fe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){const M=new P,y=new P,I=new P;for(let A=0;A<e.length;A+=3)p(e[A+0],M),p(e[A+1],y),p(e[A+2],I),l(M,y,I,S)}function l(S,M,y,I){const A=I+1,R=[];for(let L=0;L<=A;L++){R[L]=[];const E=S.clone().lerp(y,L/A),w=M.clone().lerp(y,L/A),D=A-L;for(let H=0;H<=D;H++)H===0&&L===A?R[L][H]=E:R[L][H]=E.clone().lerp(w,H/D)}for(let L=0;L<A;L++)for(let E=0;E<2*(A-L)-1;E++){const w=Math.floor(E/2);E%2===0?(u(R[L][w+1]),u(R[L+1][w]),u(R[L][w])):(u(R[L][w+1]),u(R[L+1][w+1]),u(R[L+1][w]))}}function c(S){const M=new P;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(S),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){const S=new P;for(let M=0;M<r.length;M+=3){S.x=r[M+0],S.y=r[M+1],S.z=r[M+2];const y=m(S)/2/Math.PI+.5,I=d(S)/Math.PI+.5;a.push(y,1-I)}g(),f()}function f(){for(let S=0;S<a.length;S+=6){const M=a[S+0],y=a[S+2],I=a[S+4],A=Math.max(M,y,I),R=Math.min(M,y,I);A>.9&&R<.1&&(M<.2&&(a[S+0]+=1),y<.2&&(a[S+2]+=1),I<.2&&(a[S+4]+=1))}}function u(S){r.push(S.x,S.y,S.z)}function p(S,M){const y=S*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function g(){const S=new P,M=new P,y=new P,I=new P,A=new ht,R=new ht,L=new ht;for(let E=0,w=0;E<r.length;E+=9,w+=6){S.set(r[E+0],r[E+1],r[E+2]),M.set(r[E+3],r[E+4],r[E+5]),y.set(r[E+6],r[E+7],r[E+8]),A.set(a[w+0],a[w+1]),R.set(a[w+2],a[w+3]),L.set(a[w+4],a[w+5]),I.copy(S).add(M).add(y).divideScalar(3);const D=m(I);x(A,w+0,S,D),x(R,w+2,M,D),x(L,w+4,y,D)}}function x(S,M,y,I){I<0&&S.x===1&&(a[M]=S.x-1),y.x===0&&y.z===0&&(a[M]=I/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function d(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lo(t.vertices,t.indices,t.radius,t.details)}}class Zr extends xo{constructor(t){super(t),this.uuid=ri(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new xo().fromJSON(s))}return this}}const x1={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Ju(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,f,u,p;if(n&&(r=b1(i,t,r,e)),i.length>80*e){o=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)f=i[g],u=i[g+1],f<o&&(o=f),u<l&&(l=u),f>c&&(c=f),u>h&&(h=u);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Jr(r,a,e,o,l,p,0),a}};function Ju(i,t,e,n,s){let r,a;if(s===D1(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Gf(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Gf(r,i[r],i[r+1],a);return a&&Uo(a,a.next)&&(Qr(a),a=a.next),a}function gs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Uo(e,e.next)||Fe(e.prev,e,e.next)===0)){if(Qr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Jr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&C1(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?y1(i,n,s,r):_1(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Qr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=M1(gs(i),t,e),Jr(i,t,e,n,s,r,2)):a===2&&S1(i,t,e,n,s,r):Jr(gs(i),t,e,n,s,r,1);break}}}function _1(i){const t=i.prev,e=i,n=i.next;if(Fe(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,f=o<l?o<c?o:c:l<c?l:c,u=s>r?s>a?s:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=p&&qs(s,o,r,l,a,c,g.x,g.y)&&Fe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function y1(i,t,e,n){const s=i.prev,r=i,a=i.next;if(Fe(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,p=o<l?o<c?o:c:l<c?l:c,g=h<f?h<u?h:u:f<u?f:u,x=o>l?o>c?o:c:l>c?l:c,m=h>f?h>u?h:u:f>u?f:u,d=bc(p,g,t,e,n),S=bc(x,m,t,e,n);let M=i.prevZ,y=i.nextZ;for(;M&&M.z>=d&&y&&y.z<=S;){if(M.x>=p&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&qs(o,h,l,f,c,u,M.x,M.y)&&Fe(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&qs(o,h,l,f,c,u,y.x,y.y)&&Fe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=d;){if(M.x>=p&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&qs(o,h,l,f,c,u,M.x,M.y)&&Fe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=S;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&qs(o,h,l,f,c,u,y.x,y.y)&&Fe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function M1(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!Uo(s,r)&&Ku(s,n,n.next,r)&&Kr(s,r)&&Kr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Qr(n),Qr(n.next),n=i=r),n=n.next}while(n!==i);return gs(n)}function S1(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&I1(a,o)){let l=Qu(a,o);a=gs(a,a.next),l=gs(l,l.next),Jr(a,t,e,n,s,r,0),Jr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function b1(i,t,e,n){const s=[];let r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Ju(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(P1(c));for(s.sort(w1),r=0;r<s.length;r++)e=E1(s[r],e);return e}function w1(i,t){return i.x-t.x}function E1(i,t){const e=T1(i,t);if(!e)return t;const n=Qu(e,i);return gs(n,n.next),gs(e,e.next)}function T1(i,t){let e=t,n=-1/0,s;const r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const u=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;const o=s,l=s.x,c=s.y;let h=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&qs(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(f=Math.abs(a-e.y)/(r-e.x),Kr(e,i)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&A1(s,e)))&&(s=e,h=f)),e=e.next;while(e!==o);return s}function A1(i,t){return Fe(i.prev,i,t.prev)<0&&Fe(t.next,i,i.next)<0}function C1(i,t,e,n){let s=i;do s.z===0&&(s.z=bc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,R1(s)}function R1(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function bc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function P1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function qs(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function I1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!L1(i,t)&&(Kr(i,t)&&Kr(t,i)&&U1(i,t)&&(Fe(i.prev,i,t.prev)||Fe(i,t.prev,t))||Uo(i,t)&&Fe(i.prev,i,i.next)>0&&Fe(t.prev,t,t.next)>0)}function Fe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Uo(i,t){return i.x===t.x&&i.y===t.y}function Ku(i,t,e,n){const s=ja(Fe(i,t,e)),r=ja(Fe(i,t,n)),a=ja(Fe(e,n,i)),o=ja(Fe(e,n,t));return!!(s!==r&&a!==o||s===0&&$a(i,e,t)||r===0&&$a(i,n,t)||a===0&&$a(e,i,n)||o===0&&$a(e,t,n))}function $a(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ja(i){return i>0?1:i<0?-1:0}function L1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ku(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Kr(i,t){return Fe(i.prev,i,i.next)<0?Fe(i,t,i.next)>=0&&Fe(i,i.prev,t)>=0:Fe(i,t,i.prev)<0||Fe(i,i.next,t)<0}function U1(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Qu(i,t){const e=new wc(i.i,i.x,i.y),n=new wc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Gf(i,t,e,n){const s=new wc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Qr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function wc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function D1(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Xi{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Xi.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Vf(t),Hf(n,t);let a=t.length;e.forEach(Vf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Hf(n,e[l]);const o=x1.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Vf(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Hf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Do extends Re{constructor(t=new Zr([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new fe(s,3)),this.setAttribute("uv",new fe(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const d=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:O1;let M,y=!1,I,A,R,L;d&&(M=d.getSpacedPoints(h),y=!0,u=!1,I=d.computeFrenetFrames(h,!1),A=new P,R=new P,L=new P),u||(m=0,p=0,g=0,x=0);const E=o.extractPoints(c);let w=E.shape;const D=E.holes;if(!Xi.isClockWise(w)){w=w.reverse();for(let rt=0,ut=D.length;rt<ut;rt++){const U=D[rt];Xi.isClockWise(U)&&(D[rt]=U.reverse())}}const W=Xi.triangulateShape(w,D),$=w;for(let rt=0,ut=D.length;rt<ut;rt++){const U=D[rt];w=w.concat(U)}function st(rt,ut,U){return ut||console.error("THREE.ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(ut,U)}const Z=w.length,ft=W.length;function K(rt,ut,U){let zt,ct,Dt;const yt=rt.x-ut.x,$t=rt.y-ut.y,Rt=U.x-rt.x,C=U.y-rt.y,b=yt*yt+$t*$t,V=yt*C-$t*Rt;if(Math.abs(V)>Number.EPSILON){const et=Math.sqrt(b),at=Math.sqrt(Rt*Rt+C*C),Q=ut.x-$t/et,Nt=ut.y+yt/et,wt=U.x-C/at,Ot=U.y+Rt/at,O=((wt-Q)*C-(Ot-Nt)*Rt)/(yt*C-$t*Rt);zt=Q+yt*O-rt.x,ct=Nt+$t*O-rt.y;const N=zt*zt+ct*ct;if(N<=2)return new ht(zt,ct);Dt=Math.sqrt(N/2)}else{let et=!1;yt>Number.EPSILON?Rt>Number.EPSILON&&(et=!0):yt<-Number.EPSILON?Rt<-Number.EPSILON&&(et=!0):Math.sign($t)===Math.sign(C)&&(et=!0),et?(zt=-$t,ct=yt,Dt=Math.sqrt(b)):(zt=yt,ct=$t,Dt=Math.sqrt(b/2))}return new ht(zt/Dt,ct/Dt)}const St=[];for(let rt=0,ut=$.length,U=ut-1,zt=rt+1;rt<ut;rt++,U++,zt++)U===ut&&(U=0),zt===ut&&(zt=0),St[rt]=K($[rt],$[U],$[zt]);const Ct=[];let Ut,Jt=St.concat();for(let rt=0,ut=D.length;rt<ut;rt++){const U=D[rt];Ut=[];for(let zt=0,ct=U.length,Dt=ct-1,yt=zt+1;zt<ct;zt++,Dt++,yt++)Dt===ct&&(Dt=0),yt===ct&&(yt=0),Ut[zt]=K(U[zt],U[Dt],U[yt]);Ct.push(Ut),Jt=Jt.concat(Ut)}for(let rt=0;rt<m;rt++){const ut=rt/m,U=p*Math.cos(ut*Math.PI/2),zt=g*Math.sin(ut*Math.PI/2)+x;for(let ct=0,Dt=$.length;ct<Dt;ct++){const yt=st($[ct],St[ct],zt);xt(yt.x,yt.y,-U)}for(let ct=0,Dt=D.length;ct<Dt;ct++){const yt=D[ct];Ut=Ct[ct];for(let $t=0,Rt=yt.length;$t<Rt;$t++){const C=st(yt[$t],Ut[$t],zt);xt(C.x,C.y,-U)}}}const ue=g+x;for(let rt=0;rt<Z;rt++){const ut=u?st(w[rt],Jt[rt],ue):w[rt];y?(R.copy(I.normals[0]).multiplyScalar(ut.x),A.copy(I.binormals[0]).multiplyScalar(ut.y),L.copy(M[0]).add(R).add(A),xt(L.x,L.y,L.z)):xt(ut.x,ut.y,0)}for(let rt=1;rt<=h;rt++)for(let ut=0;ut<Z;ut++){const U=u?st(w[ut],Jt[ut],ue):w[ut];y?(R.copy(I.normals[rt]).multiplyScalar(U.x),A.copy(I.binormals[rt]).multiplyScalar(U.y),L.copy(M[rt]).add(R).add(A),xt(L.x,L.y,L.z)):xt(U.x,U.y,f/h*rt)}for(let rt=m-1;rt>=0;rt--){const ut=rt/m,U=p*Math.cos(ut*Math.PI/2),zt=g*Math.sin(ut*Math.PI/2)+x;for(let ct=0,Dt=$.length;ct<Dt;ct++){const yt=st($[ct],St[ct],zt);xt(yt.x,yt.y,f+U)}for(let ct=0,Dt=D.length;ct<Dt;ct++){const yt=D[ct];Ut=Ct[ct];for(let $t=0,Rt=yt.length;$t<Rt;$t++){const C=st(yt[$t],Ut[$t],zt);y?xt(C.x,C.y+M[h-1].y,M[h-1].x+U):xt(C.x,C.y,f+U)}}}it(),gt();function it(){const rt=s.length/3;if(u){let ut=0,U=Z*ut;for(let zt=0;zt<ft;zt++){const ct=W[zt];qt(ct[2]+U,ct[1]+U,ct[0]+U)}ut=h+m*2,U=Z*ut;for(let zt=0;zt<ft;zt++){const ct=W[zt];qt(ct[0]+U,ct[1]+U,ct[2]+U)}}else{for(let ut=0;ut<ft;ut++){const U=W[ut];qt(U[2],U[1],U[0])}for(let ut=0;ut<ft;ut++){const U=W[ut];qt(U[0]+Z*h,U[1]+Z*h,U[2]+Z*h)}}n.addGroup(rt,s.length/3-rt,0)}function gt(){const rt=s.length/3;let ut=0;Ft($,ut),ut+=$.length;for(let U=0,zt=D.length;U<zt;U++){const ct=D[U];Ft(ct,ut),ut+=ct.length}n.addGroup(rt,s.length/3-rt,1)}function Ft(rt,ut){let U=rt.length;for(;--U>=0;){const zt=U;let ct=U-1;ct<0&&(ct=rt.length-1);for(let Dt=0,yt=h+m*2;Dt<yt;Dt++){const $t=Z*Dt,Rt=Z*(Dt+1),C=ut+zt+$t,b=ut+ct+$t,V=ut+ct+Rt,et=ut+zt+Rt;Kt(C,b,V,et)}}}function xt(rt,ut,U){l.push(rt),l.push(ut),l.push(U)}function qt(rt,ut,U){Zt(rt),Zt(ut),Zt(U);const zt=s.length/3,ct=S.generateTopUV(n,s,zt-3,zt-2,zt-1);ce(ct[0]),ce(ct[1]),ce(ct[2])}function Kt(rt,ut,U,zt){Zt(rt),Zt(ut),Zt(zt),Zt(ut),Zt(U),Zt(zt);const ct=s.length/3,Dt=S.generateSideWallUV(n,s,ct-6,ct-3,ct-2,ct-1);ce(Dt[0]),ce(Dt[1]),ce(Dt[3]),ce(Dt[1]),ce(Dt[2]),ce(Dt[3])}function Zt(rt){s.push(l[rt*3+0]),s.push(l[rt*3+1]),s.push(l[rt*3+2])}function ce(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return N1(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new vo[s.type]().fromJSON(s)),new Do(n,t.options)}}const O1={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ht(r,a),new ht(o,l),new ht(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],p=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],d=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ht(a,1-l),new ht(c,1-f),new ht(u,1-g),new ht(x,1-d)]:[new ht(o,1-l),new ht(h,1-f),new ht(p,1-g),new ht(m,1-d)]}};function N1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class sh extends Lo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new sh(t.radius,t.detail)}}class Oo extends Lo{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Oo(t.radius,t.detail)}}class Pi extends Re{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let f=t;const u=(e-t)/s,p=new P,g=new ht;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){const d=r+m/n*a;p.x=f*Math.cos(d),p.y=f*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}f+=u}for(let x=0;x<s;x++){const m=x*(n+1);for(let d=0;d<n;d++){const S=d+m,M=S,y=S+n+1,I=S+n+2,A=S+1;o.push(M,y,A),o.push(y,I,A)}}this.setIndex(o),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pi(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class rh extends Re{constructor(t=new Zr([new ht(0,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],a=[];let o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new fe(s,3)),this.setAttribute("normal",new fe(r,3)),this.setAttribute("uv",new fe(a,2));function c(h){const f=s.length/3,u=h.extractPoints(e);let p=u.shape;const g=u.holes;Xi.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,d=g.length;m<d;m++){const S=g[m];Xi.isClockWise(S)===!0&&(g[m]=S.reverse())}const x=Xi.triangulateShape(p,g);for(let m=0,d=g.length;m<d;m++){const S=g[m];p=p.concat(S)}for(let m=0,d=p.length;m<d;m++){const S=p[m];s.push(S.x,S.y,0),r.push(0,0,1),a.push(S.x,S.y)}for(let m=0,d=x.length;m<d;m++){const S=x[m],M=S[0]+f,y=S[1]+f,I=S[2]+f;n.push(M,y,I),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return F1(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];n.push(a)}return new rh(n,t.curveSegments)}}function F1(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Un extends Re{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],f=new P,u=new P,p=[],g=[],x=[],m=[];for(let d=0;d<=n;d++){const S=[],M=d/n;let y=0;d===0&&a===0?y=.5/e:d===n&&l===Math.PI&&(y=-.5/e);for(let I=0;I<=e;I++){const A=I/e;f.x=-t*Math.cos(s+A*r)*Math.sin(a+M*o),f.y=t*Math.cos(a+M*o),f.z=t*Math.sin(s+A*r)*Math.sin(a+M*o),g.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),m.push(A+y,1-M),S.push(c++)}h.push(S)}for(let d=0;d<n;d++)for(let S=0;S<e;S++){const M=h[d][S+1],y=h[d][S],I=h[d+1][S],A=h[d+1][S+1];(d!==0||a>0)&&p.push(M,y,A),(d!==n-1||l<Math.PI)&&p.push(y,I,A)}this.setIndex(p),this.setAttribute("position",new fe(g,3)),this.setAttribute("normal",new fe(x,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Un(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class aa extends Re{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new P,f=new P,u=new P;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){const x=g/s*r,m=p/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(x),f.y=(t+e*Math.cos(m))*Math.sin(x),f.z=e*Math.sin(m),o.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){const x=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,d=(s+1)*(p-1)+g,S=(s+1)*p+g;a.push(x,m,S),a.push(m,d,S)}this.setIndex(a),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new aa(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ii extends Re{constructor(t=new Io(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new P,l=new P,c=new ht;let h=new P;const f=[],u=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new fe(f,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(p,2));function x(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),S(),d()}function m(M){h=t.getPointAt(M/e,h);const y=a.normals[M],I=a.binormals[M];for(let A=0;A<=s;A++){const R=A/s*Math.PI*2,L=Math.sin(R),E=-Math.cos(R);l.x=E*y.x+L*I.x,l.y=E*y.y+L*I.y,l.z=E*y.z+L*I.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function d(){for(let M=1;M<=e;M++)for(let y=1;y<=s;y++){const I=(s+1)*(M-1)+(y-1),A=(s+1)*M+(y-1),R=(s+1)*M+y,L=(s+1)*(M-1)+y;g.push(I,A,L),g.push(A,R,L)}}function S(){for(let M=0;M<=e;M++)for(let y=0;y<=s;y++)c.x=M/e,c.y=y/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ii(new vo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class en extends $i{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Au,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const Wf={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class z1{constructor(t,e,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){const f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){const p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}}const B1=new z1;class ah{constructor(t){this.manager=t!==void 0?t:B1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}ah.DEFAULT_MATERIAL_NAME="__DEFAULT";class k1 extends ah{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Wf.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o=qr("img");function l(){h(),Wf.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}}class G1 extends ah{constructor(t){super(t)}load(t,e,n,s){const r=new an,a=new k1(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class oh extends je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class V1 extends oh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const bl=new le,Xf=new P,qf=new P;class td{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jc,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Xf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xf),qf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qf),e.updateMatrixWorld(),bl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(bl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Yf=new le,Tr=new P,wl=new P;class H1 extends td{constructor(){super(new In(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ht(4,2),this._viewportCount=6,this._viewports=[new Ae(2,1,1,1),new Ae(0,1,1,1),new Ae(3,1,1,1),new Ae(1,1,1,1),new Ae(3,0,1,1),new Ae(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Tr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Tr),wl.copy(n.position),wl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(wl),n.updateMatrixWorld(),s.makeTranslation(-Tr.x,-Tr.y,-Tr.z),Yf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yf)}}class rr extends oh{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new H1}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class W1 extends td{constructor(){super(new Bu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class lh extends oh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new W1}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class X1{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=$f(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=$f();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function $f(){return performance.now()}const jf=new le;class q1{constructor(t,e,n=0,s=1/0){this.ray=new Ro(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Zc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return jf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jf),this}intersectObject(t,e=!0,n=[]){return Ec(t,this,n,e),n.sort(Zf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ec(t[s],this,n,e);return n.sort(Zf),n}}function Zf(i,t){return i.distance-t.distance}function Ec(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Ec(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gc);const cs=(i,t,e)=>{const n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);const s=new on(n);return s.colorSpace=Ie,s},Ce=(()=>{let i=7;return()=>(i=i*16807%2147483647)/2147483647})();function Ar(i,t,e,n,s,r){i.strokeStyle=n;for(let a=0;a<s;a++){let o=Ce()*t,l=Ce()*e,c=Ce()*6.3;i.lineWidth=r*(.4+Ce()),i.beginPath(),i.moveTo(o,l);for(let h=0;h<40;h++)c+=(Ce()-.5)*.9,o+=Math.cos(c)*12,l+=Math.sin(c)*12,i.lineTo(o,l),Ce()<.05&&(i.lineWidth*=.7);i.stroke()}}function ed(i,t,e,n,s=22){const r="ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗ◬☾⊙⌬";i.fillStyle=e,i.font=`bold ${s}px serif`,i.textAlign="center",i.textBaseline="middle";for(let a=0;a<n;a++)i.save(),i.rotate(a/n*6.283),i.fillText(r[a%r.length],0,-t),i.restore()}function El(i,t,e,n){const s=new Re,r=new Float32Array(t*3);for(let l=0;l<t;l++)r[l*3]=(Ce()-.5)*e,r[l*3+1]=Ce()*4,r[l*3+2]=(Ce()-.5)*e*.8;s.setAttribute("position",new qe(r,3));const a=cs(64,64,(l,c)=>{const h=l.createRadialGradient(32,32,0,32,32,30);h.addColorStop(0,"rgba(255,255,255,1)"),h.addColorStop(.3,"rgba(255,255,255,.5)"),h.addColorStop(1,"rgba(255,255,255,0)"),l.fillStyle=h,l.fillRect(0,0,c,c)}),o=new $r(s,new Yr({map:a,color:n,size:.12,transparent:!0,opacity:.8,blending:kt,depthWrite:!1}));return i.add(o),l=>{for(let c=0;c<t;c++)r[c*3+1]+=l*(.25+c%5*.08),r[c*3]+=Math.sin(r[c*3+1]*2+c)*l*.05,r[c*3+1]>4&&(r[c*3+1]=0);s.attributes.position.needsUpdate=!0}}function Tl(i,t,e,n){const s=cs(256,256,(a,o,l)=>{for(let c=0;c<40;c++){const h=Ce()*o,f=Ce()*l,u=30+Ce()*60,p=a.createRadialGradient(h,f,0,h,f,u);p.addColorStop(0,"rgba(255,255,255,.25)"),p.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=p,a.fillRect(0,0,o,l)}});s.wrapS=s.wrapT=Ci;const r=new tt(new Qt(26,20),new Gt({map:s,color:t,transparent:!0,opacity:n,depthWrite:!1}));return r.rotation.x=-Math.PI/2,r.position.y=e,r.renderOrder=8,i.add(r),a=>{s.offset.set(a*.01,a*.006)}}function Al(i,t,e,n,s,r,a=.015,o=20){const l=cs(256,256,h=>{h.translate(128,128),h.strokeStyle="#fff",h.shadowColor="#fff",h.shadowBlur=8,h.lineWidth=3,h.beginPath(),h.arc(0,0,120,0,7),h.stroke(),h.lineWidth=1.5,h.beginPath(),h.arc(0,0,96,0,7),h.stroke(),ed(h,108,"#fff",o,16)}),c=new tt(new Qt(n*2,n*2),new Gt({map:l,color:s,transparent:!0,opacity:r,blending:kt,depthWrite:!1}));return c.rotation.x=-Math.PI/2,c.position.set(t,a,e),c.renderOrder=3,i.add(c),c}function Y1(i,t,e){const n=[],s=[];for(const r of["me","opp"])for(let a=0;a<5;a++)s.push(e(r,a));if(t.fog=new ra(i===2?395796:525578,.035),i===1){t.background=new Lt(459783);const r=cs(1024,1024,(u,p,g)=>{u.fillStyle="#211a18",u.fillRect(0,0,p,g);for(let x=0;x<3e3;x++)u.fillStyle=`rgba(${60+Ce()*40},${50+Ce()*30},${45+Ce()*25},${Ce()*.25})`,u.fillRect(Ce()*p,Ce()*g,2+Ce()*8,2+Ce()*8);Ar(u,p,g,"rgba(0,0,0,.6)",40,3),Ar(u,p,g,"rgba(255,80,30,.35)",10,2),u.translate(p/2,g/2),u.strokeStyle="rgba(160,40,30,.55)",u.lineWidth=4,u.beginPath(),u.ellipse(0,0,470,400,0,0,7),u.stroke(),ed(u,440,"rgba(200,70,40,.55)",36,26)}),a=new Zr;for(let u=0;u<=11;u++){const p=u/11*6.283,g=1+(u%2?-.04:.03),x=Math.cos(p)*6.2*g,m=Math.sin(p)*5*g;u?a.lineTo(x,m):a.moveTo(x,m)}const o=new tt(new Do(a,{depth:.5,bevelEnabled:!0,bevelSize:.12,bevelThickness:.1,bevelSegments:2}),new en({map:r,roughness:.85,metalness:.15}));r.repeat.set(1/12.4,1/10),r.offset.set(.5,.5),o.rotation.x=-Math.PI/2,o.position.y=-.5,t.add(o);const l=new en({color:14207144,roughness:.7}),c=new en({color:2762276,roughness:.4,metalness:.9});for(let u=0;u<14;u++){const p=u/14*6.283+.1,g=new tt(new aa(1.1,.07,6,14,2.2),l);g.position.set(Math.cos(p)*6.6,-.1,Math.sin(p)*5.4),g.rotation.y=-p,g.rotation.z=.3,t.add(g);const x=new tt(new An(.08,.9,5),c);x.position.set(Math.cos(p+.22)*6.1,.35,Math.sin(p+.22)*4.9),t.add(x)}for(const u of s){const p=new tt(new Pi(.52,.7,24),new Gt({color:16732192,transparent:!0,opacity:.55,blending:kt,depthWrite:!1}));p.rotation.x=-Math.PI/2,p.scale.set(1,1.35,1),p.position.set(u.x,.011,u.z),t.add(p);const g=new tt(new fs(.62,24),new Gt({color:328195,transparent:!0,opacity:.55,depthWrite:!1}));g.rotation.x=-Math.PI/2,g.scale.set(1,1.35,1),g.position.set(u.x,.008,u.z),t.add(g),n.push(x=>p.material.opacity=.4+.2*Math.sin(x*2+u.x))}for(const[u,p]of[[-5.6,3.2],[5.6,3.2],[-5.6,-3.2],[5.6,-3.2],[0,4.6],[0,-4.6]]){const g=new tt(new sn(.09,.11,.5,8),l);g.position.set(u,.25,p),t.add(g);const x=new tt(new Un(.07,8,8),new Gt({color:16752704}));x.position.set(u,.58,p),t.add(x);const m=new rr(16740400,2.2,5,1.6);m.position.set(u,.8,p),t.add(m),n.push(d=>{m.intensity=1.8+Math.sin(d*13+u)*.3+Math.sin(d*7.3+p)*.3,x.scale.y=1.2+Math.sin(d*11+u)*.3})}const h=El(t,160,14,16738858),f=Tl(t,6955056,.25,.35);n.push((u,p)=>{h(p),f(u)})}if(i===2){t.background=new Lt(198157);const r=new Qt(40,30,120,90),a=new tt(r,new en({color:661030,roughness:.15,metalness:.9}));a.rotation.x=-Math.PI/2,a.position.y=-.35,t.add(a);const o=r.attributes.position,l=o.array.slice();n.push(m=>{for(let d=0;d<o.count;d++){const S=l[d*3],M=l[d*3+1];o.array[d*3+2]=Math.sin(S*.6+m*.8)*.06+Math.cos(M*.7+m*.6)*.05}o.needsUpdate=!0,r.computeVertexNormals()});const c=new en({color:1843760,roughness:.8,metalness:.2});for(const m of s){const d=new tt(new sn(.85,.55,.4,9),c);d.position.set(m.x,-.21,m.z),d.scale.z=1.25,t.add(d);const S=Al(t,m.x,m.z,.95,m.z>0?8376575:11563263,.55,.006);n.push(M=>{S.rotation.z+=.003,d.position.y=-.21+Math.sin(M*1.2+m.x)*.01})}const h=Al(t,0,0,3.2,6267135,.35,-.2,36),f=Al(t,0,0,5.2,9068799,.22,-.25,48);n.push(()=>{h.rotation.z-=.0015,f.rotation.z+=.001});const u=new tt(new fs(2.2,48),new Gt({color:13623551,fog:!1}));u.position.set(-6,7,-16),t.add(u);const p=new lh(10139903,1.2);p.position.set(-6,8,-10),t.add(p);const g=El(t,120,14,9425151),x=Tl(t,10137824,.15,.3);n.push((m,d)=>{g(d),x(m)})}if(i===3){t.background=new Lt(656389);const r=cs(1024,1024,(d,S,M)=>{const y=d.createRadialGradient(S/2,M/2,50,S/2,M/2,620);y.addColorStop(0,"#3a1a1c"),y.addColorStop(1,"#120808"),d.fillStyle=y,d.fillRect(0,0,S,M);for(let I=0;I<2500;I++)d.fillStyle=`rgba(${90+Ce()*60},${30+Ce()*20},${30+Ce()*20},${Ce()*.15})`,d.beginPath(),d.arc(Ce()*S,Ce()*M,2+Ce()*10,0,7),d.fill();Ar(d,S,M,"rgba(20,0,0,.7)",50,4)}),a=cs(1024,1024,(d,S,M)=>{d.fillStyle="#000",d.fillRect(0,0,S,M),d.shadowColor="#f30",d.shadowBlur=6,Ar(d,S,M,"rgba(255,60,30,.9)",26,2.5)}),o=new tt(new fs(9,64),new en({map:r,emissiveMap:a,emissive:16724e3,emissiveIntensity:.6,roughness:.6}));o.rotation.x=-Math.PI/2,o.scale.y=.8,t.add(o),n.push(d=>o.material.emissiveIntensity=.35+.35*Math.max(0,Math.sin(d*1.6))**3);const l=cs(512,256,(d,S,M)=>{d.translate(S/2,M/2),d.fillStyle="#d8c8b0",d.beginPath(),d.ellipse(0,0,250,100,0,0,7),d.fill();const y=d.createRadialGradient(0,0,10,0,0,90);y.addColorStop(0,"#000"),y.addColorStop(.25,"#300"),y.addColorStop(.6,"#c02010"),y.addColorStop(1,"#ff8040"),d.fillStyle=y,d.beginPath(),d.arc(0,0,90,0,7),d.fill(),d.fillStyle="#000",d.beginPath(),d.ellipse(0,0,14,70,0,0,7),d.fill(),d.strokeStyle="#2a0808",d.lineWidth=14,d.beginPath(),d.ellipse(0,0,250,100,0,0,7),d.stroke(),Ar(d,0,0,"rgba(180,20,20,.5)",0,1)}),c=new tt(new Qt(3.4,1.7),new Gt({map:l,transparent:!0,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.y=.01,c.renderOrder=2,t.add(c);const h=new en({color:3806744,roughness:.7}),f=new tt(new Un(1,24,12,0,6.283,0,1.2),h),u=f.clone();for(const[d,S]of[[f,1],[u,-1]])d.scale.set(1.8,.25,.5),d.position.set(0,-.05,S*.75),t.add(d);n.push(d=>{const S=.62+.12*Math.sin(d*.5);f.position.z=S+.1,u.position.z=-S-.1});for(const d of s){const S=new tt(new Pi(.55,.66,7),new Gt({color:16726560,transparent:!0,opacity:.5,blending:kt,depthWrite:!1}));S.rotation.x=-Math.PI/2,S.scale.set(1,1.35,1),S.position.set(d.x,.012,d.z),t.add(S),n.push(M=>S.material.opacity=.3+.3*Math.max(0,Math.sin(M*1.6))**2)}const p=new en({color:16734752,emissive:16726544,emissiveIntensity:1.2,roughness:.3,metalness:.2});for(let d=0;d<10;d++){const S=d/10*6.283,M=new tt(new Oo(.18),p);t.add(M),n.push(y=>{const I=S+y*.15;M.position.set(Math.cos(I)*6.4,1.2+Math.sin(y*1.3+d)*.25,Math.sin(I)*4.6),M.rotation.y=y*1.5+d})}const g=new rr(16728096,3,8);g.position.set(0,1.5,0),t.add(g);const x=El(t,140,14,16728096),m=Tl(t,6295576,.3,.3);n.push((d,S)=>{x(S),m(d)})}return(r,a)=>n.forEach(o=>o(r,a))}function Hs(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Re;let c=0;for(let h=0;h<i.length;++h){const f=i[h];let u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p])}if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0;const f=[];for(let u=0;u<i.length;++u){const p=i[u].index;for(let g=0;g<p.count;++g)f.push(p.getX(g)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(const h in r){const f=Jf(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(const h in a){const f=a[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){const p=[];for(let x=0;x<a[h].length;++x)p.push(a[h][x][u]);const g=Jf(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Jf(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new qe(a,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const f=l/e;for(let u=0,p=h.count;u<p;u++)for(let g=0;g<e;g++){const x=h.getComponent(u,g);o.setComponent(u+f,g,x)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}let Tc=11;const ye=()=>(Tc=Tc*16807%2147483647)/2147483647,se=(i,t)=>i+(t-i)*ye(),si=(i,t,e,n=!0)=>{const s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);const r=new on(s);return n&&(r.colorSpace=Ie),r.anisotropy=4,r},Ac="#d8ccb0";function us(i,t,e,n,s,r,a){for(let o=0;o<n;o++)i.fillStyle=s(),i.globalAlpha=ye()*r,i.beginPath(),i.arc(ye()*t,ye()*e,1+ye()*a,0,7),i.fill();i.globalAlpha=1}function _o(i,t,e,n,s,r,a){i.strokeStyle=s,i.shadowColor=a||"transparent",i.shadowBlur=a?8:0;for(let o=0;o<n;o++){let l=ye()*t,c=ye()*e,h=ye()*6.3;i.lineWidth=r*(.5+ye()),i.beginPath(),i.moveTo(l,c);for(let f=0;f<14;f++)h+=(ye()-.5)*1.1,l+=Math.cos(h)*se(8,22),c+=Math.sin(h)*se(8,22),i.lineTo(l,c);i.stroke()}i.shadowBlur=0}const $1=()=>{const i=si(1024,1024,(t,e,n)=>{t.fillStyle="#15100e",t.fillRect(0,0,e,n),us(t,e,n,5e3,()=>`rgb(${40+ye()*40},${30+ye()*25},${26+ye()*20})`,.35,9),us(t,e,n,900,()=>"#050303",.6,14),us(t,e,n,160,()=>Ac,.5,2.5),_o(t,e,n,22,"#050202",3),_o(t,e,n,9,"rgba(255,60,30,.55)",1.6,"#f33")});return i.wrapS=i.wrapT=Ci,i.repeat.set(.12,.12),i},Kf=(i=1)=>{const t=si(256,256,(e,n,s)=>{e.fillStyle=`rgb(${52*i},${48*i},${50*i})`,e.fillRect(0,0,n,s),us(e,n,s,1800,()=>`rgb(${70*i+ye()*40},${66*i+ye()*36},${68*i+ye()*36})`,.3,4),us(e,n,s,140,()=>"#26402c",.35,6),_o(e,n,s,7,"#0a090c",1.6)});return t.wrapS=t.wrapT=Ci,t},Za=(i,t="rgba(0,0,0,0)")=>si(128,128,e=>{const n=e.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,i),n.addColorStop(1,t),e.fillStyle=n,e.fillRect(0,0,128,128)}),j1=()=>si(256,330,(i,t,e)=>{i.fillStyle="#222126",i.fillRect(0,0,t,e),us(i,t,e,1500,()=>`rgb(${60+ye()*40},${56+ye()*36},${62+ye()*36})`,.25,3),_o(i,t,e,4,"#07060a",1.5),i.strokeStyle="rgba(216,204,176,.75)",i.lineWidth=4,i.strokeRect(12,12,t-24,e-24),i.lineWidth=2,i.strokeRect(22,22,t-44,e-44);for(const[n,s,r,a]of[[22,22,1,1],[t-22,22,-1,1],[22,e-22,1,-1],[t-22,e-22,-1,-1]])i.beginPath(),i.moveTo(n,s+a*46),i.quadraticCurveTo(n,s,n+r*46,s),i.stroke(),i.beginPath(),i.arc(n+r*20,s+a*20,6,0,7),i.stroke();i.save(),i.translate(t/2,e/2),i.strokeStyle="rgba(176,24,40,.8)",i.shadowColor="#f33",i.shadowBlur=8,i.lineWidth=4,i.beginPath(),i.moveTo(-62,0),i.quadraticCurveTo(0,-48,62,0),i.quadraticCurveTo(0,48,-62,0),i.stroke(),i.beginPath(),i.arc(0,0,20,0,7),i.stroke(),i.fillStyle="#b01828",i.beginPath(),i.arc(0,0,8,0,7),i.fill(),i.lineWidth=2,i.beginPath();for(let n=0;n<12;n+=.2)i.lineTo(Math.cos(n)*(60+n*2.2),Math.sin(n)*(60+n*2.2)*0+0);i.stroke(),i.restore(),i.fillStyle="rgba(216,204,176,.6)",i.font="20px serif",i.textAlign="center";for(let n=0;n<7;n++)i.fillText("ᚠᚢᚦᚨᚱᚲᚷ"[n],34+n*((t-68)/6),e-38),i.fillText("ᛉᛊᛏᛒᛖᛗᛇ"[n],34+n*((t-68)/6),50)}),Qf=()=>si(512,512,(i,t,e)=>{i.fillStyle="#17090c",i.fillRect(0,0,t,e),us(i,t,e,2500,()=>`rgb(${60+ye()*40},${28+ye()*20},${30+ye()*20})`,.25,4),i.save(),i.translate(256,256),i.strokeStyle=Ac,i.lineWidth=6;for(const s of[236,212,160])i.beginPath(),i.arc(0,0,s,0,7),i.stroke(),i.lineWidth=3;i.font="bold 22px serif",i.fillStyle=Ac,i.textAlign="center";for(let s=0;s<28;s++)i.save(),i.rotate(s/28*6.283),i.fillText("ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗ◬☾⊙⌬"[s%24],0,-186),i.restore();i.fillStyle="#220608",i.beginPath(),i.moveTo(-150,0),i.quadraticCurveTo(0,-150,150,0),i.quadraticCurveTo(0,150,-150,0),i.fill(),i.lineWidth=8,i.strokeStyle="#c8bca0",i.stroke();const n=i.createRadialGradient(0,0,10,0,0,92);n.addColorStop(0,"#ff9a60"),n.addColorStop(.45,"#e02a1c"),n.addColorStop(1,"#5a0510"),i.fillStyle=n,i.beginPath(),i.arc(0,0,92,0,7),i.fill(),i.strokeStyle="#ff6a40",i.lineWidth=2;for(let s=0;s<36;s++){const r=s/36*6.283;i.beginPath(),i.moveTo(Math.cos(r)*30,Math.sin(r)*30),i.lineTo(Math.cos(r)*90,Math.sin(r)*90),i.stroke()}i.restore()}),Z1=()=>si(128,256,i=>{i.fillStyle="#000",i.beginPath(),i.moveTo(64,6),i.quadraticCurveTo(112,128,64,250),i.quadraticCurveTo(16,128,64,6),i.fill()}),mi=i=>new en(Object.assign({roughness:.9,metalness:.05},i)),J1=(i,t=.03)=>(i.rotation.y+=(ye()-.5)*t*2,i.position.y+=(ye()-.5)*.02,i);function K1({scene:i,camera:t,COLS:e,ROW:n,padTex:s,CARD_W:r,CARD_H:a}){const o=[],l=new wi;i.add(l);const c=O=>(l.add(O),O);i.background=new Lt(459786),i.fog=new ra(656648,.034),i.traverse(O=>{O.isHemisphereLight&&(O.color.set(6056594),O.groundColor.set(2363919),O.intensity=1.05),O.isDirectionalLight&&(O.color.set(11056344),O.intensity=.95)});const h=mi({map:Kf(),color:13157580}),f=mi({map:Kf(.7),color:11578036}),u=mi({color:1709592,roughness:.55,metalness:.85}),p=mi({color:13615780,roughness:.8}),g=new Zr;g.moveTo(-20,-15),g.lineTo(20,-15),g.lineTo(20,14),g.lineTo(-20,14),g.closePath();const x=.52,m=.72,d=[];for(const O of["me","opp"])e.forEach(N=>{const B=n[O].tana;d.push({x:N,z:B,side:O});const X=new xo;X.moveTo(N-x,-(B-m)),X.lineTo(N+x,-(B-m)),X.lineTo(N+x,-(B+m)),X.lineTo(N-x,-(B+m)),X.closePath(),g.holes.push(X)});const S=$1(),M=c(new tt(new rh(g),mi({map:S,roughness:1})));M.rotation.x=-Math.PI/2,M.position.y=-.002;const y=mi({color:1904396,side:yn,roughness:1}),I=Za("rgba(255,255,255,.55)"),A=si(128,160,(O,N,B)=>{const X=O.createRadialGradient(64,90,4,64,90,80);X.addColorStop(0,"rgba(255,200,120,.9)"),X.addColorStop(.25,"rgba(255,70,25,.6)"),X.addColorStop(.7,"rgba(110,10,8,.12)"),X.addColorStop(1,"rgba(0,0,0,0)"),O.fillStyle=X,O.fillRect(0,0,N,B)});d.forEach((O,N)=>{const B=O.side==="me"?16742960:13641808;c(new tt(new We(x*2,.55,m*2),y)).position.set(O.x,-.275,O.z);const ot=c(new tt(new Qt(x*2,m*2),new Gt({map:A,color:B,transparent:!0,blending:kt,depthWrite:!1})));ot.rotation.x=-Math.PI/2,ot.position.set(O.x,-.5,O.z);const lt=c(new tt(new Qt(1.7,2.2),new Gt({map:I,color:B,transparent:!0,opacity:.15,blending:kt,depthWrite:!1})));lt.rotation.x=-Math.PI/2,lt.position.set(O.x,.006,O.z);const Et=.11,It=.15;for(const[ne,F,Mt,J]of[[-x-Et/2,0,Et,m*2+Et*2],[x+Et/2,0,Et,m*2+Et*2],[0,-m-Et/2,x*2,Et],[0,m+Et/2,x*2,Et]]){const nt=J1(c(new tt(new We(Mt,It,J),h)),.035);nt.position.x+=O.x+ne,nt.position.y+=It/2-.01,nt.position.z+=O.z+F}o.push(ne=>{const F=.75+.25*Math.sin(ne*2.1+N*1.7)+.08*Math.sin(ne*9+N);ot.material.opacity=F*.38,lt.material.opacity=.035+.02*F})});const R=j1();for(const O of["me","opp"])e.forEach((N,B)=>{const X=n[O].occ,ot=c(new tt(new Qt(.96,1.26),new en({map:R,roughness:.8,emissive:2098184,emissiveMap:R,emissiveIntensity:.5})));ot.rotation.x=-Math.PI/2,ot.position.set(N,.004,X),O==="opp"&&(ot.rotation.z=Math.PI);for(const[lt,Et,It,ne]of[[-.455,0,.05,1.26],[.455,0,.05,1.26],[0,-.605,.96,.05],[0,.605,.96,.05]])c(new tt(new We(It,.04,ne),f)).position.set(N+lt,.02,X+Et)});const L=[[4.3,n.me.tana,"MAZZO"],[4.3,n.me.occ,"OSSARIO"],[-4.3,n.me.tana,"TERRENO"],[-4.3,n.me.occ,"ABISSALE"],[-4.3,n.opp.tana,"MAZZO"],[-4.3,n.opp.occ,"OSSARIO"],[4.3,n.opp.tana,"TERRENO"],[4.3,n.opp.occ,"ABISSALE"]],E=(()=>{const O=new Un(.1,8,6);O.scale(1,.95,1.05);const N=new We(.11,.05,.09);return N.translate(0,-.1,.04),Hs([O,N])})();for(const[O,N,B]of L){const X=c(new tt(new sn(.62,.68,.07,8),f));X.position.set(O,.03,N),X.rotation.y=.39;const ot=c(new tt(new Qt(.8,1),new Gt({map:s(B),transparent:!0,opacity:.95,depthWrite:!1})));if(ot.rotation.x=-Math.PI/2,ot.position.set(O,.072,N),N<0&&(ot.rotation.z=Math.PI),B==="OSSARIO")for(let lt=0;lt<7;lt++){const Et=lt/7*6.283,It=c(new tt(E,p));It.position.set(O+Math.cos(Et)*.66,.1,N+Math.sin(Et)*.66),It.rotation.y=-Et+1.5}}const w=si(512,512,O=>{O.translate(256,256),O.strokeStyle="#fff",O.shadowColor="#fff",O.shadowBlur=8,O.lineWidth=5,O.beginPath(),O.arc(0,0,240,0,7),O.stroke(),O.lineWidth=2.5,O.beginPath(),O.arc(0,0,214,0,7),O.stroke(),O.font="bold 28px serif",O.fillStyle="#fff",O.textAlign="center";for(let N=0;N<24;N++)O.save(),O.rotate(N/24*6.283),O.fillText("ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗ◬☾⊙⌬"[N],0,-222),O.restore();O.lineWidth=4,O.beginPath(),O.moveTo(-170,0),O.quadraticCurveTo(0,-110,170,0),O.quadraticCurveTo(0,110,-170,0),O.stroke(),O.beginPath(),O.arc(0,0,44,0,7),O.stroke(),O.fillStyle="#fff",O.beginPath(),O.ellipse(0,0,10,36,0,0,7),O.fill()}),D=c(new tt(new Qt(3.4,3.4),new Gt({map:w,color:16722480,transparent:!0,opacity:.5,blending:kt,depthWrite:!1})));D.rotation.x=-Math.PI/2,D.position.y=.01,D.scale.y=1,o.push((O,N,B)=>{D.rotation.z+=N*(.12+B*3),D.material.opacity=.32+.14*Math.sin(O*1.8)+B*.5,D.scale.setScalar(1+B*.35)});const H=c(new wi);H.position.set(0,0,-7.2),H.scale.setScalar(.74);for(let O=0;O<3;O++){const N=new tt(new We(6.6-O*.5,.22,1.6-O*.35),f);N.position.set(0,.11+O*.22,1.9-O*.1+O*.1),H.add(N)}const W=new tt(new We(5.6,3.3,3),h);W.position.y=.66+1.65,H.add(W);const $=new Zr;$.moveTo(-3.1,0),$.lineTo(0,1.9),$.lineTo(3.1,0),$.closePath();const st=new tt(new Do($,{depth:3.4,bevelEnabled:!1}),mi({color:1710112,roughness:.7,metalness:.2}));st.position.set(0,3.96,-1.7),H.add(st);for(const O of[-2.7,-1.35,1.35,2.7]){const N=new tt(new sn(.2,.26,3.2,10),f);N.position.set(O,2.26,1.7),H.add(N);const B=new tt(new We(.6,.18,.6),f);B.position.set(O,3.9,1.7),H.add(B)}for(const O of[-3,3]){const N=new tt(new An(.2,1.1,6),u);N.position.set(O,4.3,1),H.add(N)}const Z=new en({map:Qf(),emissive:16722464,emissiveMap:Qf(),emissiveIntensity:1.1,roughness:.5}),ft=new tt(new fs(1.2,48),Z);ft.position.set(0,2.55,1.53),H.add(ft);const K=new tt(new Qt(.5,1),new Gt({map:Z1(),transparent:!0}));K.position.set(0,2.55,1.56),H.add(K);const St=new tt(new Qt(1.2,1),new Gt({color:328196}));St.position.set(0,1.16,1.52),H.add(St);const Ct=new tt(new Qt(1.5,1.2),new Gt({map:Za("rgba(255,50,30,.8)"),transparent:!0,blending:kt,depthWrite:!1}));Ct.position.set(0,.9,1.6),H.add(Ct);const Ut=new Mc(new po({map:Za("rgba(255,40,30,.9)"),transparent:!0,blending:kt,depthWrite:!1,fog:!1}));Ut.scale.set(7,7,1),Ut.position.set(0,2.55,1.9),H.add(Ut);const Jt=new rr(16722466,14,16,1.7);Jt.position.set(0,3.2,-5.2),i.add(Jt),o.push((O,N,B)=>{const X=1+.18*Math.sin(O*1.7)+B*1.2;Z.emissiveIntensity=.85*X,Ut.material.opacity=.55+.2*Math.sin(O*1.7)+B*.4,Jt.intensity=10*X,K.scale.set(1+B*1.6+.08*Math.sin(O*1.3),1+B*.2,1),Ct.material.opacity=.6+.3*Math.sin(O*3.1)});const ue=(O,N,B,X)=>{const ot=Math.hypot(B-O,X-N),lt=Math.floor(ot/.3),Et=Math.atan2(X-N,B-O),It=new ki(new sn(.025,.03,1.15,5),u,lt),ne=new ki(new An(.055,.2,4),u,lt),F=new le,Mt=new Tn,J=new _n;for(let nt=0;nt<lt;nt++){const bt=(nt+.5)/lt,Tt=O+(B-O)*bt,te=N+(X-N)*bt,Le=ye()<.18?se(-.35,.35):se(-.04,.04),He=ye()<.1?.55:1;J.set(0,-Et,Le),Mt.setFromEuler(J),F.compose(new P(Tt,.5*He,te),Mt,new P(1,He,1)),It.setMatrixAt(nt,F),F.compose(new P(Tt+Math.sin(Le)*-.57*He,1.1*He,te),Mt,new P(1,1,1)),ne.setMatrixAt(nt,F)}c(It),c(ne);for(const nt of[.25,.8]){const bt=c(new tt(new We(ot,.04,.04),u));bt.position.set((O+B)/2,nt,(N+X)/2),bt.rotation.y=-Et}};ue(-7.2,-6.2,-1.4,-6.2),ue(1.4,-6.2,7.2,-6.2),ue(-7.2,-6.2,-7.2,5.4),ue(7.2,-6.2,7.2,5.4);for(const O of[-7.2,7.2,-1.4,1.4]){c(new tt(new We(.28,1.9,.28),f)).position.set(O,.95,-6.2);const B=c(new tt(new An(.2,.4,4),f));B.position.set(O,2.1,-6.2),B.rotation.y=.78}const it=O=>{if(O===0){const B=new We(.7,.9,.16);B.translate(0,.45,0);const X=new sn(.35,.35,.16,12,1,!1,0,Math.PI);return X.rotateX(Math.PI/2),X.rotateZ(0),X.translate(0,.9,0),Hs([B,X.index?X.toNonIndexed():X].map(ot=>ot.index?ot.toNonIndexed():ot))}if(O===1){const B=new We(.2,1.1,.16);B.translate(0,.55,0);const X=new We(.7,.2,.16);return X.translate(0,.8,0),Hs([B,X])}const N=new An(.28,1.6,4);return N.translate(0,.8,0),N.rotateY(.78),N},gt=[];for(let O=0;O<34;O++){let N,B;do N=se(-7,7),B=se(-6,5.6);while(Math.abs(N)<5.1&&B>-5.4&&B<5.3);B>3.8&&Math.abs(N)<6.5||gt.push([N,B])}const Ft=[0,0,1,2],xt=[[],[],[]];gt.forEach((O,N)=>xt[Ft[N%4]].push(O)),xt.forEach((O,N)=>{if(!O.length)return;const B=new ki(it(N),f,O.length),X=new le,ot=new Tn,lt=new _n;O.forEach(([Et,It],ne)=>{const F=se(.8,1.5);lt.set(se(-.18,.18),se(-.5,.5),se(-.3,.3)),ot.setFromEuler(lt),X.compose(new P(Et,-.05,It),ot,new P(F,F*se(.8,1.2),F)),B.setMatrixAt(ne,X),B.setColorAt(ne,new Lt().setScalar(se(.55,1)))}),c(B)});const qt=O=>{Tc=O;const N=[],B=(X,ot,lt,Et,It)=>{const ne=new sn(Et*.65,Et,lt,5);ne.translate(0,lt/2,0);const F=new le,Mt=new Tn().setFromUnitVectors(new P(0,1,0),ot);if(F.compose(X,Mt,new P(1,1,1)),ne.applyMatrix4(F),N.push(ne),It<=0)return;const J=X.clone().addScaledVector(ot,lt),nt=It>2?2:2+Math.floor(ye()*2);for(let bt=0;bt<nt;bt++){const Tt=ot.clone().add(new P(se(-.8,.8),se(-.1,.55),se(-.8,.8))).normalize();B(J,Tt,lt*se(.62,.8),Et*.66,It-1)}};return B(new P(0,0,0),new P(se(-.1,.1),1,se(-.1,.1)),1.5,.17,4),Hs(N)},Kt=mi({color:1182988,roughness:1});[[-7.8,-5,11],[7.9,-4.6,22],[-8.4,1.5,33],[8.5,2,44],[-6.8,5.6,55],[-3.4,-9.5,66],[4.5,-9.8,77],[7.4,5.8,88]].forEach(([O,N,B])=>{const X=c(new tt(qt(B),Kt));X.position.set(O,-.1,N),X.rotation.y=se(0,6),X.scale.setScalar(se(1.2,1.6))});const Zt=(()=>{const O=new ih(.03,.3,3,6);O.rotateZ(Math.PI/2);const N=new Un(.05,6,5);N.translate(.17,0,.02);const B=N.clone();return B.translate(-.34,0,0),Hs([O,N,B].map(X=>X.index?X.toNonIndexed():X))})(),ce=[];for(let O=0;O<70;O++){const N=se(-7,7),B=se(-6,5.4);Math.abs(N)<4.9&&Math.abs(B)<4.6&&!(Math.abs(B)<.55&&ye()<.5)||ce.push([N,B])}{const O=new ki(Zt,p,ce.length),N=new le,B=new Tn,X=new _n;ce.forEach(([ot,lt],Et)=>{X.set(se(-.2,.2),se(0,6.3),se(-.15,.15)),B.setFromEuler(X),N.compose(new P(ot,.03,lt),B,new P(1,1,1).multiplyScalar(se(.8,1.5))),O.setMatrixAt(Et,N)}),c(O)}{const N=new ki(E,p,16),B=new le,X=new Tn,ot=new _n;for(let lt=0;lt<16;lt++){let Et,It;do Et=se(-7,7),It=se(-6,5.2);while(Math.abs(Et)<4.9&&Math.abs(It)<4.6);ot.set(se(-.3,.3),se(0,6.3),se(-.3,.3)),X.setFromEuler(ot),B.compose(new P(Et,.07,It),X,new P(1,1,1).multiplyScalar(se(.9,1.4))),N.setMatrixAt(lt,B)}c(N)}for(const[O,N,B]of[[-5.9,-3,.4],[5.8,3.4,2.2],[-5.6,4,1.1],[6.1,-2.6,3.4]])for(let X=0;X<5;X++){const ot=c(new tt(new aa(.42-X*.03,.028,5,12,2.6),p));ot.position.set(O+Math.cos(B)*X*.12,.02,N+Math.sin(B)*X*.12),ot.rotation.set(Math.PI/2-.5,0,B)}const rt=new po({map:Za("rgba(255,210,120,1)","rgba(255,100,20,0)"),transparent:!0,blending:kt,depthWrite:!1}),ut=[];[[-4.9,-2.2],[-4.9,2.4],[4.9,-2.2],[4.9,2.4],[-3.7,-.1],[3.7,.1],[-5.7,.4],[5.6,-.4],[-2.2,-4.7],[2.3,-4.7],[-2.2,4.8],[2.2,4.8],[-6.3,-4.5],[6.2,-4.3],[0,-5.6]].forEach(([O,N],B)=>{const X=se(.18,.42);c(new tt(new sn(.045,.055,X,7),p)).position.set(O,X/2,N),c(new tt(new sn(.09,.11,.05,7),p)).position.set(O,.025,N);const Et=c(new Mc(rt.clone()));Et.position.set(O,X+.1,N),Et.scale.set(.32,.4,1),ut.push([Et,B]);const It=c(new tt(new Qt(1.1,1.1),new Gt({map:I,color:16748592,transparent:!0,opacity:.25,blending:kt,depthWrite:!1})));It.rotation.x=-Math.PI/2,It.position.set(O,.008,N),ut[ut.length-1].push(It)}),o.push(O=>ut.forEach(([N,B,X])=>{const ot=1+.22*Math.sin(O*11+B*2.3)+.12*Math.sin(O*23+B);N.scale.set(.3*ot,.4*ot,1),N.position.x+=Math.sin(O*7+B)*6e-4,X.material.opacity=.18+.1*ot}));const zt=new rr(16747072,2.2,7,1.8);zt.position.set(-4.6,1,0),i.add(zt);const ct=zt.clone();ct.position.set(4.6,1,0),i.add(ct),o.push(O=>{zt.intensity=1.8+.5*Math.sin(O*9),ct.intensity=1.8+.5*Math.sin(O*8+2)});const Dt=(()=>{const O=new Un(.17,8,6);O.scale(1,.75,1.7);const N=new Un(.09,6,5);N.translate(0,.1,.24);const B=new An(.035,.14,4);B.rotateX(Math.PI/2),B.translate(0,.09,.38);const X=new We(.12,.02,.26);return X.translate(0,0,-.38),Hs([O,N,B,X].map(ot=>ot.index?ot.toNonIndexed():ot))})(),yt=mi({color:526090,roughness:.35,metalness:.3}),$t=[[-7.2,2.1,-3.2,1.2],[7.2,1.2,1.4,-1.7],[-1.4,2.25,-6.2,.2],[-7.8,3.6,-5,2.4]].map(([O,N,B,X])=>{const ot=c(new tt(Dt,yt));return ot.position.set(O,N>1.5?N-.15:N,B),ot.rotation.y=X,ot.userData.a=X,ot});o.push(O=>$t.forEach((N,B)=>{N.rotation.y=N.userData.a+Math.sin(O*.6+B*2)*.5*(Math.sin(O*.3+B)>.6?1:.1),N.position.y+=Math.sin(O*5+B)*3e-4}));const Rt=si(256,256,(O,N,B)=>{for(let X=0;X<46;X++){const ot=ye()*N,lt=ye()*B,Et=30+ye()*70,It=O.createRadialGradient(ot,lt,0,ot,lt,Et);It.addColorStop(0,"rgba(255,255,255,.3)"),It.addColorStop(1,"rgba(255,255,255,0)"),O.fillStyle=It,O.fillRect(0,0,N,B)}},!1);Rt.wrapS=Rt.wrapT=Ci;for(const[O,N,B,X]of[[.16,.2,3811888,1],[.7,.08,3158086,-.7],[1.5,.05,2434362,.5]]){const ot=Rt.clone();ot.needsUpdate=!0,ot.wrapS=ot.wrapT=Ci,ot.repeat.set(3,2.4);const lt=c(new tt(new Qt(34,26),new Gt({map:ot,color:B,transparent:!0,opacity:N,depthWrite:!1,fog:!1})));lt.rotation.x=-Math.PI/2,lt.position.set(0,O,-2),lt.renderOrder=8,o.push(Et=>ot.offset.set(Et*.006*X,Et*.004*X))}const C=si(64,64,(O,N)=>{const B=O.createRadialGradient(32,32,0,32,32,30);B.addColorStop(0,"rgba(255,255,255,1)"),B.addColorStop(.3,"rgba(255,255,255,.55)"),B.addColorStop(1,"rgba(255,255,255,0)"),O.fillStyle=B,O.fillRect(0,0,N,N)},!1),b=130,V=new Float32Array(b*3),et=new Re;for(let O=0;O<b;O++){const N=d[O%10];V[O*3]=N.x+se(-.45,.45),V[O*3+1]=se(0,2.6),V[O*3+2]=N.z+se(-.6,.6)}et.setAttribute("position",new qe(V,3)),c(new $r(et,new Yr({map:C,color:16746552,size:.13,transparent:!0,opacity:.85,blending:kt,depthWrite:!1}))),o.push((O,N)=>{for(let B=0;B<b;B++)if(V[B*3+1]+=N*(.3+B%5*.1),V[B*3]+=Math.sin(O*1.5+B)*N*.06,V[B*3+1]>2.8){const X=d[B%10];V[B*3]=X.x+se(-.45,.45),V[B*3+1]=0,V[B*3+2]=X.z+se(-.6,.6)}et.attributes.position.needsUpdate=!0});const at=40,Q=new Float32Array(at*3),Nt=new Re;for(let O=0;O<at;O++)Q[O*3]=se(-8,8),Q[O*3+1]=se(.3,3),Q[O*3+2]=se(-8,6);Nt.setAttribute("position",new qe(Q,3)),c(new $r(Nt,new Yr({map:C,color:9427176,size:.1,transparent:!0,opacity:.55,blending:kt,depthWrite:!1}))),o.push(O=>{for(let N=0;N<at;N++)Q[N*3]+=Math.sin(O*.4+N)*.002,Q[N*3+1]+=Math.cos(O*.5+N*1.3)*.0015;Nt.attributes.position.needsUpdate=!0});const wt={t:0};return l.children.slice().forEach(O=>O.userData.y0=O.position.y),o.push((O,N)=>{if(wt.t>=3)return;wt.t+=N;const B=Math.min(1,wt.t/2.6);l.children.forEach((X,ot)=>{if(!X.userData||X.userData.y0==null||X.isInstancedMesh)return;const lt=Math.max(0,Math.min(1,B*1.6-(X.position.z+10)/28));X.userData.y0>.2&&(X.position.y=X.userData.y0-(1-lt)*3.2)})}),(O,N,B=0)=>o.forEach(X=>X(O,N,B))}const ve={TERRA:14260808,ACQUA:4172031,BUIO:10178047,LUCE:16770720,FUOCO:16734750,BESTIA:7328330,ELETTRO:16056154,VENTO:10481880,VUOTO:12103880},Ws={keywords:[{k:["brina","gelo","ghiaccio","glaciale","congel","brinalupo","sarcofago di brina","veskara","sentinella di brina","veggente di brina"],variant:"frost",label:"Schegge di Brina",fx:"frost_shards",color:7396607},{k:["fiamma","fuoco","brace","fornace","zolfo","cinderak","favillo","caldera","cinerion","ignismor","pira","vulkragor","crogiolo","ignis","ignea"],variant:"fire",label:"Vampata Infernale",fx:"flames",color:16734750},{k:["fulmine","tuono","lampo","kerzath","elettro","vaelstrom","tempesta","folgore","scintilla","parafulmine"],variant:"storm",label:"Folgore Spezzata",fx:"lightning",color:8448255},{k:["spore","veleno","muffa","palude","rovi","radice","radici","corteccia","felci","giungla","spine","acido"],variant:"spores",label:"Nube Tossica",fx:"toxic_cloud",color:7923768},{k:["acciaio","ferro","fabbro","lama","spada","boia","ariete","cavaliere","corsaro"],variant:"steel",label:"Fendente d'Acciaio",fx:"steel_slash",color:14214384},{k:["ossa","osso","catacombe","tomba","tombe","sepolcro","ossario","sfinge","suonatore"],variant:"bone",label:"Sisma d'Ossa",fx:"bone_quake",color:14865588},{k:["alba","raggio","solvyr","velsyr","velsyra","velsyrion","aurakar","nitidra","solythra","serafino","aureola","aegis","lanterna","cherubino","benedizione"],variant:"dawn",label:"Lance dell'Alba",fx:"light_rays",color:16770712},{k:["eclisse","eclissi","ombra","ombre","umbrask","lacrimora","lacrimo","ostrakhel","nyxara","velkharis","incubi","incubo","spettrale","scriba","mietitore","nebbia","abissale","dannati","manticora","divoratore"],variant:"eclipse",label:"Corona d'Eclisse",fx:"shadow_tendrils",color:10178047},{k:["marea","leviatano","thalassor","abyssarc","annegato","nostromo","bruma","maroso"],variant:"tide",label:"Maroso Abissale",fx:"tidal_wave",color:4172031},{k:["vento","brezzolo","brezza","aria","aliante","spirale","khorseth","sylphera","aruspice","campana","piume","corvo","myrveil"],variant:"gale",label:"Turbine Tagliente",fx:"whirlwind",color:10481880},{k:["vuoto","spoglia","oblio"],variant:"void",label:"Frattura del Vuoto",fx:"void_strike",color:12099839}],types:{TERRA:{fx:"rock_eruption",label:"Eruzione di Roccia"},ACQUA:{fx:"tidal_wave",label:"Maroso Abissale"},BUIO:{fx:"shadow_tendrils",label:"Tentacoli d'Ombra"},LUCE:{fx:"light_rays",label:"Raggi Sacri"},FUOCO:{fx:"flames",label:"Lingua di Fiamma"},BESTIA:{fx:"feral_claws",label:"Artigli Ferini"},ELETTRO:{fx:"lightning",label:"Fulmine Spezzato"},VENTO:{fx:"whirlwind",label:"Turbine"},VUOTO:{fx:"void_strike",label:"Colpo Vuoto"}},categories:{MAGO:{fx:"arcane_bolt",label:"Dardo Arcano"},default:{fx:"strike",label:"Assalto"}},formulaShapes:{Dardo:"dardo",Onda:"onda",Velo:"velo"}};function Ti(i){const t=/Formula\s*·\s*(Dardo|Onda|Velo)/.exec(i.effetto||"");return t?t[1]:"Dardo"}function Cl(i){if(!i)return null;const t=i.toLowerCase();for(const e of Ws.keywords)for(const n of e.k){const s=n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");if(new RegExp("(^|[^a-zàèéìòù])"+s+(n.length<=5?"($|[^a-zàèéìòù])":""),"i").test(t))return e}return null}function nd(i,t,e){if(t){const o=Ti(t),l=t.tipo&&t.tipo[0]||"LUCE",c=Cl(t.nome);return{fx:Ws.formulaShapes[o],shape:o,variant:c?c.variant:null,type:l,color:ve[l]||16770720,label:t.nome.toUpperCase()+" · "+o.toUpperCase()+" "+l,source:"Formula"}}if(e){const o=e.tipo&&e.tipo[0]||i.tipo&&i.tipo[0]||"LUCE",l=Cl(e.nome),c=Ws.types[o];return{fx:l?l.fx:c?c.fx:"arcane_bolt",variant:l?l.variant:null,type:o,color:l&&l.color||ve[o]||16770720,label:e.nome.toUpperCase()+" · "+o,source:"Equipaggiamento"}}const n=i.tipo&&i.tipo[0]||"VUOTO",s=Cl(i.nome);if(s)return n==="FUOCO"&&s.fx!=="flames"?{fx:"flames",variant:"fire",type:n,color:ve.FUOCO,label:"VAMPATA INFERNALE · FUOCO",source:"tipo"}:{fx:s.fx,variant:s.variant,type:n,color:s.color||ve[n]||16777215,label:s.label.toUpperCase()+" · "+n,source:"parola chiave"};const r=Ws.types[n];if(r)return{fx:r.fx,type:n,color:ve[n]||16777215,label:r.label.toUpperCase()+" · "+n,source:"tipo"};const a=Ws.categories[i.categoria]||Ws.categories.default;return{fx:a.fx,type:n,color:ve[n]||16777215,label:a.label.toUpperCase(),source:"categoria"}}function gi(i,t,e){const n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);const s=new on(n);return s.colorSpace=Ie,s}const we={};function Q1(){we.glowDot||(we.glowDot=gi(128,128,(i,t)=>{const e=i.createRadialGradient(64,64,0,64,64,62);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,255,255,0.88)"),e.addColorStop(.45,"rgba(255,255,255,0.34)"),e.addColorStop(.78,"rgba(255,255,255,0.06)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,t,t)}),we.glow=we.glowDot,we.emberStreak=gi(128,128,(i,t)=>{i.save(),i.translate(64,64),i.rotate(-Math.PI/5),i.scale(.32,1);const e=i.createRadialGradient(0,0,0,0,0,60);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.22,"rgba(255,255,255,0.9)"),e.addColorStop(.55,"rgba(255,255,255,0.32)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.beginPath(),i.arc(0,0,60,0,Math.PI*2),i.fill(),i.restore()}),we.smokePuff=gi(128,128,(i,t)=>{const e=[[64,64,46,.36],[46,56,34,.28],[82,58,32,.26],[58,80,32,.25],[74,44,28,.24],[48,74,26,.22],[78,76,26,.2],[64,46,24,.22]];for(const[n,s,r,a]of e){const o=i.createRadialGradient(n,s,2,n,s,r);o.addColorStop(0,`rgba(255,255,255,${a})`),o.addColorStop(.55,`rgba(255,255,255,${a*.45})`),o.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=o,i.beginPath(),i.arc(n,s,r,0,Math.PI*2),i.fill()}}),we.snowCrystal=gi(128,128,(i,t)=>{const e=i.createRadialGradient(64,64,0,64,64,58);e.addColorStop(0,"rgba(255,255,255,0.85)"),e.addColorStop(.35,"rgba(220,248,255,0.28)"),e.addColorStop(1,"rgba(200,240,255,0)"),i.fillStyle=e,i.fillRect(0,0,t,t),i.save(),i.translate(64,64),i.strokeStyle="rgba(255,255,255,0.95)",i.lineCap="round";for(let n=0;n<6;n++)i.rotate(Math.PI/3),i.lineWidth=3.2,i.beginPath(),i.moveTo(0,0),i.lineTo(0,-46),i.stroke(),i.lineWidth=2,i.beginPath(),i.moveTo(0,-24),i.lineTo(-10,-34),i.moveTo(0,-24),i.lineTo(10,-34),i.stroke(),i.beginPath(),i.moveTo(0,-36),i.lineTo(-7,-43),i.moveTo(0,-36),i.lineTo(7,-43),i.stroke();i.restore()}),we.sparkStar=gi(128,128,(i,t)=>{const e=i.createRadialGradient(64,64,0,64,64,42);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.28,"rgba(255,255,255,0.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,t,t);for(const[n,s]of[[1,.14],[.14,1],[.65,.08],[.08,.65]]){i.save(),i.translate(64,64),n<.7&&s<.7&&i.rotate(Math.PI/4),i.scale(n,s);const r=i.createRadialGradient(0,0,0,0,0,60);r.addColorStop(0,"rgba(255,255,255,0.95)"),r.addColorStop(.5,"rgba(255,255,255,0.35)"),r.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=r,i.beginPath(),i.arc(0,0,60,0,Math.PI*2),i.fill(),i.restore()}}),we.sigil=gi(512,512,i=>{i.translate(256,256),i.strokeStyle="#fff",i.fillStyle="#fff",i.shadowColor="#fff",i.shadowBlur=8;for(const[e,n]of[[246,6],[228,2],[180,4],[166,2],[96,3]])i.lineWidth=n,i.beginPath(),i.arc(0,0,e,0,7),i.stroke();i.lineWidth=3;for(let e=0;e<2;e++){i.beginPath();for(let n=0;n<=3;n++){const s=e*Math.PI/3+n*2*Math.PI/3-Math.PI/2;i.lineTo(Math.cos(s)*180,Math.sin(s)*180)}i.stroke()}i.font="22px serif",i.textAlign="center",i.textBaseline="middle";const t="ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ";for(let e=0;e<36;e++){const n=e/36*Math.PI*2;i.save(),i.rotate(n),i.fillText(t[e%t.length],0,-205),i.restore()}for(let e=0;e<24;e++){const n=e/24*Math.PI*2;i.beginPath(),i.moveTo(Math.cos(n)*166,Math.sin(n)*166),i.lineTo(Math.cos(n)*(e%2?180:228),Math.sin(n)*(e%2?180:228)),i.stroke()}i.lineWidth=4,i.beginPath(),i.ellipse(0,0,60,28,0,0,7),i.stroke(),i.beginPath(),i.arc(0,0,16,0,7),i.fill()}),we.beam=gi(64,256,(i,t,e)=>{const n=i.createLinearGradient(0,0,0,e);n.addColorStop(0,"rgba(255,255,255,0)"),n.addColorStop(.6,"rgba(255,255,255,.5)"),n.addColorStop(1,"rgba(255,255,255,1)"),i.fillStyle=n,i.fillRect(0,0,t,e);const s=i.createLinearGradient(0,0,t,0);s.addColorStop(0,"rgba(0,0,0,1)"),s.addColorStop(.5,"rgba(0,0,0,0)"),s.addColorStop(1,"rgba(0,0,0,1)"),i.globalCompositeOperation="destination-out",i.fillStyle=s,i.fillRect(0,0,t,e)}),we.ring=gi(256,256,i=>{const t=i.createRadialGradient(128,128,80,128,128,128);t.addColorStop(0,"rgba(255,255,255,0)"),t.addColorStop(.7,"rgba(255,255,255,.9)"),t.addColorStop(.85,"rgba(255,255,255,.4)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,256,256)}),we.claw=gi(256,256,i=>{i.strokeStyle="#fff",i.lineCap="round",i.shadowColor="#fff",i.shadowBlur=12;for(let t=0;t<3;t++)i.lineWidth=10-t*2,i.beginPath(),i.moveTo(40+t*40,20),i.quadraticCurveTo(150+t*25,110,120+t*45,236),i.stroke()}))}class Cr{constructor(t,e,n,s,r){this.n=e,this.i=0;const a=new Re;this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.sz=new Float32Array(e),this.al=new Float32Array(e),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.max=new Float32Array(e),this.grav=new Float32Array(e),this.drag=new Float32Array(e),this.s0=new Float32Array(e),this.s1=new Float32Array(e),a.setAttribute("position",new qe(this.pos,3).setUsage(Ur)),a.setAttribute("color",new qe(this.col,3).setUsage(Ur)),a.setAttribute("size",new qe(this.sz,1).setUsage(Ur)),a.setAttribute("alpha",new qe(this.al,1).setUsage(Ur)),this.geo=a;const o=new ze({uniforms:{map:{value:s||we.glowDot},scale:{value:400}},transparent:!0,depthWrite:!1,blending:n?kt:Zn,vertexColors:!0,vertexShader:`attribute float size; attribute float alpha; varying vec3 vC; varying float vA; uniform float scale;
        void main(){ vC=color; vA=alpha; vec4 mv=modelViewMatrix*vec4(position,1.); gl_PointSize=clamp(size*scale/-mv.z, 1.0, 220.0); gl_Position=projectionMatrix*mv; }`,fragmentShader:n?"uniform sampler2D map; varying vec3 vC; varying float vA; void main(){ vec4 t=texture2D(map,gl_PointCoord); float a=t.a*vA; if(a<.008)discard; gl_FragColor=vec4(vC*a, a); }":"uniform sampler2D map; varying vec3 vC; varying float vA; void main(){ vec4 t=texture2D(map,gl_PointCoord); float a=t.a*vA; if(a<.01)discard; gl_FragColor=vec4(vC, a); }"});this.mat=o,this.pts=new $r(a,o),this.pts.frustumCulled=!1,this.pts.renderOrder=r??(n?22:16),t.add(this.pts)}emit(t,e,n,s,r,a={}){const o=this.i;this.i=(this.i+1)%this.n;const l=new Lt(n);this.pos.set([t.x,t.y,t.z],o*3),this.vel.set([e.x,e.y,e.z],o*3),this.col.set([l.r,l.g,l.b],o*3),this.life[o]=r,this.max[o]=r,this.grav[o]=a.g??0,this.drag[o]=a.drag??1.2,this.s0[o]=s,this.s1[o]=a.s1??s*.35}update(t){for(let e=0;e<this.n;e++){if(this.life[e]<=0){this.al[e]=0;continue}this.life[e]-=t;const n=1-Math.max(this.life[e],0)/this.max[e],s=Math.exp(-this.drag[e]*t);this.vel[e*3]*=s,this.vel[e*3+1]=this.vel[e*3+1]*s-this.grav[e]*t,this.vel[e*3+2]*=s,this.pos[e*3]+=this.vel[e*3]*t,this.pos[e*3+1]+=this.vel[e*3+1]*t,this.pos[e*3+2]+=this.vel[e*3+2]*t,this.pos[e*3+1]<.01&&this.grav[e]>0&&(this.pos[e*3+1]=.01,this.vel[e*3+1]*=-.3),this.sz[e]=this.s0[e]+(this.s1[e]-this.s0[e])*n,this.al[e]=n<.12?n/.12:Math.pow(1-(n-.12)/.88,1.25)}for(const e of["position","color","size","alpha"])this.geo.attributes[e].needsUpdate=!0}}const j=(i,t)=>i+Math.random()*(t-i),Yt=(i,t,e)=>new P(i,t,e),dn=i=>1-Math.pow(1-i,3);class t_{constructor(t,e){Q1(),this.scene=t,this.camera=e,this.jobs=[],this.shake=0,this.add=new Cr(t,3e3,!0,we.glowDot,22),this.norm=new Cr(t,1400,!1,we.smokePuff,16),this.sparks=new Cr(t,1200,!0,we.emberStreak,24),this.snow=new Cr(t,900,!0,we.snowCrystal,23),this.stars=new Cr(t,800,!0,we.sparkStar,25),this._pools=[this.add,this.norm,this.sparks,this.snow,this.stars]}setScale(t){for(const e of this._pools)e.mat.uniforms.scale.value=t*.55}job(t,e,n){return new Promise(s=>this.jobs.push({t:0,dur:t,fn:e,end:n,res:s}))}wait(t){return this.job(t,()=>{})}update(t){for(const e of this._pools)e.update(t);for(const e of[...this.jobs]){e.t+=t;const n=Math.min(e.t/e.dur,1);e.fn(n,t),n>=1&&(this.jobs.splice(this.jobs.indexOf(e),1),e.end&&e.end(),e.res())}this.shake*=Math.exp(-6*t)}sprite(t,e,n,s=1){const r=new po({map:we.glow,color:t,blending:kt,depthWrite:!1,transparent:!0,opacity:s}),a=new Mc(r);return a.scale.setScalar(e),a.position.copy(n),a.renderOrder=22,this.scene.add(a),a}kill(t){this.scene.remove(t),t.geometry&&t.geometry.dispose(),t.material&&t.material.dispose()}groundDisc(t,e,n,s,r=1){const a=new Gt({map:t,color:e,transparent:!0,blending:kt,depthWrite:!1,opacity:r}),o=new tt(new Qt(1,1),a);return o.rotation.x=-Math.PI/2,o.position.copy(s),o.position.y=.02,o.scale.setScalar(n),o.renderOrder=5,this.scene.add(o),o}flash(t,e,n=2.2){const s=this.sprite(16777215,n*.6,t),r=this.sprite(e,n,t);this.job(.45,a=>{s.material.opacity=1-a,r.material.opacity=1-a,r.scale.setScalar(n*(1+a))},()=>{this.kill(s),this.kill(r)})}shockwave(t,e,n=3,s=.6){const r=this.groundDisc(we.ring,e,.2,t);this.job(s,a=>{r.scale.setScalar(.2+n*dn(a)),r.material.opacity=1-a},()=>this.kill(r))}burst(t,e,n=40,s=3,r=.25,a={}){for(let o=0;o<n;o++){const l=Yt(j(-1,1),j(-.2,1),j(-1,1)).normalize().multiplyScalar(j(.3,1)*s);(a.norm?this.norm:this.add).emit(t,l,a.col2&&Math.random()<.5?a.col2:e,r*j(.6,1.3),j(.4,.9)*(a.life||1),{g:a.g??2,drag:2})}}impact(t,e){this.flash(t,e),this.burst(t,e,50,4,.3,{col2:16777215}),this.shockwave(Yt(t.x,0,t.z),e,2.6),this.shake=Math.max(this.shake,.25)}later(t,e){this.job(t,()=>{},e)}summon(t,e,n=2.6){const s=this.groundDisc(we.sigil,e,.1,t),r=new tt(new sn(.55,.7,8,32,1,!0),new Gt({map:we.beam,color:e,transparent:!0,blending:kt,depthWrite:!1,side:xe,opacity:0}));r.position.set(t.x,4,t.z),r.renderOrder=21,this.scene.add(r);const a=this.sprite(e,.1,Yt(t.x,.3,t.z));this.job(n,(o,l)=>{if(s.scale.setScalar(o<.25?3.6*dn(o/.25):3.6),s.rotation.z+=l*1.4,s.material.opacity=o<.8?1:(1-o)/.2,r.material.opacity=o<.2?0:o<.35?(o-.2)/.15:o<.7?1:Math.max(0,1-(o-.7)/.25),r.scale.set(1+.3*Math.sin(o*40),1,1+.3*Math.sin(o*40)),a.scale.setScalar(o<.3?4*o/.3:4*(1-o)+.5),a.material.opacity=1-o*.8,o>.15&&o<.7)for(let c=0;c<6;c++){const h=j(0,6.28),f=j(1.2,2.2),u=Yt(t.x+Math.cos(h)*f,j(0,.4),t.z+Math.sin(h)*f),p=Yt(-Math.cos(h)*f*1.6,j(2,5),-Math.sin(h)*f*1.6);this.add.emit(u,p,Math.random()<.3?16777215:e,j(.12,.3),j(.5,1),{drag:1.5})}},()=>{this.kill(s),this.kill(r),this.kill(a)})}shatter(t,e,n){for(let s=0;s<160;s++){const r=Yt(t.x+j(-.6,.6),j(.1,e),t.z+j(-.1,.1));this.add.emit(r,Yt(j(-3,3),j(0,4),j(-2,2)),Math.random()<.5?n:16777215,j(.1,.3),j(.6,1.3),{g:4,drag:1}),s%2&&this.norm.emit(r,Yt(j(-2.5,2.5),j(0,3),j(-2,2)),2761760,j(.12,.25),j(.8,1.4),{g:6,drag:.8})}this.flash(Yt(t.x,e*.5,t.z),n,3),this.shockwave(Yt(t.x,0,t.z),n,3.5,.8),this.shake=.35}play(t,e){return(this["fx_"+t]||this.fx_strike).call(this,e)}ground(t){return Yt(t.x,0,t.z)}mat(t,e={}){return new Gt({color:t,transparent:!0,blending:kt,depthWrite:!1,side:xe,...e})}smoke(t,e,n,s=.5,r=1.5){for(let a=0;a<e;a++)this.norm.emit(t,Yt(j(-r,r),j(0,r*1.2),j(-r,r)),n,s*j(.6,1.2),j(.7,1.4),{drag:2,s1:s*2})}async fx_strike(t){await this.wait(.15),this.impact(t.to,t.color);for(let e=0;e<4;e++)this.burst(t.to,16777215,8,5,.2)}async fx_rock_eruption(t){const e=this.ground(t.from).addScaledVector(t.dir,1),n=this.ground(t.to),s=e.distanceTo(n),r=9,a=new tt(new Qt(.55,s),this.mat(16751146,{opacity:0}));a.rotation.x=-Math.PI/2,a.rotation.z=Math.atan2(n.x-e.x,n.z-e.z),a.position.copy(e.clone().add(n).multiplyScalar(.5)).setY(.03),a.renderOrder=6,this.scene.add(a),this.job(1.3,h=>{a.material.opacity=h<.2?h*4:(1-h)*1},()=>this.kill(a));const o=new An(1,1,5),l=()=>new en({color:8020810,emissive:16738832,emissiveIntensity:.12,roughness:1,flatShading:!0}),c=(h,f,u,p)=>this.later(p,()=>{const g=l(),x=new wi;for(let m=0;m<4;m++){const d=new tt(o,g),S=f*j(.55,1.1);d.scale.set(u*j(.7,1.2),S,u*j(.7,1.2)),d.position.set(j(-.35,.35),S/2-.1,j(-.3,.3)),d.rotation.set(j(-.35,.35),j(0,6),j(-.35,.35)),d.userData.h=S,x.add(d)}x.position.copy(h),this.scene.add(x),this.burst(Yt(h.x,.15,h.z),10123858,22,3.5,.28,{norm:!0,g:8}),this.burst(Yt(h.x,.15,h.z),16751146,18,3,.22),this.smoke(Yt(h.x,.2,h.z),6,6969928,.6,1),this.shake=Math.max(this.shake,.22),this.job(1.3,m=>{for(const d of x.children){const S=m<.2?dn(m/.2):m>.72?1-(m-.72)/.28:1;d.scale.y=Math.max(.01,S*d.userData.h),d.position.y=S*d.userData.h/2-.1}},()=>{this.scene.remove(x),g.dispose()})});for(let h=0;h<r;h++){const f=(h+1)/(r+1),u=e.clone().lerp(n,f).add(Yt(j(-.25,.25),0,j(-.25,.25)));c(u,1.1+f*1.2,.26+f*.12,h*.06)}await this.wait(r*.06+.1);for(let h=0;h<7;h++){const f=h/7*6.28;c(n.clone().add(Yt(Math.cos(f)*1,0,Math.sin(f)*.8)),2.4,.42,h*.02)}this.impact(t.to,t.color),this.flash(t.to,16756810,4.2),this.shake=.55,await this.wait(.2)}async fx_tidal_wave(t,e=t.color,n=!1){const s=n?5:3,r=2.6,a=new Qt(s,r,28,14),o=a.attributes.position;for(let g=0;g<o.count;g++){const x=o.getY(g)+r/2;o.setZ(g,-Math.pow(x/r,2)*1.5),o.setY(g,x)}const l=new ze({transparent:!0,depthWrite:!1,side:xe,blending:kt,uniforms:{t:{value:0},c:{value:new Lt(e)},o:{value:1}},vertexShader:"varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 vU; uniform float t; uniform vec3 c; uniform float o;
        void main(){ float s=sin(vU.y*22.-t*16.+sin(vU.x*11.+t*4.)*2.)*.5+.5; float edge=smoothstep(.0,.15,vU.x)*smoothstep(1.,.85,vU.x);
        float foam=smoothstep(.72,1.,vU.y); vec3 col=mix(c*.7,vec3(.9,1.,1.),foam*.9+s*.35); float a=(.55+.5*s+foam*1.2)*edge*smoothstep(0.,.1,vU.y)*o; gl_FragColor=vec4(col*a,1.); }`}),c=new tt(a,l);c.renderOrder=21,this.scene.add(c);const h=this.ground(t.from).addScaledVector(t.dir,.8),f=this.ground(t.to);c.rotation.y=Math.atan2(t.dir.x,t.dir.z)+Math.PI;const u=this.groundDisc(we.ring,e,1,h);let p=!1;await this.job(.85,g=>{l.uniforms.t.value=g*3;const x=Math.min(dn(g)*1.12,1.12),m=h.clone().lerp(f,x);c.position.copy(m),c.scale.set(1,.35+g*.9,1),l.uniforms.o.value=g>.8?(1-g)/.2:1,u.position.copy(m).setY(.03),u.scale.setScalar(3+3*g),u.material.opacity=.8*(1-g*.5);for(let d=0;d<9;d++)this.add.emit(Yt(m.x+j(-s/2,s/2),j(.2,2.2),m.z),Yt(j(-1,1),j(1.5,4),j(-1,1)),Math.random()<.5?16777215:e,j(.1,.26),j(.5,.9),{g:7});if(!p&&g>.66){p=!0;for(const d of t.targets)this.impact(d,e),this.burst(d,16777215,70,5.5,.22,{g:8}),this.flash(d,12576511,3.6);this.shake=.5}},()=>{this.kill(c),this.kill(u)})}async fx_shadow_tendrils(t,e=t.color){const n=[],s=t.targets.length?t.targets:[t.to];for(const r of s){const a=this.ground(r);for(let f=0;f<7;f++){const u=f/7*6.28+j(-.2,.2),p=j(1,1.5),g=a.clone().add(Yt(Math.cos(u)*p,0,Math.sin(u)*p)),x=[g,g.clone().add(Yt(-Math.cos(u)*.3,j(.8,1.5),-Math.sin(u)*.3)),r.clone().add(Yt(Math.cos(u+1.2)*.7,j(.4,1.1),Math.sin(u+1.2)*.7)),r.clone().add(Yt(j(-.2,.2),j(-.1,.5),j(-.2,.2)))],m=new jr(x),d=new tt(new ii(m,40,.12,7,!1),new Gt({color:524816,transparent:!0,depthWrite:!1}));d.renderOrder=18;const S=new tt(new ii(m,40,.2,7,!1),this.mat(e,{opacity:.5}));S.renderOrder=19,this.scene.add(d,S),n.push([d,S,m,f*.03])}const o=new jr([t.from.clone(),t.from.clone().lerp(r,.4).add(Yt(0,1.4,0)),r.clone()]),l=new tt(new ii(o,40,.1,7,!1),new Gt({color:524816,transparent:!0,depthWrite:!1})),c=new tt(new ii(o,40,.17,7,!1),this.mat(e,{opacity:.5}));this.scene.add(l,c),n.push([l,c,o,0]);const h=this.groundDisc(we.sigil,e,3.2,a,0);this.job(1.4,f=>{h.material.opacity=f<.3?f*2.6:1-f,h.rotation.z+=.05},()=>this.kill(h))}if(t.variant==="eclipse"){const r=this.sprite(e,3,t.from.clone().add(Yt(0,1.1,0)));this.job(1.2,a=>{r.material.opacity=1-a},()=>this.kill(r))}await this.job(.7,r=>{for(const[a,o,l,c]of n){const h=Math.min(1,Math.max(0,(r-c)/.8)),f=Math.floor(dn(h)*a.geometry.index.count/6)*6;a.geometry.setDrawRange(0,f),o.geometry.setDrawRange(0,f);const u=l.getPoint(dn(h));this.norm.emit(u,Yt(j(-.4,.4),j(0,.8),j(-.4,.4)),1312798,j(.25,.5),j(.5,1),{drag:2,s1:.9}),this.add.emit(u,Yt(0,.5,0),e,.26,.4)}});for(const r of s){this.impact(r,e),this.flash(r,e,3.4),this.smoke(r,26,1050648,.8,2);for(let a=0;a<40;a++)this.add.emit(r,Yt(j(-1.5,1.5),j(0,3),j(-1.5,1.5)),e,j(.1,.22),j(.6,1.2),{g:-1})}this.job(.7,r=>{for(const[a,o]of n)a.material.opacity=1-r,o.material.opacity=.5*(1-r)},()=>n.forEach(([r,a])=>{this.kill(r),this.kill(a)})),await this.wait(.15)}async fx_light_rays(t,e=t.color){const n=[],s=this.ground(t.to);for(let o=0;o<7;o++){const l=o===0?.55:j(.14,.3),c=new tt(new sn(l*.7,l,14,14,1,!0),new Gt({map:we.beam,color:o?e:16777215,transparent:!0,blending:kt,depthWrite:!1,opacity:0,side:xe}));c.position.set(s.x+(o?j(-1.4,1.4):0),7,s.z+(o?j(-.8,.8):0)),c.renderOrder=21,c.userData.d=o*.05,this.scene.add(c),n.push(c)}const r=this.sprite(e,.2,s.clone().setY(.5)),a=this.groundDisc(we.ring,e,.5,s);await this.job(.5,o=>{n.forEach(l=>l.material.opacity=Math.min(1,Math.max(0,(o-l.userData.d)*5))),r.scale.setScalar(.3+5*o),a.scale.setScalar(.5+2*o)}),this.impact(t.to,e),this.flash(t.to,16777215,5),this.shake=.5;for(let o=0;o<70;o++)this.add.emit(s.clone().add(Yt(j(-1.3,1.3),0,j(-.8,.8))),Yt(j(-.4,.4),j(2,6),j(-.4,.4)),Math.random()<.5?16777215:e,j(.1,.22),j(.7,1.3),{drag:1});this.job(.7,o=>{n.forEach(l=>l.material.opacity=1-o),r.material.opacity=1-o,a.scale.setScalar(2.5+6*o),a.material.opacity=1-o},()=>{n.forEach(o=>this.kill(o)),this.kill(r),this.kill(a)}),await this.wait(.25)}async fx_flames(t,e=t.color){await this.job(.7,()=>{for(let n=0;n<22;n++){const s=t.to.clone().sub(t.from).multiplyScalar(j(1.4,2.2));s.add(Yt(j(-.5,.5),j(0,1),j(-.4,.4))),this.add.emit(t.from,s,Math.random()<.3?16765056:e,j(.4,.8),j(.4,.7),{g:-1.5,drag:.6,s1:1.2})}}),this.impact(t.to,e),this.flash(t.to,16747050,4)}async fx_feral_claws(t,e=t.color){await this.wait(.1);for(let n=0;n<3;n++)this.later(n*.13,()=>{const s=new tt(new Qt(3.8,3.8),this.mat(n===1?16777215:e,{map:we.claw}));s.position.copy(t.to).add(Yt(j(-.2,.2),j(-.1,.3),0)),s.quaternion.copy(this.camera.quaternion),s.rotateZ(-.7+n*.55),s.renderOrder=23,this.scene.add(s),this.impact(t.to.clone().add(Yt(j(-.5,.5),j(-.3,.5),0)),e);for(let r=0;r<20;r++)this.add.emit(t.to,Yt(j(-4,4),j(-1,4),j(-2,2)),r%3?e:16777215,j(.08,.2),j(.5,1),{g:4});this.job(.55,r=>{s.scale.set(1,Math.min(1,r*5),1),s.material.opacity=r<.5?1:(1-r)/.5},()=>this.kill(s))});await this.wait(.55)}async fx_lightning(t,e=t.color){const n=new qu({color:e,transparent:!0,blending:kt}),s=new a1(new Re,n);s.renderOrder=22,this.scene.add(s),await this.job(.5,()=>{const r=[];for(let a=0;a<=16;a++)r.push(t.from.clone().lerp(t.to,a/16).add(a&&a<16?Yt(j(-.5,.5),j(-.5,.5),j(-.2,.2)):Yt(0,0,0)));s.geometry.setFromPoints(r),n.opacity=Math.random()<.3?.3:1},()=>this.kill(s)),this.impact(t.to,e),this.flash(t.to,e,4)}async fx_whirlwind(t,e=t.color){await this.job(.8,n=>{for(let s=0;s<12;s++){const r=n*25+s*.55,a=1.4*(1-n*.4);this.add.emit(Yt(t.to.x+Math.cos(r)*a,n*2.6,t.to.z+Math.sin(r)*a),Yt(-Math.sin(r)*4,1.5,Math.cos(r)*4),e,.22,.45)}}),this.impact(t.to,e)}async fx_frost_shards(t,e=t.color){const n=new An(.14,1.7,5);n.rotateX(Math.PI/2);const s=[];for(let o=0;o<8;o++){const l=new tt(n,new Gt({color:15137023,transparent:!0}));l.userData.o=t.from.clone().add(Yt(j(-.4,.4),j(-.2,1.1),0)),l.userData.d=o*.04,l.userData.arc=Yt(j(-1,1),j(.6,1.8),0),this.scene.add(l),s.push(l)}await this.job(.5,o=>{for(const l of s){const c=Math.min(1,Math.max(0,(o-l.userData.d)/.6)),h=l.userData.o.clone().lerp(t.to,dn(c)).addScaledVector(l.userData.arc,Math.sin(c*Math.PI));l.lookAt(t.to),l.position.copy(h),this.add.emit(h,Yt(0,0,0),11462399,.3,.35,{s1:.05})}},()=>s.forEach(o=>this.kill(o)));const r=this.ground(t.to),a=new An(1,1,6);for(let o=0;o<9;o++){const l=o/9*6.28,c=new Gt({color:o%2?12577535:16777215,transparent:!0,opacity:.85}),h=new tt(a,c),f=j(1.2,2.4);h.position.set(r.x+Math.cos(l)*j(.6,1.1),0,r.z+Math.sin(l)*j(.4,.8)),h.rotation.set(j(-.4,.4),0,j(-.4,.4)),h.scale.set(.18,.01,.18),this.scene.add(h),h.userData.h=f,this.job(1.1,u=>{const p=u<.15?dn(u/.15):u>.8?1-(u-.8)/.2:1;h.scale.y=Math.max(.01,p*f),h.position.y=h.scale.y/2,c.opacity=.85*(u>.8?(1-u)/.2:1)},()=>{this.kill(h)})}this.impact(t.to,e),this.flash(t.to,14677247,4.6),this.burst(t.to,15268095,80,5,.16,{g:5}),this.smoke(t.to,18,13625599,.7,1.6),await this.wait(.25)}async fx_arcane_bolt(t){return this.fx_dardo(t)}async fx_dardo(t,e=t.color){const n=this.sprite(e,1.8,t.from),s=this.sprite(16777215,.7,t.from);let r=null;if(t.variant==="frost"||t.variant==="dawn"){const c=new An(.18,2.8,6);c.rotateX(Math.PI/2),r=new tt(c,new Gt({color:t.variant==="frost"?15136511:16773296})),this.scene.add(r)}const a=new Io(t.from.clone(),t.from.clone().lerp(t.to,.5).add(Yt(0,1,0)),t.to.clone());await this.job(.5,c=>{const h=a.getPoint(dn(c));n.position.copy(h),s.position.copy(h),r&&(r.position.copy(h),r.lookAt(a.getPoint(Math.min(1,dn(c)+.05))));for(let f=0;f<14;f++)this.add.emit(h.clone().add(Yt(j(-.15,.15),j(-.15,.15),j(-.15,.15))),Yt(j(-.4,.4),j(-.4,.4),j(-.4,.4)),f%3?e:16777215,j(.25,.5),j(.4,.8),{drag:2.5,s1:.04})},()=>{this.kill(n),this.kill(s),r&&this.kill(r)}),this.impact(t.to,e),this.flash(t.to,e,4.4);const o=t.to.clone().sub(t.from).normalize(),l=new tt(new Qt(.45,7),this.mat(e,{opacity:.8}));l.rotation.x=-Math.PI/2,l.rotation.z=Math.atan2(o.x,o.z),l.position.copy(this.ground(t.to)).addScaledVector(Yt(o.x,0,o.z).normalize(),3).setY(.05),this.scene.add(l),this.job(.6,c=>{l.material.opacity=.8*(1-c)},()=>this.kill(l));for(let c=0;c<50;c++)this.add.emit(t.to,o.clone().multiplyScalar(j(4,9)).add(Yt(j(-.7,.7),j(-.5,.7),j(-.7,.7))),c%2?e:16777215,j(.14,.3),j(.4,.8),{drag:2});t.variant==="frost"&&(this.burst(t.to,15268095,60,4.5,.16,{g:5}),this.smoke(t.to,14,13625599,.6,1.4)),t.variant==="dawn"?await this.fx_light_rays({...t,targets:[t.to]},e):await this.wait(.2)}async fx_onda(t,e=t.color){const n=t.variant==="eclipse",s=this.ground(t.from);if(n){const u=this.sprite(e,.2,t.from.clone().add(Yt(0,1.3,0))),p=new tt(new fs(.6,40),new Gt({color:0,transparent:!0}));p.renderOrder=24,this.scene.add(p),await this.job(.55,g=>{u.scale.setScalar(.2+4.2*dn(g)),p.position.copy(u.position),p.quaternion.copy(this.camera.quaternion),p.scale.setScalar(.2+1.8*dn(g))}),this.job(.8,g=>{u.material.opacity=1-g,p.material.opacity=1-g},()=>{this.kill(u),this.kill(p)})}const r=(u,p,g)=>new ze({transparent:!0,depthWrite:!1,side:xe,blending:u?kt:Zn,uniforms:{c:{value:new Lt(p)},o:{value:g},t:{value:0}},vertexShader:"varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 vU; uniform vec3 c; uniform float o; uniform float t; void main(){ float band=sin(vU.x*60.+t*8.)*.5+.5; float a=pow(vU.y,2.2)*(.7+.5*band)*o; ${u?"gl_FragColor=vec4(c*a*1.6,1.);":"gl_FragColor=vec4(c,a*.9);"} }`}),a=new sn(1,1,1,64,1,!0);a.translate(0,.5,0);const o=new tt(a,r(!0,e,1)),l=new tt(a,r(!1,n?393484:2109520,1));[l,o].forEach((u,p)=>{u.position.copy(s),u.renderOrder=20+p,this.scene.add(u)});const c=this.groundDisc(we.ring,e,1,s),h=s.distanceTo(this.ground(t.to))+2.6,f=new Set;await this.job(.9,(u,p)=>{const g=.6+h*dn(u);o.scale.set(g,2.4*(1-u*.35),g),l.scale.set(g*.985,2.4*(1-u*.35),g*.985),o.material.uniforms.t.value+=p,c.scale.setScalar(g*2.3),c.material.opacity=1-u;const x=u>.75?(1-u)/.25:1;o.material.uniforms.o.value=x,l.material.uniforms.o.value=x;for(let m=0;m<10;m++){const d=j(0,6.28);this.add.emit(Yt(s.x+Math.cos(d)*g,j(0,2),s.z+Math.sin(d)*g),Yt(Math.cos(d)*2,j(.5,2),Math.sin(d)*2),e,j(.15,.3),j(.4,.8))}for(const m of t.targets)!f.has(m)&&s.distanceTo(this.ground(m))<g&&(f.add(m),this.impact(m,e),this.flash(m,e,4),this.smoke(m,14,n?1050648:13625599,.7,1.8),this.shake=.5)},()=>{this.kill(o),this.kill(l),this.kill(c)});for(const u of t.targets)f.has(u)||this.impact(u,e);await this.wait(.2)}async fx_velo(t,e=t.color){const n=new Un(1,36,18,0,Math.PI*2,0,Math.PI/2),s=new ze({transparent:!0,depthWrite:!1,blending:kt,side:xe,uniforms:{c:{value:new Lt(e)},o:{value:0},t:{value:0}},vertexShader:"varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ vP=position; vec4 mv=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }",fragmentShader:`uniform vec3 c; uniform float o; uniform float t; varying vec3 vN; varying vec3 vV; varying vec3 vP;
        void main(){ float f=pow(1.-abs(dot(vN,vV)),1.6); float hex=step(.82,fract((vP.y*7.+atan(vP.z,vP.x)*3.)-t)); gl_FragColor=vec4(c*(f*1.6+hex*.6+.16)*o,1.); }`}),r=this.ground(t.to),a=new tt(n,s);a.position.copy(r),a.renderOrder=21,this.scene.add(a);const o=this.groundDisc(we.ring,e,1,r);await this.job(.7,l=>{const c=t.from.clone().lerp(t.to,dn(l)).add(Yt(0,Math.sin(l*Math.PI)*.8,0));for(let h=0;h<16;h++)this.add.emit(c.clone().add(Yt(j(-.4,.4),j(-.4,.4),j(-.3,.3))),Yt(j(-.5,.5),j(0,.8),j(-.4,.4)),e,j(.4,.8),j(.6,1.1),{drag:2,s1:1.2})}),this.flash(t.to,e,3),await this.job(1.3,(l,c)=>{s.uniforms.o.value=l<.2?l/.2:l>.8?(1-l)/.2:1,s.uniforms.t.value+=c*2;const h=dn(Math.min(1,l*3));a.scale.set(2.1*h+.1,2.4*h+.1,2.1*h+.1),o.scale.setScalar(4.4*h),o.material.opacity=l>.8?(1-l)/.2:1;for(let f=0;f<6;f++)this.add.emit(Yt(r.x+j(-1.5,1.5),j(0,2),r.z+j(-1,1)),Yt(j(-.3,.3),j(.3,1),j(-.3,.3)),Math.random()<.5?e:t.variant==="spores"?13172592:16777215,j(.14,.3),j(.7,1.3),{drag:1})},()=>{this.kill(a),this.kill(o)})}}const v=(i,t)=>i+Math.random()*(t-i),z=(i,t,e)=>new P(i,t,e),jt=i=>1-Math.pow(1-i,3),Rr=i=>i*i*i,is=`float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n2(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return s;}`;function Xn(i,t,e,n=!0){const s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);const r=new on(s);return n&&(r.colorSpace=Ie),r}function e_(i,t,e,n,s,r=6e3){i.fillStyle=n,i.fillRect(0,0,t,e);for(let a=0;a<r;a++){const o=v(-s,s);i.fillStyle=`rgba(${o>0?255:0},${o>0?240:0},${o>0?220:0},${Math.abs(o)*.08})`;const l=v(1,5);i.fillRect(v(0,t),v(0,e),l,l)}}const dt={};function n_(){dt.rock=Xn(256,256,(t,e,n)=>{e_(t,e,n,"#6b5338",1,9e3),t.strokeStyle="rgba(20,12,6,.7)",t.lineWidth=2;for(let s=0;s<28;s++){t.beginPath();let r=v(0,e),a=v(0,n);t.moveTo(r,a);for(let o=0;o<6;o++)r+=v(-30,30),a+=v(-30,30),t.lineTo(r,a);t.stroke()}for(let s=0;s<60;s++)t.fillStyle=`rgba(${v(150,210)},${v(110,150)},${v(60,90)},.25)`,t.beginPath(),t.arc(v(0,e),v(0,n),v(2,9),0,7),t.fill()}),dt.rock.wrapS=dt.rock.wrapT=Ci,dt.ice=Xn(128,128,(t,e,n)=>{const s=t.createLinearGradient(0,0,e,n);s.addColorStop(0,"#e8fbff"),s.addColorStop(.5,"#7cc8f0"),s.addColorStop(1,"#2a6aa0"),t.fillStyle=s,t.fillRect(0,0,e,n),t.strokeStyle="rgba(255,255,255,.7)";for(let r=0;r<20;r++)t.lineWidth=v(.5,2),t.beginPath(),t.moveTo(v(0,e),v(0,n)),t.lineTo(v(0,e),v(0,n)),t.stroke()});const i=t=>Xn(256,256,(e,n)=>{e.translate(n/2,n/2),t(e,n/2)});dt.crack=i((t,e)=>{t.strokeStyle="#fff",t.shadowColor="#fff",t.shadowBlur=6,t.lineCap="round";for(let n=0;n<11;n++){let s=n/11*6.28+v(-.2,.2),r=0,a=0;t.lineWidth=5,t.beginPath(),t.moveTo(0,0);for(let o=0;o<7;o++){s+=v(-.5,.5);const l=v(10,20);r+=Math.cos(s)*l,a+=Math.sin(s)*l,t.lineTo(r,a),t.lineWidth=Math.max(1,5-o*.7),Math.random()<.3&&(t.moveTo(r,a),t.lineTo(r+v(-20,20),a+v(-20,20)),t.moveTo(r,a))}t.stroke()}}),dt.scorch=i((t,e)=>{const n=t.createRadialGradient(0,0,0,0,0,e);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.5,"rgba(255,255,255,.6)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.beginPath();for(let s=0;s<=40;s++){const r=s/40*6.28,a=e*v(.7,1);t.lineTo(Math.cos(r)*a,Math.sin(r)*a)}t.fill()}),dt.frost=i((t,e)=>{t.strokeStyle="#fff",t.shadowColor="#bff",t.shadowBlur=5;for(let n=0;n<16;n++){const s=n/16*6.28;t.save(),t.rotate(s),t.lineWidth=3,t.beginPath(),t.moveTo(0,0),t.lineTo(e*.95,0),t.stroke();for(let r=1;r<5;r++){const a=e*r/5;t.lineWidth=1.5,t.beginPath(),t.moveTo(a,0),t.lineTo(a+14,12),t.moveTo(a,0),t.lineTo(a+14,-12),t.stroke()}t.restore()}}),dt.claws=i((t,e)=>{t.strokeStyle="#fff",t.lineCap="round",t.shadowColor="#fff",t.shadowBlur=8;for(let n=-1;n<=1;n++)t.lineWidth=9,t.beginPath(),t.moveTo(-e*.8,n*34-40),t.quadraticCurveTo(0,n*34+10,e*.8,n*34+40),t.stroke()}),dt.runes=i((t,e)=>{t.strokeStyle="#fff",t.fillStyle="#fff",t.shadowColor="#fff",t.shadowBlur=10;for(const[s,r]of[[e*.96,5],[e*.86,2],[e*.6,3],[e*.3,2]])t.lineWidth=r,t.beginPath(),t.arc(0,0,s,0,7),t.stroke();t.lineWidth=2;for(let s=0;s<2;s++){t.beginPath();for(let r=0;r<=5;r++){const a=r*4*Math.PI/5+s*.63-Math.PI/2;t.lineTo(Math.cos(a)*e*.6,Math.sin(a)*e*.6)}t.stroke()}t.font=`bold ${e*.13}px serif`,t.textAlign="center",t.textBaseline="middle";const n="ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ";for(let s=0;s<24;s++)t.save(),t.rotate(s/24*6.28),t.fillText(n[s],0,-e*.73),t.restore()}),dt.ring=i((t,e)=>{const n=t.createRadialGradient(0,0,e*.6,0,0,e);n.addColorStop(0,"rgba(255,255,255,0)"),n.addColorStop(.75,"rgba(255,255,255,1)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(-e,-e,2*e,2*e)}),dt.wing=Xn(512,256,(t,e,n)=>{t.translate(0,n*.85);for(let s=0;s<10;s++){const r=-.1-s*.15,a=470-s*26;t.save(),t.rotate(r);const o=t.createLinearGradient(0,0,a,0);o.addColorStop(0,"rgba(255,255,255,.95)"),o.addColorStop(.7,"rgba(255,255,255,.55)"),o.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=o,t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(a*.5,-24-s*2,a,-3),t.quadraticCurveTo(a*.5,15,0,6),t.fill(),t.restore()}}),dt.star=Xn(256,256,(t,e)=>{t.translate(e/2,e/2);for(let n=0;n<16;n++){t.save(),t.rotate(n/16*6.283);const s=e/2*(n%2?.62:1),r=t.createLinearGradient(0,0,s,0);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=r,t.beginPath(),t.moveTo(0,-6),t.lineTo(s,0),t.lineTo(0,6),t.fill(),t.restore()}}),dt.slash=Xn(512,128,(t,e,n)=>{const s=t.createLinearGradient(0,0,e,0);s.addColorStop(0,"rgba(255,255,255,0)"),s.addColorStop(.7,"rgba(255,255,255,.9)"),s.addColorStop(1,"rgba(255,255,255,1)"),t.fillStyle=s,t.beginPath(),t.moveTo(0,n/2),t.quadraticCurveTo(e/2,n*.1,e,n*.45),t.lineTo(e,n*.55),t.quadraticCurveTo(e/2,n*.32,0,n/2),t.fill()}),dt.softGlow=Xn(256,256,(t,e)=>{const n=t.createRadialGradient(128,128,0,128,128,128);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.22,"rgba(255,250,235,0.75)"),n.addColorStop(.55,"rgba(255,235,200,0.22)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,e,e)}),dt.smoke=Xn(256,256,t=>{for(let e=0;e<22;e++){const n=e/22*6.28+v(-.3,.3),s=v(0,58),r=128+Math.cos(n)*s,a=128+Math.sin(n)*s,o=v(36,72),l=t.createRadialGradient(r,a,4,r,a,o);l.addColorStop(0,"rgba(255,255,255,0.28)"),l.addColorStop(.55,"rgba(240,240,240,0.12)"),l.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=l,t.beginPath(),t.arc(r,a,o,0,7),t.fill()}}),dt.shard=Xn(128,128,t=>{t.translate(64,64);const e=t.createLinearGradient(-16,-56,18,56);e.addColorStop(0,"#ffffff"),e.addColorStop(.35,"#bff4ff"),e.addColorStop(1,"#3aa0e8"),t.fillStyle=e,t.beginPath(),t.moveTo(0,-58),t.lineTo(18,-8),t.lineTo(8,56),t.lineTo(-14,18),t.lineTo(-18,-22),t.closePath(),t.fill(),t.strokeStyle="rgba(255,255,255,0.9)",t.lineWidth=2,t.stroke()}),dt.plasma=Xn(256,64,(t,e,n)=>{const s=t.createLinearGradient(0,0,e,0);s.addColorStop(0,"rgba(255,255,255,0)"),s.addColorStop(.25,"rgba(255,255,255,0.95)"),s.addColorStop(.75,"rgba(255,255,255,0.95)"),s.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=s,t.fillRect(0,26,e,12);const r=t.createLinearGradient(0,0,0,n);r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.5,"rgba(255,255,255,0.55)"),r.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=r,t.fillRect(16,4,e-32,n-8)}),dt.shockwave=Xn(256,256,t=>{const e=t.createRadialGradient(128,128,52,128,128,128);e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.58,"rgba(255,255,255,0.18)"),e.addColorStop(.78,"rgba(255,255,255,0.98)"),e.addColorStop(.88,"rgba(255,255,255,0.42)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,256,256)}),dt.voidDecal=i((t,e)=>{const n=t.createRadialGradient(0,0,6,0,0,e);n.addColorStop(0,"rgba(255,255,255,0.95)"),n.addColorStop(.45,"rgba(200,140,255,0.55)"),n.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=n,t.beginPath(),t.arc(0,0,e,0,7),t.fill(),t.strokeStyle="rgba(255,255,255,0.85)",t.lineWidth=3;for(let s=0;s<8;s++){const r=s/8*6.28;t.beginPath();for(let a=0;a<=18;a++){const o=a/18,l=o*e*.92,c=r+o*2.1;a===0?t.moveTo(Math.cos(c)*l,Math.sin(c)*l):t.lineTo(Math.cos(c)*l,Math.sin(c)*l)}t.stroke()}})}function Rl(i,t,e=1){const n=i.attributes.position,s=new P;for(let r=0;r<n.count;r++){s.fromBufferAttribute(n,r);const a=Math.sin(s.x*12.9898*e+s.y*78.233+s.z*37.719)*43758.5453,o=a-Math.floor(a)-.5;s.multiplyScalar(1+o*t),n.setXYZ(r,s.x,s.y,s.z)}return i.computeVertexNormals(),i}const i_="varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",s_=`uniform vec3 c1,c2; uniform float t,o,seed,mode,dist; varying vec2 vUv; ${is}
void main(){ vec2 p=vUv-.5; float r=length(p)*2.;
  vec2 q=p*3.+vec2(seed); float w=fbm(q+vec2(0.,-t*1.3)); float d=fbm(q*1.7+w*dist+vec2(t*.4,-t*.9));
  float m=smoothstep(1.,.15,r+ (d-.5)*.9);
  if(mode<.5){ float a=m*o*.85; if(a<.01)discard; gl_FragColor=vec4(mix(c2,c1,d),a); }
  else { float core=smoothstep(.55,0.,r+(d-.5)*.6); vec3 col=mix(c1,c2,core)*(m*1.4+core*1.6); gl_FragColor=vec4(col*o,1.); } }`;class r_ extends t_{constructor(t,e){super(t,e),n_(),this.light=new rr(16777215,0,9,1.6),this.light.position.set(0,1.5,0),t.add(this.light),this.light2=new rr(16777215,0,7,1.6),t.add(this.light2),this.hit=null;const n=new en({map:dt.rock,bumpMap:dt.rock,bumpScale:2.5,roughness:.95,metalness:.05,flatShading:!0,color:15257512,emissive:5909e3,emissiveIntensity:.35});this.spikes=new ki(Rl(new An(.32,1.6,7,5).translate(0,.8,0),.28,1.3),n,24),this.debris=new ki(Rl(new sh(.11,1),.45,2.1),n,70);const s=new ze({transparent:!0,depthWrite:!1,side:xe,uniforms:{uTime:{value:0}},vertexShader:`varying vec3 vN; varying vec3 vV; varying vec3 vP;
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
        }`});this._iceMat=s,this.shards=new ki(Rl(new Oo(.11,1).scale(.42,2.25,.42),.16,3.3),s,96);for(const r of[this.spikes,this.debris,this.shards])r.count=0,r.frustumCulled=!1,r.renderOrder=18,t.add(r),r.instanceMatrix.setUsage(Ur);this._m=new le,this._q=new Tn,this._s=new P,this._e=new _n}cam(){return this.camera}bill(t,e,n,s,r=1,a=1,o=1.4){const l=new ze({uniforms:{c1:{value:new Lt(n)},c2:{value:new Lt(s)},t:{value:v(0,9)},o:{value:a},seed:{value:v(0,50)},mode:{value:r},dist:{value:o}},vertexShader:i_,fragmentShader:s_,transparent:!0,depthWrite:!1,blending:r>.5?kt:Zn}),c=new tt(new Qt(1,1),l);return c.position.copy(t),c.scale.setScalar(e),c.renderOrder=r>.5?24:19,c.userData.bill=!0,this.scene.add(c),c}face(t){t.quaternion.copy(this.camera.quaternion)}decal(t,e,n,s,r=1,a=0,o=!0){const l=new Gt({map:t,color:e,transparent:!0,opacity:r,depthWrite:!1,blending:o?kt:Zn}),c=new tt(new Qt(1,1),l);return c.rotation.set(-Math.PI/2,0,a),c.position.set(n.x,.025,n.z),c.scale.setScalar(s),c.renderOrder=6,this.scene.add(c),c}fadeKill(t,e,n=1,s=0){const r=t.scale.x;this.job(e,(a,o)=>{t.material.uniforms?(t.material.uniforms.o.value=n*(1-a),t.material.uniforms.t.value+=o):t.material.opacity=n*(1-a),s&&t.scale.setScalar(r*(1+s*a)),t.userData.bill&&this.face(t)},()=>this.kill(t))}smoke(t,e,n=2761760,s=1.2,r=1.6,a=.6){for(let o=0;o<e;o++){const l=this.bill(t.clone().add(z(v(-.5,.5),v(0,.4),v(-.4,.4))),s*v(.7,1.2),n,0,0,0,2.2),c=z(v(-.4,.4),v(.3,1)*a,v(-.3,.3)),h=l.scale.x;this.job(r*v(.8,1.2),(f,u)=>{l.position.addScaledVector(c,u),l.scale.setScalar(h*(1+f*1.2)),l.material.uniforms.o.value=(f<.15?f/.15:1-(f-.15)/.85)*.8,l.material.uniforms.t.value+=u*.6,this.face(l)},()=>this.kill(l))}}lightPulse(t,e,n=40,s=.5,r=0){const a=r?this.light2:this.light;a.position.copy(t).setY(Math.max(.8,t.y)),a.color.set(e),this.job(s,o=>{a.intensity=n*(o<.1?o/.1:Math.pow(1-(o-.1)/.9,2))},()=>a.intensity=0)}setInst(t,e,n,s,r){this._e.set(s.x,s.y,s.z),this._q.setFromEuler(this._e),this._s.set(r.x??r,r.y??r,r.z??r),this._m.compose(n,this._q,this._s),t.setMatrixAt(e,this._m)}debrisBurst(t,e,n=4,s=1.3,r=this.debris){const a=[];for(let l=0;l<e;l++)a.push({p:t.clone().add(z(v(-.2,.2),v(0,.3),v(-.2,.2))),v:z(v(-1,1),v(.6,1.6),v(-1,1)).multiplyScalar(n*v(.4,1)),r:z(v(0,6),v(0,6),v(0,6)),w:z(v(-9,9),v(-9,9),v(-9,9)),s:v(.6,1.8)});const o=r.count;r.count=Math.min(r.instanceMatrix.count,o+e),this.job(s,(l,c)=>{a.forEach((h,f)=>{o+f>=r.instanceMatrix.count||(h.v.y-=9.8*c,h.p.addScaledVector(h.v,c),h.p.y<.05&&(h.p.y=.05,h.v.multiplyScalar(.4),h.v.y=Math.abs(h.v.y)*.5),h.r.addScaledVector(h.w,c),this.setInst(r,o+f,h.p,h.r,h.s*(l>.8?(1-l)/.2:1)))}),r.instanceMatrix.needsUpdate=!0},()=>{r.count=Math.max(0,r.count-e)})}converge(t,e,n=60,s=1.6,r=.5,a=16777215){return this.job(r,()=>{for(let o=0;o<n*.1;o++){const l=z(v(-1,1),v(-.6,1),v(-1,1)).normalize().multiplyScalar(s*v(.7,1));this.add.emit(t.clone().add(l),l.clone().multiplyScalar(-2.2),Math.random()<.3?a:e,v(.08,.18),.45,{drag:0,s1:.02})}})}impactCore(t,e,n=1,s=.5,r=!1){if(r){this.flash(t,e,1.5*n);const o=this.decal(dt.ring,e,t,.3,.8);this.job(.55,l=>{o.scale.setScalar(.3+3.6*n*jt(l)),o.material.opacity=.8*(1-l)},()=>this.kill(o)),this.burst(t,e,22*n,4*n,.16,{g:3}),this.lightPulse(t,e,22*n,.5),this.shake=Math.max(this.shake,s),this.hit&&this.hit(t,e,n*.3);return}this.flash(t,e,2.2*n);const a=this.bill(t,1.5*n,e,16777215,1,.8,1.8);this.fadeKill(a,.45,.8,1.3),this.doubleShockwave(t,e,4.1*n),this.burst(t,e,50*n,5*n,.22,{col2:16777215,g:3}),this.lightPulse(t,e,55*n,.6),this.shake=Math.max(this.shake,s),this.hit&&this.hit(t,e,n*.7)}async windup(t,e,n="VUOTO",s=.14){Oe.windup(n);const r=new tt(new Qt(1,1),new Gt({map:dt.softGlow,color:e,transparent:!0,opacity:0,blending:kt,depthWrite:!1}));r.position.copy(t),r.renderOrder=22,this.scene.add(r),this.lightPulse(t,e,38,s+.18,1),await this.job(s,a=>{r.scale.setScalar(.7+jt(a)*2.1),r.material.opacity=Math.sin(a*Math.PI)*.92,this.face(r);for(let o=0;o<4;o++){const l=v(0,6.28),c=v(.9,1.8)*(1-a*.55),h=t.clone().add(z(Math.cos(l)*c,v(-.4,.7),Math.sin(l)*c));this.add.emit(h,t.clone().sub(h).multiplyScalar(3.2),Math.random()<.35?16777215:e,v(.08,.17),.24,{drag:0,s1:.02})}},()=>this.kill(r))}puff(t,e,n,s=.6,r=1.9,a=.9,o=!1,l=.65){const c=new Gt({map:dt.smoke,color:n,transparent:!0,opacity:0,depthWrite:!1,blending:o?kt:Zn}),h=new tt(new Qt(1,1),c);h.position.copy(t),h.scale.setScalar(s),h.renderOrder=o?21:14;const f=v(-2.2,2.2);this.scene.add(h),this.job(a,(u,p)=>{h.position.addScaledVector(e,p),e.multiplyScalar(1-p*1.1),h.scale.setScalar(s+(r-s)*jt(u)),c.opacity=(u<.15?u/.15:1-(u-.15)/.85)*l,this.face(h),h.rotation.z+=f*p},()=>this.kill(h))}doubleShockwave(t,e,n=3.8){const s=this.ground(t),r=this.decal(dt.shockwave,16777215,s,.35,.95,v(0,6),!0);this.job(.42,a=>{r.scale.setScalar(.35+n*.72*jt(a)),r.material.opacity=.95*(1-a)},()=>this.kill(r)),this.later(.06,()=>{const a=this.decal(dt.shockwave,e,s,.45,.92,v(0,6),!0);this.job(.62,o=>{a.scale.setScalar(.45+n*1.15*jt(o)),a.material.opacity=.92*(1-o)},()=>this.kill(a))})}persistentDecal(t,e,n,s=3,r=2.2,a=!0,o=.85){const l=this.ground(n),c=this.decal(t,e,l,s*.25,o,v(0,6),a);return this.job(r,h=>{const f=Math.min(1,h/.12);c.scale.setScalar(s*(.25+.75*jt(f))),c.material.opacity=h<.45?o:o*(1-(h-.45)/.55)},()=>this.kill(c)),c}aftermath(t,e,n,s=1.55){const r=this.ground(t),a=String(e||"").toUpperCase();this.job(s,o=>{const l=1-o;if(!(Math.random()>.65*l+.15))if(a==="FUOCO")this.add.emit(z(r.x+v(-1.1,1.1),v(.08,.4),r.z+v(-.9,.9)),z(v(-.4,.4),v(1,2.5),v(-.4,.4)),Math.random()<.45?16765024:16734750,v(.06,.15),v(.5,1),{drag:.7}),Math.random()<.28&&this.puff(z(r.x+v(-.7,.7),v(.15,.5),r.z+v(-.6,.6)),z(v(-.3,.3),v(.7,1.4),v(-.3,.3)),2498074,.45,1.5,1,!1,.48*l);else if(a==="ACQUA"||a==="GHIACCIO"||a==="FROST")this.norm.emit(z(r.x+v(-1.2,1.2),v(.05,.4),r.z+v(-1,1)),z(v(-.4,.4),v(.25,.75),v(-.4,.4)),10283263,v(.18,.36),v(.6,1.1),{drag:1.5}),this.add.emit(z(r.x+v(-1,1),v(.1,.9),r.z+v(-.9,.9)),z(v(-.3,.3),v(-.4,.3),v(-.3,.3)),15268863,v(.05,.12),v(.4,.8));else if(a==="ELETTRO")Math.random()<.55&&this.add.emit(z(r.x+v(-1.2,1.2),v(.05,.5),r.z+v(-1,1)),z(v(-1.6,1.6),v(.8,2.8),v(-1.6,1.6)),Math.random()<.5?16318328:5626111,v(.05,.13),v(.18,.4),{g:4});else if(a==="LUCE")this.add.emit(z(r.x+v(-1.1,1.1),v(.1,.8),r.z+v(-.9,.9)),z(v(-.2,.2),v(.6,1.5),v(-.2,.2)),Math.random()<.5?16774864:16765544,v(.06,.14),v(.6,1.1));else if(a==="VENTO"){const c=o*14+v(0,6.28),h=v(.5,1.5);this.norm.emit(z(r.x+Math.cos(c)*h,v(.1,.9),r.z+Math.sin(c)*h),z(-Math.sin(c)*2.2,v(.3,.9),Math.cos(c)*2.2),Math.random()<.5?9132587:6187834,v(.09,.16),v(.45,.85))}else a==="TERRA"||a==="BESTIA"?Math.random()<.35&&this.puff(z(r.x+v(-.9,.9),v(.1,.4),r.z+v(-.8,.8)),z(v(-.4,.4),v(.35,.9),v(-.4,.4)),6179382,.5,1.5,.95,!1,.42*l):(this.norm.emit(z(r.x+v(-1.1,1.1),v(.1,.6),r.z+v(-.9,.9)),z(v(-.3,.3),v(.5,1.3),v(-.3,.3)),1970216,v(.14,.28),v(.6,1.1),{drag:.9}),this.add.emit(z(r.x+v(-1,1),v(.1,.7),r.z+v(-.9,.9)),z(v(-.3,.3),v(.6,1.6),v(-.3,.3)),n,v(.05,.12),v(.5,.9)))})}firePlume(t,e,n,s=5.5){const r=new Qt(e,n,1,1);r.translate(0,n*.42,0);const a=new ze({transparent:!0,depthWrite:!1,blending:kt,side:xe,uniforms:{t:{value:v(0,12)},o:{value:0},spd:{value:s},seed:{value:v(0,50)}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`${is}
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
          // Organic swaying teardrop/tongue profile — wider at base, flickering jagged licks at top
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
        }`}),o=new tt(r,a);return o.position.copy(t),o.renderOrder=25,o.userData.bill=!0,this.scene.add(o),o}slashRibbon(t,e,n,s,r,a,o){const l=new Pi(e*.52,e,28,1,-Math.PI*.62,Math.PI*1.24),c=new ze({transparent:!0,depthWrite:!1,blending:kt,side:xe,uniforms:{c1:{value:new Lt(n)},c2:{value:new Lt(s)},p:{value:0},o:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform vec3 c1; uniform vec3 c2; uniform float p; uniform float o; varying vec2 vUv;
        void main(){
          float r = length(vUv - vec2(0.5)) * 2.0;
          float ang = atan(vUv.y - 0.5, vUv.x - 0.5);
          float edge = smoothstep(0.48, 0.85, r) * (1.0 - smoothstep(0.88, 1.0, r));
          float sweep = smoothstep(p - 0.55, p, (ang + 2.0) / 4.0) * (1.0 - smoothstep(p, p + 0.25, (ang + 2.0) / 4.0));
          float a = edge * sweep * o;
          if (a < 0.01) discard;
          vec3 col = mix(c1, c2, smoothstep(0.72, 0.92, r));
          gl_FragColor = vec4(col * 1.8 * a, a);
        }`}),h=new tt(l,c);return h.position.copy(t),h.rotation.set(r,a,o),h.renderOrder=25,this.scene.add(h),h}ground(t){return z(t.x,0,t.z)}async fx_rock_eruption(t){await this.windup(t.from,14721104,"TERRA",.14),Oe.attack("TERRA",(t.atk||1200)/1100),this.later(.32,()=>{this.persistentDecal(dt.crack,14260808,t.to,3.4,2.25,!0,.85),this.persistentDecal(dt.scorch,1708554,t.to,3.2,2.25,!1,.78),this.aftermath(t.to,"TERRA",14721104,1.55)});const e=this.ground(t.from),n=this.ground(t.to),s=n.clone().sub(e),r=s.length();s.normalize();const a=14721104,o=this.decal(dt.crack,16747056,e,.5,1,v(0,6));this.lightPulse(e.clone().setY(.4),16744496,18,.5,1),this.smoke(e,4,5916210,1,1.1,.5),this.shake=.25,await this.job(.32,x=>{o.scale.setScalar(.5+2.2*jt(x));for(let m=0;m<4;m++)this.norm.emit(e.clone().add(z(v(-.8,.8),.05,v(-.8,.8))),z(v(-.3,.3),v(.5,1.5),v(-.3,.3)),9072720,v(.1,.2),.7,{g:2})});const l=8,c=this.spikes,h=[];c.count=0;for(let x=0;x<l;x++){const m=(x+1)/(l+1),d=e.clone().addScaledVector(s,r*m).add(z(v(-.25,.25),0,v(-.25,.25)));h.push({p:d,t:m,h:.45+m*.5,r:z(v(-.35,.35),v(0,6),v(-.35,.35))})}const f=[];await this.job(.42,x=>{c.count=h.length,h.forEach((m,d)=>{const S=Math.max(0,Math.min(1,(x-m.t*.8)/.25));S>0&&!m.done&&(m.done=1,this.debrisBurst(m.p,3,2.2,.8),f.push(this.decal(dt.crack,9067056,m.p,.9,.8,v(0,6),!1)),this.shake=Math.max(this.shake,.18));const M=m.h*(S<1?jt(S)*1.15:1);this.setInst(c,d,m.p,m.r,{x:.8,y:Math.max(.001,M),z:.8})}),c.instanceMatrix.needsUpdate=!0});const u=[];for(let x=0;x<9;x++){const m=x/9*6.28,d=x===0?0:v(.35,.7);u.push({p:n.clone().add(z(Math.cos(m)*d,0,Math.sin(m)*d)),r:z(Math.sin(m)*.45*(x?1:0),v(0,6),-Math.cos(m)*.45*(x?1:0)),h:x?v(.9,1.4):1.9})}c.count=l+u.length;const p=this.decal(dt.crack,16742944,n,3.4,1,v(0,6)),g=this.decal(dt.scorch,1707784,n,3,.85,0,!1);this.impactCore(t.to,a,1.1,.85),this.debrisBurst(t.to.clone().setY(.3),40,5,1.5),this.smoke(n,7,6179382,1.6,1.8,.7);for(let x=0;x<40;x++)this.add.emit(n.clone().add(z(v(-.6,.6),v(0,1),v(-.6,.6))),z(v(-2,2),v(2,5),v(-2,2)),Math.random()<.5?16752704:16769184,v(.05,.1),v(.5,1),{g:6,drag:.5});await this.job(.16,x=>{u.forEach((m,d)=>this.setInst(c,l+d,m.p,m.r,{x:1.05,y:m.h*jt(x),z:1.05})),c.instanceMatrix.needsUpdate=!0}),this.job(1.5,x=>{const m=x<.55?1:1-jt((x-.55)/.45);h.forEach((d,S)=>this.setInst(c,S,d.p.clone().setY(-(1-m)*.6),d.r,{x:.8,y:Math.max(.001,d.h*m),z:.8})),u.forEach((d,S)=>this.setInst(c,l+S,d.p.clone().setY(-(1-m)*.9),d.r,{x:1.05,y:Math.max(.001,d.h*m),z:1.05})),c.instanceMatrix.needsUpdate=!0,p.material.color.setRGB(1-x*.6,.48*(1-x),.12*(1-x)),o.material.opacity=1-x,p.material.opacity=1-x*x,f.forEach(d=>d.material.opacity=.8*(1-x))},()=>{c.count=0,[o,p,g,...f].forEach(x=>this.kill(x))}),this.later(1.2,()=>this.fadeKill(g,.8,.85))}async fx_tidal_wave(t){await this.windup(t.from,4172031,"ACQUA",.14),Oe.attack("ACQUA",(t.atk||1200)/1100),this.later(.32,()=>{this.persistentDecal(dt.frost,6080767,t.to,3.4,2.2,!0,.72),this.aftermath(t.to,"ACQUA",4172031,1.5)});const e=this.ground(t.from),n=this.ground(t.to),s=n.clone().sub(e).normalize(),r=z(s.z,0,-s.x),a=4172031;await this.job(.35,(x,m)=>{for(let d=0;d<10;d++){const S=x*18+d*.63,M=1.1-x*.5;this.add.emit(e.clone().add(z(Math.cos(S)*M,x*2+v(0,.4),Math.sin(S)*M)),z(0,1.2,0),d%3?a:14677759,v(.08,.16),.5,{drag:1})}});const o=new Qt(2.8,1.8,40,20),l=o.attributes.position;for(let x=0;x<l.count;x++){const m=l.getY(x)/1.8+.5;l.setZ(x,Math.sin(m*Math.PI*.9)*.9*m-m*m*.4),l.setY(x,(m-.5)*1.8+.9)}o.computeVertexNormals();const c=new ze({uniforms:{t:{value:0},o:{value:0},c:{value:new Lt(a)}},transparent:!0,depthWrite:!1,side:xe,vertexShader:"varying vec2 vUv; uniform float t; void main(){ vUv=uv; vec3 p=position; p.z+=sin(uv.x*9.+t*6.)*.08*uv.y; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }",fragmentShader:`uniform float t,o; uniform vec3 c; varying vec2 vUv; ${is}
        void main(){ float n=fbm(vec2(vUv.x*5.,vUv.y*3.-t*2.)); float foam=smoothstep(.62,.9,n+vUv.y*.45); float edge=smoothstep(0.,.12,vUv.x)*smoothstep(1.,.88,vUv.x);
          float a=(.55+.45*n)*edge*smoothstep(1.02,.7,vUv.y+ (n-.5)*.3)*o; vec3 col=mix(c*.55,c*1.2,vUv.y)+vec3(foam)*1.1; gl_FragColor=vec4(col,a); }`}),h=new tt(o,c);h.renderOrder=23,this.scene.add(h),h.lookAt(h.position.clone().sub(s));const f=e.clone().addScaledVector(s,.3),u=e.distanceTo(n);await this.job(.5,(x,m)=>{const d=Rr(Math.min(1,x*1.15));h.position.copy(f).addScaledVector(s,(u-.2)*d),h.scale.set(.7+.6*x,.6+.9*x,1),c.uniforms.o.value=Math.min(1,x*3),c.uniforms.t.value+=m;for(let S=0;S<6;S++)this.add.emit(h.position.clone().addScaledVector(r,v(-1.3,1.3)).add(z(0,v(1.2,2.4)*h.scale.y*.9,0)),s.clone().multiplyScalar(v(1,3)).add(z(0,v(0,1.5),0)),15268863,v(.05,.12),.6,{g:4})}),this.impactCore(t.to,a,1.1,.7);for(let x=0;x<90;x++){const m=z(v(-1.6,1.6),v(2.5,6.5),v(-1.6,1.6));this.norm.emit(t.to.clone().add(z(v(-.3,.3),-.3,v(-.3,.3))),m,Math.random()<.4?16777215:8177919,v(.06,.14),v(.8,1.3),{g:9,drag:.3})}const p=this.bill(t.to.clone().add(z(0,.6,0)),2.6,12577023,2783952,1,1,2.4);p.scale.y=3.4,this.job(.7,(x,m)=>{p.material.uniforms.o.value=1-x,p.material.uniforms.t.value+=m*2,p.scale.set(2.6*(1+x*.5),3.4*(1+x),1),this.face(p)},()=>this.kill(p));for(let x=0;x<3;x++)this.later(x*.15,()=>{const m=this.decal(dt.ring,10476799,n,.3,.9);this.job(.9,d=>{m.scale.setScalar(.3+4*jt(d)),m.material.opacity=.9*(1-d)},()=>this.kill(m))});const g=this.decal(dt.scorch,866918,n,3.2,.8,0,!1);this.later(.9,()=>this.fadeKill(g,1,.8)),this.job(.45,(x,m)=>{c.uniforms.o.value=1-x,c.uniforms.t.value+=m,h.scale.y*=.97,h.position.addScaledVector(s,m*1.2)},()=>this.kill(h)),this.later(.15,()=>this.smoke(n,4,10139856,1.4,1.4,.5)),await this.wait(.1)}tendril(t,e,n,s=.07){const r=t.clone().lerp(e,.5).add(z(v(-1,1),v(1,2),v(-1,1))),a=new jr([t,t.clone().lerp(r,.5).add(z(v(-.4,.4),.3,v(-.4,.4))),r,e]),o=new ii(a,40,s,6,!1);o.attributes.position;const l=new ze({uniforms:{k:{value:0},c:{value:new Lt(n)},t:{value:0},o:{value:1}},transparent:!0,depthWrite:!1,blending:kt,vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float k,t,o; uniform vec3 c; varying vec2 vUv; ${is} void main(){ if(vUv.x>k) discard; float n=fbm(vec2(vUv.x*12.-t*3.,vUv.y*3.)); float tip=smoothstep(k-.08,k,vUv.x);
        vec3 col=c*(.5+n*1.4)+vec3(.9,.7,1.)*tip*1.5; gl_FragColor=vec4(col*o*(.6+.4*sin(vUv.y*6.28*2.)),1.); }`}),c=new tt(o,l);return c.renderOrder=23,this.scene.add(c),c}async fx_shadow_tendrils(t){await this.windup(t.from,10178047,"BUIO",.14),Oe.attack("BUIO",(t.atk||1200)/1100),this.later(.34,()=>{this.persistentDecal(dt.voidDecal,9976063,t.to,3.8,2.4,!0,.9),this.aftermath(t.to,"BUIO",10178047,1.7)});const e=this.ground(t.from),n=this.ground(t.to),s=t.variant==="eclipse"?12593256:10178047,r=this.decal(dt.voidDecal,2492482,e,.2,.95,v(0,6),!1),a=this.decal(dt.ring,s,e,.3,.95);this.converge(t.from,8005848,55,1.7,.32,16728200),await this.job(.32,p=>{r.scale.setScalar(.2+2.6*jt(p)),r.rotation.z+=.06,a.scale.setScalar(.3+2.4*jt(p)),a.material.opacity=1-p*.4;for(let g=0;g<4;g++)this.norm.emit(e.clone().add(z(v(-1,1),v(0,.5),v(-1,1))),z(v(-.4,.4),v(.4,1.4),v(-.4,.4)),1049630,v(.28,.55),.85)});const o=[];for(let p=0;p<7;p++){const g=p%3===0?16724080:p%2?10178047:2754634,x=this.tendril(t.from.clone().add(z(v(-.5,.5),v(-.35,.45),v(-.3,.3))),t.to.clone().add(z(v(-.5,.5),v(-.4,.5),v(-.3,.3))),g,v(.055,.105));o.push({m:x,d:p*.038})}const l=new tt(new Un(.62,20,16),new Gt({color:393486}));l.position.copy(t.to),l.scale.setScalar(.01),l.renderOrder=23,this.scene.add(l);const c=new tt(new aa(.95,.065,10,36),new Gt({color:s,transparent:!0,opacity:0,blending:kt,depthWrite:!1}));c.position.copy(t.to),c.rotation.x=Math.PI*.42,c.renderOrder=24,this.scene.add(c),await this.job(.48,(p,g)=>{o.forEach(m=>{const d=Math.max(0,Math.min(1,(p-m.d)/.55));m.m.material.uniforms.p.value=jt(d)});const x=Math.max(0,(p-.35)/.65);l.scale.setScalar(.01+jt(x)*1.15),c.scale.setScalar(1.8-jt(x)*.95),c.material.opacity=x*.95,c.rotation.z+=g*5;for(let m=0;m<4;m++){const d=v(0,6.28),S=v(.8,2);this.add.emit(t.to.clone().add(z(Math.cos(d)*S,v(-.4,.9),Math.sin(d)*S)),z(-Math.cos(d)*2.2,v(.3,1.1),-Math.sin(d)*2.2),Math.random()<.35?16730248:12087551,v(.07,.14),.55)}});const h=this.decal(dt.voidDecal,1442600,n,3.6,.95,v(0,6),!1),f=this.decal(dt.crack,14170367,n,3.4,1,v(0,6)),u=this.bill(t.to,2.9,13648127,1180452,1,.95,2.2);this.impactCore(t.to,s,1.25,.68),this.smoke(n,7,1180704,1.5,1.7,.75);for(let p=0;p<80;p++){const g=v(0,6.28),x=v(1.5,5.2);this.add.emit(t.to.clone().add(z(v(-.3,.3),v(-.3,.4),v(-.3,.3))),z(Math.cos(g)*x,v(.6,3.2),Math.sin(g)*x),p%3===0?16728200:12085503,v(.07,.15),v(.55,1.1),{drag:1.6})}this.job(1.15,(p,g)=>{l.scale.setScalar(Math.max(.001,(1-p*1.4)*1.15)),c.scale.setScalar(.85+jt(p)*3.2),c.material.opacity=(1-p)*.9,c.rotation.z+=g*7,u.material.uniforms.o.value=(1-p)*.95,u.material.uniforms.t.value+=g*2.4,u.scale.setScalar(2.9+p*1.4),this.face(u),o.forEach(x=>x.m.material.uniforms.o.value=Math.max(0,1-p*1.6)),r.material.opacity=.95*(1-p),h.material.opacity=.95*(1-p),a.material.opacity=(1-p)*.6,f.material.opacity=1-p},()=>{o.forEach(p=>this.kill(p.m)),[l,c,u,r,h,a,f].forEach(p=>this.kill(p))}),await this.wait(.14)}async fx_feral_claws(t){await this.windup(t.from,7328330,"BESTIA",.14),Oe.attack("BESTIA",(t.atk||1200)/1100),this.later(.28,()=>{this.persistentDecal(dt.crack,7328330,t.to,3,2.1,!0,.78),this.aftermath(t.to,"BESTIA",7328330,1.5)});const e=8257354,n=t.from,s=this.ground(t.to),r=this.bill(n.clone().add(z(0,-.1,0)),2.6,4173344,14221200,1,0,2.5);r.scale.y=3.4,await this.job(.34,(c,h)=>{r.material.uniforms.o.value=c*.8,r.material.uniforms.t.value+=h*3,this.face(r);for(let f=0;f<5;f++)this.add.emit(n.clone().add(z(v(-.6,.6),v(-.8,.6),v(-.3,.3))),z(0,v(1.5,3),0),e,v(.06,.14),.5,{drag:.5})}),this.fadeKill(r,.5,.8);const a=[-.6,.05,.7];for(let c=0;c<3;c++)this.later(c*.07,()=>{const h=new Gt({map:dt.slash,color:c===1?16777215:e,transparent:!0,blending:kt,depthWrite:!1,side:xe}),f=new tt(new Qt(3.4,.85),h);f.position.copy(t.to).add(z(0,.1,0)),f.renderOrder=25,this.face(f),f.rotateZ(a[c]+Math.PI*.1),this.scene.add(f),this.shake=Math.max(this.shake,.45+c*.1),this.lightPulse(t.to,e,30,.25,c%2);for(let u=0;u<24;u++){const p=z(v(-1,1),v(-.3,1),v(-1,1)).multiplyScalar(4);this.add.emit(t.to.clone(),p,u%2?16777215:e,v(.05,.1),v(.3,.6),{g:5,drag:1})}this.job(.35,u=>{h.opacity=1-u*u,f.scale.set(.4+.9*jt(Math.min(1,u*3)),1-u*.6,1)},()=>this.kill(f))});await this.wait(.2),this.impactCore(t.to,e,.9,.8);const o=this.decal(dt.claws,2759178,s,2.4,.9,v(-.4,.4),!1),l=this.decal(dt.claws,e,s,2.4,.8,o.rotation.z);this.job(1.2,c=>{l.material.opacity=.8*(1-c)},()=>this.kill(l)),this.later(1,()=>this.fadeKill(o,.9,.9));for(let c=0;c<26;c++)this.norm.emit(t.to.clone().add(z(v(-.4,.4),v(-.2,.4),v(-.3,.3))),z(v(-2,2),v(.5,3),v(-2,2)),Math.random()<.5?3828256:10157920,v(.05,.1),v(.8,1.3),{g:4,drag:.8});await this.wait(.08)}async shardVolley(t,e,n,s,r=.32){const a=this.shards,o=a.count;a.count=Math.min(96,o+n);const l=[];for(let p=0;p<n;p++)l.push({s:t.clone().add(z(v(-.6,.6),v(-.3,.7),v(-.4,.4))),e:e.clone().add(z(v(-.35,.35),v(-.4,.4),v(-.25,.25))),d:v(0,.35),sc:v(.8,1.6)});const c=new Tn,h=z(0,1,0),f=new le,u=new P;return await this.job(r+.35,p=>{const g=p*(r+.35);l.forEach((x,m)=>{const d=Math.max(0,Math.min(1,(g-x.d)/r)),S=x.s.clone().lerp(x.e,Rr(d)*.6+d*.4).add(z(0,Math.sin(d*Math.PI)*.3,0));c.setFromUnitVectors(h,x.e.clone().sub(x.s).normalize()),u.setScalar(d>0?x.sc:.001),f.compose(S,c,u),a.setMatrixAt(o+m,f),d>0&&d<1&&this.add.emit(S,z(0,0,0),s,.12,.25,{s1:.01})}),a.instanceMatrix.needsUpdate=!0}),()=>{a.count=o}}async fx_frost_shards(t){await this.windup(t.from,8448255,"GHIACCIO",.13),Oe.attack("GHIACCIO",(t.atk||1200)/1100);const e=this.ground(t.from),n=this.ground(t.to),s=n.clone().sub(e),r=s.length();s.normalize();const a=this.bill(t.from,2.4,15269119,2787544,1,0,2.2),o=this.decal(dt.frost,11072767,e,.35,.85,v(0,6));this.smoke(e,5,13167871,1.35,1.1,.32),await this.job(.26,(A,R)=>{this._iceMat&&(this._iceMat.uniforms.uTime.value+=R),a.material.uniforms.o.value=A*.75,a.material.uniforms.t.value+=R*2,this.face(a),o.scale.setScalar(.35+jt(A)*2);for(let L=0;L<4;L++)this.snow.emit(t.from.clone().add(z(v(-1,1),v(-.5,.9),v(-.6,.6))),z(v(-.4,.4),v(.1,.6),v(-.4,.4)),L%2?16777215:9496831,v(.16,.3),.75,{drag:1.4});Math.random()<.6&&this.stars.emit(t.from.clone().add(z(v(-.8,.8),v(-.3,.8),v(-.5,.5))),z(0,.3,0),15268863,v(.18,.32),.45)}),this.fadeKill(a,.4,.75),this.fadeKill(o,.4,.85);const l=this.shards,c=l.count,h=6,f=[];for(let A=0;A<h;A++){const R=(A+1)/(h+1),L=e.clone().addScaledVector(s,r*R).add(z(v(-.28,.28),0,v(-.28,.28)));f.push({p:L,t:R,s:v(.55,.95),r:z(v(-.25,.25),v(0,6),v(-.25,.25))})}l.count=Math.min(96,c+h),this.job(.34,(A,R)=>{this._iceMat&&(this._iceMat.uniforms.uTime.value+=R),f.forEach((E,w)=>{if(c+w>=96)return;const D=Math.max(0,Math.min(1,(A-E.t*.62)/.32));this.setInst(l,c+w,E.p,E.r,{x:E.s*.75,y:Math.max(.001,E.s*1.15*jt(D)),z:E.s*.75})}),l.instanceMatrix.needsUpdate=!0;const L=t.from.clone().lerp(t.to,jt(A));this.norm.emit(L.clone().add(z(v(-.4,.4),v(-.2,.4),v(-.3,.3))),z(v(-.4,.4),v(.1,.5),v(-.4,.4)),14218495,v(.55,1.05),.85,{s1:1.4,drag:1.5}),this.snow.emit(L.clone().add(z(v(-.5,.5),v(-.3,.5),v(-.4,.4))),s.clone().multiplyScalar(1.8).add(z(v(-.6,.6),v(-.2,.5),v(-.6,.6))),14219519,v(.16,.28),.65)});const u=24,p=Math.min(96-u,c+h);l.count=Math.min(96,p+u);const g=[];for(let A=0;A<u;A++)g.push({s:t.from.clone().add(z(v(-.7,.7),v(-.3,.8),v(-.4,.4))),e:t.to.clone().add(z(v(-.45,.45),v(-.4,.5),v(-.3,.3))),d:v(0,.22),sc:v(.85,1.48)});const x=new Tn,m=z(0,1,0),d=new le,S=new P;await this.job(.56,(A,R)=>{this._iceMat&&(this._iceMat.uniforms.uTime.value+=R);const L=A*.56;g.forEach((E,w)=>{if(p+w>=96)return;const D=Math.max(0,Math.min(1,(L-E.d)/.28)),H=E.s.clone().lerp(E.e,Rr(D)*.6+D*.4).add(z(0,Math.sin(D*Math.PI)*.25,0));x.setFromUnitVectors(m,E.e.clone().sub(E.s).normalize()),S.setScalar(D>0&&D<1?E.sc:.001),d.compose(H,x,S),l.setMatrixAt(p+w,d),D>.05&&D<.95&&Math.random()<.45&&this.stars.emit(H,z(v(-.2,.2),v(-.1,.2),v(-.2,.2)),15268863,v(.12,.24),.32)}),l.instanceMatrix.needsUpdate=!0}),this.impactCore(t.to,4769023,.78,.58,!0),this.lightPulse(t.to,6347007,42,.6,0),this.persistentDecal(dt.frost,12121343,t.to,3.8,2.5,!0,.92),this.persistentDecal(dt.crack,7396607,t.to,3.4,2.2,!0,.85),this.aftermath(t.to,"GHIACCIO",7396607,1.7);const M=[];for(let A=0;A<16;A++){const R=A/16*6.28+v(-.1,.1),L=A<4?v(.22,.42):v(.5,1.05);M.push({p:n.clone().add(z(Math.cos(R)*L,0,Math.sin(R)*L)),r:z(Math.sin(R)*.42,R,-Math.cos(R)*.42),s:A<4?v(1.35,1.85):v(.95,1.45)})}const y=Math.min(96-M.length,c+h);l.count=Math.min(96,y+M.length);const I=this.bill(t.to.clone().setY(.85),2.5,4770047,1067152,1,.34,2.1);this.smoke(n,7,13955839,1.65,1.6,.35);for(let A=0;A<55;A++){const R=v(0,6.28),L=v(.9,4.2);this.snow.emit(t.to.clone().add(z(v(-.6,.6),v(-.4,.8),v(-.5,.5))),z(Math.cos(R)*L,v(.4,2.6),Math.sin(R)*L),A%3===0?16777215:8447743,v(.24,.46),v(.85,1.45),{g:.8,drag:1.4})}for(let A=0;A<36;A++){const R=v(0,6.28),L=v(1.5,5.2);this.stars.emit(t.to.clone().add(z(v(-.4,.4),v(-.3,.6),v(-.4,.4))),z(Math.cos(R)*L,v(.8,3.4),Math.sin(R)*L),16777215,v(.18,.36),v(.45,.95),{g:2.2,drag:1.2})}await this.job(.32,(A,R)=>{this._iceMat&&(this._iceMat.uniforms.uTime.value+=R),M.forEach((L,E)=>{y+E<96&&this.setInst(l,y+E,L.p,L.r,{x:L.s*.8,y:L.s*1.25*jt(A),z:L.s*.8})}),l.instanceMatrix.needsUpdate=!0,I.material.uniforms.t.value+=R*1.8,this.face(I)}),this.later(.65,()=>{l.count=c,this.debrisBurst(t.to.clone().setY(.5),24,4.8,1.2,this.shards),this.shake=Math.max(this.shake,.28);for(let A=0;A<40;A++){const R=v(0,6.28),L=v(1.2,4.6);this.stars.emit(t.to.clone().add(z(v(-.6,.6),v(-.5,.7),v(-.4,.4))),z(Math.cos(R)*L,v(.6,3.2),Math.sin(R)*L),A%2?16777215:8448255,v(.14,.28),v(.5,.9),{g:4.5,drag:.8})}}),this.job(1.4,(A,R)=>{this._iceMat&&(this._iceMat.uniforms.uTime.value+=R),I.material.uniforms.o.value=.82*(1-A),I.material.uniforms.t.value+=R*1.2,this.face(I)},()=>this.kill(I)),await this.wait(.08)}async fx_dardo(t){await this.windup(t.from,t.color||10186239,t.variant==="frost"?"GHIACCIO":t.variant==="dawn"?"LUCE":"BUIO",.14),Oe.attack(t.variant==="frost"?"GHIACCIO":t.variant==="dawn"?"LUCE":"BUIO",(t.atk||1200)/1100),this.later(.28,()=>this.aftermath(t.to,t.variant==="frost"?"GHIACCIO":t.variant==="dawn"?"LUCE":"BUIO",t.color||10186239,1.45));const e=t.color,n=t.variant==="dawn",s=t.variant==="frost",r=t.to.clone().sub(t.from).normalize(),a=new tt(new Qt(1,1),new Gt({map:dt.runes,color:e,transparent:!0,blending:kt,depthWrite:!1,side:xe}));if(a.position.copy(t.from).addScaledVector(r,.55),a.lookAt(a.position.clone().add(r)),a.renderOrder=24,this.scene.add(a),this.lightPulse(t.from,e,20,.7,1),await Promise.all([this.converge(a.position,e,70,1.4,.45),this.job(.45,(f,u)=>{a.scale.setScalar(1.6*jt(f)),a.rotateZ(u*3)})]),n)return this.kill(a),this.fx_alba(t);const o=this.bill(t.from,s?.9:1.1,e,16777215,1,1.3,1.5);let l=null;if(s){const f=this.shards;l=f.count,f.count=l+1}const c=new Tn().setFromUnitVectors(z(0,1,0),r),h=new le;await this.job(.24,(f,u)=>{const p=t.from.clone().lerp(t.to,Rr(f)*.5+f*.5);o.position.copy(p),this.face(o),o.material.uniforms.t.value+=u*4,l!=null&&(h.compose(p,c,z(3,3.4,3)),this.shards.setMatrixAt(l,h),this.shards.instanceMatrix.needsUpdate=!0);for(let g=0;g<14;g++)this.add.emit(p.clone().addScaledVector(r,-v(0,.4)).add(z(v(-.06,.06),v(-.06,.06),v(-.06,.06))),r.clone().multiplyScalar(-v(.3,1)),g%3?e:16777215,v(.1,.22),v(.2,.45),{drag:2,s1:.01});a.material.opacity=1-f*.5}),this.kill(o),l!=null&&(this.shards.count=l),this.fadeKill(a,.3),this.impactCore(t.to,e,1.1,.6);for(let f=0;f<40;f++)this.add.emit(t.to.clone(),r.clone().multiplyScalar(v(2,6)).add(z(v(-1.5,1.5),v(-1,1.5),v(-1.5,1.5))),f%2?e:16777215,v(.05,.11),v(.3,.6),{drag:1.5});if(s){const f=this.decal(dt.frost,12579071,this.ground(t.to),2.6,1);this.job(1.3,u=>f.material.opacity=1-u,()=>this.kill(f)),this.debrisBurst(t.to,0,0,0),this.shardVolley(t.to.clone().add(z(0,.3,0)),t.to.clone().addScaledVector(r,1.2).add(z(0,-.6,0)),8,e,.2).then(u=>u())}await this.wait(.08)}shaft(t,e,n,s,r,a){const o=new sn(n,s,1,10,1,!0),l=new ze({uniforms:{t:{value:v(0,9)},o:{value:0},c1:{value:new Lt(r)},c2:{value:new Lt(a)}},transparent:!0,depthWrite:!1,blending:kt,side:xe,vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float t,o; uniform vec3 c1,c2; varying vec2 vUv; ${is} void main(){ float n=fbm(vec2(vUv.x*6.,vUv.y*2.5-t*1.6)); float e=pow(abs(sin(vUv.x*6.2832)),.6); float f=smoothstep(0.,.25,vUv.y)*.9+.1;
        gl_FragColor=vec4(mix(c1,c2,n)*(.3+n*.9)*e*f*o,1.); }`}),c=new tt(o,l);return c.renderOrder=23,this.scene.add(c),this.placeShaft(c,t,e),c}placeShaft(t,e,n){const s=e.clone().add(n).multiplyScalar(.5);t.position.copy(s),t.scale.set(1,e.distanceTo(n),1),t.quaternion.setFromUnitVectors(z(0,1,0),e.clone().sub(n).normalize())}async fx_alba(t){await this.windup(t.from,16770720,"LUCE",.14),Oe.attack("LUCE",(t.atk||1200)/1100),this.later(.3,()=>{this.persistentDecal(dt.runes,16769168,t.to,3.6,2.2,!0,.82),this.aftermath(t.to,"LUCE",16770720,1.6)});const e=16761402,n=16747040,s=16773304,r=this.ground(t.to),a=r.clone().add(z(-.5,7,-.6)),o=this.decal(dt.runes,e,r,.3,0),l=this.decal(dt.ring,n,r,.3,0),c=[];for(let d=0;d<7;d++){const S=d/7*6.283,M=r.clone().add(z(Math.cos(S)*1.5,0,Math.sin(S)*1.1)),y=this.shaft(a.clone().add(z(v(-.5,.5),0,v(-.5,.5))),M,.06,.3+v(0,.15),n,s);c.push({sh:y,a:S})}const h=this.bill(a.clone().add(z(0,-.3,0)),.1,e,n,1,0,2);this.lightPulse(r.clone().setY(2.5),e,14,1.4,1),await this.job(.55,(d,S)=>{const M=jt(d);o.scale.setScalar(.3+3.6*M),o.rotation.z+=S*1.6,o.material.opacity=M*.9,l.scale.setScalar(.3+4.2*M),l.material.opacity=M*.5,c.forEach(y=>{y.sh.material.uniforms.o.value=M*.6,y.sh.material.uniforms.t.value+=S}),h.scale.setScalar(2.2*M),h.material.uniforms.o.value=M*.8,this.face(h);for(let y=0;y<3;y++)this.add.emit(r.clone().add(z(v(-1.6,1.6),.05,v(-1.2,1.2))),z(v(-.1,.1),v(.6,1.6),v(-.1,.1)),Math.random()<.4?s:e,v(.05,.1),1.1,{drag:.4})});const f=this.shaft(a,a.clone().lerp(r,.02),.1,.3,n,s);f.material.uniforms.o.value=1,this.shake=.2,await this.job(.16,(d,S)=>{const M=a.clone().lerp(r,Rr(d));this.placeShaft(f,a,M),f.material.uniforms.t.value+=S*3,c.forEach(y=>y.sh.material.uniforms.o.value=.6+d*.5);for(let y=0;y<8;y++)this.add.emit(M.clone().add(z(v(-.15,.15),v(0,1.2),v(-.15,.15))),z(0,v(-1,1),0),y%2?e:s,v(.08,.16),.35,{drag:2})}),this.impactCore(t.to,e,.95,.8),this.lightPulse(t.to,16765024,48,.8,1);const u=this.decal(dt.star,e,r,.5,1),p=this.decal(dt.scorch,16752688,r,2.6,.95),g=this.decal(dt.crack,16765040,r,2.8,.9,v(0,6)),x=[0,1,2].map(()=>this.decal(dt.ring,n,r,.3,.9)),m=[];for(const d of[1,-1]){const S=new Qt(1,.5).translate(.5,.12,0),M=new Gt({map:dt.wing,color:s,transparent:!0,opacity:0,blending:kt,depthWrite:!1,side:xe}),y=new tt(S,M);y.position.copy(t.to).add(z(0,.15,0)),y.renderOrder=26,this.scene.add(y),m.push({w:y,sgn:d})}for(let d=0;d<46;d++)this.norm.emit(t.to.clone().add(z(v(-.4,.4),v(-.2,.6),v(-.4,.4))),z(v(-2.5,2.5),v(.8,3.6),v(-2.5,2.5)),Math.random()<.5?16771488:16756784,v(.07,.13),v(1,1.7),{g:1.2,drag:1.1});this.smoke(r,4,6965784,1.3,1.6,.6),this.job(.75,(d,S)=>{const M=jt(d);u.scale.setScalar(.5+6*M),u.rotation.z+=S*.8,u.material.opacity=(1-d)*.9,x.forEach((y,I)=>{const A=Math.max(0,d*1.3-I*.15);y.scale.setScalar(.3+(3+I*1.4)*jt(Math.min(1,A))),y.material.opacity=.9*Math.max(0,1-A)}),m.forEach(({w:y,sgn:I})=>{this.face(y),y.scale.set(I*(.6+2.8*M),.6+2.8*M,1),y.material.opacity=(d<.15?d/.15:1-(d-.15)/.85)*.85});for(let y=0;y<3;y++)this.add.emit(t.to.clone().add(z(v(-.6,.6),v(-.5,1),v(-.4,.4))),z(v(-.6,.6),v(1,3),v(-.3,.3)),e,v(.05,.1),.8,{drag:.6})},()=>{[u,...x].forEach(d=>this.kill(d)),m.forEach(({w:d})=>this.kill(d))}),this.job(1.5,(d,S)=>{const M=1-jt(d);f.material.uniforms.o.value=1*M*M,f.scale.x=f.scale.z=1+d*2,c.forEach(y=>{y.sh.material.uniforms.o.value=1.1*M,y.sh.material.uniforms.t.value+=S}),o.material.opacity=.9*M,o.rotation.z+=S,l.material.opacity=.5*M,h.material.uniforms.o.value=.8*M,this.face(h),p.material.color.setRGB(1-d*.75,.63-d*.5,.19-d*.15),p.material.opacity=.95*(1-d*d),g.material.opacity=.9*M,Math.random()<.7&&this.add.emit(r.clone().add(z(v(-1.2,1.2),.05,v(-1,1))),z(v(-.2,.2),v(.5,1.3),v(-.2,.2)),Math.random()<.5?n:e,v(.04,.08),1.2,{drag:.3})},()=>{[o,l,p,g].forEach(d=>this.kill(d)),this.kill(f),c.forEach(d=>this.kill(d.sh)),this.kill(h)}),await this.wait(.3)}async fx_onda(t){await this.windup(t.from,t.color||10178047,"BUIO",.14),Oe.attack("BUIO",(t.atk||1300)/1100),this.later(.3,()=>{this.persistentDecal(dt.voidDecal,t.color||10178047,t.to,3.8,2.2,!0,.85),this.aftermath(t.to,"BUIO",t.color||10178047,1.55)});const e=t.color,n=t.targets||[t.to],s=n.reduce((f,u)=>f.add(u),z(0,0,0)).multiplyScalar(1/n.length),r=t.from.clone().lerp(s,.35).add(z(0,2.4,0)),a=new tt(new Un(.45,24,16),new Gt({color:0}));a.position.copy(r),a.renderOrder=22,this.scene.add(a);const o=this.bill(r,.1,e,9064672,1,.65,2.5);this.lightPulse(r,e,14,1.2,1),await this.job(.5,(f,u)=>{a.scale.setScalar(jt(f)),o.scale.setScalar(1.8*jt(f)),o.material.uniforms.t.value+=u*2,o.position.copy(r).addScaledVector(this.camera.position.clone().sub(r).normalize(),-.05),this.face(o);for(let p=0;p<6;p++){const g=v(0,6.28);this.add.emit(r.clone().add(z(Math.cos(g)*.5,Math.sin(g)*.5,0)),z(Math.cos(g),Math.sin(g),0).multiplyScalar(v(.5,1.5)),e,v(.06,.14),.6,{drag:1})}});const l=new tt(new Pi(.1,1,64,1,0,Math.PI*1.15),new ze({uniforms:{t:{value:0},o:{value:1},c:{value:new Lt(e)}},transparent:!0,depthWrite:!1,blending:kt,side:xe,vertexShader:"varying vec2 vUv; varying vec3 vP; void main(){ vUv=uv; vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float t,o; uniform vec3 c; varying vec3 vP; ${is} void main(){ float r=length(vP.xy); float band=smoothstep(.55,.92,r)*smoothstep(1.,.93,r); float n=fbm(vec2(atan(vP.y,vP.x)*4.-t*5.,r*6.));
        gl_FragColor=vec4((c*(.35+n*.95)+vec3(.8,.6,1.)*pow(band,4.)*.18)*band*o*.8,1.); }`}));l.rotation.x=-Math.PI/2,l.position.copy(this.ground(r)).setY(.5),l.rotation.z=Math.atan2(s.x-r.x,-(s.z-r.z))-Math.PI*.075-Math.PI/2,l.renderOrder=24,this.scene.add(l);const c=this.ground(r).distanceTo(this.ground(s))+1.2,h=new Set;await this.job(.42,(f,u)=>{const p=.3+c*jt(f);l.scale.set(p,p,1),l.material.uniforms.t.value+=u,l.position.y=.4+.4*Math.sin(f*3.14),n.forEach((g,x)=>{!h.has(x)&&this.ground(g).distanceTo(l.position.clone().setY(0))<p&&(h.add(x),this.impactCore(g,e,x?.8:1,.45,!0),this.smoke(this.ground(g),3,656400,1.3,1.4,.7))})}),n.forEach((f,u)=>{h.has(u)||this.impactCore(f,e,.9,.45,!0)}),this.fadeKill(l,.4),this.job(.6,f=>{a.scale.setScalar(1-f),o.material.uniforms.o.value=.65*(1-f)},()=>{this.kill(a),this.kill(o)}),await this.wait(.1)}async fx_velo(t){await this.windup(t.from,t.color||8448096,"BESTIA",.14),Oe.attack("BESTIA",(t.atk||1100)/1100),this.later(.28,()=>this.aftermath(t.to,"BESTIA",t.color||8448096,1.5));const e=t.color,n=this.ground(t.to),s=[];for(let o=0;o<5;o++){const l=o/5*6.28;s.push(n.clone().add(z(Math.cos(l)*1.2,.1,Math.sin(l)*.9)))}this.converge(t.from,e,40,1.1,.35),await this.job(.35,o=>{s.forEach(l=>{for(let c=0;c<2;c++)this.add.emit(l.clone().add(z(0,o*.4,0)),z(v(-.2,.2),v(.2,.6),v(-.2,.2)),e,v(.08,.16),.4)})}),this.shake=.3,this.lightPulse(n.clone().setY(1.2),10157888,30,1.4,1);const r=[];for(let o=0;o<9;o++){const l=this.bill(t.to.clone().add(z(v(-.7,.7),v(-.6,.7),v(-.4,.4))),v(1.4,2.2),9109296,1722888,o%3?1:0,0,2.6);r.push({b:l,s:l.scale.x,v:z(v(-.2,.2),v(.05,.25),v(-.1,.1))})}const a=this.decal(dt.scorch,2775568,n,3.2,0,0,!1);this.impactCore(t.to,e,.8,.35),this.job(1.9,(o,l)=>{r.forEach((c,h)=>{const f=c.b.material.uniforms;f.o.value=(o<.15?o/.15:1-Math.max(0,o-.55)/.45)*(c.b.material.blending===kt?.7:.55),f.t.value+=l*.8,c.b.position.addScaledVector(c.v,l),c.b.scale.setScalar(c.s*(1+o*.6)),this.face(c.b)}),a.material.opacity=Math.min(.8,o*3)*(1-Math.max(0,o-.7)/.3);for(let c=0;c<4;c++)this.add.emit(t.to.clone().add(z(v(-1,1),v(-.8,1),v(-.6,.6))),z(v(-.3,.3),v(-.1,.4),v(-.3,.3)),Math.random()<.5?13172592:7328330,v(.04,.09),v(.6,1.1),{drag:1});Math.random()<.3&&this.norm.emit(t.to.clone().add(z(v(-.4,.4),v(-.2,.4),v(-.2,.2))),z(0,-.5,0),4885008,.07,.9,{g:3})},()=>{r.forEach(o=>this.kill(o.b)),this.kill(a)}),await this.wait(.35)}async fx_light_rays(t){return this.fx_alba(t)}async fx_flames(t){await this.windup(t.from,16738846,"FUOCO",.13),Oe.attack("FUOCO",(t.atk||1200)/1100);const e=this.ground(t.to),n=this.light;n.color.set(16740896);const s=[];for(let o=0;o<4;o++)s.push({m:this.firePlume(t.from,v(1.3,1.9),v(1.6,2.3),v(6.5,9)),lag:o*.08,off:z(v(-.25,.25),v(-.15,.25),v(-.25,.25))});await this.job(.4,(o,l)=>{s.forEach(h=>{const f=Math.max(0,Math.min(1,(o-h.lag)/(1-h.lag))),u=t.from.clone().lerp(t.to,jt(f)).add(h.off);u.y+=Math.sin(f*Math.PI)*.35-.55,h.m.position.copy(u),h.m.material.uniforms.t.value+=l,h.m.material.uniforms.o.value=Math.sin(f*Math.PI)*1.1,h.m.scale.setScalar(.7+Math.sin(f*Math.PI)*.65),this.face(h.m)});const c=t.from.clone().lerp(t.to,jt(o));c.y+=Math.sin(o*Math.PI)*.35,n.position.set(c.x,Math.max(1,c.y),c.z),n.intensity=75*(1-o*.15),this.norm.emit(c.clone().add(z(v(-.3,.3),.35,v(-.3,.3))),z(v(-.4,.4),v(1.1,2.2),v(-.4,.4)),1971472,v(.65,1.2),.95,{s1:1.85,drag:1.2});for(let h=0;h<4;h++)this.sparks.emit(c.clone().add(z(v(-.4,.4),v(-.2,.4),v(-.4,.4))),z(v(-1.4,1.4),v(1.5,4),v(-1.4,1.4)),h%2?16773280:16742424,v(.16,.3),v(.45,.95),{g:-.8,drag:.9})},()=>s.forEach(o=>this.kill(o.m))),this.impactCore(t.to,16734738,.88,.75,!0),this.lightPulse(t.to,16747568,58,.75,0),this.persistentDecal(dt.scorch,1313285,t.to,3.8,2.6,!1,.88),this.persistentDecal(dt.crack,16738328,t.to,3.5,2.4,!0,.92),this.aftermath(t.to,"FUOCO",16738846,1.85);const r=[{m:this.firePlume(e.clone().add(z(0,-.15,0)),2.2,3.3,6.2),s:.95},{m:this.firePlume(e.clone().add(z(-.78,-.1,.3)),1.6,2.5,7.4),s:.85},{m:this.firePlume(e.clone().add(z(.78,-.1,-.22)),1.6,2.6,7.8),s:.86},{m:this.firePlume(e.clone().add(z(.18,-.15,.62)),1.4,2.1,8.6),s:.8}],a=this.decal(dt.ring,16750640,e,.55,.95);this.smoke(e.clone().add(z(0,1.4,0)),8,1971214,1.9,2.1,1.15);for(let o=0;o<60;o++){const l=v(0,6.28),c=v(1,5.2);this.sparks.emit(e.clone().add(z(v(-.7,.7),v(.1,1.3),v(-.7,.7))),z(Math.cos(l)*c,v(1.6,5.2),Math.sin(l)*c),o%3===0?16775368:o%2?16750624:16728584,v(.18,.34),v(.55,1.25),{g:2.2,drag:1.1})}for(let o=0;o<40;o++){const l=v(0,6.28),c=v(.6,3.2);this.add.emit(e.clone().add(z(v(-.9,.9),v(.1,1.6),v(-.9,.9))),z(Math.cos(l)*c,v(2,4.8),Math.sin(l)*c),o%2?16770184:16736784,v(.12,.24),v(.8,1.55),{g:-1.3,drag:1})}await this.job(.62,(o,l)=>{const c=o<.16?jt(o/.16):Math.pow(1-(o-.16)/.84,1.35);r.forEach(h=>{h.m.material.uniforms.t.value+=l,h.m.material.uniforms.o.value=c*.68,h.m.scale.set(h.s*(1+o*.28),h.s*(.6+c*.55),1),this.face(h.m)}),a.scale.setScalar(.55+jt(o)*4.8),a.material.opacity=(1-o)*.9,Math.random()<.9&&this.sparks.emit(e.clone().add(z(v(-.9,.9),v(.2,2.2),v(-.9,.9))),z(v(-.7,.7),v(2,4.6),v(-.7,.7)),Math.random()<.45?16774840:16740376,v(.15,.28),v(.45,.95),{g:-1.1,drag:.9}),Math.random()<.6&&this.norm.emit(e.clone().add(z(v(-.9,.9),v(1.5,2.8),v(-.9,.9))),z(v(-.5,.5),v(1.2,2.4),v(-.5,.5)),1708557,v(.7,1.3),1.3,{s1:2.2})},()=>{r.forEach(o=>this.kill(o.m)),this.kill(a)}),await this.wait(.08)}_boltMesh(t,e,n,s=.07,r=12,a=.42){const o=[];for(let f=0;f<=r;f++){const u=f/r,p=t.clone().lerp(e,u);if(f>0&&f<r){const g=a*Math.sin(u*Math.PI);p.add(z(v(-g,g),v(-g*.7,g*.7),v(-g,g)))}o.push(p)}const l=new jr(o,!1,"centripetal",.08),c=new tt(new ii(l,r*2,s,8,!1),new Gt({color:16777215,transparent:!0,blending:kt,depthWrite:!1})),h=new tt(new ii(l,r*2,s*2.6,8,!1),new Gt({color:n,transparent:!0,blending:kt,depthWrite:!1,opacity:.35}));return c.renderOrder=24,h.renderOrder=23,this.scene.add(c,h),[c,h]}async fx_lightning(t){await this.windup(t.from,8448255,"ELETTRO",.12),Oe.attack("ELETTRO",(t.atk||1200)/1100);const e=this.ground(t.to),n=t.to.clone().add(z(v(-.3,.3),7.8,v(-.3,.3))),s=5822719,r=3700991,a=()=>{const h=[];h.push(...this._boltMesh(n,t.to,s,.036,20,.52)),h.push(...this._boltMesh(n.clone().add(z(v(-.5,.5),0,v(-.5,.5))),t.to,r,.024,16,.62)),h.push(...this._boltMesh(t.from,t.to,s,.028,16,.42));for(let f=0;f<6;f++){const u=v(.18,.82),p=n.clone().lerp(t.to,u),g=p.clone().add(z(v(-2.4,2.4),v(-2,-.3),v(-2,2)));h.push(...this._boltMesh(p,g,s,.018,10,.38))}for(let f=0;f<4;f++){const u=f/4*6.28+v(-.45,.45),p=e.clone().add(z(Math.cos(u)*v(1.8,3.2),.14,Math.sin(u)*v(1.8,3.2)));h.push(...this._boltMesh(e.clone().setY(.18),p,s,.02,10,.28))}return h};let o=a();this.impactCore(t.to,s,.85,.82,!0),this.lightPulse(t.to,15268863,115,.32,0),this.lightPulse(n.clone().setY(3.5),r,80,.35,1),this.persistentDecal(dt.crack,8450303,t.to,3.7,2.2,!0,.92),this.persistentDecal(dt.scorch,790556,t.to,3.2,2.3,!1,.85),this.aftermath(t.to,"ELETTRO",s,1.65);const l=this.decal(dt.ring,s,e,.6,1);for(let h=0;h<65;h++){const f=v(0,6.28),u=v(2.2,7.2);this.sparks.emit(t.to.clone().add(z(v(-.3,.3),v(-.2,.5),v(-.3,.3))),z(Math.cos(f)*u,v(1.2,5),Math.sin(f)*u),h%3===0?16777215:s,v(.16,.3),v(.35,.85),{g:7.2,drag:.5})}for(let h=0;h<28;h++)this.stars.emit(t.to.clone().add(z(v(-.9,.9),v(0,2),v(-.9,.9))),z(v(-1,1),v(.5,2.2),v(-1,1)),15268863,v(.2,.38),v(.3,.65));this.smoke(e,5,1580076,1.35,1.3,.8);let c=0;await this.job(.48,(h,f)=>{c+=f,c>=.075&&h<.82&&(c=0,o.forEach(p=>this.kill(p)),o=a(),h>.32&&h<.52&&(this.shake=Math.max(this.shake,.55),this.lightPulse(t.to,16777215,95,.2,0)));const u=h<.55?.85+Math.sin(h*45)*.15:Math.pow(1-(h-.55)/.45,1.5);o.forEach((p,g)=>p.material.opacity=u*(g%2===0?1:.35)),l.scale.setScalar(.6+jt(h)*4.8),l.material.opacity=(1-h)*.9},()=>{o.forEach(h=>this.kill(h)),this.kill(l)}),await this.wait(.08)}async fx_whirlwind(t){await this.windup(t.from,10481880,"VENTO",.14),Oe.attack("VENTO",(t.atk||1200)/1100),this.later(.28,()=>{this.persistentDecal(dt.shockwave,10481880,t.to,3.4,2.1,!0,.7),this.aftermath(t.to,"VENTO",10481880,1.6)});const e=10481880,n=15269880,s=this.ground(t.to);this.converge(t.from,e,45,1.6,.3,n);const r=new tt(new sn(1.5,.28,3.6,28,1,!0),new ze({uniforms:{t:{value:0},o:{value:0},c1:{value:new Lt(e)},c2:{value:new Lt(n)}},transparent:!0,depthWrite:!1,blending:kt,side:xe,vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float t,o; uniform vec3 c1,c2; varying vec2 vUv; ${is}
          void main(){ float sw=fbm(vec2(vUv.x*8.+vUv.y*5.-t*6., vUv.y*4.-t*2.));
            float band=smoothstep(.35,.85,sw)*smoothstep(0.,.18,vUv.y)*smoothstep(1.,.78,vUv.y);
            gl_FragColor=vec4(mix(c1,c2,band)*band*o*1.35, 1.); }`}));r.position.copy(this.ground(t.from)).setY(1.7),r.renderOrder=23,this.scene.add(r);const a=[];for(let l=0;l<3;l++){const c=new tt(new Qt(2.6,.42),new Gt({map:dt.slash,color:l===1?n:e,transparent:!0,blending:kt,depthWrite:!1,side:xe,opacity:0}));c.position.copy(t.to),c.rotation.set(v(-.3,.3),v(0,3),(l-1)*.55),c.renderOrder=24,this.scene.add(c),a.push(c)}await this.job(.48,(l,c)=>{const h=this.ground(t.from).lerp(s,jt(l));r.position.set(h.x,1.7,h.z),r.rotation.y+=c*11,r.material.uniforms.t.value+=c*2.5,r.material.uniforms.o.value=Math.sin(l*3.14)*1.1;for(let f=0;f<6;f++){const u=l*16+f*1.05,p=.4+f%3*.35;this.add.emit(z(h.x+Math.cos(u)*p,v(.2,2.6),h.z+Math.sin(u)*p),z(-Math.sin(u)*2.5,v(1,2.5),Math.cos(u)*2.5),Math.random()<.4?n:e,v(.07,.15),.45)}}),this.impactCore(t.to,e,1.2,.5),this.lightPulse(t.to,e,45,.5,1);const o=this.decal(dt.ring,e,s,.7,1);await this.job(.45,(l,c)=>{r.position.set(s.x,1.7+l*.8,s.z),r.scale.set(1+l*.7,1+l*.3,1+l*.7),r.rotation.y+=c*14,r.material.uniforms.o.value=(1-l)*1,r.material.uniforms.t.value+=c*3,o.scale.setScalar(.7+jt(l)*4.2),o.material.opacity=1-l,a.forEach((h,f)=>{h.material.opacity=Math.sin(l*3.14),h.scale.setScalar(.7+l*.9),h.rotation.z+=c*(f%2?4:-4)})},()=>{this.kill(r),this.kill(o),a.forEach(l=>this.kill(l))}),await this.wait(.12)}async fx_void_strike(t){await this.windup(t.from,12091647,"BUIO",.14),Oe.attack("BUIO",(t.atk||1200)/1100),this.later(.28,()=>{this.persistentDecal(dt.voidDecal,11563263,t.to,3.3,2.2,!0,.82),this.aftermath(t.to,"BUIO",12091647,1.55)});const e=t.color||12103880,n=5781672,s=this.ground(t.to);this.converge(t.to,n,65,2.2,.35,16777215);const r=new tt(new Un(.55,20,16),new Gt({color:328202}));r.position.copy(t.to),r.scale.setScalar(.01),r.renderOrder=23,this.scene.add(r);const a=this.bill(t.to,.1,14735615,n,1,.9,2.2),o=this.decal(dt.runes,e,s,2.6,0);await this.job(.38,(h,f)=>{const u=jt(h);r.scale.setScalar(u),a.scale.setScalar(2*u),a.material.uniforms.t.value+=f*3,this.face(a),o.material.opacity=u*.85,o.rotation.z-=f*2.4});const l=new tt(new Qt(3.4,.6),new Gt({map:dt.slash,color:15788287,transparent:!0,blending:kt,depthWrite:!1,side:xe}));l.position.copy(t.to),l.rotation.z=.55,l.renderOrder=25,this.scene.add(l),this.impactCore(t.to,e,1.25,.6),this.lightPulse(t.to,n,50,.55,1);const c=this.decal(dt.crack,n,s,3.2,1);await this.job(.5,(h,f)=>{r.scale.setScalar(Math.max(.01,1-h*1.6)),a.scale.setScalar(2+h*2.4),a.material.uniforms.o.value=.9*(1-h),this.face(a),l.scale.set(1+h*.6,Math.max(.05,1-h*.9),1),l.material.opacity=1-h,o.material.opacity=.85*(1-h),o.rotation.z+=f*3,c.material.opacity=1-h},()=>{this.kill(r),this.kill(a),this.kill(l),this.kill(o),this.kill(c)}),await this.wait(.12)}async fx_strike(t){return this.fx_void_strike(t)}async fx_toxic_cloud(t){await this.windup(t.from,7923768,"BESTIA",.14),Oe.attack("BESTIA",(t.atk||1200)/1100);const e=7923768,n=this.ground(t.to),s=[];for(let l=0;l<6;l++){const c=l/6*6.28;s.push(n.clone().add(z(Math.cos(c)*1.25,.1,Math.sin(c)*1)))}await this.job(.3,l=>{const c=t.from.clone().lerp(t.to,jt(l));c.y+=Math.sin(l*Math.PI)*.65,this.puff(c,z(v(-.4,.4),v(.2,.8),v(-.4,.4)),Math.random()<.5?10420016:3708952,.35,1.15,.45,!0,.75);for(let h=0;h<3;h++)this.add.emit(c.clone().add(z(v(-.2,.2),v(-.2,.2),v(-.2,.2))),z(v(-1,1),v(.2,1.5),v(-1,1)),13172560,v(.06,.12),.45,{g:3.5})}),this.impactCore(t.to,e,1.05,.45),this.lightPulse(n.clone().setY(1.1),9109296,50,1.2,0),this.persistentDecal(dt.scorch,2381836,t.to,3.6,2.5,!1,.85),this.persistentDecal(dt.ring,10420024,t.to,3.2,2.2,!0,.78);const r=[];for(let l=0;l<11;l++){const c=this.bill(t.to.clone().add(z(v(-.9,.9),v(-.5,.9),v(-.6,.6))),v(1.5,2.4),10420024,1458696,l%3?1:0,0,2.6);r.push({b:c,s:c.scale.x,v:z(v(-.25,.25),v(.1,.35),v(-.2,.2))})}const a=[],o=new Un(.14,10,8);for(let l=0;l<12;l++){const c=new Gt({color:l%2?13172576:6477864,transparent:!0,opacity:.88}),h=new tt(o,c);h.position.set(n.x+v(-1.4,1.4),.08,n.z+v(-1.2,1.2)),h.renderOrder=22,this.scene.add(h),a.push({m:h,vy:v(.6,1.6),phase:v(0,1),sc:v(.6,1.5)})}this.job(1.65,(l,c)=>{r.forEach(h=>{const f=h.b.material.uniforms;f.o.value=(l<.16?l/.16:1-Math.max(0,l-.55)/.45)*(h.b.material.blending===kt?.72:.6),f.t.value+=c*1.1,h.b.position.addScaledVector(h.v,c),h.b.scale.setScalar(h.s*(1+l*.55)),this.face(h.b)}),a.forEach(h=>{const f=(l*2.2+h.phase)%1;h.m.position.y=.08+f*1.4,h.m.scale.setScalar(h.sc*(f<.85?.5+f*.9:Math.max(.01,(1-f)*6))),h.m.material.opacity=(1-l)*.85}),Math.random()<.8&&this.add.emit(t.to.clone().add(z(v(-1.2,1.2),v(-.5,1.1),v(-.8,.8))),z(v(-.4,.4),v(.2,.9),v(-.4,.4)),Math.random()<.5?13696864:6346784,v(.05,.11),.8)},()=>{r.forEach(l=>this.kill(l.b)),a.forEach(l=>this.kill(l.m))}),await this.wait(.25)}async fx_steel_slash(t){await this.windup(t.from,14215423,"TERRA",.12),Oe.attack("TERRA",(t.atk||1200)/1100);const e=14216447,n=16758856;this.ground(t.to);const s=[this.slashRibbon(t.to,2.1,8960255,16777215,.35,.2,.65),this.slashRibbon(t.to,2.2,13165823,16777215,-.35,-.2,-.75),this.slashRibbon(t.to,2.4,16765040,16777215,.1,0,.05)];await this.job(.36,r=>{s.forEach((a,o)=>{const l=Math.max(0,Math.min(1,(r-o*.16)/.52));a.material.uniforms.p.value=l*1.15,a.material.uniforms.o.value=l>0&&l<1?Math.sin(l*Math.PI)*1.15:0,a.scale.setScalar(.85+l*.4)})}),this.impactCore(t.to,e,1.15,.62),this.lightPulse(t.to,16777215,75,.35,0),this.persistentDecal(dt.crack,12638448,t.to,3,2,!0,.85);for(let r=0;r<70;r++){const a=v(0,6.28),o=v(2.5,7.5);this.add.emit(t.to.clone().add(z(v(-.3,.3),v(-.2,.4),v(-.3,.3))),z(Math.cos(a)*o,v(.8,4.5),Math.sin(a)*o),r%3===0?16777215:r%2?n:16740384,v(.045,.1),v(.4,.9),{g:8.5,drag:.4})}this.job(.35,r=>s.forEach(a=>a.material.uniforms.o.value=(1-r)*.5),()=>s.forEach(r=>this.kill(r))),await this.wait(.1)}async fx_bone_quake(t){await this.windup(t.from,15259824,"TERRA",.14),Oe.attack("TERRA",(t.atk||1200)/1100);const e=this.ground(t.from),n=this.ground(t.to),s=n.clone().sub(e),r=s.length();s.normalize();const a=15259832,o=this.spikes,l=[];for(let h=0;h<7;h++){const f=(h+1)/8;l.push({p:e.clone().addScaledVector(s,r*f).add(z(v(-.25,.25),0,v(-.25,.25))),t:f,h:.5+f*.65,r:z(v(-.3,.3),v(0,6),v(-.3,.3))})}o.count=l.length,await this.job(.36,h=>{l.forEach((f,u)=>{const p=Math.max(0,Math.min(1,(h-f.t*.7)/.28));this.setInst(o,u,f.p,f.r,{x:.7,y:Math.max(.001,f.h*jt(p)),z:.7}),p>.2&&p<.9&&Math.random()<.4&&this.norm.emit(f.p.clone().setY(.2),z(v(-.5,.5),v(.5,1.5),v(-.5,.5)),14208180,.22,.6)}),o.instanceMatrix.needsUpdate=!0});const c=[];for(let h=0;h<10;h++){const f=h/10*6.28;c.push({p:n.clone().add(z(Math.cos(f)*v(.35,.85),0,Math.sin(f)*v(.35,.85))),r:z(Math.sin(f)*.5,f,-Math.cos(f)*.5),h:v(1,1.8)})}o.count=Math.min(24,l.length+c.length),this.impactCore(t.to,a,1.2,.75),this.debrisBurst(t.to.clone().setY(.35),42,5.5,1.45),this.smoke(n,7,4735032,1.6,1.7,.75),this.persistentDecal(dt.crack,15259824,t.to,3.6,2.3,!0,.88),this.persistentDecal(dt.scorch,1709586,t.to,3.2,2.3,!1,.8);for(let h=0;h<45;h++)this.add.emit(n.clone().add(z(v(-.7,.7),v(0,1.1),v(-.7,.7))),z(v(-2.2,2.2),v(1.6,4.4),v(-2.2,2.2)),h%2?16774360:10186984,v(.06,.12),v(.5,1),{g:4.5});await this.job(.18,h=>{c.forEach((f,u)=>{l.length+u<24&&this.setInst(o,l.length+u,f.p,f.r,{x:.95,y:f.h*jt(h),z:.95})}),o.instanceMatrix.needsUpdate=!0}),this.job(1.3,h=>{const f=h<.5?1:1-jt((h-.5)/.5);l.forEach((u,p)=>this.setInst(o,p,u.p.clone().setY(-(1-f)*.5),u.r,{x:.7,y:Math.max(.001,u.h*f),z:.7})),c.forEach((u,p)=>{l.length+p<24&&this.setInst(o,l.length+p,u.p.clone().setY(-(1-f)*.8),u.r,{x:.95,y:Math.max(.001,u.h*f),z:.95})}),o.instanceMatrix.needsUpdate=!0},()=>{o.count=0})}async fx_mutation(t,e=10178047){const n=this.ground(t),s=this.decal(dt.runes,e,n,3.6,0),r=this.decal(dt.ring,16777215,n,2.2,0);this.lightPulse(t,e,55,1.2,0),this.converge(t,e,70,2.2,.45,16777215),await this.job(.55,(a,o)=>{s.material.opacity=Math.min(1,a*2.4),s.rotation.z+=o*3.2,s.scale.setScalar(.8+jt(a)*2.8),r.material.opacity=Math.sin(a*3.14),r.rotation.z-=o*4,r.scale.setScalar(3.2*(1-a*.5));for(let l=0;l<6;l++){const c=a*14+l*1.05,h=1.2*(1-a*.5);this.add.emit(z(n.x+Math.cos(c)*h,a*2.4,n.z+Math.sin(c)*h),z(-Math.cos(c)*.6,1.8,-Math.sin(c)*.6),l%2?16777215:e,v(.09,.18),.55)}}),this.impactCore(t,e,1.4,.55),this.shockwave(n,e,4.6,.8),this.shockwave(n,16777215,3.2,.55),this.fadeKill(s,.65),this.fadeKill(r,.35)}async fx_arcano(t,e,n=11567359){const s=this.ground(t),r=this.decal(dt.runes,n,s.clone().setY(.35),2.4,0);this.lightPulse(t,n,42,.8,0);const a=e&&e.distanceTo(t)>.3,o=a?this.tendril(t.clone().setY(.8),e.clone(),n,.085):null;await this.job(.48,(c,h)=>{r.material.opacity=Math.sin(c*3.14)*1.1,r.rotation.z+=h*3.5,r.scale.setScalar(.8+jt(c)*1.8),o&&(o.material.uniforms.k.value=Math.min(1,c*1.5),o.material.uniforms.t.value+=h*3);for(let f=0;f<4;f++){const u=a?t.clone().lerp(e,c):t.clone();this.add.emit(u.add(z(v(-.4,.4),v(0,.6),v(-.4,.4))),z(v(-.5,.5),v(1,2.5),v(-.5,.5)),Math.random()<.4?16777215:n,v(.07,.16),.55)}});const l=e||t;this.flash(l,n,2.8),this.shockwave(this.ground(l),n,3.4,.65),this.fadeKill(r,.4),o&&this.fadeKill(o,.35)}async fx_insidia(t,e=12591176){const n=this.ground(t),s=this.decal(dt.runes,e,n,2.8,1),r=this.decal(dt.ring,16732272,n,.5,1);this.lightPulse(t,e,55,.75,1),this.shake=Math.max(this.shake,.4);const a=[];for(let o=0;o<6;o++){const l=o/6*6.283,c=new tt(new An(.14,1.3,4),new Gt({color:o%2?e:16736384,transparent:!0,blending:kt,depthWrite:!1}));c.position.set(n.x+Math.cos(l)*.9,.6,n.z+Math.sin(l)*.9),c.rotation.z=Math.cos(l)*.45,c.rotation.x=-Math.sin(l)*.45,c.renderOrder=23,this.scene.add(c),a.push({m:c,a:l})}for(let o=0;o<60;o++){const l=v(0,6.28),c=v(1.5,4.5);this.add.emit(n.clone().setY(.3),z(Math.cos(l)*c,v(1,4),Math.sin(l)*c),Math.random()<.4?16777215:e,v(.07,.16),.6)}await this.job(.55,(o,l)=>{s.rotation.z-=l*4,s.scale.setScalar(1+jt(o)*2.2),s.material.opacity=1-o,r.scale.setScalar(.5+jt(o)*3.8),r.material.opacity=1-o,a.forEach(c=>{const h=.9-o*.65;c.m.position.set(n.x+Math.cos(c.a)*h,.5+o*.6,n.z+Math.sin(c.a)*h),c.m.material.opacity=1-o})},()=>{this.kill(s),this.kill(r),a.forEach(o=>this.kill(o.m))})}async fx_reliquia(t,e,n=7393535){const s=this.ground(e),r=this.tendril(t.clone().setY(.25),e.clone(),n,.06),a=this.decal(dt.runes,n,s.clone().setY(.05),2.2,0);this.lightPulse(e,n,38,.7,0),await this.job(.55,(o,l)=>{r.material.uniforms.k.value=Math.min(1,o*1.6),r.material.uniforms.t.value+=l*3,a.material.opacity=Math.sin(o*3.14),a.rotation.z+=l*4.5,a.scale.setScalar(.6+jt(o)*1.8);for(let c=0;c<4;c++){const h=o*12+c*1.57;this.add.emit(z(s.x+Math.cos(h)*.9,.5+o*1.2,s.z+Math.sin(h)*.9),z(0,1,0),c%2?16777215:n,v(.07,.14),.5)}}),this.flash(e,n,2.5),this.shockwave(s,n,2.6,.55),this.fadeKill(r,.35),this.fadeKill(a,.35)}async fx_formula_load(t,e,n=10186239){const s=this.ground(t),r=this.ground(e),a=this.decal(dt.runes,n,s,2.6,0),o=this.decal(dt.runes,n,r,1.8,0),l=this.tendril(r.clone().setY(.3),t.clone(),n,.07);this.lightPulse(t,n,40,.8,0),await this.job(.55,(c,h)=>{a.material.opacity=Math.sin(c*3.14),a.rotation.z+=h*3.5,o.material.opacity=Math.sin(c*3.14),o.rotation.z-=h*3.5,l.material.uniforms.k.value=Math.min(1,c*1.5),l.material.uniforms.t.value+=h*3;for(let f=0;f<4;f++){const u=r.clone().lerp(t,Math.min(1,c*1.2));this.add.emit(u.add(z(v(-.3,.3),v(.1,.5),v(-.3,.3))),z(0,1.2,0),Math.random()<.4?16777215:n,v(.06,.13),.5)}}),this.flash(t,n,2.6),this.fadeKill(a,.4),this.fadeKill(o,.4),this.fadeKill(l,.4)}async fx_terreno(t=7328330,e=z(0,0,0)){const n=this.decal(dt.ring,t,z(0,.04,0),.8,1),s=this.decal(dt.runes,t,z(0,.03,0),5.5,0);this.lightPulse(z(0,3.2,0),t,55,1.1,0),this.shake=Math.max(this.shake,.28),await this.job(.75,(r,a)=>{n.scale.setScalar(.8+jt(r)*11.5),n.material.opacity=(1-r)*.9,s.material.opacity=Math.sin(r*3.14)*.55,s.rotation.z+=a*1.2;for(let o=0;o<8;o++)this.add.emit(z(v(-3.8,3.8),.1,v(-2.8,2.8)),z(v(-.2,.2),v(1.2,2.8),v(-.2,.2)),Math.random()<.35?16777215:t,v(.08,.18),.9)},()=>{this.kill(n),this.kill(s)})}fx_heal(t){const e=this.ground(t),n=this.decal(dt.ring,7405464,e,.7,.9);this.lightPulse(t,9502634,30,.6,1);for(let s=0;s<42;s++){const r=v(0,6.28),a=v(.15,1);this.add.emit(z(e.x+Math.cos(r)*a,v(.1,.8),e.z+Math.sin(r)*a),z(v(-.2,.2),v(1.4,3.2),v(-.2,.2)),s%3===0?16774320:7405464,v(.07,.16),v(.6,1.1))}this.job(.75,s=>{n.scale.setScalar(.7+jt(s)*2.6),n.material.opacity=.9*(1-s)},()=>this.kill(n))}fx_damage(t,e=16721976){this.flash(t,e,2.6),this.shockwave(this.ground(t),e,2.4,.45),this.shake=Math.max(this.shake,.32);for(let n=0;n<36;n++){const s=v(0,6.28),r=v(1.5,4.5);this.add.emit(t.clone(),z(Math.cos(s)*r,v(.5,3.5),Math.sin(s)*r),n%3===0?16777215:e,v(.07,.16),.5,{g:3})}}async fx_ritual(t,e=14262527){const n=this.ground(t),s=this.decal(dt.runes,16769680,n,3.2,0),r=this.decal(dt.ring,e,n,1.2,0);this.lightPulse(t.clone().setY(1.4),16769680,70,1.1,0),this.shake=Math.max(this.shake,.38),Oe&&Oe.playSummon&&Oe.playSummon("LUCE"),await this.job(.82,(a,o)=>{s.material.opacity=Math.sin(a*3.14)*.95,s.rotation.z+=o*3.2,r.scale.setScalar(1.2+jt(a)*3.6),r.material.opacity=(1-a)*.95;for(let l=0;l<10;l++){const c=v(0,6.28),h=v(.25,1.35*(1-a*.5));this.add.emit(z(n.x+Math.cos(c)*h,.1+a*.5,n.z+Math.sin(c)*h),z(0,v(2.4,5.2),0),l%2?16769680:e,v(.08,.2),.75)}}),this.flash(t.clone().setY(1.1),16773296,3.2),this.shockwave(n,e,3.4,.55),this.fadeKill(s,.35),this.fadeKill(r,.3)}async fx_fusion(t,e,n,s=11555071){const r=this.ground(t||n),a=this.ground(e||n),o=this.ground(n),l=this.decal(dt.runes,s,o,3.6,0),c=this.tendril(r.clone().setY(.7),o.clone().setY(.9),16738864,.11),h=this.tendril(a.clone().setY(.7),o.clone().setY(.9),s,.11);this.lightPulse(o.clone().setY(1.2),s,75,1,0),this.shake=Math.max(this.shake,.42),Oe&&Oe.playSummon&&Oe.playSummon("BUIO"),await this.job(.85,(f,u)=>{l.material.opacity=Math.sin(f*3.14)*.95,l.rotation.z-=u*5.2,c.material.uniforms.k.value=Math.min(1,f*1.4),c.material.uniforms.t.value+=u*4,h.material.uniforms.k.value=Math.min(1,f*1.4),h.material.uniforms.t.value+=u*4;for(let p=0;p<12;p++){const g=f*12+p*.52,x=Math.max(.08,(1-f)*1.8);this.add.emit(z(o.x+Math.cos(g)*x,.25+f*1.4,o.z+Math.sin(g)*x),z(-Math.sin(g)*1.8,1.8,Math.cos(g)*1.8),p%2?16740416:s,v(.09,.22),.65)}}),this.flash(o.clone().setY(1),16777215,3.4),this.shockwave(o,s,3.8,.6),this.fadeKill(l,.35),this.fadeKill(c,.3),this.fadeKill(h,.3)}}const tu={radura_alba:{name:"Radura dell'Alba",bg:1708814,fog:2497041,fogDensity:.022,hemiSky:16766880,hemiGnd:2759182,hemiInt:1.5,sunCol:16762480,sunInt:1.85,rimCol:16770216,rimInt:1.1,trimCol:15120476,style:"dawn",particle:{col:16768922,mode:"drift",speed:.35}},via_pellegrino:{name:"Via del Pellegrino",bg:724250,fog:1185322,fogDensity:.026,hemiSky:9348312,hemiGnd:1315362,hemiInt:1.35,sunCol:12768511,sunInt:1.45,rimCol:14411519,rimInt:1.35,trimCol:10138344,style:"twilight",particle:{col:13162751,mode:"drift",speed:.28}},cripta_scribi:{name:"Cripta degli Scribi",bg:591626,fog:1314314,fogDensity:.032,hemiSky:12094032,hemiGnd:1182214,hemiInt:1.15,sunCol:16757591,sunInt:1.55,rimCol:16764792,rimInt:1.25,trimCol:13933128,style:"crypt",particle:{col:16764016,mode:"rise",speed:.25}},valbruma:{name:"Valbruma",bg:1117722,fog:1840936,fogDensity:.028,hemiSky:10917064,hemiGnd:1906196,hemiInt:1.35,sunCol:16760171,sunInt:1.55,rimCol:12886271,rimInt:1.15,trimCol:13212760,style:"gothic",particle:{col:16765064,mode:"drift",speed:.26}},ossario_campane:{name:"Ossario delle Campane",bg:1446930,fog:2367515,fogDensity:.029,hemiSky:14076600,hemiGnd:2235156,hemiInt:1.3,sunCol:15119480,sunInt:1.5,rimCol:16764816,rimInt:1.1,trimCol:13149298,style:"bone",particle:{col:15063750,mode:"fall",speed:.25}},sagrato_occhio:{name:"Sagrato dell'Occhio",bg:919580,fog:1576494,fogDensity:.025,hemiSky:11041023,hemiGnd:923688,hemiInt:1.4,sunCol:13213951,sunInt:1.5,rimCol:5828863,rimInt:1.5,trimCol:7006463,style:"arcane",particle:{col:7402239,mode:"rise",speed:.42}},porto_brina:{name:"Porto di Brina",bg:529182,fog:1057332,fogDensity:.027,hemiSky:10410239,hemiGnd:793126,hemiInt:1.45,sunCol:13430527,sunInt:1.65,rimCol:7919871,rimInt:1.4,trimCol:8312063,style:"frost",particle:{col:14218495,mode:"fall",speed:.65}},bosco_forche:{name:"Bosco delle Forche",bg:331788,fog:728341,fogDensity:.03,hemiSky:6600842,hemiGnd:529420,hemiInt:1.3,sunCol:9627312,sunInt:1.4,rimCol:5963672,rimInt:1.35,trimCol:5822600,style:"forest",particle:{col:8257438,mode:"firefly",speed:.5}},cittadella_cenere:{name:"Cittadella di Cenere",bg:1575176,fog:2756620,fogDensity:.026,hemiSky:16747104,hemiGnd:2362118,hemiInt:1.4,sunCol:16739898,sunInt:1.75,rimCol:16752712,rimInt:1.45,trimCol:16738360,style:"magma",particle:{col:16743480,mode:"rise",speed:.85}},altare_eclissi:{name:"Altare dell'Eclissi",bg:1180938,fog:2230288,fogDensity:.024,hemiSky:16734824,hemiGnd:1311754,hemiInt:1.35,sunCol:16762980,sunInt:1.75,rimCol:16723012,rimInt:1.65,trimCol:16726868,style:"eclipse",particle:{col:16732776,mode:"rise",speed:.7}}};function a_(i){if(!i)return null;const t=((i.nome||"")+" "+(i.tipo||[]).join(" ")+" "+(i.effetto||"")).toUpperCase();return/ECLISSI|SANGUE/.test(t)?{bg:1836304,fog:3016728,fogDensity:.026,hemiSky:16738440,hemiGnd:2229264,hemiInt:1.5,sunCol:16732776,sunInt:1.9,rimCol:13658367,rimInt:1.65,trimCol:16726868,style:"eclipse",particle:{col:16732776,mode:"rise",speed:.78}}:/NEBBIA|VALBRUMA|BRUMA/.test(t)?{bg:660508,fog:1320498,fogDensity:.029,hemiSky:9492712,hemiGnd:793124,hemiInt:1.48,sunCol:11593972,sunInt:1.65,rimCol:7395528,rimInt:1.5,trimCol:7915220,style:"mist",particle:{col:11464438,mode:"firefly",speed:.52}}:/FUOCO|CALDERA|BRACE|VULC|CENERE|FIAMM|FORNACE|CITTADELLA/.test(t)?{bg:1968390,fog:3280906,fogDensity:.027,hemiSky:16744520,hemiGnd:2820612,hemiInt:1.5,sunCol:16738352,sunInt:1.9,rimCol:16758856,rimInt:1.6,trimCol:16734248,style:"magma",particle:{col:16740392,mode:"rise",speed:1.05}}:/ACQUA|GHIACCIO|BRINA|BANCHISA|GELO|MARE|ABISSO MARIN|ARTIC/.test(t)?{bg:398886,fog:862270,fogDensity:.027,hemiSky:10020095,hemiGnd:532016,hemiInt:1.55,sunCol:13694207,sunInt:1.75,rimCol:5823743,rimInt:1.55,trimCol:6479103,style:"frost",particle:{col:14350079,mode:"fall",speed:.85}}:/TERRA|VENTO|SELVA|BOSCO|FORCHE|ROVI|BESTIA|SPORE|RADIC|FORESTA/.test(t)?{bg:398348,fog:861206,fogDensity:.028,hemiSky:7657624,hemiGnd:595981,hemiInt:1.45,sunCol:10809528,sunInt:1.6,rimCol:5570450,rimInt:1.45,trimCol:5826180,style:"forest",particle:{col:8847260,mode:"firefly",speed:.6}}:/ELETTRO|TEMPESTA|FULMIN|TUON|SAETT|OCCHIO|ASTRAL/.test(t)?{bg:527388,fog:1054774,fogDensity:.025,hemiSky:8960255,hemiGnd:856614,hemiInt:1.5,sunCol:12116223,sunInt:1.85,rimCol:16770152,rimInt:1.65,trimCol:7915775,style:"storm",particle:{col:16771192,mode:"rise",speed:1.15}}:/LUCE|ALBA|SANTUARIO|CATTEDRALE|SOLAR|SACR/.test(t)?{bg:1906188,fog:3023634,fogDensity:.021,hemiSky:16770736,hemiGnd:2957328,hemiInt:1.65,sunCol:16768912,sunInt:2,rimCol:16773312,rimInt:1.5,trimCol:16174962,style:"dawn",particle:{col:16771744,mode:"rise",speed:.42}}:{bg:1050394,fog:1838126,fogDensity:.027,hemiSky:11827455,hemiGnd:1181212,hemiInt:1.4,sunCol:13671679,sunInt:1.65,rimCol:16729720,rimInt:1.55,trimCol:12086527,style:"void",particle:{col:13140223,mode:"rise",speed:.55}}}function eu(i,t){const e=document.createElement("canvas");e.width=1024,e.height=512;const n=e.getContext("2d"),s="#"+new Lt(t).getHexString();n.clearRect(0,0,1024,512);const r=n.createRadialGradient(512,256,30,512,256,510);r.addColorStop(0,s+"36"),r.addColorStop(.65,s+"18"),r.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=r,n.fillRect(0,0,1024,512),n.strokeStyle=s,n.shadowColor=s,n.shadowBlur=14,n.lineWidth=5,n.strokeRect(22,22,980,468),n.lineWidth=2,n.strokeRect(34,34,956,444),n.beginPath(),n.moveTo(34,256),n.lineTo(430,256),n.moveTo(594,256),n.lineTo(990,256),n.stroke(),n.beginPath(),n.arc(512,256,78,0,Math.PI*2),n.stroke(),n.beginPath(),n.arc(512,256,56,0,Math.PI*2),n.stroke();let a=42;const o=()=>(a=a*16807%2147483647)/2147483647;if(n.lineWidth=i==="storm"?2.5:3,i==="magma"||i==="eclipse"||i==="storm")for(let c=0;c<16;c++){let h=80+o()*860,f=60+o()*390,u=o()*Math.PI*2;n.beginPath(),n.moveTo(h,f);for(let p=0;p<8;p++)u+=(o()-.5)*1.4,h+=Math.cos(u)*(18+o()*28),f+=Math.sin(u)*(18+o()*28),n.lineTo(h,f);n.stroke()}else if(i==="frost")for(let c=0;c<12;c++){const h=100+o()*824,f=80+o()*352,u=24+o()*36;for(let p=0;p<6;p++){const g=p*Math.PI/3;n.beginPath(),n.moveTo(h,f),n.lineTo(h+Math.cos(g)*u,f+Math.sin(g)*u),n.stroke()}}else if(i==="forest")for(let c=0;c<20;c++){const h=80+o()*860,f=60+o()*390;n.beginPath(),n.arc(h,f,10+o()*22,0,Math.PI*1.4),n.stroke()}else for(let c=140;c<=884;c+=186)for(const h of[136,376])n.beginPath(),n.moveTo(c,h-22),n.lineTo(c+22,h),n.lineTo(c,h+22),n.lineTo(c-22,h),n.closePath(),n.stroke();n.shadowBlur=0;const l=new on(e);return l.colorSpace=Ie,l}class o_{constructor(t,e,n){this.scene=t,this.hemi=e,this.sun=n,this.rim=new lh(16769192,1.2),this.rim.position.set(4.5,6.5,-5.5),t.add(this.rim),this.fog=new ra(1051928,.024),t.fog=this.fog,this.target={bg:new Lt(854804),fog:new Lt(1314848),fogDensity:.024,hemiSky:new Lt(10137816),hemiGnd:new Lt(1708040),hemiInt:1.4,sunCol:new Lt(16769728),sunInt:1.6,rimCol:new Lt(16769192),rimInt:1.2},this.overlayMat=new Gt({transparent:!0,opacity:0,blending:kt,depthWrite:!1}),this.overlay=new tt(new Qt(10.6,5.8),this.overlayMat),this.overlay.rotation.x=-Math.PI/2,this.overlay.position.set(0,.025,0),this.overlay.renderOrder=3,t.add(this.overlay),this.overlayTargetOpacity=0,this.waveMat=new Gt({color:16765040,transparent:!0,opacity:0,blending:kt,depthWrite:!1,side:xe}),this.wave=new tt(new Pi(.6,.95,48),this.waveMat),this.wave.rotation.x=-Math.PI/2,this.wave.position.set(0,.08,0),this.wave.renderOrder=9,t.add(this.wave),this.waveT=-1,this.pCount=90;const s=new Float32Array(this.pCount*3);this.pSeeds=new Float32Array(this.pCount);for(let c=0;c<this.pCount;c++)s[c*3]=(Math.random()-.5)*14,s[c*3+1]=Math.random()*5.2,s[c*3+2]=(Math.random()-.5)*9,this.pSeeds[c]=Math.random()*Math.PI*2;this.pGeo=new Re,this.pGeo.setAttribute("position",new qe(s,3));const r=document.createElement("canvas");r.width=64,r.height=64;const a=r.getContext("2d"),o=a.createRadialGradient(32,32,0,32,32,30);o.addColorStop(0,"rgba(255,255,255,1)"),o.addColorStop(.28,"rgba(255,255,255,0.55)"),o.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=o,a.fillRect(0,0,64,64);const l=new on(r);l.colorSpace=Ie,this.pMat=new Yr({map:l,color:16767120,size:.22,transparent:!0,opacity:.72,blending:kt,depthWrite:!1}),this.particles=new $r(this.pGeo,this.pMat),this.particles.renderOrder=8,t.add(this.particles),this.pMode="drift",this.pSpeed=.3,this.beamGroup=new wi,this.beamGroup.renderOrder=10,t.add(this.beamGroup),this.beamKey=""}applyTheme(t,{immediate:e=!1,showOverlay:n=!1,shockwave:s=!1}={}){t&&(this.target.bg.setHex(t.bg),this.target.fog.setHex(t.fog),this.target.fogDensity=t.fogDensity||.024,this.target.hemiSky.setHex(t.hemiSky),this.target.hemiGnd.setHex(t.hemiGnd),this.target.hemiInt=t.hemiInt||1.4,this.target.sunCol.setHex(t.sunCol),this.target.sunInt=t.sunInt||1.6,this.target.rimCol.setHex(t.rimCol),this.target.rimInt=t.rimInt||1.2,t.particle&&(this.pMat.color.setHex(t.particle.col),this.pMode=t.particle.mode||"drift",this.pSpeed=t.particle.speed||.35),n?(this.overlayMat.map&&this.overlayMat.map.dispose(),this.overlayMat.map=eu(t.style||"gothic",t.trimCol||15120476),this.overlayMat.needsUpdate=!0,this.overlayTargetOpacity=.72):(this.overlayTargetOpacity=.22,this.overlayMat.map||(this.overlayMat.map=eu(t.style||"gothic",t.trimCol||15120476),this.overlayMat.needsUpdate=!0)),s&&(this.waveMat.color.setHex(t.trimCol||16765040),this.waveT=0),e&&(this.scene.background.copy(this.target.bg),this.fog.color.copy(this.target.fog),this.fog.density=this.target.fogDensity,this.hemi.color.copy(this.target.hemiSky),this.hemi.groundColor.copy(this.target.hemiGnd),this.hemi.intensity=this.target.hemiInt,this.sun.color.copy(this.target.sunCol),this.sun.intensity=this.target.sunInt,this.rim.color.copy(this.target.rimCol),this.rim.intensity=this.target.rimInt,this.overlayMat.opacity=this.overlayTargetOpacity))}applyZone(t,e=!0){const n=tu[t]||tu.radura_alba;this.baseZoneTheme=n,this.applyTheme(n,{immediate:e,showOverlay:!1,shockwave:!1})}applyTerrainCard(t){if(!t){this.baseZoneTheme&&this.applyTheme(this.baseZoneTheme,{immediate:!1,showOverlay:!1,shockwave:!1});return}const e=a_(t);this.applyTheme(e,{immediate:!1,showOverlay:!0,shockwave:!0})}updateAttackBeams(t,e,n=!1){const s=t?t.x.toFixed(1)+","+t.z.toFixed(1)+"|"+e.map(a=>a.x.toFixed(1)).join(",")+"|"+(n?"D":""):"";if(s===this.beamKey)return;for(this.beamKey=s;this.beamGroup.children.length;){const a=this.beamGroup.children.pop();a.geometry&&a.geometry.dispose(),a.material&&a.material.dispose()}if(!t)return;const r=(a,o,l)=>{const c=a.clone().lerp(o,.5);c.y+=1.35;const h=new Io(a.clone().setY(.55),c,o.clone().setY(.55)),f=new ii(h,22,.045,6,!1),u=new Gt({color:l,transparent:!0,opacity:.85,blending:kt,depthWrite:!1});this.beamGroup.add(new tt(f,u));const p=new Pi(.42,.56,28),g=new Gt({color:l,transparent:!0,opacity:.9,blending:kt,depthWrite:!1,side:xe}),x=new tt(p,g);x.rotation.x=-Math.PI/2,x.position.set(o.x,.09,o.z),x.userData.isReticle=!0,this.beamGroup.add(x)};if(n)r(t,new P(0,.2,-3.25),16765016);else for(const a of e)r(t,a,16733256)}tick(t,e){const n=Math.min(1,e*2.4);this.scene.background.lerp(this.target.bg,n),this.fog.color.lerp(this.target.fog,n),this.fog.density+=(this.target.fogDensity-this.fog.density)*n,this.hemi.color.lerp(this.target.hemiSky,n),this.hemi.groundColor.lerp(this.target.hemiGnd,n),this.hemi.intensity+=(this.target.hemiInt-this.hemi.intensity)*n,this.sun.color.lerp(this.target.sunCol,n),this.sun.intensity+=(this.target.sunInt-this.sun.intensity)*n,this.rim.color.lerp(this.target.rimCol,n),this.rim.intensity+=(this.target.rimInt-this.rim.intensity)*n;const s=.9+.1*Math.sin(t*2.2);if(this.overlayMat.opacity+=(this.overlayTargetOpacity*s-this.overlayMat.opacity)*Math.min(1,e*3),this.waveT>=0)if(this.waveT+=e*1.45,this.waveT>=1)this.waveT=-1,this.waveMat.opacity=0;else{const a=.5+this.waveT*8.5;this.wave.scale.set(a,a,1),this.waveMat.opacity=(1-this.waveT)*.85}const r=this.pGeo.attributes.position;for(let a=0;a<this.pCount;a++){let o=r.getX(a),l=r.getY(a),c=r.getZ(a);const h=this.pSeeds[a];this.pMode==="rise"?(l+=e*this.pSpeed*(.7+.5*Math.sin(h)),o+=Math.sin(t*1.4+h)*e*.25,l>5.4&&(l=.1,o=(Math.random()-.5)*14,c=(Math.random()-.5)*9)):this.pMode==="fall"?(l-=e*this.pSpeed*(.8+.4*Math.cos(h)),o+=Math.cos(t*1.2+h)*e*.35,l<.05&&(l=5.4,o=(Math.random()-.5)*14,c=(Math.random()-.5)*9)):this.pMode==="firefly"?(o+=Math.sin(t*.9+h)*e*.45,l+=Math.cos(t*1.3+h*2)*e*.25,c+=Math.cos(t*.8+h)*e*.35,l<.2&&(l=.4),l>4.6&&(l=4.4)):(o+=e*this.pSpeed*.45,l+=Math.sin(t*.8+h)*e*.12,o>7.2&&(o=-7.2)),r.setXYZ(a,o,l,c)}r.needsUpdate=!0;for(const a of this.beamGroup.children)if(a.userData.isReticle){const o=.92+.14*Math.sin(t*7.5);a.scale.set(o,o,1),a.rotation.z=t*1.8}else a.material&&(a.material.opacity=.62+.28*Math.sin(t*8))}}const _t=i=>document.getElementById(i),Ve=i=>mt.wait(i),Gi=i=>1-Math.pow(1-i,3),_i="./",nn=new URLSearchParams(location.search),id=nn.has("debug"),Mn=nn.get("da")==="mappa";if(nn.get("safe")){const[i,t,e,n]=nn.get("safe").split(",").map(Number),s=document.documentElement.style;s.setProperty("--sal",i+"px"),s.setProperty("--sar",t+"px"),s.setProperty("--sat",e+"px"),s.setProperty("--sab",n+"px")}if(!id)for(const i of["btn-fx","fxmenu"]){const t=document.getElementById(i);t&&t.remove()}const oa=_t("gl"),ar=new e1({canvas:oa,antialias:!0,powerPreference:"high-performance"});ar.setPixelRatio(Math.min(window.devicePixelRatio||1,2));ar.outputColorSpace=Ie;const ae=new n1;ae.background=new Lt(395277);ae.fog=new Qc(395277,18,40);const Xe=new In(40,2,.1,60),vs=new P(0,9.9,7.2),or=new P(0,0,.45),Cc=new URLSearchParams(location.search).get("campo"),sd=!(Cc&&/^[0-9]$/.test(Cc));sd&&(vs.set(0,8.7,9),or.set(0,0,-.8));const hn={pos:vs.clone(),look:or.clone(),tpos:vs.clone(),tlook:or.clone()};let Jn=1,Rc=0;const rd=new V1(9085128,1708040,1.4);ae.add(rd);const ch=new lh(16769728,1.6);ch.position.set(-3,8,4);ae.add(ch);const xs=new o_(ae,rd,ch),No=nn.get("zona")||"radura_alba",l_=nn.get("boss")==="1"||No==="altare_eclissi"||/boss|eclissi/i.test(nn.get("sfida")||"");xs.applyZone(No,!0);Fr.setTheme(l_?"boss":"duello");const mt=new r_(ae,Xe);mt.hit=(i,t,e)=>{for(const n of lr)n.alphaT>.5&&n.chest().distanceTo(i)<1.3&&(n.u.flash.value=Math.min(1,.7*e),n.u.tcol.value.set(t))};function la(){const i=window.innerWidth,t=window.innerHeight;ar.setSize(i,t,!1),Xe.aspect=i/t;const e=S=>{const M=document.getElementById(S);return M?M.getBoundingClientRect():null},n=e("plate-me"),s=e("plate-opp"),r=e("btn-end"),a=Math.max(n?n.right:0,s?s.right:0)+6,o=r&&r.width?i-r.left+6:90,l=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--sat"))||0,c=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--sab"))||0,h=28+l,f=36+c,u=Math.max(300,i-a-o),p=Math.max(200,t-h-f),g=vs.distanceTo(or),x=3.7*i/u,m=2*Math.atan(x/g),d=rs.radToDeg(2*Math.atan(Math.tan(rs.degToRad(35)/2)*t/p));Xe.fov=Math.max(d,rs.radToDeg(2*Math.atan(Math.tan(m/2)/Xe.aspect))),Xe.setViewOffset(i,t,-(a-o)/2,-(h-f)/2,i,t),Xe.updateProjectionMatrix(),mt.setScale(t*ar.getPixelRatio()*Math.tan(rs.degToRad(19))/Math.tan(rs.degToRad(Xe.fov/2)))}window.addEventListener("resize",la);const ca=[-2.8,-1.4,0,1.4,2.8],vn={me:{tana:1.6,occ:3.5},opp:{tana:-1.6,occ:-3.5}},js=.88,Zs=1.23,Ze=(i,t)=>new P(ca[t],0,vn[i].tana),On=(i,t)=>new P(ca[t],0,vn[i].occ);function c_(){const e=document.createElement("canvas");e.width=2048,e.height=1755;const n=e.getContext("2d"),s=g=>(g+4.9)/9.8*2048,r=g=>(g+4.2)/8.4*1755,a=2048/9.8,o=n.createRadialGradient(2048/2,1755/2,100,2048/2,1755/2,2048*.7);o.addColorStop(0,"#1d1c26"),o.addColorStop(1,"#08080c"),n.fillStyle=o,n.fillRect(0,0,2048,1755);for(let g=0;g<9e3;g++){n.fillStyle=`rgba(${150+Math.random()*60},${150+Math.random()*60},${190+Math.random()*60},${Math.random()*.035})`;const x=Math.random()*6;n.fillRect(Math.random()*2048,Math.random()*1755,x,x)}n.strokeStyle="rgba(120,90,160,.10)",n.lineWidth=2;for(let g=0;g<40;g++){n.beginPath();let x=Math.random()*2048,m=Math.random()*1755;n.moveTo(x,m);for(let d=0;d<8;d++)x+=(Math.random()-.5)*160,m+=(Math.random()-.5)*160,n.lineTo(x,m);n.stroke()}const l=r(0),c=n.createLinearGradient(0,l-20,0,l+20);c.addColorStop(0,"rgba(160,20,30,0)"),c.addColorStop(.5,"rgba(200,30,40,.55)"),c.addColorStop(1,"rgba(160,20,30,0)"),n.fillStyle=c,n.fillRect(s(-4.4),l-20,s(4.4)-s(-4.4),40),n.strokeStyle="rgba(210,60,60,.7)",n.lineWidth=4,n.beginPath(),n.ellipse(2048/2,l,120,46,0,0,7),n.stroke(),n.fillStyle="rgba(230,40,40,.8)",n.beginPath(),n.arc(2048/2,l,20,0,7),n.fill(),n.fillStyle="#000",n.beginPath(),n.ellipse(2048/2,l,5,16,0,0,7),n.fill();const h=(g,x,m)=>{const d=(js+.14)*a,S=(Zs+.14)*a,M=s(g),y=r(x),I=34;for(const[A,R]of[[14,.15],[5,.9]])n.strokeStyle=m.replace("A",R),n.lineWidth=A,n.beginPath(),n.moveTo(M-d/2+I,y-S/2),n.lineTo(M-20,y-S/2),n.lineTo(M,y-S/2-16),n.lineTo(M+20,y-S/2),n.lineTo(M+d/2-I,y-S/2),n.lineTo(M+d/2,y-S/2+I),n.lineTo(M+d/2,y+S/2-I),n.lineTo(M+d/2-I,y+S/2),n.lineTo(M+20,y+S/2),n.lineTo(M,y+S/2+16),n.lineTo(M-20,y+S/2),n.lineTo(M-d/2+I,y+S/2),n.lineTo(M-d/2,y+S/2-I),n.lineTo(M-d/2,y-S/2+I),n.closePath(),n.stroke();n.fillStyle=m.replace("A",.06),n.fill(),n.strokeStyle=m.replace("A",.28),n.lineWidth=3,n.beginPath(),n.arc(M,y,d*.36,0,7),n.stroke(),n.beginPath(),n.arc(M,y,d*.3,0,7),n.stroke();for(let A=0;A<6;A++){const R=A*Math.PI/3;n.beginPath(),n.moveTo(M+Math.cos(R)*d*.3,y+Math.sin(R)*d*.3),n.lineTo(M+Math.cos(R+2.1)*d*.3,y+Math.sin(R+2.1)*d*.3),n.stroke()}},f=(g,x,m)=>{const d=.8*a,S=1.05*a,M=s(g),y=r(x),I=22;n.strokeStyle=m,n.lineWidth=4,n.beginPath(),n.moveTo(M-d/2+I,y-S/2),n.lineTo(M+d/2-I,y-S/2),n.lineTo(M+d/2,y-S/2+I),n.lineTo(M+d/2,y+S/2-I),n.lineTo(M+d/2-I,y+S/2),n.lineTo(M-d/2+I,y+S/2),n.lineTo(M-d/2,y+S/2-I),n.lineTo(M-d/2,y-S/2+I),n.closePath(),n.stroke(),n.fillStyle="rgba(90,50,140,.10)",n.fill(),n.beginPath(),n.moveTo(M,y-26),n.lineTo(M+16,y),n.lineTo(M,y+26),n.lineTo(M-16,y),n.closePath(),n.stroke()};for(const g of["me","opp"]){const x=g==="me"?"rgba(222,160,80,A)":"rgba(210,60,70,A)";ca.forEach(m=>{h(m,vn[g].tana,x),f(m,vn[g].occ,"rgba(150,100,220,.75)")})}n.font="38px CinzelDec",n.textAlign="center",n.fillStyle="rgba(232,206,160,.9)",n.shadowColor="rgba(255,160,80,.6)";const u=(g,x,m)=>{const d=s(g),S=r(x),M=.8*a,y=1.1*a;n.strokeStyle="rgba(200,150,90,.6)",n.lineWidth=3,n.beginPath(),n.moveTo(d-M/2,S-y/2+18),n.lineTo(d-M/2+18,S-y/2),n.lineTo(d+M/2-18,S-y/2),n.lineTo(d+M/2,S-y/2+18),n.lineTo(d+M/2,S+y/2-18),n.lineTo(d+M/2-18,S+y/2),n.lineTo(d-M/2+18,S+y/2),n.lineTo(d-M/2,S+y/2-18),n.closePath(),n.stroke(),n.save(),n.translate(d,S),n.strokeStyle="rgba(230,180,110,.55)",n.lineWidth=3,ad(n,m,M*.3),n.restore(),n.shadowBlur=10,n.fillText(m,d,S+y/2+40),n.shadowBlur=0};u(4.3,vn.me.tana,"MAZZO"),u(4.3,vn.me.occ,"OSSARIO"),u(-4.3,vn.me.tana,"TERRENO"),u(-4.3,vn.me.occ,"ABISSALE"),u(-4.3,vn.opp.tana,"MAZZO"),u(-4.3,vn.opp.occ,"OSSARIO"),u(4.3,vn.opp.tana,"TERRENO"),u(4.3,vn.opp.occ,"ABISSALE");const p=new on(e);return p.colorSpace=Ie,p.anisotropy=4,p}function ad(i,t,e){if(i.beginPath(),t==="MAZZO")for(let n=0;n<3;n++)i.moveTo(0,-e+n*10),i.lineTo(e*.7,n*10),i.lineTo(0,e+n*10-10),i.lineTo(-e*.7,n*10),i.closePath();else if(t==="OSSARIO")i.arc(0,-e*.15,e*.7,Math.PI*.85,Math.PI*2.15),i.lineTo(e*.4,e*.8),i.lineTo(-e*.4,e*.8),i.closePath(),i.moveTo(-e*.15,-e*.1),i.arc(-e*.3,-e*.1,e*.15,0,7),i.moveTo(e*.45,-e*.1),i.arc(e*.3,-e*.1,e*.15,0,7);else if(t==="TERRENO")i.moveTo(-e,e*.6),i.lineTo(-e*.3,-e*.5),i.lineTo(0,0),i.lineTo(e*.35,-e*.8),i.lineTo(e,e*.6),i.closePath(),i.moveTo(-e*1.1,e*.85),i.lineTo(e*1.1,e*.85);else for(let n=0;n<14;n+=.2){const s=e*n/14;i.lineTo(Math.cos(n)*s,Math.sin(n)*s)}i.stroke()}const Pc=[];let yo=null;const Ja=sd?"cimitero":+Cc,h_=i=>{const t=document.createElement("canvas");t.width=256,t.height=320;const e=t.getContext("2d");e.translate(128,120),e.strokeStyle="rgba(224,190,140,.9)",e.lineWidth=7,e.shadowColor="rgba(255,120,50,.8)",e.shadowBlur=10,ad(e,i,60),e.setTransform(1,0,0,1,0,0),e.font="34px CinzelDec",e.textAlign="center",e.fillStyle="rgba(236,212,170,.95)",e.fillText(i,128,285);const n=new on(t);return n.colorSpace=Ie,n};function f_(){if(Ja==="cimitero"?yo=K1({scene:ae,camera:Xe,COLS:ca,ROW:vn,padTex:h_,CARD_W:js,CARD_H:Zs}):Ja&&(yo=Y1(Ja,ae,Ze)),!Ja){const e=new tt(new Qt(9.8,8.4),new en({map:c_(),roughness:.55,metalness:.25}));e.rotation.x=-Math.PI/2,ae.add(e);const n=new tt(new We(10.1,.3,8.7),new en({color:1775380,roughness:.6,metalness:.6}));n.position.y=-.2,ae.add(n);const s=new tt(new We(10.16,.04,8.76),new en({color:9071164,roughness:.4,metalness:.9}));s.position.y=-.06,ae.add(s)}const i=(()=>{const e=document.createElement("canvas");e.width=e.height=256;const n=e.getContext("2d");n.translate(128,128),n.strokeStyle="#fff",n.fillStyle="#fff",n.shadowColor="#fff",n.shadowBlur=6,n.lineWidth=3,n.beginPath(),n.arc(0,0,118,0,7),n.stroke(),n.lineWidth=1.5,n.beginPath(),n.arc(0,0,100,0,7),n.stroke(),n.font="bold 15px serif",n.textAlign="center",n.textBaseline="middle";const s="ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗ";for(let a=0;a<20;a++)n.save(),n.rotate(a/20*6.28),n.fillText(s[a],0,-109),n.restore();for(let a=0;a<3;a++){n.beginPath();for(let o=0;o<=3;o++){const l=o*2.094+a*.35;n.lineTo(Math.cos(l)*92,Math.sin(l)*92)}n.stroke()}return new on(e)})();for(const e of["me","opp"])for(let n=0;n<5;n++){const s=new tt(new Qt(.95,.95),new Gt({map:i,color:e==="me"?16754768:16728144,transparent:!0,opacity:.25,blending:kt,depthWrite:!1}));s.rotation.x=-Math.PI/2,s.position.copy(Ze(e,n)),s.position.y=.02,s.renderOrder=4,s.userData.ph=n*.7+(e==="me"?0:3),ae.add(s),Pc.push(s)}const t=new tt(new Qt(1.5,1.5),new Gt({map:i,color:16724032,transparent:!0,opacity:.5,blending:kt,depthWrite:!1}));t.rotation.x=-Math.PI/2,t.position.y=.022,t.userData.eye=1,ae.add(t),Pc.push(t)}const u_=new G1,ha={Vornakil:"vornakil",Abyssarc:"abyssarc",Serakoth:"serakoth",Corazzon:"corazzon",Lacrimora:"lacrimora",Myrmorax:"myrmorax","Veskara, Tessitrice di Brina":"veskara","Lancia di Brina":"lancia_di_brina","Nube di Spore":"nube_di_spore","Onda d'Eclisse":"onda_declisse","Raggio dell'Alba":"raggio_dellalba",Solvyr:"solvyr","Velsyra, Crisalide dell'Alba":"velsyra",Umbrask:"umbrask"},Mo=Nd.mazzi,nu={sevrin:{nome:"SEVRIN",mazzo:"sevrin"},via:{nome:"TRASCRITTORE",mazzo:"via"},selvatico:{nome:"SOGNATO SELVATICO",mazzo:"selvatici"},becchino:{nome:"BECCHINO ULFO",mazzo:"brace"},lapide:{nome:"SPETTRO DELLA LAPIDE",mazzo:"via"}};function Ic(i){const t=[];for(const[e,n]of Object.entries(i||{}))for(let s=0;s<n;s++)_e[e]&&t.push(_e[e]);return t}function od(i){for(let t=i.length-1;t>0;t--){const e=Math.floor(Math.random()*(t+1));[i[t],i[e]]=[i[e],i[t]]}return i}function d_(){try{const i=JSON.parse(localStorage.getItem("nekrovahl_save_v1"));if(i&&i.mazzoCarte&&Object.keys(i.mazzoCarte).length)return{mazzo:i.mazzoCarte,abissale:i.abissale||{}}}catch{}return Mo[nn.get("mazzo")]||Mo.alba}function iu(i){const t=i==="player"?d_():Mo[i]||Mo.alba;return{deck:od(Ic(t.mazzo)),abiss:Ic(t.abissale)}}const xn={};let Lc={},_e={},ds={};const Pl=i=>new Promise(t=>u_.load(i,e=>{e.colorSpace=Ie,t(e)},void 0,()=>t(null))),p_=(()=>{const i=document.createElement("canvas");i.width=i.height=4;const t=i.getContext("2d");t.fillStyle="#666",t.fillRect(0,0,4,4);const e=new on(i);return e.colorSpace=qn,e})();async function m_(){const[i,t,e,n]=await Promise.all([fetch(_i+"assets/carte_demo.json").then(a=>a.json()).catch(()=>[]),fetch(_i+"assets/mostri/meta.json").then(a=>a.json()).catch(()=>({})),fetch(_i+"assets/carte_db.json").then(a=>a.json()).catch(()=>({carte:[]})),fetch(_i+"assets/carte/indice.json").then(a=>a.json()).catch(()=>({}))]);i.forEach(a=>_e[a.nome]=a),Lc=t,ds={...n};for(const a of e.carte||[])_e[a.nome]=Object.assign(_e[a.nome]||{},a);for(const a of Od)_e[a.nome]=Object.assign(_e[a.nome]||{},a),ds[a.nome]=a.slug;const s=[];for(const a of Object.keys(t))s.push(Pl(_i+`assets/mostri/${a}.webp`).then(o=>{o&&(xn["m_"+a]=o)})),s.push(Pl(_i+`assets/mostri/${a}_depth.png`).then(o=>{o&&(o.colorSpace=qn,xn["d_"+a]=o)}));const r=new Set([...Object.values(ha),...Object.values(ds),"retro"]);for(const a of r)s.push(Pl(_i+`assets/carte/${a}.webp`).then(o=>{o&&(xn["c_"+a]=o)}));await Promise.all(s)}function g_(i){const t=document.createElement("canvas");t.width=300,t.height=419;const e=t.getContext("2d"),n="#"+new Lt(ve[i.tipo[0]]).getHexString(),s=e.createLinearGradient(0,0,0,419);return s.addColorStop(0,"#2a2238"),s.addColorStop(1,"#0d0a14"),e.fillStyle=s,e.fillRect(0,0,300,419),e.strokeStyle=n,e.lineWidth=6,e.strokeRect(8,8,284,403),e.fillStyle="#f2e6ff",e.textAlign="center",e.font="bold 26px serif",e.fillText(i.nome,150,52),i.atk!=null?(e.font="17px serif",e.fillStyle=n,e.fillText(i.categoria+" · "+i.tipo.join("/")+" · "+"◉".repeat(i.occhi||0),150,82),e.save(),e.translate(150,190),e.strokeStyle=n,e.lineWidth=4,e.beginPath(),e.ellipse(0,0,80,40,0,0,7),e.stroke(),e.fillStyle="#8a0f18",e.beginPath(),e.arc(0,0,22,0,7),e.fill(),e.fillStyle="#000",e.beginPath(),e.ellipse(0,0,5,18,0,0,7),e.fill(),e.restore(),e.fillStyle="#ddd",e.font="14px serif",su(e,i.effetto||"",150,268,260,18),e.fillStyle="#f2e6ff",e.font="bold 22px serif",e.fillText("ASS "+i.atk+"  ·  GUA "+i.def,150,396),e.font="italic 12px serif",e.fillStyle="#9a8fb0",e.fillText("illustrazione in arrivo",150,120),t):(e.font="18px serif",e.fillStyle=n,e.fillText("FORMULA · "+Ti(i).toUpperCase()+" · "+i.tipo[0],150,82),e.beginPath(),e.arc(150,190,70,0,7),e.strokeStyle=n,e.lineWidth=4,e.stroke(),e.font="70px serif",e.fillText(Ti(i)==="Onda"?"≋":Ti(i)==="Velo"?"◌":"➶",150,214),e.fillStyle="#ddd",e.font="15px serif",su(e,i.effetto,150,296,260,19),t)}function su(i,t,e,n,s,r){let a="";for(const o of t.split(" ")){const l=a+o+" ";i.measureText(l).width>s?(i.fillText(a,e,n),a=o+" ",n+=r):a=l}i.fillText(a,e,n)}function ta(i){const t=ha[i.nome]||ds[i.nome];if(t&&xn["c_"+t])return xn["c_"+t];if(!xn["g_"+i.nome]){const e=new on(g_(i));e.colorSpace=Ie,xn["g_"+i.nome]=e}return xn["g_"+i.nome]}const v_=`uniform sampler2D dmap; uniform float depthAmt, time, phase, breath, guard, lunge; varying vec2 vUv; varying float vD;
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
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,x_=`uniform sampler2D map; uniform float dissolve, flash, guard, time, alpha, flip; uniform vec3 tcol; uniform vec2 px; varying vec2 vUv; varying float vD;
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
}`;function __(i){const t=i.atk||0,e=i.def||0;return e>=t*1.3?"low":t>=e*1.3?"tall":"mid"}let Pr,Ir;function y_(){if(Pr)return Pr;const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d"),e=t.createRadialGradient(64,64,6,64,64,62);return e.addColorStop(0,"rgba(4,2,8,0.92)"),e.addColorStop(.38,"rgba(6,4,12,0.68)"),e.addColorStop(.72,"rgba(6,4,12,0.22)"),e.addColorStop(1,"rgba(6,4,12,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Pr=new on(i),Pr.colorSpace=Ie,Pr}function M_(){if(Ir)return Ir;const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d"),e=t.createRadialGradient(64,64,4,64,64,62);return e.addColorStop(0,"rgba(255,255,255,0.85)"),e.addColorStop(.42,"rgba(255,255,255,0.34)"),e.addColorStop(.76,"rgba(255,255,255,0.08)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Ir=new on(i),Ir.colorSpace=Ie,Ir}const lr=new Set;function S_(i){const t="p_"+i.nome;if(xn[t])return xn[t];const e=256,n=320,s=document.createElement("canvas");s.width=e,s.height=n;const r=s.getContext("2d"),a="#"+new Lt(ve[i.tipo[0]]).getHexString();let o=0;for(const I of i.nome)o=o*31+I.charCodeAt(0)&65535;const l=()=>(o=o*16807%2147483647)/2147483647,c=e/2,h=n-14,f=n*(.68+l()*.16),u=e*(.42+l()*.16),p=3+Math.floor(l()*3),g=r.createLinearGradient(0,h-f,0,h);g.addColorStop(0,a),g.addColorStop(.55,"#181422"),g.addColorStop(1,"#09070e"),r.fillStyle=g,r.beginPath(),r.moveTo(c,h-f),r.bezierCurveTo(c+u*.45,h-f*.95,c+u*.5,h-f*.55,c+u*.5,h-f*.3);for(let I=0;I<=p;I++)r.lineTo(c+u*.5-u/p*I,h-(I%2?18:0));r.lineTo(c-u*.5,h-f*.3),r.bezierCurveTo(c-u*.5,h-f*.55,c-u*.45,h-f*.95,c,h-f),r.fill(),r.strokeStyle=a,r.globalAlpha=.55,r.lineWidth=3,r.stroke(),r.globalAlpha=1,r.fillStyle="#050407",r.beginPath(),r.ellipse(c,h-f*.72,u*.22,f*.12,0,0,7),r.fill(),r.shadowColor=a,r.shadowBlur=14,r.fillStyle=a;const x=h-f*.73,m=i.occhi>=4?3:2;for(let I=0;I<m;I++){const A=c+(I-(m-1)/2)*u*.13;r.beginPath(),r.ellipse(A,x+(I===1&&m===3?-8:0),5,3,0,0,7),r.fill()}r.shadowBlur=0,r.globalAlpha=.35,r.strokeStyle=a,r.lineWidth=2;for(let I=0;I<4;I++){r.beginPath();const A=h-f*(.15+l()*.35);r.moveTo(c-u*.3,A),r.lineTo(c+u*.3,A+(l()-.5)*20),r.stroke()}r.globalAlpha=1;const d=document.createElement("canvas");d.width=d.height=4;const S=d.getContext("2d");S.fillStyle="#555",S.fillRect(0,0,4,4);const M=new on(s);M.colorSpace=Ie;const y=new on(d);return y.colorSpace=qn,xn[t]={t:M,d:y,w:e,h:n}}class hh{constructor(t,e){let n=ha[t.nome];Lc[n]||(n=ds[t.nome]);let s=Lc[n],r=xn["m_"+n],a=xn["d_"+n]||p_;if(!s||!r){const h=S_(t);s={w:h.w,h:h.h},r=h.t,a=h.d}this.baseCol=ve[t.tipo&&t.tipo[0]||"VUOTO"]||12103880,this.stance=__(t),this.sx=1,this.sy=1,this.lean=0,this.stance==="low"?(this.h=Math.min(1.95,2.05*s.h/s.w),this.sx=1.1):this.stance==="tall"?(this.h=Math.min(2.9,3.05*s.h/s.w),this.sy=1.04,this.lean=e==="opp"?-1:1):this.h=Math.min(2.5,2.6*s.h/s.w),this.w=this.h*s.w/s.h;const o=this.stance==="low"?2.05:1.8;this.w>o&&(this.w=o,this.h=this.w*s.h/s.w);const l=new Qt(this.w,this.h,40,40);l.translate(0,this.h/2,0);const c=r.image||{};this.u={map:{value:r},dmap:{value:a},depthAmt:{value:this.h*.35},time:{value:0},phase:{value:Math.random()*6},breath:{value:1},lunge:{value:this.lean},alpha:{value:1},guard:{value:0},dissolve:{value:0},flash:{value:0},flip:{value:e==="opp"?-1:1},px:{value:new ht(1/(c.width||512),1/(c.height||512))},tcol:{value:new Lt(ve[t.tipo[0]])}},this.mat=new ze({uniforms:this.u,vertexShader:v_,fragmentShader:x_,transparent:!0,depthWrite:!1,side:xe}),this.mesh=new tt(l,this.mat),this.root=new wi,this.root.add(this.mesh),e==="opp"&&(this.mesh.scale.x=-1),this.shadow=new tt(new Qt(1.75,1.15),new Gt({map:y_(),transparent:!0,opacity:.88,depthWrite:!1})),this.shadow.rotation.x=-Math.PI/2,this.shadow.position.set(-.08,.018,-.06),this.shadow.scale.set(Math.min(1.45,Math.max(.85,this.w/1.35)),.82,1),this.root.add(this.shadow),this.glow=new tt(new Qt(1.65,1.35),new Gt({map:M_(),color:ve[t.tipo[0]],transparent:!0,opacity:.18,blending:kt,depthWrite:!1})),this.glow.rotation.x=-Math.PI/2,this.glow.position.y=.024,this.root.add(this.glow),this.eqAura=new tt(new Pi(.58,.82,40),new Gt({color:15777888,transparent:!0,opacity:0,blending:kt,depthWrite:!1,side:xe})),this.eqAura.rotation.x=-Math.PI/2,this.eqAura.position.y=.045,this.root.add(this.eqAura),this.eqAuraOn=!1,ae.add(this.root),this.scale=1,this.offset=new P,this.stage=new P,this.base=new P,this.alphaT=1,lr.add(this)}tick(t){this.u.time.value=t,this.u.flash.value*=.9,this.u.alpha.value+=(this.alphaT-this.u.alpha.value)*.2;const n=this.u.alpha.value*(1-this.u.dissolve.value);this.shadow.material.opacity=.88*n,this.glow.material.opacity=(this.eqAuraOn?.42:.18)*n,this.eqAuraOn&&(this.eqAura.rotation.z=t*1.4,this.eqAura.material.opacity=(.58+.24*Math.sin(t*4))*n),this.root.position.copy(this.base).add(this.offset).add(this.stage),this.root.position.z+=.3,this.mesh.quaternion.copy(Xe.quaternion),this.mesh.scale.y=this.scale*this.sy,this.mesh.scale.x=(this.mesh.scale.x<0?-1:1)*this.scale*this.sx,this.mesh.renderOrder=10+Math.round((this.root.position.z+5)*2)}chest(){return this.root.position.clone().add(new P(0,this.h*.5*this.scale,0))}setEquipAura(t){if(!t){this.eqAuraOn=!1,this.eqAura.material.opacity=0,this.glow.material.color.set(this.baseCol),this.glow.material.opacity=.18;return}this.eqAuraOn=!0,this.eqAura.material.color.set(t),this.eqAura.material.opacity=.8,this.glow.material.color.set(t),this.glow.material.opacity=.42}dispose(){lr.delete(this),ae.remove(this.root),this.mat.dispose(),this.mesh.geometry.dispose(),this.shadow.geometry.dispose(),this.shadow.material.dispose(),this.glow.geometry.dispose(),this.glow.material.dispose(),this.eqAura.geometry.dispose(),this.eqAura.material.dispose()}}function ai(i,t,e=!1,n=!1,s=!1){const r=s?.68:js,a=s?.95:Zs,o=new tt(new Qt(r,a),new en({map:e?xn.c_retro:ta(i),roughness:.7,emissive:16777215,emissiveIntensity:0,emissiveMap:e?xn.c_retro:ta(i)}));return o.rotation.x=-Math.PI/2,n&&(o.rotation.z=Math.PI/2),o.position.copy(t),o.position.y=.012,ae.add(o),o}const b_={FUOCO:["BESTIA"],BESTIA:["TERRA"],TERRA:["ELETTRO"],ELETTRO:["ACQUA"],ACQUA:["FUOCO"],VENTO:["TERRA"],LUCE:["BUIO"],BUIO:["LUCE"]},w_={4:2900,5:3200,6:3900};let _;const ru={nome:"Insidia coperta",categoria:"INSIDIA",tipo:["VUOTO"],effetto:"Carta coperta dell'avversario in una Zona Occulta. Si attiva dal suo turno successivo."},E_=["PESCA","RISVEGLIO","SCRITTURA","SCONTRO","SCRITTURA 2","SONNO"];function fh(){if(gd=0,_)for(const i of["me","opp"])_.field[i].forEach(t=>t&&fa(t,!0)),_.occ[i].forEach(t=>t&&ae.remove(t.mesh)),_.trap[i].forEach(t=>t&&ae.remove(t.mesh));if(_={turn:1,active:"me",phase:"SCRITTURA",presagi:{me:[],opp:[]},an:{me:6e3,opp:6e3},field:{me:Array(5).fill(null),opp:Array(5).fill(null)},occ:{me:Array(5).fill(null),opp:Array(5).fill(null)},hand:["Myrmorax","Vornakil","Lancia di Brina","Nube di Spore","Onda d'Eclisse"].map(i=>_e[i]),deck:["Abyssarc","Raggio dell'Alba","Corazzon","Serakoth","Lancia di Brina"].map(i=>_e[i]),oppHand:["Lacrimora","Myrmorax","Corazzon","Myrmorax","Serakoth"].map(i=>_e[i]),oppDeck:["Myrmorax","Vornakil","Corazzon"].map(i=>_e[i]),cr:{me:["ACQUA","ACQUA","BESTIA","BUIO","BUIO"],opp:["BUIO","BUIO","ACQUA"]},trap:{me:[],opp:[]},oss:{me:[],opp:[]},oblio:{me:[],opp:[]},summoned:!1,busy:!1,sel:null,over:!1},Mn){let i=null;try{i=JSON.parse(localStorage.getItem("nekrovahl_duel_cfg")||"null")}catch{}const t=nu[nn.get("sfida")]||nu.sevrin,e=iu("player"),n=i&&i.mazzo?{deck:od(Ic(i.mazzo)),abiss:[]}:iu(i&&i.mazzoKey||t.mazzo);_.deck=e.deck,_.hand=_.deck.splice(0,5),_.oppDeck=n.deck,_.oppHand=_.oppDeck.splice(0,5),_.abiss={me:e.abiss,opp:n.abiss},_.terr={me:null,opp:null},_.cr={me:[],opp:[]},i&&i.lp&&(_.an.opp=i.lp);const s=document.querySelector("#plate-opp .who");s&&(s.textContent=i&&i.nome||t.nome);const r=nn.get("leader")||i&&i.leader;if(r&&_e[r]){const a=_e[r];_.leader=a.nome,Ln("opp",2,a,"A"),s&&(nn.get("sfida")==="selvatico"||nn.get("sfida")==="lapide")&&(s.textContent=a.nome.split(",")[0].toUpperCase())}else if(nn.get("sfida")==="selvatico"||nn.get("sfida")==="lapide"){const a=_e.Brezzolo;_.leader=a.nome,_.an.opp=nn.get("sfida")==="lapide"?4500:3e3,Ln("opp",2,a,"A"),s&&(s.textContent=a.nome.split(",")[0].toUpperCase())}o2(),nn.get("tutorial")==="1"&&!document.getElementById("tut-bar")&&l2(),_t("banner").classList.add("hidden"),Bt(),Bc("me"),Ne("Turno 1: Richiamo gratis (1-4 Occhi) · niente attacchi");return}Ln("me",2,_e["Veskara, Tessitrice di Brina"],"A");for(const i of[1,3]){const t=ai(ru,On("opp",i),!0,!1,!0);t.rotation.z=Math.PI,_.trap.opp[i]={card:ru,mesh:t}}Ln("opp",1,_e.Corazzon,"D"),Ln("opp",2,_e.Abyssarc,"A"),Ln("opp",3,_e.Serakoth,"D"),_t("banner").classList.add("hidden"),Bt(),Bc("me"),Ne("Turno 1: Richiamo (1-4 Occhi gratis) e Formula · non si attacca")}function Ln(i,t,e,n){const s={card:e,side:i,idx:t,pos:n,atkMod:0,atkTemp:0,frozen:!1,poison:0,attacked:!1,posChanged:!1,formula:null,relics:[],born:_.turn,kills:0};return s.cardMesh=ai(e,Ze(i,t),!1,n==="D"),i==="opp"&&(s.cardMesh.rotation.z+=Math.PI),s.fig=new hh(e,i),s.fig.base.copy(Ze(i,t)),s.fig.u.guard.value=n==="D"?1:0,_.field[i][t]=s,s}function fa(i,t){_.field[i.side][i.idx]=null,ae.remove(i.cardMesh),i.fig.dispose(),i.relics&&[...i.relics].forEach(e=>Sd(i,e)),i.base&&!t&&Kn(i.side,i.base),i.formula&&(ae.remove(i.formula.mesh),ae.remove(i.formula.link),_.occ[i.side][i.formula.slot]=null,t||(_.oss[i.side].push(i.formula.card),So(i.side,i.formula.card.tipo[0]))),t||(_.oss[i.side].push(i.card),So(i.side,i.card.tipo[0]))}function So(i,t){_.cr[i].length<5&&(_.cr[i].push(t),wh())}function uh(i,t,e,n){const s=[..._.cr[i]];for(let r=0;r<e;r++){const a=s.indexOf(t);if(a<0)return!1;s.splice(a,1)}for(let r=0;r<n;r++){if(!s.length)return!1;let a=s.findIndex(o=>o!==t);a<0&&(a=0),s.splice(a,1)}return _.cr[i]=s,wh(),!0}function dh(i,t,e,n){const s=[..._.cr[i]];for(let r=0;r<e;r++){const a=s.indexOf(t);if(a<0)return!1;s.splice(a,1)}return s.length>=n}function Fo(i,t){const e=t.occhi||0;if(e<=4)return[{offer:[],cr:0,label:"Gratis"}];const n=_.cr[i].filter(l=>(t.tipo||[]).includes(l)).length,s=_.field[i].filter(Boolean),r=t.tipo&&t.tipo[0]||"VUOTO",a=[],o=l=>l.card.nome.split(",")[0];if(e<=6)n>=2&&a.push({offer:[],cr:2,label:`2 Cristalli ${r}`}),s.forEach(l=>a.push({offer:[l],cr:0,label:`Offri ${o(l)}`}));else if(e<=8){n>=2&&s.forEach(l=>a.push({offer:[l],cr:2,label:`Offri ${o(l)} + 2 Cristalli ${r}`}));for(let l=0;l<s.length;l++)for(let c=l+1;c<s.length;c++)a.push({offer:[s[l],s[c]],cr:0,label:`Offri ${o(s[l])} + ${o(s[c])}`})}else for(let l=0;l<s.length&&a.length<6;l++)for(let c=l+1;c<s.length&&a.length<6;c++)for(let h=c+1;h<s.length&&a.length<6;h++)a.push({offer:[s[l],s[c],s[h]],cr:0,label:`3 Offerte: ${o(s[l])} + ${o(s[c])} + ${o(s[h])}`});return a}const au=i=>i.offer.reduce((t,e)=>t+e.card.atk+1,0);function ld(i,t){const e=Fo(i,t);return e.length?e.sort((n,s)=>au(n)-au(s))[0]:null}function T_(i,t){return new Promise(e=>{const n=_t("pay");n.innerHTML=`<div class="ph">RICHIAMO</div><div class="pn">${i.nome.split(",")[0]}</div><div class="pc">${"◉".repeat(i.occhi)} · scegli come pagare</div>`+t.map((s,r)=>`<button data-i="${r}">${s.label}</button>`).join("")+'<button class="no" data-i="-1">Annulla</button>',n.classList.remove("hidden"),n.onpointerdown=s=>{s.stopPropagation();const r=s.target.closest("button");r&&(n.classList.add("hidden"),e(+r.dataset.i<0?null:t[+r.dataset.i]))}})}function zo(i){const t=i.occhi||0,e=i.tipo&&i.tipo[0]||"";return t<=4?"gratis":t<=6?"1 Offerta o 2 Cristalli "+e:t<=8?"2 Offerte o 1 Offerta + 2 Cristalli "+e:"3 Offerte (o Altare del Triplice Sacrificio)"}function Bo(i,t){const e=/Costo (\d)/.exec(i.effetto),n=e?+e[1]:1,s=(/Scuola ([A-Z/]+)/.exec(t.card.effetto)||[0,""])[1].split("/");return{type:i.tipo[0],n,extra:s.includes(i.tipo[0])?0:1}}function ou(i,t){const e=i.effetto||"",n=[],s=[];for(const r of e.split(new RegExp("(?<=[.!])\\s+"))){const a=/^(Se [^:]{3,90}):\s*(.+?)\.?$/.exec(r.trim());if(!a)continue;const o=a[1];if(t==="D"?/Guardia/.test(o)&&!/in Assalto/.test(o):/Assalto/.test(o)&&!/in Guardia/.test(o)){let l=a[2].replace(/^l'attaccante resta Congelato/i,"Congela chi lo attacca").replace(/^il mostro attaccante resta Congelato/i,"Congela chi lo attacca");s.push(l.charAt(0).toUpperCase()+l.slice(1))}}return t==="A"?(n.push(`Assalto · ${i.atk} ATK`,"attacca"),/quando attacca|se attacca|ogni volta che attacca/i.test(e)&&!s.length&&s.push("ha un effetto quando attacca")):n.push(`Guardia · ${i.def} DEF`,"non attacca, regge con la DEF"),n.join(" · ")+(s.length?" · "+s.join(" · "):"")}function A_(i,t){return new Promise(e=>{let n=_t("pospick");n||(n=document.createElement("div"),n.id="pospick",_t("hud").appendChild(n)),_.pendPos=t,gh(),n.innerHTML=`<div class="ph">${i.nome.split(",")[0]} · scegli la posizione</div><div class="pb"><button data-p="A"><b>⚔ ASSALTO</b><span>${ou(i,"A")}</span></button><button data-p="D"><b>⛨ GUARDIA</b><span>${ou(i,"D")}</span></button></div><button class="px" data-p="X">Annulla</button>`,n.classList.remove("hidden"),Ne("Scegli Assalto o Guardia");const s=r=>{n.classList.add("hidden"),n.onpointerdown=null,_.pendPos=null,e(r)};n.onpointerdown=r=>{r.stopPropagation();const a=r.target.closest("[data-p]");if(!a)return;const o=a.dataset.p;s(o==="X"?null:o)}})}async function ph(i,t,e,n="A",s=ld(i,e)){if(!s)return null;s.cr&&uh(i,e.tipo[0],s.cr,0);for(const a of s.offer)pt(a.fig.chest(),"OFFERTA","small"),await jn(a);if(_.field[i][t]&&(t=_.field[i].findIndex(a=>!a)),t<0)return null;const r=Ln(i,t,e,n);return r.offered=(s.offer||[]).length,pa((i==="me"?"Evocato: ":"Avv evoca: ")+e.nome.split(",")[0]+" ("+(n==="A"?"Assalto":"Guardia")+")",i==="me"?"good":"warn"),await Nr(r),await lo(r),_.over||await ho(r),r}async function mh(i){const t=_.trap[i].findIndex(Boolean);if(t<0)return!1;const e=_.trap[i][t];_.trap[i][t]=null,mt.flash(e.mesh.position.clone().setY(.3),4172031,2.2),mt.shockwave(e.mesh.position,4172031,2.5,.6),pt(e.mesh.position.clone().setY(.4),"INSIDIA DISTRUTTA","small good");const n=e.mesh;return await fn(.5,s=>{n.material.opacity=1-s,n.material.transparent=!0,n.position.y=.012+s*.5,n.rotation.x=-Math.PI/2+s*.8}),ae.remove(n),!0}async function lo(i){const t=/Se Evocato: infliggi (\d+) danni all'Anima avversaria/.exec(i.card.effetto||"");if(t){const e=Ye(i.side);if(_.an[e]-=+t[1],mt.fx_damage(i.fig.chest(),16732192),pt(i.fig.chest(),"-"+t[1]),Bt(),Bn())return}if(/Se Evocato: distruggi 1 Arcano o Insidia avversaria/.test(i.card.effetto)&&(await mh(Ye(i.side))||pt(i.fig.chest(),"NESSUN BERSAGLIO","small"),await Ve(.25)),/Se Evocato: metti 1 mostro avversario in Guardia/.test(i.card.effetto)){const e=_.field[Ye(i.side)].filter(n=>n&&n.pos==="A").sort((n,s)=>he(s)-he(n))[0];e&&(e.pos="D",e.frozen=!0,await fn(.3,n=>{e.fig.u.guard.value=n,e.cardMesh.rotation.z=(e.side==="opp"?Math.PI:0)+n*Math.PI/2}),mt.flash(e.fig.chest(),9429247,2),pt(e.fig.chest(),"GUARDIA · CONGELATO","small"),Ge(e,"❄ CONGELATO","fz"))}Bt()}const he=i=>Math.max(0,i.card.atk+i.atkMod+(i.atkTemp||0)+W_(i)),Ii=i=>Math.max(0,i.card.def+(i.defTemp||0)+X_(i));function C_(i){const t=/\+(\d+) Assalto/.exec(i.effetto);return t?+t[1]:0}function R_(i){var t;return((t=(i&&i.relics||[]).find(e=>e.card.categoria==="EQUIPAGGIAMENTO"))==null?void 0:t.card)||null}function Vi(i,t){return(i&&i.relics||[]).some(e=>typeof t=="string"?e.card.slug===t:t.test(e.card.effetto||""))}function ua(i){const t=i.formula&&i.formula.card,e=R_(i),n=t?t.tipo:e&&e.tipo&&e.tipo.length?e.tipo:i.card.tipo;let s=he(i),r=!1,a=null;return t?(s=Math.min(s+C_(t),w_[i.card.occhi]||99999),a=Ti(t),r=/perforant/.test(t.effetto)):/danni perforanti/i.test(i.card.effetto||"")&&(r="guardia"),{atk:s,types:n,pierce:r,shape:a,formula:t,equip:e,vfx:nd(i.card,t,e)}}function cd(i,t){return i.some(e=>(b_[e]||[]).some(n=>t.card.tipo.includes(n)))?200:0}function da(i,t,e,n=!0){const s=e.atk+cd(e.types,t),r={a:s,d:0,destroyDef:!1,destroyAtt:!1,dmgDefOwner:0,dmgAttOwner:0,bonus:s-e.atk};if(e.shape==="Velo")return{...r,veil:!0};if(t.pos==="A"){const a=he(t);r.d=a,s>a?(r.destroyDef=!0,r.dmgDefOwner=s-a):s<a?(r.destroyAtt=n,r.dmgAttOwner=n?a-s:0):(r.destroyDef=!0,r.destroyAtt=n)}else{const a=Ii(t);r.d=a,s>a?(r.destroyDef=!0,e.pierce&&(r.dmgDefOwner=s-a)):s<a&&(r.dmgAttOwner=n?a-s:0)}return t.protect&&(r.destroyDef=!1),i.protect&&(r.destroyAtt=!1),r.destroyDef&&t.shield&&(r.destroyDef=!1,r.shieldAbsorbDef=!0),r.destroyAtt&&i.shield&&(r.destroyAtt=!1,r.shieldAbsorbAtt=!0),r}window.__battleTest={battle:da,attackProfile:ua,cycleBonus:cd,runDemo:i=>_d(i),getDemos:()=>xd};const Ye=i=>i==="me"?"opp":"me";function Ne(i){_t("hint").textContent=i}function ko(i){const t=i.clone().project(Xe);return[(t.x*.5+.5)*window.innerWidth,(-t.y*.5+.5)*window.innerHeight]}const hs=[];let Uc=!1;const yi=[];function pa(i,t=""){if(!i)return;const e=typeof _<"u"&&_&&_.turn?_.turn:1;if(yi.length&&yi[0].text===i&&yi[0].turn===e)return;yi.unshift({turn:e,text:i,cls:t}),yi.length>20&&(yi.length=20);const n=_t("log-list");n&&(n.innerHTML=yi.map(s=>`<div class="log-row ${s.cls}"><small>T${s.turn}</small>${s.text}</div>`).join(""))}function hd(i,t){pa(i,t||""),_t("feed")&&(hs.length&&hs[hs.length-1].text===i||(hs.push({text:i,cls:t}),Uc||P_()))}async function P_(){Uc=!0;const i=_t("feed");for(;hs.length;){const t=hs.shift(),e=document.createElement("div");for(e.className="fe "+(t.cls||""),e.textContent=t.text,i.appendChild(e),e.offsetWidth,e.classList.add("in");i.children.length>3;)i.firstChild.remove();setTimeout(()=>{e.classList.add("out"),setTimeout(()=>e.remove(),400)},3400),await new Promise(n=>setTimeout(n,hs.length>2?350:700))}Uc=!1}let lu=0;function pt(i,t,e=""){if(e.includes("small")){hd(t,e);return}let[n,s]=ko(i);s-=lu++%3*26,setTimeout(()=>lu--,1200);const r=document.createElement("div");r.className="dmg "+e,r.textContent=t,r.style.left=n+"px",r.style.top=s+"px",_t("floaters").appendChild(r),setTimeout(()=>r.remove(),1500)}function _s(i){return"#"+new Lt(i).getHexString()}function I_(i,t){const e=_t("title");e.style.setProperty("--c",_s(ve[i.tipo[0]])),e.innerHTML=`<div class="k">${i.categoria==="MAGO"?"MAGO":"RICHIAMO"} · ${i.rarita||""} · ${i.tipo.join("/")}</div><div class="n">${i.nome.split(",")[0].toUpperCase()}</div>
   <div class="s">${"◉".repeat(i.occhi)} &nbsp;<span class="a">ASSALTO ${i.atk}</span><span class="g">GUARDIA ${i.def}</span></div>`,e.classList.remove("hidden"),e.style.animation="none",e.offsetWidth,e.style.animation=""}function L_(){const i=_.sel;i&&i.kind==="hand"&&_.hand[i.i]?ke(_.hand[i.i]):i&&i.kind==="unit"&&i.u?ke(i.u.card,i.u):ke(null)}function ke(i,t,e){const n=_t("info");if(clearTimeout(n._t),!i){n.classList.add("hidden");return}e&&(n._t=setTimeout(L_,3500));const s=i.atk!=null;let r="";if(s){const c=t?he(t):i.atk,h=t?Ii(t):i.def;r=`<div class="st"><span class="a">ASSALTO ${c}</span> · <span class="g">GUARDIA ${h}</span>${t&&t.poison?" · ☠ Veleno "+t.poison:""}</div>`}let a="";s&&(a=`<div class="fx">${t?"":"RICHIAMO: "+zo(i)}${t&&t.formula?"FORMULA CARICATA: "+t.formula.card.nome+" · cariche "+t.formula.charges:""}${t&&t.frozen?" · CONGELATO":""}</div>`);const o=t&&t.relics&&t.relics.length?'<div class="fxl" style="color:#ffd878">'+t.relics.map(c=>"✦ "+c.card.nome+": "+c.card.effetto).join("<br>")+"</div>":"",l=i.effetto||(i.categoria==="MAGO"?"<i>Mago · Nessun effetto innato: il potere nasce dall'Equipaggiamento.</i>":i.lore||"");n.innerHTML=`<h3>${i.nome}</h3><div class="meta">${i.categoria} · ${(i.tipo||[]).join("/")}${i.occhi?" · "+i.occhi+" OCCHI":""}</div>${r}<div>${l}</div>${o}${a}`,n.classList.remove("hidden")}function fd(){const i=_t("hand");i.innerHTML="";const t=_.hand.length,e=Math.min(window.innerWidth*.092,86);_.hand.forEach((n,s)=>{const r=document.createElement("div");r.className="card";const a=ha[n.nome]||ds[n.nome];a?r.style.backgroundImage=`url(${_i}assets/carte/${a}.webp)`:(r.classList.add("gen"),r.innerHTML=n.atk!=null?`<div class="nm">${n.nome.split(",")[0]}</div><div class="sym" style="color:${_s(ve[n.tipo[0]])}">◉</div><div class="ty">${"◉".repeat(n.occhi||0)} ${n.tipo[0]}<br>${n.atk} / ${n.def}</div>`:`<div class="nm">${n.nome}</div><div class="sym">${Ti(n)==="Onda"?"≋":Ti(n)==="Velo"?"◌":"➶"}</div><div class="ty">FORMULA · ${Ti(n).toUpperCase()}<br>${n.tipo[0]}</div>`,r.style.borderColor=_s(ve[n.tipo[0]]));const o=s-(t-1)/2,l=_.sel&&_.sel.kind==="hand"&&_.sel.i===s;if(r.style.left=o*e*(Mn?.8:.9)-e/2+(Mn?22:0)+"px",r.style.transform=l?"translateY(-54%) scale(1.38)":`rotate(${o*4}deg) translateY(${Math.abs(o)*3}px)`,r.style.zIndex=l?60:10+s,l&&r.classList.add("sel"),Mn&&_.active==="me"&&!_.busy){const c=Yi(n);c&&(r.classList.add("off"),r.title=c)}r.addEventListener("pointerdown",c=>{c.stopPropagation(),Nc(s)}),i.appendChild(r)})}const Lr={me:6e3,opp:6e3};function U_(i,t){if(Lr["_t"+i]===t)return;const e=Lr[i];Lr["_t"+i]=t;const n=_t("plate-"+i),s=t<e,r=Math.min(100,Math.max(0,t/60));if(_t("bar-"+i).style.width=r+"%",setTimeout(()=>_t("chip-"+i).style.width=r+"%",450),s){n.classList.remove("hit"),n.offsetWidth,n.classList.add("hit");const l=document.createElement("div");l.className="lpd",l.textContent="-"+(e-t),n.appendChild(l),setTimeout(()=>l.remove(),1300)}else if(t>e){n.classList.remove("heal"),n.offsetWidth,n.classList.add("heal");const l=document.createElement("div");l.className="lph",l.textContent="+"+(t-e),n.appendChild(l),setTimeout(()=>l.remove(),1300)}const a=performance.now(),o=()=>{const l=Math.min(1,(performance.now()-a)/800);Lr[i]=Math.round(e+(t-e)*(1-Math.pow(1-l,3))),_t("an-"+i).textContent=Lr[i],l<1&&requestAnimationFrame(o)};o()}function Bt(){for(const o of["me","opp"])U_(o,Math.max(0,_.an[o]));Cd(),wh();const i=!i2()&&_.active==="me"&&!_.busy&&!_.over;_t("btn-end").classList.toggle("ready",i),_t("btn-end").innerHTML=_.active==="me"?"FINE<br>TURNO":"<small>TURNO</small><br>AVVERSARIO",_t("deck-me").textContent=_.deck.length,_t("oss-me").textContent=_.oss.me.length,_t("deck-opp").textContent=_.oppDeck.length,_t("hand-opp").textContent=_.oppHand.length,_t("turn").textContent="TURNO "+_.turn,_t("btn-end").disabled=_.busy||_.active!=="me"||_.over,fd(),gh();const t=_.sel&&_.sel.kind==="unit"?_.sel.u:null;_t("btn-direct").classList.toggle("hidden",!(t&&t.pos==="A"&&!t.attacked&&!t.frozen&&_.phase!=="SCRITTURA 2"&&_.turn>1&&_.field.opp.every(o=>!o)&&!_.busy)),_t("btn-pos").classList.toggle("hidden",!(t&&(!t.posChanged||Mn&&/cambiare la posizione di questo mostro anche dopo/.test(t.card.effetto||"")&&!t.aliante)&&!t.formula&&!t.frozen&&!t.locked&&!_.busy&&_.active==="me"));const e=_t("btn-mut");e&&e.classList.toggle("hidden",!(Mn&&t&&hr(t)&&!_.busy&&_.active==="me"));const n=_.sel&&_.sel.kind==="hand"?_.hand[_.sel.i]:null,s=_t("btn-play");if(s){const o=!!(n&&Go.includes(n.categoria)&&!_.busy&&_.active==="me"&&!_.over);if(s.classList.toggle("hidden",!o),o){const l=Yi(n);s.classList.toggle("off",!!l),s.textContent="GIOCA "+n.nome.split(",")[0].toUpperCase()}}const r=_t("btn-set");if(r){const o=!!(n&&n.categoria==="ARCANO"&&n.sottotipo==="LAMPO"&&Sn("me")>=0&&!_.busy&&_.active==="me"&&!_.over);r.classList.toggle("hidden",!o)}const a=_t("btn-abil");if(a){const o=!!(Mn&&t&&/1 volta per turno: fai tornare in mano 1 mostro avversario/.test(t.card.effetto||"")&&!t.velUsed&&_.field.opp.some(Boolean)&&_.phase!=="SCONTRO"&&!_.busy&&_.active==="me"&&!_.over),l=!!(t&&Vi(t,"bastone_ossa_vive")&&!t.abilUsed&&_.field.opp.some(h=>h&&h.pos==="D")&&!_.busy&&_.active==="me"&&!_.over),c=o||l;a.classList.toggle("hidden",!c),l?a.textContent="DISTRUGGI GUARDIA (1/T)":o&&(a.textContent="RIMBALZA (1/T)")}(_.busy||_.active!=="me"||!t)&&_.pend&&(_.pend=null,_t("atkc").classList.add("hidden"))}const de={me:[],opp:[],occ:[],terr:null};function D_(){for(const t of["me","opp"])for(let e=0;e<5;e++){const n=new tt(new Qt(js+.36,Zs+.36),new Gt({color:16760944,transparent:!0,opacity:0,blending:kt,depthWrite:!1,map:Il()}));n.rotation.x=-Math.PI/2,n.position.copy(Ze(t,e)),n.position.y=.04,n.renderOrder=6,ae.add(n),de[t].push(n)}for(let t=0;t<5;t++){const e=new tt(new Qt(js*.82+.24,Zs*.82+.24),new Gt({color:11895039,transparent:!0,opacity:0,blending:kt,depthWrite:!1,map:Il()}));e.rotation.x=-Math.PI/2,e.position.copy(On("me",t)),e.position.y=.04,e.renderOrder=6,ae.add(e),de.occ.push(e)}const i=new tt(new Qt(js*.85+.26,Zs*.85+.26),new Gt({color:7405464,transparent:!0,opacity:0,blending:kt,depthWrite:!1,map:Il()}));i.rotation.x=-Math.PI/2,i.position.set(-4.05,.04,1),i.renderOrder=6,ae.add(i),de.terr=i}let Ka;function Il(){if(Ka)return Ka;const i=document.createElement("canvas");i.width=128,i.height=160;const t=i.getContext("2d");return t.fillStyle="rgba(255,255,255,.16)",t.fillRect(10,10,108,140),t.strokeStyle="#fff",t.lineWidth=10,t.shadowColor="#fff",t.shadowBlur=14,t.strokeRect(10,10,108,140),Ka=new on(i),Ka}function gh(){for(const t of["me","opp"])de[t].forEach(e=>e.userData.on=0);if(de.occ.forEach(t=>t.userData.on=0),de.terr&&(de.terr.userData.on=0),_.busy||_.active!=="me")return;const i=_.sel;if(i&&i.kind==="hand"){const t=_.hand[i.i];if(t.categoria==="FORMULA")_.field.me.forEach((e,n)=>{if(e&&e.card.categoria==="MAGO"&&!e.formula){const s=Bo(t,e);dh("me",s.type,s.n,s.extra)&&(de.me[n].userData.on=1,de.me[n].material.color.set(10186239))}});else if((t.categoria==="RELIQUIA"||t.categoria==="EQUIPAGGIAMENTO")&&Sn("me")>=0){const e=t.equip&&t.equip.slot||(/^(TESTA|CORPO|ARMA|TOMO|SCUDO)/.exec(t.effetto||"")||[])[1],n=t.categoria==="EQUIPAGGIAMENTO"||t.solo_maghi||t.equip&&t.equip.bersaglio==="MAGO";_.field.me.forEach((s,r)=>{s&&(!n||s.card.categoria==="MAGO")&&(!e||!s.relics.some(a=>(a.card.equip&&a.card.equip.slot||"")===e||(a.card.effetto||"").startsWith(e)))&&(de.me[r].userData.on=1,de.me[r].material.color.set(n?16765024:7393535))})}else if(t.categoria==="ARCANO"){if(/Scegli 1 tuo mostro LUCE/.test(t.effetto||"")&&_.field.me.forEach((e,n)=>{e&&bn(e).includes("LUCE")&&(de.me[n].userData.on=1,de.me[n].material.color.set(16770720))}),t.sottotipo==="LAMPO"){const e=Sn("me");e>=0&&(de.occ[e].userData.on=1,de.occ[e].material.color.set(11895039))}}else if(t.categoria==="INSIDIA"&&!Yi(t)){const e=Sn("me");e>=0&&(de.occ[e].userData.on=1,de.occ[e].material.color.set(13648127))}else t.categoria==="TERRENO"&&de.terr?(de.terr.userData.on=1,de.terr.material.color.set(ve[t.tipo[0]]||7405464)):Be(t)&&!Yi(t)&&_.field.me.forEach((e,n)=>{e||(de.me[n].userData.on=1,de.me[n].material.color.set(16762976))})}if(i&&i.kind==="unit"&&!ia(i.u)&&_.field.opp.forEach((t,e)=>{t&&(de.opp[e].userData.on=1,de.opp[e].material.color.set(16728128))}),i&&i.kind==="unit"&&(de.me[i.u.idx].userData.on=1,de.me[i.u.idx].material.color.set(16777215)),_.pendPos!=null&&de.me[_.pendPos]&&(de.me[_.pendPos].userData.on=1,de.me[_.pendPos].material.color.set(16769168)),i&&i.kind==="unit"&&i.u&&!ia(i.u)){const t=_.field.opp.filter(Boolean).map(n=>n.fig.base),e=_.turn>1&&t.length===0;xs.updateAttackBeams(i.u.fig.base,t,e)}else xs.updateAttackBeams(null,[],!1)}const Qa=new Map;function O_(i){const t=[];return i.frozen&&t.push(["fz","❄ CONGELATO"]),i.poison&&t.push(["p","☠ AVVELENATO"+(i.poison>1?" "+i.poison:"")]),i.locked&&t.push(["lk","🔒 SIGILLATO"]),i.shield&&t.push(["sh","✦ SCUDO"]),i.burn&&t.push(["bn","🔥 BRUCIATO"]),t}const bo=new Map;function Ge(i,t,e=""){if(!i||!i.fig)return;let n=bo.get(i);n||(n=document.createElement("div"),_t("floaters").appendChild(n),bo.set(i,n)),n.className="scall "+e,n.textContent=t,n.style.animation="none",n.offsetWidth,n.style.animation="",n._until=performance.now()+1900}function N_(){const i=performance.now();for(const[t,e]of bo){if(!_.field.me.includes(t)&&!_.field.opp.includes(t)||i>e._until){e.remove(),bo.delete(t);continue}const n=t.fig.chest();n.y+=.55;const[s,r]=ko(n);e.style.transform=`translate(${s}px,${r}px) translate(-50%,-100%)`}}function F_(){const i=new Set;for(const t of["me","opp"])for(const e of _.field[t]){if(!e)continue;i.add(e);let n=Qa.get(e);n||(n=document.createElement("div"),n.className="badge",_t("floaters").appendChild(n),Qa.set(e,n));const s=e.fig.base.clone();s.z+=.98;const[r,a]=ko(s),o=he(e),l=Ii(e),c=o>e.card.atk?" buff":o<e.card.atk?" debuff":"",h=l>e.card.def?" buff":l<e.card.def?" debuff":"";let f=`<span class="${e.pos==="A"?"on":""} a${c}">⚔ ${o}</span><span class="${e.pos==="D"?"on":""} g${h}">🛡 ${l}</span>${e.formula?'<span class="f">◈</span>':""}`;const u=(e.relics||[]).filter(x=>x.card.categoria==="EQUIPAGGIAMENTO");u.length&&(f+=u.map(x=>`<span class="eq">✦ ${x.card.nome.split(" ").slice(0,2).join(" ")}</span>`).join(""));const p=O_(e),g=p.length?`<div class="sts">${p.map(([x,m])=>`<span class="st ${x}">${m}</span>`).join("")}</div>`:"";f+=g,n._h!==f&&(n.innerHTML=f,n._h=f),n.classList.toggle("hasst",p.length>0),n.style.transform=`translate(${r}px,${a}px) translate(-50%,0)`,n.style.opacity=e.fig.u.dissolve.value>.5?0:1,n.style.setProperty("--c",_s(ve[e.card.tipo[0]]))}for(const[t,e]of Qa)i.has(t)||(e.remove(),Qa.delete(t))}const fn=(i,t)=>mt.job(i,t),ge=(i,t,e)=>new P(i,t,e),ud=()=>Math.tan(rs.degToRad(Xe.fov)/2);function dd(i){for(const t of lr)t.alphaT=!i||i.has(t)?1:0}function pd(i){Jn=1,_t("hud").classList.add("action"),_t("skip").classList.remove("hidden"),dd(i),_.focus=[...i],ke(null)}async function wo(){const i=(_.focus||[]).filter(e=>lr.has(e));hn.tpos.copy(vs),hn.tlook.copy(or),dd(null),_t("fx-label").classList.add("hidden");const t=i.map(e=>[e.scale,e.stage.clone()]);await fn(.45,e=>{const n=Gi(e);i.forEach((s,r)=>{s.scale=t[r][0]+(1-t[r][0])*n,s.stage.copy(t[r][1]).multiplyScalar(1-n)})}),i.forEach(e=>{e.scale=1,e.stage.set(0,0,0),e.offset.set(0,0,0)}),_t("hud").classList.remove("action"),_t("skip").classList.add("hidden"),Jn=1,_.focus=[]}_t("skip").addEventListener("pointerdown",i=>{i.stopPropagation(),Jn=Math.max(Jn,5)});oa.addEventListener("pointerdown",()=>{_&&_.focus&&_.focus.length&&(Jn=Math.max(Jn,5))},!0);function z_(i){const t=ud()*Xe.aspect,e=Math.max(4.8,2.6/(t*2)*1.1);hn.tpos.set(i.x*.6,1.9,i.z+e),hn.tlook.set(i.x,1,i.z)}function B_(i,t,e){const n=t.clone().sub(i).setY(0),s=n.length();n.normalize();const a=ge(n.z,0,-n.x).clone().negate(),o=n.clone().negate(),l=rs.degToRad(e==="Onda"?58:28),c=i.clone().add(t).multiplyScalar(.5),h=ud()*Xe.aspect,f=s*Math.cos(l)+3.4,u=Math.max(4.8,f/(2*h)*1.04+s*Math.sin(l)*.45),p=a.multiplyScalar(Math.cos(l)).add(o.multiplyScalar(Math.sin(l))).normalize();hn.tpos.copy(c).addScaledVector(p,u),hn.tpos.y=2,hn.tlook.copy(c).setY(1.05)}function vh(i){kc=Math.max(kc,performance.now()+i*1e3)}function Dc(i="#c01020",t=1){const e=_t("vig");e&&(e.style.setProperty("--c",i),e.style.opacity=String(.55*t),e.classList.remove("go"),e.offsetWidth,e.classList.add("go"))}let to;function k_(){if(to)return to;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.translate(128,128);const e=t.createRadialGradient(0,0,4,0,0,90);e.addColorStop(0,"rgba(255,255,255,.9)"),e.addColorStop(.35,"rgba(255,255,255,.25)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.beginPath(),t.ellipse(0,0,60,26,0,0,7),t.fill(),t.strokeStyle="#fff",t.shadowColor="#fff",t.shadowBlur=10;for(let n=0;n<9;n++){let s=n/9*6.283+Math.random()*.4,r=10,a=0,o=0;for(t.lineWidth=4,t.beginPath(),t.moveTo(0,0);r<120;)r+=12+Math.random()*10,s+=(Math.random()-.5)*.6,a=Math.cos(s)*r,o=Math.sin(s)*r*.55,t.lineTo(a,o),t.lineWidth=Math.max(1,t.lineWidth-.5);t.stroke()}return to=new on(i),to}function md(i,t,e,n){const s=mt.groundDisc(k_(),t,.1,i.clone().setY(.03),1);return s.renderOrder=7,mt.job(n,r=>{const a=Math.min(1,r*4);s.scale.setScalar(.1+e*Gi(a)),s.material.opacity=r<.7?1:(1-r)/.3},()=>mt.kill(s)),s}let gd=0;async function Nr(i){const t=gd++>0;_.busy=!0,Bt();const e=i.fig,n=ve[i.card.tipo[0]],s=Ze(i.side,i.idx);e.u.dissolve.value=1,e.scale=1,i.cardMesh.material.emissiveIntensity=1,pd(new Set([e])),z_(s.clone().setZ(s.z+.3)),t&&(Jn=1/.55),md(s,n,3.4,2.6),mt.flash(s.clone().setY(.1),n,1.6),mt.shake=.25;for(let a=0;a<26;a++)mt.add.emit(s.clone().add(ge((Math.random()-.5)*1.4,.05,(Math.random()-.5)*.6)),ge((Math.random()-.5)*.8,1.5+Math.random()*2,0),Math.random()<.5?16752704:n,.12,.9);await Ve(.35),mt.summon(s,n,2),I_(i.card,i.pos);const r=(e.h||2)*1.05;await fn(1,a=>{const o=Gi(a);e.u.dissolve.value=Math.max(0,1-a*1.6),e.offset.y=-r*(1-o),e.scale=1+.85*o;for(let l=0;l<3;l++)mt.norm.emit(s.clone().add(ge((Math.random()-.5)*1.6,.05,(Math.random()-.5)*.5)),ge((Math.random()-.5)*1.2,Math.random()*1.4,(Math.random()-.5)*.4),3813416,.35,.9);Math.random()<.6&&mt.add.emit(s.clone().add(ge((Math.random()-.5)*1.2,Math.random()*r*o,0)),ge(0,1.2,0),Math.random()<.5?16760944:n,.1,.7)}),e.offset.y=0,e.u.dissolve.value=0,vh(.07),mt.shockwave(s,n,4.2,.7),mt.shake=.5,mt.flash(e.chest(),n,2.4),mt.burst(s.clone().add(ge(0,.1,0)),6969928,50,3,.35,{norm:!0,g:1}),await Ve(.55),i.cardMesh.material.emissiveIntensity=.08,_t("title").classList.add("hidden"),await wo(),mt.shockwave(s,n,3.2,.5),_.busy=!1,Bt()}async function jn(i){const t=i.fig;if(/Se viene distrutta: l'avversario scarta 1 carta a caso/.test(i.card.effetto)){const r=i.side==="me"?_.oppHand:_.hand;if(r.length){const a=r.splice(Math.floor(Math.random()*r.length),1)[0];_.oss[Ye(i.side)].push(a),pt(t.chest(),"SCARTO: "+a.nome.split(",")[0],"small")}}const e=ve[i.card.tipo[0]],n=t.base.clone(),s=(t.h||2)*t.scale;await fn(.16,r=>{t.u.flash.value=r,t.offset.x=(Math.random()-.5)*.08}),vh(.06),mt.shatter(t.root.position,s,e),md(n,16719904,2.6,1.4),await fn(.95,r=>{t.u.dissolve.value=Math.max(.001,r),t.u.flash.value=.8*(1-r),t.offset.set(0,-r*r*s*.6,0);for(let a=0;a<3;a++)mt.norm.emit(n.clone().add(ge((Math.random()-.5)*1,Math.random()*s*(1-r),(Math.random()-.5)*.4)),ge((Math.random()-.5)*.5,.8+Math.random(),0),2762274,.3,1.2);Math.random()<.7&&mt.add.emit(n.clone().add(ge((Math.random()-.5)*.9,.3+Math.random()*s*.8,0)),ge(0,-2.2-Math.random()*1.5,0),Math.random()<.5?13691135:16724032,.16,.5)}),fa(i)}async function vd(i,t,e,n=[]){const s=e.vfx,r=Ye(i.side),a=i.fig.base.clone(),o=t[0]?t[0].fig.base.clone():ge(a.x,0,r==="me"?vn.me.tana:vn.opp.tana),l=o.clone().sub(a).setY(0).normalize(),c=new Set([i.fig,...t.map(M=>M.fig),...n]);pd(c);const h=.8,f=a.clone().addScaledVector(l,-h),u=o.clone().addScaledVector(l,h);B_(f,u,e.shape);const p=t.map(M=>M.fig),g=1.6;await fn(.42,M=>{const y=Gi(M);i.fig.stage.copy(l).multiplyScalar(-h*y),i.fig.scale=1+(g-1)*y,p.forEach(I=>{I.stage.copy(l).multiplyScalar(h*y),I.scale=1+(g-1)*y})});const x=(t[0]?t[0].fig:{chest:()=>u.clone().setY(.9)}).chest(),m=!e.formula&&["rock_eruption","feral_claws","steel_slash","bone_quake","strike"].includes(s.fx),d=m?Math.min(f.distanceTo(u)*.42,2.3):.3;if(i.formula&&i.formula.mesh){const M=i.formula.mesh;M.material.map=ta(i.formula.card),M.material.emissiveMap=M.material.map,M.material.emissiveIntensity=.6,M.material.needsUpdate=!0}await fn(.22,M=>{const y=Gi(M);i.fig.offset.copy(l).multiplyScalar(-.35*y),i.fig.offset.y=m?0:.2*y});const S=mt.play(s.fx,{from:i.fig.chest(),to:x,color:s.color,variant:s.variant,atk:e.atk,targets:t.length?t.map(M=>M.fig.chest()):[x],dir:l});fn(.28,M=>{i.fig.offset.copy(l).multiplyScalar(-.35+(d+.35)*Gi(M));for(let y=0;y<3;y++)mt.add.emit(i.fig.chest().add(ge((Math.random()-.5)*.4,(Math.random()-.5)*.6,(Math.random()-.5)*.4)),l.clone().multiplyScalar(-1.5),s.color,.16,.35)}),await S;{const M=e.atk>=1500,y=Math.min(1.6,Math.max(.65,(e.atk||900)/1100));if(vh(Math.min(.11,.045+(e.atk||800)/3400*.065)),mt.shake=Math.min(.95,.38+(e.atk||800)/2600*.52),Oe.impact(y,!t.length),mt.doubleShockwave(x.clone().setY(0),s.color,M?4.8:3.5),mt.flash(x,16777215,M?2.6:1.8),t.length)M&&(Dc(_s(s.color),.6),Mi=.7);else{Dc("#d01020",1),Mi=1;const I=_t("plate-"+r);I&&(I.classList.remove("direct"),I.offsetWidth,I.classList.add("direct"))}}for(const M of t){M.fig.u.flash.value=Math.max(M.fig.u.flash.value,.6);const y=l.clone().multiplyScalar(.5);fn(.45,I=>M.fig.offset.copy(y).multiplyScalar(Math.sin(I*Math.PI)))}await Ve(.4),await fn(.25,M=>i.fig.offset.copy(l).multiplyScalar(d*(1-Gi(M))).setY(0)),i.fig.offset.set(0,0,0)}async function Eo(i,t){if(pa((i.side==="me"?"Tu: ":"Avv: ")+i.card.nome.split(",")[0]+(t?" attacca "+t.card.nome.split(",")[0]:" ATTACCO DIRETTO!"),t?"warn":"dmg"),!t||he(i)>=1800){const o=vs.clone().lerp(or,.14);hn.tpos.copy(o),setTimeout(()=>{(!_.focus||!_.focus.length)&&hn.tpos.copy(vs)},520)}_.busy=!0,_.sel=null,Bt(),ke(null);const e=ua(i),n=Ye(i.side);let s=t?[t]:[];if(t&&e.shape==="Onda"&&(s=[t,_.field[n][t.idx-1],_.field[n][t.idx+1]].filter(Boolean)),await j_(i,t)){i.attacked=!0,await wo(),_.busy=!1,Bt(),Bn();return}if(await vd(i,s,e),!t){const o=i.fig.chest().add(ge(0,0,n==="me"?2.5:-2.5));_.an[n]-=e.atk,mt.fx_damage(o,16721976),pt(o,"-"+e.atk)}const r=new Set;let a=0;if(s.forEach((o,l)=>{const c=da(i,o,e,l===0);if(c.veil){o.poison=3,pt(o.fig.chest(),"VELENO","small good");return}c.bonus&&pt(i.fig.chest(),"+"+c.bonus+" CICLO","small good"),c.destroyDef&&r.add(o),c.destroyAtt&&r.add(i),c.dmgDefOwner&&(_.an[o.side]-=c.dmgDefOwner,mt.fx_damage(o.fig.chest(),16721976),pt(o.fig.chest(),"-"+c.dmgDefOwner)),c.dmgAttOwner&&(_.an[i.side]-=c.dmgAttOwner,mt.fx_damage(i.fig.chest(),16721976),pt(i.fig.chest(),"-"+c.dmgAttOwner)),c.shieldAbsorbDef&&(o.shield=!1,mt.flash(o.fig.chest(),16769136,2.6),Ge(o,"✦ SCUDO ASSORBE","sh")),c.shieldAbsorbAtt&&(i.shield=!1,mt.flash(i.fig.chest(),16769136,2.6),Ge(i,"✦ SCUDO ASSORBE","sh")),!c.dmgDefOwner&&!c.dmgAttOwner&&!c.destroyDef&&!c.shieldAbsorbDef&&pt(o.fig.chest(),"RESPINTO","small"),c.destroyDef&&e.formula&&/guadagni 500 Anima/.test(e.formula.effetto)&&(a+=500)}),Z_(i,s,r),a&&(_.an[i.side]+=a,mt.fx_heal(i.fig.chest()),pt(i.fig.chest(),"+"+a,"good")),i.extraAtk?(i.extraAtk=!1,i.attacked=!1,pt(i.fig.chest(),"2° ATTACCO · FOLGORE","small good")):i.attacked=!0,i.atkTemp=i.atkTemp||0,i.formula&&(i.formula.charges--,i.formula.charges<=0)){const o=i.formula;i.formula=null,_.occ[i.side][o.slot]=null,_.oss[i.side].push(o.card),So(i.side,o.card.tipo[0]),mt.flash(o.mesh.position,10186239,1),ae.remove(o.mesh),ae.remove(o.link)}Bt(),await Ve(.35),await Promise.all([...r].map(o=>jn(o))),await wo(),_.busy=!1,Bt(),Bn()}const xd=[{label:"FUOCO · Vampata",att:"Cinerion, Titano di Brace",as:"me",tgt:"Serakoth"},{label:"GHIACCIO · Brina",att:"Veskara, Tessitrice di Brina",as:"me",tgt:"Abyssarc"},{label:"FULMINE · Folgore",att:"Kerzath, Pilastro del Fulmine",as:"me",tgt:"Vornakil"},{label:"ROCCIA · Terra",att:"Vornakil",as:"me",tgt:"Serakoth"},{label:"MAROSO · Acqua",att:"Abyssarc",as:"opp",tgt:"Vornakil"},{label:"OMBRE · Buio",att:"Lacrimora",as:"opp",tgt:"Vornakil"},{label:"ARTIGLI · Bestia",att:"Myrmorax",as:"me",tgt:"Serakoth"},{label:"BRINA · Congelato",att:"Serakoth",as:"opp",tgt:"Vornakil"},{label:"DARDO · Lancia Brina",att:"Veskara, Tessitrice di Brina",as:"me",f:"Lancia di Brina",tgt:"Abyssarc"},{label:"DARDO · Raggio Alba",att:"Veskara, Tessitrice di Brina",as:"me",f:"Raggio dell'Alba",tgt:"Abyssarc"},{label:"ONDA · Eclisse",att:"Veskara, Tessitrice di Brina",as:"me",f:"Onda d'Eclisse",tgt:"Abyssarc",multi:["Corazzon","Serakoth"]},{label:"VELO · Spore",att:"Veskara, Tessitrice di Brina",as:"me",f:"Nube di Spore",tgt:"Abyssarc"}];async function _d(i){var l;if(_.busy||_.over)return;_.busy=!0,_.sel=null,Bt(),(l=_t("fxmenu"))==null||l.classList.add("hidden");const t=[],e=(c,h,f)=>{const u=new hh(_e[c],h);return u.base.copy(Ze(h,f)),t.push(u),{fig:u,side:h,card:_e[c]}},n=Ye(i.as),s=e(i.att,i.as,2),r=[e(i.tgt,n,2)];i.multi&&(r.push(e(i.multi[0],n,1)),r.push(e(i.multi[1],n,3)));const a=i.f?_e[i.f]:null;s.formula=a?{card:a,mesh:null}:null;const o={vfx:nd(_e[i.att],a),formula:a,shape:a?Ti(a):null};await Ve(.1),await vd(s,r,o),await Ve(.2),await wo(),t.forEach(c=>c.dispose()),_.busy=!1,Bt()}function G_(){if(!id)return;const i=_t("fxmenu");xd.forEach(t=>{const e=document.createElement("button");e.textContent=t.label,e.addEventListener("pointerdown",n=>{n.stopPropagation(),_d(t)}),i.appendChild(e)}),_t("btn-fx").addEventListener("pointerdown",t=>{t.stopPropagation(),_.busy||i.classList.toggle("hidden")})}function Bn(){if(_.an.me>0&&_.an.opp>0)return!1;_.over=!0;const i=_t("banner"),t=_.an.opp<=0&&_.an.me>0;if(Mn){try{localStorage.setItem("nekrovahl_esito",JSON.stringify({sfida:nn.get("sfida")||"sevrin",leader:_.leader||null,esito:t?"vittoria":"sconfitta",turni:_.turn,t:Date.now()}))}catch{}return i.innerHTML=(t?"VITTORIA":"SONNO")+(t&&_.leader?`<small>Hai trascritto ${_.leader.split(",")[0]}</small>`:"")+"<small>Tocca per tornare alla mappa</small>",i.classList.remove("hidden"),i.onpointerdown=()=>{location.href="index.html?ritorno=1"},Bt(),!0}return i.innerHTML=(_.an.opp<=0?"VITTORIA":"SCONFITTA")+"<small>Tocca per ricominciare</small>",i.classList.remove("hidden"),i.onpointerdown=()=>fh(),Bt(),!0}const V_=["NORMALE","EFFETTO","MAGO","SPOGLIA","RITO","AMALGAMA","MUTAZIONE"];function Be(i){return!!i&&i.atk!=null&&V_.includes(i.categoria)}const Js={me:ge(-4.15,0,1.6),opp:ge(4.15,0,-1.6)},Kn=(i,t)=>_.oss[i].push(t),rn=i=>i==="me"?_.hand:_.oppHand,cr=i=>i==="me"?_.deck:_.oppDeck;function bn(i){const t=[...i.card.tipo];if(i.card.categoria==="SPOGLIA")for(const e of i.relics||[])t.push(e.card.tipo[0]);return t}function xh(i){const t=_.terr&&_.terr[i.side];if(!t)return 0;const e=/guadagnano (\d+) Assalto/.exec(t.card.effetto),n=e?+e[1]:300;return t.card.tipo[0]==="VUOTO"?i.card.categoria==="SPOGLIA"?n:0:bn(i).some(s=>t.card.tipo.includes(s))?n:0}function yd(i,t,e){let n=0;if(i.card.equip)n=e==="a"?i.card.equip.atk||0:i.card.equip.def||0;else{const r=/\+(\d+) Assalto/.exec(i.card.effetto||""),a=/\+(\d+) Guardia/.exec(i.card.effetto||"");n=e==="a"?r?+r[1]:0:a?+a[1]:0}const s=/Affinità (\w+): bonus ×1,5/.exec(i.card.effetto||"");return s&&bn(t).includes(s[1])&&(n=Math.round(n*1.5)),n}function Ll(i){if(!i)return[];const t=[...bn(i)];return i.card.archetipo&&i.card.archetipo!=="Generica"&&t.push("A:"+i.card.archetipo),t.filter(e=>e!=="VUOTO")}function Oc(i){const t=_.field[i.side];let e=[i];for(const n of Ll(i)){const s=[i];for(let r=i.idx-1;r>=0&&Ll(t[r]).includes(n);r--)s.unshift(t[r]);for(let r=i.idx+1;r<5&&Ll(t[r]).includes(n);r++)s.push(t[r]);s.length>e.length&&(e=s)}return e}function H_(i){const t=Oc(i).length;return t>=3?400:t===2?200:0}function W_(i){let t=xh(i)+H_(i);for(const e of i.relics||[])t+=yd(e,i,"a");return/Se ha 2 o più Impronte diverse: \+300 Assalto/.test(i.card.effetto||"")&&new Set((i.relics||[]).map(e=>e.card.tipo[0])).size>=2&&(t+=300),t}function X_(i){let t=xh(i);for(const e of i.relics||[])t+=yd(e,i,"d");return _&&_.field&&bn(i).includes("BUIO")&&_.field[i.side].some(e=>e&&e!==i&&e.pos==="D"&&e.card.slug==="ostrakhel")&&(t+=300),t}function Sn(i){for(let t=0;t<5;t++)if(!_.occ[i][t]&&!_.trap[i][t])return t;return-1}function Md(i){const t=_t("terrain-pill");if(!t)return;if(!i){t.classList.add("hidden"),t.textContent="";return}const e=(i.tipo||[]).join("/");t.textContent="✦ TERRENO ATTIVO: "+i.nome+(e?" ("+e+" +300)":""),t.classList.remove("hidden")}async function co(i,t){const e=_.terr[i];e&&(ae.remove(e.mesh),Kn(i,e.card)),_.terreno=t,Md(t),xs.applyTerrainCard(t),pa("TERRENO ATTIVATO: "+t.nome+" ("+(t.tipo||[]).join("/")+")","good");const n=ai(t,Js[i].clone(),!1,!1,!0);i==="opp"&&(n.rotation.z=Math.PI),_.terr[i]={card:t,mesh:n};const s=ve[t.tipo[0]]||16777215;pt(Js[i].clone().setY(.6).setX(i==="me"?-3.2:3.2),"TERRENO · "+t.nome.toUpperCase(),"small good"),await mt.fx_terreno(s,Js[i])}async function Vr(i,t){const e=rn(i),n=e[t];if(!n||_.over)return!1;const s=r=>i==="me"&&Ne(r);if(i==="opp"&&n.categoria!=="INSIDIA"&&await Vo(n,"opp"),n.categoria==="TERRENO"){const r=_.terr[i]&&_.terr[i].card.nome;return e.splice(t,1),_.sel=null,r&&pt(Js[i].clone().setY(.9).setX(i==="me"?-3.2:3.2),"SOSTITUISCE "+r.toUpperCase()+" → OSSARIO","small"),await co(i,n),Bt(),s(`${r?`1 Terreno per lato: ${r} va all'Ossario. `:""}${n.nome}: mostri ${n.tipo.join("/")} +${xh({side:i,card:{tipo:n.tipo,categoria:""},relics:[]})||300} Assalto e Guardia`),!0}if(n.categoria==="INSIDIA"){const r=Sn(i);if(r<0)return s("Zone Occulte piene"),!1;if(!_.cr[i].length)return s("Un'Insidia costa 1 Cristallo qualsiasi: non ne hai"),!1;uh(i,"-",0,1),e.splice(t,1),_.sel=null;const a=ai(n,On(i,r),!0,!1,!0);return i==="opp"&&(a.rotation.z=Math.PI),_.trap[i][r]={card:n,mesh:a,turn:_.turn},mt.flash(On(i,r).setY(.2),9055202,1.4),Bt(),s(n.nome+" occultata (1 Cristallo): si attiva dal turno avversario"),!0}return n.categoria==="ARCANO"?(e.splice(t,1),await yh(i,n)?(Kn(i,n),_.sel=null,Bt(),!0):(e.splice(t,0,n),Bt(),!1)):!1}async function _h(i,t){const e=rn(i),n=e[t];if(!n||n.categoria!=="ARCANO"||n.sottotipo!=="LAMPO")return!1;const s=Sn(i);if(s<0)return i==="me"&&Ne("Zone Occulte piene"),!1;e.splice(t,1),i==="me"&&(_.sel=null);const r=ai(n,On(i,s),!0,!1,!0);return i==="opp"&&(r.rotation.z=Math.PI),_.trap[i][s]={card:n,mesh:r,turn:_.turn,lampo:!0},mt.flash(On(i,s).setY(.25),ve[n.tipo[0]]||16770720,1.6),Bt(),i==="me"&&Ne(n.nome+" occultato (Lampo): si attiva anche nel turno avversario"),!0}function q_(i,t){return window.__autoLampo?Promise.resolve(!0):new Promise(e=>{const n=_t("pay");n.innerHTML=`<div class="ph">REPLICA LAMPO</div><div class="pn">${i.nome}</div><div class="pc">Proteggi ${t.card.nome.split(",")[0]} e guadagna +500 Anima?</div><button data-k="1">ATTIVA LAMPO</button><button class="no" data-k="0">Non ora</button>`,n.classList.remove("hidden"),n.onpointerdown=s=>{s.stopPropagation();const r=s.target.closest("button");r&&(n.classList.add("hidden"),e(r.dataset.k==="1"))}})}async function yh(i,t,e=null){const n=t.effetto,s=l=>i==="me"&&Ne(l),r=ge(0,.5,i==="me"?1.2:-1.2),a=ve[t.tipo[0]]||11567359,o=async l=>{ke(t),pt(r,"ARCANO · "+t.nome.toUpperCase(),"small good"),await mt.fx_arcano(r,l||r,a)};if(/pesca 2 carte/i.test(n)){const l=cr(i);if(!l.length)return s("Mazzo vuoto"),!1;await o(r);for(let c=0;c<2&&l.length;c++)rn(i).push(l.shift());return/guadagni anche 200 Anima/i.test(n)&&_.oss[i].some(Be)&&(_.an[i]+=200,mt.fx_heal(r),pt(r,"+200","good")),s(t.nome+": peschi 2 carte"),!0}if(/Scegli 1 tuo mostro LUCE/.test(n)){const l=e||_.field[i].filter(c=>c&&bn(c).includes("LUCE")).sort((c,h)=>he(h)-he(c))[0];return l?(await o(l.fig.chest()),l.protect=!0,_.an[i]+=500,mt.fx_heal(l.fig.chest()),pt(l.fig.chest(),"+500","good"),pt(l.fig.chest(),"INDISTRUTTIBILE · +500 ANIMA","small good"),Bt(),await Ve(.3),!0):(s("Serve un tuo mostro LUCE sul Terreno"),!1)}if(/evocalo (in una tua Tana libera, |sul Terreno )in Guardia/i.test(n)){const l=_.field[i].findIndex(u=>!u),c=/4 o meno Occhi/i.test(n)?4:99,h=_.oss[i].map((u,p)=>[u,p]).filter(([u])=>Be(u)&&u.categoria!=="MUTAZIONE"&&(u.occhi||0)<=c).sort((u,p)=>p[0].atk-u[0].atk)[0];if(l<0||!h)return s(l<0?"Nessuna Tana libera":"Nessun mostro valido nel tuo Ossario"),!1;await o(Ze(i,l)),_.oss[i].splice(h[1],1);const f=Ln(i,l,h[0],"D");return await Nr(f),!0}if(t.slug==="altare_triplice_sacrificio"||/Offri 3 mostri che controlli/.test(n)){if(_.altareUsed)return s("Puoi attivare 1 solo Altare del Triplice Sacrificio per turno"),!1;const l=_.field[i].filter(Boolean);if(l.length<3)return s("Servono 3 mostri sul Terreno da offrire"),!1;const c=rn(i),h=cr(i),f=c.findIndex(m=>Be(m)&&(m.occhi||0)>=9),u=f<0?h.findIndex(m=>Be(m)&&(m.occhi||0)>=9):-1;if(f<0&&u<0)return s("Nessun mostro con 9+ Occhi in mano o nel Mazzo"),!1;const p=f>=0?c.splice(f,1)[0]:h.splice(u,1)[0];_.altareUsed=!0,await o(r);for(const m of l.slice(0,3))pt(m.fig.chest(),"TRIPLICE OFFERTA","small"),await jn(m);const g=_.field[i].findIndex(m=>!m);if(g<0)return!1;await mt.fx_ritual(Ze(i,g),ve[p.tipo[0]]||16769680);const x=Ln(i,g,p,"A");return x.offered=3,await Nr(x),await lo(x),_.over||await ho(x),s(p.nome.split(",")[0]+" evocato tramite Altare del Triplice Sacrificio!"),!0}if(t.sottotipo==="RITUALE"||t.slug==="patto_sangue_rituale"){const l=rn(i),c=l.findIndex(S=>Be(S)&&(S.categoria==="RITO"||(S.occhi||0)>=7));if(c<0)return s("Serve un mostro RITO (o 7+ Occhi) in mano"),!1;const h=l[c],f=h.occhi||7,u=[..._.field[i].filter(Boolean).map(S=>({kind:"field",u:S,lv:S.card.occhi||1})),...l.map((S,M)=>({kind:"hand",x:S,idx:M,lv:S.occhi||1})).filter(S=>S.idx!==c&&Be(S.x))];if(u.reduce((S,M)=>S+M.lv,0)<f)return s(`Servono mostri con almeno ${f} Occhi totali da offrire`),!1;const g=[];let x=0;for(const S of u.sort((M,y)=>M.lv-y.lv))if(g.push(S),x+=S.lv,x>=f)break;l.splice(c,1),await o(r);for(const S of g)if(S.kind==="field")pt(S.u.fig.chest(),"OFFERTA RITUALE","small"),await jn(S.u);else{const M=l.indexOf(S.x);M>=0&&(l.splice(M,1),Kn(i,S.x))}const m=_.field[i].findIndex(S=>!S);if(m<0)return!1;await mt.fx_ritual(Ze(i,m),ve[h.tipo[0]]||14262527);const d=Ln(i,m,h,"A");return d.offered=g.length,await Nr(d),await lo(d),_.over||await ho(d),s(h.nome.split(",")[0]+" evocato tramite RITO!"),!0}if(t.sottotipo==="AMALGAMA"||t.slug==="amalgama_anime"){const l=rn(i),c=_.field[i].filter(Boolean),h=l.filter(m=>Be(m));if(c.length+h.length<2)return s("Servono 2 mostri da fondere (Terreno o mano)"),!1;const f=_.abiss&&_.abiss[i]||[];let u=f.find(m=>m.categoria==="AMALGAMA");if(u?f.splice(f.indexOf(u),1):u=Object.values(_e).find(m=>m.categoria==="AMALGAMA")||Object.values(_e).find(m=>m.slug==="ostrakhel"),!u)return s("Nessun mostro Amalgama disponibile"),!1;const p=[];for(const m of c)p.length<2&&p.push({kind:"field",u:m,pos:m.fig.base.clone()});for(const m of h)p.length<2&&p.push({kind:"hand",x:m,pos:r.clone()});await o(r);for(const m of p)if(m.kind==="field")pt(m.u.fig.chest(),"AMALGAMA","small"),await jn(m.u);else{const d=l.indexOf(m.x);d>=0&&(l.splice(d,1),Kn(i,m.x))}const g=_.field[i].findIndex(m=>!m);if(g<0)return!1;await mt.fx_fusion(p[0].pos,p[1].pos,Ze(i,g),ve[u.tipo[0]]||11555071);const x=Ln(i,g,u,"A");return await Nr(x),await lo(x),_.over||await ho(x),s(u.nome.split(",")[0]+" fuso tramite AMALGAMA!"),!0}if(t.slug==="campana_vespro"||/Rintocco del Vespro/.test(n)){const l=Ye(i);await o(r);const c=_.trap[l].findIndex(Boolean);if(c>=0){const h=_.trap[l][c];_.trap[l][c]=null,ae.remove(h.mesh),rn(l).push(h.card),pt(h.mesh.position.clone().setY(.5),"RINTOCCO · IN MANO","small good")}else if(_.terr[l]){const h=_.terr[l];_.terr[l]=null,ae.remove(h.mesh),rn(l).push(h.card),pt(h.mesh.position.clone().setY(.5),"TERRENO IN MANO","small good")}for(const h of _.field[l])h&&(h.atkTemp=(h.atkTemp||0)-300,mt.flash(h.fig.chest(),10481880,1.8),pt(h.fig.chest(),"-300 VENTO","small"));return s("Campana del Vespro: tutti i mostri avversari perdono 300 Assalto!"),!0}if(t.slug==="tempesta_cenere"||/Infliggi 500 danni all'Anima avversaria/.test(n)){const l=Ye(i);await o(r),_.an[l]-=500,mt.fx_damage(ge(0,.7,l==="me"?1.5:-1.5),16734750),pt(ge(0,.9,l==="me"?1.5:-1.5),"-500");const c=_.field[l].filter(Boolean).sort((h,f)=>he(f)-he(h))[0];return c&&(c.atkTemp=(c.atkTemp||0)-300,c.burn=Math.max(c.burn||0,2),mt.flash(c.fig.chest(),16734750,2.2),Ge(c,"🔥 BRUCIATO · -300","bn")),Bt(),Bn(),s("Tempesta di Cenere: -500 Anima e Bruciatura!"),!0}if(t.slug==="benedizione_alba"||/Guadagni 700 Anima/i.test(n)){await o(r),_.an[i]+=700,mt.fx_heal(r),pt(r,"+700","good");const l=_.field[i].filter(Boolean).sort((c,h)=>he(h)-he(c))[0];return l&&(l.shield=!0,Ge(l,"✦ SCUDO ATTIVO","sh"),mt.flash(l.fig.chest(),16770720,2.2)),Bt(),s("Benedizione dell'Alba: +700 Anima e Scudo!"),!0}if(t.slug==="folgore_sagrato"||/Distruggi 1 Arcano o Insidia avversaria/i.test(n)){const l=Ye(i);return await o(r),await mh(l),_.an[l]-=300,mt.fx_damage(ge(0,.7,l==="me"?1.5:-1.5),8448255),pt(ge(0,.9,l==="me"?1.5:-1.5),"-300"),Bt(),Bn(),s("Folgore del Sagrato: -300 Anima!"),!0}if(t.slug==="marea_glaciale"||/Congela 1 mostro avversario fino al prossimo turno/i.test(n)){const l=Ye(i);await o(r);const c=_.field[l].filter(Boolean).sort((h,f)=>he(f)-he(h))[0];c&&(c.frozen=!0,c.keepFrozen=!0,mt.flash(c.fig.chest(),7396607,2.4),Ge(c,"❄ CONGELATO","fz"));for(const h of _.field[i])h&&bn(h).includes("ACQUA")&&(h.atkTemp=(h.atkTemp||0)+300,mt.flash(h.fig.chest(),7396607,1.8),pt(h.fig.chest(),"+300 ACQUA","small good"));return Bt(),s("Marea Glaciale attivata!"),!0}if(t.slug==="eclissi_delle_tane"||/distruggi tutti i mostri sul Terreno/i.test(n)){await o(r);const l=[..._.field.me.filter(Boolean),..._.field.opp.filter(Boolean)];return await Promise.all(l.map(c=>jn(c))),Bt(),s("Eclissi delle Tane: tutti i mostri distrutti!"),!0}if(t.slug==="riflusso_dell_anima"||/fai tornare in mano tutti i mostri sul Terreno/i.test(n)){await o(r);for(const l of["me","opp"])for(const c of[..._.field[l]])c&&(rn(l).push(c.card),fa(c,!0));return Bt(),s("Riflusso dell'Anima: tutti i mostri tornano in mano!"),!0}return s("Questo Arcano non è ancora disponibile nel duello 3D"),!1}async function ea(i,t,e){const n=rn(i),s=n[t];if(!s||!e)return!1;const r=s.categoria==="EQUIPAGGIAMENTO"||s.solo_maghi||s.equip&&s.equip.bersaglio==="MAGO",a=u=>i==="me"&&Ne(u);if(r&&e.card.categoria!=="MAGO")return a(s.nome.split(",")[0]+" si equipaggia solo su un MAGO"),!1;i==="opp"&&s&&await Vo(s,"opp");const o=Sn(i);if(o<0)return a("Zone Occulte piene"),!1;const l=s.equip&&s.equip.slot||(/^(TESTA|CORPO|ARMA|TOMO|SCUDO)/.exec(s.effetto||"")||[])[1];if(l&&e.relics.some(u=>(u.card.equip&&u.card.equip.slot||"")===l||(u.card.effetto||"").startsWith(l)))return a(e.card.nome.split(",")[0]+" ha già un equipaggiamento "+l),!1;n.splice(t,1),i==="me"&&(_.sel=null);const c=ai(s,On(i,o),!1,!1,!0);i==="opp"&&(c.rotation.z=Math.PI);const h={card:s,mesh:c,slot:o,dur:s.categoria==="EQUIPAGGIAMENTO"?99:+(/Durabilità (\d)/.exec(s.effetto||"")||[0,3])[1],relic:!0};e.relics.push(h),_.occ[i][o]=h;const f=ve[s.tipo&&s.tipo[0]||"LUCE"]||15777888;return s.categoria==="EQUIPAGGIAMENTO"&&e.fig&&e.fig.setEquipAura&&e.fig.setEquipAura(f),(s.slug==="aegis_reliquiario"||/non può essere distrutto/.test(s.effetto||""))&&(e.shield=!0,Ge(e,"✦ SCUDO ATTIVO","sh")),pt(e.fig.chest(),(s.categoria==="EQUIPAGGIAMENTO"?"EQUIP · ":"RELIQUIA · ")+s.nome.toUpperCase(),"small good"),await mt.fx_reliquia(On(i,o),e.fig.chest(),f),Bt(),a(`${s.nome} su ${e.card.nome.split(",")[0]}: Assalto ${he(e)} · Guardia ${Ii(e)}`),!0}function Sd(i,t){if(ae.remove(t.mesh),_.occ[i.side][t.slot]=null,i.relics=i.relics.filter(e=>e!==t),Kn(i.side,t.card),i.fig&&i.fig.setEquipAura){const e=i.relics.find(n=>n.card.categoria==="EQUIPAGGIAMENTO");i.fig.setEquipAura(e?ve[e.card.tipo&&e.card.tipo[0]||"LUCE"]||15777888:0)}}function hr(i){return!i||!_.abiss||_.active!==i.side||_.phase==="SCONTRO"||i.born>=_.turn?null:_.abiss[i.side].find(t=>(t.effetto||"").includes("Muta da «"+i.card.nome+"»"))||null}async function Mh(i){const t=hr(i);if(!t)return;const e=_.busy;_.busy=!0;const n=i.side;_.abiss[n].splice(_.abiss[n].indexOf(t),1);const s=i.card,r=ve[t.tipo[0]],a=mt.fx_mutation(i.fig.chest(),r);await fn(.38,o=>{i.fig.scale=1-o*.75,i.fig.u.flash.value=o}),i.fig.dispose(),ae.remove(i.cardMesh),i.card=t,i.base=s,i.velUsed=!1,i.cardMesh=ai(t,Ze(n,i.idx),!1,i.pos==="D"),n==="opp"&&(i.cardMesh.rotation.z+=Math.PI),i.fig=new hh(t,n),i.fig.base.copy(Ze(n,i.idx)),i.fig.u.guard.value=i.pos==="D"?1:0,i.fig.scale=.25,await fn(.48,o=>{i.fig.scale=.25+.75*Gi(o),i.fig.u.flash.value=1-o}),await a,pt(i.fig.chest(),"MUTAZIONE · "+t.nome.split(",")[0].toUpperCase(),"small good"),/i tuoi mostri LUCE guadagnano 200 Assalto fino alla fine del turno/.test(t.effetto)&&_.field[n].forEach(o=>o&&bn(o).includes("LUCE")&&(o.atkTemp+=200,pt(o.fig.chest(),"+200","small good"))),/1 volta per turno: fai tornare in mano 1 mostro avversario/.test(t.effetto)&&(i.velUsed=!0,await ma(n,()=>!0)),_.busy=e,n==="me"&&(_.sel=null),Bt()}async function ma(i,t){const e=Ye(i),n=_.field[e].filter(r=>r&&t(r)).sort((r,a)=>he(a)-he(r))[0];if(!n)return!1;mt.flash(n.fig.chest(),9429184,2.6),pt(n.fig.chest(),"TORNA IN MANO","small"),await fn(.4,r=>{n.fig.offset.y=r*1.6,n.fig.alphaT=1-r});const s=n.base||n.card;return n.base&&_.abiss[e].push(n.card),fa(n,!0),rn(e).push(s),Bt(),!0}function mn(i,t,e=null){if(e&&(e.card.slug==="aurelion_vahl"||/Non può essere bersaglio di Insidie/.test(e.card.effetto||"")||Vi(e,"mantello_eclissi"))||_.field[Ye(i)].some(r=>r&&/I tuoi mostri LUCE non possono essere bersaglio di Insidie/.test(r.card.effetto||""))&&e&&bn(e).includes("LUCE"))return-1;const s=_.trap[i]||[];for(let r=0;r<5;r++){const a=s[r];if(a&&!a.lampo&&a.card.effetto&&t.test(a.card.effetto)&&a.turn<_.turn)return r}return-1}function Y_(i,t){const e=_.trap[i]||[];for(let n=0;n<5;n++){const s=e[n];if(s&&s.lampo&&s.card.effetto&&t.test(s.card.effetto)&&s.turn<_.turn)return n}return-1}async function gn(i,t,e=12591176){const n=_.trap[i][t],s=n.mesh;if(!n.open){const r=ta(n.card);s.material.map=r,s.material.emissiveMap=r,s.material.needsUpdate=!0}Dc("#901030",.65),pt(s.position.clone().setY(.5),(n.lampo?"LAMPO · ":"INSIDIA · ")+n.card.nome.toUpperCase(),"small"),ke(n.card),await mt.fx_insidia(s.position,e),await Ve(.25),(n.card.sottotipo||"")!=="PERSISTENTE"?(_.trap[i][t]=null,ae.remove(s),Kn(i,n.card)):n.open=!0}async function $_(i,t){const e=mn(i,/richiudi 1 Occhio aperto/);return e<0||!t||t.occhiAperti<=0?!1:(await gn(i,e,6955184),t.occhiAperti=Math.max(0,t.occhiAperti-1),pt(t.mesh.position.clone().setY(.6),"SIGILLO DEL SONNO · -1 OCCHIO","small"),mt.flash(t.mesh.position.clone().setY(.3),6955184,2.2),Bt(),!0)}async function ho(i){const t=i.side,e=Ye(t),n=i.card.effetto||"",s=cr(t),r=rn(t);if(/^Se Richiamat[oa]: (guarda|rivelate) le prime (\d) carte/.test(n)){const l=+/prime (\d)/.exec(n)[1],c=s.splice(0,l),h=c.findIndex(f=>Be(f)&&f.tipo.includes("LUCE")||/Arcano/.test(n)&&f.categoria==="ARCANO");if(mt.flash(i.fig.chest(),16773280,2.2),h>=0){const f=c.splice(h,1)[0];r.push(f),pt(i.fig.chest(),t==="me"?"+ "+f.nome.split(",")[0].toUpperCase():"+1 CARTA","small good")}else pt(i.fig.chest(),"NESSUNA CARTA ADATTA","small");s.push(...c),await Ve(.4)}if(/Se Evocato: fai tornare in mano 1 mostro avversario con 3 o meno Occhi/.test(n)&&(await ma(t,l=>(l.card.occhi||0)<=3)||pt(i.fig.chest(),"NESSUN BERSAGLIO","small")),i.card.slug==="ostrakhel"&&(i.offered||0)>0){const l=_.field[e].filter(Boolean).sort((c,h)=>he(h)-he(c))[0];l&&(pt(l.fig.chest(),"OSTRAKHEL → OSSARIO","small"),await jn(l))}if(i.card.slug==="solythra"){const l=_.oss[t].findIndex(c=>Be(c)&&(c.tipo||[]).includes("LUCE"));if(l>=0){const c=_.oss[t].splice(l,1)[0];r.push(c),mt.fx_heal(i.fig.chest()),pt(i.fig.chest(),"+ "+c.nome.split(",")[0].toUpperCase(),"small good")}}if(i.card.slug==="vaelstrom"){let l=0;for(;l<2&&await mh(e);)l++}if(i.card.slug==="aurelion_vahl")for(const l of _.field[e])l&&(l.atkTemp=(l.atkTemp||0)-500,mt.flash(l.fig.chest(),16770720,2.2),pt(l.fig.chest(),"-500 ECLISSI","small"));if(i.card.slug==="vorthun"){const l=_.field[e].filter(c=>c&&(c.card.occhi||0)<=3).sort((c,h)=>he(h)-he(c))[0];l&&(pt(l.fig.chest(),"VORTHUN DIVORA","small"),await jn(l))}const a=mn(e,/Se un mostro avversario viene Evocato/,i);a>=0&&!_.over&&_.field[t].includes(i)&&(await gn(e,a),i.pos="D",i.locked=!0,i.fig.u.guard.value=1,i.cardMesh.rotation.z=(t==="opp"?Math.PI:0)+Math.PI/2,pt(i.fig.chest(),"GUARDIA · BLOCCATO","small"));const o=mn(e,/Sigilla quel mostro/i,i);o>=0&&!_.over&&_.field[t].includes(i)&&(await gn(e,o,10178047),i.locked=!0,_.an[t]-=300,mt.fx_damage(i.fig.chest(),10178047),pt(i.fig.chest(),"-300"),Ge(i,"🔒 SIGILLATO","lk"),Bt(),Bn()),Bt()}async function j_(i,t){const e=Ye(i.side);if(t&&bn(t).includes("LUCE")){const s=Y_(e,/Scegli 1 tuo mostro LUCE/);if(s>=0){const r=_.trap[e][s],a=da(i,t,ua(i),!0).destroyDef;if(e==="opp"?a:await q_(r.card,t)){const l=r.mesh,c=ta(r.card);l.material.map=c,l.material.emissiveMap=c,l.material.needsUpdate=!0,_.trap[e][s]=null,ae.remove(l),Kn(e,r.card),await yh(e,r.card,t)}}}{const s=mn(e,/Congela l'attaccante/,i);if(s>=0)return await gn(e,s,4172031),i.frozen=!0,i.keepFrozen=!0,Ge(i,"❄ CONGELATO","fz"),t&&(t.shield=!0,Ge(t,"✦ SCUDO","sh")),!0;const r=mn(e,/nega l'attacco e quel mostro perde 500/,i);if(r>=0)return await gn(e,r,16056154),i.atkTemp=(i.atkTemp||0)-500,mt.flash(i.fig.chest(),16056154,2.4),pt(i.fig.chest(),"-500 FOLGORE","small"),!0;const a=mn(e,/metà dell'Assalto dell'attaccante/,i);if(a>=0){await gn(e,a,10178047);const u=Math.floor(he(i)/2);return _.an[i.side]-=u,mt.fx_damage(i.fig.chest(),10178047),pt(i.fig.chest(),"-"+u),Bt(),Bn(),!0}const o=mn(e,/effetti sono annullati e non può attaccare/,i);if(o>=0)return await gn(e,o,9055202),i.locked=!0,Ge(i,"🔒 SIGILLATO","lk"),!0;const l=mn(e,/annulla l'attacco e il mostro attaccante perde/i,i);if(l>=0)return await gn(e,l,14260808),i.atkTemp=(i.atkTemp||0)-400,mt.flash(i.fig.chest(),14260808,2.2),pt(i.fig.chest(),"-400 AGGUATO","small"),!0;const c=t?mn(e,/dona Scudo al tuo mostro/i,i):-1;if(c>=0)return await gn(e,c,9429247),t.shield=!0,Ge(t,"✦ SCUDO","sh"),await ma(e,()=>!0),!0;const h=mn(e,/Avvelena l'attaccante e infliggi 350/i,i);if(h>=0)return await gn(e,h,7923768),i.poison=Math.max(i.poison||0,3),_.an[i.side]-=350,mt.fx_damage(i.fig.chest(),7923768),pt(i.fig.chest(),"-350"),Ge(i,"☠ AVVELENATO","p"),Bt(),Bn(),!1;const f=(i.card.occhi||0)>=5?mn(e,/5 o più Occhi dichiara un attacco/i,i):-1;if(f>=0)return await gn(e,f,10178047),i.frozen=!0,i.keepFrozen=!0,Ge(i,"❄ SENTENZA","fz"),!0}let n=mn(e,/Quando uno o più mostri avversari attaccano: annulla/,i);if(n>=0)return await gn(e,n),pt(i.fig.chest(),"ATTACCO ANNULLATO","small"),await jn(i),Bt(),!0;if(n=mn(e,/Quando l'avversario attiva una Catena di Risonanza/,i),n>=0&&Oc(i).length>=2){const s=Oc(i),r=s[Math.floor(s.length/2)];if(await gn(e,n),pt(r.fig.chest(),"CATENA SPEZZATA","small"),await jn(r),Bt(),r===i)return!0}if(n=mn(e,/Quando un mostro avversario attacca, perde 400 Assalto/,i),n>=0){const s=_.trap[e][n];_.field[e].some(r=>r&&bn(r).includes("BUIO"))?(await gn(e,n),i.atkMod-=400,pt(i.fig.chest(),"-400 ASSALTO","small"),mt.flash(i.fig.chest(),5251200,2.2)):(ae.remove(s.mesh),_.trap[e][n]=null,Kn(e,s.card))}return!1}function Z_(i,t,e,n){const s=Ye(i.side);if(Vi(i,"mantello_eclissi")){_.an[s]-=300,mt.fx_damage(ge(0,.7,s==="me"?1.5:-1.5),10178047),pt(ge(0,.9,s==="me"?1.5:-1.5),"-300 MANTELLO");for(const r of t)r&&!e.has(r)&&(r.burn=Math.max(r.burn||0,2),Ge(r,"🔥 BRUCIATO","bn"))}if(t.some(r=>e.has(r))){if(!e.has(i)&&Vi(i,"tomo_eclissi_proibita")){const r=cr(i.side);r.length&&(rn(i.side).push(r.shift()),pt(i.fig.chest(),"+1 CARTA · TOMO","small good"))}if(!e.has(i)&&Vi(i,"scettro_folgore_astrale")&&!i.usedExtraAtk&&(i.extraAtk=!0,i.usedExtraAtk=!0),!e.has(i)&&he(i)<=2e3){const r=mn(s,/Quando un tuo mostro viene distrutto in battaglia/i,i);r>=0&&(gn(s,r,16734750),e.add(i),pt(i.fig.chest(),"CENERE VENDETTA","small"))}if(i.card.slug==="ignismor"&&(_.an[s]-=500,mt.fx_damage(ge(0,.7,s==="me"?1.5:-1.5),16734750),pt(ge(0,.9,s==="me"?1.5:-1.5),"-500 PIRA")),i.card.slug==="gravemorn"&&(i.atkMod+=200,pt(i.fig.chest(),"+200 TOMBA","small good")),i.card.slug==="nostromo_annegato"){const r=_.oss[i.side].findIndex(a=>Be(a)&&(a.tipo||[]).includes("ACQUA")&&(a.occhi||0)<=4);r>=0&&(rn(i.side).push(_.oss[i.side].splice(r,1)[0]),pt(i.fig.chest(),"+1 ACQUA","small good"))}for(const r of _.field[i.side])if(r&&r.card.slug==="nyxara"&&!r.nyxUsed){r.nyxUsed=!0;const a=cr(i.side);a.length&&(rn(i.side).push(a.shift()),pt(r.fig.chest(),"+1 CARTA · NYXARA","small good"))}}if(i.card.slug==="cinerion"){_.an[s]-=400,mt.fx_damage(ge(0,.7,s==="me"?1.5:-1.5),16734750),pt(ge(0,.9,s==="me"?1.5:-1.5),"-400 BRACE");for(const r of t)r&&!e.has(r)&&(r.burn=Math.max(r.burn||0,2),Ge(r,"🔥 BRUCIATO","bn"))}for(const r of t)if((Vi(r,"corona_brina_eterna")||(r.card.slug==="thalassor"||r.card.slug==="sentinella_brina")&&r.pos==="D")&&(i.frozen=!0,i.keepFrozen=!0,Ge(i,"❄ CONGELATO","fz")),r.card.slug==="carapace_ossidiana"&&r.pos==="D"&&(i.atkTemp=(i.atkTemp||0)-400,pt(i.fig.chest(),"-400 OSSIDIANA","small")),r.card.slug==="sfinge_ossa"&&r.pos==="D"&&(i.locked=!0,Ge(i,"🔒 SEPOLTO","lk")),e.has(r)&&r.card.slug==="statua_velata"&&r.pos==="D"&&(i.atkTemp=(i.atkTemp||0)-300),e.has(r)&&r.card.slug==="brace_sopita"&&(_.an[i.side]-=300,pt(i.fig.chest(),"-300 BRACE")),e.has(r)&&r.card.slug==="divoratore_incubi"&&r.pos==="D"){const a=rn(i.side);a.length&&(Kn(i.side,a.pop()),pt(r.fig.chest(),"SCARTA 1","small"))}for(const r of t){if(e.has(r)&&!e.has(i)){const a=/Quando distrugge un mostro in battaglia: infliggi (\d+) danni/.exec(i.card.effetto||"");a&&(_.an[s]-=+a[1],pt(i.fig.chest().add(ge(0,.5,0)),"-"+a[1]+" ANIMA","small"),mt.flash(i.fig.chest(),16736288,2)),(i.relics||[]).some(o=>/guadagni 1 Cristallo BUIO/.test(o.card.effetto))&&(So(i.side,"BUIO"),pt(i.fig.chest(),"+1 CRISTALLO BUIO","small good"))}!e.has(r)&&r.pos==="D"&&/Se viene attaccato mentre è in Guardia: l'attaccante resta Congelato/.test(r.card.effetto||"")&&!e.has(i)&&(i.frozen=!0,pt(i.fig.chest(),"CONGELATO","small"),Ge(i,"❄ CONGELATO","fz"),mt.flash(i.fig.chest(),9429247,2.2)),!e.has(r)&&(i.relics||[]).some(a=>/il mostro che subisce danni da questo mostro resta Congelato/.test(a.card.effetto))&&(r.frozen=!0,r.keepFrozen=!0,pt(r.fig.chest(),"CONGELATO","small"),Ge(r,"❄ CONGELATO","fz"))}for(const r of e)_.field[Ye(r.side)].forEach(a=>a&&!e.has(a)&&/Ogni volta che un mostro avversario viene distrutto: \+200 Assalto \(massimo \+600\)/.test(a.card.effetto||"")&&(a.sdo||0)<3&&(a.sdo=(a.sdo||0)+1,a.atkMod+=200,pt(a.fig.chest(),"+200 ASSALTO ("+a.sdo+"/3)","small good"),mt.flash(a.fig.chest(),6957744,2)));for(const r of[i,...t])for(const a of r.relics||[])a.card.categoria!=="EQUIPAGGIAMENTO"&&a.dur--}function J_(i){const t=Ye(i);_.field[i].forEach(a=>{if(a){a.locked=!1;for(const o of[...a.relics])o.dur<=0&&(Sd(a,o),pt(a.fig.chest(),o.card.nome+" consumata","small"))}});const e=_.terr&&_.terr[i];if(!e)return;const n=e.card.effetto,s=a=>_.field[i].some(o=>o&&bn(o).includes(a)),r=Js[i].clone().setY(.5).setX(i==="me"?-3.2:3.2);if(mt.flash(Js[i].clone().setY(.3),ve[e.card.tipo[0]]||16777215,1.6),/1 tuo mostro BUIO non può essere bersaglio degli Arcani/.test(n)){const a=_.field[i].find(o=>o&&bn(o).includes("BUIO"));a&&(_.field[i].forEach(o=>o&&(o.arcProt=!1)),a.arcProt=!0,pt(a.fig.chest(),"VELATO · BOSCO","small good"))}if(/se controlli un mostro LUCE: guadagni 300 Anima/.test(n)&&s("LUCE")&&(_.an[i]+=300,mt.fx_heal(r),pt(r,"+300","good"),pt(r,"+300 ANIMA · RADURA","small good")),/se controlli un mostro FUOCO: infliggi 300 danni/.test(n)&&s("FUOCO")&&(_.an[t]-=300,mt.fx_damage(r,16734750),pt(r,"-300"),pt(r,"-300 ANIMA · CALDERA","small"),Bn()),/se controlli un mostro ACQUA: Congela 1 mostro avversario in Guardia/.test(n)&&s("ACQUA")){const a=_.field[t].find(o=>o&&o.pos==="D");a&&(a.frozen=!0,a.keepFrozen=!0,pt(a.fig.chest(),"CONGELATO · FIORDI","small"))}if(/guarda la prima carta del Mazzo; se è un mostro BESTIA/.test(n)&&s("BESTIA")){const a=cr(i);a[0]&&Be(a[0])&&a[0].tipo.includes("BESTIA")&&a[0].occhi<=3&&(rn(i).push(a.shift()),pt(r,"+1 CARTA · GIUNGLA","small good"))}Bt()}async function K_(){const i=_.oppHand,t=()=>Ve(.45);let e;e=i.findIndex(a=>a.categoria==="TERRENO"),e>=0&&!_.terr.opp&&(_t("think").classList.add("hidden"),await Vr("opp",e),await t());for(const a of[..._.field.opp])a&&hr(a)&&(await Mh(a),await t());const n=i.findIndex(a=>a.categoria==="ARCANO"&&a.sottotipo==="LAMPO");n>=0&&Sn("opp")>=0&&_.field.opp.some(a=>a&&bn(a).includes("LUCE"))&&(await _h("opp",n),await t());for(const a of[..._.field.opp])a&&/1 volta per turno: fai tornare in mano 1 mostro avversario/.test(a.card.effetto||"")&&!a.velUsed&&_.field.me.some(o=>o&&he(o)>=1500)&&(a.velUsed=!0,await ma("opp",o=>he(o)>=1500),await t());for(let a=0;a<2&&(e=i.findIndex(o=>o.categoria==="ARCANO"&&o.sottotipo!=="LAMPO"&&(/pesca 2/.test(o.effetto)?i.length<=5&&_.oppDeck.length>4:/evocalo/.test(o.effetto)?_.oss.opp.some(Be)&&_.field.opp.some(l=>!l):!1)),!(e<0||!await Vr("opp",e)));a++)await t();e=i.findIndex(a=>a.categoria==="EQUIPAGGIAMENTO");const s=_.field.opp.filter(a=>a&&a.card.categoria==="MAGO").sort((a,o)=>he(o)-he(a))[0];e>=0&&s&&await ea("opp",e,s)&&await t(),e=i.findIndex(a=>a.categoria==="RELIQUIA");const r=_.field.opp.filter(Boolean).sort((a,o)=>he(o)-he(a))[0];e>=0&&r&&await ea("opp",e,r)&&await t(),e=i.findIndex(a=>a.categoria==="INSIDIA"),e>=0&&_.cr.opp.length&&Sn("opp")>=0&&(await Vr("opp",e),await t())}{const i=document.getElementById("btn-mut");i&&i.addEventListener("pointerdown",async t=>{t.stopPropagation();const e=_.sel&&_.sel.u;e&&hr(e)&&!_.busy&&await Mh(e)})}let cu="",hu=0;function Ss(i){const t=performance.now();return i===cu&&t-hu<380?!0:(cu=i,hu=t,!1)}function En(i){Ne(i),hd(i,"small warn")}async function na(i){if(!(_.busy||_.over)){_.busy=!0,Bt();try{await i()}catch(t){console.error(t),En("Azione annullata (errore)")}finally{_.busy=!1,Bt()}}}function Yi(i){if(!i)return" ";const t=_.field.me.some(n=>!n),e=_.field.me.filter(Boolean);if(Be(i))return i.categoria==="MUTAZIONE"?"Si ottiene solo per Mutazione":_.summoned?"Hai già fatto il Richiamo di questo turno":Fo("me",i).length?!t&&!(i.occhi>4)?"Tane piene":"":`${i.occhi} Occhi: serve ${zo(i)}`;if(i.categoria==="FORMULA")return _.field.me.some(n=>n&&n.card.categoria==="MAGO")?"":"Serve un Mago sul Terreno";if(i.categoria==="EQUIPAGGIAMENTO")return _.field.me.some(n=>n&&n.card.categoria==="MAGO")?Sn("me")<0?"Zone Occulte piene":"":"Serve un tuo Mago sul Terreno";if(i.categoria==="RELIQUIA")return e.length?Sn("me")<0?"Zone Occulte piene":"":"Serve un tuo mostro da equipaggiare";if(i.categoria==="INSIDIA")return Sn("me")<0?"Zone Occulte piene":_.cr.me.length?"":"Costa 1 Cristallo: non ne hai";if(i.categoria==="TERRENO")return"";if(i.categoria==="ARCANO"){const n=i.effetto||"";if(i.slug==="altare_triplice_sacrificio"||/Offri 3 mostri che controlli/.test(n))return _.altareUsed?"Già usato questo turno":e.length<3?"Servono 3 mostri sul Terreno":_.hand.some(s=>Be(s)&&(s.occhi||0)>=9)||_.deck.some(s=>Be(s)&&(s.occhi||0)>=9)?"":"Nessun mostro 9+ Occhi";if(i.sottotipo==="RITUALE"||i.slug==="patto_sangue_rituale")return _.hand.some(s=>Be(s)&&(s.categoria==="RITO"||(s.occhi||0)>=7))?"":"Serve un mostro RITO (7+ Occhi) in mano";if(i.sottotipo==="AMALGAMA"||i.slug==="amalgama_anime")return e.length+_.hand.filter(s=>Be(s)).length>=2?"":"Servono 2 mostri da fondere";if(i.slug==="campana_vespro"||/Rintocco del Vespro/.test(n)||i.slug==="tempesta_cenere"||/Infliggi 500 danni/.test(n))return"";if(/pesca 2 carte/i.test(n))return _.deck.length?"":"Mazzo vuoto";if(/Scegli 1 tuo mostro LUCE/.test(n))return e.some(s=>bn(s).includes("LUCE"))?"":"Serve un tuo mostro LUCE sul campo";if(/evocalo (in una tua Tana libera|sul Terreno)/i.test(n)){const s=/4 o meno Occhi/i.test(n)?4:99;return t?_.oss.me.some(r=>Be(r)&&r.categoria!=="MUTAZIONE"&&(r.occhi||0)<=s)?"":"Nessun mostro valido nel tuo Ossario":"Nessuna Tana libera"}return i.slug==="benedizione_alba"||/Guadagni 700 Anima/i.test(n)||i.slug==="folgore_sagrato"||/Distruggi 1 Arcano o Insidia avversaria/i.test(n)||i.slug==="marea_glaciale"||/Congela 1 mostro avversario/i.test(n)||i.slug==="eclissi_delle_tane"||/distruggi tutti i mostri sul Terreno/i.test(n)||i.slug==="riflusso_dell_anima"||/fai tornare in mano tutti i mostri sul Terreno/i.test(n)?"":"Arcano non ancora disponibile"}return"Carta non giocabile qui"}const Go=["ARCANO","INSIDIA","TERRENO"];function Nc(i){if(_.busy||_.active!=="me"||_.over||Ss("h"+i+":"+(_.hand[i]&&_.hand[i].nome)))return;_.sel=_.sel&&_.sel.kind==="hand"&&_.sel.i===i?null:{kind:"hand",i};const t=_.hand[i];if(ke(_.sel?t:null),_.pend=null,_.sel){const e=Yi(t);e?En(t.nome.split(",")[0]+": "+e):Ne(t.categoria==="FORMULA"?(()=>{const n=_.field.me.find(r=>r&&r.card.categoria==="MAGO"),s=Bo(t,n);return`Costo ${s.n} Cristalli ${s.type}${s.extra?" +1 qualsiasi (fuori Scuola)":""} · tocca il Mago`})():t.categoria==="EQUIPAGGIAMENTO"?"Tocca un tuo Mago da equipaggiare":t.categoria==="RELIQUIA"?"Tocca un tuo mostro da equipaggiare":t.categoria==="TERRENO"&&_.terr.me?`Tocca GIOCA: sostituisce ${_.terr.me.card.nome} (1 Terreno per lato, il vecchio va all'Ossario)`:Go.includes(t.categoria)?"Tocca GIOCA per usare "+t.nome.split(",")[0]:`Richiamo (${t.occhi} Occhi: ${zo(t)}) · tocca una Tana illuminata`)}Bt()}async function Q_(){const i=_.sel;if(!i||i.kind!=="hand"||_.busy||_.active!=="me")return;const t=_.hand[i.i];if(!t||!Go.includes(t.categoria))return;const e=Yi(t);if(e){En(t.nome.split(",")[0]+": "+e);return}await na(async()=>{await Vo(t,"me"),await Vr("me",i.i)||En(t.nome.split(",")[0]+": non giocata"),_.sel=null,ke(null)})}async function Vo(i,t){const e=_t("reveal");if(!e)return;const n=ha[i.nome]||ds[i.nome];e.style.setProperty("--c",_s(ve[i.tipo[0]]||11567359)),e.innerHTML=`<div class="rc" style="${n?`background-image:url(${_i}assets/carte/${n}.webp)`:""}"></div><div class="rt"><b>${t==="me"?"GIOCHI":"L'AVVERSARIO GIOCA"} · ${i.categoria}</b><span>${i.nome}</span><i>${i.effetto||""}</i></div>`,e.classList.remove("hidden","out"),e.offsetWidth,e.classList.add("in"),await Ve(t==="me"?1:1.3),e.classList.add("out"),await Ve(.3),e.classList.add("hidden"),e.classList.remove("in","out")}function bd(i,t){const e=_t("atkc");_.pend={att:i,t};const n=ua(i);let s="";if(t){const r=da(i,t,n,!0);s=r.destroyDef&&r.destroyAtt?"Si distruggono a vicenda":r.destroyDef?t.card.nome.split(",")[0]+" viene distrutto":r.destroyAtt?"Il tuo mostro viene distrutto":"Respinto",r.dmgDefOwner&&(s+=` · -${r.dmgDefOwner} Anima avversaria`),r.dmgAttOwner&&(s+=` · -${r.dmgAttOwner} tua Anima`)}else s=`-${n.atk} Anima avversaria`;e.innerHTML=`<div class="ah">ATTACCO</div><div class="an">${i.card.nome.split(",")[0]} <em>⚔ ${n.atk}</em> → ${t?t.card.nome.split(",")[0]+(t.pos==="D"?` <em class="g">🛡 ${Ii(t)}</em>`:` <em>⚔ ${he(t)}</em>`):"ANIMA"}</div><div class="ao">${s}${Mn&&_.trap.opp.some(Boolean)?"<br><small>Attenzione: ci sono carte coperte</small>":""}</div><button data-k="1">ATTACCA</button><button class="no" data-k="0">Annulla</button>`,e.classList.remove("hidden"),Bt()}async function Fc(i){const t=_.pend;if(_t("atkc").classList.add("hidden"),_.pend=null,!i||!t){Bt();return}const{att:e,t:n}=t;if(_.busy||_.over||e.attacked||!_.field.me.includes(e)||n&&!_.field.opp.includes(n)){Bt();return}_.phase==="SCRITTURA"&&Ai("SCONTRO"),_.sel=null;try{await Eo(e,n)}catch(s){console.error(s),_.busy=!1,En("Attacco annullato (errore)")}Bt(),_.over||Ne(_.field.me.some(s=>s&&!s.attacked&&s.pos==="A"&&!s.frozen)?"Scegli un altro attaccante o FINE TURNO":"Tocca FINE TURNO")}function ia(i){return _.turn===1?"Primo turno: chi inizia non attacca":i.pos==="D"?"In Guardia non attacca: usa CAMBIA POSIZIONE":i.attacked?"Ha già attaccato in questo turno":i.frozen?"Congelato: non può attaccare":_.phase==="SCRITTURA 2"?"Scrittura 2: lo Scontro di questo turno è finito (hai giocato una carta dopo aver attaccato)":""}async function wd(i,t){if(_.busy||_.over)return;const e=_.field[i][t],n=_.sel;if(_.active!=="me"){e&&ke(e.card,e,!0);return}if(n&&n.kind==="hand"){const s=_.hand[n.i];if(s.categoria==="EQUIPAGGIAMENTO"||s.categoria==="RELIQUIA"){if(i==="me"&&e){const r=n.i;await na(async()=>{await Vo(s,"me"),await ea("me",r,e)})}else En(s.categoria==="EQUIPAGGIAMENTO"?"Tocca un tuo Mago da equipaggiare":"Tocca un tuo mostro da equipaggiare");return}if(Go.includes(s.categoria)){En("Tocca GIOCA per usare "+s.nome.split(",")[0]);return}if(s.categoria!=="FORMULA"&&i==="me"&&!e){const r=Yi(s);if(r){En(s.nome.split(",")[0]+": "+r);return}const a=Fo("me",s);if(!a.length){En(`${s.nome}: ${s.occhi} Occhi · serve ${zo(s)}`);return}let o=a[0];if((a.length>1||o.offer.length)&&(_.busy=!0,o=await T_(s,a),_.busy=!1,!o)){Ne("Richiamo annullato"),Bt();return}_.phase==="SCONTRO"&&Ai("SCRITTURA 2");const l=await A_(s,t);if(!l){Ne("Richiamo annullato"),Bt();return}_.hand.splice(n.i,1),_.sel=null,_.summoned=!0,ke(null),_.busy=!0;try{await ph("me",t,s,l,o)||(_.hand.push(s),_.summoned=!1,En(s.nome.split(",")[0]+": Richiamo non riuscito (nessuna Tana libera)"))}catch(c){console.error(c),En("Richiamo annullato (errore)")}_.busy=!1,Bt(),Ne(_.turn===1?Mn?"Tocca FINE TURNO":"Carica una Formula su Veskara o tocca FINE TURNO":"Tocca un tuo mostro in Assalto, poi un bersaglio");return}if(s.categoria==="FORMULA"&&i==="me"&&e&&e.card.categoria==="MAGO"){if(e.formula){Ne("Canali pieni: Veskara ha 1 solo Canale");return}const r=Bo(s,e);if(!dh("me",r.type,r.n,r.extra)){Ne(`${s.nome}: servono ${r.n} Cristalli ${r.type}${r.extra?" +1 qualsiasi (fuori Scuola)":""}`);return}uh("me",r.type,r.n,r.extra),_.phase==="SCONTRO"&&Ai("SCRITTURA 2"),_.hand.splice(n.i,1),_.sel=null,t2(e,s),ke(e.card,e),Bt(),Ne(`${s.nome} caricata: ora fai attaccare ${e.card.nome.split(",")[0]}`);return}}if(n&&n.kind==="unit"&&i==="opp"&&e){const s=ia(n.u);if(s){En(s);return}if(_.pend&&_.pend.t===e&&_.pend.att===n.u){await Fc(!0);return}bd(n.u,e);return}if(e&&i==="me"){if(_.pend&&Fc(!1),n&&n.kind==="unit"&&n.u===e&&Ss("u"+t))return;_.sel={kind:"unit",u:e},ke(e.card,e);const s=ia(e);s?En(e.card.nome.split(",")[0]+": "+s):Ne(_.field.opp.some(Boolean)?"Tocca un bersaglio rosso, poi ATTACCA":"Campo avversario vuoto: tocca ATTACCO DIRETTO"),Bt();return}if(e){ke(e.card,e,!0);return}_.sel=null,ke(null),Bt()}function t2(i,t){if(i.formula){const l=i.formula;ae.remove(l.mesh),ae.remove(l.link),_.occ[i.side][l.slot]=null,pt(On(i.side,l.slot),l.card.nome+" → Ossario","small")}let e=Mn?Sn(i.side):_.occ[i.side][i.idx]?_.occ[i.side].findIndex(l=>!l):i.idx;if(e<0)return;const n=ai(t,On(i.side,e),!0,!1,!0),s=(/Cariche (\d)/.exec(t.effetto)||[0,1])[1]*1,r=Ze(i.side,i.idx),a=On(i.side,e),o=new tt(new Qt(.06,r.distanceTo(a)-1),new Gt({color:ve[t.tipo[0]],transparent:!0,opacity:.9,blending:kt,depthWrite:!1}));o.rotation.x=-Math.PI/2,o.rotation.z=Math.atan2(a.x-r.x,a.z-r.z),o.position.set((r.x+a.x)/2,.03,(r.z+a.z)/2+.02),ae.add(o),i.formula={card:t,mesh:n,link:o,slot:e,charges:s},_.occ[i.side][e]=i.formula,mt.fx_formula_load(i.fig.chest(),a,ve[t.tipo[0]]||10186239)}_t("btn-direct").addEventListener("pointerdown",i=>{if(i.stopPropagation(),!(_.busy||Ss("direct"))&&_.sel&&_.sel.kind==="unit"){const t=ia(_.sel.u);if(t){En(t);return}bd(_.sel.u,null)}});_t("atkc").addEventListener("pointerdown",i=>{i.stopPropagation();const t=i.target.closest("button");!t||Ss("atkc")||Fc(t.dataset.k==="1")});_t("btn-play").addEventListener("pointerdown",i=>{i.stopPropagation(),!Ss("play")&&Q_()});{const i=_t("btn-set");i&&i.addEventListener("pointerdown",t=>{t.stopPropagation(),!(Ss("set")||!_.sel||_.sel.kind!=="hand")&&na(async()=>{await _h("me",_.sel.i),ke(null)})})}{const i=_t("btn-abil");i&&i.addEventListener("pointerdown",t=>{if(t.stopPropagation(),Ss("abil")||!_.sel||_.sel.kind!=="unit")return;const e=_.sel.u;if(e){if(Vi(e,"bastone_ossa_vive")&&!e.abilUsed){const n=_.field.opp.filter(s=>s&&s.pos==="D").sort((s,r)=>Ii(r)-Ii(s))[0];if(!n)return;na(async()=>{e.abilUsed=!0,pt(n.fig.chest(),"BASTONE OSSA VIVE","small"),await jn(n),_.sel=null,ke(null)});return}!e.velUsed&&_.field.opp.some(Boolean)&&na(async()=>{e.velUsed=!0,await ma("me",()=>!0),_.sel=null,ke(null)})}})}document.addEventListener("gesturestart",i=>i.preventDefault(),{passive:!1});document.addEventListener("gesturechange",i=>i.preventDefault(),{passive:!1});document.addEventListener("touchmove",i=>{i.touches.length>1&&i.preventDefault()},{passive:!1});{let i=0;document.addEventListener("touchend",t=>{const e=Date.now();e-i<350&&t.preventDefault(),i=e},{passive:!1})}document.addEventListener("dblclick",i=>i.preventDefault(),{passive:!1});function Ed(){const i=window.visualViewport;if(!i||i.scale<=1.01)return;const t=document.querySelector("meta[name=viewport]"),e=t.content;t.content=e+", minimum-scale=1",setTimeout(()=>{t.content=e,la()},60)}window.visualViewport&&window.visualViewport.addEventListener("resize",()=>{Ed(),clearTimeout(window._rz),window._rz=setTimeout(la,120)});setInterval(Ed,1500);_t("btn-pos").addEventListener("pointerdown",i=>{i.stopPropagation();const t=_.sel&&_.sel.u;if(!(!t||t.frozen||t.formula||t.locked)){if(t.posChanged){if(!(Mn&&/anche dopo che ha attaccato/.test(t.card.effetto||"")&&!t.aliante))return;t.aliante=!0}t.pos=t.pos==="A"?"D":"A",t.posChanged=!0,fn(.3,e=>{t.fig.u.guard.value=t.pos==="D"?e:1-e,t.cardMesh.rotation.z=(t.side==="opp"?Math.PI:0)+(t.pos==="D"?e:1-e)*Math.PI/2}),mt.flash(t.fig.chest(),t.pos==="D"?7315711:16740432,1.4),_.sel=null,ke(null),Bt()}});_t("btn-end").addEventListener("pointerdown",i=>{i.stopPropagation(),!_.busy&&_.active==="me"&&!_.over&&bh("me")});_t("btn-reset").addEventListener("pointerdown",i=>{if(i.stopPropagation(),!_.busy){xs.applyZone(No,!1),Md(null),yi.length=0;const t=_t("log-list");t&&(t.innerHTML=""),fh()}});const Ul=_t("btn-audio-duel");if(Ul){const i=()=>{Ul.textContent=Fr.isMuted()?"🔇":"🔊"};i(),Fr.onChange(i),Ul.addEventListener("pointerdown",t=>{t.stopPropagation(),Fr.toggleMute(),i()})}const Hr=_t("btn-log"),To=_t("log-drawer"),fu=_t("btn-log-close");Hr&&To&&Hr.addEventListener("pointerdown",i=>{i.stopPropagation();const t=To.classList.toggle("hidden");Hr.classList.toggle("on",!t)});fu&&To&&fu.addEventListener("pointerdown",i=>{i.stopPropagation(),To.classList.add("hidden"),Hr&&Hr.classList.remove("on")});const Ks=new q1,Sh=[];function e2(){for(const i of["me","opp"])for(let t=0;t<5;t++){const e=new tt(new We(1.3,2,1.5),new Gt({visible:!1}));e.position.copy(Ze(i,t)),e.position.y=1.1,e.userData={side:i,i:t},ae.add(e),Sh.push(e)}}function n2(i,t){const e=new ht(i/window.innerWidth*2-1,-(t/window.innerHeight)*2+1);Ks.setFromCamera(e,Xe);const n=new P;Ks.ray.intersectPlane(new Si(new P(0,1,0),0),n);for(const r of["me","opp"])for(let a=0;a<5;a++){const o=Ze(r,a);if(Math.abs(n.x-o.x)<.68&&Math.abs(n.z-o.z)<.85)return{side:r,i:a}}const s=Ks.intersectObjects(Sh)[0];return s?s.object.userData:null}function Td(i,t){const e=oa.getBoundingClientRect(),n=new ht((i-e.left)/e.width*2-1,-((t-e.top)/e.height)*2+1);Ks.setFromCamera(n,Xe);const s=Sh.filter(c=>_.field[c.userData.side][c.userData.i]),r=Ks.intersectObjects(s)[0];if(r)return r.object.userData;const a=new P;if(!Ks.ray.intersectPlane(new Si(new P(0,1,0),0),a))return null;let o=null,l=1e9;for(const c of["me","opp"])for(let h=0;h<5;h++){const f=Ze(c,h),u=Math.abs(a.x-f.x),p=Math.abs(a.z-f.z);if(u<.68&&p<.85)return{side:c,i:h};const g=u/.68+p/.85;g<l&&(l=g,o={side:c,i:h})}return l<1.6?o:null}let uu=0;oa.addEventListener("pointerdown",i=>{if(i.isPrimary===!1)return;const t=performance.now();if(t-uu<120)return;uu=t;const e=Td(i.clientX,i.clientY);if(e)return wd(e.side,e.i);_.busy||(_.sel=null,ke(null),Bt())});window.__pick=(i,t)=>Td(i,t);window.__pickOld=(i,t)=>n2(i,t);window.__proj=(i,t,e)=>{const n=Ze(i,t).clone();n.y=e,n.project(Xe);const s=oa.getBoundingClientRect();return[s.left+(n.x+1)/2*s.width,s.top+(1-n.y)/2*s.height]};async function Ad(i){for(const t of _.field[Ye(i)])t&&t.poison>0&&(t.atkMod-=300,t.poison--,pt(t.fig.chest(),"-300 VELENO","small"),mt.flash(t.fig.chest(),9109296,1.6));for(const t of _.field[i])t&&(t.keepFrozen?t.keepFrozen=!1:t.frozen=!1,t.velUsed=!1);if(_.presagi&&_.presagi[i]){for(const t of[..._.presagi[i]])if(t.occhiAperti++,pt(t.mesh.position.clone().setY(.5),`PRESAGIO · ${t.occhiAperti}/${t.occhiMax} OCCHI`,"small good"),await $_(Ye(i),t),t.occhiAperti>=t.occhiMax){_.presagi[i]=_.presagi[i].filter(n=>n!==t),_.occ[i][t.slot]=null,ae.remove(t.mesh),Kn(i,t.card);const e=Ye(i);_.an[e]-=800,mt.fx_damage(ge(0,.6,e==="me"?1.5:-1.5),10178047),pt(ge(0,.8,e==="me"?1.5:-1.5),"-800"),pt(ge(0,.5,0),"PRESAGIO COMPIUTO · "+t.card.nome.toUpperCase(),"small"),Bt(),Bn()}}Mn&&J_(i)}function Ai(i){_.phase=i,Cd(),Bt()}async function zc(i){_.active=i,_.summoned=!1,_.altareUsed=!1,_.sel=null,ke(null);for(const n of["me","opp"])_.field[n].forEach(s=>{s&&(s.protect=!1,s.aliante=!1,s.attacked=!1,s.posChanged=!1,s.atkTemp=0,s.defTemp=0,s.usedExtraAtk=!1,s.nyxUsed=!1,s.abilUsed=!1,Vi(s,"aegis_reliquiario")&&(s.shield=!0))});Bc(i),Ai("PESCA"),await Ve(.9);const t=i==="me"?_.deck:_.oppDeck,e=i==="me"?_.hand:_.oppHand;if(t.length)e.push(t.shift()),i==="me"&&Ne("Pesca: "+e[e.length-1].nome);else if(Mn){if(_.an[i]-=500,Bt(),Ne((i==="me"?"Il tuo":"Il suo")+" Mazzo è vuoto: niente pesca, -500 Anima"),Bn())return}else i==="me"&&Ne("Mazzo vuoto: niente pesca");Bt(),await Ve(.45),Ai("RISVEGLIO"),await Ad(i),await Ve(.5),Ai("SCRITTURA")}async function bh(i){for(const e of _.field[i])if(e&&e.burn>0&&(_.an[i]-=300,e.burn--,mt.fx_damage(e.fig.chest(),16734750),pt(e.fig.chest(),"-300"),Ge(e,"🔥 BRUCIATO -300","bn"),Bt(),Bn()))return;_.busy=!0,Ai("SONNO");const t=i==="me"?_.hand:_.oppHand;for(;t.length>7;){const e=t.pop();_.oss[i].push(e)}if(Bt(),await Ve(.4),_.turn++,i==="me"){if(await zc("opp"),_.over)return;await Rd()}else await zc("me"),_.busy=!1,Bt(),Ne("Tocca a te: Richiamo, Formula o attacco")}function Bc(i){pa("— TURNO "+_.turn+" · "+(i==="me"?"TUO TURNO":"TURNO AVVERSARIO")+" —",i==="me"?"good":"warn");const t=_t("turnbanner");t.className=i,t.innerHTML=`<div class="sig"></div><div class="t">${i==="me"?"TUO TURNO":"TURNO AVVERSARIO"}</div><div class="tb-div">⚔</div><div class="n">TURNO ${_.turn}</div>`,t.offsetWidth,t.classList.add("show")}function Cd(){_t("phasebar").innerHTML=E_.map(t=>`<i class="${t===_.phase?"on":""}${t==="SCONTRO"&&_.turn===1?" off":""}">${t}</i>`).join(""),_t("phasebar").className=_.active;const i=_t("phase-strip");if(i){i.className=_.active;const e=(n=>n==="PESCA"||n==="RISVEGLIO"?"PESCA":n==="SCRITTURA"||n==="SCRITTURA 2"?"PRINCIPALE":n==="SCONTRO"?"BATTAGLIA":"FINE")(_.phase);i.querySelectorAll("i").forEach(n=>{n.classList.toggle("on",n.dataset.p===e),n.classList.toggle("off",n.dataset.p==="BATTAGLIA"&&_.turn===1)})}}function wh(){for(const i of["me","opp"]){const t=_t("cr-"+i);t&&(t.innerHTML=_.cr[i].map(e=>`<b style="--c:${_s(ve[e])}" title="${e}"></b>`).join("")+"<i></i>".repeat(5-_.cr[i].length))}}function i2(){if(_.active!=="me"||_.busy||_.over)return!1;const i=_.field.me.some(e=>!e);if(!_.summoned&&i&&_.hand.some(e=>Be(e)&&ld("me",e)))return!0;const t=_.field.me.find(e=>e&&e.card.categoria==="MAGO"&&!e.formula);return!!(t&&_.hand.some(e=>e.categoria==="FORMULA"&&(()=>{const n=Bo(e,t);return dh("me",n.type,n.n,n.extra)})())||_.turn>1&&_.phase!=="SCRITTURA 2"&&_.field.me.some(e=>e&&e.pos==="A"&&!e.attacked&&!e.frozen))}const du=i=>Math.max(0,..._.field[i].filter(t=>t&&t.pos==="A").map(t=>he(t)));async function pu(i,t){i.pos=t,i.posChanged=!0,mt.flash(i.fig.chest(),t==="D"?7315711:16740432,1.5),pt(i.fig.chest(),t==="D"?"GUARDIA":"ASSALTO","small"),await fn(.3,e=>{i.fig.u.guard.value=t==="D"?e:1-e,i.cardMesh.rotation.z=Math.PI+(t==="D"?e:1-e)*Math.PI/2})}async function Rd(){_.busy=!0,_t("think").classList.remove("hidden"),Ne("Turno avversario…"),await Ve(.6);for(const n of _.field.opp)if(n&&/bandisci 1 mostro dall'Ossario avversario/.test(n.card.effetto)){const s=_.oss.me.findIndex(r=>r.atk!=null);s>=0&&(_.oblio.me.push(_.oss.me.splice(s,1)[0]),n.atkTemp=300,pt(n.fig.chest(),"+300 · OBLIO","small good"),mt.flash(n.fig.chest(),10178047,2),await Ve(.5))}const i=du("me");for(const n of[..._.field.opp])!n||n.posChanged||n.frozen||(n.pos==="A"&&i>=he(n)+200&&Ii(n)>he(n)&&Ii(n)>=i-300?(_t("think").classList.add("hidden"),await pu(n,"D"),_t("think").classList.remove("hidden")):n.pos==="D"&&_.turn>1&&he(n)>i+300&&Math.random()<.8&&(_t("think").classList.add("hidden"),await pu(n,"A"),_t("think").classList.remove("hidden")));const t=_.field.opp.findIndex(n=>!n);Mn&&await K_();const e=_.oppHand.filter(n=>Be(n)).map(n=>({c:n,plan:Fo("opp",n).find(s=>!s.offer.length)})).filter(n=>n.plan).sort((n,s)=>s.c.atk-n.c.atk);if(e.length&&t>=0){const{c:n,plan:s}=e[0];_.oppHand.splice(_.oppHand.indexOf(n),1);const r=i>=n.atk+200&&n.def>n.atk?"D":"A";_t("think").classList.add("hidden");const a=await ph("opp",t,n,r,s);_.busy=!0,a&&(a.posChanged=!0),_t("think").classList.remove("hidden")}if(await Ve(.4),_.turn>1){Ai("SCONTRO");let n=0;const s=_.turn<=2?1:2;for(const r of[..._.field.opp]){if(!r||r.pos!=="A"||r.frozen||_.over||!_.field.opp.includes(r))continue;const a=ua(r),o=_.field.me.filter(Boolean);if(!o.length){_t("think").classList.add("hidden"),await Eo(r,null),_.busy=!0,await Ve(.4);continue}const l=o.map(u=>({t:u,r:da(r,u,a)})).filter(u=>u.r.destroyDef&&!u.r.destroyAtt).map(u=>({...u,v:he(u.t)+u.t.card.def*.5+u.r.dmgDefOwner}));if(!l.length)continue;l.sort((u,p)=>p.v-u.v);const c=l[0],h=o.length===1&&_.turn<=4,f=du("me")>he(r)&&c.v<1800;n>=s||h||f&&Math.random()<.6||c.v<1400&&Math.random()<.35||(_t("think").classList.add("hidden"),await Eo(r,c.t),_.busy=!0,n++,await Ve(.4),_t("think").classList.remove("hidden"))}}_t("think").classList.add("hidden"),!_.over&&await bh("opp")}let eo=Math.min(window.devicePixelRatio||1,2),Dl=.016,s2=0;function r2(i){navigator.webdriver||(Dl+=(i-Dl)*.05,++s2%120===0&&Dl>.036&&eo>1&&(eo=Math.max(1,eo-.25),ar.setPixelRatio(eo),la()))}let kc=0,Mi=0;const a2=new X1;let vi=0,Pd=1;window.__G=i=>Pd=i;window.__ts=()=>Jn;function Id(){const i=a2.getDelta();r2(i);const t=Math.min(i,.05)*Pd;vi+=t,mt.update(t*(performance.now()<kc?.04:Jn)),Mi>0&&(Mi=Math.max(0,Mi-t*1.2)),_&&_.focus&&_.focus.length?Rc+=t*Jn:Rc=0;const e=1-Math.exp(-(_&&_.focus&&_.focus.length?6:5)*t*Jn);hn.pos.lerp(hn.tpos,e),hn.look.lerp(hn.tlook,e),Xe.position.copy(hn.pos),mt.shake>.01&&(Xe.position.x+=(Math.random()-.5)*mt.shake*.3,Xe.position.y+=(Math.random()-.5)*mt.shake*.3),Xe.lookAt(hn.look);for(const n of lr)n.tick(vi);for(const n of Pc){if(n.userData.eye){n.rotation.z+=t*(.4+Mi*6),n.material.opacity=.35+.25*Math.sin(vi*2.2)+Mi*.6,n.scale.setScalar(1+Mi*.5),n.material.color.set(_&&_.active==="opp"?16719920:16752704);continue}const s=_&&_.field[n.position.z>0?"me":"opp"][ca.indexOf(n.position.x)];n.rotation.z+=t*(s?.6:.15),n.material.opacity=(s?.45:.14)+.1*Math.sin(vi*2+n.userData.ph)}for(const n of["me","opp"])de[n].forEach(s=>{s.material.opacity+=((s.userData.on?.65+.28*Math.sin(vi*5):0)-s.material.opacity)*.22});de.occ.forEach(n=>{n.material.opacity+=((n.userData.on?.65+.28*Math.sin(vi*5):0)-n.material.opacity)*.22}),de.terr&&(de.terr.material.opacity+=((de.terr.userData.on?.65+.28*Math.sin(vi*5):0)-de.terr.material.opacity)*.22),yo&&yo(vi,t,Mi),xs.tick(vi,t),ar.render(ae,Xe),F_(),N_(),requestAnimationFrame(Id)}(async()=>{try{await Promise.all([document.fonts.load("38px CinzelDec"),document.fonts.load("20px Pirata"),document.fonts.load("20px Metamorph")])}catch{}la(),f_(),D_(),e2(),G_(),await m_(),fh(),_t("loading").remove(),Id(),window.__S=()=>_,window.__info=i=>ke(typeof i=="string"&&_e[i]||i),window.__stage=async()=>{const i=_e,t=(n,s,r,a)=>Ln(n,s,i[r],a);t("me",0,"Favillo","A"),t("me",1,"Cinderak","A");const e=t("me",2,"Fornace Mormorante","A");t("me",3,"Zolfaro","D"),t("me",4,"Corazzon","A"),t("opp",0,"Nykris","A"),t("opp",1,"Brinalupo","D"),t("opp",2,"Umbrask","A"),t("opp",3,"Granchio di Brina","A"),t("opp",4,"Serakoth","D"),_.hand=["Solvyr","Calice delle Due Ombre","Elmo di Merlatura","Valanga","Brezzolo","Kerzath, Pilastro del Fulmine","Radura dell'Alba"].map(n=>i[n]),_.turn=3,_.phase="SCRITTURA",_.terr.me=null,await co("me",i["Caldera di Vulkragor"]),await ea("me",2,e),Bt(),pt(e.fig.chest(),"RELIQUIA · ELMO DI MERLATURA","small good"),pt(e.fig.chest(),"GUARDIA · BLOCCATO","small"),pt(e.fig.chest(),"INSIDIA · VALANGA","small"),pt(e.fig.chest(),"+200 CICLO","small good"),pt(e.fig.chest(),"-700")},window.__duel={arenaTheme:xs,music:Fr,log:()=>yi,state:()=>_,zona:No,playTerreno:co},window.__mut=i=>hr(i),window.__dbg={onHand:Nc,onZone:wd,statusCallout:Ge,DB:()=>_e,summon:(i,t,e)=>ph(i,t,_e[e],"A",{offer:[],cr:0}),attack:(i,t)=>Eo(i,t),placeUnit:Ln,removeUnit:fa,refreshUI:Bt,whyNot:Yi,isMon:Be,setPhase:Ai,setLampo:_h,castArcano:yh,playTerreno:co,equipRelic:ea,doMutation:Mh,mutFor:hr,onHand:Nc,renderHand:fd,updateHighlights:gh,fx:mt,placePresagio:(i,t,e=2)=>{const n=_e[t]||{nome:t,categoria:"PRESAGIO",tipo:["BUIO"],effetto:"Presagio di prova"},s=Sn(i);if(s<0)return null;const r=ai(n,On(i,s),!1,!1,!0);i==="opp"&&(r.rotation.z=Math.PI);const a={card:n,mesh:r,slot:s,occhiMax:e,occhiAperti:0};return _.occ[i][s]=a,_.presagi[i].push(a),a},setTrap:(i,t)=>{const e=_e[t],n=Sn(i);if(!e||n<0)return!1;const s=ai(e,On(i,n),!0,!1,!0);return i==="opp"&&(s.rotation.z=Math.PI),_.trap[i][n]={card:e,mesh:s,turn:Math.max(0,_.turn-1)},!0},risveglio:Ad,endTurn:bh,startTurn:zc,aiTurn:Rd},window.__play=i=>Vr("me",i),window.__DB=()=>_e,window.__refresh=()=>Bt(),window.__cam=hn,window.__actT=()=>Rc,window.__zoneXY=(i,t)=>ko(Ze(i,t).setY(.4)),window.__ready=!0})();async function o2(){try{const i=Fd(),t=await zd("./"),e=document.getElementById("plate-me");if(!e)return;const n=e.querySelector(".who");n&&(n.textContent=(i.nome||"TU").toUpperCase());const s=e.querySelector(".eye");if(s){const r=Bd(t,i,24);r.style.cssText="width:100%;height:100%;display:block",s.innerHTML="",s.appendChild(r),s.style.cssText+=";background:none!important;border:0!important;box-shadow:none!important;animation:none!important;border-radius:0!important"}}catch(i){console.warn("plate",i)}}function l2(){const i=document.createElement("div");i.id="tut-bar",i.style.cssText="position:fixed;top:6px;left:50%;transform:translateX(-50%);z-index:85;display:flex;align-items:center;gap:10px;padding:5px 12px;border-radius:99px;background:rgba(16,10,22,0.94);border:1.5px solid #e6be6c;color:#fff2d4;font-family:Marcellus,Georgia,serif;font-size:12px;box-shadow:0 6px 20px rgba(0,0,0,0.8);max-width:92vw;";const t=document.createElement("span");t.id="tut-txt",t.textContent="Tutorial 1/4: Tocca una carta mostro nella tua mano";const e=document.createElement("button");e.type="button",e.textContent="Salta Tutorial",e.style.cssText="min-height:34px;padding:6px 14px;border-radius:99px;border:1px solid #d4b06a;background:#5a1422;color:#fff2d4;font-size:12px;cursor:pointer;white-space:nowrap;",e.addEventListener("pointerdown",s=>{s.preventDefault(),s.stopPropagation(),i.remove();try{const r=JSON.parse(localStorage.getItem("nekrovahl_save_v1")||"null");r&&(r.tutorialDone=!0,localStorage.setItem("nekrovahl_save_v1",JSON.stringify(r)))}catch{}}),i.append(t,e),document.body.appendChild(i);const n=setInterval(()=>{if(!document.getElementById("tut-bar")||!_){clearInterval(n);return}const s=_.field.me.some(Boolean),r=_.field.me.some(a=>a&&a.pos==="A"&&!a.attacked);!s&&(!_.sel||_.sel.kind!=="hand")?t.textContent="Tutorial 1/4: Tocca una carta mostro nella tua mano":!s&&_.sel&&_.sel.kind==="hand"?t.textContent="Tutorial 2/4: Tocca una Tana illuminata e scegli Assalto o Guardia":_.turn>1&&r?t.textContent="Tutorial 3/4: Tocca il mostro in Assalto, poi tocca il bersaglio o Attacco Diretto":t.textContent="Tutorial 4/4: Premi «FINE TURNO» per passare la mano all'avversario"},350)}
