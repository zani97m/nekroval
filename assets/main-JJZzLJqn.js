import{S as Be,M as Ur,C as Pd,a as Id,r as Ld,l as Ud,m as Dd}from"./carte_extra-BHxRezVB.js";/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Fc="170",Od=0,Ch=1,Nd=2,fu=1,Fd=2,di=3,Wi=0,vn=1,we=2,Gi=0,qn=1,Ht=2,Rh=3,Ph=4,Bd=5,ns=100,zd=101,kd=102,Gd=103,Vd=104,Hd=200,Wd=201,Xd=202,qd=203,Il=204,Ll=205,Yd=206,$d=207,jd=208,Zd=209,Jd=210,Kd=211,Qd=212,tp=213,ep=214,Ul=0,Dl=1,Ol=2,Ks=3,Nl=4,Fl=5,Bl=6,zl=7,uu=0,np=1,ip=2,Vi=0,sp=1,rp=2,ap=3,op=4,lp=5,cp=6,hp=7,du=300,Qs=301,tr=302,kl=303,Gl=304,Mo=306,Ai=1e3,rs=1001,Vl=1002,In=1003,fp=1004,ha=1005,Jn=1006,Go=1007,as=1008,Ci=1009,pu=1010,mu=1011,kr=1012,Bc=1013,hs=1014,Kn=1015,Qr=1016,zc=1017,kc=1018,er=1020,gu=35902,vu=1021,xu=1022,Wn=1023,_u=1024,yu=1025,qs=1026,nr=1027,Gc=1028,Vc=1029,Mu=1030,Hc=1031,Wc=1033,ja=33776,Za=33777,Ja=33778,Ka=33779,Hl=35840,Wl=35841,Xl=35842,ql=35843,Yl=36196,$l=37492,jl=37496,Zl=37808,Jl=37809,Kl=37810,Ql=37811,tc=37812,ec=37813,nc=37814,ic=37815,sc=37816,rc=37817,ac=37818,oc=37819,lc=37820,cc=37821,Qa=36492,hc=36494,fc=36495,Su=36283,uc=36284,dc=36285,pc=36286,up=3200,dp=3201,bu=0,pp=1,Vn="",Ue="srgb",hr="srgb-linear",So="linear",Ee="srgb",Ms=7680,Ih=519,mp=512,gp=513,vp=514,wu=515,xp=516,_p=517,yp=518,Mp=519,mc=35044,Rr=35048,Lh="300 es",yi=2e3,so=2001;class fr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Uh=1234567;const Dr=Math.PI/180,Gr=180/Math.PI;function ti(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function Ke(i,t,e){return Math.max(t,Math.min(e,i))}function Xc(i,t){return(i%t+t)%t}function Sp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function bp(i,t,e){return i!==t?(e-i)/(t-i):0}function Or(i,t,e){return(1-e)*i+e*t}function wp(i,t,e,n){return Or(i,t,1-Math.exp(-e*n))}function Ep(i,t=1){return t-Math.abs(Xc(i,t*2)-t)}function Tp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ap(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Cp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Rp(i,t){return i+Math.random()*(t-i)}function Pp(i){return i*(.5-Math.random())}function Ip(i){i!==void 0&&(Uh=i);let t=Uh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Lp(i){return i*Dr}function Up(i){return i*Gr}function Dp(i){return(i&i-1)===0&&i!==0}function Op(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Np(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Fp(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),f=r((t-n)/2),u=a((t-n)/2),p=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*f,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function be(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const is={DEG2RAD:Dr,RAD2DEG:Gr,generateUUID:ti,clamp:Ke,euclideanModulo:Xc,mapLinear:Sp,inverseLerp:bp,lerp:Or,damp:wp,pingpong:Ep,smoothstep:Tp,smootherstep:Ap,randInt:Cp,randFloat:Rp,randFloatSpread:Pp,seededRandom:Ip,degToRad:Lp,radToDeg:Up,isPowerOfTwo:Dp,ceilPowerOfTwo:Op,floorPowerOfTwo:Np,setQuaternionFromProperEuler:Fp,normalize:be,denormalize:Hn};class ht{constructor(t=0,e=0){ht.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class se{constructor(t,e,n,s,r,a,o,l,c){se.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],g=n[8],v=s[0],m=s[3],d=s[6],M=s[1],y=s[4],_=s[7],U=s[2],C=s[5],I=s[8];return r[0]=a*v+o*M+l*U,r[3]=a*m+o*y+l*C,r[6]=a*d+o*_+l*I,r[1]=c*v+h*M+f*U,r[4]=c*m+h*y+f*C,r[7]=c*d+h*_+f*I,r[2]=u*v+p*M+g*U,r[5]=u*m+p*y+g*C,r[8]=u*d+p*_+g*I,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,p=c*r-a*l,g=e*f+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=f*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Vo.makeScale(t,e)),this}rotate(t){return this.premultiply(Vo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Vo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Vo=new se;function Eu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bp(){const i=Vr("canvas");return i.style.display="block",i}const Dh={};function Pr(i){i in Dh||(Dh[i]=!0,console.warn(i))}function zp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function kp(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Gp(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const de={enabled:!0,workingColorSpace:hr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ee&&(i.r=Si(i.r),i.g=Si(i.g),i.b=Si(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ee&&(i.r=Ys(i.r),i.g=Ys(i.g),i.b=Ys(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Vn?So:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Oh=[.64,.33,.3,.6,.15,.06],Nh=[.2126,.7152,.0722],Fh=[.3127,.329],Bh=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zh=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);de.define({[hr]:{primaries:Oh,whitePoint:Fh,transfer:So,toXYZ:Bh,fromXYZ:zh,luminanceCoefficients:Nh,workingColorSpaceConfig:{unpackColorSpace:Ue},outputColorSpaceConfig:{drawingBufferColorSpace:Ue}},[Ue]:{primaries:Oh,whitePoint:Fh,transfer:Ee,toXYZ:Bh,fromXYZ:zh,luminanceCoefficients:Nh,outputColorSpaceConfig:{drawingBufferColorSpace:Ue}}});let Ss;class Vp{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ss===void 0&&(Ss=Vr("canvas")),Ss.width=t.width,Ss.height=t.height;const n=Ss.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ss}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Vr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Si(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Si(e[n]/255)*255):e[n]=Si(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Hp=0;class Tu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=ti(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ho(s[a].image)):r.push(Ho(s[a]))}else r=Ho(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ho(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Vp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Wp=0;class nn extends fr{constructor(t=nn.DEFAULT_IMAGE,e=nn.DEFAULT_MAPPING,n=rs,s=rs,r=Jn,a=as,o=Wn,l=Ci,c=nn.DEFAULT_ANISOTROPY,h=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=ti(),this.name="",this.source=new Tu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==du)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ai:t.x=t.x-Math.floor(t.x);break;case rs:t.x=t.x<0?0:1;break;case Vl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ai:t.y=t.y-Math.floor(t.y);break;case rs:t.y=t.y<0?0:1;break;case Vl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=du;nn.DEFAULT_ANISOTROPY=1;class Te{constructor(t=0,e=0,n=0,s=1){Te.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],g=l[9],v=l[2],m=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,_=(p+1)/2,U=(d+1)/2,C=(h+u)/4,I=(f+v)/4,O=(g+m)/4;return y>_&&y>U?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=C/n,r=I/n):_>U?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=C/s,r=O/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=I/r,s=O/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(f-v)/M,this.z=(u-h)/M,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Xp extends fr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new nn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Tu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fs extends Xp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Au extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class qp extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3];const u=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(f!==v||l!==u||c!==p||h!==g){let m=1-o;const d=l*u+c*p+h*g+f*v,M=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){const U=Math.sqrt(y),C=Math.atan2(U,d*M);m=Math.sin(m*C)/U,o=Math.sin(o*C)/U}const _=o*M;if(l=l*m+u*_,c=c*m+p*_,h=h*m+g*_,f=f*m+v*_,m===1-o){const U=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=U,c*=U,h*=U,f*=U}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*f+l*p-c*u,t[e+1]=l*g+h*u+c*f-o*p,t[e+2]=c*g+h*p+o*u-l*f,t[e+3]=h*g-o*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"YXZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"ZXY":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"ZYX":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"YZX":this._x=u*h*f+c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f-u*p*g;break;case"XZY":this._x=u*h*f-c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>f){const p=2*Math.sqrt(1+n-o-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){const p=2*Math.sqrt(1+o-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ke(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,n=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Wo.copy(this).projectOnVector(t),this.sub(Wo)}reflect(t){return this.sub(Wo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Wo=new R,kh=new Pn;class vs{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Bn):Bn.fromBufferAttribute(r,a),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fa.copy(n.boundingBox)),fa.applyMatrix4(t.matrixWorld),this.union(fa)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(mr),ua.subVectors(this.max,mr),bs.subVectors(t.a,mr),ws.subVectors(t.b,mr),Es.subVectors(t.c,mr),Li.subVectors(ws,bs),Ui.subVectors(Es,ws),ji.subVectors(bs,Es);let e=[0,-Li.z,Li.y,0,-Ui.z,Ui.y,0,-ji.z,ji.y,Li.z,0,-Li.x,Ui.z,0,-Ui.x,ji.z,0,-ji.x,-Li.y,Li.x,0,-Ui.y,Ui.x,0,-ji.y,ji.x,0];return!Xo(e,bs,ws,Es,ua)||(e=[1,0,0,0,1,0,0,0,1],!Xo(e,bs,ws,Es,ua))?!1:(da.crossVectors(Li,Ui),e=[da.x,da.y,da.z],Xo(e,bs,ws,Es,ua))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ai=[new R,new R,new R,new R,new R,new R,new R,new R],Bn=new R,fa=new vs,bs=new R,ws=new R,Es=new R,Li=new R,Ui=new R,ji=new R,mr=new R,ua=new R,da=new R,Zi=new R;function Xo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Zi.fromArray(i,r);const o=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),l=t.dot(Zi),c=e.dot(Zi),h=n.dot(Zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Yp=new vs,gr=new R,qo=new R;class xs{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Yp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;gr.subVectors(t,this.center);const e=gr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(gr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(gr.copy(t.center).add(qo)),this.expandByPoint(gr.copy(t.center).sub(qo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const oi=new R,Yo=new R,pa=new R,Di=new R,$o=new R,ma=new R,jo=new R;class bo{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(oi.copy(this.origin).addScaledVector(this.direction,e),oi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Yo.copy(t).add(e).multiplyScalar(.5),pa.copy(e).sub(t).normalize(),Di.copy(this.origin).sub(Yo);const r=t.distanceTo(e)*.5,a=-this.direction.dot(pa),o=Di.dot(this.direction),l=-Di.dot(pa),c=Di.lengthSq(),h=Math.abs(1-a*a);let f,u,p,g;if(h>0)if(f=a*l-o,u=a*o-l,g=r*h,f>=0)if(u>=-g)if(u<=g){const v=1/h;f*=v,u*=v,p=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Yo).addScaledVector(pa,u),p}intersectSphere(t,e){oi.subVectors(t.center,this.origin);const n=oi.dot(this.direction),s=oi.dot(oi)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,oi)!==null}intersectTriangle(t,e,n,s,r){$o.subVectors(e,t),ma.subVectors(n,t),jo.crossVectors($o,ma);let a=this.direction.dot(jo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Di.subVectors(this.origin,t);const l=o*this.direction.dot(ma.crossVectors(Di,ma));if(l<0)return null;const c=o*this.direction.dot($o.cross(Di));if(c<0||l+c>a)return null;const h=-o*Di.dot(jo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class le{constructor(t,e,n,s,r,a,o,l,c,h,f,u,p,g,v,m){le.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,p,g,v,m)}set(t,e,n,s,r,a,o,l,c,h,f,u,p,g,v,m){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new le().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ts.setFromMatrixColumn(t,0).length(),r=1/Ts.setFromMatrixColumn(t,1).length(),a=1/Ts.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const u=a*h,p=a*f,g=o*h,v=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+g*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*h,p=l*f,g=c*h,v=c*f;e[0]=u+v*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*h,p=l*f,g=c*h,v=c*f;e[0]=u-v*o,e[4]=-a*f,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*h,p=a*f,g=o*h,v=o*f;e[0]=l*h,e[4]=g*c-p,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,p=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-u*f,e[8]=g*f+p,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*f+g,e[10]=u-v*f}else if(t.order==="XZY"){const u=a*l,p=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=a*h,e[9]=p*f-g,e[2]=g*f-p,e[6]=o*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($p,t,jp)}lookAt(t,e,n){const s=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Oi.crossVectors(n,Tn),Oi.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Oi.crossVectors(n,Tn)),Oi.normalize(),ga.crossVectors(Tn,Oi),s[0]=Oi.x,s[4]=ga.x,s[8]=Tn.x,s[1]=Oi.y,s[5]=ga.y,s[9]=Tn.y,s[2]=Oi.z,s[6]=ga.z,s[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],g=n[2],v=n[6],m=n[10],d=n[14],M=n[3],y=n[7],_=n[11],U=n[15],C=s[0],I=s[4],O=s[8],T=s[12],w=s[1],D=s[5],H=s[9],W=s[13],j=s[2],st=s[6],J=s[10],ft=s[14],K=s[3],St=s[7],Ct=s[11],Lt=s[15];return r[0]=a*C+o*w+l*j+c*K,r[4]=a*I+o*D+l*st+c*St,r[8]=a*O+o*H+l*J+c*Ct,r[12]=a*T+o*W+l*ft+c*Lt,r[1]=h*C+f*w+u*j+p*K,r[5]=h*I+f*D+u*st+p*St,r[9]=h*O+f*H+u*J+p*Ct,r[13]=h*T+f*W+u*ft+p*Lt,r[2]=g*C+v*w+m*j+d*K,r[6]=g*I+v*D+m*st+d*St,r[10]=g*O+v*H+m*J+d*Ct,r[14]=g*T+v*W+m*ft+d*Lt,r[3]=M*C+y*w+_*j+U*K,r[7]=M*I+y*D+_*st+U*St,r[11]=M*O+y*H+_*J+U*Ct,r[15]=M*T+y*W+_*ft+U*Lt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],g=t[3],v=t[7],m=t[11],d=t[15];return g*(+r*l*f-s*c*f-r*o*u+n*c*u+s*o*p-n*l*p)+v*(+e*l*p-e*c*u+r*a*u-s*a*p+s*c*h-r*l*h)+m*(+e*c*f-e*o*p-r*a*f+n*a*p+r*o*h-n*c*h)+d*(-s*o*h-e*l*f+e*o*u+s*a*f-n*a*u+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],g=t[12],v=t[13],m=t[14],d=t[15],M=f*m*c-v*u*c+v*l*p-o*m*p-f*l*d+o*u*d,y=g*u*c-h*m*c-g*l*p+a*m*p+h*l*d-a*u*d,_=h*v*c-g*f*c+g*o*p-a*v*p-h*o*d+a*f*d,U=g*f*l-h*v*l-g*o*u+a*v*u+h*o*m-a*f*m,C=e*M+n*y+s*_+r*U;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/C;return t[0]=M*I,t[1]=(v*u*r-f*m*r-v*s*p+n*m*p+f*s*d-n*u*d)*I,t[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*d+n*l*d)*I,t[3]=(f*l*r-o*u*r-f*s*c+n*u*c+o*s*p-n*l*p)*I,t[4]=y*I,t[5]=(h*m*r-g*u*r+g*s*p-e*m*p-h*s*d+e*u*d)*I,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*d-e*l*d)*I,t[7]=(a*u*r-h*l*r+h*s*c-e*u*c-a*s*p+e*l*p)*I,t[8]=_*I,t[9]=(g*f*r-h*v*r-g*n*p+e*v*p+h*n*d-e*f*d)*I,t[10]=(a*v*r-g*o*r+g*n*c-e*v*c-a*n*d+e*o*d)*I,t[11]=(h*o*r-a*f*r-h*n*c+e*f*c+a*n*p-e*o*p)*I,t[12]=U*I,t[13]=(h*v*s-g*f*s+g*n*u-e*v*u-h*n*m+e*f*m)*I,t[14]=(g*o*s-a*v*s-g*n*l+e*v*l+a*n*m-e*o*m)*I,t[15]=(a*f*s-h*o*s+h*n*l-e*f*l-a*n*u+e*o*u)*I,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,p=r*h,g=r*f,v=a*h,m=a*f,d=o*f,M=l*c,y=l*h,_=l*f,U=n.x,C=n.y,I=n.z;return s[0]=(1-(v+d))*U,s[1]=(p+_)*U,s[2]=(g-y)*U,s[3]=0,s[4]=(p-_)*C,s[5]=(1-(u+d))*C,s[6]=(m+M)*C,s[7]=0,s[8]=(g+y)*I,s[9]=(m-M)*I,s[10]=(1-(u+v))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Ts.set(s[0],s[1],s[2]).length();const a=Ts.set(s[4],s[5],s[6]).length(),o=Ts.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],zn.copy(this);const c=1/r,h=1/a,f=1/o;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=f,zn.elements[9]*=f,zn.elements[10]*=f,e.setFromRotationMatrix(zn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=yi){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s);let p,g;if(o===yi)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===so)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=yi){const l=this.elements,c=1/(e-t),h=1/(n-s),f=1/(a-r),u=(e+t)*c,p=(n+s)*h;let g,v;if(o===yi)g=(a+r)*f,v=-2*f;else if(o===so)g=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ts=new R,zn=new le,$p=new R(0,0,0),jp=new R(1,1,1),Oi=new R,ga=new R,Tn=new R,Gh=new le,Vh=new Pn;class gn{constructor(t=0,e=0,n=0,s=gn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ke(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vh.setFromEuler(this),this.setFromQuaternion(Vh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gn.DEFAULT_ORDER="XYZ";class qc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Zp=0;const Hh=new R,As=new Pn,li=new le,va=new R,vr=new R,Jp=new R,Kp=new Pn,Wh=new R(1,0,0),Xh=new R(0,1,0),qh=new R(0,0,1),Yh={type:"added"},Qp={type:"removed"},Cs={type:"childadded",child:null},Zo={type:"childremoved",child:null};class Xe extends fr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xe.DEFAULT_UP.clone();const t=new R,e=new gn,n=new Pn,s=new R(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new se}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=Xe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.multiply(As),this}rotateOnWorldAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.premultiply(As),this}rotateX(t){return this.rotateOnAxis(Wh,t)}rotateY(t){return this.rotateOnAxis(Xh,t)}rotateZ(t){return this.rotateOnAxis(qh,t)}translateOnAxis(t,e){return Hh.copy(t).applyQuaternion(this.quaternion),this.position.add(Hh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wh,t)}translateY(t){return this.translateOnAxis(Xh,t)}translateZ(t){return this.translateOnAxis(qh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?va.copy(t):va.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(vr,va,this.up):li.lookAt(va,vr,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),As.setFromRotationMatrix(li),this.quaternion.premultiply(As.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yh),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qp),Zo.child=t,this.dispatchEvent(Zo),Zo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),li.multiply(t.parent.matrixWorld)),t.applyMatrix4(li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yh),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,t,Jp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,Kp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Xe.DEFAULT_UP=new R(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const kn=new R,ci=new R,Jo=new R,hi=new R,Rs=new R,Ps=new R,$h=new R,Ko=new R,Qo=new R,tl=new R,el=new Te,nl=new Te,il=new Te;class On{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),kn.subVectors(t,e),s.cross(kn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){kn.subVectors(s,e),ci.subVectors(n,e),Jo.subVectors(t,e);const a=kn.dot(kn),o=kn.dot(ci),l=kn.dot(Jo),c=ci.dot(ci),h=ci.dot(Jo),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const u=1/f,p=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hi.x),l.addScaledVector(a,hi.y),l.addScaledVector(o,hi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return el.setScalar(0),nl.setScalar(0),il.setScalar(0),el.fromBufferAttribute(t,e),nl.fromBufferAttribute(t,n),il.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(el,r.x),a.addScaledVector(nl,r.y),a.addScaledVector(il,r.z),a}static isFrontFacing(t,e,n,s){return kn.subVectors(n,e),ci.subVectors(t,e),kn.cross(ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),kn.cross(ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return On.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return On.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return On.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return On.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return On.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Rs.subVectors(s,n),Ps.subVectors(r,n),Ko.subVectors(t,n);const l=Rs.dot(Ko),c=Ps.dot(Ko);if(l<=0&&c<=0)return e.copy(n);Qo.subVectors(t,s);const h=Rs.dot(Qo),f=Ps.dot(Qo);if(h>=0&&f<=h)return e.copy(s);const u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Rs,a);tl.subVectors(t,r);const p=Rs.dot(tl),g=Ps.dot(tl);if(g>=0&&p<=g)return e.copy(r);const v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Ps,o);const m=h*g-p*f;if(m<=0&&f-h>=0&&p-g>=0)return $h.subVectors(r,s),o=(f-h)/(f-h+(p-g)),e.copy(s).addScaledVector($h,o);const d=1/(m+v+u);return a=v*d,o=u*d,e.copy(n).addScaledVector(Rs,a).addScaledVector(Ps,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Cu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},xa={h:0,s:0,l:0};function sl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class It{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=Xc(t,1),e=Ke(e,0,1),n=Ke(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=sl(a,r,t+1/3),this.g=sl(a,r,t),this.b=sl(a,r,t-1/3)}return de.toWorkingColorSpace(this,s),this}setStyle(t,e=Ue){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ue){const n=Cu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}copyLinearToSRGB(t){return this.r=Ys(t.r),this.g=Ys(t.g),this.b=Ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ue){return de.fromWorkingColorSpace(an.copy(this),t),Math.round(Ke(an.r*255,0,255))*65536+Math.round(Ke(an.g*255,0,255))*256+Math.round(Ke(an.b*255,0,255))}getHexString(t=Ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.fromWorkingColorSpace(an.copy(this),e);const n=an.r,s=an.g,r=an.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.fromWorkingColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=Ue){de.fromWorkingColorSpace(an.copy(this),t);const e=an.r,n=an.g,s=an.b;return t!==Ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ni),this.setHSL(Ni.h+t,Ni.s+e,Ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ni),t.getHSL(xa);const n=Or(Ni.h,xa.h,e),s=Or(Ni.s,xa.s,e),r=Or(Ni.l,xa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const an=new It;It.NAMES=Cu;let tm=0;class Yi extends fr{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=ti(),this.name="",this.blending=qn,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Il,this.blendDst=Ll,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ih,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ms,this.stencilZFail=Ms,this.stencilZPass=Ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qn&&(n.blending=this.blending),this.side!==Wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Il&&(n.blendSrc=this.blendSrc),this.blendDst!==Ll&&(n.blendDst=this.blendDst),this.blendEquation!==ns&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ks&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ih&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ms&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ms&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ms&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Wt extends Yi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=uu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const He=new R,_a=new ht;class Ve{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=mc,this.updateRanges=[],this.gpuType=Kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_a.fromBufferAttribute(this,e),_a.applyMatrix3(t),this.setXY(e,_a.x,_a.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Hn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=be(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Hn(e,this.array)),e}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Hn(e,this.array)),e}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Hn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Hn(e,this.array)),e}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array),r=be(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==mc&&(t.usage=this.usage),t}}class Ru extends Ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Pu extends Ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class he extends Ve{constructor(t,e,n){super(new Float32Array(t),e,n)}}let em=0;const Dn=new le,rl=new Xe,Is=new R,An=new vs,xr=new vs,Ze=new R;class Re extends fr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Eu(t)?Pu:Ru)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,n){return Dn.makeTranslation(t,e,n),this.applyMatrix4(Dn),this}scale(t,e,n){return Dn.makeScale(t,e,n),this.applyMatrix4(Dn),this}lookAt(t){return rl.lookAt(t),rl.updateMatrix(),this.applyMatrix4(rl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new he(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const n=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];xr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ze.addVectors(An.min,xr.min),An.expandByPoint(Ze),Ze.addVectors(An.max,xr.max),An.expandByPoint(Ze)):(An.expandByPoint(xr.min),An.expandByPoint(xr.max))}An.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ze.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ze));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ze.fromBufferAttribute(o,c),l&&(Is.fromBufferAttribute(t,c),Ze.add(Is)),s=Math.max(s,n.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ve(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let O=0;O<n.count;O++)o[O]=new R,l[O]=new R;const c=new R,h=new R,f=new R,u=new ht,p=new ht,g=new ht,v=new R,m=new R;function d(O,T,w){c.fromBufferAttribute(n,O),h.fromBufferAttribute(n,T),f.fromBufferAttribute(n,w),u.fromBufferAttribute(r,O),p.fromBufferAttribute(r,T),g.fromBufferAttribute(r,w),h.sub(c),f.sub(c),p.sub(u),g.sub(u);const D=1/(p.x*g.y-g.x*p.y);isFinite(D)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(D),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(D),o[O].add(v),o[T].add(v),o[w].add(v),l[O].add(m),l[T].add(m),l[w].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let O=0,T=M.length;O<T;++O){const w=M[O],D=w.start,H=w.count;for(let W=D,j=D+H;W<j;W+=3)d(t.getX(W+0),t.getX(W+1),t.getX(W+2))}const y=new R,_=new R,U=new R,C=new R;function I(O){U.fromBufferAttribute(s,O),C.copy(U);const T=o[O];y.copy(T),y.sub(U.multiplyScalar(U.dot(T))).normalize(),_.crossVectors(C,T);const D=_.dot(l[O])<0?-1:1;a.setXYZW(O,y.x,y.y,y.z,D)}for(let O=0,T=M.length;O<T;++O){const w=M[O],D=w.start,H=w.count;for(let W=D,j=D+H;W<j;W+=3)I(t.getX(W+0)),I(t.getX(W+1)),I(t.getX(W+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const s=new R,r=new R,a=new R,o=new R,l=new R,c=new R,h=new R,f=new R;if(t)for(let u=0,p=t.count;u<p;u+=3){const g=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h);let p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let d=0;d<h;d++)u[g++]=c[p++]}return new Ve(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Re,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){const u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){const p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const jh=new le,Ji=new bo,ya=new xs,Zh=new R,Ma=new R,Sa=new R,ba=new R,al=new R,wa=new R,Jh=new R,Ea=new R;class et extends Xe{constructor(t=new Re,e=new Wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){wa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],f=r[l];h!==0&&(al.fromBufferAttribute(f,t),a?wa.addScaledVector(al,h):wa.addScaledVector(al.sub(e),h))}e.add(wa)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(r),Ji.copy(t.ray).recast(t.near),!(ya.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(ya,Zh)===null||Ji.origin.distanceToSquared(Zh)>(t.far-t.near)**2))&&(jh.copy(r).invert(),Ji.copy(t.ray).applyMatrix4(jh),!(n.boundingBox!==null&&Ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ji)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){const m=u[g],d=a[m.materialIndex],M=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=M,U=y;_<U;_+=3){const C=o.getX(_),I=o.getX(_+1),O=o.getX(_+2);s=Ta(this,d,t,n,c,h,f,C,I,O),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){const M=o.getX(m),y=o.getX(m+1),_=o.getX(m+2);s=Ta(this,a,t,n,c,h,f,M,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){const m=u[g],d=a[m.materialIndex],M=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=M,U=y;_<U;_+=3){const C=_,I=_+1,O=_+2;s=Ta(this,d,t,n,c,h,f,C,I,O),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){const M=m,y=m+1,_=m+2;s=Ta(this,a,t,n,c,h,f,M,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function nm(i,t,e,n,s,r,a,o){let l;if(t.side===vn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Wi,o),l===null)return null;Ea.copy(o),Ea.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Ea);return c<e.near||c>e.far?null:{distance:c,point:Ea.clone(),object:i}}function Ta(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Ma),i.getVertexPosition(l,Sa),i.getVertexPosition(c,ba);const h=nm(i,t,e,n,Ma,Sa,ba,Jh);if(h){const f=new R;On.getBarycoord(Jh,Ma,Sa,ba,f),s&&(h.uv=On.getInterpolatedAttribute(s,o,l,c,f,new ht)),r&&(h.uv1=On.getInterpolatedAttribute(r,o,l,c,f,new ht)),a&&(h.normal=On.getInterpolatedAttribute(a,o,l,c,f,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new R,materialIndex:0};On.getNormal(Ma,Sa,ba,u.normal),h.face=u,h.barycoord=f}return h}class ze extends Re{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],f=[];let u=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(f,2));function g(v,m,d,M,y,_,U,C,I,O,T){const w=_/I,D=U/O,H=_/2,W=U/2,j=C/2,st=I+1,J=O+1;let ft=0,K=0;const St=new R;for(let Ct=0;Ct<J;Ct++){const Lt=Ct*D-W;for(let Zt=0;Zt<st;Zt++){const fe=Zt*w-H;St[v]=fe*M,St[m]=Lt*y,St[d]=j,c.push(St.x,St.y,St.z),St[v]=0,St[m]=0,St[d]=C>0?1:-1,h.push(St.x,St.y,St.z),f.push(Zt/I),f.push(1-Ct/O),ft+=1}}for(let Ct=0;Ct<O;Ct++)for(let Lt=0;Lt<I;Lt++){const Zt=u+Lt+st*Ct,fe=u+Lt+st*(Ct+1),nt=u+(Lt+1)+st*(Ct+1),dt=u+(Lt+1)+st*Ct;l.push(Zt,fe,dt),l.push(fe,nt,dt),K+=6}o.addGroup(p,K,T),p+=K,u+=ft}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ze(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ir(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function dn(i){const t={};for(let e=0;e<i.length;e++){const n=ir(i[e]);for(const s in n)t[s]=n[s]}return t}function im(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Iu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}const sm={clone:ir,merge:dn};var rm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,am=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class We extends Yi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rm,this.fragmentShader=am,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ir(t.uniforms),this.uniformsGroups=im(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Lu extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=yi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Fi=new R,Kh=new ht,Qh=new ht;class Cn extends Lu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Gr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Dr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gr*2*Math.atan(Math.tan(Dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z)}getViewSize(t,e){return this.getViewBounds(t,Kh,Qh),e.subVectors(Qh,Kh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Dr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ls=-90,Us=1;class om extends Xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Cn(Ls,Us,t,e);s.layers=this.layers,this.add(s);const r=new Cn(Ls,Us,t,e);r.layers=this.layers,this.add(r);const a=new Cn(Ls,Us,t,e);a.layers=this.layers,this.add(a);const o=new Cn(Ls,Us,t,e);o.layers=this.layers,this.add(o);const l=new Cn(Ls,Us,t,e);l.layers=this.layers,this.add(l);const c=new Cn(Ls,Us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===yi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===so)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Uu extends nn{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Qs,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class lm extends fs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Uu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Jn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ze(5,5,5),r=new We({name:"CubemapFromEquirect",uniforms:ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:Gi});r.uniforms.tEquirect.value=e;const a=new et(s,r),o=e.minFilter;return e.minFilter===as&&(e.minFilter=Jn),new om(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const ol=new R,cm=new R,hm=new se;class _i{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ol.subVectors(n,e).cross(cm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ol),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||hm.getNormalMatrix(t),s=this.coplanarPoint(ol).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ki=new xs,Aa=new R;class Yc{constructor(t=new _i,e=new _i,n=new _i,s=new _i,r=new _i,a=new _i){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=yi){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],p=s[8],g=s[9],v=s[10],m=s[11],d=s[12],M=s[13],y=s[14],_=s[15];if(n[0].setComponents(l-r,u-c,m-p,_-d).normalize(),n[1].setComponents(l+r,u+c,m+p,_+d).normalize(),n[2].setComponents(l+a,u+h,m+g,_+M).normalize(),n[3].setComponents(l-a,u-h,m-g,_-M).normalize(),n[4].setComponents(l-o,u-f,m-v,_-y).normalize(),e===yi)n[5].setComponents(l+o,u+f,m+v,_+y).normalize();else if(e===so)n[5].setComponents(o,f,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(t){return Ki.center.set(0,0,0),Ki.radius=.7071067811865476,Ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Aa.x=s.normal.x>0?t.max.x:t.min.x,Aa.y=s.normal.y>0?t.max.y:t.min.y,Aa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Aa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Du(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function fm(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){const h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<f.length;p++){const g=f[u],v=f[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,f[u]=v)}f.length=u+1;for(let p=0,g=f.length;p<g;p++){const v=f[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class ee extends Re{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,p=[],g=[],v=[],m=[];for(let d=0;d<h;d++){const M=d*u-a;for(let y=0;y<c;y++){const _=y*f-r;g.push(_,-M,0),v.push(0,0,1),m.push(y/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let M=0;M<o;M++){const y=M+c*d,_=M+c*(d+1),U=M+1+c*(d+1),C=M+1+c*d;p.push(y,_,C),p.push(_,U,C)}this.setIndex(p),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(v,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ee(t.width,t.height,t.widthSegments,t.heightSegments)}}var um=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dm=`#ifdef USE_ALPHAHASH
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
#endif`,pm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xm=`#ifdef USE_AOMAP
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
#endif`,_m=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ym=`#ifdef USE_BATCHING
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
#endif`,Mm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Em=`#ifdef USE_IRIDESCENCE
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
#endif`,Tm=`#ifdef USE_BUMPMAP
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
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Im=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Um=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Dm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Om=`#define PI 3.141592653589793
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
} // validated`,Nm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fm=`vec3 transformedNormal = objectNormal;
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
#endif`,Bm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,km=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hm=`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,Xm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_ENVMAP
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
#endif`,jm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Km=`#ifdef USE_FOG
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
		return vec3( texture2D( gradientMap, coord ).r );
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
#endif`,s0=`#ifdef USE_ENVMAP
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
#endif`,h0=`struct PhysicalMaterial {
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
}`,f0=`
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
#endif`,u0=`#if defined( RE_IndirectDiffuse )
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
#endif`,d0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,x0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M0=`#if defined( USE_POINTS_UV )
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
#endif`,b0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,T0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A0=`#ifdef USE_MORPHTARGETS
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
#endif`,R0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,P0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,I0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,D0=`#ifdef USE_NORMALMAP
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
#endif`,O0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B0=`#ifdef USE_IRIDESCENCEMAP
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
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,k0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
gl_Position = projectionMatrix * mvPosition;`,H0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W0=`#ifdef DITHERING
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
#endif`,q0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Z0=`float getShadowMask() {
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
}`,J0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K0=`#ifdef USE_SKINNING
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
#endif`,Q0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tg=`#ifdef USE_SKINNING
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
#endif`,eg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ng=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ig=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rg=`#ifdef USE_TRANSMISSION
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
#endif`,ag=`#ifdef USE_TRANSMISSION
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const fg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ug=`uniform sampler2D t2D;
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
}`,dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gg=`uniform samplerCube tCube;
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
}`,xg=`#if DEPTH_PACKING == 3200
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
}`,_g=`#define DISTANCE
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
}`,yg=`#define DISTANCE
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
}`,Mg=`varying vec3 vWorldDirection;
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
}`,bg=`uniform float scale;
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
}`,wg=`uniform vec3 diffuse;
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
}`,Eg=`#include <common>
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Ag=`#define LAMBERT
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
}`,Rg=`#define MATCAP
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
}`,Pg=`#define MATCAP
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
}`,Ig=`#define NORMAL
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
}`,Lg=`#define NORMAL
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
}`,Ug=`#define PHONG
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
}`,Dg=`#define PHONG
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
}`,Og=`#define STANDARD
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
}`,Ng=`#define STANDARD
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
}`,Fg=`#define TOON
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
}`,Bg=`#define TOON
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
}`,kg=`uniform vec3 diffuse;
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
}`,Hg=`uniform float rotation;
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
}`,Wg=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:um,alphahash_pars_fragment:dm,alphamap_fragment:pm,alphamap_pars_fragment:mm,alphatest_fragment:gm,alphatest_pars_fragment:vm,aomap_fragment:xm,aomap_pars_fragment:_m,batching_pars_vertex:ym,batching_vertex:Mm,begin_vertex:Sm,beginnormal_vertex:bm,bsdfs:wm,iridescence_fragment:Em,bumpmap_pars_fragment:Tm,clipping_planes_fragment:Am,clipping_planes_pars_fragment:Cm,clipping_planes_pars_vertex:Rm,clipping_planes_vertex:Pm,color_fragment:Im,color_pars_fragment:Lm,color_pars_vertex:Um,color_vertex:Dm,common:Om,cube_uv_reflection_fragment:Nm,defaultnormal_vertex:Fm,displacementmap_pars_vertex:Bm,displacementmap_vertex:zm,emissivemap_fragment:km,emissivemap_pars_fragment:Gm,colorspace_fragment:Vm,colorspace_pars_fragment:Hm,envmap_fragment:Wm,envmap_common_pars_fragment:Xm,envmap_pars_fragment:qm,envmap_pars_vertex:Ym,envmap_physical_pars_fragment:s0,envmap_vertex:$m,fog_vertex:jm,fog_pars_vertex:Zm,fog_fragment:Jm,fog_pars_fragment:Km,gradientmap_pars_fragment:Qm,lightmap_pars_fragment:t0,lights_lambert_fragment:e0,lights_lambert_pars_fragment:n0,lights_pars_begin:i0,lights_toon_fragment:r0,lights_toon_pars_fragment:a0,lights_phong_fragment:o0,lights_phong_pars_fragment:l0,lights_physical_fragment:c0,lights_physical_pars_fragment:h0,lights_fragment_begin:f0,lights_fragment_maps:u0,lights_fragment_end:d0,logdepthbuf_fragment:p0,logdepthbuf_pars_fragment:m0,logdepthbuf_pars_vertex:g0,logdepthbuf_vertex:v0,map_fragment:x0,map_pars_fragment:_0,map_particle_fragment:y0,map_particle_pars_fragment:M0,metalnessmap_fragment:S0,metalnessmap_pars_fragment:b0,morphinstance_vertex:w0,morphcolor_vertex:E0,morphnormal_vertex:T0,morphtarget_pars_vertex:A0,morphtarget_vertex:C0,normal_fragment_begin:R0,normal_fragment_maps:P0,normal_pars_fragment:I0,normal_pars_vertex:L0,normal_vertex:U0,normalmap_pars_fragment:D0,clearcoat_normal_fragment_begin:O0,clearcoat_normal_fragment_maps:N0,clearcoat_pars_fragment:F0,iridescence_pars_fragment:B0,opaque_fragment:z0,packing:k0,premultiplied_alpha_fragment:G0,project_vertex:V0,dithering_fragment:H0,dithering_pars_fragment:W0,roughnessmap_fragment:X0,roughnessmap_pars_fragment:q0,shadowmap_pars_fragment:Y0,shadowmap_pars_vertex:$0,shadowmap_vertex:j0,shadowmask_pars_fragment:Z0,skinbase_vertex:J0,skinning_pars_vertex:K0,skinning_vertex:Q0,skinnormal_vertex:tg,specularmap_fragment:eg,specularmap_pars_fragment:ng,tonemapping_fragment:ig,tonemapping_pars_fragment:sg,transmission_fragment:rg,transmission_pars_fragment:ag,uv_pars_fragment:og,uv_pars_vertex:lg,uv_vertex:cg,worldpos_vertex:hg,background_vert:fg,background_frag:ug,backgroundCube_vert:dg,backgroundCube_frag:pg,cube_vert:mg,cube_frag:gg,depth_vert:vg,depth_frag:xg,distanceRGBA_vert:_g,distanceRGBA_frag:yg,equirect_vert:Mg,equirect_frag:Sg,linedashed_vert:bg,linedashed_frag:wg,meshbasic_vert:Eg,meshbasic_frag:Tg,meshlambert_vert:Ag,meshlambert_frag:Cg,meshmatcap_vert:Rg,meshmatcap_frag:Pg,meshnormal_vert:Ig,meshnormal_frag:Lg,meshphong_vert:Ug,meshphong_frag:Dg,meshphysical_vert:Og,meshphysical_frag:Ng,meshtoon_vert:Fg,meshtoon_frag:Bg,points_vert:zg,points_frag:kg,shadow_vert:Gg,shadow_frag:Vg,sprite_vert:Hg,sprite_frag:Wg},wt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},Zn={basic:{uniforms:dn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:dn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new It(0)}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:dn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:dn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:dn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new It(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:dn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:dn([wt.points,wt.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:dn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:dn([wt.common,wt.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:dn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:dn([wt.sprite,wt.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distanceRGBA:{uniforms:dn([wt.common,wt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distanceRGBA_vert,fragmentShader:ae.distanceRGBA_frag},shadow:{uniforms:dn([wt.lights,wt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};Zn.physical={uniforms:dn([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};const Ca={r:0,b:0,g:0},Qi=new gn,Xg=new le;function qg(i,t,e,n,s,r,a){const o=new It(0);let l=r===!0?0:1,c,h,f=null,u=0,p=null;function g(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?e:t).get(y)),y}function v(M){let y=!1;const _=g(M);_===null?d(o,l):_&&_.isColor&&(d(_,1),y=!0);const U=i.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,a):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,y){const _=g(y);_&&(_.isCubeTexture||_.mapping===Mo)?(h===void 0&&(h=new et(new ze(1,1,1),new We({name:"BackgroundCubeMaterial",uniforms:ir(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Qi.copy(y.backgroundRotation),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Xg.makeRotationFromEuler(Qi)),h.material.toneMapped=de.getTransfer(_.colorSpace)!==Ee,(f!==_||u!==_.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=_,u=_.version,p=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new et(new ee(2,2),new We({name:"BackgroundMaterial",uniforms:ir(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=de.getTransfer(_.colorSpace)!==Ee,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||u!==_.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,f=_,u=_.version,p=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function d(M,y){M.getRGB(Ca,Iu(i)),n.buffers.color.setClear(Ca.r,Ca.g,Ca.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(M,y=1){o.set(M),l=y,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,d(o,l)},render:v,addToRenderList:m}}function Yg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(w,D,H,W,j){let st=!1;const J=f(W,H,D);r!==J&&(r=J,c(r.object)),st=p(w,W,H,j),st&&g(w,W,H,j),j!==null&&t.update(j,i.ELEMENT_ARRAY_BUFFER),(st||a)&&(a=!1,_(w,D,H,W),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function f(w,D,H){const W=H.wireframe===!0;let j=n[w.id];j===void 0&&(j={},n[w.id]=j);let st=j[D.id];st===void 0&&(st={},j[D.id]=st);let J=st[W];return J===void 0&&(J=u(l()),st[W]=J),J}function u(w){const D=[],H=[],W=[];for(let j=0;j<e;j++)D[j]=0,H[j]=0,W[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:H,attributeDivisors:W,object:w,attributes:{},index:null}}function p(w,D,H,W){const j=r.attributes,st=D.attributes;let J=0;const ft=H.getAttributes();for(const K in ft)if(ft[K].location>=0){const Ct=j[K];let Lt=st[K];if(Lt===void 0&&(K==="instanceMatrix"&&w.instanceMatrix&&(Lt=w.instanceMatrix),K==="instanceColor"&&w.instanceColor&&(Lt=w.instanceColor)),Ct===void 0||Ct.attribute!==Lt||Lt&&Ct.data!==Lt.data)return!0;J++}return r.attributesNum!==J||r.index!==W}function g(w,D,H,W){const j={},st=D.attributes;let J=0;const ft=H.getAttributes();for(const K in ft)if(ft[K].location>=0){let Ct=st[K];Ct===void 0&&(K==="instanceMatrix"&&w.instanceMatrix&&(Ct=w.instanceMatrix),K==="instanceColor"&&w.instanceColor&&(Ct=w.instanceColor));const Lt={};Lt.attribute=Ct,Ct&&Ct.data&&(Lt.data=Ct.data),j[K]=Lt,J++}r.attributes=j,r.attributesNum=J,r.index=W}function v(){const w=r.newAttributes;for(let D=0,H=w.length;D<H;D++)w[D]=0}function m(w){d(w,0)}function d(w,D){const H=r.newAttributes,W=r.enabledAttributes,j=r.attributeDivisors;H[w]=1,W[w]===0&&(i.enableVertexAttribArray(w),W[w]=1),j[w]!==D&&(i.vertexAttribDivisor(w,D),j[w]=D)}function M(){const w=r.newAttributes,D=r.enabledAttributes;for(let H=0,W=D.length;H<W;H++)D[H]!==w[H]&&(i.disableVertexAttribArray(H),D[H]=0)}function y(w,D,H,W,j,st,J){J===!0?i.vertexAttribIPointer(w,D,H,j,st):i.vertexAttribPointer(w,D,H,W,j,st)}function _(w,D,H,W){v();const j=W.attributes,st=H.getAttributes(),J=D.defaultAttributeValues;for(const ft in st){const K=st[ft];if(K.location>=0){let St=j[ft];if(St===void 0&&(ft==="instanceMatrix"&&w.instanceMatrix&&(St=w.instanceMatrix),ft==="instanceColor"&&w.instanceColor&&(St=w.instanceColor)),St!==void 0){const Ct=St.normalized,Lt=St.itemSize,Zt=t.get(St);if(Zt===void 0)continue;const fe=Zt.buffer,nt=Zt.type,dt=Zt.bytesPerElement,Nt=nt===i.INT||nt===i.UNSIGNED_INT||St.gpuType===Bc;if(St.isInterleavedBufferAttribute){const gt=St.data,qt=gt.stride,Jt=St.offset;if(gt.isInstancedInterleavedBuffer){for(let jt=0;jt<K.locationSize;jt++)d(K.location+jt,gt.meshPerAttribute);w.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let jt=0;jt<K.locationSize;jt++)m(K.location+jt);i.bindBuffer(i.ARRAY_BUFFER,fe);for(let jt=0;jt<K.locationSize;jt++)y(K.location+jt,Lt/K.locationSize,nt,Ct,qt*dt,(Jt+Lt/K.locationSize*jt)*dt,Nt)}else{if(St.isInstancedBufferAttribute){for(let gt=0;gt<K.locationSize;gt++)d(K.location+gt,St.meshPerAttribute);w.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let gt=0;gt<K.locationSize;gt++)m(K.location+gt);i.bindBuffer(i.ARRAY_BUFFER,fe);for(let gt=0;gt<K.locationSize;gt++)y(K.location+gt,Lt/K.locationSize,nt,Ct,Lt*dt,Lt/K.locationSize*gt*dt,Nt)}}else if(J!==void 0){const Ct=J[ft];if(Ct!==void 0)switch(Ct.length){case 2:i.vertexAttrib2fv(K.location,Ct);break;case 3:i.vertexAttrib3fv(K.location,Ct);break;case 4:i.vertexAttrib4fv(K.location,Ct);break;default:i.vertexAttrib1fv(K.location,Ct)}}}}M()}function U(){O();for(const w in n){const D=n[w];for(const H in D){const W=D[H];for(const j in W)h(W[j].object),delete W[j];delete D[H]}delete n[w]}}function C(w){if(n[w.id]===void 0)return;const D=n[w.id];for(const H in D){const W=D[H];for(const j in W)h(W[j].object),delete W[j];delete D[H]}delete n[w.id]}function I(w){for(const D in n){const H=n[D];if(H[w.id]===void 0)continue;const W=H[w.id];for(const j in W)h(W[j].object),delete W[j];delete H[w.id]}}function O(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:T,dispose:U,releaseStatesOfGeometry:C,releaseStatesOfProgram:I,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function $g(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let p=0;for(let g=0;g<f;g++)p+=h[g];e.update(p,n,1)}function l(c,h,f,u){if(f===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let g=0;for(let v=0;v<f;v++)g+=h[v]*u[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function jg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==Wn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){const O=I===Qr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Ci&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Kn&&!O)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:U,maxSamples:C}}function Zg(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new _i,o=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){const g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const M=r?0:n,y=M*4;let _=d.clippingState||null;l.value=_,_=h(g,u,y,p);for(let U=0;U!==y;++U)_[U]=e[U];d.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,g){const v=f!==null?f.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const d=p+v*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,_=p;y!==v;++y,_+=4)a.copy(f[y]).applyMatrix4(M,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Jg(i){let t=new WeakMap;function e(a,o){return o===kl?a.mapping=Qs:o===Gl&&(a.mapping=tr),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===kl||o===Gl)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new lm(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Ou extends Lu{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Hs=4,tf=[.125,.215,.35,.446,.526,.582],ss=20,ll=new Ou,ef=new It;let cl=null,hl=0,fl=0,ul=!1;const es=(1+Math.sqrt(5))/2,Ds=1/es,nf=[new R(-es,Ds,0),new R(es,Ds,0),new R(-Ds,0,es),new R(Ds,0,es),new R(0,es,-Ds),new R(0,es,Ds),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)];class sf{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){cl=this._renderer.getRenderTarget(),hl=this._renderer.getActiveCubeFace(),fl=this._renderer.getActiveMipmapLevel(),ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=of(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=af(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(cl,hl,fl),this._renderer.xr.enabled=ul,t.scissorTest=!1,Ra(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qs||t.mapping===tr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),cl=this._renderer.getRenderTarget(),hl=this._renderer.getActiveCubeFace(),fl=this._renderer.getActiveMipmapLevel(),ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Jn,minFilter:Jn,generateMipmaps:!1,type:Qr,format:Wn,colorSpace:hr,depthBuffer:!1},s=rf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rf(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kg(r)),this._blurMaterial=Qg(r,t,e)}return s}_compileMaterial(t){const e=new et(this._lodPlanes[0],t);this._renderer.compile(e,ll)}_sceneToCubeUV(t,e,n,s){const o=new Cn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(ef),h.toneMapping=Vi,h.autoClear=!1;const p=new Wt({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),g=new et(new ze,p);let v=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,v=!0):(p.color.copy(ef),v=!0);for(let d=0;d<6;d++){const M=d%3;M===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):M===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));const y=this._cubeSize;Ra(s,M*y,d>2?y:0,y,y),h.setRenderTarget(s),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Qs||t.mapping===tr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=of()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=af());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new et(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Ra(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,ll)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=nf[(s-r-1)%nf.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new et(this._lodPlanes[s],c),u=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ss-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):ss;m>ss&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ss}`);const d=[];let M=0;for(let I=0;I<ss;++I){const O=I/v,T=Math.exp(-O*O/2);d.push(T),I===0?M+=T:I<m&&(M+=2*T)}for(let I=0;I<d.length;I++)d[I]=d[I]/M;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=d,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:y}=this;u.dTheta.value=g,u.mipInt.value=y-n;const _=this._sizeLods[s],U=3*_*(s>y-Hs?s-y+Hs:0),C=4*(this._cubeSize-_);Ra(e,U,C,3*_,2*_),l.setRenderTarget(e),l.render(f,ll)}}function Kg(i){const t=[],e=[],n=[];let s=i;const r=i-Hs+1+tf.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Hs?l=tf[a-i+Hs-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,g=6,v=3,m=2,d=1,M=new Float32Array(v*g*p),y=new Float32Array(m*g*p),_=new Float32Array(d*g*p);for(let C=0;C<p;C++){const I=C%3*2/3-1,O=C>2?0:-1,T=[I,O,0,I+2/3,O,0,I+2/3,O+1,0,I,O,0,I+2/3,O+1,0,I,O+1,0];M.set(T,v*g*C),y.set(u,m*g*C);const w=[C,C,C,C,C,C];_.set(w,d*g*C)}const U=new Re;U.setAttribute("position",new Ve(M,v)),U.setAttribute("uv",new Ve(y,m)),U.setAttribute("faceIndex",new Ve(_,d)),t.push(U),s>Hs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function rf(i,t,e){const n=new fs(i,t,e);return n.texture.mapping=Mo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ra(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Qg(i,t,e){const n=new Float32Array(ss),s=new R(0,1,0);return new We({name:"SphericalGaussianBlur",defines:{n:ss,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:$c(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function af(){return new We({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$c(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function of(){return new We({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$c(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function $c(){return`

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
	`}function tv(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===kl||l===Gl,h=l===Qs||l===tr;if(c||h){let f=t.get(o);const u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new sf(i)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new sf(i)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function ev(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Pr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function nv(i,t,e,n){const s={},r=new WeakMap;function a(f){const u=f.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const v=u.morphAttributes[g];for(let m=0,d=v.length;m<d;m++)t.remove(v[m])}u.removeEventListener("dispose",a),delete s[u.id];const p=r.get(u);p&&(t.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(f){const u=f.attributes;for(const g in u)t.update(u[g],i.ARRAY_BUFFER);const p=f.morphAttributes;for(const g in p){const v=p[g];for(let m=0,d=v.length;m<d;m++)t.update(v[m],i.ARRAY_BUFFER)}}function c(f){const u=[],p=f.index,g=f.attributes.position;let v=0;if(p!==null){const M=p.array;v=p.version;for(let y=0,_=M.length;y<_;y+=3){const U=M[y+0],C=M[y+1],I=M[y+2];u.push(U,C,C,I,I,U)}}else if(g!==void 0){const M=g.array;v=g.version;for(let y=0,_=M.length/3-1;y<_;y+=3){const U=y+0,C=y+1,I=y+2;u.push(U,C,C,I,I,U)}}else return;const m=new(Eu(u)?Pu:Ru)(u,1);m.version=v;const d=r.get(f);d&&t.remove(d),r.set(f,m)}function h(f){const u=r.get(f);if(u){const p=f.index;p!==null&&u.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function iv(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,p){i.drawElements(n,p,r,u*a),e.update(p,n,1)}function c(u,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,u*a,g),e.update(p,n,g))}function h(u,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,n,1)}function f(u,p,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<u.length;d++)c(u[d]/a,p[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,v,0,g);let d=0;for(let M=0;M<g;M++)d+=p[M]*v[M];e.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function sv(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function rv(i,t,e){const n=new WeakMap,s=new Te;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==f){let T=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();const p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let y=0;p===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let _=o.attributes.position.count*y,U=1;_>t.maxTextureSize&&(U=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const C=new Float32Array(_*U*4*f),I=new Au(C,_,U,f);I.type=Kn,I.needsUpdate=!0;const O=y*4;for(let w=0;w<f;w++){const D=m[w],H=d[w],W=M[w],j=_*U*4*w;for(let st=0;st<D.count;st++){const J=st*O;p===!0&&(s.fromBufferAttribute(D,st),C[j+J+0]=s.x,C[j+J+1]=s.y,C[j+J+2]=s.z,C[j+J+3]=0),g===!0&&(s.fromBufferAttribute(H,st),C[j+J+4]=s.x,C[j+J+5]=s.y,C[j+J+6]=s.z,C[j+J+7]=0),v===!0&&(s.fromBufferAttribute(W,st),C[j+J+8]=s.x,C[j+J+9]=s.y,C[j+J+10]=s.z,C[j+J+11]=W.itemSize===4?s.w:1)}}u={count:f,texture:I,size:new ht(_,U)},n.set(o,u),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];const g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function av(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class Nu extends nn{constructor(t,e,n,s,r,a,o,l,c,h=qs){if(h!==qs&&h!==nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===qs&&(n=hs),n===void 0&&h===nr&&(n=er),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:In,this.minFilter=l!==void 0?l:In,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Fu=new nn,lf=new Nu(1,1),Bu=new Au,zu=new qp,ku=new Uu,cf=[],hf=[],ff=new Float32Array(16),uf=new Float32Array(9),df=new Float32Array(4);function ur(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=cf[s];if(r===void 0&&(r=new Float32Array(s),cf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function $e(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function wo(i,t){let e=hf[t];e===void 0&&(e=new Int32Array(t),hf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ov(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function lv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2fv(this.addr,t),je(e,t)}}function cv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;i.uniform3fv(this.addr,t),je(e,t)}}function hv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4fv(this.addr,t),je(e,t)}}function fv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if($e(e,n))return;df.set(n),i.uniformMatrix2fv(this.addr,!1,df),je(e,n)}}function uv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if($e(e,n))return;uf.set(n),i.uniformMatrix3fv(this.addr,!1,uf),je(e,n)}}function dv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if($e(e,n))return;ff.set(n),i.uniformMatrix4fv(this.addr,!1,ff),je(e,n)}}function pv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function mv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2iv(this.addr,t),je(e,t)}}function gv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3iv(this.addr,t),je(e,t)}}function vv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4iv(this.addr,t),je(e,t)}}function xv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function _v(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2uiv(this.addr,t),je(e,t)}}function yv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3uiv(this.addr,t),je(e,t)}}function Mv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4uiv(this.addr,t),je(e,t)}}function Sv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(lf.compareFunction=wu,r=lf):r=Fu,e.setTexture2D(t||r,s)}function bv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||zu,s)}function wv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ku,s)}function Ev(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Bu,s)}function Tv(i){switch(i){case 5126:return ov;case 35664:return lv;case 35665:return cv;case 35666:return hv;case 35674:return fv;case 35675:return uv;case 35676:return dv;case 5124:case 35670:return pv;case 35667:case 35671:return mv;case 35668:case 35672:return gv;case 35669:case 35673:return vv;case 5125:return xv;case 36294:return _v;case 36295:return yv;case 36296:return Mv;case 35678:case 36198:case 36298:case 36306:case 35682:return Sv;case 35679:case 36299:case 36307:return bv;case 35680:case 36300:case 36308:case 36293:return wv;case 36289:case 36303:case 36311:case 36292:return Ev}}function Av(i,t){i.uniform1fv(this.addr,t)}function Cv(i,t){const e=ur(t,this.size,2);i.uniform2fv(this.addr,e)}function Rv(i,t){const e=ur(t,this.size,3);i.uniform3fv(this.addr,e)}function Pv(i,t){const e=ur(t,this.size,4);i.uniform4fv(this.addr,e)}function Iv(i,t){const e=ur(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Lv(i,t){const e=ur(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Uv(i,t){const e=ur(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Dv(i,t){i.uniform1iv(this.addr,t)}function Ov(i,t){i.uniform2iv(this.addr,t)}function Nv(i,t){i.uniform3iv(this.addr,t)}function Fv(i,t){i.uniform4iv(this.addr,t)}function Bv(i,t){i.uniform1uiv(this.addr,t)}function zv(i,t){i.uniform2uiv(this.addr,t)}function kv(i,t){i.uniform3uiv(this.addr,t)}function Gv(i,t){i.uniform4uiv(this.addr,t)}function Vv(i,t,e){const n=this.cache,s=t.length,r=wo(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Fu,r[a])}function Hv(i,t,e){const n=this.cache,s=t.length,r=wo(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||zu,r[a])}function Wv(i,t,e){const n=this.cache,s=t.length,r=wo(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||ku,r[a])}function Xv(i,t,e){const n=this.cache,s=t.length,r=wo(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Bu,r[a])}function qv(i){switch(i){case 5126:return Av;case 35664:return Cv;case 35665:return Rv;case 35666:return Pv;case 35674:return Iv;case 35675:return Lv;case 35676:return Uv;case 5124:case 35670:return Dv;case 35667:case 35671:return Ov;case 35668:case 35672:return Nv;case 35669:case 35673:return Fv;case 5125:return Bv;case 36294:return zv;case 36295:return kv;case 36296:return Gv;case 35678:case 36198:case 36298:case 36306:case 35682:return Vv;case 35679:case 36299:case 36307:return Hv;case 35680:case 36300:case 36308:case 36293:return Wv;case 36289:case 36303:case 36311:case 36292:return Xv}}class Yv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Tv(e.type)}}class $v{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=qv(e.type)}}class jv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const dl=/(\w+)(\])?(\[|\.)?/g;function pf(i,t){i.seq.push(t),i.map[t.id]=t}function Zv(i,t,e){const n=i.name,s=n.length;for(dl.lastIndex=0;;){const r=dl.exec(n),a=dl.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){pf(e,c===void 0?new Yv(o,i,t):new $v(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new jv(o),pf(e,f)),e=f}}}class to{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Zv(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function mf(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Jv=37297;let Kv=0;function Qv(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const gf=new se;function tx(i){de._getMatrix(gf,de.workingColorSpace,i);const t=`mat3( ${gf.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case So:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function vf(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Qv(i.getShaderSource(t),a)}else return s}function ex(i,t){const e=tx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function nx(i,t){let e;switch(t){case sp:e="Linear";break;case rp:e="Reinhard";break;case ap:e="Cineon";break;case op:e="ACESFilmic";break;case cp:e="AgX";break;case hp:e="Neutral";break;case lp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Pa=new R;function ix(){de.getLuminanceCoefficients(Pa);const i=Pa.x.toFixed(4),t=Pa.y.toFixed(4),e=Pa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ir).join(`
`)}function rx(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ax(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ir(i){return i!==""}function xf(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function _f(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ox=/^[ \t]*#include +<([\w\d./]+)>/gm;function gc(i){return i.replace(ox,cx)}const lx=new Map;function cx(i,t){let e=ae[t];if(e===void 0){const n=lx.get(t);if(n!==void 0)e=ae[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return gc(e)}const hx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yf(i){return i.replace(hx,fx)}function fx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function ux(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===fu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Fd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===di&&(t="SHADOWMAP_TYPE_VSM"),t}function dx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Qs:case tr:t="ENVMAP_TYPE_CUBE";break;case Mo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function px(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case tr:t="ENVMAP_MODE_REFRACTION";break}return t}function mx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case uu:t="ENVMAP_BLENDING_MULTIPLY";break;case np:t="ENVMAP_BLENDING_MIX";break;case ip:t="ENVMAP_BLENDING_ADD";break}return t}function gx(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function vx(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=ux(e),c=dx(e),h=px(e),f=mx(e),u=gx(e),p=sx(e),g=rx(r),v=s.createProgram();let m,d,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ir).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ir).join(`
`),d.length>0&&(d+=`
`)):(m=[Mf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ir).join(`
`),d=[Mf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vi?"#define TONE_MAPPING":"",e.toneMapping!==Vi?ae.tonemapping_pars_fragment:"",e.toneMapping!==Vi?nx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,ex("linearToOutputTexel",e.outputColorSpace),ix(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ir).join(`
`)),a=gc(a),a=xf(a,e),a=_f(a,e),o=gc(o),o=xf(o,e),o=_f(o,e),a=yf(a),o=yf(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===Lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const y=M+m+a,_=M+d+o,U=mf(s,s.VERTEX_SHADER,y),C=mf(s,s.FRAGMENT_SHADER,_);s.attachShader(v,U),s.attachShader(v,C),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function I(D){if(i.debug.checkShaderErrors){const H=s.getProgramInfoLog(v).trim(),W=s.getShaderInfoLog(U).trim(),j=s.getShaderInfoLog(C).trim();let st=!0,J=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(st=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,U,C);else{const ft=vf(s,U,"vertex"),K=vf(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+H+`
`+ft+`
`+K)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(W===""||j==="")&&(J=!1);J&&(D.diagnostics={runnable:st,programLog:H,vertexShader:{log:W,prefix:m},fragmentShader:{log:j,prefix:d}})}s.deleteShader(U),s.deleteShader(C),O=new to(s,v),T=ax(s,v)}let O;this.getUniforms=function(){return O===void 0&&I(this),O};let T;this.getAttributes=function(){return T===void 0&&I(this),T};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(v,Jv)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Kv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=U,this.fragmentShader=C,this}let xx=0;class _x{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new yx(t),e.set(t,n)),n}}class yx{constructor(t){this.id=xx++,this.code=t,this.usedTimes=0}}function Mx(i,t,e,n,s,r,a){const o=new qc,l=new _x,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(T){return c.add(T),T===0?"uv":`uv${T}`}function m(T,w,D,H,W){const j=H.fog,st=W.geometry,J=T.isMeshStandardMaterial?H.environment:null,ft=(T.isMeshStandardMaterial?e:t).get(T.envMap||J),K=ft&&ft.mapping===Mo?ft.image.height:null,St=g[T.type];T.precision!==null&&(p=s.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));const Ct=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Lt=Ct!==void 0?Ct.length:0;let Zt=0;st.morphAttributes.position!==void 0&&(Zt=1),st.morphAttributes.normal!==void 0&&(Zt=2),st.morphAttributes.color!==void 0&&(Zt=3);let fe,nt,dt,Nt;if(St){const Se=Zn[St];fe=Se.vertexShader,nt=Se.fragmentShader}else fe=T.vertexShader,nt=T.fragmentShader,l.update(T),dt=l.getVertexShaderID(T),Nt=l.getFragmentShaderID(T);const gt=i.getRenderTarget(),qt=i.state.buffers.depth.getReversed(),Jt=W.isInstancedMesh===!0,jt=W.isBatchedMesh===!0,ce=!!T.map,ot=!!T.matcap,ut=!!ft,L=!!T.aoMap,Ft=!!T.lightMap,ct=!!T.bumpMap,Ut=!!T.normalMap,yt=!!T.displacementMap,$t=!!T.emissiveMap,Rt=!!T.metalnessMap,A=!!T.roughnessMap,b=T.anisotropy>0,G=T.clearcoat>0,Q=T.dispersion>0,rt=T.iridescence>0,tt=T.sheen>0,Dt=T.transmission>0,Et=b&&!!T.anisotropyMap,P=G&&!!T.clearcoatMap,V=G&&!!T.clearcoatNormalMap,N=G&&!!T.clearcoatRoughnessMap,k=rt&&!!T.iridescenceMap,at=rt&&!!T.iridescenceThicknessMap,vt=tt&&!!T.sheenColorMap,lt=tt&&!!T.sheenRoughnessMap,Ot=!!T.specularMap,Gt=!!T.specularColorMap,Kt=!!T.specularIntensityMap,F=Dt&&!!T.transmissionMap,bt=Dt&&!!T.thicknessMap,$=!!T.gradientMap,it=!!T.alphaMap,Tt=T.alphaTest>0,At=!!T.alphaHash,Qt=!!T.extensions;let Ae=Vi;T.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(Ae=i.toneMapping);const sn={shaderID:St,shaderType:T.type,shaderName:T.name,vertexShader:fe,fragmentShader:nt,defines:T.defines,customVertexShaderID:dt,customFragmentShaderID:Nt,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:jt,batchingColor:jt&&W._colorsTexture!==null,instancing:Jt,instancingColor:Jt&&W.instanceColor!==null,instancingMorph:Jt&&W.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:gt===null?i.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:hr,alphaToCoverage:!!T.alphaToCoverage,map:ce,matcap:ot,envMap:ut,envMapMode:ut&&ft.mapping,envMapCubeUVHeight:K,aoMap:L,lightMap:Ft,bumpMap:ct,normalMap:Ut,displacementMap:u&&yt,emissiveMap:$t,normalMapObjectSpace:Ut&&T.normalMapType===pp,normalMapTangentSpace:Ut&&T.normalMapType===bu,metalnessMap:Rt,roughnessMap:A,anisotropy:b,anisotropyMap:Et,clearcoat:G,clearcoatMap:P,clearcoatNormalMap:V,clearcoatRoughnessMap:N,dispersion:Q,iridescence:rt,iridescenceMap:k,iridescenceThicknessMap:at,sheen:tt,sheenColorMap:vt,sheenRoughnessMap:lt,specularMap:Ot,specularColorMap:Gt,specularIntensityMap:Kt,transmission:Dt,transmissionMap:F,thicknessMap:bt,gradientMap:$,opaque:T.transparent===!1&&T.blending===qn&&T.alphaToCoverage===!1,alphaMap:it,alphaTest:Tt,alphaHash:At,combine:T.combine,mapUv:ce&&v(T.map.channel),aoMapUv:L&&v(T.aoMap.channel),lightMapUv:Ft&&v(T.lightMap.channel),bumpMapUv:ct&&v(T.bumpMap.channel),normalMapUv:Ut&&v(T.normalMap.channel),displacementMapUv:yt&&v(T.displacementMap.channel),emissiveMapUv:$t&&v(T.emissiveMap.channel),metalnessMapUv:Rt&&v(T.metalnessMap.channel),roughnessMapUv:A&&v(T.roughnessMap.channel),anisotropyMapUv:Et&&v(T.anisotropyMap.channel),clearcoatMapUv:P&&v(T.clearcoatMap.channel),clearcoatNormalMapUv:V&&v(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&v(T.clearcoatRoughnessMap.channel),iridescenceMapUv:k&&v(T.iridescenceMap.channel),iridescenceThicknessMapUv:at&&v(T.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&v(T.sheenColorMap.channel),sheenRoughnessMapUv:lt&&v(T.sheenRoughnessMap.channel),specularMapUv:Ot&&v(T.specularMap.channel),specularColorMapUv:Gt&&v(T.specularColorMap.channel),specularIntensityMapUv:Kt&&v(T.specularIntensityMap.channel),transmissionMapUv:F&&v(T.transmissionMap.channel),thicknessMapUv:bt&&v(T.thicknessMap.channel),alphaMapUv:it&&v(T.alphaMap.channel),vertexTangents:!!st.attributes.tangent&&(Ut||b),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!st.attributes.uv&&(ce||it),fog:!!j,useFog:T.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:qt,skinning:W.isSkinnedMesh===!0,morphTargets:st.morphAttributes.position!==void 0,morphNormals:st.morphAttributes.normal!==void 0,morphColors:st.morphAttributes.color!==void 0,morphTargetsCount:Lt,morphTextureStride:Zt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ae,decodeVideoTexture:ce&&T.map.isVideoTexture===!0&&de.getTransfer(T.map.colorSpace)===Ee,decodeVideoTextureEmissive:$t&&T.emissiveMap.isVideoTexture===!0&&de.getTransfer(T.emissiveMap.colorSpace)===Ee,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===we,flipSided:T.side===vn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Qt&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&T.extensions.multiDraw===!0||jt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return sn.vertexUv1s=c.has(1),sn.vertexUv2s=c.has(2),sn.vertexUv3s=c.has(3),c.clear(),sn}function d(T){const w=[];if(T.shaderID?w.push(T.shaderID):(w.push(T.customVertexShaderID),w.push(T.customFragmentShaderID)),T.defines!==void 0)for(const D in T.defines)w.push(D),w.push(T.defines[D]);return T.isRawShaderMaterial===!1&&(M(w,T),y(w,T),w.push(i.outputColorSpace)),w.push(T.customProgramCacheKey),w.join()}function M(T,w){T.push(w.precision),T.push(w.outputColorSpace),T.push(w.envMapMode),T.push(w.envMapCubeUVHeight),T.push(w.mapUv),T.push(w.alphaMapUv),T.push(w.lightMapUv),T.push(w.aoMapUv),T.push(w.bumpMapUv),T.push(w.normalMapUv),T.push(w.displacementMapUv),T.push(w.emissiveMapUv),T.push(w.metalnessMapUv),T.push(w.roughnessMapUv),T.push(w.anisotropyMapUv),T.push(w.clearcoatMapUv),T.push(w.clearcoatNormalMapUv),T.push(w.clearcoatRoughnessMapUv),T.push(w.iridescenceMapUv),T.push(w.iridescenceThicknessMapUv),T.push(w.sheenColorMapUv),T.push(w.sheenRoughnessMapUv),T.push(w.specularMapUv),T.push(w.specularColorMapUv),T.push(w.specularIntensityMapUv),T.push(w.transmissionMapUv),T.push(w.thicknessMapUv),T.push(w.combine),T.push(w.fogExp2),T.push(w.sizeAttenuation),T.push(w.morphTargetsCount),T.push(w.morphAttributeCount),T.push(w.numDirLights),T.push(w.numPointLights),T.push(w.numSpotLights),T.push(w.numSpotLightMaps),T.push(w.numHemiLights),T.push(w.numRectAreaLights),T.push(w.numDirLightShadows),T.push(w.numPointLightShadows),T.push(w.numSpotLightShadows),T.push(w.numSpotLightShadowsWithMaps),T.push(w.numLightProbes),T.push(w.shadowMapType),T.push(w.toneMapping),T.push(w.numClippingPlanes),T.push(w.numClipIntersection),T.push(w.depthPacking)}function y(T,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),T.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reverseDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),T.push(o.mask)}function _(T){const w=g[T.type];let D;if(w){const H=Zn[w];D=sm.clone(H.uniforms)}else D=T.uniforms;return D}function U(T,w){let D;for(let H=0,W=h.length;H<W;H++){const j=h[H];if(j.cacheKey===w){D=j,++D.usedTimes;break}}return D===void 0&&(D=new vx(i,w,T,r),h.push(D)),D}function C(T){if(--T.usedTimes===0){const w=h.indexOf(T);h[w]=h[h.length-1],h.pop(),T.destroy()}}function I(T){l.remove(T)}function O(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:_,acquireProgram:U,releaseProgram:C,releaseShaderCache:I,programs:h,dispose:O}}function Sx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function bx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Sf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function bf(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,u,p,g,v,m){let d=i[t];return d===void 0?(d={id:f.id,object:f,geometry:u,material:p,groupOrder:g,renderOrder:f.renderOrder,z:v,group:m},i[t]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=p,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=v,d.group=m),t++,d}function o(f,u,p,g,v,m){const d=a(f,u,p,g,v,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function l(f,u,p,g,v,m){const d=a(f,u,p,g,v,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function c(f,u){e.length>1&&e.sort(f||bx),n.length>1&&n.sort(u||Sf),s.length>1&&s.sort(u||Sf)}function h(){for(let f=t,u=i.length;f<u;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function wx(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new bf,i.set(n,[a])):s>=r.length?(a=new bf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ex(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new It};break;case"SpotLight":e={position:new R,direction:new R,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new R,halfWidth:new R,halfHeight:new R};break}return i[t.id]=e,e}}}function Tx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Ax=0;function Cx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Rx(i){const t=new Ex,e=Tx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);const s=new R,r=new le,a=new le;function o(c){let h=0,f=0,u=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let p=0,g=0,v=0,m=0,d=0,M=0,y=0,_=0,U=0,C=0,I=0;c.sort(Cx);for(let T=0,w=c.length;T<w;T++){const D=c[T],H=D.color,W=D.intensity,j=D.distance,st=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=H.r*W,f+=H.g*W,u+=H.b*W;else if(D.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(D.sh.coefficients[J],W);I++}else if(D.isDirectionalLight){const J=t.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const ft=D.shadow,K=e.get(D);K.shadowIntensity=ft.intensity,K.shadowBias=ft.bias,K.shadowNormalBias=ft.normalBias,K.shadowRadius=ft.radius,K.shadowMapSize=ft.mapSize,n.directionalShadow[p]=K,n.directionalShadowMap[p]=st,n.directionalShadowMatrix[p]=D.shadow.matrix,M++}n.directional[p]=J,p++}else if(D.isSpotLight){const J=t.get(D);J.position.setFromMatrixPosition(D.matrixWorld),J.color.copy(H).multiplyScalar(W),J.distance=j,J.coneCos=Math.cos(D.angle),J.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),J.decay=D.decay,n.spot[v]=J;const ft=D.shadow;if(D.map&&(n.spotLightMap[U]=D.map,U++,ft.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[v]=ft.matrix,D.castShadow){const K=e.get(D);K.shadowIntensity=ft.intensity,K.shadowBias=ft.bias,K.shadowNormalBias=ft.normalBias,K.shadowRadius=ft.radius,K.shadowMapSize=ft.mapSize,n.spotShadow[v]=K,n.spotShadowMap[v]=st,_++}v++}else if(D.isRectAreaLight){const J=t.get(D);J.color.copy(H).multiplyScalar(W),J.halfWidth.set(D.width*.5,0,0),J.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=J,m++}else if(D.isPointLight){const J=t.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),J.distance=D.distance,J.decay=D.decay,D.castShadow){const ft=D.shadow,K=e.get(D);K.shadowIntensity=ft.intensity,K.shadowBias=ft.bias,K.shadowNormalBias=ft.normalBias,K.shadowRadius=ft.radius,K.shadowMapSize=ft.mapSize,K.shadowCameraNear=ft.camera.near,K.shadowCameraFar=ft.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=st,n.pointShadowMatrix[g]=D.shadow.matrix,y++}n.point[g]=J,g++}else if(D.isHemisphereLight){const J=t.get(D);J.skyColor.copy(D.color).multiplyScalar(W),J.groundColor.copy(D.groundColor).multiplyScalar(W),n.hemi[d]=J,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const O=n.hash;(O.directionalLength!==p||O.pointLength!==g||O.spotLength!==v||O.rectAreaLength!==m||O.hemiLength!==d||O.numDirectionalShadows!==M||O.numPointShadows!==y||O.numSpotShadows!==_||O.numSpotMaps!==U||O.numLightProbes!==I)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+U-C,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=I,O.directionalLength=p,O.pointLength=g,O.spotLength=v,O.rectAreaLength=m,O.hemiLength=d,O.numDirectionalShadows=M,O.numPointShadows=y,O.numSpotShadows=_,O.numSpotMaps=U,O.numLightProbes=I,n.version=Ax++)}function l(c,h){let f=0,u=0,p=0,g=0,v=0;const m=h.matrixWorldInverse;for(let d=0,M=c.length;d<M;d++){const y=c[d];if(y.isDirectionalLight){const _=n.directional[f];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(y.isSpotLight){const _=n.spot[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),p++}else if(y.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const _=n.point[u];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),u++}else if(y.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function wf(i){const t=new Rx(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Px(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new wf(i),t.set(s,[o])):r>=a.length?(o=new wf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class Ix extends Yi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=up,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Lx extends Yi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Ux=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dx=`uniform sampler2D shadow_pass;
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
}`;function Ox(i,t,e){let n=new Yc;const s=new ht,r=new ht,a=new Te,o=new Ix({depthPacking:dp}),l=new Lx,c={},h=e.maxTextureSize,f={[Wi]:vn,[vn]:Wi,[we]:we},u=new We({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:Ux,fragmentShader:Dx}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const g=new Re;g.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new et(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fu;let d=this.type;this.render=function(C,I,O){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const T=i.getRenderTarget(),w=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Gi),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const W=d!==di&&this.type===di,j=d===di&&this.type!==di;for(let st=0,J=C.length;st<J;st++){const ft=C[st],K=ft.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",ft,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);const St=K.getFrameExtents();if(s.multiply(St),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/St.x),s.x=r.x*St.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/St.y),s.y=r.y*St.y,K.mapSize.y=r.y)),K.map===null||W===!0||j===!0){const Lt=this.type!==di?{minFilter:In,magFilter:In}:{};K.map!==null&&K.map.dispose(),K.map=new fs(s.x,s.y,Lt),K.map.texture.name=ft.name+".shadowMap",K.camera.updateProjectionMatrix()}i.setRenderTarget(K.map),i.clear();const Ct=K.getViewportCount();for(let Lt=0;Lt<Ct;Lt++){const Zt=K.getViewport(Lt);a.set(r.x*Zt.x,r.y*Zt.y,r.x*Zt.z,r.y*Zt.w),H.viewport(a),K.updateMatrices(ft,Lt),n=K.getFrustum(),_(I,O,K.camera,ft,this.type)}K.isPointLightShadow!==!0&&this.type===di&&M(K,O),K.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(T,w,D)};function M(C,I){const O=t.update(v);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new fs(s.x,s.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(I,null,O,u,v,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(I,null,O,p,v,null)}function y(C,I,O,T){let w=null;const D=O.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(D!==void 0)w=D;else if(w=O.isPointLight===!0?l:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){const H=w.uuid,W=I.uuid;let j=c[H];j===void 0&&(j={},c[H]=j);let st=j[W];st===void 0&&(st=w.clone(),j[W]=st,I.addEventListener("dispose",U)),w=st}if(w.visible=I.visible,w.wireframe=I.wireframe,T===di?w.side=I.shadowSide!==null?I.shadowSide:I.side:w.side=I.shadowSide!==null?I.shadowSide:f[I.side],w.alphaMap=I.alphaMap,w.alphaTest=I.alphaTest,w.map=I.map,w.clipShadows=I.clipShadows,w.clippingPlanes=I.clippingPlanes,w.clipIntersection=I.clipIntersection,w.displacementMap=I.displacementMap,w.displacementScale=I.displacementScale,w.displacementBias=I.displacementBias,w.wireframeLinewidth=I.wireframeLinewidth,w.linewidth=I.linewidth,O.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const H=i.properties.get(w);H.light=O}return w}function _(C,I,O,T,w){if(C.visible===!1)return;if(C.layers.test(I.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&w===di)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,C.matrixWorld);const W=t.update(C),j=C.material;if(Array.isArray(j)){const st=W.groups;for(let J=0,ft=st.length;J<ft;J++){const K=st[J],St=j[K.materialIndex];if(St&&St.visible){const Ct=y(C,St,T,w);C.onBeforeShadow(i,C,I,O,W,Ct,K),i.renderBufferDirect(O,null,W,Ct,C,K),C.onAfterShadow(i,C,I,O,W,Ct,K)}}}else if(j.visible){const st=y(C,j,T,w);C.onBeforeShadow(i,C,I,O,W,st,null),i.renderBufferDirect(O,null,W,st,C,null),C.onAfterShadow(i,C,I,O,W,st,null)}}const H=C.children;for(let W=0,j=H.length;W<j;W++)_(H[W],I,O,T,w)}function U(C){C.target.removeEventListener("dispose",U);for(const O in c){const T=c[O],w=C.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}const Nx={[Ul]:Dl,[Ol]:Bl,[Nl]:zl,[Ks]:Fl,[Dl]:Ul,[Bl]:Ol,[zl]:Nl,[Fl]:Ks};function Fx(i,t){function e(){let F=!1;const bt=new Te;let $=null;const it=new Te(0,0,0,0);return{setMask:function(Tt){$!==Tt&&!F&&(i.colorMask(Tt,Tt,Tt,Tt),$=Tt)},setLocked:function(Tt){F=Tt},setClear:function(Tt,At,Qt,Ae,sn){sn===!0&&(Tt*=Ae,At*=Ae,Qt*=Ae),bt.set(Tt,At,Qt,Ae),it.equals(bt)===!1&&(i.clearColor(Tt,At,Qt,Ae),it.copy(bt))},reset:function(){F=!1,$=null,it.set(-1,0,0,0)}}}function n(){let F=!1,bt=!1,$=null,it=null,Tt=null;return{setReversed:function(At){if(bt!==At){const Qt=t.get("EXT_clip_control");bt?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT);const Ae=Tt;Tt=null,this.setClear(Ae)}bt=At},getReversed:function(){return bt},setTest:function(At){At?gt(i.DEPTH_TEST):qt(i.DEPTH_TEST)},setMask:function(At){$!==At&&!F&&(i.depthMask(At),$=At)},setFunc:function(At){if(bt&&(At=Nx[At]),it!==At){switch(At){case Ul:i.depthFunc(i.NEVER);break;case Dl:i.depthFunc(i.ALWAYS);break;case Ol:i.depthFunc(i.LESS);break;case Ks:i.depthFunc(i.LEQUAL);break;case Nl:i.depthFunc(i.EQUAL);break;case Fl:i.depthFunc(i.GEQUAL);break;case Bl:i.depthFunc(i.GREATER);break;case zl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=At}},setLocked:function(At){F=At},setClear:function(At){Tt!==At&&(bt&&(At=1-At),i.clearDepth(At),Tt=At)},reset:function(){F=!1,$=null,it=null,Tt=null,bt=!1}}}function s(){let F=!1,bt=null,$=null,it=null,Tt=null,At=null,Qt=null,Ae=null,sn=null;return{setTest:function(Se){F||(Se?gt(i.STENCIL_TEST):qt(i.STENCIL_TEST))},setMask:function(Se){bt!==Se&&!F&&(i.stencilMask(Se),bt=Se)},setFunc:function(Se,Nn,si){($!==Se||it!==Nn||Tt!==si)&&(i.stencilFunc(Se,Nn,si),$=Se,it=Nn,Tt=si)},setOp:function(Se,Nn,si){(At!==Se||Qt!==Nn||Ae!==si)&&(i.stencilOp(Se,Nn,si),At=Se,Qt=Nn,Ae=si)},setLocked:function(Se){F=Se},setClear:function(Se){sn!==Se&&(i.clearStencil(Se),sn=Se)},reset:function(){F=!1,bt=null,$=null,it=null,Tt=null,At=null,Qt=null,Ae=null,sn=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},f={},u=new WeakMap,p=[],g=null,v=!1,m=null,d=null,M=null,y=null,_=null,U=null,C=null,I=new It(0,0,0),O=0,T=!1,w=null,D=null,H=null,W=null,j=null;const st=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let J=!1,ft=0;const K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(ft=parseFloat(/^WebGL (\d)/.exec(K)[1]),J=ft>=1):K.indexOf("OpenGL ES")!==-1&&(ft=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),J=ft>=2);let St=null,Ct={};const Lt=i.getParameter(i.SCISSOR_BOX),Zt=i.getParameter(i.VIEWPORT),fe=new Te().fromArray(Lt),nt=new Te().fromArray(Zt);function dt(F,bt,$,it){const Tt=new Uint8Array(4),At=i.createTexture();i.bindTexture(F,At),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qt=0;Qt<$;Qt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(bt,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(bt+Qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return At}const Nt={};Nt[i.TEXTURE_2D]=dt(i.TEXTURE_2D,i.TEXTURE_2D,1),Nt[i.TEXTURE_CUBE_MAP]=dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[i.TEXTURE_2D_ARRAY]=dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Nt[i.TEXTURE_3D]=dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),gt(i.DEPTH_TEST),a.setFunc(Ks),ct(!1),Ut(Ch),gt(i.CULL_FACE),L(Gi);function gt(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function qt(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function Jt(F,bt){return f[F]!==bt?(i.bindFramebuffer(F,bt),f[F]=bt,F===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=bt),F===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=bt),!0):!1}function jt(F,bt){let $=p,it=!1;if(F){$=u.get(bt),$===void 0&&($=[],u.set(bt,$));const Tt=F.textures;if($.length!==Tt.length||$[0]!==i.COLOR_ATTACHMENT0){for(let At=0,Qt=Tt.length;At<Qt;At++)$[At]=i.COLOR_ATTACHMENT0+At;$.length=Tt.length,it=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,it=!0);it&&i.drawBuffers($)}function ce(F){return g!==F?(i.useProgram(F),g=F,!0):!1}const ot={[ns]:i.FUNC_ADD,[zd]:i.FUNC_SUBTRACT,[kd]:i.FUNC_REVERSE_SUBTRACT};ot[Gd]=i.MIN,ot[Vd]=i.MAX;const ut={[Hd]:i.ZERO,[Wd]:i.ONE,[Xd]:i.SRC_COLOR,[Il]:i.SRC_ALPHA,[Jd]:i.SRC_ALPHA_SATURATE,[jd]:i.DST_COLOR,[Yd]:i.DST_ALPHA,[qd]:i.ONE_MINUS_SRC_COLOR,[Ll]:i.ONE_MINUS_SRC_ALPHA,[Zd]:i.ONE_MINUS_DST_COLOR,[$d]:i.ONE_MINUS_DST_ALPHA,[Kd]:i.CONSTANT_COLOR,[Qd]:i.ONE_MINUS_CONSTANT_COLOR,[tp]:i.CONSTANT_ALPHA,[ep]:i.ONE_MINUS_CONSTANT_ALPHA};function L(F,bt,$,it,Tt,At,Qt,Ae,sn,Se){if(F===Gi){v===!0&&(qt(i.BLEND),v=!1);return}if(v===!1&&(gt(i.BLEND),v=!0),F!==Bd){if(F!==m||Se!==T){if((d!==ns||_!==ns)&&(i.blendEquation(i.FUNC_ADD),d=ns,_=ns),Se)switch(F){case qn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ht:i.blendFunc(i.ONE,i.ONE);break;case Rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ph:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case qn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ht:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ph:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}M=null,y=null,U=null,C=null,I.set(0,0,0),O=0,m=F,T=Se}return}Tt=Tt||bt,At=At||$,Qt=Qt||it,(bt!==d||Tt!==_)&&(i.blendEquationSeparate(ot[bt],ot[Tt]),d=bt,_=Tt),($!==M||it!==y||At!==U||Qt!==C)&&(i.blendFuncSeparate(ut[$],ut[it],ut[At],ut[Qt]),M=$,y=it,U=At,C=Qt),(Ae.equals(I)===!1||sn!==O)&&(i.blendColor(Ae.r,Ae.g,Ae.b,sn),I.copy(Ae),O=sn),m=F,T=!1}function Ft(F,bt){F.side===we?qt(i.CULL_FACE):gt(i.CULL_FACE);let $=F.side===vn;bt&&($=!$),ct($),F.blending===qn&&F.transparent===!1?L(Gi):L(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);const it=F.stencilWrite;o.setTest(it),it&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),$t(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):qt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ct(F){w!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),w=F)}function Ut(F){F!==Od?(gt(i.CULL_FACE),F!==D&&(F===Ch?i.cullFace(i.BACK):F===Nd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):qt(i.CULL_FACE),D=F}function yt(F){F!==H&&(J&&i.lineWidth(F),H=F)}function $t(F,bt,$){F?(gt(i.POLYGON_OFFSET_FILL),(W!==bt||j!==$)&&(i.polygonOffset(bt,$),W=bt,j=$)):qt(i.POLYGON_OFFSET_FILL)}function Rt(F){F?gt(i.SCISSOR_TEST):qt(i.SCISSOR_TEST)}function A(F){F===void 0&&(F=i.TEXTURE0+st-1),St!==F&&(i.activeTexture(F),St=F)}function b(F,bt,$){$===void 0&&(St===null?$=i.TEXTURE0+st-1:$=St);let it=Ct[$];it===void 0&&(it={type:void 0,texture:void 0},Ct[$]=it),(it.type!==F||it.texture!==bt)&&(St!==$&&(i.activeTexture($),St=$),i.bindTexture(F,bt||Nt[F]),it.type=F,it.texture=bt)}function G(){const F=Ct[St];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function rt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Dt(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Et(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function P(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function V(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function N(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function k(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function at(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function vt(F){fe.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),fe.copy(F))}function lt(F){nt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),nt.copy(F))}function Ot(F,bt){let $=c.get(bt);$===void 0&&($=new WeakMap,c.set(bt,$));let it=$.get(F);it===void 0&&(it=i.getUniformBlockIndex(bt,F.name),$.set(F,it))}function Gt(F,bt){const it=c.get(bt).get(F);l.get(bt)!==it&&(i.uniformBlockBinding(bt,it,F.__bindingPointIndex),l.set(bt,it))}function Kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},St=null,Ct={},f={},u=new WeakMap,p=[],g=null,v=!1,m=null,d=null,M=null,y=null,_=null,U=null,C=null,I=new It(0,0,0),O=0,T=!1,w=null,D=null,H=null,W=null,j=null,fe.set(0,0,i.canvas.width,i.canvas.height),nt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:gt,disable:qt,bindFramebuffer:Jt,drawBuffers:jt,useProgram:ce,setBlending:L,setMaterial:Ft,setFlipSided:ct,setCullFace:Ut,setLineWidth:yt,setPolygonOffset:$t,setScissorTest:Rt,activeTexture:A,bindTexture:b,unbindTexture:G,compressedTexImage2D:Q,compressedTexImage3D:rt,texImage2D:k,texImage3D:at,updateUBOMapping:Ot,uniformBlockBinding:Gt,texStorage2D:V,texStorage3D:N,texSubImage2D:tt,texSubImage3D:Dt,compressedTexSubImage2D:Et,compressedTexSubImage3D:P,scissor:vt,viewport:lt,reset:Kt}}function Ef(i,t,e,n){const s=Bx(n);switch(e){case vu:return i*t;case _u:return i*t;case yu:return i*t*2;case Gc:return i*t/s.components*s.byteLength;case Vc:return i*t/s.components*s.byteLength;case Mu:return i*t*2/s.components*s.byteLength;case Hc:return i*t*2/s.components*s.byteLength;case xu:return i*t*3/s.components*s.byteLength;case Wn:return i*t*4/s.components*s.byteLength;case Wc:return i*t*4/s.components*s.byteLength;case ja:case Za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ja:case Ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wl:case ql:return Math.max(i,16)*Math.max(t,8)/4;case Hl:case Xl:return Math.max(i,8)*Math.max(t,8)/2;case Yl:case $l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case jl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Kl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case tc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ec:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case nc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ic:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case sc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case rc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ac:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case oc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case lc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case cc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Qa:case hc:case fc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Su:case uc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case dc:case pc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Bx(i){switch(i){case Ci:case pu:return{byteLength:1,components:1};case kr:case mu:case Qr:return{byteLength:2,components:1};case zc:case kc:return{byteLength:2,components:4};case hs:case Bc:case Kn:return{byteLength:4,components:1};case gu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function zx(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,h=new WeakMap;let f;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return p?new OffscreenCanvas(A,b):Vr("canvas")}function v(A,b,G){let Q=1;const rt=Rt(A);if((rt.width>G||rt.height>G)&&(Q=G/Math.max(rt.width,rt.height)),Q<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const tt=Math.floor(Q*rt.width),Dt=Math.floor(Q*rt.height);f===void 0&&(f=g(tt,Dt));const Et=b?g(tt,Dt):f;return Et.width=tt,Et.height=Dt,Et.getContext("2d").drawImage(A,0,0,tt,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+tt+"x"+Dt+")."),Et}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),A;return A}function m(A){return A.generateMipmaps}function d(A){i.generateMipmap(A)}function M(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(A,b,G,Q,rt=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let tt=b;if(b===i.RED&&(G===i.FLOAT&&(tt=i.R32F),G===i.HALF_FLOAT&&(tt=i.R16F),G===i.UNSIGNED_BYTE&&(tt=i.R8)),b===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.R8UI),G===i.UNSIGNED_SHORT&&(tt=i.R16UI),G===i.UNSIGNED_INT&&(tt=i.R32UI),G===i.BYTE&&(tt=i.R8I),G===i.SHORT&&(tt=i.R16I),G===i.INT&&(tt=i.R32I)),b===i.RG&&(G===i.FLOAT&&(tt=i.RG32F),G===i.HALF_FLOAT&&(tt=i.RG16F),G===i.UNSIGNED_BYTE&&(tt=i.RG8)),b===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.RG8UI),G===i.UNSIGNED_SHORT&&(tt=i.RG16UI),G===i.UNSIGNED_INT&&(tt=i.RG32UI),G===i.BYTE&&(tt=i.RG8I),G===i.SHORT&&(tt=i.RG16I),G===i.INT&&(tt=i.RG32I)),b===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),G===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),G===i.UNSIGNED_INT&&(tt=i.RGB32UI),G===i.BYTE&&(tt=i.RGB8I),G===i.SHORT&&(tt=i.RGB16I),G===i.INT&&(tt=i.RGB32I)),b===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),G===i.UNSIGNED_INT&&(tt=i.RGBA32UI),G===i.BYTE&&(tt=i.RGBA8I),G===i.SHORT&&(tt=i.RGBA16I),G===i.INT&&(tt=i.RGBA32I)),b===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),b===i.RGBA){const Dt=rt?So:de.getTransfer(Q);G===i.FLOAT&&(tt=i.RGBA32F),G===i.HALF_FLOAT&&(tt=i.RGBA16F),G===i.UNSIGNED_BYTE&&(tt=Dt===Ee?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function _(A,b){let G;return A?b===null||b===hs||b===er?G=i.DEPTH24_STENCIL8:b===Kn?G=i.DEPTH32F_STENCIL8:b===kr&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===hs||b===er?G=i.DEPTH_COMPONENT24:b===Kn?G=i.DEPTH_COMPONENT32F:b===kr&&(G=i.DEPTH_COMPONENT16),G}function U(A,b){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==In&&A.minFilter!==Jn?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function C(A){const b=A.target;b.removeEventListener("dispose",C),O(b),b.isVideoTexture&&h.delete(b)}function I(A){const b=A.target;b.removeEventListener("dispose",I),w(b)}function O(A){const b=n.get(A);if(b.__webglInit===void 0)return;const G=A.source,Q=u.get(G);if(Q){const rt=Q[b.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&T(A),Object.keys(Q).length===0&&u.delete(G)}n.remove(A)}function T(A){const b=n.get(A);i.deleteTexture(b.__webglTexture);const G=A.source,Q=u.get(G);delete Q[b.__cacheKey],a.memory.textures--}function w(A){const b=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(b.__webglFramebuffer[Q]))for(let rt=0;rt<b.__webglFramebuffer[Q].length;rt++)i.deleteFramebuffer(b.__webglFramebuffer[Q][rt]);else i.deleteFramebuffer(b.__webglFramebuffer[Q]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[Q])}else{if(Array.isArray(b.__webglFramebuffer))for(let Q=0;Q<b.__webglFramebuffer.length;Q++)i.deleteFramebuffer(b.__webglFramebuffer[Q]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Q=0;Q<b.__webglColorRenderbuffer.length;Q++)b.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[Q]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const G=A.textures;for(let Q=0,rt=G.length;Q<rt;Q++){const tt=n.get(G[Q]);tt.__webglTexture&&(i.deleteTexture(tt.__webglTexture),a.memory.textures--),n.remove(G[Q])}n.remove(A)}let D=0;function H(){D=0}function W(){const A=D;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),D+=1,A}function j(A){const b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function st(A,b){const G=n.get(A);if(A.isVideoTexture&&yt(A),A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){const Q=A.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(G,A,b);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+b)}function J(A,b){const G=n.get(A);if(A.version>0&&G.__version!==A.version){nt(G,A,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+b)}function ft(A,b){const G=n.get(A);if(A.version>0&&G.__version!==A.version){nt(G,A,b);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+b)}function K(A,b){const G=n.get(A);if(A.version>0&&G.__version!==A.version){dt(G,A,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+b)}const St={[Ai]:i.REPEAT,[rs]:i.CLAMP_TO_EDGE,[Vl]:i.MIRRORED_REPEAT},Ct={[In]:i.NEAREST,[fp]:i.NEAREST_MIPMAP_NEAREST,[ha]:i.NEAREST_MIPMAP_LINEAR,[Jn]:i.LINEAR,[Go]:i.LINEAR_MIPMAP_NEAREST,[as]:i.LINEAR_MIPMAP_LINEAR},Lt={[mp]:i.NEVER,[Mp]:i.ALWAYS,[gp]:i.LESS,[wu]:i.LEQUAL,[vp]:i.EQUAL,[yp]:i.GEQUAL,[xp]:i.GREATER,[_p]:i.NOTEQUAL};function Zt(A,b){if(b.type===Kn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Jn||b.magFilter===Go||b.magFilter===ha||b.magFilter===as||b.minFilter===Jn||b.minFilter===Go||b.minFilter===ha||b.minFilter===as)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,St[b.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,St[b.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,St[b.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Ct[b.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Ct[b.minFilter]),b.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Lt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===In||b.minFilter!==ha&&b.minFilter!==as||b.type===Kn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function fe(A,b){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",C));const Q=b.source;let rt=u.get(Q);rt===void 0&&(rt={},u.set(Q,rt));const tt=j(b);if(tt!==A.__cacheKey){rt[tt]===void 0&&(rt[tt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),rt[tt].usedTimes++;const Dt=rt[A.__cacheKey];Dt!==void 0&&(rt[A.__cacheKey].usedTimes--,Dt.usedTimes===0&&T(b)),A.__cacheKey=tt,A.__webglTexture=rt[tt].texture}return G}function nt(A,b,G){let Q=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Q=i.TEXTURE_3D);const rt=fe(A,b),tt=b.source;e.bindTexture(Q,A.__webglTexture,i.TEXTURE0+G);const Dt=n.get(tt);if(tt.version!==Dt.__version||rt===!0){e.activeTexture(i.TEXTURE0+G);const Et=de.getPrimaries(de.workingColorSpace),P=b.colorSpace===Vn?null:de.getPrimaries(b.colorSpace),V=b.colorSpace===Vn||Et===P?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,V);let N=v(b.image,!1,s.maxTextureSize);N=$t(b,N);const k=r.convert(b.format,b.colorSpace),at=r.convert(b.type);let vt=y(b.internalFormat,k,at,b.colorSpace,b.isVideoTexture);Zt(Q,b);let lt;const Ot=b.mipmaps,Gt=b.isVideoTexture!==!0,Kt=Dt.__version===void 0||rt===!0,F=tt.dataReady,bt=U(b,N);if(b.isDepthTexture)vt=_(b.format===nr,b.type),Kt&&(Gt?e.texStorage2D(i.TEXTURE_2D,1,vt,N.width,N.height):e.texImage2D(i.TEXTURE_2D,0,vt,N.width,N.height,0,k,at,null));else if(b.isDataTexture)if(Ot.length>0){Gt&&Kt&&e.texStorage2D(i.TEXTURE_2D,bt,vt,Ot[0].width,Ot[0].height);for(let $=0,it=Ot.length;$<it;$++)lt=Ot[$],Gt?F&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,lt.width,lt.height,k,at,lt.data):e.texImage2D(i.TEXTURE_2D,$,vt,lt.width,lt.height,0,k,at,lt.data);b.generateMipmaps=!1}else Gt?(Kt&&e.texStorage2D(i.TEXTURE_2D,bt,vt,N.width,N.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,N.width,N.height,k,at,N.data)):e.texImage2D(i.TEXTURE_2D,0,vt,N.width,N.height,0,k,at,N.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Gt&&Kt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,vt,Ot[0].width,Ot[0].height,N.depth);for(let $=0,it=Ot.length;$<it;$++)if(lt=Ot[$],b.format!==Wn)if(k!==null)if(Gt){if(F)if(b.layerUpdates.size>0){const Tt=Ef(lt.width,lt.height,b.format,b.type);for(const At of b.layerUpdates){const Qt=lt.data.subarray(At*Tt/lt.data.BYTES_PER_ELEMENT,(At+1)*Tt/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,At,lt.width,lt.height,1,k,Qt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,lt.width,lt.height,N.depth,k,lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,vt,lt.width,lt.height,N.depth,0,lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,lt.width,lt.height,N.depth,k,at,lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,vt,lt.width,lt.height,N.depth,0,k,at,lt.data)}else{Gt&&Kt&&e.texStorage2D(i.TEXTURE_2D,bt,vt,Ot[0].width,Ot[0].height);for(let $=0,it=Ot.length;$<it;$++)lt=Ot[$],b.format!==Wn?k!==null?Gt?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,lt.width,lt.height,k,lt.data):e.compressedTexImage2D(i.TEXTURE_2D,$,vt,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?F&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,lt.width,lt.height,k,at,lt.data):e.texImage2D(i.TEXTURE_2D,$,vt,lt.width,lt.height,0,k,at,lt.data)}else if(b.isDataArrayTexture)if(Gt){if(Kt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,vt,N.width,N.height,N.depth),F)if(b.layerUpdates.size>0){const $=Ef(N.width,N.height,b.format,b.type);for(const it of b.layerUpdates){const Tt=N.data.subarray(it*$/N.data.BYTES_PER_ELEMENT,(it+1)*$/N.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,N.width,N.height,1,k,at,Tt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,N.width,N.height,N.depth,k,at,N.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,vt,N.width,N.height,N.depth,0,k,at,N.data);else if(b.isData3DTexture)Gt?(Kt&&e.texStorage3D(i.TEXTURE_3D,bt,vt,N.width,N.height,N.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,N.width,N.height,N.depth,k,at,N.data)):e.texImage3D(i.TEXTURE_3D,0,vt,N.width,N.height,N.depth,0,k,at,N.data);else if(b.isFramebufferTexture){if(Kt)if(Gt)e.texStorage2D(i.TEXTURE_2D,bt,vt,N.width,N.height);else{let $=N.width,it=N.height;for(let Tt=0;Tt<bt;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,vt,$,it,0,k,at,null),$>>=1,it>>=1}}else if(Ot.length>0){if(Gt&&Kt){const $=Rt(Ot[0]);e.texStorage2D(i.TEXTURE_2D,bt,vt,$.width,$.height)}for(let $=0,it=Ot.length;$<it;$++)lt=Ot[$],Gt?F&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,k,at,lt):e.texImage2D(i.TEXTURE_2D,$,vt,k,at,lt);b.generateMipmaps=!1}else if(Gt){if(Kt){const $=Rt(N);e.texStorage2D(i.TEXTURE_2D,bt,vt,$.width,$.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,k,at,N)}else e.texImage2D(i.TEXTURE_2D,0,vt,k,at,N);m(b)&&d(Q),Dt.__version=tt.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function dt(A,b,G){if(b.image.length!==6)return;const Q=fe(A,b),rt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+G);const tt=n.get(rt);if(rt.version!==tt.__version||Q===!0){e.activeTexture(i.TEXTURE0+G);const Dt=de.getPrimaries(de.workingColorSpace),Et=b.colorSpace===Vn?null:de.getPrimaries(b.colorSpace),P=b.colorSpace===Vn||Dt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,P);const V=b.isCompressedTexture||b.image[0].isCompressedTexture,N=b.image[0]&&b.image[0].isDataTexture,k=[];for(let it=0;it<6;it++)!V&&!N?k[it]=v(b.image[it],!0,s.maxCubemapSize):k[it]=N?b.image[it].image:b.image[it],k[it]=$t(b,k[it]);const at=k[0],vt=r.convert(b.format,b.colorSpace),lt=r.convert(b.type),Ot=y(b.internalFormat,vt,lt,b.colorSpace),Gt=b.isVideoTexture!==!0,Kt=tt.__version===void 0||Q===!0,F=rt.dataReady;let bt=U(b,at);Zt(i.TEXTURE_CUBE_MAP,b);let $;if(V){Gt&&Kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,Ot,at.width,at.height);for(let it=0;it<6;it++){$=k[it].mipmaps;for(let Tt=0;Tt<$.length;Tt++){const At=$[Tt];b.format!==Wn?vt!==null?Gt?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt,0,0,At.width,At.height,vt,At.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt,Ot,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt,0,0,At.width,At.height,vt,lt,At.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt,Ot,At.width,At.height,0,vt,lt,At.data)}}}else{if($=b.mipmaps,Gt&&Kt){$.length>0&&bt++;const it=Rt(k[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,Ot,it.width,it.height)}for(let it=0;it<6;it++)if(N){Gt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,k[it].width,k[it].height,vt,lt,k[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Ot,k[it].width,k[it].height,0,vt,lt,k[it].data);for(let Tt=0;Tt<$.length;Tt++){const Qt=$[Tt].image[it].image;Gt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt+1,0,0,Qt.width,Qt.height,vt,lt,Qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt+1,Ot,Qt.width,Qt.height,0,vt,lt,Qt.data)}}else{Gt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,vt,lt,k[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Ot,vt,lt,k[it]);for(let Tt=0;Tt<$.length;Tt++){const At=$[Tt];Gt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt+1,0,0,vt,lt,At.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt+1,Ot,vt,lt,At.image[it])}}}m(b)&&d(i.TEXTURE_CUBE_MAP),tt.__version=rt.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function Nt(A,b,G,Q,rt,tt){const Dt=r.convert(G.format,G.colorSpace),Et=r.convert(G.type),P=y(G.internalFormat,Dt,Et,G.colorSpace),V=n.get(b),N=n.get(G);if(N.__renderTarget=b,!V.__hasExternalTextures){const k=Math.max(1,b.width>>tt),at=Math.max(1,b.height>>tt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,tt,P,k,at,b.depth,0,Dt,Et,null):e.texImage2D(rt,tt,P,k,at,0,Dt,Et,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),Ut(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,rt,N.__webglTexture,0,ct(b)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,rt,N.__webglTexture,tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(A,b,G){if(i.bindRenderbuffer(i.RENDERBUFFER,A),b.depthBuffer){const Q=b.depthTexture,rt=Q&&Q.isDepthTexture?Q.type:null,tt=_(b.stencilBuffer,rt),Dt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=ct(b);Ut(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et,tt,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,tt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,tt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,A)}else{const Q=b.textures;for(let rt=0;rt<Q.length;rt++){const tt=Q[rt],Dt=r.convert(tt.format,tt.colorSpace),Et=r.convert(tt.type),P=y(tt.internalFormat,Dt,Et,tt.colorSpace),V=ct(b);G&&Ut(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,V,P,b.width,b.height):Ut(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,V,P,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,P,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qt(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(b.depthTexture);Q.__renderTarget=b,(!Q.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),st(b.depthTexture,0);const rt=Q.__webglTexture,tt=ct(b);if(b.depthTexture.format===qs)Ut(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(b.depthTexture.format===nr)Ut(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Jt(A){const b=n.get(A),G=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){const Q=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Q){const rt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Q.removeEventListener("dispose",rt)};Q.addEventListener("dispose",rt),b.__depthDisposeCallback=rt}b.__boundDepthTexture=Q}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");qt(b.__webglFramebuffer,A)}else if(G){b.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[Q]),b.__webglDepthbuffer[Q]===void 0)b.__webglDepthbuffer[Q]=i.createRenderbuffer(),gt(b.__webglDepthbuffer[Q],A,!1);else{const rt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=b.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),gt(b.__webglDepthbuffer,A,!1);else{const Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function jt(A,b,G){const Q=n.get(A);b!==void 0&&Nt(Q.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Jt(A)}function ce(A){const b=A.texture,G=n.get(A),Q=n.get(b);A.addEventListener("dispose",I);const rt=A.textures,tt=A.isWebGLCubeRenderTarget===!0,Dt=rt.length>1;if(Dt||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=b.version,a.memory.textures++),tt){G.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer[Et]=[];for(let P=0;P<b.mipmaps.length;P++)G.__webglFramebuffer[Et][P]=i.createFramebuffer()}else G.__webglFramebuffer[Et]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer=[];for(let Et=0;Et<b.mipmaps.length;Et++)G.__webglFramebuffer[Et]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let Et=0,P=rt.length;Et<P;Et++){const V=n.get(rt[Et]);V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&Ut(A)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Et=0;Et<rt.length;Et++){const P=rt[Et];G.__webglColorRenderbuffer[Et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[Et]);const V=r.convert(P.format,P.colorSpace),N=r.convert(P.type),k=y(P.internalFormat,V,N,P.colorSpace,A.isXRRenderTarget===!0),at=ct(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,at,k,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,G.__webglColorRenderbuffer[Et])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),gt(G.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(tt){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Zt(i.TEXTURE_CUBE_MAP,b);for(let Et=0;Et<6;Et++)if(b.mipmaps&&b.mipmaps.length>0)for(let P=0;P<b.mipmaps.length;P++)Nt(G.__webglFramebuffer[Et][P],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,P);else Nt(G.__webglFramebuffer[Et],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);m(b)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let Et=0,P=rt.length;Et<P;Et++){const V=rt[Et],N=n.get(V);e.bindTexture(i.TEXTURE_2D,N.__webglTexture),Zt(i.TEXTURE_2D,V),Nt(G.__webglFramebuffer,A,V,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,0),m(V)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let Et=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Et=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Et,Q.__webglTexture),Zt(Et,b),b.mipmaps&&b.mipmaps.length>0)for(let P=0;P<b.mipmaps.length;P++)Nt(G.__webglFramebuffer[P],A,b,i.COLOR_ATTACHMENT0,Et,P);else Nt(G.__webglFramebuffer,A,b,i.COLOR_ATTACHMENT0,Et,0);m(b)&&d(Et),e.unbindTexture()}A.depthBuffer&&Jt(A)}function ot(A){const b=A.textures;for(let G=0,Q=b.length;G<Q;G++){const rt=b[G];if(m(rt)){const tt=M(A),Dt=n.get(rt).__webglTexture;e.bindTexture(tt,Dt),d(tt),e.unbindTexture()}}}const ut=[],L=[];function Ft(A){if(A.samples>0){if(Ut(A)===!1){const b=A.textures,G=A.width,Q=A.height;let rt=i.COLOR_BUFFER_BIT;const tt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(A),Et=b.length>1;if(Et)for(let P=0;P<b.length;P++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+P,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+P,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let P=0;P<b.length;P++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),Et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[P]);const V=n.get(b[P]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,V,0)}i.blitFramebuffer(0,0,G,Q,0,0,G,Q,rt,i.NEAREST),l===!0&&(ut.length=0,L.length=0,ut.push(i.COLOR_ATTACHMENT0+P),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ut.push(tt),L.push(tt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ut))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Et)for(let P=0;P<b.length;P++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+P,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[P]);const V=n.get(b[P]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+P,i.TEXTURE_2D,V,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const b=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ct(A){return Math.min(s.maxSamples,A.samples)}function Ut(A){const b=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function yt(A){const b=a.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function $t(A,b){const G=A.colorSpace,Q=A.format,rt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==hr&&G!==Vn&&(de.getTransfer(G)===Ee?(Q!==Wn||rt!==Ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),b}function Rt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=H,this.setTexture2D=st,this.setTexture2DArray=J,this.setTexture3D=ft,this.setTextureCube=K,this.rebindTextures=jt,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=Nt,this.useMultisampledRTT=Ut}function kx(i,t){function e(n,s=Vn){let r;const a=de.getTransfer(s);if(n===Ci)return i.UNSIGNED_BYTE;if(n===zc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===kc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===pu)return i.BYTE;if(n===mu)return i.SHORT;if(n===kr)return i.UNSIGNED_SHORT;if(n===Bc)return i.INT;if(n===hs)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===Qr)return i.HALF_FLOAT;if(n===vu)return i.ALPHA;if(n===xu)return i.RGB;if(n===Wn)return i.RGBA;if(n===_u)return i.LUMINANCE;if(n===yu)return i.LUMINANCE_ALPHA;if(n===qs)return i.DEPTH_COMPONENT;if(n===nr)return i.DEPTH_STENCIL;if(n===Gc)return i.RED;if(n===Vc)return i.RED_INTEGER;if(n===Mu)return i.RG;if(n===Hc)return i.RG_INTEGER;if(n===Wc)return i.RGBA_INTEGER;if(n===ja||n===Za||n===Ja||n===Ka)if(a===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hl||n===Wl||n===Xl||n===ql)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yl||n===$l||n===jl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yl||n===$l)return a===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===jl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Zl||n===Jl||n===Kl||n===Ql||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Kl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ql)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ec)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ic)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ac)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===oc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qa||n===hc||n===fc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Qa)return a===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Su||n===uc||n===dc||n===pc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===uc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Gx extends Cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Mi extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Vx={type:"move"};class pl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),d=this._getHandJoint(c,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Mi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Hx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wx=`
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

}`;class Xx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new nn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new We({vertexShader:Hx,fragmentShader:Wx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new et(new ee(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class qx extends fr{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,g=null;const v=new Xx,m=e.getContextAttributes();let d=null,M=null;const y=[],_=[],U=new ht;let C=null;const I=new Cn;I.viewport=new Te;const O=new Cn;O.viewport=new Te;const T=[I,O],w=new Gx;let D=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let dt=y[nt];return dt===void 0&&(dt=new pl,y[nt]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(nt){let dt=y[nt];return dt===void 0&&(dt=new pl,y[nt]=dt),dt.getGripSpace()},this.getHand=function(nt){let dt=y[nt];return dt===void 0&&(dt=new pl,y[nt]=dt),dt.getHandSpace()};function W(nt){const dt=_.indexOf(nt.inputSource);if(dt===-1)return;const Nt=y[dt];Nt!==void 0&&(Nt.update(nt.inputSource,nt.frame,c||a),Nt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function j(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",st);for(let nt=0;nt<y.length;nt++){const dt=_[nt];dt!==null&&(_[nt]=null,y[nt].disconnect(dt))}D=null,H=null,v.reset(),t.setRenderTarget(d),p=null,u=null,f=null,s=null,M=null,fe.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){o=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",j),s.addEventListener("inputsourceschange",st),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(U),s.renderState.layers===void 0){const dt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new fs(p.framebufferWidth,p.framebufferHeight,{format:Wn,type:Ci,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let dt=null,Nt=null,gt=null;m.depth&&(gt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=m.stencil?nr:qs,Nt=m.stencil?er:hs);const qt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(qt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new fs(u.textureWidth,u.textureHeight,{format:Wn,type:Ci,depthTexture:new Nu(u.textureWidth,u.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),fe.setContext(s),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function st(nt){for(let dt=0;dt<nt.removed.length;dt++){const Nt=nt.removed[dt],gt=_.indexOf(Nt);gt>=0&&(_[gt]=null,y[gt].disconnect(Nt))}for(let dt=0;dt<nt.added.length;dt++){const Nt=nt.added[dt];let gt=_.indexOf(Nt);if(gt===-1){for(let Jt=0;Jt<y.length;Jt++)if(Jt>=_.length){_.push(Nt),gt=Jt;break}else if(_[Jt]===null){_[Jt]=Nt,gt=Jt;break}if(gt===-1)break}const qt=y[gt];qt&&qt.connect(Nt)}}const J=new R,ft=new R;function K(nt,dt,Nt){J.setFromMatrixPosition(dt.matrixWorld),ft.setFromMatrixPosition(Nt.matrixWorld);const gt=J.distanceTo(ft),qt=dt.projectionMatrix.elements,Jt=Nt.projectionMatrix.elements,jt=qt[14]/(qt[10]-1),ce=qt[14]/(qt[10]+1),ot=(qt[9]+1)/qt[5],ut=(qt[9]-1)/qt[5],L=(qt[8]-1)/qt[0],Ft=(Jt[8]+1)/Jt[0],ct=jt*L,Ut=jt*Ft,yt=gt/(-L+Ft),$t=yt*-L;if(dt.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX($t),nt.translateZ(yt),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),qt[10]===-1)nt.projectionMatrix.copy(dt.projectionMatrix),nt.projectionMatrixInverse.copy(dt.projectionMatrixInverse);else{const Rt=jt+yt,A=ce+yt,b=ct-$t,G=Ut+(gt-$t),Q=ot*ce/A*Rt,rt=ut*ce/A*Rt;nt.projectionMatrix.makePerspective(b,G,Q,rt,Rt,A),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function St(nt,dt){dt===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(dt.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let dt=nt.near,Nt=nt.far;v.texture!==null&&(v.depthNear>0&&(dt=v.depthNear),v.depthFar>0&&(Nt=v.depthFar)),w.near=O.near=I.near=dt,w.far=O.far=I.far=Nt,(D!==w.near||H!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),D=w.near,H=w.far),I.layers.mask=nt.layers.mask|2,O.layers.mask=nt.layers.mask|4,w.layers.mask=I.layers.mask|O.layers.mask;const gt=nt.parent,qt=w.cameras;St(w,gt);for(let Jt=0;Jt<qt.length;Jt++)St(qt[Jt],gt);qt.length===2?K(w,I,O):w.projectionMatrix.copy(I.projectionMatrix),Ct(nt,w,gt)};function Ct(nt,dt,Nt){Nt===null?nt.matrix.copy(dt.matrixWorld):(nt.matrix.copy(Nt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(dt.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(dt.projectionMatrix),nt.projectionMatrixInverse.copy(dt.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=Gr*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(nt){l=nt,u!==null&&(u.fixedFoveation=nt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=nt)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(w)};let Lt=null;function Zt(nt,dt){if(h=dt.getViewerPose(c||a),g=dt,h!==null){const Nt=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let gt=!1;Nt.length!==w.cameras.length&&(w.cameras.length=0,gt=!0);for(let Jt=0;Jt<Nt.length;Jt++){const jt=Nt[Jt];let ce=null;if(p!==null)ce=p.getViewport(jt);else{const ut=f.getViewSubImage(u,jt);ce=ut.viewport,Jt===0&&(t.setRenderTargetTextures(M,ut.colorTexture,u.ignoreDepthValues?void 0:ut.depthStencilTexture),t.setRenderTarget(M))}let ot=T[Jt];ot===void 0&&(ot=new Cn,ot.layers.enable(Jt),ot.viewport=new Te,T[Jt]=ot),ot.matrix.fromArray(jt.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(jt.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(ce.x,ce.y,ce.width,ce.height),Jt===0&&(w.matrix.copy(ot.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),gt===!0&&w.cameras.push(ot)}const qt=s.enabledFeatures;if(qt&&qt.includes("depth-sensing")){const Jt=f.getDepthInformation(Nt[0]);Jt&&Jt.isValid&&Jt.texture&&v.init(t,Jt,s.renderState)}}for(let Nt=0;Nt<y.length;Nt++){const gt=_[Nt],qt=y[Nt];gt!==null&&qt!==void 0&&qt.update(gt,dt,c||a)}Lt&&Lt(nt,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),g=null}const fe=new Du;fe.setAnimationLoop(Zt),this.setAnimationLoop=function(nt){Lt=nt},this.dispose=function(){}}}const ts=new gn,Yx=new le;function $x(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Iu(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,M,y,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),u(m,d),d.isMeshPhysicalMaterial&&p(m,d,_)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,M,y):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===vn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===vn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const M=t.get(d),y=M.envMap,_=M.envMapRotation;y&&(m.envMap.value=y,ts.copy(_),ts.x*=-1,ts.y*=-1,ts.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),m.envMapRotation.value.setFromMatrix4(Yx.makeRotationFromEuler(ts)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,M,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*M,m.scale.value=y*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,M){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===vn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){const M=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jx(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,y){const _=y.program;n.uniformBlockBinding(M,_)}function c(M,y){let _=s[M.id];_===void 0&&(g(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",m));const U=y.program;n.updateUBOMapping(M,U);const C=t.render.frame;r[M.id]!==C&&(u(M),r[M.id]=C)}function h(M){const y=f();M.__bindingPointIndex=y;const _=i.createBuffer(),U=M.__size,C=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,U,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function f(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const y=s[M.id],_=M.uniforms,U=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let C=0,I=_.length;C<I;C++){const O=Array.isArray(_[C])?_[C]:[_[C]];for(let T=0,w=O.length;T<w;T++){const D=O[T];if(p(D,C,T,U)===!0){const H=D.__offset,W=Array.isArray(D.value)?D.value:[D.value];let j=0;for(let st=0;st<W.length;st++){const J=W[st],ft=v(J);typeof J=="number"||typeof J=="boolean"?(D.__data[0]=J,i.bufferSubData(i.UNIFORM_BUFFER,H+j,D.__data)):J.isMatrix3?(D.__data[0]=J.elements[0],D.__data[1]=J.elements[1],D.__data[2]=J.elements[2],D.__data[3]=0,D.__data[4]=J.elements[3],D.__data[5]=J.elements[4],D.__data[6]=J.elements[5],D.__data[7]=0,D.__data[8]=J.elements[6],D.__data[9]=J.elements[7],D.__data[10]=J.elements[8],D.__data[11]=0):(J.toArray(D.__data,j),j+=ft.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(M,y,_,U){const C=M.value,I=y+"_"+_;if(U[I]===void 0)return typeof C=="number"||typeof C=="boolean"?U[I]=C:U[I]=C.clone(),!0;{const O=U[I];if(typeof C=="number"||typeof C=="boolean"){if(O!==C)return U[I]=C,!0}else if(O.equals(C)===!1)return O.copy(C),!0}return!1}function g(M){const y=M.uniforms;let _=0;const U=16;for(let I=0,O=y.length;I<O;I++){const T=Array.isArray(y[I])?y[I]:[y[I]];for(let w=0,D=T.length;w<D;w++){const H=T[w],W=Array.isArray(H.value)?H.value:[H.value];for(let j=0,st=W.length;j<st;j++){const J=W[j],ft=v(J),K=_%U,St=K%ft.boundary,Ct=K+St;_+=St,Ct!==0&&U-Ct<ft.storage&&(_+=U-Ct),H.__data=new Float32Array(ft.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=_,_+=ft.storage}}}const C=_%U;return C>0&&(_+=U-C),M.__size=_,M.__cache={},this}function v(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function m(M){const y=M.target;y.removeEventListener("dispose",m);const _=a.indexOf(y.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(const M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}class Zx{constructor(t={}){const{canvas:e=Bp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,d=null;const M=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ue,this.toneMapping=Vi,this.toneMappingExposure=1;const _=this;let U=!1,C=0,I=0,O=null,T=-1,w=null;const D=new Te,H=new Te;let W=null;const j=new It(0);let st=0,J=e.width,ft=e.height,K=1,St=null,Ct=null;const Lt=new Te(0,0,J,ft),Zt=new Te(0,0,J,ft);let fe=!1;const nt=new Yc;let dt=!1,Nt=!1;const gt=new le,qt=new le,Jt=new R,jt=new Te,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ot=!1;function ut(){return O===null?K:1}let L=n;function Ft(E,B){return e.getContext(E,B)}try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Fc}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",At,!1),L===null){const B="webgl2";if(L=Ft(B,E),L===null)throw Ft(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ct,Ut,yt,$t,Rt,A,b,G,Q,rt,tt,Dt,Et,P,V,N,k,at,vt,lt,Ot,Gt,Kt,F;function bt(){ct=new ev(L),ct.init(),Gt=new kx(L,ct),Ut=new jg(L,ct,t,Gt),yt=new Fx(L,ct),Ut.reverseDepthBuffer&&u&&yt.buffers.depth.setReversed(!0),$t=new sv(L),Rt=new Sx,A=new zx(L,ct,yt,Rt,Ut,Gt,$t),b=new Jg(_),G=new tv(_),Q=new fm(L),Kt=new Yg(L,Q),rt=new nv(L,Q,$t,Kt),tt=new av(L,rt,Q,$t),vt=new rv(L,Ut,A),N=new Zg(Rt),Dt=new Mx(_,b,G,ct,Ut,Kt,N),Et=new $x(_,Rt),P=new wx,V=new Px(ct),at=new qg(_,b,G,yt,tt,p,l),k=new Ox(_,tt,Ut),F=new jx(L,$t,Ut,yt),lt=new $g(L,ct,$t),Ot=new iv(L,ct,$t),$t.programs=Dt.programs,_.capabilities=Ut,_.extensions=ct,_.properties=Rt,_.renderLists=P,_.shadowMap=k,_.state=yt,_.info=$t}bt();const $=new qx(_,L);this.xr=$,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const E=ct.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=ct.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(E){E!==void 0&&(K=E,this.setSize(J,ft,!1))},this.getSize=function(E){return E.set(J,ft)},this.setSize=function(E,B,X=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=E,ft=B,e.width=Math.floor(E*K),e.height=Math.floor(B*K),X===!0&&(e.style.width=E+"px",e.style.height=B+"px"),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(J*K,ft*K).floor()},this.setDrawingBufferSize=function(E,B,X){J=E,ft=B,K=X,e.width=Math.floor(E*X),e.height=Math.floor(B*X),this.setViewport(0,0,E,B)},this.getCurrentViewport=function(E){return E.copy(D)},this.getViewport=function(E){return E.copy(Lt)},this.setViewport=function(E,B,X,Y){E.isVector4?Lt.set(E.x,E.y,E.z,E.w):Lt.set(E,B,X,Y),yt.viewport(D.copy(Lt).multiplyScalar(K).round())},this.getScissor=function(E){return E.copy(Zt)},this.setScissor=function(E,B,X,Y){E.isVector4?Zt.set(E.x,E.y,E.z,E.w):Zt.set(E,B,X,Y),yt.scissor(H.copy(Zt).multiplyScalar(K).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(E){yt.setScissorTest(fe=E)},this.setOpaqueSort=function(E){St=E},this.setTransparentSort=function(E){Ct=E},this.getClearColor=function(E){return E.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor.apply(at,arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha.apply(at,arguments)},this.clear=function(E=!0,B=!0,X=!0){let Y=0;if(E){let z=!1;if(O!==null){const mt=O.texture.format;z=mt===Wc||mt===Hc||mt===Vc}if(z){const mt=O.texture.type,Pt=mt===Ci||mt===hs||mt===kr||mt===er||mt===zc||mt===kc,Bt=at.getClearColor(),zt=at.getClearAlpha(),te=Bt.r,ne=Bt.g,kt=Bt.b;Pt?(g[0]=te,g[1]=ne,g[2]=kt,g[3]=zt,L.clearBufferuiv(L.COLOR,0,g)):(v[0]=te,v[1]=ne,v[2]=kt,v[3]=zt,L.clearBufferiv(L.COLOR,0,v))}else Y|=L.COLOR_BUFFER_BIT}B&&(Y|=L.DEPTH_BUFFER_BIT),X&&(Y|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),P.dispose(),V.dispose(),Rt.dispose(),b.dispose(),G.dispose(),tt.dispose(),Kt.dispose(),F.dispose(),Dt.dispose(),$.dispose(),$.removeEventListener("sessionstart",yh),$.removeEventListener("sessionend",Mh),$i.stop()};function it(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;const E=$t.autoReset,B=k.enabled,X=k.autoUpdate,Y=k.needsUpdate,z=k.type;bt(),$t.autoReset=E,k.enabled=B,k.autoUpdate=X,k.needsUpdate=Y,k.type=z}function At(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Qt(E){const B=E.target;B.removeEventListener("dispose",Qt),Ae(B)}function Ae(E){sn(E),Rt.remove(E)}function sn(E){const B=Rt.get(E).programs;B!==void 0&&(B.forEach(function(X){Dt.releaseProgram(X)}),E.isShaderMaterial&&Dt.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,X,Y,z,mt){B===null&&(B=ce);const Pt=z.isMesh&&z.matrixWorld.determinant()<0,Bt=Ad(E,B,X,Y,z);yt.setMaterial(Y,Pt);let zt=X.index,te=1;if(Y.wireframe===!0){if(zt=rt.getWireframeAttribute(X),zt===void 0)return;te=2}const ne=X.drawRange,kt=X.attributes.position;let pe=ne.start*te,Pe=(ne.start+ne.count)*te;mt!==null&&(pe=Math.max(pe,mt.start*te),Pe=Math.min(Pe,(mt.start+mt.count)*te)),zt!==null?(pe=Math.max(pe,0),Pe=Math.min(Pe,zt.count)):kt!=null&&(pe=Math.max(pe,0),Pe=Math.min(Pe,kt.count));const Ie=Pe-pe;if(Ie<0||Ie===1/0)return;Kt.setup(z,Y,Bt,X,zt);let yn,xe=lt;if(zt!==null&&(yn=Q.get(zt),xe=Ot,xe.setIndex(yn)),z.isMesh)Y.wireframe===!0?(yt.setLineWidth(Y.wireframeLinewidth*ut()),xe.setMode(L.LINES)):xe.setMode(L.TRIANGLES);else if(z.isLine){let Vt=Y.linewidth;Vt===void 0&&(Vt=1),yt.setLineWidth(Vt*ut()),z.isLineSegments?xe.setMode(L.LINES):z.isLineLoop?xe.setMode(L.LINE_LOOP):xe.setMode(L.LINE_STRIP)}else z.isPoints?xe.setMode(L.POINTS):z.isSprite&&xe.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)xe.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(ct.get("WEBGL_multi_draw"))xe.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Vt=z._multiDrawStarts,ri=z._multiDrawCounts,_e=z._multiDrawCount,Fn=zt?Q.get(zt).bytesPerElement:1,ys=Rt.get(Y).currentProgram.getUniforms();for(let En=0;En<_e;En++)ys.setValue(L,"_gl_DrawID",En),xe.render(Vt[En]/Fn,ri[En])}else if(z.isInstancedMesh)xe.renderInstances(pe,Ie,z.count);else if(X.isInstancedBufferGeometry){const Vt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,ri=Math.min(X.instanceCount,Vt);xe.renderInstances(pe,Ie,ri)}else xe.render(pe,Ie)};function Se(E,B,X){E.transparent===!0&&E.side===we&&E.forceSinglePass===!1?(E.side=vn,E.needsUpdate=!0,ca(E,B,X),E.side=Wi,E.needsUpdate=!0,ca(E,B,X),E.side=we):ca(E,B,X)}this.compile=function(E,B,X=null){X===null&&(X=E),d=V.get(X),d.init(B),y.push(d),X.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(d.pushLight(z),z.castShadow&&d.pushShadow(z))}),E!==X&&E.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(d.pushLight(z),z.castShadow&&d.pushShadow(z))}),d.setupLights();const Y=new Set;return E.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const mt=z.material;if(mt)if(Array.isArray(mt))for(let Pt=0;Pt<mt.length;Pt++){const Bt=mt[Pt];Se(Bt,X,z),Y.add(Bt)}else Se(mt,X,z),Y.add(mt)}),y.pop(),d=null,Y},this.compileAsync=function(E,B,X=null){const Y=this.compile(E,B,X);return new Promise(z=>{function mt(){if(Y.forEach(function(Pt){Rt.get(Pt).currentProgram.isReady()&&Y.delete(Pt)}),Y.size===0){z(E);return}setTimeout(mt,10)}ct.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Nn=null;function si(E){Nn&&Nn(E)}function yh(){$i.stop()}function Mh(){$i.start()}const $i=new Du;$i.setAnimationLoop(si),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(E){Nn=E,$.setAnimationLoop(E),E===null?$i.stop():$i.start()},$.addEventListener("sessionstart",yh),$.addEventListener("sessionend",Mh),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(B),B=$.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,B,O),d=V.get(E,y.length),d.init(B),y.push(d),qt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),nt.setFromProjectionMatrix(qt),Nt=this.localClippingEnabled,dt=N.init(this.clippingPlanes,Nt),m=P.get(E,M.length),m.init(),M.push(m),$.enabled===!0&&$.isPresenting===!0){const mt=_.xr.getDepthSensingMesh();mt!==null&&ko(mt,B,-1/0,_.sortObjects)}ko(E,B,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(St,Ct),ot=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,ot&&at.addToRenderList(m,E),this.info.render.frame++,dt===!0&&N.beginShadows();const X=d.state.shadowsArray;k.render(X,E,B),dt===!0&&N.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=m.opaque,z=m.transmissive;if(d.setupLights(),B.isArrayCamera){const mt=B.cameras;if(z.length>0)for(let Pt=0,Bt=mt.length;Pt<Bt;Pt++){const zt=mt[Pt];bh(Y,z,E,zt)}ot&&at.render(E);for(let Pt=0,Bt=mt.length;Pt<Bt;Pt++){const zt=mt[Pt];Sh(m,E,zt,zt.viewport)}}else z.length>0&&bh(Y,z,E,B),ot&&at.render(E),Sh(m,E,B);O!==null&&(A.updateMultisampleRenderTarget(O),A.updateRenderTargetMipmap(O)),E.isScene===!0&&E.onAfterRender(_,E,B),Kt.resetDefaultState(),T=-1,w=null,y.pop(),y.length>0?(d=y[y.length-1],dt===!0&&N.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function ko(E,B,X,Y){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)d.pushLight(E),E.castShadow&&d.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||nt.intersectsSprite(E)){Y&&jt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(qt);const Pt=tt.update(E),Bt=E.material;Bt.visible&&m.push(E,Pt,Bt,X,jt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||nt.intersectsObject(E))){const Pt=tt.update(E),Bt=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),jt.copy(E.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),jt.copy(Pt.boundingSphere.center)),jt.applyMatrix4(E.matrixWorld).applyMatrix4(qt)),Array.isArray(Bt)){const zt=Pt.groups;for(let te=0,ne=zt.length;te<ne;te++){const kt=zt[te],pe=Bt[kt.materialIndex];pe&&pe.visible&&m.push(E,Pt,pe,X,jt.z,kt)}}else Bt.visible&&m.push(E,Pt,Bt,X,jt.z,null)}}const mt=E.children;for(let Pt=0,Bt=mt.length;Pt<Bt;Pt++)ko(mt[Pt],B,X,Y)}function Sh(E,B,X,Y){const z=E.opaque,mt=E.transmissive,Pt=E.transparent;d.setupLightsView(X),dt===!0&&N.setGlobalState(_.clippingPlanes,X),Y&&yt.viewport(D.copy(Y)),z.length>0&&la(z,B,X),mt.length>0&&la(mt,B,X),Pt.length>0&&la(Pt,B,X),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function bh(E,B,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Y.id]===void 0&&(d.state.transmissionRenderTarget[Y.id]=new fs(1,1,{generateMipmaps:!0,type:ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float")?Qr:Ci,minFilter:as,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace}));const mt=d.state.transmissionRenderTarget[Y.id],Pt=Y.viewport||D;mt.setSize(Pt.z,Pt.w);const Bt=_.getRenderTarget();_.setRenderTarget(mt),_.getClearColor(j),st=_.getClearAlpha(),st<1&&_.setClearColor(16777215,.5),_.clear(),ot&&at.render(X);const zt=_.toneMapping;_.toneMapping=Vi;const te=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),d.setupLightsView(Y),dt===!0&&N.setGlobalState(_.clippingPlanes,Y),la(E,X,Y),A.updateMultisampleRenderTarget(mt),A.updateRenderTargetMipmap(mt),ct.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let kt=0,pe=B.length;kt<pe;kt++){const Pe=B[kt],Ie=Pe.object,yn=Pe.geometry,xe=Pe.material,Vt=Pe.group;if(xe.side===we&&Ie.layers.test(Y.layers)){const ri=xe.side;xe.side=vn,xe.needsUpdate=!0,wh(Ie,X,Y,yn,xe,Vt),xe.side=ri,xe.needsUpdate=!0,ne=!0}}ne===!0&&(A.updateMultisampleRenderTarget(mt),A.updateRenderTargetMipmap(mt))}_.setRenderTarget(Bt),_.setClearColor(j,st),te!==void 0&&(Y.viewport=te),_.toneMapping=zt}function la(E,B,X){const Y=B.isScene===!0?B.overrideMaterial:null;for(let z=0,mt=E.length;z<mt;z++){const Pt=E[z],Bt=Pt.object,zt=Pt.geometry,te=Y===null?Pt.material:Y,ne=Pt.group;Bt.layers.test(X.layers)&&wh(Bt,B,X,zt,te,ne)}}function wh(E,B,X,Y,z,mt){E.onBeforeRender(_,B,X,Y,z,mt),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),z.onBeforeRender(_,B,X,Y,E,mt),z.transparent===!0&&z.side===we&&z.forceSinglePass===!1?(z.side=vn,z.needsUpdate=!0,_.renderBufferDirect(X,B,Y,z,E,mt),z.side=Wi,z.needsUpdate=!0,_.renderBufferDirect(X,B,Y,z,E,mt),z.side=we):_.renderBufferDirect(X,B,Y,z,E,mt),E.onAfterRender(_,B,X,Y,z,mt)}function ca(E,B,X){B.isScene!==!0&&(B=ce);const Y=Rt.get(E),z=d.state.lights,mt=d.state.shadowsArray,Pt=z.state.version,Bt=Dt.getParameters(E,z.state,mt,B,X),zt=Dt.getProgramCacheKey(Bt);let te=Y.programs;Y.environment=E.isMeshStandardMaterial?B.environment:null,Y.fog=B.fog,Y.envMap=(E.isMeshStandardMaterial?G:b).get(E.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,te===void 0&&(E.addEventListener("dispose",Qt),te=new Map,Y.programs=te);let ne=te.get(zt);if(ne!==void 0){if(Y.currentProgram===ne&&Y.lightsStateVersion===Pt)return Th(E,Bt),ne}else Bt.uniforms=Dt.getUniforms(E),E.onBeforeCompile(Bt,_),ne=Dt.acquireProgram(Bt,zt),te.set(zt,ne),Y.uniforms=Bt.uniforms;const kt=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(kt.clippingPlanes=N.uniform),Th(E,Bt),Y.needsLights=Rd(E),Y.lightsStateVersion=Pt,Y.needsLights&&(kt.ambientLightColor.value=z.state.ambient,kt.lightProbe.value=z.state.probe,kt.directionalLights.value=z.state.directional,kt.directionalLightShadows.value=z.state.directionalShadow,kt.spotLights.value=z.state.spot,kt.spotLightShadows.value=z.state.spotShadow,kt.rectAreaLights.value=z.state.rectArea,kt.ltc_1.value=z.state.rectAreaLTC1,kt.ltc_2.value=z.state.rectAreaLTC2,kt.pointLights.value=z.state.point,kt.pointLightShadows.value=z.state.pointShadow,kt.hemisphereLights.value=z.state.hemi,kt.directionalShadowMap.value=z.state.directionalShadowMap,kt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,kt.spotShadowMap.value=z.state.spotShadowMap,kt.spotLightMatrix.value=z.state.spotLightMatrix,kt.spotLightMap.value=z.state.spotLightMap,kt.pointShadowMap.value=z.state.pointShadowMap,kt.pointShadowMatrix.value=z.state.pointShadowMatrix),Y.currentProgram=ne,Y.uniformsList=null,ne}function Eh(E){if(E.uniformsList===null){const B=E.currentProgram.getUniforms();E.uniformsList=to.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function Th(E,B){const X=Rt.get(E);X.outputColorSpace=B.outputColorSpace,X.batching=B.batching,X.batchingColor=B.batchingColor,X.instancing=B.instancing,X.instancingColor=B.instancingColor,X.instancingMorph=B.instancingMorph,X.skinning=B.skinning,X.morphTargets=B.morphTargets,X.morphNormals=B.morphNormals,X.morphColors=B.morphColors,X.morphTargetsCount=B.morphTargetsCount,X.numClippingPlanes=B.numClippingPlanes,X.numIntersection=B.numClipIntersection,X.vertexAlphas=B.vertexAlphas,X.vertexTangents=B.vertexTangents,X.toneMapping=B.toneMapping}function Ad(E,B,X,Y,z){B.isScene!==!0&&(B=ce),A.resetTextureUnits();const mt=B.fog,Pt=Y.isMeshStandardMaterial?B.environment:null,Bt=O===null?_.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:hr,zt=(Y.isMeshStandardMaterial?G:b).get(Y.envMap||Pt),te=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ne=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),kt=!!X.morphAttributes.position,pe=!!X.morphAttributes.normal,Pe=!!X.morphAttributes.color;let Ie=Vi;Y.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Ie=_.toneMapping);const yn=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,xe=yn!==void 0?yn.length:0,Vt=Rt.get(Y),ri=d.state.lights;if(dt===!0&&(Nt===!0||E!==w)){const Un=E===w&&Y.id===T;N.setState(Y,E,Un)}let _e=!1;Y.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==ri.state.version||Vt.outputColorSpace!==Bt||z.isBatchedMesh&&Vt.batching===!1||!z.isBatchedMesh&&Vt.batching===!0||z.isBatchedMesh&&Vt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Vt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Vt.instancing===!1||!z.isInstancedMesh&&Vt.instancing===!0||z.isSkinnedMesh&&Vt.skinning===!1||!z.isSkinnedMesh&&Vt.skinning===!0||z.isInstancedMesh&&Vt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Vt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Vt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Vt.instancingMorph===!1&&z.morphTexture!==null||Vt.envMap!==zt||Y.fog===!0&&Vt.fog!==mt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==N.numPlanes||Vt.numIntersection!==N.numIntersection)||Vt.vertexAlphas!==te||Vt.vertexTangents!==ne||Vt.morphTargets!==kt||Vt.morphNormals!==pe||Vt.morphColors!==Pe||Vt.toneMapping!==Ie||Vt.morphTargetsCount!==xe)&&(_e=!0):(_e=!0,Vt.__version=Y.version);let Fn=Vt.currentProgram;_e===!0&&(Fn=ca(Y,B,z));let ys=!1,En=!1,dr=!1;const Le=Fn.getUniforms(),jn=Vt.uniforms;if(yt.useProgram(Fn.program)&&(ys=!0,En=!0,dr=!0),Y.id!==T&&(T=Y.id,En=!0),ys||w!==E){yt.buffers.depth.getReversed()?(gt.copy(E.projectionMatrix),kp(gt),Gp(gt),Le.setValue(L,"projectionMatrix",gt)):Le.setValue(L,"projectionMatrix",E.projectionMatrix),Le.setValue(L,"viewMatrix",E.matrixWorldInverse);const Pi=Le.map.cameraPosition;Pi!==void 0&&Pi.setValue(L,Jt.setFromMatrixPosition(E.matrixWorld)),Ut.logarithmicDepthBuffer&&Le.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Le.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),w!==E&&(w=E,En=!0,dr=!0)}if(z.isSkinnedMesh){Le.setOptional(L,z,"bindMatrix"),Le.setOptional(L,z,"bindMatrixInverse");const Un=z.skeleton;Un&&(Un.boneTexture===null&&Un.computeBoneTexture(),Le.setValue(L,"boneTexture",Un.boneTexture,A))}z.isBatchedMesh&&(Le.setOptional(L,z,"batchingTexture"),Le.setValue(L,"batchingTexture",z._matricesTexture,A),Le.setOptional(L,z,"batchingIdTexture"),Le.setValue(L,"batchingIdTexture",z._indirectTexture,A),Le.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&Le.setValue(L,"batchingColorTexture",z._colorsTexture,A));const pr=X.morphAttributes;if((pr.position!==void 0||pr.normal!==void 0||pr.color!==void 0)&&vt.update(z,X,Fn),(En||Vt.receiveShadow!==z.receiveShadow)&&(Vt.receiveShadow=z.receiveShadow,Le.setValue(L,"receiveShadow",z.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(jn.envMap.value=zt,jn.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&B.environment!==null&&(jn.envMapIntensity.value=B.environmentIntensity),En&&(Le.setValue(L,"toneMappingExposure",_.toneMappingExposure),Vt.needsLights&&Cd(jn,dr),mt&&Y.fog===!0&&Et.refreshFogUniforms(jn,mt),Et.refreshMaterialUniforms(jn,Y,K,ft,d.state.transmissionRenderTarget[E.id]),to.upload(L,Eh(Vt),jn,A)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(to.upload(L,Eh(Vt),jn,A),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Le.setValue(L,"center",z.center),Le.setValue(L,"modelViewMatrix",z.modelViewMatrix),Le.setValue(L,"normalMatrix",z.normalMatrix),Le.setValue(L,"modelMatrix",z.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const Un=Y.uniformsGroups;for(let Pi=0,Ii=Un.length;Pi<Ii;Pi++){const Ah=Un[Pi];F.update(Ah,Fn),F.bind(Ah,Fn)}}return Fn}function Cd(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function Rd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(E,B,X){Rt.get(E.texture).__webglTexture=B,Rt.get(E.depthTexture).__webglTexture=X;const Y=Rt.get(E);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=X===void 0,Y.__autoAllocateDepthBuffer||ct.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,B){const X=Rt.get(E);X.__webglFramebuffer=B,X.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,X=0){O=E,C=B,I=X;let Y=!0,z=null,mt=!1,Pt=!1;if(E){const zt=Rt.get(E);if(zt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(L.FRAMEBUFFER,null),Y=!1;else if(zt.__webglFramebuffer===void 0)A.setupRenderTarget(E);else if(zt.__hasExternalTextures)A.rebindTextures(E,Rt.get(E.texture).__webglTexture,Rt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const kt=E.depthTexture;if(zt.__boundDepthTexture!==kt){if(kt!==null&&Rt.has(kt)&&(E.width!==kt.image.width||E.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(E)}}const te=E.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(Pt=!0);const ne=Rt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ne[B])?z=ne[B][X]:z=ne[B],mt=!0):E.samples>0&&A.useMultisampledRTT(E)===!1?z=Rt.get(E).__webglMultisampledFramebuffer:Array.isArray(ne)?z=ne[X]:z=ne,D.copy(E.viewport),H.copy(E.scissor),W=E.scissorTest}else D.copy(Lt).multiplyScalar(K).floor(),H.copy(Zt).multiplyScalar(K).floor(),W=fe;if(yt.bindFramebuffer(L.FRAMEBUFFER,z)&&Y&&yt.drawBuffers(E,z),yt.viewport(D),yt.scissor(H),yt.setScissorTest(W),mt){const zt=Rt.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+B,zt.__webglTexture,X)}else if(Pt){const zt=Rt.get(E.texture),te=B||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,zt.__webglTexture,X||0,te)}T=-1},this.readRenderTargetPixels=function(E,B,X,Y,z,mt,Pt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=Rt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Pt!==void 0&&(Bt=Bt[Pt]),Bt){yt.bindFramebuffer(L.FRAMEBUFFER,Bt);try{const zt=E.texture,te=zt.format,ne=zt.type;if(!Ut.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ut.textureTypeReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-Y&&X>=0&&X<=E.height-z&&L.readPixels(B,X,Y,z,Gt.convert(te),Gt.convert(ne),mt)}finally{const zt=O!==null?Rt.get(O).__webglFramebuffer:null;yt.bindFramebuffer(L.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(E,B,X,Y,z,mt,Pt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=Rt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Pt!==void 0&&(Bt=Bt[Pt]),Bt){const zt=E.texture,te=zt.format,ne=zt.type;if(!Ut.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ut.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=E.width-Y&&X>=0&&X<=E.height-z){yt.bindFramebuffer(L.FRAMEBUFFER,Bt);const kt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,kt),L.bufferData(L.PIXEL_PACK_BUFFER,mt.byteLength,L.STREAM_READ),L.readPixels(B,X,Y,z,Gt.convert(te),Gt.convert(ne),0);const pe=O!==null?Rt.get(O).__webglFramebuffer:null;yt.bindFramebuffer(L.FRAMEBUFFER,pe);const Pe=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await zp(L,Pe,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,kt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,mt),L.deleteBuffer(kt),L.deleteSync(Pe),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,B=null,X=0){E.isTexture!==!0&&(Pr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,E=arguments[1]);const Y=Math.pow(2,-X),z=Math.floor(E.image.width*Y),mt=Math.floor(E.image.height*Y),Pt=B!==null?B.x:0,Bt=B!==null?B.y:0;A.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,Pt,Bt,z,mt),yt.unbindTexture()},this.copyTextureToTexture=function(E,B,X=null,Y=null,z=0){E.isTexture!==!0&&(Pr("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,E=arguments[1],B=arguments[2],z=arguments[3]||0,X=null);let mt,Pt,Bt,zt,te,ne,kt,pe,Pe;const Ie=E.isCompressedTexture?E.mipmaps[z]:E.image;X!==null?(mt=X.max.x-X.min.x,Pt=X.max.y-X.min.y,Bt=X.isBox3?X.max.z-X.min.z:1,zt=X.min.x,te=X.min.y,ne=X.isBox3?X.min.z:0):(mt=Ie.width,Pt=Ie.height,Bt=Ie.depth||1,zt=0,te=0,ne=0),Y!==null?(kt=Y.x,pe=Y.y,Pe=Y.z):(kt=0,pe=0,Pe=0);const yn=Gt.convert(B.format),xe=Gt.convert(B.type);let Vt;B.isData3DTexture?(A.setTexture3D(B,0),Vt=L.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(A.setTexture2DArray(B,0),Vt=L.TEXTURE_2D_ARRAY):(A.setTexture2D(B,0),Vt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,B.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,B.unpackAlignment);const ri=L.getParameter(L.UNPACK_ROW_LENGTH),_e=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Fn=L.getParameter(L.UNPACK_SKIP_PIXELS),ys=L.getParameter(L.UNPACK_SKIP_ROWS),En=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ie.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ie.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,zt),L.pixelStorei(L.UNPACK_SKIP_ROWS,te),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ne);const dr=E.isDataArrayTexture||E.isData3DTexture,Le=B.isDataArrayTexture||B.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const jn=Rt.get(E),pr=Rt.get(B),Un=Rt.get(jn.__renderTarget),Pi=Rt.get(pr.__renderTarget);yt.bindFramebuffer(L.READ_FRAMEBUFFER,Un.__webglFramebuffer),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Pi.__webglFramebuffer);for(let Ii=0;Ii<Bt;Ii++)dr&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Rt.get(E).__webglTexture,z,ne+Ii),E.isDepthTexture?(Le&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Rt.get(B).__webglTexture,z,Pe+Ii),L.blitFramebuffer(zt,te,mt,Pt,kt,pe,mt,Pt,L.DEPTH_BUFFER_BIT,L.NEAREST)):Le?L.copyTexSubImage3D(Vt,z,kt,pe,Pe+Ii,zt,te,mt,Pt):L.copyTexSubImage2D(Vt,z,kt,pe,Pe+Ii,zt,te,mt,Pt);yt.bindFramebuffer(L.READ_FRAMEBUFFER,null),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Le?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(Vt,z,kt,pe,Pe,mt,Pt,Bt,yn,xe,Ie.data):B.isCompressedArrayTexture?L.compressedTexSubImage3D(Vt,z,kt,pe,Pe,mt,Pt,Bt,yn,Ie.data):L.texSubImage3D(Vt,z,kt,pe,Pe,mt,Pt,Bt,yn,xe,Ie):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,z,kt,pe,mt,Pt,yn,xe,Ie.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,z,kt,pe,Ie.width,Ie.height,yn,Ie.data):L.texSubImage2D(L.TEXTURE_2D,z,kt,pe,mt,Pt,yn,xe,Ie);L.pixelStorei(L.UNPACK_ROW_LENGTH,ri),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,_e),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Fn),L.pixelStorei(L.UNPACK_SKIP_ROWS,ys),L.pixelStorei(L.UNPACK_SKIP_IMAGES,En),z===0&&B.generateMipmaps&&L.generateMipmap(Vt),yt.unbindTexture()},this.copyTextureToTexture3D=function(E,B,X=null,Y=null,z=0){return E.isTexture!==!0&&(Pr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,Y=arguments[1]||null,E=arguments[2],B=arguments[3],z=arguments[4]||0),Pr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,B,X,Y,z)},this.initRenderTarget=function(E){Rt.get(E).__webglFramebuffer===void 0&&A.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?A.setTextureCube(E,0):E.isData3DTexture?A.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?A.setTexture2DArray(E,0):A.setTexture2D(E,0),yt.unbindTexture()},this.resetState=function(){C=0,I=0,O=null,yt.reset(),Kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}}class ta{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new It(t),this.density=e}clone(){return new ta(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class jc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new It(t),this.near=e,this.far=n}clone(){return new jc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Jx extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Kx{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=mc,this.updateRanges=[],this.version=0,this.uuid=ti()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const fn=new R;class ro{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Hn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=be(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Hn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Hn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Hn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Hn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array),r=be(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ve(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ro(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ao extends Yi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new It(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Os;const _r=new R,Ns=new R,Fs=new R,Bs=new ht,yr=new ht,Gu=new le,Ia=new R,Mr=new R,La=new R,Tf=new ht,ml=new ht,Af=new ht;class vc extends Xe{constructor(t=new ao){if(super(),this.isSprite=!0,this.type="Sprite",Os===void 0){Os=new Re;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Kx(e,5);Os.setIndex([0,1,2,0,2,3]),Os.setAttribute("position",new ro(n,3,0,!1)),Os.setAttribute("uv",new ro(n,2,3,!1))}this.geometry=Os,this.material=t,this.center=new ht(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ns.setFromMatrixScale(this.matrixWorld),Gu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Fs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ns.multiplyScalar(-Fs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Ua(Ia.set(-.5,-.5,0),Fs,a,Ns,s,r),Ua(Mr.set(.5,-.5,0),Fs,a,Ns,s,r),Ua(La.set(.5,.5,0),Fs,a,Ns,s,r),Tf.set(0,0),ml.set(1,0),Af.set(1,1);let o=t.ray.intersectTriangle(Ia,Mr,La,!1,_r);if(o===null&&(Ua(Mr.set(-.5,.5,0),Fs,a,Ns,s,r),ml.set(0,1),o=t.ray.intersectTriangle(Ia,La,Mr,!1,_r),o===null))return;const l=t.ray.origin.distanceTo(_r);l<t.near||l>t.far||e.push({distance:l,point:_r.clone(),uv:On.getInterpolation(_r,Ia,Mr,La,Tf,ml,Af,new ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ua(i,t,e,n,s,r){Bs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(yr.x=r*Bs.x-s*Bs.y,yr.y=s*Bs.x+r*Bs.y):yr.copy(Bs),i.copy(t),i.x+=yr.x,i.y+=yr.y,i.applyMatrix4(Gu)}class Qx extends nn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=In,h=In,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Cf extends Ve{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const zs=new le,Rf=new le,Da=[],Pf=new vs,t_=new le,Sr=new et,br=new xs;class Bi extends et{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Cf(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,t_)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zs),Pf.copy(t.boundingBox).applyMatrix4(zs),this.boundingBox.union(Pf)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zs),br.copy(t.boundingSphere).applyMatrix4(zs),this.boundingSphere.union(br)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Sr.geometry=this.geometry,Sr.material=this.material,Sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),br.copy(this.boundingSphere),br.applyMatrix4(n),t.ray.intersectsSphere(br)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zs),Rf.multiplyMatrices(n,zs),Sr.matrixWorld=Rf,Sr.raycast(t,Da);for(let a=0,o=Da.length;a<o;a++){const l=Da[a];l.instanceId=r,l.object=this,e.push(l)}Da.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Cf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qx(new Float32Array(s*this.count),s,this.count,Gc,Kn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Vu extends Yi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new It(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const oo=new R,lo=new R,If=new le,wr=new bo,Oa=new xs,gl=new R,Lf=new R;class e_ extends Xe{constructor(t=new Re,e=new Vu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)oo.fromBufferAttribute(e,s-1),lo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=oo.distanceTo(lo);t.setAttribute("lineDistance",new he(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(s),Oa.radius+=r,t.ray.intersectsSphere(Oa)===!1)return;If.copy(s).invert(),wr.copy(t.ray).applyMatrix4(If);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=c){const d=h.getX(v),M=h.getX(v+1),y=Na(this,t,wr,l,d,M);y&&e.push(y)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(p),d=Na(this,t,wr,l,v,m);d&&e.push(d)}}else{const p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=c){const d=Na(this,t,wr,l,v,v+1);d&&e.push(d)}if(this.isLineLoop){const v=Na(this,t,wr,l,g-1,p);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Na(i,t,e,n,s,r){const a=i.geometry.attributes.position;if(oo.fromBufferAttribute(a,s),lo.fromBufferAttribute(a,r),e.distanceSqToSegment(oo,lo,gl,Lf)>n)return;gl.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(gl);if(!(l<t.near||l>t.far))return{distance:l,point:Lf.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}class Hr extends Yi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Uf=new le,xc=new bo,Fa=new xs,Ba=new R;class Wr extends Xe{constructor(t=new Re,e=new Hr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(s),Fa.radius+=r,t.ray.intersectsSphere(Fa)===!1)return;Uf.copy(s).invert(),xc.copy(t.ray).applyMatrix4(Uf);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){const u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=u,v=p;g<v;g++){const m=c.getX(g);Ba.fromBufferAttribute(f,m),Df(Ba,m,l,s,t,e,this)}}else{const u=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let g=u,v=p;g<v;g++)Ba.fromBufferAttribute(f,g),Df(Ba,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Df(i,t,e,n,s,r,a){const o=xc.distanceSqToPoint(i);if(o<e){const l=new R;xc.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class bn extends nn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ii{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],u=n[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ht:new R);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new R,s=[],r=[],a=[],o=new R,l=new le;for(let p=0;p<=t;p++){const g=p/t;s[p]=this.getTangentAt(g,new R)}r[0]=new R,a[0]=new R;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Ke(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Ke(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Zc extends ii{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ht){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*f+this.aX,c=u*f+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class n_ extends Zc{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Jc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,p*=h,s(a,o,u,p)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const za=new R,vl=new Jc,xl=new Jc,_l=new Jc;class Xr extends ii{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new R){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(za.subVectors(s[0],s[1]).add(s[0]),c=za);const f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(za.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=za),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(f),p),v=Math.pow(f.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),vl.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,v,m),xl.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,v,m),_l.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(vl.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),xl.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),_l.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(vl.calc(l),xl.calc(l),_l.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Of(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function i_(i,t){const e=1-i;return e*e*t}function s_(i,t){return 2*(1-i)*i*t}function r_(i,t){return i*i*t}function Nr(i,t,e,n){return i_(i,t)+s_(i,e)+r_(i,n)}function a_(i,t){const e=1-i;return e*e*e*t}function o_(i,t){const e=1-i;return 3*e*e*i*t}function l_(i,t){return 3*(1-i)*i*i*t}function c_(i,t){return i*i*i*t}function Fr(i,t,e,n,s){return a_(i,t)+o_(i,e)+l_(i,n)+c_(i,s)}class Hu extends ii{constructor(t=new ht,e=new ht,n=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ht){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fr(t,s.x,r.x,a.x,o.x),Fr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class h_ extends ii{constructor(t=new R,e=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new R){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fr(t,s.x,r.x,a.x,o.x),Fr(t,s.y,r.y,a.y,o.y),Fr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Wu extends ii{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class f_ extends ii{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xu extends ii{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Nr(t,s.x,r.x,a.x),Nr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Eo extends ii{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Nr(t,s.x,r.x,a.x),Nr(t,s.y,r.y,a.y),Nr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qu extends ii{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Of(o,l.x,c.x,h.x,f.x),Of(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ht().fromArray(s))}return this}}var co=Object.freeze({__proto__:null,ArcCurve:n_,CatmullRomCurve3:Xr,CubicBezierCurve:Hu,CubicBezierCurve3:h_,EllipseCurve:Zc,LineCurve:Wu,LineCurve3:f_,QuadraticBezierCurve:Xu,QuadraticBezierCurve3:Eo,SplineCurve:qu});class u_ extends ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new co[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new co[s.type]().fromJSON(s))}return this}}class ho extends u_{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Wu(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Xu(this.currentPoint.clone(),new ht(t,e),new ht(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new Hu(this.currentPoint.clone(),new ht(t,e),new ht(n,s),new ht(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new qu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new Zc(t,e,n,s,r,a,o,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Kc extends Re{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ke(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,f=new R,u=new ht,p=new R,g=new R,v=new R;let m=0,d=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,d=t[M+1].y-t[M].y,p.x=d*1,p.y=-m,p.z=d*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[M+1].x-t[M].x,d=t[M+1].y-t[M].y,p.x=d*1,p.y=-m,p.z=d*0,g.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(g)}for(let M=0;M<=e;M++){const y=n+M*h*s,_=Math.sin(y),U=Math.cos(y);for(let C=0;C<=t.length-1;C++){f.x=t[C].x*_,f.y=t[C].y,f.z=t[C].x*U,a.push(f.x,f.y,f.z),u.x=M/e,u.y=C/(t.length-1),o.push(u.x,u.y);const I=l[3*C+0]*_,O=l[3*C+1],T=l[3*C+0]*U;c.push(I,O,T)}}for(let M=0;M<e;M++)for(let y=0;y<t.length-1;y++){const _=y+M*t.length,U=_,C=_+t.length,I=_+t.length+1,O=_+1;r.push(U,C,O),r.push(I,O,C)}this.setIndex(r),this.setAttribute("position",new he(a,3)),this.setAttribute("uv",new he(o,2)),this.setAttribute("normal",new he(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kc(t.points,t.segments,t.phiStart,t.phiLength)}}class Qc extends Kc{constructor(t=1,e=1,n=4,s=8){const r=new ho;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new Qc(t.radius,t.length,t.capSegments,t.radialSegments)}}class bi extends Re{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new R,h=new ht;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){const p=n+f/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new he(a,3)),this.setAttribute("normal",new he(o,3)),this.setAttribute("uv",new he(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bi(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class en extends Re{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],u=[],p=[];let g=0;const v=[],m=n/2;let d=0;M(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new he(f,3)),this.setAttribute("normal",new he(u,3)),this.setAttribute("uv",new he(p,2));function M(){const _=new R,U=new R;let C=0;const I=(e-t)/n;for(let O=0;O<=r;O++){const T=[],w=O/r,D=w*(e-t)+t;for(let H=0;H<=s;H++){const W=H/s,j=W*l+o,st=Math.sin(j),J=Math.cos(j);U.x=D*st,U.y=-w*n+m,U.z=D*J,f.push(U.x,U.y,U.z),_.set(st,I,J).normalize(),u.push(_.x,_.y,_.z),p.push(W,1-w),T.push(g++)}v.push(T)}for(let O=0;O<s;O++)for(let T=0;T<r;T++){const w=v[T][O],D=v[T+1][O],H=v[T+1][O+1],W=v[T][O+1];(t>0||T!==0)&&(h.push(w,D,W),C+=3),(e>0||T!==r-1)&&(h.push(D,H,W),C+=3)}c.addGroup(d,C,0),d+=C}function y(_){const U=g,C=new ht,I=new R;let O=0;const T=_===!0?t:e,w=_===!0?1:-1;for(let H=1;H<=s;H++)f.push(0,m*w,0),u.push(0,w,0),p.push(.5,.5),g++;const D=g;for(let H=0;H<=s;H++){const j=H/s*l+o,st=Math.cos(j),J=Math.sin(j);I.x=T*J,I.y=m*w,I.z=T*st,f.push(I.x,I.y,I.z),u.push(0,w,0),C.x=st*.5+.5,C.y=J*.5*w+.5,p.push(C.x,C.y),g++}for(let H=0;H<s;H++){const W=U+H,j=D+H;_===!0?h.push(j,j+1,W):h.push(j+1,j,W),O+=3}c.addGroup(d,O,_===!0?1:2),d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new en(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Sn extends en{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Sn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class To extends Re{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(r.slice(),3)),this.setAttribute("uv",new he(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const y=new R,_=new R,U=new R;for(let C=0;C<e.length;C+=3)p(e[C+0],y),p(e[C+1],_),p(e[C+2],U),l(y,_,U,M)}function l(M,y,_,U){const C=U+1,I=[];for(let O=0;O<=C;O++){I[O]=[];const T=M.clone().lerp(_,O/C),w=y.clone().lerp(_,O/C),D=C-O;for(let H=0;H<=D;H++)H===0&&O===C?I[O][H]=T:I[O][H]=T.clone().lerp(w,H/D)}for(let O=0;O<C;O++)for(let T=0;T<2*(C-O)-1;T++){const w=Math.floor(T/2);T%2===0?(u(I[O][w+1]),u(I[O+1][w]),u(I[O][w])):(u(I[O][w+1]),u(I[O+1][w+1]),u(I[O+1][w]))}}function c(M){const y=new R;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(M),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){const M=new R;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];const _=m(M)/2/Math.PI+.5,U=d(M)/Math.PI+.5;a.push(_,1-U)}g(),f()}function f(){for(let M=0;M<a.length;M+=6){const y=a[M+0],_=a[M+2],U=a[M+4],C=Math.max(y,_,U),I=Math.min(y,_,U);C>.9&&I<.1&&(y<.2&&(a[M+0]+=1),_<.2&&(a[M+2]+=1),U<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function p(M,y){const _=M*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function g(){const M=new R,y=new R,_=new R,U=new R,C=new ht,I=new ht,O=new ht;for(let T=0,w=0;T<r.length;T+=9,w+=6){M.set(r[T+0],r[T+1],r[T+2]),y.set(r[T+3],r[T+4],r[T+5]),_.set(r[T+6],r[T+7],r[T+8]),C.set(a[w+0],a[w+1]),I.set(a[w+2],a[w+3]),O.set(a[w+4],a[w+5]),U.copy(M).add(y).add(_).divideScalar(3);const D=m(U);v(C,w+0,M,D),v(I,w+2,y,D),v(O,w+4,_,D)}}function v(M,y,_,U){U<0&&M.x===1&&(a[y]=M.x-1),_.x===0&&_.z===0&&(a[y]=U/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function d(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new To(t.vertices,t.indices,t.radius,t.details)}}class qr extends ho{constructor(t){super(t),this.uuid=ti(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new ho().fromJSON(s))}return this}}const d_={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Yu(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,f,u,p;if(n&&(r=x_(i,t,r,e)),i.length>80*e){o=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)f=i[g],u=i[g+1],f<o&&(o=f),u<l&&(l=u),f>c&&(c=f),u>h&&(h=u);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Yr(r,a,e,o,l,p,0),a}};function Yu(i,t,e,n,s){let r,a;if(s===R_(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Nf(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Nf(r,i[r],i[r+1],a);return a&&Ao(a,a.next)&&(jr(a),a=a.next),a}function us(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ao(e,e.next)||Oe(e.prev,e,e.next)===0)){if(jr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Yr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&b_(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?m_(i,n,s,r):p_(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),jr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=g_(us(i),t,e),Yr(i,t,e,n,s,r,2)):a===2&&v_(i,t,e,n,s,r):Yr(us(i),t,e,n,s,r,1);break}}}function p_(i){const t=i.prev,e=i,n=i.next;if(Oe(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,f=o<l?o<c?o:c:l<c?l:c,u=s>r?s>a?s:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=p&&Ws(s,o,r,l,a,c,g.x,g.y)&&Oe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function m_(i,t,e,n){const s=i.prev,r=i,a=i.next;if(Oe(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,p=o<l?o<c?o:c:l<c?l:c,g=h<f?h<u?h:u:f<u?f:u,v=o>l?o>c?o:c:l>c?l:c,m=h>f?h>u?h:u:f>u?f:u,d=_c(p,g,t,e,n),M=_c(v,m,t,e,n);let y=i.prevZ,_=i.nextZ;for(;y&&y.z>=d&&_&&_.z<=M;){if(y.x>=p&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Ws(o,h,l,f,c,u,y.x,y.y)&&Oe(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=p&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Ws(o,h,l,f,c,u,_.x,_.y)&&Oe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=d;){if(y.x>=p&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Ws(o,h,l,f,c,u,y.x,y.y)&&Oe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=M;){if(_.x>=p&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Ws(o,h,l,f,c,u,_.x,_.y)&&Oe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function g_(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!Ao(s,r)&&$u(s,n,n.next,r)&&$r(s,r)&&$r(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),jr(n),jr(n.next),n=i=r),n=n.next}while(n!==i);return us(n)}function v_(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&T_(a,o)){let l=ju(a,o);a=us(a,a.next),l=us(l,l.next),Yr(a,t,e,n,s,r,0),Yr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function x_(i,t,e,n){const s=[];let r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Yu(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(E_(c));for(s.sort(__),r=0;r<s.length;r++)e=y_(s[r],e);return e}function __(i,t){return i.x-t.x}function y_(i,t){const e=M_(i,t);if(!e)return t;const n=ju(e,i);return us(n,n.next),us(e,e.next)}function M_(i,t){let e=t,n=-1/0,s;const r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const u=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;const o=s,l=s.x,c=s.y;let h=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Ws(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(f=Math.abs(a-e.y)/(r-e.x),$r(e,i)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&S_(s,e)))&&(s=e,h=f)),e=e.next;while(e!==o);return s}function S_(i,t){return Oe(i.prev,i,t.prev)<0&&Oe(t.next,i,i.next)<0}function b_(i,t,e,n){let s=i;do s.z===0&&(s.z=_c(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,w_(s)}function w_(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function _c(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function E_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ws(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function T_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!A_(i,t)&&($r(i,t)&&$r(t,i)&&C_(i,t)&&(Oe(i.prev,i,t.prev)||Oe(i,t.prev,t))||Ao(i,t)&&Oe(i.prev,i,i.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ao(i,t){return i.x===t.x&&i.y===t.y}function $u(i,t,e,n){const s=Ga(Oe(i,t,e)),r=Ga(Oe(i,t,n)),a=Ga(Oe(e,n,i)),o=Ga(Oe(e,n,t));return!!(s!==r&&a!==o||s===0&&ka(i,e,t)||r===0&&ka(i,n,t)||a===0&&ka(e,i,n)||o===0&&ka(e,t,n))}function ka(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ga(i){return i>0?1:i<0?-1:0}function A_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&$u(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function $r(i,t){return Oe(i.prev,i,i.next)<0?Oe(i,t,i.next)>=0&&Oe(i,i.prev,t)>=0:Oe(i,t,i.prev)<0||Oe(i,i.next,t)<0}function C_(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ju(i,t){const e=new yc(i.i,i.x,i.y),n=new yc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Nf(i,t,e,n){const s=new yc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function jr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function R_(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Hi{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Hi.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Ff(t),Bf(n,t);let a=t.length;e.forEach(Ff);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Bf(n,e[l]);const o=d_.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Ff(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Bf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Co extends Re{constructor(t=new qr([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new he(s,3)),this.setAttribute("uv",new he(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const d=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:P_;let y,_=!1,U,C,I,O;d&&(y=d.getSpacedPoints(h),_=!0,u=!1,U=d.computeFrenetFrames(h,!1),C=new R,I=new R,O=new R),u||(m=0,p=0,g=0,v=0);const T=o.extractPoints(c);let w=T.shape;const D=T.holes;if(!Hi.isClockWise(w)){w=w.reverse();for(let ot=0,ut=D.length;ot<ut;ot++){const L=D[ot];Hi.isClockWise(L)&&(D[ot]=L.reverse())}}const W=Hi.triangulateShape(w,D),j=w;for(let ot=0,ut=D.length;ot<ut;ot++){const L=D[ot];w=w.concat(L)}function st(ot,ut,L){return ut||console.error("THREE.ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(ut,L)}const J=w.length,ft=W.length;function K(ot,ut,L){let Ft,ct,Ut;const yt=ot.x-ut.x,$t=ot.y-ut.y,Rt=L.x-ot.x,A=L.y-ot.y,b=yt*yt+$t*$t,G=yt*A-$t*Rt;if(Math.abs(G)>Number.EPSILON){const Q=Math.sqrt(b),rt=Math.sqrt(Rt*Rt+A*A),tt=ut.x-$t/Q,Dt=ut.y+yt/Q,Et=L.x-A/rt,P=L.y+Rt/rt,V=((Et-tt)*A-(P-Dt)*Rt)/(yt*A-$t*Rt);Ft=tt+yt*V-ot.x,ct=Dt+$t*V-ot.y;const N=Ft*Ft+ct*ct;if(N<=2)return new ht(Ft,ct);Ut=Math.sqrt(N/2)}else{let Q=!1;yt>Number.EPSILON?Rt>Number.EPSILON&&(Q=!0):yt<-Number.EPSILON?Rt<-Number.EPSILON&&(Q=!0):Math.sign($t)===Math.sign(A)&&(Q=!0),Q?(Ft=-$t,ct=yt,Ut=Math.sqrt(b)):(Ft=yt,ct=$t,Ut=Math.sqrt(b/2))}return new ht(Ft/Ut,ct/Ut)}const St=[];for(let ot=0,ut=j.length,L=ut-1,Ft=ot+1;ot<ut;ot++,L++,Ft++)L===ut&&(L=0),Ft===ut&&(Ft=0),St[ot]=K(j[ot],j[L],j[Ft]);const Ct=[];let Lt,Zt=St.concat();for(let ot=0,ut=D.length;ot<ut;ot++){const L=D[ot];Lt=[];for(let Ft=0,ct=L.length,Ut=ct-1,yt=Ft+1;Ft<ct;Ft++,Ut++,yt++)Ut===ct&&(Ut=0),yt===ct&&(yt=0),Lt[Ft]=K(L[Ft],L[Ut],L[yt]);Ct.push(Lt),Zt=Zt.concat(Lt)}for(let ot=0;ot<m;ot++){const ut=ot/m,L=p*Math.cos(ut*Math.PI/2),Ft=g*Math.sin(ut*Math.PI/2)+v;for(let ct=0,Ut=j.length;ct<Ut;ct++){const yt=st(j[ct],St[ct],Ft);gt(yt.x,yt.y,-L)}for(let ct=0,Ut=D.length;ct<Ut;ct++){const yt=D[ct];Lt=Ct[ct];for(let $t=0,Rt=yt.length;$t<Rt;$t++){const A=st(yt[$t],Lt[$t],Ft);gt(A.x,A.y,-L)}}}const fe=g+v;for(let ot=0;ot<J;ot++){const ut=u?st(w[ot],Zt[ot],fe):w[ot];_?(I.copy(U.normals[0]).multiplyScalar(ut.x),C.copy(U.binormals[0]).multiplyScalar(ut.y),O.copy(y[0]).add(I).add(C),gt(O.x,O.y,O.z)):gt(ut.x,ut.y,0)}for(let ot=1;ot<=h;ot++)for(let ut=0;ut<J;ut++){const L=u?st(w[ut],Zt[ut],fe):w[ut];_?(I.copy(U.normals[ot]).multiplyScalar(L.x),C.copy(U.binormals[ot]).multiplyScalar(L.y),O.copy(y[ot]).add(I).add(C),gt(O.x,O.y,O.z)):gt(L.x,L.y,f/h*ot)}for(let ot=m-1;ot>=0;ot--){const ut=ot/m,L=p*Math.cos(ut*Math.PI/2),Ft=g*Math.sin(ut*Math.PI/2)+v;for(let ct=0,Ut=j.length;ct<Ut;ct++){const yt=st(j[ct],St[ct],Ft);gt(yt.x,yt.y,f+L)}for(let ct=0,Ut=D.length;ct<Ut;ct++){const yt=D[ct];Lt=Ct[ct];for(let $t=0,Rt=yt.length;$t<Rt;$t++){const A=st(yt[$t],Lt[$t],Ft);_?gt(A.x,A.y+y[h-1].y,y[h-1].x+L):gt(A.x,A.y,f+L)}}}nt(),dt();function nt(){const ot=s.length/3;if(u){let ut=0,L=J*ut;for(let Ft=0;Ft<ft;Ft++){const ct=W[Ft];qt(ct[2]+L,ct[1]+L,ct[0]+L)}ut=h+m*2,L=J*ut;for(let Ft=0;Ft<ft;Ft++){const ct=W[Ft];qt(ct[0]+L,ct[1]+L,ct[2]+L)}}else{for(let ut=0;ut<ft;ut++){const L=W[ut];qt(L[2],L[1],L[0])}for(let ut=0;ut<ft;ut++){const L=W[ut];qt(L[0]+J*h,L[1]+J*h,L[2]+J*h)}}n.addGroup(ot,s.length/3-ot,0)}function dt(){const ot=s.length/3;let ut=0;Nt(j,ut),ut+=j.length;for(let L=0,Ft=D.length;L<Ft;L++){const ct=D[L];Nt(ct,ut),ut+=ct.length}n.addGroup(ot,s.length/3-ot,1)}function Nt(ot,ut){let L=ot.length;for(;--L>=0;){const Ft=L;let ct=L-1;ct<0&&(ct=ot.length-1);for(let Ut=0,yt=h+m*2;Ut<yt;Ut++){const $t=J*Ut,Rt=J*(Ut+1),A=ut+Ft+$t,b=ut+ct+$t,G=ut+ct+Rt,Q=ut+Ft+Rt;Jt(A,b,G,Q)}}}function gt(ot,ut,L){l.push(ot),l.push(ut),l.push(L)}function qt(ot,ut,L){jt(ot),jt(ut),jt(L);const Ft=s.length/3,ct=M.generateTopUV(n,s,Ft-3,Ft-2,Ft-1);ce(ct[0]),ce(ct[1]),ce(ct[2])}function Jt(ot,ut,L,Ft){jt(ot),jt(ut),jt(Ft),jt(ut),jt(L),jt(Ft);const ct=s.length/3,Ut=M.generateSideWallUV(n,s,ct-6,ct-3,ct-2,ct-1);ce(Ut[0]),ce(Ut[1]),ce(Ut[3]),ce(Ut[1]),ce(Ut[2]),ce(Ut[3])}function jt(ot){s.push(l[ot*3+0]),s.push(l[ot*3+1]),s.push(l[ot*3+2])}function ce(ot){r.push(ot.x),r.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return I_(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new co[s.type]().fromJSON(s)),new Co(n,t.options)}}const P_={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ht(r,a),new ht(o,l),new ht(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],p=t[s*3+1],g=t[s*3+2],v=t[r*3],m=t[r*3+1],d=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ht(a,1-l),new ht(c,1-f),new ht(u,1-g),new ht(v,1-d)]:[new ht(o,1-l),new ht(h,1-f),new ht(p,1-g),new ht(m,1-d)]}};function I_(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class th extends To{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new th(t.radius,t.detail)}}class Ro extends To{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ro(t.radius,t.detail)}}class Xi extends Re{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let f=t;const u=(e-t)/s,p=new R,g=new ht;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const d=r+m/n*a;p.x=f*Math.cos(d),p.y=f*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}f+=u}for(let v=0;v<s;v++){const m=v*(n+1);for(let d=0;d<n;d++){const M=d+m,y=M,_=M+n+1,U=M+n+2,C=M+1;o.push(y,_,C),o.push(_,U,C)}}this.setIndex(o),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(c,3)),this.setAttribute("uv",new he(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xi(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class eh extends Re{constructor(t=new qr([new ht(0,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],a=[];let o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new he(s,3)),this.setAttribute("normal",new he(r,3)),this.setAttribute("uv",new he(a,2));function c(h){const f=s.length/3,u=h.extractPoints(e);let p=u.shape;const g=u.holes;Hi.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,d=g.length;m<d;m++){const M=g[m];Hi.isClockWise(M)===!0&&(g[m]=M.reverse())}const v=Hi.triangulateShape(p,g);for(let m=0,d=g.length;m<d;m++){const M=g[m];p=p.concat(M)}for(let m=0,d=p.length;m<d;m++){const M=p[m];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let m=0,d=v.length;m<d;m++){const M=v[m],y=M[0]+f,_=M[1]+f,U=M[2]+f;n.push(y,_,U),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return L_(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];n.push(a)}return new eh(n,t.curveSegments)}}function L_(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Xn extends Re{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],f=new R,u=new R,p=[],g=[],v=[],m=[];for(let d=0;d<=n;d++){const M=[],y=d/n;let _=0;d===0&&a===0?_=.5/e:d===n&&l===Math.PI&&(_=-.5/e);for(let U=0;U<=e;U++){const C=U/e;f.x=-t*Math.cos(s+C*r)*Math.sin(a+y*o),f.y=t*Math.cos(a+y*o),f.z=t*Math.sin(s+C*r)*Math.sin(a+y*o),g.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),m.push(C+_,1-y),M.push(c++)}h.push(M)}for(let d=0;d<n;d++)for(let M=0;M<e;M++){const y=h[d][M+1],_=h[d][M],U=h[d+1][M],C=h[d+1][M+1];(d!==0||a>0)&&p.push(y,_,C),(d!==n-1||l<Math.PI)&&p.push(_,U,C)}this.setIndex(p),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(v,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Po extends Re{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new R,f=new R,u=new R;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){const v=g/s*r,m=p/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),o.push(f.x,f.y,f.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){const v=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,d=(s+1)*(p-1)+g,M=(s+1)*p+g;a.push(v,m,M),a.push(m,d,M)}this.setIndex(a),this.setAttribute("position",new he(o,3)),this.setAttribute("normal",new he(l,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Po(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Qn extends Re{constructor(t=new Eo(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new R,l=new R,c=new ht;let h=new R;const f=[],u=[],p=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new he(f,3)),this.setAttribute("normal",new he(u,3)),this.setAttribute("uv",new he(p,2));function v(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),M(),d()}function m(y){h=t.getPointAt(y/e,h);const _=a.normals[y],U=a.binormals[y];for(let C=0;C<=s;C++){const I=C/s*Math.PI*2,O=Math.sin(I),T=-Math.cos(I);l.x=T*_.x+O*U.x,l.y=T*_.y+O*U.y,l.z=T*_.z+O*U.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function d(){for(let y=1;y<=e;y++)for(let _=1;_<=s;_++){const U=(s+1)*(y-1)+(_-1),C=(s+1)*y+(_-1),I=(s+1)*y+_,O=(s+1)*(y-1)+_;g.push(U,C,O),g.push(C,I,O)}}function M(){for(let y=0;y<=e;y++)for(let _=0;_<=s;_++)c.x=y/e,c.y=_/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Qn(new co[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Je extends Yi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bu,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const zf={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class U_{constructor(t,e,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){const f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){const p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}}const D_=new U_;class nh{constructor(t){this.manager=t!==void 0?t:D_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}nh.DEFAULT_MATERIAL_NAME="__DEFAULT";class O_ extends nh{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=zf.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o=Vr("img");function l(){h(),zf.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}}class N_ extends nh{constructor(t){super(t)}load(t,e,n,s){const r=new nn,a=new O_(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class ih extends Xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class F_ extends ih{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const yl=new le,kf=new R,Gf=new R;class Zu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yc,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;kf.setFromMatrixPosition(t.matrixWorld),e.position.copy(kf),Gf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gf),e.updateMatrixWorld(),yl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(yl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Vf=new le,Er=new R,Ml=new R;class B_ extends Zu{constructor(){super(new Cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ht(4,2),this._viewportCount=6,this._viewports=[new Te(2,1,1,1),new Te(0,1,1,1),new Te(3,1,1,1),new Te(1,1,1,1),new Te(3,0,1,1),new Te(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Er.setFromMatrixPosition(t.matrixWorld),n.position.copy(Er),Ml.copy(n.position),Ml.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ml),n.updateMatrixWorld(),s.makeTranslation(-Er.x,-Er.y,-Er.z),Vf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vf)}}class sr extends ih{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new B_}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class z_ extends Zu{constructor(){super(new Ou(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class sh extends ih{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new z_}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class k_{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Hf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Hf();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Hf(){return performance.now()}const Wf=new le;class G_{constructor(t,e,n=0,s=1/0){this.ray=new bo(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new qc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Wf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wf),this}intersectObject(t,e=!0,n=[]){return Mc(t,this,n,e),n.sort(Xf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Mc(t[s],this,n,e);return n.sort(Xf),n}}function Xf(i,t){return i.distance-t.distance}function Mc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Mc(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fc);const Xs=(i,t,e)=>{const n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);const s=new bn(n);return s.colorSpace=Ue,s},Ce=(()=>{let i=7;return()=>(i=i*16807%2147483647)/2147483647})();function Tr(i,t,e,n,s,r){i.strokeStyle=n;for(let a=0;a<s;a++){let o=Ce()*t,l=Ce()*e,c=Ce()*6.3;i.lineWidth=r*(.4+Ce()),i.beginPath(),i.moveTo(o,l);for(let h=0;h<40;h++)c+=(Ce()-.5)*.9,o+=Math.cos(c)*12,l+=Math.sin(c)*12,i.lineTo(o,l),Ce()<.05&&(i.lineWidth*=.7);i.stroke()}}function Ju(i,t,e,n,s=22){const r="ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗ◬☾⊙⌬";i.fillStyle=e,i.font=`bold ${s}px serif`,i.textAlign="center",i.textBaseline="middle";for(let a=0;a<n;a++)i.save(),i.rotate(a/n*6.283),i.fillText(r[a%r.length],0,-t),i.restore()}function Sl(i,t,e,n){const s=new Re,r=new Float32Array(t*3);for(let o=0;o<t;o++)r[o*3]=(Ce()-.5)*e,r[o*3+1]=Ce()*4,r[o*3+2]=(Ce()-.5)*e*.8;s.setAttribute("position",new Ve(r,3));const a=new Wr(s,new Hr({color:n,size:.06,transparent:!0,opacity:.8,blending:Ht,depthWrite:!1}));return i.add(a),o=>{for(let l=0;l<t;l++)r[l*3+1]+=o*(.25+l%5*.08),r[l*3]+=Math.sin(r[l*3+1]*2+l)*o*.05,r[l*3+1]>4&&(r[l*3+1]=0);s.attributes.position.needsUpdate=!0}}function bl(i,t,e,n){const s=Xs(256,256,(a,o,l)=>{for(let c=0;c<40;c++){const h=Ce()*o,f=Ce()*l,u=30+Ce()*60,p=a.createRadialGradient(h,f,0,h,f,u);p.addColorStop(0,"rgba(255,255,255,.25)"),p.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=p,a.fillRect(0,0,o,l)}});s.wrapS=s.wrapT=Ai;const r=new et(new ee(26,20),new Wt({map:s,color:t,transparent:!0,opacity:n,depthWrite:!1}));return r.rotation.x=-Math.PI/2,r.position.y=e,r.renderOrder=8,i.add(r),a=>{s.offset.set(a*.01,a*.006)}}function wl(i,t,e,n,s,r,a=.015,o=20){const l=Xs(256,256,h=>{h.translate(128,128),h.strokeStyle="#fff",h.shadowColor="#fff",h.shadowBlur=8,h.lineWidth=3,h.beginPath(),h.arc(0,0,120,0,7),h.stroke(),h.lineWidth=1.5,h.beginPath(),h.arc(0,0,96,0,7),h.stroke(),Ju(h,108,"#fff",o,16)}),c=new et(new ee(n*2,n*2),new Wt({map:l,color:s,transparent:!0,opacity:r,blending:Ht,depthWrite:!1}));return c.rotation.x=-Math.PI/2,c.position.set(t,a,e),c.renderOrder=3,i.add(c),c}function V_(i,t,e){const n=[],s=[];for(const r of["me","opp"])for(let a=0;a<5;a++)s.push(e(r,a));if(t.fog=new ta(i===2?395796:525578,.035),i===1){t.background=new It(459783);const r=Xs(1024,1024,(u,p,g)=>{u.fillStyle="#211a18",u.fillRect(0,0,p,g);for(let v=0;v<3e3;v++)u.fillStyle=`rgba(${60+Ce()*40},${50+Ce()*30},${45+Ce()*25},${Ce()*.25})`,u.fillRect(Ce()*p,Ce()*g,2+Ce()*8,2+Ce()*8);Tr(u,p,g,"rgba(0,0,0,.6)",40,3),Tr(u,p,g,"rgba(255,80,30,.35)",10,2),u.translate(p/2,g/2),u.strokeStyle="rgba(160,40,30,.55)",u.lineWidth=4,u.beginPath(),u.ellipse(0,0,470,400,0,0,7),u.stroke(),Ju(u,440,"rgba(200,70,40,.55)",36,26)}),a=new qr;for(let u=0;u<=11;u++){const p=u/11*6.283,g=1+(u%2?-.04:.03),v=Math.cos(p)*6.2*g,m=Math.sin(p)*5*g;u?a.lineTo(v,m):a.moveTo(v,m)}const o=new et(new Co(a,{depth:.5,bevelEnabled:!0,bevelSize:.12,bevelThickness:.1,bevelSegments:2}),new Je({map:r,roughness:.85,metalness:.15}));r.repeat.set(1/12.4,1/10),r.offset.set(.5,.5),o.rotation.x=-Math.PI/2,o.position.y=-.5,t.add(o);const l=new Je({color:14207144,roughness:.7}),c=new Je({color:2762276,roughness:.4,metalness:.9});for(let u=0;u<14;u++){const p=u/14*6.283+.1,g=new et(new Po(1.1,.07,6,14,2.2),l);g.position.set(Math.cos(p)*6.6,-.1,Math.sin(p)*5.4),g.rotation.y=-p,g.rotation.z=.3,t.add(g);const v=new et(new Sn(.08,.9,5),c);v.position.set(Math.cos(p+.22)*6.1,.35,Math.sin(p+.22)*4.9),t.add(v)}for(const u of s){const p=new et(new Xi(.52,.7,24),new Wt({color:16732192,transparent:!0,opacity:.55,blending:Ht,depthWrite:!1}));p.rotation.x=-Math.PI/2,p.scale.set(1,1.35,1),p.position.set(u.x,.011,u.z),t.add(p);const g=new et(new bi(.62,24),new Wt({color:328195,transparent:!0,opacity:.55,depthWrite:!1}));g.rotation.x=-Math.PI/2,g.scale.set(1,1.35,1),g.position.set(u.x,.008,u.z),t.add(g),n.push(v=>p.material.opacity=.4+.2*Math.sin(v*2+u.x))}for(const[u,p]of[[-5.6,3.2],[5.6,3.2],[-5.6,-3.2],[5.6,-3.2],[0,4.6],[0,-4.6]]){const g=new et(new en(.09,.11,.5,8),l);g.position.set(u,.25,p),t.add(g);const v=new et(new Xn(.07,8,8),new Wt({color:16752704}));v.position.set(u,.58,p),t.add(v);const m=new sr(16740400,2.2,5,1.6);m.position.set(u,.8,p),t.add(m),n.push(d=>{m.intensity=1.8+Math.sin(d*13+u)*.3+Math.sin(d*7.3+p)*.3,v.scale.y=1.2+Math.sin(d*11+u)*.3})}const h=Sl(t,160,14,16738858),f=bl(t,6955056,.25,.35);n.push((u,p)=>{h(p),f(u)})}if(i===2){t.background=new It(198157);const r=new ee(40,30,120,90),a=new et(r,new Je({color:661030,roughness:.15,metalness:.9}));a.rotation.x=-Math.PI/2,a.position.y=-.35,t.add(a);const o=r.attributes.position,l=o.array.slice();n.push(m=>{for(let d=0;d<o.count;d++){const M=l[d*3],y=l[d*3+1];o.array[d*3+2]=Math.sin(M*.6+m*.8)*.06+Math.cos(y*.7+m*.6)*.05}o.needsUpdate=!0,r.computeVertexNormals()});const c=new Je({color:1843760,roughness:.8,metalness:.2});for(const m of s){const d=new et(new en(.85,.55,.4,9),c);d.position.set(m.x,-.21,m.z),d.scale.z=1.25,t.add(d);const M=wl(t,m.x,m.z,.95,m.z>0?8376575:11563263,.55,.006);n.push(y=>{M.rotation.z+=.003,d.position.y=-.21+Math.sin(y*1.2+m.x)*.01})}const h=wl(t,0,0,3.2,6267135,.35,-.2,36),f=wl(t,0,0,5.2,9068799,.22,-.25,48);n.push(()=>{h.rotation.z-=.0015,f.rotation.z+=.001});const u=new et(new bi(2.2,48),new Wt({color:13623551,fog:!1}));u.position.set(-6,7,-16),t.add(u);const p=new sh(10139903,1.2);p.position.set(-6,8,-10),t.add(p);const g=Sl(t,120,14,9425151),v=bl(t,10137824,.15,.3);n.push((m,d)=>{g(d),v(m)})}if(i===3){t.background=new It(656389);const r=Xs(1024,1024,(d,M,y)=>{const _=d.createRadialGradient(M/2,y/2,50,M/2,y/2,620);_.addColorStop(0,"#3a1a1c"),_.addColorStop(1,"#120808"),d.fillStyle=_,d.fillRect(0,0,M,y);for(let U=0;U<2500;U++)d.fillStyle=`rgba(${90+Ce()*60},${30+Ce()*20},${30+Ce()*20},${Ce()*.15})`,d.beginPath(),d.arc(Ce()*M,Ce()*y,2+Ce()*10,0,7),d.fill();Tr(d,M,y,"rgba(20,0,0,.7)",50,4)}),a=Xs(1024,1024,(d,M,y)=>{d.fillStyle="#000",d.fillRect(0,0,M,y),d.shadowColor="#f30",d.shadowBlur=6,Tr(d,M,y,"rgba(255,60,30,.9)",26,2.5)}),o=new et(new bi(9,64),new Je({map:r,emissiveMap:a,emissive:16724e3,emissiveIntensity:.6,roughness:.6}));o.rotation.x=-Math.PI/2,o.scale.y=.8,t.add(o),n.push(d=>o.material.emissiveIntensity=.35+.35*Math.max(0,Math.sin(d*1.6))**3);const l=Xs(512,256,(d,M,y)=>{d.translate(M/2,y/2),d.fillStyle="#d8c8b0",d.beginPath(),d.ellipse(0,0,250,100,0,0,7),d.fill();const _=d.createRadialGradient(0,0,10,0,0,90);_.addColorStop(0,"#000"),_.addColorStop(.25,"#300"),_.addColorStop(.6,"#c02010"),_.addColorStop(1,"#ff8040"),d.fillStyle=_,d.beginPath(),d.arc(0,0,90,0,7),d.fill(),d.fillStyle="#000",d.beginPath(),d.ellipse(0,0,14,70,0,0,7),d.fill(),d.strokeStyle="#2a0808",d.lineWidth=14,d.beginPath(),d.ellipse(0,0,250,100,0,0,7),d.stroke(),Tr(d,0,0,"rgba(180,20,20,.5)",0,1)}),c=new et(new ee(3.4,1.7),new Wt({map:l,transparent:!0,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.y=.01,c.renderOrder=2,t.add(c);const h=new Je({color:3806744,roughness:.7}),f=new et(new Xn(1,24,12,0,6.283,0,1.2),h),u=f.clone();for(const[d,M]of[[f,1],[u,-1]])d.scale.set(1.8,.25,.5),d.position.set(0,-.05,M*.75),t.add(d);n.push(d=>{const M=.62+.12*Math.sin(d*.5);f.position.z=M+.1,u.position.z=-M-.1});for(const d of s){const M=new et(new Xi(.55,.66,7),new Wt({color:16726560,transparent:!0,opacity:.5,blending:Ht,depthWrite:!1}));M.rotation.x=-Math.PI/2,M.scale.set(1,1.35,1),M.position.set(d.x,.012,d.z),t.add(M),n.push(y=>M.material.opacity=.3+.3*Math.max(0,Math.sin(y*1.6))**2)}const p=new Je({color:16734752,emissive:16726544,emissiveIntensity:1.2,roughness:.3,metalness:.2});for(let d=0;d<10;d++){const M=d/10*6.283,y=new et(new Ro(.18),p);t.add(y),n.push(_=>{const U=M+_*.15;y.position.set(Math.cos(U)*6.4,1.2+Math.sin(_*1.3+d)*.25,Math.sin(U)*4.6),y.rotation.y=_*1.5+d})}const g=new sr(16728096,3,8);g.position.set(0,1.5,0),t.add(g);const v=Sl(t,140,14,16728096),m=bl(t,6295576,.3,.3);n.push((d,M)=>{v(M),m(d)})}return(r,a)=>n.forEach(o=>o(r,a))}function ks(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Re;let c=0;for(let h=0;h<i.length;++h){const f=i[h];let u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p])}if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0;const f=[];for(let u=0;u<i.length;++u){const p=i[u].index;for(let g=0;g<p.count;++g)f.push(p.getX(g)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(const h in r){const f=qf(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(const h in a){const f=a[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){const p=[];for(let v=0;v<a[h].length;++v)p.push(a[h][v][u]);const g=qf(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function qf(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new Ve(a,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const f=l/e;for(let u=0,p=h.count;u<p;u++)for(let g=0;g<e;g++){const v=h.getComponent(u,g);o.setComponent(u+f,g,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}let Sc=11;const ve=()=>(Sc=Sc*16807%2147483647)/2147483647,ie=(i,t)=>i+(t-i)*ve(),wi=(i,t,e,n=!0)=>{const s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);const r=new bn(s);return n&&(r.colorSpace=Ue),r.anisotropy=4,r},bc="#d8ccb0";function ls(i,t,e,n,s,r,a){for(let o=0;o<n;o++)i.fillStyle=s(),i.globalAlpha=ve()*r,i.beginPath(),i.arc(ve()*t,ve()*e,1+ve()*a,0,7),i.fill();i.globalAlpha=1}function fo(i,t,e,n,s,r,a){i.strokeStyle=s,i.shadowColor=a||"transparent",i.shadowBlur=a?8:0;for(let o=0;o<n;o++){let l=ve()*t,c=ve()*e,h=ve()*6.3;i.lineWidth=r*(.5+ve()),i.beginPath(),i.moveTo(l,c);for(let f=0;f<14;f++)h+=(ve()-.5)*1.1,l+=Math.cos(h)*ie(8,22),c+=Math.sin(h)*ie(8,22),i.lineTo(l,c);i.stroke()}i.shadowBlur=0}const H_=()=>{const i=wi(1024,1024,(t,e,n)=>{t.fillStyle="#15100e",t.fillRect(0,0,e,n),ls(t,e,n,5e3,()=>`rgb(${40+ve()*40},${30+ve()*25},${26+ve()*20})`,.35,9),ls(t,e,n,900,()=>"#050303",.6,14),ls(t,e,n,160,()=>bc,.5,2.5),fo(t,e,n,22,"#050202",3),fo(t,e,n,9,"rgba(255,60,30,.55)",1.6,"#f33")});return i.wrapS=i.wrapT=Ai,i.repeat.set(.12,.12),i},Yf=(i=1)=>{const t=wi(256,256,(e,n,s)=>{e.fillStyle=`rgb(${52*i},${48*i},${50*i})`,e.fillRect(0,0,n,s),ls(e,n,s,1800,()=>`rgb(${70*i+ve()*40},${66*i+ve()*36},${68*i+ve()*36})`,.3,4),ls(e,n,s,140,()=>"#26402c",.35,6),fo(e,n,s,7,"#0a090c",1.6)});return t.wrapS=t.wrapT=Ai,t},Va=(i,t="rgba(0,0,0,0)")=>wi(128,128,e=>{const n=e.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,i),n.addColorStop(1,t),e.fillStyle=n,e.fillRect(0,0,128,128)}),W_=()=>wi(256,330,(i,t,e)=>{i.fillStyle="#222126",i.fillRect(0,0,t,e),ls(i,t,e,1500,()=>`rgb(${60+ve()*40},${56+ve()*36},${62+ve()*36})`,.25,3),fo(i,t,e,4,"#07060a",1.5),i.strokeStyle="rgba(216,204,176,.75)",i.lineWidth=4,i.strokeRect(12,12,t-24,e-24),i.lineWidth=2,i.strokeRect(22,22,t-44,e-44);for(const[n,s,r,a]of[[22,22,1,1],[t-22,22,-1,1],[22,e-22,1,-1],[t-22,e-22,-1,-1]])i.beginPath(),i.moveTo(n,s+a*46),i.quadraticCurveTo(n,s,n+r*46,s),i.stroke(),i.beginPath(),i.arc(n+r*20,s+a*20,6,0,7),i.stroke();i.save(),i.translate(t/2,e/2),i.strokeStyle="rgba(176,24,40,.8)",i.shadowColor="#f33",i.shadowBlur=8,i.lineWidth=4,i.beginPath(),i.moveTo(-62,0),i.quadraticCurveTo(0,-48,62,0),i.quadraticCurveTo(0,48,-62,0),i.stroke(),i.beginPath(),i.arc(0,0,20,0,7),i.stroke(),i.fillStyle="#b01828",i.beginPath(),i.arc(0,0,8,0,7),i.fill(),i.lineWidth=2,i.beginPath();for(let n=0;n<12;n+=.2)i.lineTo(Math.cos(n)*(60+n*2.2),Math.sin(n)*(60+n*2.2)*0+0);i.stroke(),i.restore(),i.fillStyle="rgba(216,204,176,.6)",i.font="20px serif",i.textAlign="center";for(let n=0;n<7;n++)i.fillText("ᚠᚢᚦᚨᚱᚲᚷ"[n],34+n*((t-68)/6),e-38),i.fillText("ᛉᛊᛏᛒᛖᛗᛇ"[n],34+n*((t-68)/6),50)}),$f=()=>wi(512,512,(i,t,e)=>{i.fillStyle="#17090c",i.fillRect(0,0,t,e),ls(i,t,e,2500,()=>`rgb(${60+ve()*40},${28+ve()*20},${30+ve()*20})`,.25,4),i.save(),i.translate(256,256),i.strokeStyle=bc,i.lineWidth=6;for(const s of[236,212,160])i.beginPath(),i.arc(0,0,s,0,7),i.stroke(),i.lineWidth=3;i.font="bold 22px serif",i.fillStyle=bc,i.textAlign="center";for(let s=0;s<28;s++)i.save(),i.rotate(s/28*6.283),i.fillText("ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗ◬☾⊙⌬"[s%24],0,-186),i.restore();i.fillStyle="#220608",i.beginPath(),i.moveTo(-150,0),i.quadraticCurveTo(0,-150,150,0),i.quadraticCurveTo(0,150,-150,0),i.fill(),i.lineWidth=8,i.strokeStyle="#c8bca0",i.stroke();const n=i.createRadialGradient(0,0,10,0,0,92);n.addColorStop(0,"#ff9a60"),n.addColorStop(.45,"#e02a1c"),n.addColorStop(1,"#5a0510"),i.fillStyle=n,i.beginPath(),i.arc(0,0,92,0,7),i.fill(),i.strokeStyle="#ff6a40",i.lineWidth=2;for(let s=0;s<36;s++){const r=s/36*6.283;i.beginPath(),i.moveTo(Math.cos(r)*30,Math.sin(r)*30),i.lineTo(Math.cos(r)*90,Math.sin(r)*90),i.stroke()}i.restore()}),X_=()=>wi(128,256,i=>{i.fillStyle="#000",i.beginPath(),i.moveTo(64,6),i.quadraticCurveTo(112,128,64,250),i.quadraticCurveTo(16,128,64,6),i.fill()}),fi=i=>new Je(Object.assign({roughness:.9,metalness:.05},i)),q_=(i,t=.03)=>(i.rotation.y+=(ve()-.5)*t*2,i.position.y+=(ve()-.5)*.02,i);function Y_({scene:i,camera:t,COLS:e,ROW:n,padTex:s,CARD_W:r,CARD_H:a}){const o=[],l=new Mi;i.add(l);const c=P=>(l.add(P),P);i.background=new It(459786),i.fog=new ta(656648,.034),i.traverse(P=>{P.isHemisphereLight&&(P.color.set(6056594),P.groundColor.set(2363919),P.intensity=1.05),P.isDirectionalLight&&(P.color.set(11056344),P.intensity=.95)});const h=fi({map:Yf(),color:13157580}),f=fi({map:Yf(.7),color:11578036}),u=fi({color:1709592,roughness:.55,metalness:.85}),p=fi({color:13615780,roughness:.8}),g=new qr;g.moveTo(-20,-15),g.lineTo(20,-15),g.lineTo(20,14),g.lineTo(-20,14),g.closePath();const v=.52,m=.72,d=[];for(const P of["me","opp"])e.forEach(V=>{const N=n[P].tana;d.push({x:V,z:N,side:P});const k=new ho;k.moveTo(V-v,-(N-m)),k.lineTo(V+v,-(N-m)),k.lineTo(V+v,-(N+m)),k.lineTo(V-v,-(N+m)),k.closePath(),g.holes.push(k)});const M=H_(),y=c(new et(new eh(g),fi({map:M,roughness:1})));y.rotation.x=-Math.PI/2,y.position.y=-.002;const _=fi({color:1904396,side:vn,roughness:1}),U=Va("rgba(255,255,255,.55)"),C=wi(128,160,(P,V,N)=>{const k=P.createRadialGradient(64,90,4,64,90,80);k.addColorStop(0,"rgba(255,200,120,.9)"),k.addColorStop(.25,"rgba(255,70,25,.6)"),k.addColorStop(.7,"rgba(110,10,8,.12)"),k.addColorStop(1,"rgba(0,0,0,0)"),P.fillStyle=k,P.fillRect(0,0,V,N)});d.forEach((P,V)=>{const N=P.side==="me"?16742960:13641808;c(new et(new ze(v*2,.55,m*2),_)).position.set(P.x,-.275,P.z);const at=c(new et(new ee(v*2,m*2),new Wt({map:C,color:N,transparent:!0,blending:Ht,depthWrite:!1})));at.rotation.x=-Math.PI/2,at.position.set(P.x,-.5,P.z);const vt=c(new et(new ee(1.7,2.2),new Wt({map:U,color:N,transparent:!0,opacity:.15,blending:Ht,depthWrite:!1})));vt.rotation.x=-Math.PI/2,vt.position.set(P.x,.006,P.z);const lt=.11,Ot=.15;for(const[Gt,Kt,F,bt]of[[-v-lt/2,0,lt,m*2+lt*2],[v+lt/2,0,lt,m*2+lt*2],[0,-m-lt/2,v*2,lt],[0,m+lt/2,v*2,lt]]){const $=q_(c(new et(new ze(F,Ot,bt),h)),.035);$.position.x+=P.x+Gt,$.position.y+=Ot/2-.01,$.position.z+=P.z+Kt}o.push(Gt=>{const Kt=.75+.25*Math.sin(Gt*2.1+V*1.7)+.08*Math.sin(Gt*9+V);at.material.opacity=Kt*.38,vt.material.opacity=.035+.02*Kt})});const I=W_();for(const P of["me","opp"])e.forEach((V,N)=>{const k=n[P].occ,at=c(new et(new ee(.96,1.26),new Je({map:I,roughness:.8,emissive:2098184,emissiveMap:I,emissiveIntensity:.5})));at.rotation.x=-Math.PI/2,at.position.set(V,.004,k),P==="opp"&&(at.rotation.z=Math.PI);for(const[vt,lt,Ot,Gt]of[[-.455,0,.05,1.26],[.455,0,.05,1.26],[0,-.605,.96,.05],[0,.605,.96,.05]])c(new et(new ze(Ot,.04,Gt),f)).position.set(V+vt,.02,k+lt)});const O=[[4.3,n.me.tana,"MAZZO"],[4.3,n.me.occ,"OSSARIO"],[-4.3,n.me.tana,"TERRENO"],[-4.3,n.me.occ,"ABISSALE"],[-4.3,n.opp.tana,"MAZZO"],[-4.3,n.opp.occ,"OSSARIO"],[4.3,n.opp.tana,"TERRENO"],[4.3,n.opp.occ,"ABISSALE"]],T=(()=>{const P=new Xn(.1,8,6);P.scale(1,.95,1.05);const V=new ze(.11,.05,.09);return V.translate(0,-.1,.04),ks([P,V])})();for(const[P,V,N]of O){const k=c(new et(new en(.62,.68,.07,8),f));k.position.set(P,.03,V),k.rotation.y=.39;const at=c(new et(new ee(.8,1),new Wt({map:s(N),transparent:!0,opacity:.95,depthWrite:!1})));if(at.rotation.x=-Math.PI/2,at.position.set(P,.072,V),V<0&&(at.rotation.z=Math.PI),N==="OSSARIO")for(let vt=0;vt<7;vt++){const lt=vt/7*6.283,Ot=c(new et(T,p));Ot.position.set(P+Math.cos(lt)*.66,.1,V+Math.sin(lt)*.66),Ot.rotation.y=-lt+1.5}}const w=wi(512,512,P=>{P.translate(256,256),P.strokeStyle="#fff",P.shadowColor="#fff",P.shadowBlur=8,P.lineWidth=5,P.beginPath(),P.arc(0,0,240,0,7),P.stroke(),P.lineWidth=2.5,P.beginPath(),P.arc(0,0,214,0,7),P.stroke(),P.font="bold 28px serif",P.fillStyle="#fff",P.textAlign="center";for(let V=0;V<24;V++)P.save(),P.rotate(V/24*6.283),P.fillText("ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗ◬☾⊙⌬"[V],0,-222),P.restore();P.lineWidth=4,P.beginPath(),P.moveTo(-170,0),P.quadraticCurveTo(0,-110,170,0),P.quadraticCurveTo(0,110,-170,0),P.stroke(),P.beginPath(),P.arc(0,0,44,0,7),P.stroke(),P.fillStyle="#fff",P.beginPath(),P.ellipse(0,0,10,36,0,0,7),P.fill()}),D=c(new et(new ee(3.4,3.4),new Wt({map:w,color:16722480,transparent:!0,opacity:.5,blending:Ht,depthWrite:!1})));D.rotation.x=-Math.PI/2,D.position.y=.01,D.scale.y=1,o.push((P,V,N)=>{D.rotation.z+=V*(.12+N*3),D.material.opacity=.32+.14*Math.sin(P*1.8)+N*.5,D.scale.setScalar(1+N*.35)});const H=c(new Mi);H.position.set(0,0,-7.2),H.scale.setScalar(.74);for(let P=0;P<3;P++){const V=new et(new ze(6.6-P*.5,.22,1.6-P*.35),f);V.position.set(0,.11+P*.22,1.9-P*.1+P*.1),H.add(V)}const W=new et(new ze(5.6,3.3,3),h);W.position.y=.66+1.65,H.add(W);const j=new qr;j.moveTo(-3.1,0),j.lineTo(0,1.9),j.lineTo(3.1,0),j.closePath();const st=new et(new Co(j,{depth:3.4,bevelEnabled:!1}),fi({color:1710112,roughness:.7,metalness:.2}));st.position.set(0,3.96,-1.7),H.add(st);for(const P of[-2.7,-1.35,1.35,2.7]){const V=new et(new en(.2,.26,3.2,10),f);V.position.set(P,2.26,1.7),H.add(V);const N=new et(new ze(.6,.18,.6),f);N.position.set(P,3.9,1.7),H.add(N)}for(const P of[-3,3]){const V=new et(new Sn(.2,1.1,6),u);V.position.set(P,4.3,1),H.add(V)}const J=new Je({map:$f(),emissive:16722464,emissiveMap:$f(),emissiveIntensity:1.1,roughness:.5}),ft=new et(new bi(1.2,48),J);ft.position.set(0,2.55,1.53),H.add(ft);const K=new et(new ee(.5,1),new Wt({map:X_(),transparent:!0}));K.position.set(0,2.55,1.56),H.add(K);const St=new et(new ee(1.2,1),new Wt({color:328196}));St.position.set(0,1.16,1.52),H.add(St);const Ct=new et(new ee(1.5,1.2),new Wt({map:Va("rgba(255,50,30,.8)"),transparent:!0,blending:Ht,depthWrite:!1}));Ct.position.set(0,.9,1.6),H.add(Ct);const Lt=new vc(new ao({map:Va("rgba(255,40,30,.9)"),transparent:!0,blending:Ht,depthWrite:!1,fog:!1}));Lt.scale.set(7,7,1),Lt.position.set(0,2.55,1.9),H.add(Lt);const Zt=new sr(16722466,14,16,1.7);Zt.position.set(0,3.2,-5.2),i.add(Zt),o.push((P,V,N)=>{const k=1+.18*Math.sin(P*1.7)+N*1.2;J.emissiveIntensity=.85*k,Lt.material.opacity=.55+.2*Math.sin(P*1.7)+N*.4,Zt.intensity=10*k,K.scale.set(1+N*1.6+.08*Math.sin(P*1.3),1+N*.2,1),Ct.material.opacity=.6+.3*Math.sin(P*3.1)});const fe=(P,V,N,k)=>{const at=Math.hypot(N-P,k-V),vt=Math.floor(at/.3),lt=Math.atan2(k-V,N-P),Ot=new Bi(new en(.025,.03,1.15,5),u,vt),Gt=new Bi(new Sn(.055,.2,4),u,vt),Kt=new le,F=new Pn,bt=new gn;for(let $=0;$<vt;$++){const it=($+.5)/vt,Tt=P+(N-P)*it,At=V+(k-V)*it,Qt=ve()<.18?ie(-.35,.35):ie(-.04,.04),Ae=ve()<.1?.55:1;bt.set(0,-lt,Qt),F.setFromEuler(bt),Kt.compose(new R(Tt,.5*Ae,At),F,new R(1,Ae,1)),Ot.setMatrixAt($,Kt),Kt.compose(new R(Tt+Math.sin(Qt)*-.57*Ae,1.1*Ae,At),F,new R(1,1,1)),Gt.setMatrixAt($,Kt)}c(Ot),c(Gt);for(const $ of[.25,.8]){const it=c(new et(new ze(at,.04,.04),u));it.position.set((P+N)/2,$,(V+k)/2),it.rotation.y=-lt}};fe(-7.2,-6.2,-1.4,-6.2),fe(1.4,-6.2,7.2,-6.2),fe(-7.2,-6.2,-7.2,5.4),fe(7.2,-6.2,7.2,5.4);for(const P of[-7.2,7.2,-1.4,1.4]){c(new et(new ze(.28,1.9,.28),f)).position.set(P,.95,-6.2);const N=c(new et(new Sn(.2,.4,4),f));N.position.set(P,2.1,-6.2),N.rotation.y=.78}const nt=P=>{if(P===0){const N=new ze(.7,.9,.16);N.translate(0,.45,0);const k=new en(.35,.35,.16,12,1,!1,0,Math.PI);return k.rotateX(Math.PI/2),k.rotateZ(0),k.translate(0,.9,0),ks([N,k.index?k.toNonIndexed():k].map(at=>at.index?at.toNonIndexed():at))}if(P===1){const N=new ze(.2,1.1,.16);N.translate(0,.55,0);const k=new ze(.7,.2,.16);return k.translate(0,.8,0),ks([N,k])}const V=new Sn(.28,1.6,4);return V.translate(0,.8,0),V.rotateY(.78),V},dt=[];for(let P=0;P<34;P++){let V,N;do V=ie(-7,7),N=ie(-6,5.6);while(Math.abs(V)<5.1&&N>-5.4&&N<5.3);N>3.8&&Math.abs(V)<6.5||dt.push([V,N])}const Nt=[0,0,1,2],gt=[[],[],[]];dt.forEach((P,V)=>gt[Nt[V%4]].push(P)),gt.forEach((P,V)=>{if(!P.length)return;const N=new Bi(nt(V),f,P.length),k=new le,at=new Pn,vt=new gn;P.forEach(([lt,Ot],Gt)=>{const Kt=ie(.8,1.5);vt.set(ie(-.18,.18),ie(-.5,.5),ie(-.3,.3)),at.setFromEuler(vt),k.compose(new R(lt,-.05,Ot),at,new R(Kt,Kt*ie(.8,1.2),Kt)),N.setMatrixAt(Gt,k),N.setColorAt(Gt,new It().setScalar(ie(.55,1)))}),c(N)});const qt=P=>{Sc=P;const V=[],N=(k,at,vt,lt,Ot)=>{const Gt=new en(lt*.65,lt,vt,5);Gt.translate(0,vt/2,0);const Kt=new le,F=new Pn().setFromUnitVectors(new R(0,1,0),at);if(Kt.compose(k,F,new R(1,1,1)),Gt.applyMatrix4(Kt),V.push(Gt),Ot<=0)return;const bt=k.clone().addScaledVector(at,vt),$=Ot>2?2:2+Math.floor(ve()*2);for(let it=0;it<$;it++){const Tt=at.clone().add(new R(ie(-.8,.8),ie(-.1,.55),ie(-.8,.8))).normalize();N(bt,Tt,vt*ie(.62,.8),lt*.66,Ot-1)}};return N(new R(0,0,0),new R(ie(-.1,.1),1,ie(-.1,.1)),1.5,.17,4),ks(V)},Jt=fi({color:1182988,roughness:1});[[-7.8,-5,11],[7.9,-4.6,22],[-8.4,1.5,33],[8.5,2,44],[-6.8,5.6,55],[-3.4,-9.5,66],[4.5,-9.8,77],[7.4,5.8,88]].forEach(([P,V,N])=>{const k=c(new et(qt(N),Jt));k.position.set(P,-.1,V),k.rotation.y=ie(0,6),k.scale.setScalar(ie(1.2,1.6))});const jt=(()=>{const P=new Qc(.03,.3,3,6);P.rotateZ(Math.PI/2);const V=new Xn(.05,6,5);V.translate(.17,0,.02);const N=V.clone();return N.translate(-.34,0,0),ks([P,V,N].map(k=>k.index?k.toNonIndexed():k))})(),ce=[];for(let P=0;P<70;P++){const V=ie(-7,7),N=ie(-6,5.4);Math.abs(V)<4.9&&Math.abs(N)<4.6&&!(Math.abs(N)<.55&&ve()<.5)||ce.push([V,N])}{const P=new Bi(jt,p,ce.length),V=new le,N=new Pn,k=new gn;ce.forEach(([at,vt],lt)=>{k.set(ie(-.2,.2),ie(0,6.3),ie(-.15,.15)),N.setFromEuler(k),V.compose(new R(at,.03,vt),N,new R(1,1,1).multiplyScalar(ie(.8,1.5))),P.setMatrixAt(lt,V)}),c(P)}{const V=new Bi(T,p,16),N=new le,k=new Pn,at=new gn;for(let vt=0;vt<16;vt++){let lt,Ot;do lt=ie(-7,7),Ot=ie(-6,5.2);while(Math.abs(lt)<4.9&&Math.abs(Ot)<4.6);at.set(ie(-.3,.3),ie(0,6.3),ie(-.3,.3)),k.setFromEuler(at),N.compose(new R(lt,.07,Ot),k,new R(1,1,1).multiplyScalar(ie(.9,1.4))),V.setMatrixAt(vt,N)}c(V)}for(const[P,V,N]of[[-5.9,-3,.4],[5.8,3.4,2.2],[-5.6,4,1.1],[6.1,-2.6,3.4]])for(let k=0;k<5;k++){const at=c(new et(new Po(.42-k*.03,.028,5,12,2.6),p));at.position.set(P+Math.cos(N)*k*.12,.02,V+Math.sin(N)*k*.12),at.rotation.set(Math.PI/2-.5,0,N)}const ot=new ao({map:Va("rgba(255,210,120,1)","rgba(255,100,20,0)"),transparent:!0,blending:Ht,depthWrite:!1}),ut=[];[[-4.9,-2.2],[-4.9,2.4],[4.9,-2.2],[4.9,2.4],[-3.7,-.1],[3.7,.1],[-5.7,.4],[5.6,-.4],[-2.2,-4.7],[2.3,-4.7],[-2.2,4.8],[2.2,4.8],[-6.3,-4.5],[6.2,-4.3],[0,-5.6]].forEach(([P,V],N)=>{const k=ie(.18,.42);c(new et(new en(.045,.055,k,7),p)).position.set(P,k/2,V),c(new et(new en(.09,.11,.05,7),p)).position.set(P,.025,V);const lt=c(new vc(ot.clone()));lt.position.set(P,k+.1,V),lt.scale.set(.32,.4,1),ut.push([lt,N]);const Ot=c(new et(new ee(1.1,1.1),new Wt({map:U,color:16748592,transparent:!0,opacity:.25,blending:Ht,depthWrite:!1})));Ot.rotation.x=-Math.PI/2,Ot.position.set(P,.008,V),ut[ut.length-1].push(Ot)}),o.push(P=>ut.forEach(([V,N,k])=>{const at=1+.22*Math.sin(P*11+N*2.3)+.12*Math.sin(P*23+N);V.scale.set(.3*at,.4*at,1),V.position.x+=Math.sin(P*7+N)*6e-4,k.material.opacity=.18+.1*at}));const Ft=new sr(16747072,2.2,7,1.8);Ft.position.set(-4.6,1,0),i.add(Ft);const ct=Ft.clone();ct.position.set(4.6,1,0),i.add(ct),o.push(P=>{Ft.intensity=1.8+.5*Math.sin(P*9),ct.intensity=1.8+.5*Math.sin(P*8+2)});const Ut=(()=>{const P=new Xn(.17,8,6);P.scale(1,.75,1.7);const V=new Xn(.09,6,5);V.translate(0,.1,.24);const N=new Sn(.035,.14,4);N.rotateX(Math.PI/2),N.translate(0,.09,.38);const k=new ze(.12,.02,.26);return k.translate(0,0,-.38),ks([P,V,N,k].map(at=>at.index?at.toNonIndexed():at))})(),yt=fi({color:526090,roughness:.35,metalness:.3}),$t=[[-7.2,2.1,-3.2,1.2],[7.2,1.2,1.4,-1.7],[-1.4,2.25,-6.2,.2],[-7.8,3.6,-5,2.4]].map(([P,V,N,k])=>{const at=c(new et(Ut,yt));return at.position.set(P,V>1.5?V-.15:V,N),at.rotation.y=k,at.userData.a=k,at});o.push(P=>$t.forEach((V,N)=>{V.rotation.y=V.userData.a+Math.sin(P*.6+N*2)*.5*(Math.sin(P*.3+N)>.6?1:.1),V.position.y+=Math.sin(P*5+N)*3e-4}));const Rt=wi(256,256,(P,V,N)=>{for(let k=0;k<46;k++){const at=ve()*V,vt=ve()*N,lt=30+ve()*70,Ot=P.createRadialGradient(at,vt,0,at,vt,lt);Ot.addColorStop(0,"rgba(255,255,255,.3)"),Ot.addColorStop(1,"rgba(255,255,255,0)"),P.fillStyle=Ot,P.fillRect(0,0,V,N)}},!1);Rt.wrapS=Rt.wrapT=Ai;for(const[P,V,N,k]of[[.16,.2,3811888,1],[.7,.08,3158086,-.7],[1.5,.05,2434362,.5]]){const at=Rt.clone();at.needsUpdate=!0,at.wrapS=at.wrapT=Ai,at.repeat.set(3,2.4);const vt=c(new et(new ee(34,26),new Wt({map:at,color:N,transparent:!0,opacity:V,depthWrite:!1,fog:!1})));vt.rotation.x=-Math.PI/2,vt.position.set(0,P,-2),vt.renderOrder=8,o.push(lt=>at.offset.set(lt*.006*k,lt*.004*k))}const A=130,b=new Float32Array(A*3),G=new Re;for(let P=0;P<A;P++){const V=d[P%10];b[P*3]=V.x+ie(-.45,.45),b[P*3+1]=ie(0,2.6),b[P*3+2]=V.z+ie(-.6,.6)}G.setAttribute("position",new Ve(b,3)),c(new Wr(G,new Hr({color:16742960,size:.07,transparent:!0,opacity:.85,blending:Ht,depthWrite:!1}))),o.push((P,V)=>{for(let N=0;N<A;N++)if(b[N*3+1]+=V*(.3+N%5*.1),b[N*3]+=Math.sin(P*1.5+N)*V*.06,b[N*3+1]>2.8){const k=d[N%10];b[N*3]=k.x+ie(-.45,.45),b[N*3+1]=0,b[N*3+2]=k.z+ie(-.6,.6)}G.attributes.position.needsUpdate=!0});const Q=40,rt=new Float32Array(Q*3),tt=new Re;for(let P=0;P<Q;P++)rt[P*3]=ie(-8,8),rt[P*3+1]=ie(.3,3),rt[P*3+2]=ie(-8,6);tt.setAttribute("position",new Ve(rt,3)),c(new Wr(tt,new Hr({color:9427176,size:.05,transparent:!0,opacity:.5,blending:Ht,depthWrite:!1}))),o.push(P=>{for(let V=0;V<Q;V++)rt[V*3]+=Math.sin(P*.4+V)*.002,rt[V*3+1]+=Math.cos(P*.5+V*1.3)*.0015;tt.attributes.position.needsUpdate=!0});const Dt={t:0};return l.children.slice().forEach(P=>P.userData.y0=P.position.y),o.push((P,V)=>{if(Dt.t>=3)return;Dt.t+=V;const N=Math.min(1,Dt.t/2.6);l.children.forEach((k,at)=>{if(!k.userData||k.userData.y0==null||k.isInstancedMesh)return;const vt=Math.max(0,Math.min(1,N*1.6-(k.position.z+10)/28));k.userData.y0>.2&&(k.position.y=k.userData.y0-(1-vt)*3.2)})}),(P,V,N=0)=>o.forEach(k=>k(P,V,N))}const me={TERRA:14260808,ACQUA:4172031,BUIO:10178047,LUCE:16770720,FUOCO:16734750,BESTIA:7328330,ELETTRO:16056154,VENTO:10481880,VUOTO:12103880},Gs={keywords:[{k:["brina","gelo","ghiacci","congel","thalassor","sentinella","veggente"],variant:"frost",label:"Schegge di Brina",fx:"frost_shards"},{k:["eclisse","eclissi","ombra","umbrask","lacrim","ostrakhel","nyxara","velkharis","divoratore","sovrano","scriba","mietitore"],variant:"eclipse",label:"Corona d'Eclisse",fx:"shadow_tendrils"},{k:["alba","raggio","sole","solvyr","velsyr","aurakar","nitidra","aurelion","solythra","serafino","aureola","aegis","lanterna"],variant:"dawn",label:"Lance dell'Alba",fx:"light_rays"},{k:["spore","veleno","muffa"],variant:"spores",label:"Nube Velenosa",fx:"velo"},{k:["fiamma","fuoco","brace","fornace","zolfo","cinder","favill","caldera","cinerion","ignismor","pira","profeta","inquisitore","cantore"],variant:"fire",label:"Vampata Infernale",fx:"flames"},{k:["fulmin","tuon","lampo","kerzath","elettro","vaelstrom","tempesta","folgore","scintilla"],variant:"storm",label:"Folgore Spezzata",fx:"lightning"},{k:["vento","brezz","aria","aliante","spirale","khorseth","sylphera","aruspice","campana"],variant:"gale",label:"Turbine Tagliente",fx:"whirlwind"},{k:["vuoto","spoglia","cenere","anima","oblio"],variant:"void",label:"Frattura del Vuoto",fx:"void_strike"}],types:{TERRA:{fx:"rock_eruption",label:"Eruzione di Roccia"},ACQUA:{fx:"tidal_wave",label:"Maroso Abissale"},BUIO:{fx:"shadow_tendrils",label:"Tentacoli d'Ombra"},LUCE:{fx:"light_rays",label:"Raggi Sacri"},FUOCO:{fx:"flames",label:"Lingua di Fiamma"},BESTIA:{fx:"feral_claws",label:"Artigli Ferini"},ELETTRO:{fx:"lightning",label:"Fulmine Spezzato"},VENTO:{fx:"whirlwind",label:"Turbine"},VUOTO:{fx:"void_strike",label:"Colpo Vuoto"}},categories:{MAGO:{fx:"arcane_bolt",label:"Dardo Arcano"},default:{fx:"strike",label:"Assalto"}},formulaShapes:{Dardo:"dardo",Onda:"onda",Velo:"velo"}};function Ei(i){const t=/Formula\s*·\s*(Dardo|Onda|Velo)/.exec(i.effetto||"");return t?t[1]:"Dardo"}function Ku(i,t,e){const n=l=>Gs.keywords.find(c=>c.k.some(h=>l.toLowerCase().includes(h)));if(t){const l=Ei(t),c=t.tipo[0],h=n(t.nome+" "+t.effetto);return{fx:Gs.formulaShapes[l],shape:l,variant:h?h.variant:null,type:c,color:me[c],label:`${t.nome.toUpperCase()} · ${l.toUpperCase()} ${c}`,source:"Formula"}}if(e){const l=e.tipo&&e.tipo[0]||i.tipo[0]||"LUCE",c=n(e.nome+" "+(e.effetto||"")),h=Gs.types[l];return{fx:c?c.fx:h?h.fx:"arcane_bolt",variant:c?c.variant:null,type:l,color:me[l]||16770720,label:`${e.nome.toUpperCase()} · ${l}`,source:"Equipaggiamento"}}const s=i.tipo[0],r=n(i.nome+" "+(i.effetto||""));if(r)return{fx:r.fx,variant:r.variant,type:s,color:me[s],label:`${r.label.toUpperCase()} · ${s}`,source:"parola chiave"};const a=Gs.types[s];if(a)return{fx:a.fx,type:s,color:me[s],label:`${a.label.toUpperCase()} · ${s}`,source:"tipo"};const o=Gs.categories[i.categoria]||Gs.categories.default;return{fx:o.fx,type:s,color:me[s]||16777215,label:o.label.toUpperCase(),source:"categoria"}}function Ar(i,t,e){const n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);const s=new bn(n);return s.colorSpace=Ue,s}const Qe={};function $_(){Qe.glow=Ar(128,128,(i,t)=>{const e=i.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(255,255,255,.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,t,t)}),Qe.sigil=Ar(512,512,i=>{i.translate(256,256),i.strokeStyle="#fff",i.fillStyle="#fff",i.shadowColor="#fff",i.shadowBlur=8;for(const[e,n]of[[246,6],[228,2],[180,4],[166,2],[96,3]])i.lineWidth=n,i.beginPath(),i.arc(0,0,e,0,7),i.stroke();i.lineWidth=3;for(let e=0;e<2;e++){i.beginPath();for(let n=0;n<=3;n++){const s=e*Math.PI/3+n*2*Math.PI/3-Math.PI/2;i.lineTo(Math.cos(s)*180,Math.sin(s)*180)}i.stroke()}i.font="22px serif",i.textAlign="center",i.textBaseline="middle";const t="ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ";for(let e=0;e<36;e++){const n=e/36*Math.PI*2;i.save(),i.rotate(n),i.fillText(t[e%t.length],0,-205),i.restore()}for(let e=0;e<24;e++){const n=e/24*Math.PI*2;i.beginPath(),i.moveTo(Math.cos(n)*166,Math.sin(n)*166),i.lineTo(Math.cos(n)*(e%2?180:228),Math.sin(n)*(e%2?180:228)),i.stroke()}i.lineWidth=4,i.beginPath(),i.ellipse(0,0,60,28,0,0,7),i.stroke(),i.beginPath(),i.arc(0,0,16,0,7),i.fill()}),Qe.beam=Ar(64,256,(i,t,e)=>{const n=i.createLinearGradient(0,0,0,e);n.addColorStop(0,"rgba(255,255,255,0)"),n.addColorStop(.6,"rgba(255,255,255,.5)"),n.addColorStop(1,"rgba(255,255,255,1)"),i.fillStyle=n,i.fillRect(0,0,t,e);const s=i.createLinearGradient(0,0,t,0);s.addColorStop(0,"rgba(0,0,0,1)"),s.addColorStop(.5,"rgba(0,0,0,0)"),s.addColorStop(1,"rgba(0,0,0,1)"),i.globalCompositeOperation="destination-out",i.fillStyle=s,i.fillRect(0,0,t,e)}),Qe.ring=Ar(256,256,i=>{const t=i.createRadialGradient(128,128,80,128,128,128);t.addColorStop(0,"rgba(255,255,255,0)"),t.addColorStop(.7,"rgba(255,255,255,.9)"),t.addColorStop(.85,"rgba(255,255,255,.4)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,256,256)}),Qe.claw=Ar(256,256,i=>{i.strokeStyle="#fff",i.lineCap="round",i.shadowColor="#fff",i.shadowBlur=12;for(let t=0;t<3;t++)i.lineWidth=10-t*2,i.beginPath(),i.moveTo(40+t*40,20),i.quadraticCurveTo(150+t*25,110,120+t*45,236),i.stroke()})}class jf{constructor(t,e,n){this.n=e,this.i=0;const s=new Re;this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.sz=new Float32Array(e),this.al=new Float32Array(e),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.max=new Float32Array(e),this.grav=new Float32Array(e),this.drag=new Float32Array(e),this.s0=new Float32Array(e),this.s1=new Float32Array(e),s.setAttribute("position",new Ve(this.pos,3).setUsage(Rr)),s.setAttribute("color",new Ve(this.col,3).setUsage(Rr)),s.setAttribute("size",new Ve(this.sz,1).setUsage(Rr)),s.setAttribute("alpha",new Ve(this.al,1).setUsage(Rr)),this.geo=s;const r=new We({uniforms:{map:{value:Qe.glow},scale:{value:400}},transparent:!0,depthWrite:!1,blending:n?Ht:qn,vertexColors:!0,vertexShader:`attribute float size; attribute float alpha; varying vec3 vC; varying float vA; uniform float scale;
        void main(){ vC=color; vA=alpha; vec4 mv=modelViewMatrix*vec4(position,1.); gl_PointSize=size*scale/-mv.z; gl_Position=projectionMatrix*mv; }`,fragmentShader:n?"uniform sampler2D map; varying vec3 vC; varying float vA; void main(){ vec4 t=texture2D(map,gl_PointCoord); gl_FragColor=vec4(vC*t.a*vA,1.); }":"uniform sampler2D map; varying vec3 vC; varying float vA; void main(){ vec4 t=texture2D(map,gl_PointCoord); float a=smoothstep(.15,.6,t.a)*vA; if(a<.02)discard; gl_FragColor=vec4(vC,a); }"});this.mat=r,this.pts=new Wr(s,r),this.pts.frustumCulled=!1,this.pts.renderOrder=n?20:15,t.add(this.pts)}emit(t,e,n,s,r,a={}){const o=this.i;this.i=(this.i+1)%this.n;const l=new It(n);this.pos.set([t.x,t.y,t.z],o*3),this.vel.set([e.x,e.y,e.z],o*3),this.col.set([l.r,l.g,l.b],o*3),this.life[o]=r,this.max[o]=r,this.grav[o]=a.g??0,this.drag[o]=a.drag??1.2,this.s0[o]=s,this.s1[o]=a.s1??s*.3}update(t){for(let e=0;e<this.n;e++){if(this.life[e]<=0){this.al[e]=0;continue}this.life[e]-=t;const n=1-Math.max(this.life[e],0)/this.max[e],s=Math.exp(-this.drag[e]*t);this.vel[e*3]*=s,this.vel[e*3+1]=this.vel[e*3+1]*s-this.grav[e]*t,this.vel[e*3+2]*=s,this.pos[e*3]+=this.vel[e*3]*t,this.pos[e*3+1]+=this.vel[e*3+1]*t,this.pos[e*3+2]+=this.vel[e*3+2]*t,this.pos[e*3+1]<.01&&this.grav[e]>0&&(this.pos[e*3+1]=.01,this.vel[e*3+1]*=-.3),this.sz[e]=this.s0[e]+(this.s1[e]-this.s0[e])*n,this.al[e]=n<.1?n/.1:1-(n-.1)/.9}for(const e of["position","color","size","alpha"])this.geo.attributes[e].needsUpdate=!0}}const Z=(i,t)=>i+Math.random()*(t-i),Yt=(i,t,e)=>new R(i,t,e),un=i=>1-Math.pow(1-i,3);class j_{constructor(t,e){$_(),this.scene=t,this.camera=e,this.jobs=[],this.shake=0,this.add=new jf(t,3500,!0),this.norm=new jf(t,1500,!1)}setScale(t){this.add.mat.uniforms.scale.value=t*.5,this.norm.mat.uniforms.scale.value=t*.5}job(t,e,n){return new Promise(s=>this.jobs.push({t:0,dur:t,fn:e,end:n,res:s}))}wait(t){return this.job(t,()=>{})}update(t){this.add.update(t),this.norm.update(t);for(const e of[...this.jobs]){e.t+=t;const n=Math.min(e.t/e.dur,1);e.fn(n,t),n>=1&&(this.jobs.splice(this.jobs.indexOf(e),1),e.end&&e.end(),e.res())}this.shake*=Math.exp(-6*t)}sprite(t,e,n,s=1){const r=new ao({map:Qe.glow,color:t,blending:Ht,depthWrite:!1,transparent:!0,opacity:s}),a=new vc(r);return a.scale.setScalar(e),a.position.copy(n),a.renderOrder=22,this.scene.add(a),a}kill(t){this.scene.remove(t),t.geometry&&t.geometry.dispose(),t.material&&t.material.dispose()}groundDisc(t,e,n,s,r=1){const a=new Wt({map:t,color:e,transparent:!0,blending:Ht,depthWrite:!1,opacity:r}),o=new et(new ee(1,1),a);return o.rotation.x=-Math.PI/2,o.position.copy(s),o.position.y=.02,o.scale.setScalar(n),o.renderOrder=5,this.scene.add(o),o}flash(t,e,n=2.2){const s=this.sprite(16777215,n*.6,t),r=this.sprite(e,n,t);this.job(.45,a=>{s.material.opacity=1-a,r.material.opacity=1-a,r.scale.setScalar(n*(1+a))},()=>{this.kill(s),this.kill(r)})}shockwave(t,e,n=3,s=.6){const r=this.groundDisc(Qe.ring,e,.2,t);this.job(s,a=>{r.scale.setScalar(.2+n*un(a)),r.material.opacity=1-a},()=>this.kill(r))}burst(t,e,n=40,s=3,r=.25,a={}){for(let o=0;o<n;o++){const l=Yt(Z(-1,1),Z(-.2,1),Z(-1,1)).normalize().multiplyScalar(Z(.3,1)*s);(a.norm?this.norm:this.add).emit(t,l,a.col2&&Math.random()<.5?a.col2:e,r*Z(.6,1.3),Z(.4,.9)*(a.life||1),{g:a.g??2,drag:2})}}impact(t,e){this.flash(t,e),this.burst(t,e,50,4,.3,{col2:16777215}),this.shockwave(Yt(t.x,0,t.z),e,2.6),this.shake=Math.max(this.shake,.25)}later(t,e){this.job(t,()=>{},e)}summon(t,e,n=2.6){const s=this.groundDisc(Qe.sigil,e,.1,t),r=new et(new en(.55,.7,8,32,1,!0),new Wt({map:Qe.beam,color:e,transparent:!0,blending:Ht,depthWrite:!1,side:we,opacity:0}));r.position.set(t.x,4,t.z),r.renderOrder=21,this.scene.add(r);const a=this.sprite(e,.1,Yt(t.x,.3,t.z));this.job(n,(o,l)=>{if(s.scale.setScalar(o<.25?3.6*un(o/.25):3.6),s.rotation.z+=l*1.4,s.material.opacity=o<.8?1:(1-o)/.2,r.material.opacity=o<.2?0:o<.35?(o-.2)/.15:o<.7?1:Math.max(0,1-(o-.7)/.25),r.scale.set(1+.3*Math.sin(o*40),1,1+.3*Math.sin(o*40)),a.scale.setScalar(o<.3?4*o/.3:4*(1-o)+.5),a.material.opacity=1-o*.8,o>.15&&o<.7)for(let c=0;c<6;c++){const h=Z(0,6.28),f=Z(1.2,2.2),u=Yt(t.x+Math.cos(h)*f,Z(0,.4),t.z+Math.sin(h)*f),p=Yt(-Math.cos(h)*f*1.6,Z(2,5),-Math.sin(h)*f*1.6);this.add.emit(u,p,Math.random()<.3?16777215:e,Z(.12,.3),Z(.5,1),{drag:1.5})}},()=>{this.kill(s),this.kill(r),this.kill(a)})}shatter(t,e,n){for(let s=0;s<160;s++){const r=Yt(t.x+Z(-.6,.6),Z(.1,e),t.z+Z(-.1,.1));this.add.emit(r,Yt(Z(-3,3),Z(0,4),Z(-2,2)),Math.random()<.5?n:16777215,Z(.1,.3),Z(.6,1.3),{g:4,drag:1}),s%2&&this.norm.emit(r,Yt(Z(-2.5,2.5),Z(0,3),Z(-2,2)),2761760,Z(.12,.25),Z(.8,1.4),{g:6,drag:.8})}this.flash(Yt(t.x,e*.5,t.z),n,3),this.shockwave(Yt(t.x,0,t.z),n,3.5,.8),this.shake=.35}play(t,e){return(this["fx_"+t]||this.fx_strike).call(this,e)}ground(t){return Yt(t.x,0,t.z)}mat(t,e={}){return new Wt({color:t,transparent:!0,blending:Ht,depthWrite:!1,side:we,...e})}smoke(t,e,n,s=.5,r=1.5){for(let a=0;a<e;a++)this.norm.emit(t,Yt(Z(-r,r),Z(0,r*1.2),Z(-r,r)),n,s*Z(.6,1.2),Z(.7,1.4),{drag:2,s1:s*2})}async fx_strike(t){await this.wait(.15),this.impact(t.to,t.color);for(let e=0;e<4;e++)this.burst(t.to,16777215,8,5,.2)}async fx_rock_eruption(t){const e=this.ground(t.from).addScaledVector(t.dir,1),n=this.ground(t.to),s=e.distanceTo(n),r=9,a=new et(new ee(.55,s),this.mat(16751146,{opacity:0}));a.rotation.x=-Math.PI/2,a.rotation.z=Math.atan2(n.x-e.x,n.z-e.z),a.position.copy(e.clone().add(n).multiplyScalar(.5)).setY(.03),a.renderOrder=6,this.scene.add(a),this.job(1.3,h=>{a.material.opacity=h<.2?h*4:(1-h)*1},()=>this.kill(a));const o=new Sn(1,1,5),l=()=>new Je({color:8020810,emissive:16738832,emissiveIntensity:.12,roughness:1,flatShading:!0}),c=(h,f,u,p)=>this.later(p,()=>{const g=l(),v=new Mi;for(let m=0;m<4;m++){const d=new et(o,g),M=f*Z(.55,1.1);d.scale.set(u*Z(.7,1.2),M,u*Z(.7,1.2)),d.position.set(Z(-.35,.35),M/2-.1,Z(-.3,.3)),d.rotation.set(Z(-.35,.35),Z(0,6),Z(-.35,.35)),d.userData.h=M,v.add(d)}v.position.copy(h),this.scene.add(v),this.burst(Yt(h.x,.15,h.z),10123858,22,3.5,.28,{norm:!0,g:8}),this.burst(Yt(h.x,.15,h.z),16751146,18,3,.22),this.smoke(Yt(h.x,.2,h.z),6,6969928,.6,1),this.shake=Math.max(this.shake,.22),this.job(1.3,m=>{for(const d of v.children){const M=m<.2?un(m/.2):m>.72?1-(m-.72)/.28:1;d.scale.y=Math.max(.01,M*d.userData.h),d.position.y=M*d.userData.h/2-.1}},()=>{this.scene.remove(v),g.dispose()})});for(let h=0;h<r;h++){const f=(h+1)/(r+1),u=e.clone().lerp(n,f).add(Yt(Z(-.25,.25),0,Z(-.25,.25)));c(u,1.1+f*1.2,.26+f*.12,h*.06)}await this.wait(r*.06+.1);for(let h=0;h<7;h++){const f=h/7*6.28;c(n.clone().add(Yt(Math.cos(f)*1,0,Math.sin(f)*.8)),2.4,.42,h*.02)}this.impact(t.to,t.color),this.flash(t.to,16756810,4.2),this.shake=.55,await this.wait(.2)}async fx_tidal_wave(t,e=t.color,n=!1){const s=n?5:3,r=2.6,a=new ee(s,r,28,14),o=a.attributes.position;for(let g=0;g<o.count;g++){const v=o.getY(g)+r/2;o.setZ(g,-Math.pow(v/r,2)*1.5),o.setY(g,v)}const l=new We({transparent:!0,depthWrite:!1,side:we,blending:Ht,uniforms:{t:{value:0},c:{value:new It(e)},o:{value:1}},vertexShader:"varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 vU; uniform float t; uniform vec3 c; uniform float o;
        void main(){ float s=sin(vU.y*22.-t*16.+sin(vU.x*11.+t*4.)*2.)*.5+.5; float edge=smoothstep(.0,.15,vU.x)*smoothstep(1.,.85,vU.x);
        float foam=smoothstep(.72,1.,vU.y); vec3 col=mix(c*.7,vec3(.9,1.,1.),foam*.9+s*.35); float a=(.55+.5*s+foam*1.2)*edge*smoothstep(0.,.1,vU.y)*o; gl_FragColor=vec4(col*a,1.); }`}),c=new et(a,l);c.renderOrder=21,this.scene.add(c);const h=this.ground(t.from).addScaledVector(t.dir,.8),f=this.ground(t.to);c.rotation.y=Math.atan2(t.dir.x,t.dir.z)+Math.PI;const u=this.groundDisc(Qe.ring,e,1,h);let p=!1;await this.job(.85,g=>{l.uniforms.t.value=g*3;const v=Math.min(un(g)*1.12,1.12),m=h.clone().lerp(f,v);c.position.copy(m),c.scale.set(1,.35+g*.9,1),l.uniforms.o.value=g>.8?(1-g)/.2:1,u.position.copy(m).setY(.03),u.scale.setScalar(3+3*g),u.material.opacity=.8*(1-g*.5);for(let d=0;d<9;d++)this.add.emit(Yt(m.x+Z(-s/2,s/2),Z(.2,2.2),m.z),Yt(Z(-1,1),Z(1.5,4),Z(-1,1)),Math.random()<.5?16777215:e,Z(.1,.26),Z(.5,.9),{g:7});if(!p&&g>.66){p=!0;for(const d of t.targets)this.impact(d,e),this.burst(d,16777215,70,5.5,.22,{g:8}),this.flash(d,12576511,3.6);this.shake=.5}},()=>{this.kill(c),this.kill(u)})}async fx_shadow_tendrils(t,e=t.color){const n=[],s=t.targets.length?t.targets:[t.to];for(const r of s){const a=this.ground(r);for(let f=0;f<7;f++){const u=f/7*6.28+Z(-.2,.2),p=Z(1,1.5),g=a.clone().add(Yt(Math.cos(u)*p,0,Math.sin(u)*p)),v=[g,g.clone().add(Yt(-Math.cos(u)*.3,Z(.8,1.5),-Math.sin(u)*.3)),r.clone().add(Yt(Math.cos(u+1.2)*.7,Z(.4,1.1),Math.sin(u+1.2)*.7)),r.clone().add(Yt(Z(-.2,.2),Z(-.1,.5),Z(-.2,.2)))],m=new Xr(v),d=new et(new Qn(m,40,.12,7,!1),new Wt({color:524816,transparent:!0,depthWrite:!1}));d.renderOrder=18;const M=new et(new Qn(m,40,.2,7,!1),this.mat(e,{opacity:.5}));M.renderOrder=19,this.scene.add(d,M),n.push([d,M,m,f*.03])}const o=new Xr([t.from.clone(),t.from.clone().lerp(r,.4).add(Yt(0,1.4,0)),r.clone()]),l=new et(new Qn(o,40,.1,7,!1),new Wt({color:524816,transparent:!0,depthWrite:!1})),c=new et(new Qn(o,40,.17,7,!1),this.mat(e,{opacity:.5}));this.scene.add(l,c),n.push([l,c,o,0]);const h=this.groundDisc(Qe.sigil,e,3.2,a,0);this.job(1.4,f=>{h.material.opacity=f<.3?f*2.6:1-f,h.rotation.z+=.05},()=>this.kill(h))}if(t.variant==="eclipse"){const r=this.sprite(e,3,t.from.clone().add(Yt(0,1.1,0)));this.job(1.2,a=>{r.material.opacity=1-a},()=>this.kill(r))}await this.job(.7,r=>{for(const[a,o,l,c]of n){const h=Math.min(1,Math.max(0,(r-c)/.8)),f=Math.floor(un(h)*a.geometry.index.count/6)*6;a.geometry.setDrawRange(0,f),o.geometry.setDrawRange(0,f);const u=l.getPoint(un(h));this.norm.emit(u,Yt(Z(-.4,.4),Z(0,.8),Z(-.4,.4)),1312798,Z(.25,.5),Z(.5,1),{drag:2,s1:.9}),this.add.emit(u,Yt(0,.5,0),e,.26,.4)}});for(const r of s){this.impact(r,e),this.flash(r,e,3.4),this.smoke(r,26,1050648,.8,2);for(let a=0;a<40;a++)this.add.emit(r,Yt(Z(-1.5,1.5),Z(0,3),Z(-1.5,1.5)),e,Z(.1,.22),Z(.6,1.2),{g:-1})}this.job(.7,r=>{for(const[a,o]of n)a.material.opacity=1-r,o.material.opacity=.5*(1-r)},()=>n.forEach(([r,a])=>{this.kill(r),this.kill(a)})),await this.wait(.15)}async fx_light_rays(t,e=t.color){const n=[],s=this.ground(t.to);for(let o=0;o<7;o++){const l=o===0?.55:Z(.14,.3),c=new et(new en(l*.7,l,14,14,1,!0),new Wt({map:Qe.beam,color:o?e:16777215,transparent:!0,blending:Ht,depthWrite:!1,opacity:0,side:we}));c.position.set(s.x+(o?Z(-1.4,1.4):0),7,s.z+(o?Z(-.8,.8):0)),c.renderOrder=21,c.userData.d=o*.05,this.scene.add(c),n.push(c)}const r=this.sprite(e,.2,s.clone().setY(.5)),a=this.groundDisc(Qe.ring,e,.5,s);await this.job(.5,o=>{n.forEach(l=>l.material.opacity=Math.min(1,Math.max(0,(o-l.userData.d)*5))),r.scale.setScalar(.3+5*o),a.scale.setScalar(.5+2*o)}),this.impact(t.to,e),this.flash(t.to,16777215,5),this.shake=.5;for(let o=0;o<70;o++)this.add.emit(s.clone().add(Yt(Z(-1.3,1.3),0,Z(-.8,.8))),Yt(Z(-.4,.4),Z(2,6),Z(-.4,.4)),Math.random()<.5?16777215:e,Z(.1,.22),Z(.7,1.3),{drag:1});this.job(.7,o=>{n.forEach(l=>l.material.opacity=1-o),r.material.opacity=1-o,a.scale.setScalar(2.5+6*o),a.material.opacity=1-o},()=>{n.forEach(o=>this.kill(o)),this.kill(r),this.kill(a)}),await this.wait(.25)}async fx_flames(t,e=t.color){await this.job(.7,()=>{for(let n=0;n<22;n++){const s=t.to.clone().sub(t.from).multiplyScalar(Z(1.4,2.2));s.add(Yt(Z(-.5,.5),Z(0,1),Z(-.4,.4))),this.add.emit(t.from,s,Math.random()<.3?16765056:e,Z(.4,.8),Z(.4,.7),{g:-1.5,drag:.6,s1:1.2})}}),this.impact(t.to,e),this.flash(t.to,16747050,4)}async fx_feral_claws(t,e=t.color){await this.wait(.1);for(let n=0;n<3;n++)this.later(n*.13,()=>{const s=new et(new ee(3.8,3.8),this.mat(n===1?16777215:e,{map:Qe.claw}));s.position.copy(t.to).add(Yt(Z(-.2,.2),Z(-.1,.3),0)),s.quaternion.copy(this.camera.quaternion),s.rotateZ(-.7+n*.55),s.renderOrder=23,this.scene.add(s),this.impact(t.to.clone().add(Yt(Z(-.5,.5),Z(-.3,.5),0)),e);for(let r=0;r<20;r++)this.add.emit(t.to,Yt(Z(-4,4),Z(-1,4),Z(-2,2)),r%3?e:16777215,Z(.08,.2),Z(.5,1),{g:4});this.job(.55,r=>{s.scale.set(1,Math.min(1,r*5),1),s.material.opacity=r<.5?1:(1-r)/.5},()=>this.kill(s))});await this.wait(.55)}async fx_lightning(t,e=t.color){const n=new Vu({color:e,transparent:!0,blending:Ht}),s=new e_(new Re,n);s.renderOrder=22,this.scene.add(s),await this.job(.5,()=>{const r=[];for(let a=0;a<=16;a++)r.push(t.from.clone().lerp(t.to,a/16).add(a&&a<16?Yt(Z(-.5,.5),Z(-.5,.5),Z(-.2,.2)):Yt(0,0,0)));s.geometry.setFromPoints(r),n.opacity=Math.random()<.3?.3:1},()=>this.kill(s)),this.impact(t.to,e),this.flash(t.to,e,4)}async fx_whirlwind(t,e=t.color){await this.job(.8,n=>{for(let s=0;s<12;s++){const r=n*25+s*.55,a=1.4*(1-n*.4);this.add.emit(Yt(t.to.x+Math.cos(r)*a,n*2.6,t.to.z+Math.sin(r)*a),Yt(-Math.sin(r)*4,1.5,Math.cos(r)*4),e,.22,.45)}}),this.impact(t.to,e)}async fx_frost_shards(t,e=t.color){const n=new Sn(.14,1.7,5);n.rotateX(Math.PI/2);const s=[];for(let o=0;o<8;o++){const l=new et(n,new Wt({color:15137023,transparent:!0}));l.userData.o=t.from.clone().add(Yt(Z(-.4,.4),Z(-.2,1.1),0)),l.userData.d=o*.04,l.userData.arc=Yt(Z(-1,1),Z(.6,1.8),0),this.scene.add(l),s.push(l)}await this.job(.5,o=>{for(const l of s){const c=Math.min(1,Math.max(0,(o-l.userData.d)/.6)),h=l.userData.o.clone().lerp(t.to,un(c)).addScaledVector(l.userData.arc,Math.sin(c*Math.PI));l.lookAt(t.to),l.position.copy(h),this.add.emit(h,Yt(0,0,0),11462399,.3,.35,{s1:.05})}},()=>s.forEach(o=>this.kill(o)));const r=this.ground(t.to),a=new Sn(1,1,6);for(let o=0;o<9;o++){const l=o/9*6.28,c=new Wt({color:o%2?12577535:16777215,transparent:!0,opacity:.85}),h=new et(a,c),f=Z(1.2,2.4);h.position.set(r.x+Math.cos(l)*Z(.6,1.1),0,r.z+Math.sin(l)*Z(.4,.8)),h.rotation.set(Z(-.4,.4),0,Z(-.4,.4)),h.scale.set(.18,.01,.18),this.scene.add(h),h.userData.h=f,this.job(1.1,u=>{const p=u<.15?un(u/.15):u>.8?1-(u-.8)/.2:1;h.scale.y=Math.max(.01,p*f),h.position.y=h.scale.y/2,c.opacity=.85*(u>.8?(1-u)/.2:1)},()=>{this.kill(h)})}this.impact(t.to,e),this.flash(t.to,14677247,4.6),this.burst(t.to,15268095,80,5,.16,{g:5}),this.smoke(t.to,18,13625599,.7,1.6),await this.wait(.25)}async fx_arcane_bolt(t){return this.fx_dardo(t)}async fx_dardo(t,e=t.color){const n=this.sprite(e,1.8,t.from),s=this.sprite(16777215,.7,t.from);let r=null;if(t.variant==="frost"||t.variant==="dawn"){const c=new Sn(.18,2.8,6);c.rotateX(Math.PI/2),r=new et(c,new Wt({color:t.variant==="frost"?15136511:16773296})),this.scene.add(r)}const a=new Eo(t.from.clone(),t.from.clone().lerp(t.to,.5).add(Yt(0,1,0)),t.to.clone());await this.job(.5,c=>{const h=a.getPoint(un(c));n.position.copy(h),s.position.copy(h),r&&(r.position.copy(h),r.lookAt(a.getPoint(Math.min(1,un(c)+.05))));for(let f=0;f<14;f++)this.add.emit(h.clone().add(Yt(Z(-.15,.15),Z(-.15,.15),Z(-.15,.15))),Yt(Z(-.4,.4),Z(-.4,.4),Z(-.4,.4)),f%3?e:16777215,Z(.25,.5),Z(.4,.8),{drag:2.5,s1:.04})},()=>{this.kill(n),this.kill(s),r&&this.kill(r)}),this.impact(t.to,e),this.flash(t.to,e,4.4);const o=t.to.clone().sub(t.from).normalize(),l=new et(new ee(.45,7),this.mat(e,{opacity:.8}));l.rotation.x=-Math.PI/2,l.rotation.z=Math.atan2(o.x,o.z),l.position.copy(this.ground(t.to)).addScaledVector(Yt(o.x,0,o.z).normalize(),3).setY(.05),this.scene.add(l),this.job(.6,c=>{l.material.opacity=.8*(1-c)},()=>this.kill(l));for(let c=0;c<50;c++)this.add.emit(t.to,o.clone().multiplyScalar(Z(4,9)).add(Yt(Z(-.7,.7),Z(-.5,.7),Z(-.7,.7))),c%2?e:16777215,Z(.14,.3),Z(.4,.8),{drag:2});t.variant==="frost"&&(this.burst(t.to,15268095,60,4.5,.16,{g:5}),this.smoke(t.to,14,13625599,.6,1.4)),t.variant==="dawn"?await this.fx_light_rays({...t,targets:[t.to]},e):await this.wait(.2)}async fx_onda(t,e=t.color){const n=t.variant==="eclipse",s=this.ground(t.from);if(n){const u=this.sprite(e,.2,t.from.clone().add(Yt(0,1.3,0))),p=new et(new bi(.6,40),new Wt({color:0,transparent:!0}));p.renderOrder=24,this.scene.add(p),await this.job(.55,g=>{u.scale.setScalar(.2+4.2*un(g)),p.position.copy(u.position),p.quaternion.copy(this.camera.quaternion),p.scale.setScalar(.2+1.8*un(g))}),this.job(.8,g=>{u.material.opacity=1-g,p.material.opacity=1-g},()=>{this.kill(u),this.kill(p)})}const r=(u,p,g)=>new We({transparent:!0,depthWrite:!1,side:we,blending:u?Ht:qn,uniforms:{c:{value:new It(p)},o:{value:g},t:{value:0}},vertexShader:"varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 vU; uniform vec3 c; uniform float o; uniform float t; void main(){ float band=sin(vU.x*60.+t*8.)*.5+.5; float a=pow(vU.y,2.2)*(.7+.5*band)*o; ${u?"gl_FragColor=vec4(c*a*1.6,1.);":"gl_FragColor=vec4(c,a*.9);"} }`}),a=new en(1,1,1,64,1,!0);a.translate(0,.5,0);const o=new et(a,r(!0,e,1)),l=new et(a,r(!1,n?393484:2109520,1));[l,o].forEach((u,p)=>{u.position.copy(s),u.renderOrder=20+p,this.scene.add(u)});const c=this.groundDisc(Qe.ring,e,1,s),h=s.distanceTo(this.ground(t.to))+2.6,f=new Set;await this.job(.9,(u,p)=>{const g=.6+h*un(u);o.scale.set(g,2.4*(1-u*.35),g),l.scale.set(g*.985,2.4*(1-u*.35),g*.985),o.material.uniforms.t.value+=p,c.scale.setScalar(g*2.3),c.material.opacity=1-u;const v=u>.75?(1-u)/.25:1;o.material.uniforms.o.value=v,l.material.uniforms.o.value=v;for(let m=0;m<10;m++){const d=Z(0,6.28);this.add.emit(Yt(s.x+Math.cos(d)*g,Z(0,2),s.z+Math.sin(d)*g),Yt(Math.cos(d)*2,Z(.5,2),Math.sin(d)*2),e,Z(.15,.3),Z(.4,.8))}for(const m of t.targets)!f.has(m)&&s.distanceTo(this.ground(m))<g&&(f.add(m),this.impact(m,e),this.flash(m,e,4),this.smoke(m,14,n?1050648:13625599,.7,1.8),this.shake=.5)},()=>{this.kill(o),this.kill(l),this.kill(c)});for(const u of t.targets)f.has(u)||this.impact(u,e);await this.wait(.2)}async fx_velo(t,e=t.color){const n=new Xn(1,36,18,0,Math.PI*2,0,Math.PI/2),s=new We({transparent:!0,depthWrite:!1,blending:Ht,side:we,uniforms:{c:{value:new It(e)},o:{value:0},t:{value:0}},vertexShader:"varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ vP=position; vec4 mv=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }",fragmentShader:`uniform vec3 c; uniform float o; uniform float t; varying vec3 vN; varying vec3 vV; varying vec3 vP;
        void main(){ float f=pow(1.-abs(dot(vN,vV)),1.6); float hex=step(.82,fract((vP.y*7.+atan(vP.z,vP.x)*3.)-t)); gl_FragColor=vec4(c*(f*1.6+hex*.6+.16)*o,1.); }`}),r=this.ground(t.to),a=new et(n,s);a.position.copy(r),a.renderOrder=21,this.scene.add(a);const o=this.groundDisc(Qe.ring,e,1,r);await this.job(.7,l=>{const c=t.from.clone().lerp(t.to,un(l)).add(Yt(0,Math.sin(l*Math.PI)*.8,0));for(let h=0;h<16;h++)this.add.emit(c.clone().add(Yt(Z(-.4,.4),Z(-.4,.4),Z(-.3,.3))),Yt(Z(-.5,.5),Z(0,.8),Z(-.4,.4)),e,Z(.4,.8),Z(.6,1.1),{drag:2,s1:1.2})}),this.flash(t.to,e,3),await this.job(1.3,(l,c)=>{s.uniforms.o.value=l<.2?l/.2:l>.8?(1-l)/.2:1,s.uniforms.t.value+=c*2;const h=un(Math.min(1,l*3));a.scale.set(2.1*h+.1,2.4*h+.1,2.1*h+.1),o.scale.setScalar(4.4*h),o.material.opacity=l>.8?(1-l)/.2:1;for(let f=0;f<6;f++)this.add.emit(Yt(r.x+Z(-1.5,1.5),Z(0,2),r.z+Z(-1,1)),Yt(Z(-.3,.3),Z(.3,1),Z(-.3,.3)),Math.random()<.5?e:t.variant==="spores"?13172592:16777215,Z(.14,.3),Z(.7,1.3),{drag:1})},()=>{this.kill(a),this.kill(o)})}}const S=(i,t)=>i+Math.random()*(t-i),q=(i,t,e)=>new R(i,t,e),oe=i=>1-Math.pow(1-i,3),Ha=i=>i*i*i,Vs=`float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n2(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return s;}`;function Gn(i,t,e,n=!0){const s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);const r=new bn(s);return n&&(r.colorSpace=Ue),r}function Z_(i,t,e,n,s,r=6e3){i.fillStyle=n,i.fillRect(0,0,t,e);for(let a=0;a<r;a++){const o=S(-s,s);i.fillStyle=`rgba(${o>0?255:0},${o>0?240:0},${o>0?220:0},${Math.abs(o)*.08})`;const l=S(1,5);i.fillRect(S(0,t),S(0,e),l,l)}}const pt={};function J_(){pt.rock=Gn(256,256,(t,e,n)=>{Z_(t,e,n,"#6b5338",1,9e3),t.strokeStyle="rgba(20,12,6,.7)",t.lineWidth=2;for(let s=0;s<28;s++){t.beginPath();let r=S(0,e),a=S(0,n);t.moveTo(r,a);for(let o=0;o<6;o++)r+=S(-30,30),a+=S(-30,30),t.lineTo(r,a);t.stroke()}for(let s=0;s<60;s++)t.fillStyle=`rgba(${S(150,210)},${S(110,150)},${S(60,90)},.25)`,t.beginPath(),t.arc(S(0,e),S(0,n),S(2,9),0,7),t.fill()}),pt.rock.wrapS=pt.rock.wrapT=Ai,pt.ice=Gn(128,128,(t,e,n)=>{const s=t.createLinearGradient(0,0,e,n);s.addColorStop(0,"#e8fbff"),s.addColorStop(.5,"#7cc8f0"),s.addColorStop(1,"#2a6aa0"),t.fillStyle=s,t.fillRect(0,0,e,n),t.strokeStyle="rgba(255,255,255,.7)";for(let r=0;r<20;r++)t.lineWidth=S(.5,2),t.beginPath(),t.moveTo(S(0,e),S(0,n)),t.lineTo(S(0,e),S(0,n)),t.stroke()});const i=t=>Gn(256,256,(e,n)=>{e.translate(n/2,n/2),t(e,n/2)});pt.crack=i((t,e)=>{t.strokeStyle="#fff",t.shadowColor="#fff",t.shadowBlur=6,t.lineCap="round";for(let n=0;n<11;n++){let s=n/11*6.28+S(-.2,.2),r=0,a=0;t.lineWidth=5,t.beginPath(),t.moveTo(0,0);for(let o=0;o<7;o++){s+=S(-.5,.5);const l=S(10,20);r+=Math.cos(s)*l,a+=Math.sin(s)*l,t.lineTo(r,a),t.lineWidth=Math.max(1,5-o*.7),Math.random()<.3&&(t.moveTo(r,a),t.lineTo(r+S(-20,20),a+S(-20,20)),t.moveTo(r,a))}t.stroke()}}),pt.scorch=i((t,e)=>{const n=t.createRadialGradient(0,0,0,0,0,e);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.5,"rgba(255,255,255,.6)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.beginPath();for(let s=0;s<=40;s++){const r=s/40*6.28,a=e*S(.7,1);t.lineTo(Math.cos(r)*a,Math.sin(r)*a)}t.fill()}),pt.frost=i((t,e)=>{t.strokeStyle="#fff",t.shadowColor="#bff",t.shadowBlur=5;for(let n=0;n<16;n++){const s=n/16*6.28;t.save(),t.rotate(s),t.lineWidth=3,t.beginPath(),t.moveTo(0,0),t.lineTo(e*.95,0),t.stroke();for(let r=1;r<5;r++){const a=e*r/5;t.lineWidth=1.5,t.beginPath(),t.moveTo(a,0),t.lineTo(a+14,12),t.moveTo(a,0),t.lineTo(a+14,-12),t.stroke()}t.restore()}}),pt.claws=i((t,e)=>{t.strokeStyle="#fff",t.lineCap="round",t.shadowColor="#fff",t.shadowBlur=8;for(let n=-1;n<=1;n++)t.lineWidth=9,t.beginPath(),t.moveTo(-e*.8,n*34-40),t.quadraticCurveTo(0,n*34+10,e*.8,n*34+40),t.stroke()}),pt.runes=i((t,e)=>{t.strokeStyle="#fff",t.fillStyle="#fff",t.shadowColor="#fff",t.shadowBlur=10;for(const[s,r]of[[e*.96,5],[e*.86,2],[e*.6,3],[e*.3,2]])t.lineWidth=r,t.beginPath(),t.arc(0,0,s,0,7),t.stroke();t.lineWidth=2;for(let s=0;s<2;s++){t.beginPath();for(let r=0;r<=5;r++){const a=r*4*Math.PI/5+s*.63-Math.PI/2;t.lineTo(Math.cos(a)*e*.6,Math.sin(a)*e*.6)}t.stroke()}t.font=`bold ${e*.13}px serif`,t.textAlign="center",t.textBaseline="middle";const n="ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ";for(let s=0;s<24;s++)t.save(),t.rotate(s/24*6.28),t.fillText(n[s],0,-e*.73),t.restore()}),pt.ring=i((t,e)=>{const n=t.createRadialGradient(0,0,e*.6,0,0,e);n.addColorStop(0,"rgba(255,255,255,0)"),n.addColorStop(.75,"rgba(255,255,255,1)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(-e,-e,2*e,2*e)}),pt.wing=Gn(512,256,(t,e,n)=>{t.translate(0,n*.85);for(let s=0;s<10;s++){const r=-.1-s*.15,a=470-s*26;t.save(),t.rotate(r);const o=t.createLinearGradient(0,0,a,0);o.addColorStop(0,"rgba(255,255,255,.95)"),o.addColorStop(.7,"rgba(255,255,255,.55)"),o.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=o,t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(a*.5,-24-s*2,a,-3),t.quadraticCurveTo(a*.5,15,0,6),t.fill(),t.restore()}}),pt.star=Gn(256,256,(t,e)=>{t.translate(e/2,e/2);for(let n=0;n<16;n++){t.save(),t.rotate(n/16*6.283);const s=e/2*(n%2?.62:1),r=t.createLinearGradient(0,0,s,0);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=r,t.beginPath(),t.moveTo(0,-6),t.lineTo(s,0),t.lineTo(0,6),t.fill(),t.restore()}}),pt.slash=Gn(512,128,(t,e,n)=>{const s=t.createLinearGradient(0,0,e,0);s.addColorStop(0,"rgba(255,255,255,0)"),s.addColorStop(.7,"rgba(255,255,255,.9)"),s.addColorStop(1,"rgba(255,255,255,1)"),t.fillStyle=s,t.beginPath(),t.moveTo(0,n/2),t.quadraticCurveTo(e/2,n*.1,e,n*.45),t.lineTo(e,n*.55),t.quadraticCurveTo(e/2,n*.32,0,n/2),t.fill()}),pt.softGlow=Gn(256,256,(t,e)=>{const n=t.createRadialGradient(128,128,0,128,128,128);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.22,"rgba(255,250,235,0.75)"),n.addColorStop(.55,"rgba(255,235,200,0.22)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,e,e)}),pt.smoke=Gn(256,256,t=>{for(let e=0;e<22;e++){const n=e/22*6.28+S(-.3,.3),s=S(0,58),r=128+Math.cos(n)*s,a=128+Math.sin(n)*s,o=S(36,72),l=t.createRadialGradient(r,a,4,r,a,o);l.addColorStop(0,"rgba(255,255,255,0.28)"),l.addColorStop(.55,"rgba(240,240,240,0.12)"),l.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=l,t.beginPath(),t.arc(r,a,o,0,7),t.fill()}}),pt.shard=Gn(128,128,t=>{t.translate(64,64);const e=t.createLinearGradient(-16,-56,18,56);e.addColorStop(0,"#ffffff"),e.addColorStop(.35,"#bff4ff"),e.addColorStop(1,"#3aa0e8"),t.fillStyle=e,t.beginPath(),t.moveTo(0,-58),t.lineTo(18,-8),t.lineTo(8,56),t.lineTo(-14,18),t.lineTo(-18,-22),t.closePath(),t.fill(),t.strokeStyle="rgba(255,255,255,0.9)",t.lineWidth=2,t.stroke()}),pt.plasma=Gn(256,64,(t,e,n)=>{const s=t.createLinearGradient(0,0,e,0);s.addColorStop(0,"rgba(255,255,255,0)"),s.addColorStop(.25,"rgba(255,255,255,0.95)"),s.addColorStop(.75,"rgba(255,255,255,0.95)"),s.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=s,t.fillRect(0,26,e,12);const r=t.createLinearGradient(0,0,0,n);r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.5,"rgba(255,255,255,0.55)"),r.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=r,t.fillRect(16,4,e-32,n-8)}),pt.shockwave=Gn(256,256,t=>{const e=t.createRadialGradient(128,128,52,128,128,128);e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.58,"rgba(255,255,255,0.18)"),e.addColorStop(.78,"rgba(255,255,255,0.98)"),e.addColorStop(.88,"rgba(255,255,255,0.42)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,256,256)}),pt.voidDecal=i((t,e)=>{const n=t.createRadialGradient(0,0,6,0,0,e);n.addColorStop(0,"rgba(255,255,255,0.95)"),n.addColorStop(.45,"rgba(200,140,255,0.55)"),n.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=n,t.beginPath(),t.arc(0,0,e,0,7),t.fill(),t.strokeStyle="rgba(255,255,255,0.85)",t.lineWidth=3;for(let s=0;s<8;s++){const r=s/8*6.28;t.beginPath();for(let a=0;a<=18;a++){const o=a/18,l=o*e*.92,c=r+o*2.1;a===0?t.moveTo(Math.cos(c)*l,Math.sin(c)*l):t.lineTo(Math.cos(c)*l,Math.sin(c)*l)}t.stroke()}})}function El(i,t,e=1){const n=i.attributes.position,s=new R;for(let r=0;r<n.count;r++){s.fromBufferAttribute(n,r);const a=Math.sin(s.x*12.9898*e+s.y*78.233+s.z*37.719)*43758.5453,o=a-Math.floor(a)-.5;s.multiplyScalar(1+o*t),n.setXYZ(r,s.x,s.y,s.z)}return i.computeVertexNormals(),i}const K_="varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",Q_=`uniform vec3 c1,c2; uniform float t,o,seed,mode,dist; varying vec2 vUv; ${Vs}
void main(){ vec2 p=vUv-.5; float r=length(p)*2.;
  vec2 q=p*3.+vec2(seed); float w=fbm(q+vec2(0.,-t*1.3)); float d=fbm(q*1.7+w*dist+vec2(t*.4,-t*.9));
  float m=smoothstep(1.,.15,r+ (d-.5)*.9);
  if(mode<.5){ float a=m*o*.85; if(a<.01)discard; gl_FragColor=vec4(mix(c2,c1,d),a); }
  else { float core=smoothstep(.55,0.,r+(d-.5)*.6); vec3 col=mix(c1,c2,core)*(m*1.4+core*1.6); gl_FragColor=vec4(col*o,1.); } }`;class t1 extends j_{constructor(t,e){super(t,e),J_(),this.light=new sr(16777215,0,9,1.6),this.light.position.set(0,1.5,0),t.add(this.light),this.light2=new sr(16777215,0,7,1.6),t.add(this.light2),this.hit=null;const n=new Je({map:pt.rock,bumpMap:pt.rock,bumpScale:2.5,roughness:.95,metalness:.05,flatShading:!0,color:15257512,emissive:5909e3,emissiveIntensity:.35});this.spikes=new Bi(El(new Sn(.32,1.6,7,5).translate(0,.8,0),.28,1.3),n,24),this.debris=new Bi(El(new th(.11,1),.45,2.1),n,70);const s=new Je({map:pt.ice,color:13628671,roughness:.15,metalness:.3,emissive:2792703,emissiveIntensity:.45,transparent:!0,opacity:.92,flatShading:!0});this.shards=new Bi(El(new Ro(.13,0).scale(.6,2.6,.6),.2,3.3),s,60);for(const r of[this.spikes,this.debris,this.shards])r.count=0,r.frustumCulled=!1,r.renderOrder=18,t.add(r),r.instanceMatrix.setUsage(Rr);this._m=new le,this._q=new Pn,this._s=new R,this._e=new gn}cam(){return this.camera}bill(t,e,n,s,r=1,a=1,o=1.4){const l=new We({uniforms:{c1:{value:new It(n)},c2:{value:new It(s)},t:{value:S(0,9)},o:{value:a},seed:{value:S(0,50)},mode:{value:r},dist:{value:o}},vertexShader:K_,fragmentShader:Q_,transparent:!0,depthWrite:!1,blending:r>.5?Ht:qn}),c=new et(new ee(1,1),l);return c.position.copy(t),c.scale.setScalar(e),c.renderOrder=r>.5?24:19,c.userData.bill=!0,this.scene.add(c),c}face(t){t.quaternion.copy(this.camera.quaternion)}decal(t,e,n,s,r=1,a=0,o=!0){const l=new Wt({map:t,color:e,transparent:!0,opacity:r,depthWrite:!1,blending:o?Ht:qn}),c=new et(new ee(1,1),l);return c.rotation.set(-Math.PI/2,0,a),c.position.set(n.x,.025,n.z),c.scale.setScalar(s),c.renderOrder=6,this.scene.add(c),c}fadeKill(t,e,n=1,s=0){const r=t.scale.x;this.job(e,(a,o)=>{t.material.uniforms?(t.material.uniforms.o.value=n*(1-a),t.material.uniforms.t.value+=o):t.material.opacity=n*(1-a),s&&t.scale.setScalar(r*(1+s*a)),t.userData.bill&&this.face(t)},()=>this.kill(t))}smoke(t,e,n=2761760,s=1.2,r=1.6,a=.6){for(let o=0;o<e;o++){const l=this.bill(t.clone().add(q(S(-.5,.5),S(0,.4),S(-.4,.4))),s*S(.7,1.2),n,0,0,0,2.2),c=q(S(-.4,.4),S(.3,1)*a,S(-.3,.3)),h=l.scale.x;this.job(r*S(.8,1.2),(f,u)=>{l.position.addScaledVector(c,u),l.scale.setScalar(h*(1+f*1.2)),l.material.uniforms.o.value=(f<.15?f/.15:1-(f-.15)/.85)*.8,l.material.uniforms.t.value+=u*.6,this.face(l)},()=>this.kill(l))}}lightPulse(t,e,n=40,s=.5,r=0){const a=r?this.light2:this.light;a.position.copy(t).setY(Math.max(.8,t.y)),a.color.set(e),this.job(s,o=>{a.intensity=n*(o<.1?o/.1:Math.pow(1-(o-.1)/.9,2))},()=>a.intensity=0)}setInst(t,e,n,s,r){this._e.set(s.x,s.y,s.z),this._q.setFromEuler(this._e),this._s.set(r.x??r,r.y??r,r.z??r),this._m.compose(n,this._q,this._s),t.setMatrixAt(e,this._m)}debrisBurst(t,e,n=4,s=1.3,r=this.debris){const a=[];for(let l=0;l<e;l++)a.push({p:t.clone().add(q(S(-.2,.2),S(0,.3),S(-.2,.2))),v:q(S(-1,1),S(.6,1.6),S(-1,1)).multiplyScalar(n*S(.4,1)),r:q(S(0,6),S(0,6),S(0,6)),w:q(S(-9,9),S(-9,9),S(-9,9)),s:S(.6,1.8)});const o=r.count;r.count=Math.min(r.instanceMatrix.count,o+e),this.job(s,(l,c)=>{a.forEach((h,f)=>{o+f>=r.instanceMatrix.count||(h.v.y-=9.8*c,h.p.addScaledVector(h.v,c),h.p.y<.05&&(h.p.y=.05,h.v.multiplyScalar(.4),h.v.y=Math.abs(h.v.y)*.5),h.r.addScaledVector(h.w,c),this.setInst(r,o+f,h.p,h.r,h.s*(l>.8?(1-l)/.2:1)))}),r.instanceMatrix.needsUpdate=!0},()=>{r.count=Math.max(0,r.count-e)})}converge(t,e,n=60,s=1.6,r=.5,a=16777215){return this.job(r,()=>{for(let o=0;o<n*.1;o++){const l=q(S(-1,1),S(-.6,1),S(-1,1)).normalize().multiplyScalar(s*S(.7,1));this.add.emit(t.clone().add(l),l.clone().multiplyScalar(-2.2),Math.random()<.3?a:e,S(.08,.18),.45,{drag:0,s1:.02})}})}impactCore(t,e,n=1,s=.5,r=!1){if(r){this.flash(t,e,1.5*n);const o=this.decal(pt.ring,e,t,.3,.8);this.job(.55,l=>{o.scale.setScalar(.3+3.6*n*oe(l)),o.material.opacity=.8*(1-l)},()=>this.kill(o)),this.burst(t,e,22*n,4*n,.16,{g:3}),this.lightPulse(t,e,22*n,.5),this.shake=Math.max(this.shake,s),this.hit&&this.hit(t,e,n*.3);return}this.flash(t,e,2.2*n);const a=this.bill(t,1.5*n,e,16777215,1,.8,1.8);this.fadeKill(a,.45,.8,1.3),this.doubleShockwave(t,e,4.1*n),this.burst(t,e,50*n,5*n,.22,{col2:16777215,g:3}),this.lightPulse(t,e,55*n,.6),this.shake=Math.max(this.shake,s),this.hit&&this.hit(t,e,n*.7)}async windup(t,e,n="VUOTO",s=.14){Be.windup(n);const r=new et(new ee(1,1),new Wt({map:pt.softGlow,color:e,transparent:!0,opacity:0,blending:Ht,depthWrite:!1}));r.position.copy(t),r.renderOrder=22,this.scene.add(r),this.lightPulse(t,e,38,s+.18,1),await this.job(s,a=>{r.scale.setScalar(.7+oe(a)*2.1),r.material.opacity=Math.sin(a*Math.PI)*.92,this.face(r);for(let o=0;o<4;o++){const l=S(0,6.28),c=S(.9,1.8)*(1-a*.55),h=t.clone().add(q(Math.cos(l)*c,S(-.4,.7),Math.sin(l)*c));this.add.emit(h,t.clone().sub(h).multiplyScalar(3.2),Math.random()<.35?16777215:e,S(.08,.17),.24,{drag:0,s1:.02})}},()=>this.kill(r))}puff(t,e,n,s=.6,r=1.9,a=.9,o=!1,l=.65){const c=new Wt({map:pt.smoke,color:n,transparent:!0,opacity:0,depthWrite:!1,blending:o?Ht:qn}),h=new et(new ee(1,1),c);h.position.copy(t),h.scale.setScalar(s),h.renderOrder=o?21:14;const f=S(-2.2,2.2);this.scene.add(h),this.job(a,(u,p)=>{h.position.addScaledVector(e,p),e.multiplyScalar(1-p*1.1),h.scale.setScalar(s+(r-s)*oe(u)),c.opacity=(u<.15?u/.15:1-(u-.15)/.85)*l,this.face(h),h.rotation.z+=f*p},()=>this.kill(h))}doubleShockwave(t,e,n=3.8){const s=this.ground(t),r=this.decal(pt.shockwave,16777215,s,.35,.95,S(0,6),!0);this.job(.42,a=>{r.scale.setScalar(.35+n*.72*oe(a)),r.material.opacity=.95*(1-a)},()=>this.kill(r)),this.later(.06,()=>{const a=this.decal(pt.shockwave,e,s,.45,.92,S(0,6),!0);this.job(.62,o=>{a.scale.setScalar(.45+n*1.15*oe(o)),a.material.opacity=.92*(1-o)},()=>this.kill(a))})}persistentDecal(t,e,n,s=3,r=2.2,a=!0,o=.85){const l=this.ground(n),c=this.decal(t,e,l,s*.25,o,S(0,6),a);return this.job(r,h=>{const f=Math.min(1,h/.12);c.scale.setScalar(s*(.25+.75*oe(f))),c.material.opacity=h<.45?o:o*(1-(h-.45)/.55)},()=>this.kill(c)),c}aftermath(t,e,n,s=1.55){const r=this.ground(t),a=String(e||"").toUpperCase();this.job(s,o=>{const l=1-o;if(!(Math.random()>.65*l+.15))if(a==="FUOCO")this.add.emit(q(r.x+S(-1.1,1.1),S(.08,.4),r.z+S(-.9,.9)),q(S(-.4,.4),S(1,2.5),S(-.4,.4)),Math.random()<.45?16765024:16734750,S(.06,.15),S(.5,1),{drag:.7}),Math.random()<.28&&this.puff(q(r.x+S(-.7,.7),S(.15,.5),r.z+S(-.6,.6)),q(S(-.3,.3),S(.7,1.4),S(-.3,.3)),2498074,.45,1.5,1,!1,.48*l);else if(a==="ACQUA"||a==="GHIACCIO"||a==="FROST")this.norm.emit(q(r.x+S(-1.2,1.2),S(.05,.4),r.z+S(-1,1)),q(S(-.4,.4),S(.25,.75),S(-.4,.4)),10283263,S(.18,.36),S(.6,1.1),{drag:1.5}),this.add.emit(q(r.x+S(-1,1),S(.1,.9),r.z+S(-.9,.9)),q(S(-.3,.3),S(-.4,.3),S(-.3,.3)),15268863,S(.05,.12),S(.4,.8));else if(a==="ELETTRO")Math.random()<.55&&this.add.emit(q(r.x+S(-1.2,1.2),S(.05,.5),r.z+S(-1,1)),q(S(-1.6,1.6),S(.8,2.8),S(-1.6,1.6)),Math.random()<.5?16318328:5626111,S(.05,.13),S(.18,.4),{g:4});else if(a==="LUCE")this.add.emit(q(r.x+S(-1.1,1.1),S(.1,.8),r.z+S(-.9,.9)),q(S(-.2,.2),S(.6,1.5),S(-.2,.2)),Math.random()<.5?16774864:16765544,S(.06,.14),S(.6,1.1));else if(a==="VENTO"){const c=o*14+S(0,6.28),h=S(.5,1.5);this.norm.emit(q(r.x+Math.cos(c)*h,S(.1,.9),r.z+Math.sin(c)*h),q(-Math.sin(c)*2.2,S(.3,.9),Math.cos(c)*2.2),Math.random()<.5?9132587:6187834,S(.09,.16),S(.45,.85))}else a==="TERRA"||a==="BESTIA"?Math.random()<.35&&this.puff(q(r.x+S(-.9,.9),S(.1,.4),r.z+S(-.8,.8)),q(S(-.4,.4),S(.35,.9),S(-.4,.4)),6179382,.5,1.5,.95,!1,.42*l):(this.norm.emit(q(r.x+S(-1.1,1.1),S(.1,.6),r.z+S(-.9,.9)),q(S(-.3,.3),S(.5,1.3),S(-.3,.3)),1970216,S(.14,.28),S(.6,1.1),{drag:.9}),this.add.emit(q(r.x+S(-1,1),S(.1,.7),r.z+S(-.9,.9)),q(S(-.3,.3),S(.6,1.6),S(-.3,.3)),n,S(.05,.12),S(.5,.9)))})}ground(t){return q(t.x,0,t.z)}async fx_rock_eruption(t){await this.windup(t.from,14721104,"TERRA",.14),Be.attack("TERRA",(t.atk||1200)/1100),this.later(.32,()=>{this.persistentDecal(pt.crack,14260808,t.to,3.4,2.25,!0,.85),this.persistentDecal(pt.scorch,1708554,t.to,3.2,2.25,!1,.78),this.aftermath(t.to,"TERRA",14721104,1.55)});const e=this.ground(t.from),n=this.ground(t.to),s=n.clone().sub(e),r=s.length();s.normalize();const a=14721104,o=this.decal(pt.crack,16747056,e,.5,1,S(0,6));this.lightPulse(e.clone().setY(.4),16744496,18,.5,1),this.smoke(e,4,5916210,1,1.1,.5),this.shake=.25,await this.job(.32,v=>{o.scale.setScalar(.5+2.2*oe(v));for(let m=0;m<4;m++)this.norm.emit(e.clone().add(q(S(-.8,.8),.05,S(-.8,.8))),q(S(-.3,.3),S(.5,1.5),S(-.3,.3)),9072720,S(.1,.2),.7,{g:2})});const l=8,c=this.spikes,h=[];c.count=0;for(let v=0;v<l;v++){const m=(v+1)/(l+1),d=e.clone().addScaledVector(s,r*m).add(q(S(-.25,.25),0,S(-.25,.25)));h.push({p:d,t:m,h:.45+m*.5,r:q(S(-.35,.35),S(0,6),S(-.35,.35))})}const f=[];await this.job(.42,v=>{c.count=h.length,h.forEach((m,d)=>{const M=Math.max(0,Math.min(1,(v-m.t*.8)/.25));M>0&&!m.done&&(m.done=1,this.debrisBurst(m.p,3,2.2,.8),f.push(this.decal(pt.crack,9067056,m.p,.9,.8,S(0,6),!1)),this.shake=Math.max(this.shake,.18));const y=m.h*(M<1?oe(M)*1.15:1);this.setInst(c,d,m.p,m.r,{x:.8,y:Math.max(.001,y),z:.8})}),c.instanceMatrix.needsUpdate=!0});const u=[];for(let v=0;v<9;v++){const m=v/9*6.28,d=v===0?0:S(.35,.7);u.push({p:n.clone().add(q(Math.cos(m)*d,0,Math.sin(m)*d)),r:q(Math.sin(m)*.45*(v?1:0),S(0,6),-Math.cos(m)*.45*(v?1:0)),h:v?S(.9,1.4):1.9})}c.count=l+u.length;const p=this.decal(pt.crack,16742944,n,3.4,1,S(0,6)),g=this.decal(pt.scorch,1707784,n,3,.85,0,!1);this.impactCore(t.to,a,1.1,.85),this.debrisBurst(t.to.clone().setY(.3),40,5,1.5),this.smoke(n,7,6179382,1.6,1.8,.7);for(let v=0;v<40;v++)this.add.emit(n.clone().add(q(S(-.6,.6),S(0,1),S(-.6,.6))),q(S(-2,2),S(2,5),S(-2,2)),Math.random()<.5?16752704:16769184,S(.05,.1),S(.5,1),{g:6,drag:.5});await this.job(.16,v=>{u.forEach((m,d)=>this.setInst(c,l+d,m.p,m.r,{x:1.05,y:m.h*oe(v),z:1.05})),c.instanceMatrix.needsUpdate=!0}),this.job(1.5,v=>{const m=v<.55?1:1-oe((v-.55)/.45);h.forEach((d,M)=>this.setInst(c,M,d.p.clone().setY(-(1-m)*.6),d.r,{x:.8,y:Math.max(.001,d.h*m),z:.8})),u.forEach((d,M)=>this.setInst(c,l+M,d.p.clone().setY(-(1-m)*.9),d.r,{x:1.05,y:Math.max(.001,d.h*m),z:1.05})),c.instanceMatrix.needsUpdate=!0,p.material.color.setRGB(1-v*.6,.48*(1-v),.12*(1-v)),o.material.opacity=1-v,p.material.opacity=1-v*v,f.forEach(d=>d.material.opacity=.8*(1-v))},()=>{c.count=0,[o,p,g,...f].forEach(v=>this.kill(v))}),this.later(1.2,()=>this.fadeKill(g,.8,.85))}async fx_tidal_wave(t){await this.windup(t.from,4172031,"ACQUA",.14),Be.attack("ACQUA",(t.atk||1200)/1100),this.later(.32,()=>{this.persistentDecal(pt.frost,6080767,t.to,3.4,2.2,!0,.72),this.aftermath(t.to,"ACQUA",4172031,1.5)});const e=this.ground(t.from),n=this.ground(t.to),s=n.clone().sub(e).normalize(),r=q(s.z,0,-s.x),a=4172031;await this.job(.35,(v,m)=>{for(let d=0;d<10;d++){const M=v*18+d*.63,y=1.1-v*.5;this.add.emit(e.clone().add(q(Math.cos(M)*y,v*2+S(0,.4),Math.sin(M)*y)),q(0,1.2,0),d%3?a:14677759,S(.08,.16),.5,{drag:1})}});const o=new ee(2.8,1.8,40,20),l=o.attributes.position;for(let v=0;v<l.count;v++){const m=l.getY(v)/1.8+.5;l.setZ(v,Math.sin(m*Math.PI*.9)*.9*m-m*m*.4),l.setY(v,(m-.5)*1.8+.9)}o.computeVertexNormals();const c=new We({uniforms:{t:{value:0},o:{value:0},c:{value:new It(a)}},transparent:!0,depthWrite:!1,side:we,vertexShader:"varying vec2 vUv; uniform float t; void main(){ vUv=uv; vec3 p=position; p.z+=sin(uv.x*9.+t*6.)*.08*uv.y; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }",fragmentShader:`uniform float t,o; uniform vec3 c; varying vec2 vUv; ${Vs}
        void main(){ float n=fbm(vec2(vUv.x*5.,vUv.y*3.-t*2.)); float foam=smoothstep(.62,.9,n+vUv.y*.45); float edge=smoothstep(0.,.12,vUv.x)*smoothstep(1.,.88,vUv.x);
          float a=(.55+.45*n)*edge*smoothstep(1.02,.7,vUv.y+ (n-.5)*.3)*o; vec3 col=mix(c*.55,c*1.2,vUv.y)+vec3(foam)*1.1; gl_FragColor=vec4(col,a); }`}),h=new et(o,c);h.renderOrder=23,this.scene.add(h),h.lookAt(h.position.clone().sub(s));const f=e.clone().addScaledVector(s,.3),u=e.distanceTo(n);await this.job(.5,(v,m)=>{const d=Ha(Math.min(1,v*1.15));h.position.copy(f).addScaledVector(s,(u-.2)*d),h.scale.set(.7+.6*v,.6+.9*v,1),c.uniforms.o.value=Math.min(1,v*3),c.uniforms.t.value+=m;for(let M=0;M<6;M++)this.add.emit(h.position.clone().addScaledVector(r,S(-1.3,1.3)).add(q(0,S(1.2,2.4)*h.scale.y*.9,0)),s.clone().multiplyScalar(S(1,3)).add(q(0,S(0,1.5),0)),15268863,S(.05,.12),.6,{g:4})}),this.impactCore(t.to,a,1.1,.7);for(let v=0;v<90;v++){const m=q(S(-1.6,1.6),S(2.5,6.5),S(-1.6,1.6));this.norm.emit(t.to.clone().add(q(S(-.3,.3),-.3,S(-.3,.3))),m,Math.random()<.4?16777215:8177919,S(.06,.14),S(.8,1.3),{g:9,drag:.3})}const p=this.bill(t.to.clone().add(q(0,.6,0)),2.6,12577023,2783952,1,1,2.4);p.scale.y=3.4,this.job(.7,(v,m)=>{p.material.uniforms.o.value=1-v,p.material.uniforms.t.value+=m*2,p.scale.set(2.6*(1+v*.5),3.4*(1+v),1),this.face(p)},()=>this.kill(p));for(let v=0;v<3;v++)this.later(v*.15,()=>{const m=this.decal(pt.ring,10476799,n,.3,.9);this.job(.9,d=>{m.scale.setScalar(.3+4*oe(d)),m.material.opacity=.9*(1-d)},()=>this.kill(m))});const g=this.decal(pt.scorch,866918,n,3.2,.8,0,!1);this.later(.9,()=>this.fadeKill(g,1,.8)),this.job(.45,(v,m)=>{c.uniforms.o.value=1-v,c.uniforms.t.value+=m,h.scale.y*=.97,h.position.addScaledVector(s,m*1.2)},()=>this.kill(h)),this.later(.15,()=>this.smoke(n,4,10139856,1.4,1.4,.5)),await this.wait(.1)}tendril(t,e,n,s=.07){const r=t.clone().lerp(e,.5).add(q(S(-1,1),S(1,2),S(-1,1))),a=new Xr([t,t.clone().lerp(r,.5).add(q(S(-.4,.4),.3,S(-.4,.4))),r,e]),o=new Qn(a,40,s,6,!1);o.attributes.position;const l=new We({uniforms:{k:{value:0},c:{value:new It(n)},t:{value:0},o:{value:1}},transparent:!0,depthWrite:!1,blending:Ht,vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float k,t,o; uniform vec3 c; varying vec2 vUv; ${Vs} void main(){ if(vUv.x>k) discard; float n=fbm(vec2(vUv.x*12.-t*3.,vUv.y*3.)); float tip=smoothstep(k-.08,k,vUv.x);
        vec3 col=c*(.5+n*1.4)+vec3(.9,.7,1.)*tip*1.5; gl_FragColor=vec4(col*o*(.6+.4*sin(vUv.y*6.28*2.)),1.); }`}),c=new et(o,l);return c.renderOrder=23,this.scene.add(c),c}async fx_shadow_tendrils(t){await this.windup(t.from,10178047,"BUIO",.14),Be.attack("BUIO",(t.atk||1200)/1100),this.later(.3,()=>{this.persistentDecal(pt.voidDecal,10178047,t.to,3.4,2.3,!0,.85),this.aftermath(t.to,"BUIO",10178047,1.6)});const e=this.ground(t.to),n=t.variant==="eclipse"?11563263:10178047,s=this.decal(pt.scorch,0,e,.2,.95,0,!1),r=this.decal(pt.runes,n,e,.2,.9);this.converge(t.from,n,50,1.2,.35,0),await this.job(.4,(l,c)=>{s.scale.setScalar(.2+3.4*oe(l)),r.scale.setScalar(.2+3*oe(l)),r.rotation.z+=c*2;for(let h=0;h<3;h++)this.norm.emit(e.clone().add(q(S(-1.2,1.2),.05,S(-1,1))),q(0,S(.4,1.2),0),1181720,S(.15,.3),.8,{drag:1})});const a=[];for(let l=0;l<7;l++){const c=l/7*6.28;a.push(this.tendril(e.clone().add(q(Math.cos(c)*1.3,0,Math.sin(c)*1.1)),t.to.clone().add(q(S(-.3,.3),S(-.4,.6),S(-.2,.2))),l%2?n:5905056,S(.05,.1)))}this.lightPulse(e.clone().setY(1),n,25,.9,1),await this.job(.38,(l,c)=>a.forEach((h,f)=>{h.material.uniforms.k.value=oe(Math.min(1,l*1.25-f*.03)),h.material.uniforms.t.value+=c})),await this.job(.14,()=>{for(let l=0;l<12;l++){const c=q(S(-1,1),S(-1,1),S(-1,1)).normalize().multiplyScalar(1.4);this.add.emit(t.to.clone().add(c),c.clone().multiplyScalar(-7),n,.14,.2,{drag:0,s1:.02})}}),this.impactCore(t.to,n,1.1,.7);const o=this.bill(t.to,3,0,1703974,0,1,2);this.fadeKill(o,.9,1,1),this.smoke(e,8,853522,1.6,1.8,.9),this.job(.8,(l,c)=>a.forEach(h=>{h.material.uniforms.o.value=1-l,h.material.uniforms.t.value+=c*3}),()=>a.forEach(l=>this.kill(l))),this.job(1.3,(l,c)=>{r.material.opacity=.9*(1-l),r.rotation.z-=c*3,s.material.opacity=.95*(1-l*l)},()=>{this.kill(r),this.kill(s)}),await this.wait(.08)}async fx_feral_claws(t){await this.windup(t.from,7328330,"BESTIA",.14),Be.attack("BESTIA",(t.atk||1200)/1100),this.later(.28,()=>{this.persistentDecal(pt.crack,7328330,t.to,3,2.1,!0,.78),this.aftermath(t.to,"BESTIA",7328330,1.5)});const e=8257354,n=t.from,s=this.ground(t.to),r=this.bill(n.clone().add(q(0,-.1,0)),2.6,4173344,14221200,1,0,2.5);r.scale.y=3.4,await this.job(.34,(c,h)=>{r.material.uniforms.o.value=c*.8,r.material.uniforms.t.value+=h*3,this.face(r);for(let f=0;f<5;f++)this.add.emit(n.clone().add(q(S(-.6,.6),S(-.8,.6),S(-.3,.3))),q(0,S(1.5,3),0),e,S(.06,.14),.5,{drag:.5})}),this.fadeKill(r,.5,.8);const a=[-.6,.05,.7];for(let c=0;c<3;c++)this.later(c*.07,()=>{const h=new Wt({map:pt.slash,color:c===1?16777215:e,transparent:!0,blending:Ht,depthWrite:!1,side:we}),f=new et(new ee(3.4,.85),h);f.position.copy(t.to).add(q(0,.1,0)),f.renderOrder=25,this.face(f),f.rotateZ(a[c]+Math.PI*.1),this.scene.add(f),this.shake=Math.max(this.shake,.45+c*.1),this.lightPulse(t.to,e,30,.25,c%2);for(let u=0;u<24;u++){const p=q(S(-1,1),S(-.3,1),S(-1,1)).multiplyScalar(4);this.add.emit(t.to.clone(),p,u%2?16777215:e,S(.05,.1),S(.3,.6),{g:5,drag:1})}this.job(.35,u=>{h.opacity=1-u*u,f.scale.set(.4+.9*oe(Math.min(1,u*3)),1-u*.6,1)},()=>this.kill(f))});await this.wait(.2),this.impactCore(t.to,e,.9,.8);const o=this.decal(pt.claws,2759178,s,2.4,.9,S(-.4,.4),!1),l=this.decal(pt.claws,e,s,2.4,.8,o.rotation.z);this.job(1.2,c=>{l.material.opacity=.8*(1-c)},()=>this.kill(l)),this.later(1,()=>this.fadeKill(o,.9,.9));for(let c=0;c<26;c++)this.norm.emit(t.to.clone().add(q(S(-.4,.4),S(-.2,.4),S(-.3,.3))),q(S(-2,2),S(.5,3),S(-2,2)),Math.random()<.5?3828256:10157920,S(.05,.1),S(.8,1.3),{g:4,drag:.8});await this.wait(.08)}async shardVolley(t,e,n,s,r=.32){const a=this.shards,o=a.count;a.count=Math.min(60,o+n);const l=[];for(let p=0;p<n;p++)l.push({s:t.clone().add(q(S(-.6,.6),S(-.3,.7),S(-.4,.4))),e:e.clone().add(q(S(-.35,.35),S(-.4,.4),S(-.25,.25))),d:S(0,.35),sc:S(.8,1.6)});const c=new Pn,h=q(0,1,0),f=new le,u=new R;return await this.job(r+.35,p=>{const g=p*(r+.35);l.forEach((v,m)=>{const d=Math.max(0,Math.min(1,(g-v.d)/r)),M=v.s.clone().lerp(v.e,Ha(d)*.6+d*.4).add(q(0,Math.sin(d*Math.PI)*.3,0));c.setFromUnitVectors(h,v.e.clone().sub(v.s).normalize()),u.setScalar(d>0?v.sc:.001),f.compose(M,c,u),a.setMatrixAt(o+m,f),d>0&&d<1&&this.add.emit(M,q(0,0,0),s,.12,.25,{s1:.01})}),a.instanceMatrix.needsUpdate=!0}),()=>{a.count=o}}async fx_frost_shards(t){await this.windup(t.from,7396607,"GHIACCIO",.14),Be.attack("GHIACCIO",(t.atk||1200)/1100),this.later(.28,()=>{this.debrisBurst(t.to.clone().setY(.45),28,5.2,1.35,this.shards),this.persistentDecal(pt.frost,11072255,t.to,3.5,2.35,!0,.9),this.aftermath(t.to,"GHIACCIO",7396607,1.6)});const e=9429247,n=this.ground(t.to),s=this.bill(t.from,2.2,13628671,3836624,1,0,2);await this.job(.32,(h,f)=>{s.material.uniforms.o.value=h*.7,s.material.uniforms.t.value+=f*2,this.face(s);for(let u=0;u<4;u++)this.add.emit(t.from.clone().add(q(S(-1,1),S(-.8,.8),S(-.5,.5))),q(0,.2,0),16777215,S(.04,.08),.5)}),this.fadeKill(s,.4,.7);const r=await this.shardVolley(t.from,t.to,22,e,.28);this.impactCore(t.to,e,1,.55),r();const a=this.shards,o=[];for(let h=0;h<14;h++){const f=h/14*6.28;o.push({p:n.clone().add(q(Math.cos(f)*S(.3,.7),0,Math.sin(f)*S(.25,.5))),r:q(Math.sin(f)*.5,f,-Math.cos(f)*.5),s:S(1.4,2.6)})}const l=a.count;a.count=l+o.length;const c=this.decal(pt.frost,12579071,n,3.2,1,S(0,6));this.job(.25,h=>{o.forEach((f,u)=>this.setInst(a,l+u,f.p,f.r,{x:f.s,y:f.s*1.4*oe(h),z:f.s})),a.instanceMatrix.needsUpdate=!0}),this.later(.9,()=>{a.count=l;for(let h=0;h<50;h++)this.add.emit(t.to.clone().add(q(S(-.6,.6),S(-.9,.3),S(-.4,.4))),q(S(-2,2),S(0,3),S(-2,2)),15268863,S(.05,.1),.7,{g:6});this.shake=.2,this.smoke(n,4,13625599,1.2,1.3,.4)}),this.job(1.6,h=>c.material.opacity=1-h,()=>this.kill(c)),await this.wait(.1)}async fx_dardo(t){await this.windup(t.from,t.color||10186239,t.variant==="frost"?"GHIACCIO":t.variant==="dawn"?"LUCE":"BUIO",.14),Be.attack(t.variant==="frost"?"GHIACCIO":t.variant==="dawn"?"LUCE":"BUIO",(t.atk||1200)/1100),this.later(.28,()=>this.aftermath(t.to,t.variant==="frost"?"GHIACCIO":t.variant==="dawn"?"LUCE":"BUIO",t.color||10186239,1.45));const e=t.color,n=t.variant==="dawn",s=t.variant==="frost",r=t.to.clone().sub(t.from).normalize(),a=new et(new ee(1,1),new Wt({map:pt.runes,color:e,transparent:!0,blending:Ht,depthWrite:!1,side:we}));if(a.position.copy(t.from).addScaledVector(r,.55),a.lookAt(a.position.clone().add(r)),a.renderOrder=24,this.scene.add(a),this.lightPulse(t.from,e,20,.7,1),await Promise.all([this.converge(a.position,e,70,1.4,.45),this.job(.45,(f,u)=>{a.scale.setScalar(1.6*oe(f)),a.rotateZ(u*3)})]),n)return this.kill(a),this.fx_alba(t);const o=this.bill(t.from,s?.9:1.1,e,16777215,1,1.3,1.5);let l=null;if(s){const f=this.shards;l=f.count,f.count=l+1}const c=new Pn().setFromUnitVectors(q(0,1,0),r),h=new le;await this.job(.24,(f,u)=>{const p=t.from.clone().lerp(t.to,Ha(f)*.5+f*.5);o.position.copy(p),this.face(o),o.material.uniforms.t.value+=u*4,l!=null&&(h.compose(p,c,q(3,3.4,3)),this.shards.setMatrixAt(l,h),this.shards.instanceMatrix.needsUpdate=!0);for(let g=0;g<14;g++)this.add.emit(p.clone().addScaledVector(r,-S(0,.4)).add(q(S(-.06,.06),S(-.06,.06),S(-.06,.06))),r.clone().multiplyScalar(-S(.3,1)),g%3?e:16777215,S(.1,.22),S(.2,.45),{drag:2,s1:.01});a.material.opacity=1-f*.5}),this.kill(o),l!=null&&(this.shards.count=l),this.fadeKill(a,.3),this.impactCore(t.to,e,1.1,.6);for(let f=0;f<40;f++)this.add.emit(t.to.clone(),r.clone().multiplyScalar(S(2,6)).add(q(S(-1.5,1.5),S(-1,1.5),S(-1.5,1.5))),f%2?e:16777215,S(.05,.11),S(.3,.6),{drag:1.5});if(s){const f=this.decal(pt.frost,12579071,this.ground(t.to),2.6,1);this.job(1.3,u=>f.material.opacity=1-u,()=>this.kill(f)),this.debrisBurst(t.to,0,0,0),this.shardVolley(t.to.clone().add(q(0,.3,0)),t.to.clone().addScaledVector(r,1.2).add(q(0,-.6,0)),8,e,.2).then(u=>u())}await this.wait(.08)}shaft(t,e,n,s,r,a){const o=new en(n,s,1,10,1,!0),l=new We({uniforms:{t:{value:S(0,9)},o:{value:0},c1:{value:new It(r)},c2:{value:new It(a)}},transparent:!0,depthWrite:!1,blending:Ht,side:we,vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float t,o; uniform vec3 c1,c2; varying vec2 vUv; ${Vs} void main(){ float n=fbm(vec2(vUv.x*6.,vUv.y*2.5-t*1.6)); float e=pow(abs(sin(vUv.x*6.2832)),.6); float f=smoothstep(0.,.25,vUv.y)*.9+.1;
        gl_FragColor=vec4(mix(c1,c2,n)*(.3+n*.9)*e*f*o,1.); }`}),c=new et(o,l);return c.renderOrder=23,this.scene.add(c),this.placeShaft(c,t,e),c}placeShaft(t,e,n){const s=e.clone().add(n).multiplyScalar(.5);t.position.copy(s),t.scale.set(1,e.distanceTo(n),1),t.quaternion.setFromUnitVectors(q(0,1,0),e.clone().sub(n).normalize())}async fx_alba(t){await this.windup(t.from,16770720,"LUCE",.14),Be.attack("LUCE",(t.atk||1200)/1100),this.later(.3,()=>{this.persistentDecal(pt.runes,16769168,t.to,3.6,2.2,!0,.82),this.aftermath(t.to,"LUCE",16770720,1.6)});const e=16761402,n=16747040,s=16773304,r=this.ground(t.to),a=r.clone().add(q(-.5,7,-.6)),o=this.decal(pt.runes,e,r,.3,0),l=this.decal(pt.ring,n,r,.3,0),c=[];for(let d=0;d<7;d++){const M=d/7*6.283,y=r.clone().add(q(Math.cos(M)*1.5,0,Math.sin(M)*1.1)),_=this.shaft(a.clone().add(q(S(-.5,.5),0,S(-.5,.5))),y,.06,.3+S(0,.15),n,s);c.push({sh:_,a:M})}const h=this.bill(a.clone().add(q(0,-.3,0)),.1,e,n,1,0,2);this.lightPulse(r.clone().setY(2.5),e,14,1.4,1),await this.job(.55,(d,M)=>{const y=oe(d);o.scale.setScalar(.3+3.6*y),o.rotation.z+=M*1.6,o.material.opacity=y*.9,l.scale.setScalar(.3+4.2*y),l.material.opacity=y*.5,c.forEach(_=>{_.sh.material.uniforms.o.value=y*.6,_.sh.material.uniforms.t.value+=M}),h.scale.setScalar(2.2*y),h.material.uniforms.o.value=y*.8,this.face(h);for(let _=0;_<3;_++)this.add.emit(r.clone().add(q(S(-1.6,1.6),.05,S(-1.2,1.2))),q(S(-.1,.1),S(.6,1.6),S(-.1,.1)),Math.random()<.4?s:e,S(.05,.1),1.1,{drag:.4})});const f=this.shaft(a,a.clone().lerp(r,.02),.1,.3,n,s);f.material.uniforms.o.value=1,this.shake=.2,await this.job(.16,(d,M)=>{const y=a.clone().lerp(r,Ha(d));this.placeShaft(f,a,y),f.material.uniforms.t.value+=M*3,c.forEach(_=>_.sh.material.uniforms.o.value=.6+d*.5);for(let _=0;_<8;_++)this.add.emit(y.clone().add(q(S(-.15,.15),S(0,1.2),S(-.15,.15))),q(0,S(-1,1),0),_%2?e:s,S(.08,.16),.35,{drag:2})}),this.impactCore(t.to,e,.95,.8),this.lightPulse(t.to,16765024,48,.8,1);const u=this.decal(pt.star,e,r,.5,1),p=this.decal(pt.scorch,16752688,r,2.6,.95),g=this.decal(pt.crack,16765040,r,2.8,.9,S(0,6)),v=[0,1,2].map(()=>this.decal(pt.ring,n,r,.3,.9)),m=[];for(const d of[1,-1]){const M=new ee(1,.5).translate(.5,.12,0),y=new Wt({map:pt.wing,color:s,transparent:!0,opacity:0,blending:Ht,depthWrite:!1,side:we}),_=new et(M,y);_.position.copy(t.to).add(q(0,.15,0)),_.renderOrder=26,this.scene.add(_),m.push({w:_,sgn:d})}for(let d=0;d<46;d++)this.norm.emit(t.to.clone().add(q(S(-.4,.4),S(-.2,.6),S(-.4,.4))),q(S(-2.5,2.5),S(.8,3.6),S(-2.5,2.5)),Math.random()<.5?16771488:16756784,S(.07,.13),S(1,1.7),{g:1.2,drag:1.1});this.smoke(r,4,6965784,1.3,1.6,.6),this.job(.75,(d,M)=>{const y=oe(d);u.scale.setScalar(.5+6*y),u.rotation.z+=M*.8,u.material.opacity=(1-d)*.9,v.forEach((_,U)=>{const C=Math.max(0,d*1.3-U*.15);_.scale.setScalar(.3+(3+U*1.4)*oe(Math.min(1,C))),_.material.opacity=.9*Math.max(0,1-C)}),m.forEach(({w:_,sgn:U})=>{this.face(_),_.scale.set(U*(.6+2.8*y),.6+2.8*y,1),_.material.opacity=(d<.15?d/.15:1-(d-.15)/.85)*.85});for(let _=0;_<3;_++)this.add.emit(t.to.clone().add(q(S(-.6,.6),S(-.5,1),S(-.4,.4))),q(S(-.6,.6),S(1,3),S(-.3,.3)),e,S(.05,.1),.8,{drag:.6})},()=>{[u,...v].forEach(d=>this.kill(d)),m.forEach(({w:d})=>this.kill(d))}),this.job(1.5,(d,M)=>{const y=1-oe(d);f.material.uniforms.o.value=1*y*y,f.scale.x=f.scale.z=1+d*2,c.forEach(_=>{_.sh.material.uniforms.o.value=1.1*y,_.sh.material.uniforms.t.value+=M}),o.material.opacity=.9*y,o.rotation.z+=M,l.material.opacity=.5*y,h.material.uniforms.o.value=.8*y,this.face(h),p.material.color.setRGB(1-d*.75,.63-d*.5,.19-d*.15),p.material.opacity=.95*(1-d*d),g.material.opacity=.9*y,Math.random()<.7&&this.add.emit(r.clone().add(q(S(-1.2,1.2),.05,S(-1,1))),q(S(-.2,.2),S(.5,1.3),S(-.2,.2)),Math.random()<.5?n:e,S(.04,.08),1.2,{drag:.3})},()=>{[o,l,p,g].forEach(d=>this.kill(d)),this.kill(f),c.forEach(d=>this.kill(d.sh)),this.kill(h)}),await this.wait(.3)}async fx_onda(t){await this.windup(t.from,t.color||10178047,"BUIO",.14),Be.attack("BUIO",(t.atk||1300)/1100),this.later(.3,()=>{this.persistentDecal(pt.voidDecal,t.color||10178047,t.to,3.8,2.2,!0,.85),this.aftermath(t.to,"BUIO",t.color||10178047,1.55)});const e=t.color,n=t.targets||[t.to],s=n.reduce((f,u)=>f.add(u),q(0,0,0)).multiplyScalar(1/n.length),r=t.from.clone().lerp(s,.35).add(q(0,2.4,0)),a=new et(new Xn(.45,24,16),new Wt({color:0}));a.position.copy(r),a.renderOrder=22,this.scene.add(a);const o=this.bill(r,.1,e,9064672,1,.65,2.5);this.lightPulse(r,e,14,1.2,1),await this.job(.5,(f,u)=>{a.scale.setScalar(oe(f)),o.scale.setScalar(1.8*oe(f)),o.material.uniforms.t.value+=u*2,o.position.copy(r).addScaledVector(this.camera.position.clone().sub(r).normalize(),-.05),this.face(o);for(let p=0;p<6;p++){const g=S(0,6.28);this.add.emit(r.clone().add(q(Math.cos(g)*.5,Math.sin(g)*.5,0)),q(Math.cos(g),Math.sin(g),0).multiplyScalar(S(.5,1.5)),e,S(.06,.14),.6,{drag:1})}});const l=new et(new Xi(.1,1,64,1,0,Math.PI*1.15),new We({uniforms:{t:{value:0},o:{value:1},c:{value:new It(e)}},transparent:!0,depthWrite:!1,blending:Ht,side:we,vertexShader:"varying vec2 vUv; varying vec3 vP; void main(){ vUv=uv; vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float t,o; uniform vec3 c; varying vec3 vP; ${Vs} void main(){ float r=length(vP.xy); float band=smoothstep(.55,.92,r)*smoothstep(1.,.93,r); float n=fbm(vec2(atan(vP.y,vP.x)*4.-t*5.,r*6.));
        gl_FragColor=vec4((c*(.35+n*.95)+vec3(.8,.6,1.)*pow(band,4.)*.18)*band*o*.8,1.); }`}));l.rotation.x=-Math.PI/2,l.position.copy(this.ground(r)).setY(.5),l.rotation.z=Math.atan2(s.x-r.x,-(s.z-r.z))-Math.PI*.075-Math.PI/2,l.renderOrder=24,this.scene.add(l);const c=this.ground(r).distanceTo(this.ground(s))+1.2,h=new Set;await this.job(.42,(f,u)=>{const p=.3+c*oe(f);l.scale.set(p,p,1),l.material.uniforms.t.value+=u,l.position.y=.4+.4*Math.sin(f*3.14),n.forEach((g,v)=>{!h.has(v)&&this.ground(g).distanceTo(l.position.clone().setY(0))<p&&(h.add(v),this.impactCore(g,e,v?.8:1,.45,!0),this.smoke(this.ground(g),3,656400,1.3,1.4,.7))})}),n.forEach((f,u)=>{h.has(u)||this.impactCore(f,e,.9,.45,!0)}),this.fadeKill(l,.4),this.job(.6,f=>{a.scale.setScalar(1-f),o.material.uniforms.o.value=.65*(1-f)},()=>{this.kill(a),this.kill(o)}),await this.wait(.1)}async fx_velo(t){await this.windup(t.from,t.color||8448096,"BESTIA",.14),Be.attack("BESTIA",(t.atk||1100)/1100),this.later(.28,()=>this.aftermath(t.to,"BESTIA",t.color||8448096,1.5));const e=t.color,n=this.ground(t.to),s=[];for(let o=0;o<5;o++){const l=o/5*6.28;s.push(n.clone().add(q(Math.cos(l)*1.2,.1,Math.sin(l)*.9)))}this.converge(t.from,e,40,1.1,.35),await this.job(.35,o=>{s.forEach(l=>{for(let c=0;c<2;c++)this.add.emit(l.clone().add(q(0,o*.4,0)),q(S(-.2,.2),S(.2,.6),S(-.2,.2)),e,S(.08,.16),.4)})}),this.shake=.3,this.lightPulse(n.clone().setY(1.2),10157888,30,1.4,1);const r=[];for(let o=0;o<9;o++){const l=this.bill(t.to.clone().add(q(S(-.7,.7),S(-.6,.7),S(-.4,.4))),S(1.4,2.2),9109296,1722888,o%3?1:0,0,2.6);r.push({b:l,s:l.scale.x,v:q(S(-.2,.2),S(.05,.25),S(-.1,.1))})}const a=this.decal(pt.scorch,2775568,n,3.2,0,0,!1);this.impactCore(t.to,e,.8,.35),this.job(1.9,(o,l)=>{r.forEach((c,h)=>{const f=c.b.material.uniforms;f.o.value=(o<.15?o/.15:1-Math.max(0,o-.55)/.45)*(c.b.material.blending===Ht?.7:.55),f.t.value+=l*.8,c.b.position.addScaledVector(c.v,l),c.b.scale.setScalar(c.s*(1+o*.6)),this.face(c.b)}),a.material.opacity=Math.min(.8,o*3)*(1-Math.max(0,o-.7)/.3);for(let c=0;c<4;c++)this.add.emit(t.to.clone().add(q(S(-1,1),S(-.8,1),S(-.6,.6))),q(S(-.3,.3),S(-.1,.4),S(-.3,.3)),Math.random()<.5?13172592:7328330,S(.04,.09),S(.6,1.1),{drag:1});Math.random()<.3&&this.norm.emit(t.to.clone().add(q(S(-.4,.4),S(-.2,.4),S(-.2,.2))),q(0,-.5,0),4885008,.07,.9,{g:3})},()=>{r.forEach(o=>this.kill(o.b)),this.kill(a)}),await this.wait(.35)}async fx_light_rays(t){return this.fx_alba(t)}async fx_flames(t){await this.windup(t.from,16738846,"FUOCO",.14),Be.attack("FUOCO",(t.atk||1200)/1100);const e=this.light;e.color.set(16738846),this.job(.32,g=>{const v=t.from.clone().lerp(t.to,oe(g));v.y+=Math.sin(g*Math.PI)*.45,e.position.set(v.x,Math.max(.9,v.y),v.z),e.intensity=62*(1-g*.25),this.puff(v,q(S(-.5,.5),S(.4,1.1),S(-.5,.5)),Math.random()<.45?16762952:16732690,.45,1.45,.34,!0,.78),Math.random()<.55&&this.puff(v.clone().add(q(0,.15,0)),q(S(-.4,.4),S(.9,1.7),S(-.4,.4)),2365974,.4,1.4,.75,!1,.5)},()=>{this.persistentDecal(pt.scorch,1706756,t.to,3.4,2.3,!1,.85),this.persistentDecal(pt.crack,16738328,t.to,2.8,2.1,!0,.85),this.aftermath(t.to,"FUOCO",16734750,1.6)});const n=16734750,s=16765024,r=this.ground(t.to),a=this.ground(t.from);this.converge(t.from,n,55,1.5,.32,s);const o=this.decal(pt.crack,n,a,2.2,0);this.lightPulse(t.from,n,32,.6,0),await this.job(.32,g=>{o.material.opacity=Math.sin(g*3.14),o.scale.setScalar(.8+g*1.4)});const l=[];for(let g=0;g<10;g++){const v=this.bill(t.from.clone(),S(.9,1.5),s,n,1,0,2.2);l.push({b:v,off:g/10,ang:g*1.25})}const c=t.to.clone().sub(t.from),h=q(-c.z,0,c.x).normalize();await this.job(.42,(g,v)=>{l.forEach(m=>{const d=Math.max(0,Math.min(1,(g-m.off*.35)/.65)),M=t.from.clone().lerp(t.to,oe(d)),y=.38*Math.sin(d*3.14);M.addScaledVector(h,Math.cos(m.ang+g*14)*y),M.y+=Math.sin(m.ang+g*14)*y*.7+Math.sin(d*3.14)*.45,m.b.position.copy(M),m.b.material.uniforms.t.value+=v*4,m.b.material.uniforms.o.value=d>0?Math.sin(d*3.14)*1.15:0,m.b.scale.setScalar(.8+d*1.2),this.face(m.b)});for(let m=0;m<8;m++){const d=t.from.clone().lerp(t.to,Math.min(1,g+S(-.15,.05)));this.add.emit(d.add(q(S(-.4,.4),S(-.3,.5),S(-.4,.4))),q(S(-.8,.8),S(1.2,3.2),S(-.8,.8)),Math.random()<.4?s:n,S(.08,.2),S(.4,.8),{drag:1.2})}},()=>{l.forEach(g=>this.kill(g.b)),this.kill(o)}),this.impactCore(t.to,n,1.35,.65),this.lightPulse(t.to,n,65,.75,1);const f=this.decal(pt.scorch,16728080,r,3.6,.95),u=this.decal(pt.ring,s,r,1,1),p=[];for(let g=0;g<7;g++)p.push(this.bill(t.to.clone().add(q(S(-.7,.7),S(-.2,.9),S(-.5,.5))),S(1.4,2.2),s,13639688,1,1,2.4));for(let g=0;g<90;g++){const v=S(0,6.28),m=S(1.5,5.5);this.add.emit(t.to.clone(),q(Math.cos(v)*m,S(1,5.5),Math.sin(v)*m),Math.random()<.45?s:n,S(.08,.22),S(.5,1.1),{g:3,drag:.8})}this.smoke(r.clone().setY(.3),7,2101260,1.4,1.5,.9),this.job(1.2,(g,v)=>{u.scale.setScalar(1+oe(g)*4.2),u.material.opacity=1-g,f.material.opacity=.95*(1-g*g),p.forEach(m=>{m.position.y+=v*1.4,m.scale.setScalar(m.scale.x+v*.8),m.material.uniforms.t.value+=v*3,m.material.uniforms.o.value=Math.max(0,1-g*1.4),this.face(m)})},()=>{this.kill(f),this.kill(u),p.forEach(g=>this.kill(g))}),await this.wait(.22)}_boltMesh(t,e,n,s=.07,r=12,a=.42){const o=[];for(let f=0;f<=r;f++){const u=f/r,p=t.clone().lerp(e,u);if(f>0&&f<r){const g=a*Math.sin(u*Math.PI);p.add(q(S(-g,g),S(-g*.7,g*.7),S(-g,g)))}o.push(p)}const l=new Xr(o),c=new et(new Qn(l,r*2,s,6,!1),new Wt({color:16777215,transparent:!0,blending:Ht,depthWrite:!1})),h=new et(new Qn(l,r*2,s*2.5,6,!1),new Wt({color:n,transparent:!0,blending:Ht,depthWrite:!1,opacity:.65}));return c.renderOrder=24,h.renderOrder=23,this.scene.add(c,h),[c,h]}async fx_lightning(t){await this.windup(t.from,16056154,"ELETTRO",.14),Be.attack("ELETTRO",(t.atk||1200)/1100),this.later(.18,()=>{this.persistentDecal(pt.crack,6479103,t.to,3.5,2.2,!0,.9),this.aftermath(t.to,"ELETTRO",16056154,1.55)});const e=16056154,n=7401727,s=this.ground(t.to);this.converge(t.from,e,50,1.4,.28,n);const r=this.decal(pt.ring,n,this.ground(t.from),2.2,0);await this.job(.28,h=>{r.material.opacity=Math.sin(h*3.14),r.rotation.z+=.15,Math.random()<.6&&this.add.emit(t.from.clone().add(q(S(-.7,.7),S(-.4,.8),S(-.7,.7))),q(S(-2,2),S(-1,2),S(-2,2)),Math.random()<.5?e:n,S(.06,.14),.22)},()=>this.kill(r));const a=s.clone().setY(8.5),o=[...this._boltMesh(t.from,t.to,e,.065,11,.45),...this._boltMesh(t.from,t.to,n,.04,10,.6),...this._boltMesh(a,t.to,e,.09,14,.55),...this._boltMesh(a.clone().add(q(.6,0,-.5)),t.to,n,.045,12,.7)];this.impactCore(t.to,e,1.3,.65),this.lightPulse(t.to,16777215,75,.5,1);const l=this.decal(pt.crack,n,s,3.4,1),c=this.decal(pt.ring,e,s,.8,1);for(let h=0;h<85;h++){const f=S(0,6.28),u=S(2,6.5);this.add.emit(t.to.clone(),q(Math.cos(f)*u,S(.5,4.5),Math.sin(f)*u),Math.random()<.5?e:n,S(.05,.15),S(.25,.65),{drag:1.5})}await this.job(.48,h=>{const f=(Math.floor(h*28)%2===0?1:.35)*(1-h*.6);o.forEach(u=>{u.material.opacity=f}),c.scale.setScalar(.8+oe(h)*4.5),c.material.opacity=1-h,l.material.opacity=1-h*.8},()=>{o.forEach(h=>this.kill(h)),this.kill(c),this.kill(l)}),await this.wait(.12)}async fx_whirlwind(t){await this.windup(t.from,10481880,"VENTO",.14),Be.attack("VENTO",(t.atk||1200)/1100),this.later(.28,()=>{this.persistentDecal(pt.shockwave,10481880,t.to,3.4,2.1,!0,.7),this.aftermath(t.to,"VENTO",10481880,1.6)});const e=10481880,n=15269880,s=this.ground(t.to);this.converge(t.from,e,45,1.6,.3,n);const r=new et(new en(1.5,.28,3.6,28,1,!0),new We({uniforms:{t:{value:0},o:{value:0},c1:{value:new It(e)},c2:{value:new It(n)}},transparent:!0,depthWrite:!1,blending:Ht,side:we,vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float t,o; uniform vec3 c1,c2; varying vec2 vUv; ${Vs}
          void main(){ float sw=fbm(vec2(vUv.x*8.+vUv.y*5.-t*6., vUv.y*4.-t*2.));
            float band=smoothstep(.35,.85,sw)*smoothstep(0.,.18,vUv.y)*smoothstep(1.,.78,vUv.y);
            gl_FragColor=vec4(mix(c1,c2,band)*band*o*1.35, 1.); }`}));r.position.copy(this.ground(t.from)).setY(1.7),r.renderOrder=23,this.scene.add(r);const a=[];for(let l=0;l<3;l++){const c=new et(new ee(2.6,.42),new Wt({map:pt.slash,color:l===1?n:e,transparent:!0,blending:Ht,depthWrite:!1,side:we,opacity:0}));c.position.copy(t.to),c.rotation.set(S(-.3,.3),S(0,3),(l-1)*.55),c.renderOrder=24,this.scene.add(c),a.push(c)}await this.job(.48,(l,c)=>{const h=this.ground(t.from).lerp(s,oe(l));r.position.set(h.x,1.7,h.z),r.rotation.y+=c*11,r.material.uniforms.t.value+=c*2.5,r.material.uniforms.o.value=Math.sin(l*3.14)*1.1;for(let f=0;f<6;f++){const u=l*16+f*1.05,p=.4+f%3*.35;this.add.emit(q(h.x+Math.cos(u)*p,S(.2,2.6),h.z+Math.sin(u)*p),q(-Math.sin(u)*2.5,S(1,2.5),Math.cos(u)*2.5),Math.random()<.4?n:e,S(.07,.15),.45)}}),this.impactCore(t.to,e,1.2,.5),this.lightPulse(t.to,e,45,.5,1);const o=this.decal(pt.ring,e,s,.7,1);await this.job(.45,(l,c)=>{r.position.set(s.x,1.7+l*.8,s.z),r.scale.set(1+l*.7,1+l*.3,1+l*.7),r.rotation.y+=c*14,r.material.uniforms.o.value=(1-l)*1,r.material.uniforms.t.value+=c*3,o.scale.setScalar(.7+oe(l)*4.2),o.material.opacity=1-l,a.forEach((h,f)=>{h.material.opacity=Math.sin(l*3.14),h.scale.setScalar(.7+l*.9),h.rotation.z+=c*(f%2?4:-4)})},()=>{this.kill(r),this.kill(o),a.forEach(l=>this.kill(l))}),await this.wait(.12)}async fx_void_strike(t){await this.windup(t.from,12091647,"BUIO",.14),Be.attack("BUIO",(t.atk||1200)/1100),this.later(.28,()=>{this.persistentDecal(pt.voidDecal,11563263,t.to,3.3,2.2,!0,.82),this.aftermath(t.to,"BUIO",12091647,1.55)});const e=t.color||12103880,n=5781672,s=this.ground(t.to);this.converge(t.to,n,65,2.2,.35,16777215);const r=new et(new Xn(.55,20,16),new Wt({color:328202}));r.position.copy(t.to),r.scale.setScalar(.01),r.renderOrder=23,this.scene.add(r);const a=this.bill(t.to,.1,14735615,n,1,.9,2.2),o=this.decal(pt.runes,e,s,2.6,0);await this.job(.38,(h,f)=>{const u=oe(h);r.scale.setScalar(u),a.scale.setScalar(2*u),a.material.uniforms.t.value+=f*3,this.face(a),o.material.opacity=u*.85,o.rotation.z-=f*2.4});const l=new et(new ee(3.4,.6),new Wt({map:pt.slash,color:15788287,transparent:!0,blending:Ht,depthWrite:!1,side:we}));l.position.copy(t.to),l.rotation.z=.55,l.renderOrder=25,this.scene.add(l),this.impactCore(t.to,e,1.25,.6),this.lightPulse(t.to,n,50,.55,1);const c=this.decal(pt.crack,n,s,3.2,1);await this.job(.5,(h,f)=>{r.scale.setScalar(Math.max(.01,1-h*1.6)),a.scale.setScalar(2+h*2.4),a.material.uniforms.o.value=.9*(1-h),this.face(a),l.scale.set(1+h*.6,Math.max(.05,1-h*.9),1),l.material.opacity=1-h,o.material.opacity=.85*(1-h),o.rotation.z+=f*3,c.material.opacity=1-h},()=>{this.kill(r),this.kill(a),this.kill(l),this.kill(o),this.kill(c)}),await this.wait(.12)}async fx_strike(t){return this.fx_void_strike(t)}async fx_mutation(t,e=10178047){const n=this.ground(t),s=this.decal(pt.runes,e,n,3.6,0),r=this.decal(pt.ring,16777215,n,2.2,0);this.lightPulse(t,e,55,1.2,0),this.converge(t,e,70,2.2,.45,16777215),await this.job(.55,(a,o)=>{s.material.opacity=Math.min(1,a*2.4),s.rotation.z+=o*3.2,s.scale.setScalar(.8+oe(a)*2.8),r.material.opacity=Math.sin(a*3.14),r.rotation.z-=o*4,r.scale.setScalar(3.2*(1-a*.5));for(let l=0;l<6;l++){const c=a*14+l*1.05,h=1.2*(1-a*.5);this.add.emit(q(n.x+Math.cos(c)*h,a*2.4,n.z+Math.sin(c)*h),q(-Math.cos(c)*.6,1.8,-Math.sin(c)*.6),l%2?16777215:e,S(.09,.18),.55)}}),this.impactCore(t,e,1.4,.55),this.shockwave(n,e,4.6,.8),this.shockwave(n,16777215,3.2,.55),this.fadeKill(s,.65),this.fadeKill(r,.35)}async fx_arcano(t,e,n=11567359){const s=this.ground(t),r=this.decal(pt.runes,n,s.clone().setY(.35),2.4,0);this.lightPulse(t,n,42,.8,0);const a=e&&e.distanceTo(t)>.3,o=a?this.tendril(t.clone().setY(.8),e.clone(),n,.085):null;await this.job(.48,(c,h)=>{r.material.opacity=Math.sin(c*3.14)*1.1,r.rotation.z+=h*3.5,r.scale.setScalar(.8+oe(c)*1.8),o&&(o.material.uniforms.k.value=Math.min(1,c*1.5),o.material.uniforms.t.value+=h*3);for(let f=0;f<4;f++){const u=a?t.clone().lerp(e,c):t.clone();this.add.emit(u.add(q(S(-.4,.4),S(0,.6),S(-.4,.4))),q(S(-.5,.5),S(1,2.5),S(-.5,.5)),Math.random()<.4?16777215:n,S(.07,.16),.55)}});const l=e||t;this.flash(l,n,2.8),this.shockwave(this.ground(l),n,3.4,.65),this.fadeKill(r,.4),o&&this.fadeKill(o,.35)}async fx_insidia(t,e=12591176){const n=this.ground(t),s=this.decal(pt.runes,e,n,2.8,1),r=this.decal(pt.ring,16732272,n,.5,1);this.lightPulse(t,e,55,.75,1),this.shake=Math.max(this.shake,.4);const a=[];for(let o=0;o<6;o++){const l=o/6*6.283,c=new et(new Sn(.14,1.3,4),new Wt({color:o%2?e:16736384,transparent:!0,blending:Ht,depthWrite:!1}));c.position.set(n.x+Math.cos(l)*.9,.6,n.z+Math.sin(l)*.9),c.rotation.z=Math.cos(l)*.45,c.rotation.x=-Math.sin(l)*.45,c.renderOrder=23,this.scene.add(c),a.push({m:c,a:l})}for(let o=0;o<60;o++){const l=S(0,6.28),c=S(1.5,4.5);this.add.emit(n.clone().setY(.3),q(Math.cos(l)*c,S(1,4),Math.sin(l)*c),Math.random()<.4?16777215:e,S(.07,.16),.6)}await this.job(.55,(o,l)=>{s.rotation.z-=l*4,s.scale.setScalar(1+oe(o)*2.2),s.material.opacity=1-o,r.scale.setScalar(.5+oe(o)*3.8),r.material.opacity=1-o,a.forEach(c=>{const h=.9-o*.65;c.m.position.set(n.x+Math.cos(c.a)*h,.5+o*.6,n.z+Math.sin(c.a)*h),c.m.material.opacity=1-o})},()=>{this.kill(s),this.kill(r),a.forEach(o=>this.kill(o.m))})}async fx_reliquia(t,e,n=7393535){const s=this.ground(e),r=this.tendril(t.clone().setY(.25),e.clone(),n,.06),a=this.decal(pt.runes,n,s.clone().setY(.05),2.2,0);this.lightPulse(e,n,38,.7,0),await this.job(.55,(o,l)=>{r.material.uniforms.k.value=Math.min(1,o*1.6),r.material.uniforms.t.value+=l*3,a.material.opacity=Math.sin(o*3.14),a.rotation.z+=l*4.5,a.scale.setScalar(.6+oe(o)*1.8);for(let c=0;c<4;c++){const h=o*12+c*1.57;this.add.emit(q(s.x+Math.cos(h)*.9,.5+o*1.2,s.z+Math.sin(h)*.9),q(0,1,0),c%2?16777215:n,S(.07,.14),.5)}}),this.flash(e,n,2.5),this.shockwave(s,n,2.6,.55),this.fadeKill(r,.35),this.fadeKill(a,.35)}async fx_formula_load(t,e,n=10186239){const s=this.ground(t),r=this.ground(e),a=this.decal(pt.runes,n,s,2.6,0),o=this.decal(pt.runes,n,r,1.8,0),l=this.tendril(r.clone().setY(.3),t.clone(),n,.07);this.lightPulse(t,n,40,.8,0),await this.job(.55,(c,h)=>{a.material.opacity=Math.sin(c*3.14),a.rotation.z+=h*3.5,o.material.opacity=Math.sin(c*3.14),o.rotation.z-=h*3.5,l.material.uniforms.k.value=Math.min(1,c*1.5),l.material.uniforms.t.value+=h*3;for(let f=0;f<4;f++){const u=r.clone().lerp(t,Math.min(1,c*1.2));this.add.emit(u.add(q(S(-.3,.3),S(.1,.5),S(-.3,.3))),q(0,1.2,0),Math.random()<.4?16777215:n,S(.06,.13),.5)}}),this.flash(t,n,2.6),this.fadeKill(a,.4),this.fadeKill(o,.4),this.fadeKill(l,.4)}async fx_terreno(t=7328330,e=q(0,0,0)){const n=this.decal(pt.ring,t,q(0,.04,0),.8,1),s=this.decal(pt.runes,t,q(0,.03,0),5.5,0);this.lightPulse(q(0,3.2,0),t,55,1.1,0),this.shake=Math.max(this.shake,.28),await this.job(.75,(r,a)=>{n.scale.setScalar(.8+oe(r)*11.5),n.material.opacity=(1-r)*.9,s.material.opacity=Math.sin(r*3.14)*.55,s.rotation.z+=a*1.2;for(let o=0;o<8;o++)this.add.emit(q(S(-3.8,3.8),.1,S(-2.8,2.8)),q(S(-.2,.2),S(1.2,2.8),S(-.2,.2)),Math.random()<.35?16777215:t,S(.08,.18),.9)},()=>{this.kill(n),this.kill(s)})}fx_heal(t){const e=this.ground(t),n=this.decal(pt.ring,7405464,e,.7,.9);this.lightPulse(t,9502634,30,.6,1);for(let s=0;s<42;s++){const r=S(0,6.28),a=S(.15,1);this.add.emit(q(e.x+Math.cos(r)*a,S(.1,.8),e.z+Math.sin(r)*a),q(S(-.2,.2),S(1.4,3.2),S(-.2,.2)),s%3===0?16774320:7405464,S(.07,.16),S(.6,1.1))}this.job(.75,s=>{n.scale.setScalar(.7+oe(s)*2.6),n.material.opacity=.9*(1-s)},()=>this.kill(n))}fx_damage(t,e=16721976){this.flash(t,e,2.6),this.shockwave(this.ground(t),e,2.4,.45),this.shake=Math.max(this.shake,.32);for(let n=0;n<36;n++){const s=S(0,6.28),r=S(1.5,4.5);this.add.emit(t.clone(),q(Math.cos(s)*r,S(.5,3.5),Math.sin(s)*r),n%3===0?16777215:e,S(.07,.16),.5,{g:3})}}async fx_ritual(t,e=14262527){const n=this.ground(t),s=this.decal(pt.runes,16769680,n,3.2,0),r=this.decal(pt.ring,e,n,1.2,0);this.lightPulse(t.clone().setY(1.4),16769680,70,1.1,0),this.shake=Math.max(this.shake,.38),Be&&Be.playSummon&&Be.playSummon("LUCE"),await this.job(.82,(a,o)=>{s.material.opacity=Math.sin(a*3.14)*.95,s.rotation.z+=o*3.2,r.scale.setScalar(1.2+oe(a)*3.6),r.material.opacity=(1-a)*.95;for(let l=0;l<10;l++){const c=S(0,6.28),h=S(.25,1.35*(1-a*.5));this.add.emit(q(n.x+Math.cos(c)*h,.1+a*.5,n.z+Math.sin(c)*h),q(0,S(2.4,5.2),0),l%2?16769680:e,S(.08,.2),.75)}}),this.flash(t.clone().setY(1.1),16773296,3.2),this.shockwave(n,e,3.4,.55),this.fadeKill(s,.35),this.fadeKill(r,.3)}async fx_fusion(t,e,n,s=11555071){const r=this.ground(t||n),a=this.ground(e||n),o=this.ground(n),l=this.decal(pt.runes,s,o,3.6,0),c=this.tendril(r.clone().setY(.7),o.clone().setY(.9),16738864,.11),h=this.tendril(a.clone().setY(.7),o.clone().setY(.9),s,.11);this.lightPulse(o.clone().setY(1.2),s,75,1,0),this.shake=Math.max(this.shake,.42),Be&&Be.playSummon&&Be.playSummon("BUIO"),await this.job(.85,(f,u)=>{l.material.opacity=Math.sin(f*3.14)*.95,l.rotation.z-=u*5.2,c.material.uniforms.k.value=Math.min(1,f*1.4),c.material.uniforms.t.value+=u*4,h.material.uniforms.k.value=Math.min(1,f*1.4),h.material.uniforms.t.value+=u*4;for(let p=0;p<12;p++){const g=f*12+p*.52,v=Math.max(.08,(1-f)*1.8);this.add.emit(q(o.x+Math.cos(g)*v,.25+f*1.4,o.z+Math.sin(g)*v),q(-Math.sin(g)*1.8,1.8,Math.cos(g)*1.8),p%2?16740416:s,S(.09,.22),.65)}}),this.flash(o.clone().setY(1),16777215,3.4),this.shockwave(o,s,3.8,.6),this.fadeKill(l,.35),this.fadeKill(c,.3),this.fadeKill(h,.3)}}const Zf={radura_alba:{name:"Radura dell'Alba",bg:1708814,fog:2497041,fogDensity:.022,hemiSky:16766880,hemiGnd:2759182,hemiInt:1.5,sunCol:16762480,sunInt:1.85,rimCol:16770216,rimInt:1.1,trimCol:15120476,style:"dawn",particle:{col:16768922,mode:"drift",speed:.35}},via_pellegrino:{name:"Via del Pellegrino",bg:724250,fog:1185322,fogDensity:.026,hemiSky:9348312,hemiGnd:1315362,hemiInt:1.35,sunCol:12768511,sunInt:1.45,rimCol:14411519,rimInt:1.35,trimCol:10138344,style:"twilight",particle:{col:13162751,mode:"drift",speed:.28}},cripta_scribi:{name:"Cripta degli Scribi",bg:591626,fog:1314314,fogDensity:.032,hemiSky:12094032,hemiGnd:1182214,hemiInt:1.15,sunCol:16757591,sunInt:1.55,rimCol:16764792,rimInt:1.25,trimCol:13933128,style:"crypt",particle:{col:16764016,mode:"rise",speed:.25}},valbruma:{name:"Valbruma",bg:1117722,fog:1840936,fogDensity:.028,hemiSky:10917064,hemiGnd:1906196,hemiInt:1.35,sunCol:16760171,sunInt:1.55,rimCol:12886271,rimInt:1.15,trimCol:13212760,style:"gothic",particle:{col:16765064,mode:"drift",speed:.26}},ossario_campane:{name:"Ossario delle Campane",bg:1446930,fog:2367515,fogDensity:.029,hemiSky:14076600,hemiGnd:2235156,hemiInt:1.3,sunCol:15119480,sunInt:1.5,rimCol:16764816,rimInt:1.1,trimCol:13149298,style:"bone",particle:{col:15063750,mode:"fall",speed:.25}},sagrato_occhio:{name:"Sagrato dell'Occhio",bg:919580,fog:1576494,fogDensity:.025,hemiSky:11041023,hemiGnd:923688,hemiInt:1.4,sunCol:13213951,sunInt:1.5,rimCol:5828863,rimInt:1.5,trimCol:7006463,style:"arcane",particle:{col:7402239,mode:"rise",speed:.42}},porto_brina:{name:"Porto di Brina",bg:529182,fog:1057332,fogDensity:.027,hemiSky:10410239,hemiGnd:793126,hemiInt:1.45,sunCol:13430527,sunInt:1.65,rimCol:7919871,rimInt:1.4,trimCol:8312063,style:"frost",particle:{col:14218495,mode:"fall",speed:.65}},bosco_forche:{name:"Bosco delle Forche",bg:331788,fog:728341,fogDensity:.03,hemiSky:6600842,hemiGnd:529420,hemiInt:1.3,sunCol:9627312,sunInt:1.4,rimCol:5963672,rimInt:1.35,trimCol:5822600,style:"forest",particle:{col:8257438,mode:"firefly",speed:.5}},cittadella_cenere:{name:"Cittadella di Cenere",bg:1575176,fog:2756620,fogDensity:.026,hemiSky:16747104,hemiGnd:2362118,hemiInt:1.4,sunCol:16739898,sunInt:1.75,rimCol:16752712,rimInt:1.45,trimCol:16738360,style:"magma",particle:{col:16743480,mode:"rise",speed:.85}},altare_eclissi:{name:"Altare dell'Eclissi",bg:1180938,fog:2230288,fogDensity:.024,hemiSky:16734824,hemiGnd:1311754,hemiInt:1.35,sunCol:16762980,sunInt:1.75,rimCol:16723012,rimInt:1.65,trimCol:16726868,style:"eclipse",particle:{col:16732776,mode:"rise",speed:.7}}};function e1(i){if(!i)return null;const t=((i.nome||"")+" "+(i.tipo||[]).join(" ")+" "+(i.effetto||"")).toUpperCase();return/ECLISSI|SANGUE/.test(t)?{bg:1836304,fog:3016728,fogDensity:.026,hemiSky:16738440,hemiGnd:2229264,hemiInt:1.5,sunCol:16732776,sunInt:1.9,rimCol:13658367,rimInt:1.65,trimCol:16726868,style:"eclipse",particle:{col:16732776,mode:"rise",speed:.78}}:/NEBBIA|VALBRUMA|BRUMA/.test(t)?{bg:660508,fog:1320498,fogDensity:.029,hemiSky:9492712,hemiGnd:793124,hemiInt:1.48,sunCol:11593972,sunInt:1.65,rimCol:7395528,rimInt:1.5,trimCol:7915220,style:"mist",particle:{col:11464438,mode:"firefly",speed:.52}}:/FUOCO|CALDERA|BRACE|VULC|CENERE|FIAMM|FORNACE|CITTADELLA/.test(t)?{bg:1968390,fog:3280906,fogDensity:.027,hemiSky:16744520,hemiGnd:2820612,hemiInt:1.5,sunCol:16738352,sunInt:1.9,rimCol:16758856,rimInt:1.6,trimCol:16734248,style:"magma",particle:{col:16740392,mode:"rise",speed:1.05}}:/ACQUA|GHIACCIO|BRINA|BANCHISA|GELO|MARE|ABISSO MARIN|ARTIC/.test(t)?{bg:398886,fog:862270,fogDensity:.027,hemiSky:10020095,hemiGnd:532016,hemiInt:1.55,sunCol:13694207,sunInt:1.75,rimCol:5823743,rimInt:1.55,trimCol:6479103,style:"frost",particle:{col:14350079,mode:"fall",speed:.85}}:/TERRA|VENTO|SELVA|BOSCO|FORCHE|ROVI|BESTIA|SPORE|RADIC|FORESTA/.test(t)?{bg:398348,fog:861206,fogDensity:.028,hemiSky:7657624,hemiGnd:595981,hemiInt:1.45,sunCol:10809528,sunInt:1.6,rimCol:5570450,rimInt:1.45,trimCol:5826180,style:"forest",particle:{col:8847260,mode:"firefly",speed:.6}}:/ELETTRO|TEMPESTA|FULMIN|TUON|SAETT|OCCHIO|ASTRAL/.test(t)?{bg:527388,fog:1054774,fogDensity:.025,hemiSky:8960255,hemiGnd:856614,hemiInt:1.5,sunCol:12116223,sunInt:1.85,rimCol:16770152,rimInt:1.65,trimCol:7915775,style:"storm",particle:{col:16771192,mode:"rise",speed:1.15}}:/LUCE|ALBA|SANTUARIO|CATTEDRALE|SOLAR|SACR/.test(t)?{bg:1906188,fog:3023634,fogDensity:.021,hemiSky:16770736,hemiGnd:2957328,hemiInt:1.65,sunCol:16768912,sunInt:2,rimCol:16773312,rimInt:1.5,trimCol:16174962,style:"dawn",particle:{col:16771744,mode:"rise",speed:.42}}:{bg:1050394,fog:1838126,fogDensity:.027,hemiSky:11827455,hemiGnd:1181212,hemiInt:1.4,sunCol:13671679,sunInt:1.65,rimCol:16729720,rimInt:1.55,trimCol:12086527,style:"void",particle:{col:13140223,mode:"rise",speed:.55}}}function Jf(i,t){const e=document.createElement("canvas");e.width=1024,e.height=512;const n=e.getContext("2d"),s="#"+new It(t).getHexString();n.clearRect(0,0,1024,512);const r=n.createRadialGradient(512,256,30,512,256,510);r.addColorStop(0,s+"36"),r.addColorStop(.65,s+"18"),r.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=r,n.fillRect(0,0,1024,512),n.strokeStyle=s,n.shadowColor=s,n.shadowBlur=14,n.lineWidth=5,n.strokeRect(22,22,980,468),n.lineWidth=2,n.strokeRect(34,34,956,444),n.beginPath(),n.moveTo(34,256),n.lineTo(430,256),n.moveTo(594,256),n.lineTo(990,256),n.stroke(),n.beginPath(),n.arc(512,256,78,0,Math.PI*2),n.stroke(),n.beginPath(),n.arc(512,256,56,0,Math.PI*2),n.stroke();let a=42;const o=()=>(a=a*16807%2147483647)/2147483647;if(n.lineWidth=i==="storm"?2.5:3,i==="magma"||i==="eclipse"||i==="storm")for(let c=0;c<16;c++){let h=80+o()*860,f=60+o()*390,u=o()*Math.PI*2;n.beginPath(),n.moveTo(h,f);for(let p=0;p<8;p++)u+=(o()-.5)*1.4,h+=Math.cos(u)*(18+o()*28),f+=Math.sin(u)*(18+o()*28),n.lineTo(h,f);n.stroke()}else if(i==="frost")for(let c=0;c<12;c++){const h=100+o()*824,f=80+o()*352,u=24+o()*36;for(let p=0;p<6;p++){const g=p*Math.PI/3;n.beginPath(),n.moveTo(h,f),n.lineTo(h+Math.cos(g)*u,f+Math.sin(g)*u),n.stroke()}}else if(i==="forest")for(let c=0;c<20;c++){const h=80+o()*860,f=60+o()*390;n.beginPath(),n.arc(h,f,10+o()*22,0,Math.PI*1.4),n.stroke()}else for(let c=140;c<=884;c+=186)for(const h of[136,376])n.beginPath(),n.moveTo(c,h-22),n.lineTo(c+22,h),n.lineTo(c,h+22),n.lineTo(c-22,h),n.closePath(),n.stroke();n.shadowBlur=0;const l=new bn(e);return l.colorSpace=Ue,l}class n1{constructor(t,e,n){this.scene=t,this.hemi=e,this.sun=n,this.rim=new sh(16769192,1.2),this.rim.position.set(4.5,6.5,-5.5),t.add(this.rim),this.fog=new ta(1051928,.024),t.fog=this.fog,this.target={bg:new It(854804),fog:new It(1314848),fogDensity:.024,hemiSky:new It(10137816),hemiGnd:new It(1708040),hemiInt:1.4,sunCol:new It(16769728),sunInt:1.6,rimCol:new It(16769192),rimInt:1.2},this.overlayMat=new Wt({transparent:!0,opacity:0,blending:Ht,depthWrite:!1}),this.overlay=new et(new ee(10.6,5.8),this.overlayMat),this.overlay.rotation.x=-Math.PI/2,this.overlay.position.set(0,.025,0),this.overlay.renderOrder=3,t.add(this.overlay),this.overlayTargetOpacity=0,this.waveMat=new Wt({color:16765040,transparent:!0,opacity:0,blending:Ht,depthWrite:!1,side:we}),this.wave=new et(new Xi(.6,.95,48),this.waveMat),this.wave.rotation.x=-Math.PI/2,this.wave.position.set(0,.08,0),this.wave.renderOrder=9,t.add(this.wave),this.waveT=-1,this.pCount=90;const s=new Float32Array(this.pCount*3);this.pSeeds=new Float32Array(this.pCount);for(let r=0;r<this.pCount;r++)s[r*3]=(Math.random()-.5)*14,s[r*3+1]=Math.random()*5.2,s[r*3+2]=(Math.random()-.5)*9,this.pSeeds[r]=Math.random()*Math.PI*2;this.pGeo=new Re,this.pGeo.setAttribute("position",new Ve(s,3)),this.pMat=new Hr({color:16767120,size:.14,transparent:!0,opacity:.65,blending:Ht,depthWrite:!1}),this.particles=new Wr(this.pGeo,this.pMat),this.particles.renderOrder=8,t.add(this.particles),this.pMode="drift",this.pSpeed=.3,this.beamGroup=new Mi,this.beamGroup.renderOrder=10,t.add(this.beamGroup),this.beamKey=""}applyTheme(t,{immediate:e=!1,showOverlay:n=!1,shockwave:s=!1}={}){t&&(this.target.bg.setHex(t.bg),this.target.fog.setHex(t.fog),this.target.fogDensity=t.fogDensity||.024,this.target.hemiSky.setHex(t.hemiSky),this.target.hemiGnd.setHex(t.hemiGnd),this.target.hemiInt=t.hemiInt||1.4,this.target.sunCol.setHex(t.sunCol),this.target.sunInt=t.sunInt||1.6,this.target.rimCol.setHex(t.rimCol),this.target.rimInt=t.rimInt||1.2,t.particle&&(this.pMat.color.setHex(t.particle.col),this.pMode=t.particle.mode||"drift",this.pSpeed=t.particle.speed||.35),n?(this.overlayMat.map&&this.overlayMat.map.dispose(),this.overlayMat.map=Jf(t.style||"gothic",t.trimCol||15120476),this.overlayMat.needsUpdate=!0,this.overlayTargetOpacity=.72):(this.overlayTargetOpacity=.22,this.overlayMat.map||(this.overlayMat.map=Jf(t.style||"gothic",t.trimCol||15120476),this.overlayMat.needsUpdate=!0)),s&&(this.waveMat.color.setHex(t.trimCol||16765040),this.waveT=0),e&&(this.scene.background.copy(this.target.bg),this.fog.color.copy(this.target.fog),this.fog.density=this.target.fogDensity,this.hemi.color.copy(this.target.hemiSky),this.hemi.groundColor.copy(this.target.hemiGnd),this.hemi.intensity=this.target.hemiInt,this.sun.color.copy(this.target.sunCol),this.sun.intensity=this.target.sunInt,this.rim.color.copy(this.target.rimCol),this.rim.intensity=this.target.rimInt,this.overlayMat.opacity=this.overlayTargetOpacity))}applyZone(t,e=!0){const n=Zf[t]||Zf.radura_alba;this.baseZoneTheme=n,this.applyTheme(n,{immediate:e,showOverlay:!1,shockwave:!1})}applyTerrainCard(t){if(!t){this.baseZoneTheme&&this.applyTheme(this.baseZoneTheme,{immediate:!1,showOverlay:!1,shockwave:!1});return}const e=e1(t);this.applyTheme(e,{immediate:!1,showOverlay:!0,shockwave:!0})}updateAttackBeams(t,e,n=!1){const s=t?t.x.toFixed(1)+","+t.z.toFixed(1)+"|"+e.map(a=>a.x.toFixed(1)).join(",")+"|"+(n?"D":""):"";if(s===this.beamKey)return;for(this.beamKey=s;this.beamGroup.children.length;){const a=this.beamGroup.children.pop();a.geometry&&a.geometry.dispose(),a.material&&a.material.dispose()}if(!t)return;const r=(a,o,l)=>{const c=a.clone().lerp(o,.5);c.y+=1.35;const h=new Eo(a.clone().setY(.55),c,o.clone().setY(.55)),f=new Qn(h,22,.045,6,!1),u=new Wt({color:l,transparent:!0,opacity:.85,blending:Ht,depthWrite:!1});this.beamGroup.add(new et(f,u));const p=new Xi(.42,.56,28),g=new Wt({color:l,transparent:!0,opacity:.9,blending:Ht,depthWrite:!1,side:we}),v=new et(p,g);v.rotation.x=-Math.PI/2,v.position.set(o.x,.09,o.z),v.userData.isReticle=!0,this.beamGroup.add(v)};if(n)r(t,new R(0,.2,-3.25),16765016);else for(const a of e)r(t,a,16733256)}tick(t,e){const n=Math.min(1,e*2.4);this.scene.background.lerp(this.target.bg,n),this.fog.color.lerp(this.target.fog,n),this.fog.density+=(this.target.fogDensity-this.fog.density)*n,this.hemi.color.lerp(this.target.hemiSky,n),this.hemi.groundColor.lerp(this.target.hemiGnd,n),this.hemi.intensity+=(this.target.hemiInt-this.hemi.intensity)*n,this.sun.color.lerp(this.target.sunCol,n),this.sun.intensity+=(this.target.sunInt-this.sun.intensity)*n,this.rim.color.lerp(this.target.rimCol,n),this.rim.intensity+=(this.target.rimInt-this.rim.intensity)*n;const s=.9+.1*Math.sin(t*2.2);if(this.overlayMat.opacity+=(this.overlayTargetOpacity*s-this.overlayMat.opacity)*Math.min(1,e*3),this.waveT>=0)if(this.waveT+=e*1.45,this.waveT>=1)this.waveT=-1,this.waveMat.opacity=0;else{const a=.5+this.waveT*8.5;this.wave.scale.set(a,a,1),this.waveMat.opacity=(1-this.waveT)*.85}const r=this.pGeo.attributes.position;for(let a=0;a<this.pCount;a++){let o=r.getX(a),l=r.getY(a),c=r.getZ(a);const h=this.pSeeds[a];this.pMode==="rise"?(l+=e*this.pSpeed*(.7+.5*Math.sin(h)),o+=Math.sin(t*1.4+h)*e*.25,l>5.4&&(l=.1,o=(Math.random()-.5)*14,c=(Math.random()-.5)*9)):this.pMode==="fall"?(l-=e*this.pSpeed*(.8+.4*Math.cos(h)),o+=Math.cos(t*1.2+h)*e*.35,l<.05&&(l=5.4,o=(Math.random()-.5)*14,c=(Math.random()-.5)*9)):this.pMode==="firefly"?(o+=Math.sin(t*.9+h)*e*.45,l+=Math.cos(t*1.3+h*2)*e*.25,c+=Math.cos(t*.8+h)*e*.35,l<.2&&(l=.4),l>4.6&&(l=4.4)):(o+=e*this.pSpeed*.45,l+=Math.sin(t*.8+h)*e*.12,o>7.2&&(o=-7.2)),r.setXYZ(a,o,l,c)}r.needsUpdate=!0;for(const a of this.beamGroup.children)if(a.userData.isReticle){const o=.92+.14*Math.sin(t*7.5);a.scale.set(o,o,1),a.rotation.z=t*1.8}else a.material&&(a.material.opacity=.62+.28*Math.sin(t*8))}}const xt=i=>document.getElementById(i),Fe=i=>Mt.wait(i),zi=i=>1-Math.pow(1-i,3),pi="./",tn=new URLSearchParams(location.search),Qu=tn.has("debug"),xn=tn.get("da")==="mappa";if(tn.get("safe")){const[i,t,e,n]=tn.get("safe").split(",").map(Number),s=document.documentElement.style;s.setProperty("--sal",i+"px"),s.setProperty("--sar",t+"px"),s.setProperty("--sat",e+"px"),s.setProperty("--sab",n+"px")}if(!Qu)for(const i of["btn-fx","fxmenu"]){const t=document.getElementById(i);t&&t.remove()}const ea=xt("gl"),rr=new Zx({canvas:ea,antialias:!0,powerPreference:"high-performance"});rr.setPixelRatio(Math.min(window.devicePixelRatio||1,2));rr.outputColorSpace=Ue;const re=new Jx;re.background=new It(395277);re.fog=new jc(395277,18,40);const ke=new Cn(40,2,.1,60),ds=new R(0,9.9,7.2),ar=new R(0,0,.45),wc=new URLSearchParams(location.search).get("campo"),td=!(wc&&/^[0-9]$/.test(wc));td&&(ds.set(0,8.7,9),ar.set(0,0,-.8));const on={pos:ds.clone(),look:ar.clone(),tpos:ds.clone(),tlook:ar.clone()};let Yn=1,Ec=0;const ed=new F_(9085128,1708040,1.4);re.add(ed);const rh=new sh(16769728,1.6);rh.position.set(-3,8,4);re.add(rh);const ps=new n1(re,ed,rh),Io=tn.get("zona")||"radura_alba",i1=tn.get("boss")==="1"||Io==="altare_eclissi"||/boss|eclissi/i.test(tn.get("sfida")||"");ps.applyZone(Io,!0);Ur.setTheme(i1?"boss":"duello");const Mt=new t1(re,ke);Mt.hit=(i,t,e)=>{for(const n of or)n.alphaT>.5&&n.chest().distanceTo(i)<1.3&&(n.u.flash.value=Math.min(1,.7*e),n.u.tcol.value.set(t))};function na(){const i=window.innerWidth,t=window.innerHeight;rr.setSize(i,t,!1),ke.aspect=i/t;const e=M=>{const y=document.getElementById(M);return y?y.getBoundingClientRect():null},n=e("plate-me"),s=e("plate-opp"),r=e("btn-end"),a=Math.max(n?n.right:0,s?s.right:0)+6,o=r&&r.width?i-r.left+6:90,l=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--sat"))||0,c=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--sab"))||0,h=28+l,f=36+c,u=Math.max(300,i-a-o),p=Math.max(200,t-h-f),g=ds.distanceTo(ar),v=3.7*i/u,m=2*Math.atan(v/g),d=is.radToDeg(2*Math.atan(Math.tan(is.degToRad(35)/2)*t/p));ke.fov=Math.max(d,is.radToDeg(2*Math.atan(Math.tan(m/2)/ke.aspect))),ke.setViewOffset(i,t,-(a-o)/2,-(h-f)/2,i,t),ke.updateProjectionMatrix(),Mt.setScale(t*rr.getPixelRatio()*Math.tan(is.degToRad(19))/Math.tan(is.degToRad(ke.fov/2)))}window.addEventListener("resize",na);const ia=[-2.8,-1.4,0,1.4,2.8],pn={me:{tana:1.6,occ:3.5},opp:{tana:-1.6,occ:-3.5}},$s=.88,js=1.23,qe=(i,t)=>new R(ia[t],0,pn[i].tana),Ln=(i,t)=>new R(ia[t],0,pn[i].occ);function s1(){const e=document.createElement("canvas");e.width=2048,e.height=1755;const n=e.getContext("2d"),s=g=>(g+4.9)/9.8*2048,r=g=>(g+4.2)/8.4*1755,a=2048/9.8,o=n.createRadialGradient(2048/2,1755/2,100,2048/2,1755/2,2048*.7);o.addColorStop(0,"#1d1c26"),o.addColorStop(1,"#08080c"),n.fillStyle=o,n.fillRect(0,0,2048,1755);for(let g=0;g<9e3;g++){n.fillStyle=`rgba(${150+Math.random()*60},${150+Math.random()*60},${190+Math.random()*60},${Math.random()*.035})`;const v=Math.random()*6;n.fillRect(Math.random()*2048,Math.random()*1755,v,v)}n.strokeStyle="rgba(120,90,160,.10)",n.lineWidth=2;for(let g=0;g<40;g++){n.beginPath();let v=Math.random()*2048,m=Math.random()*1755;n.moveTo(v,m);for(let d=0;d<8;d++)v+=(Math.random()-.5)*160,m+=(Math.random()-.5)*160,n.lineTo(v,m);n.stroke()}const l=r(0),c=n.createLinearGradient(0,l-20,0,l+20);c.addColorStop(0,"rgba(160,20,30,0)"),c.addColorStop(.5,"rgba(200,30,40,.55)"),c.addColorStop(1,"rgba(160,20,30,0)"),n.fillStyle=c,n.fillRect(s(-4.4),l-20,s(4.4)-s(-4.4),40),n.strokeStyle="rgba(210,60,60,.7)",n.lineWidth=4,n.beginPath(),n.ellipse(2048/2,l,120,46,0,0,7),n.stroke(),n.fillStyle="rgba(230,40,40,.8)",n.beginPath(),n.arc(2048/2,l,20,0,7),n.fill(),n.fillStyle="#000",n.beginPath(),n.ellipse(2048/2,l,5,16,0,0,7),n.fill();const h=(g,v,m)=>{const d=($s+.14)*a,M=(js+.14)*a,y=s(g),_=r(v),U=34;for(const[C,I]of[[14,.15],[5,.9]])n.strokeStyle=m.replace("A",I),n.lineWidth=C,n.beginPath(),n.moveTo(y-d/2+U,_-M/2),n.lineTo(y-20,_-M/2),n.lineTo(y,_-M/2-16),n.lineTo(y+20,_-M/2),n.lineTo(y+d/2-U,_-M/2),n.lineTo(y+d/2,_-M/2+U),n.lineTo(y+d/2,_+M/2-U),n.lineTo(y+d/2-U,_+M/2),n.lineTo(y+20,_+M/2),n.lineTo(y,_+M/2+16),n.lineTo(y-20,_+M/2),n.lineTo(y-d/2+U,_+M/2),n.lineTo(y-d/2,_+M/2-U),n.lineTo(y-d/2,_-M/2+U),n.closePath(),n.stroke();n.fillStyle=m.replace("A",.06),n.fill(),n.strokeStyle=m.replace("A",.28),n.lineWidth=3,n.beginPath(),n.arc(y,_,d*.36,0,7),n.stroke(),n.beginPath(),n.arc(y,_,d*.3,0,7),n.stroke();for(let C=0;C<6;C++){const I=C*Math.PI/3;n.beginPath(),n.moveTo(y+Math.cos(I)*d*.3,_+Math.sin(I)*d*.3),n.lineTo(y+Math.cos(I+2.1)*d*.3,_+Math.sin(I+2.1)*d*.3),n.stroke()}},f=(g,v,m)=>{const d=.8*a,M=1.05*a,y=s(g),_=r(v),U=22;n.strokeStyle=m,n.lineWidth=4,n.beginPath(),n.moveTo(y-d/2+U,_-M/2),n.lineTo(y+d/2-U,_-M/2),n.lineTo(y+d/2,_-M/2+U),n.lineTo(y+d/2,_+M/2-U),n.lineTo(y+d/2-U,_+M/2),n.lineTo(y-d/2+U,_+M/2),n.lineTo(y-d/2,_+M/2-U),n.lineTo(y-d/2,_-M/2+U),n.closePath(),n.stroke(),n.fillStyle="rgba(90,50,140,.10)",n.fill(),n.beginPath(),n.moveTo(y,_-26),n.lineTo(y+16,_),n.lineTo(y,_+26),n.lineTo(y-16,_),n.closePath(),n.stroke()};for(const g of["me","opp"]){const v=g==="me"?"rgba(222,160,80,A)":"rgba(210,60,70,A)";ia.forEach(m=>{h(m,pn[g].tana,v),f(m,pn[g].occ,"rgba(150,100,220,.75)")})}n.font="38px CinzelDec",n.textAlign="center",n.fillStyle="rgba(232,206,160,.9)",n.shadowColor="rgba(255,160,80,.6)";const u=(g,v,m)=>{const d=s(g),M=r(v),y=.8*a,_=1.1*a;n.strokeStyle="rgba(200,150,90,.6)",n.lineWidth=3,n.beginPath(),n.moveTo(d-y/2,M-_/2+18),n.lineTo(d-y/2+18,M-_/2),n.lineTo(d+y/2-18,M-_/2),n.lineTo(d+y/2,M-_/2+18),n.lineTo(d+y/2,M+_/2-18),n.lineTo(d+y/2-18,M+_/2),n.lineTo(d-y/2+18,M+_/2),n.lineTo(d-y/2,M+_/2-18),n.closePath(),n.stroke(),n.save(),n.translate(d,M),n.strokeStyle="rgba(230,180,110,.55)",n.lineWidth=3,nd(n,m,y*.3),n.restore(),n.shadowBlur=10,n.fillText(m,d,M+_/2+40),n.shadowBlur=0};u(4.3,pn.me.tana,"MAZZO"),u(4.3,pn.me.occ,"OSSARIO"),u(-4.3,pn.me.tana,"TERRENO"),u(-4.3,pn.me.occ,"ABISSALE"),u(-4.3,pn.opp.tana,"MAZZO"),u(-4.3,pn.opp.occ,"OSSARIO"),u(4.3,pn.opp.tana,"TERRENO"),u(4.3,pn.opp.occ,"ABISSALE");const p=new bn(e);return p.colorSpace=Ue,p.anisotropy=4,p}function nd(i,t,e){if(i.beginPath(),t==="MAZZO")for(let n=0;n<3;n++)i.moveTo(0,-e+n*10),i.lineTo(e*.7,n*10),i.lineTo(0,e+n*10-10),i.lineTo(-e*.7,n*10),i.closePath();else if(t==="OSSARIO")i.arc(0,-e*.15,e*.7,Math.PI*.85,Math.PI*2.15),i.lineTo(e*.4,e*.8),i.lineTo(-e*.4,e*.8),i.closePath(),i.moveTo(-e*.15,-e*.1),i.arc(-e*.3,-e*.1,e*.15,0,7),i.moveTo(e*.45,-e*.1),i.arc(e*.3,-e*.1,e*.15,0,7);else if(t==="TERRENO")i.moveTo(-e,e*.6),i.lineTo(-e*.3,-e*.5),i.lineTo(0,0),i.lineTo(e*.35,-e*.8),i.lineTo(e,e*.6),i.closePath(),i.moveTo(-e*1.1,e*.85),i.lineTo(e*1.1,e*.85);else for(let n=0;n<14;n+=.2){const s=e*n/14;i.lineTo(Math.cos(n)*s,Math.sin(n)*s)}i.stroke()}const Tc=[];let uo=null;const Wa=td?"cimitero":+wc,r1=i=>{const t=document.createElement("canvas");t.width=256,t.height=320;const e=t.getContext("2d");e.translate(128,120),e.strokeStyle="rgba(224,190,140,.9)",e.lineWidth=7,e.shadowColor="rgba(255,120,50,.8)",e.shadowBlur=10,nd(e,i,60),e.setTransform(1,0,0,1,0,0),e.font="34px CinzelDec",e.textAlign="center",e.fillStyle="rgba(236,212,170,.95)",e.fillText(i,128,285);const n=new bn(t);return n.colorSpace=Ue,n};function a1(){if(Wa==="cimitero"?uo=Y_({scene:re,camera:ke,COLS:ia,ROW:pn,padTex:r1,CARD_W:$s,CARD_H:js}):Wa&&(uo=V_(Wa,re,qe)),!Wa){const e=new et(new ee(9.8,8.4),new Je({map:s1(),roughness:.55,metalness:.25}));e.rotation.x=-Math.PI/2,re.add(e);const n=new et(new ze(10.1,.3,8.7),new Je({color:1775380,roughness:.6,metalness:.6}));n.position.y=-.2,re.add(n);const s=new et(new ze(10.16,.04,8.76),new Je({color:9071164,roughness:.4,metalness:.9}));s.position.y=-.06,re.add(s)}const i=(()=>{const e=document.createElement("canvas");e.width=e.height=256;const n=e.getContext("2d");n.translate(128,128),n.strokeStyle="#fff",n.fillStyle="#fff",n.shadowColor="#fff",n.shadowBlur=6,n.lineWidth=3,n.beginPath(),n.arc(0,0,118,0,7),n.stroke(),n.lineWidth=1.5,n.beginPath(),n.arc(0,0,100,0,7),n.stroke(),n.font="bold 15px serif",n.textAlign="center",n.textBaseline="middle";const s="ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗ";for(let a=0;a<20;a++)n.save(),n.rotate(a/20*6.28),n.fillText(s[a],0,-109),n.restore();for(let a=0;a<3;a++){n.beginPath();for(let o=0;o<=3;o++){const l=o*2.094+a*.35;n.lineTo(Math.cos(l)*92,Math.sin(l)*92)}n.stroke()}return new bn(e)})();for(const e of["me","opp"])for(let n=0;n<5;n++){const s=new et(new ee(.95,.95),new Wt({map:i,color:e==="me"?16754768:16728144,transparent:!0,opacity:.25,blending:Ht,depthWrite:!1}));s.rotation.x=-Math.PI/2,s.position.copy(qe(e,n)),s.position.y=.02,s.renderOrder=4,s.userData.ph=n*.7+(e==="me"?0:3),re.add(s),Tc.push(s)}const t=new et(new ee(1.5,1.5),new Wt({map:i,color:16724032,transparent:!0,opacity:.5,blending:Ht,depthWrite:!1}));t.rotation.x=-Math.PI/2,t.position.y=.022,t.userData.eye=1,re.add(t),Tc.push(t)}const o1=new N_,sa={Vornakil:"vornakil",Abyssarc:"abyssarc",Serakoth:"serakoth",Corazzon:"corazzon",Lacrimora:"lacrimora",Myrmorax:"myrmorax","Veskara, Tessitrice di Brina":"veskara","Lancia di Brina":"lancia_di_brina","Nube di Spore":"nube_di_spore","Onda d'Eclisse":"onda_declisse","Raggio dell'Alba":"raggio_dellalba",Solvyr:"solvyr","Velsyra, Crisalide dell'Alba":"velsyra",Umbrask:"umbrask"},po=Id.mazzi,Kf={sevrin:{nome:"SEVRIN",mazzo:"sevrin"},via:{nome:"TRASCRITTORE",mazzo:"via"},selvatico:{nome:"SOGNATO SELVATICO",mazzo:"selvatici"},becchino:{nome:"BECCHINO ULFO",mazzo:"brace"},lapide:{nome:"SPETTRO DELLA LAPIDE",mazzo:"via"}};function Ac(i){const t=[];for(const[e,n]of Object.entries(i||{}))for(let s=0;s<n;s++)ge[e]&&t.push(ge[e]);return t}function id(i){for(let t=i.length-1;t>0;t--){const e=Math.floor(Math.random()*(t+1));[i[t],i[e]]=[i[e],i[t]]}return i}function l1(){try{const i=JSON.parse(localStorage.getItem("nekrovahl_save_v1"));if(i&&i.mazzoCarte&&Object.keys(i.mazzoCarte).length)return{mazzo:i.mazzoCarte,abissale:i.abissale||{}}}catch{}return po[tn.get("mazzo")]||po.alba}function Qf(i){const t=i==="player"?l1():po[i]||po.alba;return{deck:id(Ac(t.mazzo)),abiss:Ac(t.abissale)}}const mn={};let Cc={},ge={},cs={};const Tl=i=>new Promise(t=>o1.load(i,e=>{e.colorSpace=Ue,t(e)},void 0,()=>t(null))),c1=(()=>{const i=document.createElement("canvas");i.width=i.height=4;const t=i.getContext("2d");t.fillStyle="#666",t.fillRect(0,0,4,4);const e=new bn(i);return e.colorSpace=Vn,e})();async function h1(){const[i,t,e,n]=await Promise.all([fetch(pi+"assets/carte_demo.json").then(a=>a.json()).catch(()=>[]),fetch(pi+"assets/mostri/meta.json").then(a=>a.json()).catch(()=>({})),fetch(pi+"assets/carte_db.json").then(a=>a.json()).catch(()=>({carte:[]})),fetch(pi+"assets/carte/indice.json").then(a=>a.json()).catch(()=>({}))]);i.forEach(a=>ge[a.nome]=a),Cc=t,cs={...n};for(const a of e.carte||[])ge[a.nome]=Object.assign(ge[a.nome]||{},a);for(const a of Pd)ge[a.nome]=Object.assign(ge[a.nome]||{},a),cs[a.nome]=a.slug;const s=[];for(const a of Object.keys(t))s.push(Tl(pi+`assets/mostri/${a}.webp`).then(o=>{o&&(mn["m_"+a]=o)})),s.push(Tl(pi+`assets/mostri/${a}_depth.png`).then(o=>{o&&(o.colorSpace=Vn,mn["d_"+a]=o)}));const r=new Set([...Object.values(sa),...Object.values(cs),"retro"]);for(const a of r)s.push(Tl(pi+`assets/carte/${a}.webp`).then(o=>{o&&(mn["c_"+a]=o)}));await Promise.all(s)}function f1(i){const t=document.createElement("canvas");t.width=300,t.height=419;const e=t.getContext("2d"),n="#"+new It(me[i.tipo[0]]).getHexString(),s=e.createLinearGradient(0,0,0,419);return s.addColorStop(0,"#2a2238"),s.addColorStop(1,"#0d0a14"),e.fillStyle=s,e.fillRect(0,0,300,419),e.strokeStyle=n,e.lineWidth=6,e.strokeRect(8,8,284,403),e.fillStyle="#f2e6ff",e.textAlign="center",e.font="bold 26px serif",e.fillText(i.nome,150,52),i.atk!=null?(e.font="17px serif",e.fillStyle=n,e.fillText(i.categoria+" · "+i.tipo.join("/")+" · "+"◉".repeat(i.occhi||0),150,82),e.save(),e.translate(150,190),e.strokeStyle=n,e.lineWidth=4,e.beginPath(),e.ellipse(0,0,80,40,0,0,7),e.stroke(),e.fillStyle="#8a0f18",e.beginPath(),e.arc(0,0,22,0,7),e.fill(),e.fillStyle="#000",e.beginPath(),e.ellipse(0,0,5,18,0,0,7),e.fill(),e.restore(),e.fillStyle="#ddd",e.font="14px serif",tu(e,i.effetto||"",150,268,260,18),e.fillStyle="#f2e6ff",e.font="bold 22px serif",e.fillText("ASS "+i.atk+"  ·  GUA "+i.def,150,396),e.font="italic 12px serif",e.fillStyle="#9a8fb0",e.fillText("illustrazione in arrivo",150,120),t):(e.font="18px serif",e.fillStyle=n,e.fillText("FORMULA · "+Ei(i).toUpperCase()+" · "+i.tipo[0],150,82),e.beginPath(),e.arc(150,190,70,0,7),e.strokeStyle=n,e.lineWidth=4,e.stroke(),e.font="70px serif",e.fillText(Ei(i)==="Onda"?"≋":Ei(i)==="Velo"?"◌":"➶",150,214),e.fillStyle="#ddd",e.font="15px serif",tu(e,i.effetto,150,296,260,19),t)}function tu(i,t,e,n,s,r){let a="";for(const o of t.split(" ")){const l=a+o+" ";i.measureText(l).width>s?(i.fillText(a,e,n),a=o+" ",n+=r):a=l}i.fillText(a,e,n)}function Zr(i){const t=sa[i.nome]||cs[i.nome];if(t&&mn["c_"+t])return mn["c_"+t];if(!mn["g_"+i.nome]){const e=new bn(f1(i));e.colorSpace=Ue,mn["g_"+i.nome]=e}return mn["g_"+i.nome]}const u1=`uniform sampler2D dmap; uniform float depthAmt, time, phase, breath, guard, lunge; varying vec2 vUv; varying float vD;
void main(){ vUv=uv; vec3 p=position; float d=texture2D(dmap,uv).r; vD=d;
  p.z += (d-.25)*depthAmt;                                   // volume from the depth map
  float b=sin(time*1.7+phase)*breath; p.y *= 1.0 + b*.018*uv.y; p.x *= 1.0 + b*.010*uv.y;   // idle breathing (chest/shoulders)
  p.x += sin(time*1.1+phase)*.03*uv.y*uv.y;                  // slight sway
  p.y *= 1.0 - guard*.12;                                     // crouch in Guardia
  p.x += lunge*uv.y*uv.y*.16;                                 // predators lean forward (posa protesa)
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,d1=`uniform sampler2D map; uniform float dissolve, flash, guard, time, alpha; uniform vec3 tcol; varying vec2 vUv; varying float vD;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){ vec4 c=texture2D(map,vUv); if(c.a<.04) discard;
  float up=texture2D(map,vUv+vec2(0.,.012)).a; float rim=clamp(c.a-up,0.,1.);           // top rim light
  vec3 col=c.rgb*(.78+.35*vD);                                                            // depth shading
  col*=mix(.7,1.,smoothstep(0.,.3,vUv.y));                                              // foot AO
  col+=tcol*rim*.9 + tcol*.18*(1.-smoothstep(0.,.4,vUv.y));                               // type-coloured rim / under-glow
  col=mix(col,col*vec3(.75,.9,1.25),guard*.5);
  float v=(1.-vUv.y)*.55+n(vUv*vec2(14.,18.))*.45; float e=dissolve*1.08;
  if(dissolve>0.){ if(v<e-.0 && dissolve>=.999) discard; float edge=smoothstep(.07,0.,abs(v-e)); if(v<e-.02) discard; col+=tcol*edge*3.+vec3(edge); }
  float scan=dissolve>0.?.85+.15*step(.5,fract(vUv.y*90.-time*4.)):1.;
  col=mix(col,vec3(1.),flash)*scan; gl_FragColor=vec4(col,c.a*alpha);
  #include <colorspace_fragment>
}`;function p1(i){const t=i.atk||0,e=i.def||0;return e>=t*1.3?"low":t>=e*1.3?"tall":"mid"}const m1="varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",g1=`uniform sampler2D map; uniform vec3 col; uniform float alpha, dissolve, guard; uniform vec2 px; varying vec2 vUv;
void main(){ float a=0.; for(int i=0;i<12;i++){ float ang=float(i)*.5236; vec2 d=vec2(cos(ang),sin(ang));
  a=max(a,texture2D(map,vUv+d*px*2.2).a); a=max(a,texture2D(map,vUv+d*px*5.5).a*.55); }
  float c0=texture2D(map,vUv).a; float o=clamp(a-c0*.85,0.,1.); if(o<.02) discard;
  vec3 k=mix(col,vec3(1.),.35); k=mix(k,vec3(.62,.82,1.),guard*.6);
  gl_FragColor=vec4(k,o*.85*alpha*(1.-dissolve));
  #include <colorspace_fragment>
}`,or=new Set;function v1(i){const t="p_"+i.nome;if(mn[t])return mn[t];const e=256,n=320,s=document.createElement("canvas");s.width=e,s.height=n;const r=s.getContext("2d"),a="#"+new It(me[i.tipo[0]]).getHexString();let o=[...i.nome].reduce((C,I)=>C*31+I.charCodeAt(0),7)>>>0;const l=()=>(o=o*1664525+1013904223>>>0)/4294967296,c=.55+(i.occhi||2)*.06,h=e/2,f=n-8,u=Math.min(300,170*c+40),p=Math.min(220,120*c+30),g=r.createLinearGradient(0,f-u,0,f);g.addColorStop(0,"#2c2638"),g.addColorStop(1,"#0b0a10"),r.fillStyle=g,r.beginPath(),r.moveTo(h,f-u);const v=2+Math.floor(l()*3);r.bezierCurveTo(h+p*.45,f-u*.95,h+p*.5,f-u*.55,h+p*.5,f-u*.3);for(let C=0;C<=v;C++)r.lineTo(h+p*.5-p/v*C,f-(C%2?18:0));r.lineTo(h-p*.5,f-u*.3),r.bezierCurveTo(h-p*.5,f-u*.55,h-p*.45,f-u*.95,h,f-u),r.fill(),r.strokeStyle=a,r.globalAlpha=.55,r.lineWidth=3,r.stroke(),r.globalAlpha=1,r.fillStyle="#050407",r.beginPath(),r.ellipse(h,f-u*.72,p*.22,u*.12,0,0,7),r.fill(),r.shadowColor=a,r.shadowBlur=14,r.fillStyle=a;const m=f-u*.73,d=i.occhi>=4?3:2;for(let C=0;C<d;C++){const I=h+(C-(d-1)/2)*p*.13;r.beginPath(),r.ellipse(I,m+(C===1&&d===3?-8:0),5,3,0,0,7),r.fill()}r.shadowBlur=0,r.globalAlpha=.35,r.strokeStyle=a,r.lineWidth=2;for(let C=0;C<4;C++){r.beginPath();const I=f-u*(.15+l()*.35);r.moveTo(h-p*.3,I),r.lineTo(h+p*.3,I+(l()-.5)*20),r.stroke()}r.globalAlpha=1;const M=document.createElement("canvas");M.width=M.height=4;const y=M.getContext("2d");y.fillStyle="#555",y.fillRect(0,0,4,4);const _=new bn(s);_.colorSpace=Ue;const U=new bn(M);return U.colorSpace=Vn,mn[t]={t:_,d:U,w:e,h:n}}class ah{constructor(t,e){let n=sa[t.nome];Cc[n]||(n=cs[t.nome]);let s=Cc[n],r=mn["m_"+n],a=mn["d_"+n]||c1;if(!s||!r){const f=v1(t);s={w:f.w,h:f.h},r=f.t,a=f.d}this.baseCol=me[t.tipo&&t.tipo[0]||"VUOTO"]||12103880,this.stance=p1(t),this.sx=1,this.sy=1,this.lean=0,this.stance==="low"?(this.h=Math.min(1.95,2.05*s.h/s.w),this.sx=1.1):this.stance==="tall"?(this.h=Math.min(2.9,3.05*s.h/s.w),this.sy=1.04,this.lean=e==="opp"?-1:1):this.h=Math.min(2.5,2.6*s.h/s.w),this.w=this.h*s.w/s.h;const o=this.stance==="low"?2.05:1.8;this.w>o&&(this.w=o,this.h=this.w*s.h/s.w);const l=new ee(this.w,this.h,40,40);l.translate(0,this.h/2,0),this.u={map:{value:r},dmap:{value:a},depthAmt:{value:this.h*.35},time:{value:0},phase:{value:Math.random()*6},breath:{value:1},lunge:{value:this.lean},alpha:{value:1},guard:{value:0},dissolve:{value:0},flash:{value:0},tcol:{value:new It(me[t.tipo[0]])}},this.mat=new We({uniforms:this.u,vertexShader:u1,fragmentShader:d1,transparent:!0,depthWrite:!1,side:we}),this.mesh=new et(l,this.mat),this.root=new Mi,this.root.add(this.mesh),e==="opp"&&(this.mesh.scale.x=-1),this.shadow=new et(new bi(.62,24),new Wt({color:0,transparent:!0,opacity:.55,depthWrite:!1})),this.shadow.rotation.x=-Math.PI/2,this.shadow.position.y=.015,this.shadow.scale.set(Math.min(1.5,this.w/1.4),.55,1),this.root.add(this.shadow),this.glow=new et(new bi(.75,32),new Wt({color:me[t.tipo[0]],transparent:!0,opacity:.12,blending:Ht,depthWrite:!1})),this.glow.rotation.x=-Math.PI/2,this.glow.position.y=.02,this.root.add(this.glow);const c=r.image||{},h={map:{value:r},col:{value:new It(me[t.tipo[0]])},alpha:{value:1},dissolve:{value:0},guard:{value:0},px:{value:new ht(1/(c.width||512),1/(c.height||512))}};this.rimMat=new We({uniforms:h,vertexShader:m1,fragmentShader:g1,transparent:!0,depthWrite:!1,side:we,blending:Ht}),this.rim=new et(l,this.rimMat),this.rim.position.z=-.03,this.mesh.add(this.rim),this.eqAura=new et(new Xi(.62,.84,36),new Wt({color:15777888,transparent:!0,opacity:0,blending:Ht,depthWrite:!1,side:we})),this.eqAura.rotation.x=-Math.PI/2,this.eqAura.position.y=.045,this.root.add(this.eqAura),this.eqAuraOn=!1,re.add(this.root),this.scale=1,this.offset=new R,this.stage=new R,this.base=new R,this.alphaT=1,or.add(this)}tick(t){this.u.time.value=t,this.u.flash.value*=.9,this.u.alpha.value+=(this.alphaT-this.u.alpha.value)*.2;const e=this.u.alpha.value;this.shadow.material.opacity=.55*e,this.glow.material.opacity=(this.eqAuraOn?.34:.12)*e,this.eqAuraOn&&(this.eqAura.rotation.z=t*1.4,this.eqAura.material.opacity=(.55+.25*Math.sin(t*4))*e*(1-this.u.dissolve.value));const n=this.rimMat.uniforms;n.alpha.value=e,n.dissolve.value=this.u.dissolve.value,n.guard.value=this.u.guard.value,this.root.position.copy(this.base).add(this.offset).add(this.stage),this.root.position.z+=.3,this.mesh.quaternion.copy(ke.quaternion),this.mesh.scale.y=this.scale*this.sy,this.mesh.scale.x=(this.mesh.scale.x<0?-1:1)*this.scale*this.sx,this.mesh.renderOrder=10+Math.round((this.root.position.z+5)*2)}chest(){return this.root.position.clone().add(new R(0,this.h*.5*this.scale,0))}setEquipAura(t){if(!t){this.eqAuraOn=!1,this.eqAura.material.opacity=0,this.rimMat.uniforms.col.value.set(this.baseCol),this.glow.material.color.set(this.baseCol),this.glow.material.opacity=.12;return}this.eqAuraOn=!0,this.eqAura.material.color.set(t),this.eqAura.material.opacity=.78,this.rimMat.uniforms.col.value.set(t),this.glow.material.color.set(t),this.glow.material.opacity=.36}dispose(){or.delete(this),re.remove(this.root),this.mat.dispose(),this.rimMat.dispose(),this.mesh.geometry.dispose(),this.eqAura.geometry.dispose(),this.eqAura.material.dispose()}}function ni(i,t,e=!1,n=!1,s=!1){const r=s?.68:$s,a=s?.95:js,o=new et(new ee(r,a),new Je({map:e?mn.c_retro:Zr(i),roughness:.7,emissive:16777215,emissiveIntensity:0,emissiveMap:e?mn.c_retro:Zr(i)}));return o.rotation.x=-Math.PI/2,n&&(o.rotation.z=Math.PI/2),o.position.copy(t),o.position.y=.012,re.add(o),o}const x1={FUOCO:["BESTIA"],BESTIA:["TERRA"],TERRA:["ELETTRO"],ELETTRO:["ACQUA"],ACQUA:["FUOCO"],VENTO:["TERRA"],LUCE:["BUIO"],BUIO:["LUCE"]},_1={4:2900,5:3200,6:3900};let x;const eu={nome:"Insidia coperta",categoria:"INSIDIA",tipo:["VUOTO"],effetto:"Carta coperta dell'avversario in una Zona Occulta. Si attiva dal suo turno successivo."},y1=["PESCA","RISVEGLIO","SCRITTURA","SCONTRO","SCRITTURA 2","SONNO"];function oh(){if(dd=0,x)for(const i of["me","opp"])x.field[i].forEach(t=>t&&Lo(t,!0)),x.occ[i].forEach(t=>t&&re.remove(t.mesh)),x.trap[i].forEach(t=>t&&re.remove(t.mesh));if(x={turn:1,active:"me",phase:"SCRITTURA",presagi:{me:[],opp:[]},an:{me:6e3,opp:6e3},field:{me:Array(5).fill(null),opp:Array(5).fill(null)},occ:{me:Array(5).fill(null),opp:Array(5).fill(null)},hand:["Myrmorax","Vornakil","Lancia di Brina","Nube di Spore","Onda d'Eclisse"].map(i=>ge[i]),deck:["Abyssarc","Raggio dell'Alba","Corazzon","Serakoth","Lancia di Brina"].map(i=>ge[i]),oppHand:["Lacrimora","Myrmorax","Corazzon","Myrmorax","Serakoth"].map(i=>ge[i]),oppDeck:["Myrmorax","Vornakil","Corazzon"].map(i=>ge[i]),cr:{me:["ACQUA","ACQUA","BESTIA","BUIO","BUIO"],opp:["BUIO","BUIO","ACQUA"]},trap:{me:[],opp:[]},oss:{me:[],opp:[]},oblio:{me:[],opp:[]},summoned:!1,busy:!1,sel:null,over:!1},xn){let i=null;try{i=JSON.parse(localStorage.getItem("nekrovahl_duel_cfg")||"null")}catch{}const t=Kf[tn.get("sfida")]||Kf.sevrin,e=Qf("player"),n=i&&i.mazzo?{deck:id(Ac(i.mazzo)),abiss:[]}:Qf(i&&i.mazzoKey||t.mazzo);x.deck=e.deck,x.hand=x.deck.splice(0,5),x.oppDeck=n.deck,x.oppHand=x.oppDeck.splice(0,5),x.abiss={me:e.abiss,opp:n.abiss},x.terr={me:null,opp:null},x.cr={me:[],opp:[]},i&&i.lp&&(x.an.opp=i.lp);const s=document.querySelector("#plate-opp .who");s&&(s.textContent=i&&i.nome||t.nome);const r=tn.get("leader")||i&&i.leader;if(r&&ge[r]){const a=ge[r];x.leader=a.nome,Rn("opp",2,a,"A"),s&&(tn.get("sfida")==="selvatico"||tn.get("sfida")==="lapide")&&(s.textContent=a.nome.split(",")[0].toUpperCase())}else if(tn.get("sfida")==="selvatico"||tn.get("sfida")==="lapide"){const a=ge.Brezzolo;x.leader=a.nome,x.an.opp=tn.get("sfida")==="lapide"?4500:3e3,Rn("opp",2,a,"A"),s&&(s.textContent=a.nome.split(",")[0].toUpperCase())}sy(),tn.get("tutorial")==="1"&&!document.getElementById("tut-bar")&&ry(),xt("banner").classList.add("hidden"),Xt(),Oc("me"),De("Turno 1: Richiamo gratis (1-4 Occhi) · niente attacchi");return}Rn("me",2,ge["Veskara, Tessitrice di Brina"],"A");for(const i of[1,3]){const t=ni(eu,Ln("opp",i),!0,!1,!0);t.rotation.z=Math.PI,x.trap.opp[i]={card:eu,mesh:t}}Rn("opp",1,ge.Corazzon,"D"),Rn("opp",2,ge.Abyssarc,"A"),Rn("opp",3,ge.Serakoth,"D"),xt("banner").classList.add("hidden"),Xt(),Oc("me"),De("Turno 1: Richiamo (1-4 Occhi gratis) e Formula · non si attacca")}function Rn(i,t,e,n){const s={card:e,side:i,idx:t,pos:n,atkMod:0,atkTemp:0,frozen:!1,poison:0,attacked:!1,posChanged:!1,formula:null,relics:[],born:x.turn,kills:0};return s.cardMesh=ni(e,qe(i,t),!1,n==="D"),i==="opp"&&(s.cardMesh.rotation.z+=Math.PI),s.fig=new ah(e,i),s.fig.base.copy(qe(i,t)),s.fig.u.guard.value=n==="D"?1:0,x.field[i][t]=s,s}function Lo(i,t){x.field[i.side][i.idx]=null,re.remove(i.cardMesh),i.fig.dispose(),i.relics&&[...i.relics].forEach(e=>vd(i,e)),i.base&&!t&&$n(i.side,i.base),i.formula&&(re.remove(i.formula.mesh),re.remove(i.formula.link),x.occ[i.side][i.formula.slot]=null,t||(x.oss[i.side].push(i.formula.card),mo(i.side,i.formula.card.tipo[0]))),t||(x.oss[i.side].push(i.card),mo(i.side,i.card.tipo[0]))}function mo(i,t){x.cr[i].length<5&&(x.cr[i].push(t),_h())}function lh(i,t,e,n){const s=[...x.cr[i]];for(let r=0;r<e;r++){const a=s.indexOf(t);if(a<0)return!1;s.splice(a,1)}for(let r=0;r<n;r++){if(!s.length)return!1;let a=s.findIndex(o=>o!==t);a<0&&(a=0),s.splice(a,1)}return x.cr[i]=s,_h(),!0}function ch(i,t,e,n){const s=[...x.cr[i]];for(let r=0;r<e;r++){const a=s.indexOf(t);if(a<0)return!1;s.splice(a,1)}return s.length>=n}function Uo(i,t){const e=t.occhi||0;if(e<=4)return[{offer:[],cr:0,label:"Gratis"}];const n=x.cr[i].filter(l=>(t.tipo||[]).includes(l)).length,s=x.field[i].filter(Boolean),r=t.tipo&&t.tipo[0]||"VUOTO",a=[],o=l=>l.card.nome.split(",")[0];if(e<=6)n>=2&&a.push({offer:[],cr:2,label:`2 Cristalli ${r}`}),s.forEach(l=>a.push({offer:[l],cr:0,label:`Offri ${o(l)}`}));else if(e<=8){n>=2&&s.forEach(l=>a.push({offer:[l],cr:2,label:`Offri ${o(l)} + 2 Cristalli ${r}`}));for(let l=0;l<s.length;l++)for(let c=l+1;c<s.length;c++)a.push({offer:[s[l],s[c]],cr:0,label:`Offri ${o(s[l])} + ${o(s[c])}`})}else for(let l=0;l<s.length&&a.length<6;l++)for(let c=l+1;c<s.length&&a.length<6;c++)for(let h=c+1;h<s.length&&a.length<6;h++)a.push({offer:[s[l],s[c],s[h]],cr:0,label:`3 Offerte: ${o(s[l])} + ${o(s[c])} + ${o(s[h])}`});return a}const nu=i=>i.offer.reduce((t,e)=>t+e.card.atk+1,0);function sd(i,t){const e=Uo(i,t);return e.length?e.sort((n,s)=>nu(n)-nu(s))[0]:null}function M1(i,t){return new Promise(e=>{const n=xt("pay");n.innerHTML=`<div class="ph">RICHIAMO</div><div class="pn">${i.nome.split(",")[0]}</div><div class="pc">${"◉".repeat(i.occhi)} · scegli come pagare</div>`+t.map((s,r)=>`<button data-i="${r}">${s.label}</button>`).join("")+'<button class="no" data-i="-1">Annulla</button>',n.classList.remove("hidden"),n.onpointerdown=s=>{s.stopPropagation();const r=s.target.closest("button");r&&(n.classList.add("hidden"),e(+r.dataset.i<0?null:t[+r.dataset.i]))}})}function Do(i){const t=i.occhi||0,e=i.tipo&&i.tipo[0]||"";return t<=4?"gratis":t<=6?"1 Offerta o 2 Cristalli "+e:t<=8?"2 Offerte o 1 Offerta + 2 Cristalli "+e:"3 Offerte (o Altare del Triplice Sacrificio)"}function Oo(i,t){const e=/Costo (\d)/.exec(i.effetto),n=e?+e[1]:1,s=(/Scuola ([A-Z/]+)/.exec(t.card.effetto)||[0,""])[1].split("/");return{type:i.tipo[0],n,extra:s.includes(i.tipo[0])?0:1}}function iu(i,t){const e=i.effetto||"",n=[],s=[];for(const r of e.split(new RegExp("(?<=[.!])\\s+"))){const a=/^(Se [^:]{3,90}):\s*(.+?)\.?$/.exec(r.trim());if(!a)continue;const o=a[1];if(t==="D"?/Guardia/.test(o)&&!/in Assalto/.test(o):/Assalto/.test(o)&&!/in Guardia/.test(o)){let l=a[2].replace(/^l'attaccante resta Congelato/i,"Congela chi lo attacca").replace(/^il mostro attaccante resta Congelato/i,"Congela chi lo attacca");s.push(l.charAt(0).toUpperCase()+l.slice(1))}}return t==="A"?(n.push(`Assalto · ${i.atk} ATK`,"attacca"),/quando attacca|se attacca|ogni volta che attacca/i.test(e)&&!s.length&&s.push("ha un effetto quando attacca")):n.push(`Guardia · ${i.def} DEF`,"non attacca, regge con la DEF"),n.join(" · ")+(s.length?" · "+s.join(" · "):"")}function S1(i,t){return new Promise(e=>{let n=xt("pospick");n||(n=document.createElement("div"),n.id="pospick",xt("hud").appendChild(n)),x.pendPos=t,fh(),n.innerHTML=`<div class="ph">${i.nome.split(",")[0]} · scegli la posizione</div><div class="pb"><button data-p="A"><b>⚔ ASSALTO</b><span>${iu(i,"A")}</span></button><button data-p="D"><b>⛨ GUARDIA</b><span>${iu(i,"D")}</span></button></div><button class="px" data-p="X">Annulla</button>`,n.classList.remove("hidden"),De("Scegli Assalto o Guardia");const s=r=>{n.classList.add("hidden"),n.onpointerdown=null,x.pendPos=null,e(r)};n.onpointerdown=r=>{r.stopPropagation();const a=r.target.closest("[data-p]");if(!a)return;const o=a.dataset.p;s(o==="X"?null:o)}})}async function hh(i,t,e,n="A",s=sd(i,e)){if(!s)return null;s.cr&&lh(i,e.tipo[0],s.cr,0);for(const a of s.offer)_t(a.fig.chest(),"OFFERTA","small"),await ei(a);if(x.field[i][t]&&(t=x.field[i].findIndex(a=>!a)),t<0)return null;const r=Rn(i,t,e,n);return r.offered=(s.offer||[]).length,oa((i==="me"?"Evocato: ":"Avv evoca: ")+e.nome.split(",")[0]+" ("+(n==="A"?"Assalto":"Guardia")+")",i==="me"?"good":"warn"),await Lr(r),await eo(r),x.over||await io(r),r}async function rd(i){const t=x.trap[i].findIndex(Boolean);if(t<0)return!1;const e=x.trap[i][t];x.trap[i][t]=null,Mt.flash(e.mesh.position.clone().setY(.3),4172031,2.2),Mt.shockwave(e.mesh.position,4172031,2.5,.6),_t(e.mesh.position.clone().setY(.4),"INSIDIA DISTRUTTA","small good");const n=e.mesh;return await hn(.5,s=>{n.material.opacity=1-s,n.material.transparent=!0,n.position.y=.012+s*.5,n.rotation.x=-Math.PI/2+s*.8}),re.remove(n),!0}async function eo(i){const t=/Se Evocato: infliggi (\d+) danni all'Anima avversaria/.exec(i.card.effetto||"");if(t){const e=Ye(i.side);if(x.an[e]-=+t[1],Mt.fx_damage(i.fig.chest(),16732192),_t(i.fig.chest(),"-"+t[1]),Xt(),Ri())return}if(/Se Evocato: distruggi 1 Arcano o Insidia avversaria/.test(i.card.effetto)&&(await rd(Ye(i.side))||_t(i.fig.chest(),"NESSUN BERSAGLIO","small"),await Fe(.25)),/Se Evocato: metti 1 mostro avversario in Guardia/.test(i.card.effetto)){const e=x.field[Ye(i.side)].filter(n=>n&&n.pos==="A").sort((n,s)=>Me(s)-Me(n))[0];e&&(e.pos="D",e.frozen=!0,await hn(.3,n=>{e.fig.u.guard.value=n,e.cardMesh.rotation.z=(e.side==="opp"?Math.PI:0)+n*Math.PI/2}),Mt.flash(e.fig.chest(),9429247,2),_t(e.fig.chest(),"GUARDIA · CONGELATO","small"),ln(e,"❄ CONGELATO","fz"))}Xt()}const Me=i=>Math.max(0,i.card.atk+i.atkMod+(i.atkTemp||0)+G1(i)),ms=i=>Math.max(0,i.card.def+(i.defTemp||0)+V1(i));function b1(i){const t=/\+(\d+) Assalto/.exec(i.effetto);return t?+t[1]:0}function w1(i){var t;return((t=(i&&i.relics||[]).find(e=>e.card.categoria==="EQUIPAGGIAMENTO"))==null?void 0:t.card)||null}function ki(i,t){return(i&&i.relics||[]).some(e=>typeof t=="string"?e.card.slug===t:t.test(e.card.effetto||""))}function ra(i){const t=i.formula&&i.formula.card,e=w1(i),n=t?t.tipo:e&&e.tipo&&e.tipo.length?e.tipo:i.card.tipo;let s=Me(i),r=!1,a=null;return t?(s=Math.min(s+b1(t),_1[i.card.occhi]||99999),a=Ei(t),r=/perforant/.test(t.effetto)):/danni perforanti/i.test(i.card.effetto||"")&&(r="guardia"),{atk:s,types:n,pierce:r,shape:a,formula:t,equip:e,vfx:Ku(i.card,t,e)}}function ad(i,t){return i.some(e=>(x1[e]||[]).some(n=>t.card.tipo.includes(n)))?200:0}function aa(i,t,e,n=!0){const s=e.atk+ad(e.types,t),r={a:s,d:0,destroyDef:!1,destroyAtt:!1,dmgDefOwner:0,dmgAttOwner:0,bonus:s-e.atk};if(e.shape==="Velo")return{...r,veil:!0};if(t.pos==="A"){const a=Me(t);r.d=a,s>a?(r.destroyDef=!0,r.dmgDefOwner=s-a):s<a?(r.destroyAtt=n,r.dmgAttOwner=n?a-s:0):(r.destroyDef=!0,r.destroyAtt=n)}else{const a=ms(t);r.d=a,s>a?(r.destroyDef=!0,e.pierce&&(r.dmgDefOwner=s-a)):s<a&&(r.dmgAttOwner=n?a-s:0)}return t.protect&&(r.destroyDef=!1),i.protect&&(r.destroyAtt=!1),r.destroyDef&&t.shield&&(r.destroyDef=!1,r.shieldAbsorbDef=!0),r.destroyAtt&&i.shield&&(r.destroyAtt=!1,r.shieldAbsorbAtt=!0),r}window.__battleTest={battle:aa,attackProfile:ra,cycleBonus:ad};const Ye=i=>i==="me"?"opp":"me";function De(i){xt("hint").textContent=i}function No(i){const t=i.clone().project(ke);return[(t.x*.5+.5)*window.innerWidth,(-t.y*.5+.5)*window.innerHeight]}const os=[];let Rc=!1;const mi=[];function oa(i,t=""){if(!i)return;const e=typeof x<"u"&&x&&x.turn?x.turn:1;if(mi.length&&mi[0].text===i&&mi[0].turn===e)return;mi.unshift({turn:e,text:i,cls:t}),mi.length>20&&(mi.length=20);const n=xt("log-list");n&&(n.innerHTML=mi.map(s=>`<div class="log-row ${s.cls}"><small>T${s.turn}</small>${s.text}</div>`).join(""))}function od(i,t){oa(i,t||""),xt("feed")&&(os.length&&os[os.length-1].text===i||(os.push({text:i,cls:t}),Rc||E1()))}async function E1(){Rc=!0;const i=xt("feed");for(;os.length;){const t=os.shift(),e=document.createElement("div");for(e.className="fe "+(t.cls||""),e.textContent=t.text,i.appendChild(e),e.offsetWidth,e.classList.add("in");i.children.length>3;)i.firstChild.remove();setTimeout(()=>{e.classList.add("out"),setTimeout(()=>e.remove(),400)},3400),await new Promise(n=>setTimeout(n,os.length>2?350:700))}Rc=!1}let su=0;function _t(i,t,e=""){if(e.includes("small")){od(t,e);return}let[n,s]=No(i);s-=su++%3*26,setTimeout(()=>su--,1200);const r=document.createElement("div");r.className="dmg "+e,r.textContent=t,r.style.left=n+"px",r.style.top=s+"px",xt("floaters").appendChild(r),setTimeout(()=>r.remove(),1500)}function gs(i){return"#"+new It(i).getHexString()}function T1(i,t){const e=xt("title");e.style.setProperty("--c",gs(me[i.tipo[0]])),e.innerHTML=`<div class="k">${i.categoria==="MAGO"?"MAGO":"RICHIAMO"} · ${i.rarita||""} · ${i.tipo.join("/")}</div><div class="n">${i.nome.split(",")[0].toUpperCase()}</div>
   <div class="s">${"◉".repeat(i.occhi)} &nbsp;<span class="a">ASSALTO ${i.atk}</span><span class="g">GUARDIA ${i.def}</span></div>`,e.classList.remove("hidden"),e.style.animation="none",e.offsetWidth,e.style.animation=""}function A1(){const i=x.sel;i&&i.kind==="hand"&&x.hand[i.i]?Ne(x.hand[i.i]):i&&i.kind==="unit"&&i.u?Ne(i.u.card,i.u):Ne(null)}function Ne(i,t,e){const n=xt("info");if(clearTimeout(n._t),!i){n.classList.add("hidden");return}e&&(n._t=setTimeout(A1,3500));const s=i.atk!=null;let r="";if(s){const c=t?Me(t):i.atk,h=t?ms(t):i.def;r=`<div class="st"><span class="a">ASSALTO ${c}</span> · <span class="g">GUARDIA ${h}</span>${t&&t.poison?" · ☠ Veleno "+t.poison:""}</div>`}let a="";s&&(a=`<div class="fx">${t?"":"RICHIAMO: "+Do(i)}${t&&t.formula?"FORMULA CARICATA: "+t.formula.card.nome+" · cariche "+t.formula.charges:""}${t&&t.frozen?" · CONGELATO":""}</div>`);const o=t&&t.relics&&t.relics.length?'<div class="fxl" style="color:#ffd878">'+t.relics.map(c=>"✦ "+c.card.nome+": "+c.card.effetto).join("<br>")+"</div>":"",l=i.effetto||(i.categoria==="MAGO"?"<i>Mago · Nessun effetto innato: il potere nasce dall'Equipaggiamento.</i>":i.lore||"");n.innerHTML=`<h3>${i.nome}</h3><div class="meta">${i.categoria} · ${(i.tipo||[]).join("/")}${i.occhi?" · "+i.occhi+" OCCHI":""}</div>${r}<div>${l}</div>${o}${a}`,n.classList.remove("hidden")}function ld(){const i=xt("hand");i.innerHTML="";const t=x.hand.length,e=Math.min(window.innerWidth*.092,86);x.hand.forEach((n,s)=>{const r=document.createElement("div");r.className="card";const a=sa[n.nome]||cs[n.nome];a?r.style.backgroundImage=`url(${pi}assets/carte/${a}.webp)`:(r.classList.add("gen"),r.innerHTML=n.atk!=null?`<div class="nm">${n.nome.split(",")[0]}</div><div class="sym" style="color:${gs(me[n.tipo[0]])}">◉</div><div class="ty">${"◉".repeat(n.occhi||0)} ${n.tipo[0]}<br>${n.atk} / ${n.def}</div>`:`<div class="nm">${n.nome}</div><div class="sym">${Ei(n)==="Onda"?"≋":Ei(n)==="Velo"?"◌":"➶"}</div><div class="ty">FORMULA · ${Ei(n).toUpperCase()}<br>${n.tipo[0]}</div>`,r.style.borderColor=gs(me[n.tipo[0]]));const o=s-(t-1)/2,l=x.sel&&x.sel.kind==="hand"&&x.sel.i===s;if(r.style.left=o*e*(xn?.8:.9)-e/2+(xn?22:0)+"px",r.style.transform=l?"translateY(-54%) scale(1.38)":`rotate(${o*4}deg) translateY(${Math.abs(o)*3}px)`,r.style.zIndex=l?60:10+s,l&&r.classList.add("sel"),xn&&x.active==="me"&&!x.busy){const c=qi(n);c&&(r.classList.add("off"),r.title=c)}r.addEventListener("pointerdown",c=>{c.stopPropagation(),Lc(s)}),i.appendChild(r)})}const Cr={me:6e3,opp:6e3};function C1(i,t){if(Cr["_t"+i]===t)return;const e=Cr[i];Cr["_t"+i]=t;const n=xt("plate-"+i),s=t<e,r=Math.min(100,Math.max(0,t/60));if(xt("bar-"+i).style.width=r+"%",setTimeout(()=>xt("chip-"+i).style.width=r+"%",450),s){n.classList.remove("hit"),n.offsetWidth,n.classList.add("hit");const l=document.createElement("div");l.className="lpd",l.textContent="-"+(e-t),n.appendChild(l),setTimeout(()=>l.remove(),1300)}else if(t>e){n.classList.remove("heal"),n.offsetWidth,n.classList.add("heal");const l=document.createElement("div");l.className="lph",l.textContent="+"+(t-e),n.appendChild(l),setTimeout(()=>l.remove(),1300)}const a=performance.now(),o=()=>{const l=Math.min(1,(performance.now()-a)/800);Cr[i]=Math.round(e+(t-e)*(1-Math.pow(1-l,3))),xt("an-"+i).textContent=Cr[i],l<1&&requestAnimationFrame(o)};o()}function Xt(){for(const o of["me","opp"])C1(o,Math.max(0,x.an[o]));bd(),_h();const i=!ty()&&x.active==="me"&&!x.busy&&!x.over;xt("btn-end").classList.toggle("ready",i),xt("btn-end").innerHTML=x.active==="me"?"FINE<br>TURNO":"<small>TURNO</small><br>AVVERSARIO",xt("deck-me").textContent=x.deck.length,xt("oss-me").textContent=x.oss.me.length,xt("deck-opp").textContent=x.oppDeck.length,xt("hand-opp").textContent=x.oppHand.length,xt("turn").textContent="TURNO "+x.turn,xt("btn-end").disabled=x.busy||x.active!=="me"||x.over,ld(),fh();const t=x.sel&&x.sel.kind==="unit"?x.sel.u:null;xt("btn-direct").classList.toggle("hidden",!(t&&t.pos==="A"&&!t.attacked&&!t.frozen&&x.phase!=="SCRITTURA 2"&&x.turn>1&&x.field.opp.every(o=>!o)&&!x.busy)),xt("btn-pos").classList.toggle("hidden",!(t&&(!t.posChanged||xn&&/cambiare la posizione di questo mostro anche dopo/.test(t.card.effetto||"")&&!t.aliante)&&!t.formula&&!t.frozen&&!t.locked&&!x.busy&&x.active==="me"));const e=xt("btn-mut");e&&e.classList.toggle("hidden",!(xn&&t&&cr(t)&&!x.busy&&x.active==="me"));const n=x.sel&&x.sel.kind==="hand"?x.hand[x.sel.i]:null,s=xt("btn-play");if(s){const o=!!(n&&Bo.includes(n.categoria)&&!x.busy&&x.active==="me"&&!x.over);if(s.classList.toggle("hidden",!o),o){const l=qi(n);s.classList.toggle("off",!!l),s.textContent="GIOCA "+n.nome.split(",")[0].toUpperCase()}}const r=xt("btn-set");if(r){const o=!!(n&&n.categoria==="ARCANO"&&n.sottotipo==="LAMPO"&&_n("me")>=0&&!x.busy&&x.active==="me"&&!x.over);r.classList.toggle("hidden",!o)}const a=xt("btn-abil");if(a){const o=!!(xn&&t&&/1 volta per turno: fai tornare in mano 1 mostro avversario/.test(t.card.effetto||"")&&!t.velUsed&&x.field.opp.some(Boolean)&&x.phase!=="SCONTRO"&&!x.busy&&x.active==="me"&&!x.over),l=!!(t&&ki(t,"bastone_ossa_vive")&&!t.abilUsed&&x.field.opp.some(h=>h&&h.pos==="D")&&!x.busy&&x.active==="me"&&!x.over),c=o||l;a.classList.toggle("hidden",!c),l?a.textContent="DISTRUGGI GUARDIA (1/T)":o&&(a.textContent="RIMBALZA (1/T)")}(x.busy||x.active!=="me"||!t)&&x.pend&&(x.pend=null,xt("atkc").classList.add("hidden"))}const ue={me:[],opp:[],occ:[],terr:null};function R1(){for(const t of["me","opp"])for(let e=0;e<5;e++){const n=new et(new ee($s+.36,js+.36),new Wt({color:16760944,transparent:!0,opacity:0,blending:Ht,depthWrite:!1,map:Al()}));n.rotation.x=-Math.PI/2,n.position.copy(qe(t,e)),n.position.y=.04,n.renderOrder=6,re.add(n),ue[t].push(n)}for(let t=0;t<5;t++){const e=new et(new ee($s*.82+.24,js*.82+.24),new Wt({color:11895039,transparent:!0,opacity:0,blending:Ht,depthWrite:!1,map:Al()}));e.rotation.x=-Math.PI/2,e.position.copy(Ln("me",t)),e.position.y=.04,e.renderOrder=6,re.add(e),ue.occ.push(e)}const i=new et(new ee($s*.85+.26,js*.85+.26),new Wt({color:7405464,transparent:!0,opacity:0,blending:Ht,depthWrite:!1,map:Al()}));i.rotation.x=-Math.PI/2,i.position.set(-4.05,.04,1),i.renderOrder=6,re.add(i),ue.terr=i}let Xa;function Al(){if(Xa)return Xa;const i=document.createElement("canvas");i.width=128,i.height=160;const t=i.getContext("2d");return t.fillStyle="rgba(255,255,255,.16)",t.fillRect(10,10,108,140),t.strokeStyle="#fff",t.lineWidth=10,t.shadowColor="#fff",t.shadowBlur=14,t.strokeRect(10,10,108,140),Xa=new bn(i),Xa}function fh(){for(const t of["me","opp"])ue[t].forEach(e=>e.userData.on=0);if(ue.occ.forEach(t=>t.userData.on=0),ue.terr&&(ue.terr.userData.on=0),x.busy||x.active!=="me")return;const i=x.sel;if(i&&i.kind==="hand"){const t=x.hand[i.i];if(t.categoria==="FORMULA")x.field.me.forEach((e,n)=>{if(e&&e.card.categoria==="MAGO"&&!e.formula){const s=Oo(t,e);ch("me",s.type,s.n,s.extra)&&(ue.me[n].userData.on=1,ue.me[n].material.color.set(10186239))}});else if((t.categoria==="RELIQUIA"||t.categoria==="EQUIPAGGIAMENTO")&&_n("me")>=0){const e=t.equip&&t.equip.slot||(/^(TESTA|CORPO|ARMA|TOMO|SCUDO)/.exec(t.effetto||"")||[])[1],n=t.categoria==="EQUIPAGGIAMENTO"||t.solo_maghi||t.equip&&t.equip.bersaglio==="MAGO";x.field.me.forEach((s,r)=>{s&&(!n||s.card.categoria==="MAGO")&&(!e||!s.relics.some(a=>(a.card.equip&&a.card.equip.slot||"")===e||(a.card.effetto||"").startsWith(e)))&&(ue.me[r].userData.on=1,ue.me[r].material.color.set(n?16765024:7393535))})}else if(t.categoria==="ARCANO"){if(/Scegli 1 tuo mostro LUCE/.test(t.effetto||"")&&x.field.me.forEach((e,n)=>{e&&wn(e).includes("LUCE")&&(ue.me[n].userData.on=1,ue.me[n].material.color.set(16770720))}),t.sottotipo==="LAMPO"){const e=_n("me");e>=0&&(ue.occ[e].userData.on=1,ue.occ[e].material.color.set(11895039))}}else if(t.categoria==="INSIDIA"&&!qi(t)){const e=_n("me");e>=0&&(ue.occ[e].userData.on=1,ue.occ[e].material.color.set(13648127))}else t.categoria==="TERRENO"&&ue.terr?(ue.terr.userData.on=1,ue.terr.material.color.set(me[t.tipo[0]]||7405464)):Ge(t)&&!qi(t)&&x.field.me.forEach((e,n)=>{e||(ue.me[n].userData.on=1,ue.me[n].material.color.set(16762976))})}if(i&&i.kind==="unit"&&!Kr(i.u)&&x.field.opp.forEach((t,e)=>{t&&(ue.opp[e].userData.on=1,ue.opp[e].material.color.set(16728128))}),i&&i.kind==="unit"&&(ue.me[i.u.idx].userData.on=1,ue.me[i.u.idx].material.color.set(16777215)),x.pendPos!=null&&ue.me[x.pendPos]&&(ue.me[x.pendPos].userData.on=1,ue.me[x.pendPos].material.color.set(16769168)),i&&i.kind==="unit"&&i.u&&!Kr(i.u)){const t=x.field.opp.filter(Boolean).map(n=>n.fig.base),e=x.turn>1&&t.length===0;ps.updateAttackBeams(i.u.fig.base,t,e)}else ps.updateAttackBeams(null,[],!1)}const qa=new Map;function P1(i){const t=[];return i.frozen&&t.push(["fz","❄ CONGELATO"]),i.poison&&t.push(["p","☠ AVVELENATO"+(i.poison>1?" "+i.poison:"")]),i.locked&&t.push(["lk","🔒 SIGILLATO"]),i.shield&&t.push(["sh","✦ SCUDO"]),i.burn&&t.push(["bn","🔥 BRUCIATO"]),t}const go=new Map;function ln(i,t,e=""){if(!i||!i.fig)return;let n=go.get(i);n||(n=document.createElement("div"),xt("floaters").appendChild(n),go.set(i,n)),n.className="scall "+e,n.textContent=t,n.style.animation="none",n.offsetWidth,n.style.animation="",n._until=performance.now()+1900}function I1(){const i=performance.now();for(const[t,e]of go){if(!x.field.me.includes(t)&&!x.field.opp.includes(t)||i>e._until){e.remove(),go.delete(t);continue}const n=t.fig.chest();n.y+=.55;const[s,r]=No(n);e.style.transform=`translate(${s}px,${r}px) translate(-50%,-100%)`}}function L1(){const i=new Set;for(const t of["me","opp"])for(const e of x.field[t]){if(!e)continue;i.add(e);let n=qa.get(e);n||(n=document.createElement("div"),n.className="badge",xt("floaters").appendChild(n),qa.set(e,n));const s=e.fig.base.clone();s.z+=.98;const[r,a]=No(s),o=Me(e),l=ms(e),c=o>e.card.atk?" buff":o<e.card.atk?" debuff":"",h=l>e.card.def?" buff":l<e.card.def?" debuff":"";let f=`<span class="${e.pos==="A"?"on":""} a${c}">⚔ ${o}</span><span class="${e.pos==="D"?"on":""} g${h}">🛡 ${l}</span>${e.formula?'<span class="f">◈</span>':""}`;const u=(e.relics||[]).filter(v=>v.card.categoria==="EQUIPAGGIAMENTO");u.length&&(f+=u.map(v=>`<span class="eq">✦ ${v.card.nome.split(" ").slice(0,2).join(" ")}</span>`).join(""));const p=P1(e),g=p.length?`<div class="sts">${p.map(([v,m])=>`<span class="st ${v}">${m}</span>`).join("")}</div>`:"";f+=g,n._h!==f&&(n.innerHTML=f,n._h=f),n.classList.toggle("hasst",p.length>0),n.style.transform=`translate(${r}px,${a}px) translate(-50%,0)`,n.style.opacity=e.fig.u.dissolve.value>.5?0:1,n.style.setProperty("--c",gs(me[e.card.tipo[0]]))}for(const[t,e]of qa)i.has(t)||(e.remove(),qa.delete(t))}const hn=(i,t)=>Mt.job(i,t),ye=(i,t,e)=>new R(i,t,e),cd=()=>Math.tan(is.degToRad(ke.fov)/2);function hd(i){for(const t of or)t.alphaT=!i||i.has(t)?1:0}function fd(i){Yn=1,xt("hud").classList.add("action"),xt("skip").classList.remove("hidden"),hd(i),x.focus=[...i],Ne(null)}async function vo(){const i=(x.focus||[]).filter(e=>or.has(e));on.tpos.copy(ds),on.tlook.copy(ar),hd(null),xt("fx-label").classList.add("hidden");const t=i.map(e=>[e.scale,e.stage.clone()]);await hn(.45,e=>{const n=zi(e);i.forEach((s,r)=>{s.scale=t[r][0]+(1-t[r][0])*n,s.stage.copy(t[r][1]).multiplyScalar(1-n)})}),i.forEach(e=>{e.scale=1,e.stage.set(0,0,0),e.offset.set(0,0,0)}),xt("hud").classList.remove("action"),xt("skip").classList.add("hidden"),Yn=1,x.focus=[]}xt("skip").addEventListener("pointerdown",i=>{i.stopPropagation(),Yn=Math.max(Yn,5)});ea.addEventListener("pointerdown",()=>{x&&x.focus&&x.focus.length&&(Yn=Math.max(Yn,5))},!0);function U1(i){const t=cd()*ke.aspect,e=Math.max(4.8,2.6/(t*2)*1.1);on.tpos.set(i.x*.6,1.9,i.z+e),on.tlook.set(i.x,1,i.z)}function D1(i,t,e){const n=t.clone().sub(i).setY(0),s=n.length();n.normalize();const a=ye(n.z,0,-n.x).clone().negate(),o=n.clone().negate(),l=is.degToRad(e==="Onda"?58:28),c=i.clone().add(t).multiplyScalar(.5),h=cd()*ke.aspect,f=s*Math.cos(l)+3.4,u=Math.max(4.8,f/(2*h)*1.04+s*Math.sin(l)*.45),p=a.multiplyScalar(Math.cos(l)).add(o.multiplyScalar(Math.sin(l))).normalize();on.tpos.copy(c).addScaledVector(p,u),on.tpos.y=2,on.tlook.copy(c).setY(1.05)}function uh(i){Nc=Math.max(Nc,performance.now()+i*1e3)}function Pc(i="#c01020",t=1){const e=xt("vig");e&&(e.style.setProperty("--c",i),e.style.opacity=String(.55*t),e.classList.remove("go"),e.offsetWidth,e.classList.add("go"))}let Ya;function O1(){if(Ya)return Ya;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.translate(128,128);const e=t.createRadialGradient(0,0,4,0,0,90);e.addColorStop(0,"rgba(255,255,255,.9)"),e.addColorStop(.35,"rgba(255,255,255,.25)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.beginPath(),t.ellipse(0,0,60,26,0,0,7),t.fill(),t.strokeStyle="#fff",t.shadowColor="#fff",t.shadowBlur=10;for(let n=0;n<9;n++){let s=n/9*6.283+Math.random()*.4,r=10,a=0,o=0;for(t.lineWidth=4,t.beginPath(),t.moveTo(0,0);r<120;)r+=12+Math.random()*10,s+=(Math.random()-.5)*.6,a=Math.cos(s)*r,o=Math.sin(s)*r*.55,t.lineTo(a,o),t.lineWidth=Math.max(1,t.lineWidth-.5);t.stroke()}return Ya=new bn(i),Ya}function ud(i,t,e,n){const s=Mt.groundDisc(O1(),t,.1,i.clone().setY(.03),1);return s.renderOrder=7,Mt.job(n,r=>{const a=Math.min(1,r*4);s.scale.setScalar(.1+e*zi(a)),s.material.opacity=r<.7?1:(1-r)/.3},()=>Mt.kill(s)),s}let dd=0;async function Lr(i){const t=dd++>0;x.busy=!0,Xt();const e=i.fig,n=me[i.card.tipo[0]],s=qe(i.side,i.idx);e.u.dissolve.value=1,e.scale=1,i.cardMesh.material.emissiveIntensity=1,fd(new Set([e])),U1(s.clone().setZ(s.z+.3)),t&&(Yn=1/.55),ud(s,n,3.4,2.6),Mt.flash(s.clone().setY(.1),n,1.6),Mt.shake=.25;for(let a=0;a<26;a++)Mt.add.emit(s.clone().add(ye((Math.random()-.5)*1.4,.05,(Math.random()-.5)*.6)),ye((Math.random()-.5)*.8,1.5+Math.random()*2,0),Math.random()<.5?16752704:n,.12,.9);await Fe(.35),Mt.summon(s,n,2),T1(i.card,i.pos);const r=(e.h||2)*1.05;await hn(1,a=>{const o=zi(a);e.u.dissolve.value=Math.max(0,1-a*1.6),e.offset.y=-r*(1-o),e.scale=1+.85*o;for(let l=0;l<3;l++)Mt.norm.emit(s.clone().add(ye((Math.random()-.5)*1.6,.05,(Math.random()-.5)*.5)),ye((Math.random()-.5)*1.2,Math.random()*1.4,(Math.random()-.5)*.4),3813416,.35,.9);Math.random()<.6&&Mt.add.emit(s.clone().add(ye((Math.random()-.5)*1.2,Math.random()*r*o,0)),ye(0,1.2,0),Math.random()<.5?16760944:n,.1,.7)}),e.offset.y=0,e.u.dissolve.value=0,uh(.07),Mt.shockwave(s,n,4.2,.7),Mt.shake=.5,Mt.flash(e.chest(),n,2.4),Mt.burst(s.clone().add(ye(0,.1,0)),6969928,50,3,.35,{norm:!0,g:1}),await Fe(.55),i.cardMesh.material.emissiveIntensity=.08,xt("title").classList.add("hidden"),await vo(),Mt.shockwave(s,n,3.2,.5),x.busy=!1,Xt()}async function ei(i){const t=i.fig;if(/Se viene distrutta: l'avversario scarta 1 carta a caso/.test(i.card.effetto)){const r=i.side==="me"?x.oppHand:x.hand;if(r.length){const a=r.splice(Math.floor(Math.random()*r.length),1)[0];x.oss[Ye(i.side)].push(a),_t(t.chest(),"SCARTO: "+a.nome.split(",")[0],"small")}}const e=me[i.card.tipo[0]],n=t.base.clone(),s=(t.h||2)*t.scale;await hn(.16,r=>{t.u.flash.value=r,t.offset.x=(Math.random()-.5)*.08}),uh(.06),Mt.shatter(t.root.position,s,e),ud(n,16719904,2.6,1.4),await hn(.95,r=>{t.u.dissolve.value=Math.max(.001,r),t.u.flash.value=.8*(1-r),t.offset.set(0,-r*r*s*.6,0);for(let a=0;a<3;a++)Mt.norm.emit(n.clone().add(ye((Math.random()-.5)*1,Math.random()*s*(1-r),(Math.random()-.5)*.4)),ye((Math.random()-.5)*.5,.8+Math.random(),0),2762274,.3,1.2);Math.random()<.7&&Mt.add.emit(n.clone().add(ye((Math.random()-.5)*.9,.3+Math.random()*s*.8,0)),ye(0,-2.2-Math.random()*1.5,0),Math.random()<.5?13691135:16724032,.16,.5)}),Lo(i)}async function pd(i,t,e,n=[]){const s=e.vfx,r=Ye(i.side),a=i.fig.base.clone(),o=t[0]?t[0].fig.base.clone():ye(a.x,0,r==="me"?pn.me.tana:pn.opp.tana),l=o.clone().sub(a).setY(0).normalize(),c=new Set([i.fig,...t.map(y=>y.fig),...n]);fd(c);const h=.8,f=a.clone().addScaledVector(l,-h),u=o.clone().addScaledVector(l,h);D1(f,u,e.shape);const p=t.map(y=>y.fig),g=1.6;await hn(.42,y=>{const _=zi(y);i.fig.stage.copy(l).multiplyScalar(-h*_),i.fig.scale=1+(g-1)*_,p.forEach(U=>{U.stage.copy(l).multiplyScalar(h*_),U.scale=1+(g-1)*_})});const v=(t[0]?t[0].fig:{chest:()=>u.clone().setY(.9)}).chest(),m=!e.formula&&["rock_eruption","feral_claws","strike"].includes(s.fx),d=m?Math.min(f.distanceTo(u)*.42,2.3):.3;if(i.formula&&i.formula.mesh){const y=i.formula.mesh;y.material.map=Zr(i.formula.card),y.material.emissiveMap=y.material.map,y.material.emissiveIntensity=.6,y.material.needsUpdate=!0}await hn(.22,y=>{const _=zi(y);i.fig.offset.copy(l).multiplyScalar(-.35*_),i.fig.offset.y=m?0:.2*_});const M=Mt.play(s.fx,{from:i.fig.chest(),to:v,color:s.color,variant:s.variant,atk:e.atk,targets:t.length?t.map(y=>y.fig.chest()):[v],dir:l});hn(.28,y=>{i.fig.offset.copy(l).multiplyScalar(-.35+(d+.35)*zi(y));for(let _=0;_<3;_++)Mt.add.emit(i.fig.chest().add(ye((Math.random()-.5)*.4,(Math.random()-.5)*.6,(Math.random()-.5)*.4)),l.clone().multiplyScalar(-1.5),s.color,.16,.35)}),await M;{const y=e.atk>=1500,_=Math.min(1.6,Math.max(.65,(e.atk||900)/1100));if(uh(Math.min(.11,.045+(e.atk||800)/3400*.065)),Mt.shake=Math.min(.95,.38+(e.atk||800)/2600*.52),Be.impact(_,!t.length),Mt.doubleShockwave(v.clone().setY(0),s.color,y?4.8:3.5),Mt.flash(v,16777215,y?2.6:1.8),t.length)y&&(Pc(gs(s.color),.6),xi=.7);else{Pc("#d01020",1),xi=1;const U=xt("plate-"+r);U&&(U.classList.remove("direct"),U.offsetWidth,U.classList.add("direct"))}}for(const y of t){y.fig.u.flash.value=Math.max(y.fig.u.flash.value,.6);const _=l.clone().multiplyScalar(.5);hn(.45,U=>y.fig.offset.copy(_).multiplyScalar(Math.sin(U*Math.PI)))}await Fe(.4),await hn(.25,y=>i.fig.offset.copy(l).multiplyScalar(d*(1-zi(y))).setY(0)),i.fig.offset.set(0,0,0)}async function xo(i,t){if(oa((i.side==="me"?"Tu: ":"Avv: ")+i.card.nome.split(",")[0]+(t?" attacca "+t.card.nome.split(",")[0]:" ATTACCO DIRETTO!"),t?"warn":"dmg"),!t||Me(i)>=1800){const o=ds.clone().lerp(ar,.14);on.tpos.copy(o),setTimeout(()=>{(!x.focus||!x.focus.length)&&on.tpos.copy(ds)},520)}x.busy=!0,x.sel=null,Xt(),Ne(null);const e=ra(i),n=Ye(i.side);let s=t?[t]:[];if(t&&e.shape==="Onda"&&(s=[t,x.field[n][t.idx-1],x.field[n][t.idx+1]].filter(Boolean)),await q1(i,t)){i.attacked=!0,await vo(),x.busy=!1,Xt(),Ri();return}if(await pd(i,s,e),!t){const o=i.fig.chest().add(ye(0,0,n==="me"?2.5:-2.5));x.an[n]-=e.atk,Mt.fx_damage(o,16721976),_t(o,"-"+e.atk)}const r=new Set;let a=0;if(s.forEach((o,l)=>{const c=aa(i,o,e,l===0);if(c.veil){o.poison=3,_t(o.fig.chest(),"VELENO","small good");return}c.bonus&&_t(i.fig.chest(),"+"+c.bonus+" CICLO","small good"),c.destroyDef&&r.add(o),c.destroyAtt&&r.add(i),c.dmgDefOwner&&(x.an[o.side]-=c.dmgDefOwner,Mt.fx_damage(o.fig.chest(),16721976),_t(o.fig.chest(),"-"+c.dmgDefOwner)),c.dmgAttOwner&&(x.an[i.side]-=c.dmgAttOwner,Mt.fx_damage(i.fig.chest(),16721976),_t(i.fig.chest(),"-"+c.dmgAttOwner)),c.shieldAbsorbDef&&(o.shield=!1,Mt.flash(o.fig.chest(),16769136,2.6),ln(o,"✦ SCUDO ASSORBE","sh")),c.shieldAbsorbAtt&&(i.shield=!1,Mt.flash(i.fig.chest(),16769136,2.6),ln(i,"✦ SCUDO ASSORBE","sh")),!c.dmgDefOwner&&!c.dmgAttOwner&&!c.destroyDef&&!c.shieldAbsorbDef&&_t(o.fig.chest(),"RESPINTO","small"),c.destroyDef&&e.formula&&/guadagni 500 Anima/.test(e.formula.effetto)&&(a+=500)}),Y1(i,s,r),a&&(x.an[i.side]+=a,Mt.fx_heal(i.fig.chest()),_t(i.fig.chest(),"+"+a,"good")),i.extraAtk?(i.extraAtk=!1,i.attacked=!1,_t(i.fig.chest(),"2° ATTACCO · FOLGORE","small good")):i.attacked=!0,i.atkTemp=i.atkTemp||0,i.formula&&(i.formula.charges--,i.formula.charges<=0)){const o=i.formula;i.formula=null,x.occ[i.side][o.slot]=null,x.oss[i.side].push(o.card),mo(i.side,o.card.tipo[0]),Mt.flash(o.mesh.position,10186239,1),re.remove(o.mesh),re.remove(o.link)}Xt(),await Fe(.35),await Promise.all([...r].map(o=>ei(o))),await vo(),x.busy=!1,Xt(),Ri()}const N1=[{label:"ROCCIA · Terra",att:"Vornakil",as:"me",tgt:"Serakoth"},{label:"MAROSO · Acqua",att:"Abyssarc",as:"opp",tgt:"Vornakil"},{label:"OMBRE · Buio",att:"Lacrimora",as:"opp",tgt:"Vornakil"},{label:"ARTIGLI · Bestia",att:"Myrmorax",as:"me",tgt:"Serakoth"},{label:"BRINA · Congelato",att:"Serakoth",as:"opp",tgt:"Vornakil"},{label:"DARDO · Lancia Brina",att:"Veskara, Tessitrice di Brina",as:"me",f:"Lancia di Brina",tgt:"Abyssarc"},{label:"DARDO · Raggio Alba",att:"Veskara, Tessitrice di Brina",as:"me",f:"Raggio dell'Alba",tgt:"Abyssarc"},{label:"ONDA · Eclisse",att:"Veskara, Tessitrice di Brina",as:"me",f:"Onda d'Eclisse",tgt:"Abyssarc",multi:["Corazzon","Serakoth"]},{label:"VELO · Spore",att:"Veskara, Tessitrice di Brina",as:"me",f:"Nube di Spore",tgt:"Abyssarc"}];async function F1(i){if(x.busy||x.over)return;x.busy=!0,x.sel=null,Xt(),xt("fxmenu").classList.add("hidden");const t=[],e=(l,c,h)=>{const f=new ah(ge[l],c);return f.base.copy(qe(c,h)),t.push(f),{fig:f,side:c,card:ge[l]}},n=Ye(i.as),s=e(i.att,i.as,2),r=[e(i.tgt,n,2)];i.multi&&(r.push(e(i.multi[0],n,1)),r.push(e(i.multi[1],n,3)));const a=i.f?ge[i.f]:null;s.formula=a?{card:a,mesh:null}:null;const o={vfx:Ku(ge[i.att],a),formula:a,shape:a?Ei(a):null};await Fe(.1),await pd(s,r,o),await Fe(.2),await vo(),t.forEach(l=>l.dispose()),x.busy=!1,Xt()}function B1(){if(!Qu)return;const i=xt("fxmenu");N1.forEach(t=>{const e=document.createElement("button");e.textContent=t.label,e.addEventListener("pointerdown",n=>{n.stopPropagation(),F1(t)}),i.appendChild(e)}),xt("btn-fx").addEventListener("pointerdown",t=>{t.stopPropagation(),x.busy||i.classList.toggle("hidden")})}function Ri(){if(x.an.me>0&&x.an.opp>0)return!1;x.over=!0;const i=xt("banner"),t=x.an.opp<=0&&x.an.me>0;if(xn){try{localStorage.setItem("nekrovahl_esito",JSON.stringify({sfida:tn.get("sfida")||"sevrin",leader:x.leader||null,esito:t?"vittoria":"sconfitta",turni:x.turn,t:Date.now()}))}catch{}return i.innerHTML=(t?"VITTORIA":"SONNO")+(t&&x.leader?`<small>Hai trascritto ${x.leader.split(",")[0]}</small>`:"")+"<small>Tocca per tornare alla mappa</small>",i.classList.remove("hidden"),i.onpointerdown=()=>{location.href="index.html?ritorno=1"},Xt(),!0}return i.innerHTML=(x.an.opp<=0?"VITTORIA":"SCONFITTA")+"<small>Tocca per ricominciare</small>",i.classList.remove("hidden"),i.onpointerdown=()=>oh(),Xt(),!0}const z1=["NORMALE","EFFETTO","MAGO","SPOGLIA","RITO","AMALGAMA","MUTAZIONE"];function Ge(i){return!!i&&i.atk!=null&&z1.includes(i.categoria)}const Zs={me:ye(-4.15,0,1.6),opp:ye(4.15,0,-1.6)},$n=(i,t)=>x.oss[i].push(t),cn=i=>i==="me"?x.hand:x.oppHand,lr=i=>i==="me"?x.deck:x.oppDeck;function wn(i){const t=[...i.card.tipo];if(i.card.categoria==="SPOGLIA")for(const e of i.relics||[])t.push(e.card.tipo[0]);return t}function dh(i){const t=x.terr&&x.terr[i.side];if(!t)return 0;const e=/guadagnano (\d+) Assalto/.exec(t.card.effetto),n=e?+e[1]:300;return t.card.tipo[0]==="VUOTO"?i.card.categoria==="SPOGLIA"?n:0:wn(i).some(s=>t.card.tipo.includes(s))?n:0}function md(i,t,e){let n=0;if(i.card.equip)n=e==="a"?i.card.equip.atk||0:i.card.equip.def||0;else{const r=/\+(\d+) Assalto/.exec(i.card.effetto||""),a=/\+(\d+) Guardia/.exec(i.card.effetto||"");n=e==="a"?r?+r[1]:0:a?+a[1]:0}const s=/Affinità (\w+): bonus ×1,5/.exec(i.card.effetto||"");return s&&wn(t).includes(s[1])&&(n=Math.round(n*1.5)),n}function Cl(i){if(!i)return[];const t=[...wn(i)];return i.card.archetipo&&i.card.archetipo!=="Generica"&&t.push("A:"+i.card.archetipo),t.filter(e=>e!=="VUOTO")}function Ic(i){const t=x.field[i.side];let e=[i];for(const n of Cl(i)){const s=[i];for(let r=i.idx-1;r>=0&&Cl(t[r]).includes(n);r--)s.unshift(t[r]);for(let r=i.idx+1;r<5&&Cl(t[r]).includes(n);r++)s.push(t[r]);s.length>e.length&&(e=s)}return e}function k1(i){const t=Ic(i).length;return t>=3?400:t===2?200:0}function G1(i){let t=dh(i)+k1(i);for(const e of i.relics||[])t+=md(e,i,"a");return/Se ha 2 o più Impronte diverse: \+300 Assalto/.test(i.card.effetto||"")&&new Set((i.relics||[]).map(e=>e.card.tipo[0])).size>=2&&(t+=300),t}function V1(i){let t=dh(i);for(const e of i.relics||[])t+=md(e,i,"d");return x&&x.field&&wn(i).includes("BUIO")&&x.field[i.side].some(e=>e&&e!==i&&e.pos==="D"&&e.card.slug==="ostrakhel")&&(t+=300),t}function _n(i){for(let t=0;t<5;t++)if(!x.occ[i][t]&&!x.trap[i][t])return t;return-1}function gd(i){const t=xt("terrain-pill");if(!t)return;if(!i){t.classList.add("hidden"),t.textContent="";return}const e=(i.tipo||[]).join("/");t.textContent="✦ TERRENO ATTIVO: "+i.nome+(e?" ("+e+" +300)":""),t.classList.remove("hidden")}async function no(i,t){const e=x.terr[i];e&&(re.remove(e.mesh),$n(i,e.card)),x.terreno=t,gd(t),ps.applyTerrainCard(t),oa("TERRENO ATTIVATO: "+t.nome+" ("+(t.tipo||[]).join("/")+")","good");const n=ni(t,Zs[i].clone(),!1,!1,!0);i==="opp"&&(n.rotation.z=Math.PI),x.terr[i]={card:t,mesh:n};const s=me[t.tipo[0]]||16777215;_t(Zs[i].clone().setY(.6).setX(i==="me"?-3.2:3.2),"TERRENO · "+t.nome.toUpperCase(),"small good"),await Mt.fx_terreno(s,Zs[i])}async function Br(i,t){const e=cn(i),n=e[t];if(!n||x.over)return!1;const s=r=>i==="me"&&De(r);if(i==="opp"&&n.categoria!=="INSIDIA"&&await zo(n,"opp"),n.categoria==="TERRENO"){const r=x.terr[i]&&x.terr[i].card.nome;return e.splice(t,1),x.sel=null,r&&_t(Zs[i].clone().setY(.9).setX(i==="me"?-3.2:3.2),"SOSTITUISCE "+r.toUpperCase()+" → OSSARIO","small"),await no(i,n),Xt(),s(`${r?`1 Terreno per lato: ${r} va all'Ossario. `:""}${n.nome}: mostri ${n.tipo.join("/")} +${dh({side:i,card:{tipo:n.tipo,categoria:""},relics:[]})||300} Assalto e Guardia`),!0}if(n.categoria==="INSIDIA"){const r=_n(i);if(r<0)return s("Zone Occulte piene"),!1;if(!x.cr[i].length)return s("Un'Insidia costa 1 Cristallo qualsiasi: non ne hai"),!1;lh(i,"-",0,1),e.splice(t,1),x.sel=null;const a=ni(n,Ln(i,r),!0,!1,!0);return i==="opp"&&(a.rotation.z=Math.PI),x.trap[i][r]={card:n,mesh:a,turn:x.turn},Mt.flash(Ln(i,r).setY(.2),9055202,1.4),Xt(),s(n.nome+" occultata (1 Cristallo): si attiva dal turno avversario"),!0}return n.categoria==="ARCANO"?(e.splice(t,1),await mh(i,n)?($n(i,n),x.sel=null,Xt(),!0):(e.splice(t,0,n),Xt(),!1)):!1}async function ph(i,t){const e=cn(i),n=e[t];if(!n||n.categoria!=="ARCANO"||n.sottotipo!=="LAMPO")return!1;const s=_n(i);if(s<0)return i==="me"&&De("Zone Occulte piene"),!1;e.splice(t,1),i==="me"&&(x.sel=null);const r=ni(n,Ln(i,s),!0,!1,!0);return i==="opp"&&(r.rotation.z=Math.PI),x.trap[i][s]={card:n,mesh:r,turn:x.turn,lampo:!0},Mt.flash(Ln(i,s).setY(.25),me[n.tipo[0]]||16770720,1.6),Xt(),i==="me"&&De(n.nome+" occultato (Lampo): si attiva anche nel turno avversario"),!0}function H1(i,t){return window.__autoLampo?Promise.resolve(!0):new Promise(e=>{const n=xt("pay");n.innerHTML=`<div class="ph">REPLICA LAMPO</div><div class="pn">${i.nome}</div><div class="pc">Proteggi ${t.card.nome.split(",")[0]} e guadagna +500 Anima?</div><button data-k="1">ATTIVA LAMPO</button><button class="no" data-k="0">Non ora</button>`,n.classList.remove("hidden"),n.onpointerdown=s=>{s.stopPropagation();const r=s.target.closest("button");r&&(n.classList.add("hidden"),e(r.dataset.k==="1"))}})}async function mh(i,t,e=null){const n=t.effetto,s=l=>i==="me"&&De(l),r=ye(0,.5,i==="me"?1.2:-1.2),a=me[t.tipo[0]]||11567359,o=async l=>{Ne(t),_t(r,"ARCANO · "+t.nome.toUpperCase(),"small good"),await Mt.fx_arcano(r,l||r,a)};if(/pesca 2 carte/.test(n)){const l=lr(i);if(!l.length)return s("Mazzo vuoto"),!1;await o(r);for(let c=0;c<2&&l.length;c++)cn(i).push(l.shift());return s(t.nome+": peschi 2 carte"),!0}if(/Scegli 1 tuo mostro LUCE/.test(n)){const l=e||x.field[i].filter(c=>c&&wn(c).includes("LUCE")).sort((c,h)=>Me(h)-Me(c))[0];return l?(await o(l.fig.chest()),l.protect=!0,x.an[i]+=500,Mt.fx_heal(l.fig.chest()),_t(l.fig.chest(),"+500","good"),_t(l.fig.chest(),"INDISTRUTTIBILE · +500 ANIMA","small good"),Xt(),await Fe(.3),!0):(s("Serve un tuo mostro LUCE sul Terreno"),!1)}if(/evocalo in una tua Tana libera, in Guardia/.test(n)){const l=x.field[i].findIndex(f=>!f),c=x.oss[i].map((f,u)=>[f,u]).filter(([f])=>Ge(f)&&f.categoria!=="MUTAZIONE").sort((f,u)=>u[0].atk-f[0].atk)[0];if(l<0||!c)return s(l<0?"Nessuna Tana libera":"Nessun mostro nel tuo Ossario"),!1;await o(qe(i,l)),x.oss[i].splice(c[1],1);const h=Rn(i,l,c[0],"D");return await Lr(h),!0}if(t.slug==="altare_triplice_sacrificio"||/Offri 3 mostri che controlli/.test(n)){if(x.altareUsed)return s("Puoi attivare 1 solo Altare del Triplice Sacrificio per turno"),!1;const l=x.field[i].filter(Boolean);if(l.length<3)return s("Servono 3 mostri sul Terreno da offrire"),!1;const c=cn(i),h=lr(i),f=c.findIndex(m=>Ge(m)&&(m.occhi||0)>=9),u=f<0?h.findIndex(m=>Ge(m)&&(m.occhi||0)>=9):-1;if(f<0&&u<0)return s("Nessun mostro con 9+ Occhi in mano o nel Mazzo"),!1;const p=f>=0?c.splice(f,1)[0]:h.splice(u,1)[0];x.altareUsed=!0,await o(r);for(const m of l.slice(0,3))_t(m.fig.chest(),"TRIPLICE OFFERTA","small"),await ei(m);const g=x.field[i].findIndex(m=>!m);if(g<0)return!1;await Mt.fx_ritual(qe(i,g),me[p.tipo[0]]||16769680);const v=Rn(i,g,p,"A");return v.offered=3,await Lr(v),await eo(v),x.over||await io(v),s(p.nome.split(",")[0]+" evocato tramite Altare del Triplice Sacrificio!"),!0}if(t.sottotipo==="RITUALE"||t.slug==="patto_sangue_rituale"){const l=cn(i),c=l.findIndex(M=>Ge(M)&&(M.categoria==="RITO"||(M.occhi||0)>=7));if(c<0)return s("Serve un mostro RITO (o 7+ Occhi) in mano"),!1;const h=l[c],f=h.occhi||7,u=[...x.field[i].filter(Boolean).map(M=>({kind:"field",u:M,lv:M.card.occhi||1})),...l.map((M,y)=>({kind:"hand",x:M,idx:y,lv:M.occhi||1})).filter(M=>M.idx!==c&&Ge(M.x))];if(u.reduce((M,y)=>M+y.lv,0)<f)return s(`Servono mostri con almeno ${f} Occhi totali da offrire`),!1;const g=[];let v=0;for(const M of u.sort((y,_)=>y.lv-_.lv))if(g.push(M),v+=M.lv,v>=f)break;l.splice(c,1),await o(r);for(const M of g)if(M.kind==="field")_t(M.u.fig.chest(),"OFFERTA RITUALE","small"),await ei(M.u);else{const y=l.indexOf(M.x);y>=0&&(l.splice(y,1),$n(i,M.x))}const m=x.field[i].findIndex(M=>!M);if(m<0)return!1;await Mt.fx_ritual(qe(i,m),me[h.tipo[0]]||14262527);const d=Rn(i,m,h,"A");return d.offered=g.length,await Lr(d),await eo(d),x.over||await io(d),s(h.nome.split(",")[0]+" evocato tramite RITO!"),!0}if(t.sottotipo==="AMALGAMA"||t.slug==="amalgama_anime"){const l=cn(i),c=x.field[i].filter(Boolean),h=l.filter(m=>Ge(m));if(c.length+h.length<2)return s("Servono 2 mostri da fondere (Terreno o mano)"),!1;const f=x.abiss&&x.abiss[i]||[];let u=f.find(m=>m.categoria==="AMALGAMA");if(u?f.splice(f.indexOf(u),1):u=Object.values(ge).find(m=>m.categoria==="AMALGAMA")||Object.values(ge).find(m=>m.slug==="ostrakhel"),!u)return s("Nessun mostro Amalgama disponibile"),!1;const p=[];for(const m of c)p.length<2&&p.push({kind:"field",u:m,pos:m.fig.base.clone()});for(const m of h)p.length<2&&p.push({kind:"hand",x:m,pos:r.clone()});await o(r);for(const m of p)if(m.kind==="field")_t(m.u.fig.chest(),"AMALGAMA","small"),await ei(m.u);else{const d=l.indexOf(m.x);d>=0&&(l.splice(d,1),$n(i,m.x))}const g=x.field[i].findIndex(m=>!m);if(g<0)return!1;await Mt.fx_fusion(p[0].pos,p[1].pos,qe(i,g),me[u.tipo[0]]||11555071);const v=Rn(i,g,u,"A");return await Lr(v),await eo(v),x.over||await io(v),s(u.nome.split(",")[0]+" fuso tramite AMALGAMA!"),!0}if(t.slug==="campana_vespro"||/Rintocco del Vespro/.test(n)){const l=Ye(i);await o(r);const c=x.trap[l].findIndex(Boolean);if(c>=0){const h=x.trap[l][c];x.trap[l][c]=null,re.remove(h.mesh),cn(l).push(h.card),_t(h.mesh.position.clone().setY(.5),"RINTOCCO · IN MANO","small good")}else if(x.terr[l]){const h=x.terr[l];x.terr[l]=null,re.remove(h.mesh),cn(l).push(h.card),_t(h.mesh.position.clone().setY(.5),"TERRENO IN MANO","small good")}for(const h of x.field[l])h&&(h.atkTemp=(h.atkTemp||0)-300,Mt.flash(h.fig.chest(),10481880,1.8),_t(h.fig.chest(),"-300 VENTO","small"));return s("Campana del Vespro: tutti i mostri avversari perdono 300 Assalto!"),!0}if(t.slug==="tempesta_cenere"||/Infliggi 500 danni all'Anima avversaria/.test(n)){const l=Ye(i);await o(r),x.an[l]-=500,Mt.fx_damage(ye(0,.7,l==="me"?1.5:-1.5),16734750),_t(ye(0,.9,l==="me"?1.5:-1.5),"-500");const c=x.field[l].filter(Boolean).sort((h,f)=>Me(f)-Me(h))[0];return c&&(c.atkTemp=(c.atkTemp||0)-300,c.burn=Math.max(c.burn||0,2),Mt.flash(c.fig.chest(),16734750,2.2),ln(c,"🔥 BRUCIATO · -300","bn")),Xt(),Ri(),s("Tempesta di Cenere: -500 Anima e Bruciatura!"),!0}return s("Questo Arcano non è ancora disponibile nel duello 3D"),!1}async function _o(i,t,e){const n=cn(i),s=n[t];if(!s||!e)return!1;const r=s.categoria==="EQUIPAGGIAMENTO"||s.solo_maghi||s.equip&&s.equip.bersaglio==="MAGO",a=u=>i==="me"&&De(u);if(r&&e.card.categoria!=="MAGO")return a(s.nome.split(",")[0]+" si equipaggia solo su un MAGO"),!1;i==="opp"&&s&&await zo(s,"opp");const o=_n(i);if(o<0)return a("Zone Occulte piene"),!1;const l=s.equip&&s.equip.slot||(/^(TESTA|CORPO|ARMA|TOMO|SCUDO)/.exec(s.effetto||"")||[])[1];if(l&&e.relics.some(u=>(u.card.equip&&u.card.equip.slot||"")===l||(u.card.effetto||"").startsWith(l)))return a(e.card.nome.split(",")[0]+" ha già un equipaggiamento "+l),!1;n.splice(t,1),i==="me"&&(x.sel=null);const c=ni(s,Ln(i,o),!1,!1,!0);i==="opp"&&(c.rotation.z=Math.PI);const h={card:s,mesh:c,slot:o,dur:s.categoria==="EQUIPAGGIAMENTO"?99:+(/Durabilità (\d)/.exec(s.effetto||"")||[0,3])[1],relic:!0};e.relics.push(h),x.occ[i][o]=h;const f=me[s.tipo&&s.tipo[0]||"LUCE"]||15777888;return s.categoria==="EQUIPAGGIAMENTO"&&e.fig&&e.fig.setEquipAura&&e.fig.setEquipAura(f),(s.slug==="aegis_reliquiario"||/non può essere distrutto/.test(s.effetto||""))&&(e.shield=!0,ln(e,"✦ SCUDO ATTIVO","sh")),_t(e.fig.chest(),(s.categoria==="EQUIPAGGIAMENTO"?"EQUIP · ":"RELIQUIA · ")+s.nome.toUpperCase(),"small good"),await Mt.fx_reliquia(Ln(i,o),e.fig.chest(),f),Xt(),a(`${s.nome} su ${e.card.nome.split(",")[0]}: Assalto ${Me(e)} · Guardia ${ms(e)}`),!0}function vd(i,t){if(re.remove(t.mesh),x.occ[i.side][t.slot]=null,i.relics=i.relics.filter(e=>e!==t),$n(i.side,t.card),i.fig&&i.fig.setEquipAura){const e=i.relics.find(n=>n.card.categoria==="EQUIPAGGIAMENTO");i.fig.setEquipAura(e?me[e.card.tipo&&e.card.tipo[0]||"LUCE"]||15777888:0)}}function cr(i){return!i||!x.abiss||x.active!==i.side||x.phase==="SCONTRO"||i.born>=x.turn?null:x.abiss[i.side].find(t=>(t.effetto||"").includes("Muta da «"+i.card.nome+"»"))||null}async function gh(i){const t=cr(i);if(!t)return;const e=x.busy;x.busy=!0;const n=i.side;x.abiss[n].splice(x.abiss[n].indexOf(t),1);const s=i.card,r=me[t.tipo[0]],a=Mt.fx_mutation(i.fig.chest(),r);await hn(.38,o=>{i.fig.scale=1-o*.75,i.fig.u.flash.value=o}),i.fig.dispose(),re.remove(i.cardMesh),i.card=t,i.base=s,i.velUsed=!1,i.cardMesh=ni(t,qe(n,i.idx),!1,i.pos==="D"),n==="opp"&&(i.cardMesh.rotation.z+=Math.PI),i.fig=new ah(t,n),i.fig.base.copy(qe(n,i.idx)),i.fig.u.guard.value=i.pos==="D"?1:0,i.fig.scale=.25,await hn(.48,o=>{i.fig.scale=.25+.75*zi(o),i.fig.u.flash.value=1-o}),await a,_t(i.fig.chest(),"MUTAZIONE · "+t.nome.split(",")[0].toUpperCase(),"small good"),/i tuoi mostri LUCE guadagnano 200 Assalto fino alla fine del turno/.test(t.effetto)&&x.field[n].forEach(o=>o&&wn(o).includes("LUCE")&&(o.atkTemp+=200,_t(o.fig.chest(),"+200","small good"))),/1 volta per turno: fai tornare in mano 1 mostro avversario/.test(t.effetto)&&(i.velUsed=!0,await Fo(n,()=>!0)),x.busy=e,n==="me"&&(x.sel=null),Xt()}async function Fo(i,t){const e=Ye(i),n=x.field[e].filter(r=>r&&t(r)).sort((r,a)=>Me(a)-Me(r))[0];if(!n)return!1;Mt.flash(n.fig.chest(),9429184,2.6),_t(n.fig.chest(),"TORNA IN MANO","small"),await hn(.4,r=>{n.fig.offset.y=r*1.6,n.fig.alphaT=1-r});const s=n.base||n.card;return n.base&&x.abiss[e].push(n.card),Lo(n,!0),cn(e).push(s),Xt(),!0}function gi(i,t,e=null){if(e&&(e.card.slug==="aurelion_vahl"||/Non può essere bersaglio di Insidie/.test(e.card.effetto||"")||ki(e,"mantello_eclissi"))||x.field[Ye(i)].some(r=>r&&/I tuoi mostri LUCE non possono essere bersaglio di Insidie/.test(r.card.effetto||""))&&e&&wn(e).includes("LUCE"))return-1;const s=x.trap[i]||[];for(let r=0;r<5;r++){const a=s[r];if(a&&!a.lampo&&a.card.effetto&&t.test(a.card.effetto)&&a.turn<x.turn)return r}return-1}function W1(i,t){const e=x.trap[i]||[];for(let n=0;n<5;n++){const s=e[n];if(s&&s.lampo&&s.card.effetto&&t.test(s.card.effetto)&&s.turn<x.turn)return n}return-1}async function vi(i,t,e=12591176){const n=x.trap[i][t],s=n.mesh;if(!n.open){const r=Zr(n.card);s.material.map=r,s.material.emissiveMap=r,s.material.needsUpdate=!0}Pc("#901030",.65),_t(s.position.clone().setY(.5),(n.lampo?"LAMPO · ":"INSIDIA · ")+n.card.nome.toUpperCase(),"small"),Ne(n.card),await Mt.fx_insidia(s.position,e),await Fe(.25),(n.card.sottotipo||"")!=="PERSISTENTE"?(x.trap[i][t]=null,re.remove(s),$n(i,n.card)):n.open=!0}async function X1(i,t){const e=gi(i,/richiudi 1 Occhio aperto/);return e<0||!t||t.occhiAperti<=0?!1:(await vi(i,e,6955184),t.occhiAperti=Math.max(0,t.occhiAperti-1),_t(t.mesh.position.clone().setY(.6),"SIGILLO DEL SONNO · -1 OCCHIO","small"),Mt.flash(t.mesh.position.clone().setY(.3),6955184,2.2),Xt(),!0)}async function io(i){const t=i.side,e=Ye(t),n=i.card.effetto||"",s=lr(t),r=cn(t);if(/^Se Richiamat[oa]: (guarda|rivelate) le prime (\d) carte/.test(n)){const o=+/prime (\d)/.exec(n)[1],l=s.splice(0,o),c=l.findIndex(h=>Ge(h)&&h.tipo.includes("LUCE")||/Arcano/.test(n)&&h.categoria==="ARCANO");if(Mt.flash(i.fig.chest(),16773280,2.2),c>=0){const h=l.splice(c,1)[0];r.push(h),_t(i.fig.chest(),t==="me"?"+ "+h.nome.split(",")[0].toUpperCase():"+1 CARTA","small good")}else _t(i.fig.chest(),"NESSUNA CARTA ADATTA","small");s.push(...l),await Fe(.4)}if(/Se Evocato: fai tornare in mano 1 mostro avversario con 3 o meno Occhi/.test(n)&&(await Fo(t,o=>(o.card.occhi||0)<=3)||_t(i.fig.chest(),"NESSUN BERSAGLIO","small")),i.card.slug==="ostrakhel"&&(i.offered||0)>0){const o=x.field[e].filter(Boolean).sort((l,c)=>Me(c)-Me(l))[0];o&&(_t(o.fig.chest(),"OSTRAKHEL → OSSARIO","small"),await ei(o))}if(i.card.slug==="solythra"){const o=x.oss[t].findIndex(l=>Ge(l)&&(l.tipo||[]).includes("LUCE"));if(o>=0){const l=x.oss[t].splice(o,1)[0];r.push(l),Mt.fx_heal(i.fig.chest()),_t(i.fig.chest(),"+ "+l.nome.split(",")[0].toUpperCase(),"small good")}}if(i.card.slug==="vaelstrom"){let o=0;for(;o<2&&await rd(e);)o++}if(i.card.slug==="aurelion_vahl")for(const o of x.field[e])o&&(o.atkTemp=(o.atkTemp||0)-500,Mt.flash(o.fig.chest(),16770720,2.2),_t(o.fig.chest(),"-500 ECLISSI","small"));if(i.card.slug==="vorthun"){const o=x.field[e].filter(l=>l&&(l.card.occhi||0)<=3).sort((l,c)=>Me(c)-Me(l))[0];o&&(_t(o.fig.chest(),"VORTHUN DIVORA","small"),await ei(o))}const a=gi(e,/Se un mostro avversario viene Evocato/,i);a>=0&&!x.over&&x.field[t].includes(i)&&(await vi(e,a),i.pos="D",i.locked=!0,i.fig.u.guard.value=1,i.cardMesh.rotation.z=(t==="opp"?Math.PI:0)+Math.PI/2,_t(i.fig.chest(),"GUARDIA · BLOCCATO","small")),Xt()}async function q1(i,t){const e=Ye(i.side);if(t&&wn(t).includes("LUCE")){const s=W1(e,/Scegli 1 tuo mostro LUCE/);if(s>=0){const r=x.trap[e][s],a=aa(i,t,ra(i),!0).destroyDef;if(e==="opp"?a:await H1(r.card,t)){const l=r.mesh,c=Zr(r.card);l.material.map=c,l.material.emissiveMap=c,l.material.needsUpdate=!0,x.trap[e][s]=null,re.remove(l),$n(e,r.card),await mh(e,r.card,t)}}}{const s=gi(e,/Congela l'attaccante/,i);if(s>=0)return await vi(e,s,4172031),i.frozen=!0,i.keepFrozen=!0,ln(i,"❄ CONGELATO","fz"),t&&(t.shield=!0,ln(t,"✦ SCUDO","sh")),!0;const r=gi(e,/nega l'attacco e quel mostro perde 500/,i);if(r>=0)return await vi(e,r,16056154),i.atkTemp=(i.atkTemp||0)-500,Mt.flash(i.fig.chest(),16056154,2.4),_t(i.fig.chest(),"-500 FOLGORE","small"),!0;const a=gi(e,/metà dell'Assalto dell'attaccante/,i);if(a>=0){await vi(e,a,10178047);const l=Math.floor(Me(i)/2);return x.an[i.side]-=l,Mt.fx_damage(i.fig.chest(),10178047),_t(i.fig.chest(),"-"+l),Xt(),Ri(),!0}const o=gi(e,/effetti sono annullati e non può attaccare/,i);if(o>=0)return await vi(e,o,9055202),i.locked=!0,ln(i,"🔒 SIGILLATO","lk"),!0}let n=gi(e,/Quando uno o più mostri avversari attaccano: annulla/,i);if(n>=0)return await vi(e,n),_t(i.fig.chest(),"ATTACCO ANNULLATO","small"),await ei(i),Xt(),!0;if(n=gi(e,/Quando l'avversario attiva una Catena di Risonanza/,i),n>=0&&Ic(i).length>=2){const s=Ic(i),r=s[Math.floor(s.length/2)];if(await vi(e,n),_t(r.fig.chest(),"CATENA SPEZZATA","small"),await ei(r),Xt(),r===i)return!0}if(n=gi(e,/Quando un mostro avversario attacca, perde 400 Assalto/,i),n>=0){const s=x.trap[e][n];x.field[e].some(r=>r&&wn(r).includes("BUIO"))?(await vi(e,n),i.atkMod-=400,_t(i.fig.chest(),"-400 ASSALTO","small"),Mt.flash(i.fig.chest(),5251200,2.2)):(re.remove(s.mesh),x.trap[e][n]=null,$n(e,s.card))}return!1}function Y1(i,t,e,n){const s=Ye(i.side);if(ki(i,"mantello_eclissi")){x.an[s]-=300,Mt.fx_damage(ye(0,.7,s==="me"?1.5:-1.5),10178047),_t(ye(0,.9,s==="me"?1.5:-1.5),"-300 MANTELLO");for(const r of t)r&&!e.has(r)&&(r.burn=Math.max(r.burn||0,2),ln(r,"🔥 BRUCIATO","bn"))}if(t.some(r=>e.has(r))){if(ki(i,"tomo_eclissi_proibita")){const r=lr(i.side);r.length&&(cn(i.side).push(r.shift()),_t(i.fig.chest(),"+1 CARTA · TOMO","small good"))}if(ki(i,"scettro_folgore_astrale")&&!i.usedExtraAtk&&(i.extraAtk=!0,i.usedExtraAtk=!0),i.card.slug==="ignismor"&&(x.an[s]-=500,Mt.fx_damage(ye(0,.7,s==="me"?1.5:-1.5),16734750),_t(ye(0,.9,s==="me"?1.5:-1.5),"-500 PIRA")),i.card.slug==="gravemorn"&&(i.atkMod+=200,_t(i.fig.chest(),"+200 TOMBA","small good")),i.card.slug==="nostromo_annegato"){const r=x.oss[i.side].findIndex(a=>Ge(a)&&(a.tipo||[]).includes("ACQUA")&&(a.occhi||0)<=4);r>=0&&(cn(i.side).push(x.oss[i.side].splice(r,1)[0]),_t(i.fig.chest(),"+1 ACQUA","small good"))}for(const r of x.field[i.side])if(r&&r.card.slug==="nyxara"&&!r.nyxUsed){r.nyxUsed=!0;const a=lr(i.side);a.length&&(cn(i.side).push(a.shift()),_t(r.fig.chest(),"+1 CARTA · NYXARA","small good"))}}if(i.card.slug==="cinerion"){x.an[s]-=400,Mt.fx_damage(ye(0,.7,s==="me"?1.5:-1.5),16734750),_t(ye(0,.9,s==="me"?1.5:-1.5),"-400 BRACE");for(const r of t)r&&!e.has(r)&&(r.burn=Math.max(r.burn||0,2),ln(r,"🔥 BRUCIATO","bn"))}for(const r of t)if((ki(r,"corona_brina_eterna")||(r.card.slug==="thalassor"||r.card.slug==="sentinella_brina")&&r.pos==="D")&&(i.frozen=!0,i.keepFrozen=!0,ln(i,"❄ CONGELATO","fz")),r.card.slug==="carapace_ossidiana"&&r.pos==="D"&&(i.atkTemp=(i.atkTemp||0)-400,_t(i.fig.chest(),"-400 OSSIDIANA","small")),r.card.slug==="sfinge_ossa"&&r.pos==="D"&&(i.locked=!0,ln(i,"🔒 SEPOLTO","lk")),e.has(r)&&r.card.slug==="statua_velata"&&r.pos==="D"&&(i.atkTemp=(i.atkTemp||0)-300),e.has(r)&&r.card.slug==="brace_sopita"&&(x.an[i.side]-=300,_t(i.fig.chest(),"-300 BRACE")),e.has(r)&&r.card.slug==="divoratore_incubi"&&r.pos==="D"){const a=cn(i.side);a.length&&($n(i.side,a.pop()),_t(r.fig.chest(),"SCARTA 1","small"))}for(const r of t){if(e.has(r)&&!e.has(i)){const a=/Quando distrugge un mostro in battaglia: infliggi (\d+) danni/.exec(i.card.effetto||"");a&&(x.an[s]-=+a[1],_t(i.fig.chest().add(ye(0,.5,0)),"-"+a[1]+" ANIMA","small"),Mt.flash(i.fig.chest(),16736288,2)),(i.relics||[]).some(o=>/guadagni 1 Cristallo BUIO/.test(o.card.effetto))&&(mo(i.side,"BUIO"),_t(i.fig.chest(),"+1 CRISTALLO BUIO","small good"))}!e.has(r)&&r.pos==="D"&&/Se viene attaccato mentre è in Guardia: l'attaccante resta Congelato/.test(r.card.effetto||"")&&!e.has(i)&&(i.frozen=!0,_t(i.fig.chest(),"CONGELATO","small"),ln(i,"❄ CONGELATO","fz"),Mt.flash(i.fig.chest(),9429247,2.2)),!e.has(r)&&(i.relics||[]).some(a=>/il mostro che subisce danni da questo mostro resta Congelato/.test(a.card.effetto))&&(r.frozen=!0,r.keepFrozen=!0,_t(r.fig.chest(),"CONGELATO","small"),ln(r,"❄ CONGELATO","fz"))}for(const r of e)x.field[Ye(r.side)].forEach(a=>a&&!e.has(a)&&/Ogni volta che un mostro avversario viene distrutto: \+200 Assalto \(massimo \+600\)/.test(a.card.effetto||"")&&(a.sdo||0)<3&&(a.sdo=(a.sdo||0)+1,a.atkMod+=200,_t(a.fig.chest(),"+200 ASSALTO ("+a.sdo+"/3)","small good"),Mt.flash(a.fig.chest(),6957744,2)));for(const r of[i,...t])for(const a of r.relics||[])a.dur--}function $1(i){const t=Ye(i);x.field[i].forEach(a=>{if(a){a.locked=!1;for(const o of[...a.relics])o.dur<=0&&(vd(a,o),_t(a.fig.chest(),o.card.nome+" consumata","small"))}});const e=x.terr&&x.terr[i];if(!e)return;const n=e.card.effetto,s=a=>x.field[i].some(o=>o&&wn(o).includes(a)),r=Zs[i].clone().setY(.5).setX(i==="me"?-3.2:3.2);if(Mt.flash(Zs[i].clone().setY(.3),me[e.card.tipo[0]]||16777215,1.6),/1 tuo mostro BUIO non può essere bersaglio degli Arcani/.test(n)){const a=x.field[i].find(o=>o&&wn(o).includes("BUIO"));a&&(x.field[i].forEach(o=>o&&(o.arcProt=!1)),a.arcProt=!0,_t(a.fig.chest(),"VELATO · BOSCO","small good"))}if(/se controlli un mostro LUCE: guadagni 300 Anima/.test(n)&&s("LUCE")&&(x.an[i]+=300,Mt.fx_heal(r),_t(r,"+300","good"),_t(r,"+300 ANIMA · RADURA","small good")),/se controlli un mostro FUOCO: infliggi 300 danni/.test(n)&&s("FUOCO")&&(x.an[t]-=300,Mt.fx_damage(r,16734750),_t(r,"-300"),_t(r,"-300 ANIMA · CALDERA","small"),Ri()),/se controlli un mostro ACQUA: Congela 1 mostro avversario in Guardia/.test(n)&&s("ACQUA")){const a=x.field[t].find(o=>o&&o.pos==="D");a&&(a.frozen=!0,a.keepFrozen=!0,_t(a.fig.chest(),"CONGELATO · FIORDI","small"))}if(/guarda la prima carta del Mazzo; se è un mostro BESTIA/.test(n)&&s("BESTIA")){const a=lr(i);a[0]&&Ge(a[0])&&a[0].tipo.includes("BESTIA")&&a[0].occhi<=3&&(cn(i).push(a.shift()),_t(r,"+1 CARTA · GIUNGLA","small good"))}Xt()}async function j1(){const i=x.oppHand,t=()=>Fe(.45);let e;e=i.findIndex(r=>r.categoria==="TERRENO"),e>=0&&!x.terr.opp&&(xt("think").classList.add("hidden"),await Br("opp",e),await t());for(const r of[...x.field.opp])r&&cr(r)&&(await gh(r),await t());const n=i.findIndex(r=>r.categoria==="ARCANO"&&r.sottotipo==="LAMPO");n>=0&&_n("opp")>=0&&x.field.opp.some(r=>r&&wn(r).includes("LUCE"))&&(await ph("opp",n),await t());for(const r of[...x.field.opp])r&&/1 volta per turno: fai tornare in mano 1 mostro avversario/.test(r.card.effetto||"")&&!r.velUsed&&x.field.me.some(a=>a&&Me(a)>=1500)&&(r.velUsed=!0,await Fo("opp",a=>Me(a)>=1500),await t());for(let r=0;r<2&&(e=i.findIndex(a=>a.categoria==="ARCANO"&&a.sottotipo!=="LAMPO"&&(/pesca 2/.test(a.effetto)?i.length<=5&&x.oppDeck.length>4:/evocalo/.test(a.effetto)?x.oss.opp.some(Ge)&&x.field.opp.some(o=>!o):!1)),!(e<0||!await Br("opp",e)));r++)await t();e=i.findIndex(r=>r.categoria==="RELIQUIA");const s=x.field.opp.filter(Boolean).sort((r,a)=>Me(a)-Me(r))[0];e>=0&&s&&await _o("opp",e,s)&&await t(),e=i.findIndex(r=>r.categoria==="INSIDIA"),e>=0&&x.cr.opp.length&&_n("opp")>=0&&(await Br("opp",e),await t())}{const i=document.getElementById("btn-mut");i&&i.addEventListener("pointerdown",async t=>{t.stopPropagation();const e=x.sel&&x.sel.u;e&&cr(e)&&!x.busy&&await gh(e)})}let ru="",au=0;function _s(i){const t=performance.now();return i===ru&&t-au<380?!0:(ru=i,au=t,!1)}function Mn(i){De(i),od(i,"small warn")}async function Jr(i){if(!(x.busy||x.over)){x.busy=!0,Xt();try{await i()}catch(t){console.error(t),Mn("Azione annullata (errore)")}finally{x.busy=!1,Xt()}}}function qi(i){if(!i)return" ";const t=x.field.me.some(n=>!n),e=x.field.me.filter(Boolean);if(Ge(i))return i.categoria==="MUTAZIONE"?"Si ottiene solo per Mutazione":x.summoned?"Hai già fatto il Richiamo di questo turno":Uo("me",i).length?!t&&!(i.occhi>4)?"Tane piene":"":`${i.occhi} Occhi: serve ${Do(i)}`;if(i.categoria==="FORMULA")return x.field.me.some(n=>n&&n.card.categoria==="MAGO")?"":"Serve un Mago sul Terreno";if(i.categoria==="EQUIPAGGIAMENTO")return x.field.me.some(n=>n&&n.card.categoria==="MAGO")?_n("me")<0?"Zone Occulte piene":"":"Serve un tuo Mago sul Terreno";if(i.categoria==="RELIQUIA")return e.length?_n("me")<0?"Zone Occulte piene":"":"Serve un tuo mostro da equipaggiare";if(i.categoria==="INSIDIA")return _n("me")<0?"Zone Occulte piene":x.cr.me.length?"":"Costa 1 Cristallo: non ne hai";if(i.categoria==="TERRENO")return"";if(i.categoria==="ARCANO"){const n=i.effetto||"";return i.slug==="altare_triplice_sacrificio"||/Offri 3 mostri che controlli/.test(n)?x.altareUsed?"Già usato questo turno":e.length<3?"Servono 3 mostri sul Terreno":x.hand.some(s=>Ge(s)&&(s.occhi||0)>=9)||x.deck.some(s=>Ge(s)&&(s.occhi||0)>=9)?"":"Nessun mostro 9+ Occhi":i.sottotipo==="RITUALE"||i.slug==="patto_sangue_rituale"?x.hand.some(s=>Ge(s)&&(s.categoria==="RITO"||(s.occhi||0)>=7))?"":"Serve un mostro RITO (7+ Occhi) in mano":i.sottotipo==="AMALGAMA"||i.slug==="amalgama_anime"?e.length+x.hand.filter(s=>Ge(s)).length>=2?"":"Servono 2 mostri da fondere":i.slug==="campana_vespro"||/Rintocco del Vespro/.test(n)||i.slug==="tempesta_cenere"||/Infliggi 500 danni/.test(n)?"":/pesca 2 carte/.test(n)?x.deck.length?"":"Mazzo vuoto":/Scegli 1 tuo mostro LUCE/.test(n)?e.some(s=>wn(s).includes("LUCE"))?"":"Serve un tuo mostro LUCE sul campo":/evocalo in una tua Tana libera/.test(n)?t?x.oss.me.some(s=>Ge(s)&&s.categoria!=="MUTAZIONE")?"":"Nessun mostro nel tuo Ossario":"Nessuna Tana libera":"Arcano non ancora disponibile"}return"Carta non giocabile qui"}const Bo=["ARCANO","INSIDIA","TERRENO"];function Lc(i){if(x.busy||x.active!=="me"||x.over||_s("h"+i+":"+(x.hand[i]&&x.hand[i].nome)))return;x.sel=x.sel&&x.sel.kind==="hand"&&x.sel.i===i?null:{kind:"hand",i};const t=x.hand[i];if(Ne(x.sel?t:null),x.pend=null,x.sel){const e=qi(t);e?Mn(t.nome.split(",")[0]+": "+e):De(t.categoria==="FORMULA"?(()=>{const n=x.field.me.find(r=>r&&r.card.categoria==="MAGO"),s=Oo(t,n);return`Costo ${s.n} Cristalli ${s.type}${s.extra?" +1 qualsiasi (fuori Scuola)":""} · tocca il Mago`})():t.categoria==="RELIQUIA"?"Tocca un tuo mostro da equipaggiare":t.categoria==="TERRENO"&&x.terr.me?`Tocca GIOCA: sostituisce ${x.terr.me.card.nome} (1 Terreno per lato, il vecchio va all'Ossario)`:Bo.includes(t.categoria)?"Tocca GIOCA per usare "+t.nome.split(",")[0]:`Richiamo (${t.occhi} Occhi: ${Do(t)}) · tocca una Tana illuminata`)}Xt()}async function Z1(){const i=x.sel;if(!i||i.kind!=="hand"||x.busy||x.active!=="me")return;const t=x.hand[i.i];if(!t||!Bo.includes(t.categoria))return;const e=qi(t);if(e){Mn(t.nome.split(",")[0]+": "+e);return}await Jr(async()=>{await zo(t,"me"),await Br("me",i.i)||Mn(t.nome.split(",")[0]+": non giocata"),x.sel=null,Ne(null)})}async function zo(i,t){const e=xt("reveal");if(!e)return;const n=sa[i.nome]||cs[i.nome];e.style.setProperty("--c",gs(me[i.tipo[0]]||11567359)),e.innerHTML=`<div class="rc" style="${n?`background-image:url(${pi}assets/carte/${n}.webp)`:""}"></div><div class="rt"><b>${t==="me"?"GIOCHI":"L'AVVERSARIO GIOCA"} · ${i.categoria}</b><span>${i.nome}</span><i>${i.effetto||""}</i></div>`,e.classList.remove("hidden","out"),e.offsetWidth,e.classList.add("in"),await Fe(t==="me"?1:1.3),e.classList.add("out"),await Fe(.3),e.classList.add("hidden"),e.classList.remove("in","out")}function xd(i,t){const e=xt("atkc");x.pend={att:i,t};const n=ra(i);let s="";if(t){const r=aa(i,t,n,!0);s=r.destroyDef&&r.destroyAtt?"Si distruggono a vicenda":r.destroyDef?t.card.nome.split(",")[0]+" viene distrutto":r.destroyAtt?"Il tuo mostro viene distrutto":"Respinto",r.dmgDefOwner&&(s+=` · -${r.dmgDefOwner} Anima avversaria`),r.dmgAttOwner&&(s+=` · -${r.dmgAttOwner} tua Anima`)}else s=`-${n.atk} Anima avversaria`;e.innerHTML=`<div class="ah">ATTACCO</div><div class="an">${i.card.nome.split(",")[0]} <em>⚔ ${n.atk}</em> → ${t?t.card.nome.split(",")[0]+(t.pos==="D"?` <em class="g">🛡 ${ms(t)}</em>`:` <em>⚔ ${Me(t)}</em>`):"ANIMA"}</div><div class="ao">${s}${xn&&x.trap.opp.some(Boolean)?"<br><small>Attenzione: ci sono carte coperte</small>":""}</div><button data-k="1">ATTACCA</button><button class="no" data-k="0">Annulla</button>`,e.classList.remove("hidden"),Xt()}async function Uc(i){const t=x.pend;if(xt("atkc").classList.add("hidden"),x.pend=null,!i||!t){Xt();return}const{att:e,t:n}=t;if(x.busy||x.over||e.attacked||!x.field.me.includes(e)||n&&!x.field.opp.includes(n)){Xt();return}x.phase==="SCRITTURA"&&Ti("SCONTRO"),x.sel=null;try{await xo(e,n)}catch(s){console.error(s),x.busy=!1,Mn("Attacco annullato (errore)")}Xt(),x.over||De(x.field.me.some(s=>s&&!s.attacked&&s.pos==="A"&&!s.frozen)?"Scegli un altro attaccante o FINE TURNO":"Tocca FINE TURNO")}function Kr(i){return x.turn===1?"Primo turno: chi inizia non attacca":i.pos==="D"?"In Guardia non attacca: usa CAMBIA POSIZIONE":i.attacked?"Ha già attaccato in questo turno":i.frozen?"Congelato: non può attaccare":x.phase==="SCRITTURA 2"?"Scrittura 2: lo Scontro di questo turno è finito (hai giocato una carta dopo aver attaccato)":""}async function _d(i,t){if(x.busy||x.over)return;const e=x.field[i][t],n=x.sel;if(x.active!=="me"){e&&Ne(e.card,e,!0);return}if(n&&n.kind==="hand"){const s=x.hand[n.i];if(s.categoria==="EQUIPAGGIAMENTO"||s.categoria==="RELIQUIA"){if(i==="me"&&e){const r=n.i;await Jr(async()=>{await zo(s,"me"),await _o("me",r,e)})}else Mn(s.categoria==="EQUIPAGGIAMENTO"?"Tocca un tuo Mago da equipaggiare":"Tocca un tuo mostro da equipaggiare");return}if(Bo.includes(s.categoria)){Mn("Tocca GIOCA per usare "+s.nome.split(",")[0]);return}if(s.categoria!=="FORMULA"&&i==="me"&&!e){const r=qi(s);if(r){Mn(s.nome.split(",")[0]+": "+r);return}const a=Uo("me",s);if(!a.length){Mn(`${s.nome}: ${s.occhi} Occhi · serve ${Do(s)}`);return}let o=a[0];if((a.length>1||o.offer.length)&&(x.busy=!0,o=await M1(s,a),x.busy=!1,!o)){De("Richiamo annullato"),Xt();return}x.phase==="SCONTRO"&&Ti("SCRITTURA 2");const l=await S1(s,t);if(!l){De("Richiamo annullato"),Xt();return}x.hand.splice(n.i,1),x.sel=null,x.summoned=!0,Ne(null),x.busy=!0;try{await hh("me",t,s,l,o)||(x.hand.push(s),x.summoned=!1,Mn(s.nome.split(",")[0]+": Richiamo non riuscito (nessuna Tana libera)"))}catch(c){console.error(c),Mn("Richiamo annullato (errore)")}x.busy=!1,Xt(),De(x.turn===1?xn?"Tocca FINE TURNO":"Carica una Formula su Veskara o tocca FINE TURNO":"Tocca un tuo mostro in Assalto, poi un bersaglio");return}if(s.categoria==="FORMULA"&&i==="me"&&e&&e.card.categoria==="MAGO"){if(e.formula){De("Canali pieni: Veskara ha 1 solo Canale");return}const r=Oo(s,e);if(!ch("me",r.type,r.n,r.extra)){De(`${s.nome}: servono ${r.n} Cristalli ${r.type}${r.extra?" +1 qualsiasi (fuori Scuola)":""}`);return}lh("me",r.type,r.n,r.extra),x.phase==="SCONTRO"&&Ti("SCRITTURA 2"),x.hand.splice(n.i,1),x.sel=null,J1(e,s),Ne(e.card,e),Xt(),De(`${s.nome} caricata: ora fai attaccare ${e.card.nome.split(",")[0]}`);return}}if(n&&n.kind==="unit"&&i==="opp"&&e){const s=Kr(n.u);if(s){Mn(s);return}if(x.pend&&x.pend.t===e&&x.pend.att===n.u){await Uc(!0);return}xd(n.u,e);return}if(e&&i==="me"){if(x.pend&&Uc(!1),n&&n.kind==="unit"&&n.u===e&&_s("u"+t))return;x.sel={kind:"unit",u:e},Ne(e.card,e);const s=Kr(e);s?Mn(e.card.nome.split(",")[0]+": "+s):De(x.field.opp.some(Boolean)?"Tocca un bersaglio rosso, poi ATTACCA":"Campo avversario vuoto: tocca ATTACCO DIRETTO"),Xt();return}if(e){Ne(e.card,e,!0);return}x.sel=null,Ne(null),Xt()}function J1(i,t){if(i.formula){const l=i.formula;re.remove(l.mesh),re.remove(l.link),x.occ[i.side][l.slot]=null,_t(Ln(i.side,l.slot),l.card.nome+" → Ossario","small")}let e=xn?_n(i.side):x.occ[i.side][i.idx]?x.occ[i.side].findIndex(l=>!l):i.idx;if(e<0)return;const n=ni(t,Ln(i.side,e),!0,!1,!0),s=(/Cariche (\d)/.exec(t.effetto)||[0,1])[1]*1,r=qe(i.side,i.idx),a=Ln(i.side,e),o=new et(new ee(.06,r.distanceTo(a)-1),new Wt({color:me[t.tipo[0]],transparent:!0,opacity:.9,blending:Ht,depthWrite:!1}));o.rotation.x=-Math.PI/2,o.rotation.z=Math.atan2(a.x-r.x,a.z-r.z),o.position.set((r.x+a.x)/2,.03,(r.z+a.z)/2+.02),re.add(o),i.formula={card:t,mesh:n,link:o,slot:e,charges:s},x.occ[i.side][e]=i.formula,Mt.fx_formula_load(i.fig.chest(),a,me[t.tipo[0]]||10186239)}xt("btn-direct").addEventListener("pointerdown",i=>{if(i.stopPropagation(),!(x.busy||_s("direct"))&&x.sel&&x.sel.kind==="unit"){const t=Kr(x.sel.u);if(t){Mn(t);return}xd(x.sel.u,null)}});xt("atkc").addEventListener("pointerdown",i=>{i.stopPropagation();const t=i.target.closest("button");!t||_s("atkc")||Uc(t.dataset.k==="1")});xt("btn-play").addEventListener("pointerdown",i=>{i.stopPropagation(),!_s("play")&&Z1()});{const i=xt("btn-set");i&&i.addEventListener("pointerdown",t=>{t.stopPropagation(),!(_s("set")||!x.sel||x.sel.kind!=="hand")&&Jr(async()=>{await ph("me",x.sel.i),Ne(null)})})}{const i=xt("btn-abil");i&&i.addEventListener("pointerdown",t=>{if(t.stopPropagation(),_s("abil")||!x.sel||x.sel.kind!=="unit")return;const e=x.sel.u;if(e){if(ki(e,"bastone_ossa_vive")&&!e.abilUsed){const n=x.field.opp.filter(s=>s&&s.pos==="D").sort((s,r)=>ms(r)-ms(s))[0];if(!n)return;Jr(async()=>{e.abilUsed=!0,_t(n.fig.chest(),"BASTONE OSSA VIVE","small"),await ei(n),x.sel=null,Ne(null)});return}!e.velUsed&&x.field.opp.some(Boolean)&&Jr(async()=>{e.velUsed=!0,await Fo("me",()=>!0),x.sel=null,Ne(null)})}})}document.addEventListener("gesturestart",i=>i.preventDefault(),{passive:!1});document.addEventListener("gesturechange",i=>i.preventDefault(),{passive:!1});document.addEventListener("touchmove",i=>{i.touches.length>1&&i.preventDefault()},{passive:!1});{let i=0;document.addEventListener("touchend",t=>{const e=Date.now();e-i<350&&t.preventDefault(),i=e},{passive:!1})}document.addEventListener("dblclick",i=>i.preventDefault(),{passive:!1});function yd(){const i=window.visualViewport;if(!i||i.scale<=1.01)return;const t=document.querySelector("meta[name=viewport]"),e=t.content;t.content=e+", minimum-scale=1",setTimeout(()=>{t.content=e,na()},60)}window.visualViewport&&window.visualViewport.addEventListener("resize",()=>{yd(),clearTimeout(window._rz),window._rz=setTimeout(na,120)});setInterval(yd,1500);xt("btn-pos").addEventListener("pointerdown",i=>{i.stopPropagation();const t=x.sel&&x.sel.u;if(!(!t||t.frozen||t.formula||t.locked)){if(t.posChanged){if(!(xn&&/anche dopo che ha attaccato/.test(t.card.effetto||"")&&!t.aliante))return;t.aliante=!0}t.pos=t.pos==="A"?"D":"A",t.posChanged=!0,hn(.3,e=>{t.fig.u.guard.value=t.pos==="D"?e:1-e,t.cardMesh.rotation.z=(t.side==="opp"?Math.PI:0)+(t.pos==="D"?e:1-e)*Math.PI/2}),Mt.flash(t.fig.chest(),t.pos==="D"?7315711:16740432,1.4),x.sel=null,Ne(null),Xt()}});xt("btn-end").addEventListener("pointerdown",i=>{i.stopPropagation(),!x.busy&&x.active==="me"&&!x.over&&xh("me")});xt("btn-reset").addEventListener("pointerdown",i=>{if(i.stopPropagation(),!x.busy){ps.applyZone(Io,!1),gd(null),mi.length=0;const t=xt("log-list");t&&(t.innerHTML=""),oh()}});const Rl=xt("btn-audio-duel");if(Rl){const i=()=>{Rl.textContent=Ur.isMuted()?"🔇":"🔊"};i(),Ur.onChange(i),Rl.addEventListener("pointerdown",t=>{t.stopPropagation(),Ur.toggleMute(),i()})}const zr=xt("btn-log"),yo=xt("log-drawer"),ou=xt("btn-log-close");zr&&yo&&zr.addEventListener("pointerdown",i=>{i.stopPropagation();const t=yo.classList.toggle("hidden");zr.classList.toggle("on",!t)});ou&&yo&&ou.addEventListener("pointerdown",i=>{i.stopPropagation(),yo.classList.add("hidden"),zr&&zr.classList.remove("on")});const Js=new G_,vh=[];function K1(){for(const i of["me","opp"])for(let t=0;t<5;t++){const e=new et(new ze(1.3,2,1.5),new Wt({visible:!1}));e.position.copy(qe(i,t)),e.position.y=1.1,e.userData={side:i,i:t},re.add(e),vh.push(e)}}function Q1(i,t){const e=new ht(i/window.innerWidth*2-1,-(t/window.innerHeight)*2+1);Js.setFromCamera(e,ke);const n=new R;Js.ray.intersectPlane(new _i(new R(0,1,0),0),n);for(const r of["me","opp"])for(let a=0;a<5;a++){const o=qe(r,a);if(Math.abs(n.x-o.x)<.68&&Math.abs(n.z-o.z)<.85)return{side:r,i:a}}const s=Js.intersectObjects(vh)[0];return s?s.object.userData:null}function Md(i,t){const e=ea.getBoundingClientRect(),n=new ht((i-e.left)/e.width*2-1,-((t-e.top)/e.height)*2+1);Js.setFromCamera(n,ke);const s=vh.filter(c=>x.field[c.userData.side][c.userData.i]),r=Js.intersectObjects(s)[0];if(r)return r.object.userData;const a=new R;if(!Js.ray.intersectPlane(new _i(new R(0,1,0),0),a))return null;let o=null,l=1e9;for(const c of["me","opp"])for(let h=0;h<5;h++){const f=qe(c,h),u=Math.abs(a.x-f.x),p=Math.abs(a.z-f.z);if(u<.68&&p<.85)return{side:c,i:h};const g=u/.68+p/.85;g<l&&(l=g,o={side:c,i:h})}return l<1.6?o:null}let lu=0;ea.addEventListener("pointerdown",i=>{if(i.isPrimary===!1)return;const t=performance.now();if(t-lu<120)return;lu=t;const e=Md(i.clientX,i.clientY);if(e)return _d(e.side,e.i);x.busy||(x.sel=null,Ne(null),Xt())});window.__pick=(i,t)=>Md(i,t);window.__pickOld=(i,t)=>Q1(i,t);window.__proj=(i,t,e)=>{const n=qe(i,t).clone();n.y=e,n.project(ke);const s=ea.getBoundingClientRect();return[s.left+(n.x+1)/2*s.width,s.top+(1-n.y)/2*s.height]};async function Sd(i){for(const t of x.field[Ye(i)])t&&t.poison>0&&(t.atkMod-=300,t.poison--,_t(t.fig.chest(),"-300 VELENO","small"),Mt.flash(t.fig.chest(),9109296,1.6));for(const t of x.field[i])t&&(t.keepFrozen?t.keepFrozen=!1:t.frozen=!1,t.velUsed=!1);if(x.presagi&&x.presagi[i]){for(const t of[...x.presagi[i]])if(t.occhiAperti++,_t(t.mesh.position.clone().setY(.5),`PRESAGIO · ${t.occhiAperti}/${t.occhiMax} OCCHI`,"small good"),await X1(Ye(i),t),t.occhiAperti>=t.occhiMax){x.presagi[i]=x.presagi[i].filter(n=>n!==t),x.occ[i][t.slot]=null,re.remove(t.mesh),$n(i,t.card);const e=Ye(i);x.an[e]-=800,Mt.fx_damage(ye(0,.6,e==="me"?1.5:-1.5),10178047),_t(ye(0,.8,e==="me"?1.5:-1.5),"-800"),_t(ye(0,.5,0),"PRESAGIO COMPIUTO · "+t.card.nome.toUpperCase(),"small"),Xt(),Ri()}}xn&&$1(i)}function Ti(i){x.phase=i,bd(),Xt()}async function Dc(i){x.active=i,x.summoned=!1,x.altareUsed=!1,x.sel=null,Ne(null);for(const n of["me","opp"])x.field[n].forEach(s=>{s&&(s.protect=!1,s.aliante=!1,s.attacked=!1,s.posChanged=!1,s.atkTemp=0,s.defTemp=0,s.usedExtraAtk=!1,s.nyxUsed=!1,s.abilUsed=!1,ki(s,"aegis_reliquiario")&&(s.shield=!0))});Oc(i),Ti("PESCA"),await Fe(.9);const t=i==="me"?x.deck:x.oppDeck,e=i==="me"?x.hand:x.oppHand;if(t.length)e.push(t.shift()),i==="me"&&De("Pesca: "+e[e.length-1].nome);else if(xn){if(x.an[i]-=500,Xt(),De((i==="me"?"Il tuo":"Il suo")+" Mazzo è vuoto: niente pesca, -500 Anima"),Ri())return}else i==="me"&&De("Mazzo vuoto: niente pesca");Xt(),await Fe(.45),Ti("RISVEGLIO"),await Sd(i),await Fe(.5),Ti("SCRITTURA")}async function xh(i){for(const e of x.field[i])if(e&&e.burn>0&&(x.an[i]-=300,e.burn--,Mt.fx_damage(e.fig.chest(),16734750),_t(e.fig.chest(),"-300"),ln(e,"🔥 BRUCIATO -300","bn"),Xt(),Ri()))return;x.busy=!0,Ti("SONNO");const t=i==="me"?x.hand:x.oppHand;for(;t.length>7;){const e=t.pop();x.oss[i].push(e)}if(Xt(),await Fe(.4),x.turn++,i==="me"){if(await Dc("opp"),x.over)return;await wd()}else await Dc("me"),x.busy=!1,Xt(),De("Tocca a te: Richiamo, Formula o attacco")}function Oc(i){oa("— TURNO "+x.turn+" · "+(i==="me"?"TUO TURNO":"TURNO AVVERSARIO")+" —",i==="me"?"good":"warn");const t=xt("turnbanner");t.className=i,t.innerHTML=`<div class="sig"></div><div class="t">${i==="me"?"TUO TURNO":"TURNO AVVERSARIO"}</div><div class="tb-div">⚔</div><div class="n">TURNO ${x.turn}</div>`,t.offsetWidth,t.classList.add("show")}function bd(){xt("phasebar").innerHTML=y1.map(t=>`<i class="${t===x.phase?"on":""}${t==="SCONTRO"&&x.turn===1?" off":""}">${t}</i>`).join(""),xt("phasebar").className=x.active;const i=xt("phase-strip");if(i){i.className=x.active;const e=(n=>n==="PESCA"||n==="RISVEGLIO"?"PESCA":n==="SCRITTURA"||n==="SCRITTURA 2"?"PRINCIPALE":n==="SCONTRO"?"BATTAGLIA":"FINE")(x.phase);i.querySelectorAll("i").forEach(n=>{n.classList.toggle("on",n.dataset.p===e),n.classList.toggle("off",n.dataset.p==="BATTAGLIA"&&x.turn===1)})}}function _h(){for(const i of["me","opp"]){const t=xt("cr-"+i);t&&(t.innerHTML=x.cr[i].map(e=>`<b style="--c:${gs(me[e])}" title="${e}"></b>`).join("")+"<i></i>".repeat(5-x.cr[i].length))}}function ty(){if(x.active!=="me"||x.busy||x.over)return!1;const i=x.field.me.some(e=>!e);if(!x.summoned&&i&&x.hand.some(e=>Ge(e)&&sd("me",e)))return!0;const t=x.field.me.find(e=>e&&e.card.categoria==="MAGO"&&!e.formula);return!!(t&&x.hand.some(e=>e.categoria==="FORMULA"&&(()=>{const n=Oo(e,t);return ch("me",n.type,n.n,n.extra)})())||x.turn>1&&x.phase!=="SCRITTURA 2"&&x.field.me.some(e=>e&&e.pos==="A"&&!e.attacked&&!e.frozen))}const cu=i=>Math.max(0,...x.field[i].filter(t=>t&&t.pos==="A").map(t=>Me(t)));async function hu(i,t){i.pos=t,i.posChanged=!0,Mt.flash(i.fig.chest(),t==="D"?7315711:16740432,1.5),_t(i.fig.chest(),t==="D"?"GUARDIA":"ASSALTO","small"),await hn(.3,e=>{i.fig.u.guard.value=t==="D"?e:1-e,i.cardMesh.rotation.z=Math.PI+(t==="D"?e:1-e)*Math.PI/2})}async function wd(){x.busy=!0,xt("think").classList.remove("hidden"),De("Turno avversario…"),await Fe(.6);for(const n of x.field.opp)if(n&&/bandisci 1 mostro dall'Ossario avversario/.test(n.card.effetto)){const s=x.oss.me.findIndex(r=>r.atk!=null);s>=0&&(x.oblio.me.push(x.oss.me.splice(s,1)[0]),n.atkTemp=300,_t(n.fig.chest(),"+300 · OBLIO","small good"),Mt.flash(n.fig.chest(),10178047,2),await Fe(.5))}const i=cu("me");for(const n of[...x.field.opp])!n||n.posChanged||n.frozen||(n.pos==="A"&&i>=Me(n)+200&&n.card.def>Me(n)&&n.card.def>=i-300?(xt("think").classList.add("hidden"),await hu(n,"D"),xt("think").classList.remove("hidden")):n.pos==="D"&&x.turn>1&&Me(n)>i+300&&Math.random()<.8&&(xt("think").classList.add("hidden"),await hu(n,"A"),xt("think").classList.remove("hidden")));const t=x.field.opp.findIndex(n=>!n);xn&&await j1();const e=x.oppHand.filter(n=>Ge(n)).map(n=>({c:n,plan:Uo("opp",n).find(s=>!s.offer.length)})).filter(n=>n.plan).sort((n,s)=>s.c.atk-n.c.atk);if(e.length&&t>=0){const{c:n,plan:s}=e[0];x.oppHand.splice(x.oppHand.indexOf(n),1);const r=i>=n.atk+200&&n.def>n.atk?"D":"A";xt("think").classList.add("hidden");const a=await hh("opp",t,n,r,s);x.busy=!0,a&&(a.posChanged=!0),xt("think").classList.remove("hidden")}if(await Fe(.4),x.turn>1){Ti("SCONTRO");let n=0;const s=x.turn<=2?1:2;for(const r of[...x.field.opp]){if(!r||r.pos!=="A"||r.frozen||x.over||!x.field.opp.includes(r))continue;const a=ra(r),o=x.field.me.filter(Boolean);if(!o.length){xt("think").classList.add("hidden"),await xo(r,null),x.busy=!0,await Fe(.4);continue}const l=o.map(u=>({t:u,r:aa(r,u,a)})).filter(u=>u.r.destroyDef&&!u.r.destroyAtt).map(u=>({...u,v:Me(u.t)+u.t.card.def*.5+u.r.dmgDefOwner}));if(!l.length)continue;l.sort((u,p)=>p.v-u.v);const c=l[0],h=o.length===1&&x.turn<=4,f=cu("me")>Me(r)&&c.v<1800;n>=s||h||f&&Math.random()<.6||c.v<1400&&Math.random()<.35||(xt("think").classList.add("hidden"),await xo(r,c.t),x.busy=!0,n++,await Fe(.4),xt("think").classList.remove("hidden"))}}xt("think").classList.add("hidden"),!x.over&&await xh("opp")}let $a=Math.min(window.devicePixelRatio||1,2),Pl=.016,ey=0;function ny(i){navigator.webdriver||(Pl+=(i-Pl)*.05,++ey%120===0&&Pl>.036&&$a>1&&($a=Math.max(1,$a-.25),rr.setPixelRatio($a),na()))}let Nc=0,xi=0;const iy=new k_;let ui=0,Ed=1;window.__G=i=>Ed=i;window.__ts=()=>Yn;function Td(){const i=iy.getDelta();ny(i);const t=Math.min(i,.05)*Ed;ui+=t,Mt.update(t*(performance.now()<Nc?.04:Yn)),xi>0&&(xi=Math.max(0,xi-t*1.2)),x&&x.focus&&x.focus.length?Ec+=t*Yn:Ec=0;const e=1-Math.exp(-(x&&x.focus&&x.focus.length?6:5)*t*Yn);on.pos.lerp(on.tpos,e),on.look.lerp(on.tlook,e),ke.position.copy(on.pos),Mt.shake>.01&&(ke.position.x+=(Math.random()-.5)*Mt.shake*.3,ke.position.y+=(Math.random()-.5)*Mt.shake*.3),ke.lookAt(on.look);for(const n of or)n.tick(ui);for(const n of Tc){if(n.userData.eye){n.rotation.z+=t*(.4+xi*6),n.material.opacity=.35+.25*Math.sin(ui*2.2)+xi*.6,n.scale.setScalar(1+xi*.5),n.material.color.set(x&&x.active==="opp"?16719920:16752704);continue}const s=x&&x.field[n.position.z>0?"me":"opp"][ia.indexOf(n.position.x)];n.rotation.z+=t*(s?.6:.15),n.material.opacity=(s?.45:.14)+.1*Math.sin(ui*2+n.userData.ph)}for(const n of["me","opp"])ue[n].forEach(s=>{s.material.opacity+=((s.userData.on?.65+.28*Math.sin(ui*5):0)-s.material.opacity)*.22});ue.occ.forEach(n=>{n.material.opacity+=((n.userData.on?.65+.28*Math.sin(ui*5):0)-n.material.opacity)*.22}),ue.terr&&(ue.terr.material.opacity+=((ue.terr.userData.on?.65+.28*Math.sin(ui*5):0)-ue.terr.material.opacity)*.22),uo&&uo(ui,t,xi),ps.tick(ui,t),rr.render(re,ke),L1(),I1(),requestAnimationFrame(Td)}(async()=>{try{await Promise.all([document.fonts.load("38px CinzelDec"),document.fonts.load("20px Pirata"),document.fonts.load("20px Metamorph")])}catch{}na(),a1(),R1(),K1(),B1(),await h1(),oh(),xt("loading").remove(),Td(),window.__S=()=>x,window.__info=i=>Ne(typeof i=="string"&&ge[i]||i),window.__stage=async()=>{const i=ge,t=(n,s,r,a)=>Rn(n,s,i[r],a);t("me",0,"Favillo","A"),t("me",1,"Cinderak","A");const e=t("me",2,"Fornace Mormorante","A");t("me",3,"Zolfaro","D"),t("me",4,"Corazzon","A"),t("opp",0,"Nykris","A"),t("opp",1,"Brinalupo","D"),t("opp",2,"Umbrask","A"),t("opp",3,"Granchio di Brina","A"),t("opp",4,"Serakoth","D"),x.hand=["Solvyr","Calice delle Due Ombre","Elmo di Merlatura","Valanga","Brezzolo","Kerzath, Pilastro del Fulmine","Radura dell'Alba"].map(n=>i[n]),x.turn=3,x.phase="SCRITTURA",x.terr.me=null,await no("me",i["Caldera di Vulkragor"]),await _o("me",2,e),Xt(),_t(e.fig.chest(),"RELIQUIA · ELMO DI MERLATURA","small good"),_t(e.fig.chest(),"GUARDIA · BLOCCATO","small"),_t(e.fig.chest(),"INSIDIA · VALANGA","small"),_t(e.fig.chest(),"+200 CICLO","small good"),_t(e.fig.chest(),"-700")},window.__duel={arenaTheme:ps,music:Ur,log:()=>mi,state:()=>x,zona:Io,playTerreno:no},window.__mut=i=>cr(i),window.__dbg={onHand:Lc,onZone:_d,statusCallout:ln,DB:()=>ge,summon:(i,t,e)=>hh(i,t,ge[e],"A",{offer:[],cr:0}),attack:(i,t)=>xo(i,t),placeUnit:Rn,removeUnit:Lo,refreshUI:Xt,whyNot:qi,isMon:Ge,setPhase:Ti,setLampo:ph,castArcano:mh,playTerreno:no,equipRelic:_o,doMutation:gh,mutFor:cr,onHand:Lc,renderHand:ld,updateHighlights:fh,fx:Mt,placePresagio:(i,t,e=2)=>{const n=ge[t]||{nome:t,categoria:"PRESAGIO",tipo:["BUIO"],effetto:"Presagio di prova"},s=_n(i);if(s<0)return null;const r=ni(n,Ln(i,s),!1,!1,!0);i==="opp"&&(r.rotation.z=Math.PI);const a={card:n,mesh:r,slot:s,occhiMax:e,occhiAperti:0};return x.occ[i][s]=a,x.presagi[i].push(a),a},setTrap:(i,t)=>{const e=ge[t],n=_n(i);if(!e||n<0)return!1;const s=ni(e,Ln(i,n),!0,!1,!0);return i==="opp"&&(s.rotation.z=Math.PI),x.trap[i][n]={card:e,mesh:s,turn:Math.max(0,x.turn-1)},!0},risveglio:Sd,endTurn:xh,startTurn:Dc,aiTurn:wd},window.__play=i=>Br("me",i),window.__DB=()=>ge,window.__refresh=()=>Xt(),window.__cam=on,window.__actT=()=>Ec,window.__zoneXY=(i,t)=>No(qe(i,t).setY(.4)),window.__ready=!0})();async function sy(){try{const i=Ld(),t=await Ud("./"),e=document.getElementById("plate-me");if(!e)return;const n=e.querySelector(".who");n&&(n.textContent=(i.nome||"TU").toUpperCase());const s=e.querySelector(".eye");if(s){const r=Dd(t,i,24);r.style.cssText="width:100%;height:100%;display:block",s.innerHTML="",s.appendChild(r),s.style.cssText+=";background:none!important;border:0!important;box-shadow:none!important;animation:none!important;border-radius:0!important"}}catch(i){console.warn("plate",i)}}function ry(){const i=document.createElement("div");i.id="tut-bar",i.style.cssText="position:fixed;top:6px;left:50%;transform:translateX(-50%);z-index:85;display:flex;align-items:center;gap:10px;padding:5px 12px;border-radius:99px;background:rgba(16,10,22,0.94);border:1.5px solid #e6be6c;color:#fff2d4;font-family:Marcellus,Georgia,serif;font-size:12px;box-shadow:0 6px 20px rgba(0,0,0,0.8);max-width:92vw;";const t=document.createElement("span");t.id="tut-txt",t.textContent="Tutorial 1/4: Tocca una carta mostro nella tua mano";const e=document.createElement("button");e.type="button",e.textContent="Salta Tutorial",e.style.cssText="min-height:34px;padding:6px 14px;border-radius:99px;border:1px solid #d4b06a;background:#5a1422;color:#fff2d4;font-size:12px;cursor:pointer;white-space:nowrap;",e.addEventListener("pointerdown",s=>{s.preventDefault(),s.stopPropagation(),i.remove();try{const r=JSON.parse(localStorage.getItem("nekrovahl_save_v1")||"null");r&&(r.tutorialDone=!0,localStorage.setItem("nekrovahl_save_v1",JSON.stringify(r)))}catch{}}),i.append(t,e),document.body.appendChild(i);const n=setInterval(()=>{if(!document.getElementById("tut-bar")||!x){clearInterval(n);return}const s=x.field.me.some(Boolean),r=x.field.me.some(a=>a&&a.pos==="A"&&!a.attacked);!s&&(!x.sel||x.sel.kind!=="hand")?t.textContent="Tutorial 1/4: Tocca una carta mostro nella tua mano":!s&&x.sel&&x.sel.kind==="hand"?t.textContent="Tutorial 2/4: Tocca una Tana illuminata e scegli Assalto o Guardia":x.turn>1&&r?t.textContent="Tutorial 3/4: Tocca il mostro in Assalto, poi tocca il bersaglio o Attacco Diretto":t.textContent="Tutorial 4/4: Premi «FINE TURNO» per passare la mano all'avversario"},350)}
