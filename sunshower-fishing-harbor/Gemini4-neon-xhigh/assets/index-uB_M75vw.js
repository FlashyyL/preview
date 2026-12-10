(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(o){if(o.ep)return;o.ep=!0;const s=e(o);fetch(o.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const El="174",No={ROTATE:0,DOLLY:1,PAN:2},Co={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ru=0,Ql=1,Pu=2,E0=1,A0=2,_i=3,ti=0,gn=1,me=2,Ni=0,zo=1,ci=2,tc=3,ec=4,Cu=5,Qi=100,Iu=101,Du=102,Lu=103,Uu=104,Nu=200,zu=201,Ou=202,Fu=203,Da=204,La=205,Bu=206,ku=207,Gu=208,Wu=209,Hu=210,Vu=211,Xu=212,Yu=213,Zu=214,Ua=0,Na=1,za=2,Wo=3,Oa=4,Fa=5,Ba=6,ka=7,R0=0,qu=1,ju=2,zi=0,$u=1,Ku=2,Ju=3,Qu=4,th=5,eh=6,P0=7,C0=300,Ho=301,Vo=302,Ga=303,Wa=304,Tr=306,ei=1e3,Qn=1001,Ha=1002,wn=1003,nh=1004,Ms=1005,Rn=1006,Or=1007,no=1008,Si=1009,I0=1010,D0=1011,ms=1012,Al=1013,oo=1014,ri=1015,ys=1016,Rl=1017,Pl=1018,Xo=1020,L0=35902,U0=1021,N0=1022,Pn=1023,z0=1024,O0=1025,Oo=1026,Yo=1027,Cl=1028,Il=1029,F0=1030,Dl=1031,Ll=1033,ar=33776,lr=33777,cr=33778,ur=33779,Va=35840,Xa=35841,Ya=35842,Za=35843,qa=36196,ja=37492,$a=37496,Ka=37808,Ja=37809,Qa=37810,tl=37811,el=37812,nl=37813,il=37814,ol=37815,sl=37816,rl=37817,al=37818,ll=37819,cl=37820,ul=37821,hr=36492,hl=36494,dl=36495,B0=36283,fl=36284,pl=36285,ml=36286,ih=3200,oh=3201,Ul=0,sh=1,Ui="",en="srgb",Zo="srgb-linear",fr="linear",Oe="srgb",fo=7680,nc=519,rh=512,ah=513,lh=514,k0=515,ch=516,uh=517,hh=518,dh=519,ic=35044,oc="300 es",yi=2e3,pr=2001;class ro{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const o=i[t];if(o!==void 0){const s=o.indexOf(e);s!==-1&&o.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const o=i.slice(0);for(let s=0,r=o.length;s<r;s++)o[s].call(this,t);t.target=null}}}const pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let sc=1234567;const Fo=Math.PI/180,gs=180/Math.PI;function ao(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]+"-"+pn[t&255]+pn[t>>8&255]+"-"+pn[t>>16&15|64]+pn[t>>24&255]+"-"+pn[e&63|128]+pn[e>>8&255]+"-"+pn[e>>16&255]+pn[e>>24&255]+pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]).toLowerCase()}function ve(n,t,e){return Math.max(t,Math.min(e,n))}function Nl(n,t){return(n%t+t)%t}function fh(n,t,e,i,o){return i+(n-t)*(o-i)/(e-t)}function ph(n,t,e){return n!==t?(e-n)/(t-n):0}function hs(n,t,e){return(1-e)*n+e*t}function mh(n,t,e,i){return hs(n,t,1-Math.exp(-e*i))}function gh(n,t=1){return t-Math.abs(Nl(n,t*2)-t)}function vh(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function _h(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function xh(n,t){return n+Math.floor(Math.random()*(t-n+1))}function yh(n,t){return n+Math.random()*(t-n)}function Mh(n){return n*(.5-Math.random())}function wh(n){n!==void 0&&(sc=n);let t=sc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Sh(n){return n*Fo}function bh(n){return n*gs}function Th(n){return(n&n-1)===0&&n!==0}function Eh(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ah(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Rh(n,t,e,i,o){const s=Math.cos,r=Math.sin,a=s(e/2),l=r(e/2),c=s((t+i)/2),u=r((t+i)/2),h=s((t-i)/2),f=r((t-i)/2),p=s((i-t)/2),m=r((i-t)/2);switch(o){case"XYX":n.set(a*u,l*h,l*f,a*c);break;case"YZY":n.set(l*f,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*f,a*u,a*c);break;case"XZX":n.set(a*u,l*m,l*p,a*c);break;case"YXY":n.set(l*p,a*u,l*m,a*c);break;case"ZYZ":n.set(l*m,l*p,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function Po(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function yn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const gt={DEG2RAD:Fo,RAD2DEG:gs,generateUUID:ao,clamp:ve,euclideanModulo:Nl,mapLinear:fh,inverseLerp:ph,lerp:hs,damp:mh,pingpong:gh,smoothstep:vh,smootherstep:_h,randInt:xh,randFloat:yh,randFloatSpread:Mh,seededRandom:wh,degToRad:Sh,radToDeg:bh,isPowerOfTwo:Th,ceilPowerOfTwo:Eh,floorPowerOfTwo:Ah,setQuaternionFromProperEuler:Rh,normalize:yn,denormalize:Po};class _t{constructor(t=0,e=0){_t.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6],this.y=o[1]*e+o[4]*i+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),o=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*i-r*o+t.x,this.y=s*o+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class _e{constructor(t,e,i,o,s,r,a,l,c){_e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,o,s,r,a,l,c)}set(t,e,i,o,s,r,a,l,c){const u=this.elements;return u[0]=t,u[1]=o,u[2]=a,u[3]=e,u[4]=s,u[5]=l,u[6]=i,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,o=e.elements,s=this.elements,r=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],p=i[5],m=i[8],x=o[0],g=o[3],d=o[6],v=o[1],y=o[4],_=o[7],w=o[2],M=o[5],T=o[8];return s[0]=r*x+a*v+l*w,s[3]=r*g+a*y+l*M,s[6]=r*d+a*_+l*T,s[1]=c*x+u*v+h*w,s[4]=c*g+u*y+h*M,s[7]=c*d+u*_+h*T,s[2]=f*x+p*v+m*w,s[5]=f*g+p*y+m*M,s[8]=f*d+p*_+m*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],o=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*r*u-e*a*c-i*s*u+i*a*l+o*s*c-o*r*l}invert(){const t=this.elements,e=t[0],i=t[1],o=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*r-a*c,f=a*l-u*s,p=c*s-r*l,m=e*h+i*f+o*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return t[0]=h*x,t[1]=(o*c-u*i)*x,t[2]=(a*i-o*r)*x,t[3]=f*x,t[4]=(u*e-o*l)*x,t[5]=(o*s-a*e)*x,t[6]=p*x,t[7]=(i*l-c*e)*x,t[8]=(r*e-i*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,o,s,r,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*r+c*a)+r+t,-o*c,o*l,-o*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Fr.makeScale(t,e)),this}rotate(t){return this.premultiply(Fr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Fr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let o=0;o<9;o++)if(e[o]!==i[o])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Fr=new _e;function G0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function mr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ph(){const n=mr("canvas");return n.style.display="block",n}const rc={};function Ki(n){n in rc||(rc[n]=!0,console.warn(n))}function Ch(n,t,e){return new Promise(function(i,o){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:o();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function Ih(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Dh(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ac=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lc=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lh(){const n={enabled:!0,workingColorSpace:Zo,spaces:{},convert:function(o,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Oe&&(o.r=Mi(o.r),o.g=Mi(o.g),o.b=Mi(o.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(o.applyMatrix3(this.spaces[s].toXYZ),o.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Oe&&(o.r=Bo(o.r),o.g=Bo(o.g),o.b=Bo(o.b))),o},fromWorkingColorSpace:function(o,s){return this.convert(o,this.workingColorSpace,s)},toWorkingColorSpace:function(o,s){return this.convert(o,s,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Ui?fr:this.spaces[o].transfer},getLuminanceCoefficients:function(o,s=this.workingColorSpace){return o.fromArray(this.spaces[s].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,s,r){return o.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Zo]:{primaries:t,whitePoint:i,transfer:fr,toXYZ:ac,fromXYZ:lc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:t,whitePoint:i,transfer:Oe,toXYZ:ac,fromXYZ:lc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),n}const Ce=Lh();function Mi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Bo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let po;class Uh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{po===void 0&&(po=mr("canvas")),po.width=t.width,po.height=t.height;const i=po.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=po}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=mr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const o=i.getImageData(0,0,t.width,t.height),s=o.data;for(let r=0;r<s.length;r++)s[r]=Mi(s[r]/255)*255;return i.putImageData(o,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Mi(e[i]/255)*255):e[i]=Mi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Nh=0;class zl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nh++}),this.uuid=ao(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},o=this.data;if(o!==null){let s;if(Array.isArray(o)){s=[];for(let r=0,a=o.length;r<a;r++)o[r].isDataTexture?s.push(Br(o[r].image)):s.push(Br(o[r]))}else s=Br(o);i.url=s}return e||(t.images[this.uuid]=i),i}}function Br(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Uh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let zh=0;class vn extends ro{constructor(t=vn.DEFAULT_IMAGE,e=vn.DEFAULT_MAPPING,i=Qn,o=Qn,s=Rn,r=no,a=Pn,l=Si,c=vn.DEFAULT_ANISOTROPY,u=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zh++}),this.uuid=ao(),this.name="",this.source=new zl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=o,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==C0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ei:t.x=t.x-Math.floor(t.x);break;case Qn:t.x=t.x<0?0:1;break;case Ha:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ei:t.y=t.y-Math.floor(t.y);break;case Qn:t.y=t.y<0?0:1;break;case Ha:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=C0;vn.DEFAULT_ANISOTROPY=1;class Ie{constructor(t=0,e=0,i=0,o=1){Ie.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,o){return this.x=t,this.y=e,this.z=i,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,o=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*o+r[12]*s,this.y=r[1]*e+r[5]*i+r[9]*o+r[13]*s,this.z=r[2]*e+r[6]*i+r[10]*o+r[14]*s,this.w=r[3]*e+r[7]*i+r[11]*o+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,o,s;const l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],m=l[9],x=l[2],g=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,_=(p+1)/2,w=(d+1)/2,M=(u+f)/4,T=(h+x)/4,E=(m+g)/4;return y>_&&y>w?y<.01?(i=0,o=.707106781,s=.707106781):(i=Math.sqrt(y),o=M/i,s=T/i):_>w?_<.01?(i=.707106781,o=0,s=.707106781):(o=Math.sqrt(_),i=M/o,s=E/o):w<.01?(i=.707106781,o=.707106781,s=0):(s=Math.sqrt(w),i=T/s,o=E/s),this.set(i,o,s,e),this}let v=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(h-x)/v,this.z=(f-u)/v,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Oh extends ro{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e);const o={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new vn(o,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let o=0,s=this.textures.length;o<s;o++)this.textures[o].image.width=t,this.textures[o].image.height=e,this.textures[o].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const o=Object.assign({},t.textures[e].image);this.textures[e].source=new zl(o)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bi extends Oh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class W0 extends vn{constructor(t=null,e=1,i=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:o},this.magFilter=wn,this.minFilter=wn,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Fh extends vn{constructor(t=null,e=1,i=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:o},this.magFilter=wn,this.minFilter=wn,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yn{constructor(t=0,e=0,i=0,o=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=o}static slerpFlat(t,e,i,o,s,r,a){let l=i[o+0],c=i[o+1],u=i[o+2],h=i[o+3];const f=s[r+0],p=s[r+1],m=s[r+2],x=s[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=m,t[e+3]=x;return}if(h!==x||l!==f||c!==p||u!==m){let g=1-a;const d=l*f+c*p+u*m+h*x,v=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){const w=Math.sqrt(y),M=Math.atan2(w,d*v);g=Math.sin(g*M)/w,a=Math.sin(a*M)/w}const _=a*v;if(l=l*g+f*_,c=c*g+p*_,u=u*g+m*_,h=h*g+x*_,g===1-a){const w=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=w,c*=w,u*=w,h*=w}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,o,s,r){const a=i[o],l=i[o+1],c=i[o+2],u=i[o+3],h=s[r],f=s[r+1],p=s[r+2],m=s[r+3];return t[e]=a*m+u*h+l*p-c*f,t[e+1]=l*m+u*f+c*h-a*p,t[e+2]=c*m+u*p+a*f-l*h,t[e+3]=u*m-a*h-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,o){return this._x=t,this._y=e,this._z=i,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,o=t._y,s=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(o/2),h=a(s/2),f=l(i/2),p=l(o/2),m=l(s/2);switch(r){case"XYZ":this._x=f*u*h+c*p*m,this._y=c*p*h-f*u*m,this._z=c*u*m+f*p*h,this._w=c*u*h-f*p*m;break;case"YXZ":this._x=f*u*h+c*p*m,this._y=c*p*h-f*u*m,this._z=c*u*m-f*p*h,this._w=c*u*h+f*p*m;break;case"ZXY":this._x=f*u*h-c*p*m,this._y=c*p*h+f*u*m,this._z=c*u*m+f*p*h,this._w=c*u*h-f*p*m;break;case"ZYX":this._x=f*u*h-c*p*m,this._y=c*p*h+f*u*m,this._z=c*u*m-f*p*h,this._w=c*u*h+f*p*m;break;case"YZX":this._x=f*u*h+c*p*m,this._y=c*p*h+f*u*m,this._z=c*u*m-f*p*h,this._w=c*u*h-f*p*m;break;case"XZY":this._x=f*u*h-c*p*m,this._y=c*p*h-f*u*m,this._z=c*u*m+f*p*h,this._w=c*u*h+f*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,o=Math.sin(i);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],o=e[4],s=e[8],r=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=i+a+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(r-o)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(o+r)/p,this._z=(s+c)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(s-c)/p,this._x=(o+r)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(r-o)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const o=Math.min(1,e/i);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,o=t._y,s=t._z,r=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+r*a+o*c-s*l,this._y=o*u+r*l+s*a-i*c,this._z=s*u+r*c+i*l-o*a,this._w=r*u-i*a-o*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,o=this._y,s=this._z,r=this._w;let a=r*t._w+i*t._x+o*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=i,this._y=o,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-e;return this._w=p*r+e*this._w,this._x=p*i+e*this._x,this._y=p*o+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=r*h+this._w*f,this._x=i*h+this._x*f,this._y=o*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),o=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(o*Math.sin(t),o*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(t=0,e=0,i=0){A.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*o,this.y=s[1]*e+s[4]*i+s[7]*o,this.z=s[2]*e+s[5]*i+s[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,o=this.z,s=t.elements,r=1/(s[3]*e+s[7]*i+s[11]*o+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*o+s[12])*r,this.y=(s[1]*e+s[5]*i+s[9]*o+s[13])*r,this.z=(s[2]*e+s[6]*i+s[10]*o+s[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,o=this.z,s=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*o-a*i),u=2*(a*e-s*o),h=2*(s*i-r*e);return this.x=e+l*c+r*h-a*u,this.y=i+l*u+a*c-s*h,this.z=o+l*h+s*u-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*o,this.y=s[1]*e+s[5]*i+s[9]*o,this.z=s[2]*e+s[6]*i+s[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,o=t.y,s=t.z,r=e.x,a=e.y,l=e.z;return this.x=o*l-s*a,this.y=s*r-i*l,this.z=i*a-o*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return kr.copy(this).projectOnVector(t),this.sub(kr)}reflect(t){return this.sub(kr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,o=this.z-t.z;return e*e+i*i+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const o=Math.sin(e)*t;return this.x=o*Math.sin(i),this.y=Math.cos(e)*t,this.z=o*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=o,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const kr=new A,cc=new Yn;class lo{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,jn):jn.fromBufferAttribute(s,r),jn.applyMatrix4(t.matrixWorld),this.expandByPoint(jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ws.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ws.copy(i.boundingBox)),ws.applyMatrix4(t.matrixWorld),this.union(ws)}const o=t.children;for(let s=0,r=o.length;s<r;s++)this.expandByObject(o[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,jn),jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ts),Ss.subVectors(this.max,ts),mo.subVectors(t.a,ts),go.subVectors(t.b,ts),vo.subVectors(t.c,ts),Ai.subVectors(go,mo),Ri.subVectors(vo,go),Hi.subVectors(mo,vo);let e=[0,-Ai.z,Ai.y,0,-Ri.z,Ri.y,0,-Hi.z,Hi.y,Ai.z,0,-Ai.x,Ri.z,0,-Ri.x,Hi.z,0,-Hi.x,-Ai.y,Ai.x,0,-Ri.y,Ri.x,0,-Hi.y,Hi.x,0];return!Gr(e,mo,go,vo,Ss)||(e=[1,0,0,0,1,0,0,0,1],!Gr(e,mo,go,vo,Ss))?!1:(bs.crossVectors(Ai,Ri),e=[bs.x,bs.y,bs.z],Gr(e,mo,go,vo,Ss))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const fi=[new A,new A,new A,new A,new A,new A,new A,new A],jn=new A,ws=new lo,mo=new A,go=new A,vo=new A,Ai=new A,Ri=new A,Hi=new A,ts=new A,Ss=new A,bs=new A,Vi=new A;function Gr(n,t,e,i,o){for(let s=0,r=n.length-3;s<=r;s+=3){Vi.fromArray(n,s);const a=o.x*Math.abs(Vi.x)+o.y*Math.abs(Vi.y)+o.z*Math.abs(Vi.z),l=t.dot(Vi),c=e.dot(Vi),u=i.dot(Vi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Bh=new lo,es=new A,Wr=new A;class co{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Bh.setFromPoints(t).getCenter(i);let o=0;for(let s=0,r=t.length;s<r;s++)o=Math.max(o,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;es.subVectors(t,this.center);const e=es.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),o=(i-this.radius)*.5;this.center.addScaledVector(es,o/i),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(es.copy(t.center).add(Wr)),this.expandByPoint(es.copy(t.center).sub(Wr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const pi=new A,Hr=new A,Ts=new A,Pi=new A,Vr=new A,Es=new A,Xr=new A;class Er{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pi.copy(this.origin).addScaledVector(this.direction,e),pi.distanceToSquared(t))}distanceSqToSegment(t,e,i,o){Hr.copy(t).add(e).multiplyScalar(.5),Ts.copy(e).sub(t).normalize(),Pi.copy(this.origin).sub(Hr);const s=t.distanceTo(e)*.5,r=-this.direction.dot(Ts),a=Pi.dot(this.direction),l=-Pi.dot(Ts),c=Pi.lengthSq(),u=Math.abs(1-r*r);let h,f,p,m;if(u>0)if(h=r*l-a,f=r*a-l,m=s*u,h>=0)if(f>=-m)if(f<=m){const x=1/u;h*=x,f*=x,p=h*(h+r*f+2*a)+f*(r*h+f+2*l)+c}else f=s,h=Math.max(0,-(r*f+a)),p=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(r*f+a)),p=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-r*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(h=Math.max(0,-(r*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+c);else f=r>0?-s:s,h=Math.max(0,-(r*f+a)),p=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),o&&o.copy(Hr).addScaledVector(Ts,f),p}intersectSphere(t,e){pi.subVectors(t.center,this.origin);const i=pi.dot(this.direction),o=pi.dot(pi)-i*i,s=t.radius*t.radius;if(o>s)return null;const r=Math.sqrt(s-o),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,o,s,r,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,o=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,o=(t.min.x-f.x)*c),u>=0?(s=(t.min.y-f.y)*u,r=(t.max.y-f.y)*u):(s=(t.max.y-f.y)*u,r=(t.min.y-f.y)*u),i>r||s>o||((s>i||isNaN(i))&&(i=s),(r<o||isNaN(o))&&(o=r),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),i>l||a>o)||((a>i||i!==i)&&(i=a),(l<o||o!==o)&&(o=l),o<0)?null:this.at(i>=0?i:o,e)}intersectsBox(t){return this.intersectBox(t,pi)!==null}intersectTriangle(t,e,i,o,s){Vr.subVectors(e,t),Es.subVectors(i,t),Xr.crossVectors(Vr,Es);let r=this.direction.dot(Xr),a;if(r>0){if(o)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Pi.subVectors(this.origin,t);const l=a*this.direction.dot(Es.crossVectors(Pi,Es));if(l<0)return null;const c=a*this.direction.dot(Vr.cross(Pi));if(c<0||l+c>r)return null;const u=-a*Pi.dot(Xr);return u<0?null:this.at(u/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ae{constructor(t,e,i,o,s,r,a,l,c,u,h,f,p,m,x,g){Ae.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,o,s,r,a,l,c,u,h,f,p,m,x,g)}set(t,e,i,o,s,r,a,l,c,u,h,f,p,m,x,g){const d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=o,d[1]=s,d[5]=r,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=m,d[11]=x,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ae().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,o=1/_o.setFromMatrixColumn(t,0).length(),s=1/_o.setFromMatrixColumn(t,1).length(),r=1/_o.setFromMatrixColumn(t,2).length();return e[0]=i[0]*o,e[1]=i[1]*o,e[2]=i[2]*o,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,o=t.y,s=t.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(o),c=Math.sin(o),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const f=r*u,p=r*h,m=a*u,x=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=p+m*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=m+p*c,e[10]=r*l}else if(t.order==="YXZ"){const f=l*u,p=l*h,m=c*u,x=c*h;e[0]=f+x*a,e[4]=m*a-p,e[8]=r*c,e[1]=r*h,e[5]=r*u,e[9]=-a,e[2]=p*a-m,e[6]=x+f*a,e[10]=r*l}else if(t.order==="ZXY"){const f=l*u,p=l*h,m=c*u,x=c*h;e[0]=f-x*a,e[4]=-r*h,e[8]=m+p*a,e[1]=p+m*a,e[5]=r*u,e[9]=x-f*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const f=r*u,p=r*h,m=a*u,x=a*h;e[0]=l*u,e[4]=m*c-p,e[8]=f*c+x,e[1]=l*h,e[5]=x*c+f,e[9]=p*c-m,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const f=r*l,p=r*c,m=a*l,x=a*c;e[0]=l*u,e[4]=x-f*h,e[8]=m*h+p,e[1]=h,e[5]=r*u,e[9]=-a*u,e[2]=-c*u,e[6]=p*h+m,e[10]=f-x*h}else if(t.order==="XZY"){const f=r*l,p=r*c,m=a*l,x=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+x,e[5]=r*u,e[9]=p*h-m,e[2]=m*h-p,e[6]=a*u,e[10]=x*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kh,t,Gh)}lookAt(t,e,i){const o=this.elements;return Ln.subVectors(t,e),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Ci.crossVectors(i,Ln),Ci.lengthSq()===0&&(Math.abs(i.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Ci.crossVectors(i,Ln)),Ci.normalize(),As.crossVectors(Ln,Ci),o[0]=Ci.x,o[4]=As.x,o[8]=Ln.x,o[1]=Ci.y,o[5]=As.y,o[9]=Ln.y,o[2]=Ci.z,o[6]=As.z,o[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,o=e.elements,s=this.elements,r=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],p=i[13],m=i[2],x=i[6],g=i[10],d=i[14],v=i[3],y=i[7],_=i[11],w=i[15],M=o[0],T=o[4],E=o[8],S=o[12],b=o[1],R=o[5],D=o[9],L=o[13],z=o[2],F=o[6],k=o[10],V=o[14],H=o[3],K=o[7],tt=o[11],ct=o[15];return s[0]=r*M+a*b+l*z+c*H,s[4]=r*T+a*R+l*F+c*K,s[8]=r*E+a*D+l*k+c*tt,s[12]=r*S+a*L+l*V+c*ct,s[1]=u*M+h*b+f*z+p*H,s[5]=u*T+h*R+f*F+p*K,s[9]=u*E+h*D+f*k+p*tt,s[13]=u*S+h*L+f*V+p*ct,s[2]=m*M+x*b+g*z+d*H,s[6]=m*T+x*R+g*F+d*K,s[10]=m*E+x*D+g*k+d*tt,s[14]=m*S+x*L+g*V+d*ct,s[3]=v*M+y*b+_*z+w*H,s[7]=v*T+y*R+_*F+w*K,s[11]=v*E+y*D+_*k+w*tt,s[15]=v*S+y*L+_*V+w*ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],o=t[8],s=t[12],r=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],p=t[14],m=t[3],x=t[7],g=t[11],d=t[15];return m*(+s*l*h-o*c*h-s*a*f+i*c*f+o*a*p-i*l*p)+x*(+e*l*p-e*c*f+s*r*f-o*r*p+o*c*u-s*l*u)+g*(+e*c*h-e*a*p-s*r*h+i*r*p+s*a*u-i*c*u)+d*(-o*a*u-e*l*h+e*a*f+o*r*h-i*r*f+i*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=e,o[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],o=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],p=t[11],m=t[12],x=t[13],g=t[14],d=t[15],v=h*g*c-x*f*c+x*l*p-a*g*p-h*l*d+a*f*d,y=m*f*c-u*g*c-m*l*p+r*g*p+u*l*d-r*f*d,_=u*x*c-m*h*c+m*a*p-r*x*p-u*a*d+r*h*d,w=m*h*l-u*x*l-m*a*f+r*x*f+u*a*g-r*h*g,M=e*v+i*y+o*_+s*w;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/M;return t[0]=v*T,t[1]=(x*f*s-h*g*s-x*o*p+i*g*p+h*o*d-i*f*d)*T,t[2]=(a*g*s-x*l*s+x*o*c-i*g*c-a*o*d+i*l*d)*T,t[3]=(h*l*s-a*f*s-h*o*c+i*f*c+a*o*p-i*l*p)*T,t[4]=y*T,t[5]=(u*g*s-m*f*s+m*o*p-e*g*p-u*o*d+e*f*d)*T,t[6]=(m*l*s-r*g*s-m*o*c+e*g*c+r*o*d-e*l*d)*T,t[7]=(r*f*s-u*l*s+u*o*c-e*f*c-r*o*p+e*l*p)*T,t[8]=_*T,t[9]=(m*h*s-u*x*s-m*i*p+e*x*p+u*i*d-e*h*d)*T,t[10]=(r*x*s-m*a*s+m*i*c-e*x*c-r*i*d+e*a*d)*T,t[11]=(u*a*s-r*h*s-u*i*c+e*h*c+r*i*p-e*a*p)*T,t[12]=w*T,t[13]=(u*x*o-m*h*o+m*i*f-e*x*f-u*i*g+e*h*g)*T,t[14]=(m*a*o-r*x*o-m*i*l+e*x*l+r*i*g-e*a*g)*T,t[15]=(r*h*o-u*a*o+u*i*l-e*h*l-r*i*f+e*a*f)*T,this}scale(t){const e=this.elements,i=t.x,o=t.y,s=t.z;return e[0]*=i,e[4]*=o,e[8]*=s,e[1]*=i,e[5]*=o,e[9]*=s,e[2]*=i,e[6]*=o,e[10]*=s,e[3]*=i,e[7]*=o,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,o))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),o=Math.sin(e),s=1-i,r=t.x,a=t.y,l=t.z,c=s*r,u=s*a;return this.set(c*r+i,c*a-o*l,c*l+o*a,0,c*a+o*l,u*a+i,u*l-o*r,0,c*l-o*a,u*l+o*r,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,o,s,r){return this.set(1,i,s,0,t,1,r,0,e,o,1,0,0,0,0,1),this}compose(t,e,i){const o=this.elements,s=e._x,r=e._y,a=e._z,l=e._w,c=s+s,u=r+r,h=a+a,f=s*c,p=s*u,m=s*h,x=r*u,g=r*h,d=a*h,v=l*c,y=l*u,_=l*h,w=i.x,M=i.y,T=i.z;return o[0]=(1-(x+d))*w,o[1]=(p+_)*w,o[2]=(m-y)*w,o[3]=0,o[4]=(p-_)*M,o[5]=(1-(f+d))*M,o[6]=(g+v)*M,o[7]=0,o[8]=(m+y)*T,o[9]=(g-v)*T,o[10]=(1-(f+x))*T,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,e,i){const o=this.elements;let s=_o.set(o[0],o[1],o[2]).length();const r=_o.set(o[4],o[5],o[6]).length(),a=_o.set(o[8],o[9],o[10]).length();this.determinant()<0&&(s=-s),t.x=o[12],t.y=o[13],t.z=o[14],$n.copy(this);const c=1/s,u=1/r,h=1/a;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=u,$n.elements[5]*=u,$n.elements[6]*=u,$n.elements[8]*=h,$n.elements[9]*=h,$n.elements[10]*=h,e.setFromRotationMatrix($n),i.x=s,i.y=r,i.z=a,this}makePerspective(t,e,i,o,s,r,a=yi){const l=this.elements,c=2*s/(e-t),u=2*s/(i-o),h=(e+t)/(e-t),f=(i+o)/(i-o);let p,m;if(a===yi)p=-(r+s)/(r-s),m=-2*r*s/(r-s);else if(a===pr)p=-r/(r-s),m=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,o,s,r,a=yi){const l=this.elements,c=1/(e-t),u=1/(i-o),h=1/(r-s),f=(e+t)*c,p=(i+o)*u;let m,x;if(a===yi)m=(r+s)*h,x=-2*h;else if(a===pr)m=s*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let o=0;o<16;o++)if(e[o]!==i[o])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const _o=new A,$n=new Ae,kh=new A(0,0,0),Gh=new A(1,1,1),Ci=new A,As=new A,Ln=new A,uc=new Ae,hc=new Yn;class Zn{constructor(t=0,e=0,i=0,o=Zn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,o=this._order){return this._x=t,this._y=e,this._z=i,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const o=t.elements,s=o[0],r=o[4],a=o[8],l=o[1],c=o[5],u=o[9],h=o[2],f=o[6],p=o[10];switch(e){case"XYZ":this._y=Math.asin(ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ve(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ve(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ve(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return uc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hc.setFromEuler(this),this.setFromQuaternion(hc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Zn.DEFAULT_ORDER="XYZ";class H0{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Wh=0;const dc=new A,xo=new Yn,mi=new Ae,Rs=new A,ns=new A,Hh=new A,Vh=new Yn,fc=new A(1,0,0),pc=new A(0,1,0),mc=new A(0,0,1),gc={type:"added"},Xh={type:"removed"},yo={type:"childadded",child:null},Yr={type:"childremoved",child:null};class De extends ro{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wh++}),this.uuid=ao(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=De.DEFAULT_UP.clone();const t=new A,e=new Zn,i=new Yn,o=new A(1,1,1);function s(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Ae},normalMatrix:{value:new _e}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=De.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new H0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xo.setFromAxisAngle(t,e),this.quaternion.multiply(xo),this}rotateOnWorldAxis(t,e){return xo.setFromAxisAngle(t,e),this.quaternion.premultiply(xo),this}rotateX(t){return this.rotateOnAxis(fc,t)}rotateY(t){return this.rotateOnAxis(pc,t)}rotateZ(t){return this.rotateOnAxis(mc,t)}translateOnAxis(t,e){return dc.copy(t).applyQuaternion(this.quaternion),this.position.add(dc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fc,t)}translateY(t){return this.translateOnAxis(pc,t)}translateZ(t){return this.translateOnAxis(mc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Rs.copy(t):Rs.set(t,e,i);const o=this.parent;this.updateWorldMatrix(!0,!1),ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(ns,Rs,this.up):mi.lookAt(Rs,ns,this.up),this.quaternion.setFromRotationMatrix(mi),o&&(mi.extractRotation(o.matrixWorld),xo.setFromRotationMatrix(mi),this.quaternion.premultiply(xo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gc),yo.child=t,this.dispatchEvent(yo),yo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xh),Yr.child=t,this.dispatchEvent(Yr),Yr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gc),yo.child=t,this.dispatchEvent(yo),yo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,o=this.children.length;i<o;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,t,Hh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,Vh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,o=e.length;i<o;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,o=e.length;i<o;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,o=e.length;i<o;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));o.material=a}else o.material=s(t.materials,this.material);if(this.children.length>0){o.children=[];for(let a=0;a<this.children.length;a++)o.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];o.animations.push(s(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),u=r(t.images),h=r(t.shapes),f=r(t.skeletons),p=r(t.animations),m=r(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=o,i;function r(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const o=t.children[i];this.add(o.clone())}return this}}De.DEFAULT_UP=new A(0,1,0);De.DEFAULT_MATRIX_AUTO_UPDATE=!0;De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Kn=new A,gi=new A,Zr=new A,vi=new A,Mo=new A,wo=new A,vc=new A,qr=new A,jr=new A,$r=new A,Kr=new Ie,Jr=new Ie,Qr=new Ie;class Vn{constructor(t=new A,e=new A,i=new A){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,o){o.subVectors(i,e),Kn.subVectors(t,e),o.cross(Kn);const s=o.lengthSq();return s>0?o.multiplyScalar(1/Math.sqrt(s)):o.set(0,0,0)}static getBarycoord(t,e,i,o,s){Kn.subVectors(o,e),gi.subVectors(i,e),Zr.subVectors(t,e);const r=Kn.dot(Kn),a=Kn.dot(gi),l=Kn.dot(Zr),c=gi.dot(gi),u=gi.dot(Zr),h=r*c-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,p=(c*l-a*u)*f,m=(r*u-a*l)*f;return s.set(1-p-m,m,p)}static containsPoint(t,e,i,o){return this.getBarycoord(t,e,i,o,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(t,e,i,o,s,r,a,l){return this.getBarycoord(t,e,i,o,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,vi.x),l.addScaledVector(r,vi.y),l.addScaledVector(a,vi.z),l)}static getInterpolatedAttribute(t,e,i,o,s,r){return Kr.setScalar(0),Jr.setScalar(0),Qr.setScalar(0),Kr.fromBufferAttribute(t,e),Jr.fromBufferAttribute(t,i),Qr.fromBufferAttribute(t,o),r.setScalar(0),r.addScaledVector(Kr,s.x),r.addScaledVector(Jr,s.y),r.addScaledVector(Qr,s.z),r}static isFrontFacing(t,e,i,o){return Kn.subVectors(i,e),gi.subVectors(t,e),Kn.cross(gi).dot(o)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,o){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,e,i,o){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Kn.cross(gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Vn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Vn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,o,s){return Vn.getInterpolation(t,this.a,this.b,this.c,e,i,o,s)}containsPoint(t){return Vn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Vn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,o=this.b,s=this.c;let r,a;Mo.subVectors(o,i),wo.subVectors(s,i),qr.subVectors(t,i);const l=Mo.dot(qr),c=wo.dot(qr);if(l<=0&&c<=0)return e.copy(i);jr.subVectors(t,o);const u=Mo.dot(jr),h=wo.dot(jr);if(u>=0&&h<=u)return e.copy(o);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return r=l/(l-u),e.copy(i).addScaledVector(Mo,r);$r.subVectors(t,s);const p=Mo.dot($r),m=wo.dot($r);if(m>=0&&p<=m)return e.copy(s);const x=p*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(wo,a);const g=u*m-p*h;if(g<=0&&h-u>=0&&p-m>=0)return vc.subVectors(s,o),a=(h-u)/(h-u+(p-m)),e.copy(o).addScaledVector(vc,a);const d=1/(g+x+f);return r=x*d,a=f*d,e.copy(i).addScaledVector(Mo,r).addScaledVector(wo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const V0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},Ps={h:0,s:0,l:0};function ta(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class xt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.toWorkingColorSpace(this,e),this}setRGB(t,e,i,o=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ce.toWorkingColorSpace(this,o),this}setHSL(t,e,i,o=Ce.workingColorSpace){if(t=Nl(t,1),e=ve(e,0,1),i=ve(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,r=2*i-s;this.r=ta(r,s,t+1/3),this.g=ta(r,s,t),this.b=ta(r,s,t-1/3)}return Ce.toWorkingColorSpace(this,o),this}setStyle(t,e=en){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=o[1],a=o[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=o[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){const i=V0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mi(t.r),this.g=Mi(t.g),this.b=Mi(t.b),this}copyLinearToSRGB(t){return this.r=Bo(t.r),this.g=Bo(t.g),this.b=Bo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return Ce.fromWorkingColorSpace(mn.copy(this),t),Math.round(ve(mn.r*255,0,255))*65536+Math.round(ve(mn.g*255,0,255))*256+Math.round(ve(mn.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.fromWorkingColorSpace(mn.copy(this),e);const i=mn.r,o=mn.g,s=mn.b,r=Math.max(i,o,s),a=Math.min(i,o,s);let l,c;const u=(a+r)/2;if(a===r)l=0,c=0;else{const h=r-a;switch(c=u<=.5?h/(r+a):h/(2-r-a),r){case i:l=(o-s)/h+(o<s?6:0);break;case o:l=(s-i)/h+2;break;case s:l=(i-o)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Ce.workingColorSpace){return Ce.fromWorkingColorSpace(mn.copy(this),e),t.r=mn.r,t.g=mn.g,t.b=mn.b,t}getStyle(t=en){Ce.fromWorkingColorSpace(mn.copy(this),t);const e=mn.r,i=mn.g,o=mn.b;return t!==en?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(o*255)})`}offsetHSL(t,e,i){return this.getHSL(Ii),this.setHSL(Ii.h+t,Ii.s+e,Ii.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ii),t.getHSL(Ps);const i=hs(Ii.h,Ps.h,e),o=hs(Ii.s,Ps.s,e),s=hs(Ii.l,Ps.l,e);return this.setHSL(i,o,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,o=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*o,this.g=s[1]*e+s[4]*i+s[7]*o,this.b=s[2]*e+s[5]*i+s[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const mn=new xt;xt.NAMES=V0;let Yh=0;class Gi extends ro{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yh++}),this.uuid=ao(),this.name="",this.type="Material",this.blending=zo,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Da,this.blendDst=La,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=Wo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fo,this.stencilZFail=fo,this.stencilZPass=fo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const o=this[e];if(o===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(i):o&&o.isVector3&&i&&i.isVector3?o.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==zo&&(i.blending=this.blending),this.side!==ti&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Da&&(i.blendSrc=this.blendSrc),this.blendDst!==La&&(i.blendDst=this.blendDst),this.blendEquation!==Qi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Wo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fo&&(i.stencilFail=this.stencilFail),this.stencilZFail!==fo&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==fo&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function o(s){const r=[];for(const a in s){const l=s[a];delete l.metadata,r.push(l)}return r}if(e){const s=o(t.textures),r=o(t.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const o=e.length;i=new Array(o);for(let s=0;s!==o;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Xn extends Gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=R0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Je=new A,Cs=new _t;let Zh=0;class Ze{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ic,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let o=0,s=this.itemSize;o<s;o++)this.array[t+o]=e.array[i+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Cs.fromBufferAttribute(this,e),Cs.applyMatrix3(t),this.setXY(e,Cs.x,Cs.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Po(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=yn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Po(e,this.array)),e}setX(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Po(e,this.array)),e}setY(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Po(e,this.array)),e}setZ(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Po(e,this.array)),e}setW(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),i=yn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,o){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),i=yn(i,this.array),o=yn(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=o,this}setXYZW(t,e,i,o,s){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),i=yn(i,this.array),o=yn(o,this.array),s=yn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=o,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ic&&(t.usage=this.usage),t}}class X0 extends Ze{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Y0 extends Ze{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class qt extends Ze{constructor(t,e,i){super(new Float32Array(t),e,i)}}let qh=0;const Bn=new Ae,ea=new De,So=new A,Un=new lo,is=new lo,sn=new A;class we extends ro{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qh++}),this.uuid=ao(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(G0(t)?Y0:X0)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new _e().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Bn.makeRotationFromQuaternion(t),this.applyMatrix4(Bn),this}rotateX(t){return Bn.makeRotationX(t),this.applyMatrix4(Bn),this}rotateY(t){return Bn.makeRotationY(t),this.applyMatrix4(Bn),this}rotateZ(t){return Bn.makeRotationZ(t),this.applyMatrix4(Bn),this}translate(t,e,i){return Bn.makeTranslation(t,e,i),this.applyMatrix4(Bn),this}scale(t,e,i){return Bn.makeScale(t,e,i),this.applyMatrix4(Bn),this}lookAt(t){return ea.lookAt(t),ea.updateMatrix(),this.applyMatrix4(ea.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(So).negate(),this.translate(So.x,So.y,So.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let o=0,s=t.length;o<s;o++){const r=t[o];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new qt(i,3))}else{const i=Math.min(t.length,e.count);for(let o=0;o<i;o++){const s=t[o];e.setXYZ(o,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new lo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,o=e.length;i<o;i++){const s=e[i];Un.setFromBufferAttribute(s),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new co);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){const i=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const a=e[s];is.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(Un.min,is.min),Un.expandByPoint(sn),sn.addVectors(Un.max,is.max),Un.expandByPoint(sn)):(Un.expandByPoint(is.min),Un.expandByPoint(is.max))}Un.getCenter(i);let o=0;for(let s=0,r=t.count;s<r;s++)sn.fromBufferAttribute(t,s),o=Math.max(o,i.distanceToSquared(sn));if(e)for(let s=0,r=e.length;s<r;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)sn.fromBufferAttribute(a,c),l&&(So.fromBufferAttribute(t,c),sn.add(So)),o=Math.max(o,i.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,o=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ze(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<i.count;E++)a[E]=new A,l[E]=new A;const c=new A,u=new A,h=new A,f=new _t,p=new _t,m=new _t,x=new A,g=new A;function d(E,S,b){c.fromBufferAttribute(i,E),u.fromBufferAttribute(i,S),h.fromBufferAttribute(i,b),f.fromBufferAttribute(s,E),p.fromBufferAttribute(s,S),m.fromBufferAttribute(s,b),u.sub(c),h.sub(c),p.sub(f),m.sub(f);const R=1/(p.x*m.y-m.x*p.y);isFinite(R)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(h,-p.y).multiplyScalar(R),g.copy(h).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(R),a[E].add(x),a[S].add(x),a[b].add(x),l[E].add(g),l[S].add(g),l[b].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let E=0,S=v.length;E<S;++E){const b=v[E],R=b.start,D=b.count;for(let L=R,z=R+D;L<z;L+=3)d(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const y=new A,_=new A,w=new A,M=new A;function T(E){w.fromBufferAttribute(o,E),M.copy(w);const S=a[E];y.copy(S),y.sub(w.multiplyScalar(w.dot(S))).normalize(),_.crossVectors(M,S);const R=_.dot(l[E])<0?-1:1;r.setXYZW(E,y.x,y.y,y.z,R)}for(let E=0,S=v.length;E<S;++E){const b=v[E],R=b.start,D=b.count;for(let L=R,z=R+D;L<z;L+=3)T(t.getX(L+0)),T(t.getX(L+1)),T(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ze(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const o=new A,s=new A,r=new A,a=new A,l=new A,c=new A,u=new A,h=new A;if(t)for(let f=0,p=t.count;f<p;f+=3){const m=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);o.fromBufferAttribute(e,m),s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),u.subVectors(r,s),h.subVectors(o,s),u.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)o.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),u.subVectors(r,s),h.subVectors(o,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u);let p=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*u;for(let d=0;d<u;d++)f[m++]=c[p++]}return new Ze(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new we,i=this.index.array,o=this.attributes;for(const a in o){const l=o[a],c=t(l,i);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){const f=c[u],p=t(f,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const o={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const p=c[h];u.push(p.toJSON(t.data))}u.length>0&&(o[l]=u,s=!0)}s&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const o=t.attributes;for(const c in o){const u=o[c];this.setAttribute(c,u.clone(e))}const s=t.morphAttributes;for(const c in s){const u=[],h=s[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,u=r.length;c<u;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const _c=new Ae,Xi=new Er,Is=new co,xc=new A,Ds=new A,Ls=new A,Us=new A,na=new A,Ns=new A,yc=new A,zs=new A;class B extends De{constructor(t=new we,e=new Xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const o=e[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const i=this.geometry,o=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(o,t);const a=this.morphTargetInfluences;if(s&&a){Ns.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],h=s[l];u!==0&&(na.fromBufferAttribute(h,t),r?Ns.addScaledVector(na,u):Ns.addScaledVector(na.sub(e),u))}e.add(Ns)}return e}raycast(t,e){const i=this.geometry,o=this.material,s=this.matrixWorld;o!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Is.copy(i.boundingSphere),Is.applyMatrix4(s),Xi.copy(t.ray).recast(t.near),!(Is.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(Is,xc)===null||Xi.origin.distanceToSquared(xc)>(t.far-t.near)**2))&&(_c.copy(s).invert(),Xi.copy(t.ray).applyMatrix4(_c),!(i.boundingBox!==null&&Xi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Xi)))}_computeIntersections(t,e,i){let o;const s=this.geometry,r=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,x=f.length;m<x;m++){const g=f[m],d=r[g.materialIndex],v=Math.max(g.start,p.start),y=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let _=v,w=y;_<w;_+=3){const M=a.getX(_),T=a.getX(_+1),E=a.getX(_+2);o=Os(this,d,t,i,c,u,h,M,T,E),o&&(o.faceIndex=Math.floor(_/3),o.face.materialIndex=g.materialIndex,e.push(o))}}else{const m=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let g=m,d=x;g<d;g+=3){const v=a.getX(g),y=a.getX(g+1),_=a.getX(g+2);o=Os(this,r,t,i,c,u,h,v,y,_),o&&(o.faceIndex=Math.floor(g/3),e.push(o))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,x=f.length;m<x;m++){const g=f[m],d=r[g.materialIndex],v=Math.max(g.start,p.start),y=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let _=v,w=y;_<w;_+=3){const M=_,T=_+1,E=_+2;o=Os(this,d,t,i,c,u,h,M,T,E),o&&(o.faceIndex=Math.floor(_/3),o.face.materialIndex=g.materialIndex,e.push(o))}}else{const m=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=m,d=x;g<d;g+=3){const v=g,y=g+1,_=g+2;o=Os(this,r,t,i,c,u,h,v,y,_),o&&(o.faceIndex=Math.floor(g/3),e.push(o))}}}}function jh(n,t,e,i,o,s,r,a){let l;if(t.side===gn?l=i.intersectTriangle(r,s,o,!0,a):l=i.intersectTriangle(o,s,r,t.side===ti,a),l===null)return null;zs.copy(a),zs.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(zs);return c<e.near||c>e.far?null:{distance:c,point:zs.clone(),object:n}}function Os(n,t,e,i,o,s,r,a,l,c){n.getVertexPosition(a,Ds),n.getVertexPosition(l,Ls),n.getVertexPosition(c,Us);const u=jh(n,t,e,i,Ds,Ls,Us,yc);if(u){const h=new A;Vn.getBarycoord(yc,Ds,Ls,Us,h),o&&(u.uv=Vn.getInterpolatedAttribute(o,a,l,c,h,new _t)),s&&(u.uv1=Vn.getInterpolatedAttribute(s,a,l,c,h,new _t)),r&&(u.normal=Vn.getInterpolatedAttribute(r,a,l,c,h,new A),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new A,materialIndex:0};Vn.getNormal(Ds,Ls,Us,f.normal),u.face=f,u.barycoord=h}return u}class G extends we{constructor(t=1,e=1,i=1,o=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:o,heightSegments:s,depthSegments:r};const a=this;o=Math.floor(o),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],u=[],h=[];let f=0,p=0;m("z","y","x",-1,-1,i,e,t,r,s,0),m("z","y","x",1,-1,i,e,-t,r,s,1),m("x","z","y",1,1,t,i,e,o,r,2),m("x","z","y",1,-1,t,i,-e,o,r,3),m("x","y","z",1,-1,t,e,i,o,s,4),m("x","y","z",-1,-1,t,e,-i,o,s,5),this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(u,3)),this.setAttribute("uv",new qt(h,2));function m(x,g,d,v,y,_,w,M,T,E,S){const b=_/T,R=w/E,D=_/2,L=w/2,z=M/2,F=T+1,k=E+1;let V=0,H=0;const K=new A;for(let tt=0;tt<k;tt++){const ct=tt*R-L;for(let yt=0;yt<F;yt++){const Bt=yt*b-D;K[x]=Bt*v,K[g]=ct*y,K[d]=z,c.push(K.x,K.y,K.z),K[x]=0,K[g]=0,K[d]=M>0?1:-1,u.push(K.x,K.y,K.z),h.push(yt/T),h.push(1-tt/E),V+=1}}for(let tt=0;tt<E;tt++)for(let ct=0;ct<T;ct++){const yt=f+ct+F*tt,Bt=f+ct+F*(tt+1),j=f+(ct+1)+F*(tt+1),lt=f+(ct+1)+F*tt;l.push(yt,Bt,lt),l.push(Bt,j,lt),H+=6}a.addGroup(p,H,S),p+=H,f+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new G(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function qo(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const o=n[e][i];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=o.clone():Array.isArray(o)?t[e][i]=o.slice():t[e][i]=o}}return t}function Mn(n){const t={};for(let e=0;e<n.length;e++){const i=qo(n[e]);for(const o in i)t[o]=i[o]}return t}function $h(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Z0(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}const Kh={clone:qo,merge:Mn};var Jh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ge extends Gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jh,this.fragmentShader=Qh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qo(t.uniforms),this.uniformsGroups=$h(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const o in this.uniforms){const r=this.uniforms[o].value;r&&r.isTexture?e.uniforms[o]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[o]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[o]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[o]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[o]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[o]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[o]={type:"m4",value:r.toArray()}:e.uniforms[o]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const o in this.extensions)this.extensions[o]===!0&&(i[o]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class q0 extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=yi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Di=new A,Mc=new _t,wc=new _t;class An extends q0{constructor(t=50,e=1,i=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=o,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=gs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Fo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return gs*2*Math.atan(Math.tan(Fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Di.x,Di.y).multiplyScalar(-t/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Di.x,Di.y).multiplyScalar(-t/Di.z)}getViewSize(t,e){return this.getViewBounds(t,Mc,wc),e.subVectors(wc,Mc)}setViewOffset(t,e,i,o,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Fo*.5*this.fov)/this.zoom,i=2*e,o=this.aspect*i,s=-.5*o;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*o/l,e-=r.offsetY*i/c,o*=r.width/l,i*=r.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+o,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const bo=-90,To=1;class td extends De{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new An(bo,To,t,e);o.layers=this.layers,this.add(o);const s=new An(bo,To,t,e);s.layers=this.layers,this.add(s);const r=new An(bo,To,t,e);r.layers=this.layers,this.add(r);const a=new An(bo,To,t,e);a.layers=this.layers,this.add(a);const l=new An(bo,To,t,e);l.layers=this.layers,this.add(l);const c=new An(bo,To,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,o,s,r,a,l]=e;for(const c of e)this.remove(c);if(t===yi)i.up.set(0,1,0),i.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===pr)i.up.set(0,-1,0),i.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,o),t.render(e,s),t.setRenderTarget(i,1,o),t.render(e,r),t.setRenderTarget(i,2,o),t.render(e,a),t.setRenderTarget(i,3,o),t.render(e,l),t.setRenderTarget(i,4,o),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,o),t.render(e,u),t.setRenderTarget(h,f,p),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class j0 extends vn{constructor(t,e,i,o,s,r,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:Ho,super(t,e,i,o,s,r,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ed extends bi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},o=[i,i,i,i,i,i];this.texture=new j0(o,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Rn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new G(5,5,5),s=new Ge({name:"CubemapFromEquirect",uniforms:qo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:gn,blending:Ni});s.uniforms.tEquirect.value=e;const r=new B(o,s),a=e.minFilter;return e.minFilter===no&&(e.minFilter=Rn),new td(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,i,o){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,o);t.setRenderTarget(s)}}class at extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}}const nd={type:"move"};class ia{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new at,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new at,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new at,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let o=null,s=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,i),d=this._getHandJoint(c,x);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,m=.005;c.inputState.pinching&&f>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(o=e.getPose(t.targetRaySpace,i),o===null&&s!==null&&(o=s),o!==null&&(a.matrix.fromArray(o.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,o.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(o.linearVelocity)):a.hasLinearVelocity=!1,o.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(o.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(nd)))}return a!==null&&(a.visible=o!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new at;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class id extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class $0 extends vn{constructor(t=null,e=1,i=1,o,s,r,a,l,c=wn,u=wn,h,f){super(null,r,a,l,c,u,o,s,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gr extends Ze{constructor(t,e,i,o=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Eo=new Ae,Sc=new Ae,Fs=[],bc=new lo,od=new Ae,os=new B,ss=new co;class ui extends B{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new gr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<i;o++)this.setMatrixAt(o,od)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new lo),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Eo),bc.copy(t.boundingBox).applyMatrix4(Eo),this.boundingBox.union(bc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new co),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Eo),ss.copy(t.boundingSphere).applyMatrix4(Eo),this.boundingSphere.union(ss)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,o=this.morphTexture.source.data.data,s=i.length+1,r=t*s+1;for(let a=0;a<i.length;a++)i[a]=o[r+a]}raycast(t,e){const i=this.matrixWorld,o=this.count;if(os.geometry=this.geometry,os.material=this.material,os.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ss.copy(this.boundingSphere),ss.applyMatrix4(i),t.ray.intersectsSphere(ss)!==!1))for(let s=0;s<o;s++){this.getMatrixAt(s,Eo),Sc.multiplyMatrices(i,Eo),os.matrixWorld=Sc,os.raycast(t,Fs);for(let r=0,a=Fs.length;r<a;r++){const l=Fs[r];l.instanceId=s,l.object=this,e.push(l)}Fs.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new gr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,o=i.length+1;this.morphTexture===null&&(this.morphTexture=new $0(new Float32Array(o*this.count),o,this.count,Cl,ri));const s=this.morphTexture.source.data.data;let r=0;for(let c=0;c<i.length;c++)r+=i[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=o*t;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const oa=new A,sd=new A,rd=new _e;class oi{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,o){return this.normal.set(t,e,i),this.constant=o,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const o=oa.subVectors(i,e).cross(sd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(oa),o=this.normal.dot(i);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/o;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||rd.getNormalMatrix(t),o=this.coplanarPoint(oa).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-o.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Yi=new co,Bs=new A;class Ol{constructor(t=new oi,e=new oi,i=new oi,o=new oi,s=new oi,r=new oi){this.planes=[t,e,i,o,s,r]}set(t,e,i,o,s,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(o),a[4].copy(s),a[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=yi){const i=this.planes,o=t.elements,s=o[0],r=o[1],a=o[2],l=o[3],c=o[4],u=o[5],h=o[6],f=o[7],p=o[8],m=o[9],x=o[10],g=o[11],d=o[12],v=o[13],y=o[14],_=o[15];if(i[0].setComponents(l-s,f-c,g-p,_-d).normalize(),i[1].setComponents(l+s,f+c,g+p,_+d).normalize(),i[2].setComponents(l+r,f+u,g+m,_+v).normalize(),i[3].setComponents(l-r,f-u,g-m,_-v).normalize(),i[4].setComponents(l-a,f-h,g-x,_-y).normalize(),e===yi)i[5].setComponents(l+a,f+h,g+x,_+y).normalize();else if(e===pr)i[5].setComponents(a,h,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(t){return Yi.center.set(0,0,0),Yi.radius=.7071067811865476,Yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(t){const e=this.planes,i=t.center,o=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<o)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const o=e[i];if(Bs.x=o.normal.x>0?t.max.x:t.min.x,Bs.y=o.normal.y>0?t.max.y:t.min.y,Bs.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(Bs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ar extends Gi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const vr=new A,_r=new A,Tc=new Ae,rs=new Er,ks=new co,sa=new A,Ec=new A;class xr extends De{constructor(t=new we,e=new Ar){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let o=1,s=e.count;o<s;o++)vr.fromBufferAttribute(e,o-1),_r.fromBufferAttribute(e,o),i[o]=i[o-1],i[o]+=vr.distanceTo(_r);t.setAttribute("lineDistance",new qt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,o=this.matrixWorld,s=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ks.copy(i.boundingSphere),ks.applyMatrix4(o),ks.radius+=s,t.ray.intersectsSphere(ks)===!1)return;Tc.copy(o).invert(),rs.copy(t.ray).applyMatrix4(Tc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const p=Math.max(0,r.start),m=Math.min(u.count,r.start+r.count);for(let x=p,g=m-1;x<g;x+=c){const d=u.getX(x),v=u.getX(x+1),y=Gs(this,t,rs,l,d,v,x);y&&e.push(y)}if(this.isLineLoop){const x=u.getX(m-1),g=u.getX(p),d=Gs(this,t,rs,l,x,g,m-1);d&&e.push(d)}}else{const p=Math.max(0,r.start),m=Math.min(f.count,r.start+r.count);for(let x=p,g=m-1;x<g;x+=c){const d=Gs(this,t,rs,l,x,x+1,x);d&&e.push(d)}if(this.isLineLoop){const x=Gs(this,t,rs,l,m-1,p,m-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const o=e[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Gs(n,t,e,i,o,s,r){const a=n.geometry.attributes.position;if(vr.fromBufferAttribute(a,o),_r.fromBufferAttribute(a,s),e.distanceSqToSegment(vr,_r,sa,Ec)>i)return;sa.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(sa);if(!(c<t.near||c>t.far))return{distance:c,point:Ec.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const Ac=new A,Rc=new A;class ad extends xr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let o=0,s=e.count;o<s;o+=2)Ac.fromBufferAttribute(e,o),Rc.fromBufferAttribute(e,o+1),i[o]=o===0?0:i[o-1],i[o+1]=i[o]+Ac.distanceTo(Rc);t.setAttribute("lineDistance",new qt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ld extends Gi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Pc=new Ae,gl=new Er,Ws=new co,Hs=new A;class cd extends De{constructor(t=new we,e=new ld){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,o=this.matrixWorld,s=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ws.copy(i.boundingSphere),Ws.applyMatrix4(o),Ws.radius+=s,t.ray.intersectsSphere(Ws)===!1)return;Pc.copy(o).invert(),gl.copy(t.ray).applyMatrix4(Pc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){const f=Math.max(0,r.start),p=Math.min(c.count,r.start+r.count);for(let m=f,x=p;m<x;m++){const g=c.getX(m);Hs.fromBufferAttribute(h,g),Cc(Hs,g,l,o,t,e,this)}}else{const f=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let m=f,x=p;m<x;m++)Hs.fromBufferAttribute(h,m),Cc(Hs,m,l,o,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const o=e[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Cc(n,t,e,i,o,s,r){const a=gl.distanceSqToPoint(n);if(a<e){const l=new A;gl.closestPointToPoint(n,l),l.applyMatrix4(i);const c=o.ray.origin.distanceTo(l);if(c<o.near||c>o.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Rr extends vn{constructor(t,e,i,o,s,r,a,l,c){super(t,e,i,o,s,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class K0 extends vn{constructor(t,e,i,o,s,r,a,l,c,u=Oo){if(u!==Oo&&u!==Yo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Oo&&(i=oo),i===void 0&&u===Yo&&(i=Xo),super(null,o,s,r,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:wn,this.minFilter=l!==void 0?l:wn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new zl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class hi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,o=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),s+=i.distanceTo(o),e.push(s),o=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let o=0;const s=i.length;let r;e?r=e:r=t*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(o=Math.floor(a+(l-a)/2),c=i[o]-r,c<0)a=o+1;else if(c>0)l=o-1;else{l=o;break}if(o=l,i[o]===r)return o/(s-1);const u=i[o],f=i[o+1]-u,p=(r-u)/f;return(o+p)/(s-1)}getTangent(t,e){let o=t-1e-4,s=t+1e-4;o<0&&(o=0),s>1&&(s=1);const r=this.getPoint(o),a=this.getPoint(s),l=e||(r.isVector2?new _t:new A);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new A,o=[],s=[],r=[],a=new A,l=new Ae;for(let p=0;p<=t;p++){const m=p/t;o[p]=this.getTangentAt(m,new A)}s[0]=new A,r[0]=new A;let c=Number.MAX_VALUE;const u=Math.abs(o[0].x),h=Math.abs(o[0].y),f=Math.abs(o[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(o[0],i).normalize(),s[0].crossVectors(o[0],a),r[0].crossVectors(o[0],s[0]);for(let p=1;p<=t;p++){if(s[p]=s[p-1].clone(),r[p]=r[p-1].clone(),a.crossVectors(o[p-1],o[p]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(ve(o[p-1].dot(o[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,m))}r[p].crossVectors(o[p],s[p])}if(e===!0){let p=Math.acos(ve(s[0].dot(s[t]),-1,1));p/=t,o[0].dot(a.crossVectors(s[0],s[t]))>0&&(p=-p);for(let m=1;m<=t;m++)s[m].applyMatrix4(l.makeRotationAxis(o[m],p*m)),r[m].crossVectors(o[m],s[m])}return{tangents:o,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Fl extends hi{constructor(t=0,e=0,i=1,o=1,s=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=o,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new _t){const i=e,o=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=o;for(;s>o;)s-=o;s<Number.EPSILON&&(r?s=0:s=o),this.aClockwise===!0&&!r&&(s===o?s=-o:s=s-o);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*h+this.aX,c=f*h+p*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class ud extends Fl{constructor(t,e,i,o,s,r){super(t,e,i,i,o,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Bl(){let n=0,t=0,e=0,i=0;function o(s,r,a,l){n=s,t=a,e=-3*s+3*r-2*a-l,i=2*s-2*r+a+l}return{initCatmullRom:function(s,r,a,l,c){o(r,a,c*(a-s),c*(l-r))},initNonuniformCatmullRom:function(s,r,a,l,c,u,h){let f=(r-s)/c-(a-s)/(c+u)+(a-r)/u,p=(a-r)/u-(l-r)/(u+h)+(l-a)/h;f*=u,p*=u,o(r,a,f,p)},calc:function(s){const r=s*s,a=r*s;return n+t*s+e*r+i*a}}}const Vs=new A,ra=new Bl,aa=new Bl,la=new Bl;class He extends hi{constructor(t=[],e=!1,i="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=o}getPoint(t,e=new A){const i=e,o=this.points,s=o.length,r=(s-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=o[(a-1)%s]:(Vs.subVectors(o[0],o[1]).add(o[0]),c=Vs);const h=o[a%s],f=o[(a+1)%s];if(this.closed||a+2<s?u=o[(a+2)%s]:(Vs.subVectors(o[s-1],o[s-2]).add(o[s-1]),u=Vs),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(h),p),x=Math.pow(h.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(u),p);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),ra.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,m,x,g),aa.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,m,x,g),la.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,m,x,g)}else this.curveType==="catmullrom"&&(ra.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),aa.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),la.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(ra.calc(l),aa.calc(l),la.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const o=t.points[e];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const o=this.points[e];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const o=t.points[e];this.points.push(new A().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ic(n,t,e,i,o){const s=(i-t)*.5,r=(o-e)*.5,a=n*n,l=n*a;return(2*e-2*i+s+r)*l+(-3*e+3*i-2*s-r)*a+s*n+e}function hd(n,t){const e=1-n;return e*e*t}function dd(n,t){return 2*(1-n)*n*t}function fd(n,t){return n*n*t}function ds(n,t,e,i){return hd(n,t)+dd(n,e)+fd(n,i)}function pd(n,t){const e=1-n;return e*e*e*t}function md(n,t){const e=1-n;return 3*e*e*n*t}function gd(n,t){return 3*(1-n)*n*n*t}function vd(n,t){return n*n*n*t}function fs(n,t,e,i,o){return pd(n,t)+md(n,e)+gd(n,i)+vd(n,o)}class J0 extends hi{constructor(t=new _t,e=new _t,i=new _t,o=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=o}getPoint(t,e=new _t){const i=e,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return i.set(fs(t,o.x,s.x,r.x,a.x),fs(t,o.y,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class _d extends hi{constructor(t=new A,e=new A,i=new A,o=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=o}getPoint(t,e=new A){const i=e,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return i.set(fs(t,o.x,s.x,r.x,a.x),fs(t,o.y,s.y,r.y,a.y),fs(t,o.z,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Q0 extends hi{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ko extends hi{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class tu extends hi{constructor(t=new _t,e=new _t,i=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new _t){const i=e,o=this.v0,s=this.v1,r=this.v2;return i.set(ds(t,o.x,s.x,r.x),ds(t,o.y,s.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class eu extends hi{constructor(t=new A,e=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new A){const i=e,o=this.v0,s=this.v1,r=this.v2;return i.set(ds(t,o.x,s.x,r.x),ds(t,o.y,s.y,r.y),ds(t,o.z,s.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nu extends hi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){const i=e,o=this.points,s=(o.length-1)*t,r=Math.floor(s),a=s-r,l=o[r===0?r:r-1],c=o[r],u=o[r>o.length-2?o.length-1:r+1],h=o[r>o.length-3?o.length-1:r+2];return i.set(Ic(a,l.x,c.x,u.x,h.x),Ic(a,l.y,c.y,u.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const o=t.points[e];this.points.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const o=this.points[e];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const o=t.points[e];this.points.push(new _t().fromArray(o))}return this}}var yr=Object.freeze({__proto__:null,ArcCurve:ud,CatmullRomCurve3:He,CubicBezierCurve:J0,CubicBezierCurve3:_d,EllipseCurve:Fl,LineCurve:Q0,LineCurve3:ko,QuadraticBezierCurve:tu,QuadraticBezierCurve3:eu,SplineCurve:nu});class xd extends hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yr[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),o=this.getCurveLengths();let s=0;for(;s<o.length;){if(o[s]>=i){const r=o[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,o=this.curves.length;i<o;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let o=0,s=this.curves;o<s.length;o++){const r=s[o],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const o=t.curves[e];this.curves.push(o.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const o=this.curves[e];t.curves.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const o=t.curves[e];this.curves.push(new yr[o.type]().fromJSON(o))}return this}}class vl extends xd{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Q0(this.currentPoint.clone(),new _t(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,o){const s=new tu(this.currentPoint.clone(),new _t(t,e),new _t(i,o));return this.curves.push(s),this.currentPoint.set(i,o),this}bezierCurveTo(t,e,i,o,s,r){const a=new J0(this.currentPoint.clone(),new _t(t,e),new _t(i,o),new _t(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new nu(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,o,s,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,o,s,r),this}absarc(t,e,i,o,s,r){return this.absellipse(t,e,i,i,o,s,r),this}ellipse(t,e,i,o,s,r,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,o,s,r,a,l),this}absellipse(t,e,i,o,s,r,a,l){const c=new Fl(t,e,i,o,s,r,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Pr extends we{constructor(t=[new _t(0,-.5),new _t(.5,0),new _t(0,.5)],e=12,i=0,o=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:o},e=Math.floor(e),o=ve(o,0,Math.PI*2);const s=[],r=[],a=[],l=[],c=[],u=1/e,h=new A,f=new _t,p=new A,m=new A,x=new A;let g=0,d=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,d=t[v+1].y-t[v].y,p.x=d*1,p.y=-g,p.z=d*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[v+1].x-t[v].x,d=t[v+1].y-t[v].y,p.x=d*1,p.y=-g,p.z=d*0,m.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(m)}for(let v=0;v<=e;v++){const y=i+v*u*o,_=Math.sin(y),w=Math.cos(y);for(let M=0;M<=t.length-1;M++){h.x=t[M].x*_,h.y=t[M].y,h.z=t[M].x*w,r.push(h.x,h.y,h.z),f.x=v/e,f.y=M/(t.length-1),a.push(f.x,f.y);const T=l[3*M+0]*_,E=l[3*M+1],S=l[3*M+0]*w;c.push(T,E,S)}}for(let v=0;v<e;v++)for(let y=0;y<t.length-1;y++){const _=y+v*t.length,w=_,M=_+t.length,T=_+t.length+1,E=_+1;s.push(w,M,E),s.push(T,E,M)}this.setIndex(s),this.setAttribute("position",new qt(r,3)),this.setAttribute("uv",new qt(a,2)),this.setAttribute("normal",new qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pr(t.points,t.segments,t.phiStart,t.phiLength)}}class zn extends we{constructor(t=1,e=32,i=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:o},e=Math.max(3,e);const s=[],r=[],a=[],l=[],c=new A,u=new _t;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){const p=i+h/e*o;c.x=t*Math.cos(p),c.y=t*Math.sin(p),r.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(r[f]/t+1)/2,u.y=(r[f+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(a,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Q extends we{constructor(t=1,e=1,i=1,o=32,s=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:o,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l};const c=this;o=Math.floor(o),s=Math.floor(s);const u=[],h=[],f=[],p=[];let m=0;const x=[],g=i/2;let d=0;v(),r===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new qt(h,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(p,2));function v(){const _=new A,w=new A;let M=0;const T=(e-t)/i;for(let E=0;E<=s;E++){const S=[],b=E/s,R=b*(e-t)+t;for(let D=0;D<=o;D++){const L=D/o,z=L*l+a,F=Math.sin(z),k=Math.cos(z);w.x=R*F,w.y=-b*i+g,w.z=R*k,h.push(w.x,w.y,w.z),_.set(F,T,k).normalize(),f.push(_.x,_.y,_.z),p.push(L,1-b),S.push(m++)}x.push(S)}for(let E=0;E<o;E++)for(let S=0;S<s;S++){const b=x[S][E],R=x[S+1][E],D=x[S+1][E+1],L=x[S][E+1];(t>0||S!==0)&&(u.push(b,R,L),M+=3),(e>0||S!==s-1)&&(u.push(R,D,L),M+=3)}c.addGroup(d,M,0),d+=M}function y(_){const w=m,M=new _t,T=new A;let E=0;const S=_===!0?t:e,b=_===!0?1:-1;for(let D=1;D<=o;D++)h.push(0,g*b,0),f.push(0,b,0),p.push(.5,.5),m++;const R=m;for(let D=0;D<=o;D++){const z=D/o*l+a,F=Math.cos(z),k=Math.sin(z);T.x=S*k,T.y=g*b,T.z=S*F,h.push(T.x,T.y,T.z),f.push(0,b,0),M.x=F*.5+.5,M.y=k*.5*b+.5,p.push(M.x,M.y),m++}for(let D=0;D<o;D++){const L=w+D,z=R+D;_===!0?u.push(z,z+1,L):u.push(z+1,z,L),E+=3}c.addGroup(d,E,_===!0?1:2),d+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Q(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class li extends Q{constructor(t=1,e=1,i=32,o=1,s=!1,r=0,a=Math.PI*2){super(0,t,e,i,o,s,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:o,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(t){return new li(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Cr extends we{constructor(t=[],e=[],i=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:o};const s=[],r=[];a(o),c(i),u(),this.setAttribute("position",new qt(s,3)),this.setAttribute("normal",new qt(s.slice(),3)),this.setAttribute("uv",new qt(r,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const y=new A,_=new A,w=new A;for(let M=0;M<e.length;M+=3)p(e[M+0],y),p(e[M+1],_),p(e[M+2],w),l(y,_,w,v)}function l(v,y,_,w){const M=w+1,T=[];for(let E=0;E<=M;E++){T[E]=[];const S=v.clone().lerp(_,E/M),b=y.clone().lerp(_,E/M),R=M-E;for(let D=0;D<=R;D++)D===0&&E===M?T[E][D]=S:T[E][D]=S.clone().lerp(b,D/R)}for(let E=0;E<M;E++)for(let S=0;S<2*(M-E)-1;S++){const b=Math.floor(S/2);S%2===0?(f(T[E][b+1]),f(T[E+1][b]),f(T[E][b])):(f(T[E][b+1]),f(T[E+1][b+1]),f(T[E+1][b]))}}function c(v){const y=new A;for(let _=0;_<s.length;_+=3)y.x=s[_+0],y.y=s[_+1],y.z=s[_+2],y.normalize().multiplyScalar(v),s[_+0]=y.x,s[_+1]=y.y,s[_+2]=y.z}function u(){const v=new A;for(let y=0;y<s.length;y+=3){v.x=s[y+0],v.y=s[y+1],v.z=s[y+2];const _=g(v)/2/Math.PI+.5,w=d(v)/Math.PI+.5;r.push(_,1-w)}m(),h()}function h(){for(let v=0;v<r.length;v+=6){const y=r[v+0],_=r[v+2],w=r[v+4],M=Math.max(y,_,w),T=Math.min(y,_,w);M>.9&&T<.1&&(y<.2&&(r[v+0]+=1),_<.2&&(r[v+2]+=1),w<.2&&(r[v+4]+=1))}}function f(v){s.push(v.x,v.y,v.z)}function p(v,y){const _=v*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function m(){const v=new A,y=new A,_=new A,w=new A,M=new _t,T=new _t,E=new _t;for(let S=0,b=0;S<s.length;S+=9,b+=6){v.set(s[S+0],s[S+1],s[S+2]),y.set(s[S+3],s[S+4],s[S+5]),_.set(s[S+6],s[S+7],s[S+8]),M.set(r[b+0],r[b+1]),T.set(r[b+2],r[b+3]),E.set(r[b+4],r[b+5]),w.copy(v).add(y).add(_).divideScalar(3);const R=g(w);x(M,b+0,v,R),x(T,b+2,y,R),x(E,b+4,_,R)}}function x(v,y,_,w){w<0&&v.x===1&&(r[y]=v.x-1),_.x===0&&_.z===0&&(r[y]=w/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cr(t.vertices,t.indices,t.radius,t.details)}}class $o extends Cr{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,o=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-o,-i,0,-o,i,0,o,-i,0,o,i,-o,-i,0,-o,i,0,o,-i,0,o,i,0,-i,0,-o,i,0,-o,-i,0,o,i,0,o],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new $o(t.radius,t.detail)}}const Xs=new A,Ys=new A,ca=new A,Zs=new Vn;class yd extends we{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const o=Math.pow(10,4),s=Math.cos(Fo*e),r=t.getIndex(),a=t.getAttribute("position"),l=r?r.count:a.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),f={},p=[];for(let m=0;m<l;m+=3){r?(c[0]=r.getX(m),c[1]=r.getX(m+1),c[2]=r.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);const{a:x,b:g,c:d}=Zs;if(x.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),d.fromBufferAttribute(a,c[2]),Zs.getNormal(ca),h[0]=`${Math.round(x.x*o)},${Math.round(x.y*o)},${Math.round(x.z*o)}`,h[1]=`${Math.round(g.x*o)},${Math.round(g.y*o)},${Math.round(g.z*o)}`,h[2]=`${Math.round(d.x*o)},${Math.round(d.y*o)},${Math.round(d.z*o)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let v=0;v<3;v++){const y=(v+1)%3,_=h[v],w=h[y],M=Zs[u[v]],T=Zs[u[y]],E=`${_}_${w}`,S=`${w}_${_}`;S in f&&f[S]?(ca.dot(f[S].normal)<=s&&(p.push(M.x,M.y,M.z),p.push(T.x,T.y,T.z)),f[S]=null):E in f||(f[E]={index0:c[v],index1:c[y],normal:ca.clone()})}}for(const m in f)if(f[m]){const{index0:x,index1:g}=f[m];Xs.fromBufferAttribute(a,x),Ys.fromBufferAttribute(a,g),p.push(Xs.x,Xs.y,Xs.z),p.push(Ys.x,Ys.y,Ys.z)}this.setAttribute("position",new qt(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Cn extends vl{constructor(t){super(t),this.uuid=ao(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,o=this.holes.length;i<o;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const o=t.holes[e];this.holes.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const o=this.holes[e];t.holes.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const o=t.holes[e];this.holes.push(new vl().fromJSON(o))}return this}}class Md{static triangulate(t,e,i=2){const o=e&&e.length,s=o?e[0]*i:t.length;let r=iu(t,0,s,i,!0);const a=[];if(!r||r.next===r.prev)return a;let l,c,u,h,f,p,m;if(o&&(r=Ed(t,e,r,i)),t.length>80*i){l=u=t[0],c=h=t[1];for(let x=i;x<s;x+=i)f=t[x],p=t[x+1],f<l&&(l=f),p<c&&(c=p),f>u&&(u=f),p>h&&(h=p);m=Math.max(u-l,h-c),m=m!==0?32767/m:0}return vs(r,a,i,l,c,m,0),a}}function iu(n,t,e,i,o){let s,r;if(o===Od(n,t,e,i)>0)for(s=t;s<e;s+=i)r=Dc(s,n[s],n[s+1],r);else for(s=e-i;s>=t;s-=i)r=Dc(s,n[s],n[s+1],r);return r&&Ir(r,r.next)&&(xs(r),r=r.next),r}function so(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ir(e,e.next)||Xe(e.prev,e,e.next)===0)){if(xs(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function vs(n,t,e,i,o,s,r){if(!n)return;!r&&s&&Id(n,i,o,s);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,s?Sd(n,i,o,s):wd(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),xs(n),n=c.next,a=c.next;continue}if(n=c,n===a){r?r===1?(n=bd(so(n),t,e),vs(n,t,e,i,o,s,2)):r===2&&Td(n,t,e,i,o,s):vs(so(n),t,e,i,o,s,1);break}}}function wd(n){const t=n.prev,e=n,i=n.next;if(Xe(t,e,i)>=0)return!1;const o=t.x,s=e.x,r=i.x,a=t.y,l=e.y,c=i.y,u=o<s?o<r?o:r:s<r?s:r,h=a<l?a<c?a:c:l<c?l:c,f=o>s?o>r?o:r:s>r?s:r,p=a>l?a>c?a:c:l>c?l:c;let m=i.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=p&&Io(o,a,s,l,r,c,m.x,m.y)&&Xe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Sd(n,t,e,i){const o=n.prev,s=n,r=n.next;if(Xe(o,s,r)>=0)return!1;const a=o.x,l=s.x,c=r.x,u=o.y,h=s.y,f=r.y,p=a<l?a<c?a:c:l<c?l:c,m=u<h?u<f?u:f:h<f?h:f,x=a>l?a>c?a:c:l>c?l:c,g=u>h?u>f?u:f:h>f?h:f,d=_l(p,m,t,e,i),v=_l(x,g,t,e,i);let y=n.prevZ,_=n.nextZ;for(;y&&y.z>=d&&_&&_.z<=v;){if(y.x>=p&&y.x<=x&&y.y>=m&&y.y<=g&&y!==o&&y!==r&&Io(a,u,l,h,c,f,y.x,y.y)&&Xe(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=p&&_.x<=x&&_.y>=m&&_.y<=g&&_!==o&&_!==r&&Io(a,u,l,h,c,f,_.x,_.y)&&Xe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=d;){if(y.x>=p&&y.x<=x&&y.y>=m&&y.y<=g&&y!==o&&y!==r&&Io(a,u,l,h,c,f,y.x,y.y)&&Xe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=p&&_.x<=x&&_.y>=m&&_.y<=g&&_!==o&&_!==r&&Io(a,u,l,h,c,f,_.x,_.y)&&Xe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function bd(n,t,e){let i=n;do{const o=i.prev,s=i.next.next;!Ir(o,s)&&ou(o,i,i.next,s)&&_s(o,s)&&_s(s,o)&&(t.push(o.i/e|0),t.push(i.i/e|0),t.push(s.i/e|0),xs(i),xs(i.next),i=n=s),i=i.next}while(i!==n);return so(i)}function Td(n,t,e,i,o,s){let r=n;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Ud(r,a)){let l=su(r,a);r=so(r,r.next),l=so(l,l.next),vs(r,t,e,i,o,s,0),vs(l,t,e,i,o,s,0);return}a=a.next}r=r.next}while(r!==n)}function Ed(n,t,e,i){const o=[];let s,r,a,l,c;for(s=0,r=t.length;s<r;s++)a=t[s]*i,l=s<r-1?t[s+1]*i:n.length,c=iu(n,a,l,i,!1),c===c.next&&(c.steiner=!0),o.push(Ld(c));for(o.sort(Ad),s=0;s<o.length;s++)e=Rd(o[s],e);return e}function Ad(n,t){return n.x-t.x}function Rd(n,t){const e=Pd(n,t);if(!e)return t;const i=su(e,n);return so(i,i.next),so(e,e.next)}function Pd(n,t){let e=t,i=-1/0,o;const s=n.x,r=n.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const f=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=s&&f>i&&(i=f,o=e.x<e.next.x?e:e.next,f===s))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0,h;e=o;do s>=e.x&&e.x>=l&&s!==e.x&&Io(r<c?s:i,r,l,c,r<c?i:s,r,e.x,e.y)&&(h=Math.abs(r-e.y)/(s-e.x),_s(e,n)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&Cd(o,e)))&&(o=e,u=h)),e=e.next;while(e!==a);return o}function Cd(n,t){return Xe(n.prev,n,t.prev)<0&&Xe(t.next,n,n.next)<0}function Id(n,t,e,i){let o=n;do o.z===0&&(o.z=_l(o.x,o.y,t,e,i)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==n);o.prevZ.nextZ=null,o.prevZ=null,Dd(o)}function Dd(n){let t,e,i,o,s,r,a,l,c=1;do{for(e=n,n=null,s=null,r=0;e;){for(r++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(o=e,e=e.nextZ,a--):(o=i,i=i.nextZ,l--),s?s.nextZ=o:n=o,o.prevZ=s,s=o;e=i}s.nextZ=null,c*=2}while(r>1);return n}function _l(n,t,e,i,o){return n=(n-e)*o|0,t=(t-i)*o|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Ld(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Io(n,t,e,i,o,s,r,a){return(o-r)*(t-a)>=(n-r)*(s-a)&&(n-r)*(i-a)>=(e-r)*(t-a)&&(e-r)*(s-a)>=(o-r)*(i-a)}function Ud(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Nd(n,t)&&(_s(n,t)&&_s(t,n)&&zd(n,t)&&(Xe(n.prev,n,t.prev)||Xe(n,t.prev,t))||Ir(n,t)&&Xe(n.prev,n,n.next)>0&&Xe(t.prev,t,t.next)>0)}function Xe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ir(n,t){return n.x===t.x&&n.y===t.y}function ou(n,t,e,i){const o=js(Xe(n,t,e)),s=js(Xe(n,t,i)),r=js(Xe(e,i,n)),a=js(Xe(e,i,t));return!!(o!==s&&r!==a||o===0&&qs(n,e,t)||s===0&&qs(n,i,t)||r===0&&qs(e,n,i)||a===0&&qs(e,t,i))}function qs(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function js(n){return n>0?1:n<0?-1:0}function Nd(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&ou(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function _s(n,t){return Xe(n.prev,n,n.next)<0?Xe(n,t,n.next)>=0&&Xe(n,n.prev,t)>=0:Xe(n,t,n.prev)<0||Xe(n,n.next,t)<0}function zd(n,t){let e=n,i=!1;const o=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&o<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function su(n,t){const e=new xl(n.i,n.x,n.y),i=new xl(t.i,t.x,t.y),o=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=o,o.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function Dc(n,t,e,i){const o=new xl(n,t,e);return i?(o.next=i.next,o.prev=i,i.next.prev=o,i.next=o):(o.prev=o,o.next=o),o}function xs(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function xl(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Od(n,t,e,i){let o=0;for(let s=t,r=e-i;s<e;s+=i)o+=(n[r]-n[s])*(n[s+1]+n[r+1]),r=s;return o}class Oi{static area(t){const e=t.length;let i=0;for(let o=e-1,s=0;s<e;o=s++)i+=t[o].x*t[s].y-t[s].x*t[o].y;return i*.5}static isClockWise(t){return Oi.area(t)<0}static triangulateShape(t,e){const i=[],o=[],s=[];Lc(t),Uc(i,t);let r=t.length;e.forEach(Lc);for(let l=0;l<e.length;l++)o.push(r),r+=e[l].length,Uc(i,e[l]);const a=Md.triangulate(i,o);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Lc(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Uc(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class In extends we{constructor(t=new Cn([new _t(.5,.5),new _t(-.5,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,o=[],s=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];r(c)}this.setAttribute("position",new qt(o,3)),this.setAttribute("uv",new qt(s,2)),this.computeVertexNormals();function r(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const d=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Fd;let y,_=!1,w,M,T,E;d&&(y=d.getSpacedPoints(u),_=!0,f=!1,w=d.computeFrenetFrames(u,!1),M=new A,T=new A,E=new A),f||(g=0,p=0,m=0,x=0);const S=a.extractPoints(c);let b=S.shape;const R=S.holes;if(!Oi.isClockWise(b)){b=b.reverse();for(let ht=0,ft=R.length;ht<ft;ht++){const N=R[ht];Oi.isClockWise(N)&&(R[ht]=N.reverse())}}const L=Oi.triangulateShape(b,R),z=b;for(let ht=0,ft=R.length;ht<ft;ht++){const N=R[ht];b=b.concat(N)}function F(ht,ft,N){return ft||console.error("THREE.ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(ft,N)}const k=b.length,V=L.length;function H(ht,ft,N){let Ft,vt,Dt;const wt=ht.x-ft.x,Kt=ht.y-ft.y,It=N.x-ht.x,U=N.y-ht.y,P=wt*wt+Kt*Kt,W=wt*U-Kt*It;if(Math.abs(W)>Number.EPSILON){const $=Math.sqrt(P),it=Math.sqrt(It*It+U*U),et=ft.x-Kt/$,At=ft.y+wt/$,mt=N.x-U/it,bt=N.y+It/it,Jt=((mt-et)*U-(bt-At)*It)/(wt*U-Kt*It);Ft=et+wt*Jt-ht.x,vt=At+Kt*Jt-ht.y;const St=Ft*Ft+vt*vt;if(St<=2)return new _t(Ft,vt);Dt=Math.sqrt(St/2)}else{let $=!1;wt>Number.EPSILON?It>Number.EPSILON&&($=!0):wt<-Number.EPSILON?It<-Number.EPSILON&&($=!0):Math.sign(Kt)===Math.sign(U)&&($=!0),$?(Ft=-Kt,vt=wt,Dt=Math.sqrt(P)):(Ft=wt,vt=Kt,Dt=Math.sqrt(P/2))}return new _t(Ft/Dt,vt/Dt)}const K=[];for(let ht=0,ft=z.length,N=ft-1,Ft=ht+1;ht<ft;ht++,N++,Ft++)N===ft&&(N=0),Ft===ft&&(Ft=0),K[ht]=H(z[ht],z[N],z[Ft]);const tt=[];let ct,yt=K.concat();for(let ht=0,ft=R.length;ht<ft;ht++){const N=R[ht];ct=[];for(let Ft=0,vt=N.length,Dt=vt-1,wt=Ft+1;Ft<vt;Ft++,Dt++,wt++)Dt===vt&&(Dt=0),wt===vt&&(wt=0),ct[Ft]=H(N[Ft],N[Dt],N[wt]);tt.push(ct),yt=yt.concat(ct)}for(let ht=0;ht<g;ht++){const ft=ht/g,N=p*Math.cos(ft*Math.PI/2),Ft=m*Math.sin(ft*Math.PI/2)+x;for(let vt=0,Dt=z.length;vt<Dt;vt++){const wt=F(z[vt],K[vt],Ft);ut(wt.x,wt.y,-N)}for(let vt=0,Dt=R.length;vt<Dt;vt++){const wt=R[vt];ct=tt[vt];for(let Kt=0,It=wt.length;Kt<It;Kt++){const U=F(wt[Kt],ct[Kt],Ft);ut(U.x,U.y,-N)}}}const Bt=m+x;for(let ht=0;ht<k;ht++){const ft=f?F(b[ht],yt[ht],Bt):b[ht];_?(T.copy(w.normals[0]).multiplyScalar(ft.x),M.copy(w.binormals[0]).multiplyScalar(ft.y),E.copy(y[0]).add(T).add(M),ut(E.x,E.y,E.z)):ut(ft.x,ft.y,0)}for(let ht=1;ht<=u;ht++)for(let ft=0;ft<k;ft++){const N=f?F(b[ft],yt[ft],Bt):b[ft];_?(T.copy(w.normals[ht]).multiplyScalar(N.x),M.copy(w.binormals[ht]).multiplyScalar(N.y),E.copy(y[ht]).add(T).add(M),ut(E.x,E.y,E.z)):ut(N.x,N.y,h/u*ht)}for(let ht=g-1;ht>=0;ht--){const ft=ht/g,N=p*Math.cos(ft*Math.PI/2),Ft=m*Math.sin(ft*Math.PI/2)+x;for(let vt=0,Dt=z.length;vt<Dt;vt++){const wt=F(z[vt],K[vt],Ft);ut(wt.x,wt.y,h+N)}for(let vt=0,Dt=R.length;vt<Dt;vt++){const wt=R[vt];ct=tt[vt];for(let Kt=0,It=wt.length;Kt<It;Kt++){const U=F(wt[Kt],ct[Kt],Ft);_?ut(U.x,U.y+y[u-1].y,y[u-1].x+N):ut(U.x,U.y,h+N)}}}j(),lt();function j(){const ht=o.length/3;if(f){let ft=0,N=k*ft;for(let Ft=0;Ft<V;Ft++){const vt=L[Ft];Mt(vt[2]+N,vt[1]+N,vt[0]+N)}ft=u+g*2,N=k*ft;for(let Ft=0;Ft<V;Ft++){const vt=L[Ft];Mt(vt[0]+N,vt[1]+N,vt[2]+N)}}else{for(let ft=0;ft<V;ft++){const N=L[ft];Mt(N[2],N[1],N[0])}for(let ft=0;ft<V;ft++){const N=L[ft];Mt(N[0]+k*u,N[1]+k*u,N[2]+k*u)}}i.addGroup(ht,o.length/3-ht,0)}function lt(){const ht=o.length/3;let ft=0;rt(z,ft),ft+=z.length;for(let N=0,Ft=R.length;N<Ft;N++){const vt=R[N];rt(vt,ft),ft+=vt.length}i.addGroup(ht,o.length/3-ht,1)}function rt(ht,ft){let N=ht.length;for(;--N>=0;){const Ft=N;let vt=N-1;vt<0&&(vt=ht.length-1);for(let Dt=0,wt=u+g*2;Dt<wt;Dt++){const Kt=k*Dt,It=k*(Dt+1),U=ft+Ft+Kt,P=ft+vt+Kt,W=ft+vt+It,$=ft+Ft+It;$t(U,P,W,$)}}}function ut(ht,ft,N){l.push(ht),l.push(ft),l.push(N)}function Mt(ht,ft,N){Nt(ht),Nt(ft),Nt(N);const Ft=o.length/3,vt=v.generateTopUV(i,o,Ft-3,Ft-2,Ft-1);Gt(vt[0]),Gt(vt[1]),Gt(vt[2])}function $t(ht,ft,N,Ft){Nt(ht),Nt(ft),Nt(Ft),Nt(ft),Nt(N),Nt(Ft);const vt=o.length/3,Dt=v.generateSideWallUV(i,o,vt-6,vt-3,vt-2,vt-1);Gt(Dt[0]),Gt(Dt[1]),Gt(Dt[3]),Gt(Dt[1]),Gt(Dt[2]),Gt(Dt[3])}function Nt(ht){o.push(l[ht*3+0]),o.push(l[ht*3+1]),o.push(l[ht*3+2])}function Gt(ht){s.push(ht.x),s.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Bd(e,i,t)}static fromJSON(t,e){const i=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];i.push(a)}const o=t.options.extrudePath;return o!==void 0&&(t.options.extrudePath=new yr[o.type]().fromJSON(o)),new In(i,t.options)}}const Fd={generateTopUV:function(n,t,e,i,o){const s=t[e*3],r=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[o*3],u=t[o*3+1];return[new _t(s,r),new _t(a,l),new _t(c,u)]},generateSideWallUV:function(n,t,e,i,o,s){const r=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],h=t[i*3+2],f=t[o*3],p=t[o*3+1],m=t[o*3+2],x=t[s*3],g=t[s*3+1],d=t[s*3+2];return Math.abs(a-u)<Math.abs(r-c)?[new _t(r,1-l),new _t(c,1-h),new _t(f,1-m),new _t(x,1-d)]:[new _t(a,1-l),new _t(u,1-h),new _t(p,1-m),new _t(g,1-d)]}};function Bd(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,o=n.length;i<o;i++){const s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Dr extends Cr{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,o=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Dr(t.radius,t.detail)}}class ce extends we{constructor(t=1,e=1,i=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:o};const s=t/2,r=e/2,a=Math.floor(i),l=Math.floor(o),c=a+1,u=l+1,h=t/a,f=e/l,p=[],m=[],x=[],g=[];for(let d=0;d<u;d++){const v=d*f-r;for(let y=0;y<c;y++){const _=y*h-s;m.push(_,-v,0),x.push(0,0,1),g.push(y/a),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<a;v++){const y=v+c*d,_=v+c*(d+1),w=v+1+c*(d+1),M=v+1+c*d;p.push(y,_,M),p.push(_,w,M)}this.setIndex(p),this.setAttribute("position",new qt(m,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ce(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ko extends we{constructor(t=.5,e=1,i=32,o=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:o,thetaStart:s,thetaLength:r},i=Math.max(3,i),o=Math.max(1,o);const a=[],l=[],c=[],u=[];let h=t;const f=(e-t)/o,p=new A,m=new _t;for(let x=0;x<=o;x++){for(let g=0;g<=i;g++){const d=s+g/i*r;p.x=h*Math.cos(d),p.y=h*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/e+1)/2,m.y=(p.y/e+1)/2,u.push(m.x,m.y)}h+=f}for(let x=0;x<o;x++){const g=x*(i+1);for(let d=0;d<i;d++){const v=d+g,y=v,_=v+i+1,w=v+i+2,M=v+1;a.push(y,_,M),a.push(_,w,M)}}this.setIndex(a),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(c,3)),this.setAttribute("uv",new qt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ko(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class kl extends we{constructor(t=new Cn([new _t(0,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],o=[],s=[],r=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(s,3)),this.setAttribute("uv",new qt(r,2));function c(u){const h=o.length/3,f=u.extractPoints(e);let p=f.shape;const m=f.holes;Oi.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,d=m.length;g<d;g++){const v=m[g];Oi.isClockWise(v)===!0&&(m[g]=v.reverse())}const x=Oi.triangulateShape(p,m);for(let g=0,d=m.length;g<d;g++){const v=m[g];p=p.concat(v)}for(let g=0,d=p.length;g<d;g++){const v=p[g];o.push(v.x,v.y,0),s.push(0,0,1),r.push(v.x,v.y)}for(let g=0,d=x.length;g<d;g++){const v=x[g],y=v[0]+h,_=v[1]+h,w=v[2]+h;i.push(y,_,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return kd(e,t)}static fromJSON(t,e){const i=[];for(let o=0,s=t.shapes.length;o<s;o++){const r=e[t.shapes[o]];i.push(r)}return new kl(i,t.curveSegments)}}function kd(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const o=n[e];t.shapes.push(o.uuid)}else t.shapes.push(n.uuid);return t}class Me extends we{constructor(t=1,e=32,i=16,o=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:o,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+a,Math.PI);let c=0;const u=[],h=new A,f=new A,p=[],m=[],x=[],g=[];for(let d=0;d<=i;d++){const v=[],y=d/i;let _=0;d===0&&r===0?_=.5/e:d===i&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){const M=w/e;h.x=-t*Math.cos(o+M*s)*Math.sin(r+y*a),h.y=t*Math.cos(r+y*a),h.z=t*Math.sin(o+M*s)*Math.sin(r+y*a),m.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),g.push(M+_,1-y),v.push(c++)}u.push(v)}for(let d=0;d<i;d++)for(let v=0;v<e;v++){const y=u[d][v+1],_=u[d][v],w=u[d+1][v],M=u[d+1][v+1];(d!==0||r>0)&&p.push(y,_,M),(d!==i-1||l<Math.PI)&&p.push(_,w,M)}this.setIndex(p),this.setAttribute("position",new qt(m,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Me(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ee extends we{constructor(t=1,e=.4,i=12,o=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:o,arc:s},i=Math.floor(i),o=Math.floor(o);const r=[],a=[],l=[],c=[],u=new A,h=new A,f=new A;for(let p=0;p<=i;p++)for(let m=0;m<=o;m++){const x=m/o*s,g=p/i*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(x),h.y=(t+e*Math.cos(g))*Math.sin(x),h.z=e*Math.sin(g),a.push(h.x,h.y,h.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(m/o),c.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=o;m++){const x=(o+1)*p+m-1,g=(o+1)*(p-1)+m-1,d=(o+1)*(p-1)+m,v=(o+1)*p+m;r.push(x,g,v),r.push(g,d,v)}this.setIndex(r),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(l,3)),this.setAttribute("uv",new qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ee(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ue extends we{constructor(t=new eu(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,i=1,o=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:o,closed:s};const r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new A,l=new A,c=new _t;let u=new A;const h=[],f=[],p=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new qt(h,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(p,2));function x(){for(let y=0;y<e;y++)g(y);g(s===!1?e:0),v(),d()}function g(y){u=t.getPointAt(y/e,u);const _=r.normals[y],w=r.binormals[y];for(let M=0;M<=o;M++){const T=M/o*Math.PI*2,E=Math.sin(T),S=-Math.cos(T);l.x=S*_.x+E*w.x,l.y=S*_.y+E*w.y,l.z=S*_.z+E*w.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,h.push(a.x,a.y,a.z)}}function d(){for(let y=1;y<=e;y++)for(let _=1;_<=o;_++){const w=(o+1)*(y-1)+(_-1),M=(o+1)*y+(_-1),T=(o+1)*y+_,E=(o+1)*(y-1)+_;m.push(w,M,E),m.push(M,T,E)}}function v(){for(let y=0;y<=e;y++)for(let _=0;_<=o;_++)c.x=y/e,c.y=_/o,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ue(new yr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Ke extends Gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ul,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ru extends Ke{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _t(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ve(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Gd extends Gi{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new xt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ul,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}class Wd extends Gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ih,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Hd extends Gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Lr extends De{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Vd extends Lr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ua=new Ae,Nc=new A,zc=new A;class au{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ol,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Nc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nc),zc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zc),e.updateMatrixWorld(),ua.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ua),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ua)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Oc=new Ae,as=new A,ha=new A;class Xd extends au{constructor(){super(new An(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _t(4,2),this._viewportCount=6,this._viewports=[new Ie(2,1,1,1),new Ie(0,1,1,1),new Ie(3,1,1,1),new Ie(1,1,1,1),new Ie(3,0,1,1),new Ie(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,o=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),as.setFromMatrixPosition(t.matrixWorld),i.position.copy(as),ha.copy(i.position),ha.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(ha),i.updateMatrixWorld(),o.makeTranslation(-as.x,-as.y,-as.z),Oc.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oc)}}class Gl extends Lr{constructor(t,e,i=0,o=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=o,this.shadow=new Xd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class lu extends q0{constructor(t=-1,e=1,i=1,o=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=o,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,o,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let s=i-t,r=i+t,a=o+e,l=o-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Yd extends au{constructor(){super(new lu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class cu extends Lr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new Yd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Zd extends Lr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class qd extends An{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class Fc{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ve(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ve(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class jd extends ro{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function Bc(n,t,e,i){const o=$d(i);switch(e){case U0:return n*t;case z0:return n*t;case O0:return n*t*2;case Cl:return n*t/o.components*o.byteLength;case Il:return n*t/o.components*o.byteLength;case F0:return n*t*2/o.components*o.byteLength;case Dl:return n*t*2/o.components*o.byteLength;case N0:return n*t*3/o.components*o.byteLength;case Pn:return n*t*4/o.components*o.byteLength;case Ll:return n*t*4/o.components*o.byteLength;case ar:case lr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case cr:case ur:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xa:case Za:return Math.max(n,16)*Math.max(t,8)/4;case Va:case Ya:return Math.max(n,8)*Math.max(t,8)/2;case qa:case ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case $a:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case tl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case el:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case nl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case il:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ol:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case sl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case rl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case al:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ll:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case cl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ul:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case hr:case hl:case dl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case B0:case fl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case pl:case ml:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $d(n){switch(n){case Si:case I0:return{byteLength:1,components:1};case ms:case D0:case ys:return{byteLength:2,components:1};case Rl:case Pl:return{byteLength:2,components:4};case oo:case Al:case ri:return{byteLength:4,components:1};case L0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:El}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=El);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function uu(){let n=null,t=!1,e=null,i=null;function o(s,r){e(s,r),i=n.requestAnimationFrame(o)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(o),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function Kd(n){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((p,m)=>p.start-m.start);let f=0;for(let p=1;p<h.length;p++){const m=h[f],x=h[p];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,h[f]=x)}h.length=f+1;for(let p=0,m=h.length;p<m;p++){const x=h[p];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function o(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:o,remove:s,update:r}}var Jd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qd=`#ifdef USE_ALPHAHASH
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
#endif`,tf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ef=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,of=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sf=`#ifdef USE_AOMAP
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
#endif`,rf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,af=`#ifdef USE_BATCHING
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
#endif`,lf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,df=`#ifdef USE_IRIDESCENCE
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
#endif`,ff=`#ifdef USE_BUMPMAP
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
#endif`,pf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_f=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Mf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wf=`#define PI 3.141592653589793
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
} // validated`,Sf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bf=`vec3 transformedNormal = objectNormal;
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
#endif`,Tf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ef=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Af=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,If=`#ifdef USE_ENVMAP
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
#endif`,Df=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lf=`#ifdef USE_ENVMAP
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
#endif`,Uf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nf=`#ifdef USE_ENVMAP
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
#endif`,zf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Of=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ff=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kf=`#ifdef USE_GRADIENTMAP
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
}`,Gf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vf=`uniform bool receiveShadow;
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
#endif`,Xf=`#ifdef USE_ENVMAP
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
#endif`,Yf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$f=`PhysicalMaterial material;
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
#endif`,Kf=`struct PhysicalMaterial {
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
}`,Jf=`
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
#endif`,Qf=`#if defined( RE_IndirectDiffuse )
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
#endif`,tp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ep=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,np=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ip=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,op=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ap=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lp=`#if defined( USE_POINTS_UV )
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
#endif`,cp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,up=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pp=`#ifdef USE_MORPHTARGETS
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
#endif`,mp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Mp=`#ifdef USE_NORMALMAP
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
#endif`,wp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ep=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ap=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ip=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Up=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Np=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Op=`float getShadowMask() {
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
}`,Fp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bp=`#ifdef USE_SKINNING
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
#endif`,kp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gp=`#ifdef USE_SKINNING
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
#endif`,Wp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yp=`#ifdef USE_TRANSMISSION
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
#endif`,Zp=`#ifdef USE_TRANSMISSION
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
#endif`,qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Jp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qp=`uniform sampler2D t2D;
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
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,em=`#ifdef ENVMAP_TYPE_CUBE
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
}`,nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,im=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,om=`#include <common>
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
}`,sm=`#if DEPTH_PACKING == 3200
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
}`,rm=`#define DISTANCE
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
}`,am=`#define DISTANCE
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
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`uniform float scale;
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
}`,hm=`uniform vec3 diffuse;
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
}`,dm=`#include <common>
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
}`,fm=`uniform vec3 diffuse;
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
}`,pm=`#define LAMBERT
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
}`,mm=`#define LAMBERT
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
}`,gm=`#define MATCAP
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
}`,vm=`#define MATCAP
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
}`,_m=`#define NORMAL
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
}`,xm=`#define NORMAL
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
}`,ym=`#define PHONG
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
}`,Mm=`#define PHONG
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
}`,wm=`#define STANDARD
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
}`,Sm=`#define STANDARD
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
}`,bm=`#define TOON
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
}`,Tm=`#define TOON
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
}`,Em=`uniform float size;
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
}`,Am=`uniform vec3 diffuse;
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
}`,Rm=`#include <common>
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
}`,Pm=`uniform vec3 color;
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
}`,Cm=`uniform float rotation;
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
}`,Im=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:Jd,alphahash_pars_fragment:Qd,alphamap_fragment:tf,alphamap_pars_fragment:ef,alphatest_fragment:nf,alphatest_pars_fragment:of,aomap_fragment:sf,aomap_pars_fragment:rf,batching_pars_vertex:af,batching_vertex:lf,begin_vertex:cf,beginnormal_vertex:uf,bsdfs:hf,iridescence_fragment:df,bumpmap_pars_fragment:ff,clipping_planes_fragment:pf,clipping_planes_pars_fragment:mf,clipping_planes_pars_vertex:gf,clipping_planes_vertex:vf,color_fragment:_f,color_pars_fragment:xf,color_pars_vertex:yf,color_vertex:Mf,common:wf,cube_uv_reflection_fragment:Sf,defaultnormal_vertex:bf,displacementmap_pars_vertex:Tf,displacementmap_vertex:Ef,emissivemap_fragment:Af,emissivemap_pars_fragment:Rf,colorspace_fragment:Pf,colorspace_pars_fragment:Cf,envmap_fragment:If,envmap_common_pars_fragment:Df,envmap_pars_fragment:Lf,envmap_pars_vertex:Uf,envmap_physical_pars_fragment:Xf,envmap_vertex:Nf,fog_vertex:zf,fog_pars_vertex:Of,fog_fragment:Ff,fog_pars_fragment:Bf,gradientmap_pars_fragment:kf,lightmap_pars_fragment:Gf,lights_lambert_fragment:Wf,lights_lambert_pars_fragment:Hf,lights_pars_begin:Vf,lights_toon_fragment:Yf,lights_toon_pars_fragment:Zf,lights_phong_fragment:qf,lights_phong_pars_fragment:jf,lights_physical_fragment:$f,lights_physical_pars_fragment:Kf,lights_fragment_begin:Jf,lights_fragment_maps:Qf,lights_fragment_end:tp,logdepthbuf_fragment:ep,logdepthbuf_pars_fragment:np,logdepthbuf_pars_vertex:ip,logdepthbuf_vertex:op,map_fragment:sp,map_pars_fragment:rp,map_particle_fragment:ap,map_particle_pars_fragment:lp,metalnessmap_fragment:cp,metalnessmap_pars_fragment:up,morphinstance_vertex:hp,morphcolor_vertex:dp,morphnormal_vertex:fp,morphtarget_pars_vertex:pp,morphtarget_vertex:mp,normal_fragment_begin:gp,normal_fragment_maps:vp,normal_pars_fragment:_p,normal_pars_vertex:xp,normal_vertex:yp,normalmap_pars_fragment:Mp,clearcoat_normal_fragment_begin:wp,clearcoat_normal_fragment_maps:Sp,clearcoat_pars_fragment:bp,iridescence_pars_fragment:Tp,opaque_fragment:Ep,packing:Ap,premultiplied_alpha_fragment:Rp,project_vertex:Pp,dithering_fragment:Cp,dithering_pars_fragment:Ip,roughnessmap_fragment:Dp,roughnessmap_pars_fragment:Lp,shadowmap_pars_fragment:Up,shadowmap_pars_vertex:Np,shadowmap_vertex:zp,shadowmask_pars_fragment:Op,skinbase_vertex:Fp,skinning_pars_vertex:Bp,skinning_vertex:kp,skinnormal_vertex:Gp,specularmap_fragment:Wp,specularmap_pars_fragment:Hp,tonemapping_fragment:Vp,tonemapping_pars_fragment:Xp,transmission_fragment:Yp,transmission_pars_fragment:Zp,uv_pars_fragment:qp,uv_pars_vertex:jp,uv_vertex:$p,worldpos_vertex:Kp,background_vert:Jp,background_frag:Qp,backgroundCube_vert:tm,backgroundCube_frag:em,cube_vert:nm,cube_frag:im,depth_vert:om,depth_frag:sm,distanceRGBA_vert:rm,distanceRGBA_frag:am,equirect_vert:lm,equirect_frag:cm,linedashed_vert:um,linedashed_frag:hm,meshbasic_vert:dm,meshbasic_frag:fm,meshlambert_vert:pm,meshlambert_frag:mm,meshmatcap_vert:gm,meshmatcap_frag:vm,meshnormal_vert:_m,meshnormal_frag:xm,meshphong_vert:ym,meshphong_frag:Mm,meshphysical_vert:wm,meshphysical_frag:Sm,meshtoon_vert:bm,meshtoon_frag:Tm,points_vert:Em,points_frag:Am,shadow_vert:Rm,shadow_frag:Pm,sprite_vert:Cm,sprite_frag:Im},Vt={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},si={basic:{uniforms:Mn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:Mn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new xt(0)}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:Mn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:Mn([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:Mn([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new xt(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:Mn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:Mn([Vt.points,Vt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:Mn([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:Mn([Vt.common,Vt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:Mn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:Mn([Vt.sprite,Vt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distanceRGBA:{uniforms:Mn([Vt.common,Vt.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distanceRGBA_vert,fragmentShader:xe.distanceRGBA_frag},shadow:{uniforms:Mn([Vt.lights,Vt.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};si.physical={uniforms:Mn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};const $s={r:0,b:0,g:0},Zi=new Zn,Dm=new Ae;function Lm(n,t,e,i,o,s,r){const a=new xt(0);let l=s===!0?0:1,c,u,h=null,f=0,p=null;function m(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function x(y){let _=!1;const w=m(y);w===null?d(a,l):w&&w.isColor&&(d(w,1),_=!0);const M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,_){const w=m(_);w&&(w.isCubeTexture||w.mapping===Tr)?(u===void 0&&(u=new B(new G(1,1,1),new Ge({name:"BackgroundCubeMaterial",uniforms:qo(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(M,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(u)),Zi.copy(_.backgroundRotation),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Dm.makeRotationFromEuler(Zi)),u.material.toneMapped=Ce.getTransfer(w.colorSpace)!==Oe,(h!==w||f!==w.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,h=w,f=w.version,p=n.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new B(new ce(2,2),new Ge({name:"BackgroundMaterial",uniforms:qo(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Ce.getTransfer(w.colorSpace)!==Oe,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||f!==w.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=w,f=w.version,p=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function d(y,_){y.getRGB($s,Z0(n)),i.buffers.color.setClear($s.r,$s.g,$s.b,_,r)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,d(a,l)},render:x,addToRenderList:g,dispose:v}}function Um(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},o=f(null);let s=o,r=!1;function a(b,R,D,L,z){let F=!1;const k=h(L,D,R);s!==k&&(s=k,c(s.object)),F=p(b,L,D,z),F&&m(b,L,D,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(F||r)&&(r=!1,_(b,R,D,L),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function h(b,R,D){const L=D.wireframe===!0;let z=i[b.id];z===void 0&&(z={},i[b.id]=z);let F=z[R.id];F===void 0&&(F={},z[R.id]=F);let k=F[L];return k===void 0&&(k=f(l()),F[L]=k),k}function f(b){const R=[],D=[],L=[];for(let z=0;z<e;z++)R[z]=0,D[z]=0,L[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:L,object:b,attributes:{},index:null}}function p(b,R,D,L){const z=s.attributes,F=R.attributes;let k=0;const V=D.getAttributes();for(const H in V)if(V[H].location>=0){const tt=z[H];let ct=F[H];if(ct===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(ct=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(ct=b.instanceColor)),tt===void 0||tt.attribute!==ct||ct&&tt.data!==ct.data)return!0;k++}return s.attributesNum!==k||s.index!==L}function m(b,R,D,L){const z={},F=R.attributes;let k=0;const V=D.getAttributes();for(const H in V)if(V[H].location>=0){let tt=F[H];tt===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(tt=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(tt=b.instanceColor));const ct={};ct.attribute=tt,tt&&tt.data&&(ct.data=tt.data),z[H]=ct,k++}s.attributes=z,s.attributesNum=k,s.index=L}function x(){const b=s.newAttributes;for(let R=0,D=b.length;R<D;R++)b[R]=0}function g(b){d(b,0)}function d(b,R){const D=s.newAttributes,L=s.enabledAttributes,z=s.attributeDivisors;D[b]=1,L[b]===0&&(n.enableVertexAttribArray(b),L[b]=1),z[b]!==R&&(n.vertexAttribDivisor(b,R),z[b]=R)}function v(){const b=s.newAttributes,R=s.enabledAttributes;for(let D=0,L=R.length;D<L;D++)R[D]!==b[D]&&(n.disableVertexAttribArray(D),R[D]=0)}function y(b,R,D,L,z,F,k){k===!0?n.vertexAttribIPointer(b,R,D,z,F):n.vertexAttribPointer(b,R,D,L,z,F)}function _(b,R,D,L){x();const z=L.attributes,F=D.getAttributes(),k=R.defaultAttributeValues;for(const V in F){const H=F[V];if(H.location>=0){let K=z[V];if(K===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(K=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(K=b.instanceColor)),K!==void 0){const tt=K.normalized,ct=K.itemSize,yt=t.get(K);if(yt===void 0)continue;const Bt=yt.buffer,j=yt.type,lt=yt.bytesPerElement,rt=j===n.INT||j===n.UNSIGNED_INT||K.gpuType===Al;if(K.isInterleavedBufferAttribute){const ut=K.data,Mt=ut.stride,$t=K.offset;if(ut.isInstancedInterleavedBuffer){for(let Nt=0;Nt<H.locationSize;Nt++)d(H.location+Nt,ut.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Nt=0;Nt<H.locationSize;Nt++)g(H.location+Nt);n.bindBuffer(n.ARRAY_BUFFER,Bt);for(let Nt=0;Nt<H.locationSize;Nt++)y(H.location+Nt,ct/H.locationSize,j,tt,Mt*lt,($t+ct/H.locationSize*Nt)*lt,rt)}else{if(K.isInstancedBufferAttribute){for(let ut=0;ut<H.locationSize;ut++)d(H.location+ut,K.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ut=0;ut<H.locationSize;ut++)g(H.location+ut);n.bindBuffer(n.ARRAY_BUFFER,Bt);for(let ut=0;ut<H.locationSize;ut++)y(H.location+ut,ct/H.locationSize,j,tt,ct*lt,ct/H.locationSize*ut*lt,rt)}}else if(k!==void 0){const tt=k[V];if(tt!==void 0)switch(tt.length){case 2:n.vertexAttrib2fv(H.location,tt);break;case 3:n.vertexAttrib3fv(H.location,tt);break;case 4:n.vertexAttrib4fv(H.location,tt);break;default:n.vertexAttrib1fv(H.location,tt)}}}}v()}function w(){E();for(const b in i){const R=i[b];for(const D in R){const L=R[D];for(const z in L)u(L[z].object),delete L[z];delete R[D]}delete i[b]}}function M(b){if(i[b.id]===void 0)return;const R=i[b.id];for(const D in R){const L=R[D];for(const z in L)u(L[z].object),delete L[z];delete R[D]}delete i[b.id]}function T(b){for(const R in i){const D=i[R];if(D[b.id]===void 0)continue;const L=D[b.id];for(const z in L)u(L[z].object),delete L[z];delete D[b.id]}}function E(){S(),r=!0,s!==o&&(s=o,c(s.object))}function S(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:a,reset:E,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function Nm(n,t,e){let i;function o(c){i=c}function s(c,u){n.drawArrays(i,c,u),e.update(u,i,1)}function r(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),e.update(u,i,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let p=0;for(let m=0;m<h;m++)p+=u[m];e.update(p,i,1)}function l(c,u,h,f){if(h===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)r(c[m],u[m],f[m]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,h);let m=0;for(let x=0;x<h;x++)m+=u[x]*f[x];e.update(m,i,1)}}this.setMode=o,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function zm(n,t,e,i){let o;function s(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");o=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function r(T){return!(T!==Pn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const E=T===ys&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Si&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==ri&&!E)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:w,maxSamples:M}}function Om(n){const t=this;let e=null,i=0,o=!1,s=!1;const r=new oi,a=new _e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||i!==0||o;return o=f,i=h.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,p){const m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,d=n.get(h);if(!o||m===null||m.length===0||s&&!g)s?u(null):c();else{const v=s?0:i,y=v*4;let _=d.clippingState||null;l.value=_,_=u(m,f,y,p);for(let w=0;w!==y;++w)_[w]=e[w];d.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,p,m){const x=h!==null?h.length:0;let g=null;if(x!==0){if(g=l.value,m!==!0||g===null){const d=p+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<d)&&(g=new Float32Array(d));for(let y=0,_=p;y!==x;++y,_+=4)r.copy(h[y]).applyMatrix4(v,a),r.normal.toArray(g,_),g[_+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Fm(n){let t=new WeakMap;function e(r,a){return a===Ga?r.mapping=Ho:a===Wa&&(r.mapping=Vo),r}function i(r){if(r&&r.isTexture){const a=r.mapping;if(a===Ga||a===Wa)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new ed(l.height);return c.fromEquirectangularTexture(n,r),t.set(r,c),r.addEventListener("dispose",o),e(c.texture,r.mapping)}else return null}}return r}function o(r){const a=r.target;a.removeEventListener("dispose",o);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}const Do=4,kc=[.125,.215,.35,.446,.526,.582],to=20,da=new lu,Gc=new xt;let fa=null,pa=0,ma=0,ga=!1;const Ji=(1+Math.sqrt(5))/2,Ao=1/Ji,Wc=[new A(-Ji,Ao,0),new A(Ji,Ao,0),new A(-Ao,0,Ji),new A(Ao,0,Ji),new A(0,Ji,-Ao),new A(0,Ji,Ao),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],Bm=new A;class Hc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,o=100,s={}){const{size:r=256,position:a=Bm}=s;fa=this._renderer.getRenderTarget(),pa=this._renderer.getActiveCubeFace(),ma=this._renderer.getActiveMipmapLevel(),ga=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,o,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(fa,pa,ma),this._renderer.xr.enabled=ga,t.scissorTest=!1,Ks(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ho||t.mapping===Vo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),fa=this._renderer.getRenderTarget(),pa=this._renderer.getActiveCubeFace(),ma=this._renderer.getActiveMipmapLevel(),ga=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Rn,minFilter:Rn,generateMipmaps:!1,type:ys,format:Pn,colorSpace:Zo,depthBuffer:!1},o=Vc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vc(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=km(s)),this._blurMaterial=Gm(s,t,e)}return o}_compileMaterial(t){const e=new B(this._lodPlanes[0],t);this._renderer.compile(e,da)}_sceneToCubeUV(t,e,i,o,s){const l=new An(90,1,e,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,p=h.toneMapping;h.getClearColor(Gc),h.toneMapping=zi,h.autoClear=!1;const m=new Xn({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),x=new B(new G,m);let g=!1;const d=t.background;d?d.isColor&&(m.color.copy(d),t.background=null,g=!0):(m.color.copy(Gc),g=!0);for(let v=0;v<6;v++){const y=v%3;y===0?(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[v],s.y,s.z)):y===1?(l.up.set(0,0,c[v]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[v],s.z)):(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[v]));const _=this._cubeSize;Ks(o,y*_,v>2?_:0,_,_),h.setRenderTarget(o),g&&h.render(x,l),h.render(t,l)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=p,h.autoClear=f,t.background=d}_textureToCubeUV(t,e){const i=this._renderer,o=t.mapping===Ho||t.mapping===Vo;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xc());const s=o?this._cubemapMaterial:this._equirectMaterial,r=new B(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;Ks(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(r,da)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const o=this._lodPlanes.length;for(let s=1;s<o;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Wc[(o-s-1)%Wc.length];this._blur(t,s-1,s,r,a)}e.autoClear=i}_blur(t,e,i,o,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,o,"latitudinal",s),this._halfBlur(r,t,i,i,o,"longitudinal",s)}_halfBlur(t,e,i,o,s,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new B(this._lodPlanes[o],c),f=c.uniforms,p=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*to-1),x=s/m,g=isFinite(s)?1+Math.floor(u*x):to;g>to&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${to}`);const d=[];let v=0;for(let T=0;T<to;++T){const E=T/x,S=Math.exp(-E*E/2);d.push(S),T===0?v+=S:T<g&&(v+=2*S)}for(let T=0;T<d.length;T++)d[T]=d[T]/v;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=d,f.latitudinal.value=r==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:y}=this;f.dTheta.value=m,f.mipInt.value=y-i;const _=this._sizeLods[o],w=3*_*(o>y-Do?o-y+Do:0),M=4*(this._cubeSize-_);Ks(e,w,M,3*_,2*_),l.setRenderTarget(e),l.render(h,da)}}function km(n){const t=[],e=[],i=[];let o=n;const s=n-Do+1+kc.length;for(let r=0;r<s;r++){const a=Math.pow(2,o);e.push(a);let l=1/a;r>n-Do?l=kc[r-n+Do-1]:r===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,m=6,x=3,g=2,d=1,v=new Float32Array(x*m*p),y=new Float32Array(g*m*p),_=new Float32Array(d*m*p);for(let M=0;M<p;M++){const T=M%3*2/3-1,E=M>2?0:-1,S=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];v.set(S,x*m*M),y.set(f,g*m*M);const b=[M,M,M,M,M,M];_.set(b,d*m*M)}const w=new we;w.setAttribute("position",new Ze(v,x)),w.setAttribute("uv",new Ze(y,g)),w.setAttribute("faceIndex",new Ze(_,d)),t.push(w),o>Do&&o--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Vc(n,t,e){const i=new bi(n,t,e);return i.texture.mapping=Tr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ks(n,t,e,i,o){n.viewport.set(t,e,i,o),n.scissor.set(t,e,i,o)}function Gm(n,t,e){const i=new Float32Array(to),o=new A(0,1,0);return new Ge({name:"SphericalGaussianBlur",defines:{n:to,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Wl(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Xc(){return new Ge({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wl(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Yc(){return new Ge({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Wl(){return`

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
	`}function Wm(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Ga||l===Wa,u=l===Ho||l===Vo;if(c||u){let h=t.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Hc(n)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const p=a.image;return c&&p&&p.height>0||u&&p&&o(p)?(e===null&&(e=new Hc(n)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function o(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function Hm(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let o;switch(i){case"WEBGL_depth_texture":o=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=n.getExtension(i)}return t[i]=o,o}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const o=e(i);return o===null&&Ki("THREE.WebGLRenderer: "+i+" extension not supported."),o}}}function Vm(n,t,e,i){const o={},s=new WeakMap;function r(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",r),delete o[f.id];const p=s.get(f);p&&(t.remove(p),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return o[f.id]===!0||(f.addEventListener("dispose",r),o[f.id]=!0,e.memory.geometries++),f}function l(h){const f=h.attributes;for(const p in f)t.update(f[p],n.ARRAY_BUFFER)}function c(h){const f=[],p=h.index,m=h.attributes.position;let x=0;if(p!==null){const v=p.array;x=p.version;for(let y=0,_=v.length;y<_;y+=3){const w=v[y+0],M=v[y+1],T=v[y+2];f.push(w,M,M,T,T,w)}}else if(m!==void 0){const v=m.array;x=m.version;for(let y=0,_=v.length/3-1;y<_;y+=3){const w=y+0,M=y+1,T=y+2;f.push(w,M,M,T,T,w)}}else return;const g=new(G0(f)?Y0:X0)(f,1);g.version=x;const d=s.get(h);d&&t.remove(d),s.set(h,g)}function u(h){const f=s.get(h);if(f){const p=h.index;p!==null&&f.version<p.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Xm(n,t,e){let i;function o(f){i=f}let s,r;function a(f){s=f.type,r=f.bytesPerElement}function l(f,p){n.drawElements(i,p,s,f*r),e.update(p,i,1)}function c(f,p,m){m!==0&&(n.drawElementsInstanced(i,p,s,f*r,m),e.update(p,i,m))}function u(f,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,f,0,m);let g=0;for(let d=0;d<m;d++)g+=p[d];e.update(g,i,1)}function h(f,p,m,x){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<f.length;d++)c(f[d]/r,p[d],x[d]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,s,f,0,x,0,m);let d=0;for(let v=0;v<m;v++)d+=p[v]*x[v];e.update(d,i,1)}}this.setMode=o,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Ym(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,a){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function o(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:o,update:i}}function Zm(n,t,e){const i=new WeakMap,o=new Ie;function s(r,a,l){const c=r.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let b=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",b)};var p=b;f!==void 0&&f.texture.dispose();const m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let _=0;m===!0&&(_=1),x===!0&&(_=2),g===!0&&(_=3);let w=a.attributes.position.count*_,M=1;w>t.maxTextureSize&&(M=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const T=new Float32Array(w*M*4*h),E=new W0(T,w,M,h);E.type=ri,E.needsUpdate=!0;const S=_*4;for(let R=0;R<h;R++){const D=d[R],L=v[R],z=y[R],F=w*M*4*R;for(let k=0;k<D.count;k++){const V=k*S;m===!0&&(o.fromBufferAttribute(D,k),T[F+V+0]=o.x,T[F+V+1]=o.y,T[F+V+2]=o.z,T[F+V+3]=0),x===!0&&(o.fromBufferAttribute(L,k),T[F+V+4]=o.x,T[F+V+5]=o.y,T[F+V+6]=o.z,T[F+V+7]=0),g===!0&&(o.fromBufferAttribute(z,k),T[F+V+8]=o.x,T[F+V+9]=o.y,T[F+V+10]=o.z,T[F+V+11]=z.itemSize===4?o.w:1)}}f={count:h,texture:E,size:new _t(w,M)},i.set(a,f),a.addEventListener("dispose",b)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const x=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function qm(n,t,e,i){let o=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,h=t.get(l,u);if(o.get(h)!==c&&(t.update(h),o.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),o.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),o.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;o.get(f)!==c&&(f.update(),o.set(f,c))}return h}function r(){o=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:r}}const hu=new vn,Zc=new K0(1,1),du=new W0,fu=new Fh,pu=new j0,qc=[],jc=[],$c=new Float32Array(16),Kc=new Float32Array(9),Jc=new Float32Array(4);function Jo(n,t,e){const i=n[0];if(i<=0||i>0)return n;const o=t*e;let s=qc[o];if(s===void 0&&(s=new Float32Array(o),qc[o]=s),t!==0){i.toArray(s,0);for(let r=1,a=0;r!==t;++r)a+=e,n[r].toArray(s,a)}return s}function nn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function on(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ur(n,t){let e=jc[t];e===void 0&&(e=new Int32Array(t),jc[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function jm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function $m(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;n.uniform2fv(this.addr,t),on(e,t)}}function Km(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;n.uniform3fv(this.addr,t),on(e,t)}}function Jm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;n.uniform4fv(this.addr,t),on(e,t)}}function Qm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(nn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(nn(e,i))return;Jc.set(i),n.uniformMatrix2fv(this.addr,!1,Jc),on(e,i)}}function tg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(nn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(nn(e,i))return;Kc.set(i),n.uniformMatrix3fv(this.addr,!1,Kc),on(e,i)}}function eg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(nn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(nn(e,i))return;$c.set(i),n.uniformMatrix4fv(this.addr,!1,$c),on(e,i)}}function ng(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ig(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;n.uniform2iv(this.addr,t),on(e,t)}}function og(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;n.uniform3iv(this.addr,t),on(e,t)}}function sg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;n.uniform4iv(this.addr,t),on(e,t)}}function rg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function ag(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;n.uniform2uiv(this.addr,t),on(e,t)}}function lg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;n.uniform3uiv(this.addr,t),on(e,t)}}function cg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;n.uniform4uiv(this.addr,t),on(e,t)}}function ug(n,t,e){const i=this.cache,o=e.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o);let s;this.type===n.SAMPLER_2D_SHADOW?(Zc.compareFunction=k0,s=Zc):s=hu,e.setTexture2D(t||s,o)}function hg(n,t,e){const i=this.cache,o=e.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),e.setTexture3D(t||fu,o)}function dg(n,t,e){const i=this.cache,o=e.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),e.setTextureCube(t||pu,o)}function fg(n,t,e){const i=this.cache,o=e.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),e.setTexture2DArray(t||du,o)}function pg(n){switch(n){case 5126:return jm;case 35664:return $m;case 35665:return Km;case 35666:return Jm;case 35674:return Qm;case 35675:return tg;case 35676:return eg;case 5124:case 35670:return ng;case 35667:case 35671:return ig;case 35668:case 35672:return og;case 35669:case 35673:return sg;case 5125:return rg;case 36294:return ag;case 36295:return lg;case 36296:return cg;case 35678:case 36198:case 36298:case 36306:case 35682:return ug;case 35679:case 36299:case 36307:return hg;case 35680:case 36300:case 36308:case 36293:return dg;case 36289:case 36303:case 36311:case 36292:return fg}}function mg(n,t){n.uniform1fv(this.addr,t)}function gg(n,t){const e=Jo(t,this.size,2);n.uniform2fv(this.addr,e)}function vg(n,t){const e=Jo(t,this.size,3);n.uniform3fv(this.addr,e)}function _g(n,t){const e=Jo(t,this.size,4);n.uniform4fv(this.addr,e)}function xg(n,t){const e=Jo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function yg(n,t){const e=Jo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Mg(n,t){const e=Jo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function wg(n,t){n.uniform1iv(this.addr,t)}function Sg(n,t){n.uniform2iv(this.addr,t)}function bg(n,t){n.uniform3iv(this.addr,t)}function Tg(n,t){n.uniform4iv(this.addr,t)}function Eg(n,t){n.uniform1uiv(this.addr,t)}function Ag(n,t){n.uniform2uiv(this.addr,t)}function Rg(n,t){n.uniform3uiv(this.addr,t)}function Pg(n,t){n.uniform4uiv(this.addr,t)}function Cg(n,t,e){const i=this.cache,o=t.length,s=Ur(e,o);nn(i,s)||(n.uniform1iv(this.addr,s),on(i,s));for(let r=0;r!==o;++r)e.setTexture2D(t[r]||hu,s[r])}function Ig(n,t,e){const i=this.cache,o=t.length,s=Ur(e,o);nn(i,s)||(n.uniform1iv(this.addr,s),on(i,s));for(let r=0;r!==o;++r)e.setTexture3D(t[r]||fu,s[r])}function Dg(n,t,e){const i=this.cache,o=t.length,s=Ur(e,o);nn(i,s)||(n.uniform1iv(this.addr,s),on(i,s));for(let r=0;r!==o;++r)e.setTextureCube(t[r]||pu,s[r])}function Lg(n,t,e){const i=this.cache,o=t.length,s=Ur(e,o);nn(i,s)||(n.uniform1iv(this.addr,s),on(i,s));for(let r=0;r!==o;++r)e.setTexture2DArray(t[r]||du,s[r])}function Ug(n){switch(n){case 5126:return mg;case 35664:return gg;case 35665:return vg;case 35666:return _g;case 35674:return xg;case 35675:return yg;case 35676:return Mg;case 5124:case 35670:return wg;case 35667:case 35671:return Sg;case 35668:case 35672:return bg;case 35669:case 35673:return Tg;case 5125:return Eg;case 36294:return Ag;case 36295:return Rg;case 36296:return Pg;case 35678:case 36198:case 36298:case 36306:case 35682:return Cg;case 35679:case 36299:case 36307:return Ig;case 35680:case 36300:case 36308:case 36293:return Dg;case 36289:case 36303:case 36311:case 36292:return Lg}}class Ng{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=pg(e.type)}}class zg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ug(e.type)}}class Og{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const o=this.seq;for(let s=0,r=o.length;s!==r;++s){const a=o[s];a.setValue(t,e[a.id],i)}}}const va=/(\w+)(\])?(\[|\.)?/g;function Qc(n,t){n.seq.push(t),n.map[t.id]=t}function Fg(n,t,e){const i=n.name,o=i.length;for(va.lastIndex=0;;){const s=va.exec(i),r=va.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===o){Qc(e,c===void 0?new Ng(a,n,t):new zg(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new Og(a),Qc(e,h)),e=h}}}class dr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const s=t.getActiveUniform(e,o),r=t.getUniformLocation(e,s.name);Fg(s,r,this)}}setValue(t,e,i,o){const s=this.map[e];s!==void 0&&s.setValue(t,i,o)}setOptional(t,e,i){const o=e[i];o!==void 0&&this.setValue(t,i,o)}static upload(t,e,i,o){for(let s=0,r=e.length;s!==r;++s){const a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,o)}}static seqWithValue(t,e){const i=[];for(let o=0,s=t.length;o!==s;++o){const r=t[o];r.id in e&&i.push(r)}return i}}function t0(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Bg=37297;let kg=0;function Gg(n,t){const e=n.split(`
`),i=[],o=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=o;r<s;r++){const a=r+1;i.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return i.join(`
`)}const e0=new _e;function Wg(n){Ce._getMatrix(e0,Ce.workingColorSpace,n);const t=`mat3( ${e0.elements.map(e=>e.toFixed(4))} )`;switch(Ce.getTransfer(n)){case fr:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function n0(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),o=n.getShaderInfoLog(t).trim();if(i&&o==="")return"";const s=/ERROR: 0:(\d+)/.exec(o);if(s){const r=parseInt(s[1]);return e.toUpperCase()+`

`+o+`

`+Gg(n.getShaderSource(t),r)}else return o}function Hg(n,t){const e=Wg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Vg(n,t){let e;switch(t){case $u:e="Linear";break;case Ku:e="Reinhard";break;case Ju:e="Cineon";break;case Qu:e="ACESFilmic";break;case eh:e="AgX";break;case P0:e="Neutral";break;case th:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Js=new A;function Xg(){Ce.getLuminanceCoefficients(Js);const n=Js.x.toFixed(4),t=Js.y.toFixed(4),e=Js.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cs).join(`
`)}function Zg(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function qg(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){const s=n.getActiveAttrib(t,o),r=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[r]={type:s.type,location:n.getAttribLocation(t,r),locationSize:a}}return e}function cs(n){return n!==""}function i0(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function o0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const jg=/^[ \t]*#include +<([\w\d./]+)>/gm;function yl(n){return n.replace(jg,Kg)}const $g=new Map;function Kg(n,t){let e=xe[t];if(e===void 0){const i=$g.get(t);if(i!==void 0)e=xe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return yl(e)}const Jg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function s0(n){return n.replace(Jg,Qg)}function Qg(n,t,e,i){let o="";for(let s=parseInt(t);s<parseInt(e);s++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return o}function r0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function t1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===E0?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===A0?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===_i&&(t="SHADOWMAP_TYPE_VSM"),t}function e1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ho:case Vo:t="ENVMAP_TYPE_CUBE";break;case Tr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function n1(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Vo:t="ENVMAP_MODE_REFRACTION";break}return t}function i1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case R0:t="ENVMAP_BLENDING_MULTIPLY";break;case qu:t="ENVMAP_BLENDING_MIX";break;case ju:t="ENVMAP_BLENDING_ADD";break}return t}function o1(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function s1(n,t,e,i){const o=n.getContext(),s=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=t1(e),c=e1(e),u=n1(e),h=i1(e),f=o1(e),p=Yg(e),m=Zg(s),x=o.createProgram();let g,d,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(cs).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(cs).join(`
`),d.length>0&&(d+=`
`)):(g=[r0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cs).join(`
`),d=[r0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zi?"#define TONE_MAPPING":"",e.toneMapping!==zi?xe.tonemapping_pars_fragment:"",e.toneMapping!==zi?Vg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,Hg("linearToOutputTexel",e.outputColorSpace),Xg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(cs).join(`
`)),r=yl(r),r=i0(r,e),r=o0(r,e),a=yl(a),a=i0(a,e),a=o0(a,e),r=s0(r),a=s0(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",e.glslVersion===oc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===oc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const y=v+g+r,_=v+d+a,w=t0(o,o.VERTEX_SHADER,y),M=t0(o,o.FRAGMENT_SHADER,_);o.attachShader(x,w),o.attachShader(x,M),e.index0AttributeName!==void 0?o.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&o.bindAttribLocation(x,0,"position"),o.linkProgram(x);function T(R){if(n.debug.checkShaderErrors){const D=o.getProgramInfoLog(x).trim(),L=o.getShaderInfoLog(w).trim(),z=o.getShaderInfoLog(M).trim();let F=!0,k=!0;if(o.getProgramParameter(x,o.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(o,x,w,M);else{const V=n0(o,w,"vertex"),H=n0(o,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(x,o.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+V+`
`+H)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(L===""||z==="")&&(k=!1);k&&(R.diagnostics={runnable:F,programLog:D,vertexShader:{log:L,prefix:g},fragmentShader:{log:z,prefix:d}})}o.deleteShader(w),o.deleteShader(M),E=new dr(o,x),S=qg(o,x)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=o.getProgramParameter(x,Bg)),b},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=kg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=M,this}let r1=0;class a1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,o=this._getShaderStage(e),s=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(o)===!1&&(r.add(o),o.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new l1(t),e.set(t,i)),i}}class l1{constructor(t){this.id=r1++,this.code=t,this.usedTimes=0}}function c1(n,t,e,i,o,s,r){const a=new H0,l=new a1,c=new Set,u=[],h=o.logarithmicDepthBuffer,f=o.vertexTextures;let p=o.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,b,R,D,L){const z=D.fog,F=L.geometry,k=S.isMeshStandardMaterial?D.environment:null,V=(S.isMeshStandardMaterial?e:t).get(S.envMap||k),H=V&&V.mapping===Tr?V.image.height:null,K=m[S.type];S.precision!==null&&(p=o.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const tt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ct=tt!==void 0?tt.length:0;let yt=0;F.morphAttributes.position!==void 0&&(yt=1),F.morphAttributes.normal!==void 0&&(yt=2),F.morphAttributes.color!==void 0&&(yt=3);let Bt,j,lt,rt;if(K){const ee=si[K];Bt=ee.vertexShader,j=ee.fragmentShader}else Bt=S.vertexShader,j=S.fragmentShader,l.update(S),lt=l.getVertexShaderID(S),rt=l.getFragmentShaderID(S);const ut=n.getRenderTarget(),Mt=n.state.buffers.depth.getReversed(),$t=L.isInstancedMesh===!0,Nt=L.isBatchedMesh===!0,Gt=!!S.map,ht=!!S.matcap,ft=!!V,N=!!S.aoMap,Ft=!!S.lightMap,vt=!!S.bumpMap,Dt=!!S.normalMap,wt=!!S.displacementMap,Kt=!!S.emissiveMap,It=!!S.metalnessMap,U=!!S.roughnessMap,P=S.anisotropy>0,W=S.clearcoat>0,$=S.dispersion>0,it=S.iridescence>0,et=S.sheen>0,At=S.transmission>0,mt=P&&!!S.anisotropyMap,bt=W&&!!S.clearcoatMap,Jt=W&&!!S.clearcoatNormalMap,St=W&&!!S.clearcoatRoughnessMap,Lt=it&&!!S.iridescenceMap,Xt=it&&!!S.iridescenceThicknessMap,jt=et&&!!S.sheenColorMap,Ot=et&&!!S.sheenRoughnessMap,te=!!S.specularMap,ne=!!S.specularColorMap,fe=!!S.specularIntensityMap,X=At&&!!S.transmissionMap,Rt=At&&!!S.thicknessMap,st=!!S.gradientMap,pt=!!S.alphaMap,Ut=S.alphaTest>0,dt=!!S.alphaHash,Et=!!S.extensions;let ie=zi;S.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(ie=n.toneMapping);const se={shaderID:K,shaderType:S.type,shaderName:S.name,vertexShader:Bt,fragmentShader:j,defines:S.defines,customVertexShaderID:lt,customFragmentShaderID:rt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Nt,batchingColor:Nt&&L._colorsTexture!==null,instancing:$t,instancingColor:$t&&L.instanceColor!==null,instancingMorph:$t&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ut===null?n.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Zo,alphaToCoverage:!!S.alphaToCoverage,map:Gt,matcap:ht,envMap:ft,envMapMode:ft&&V.mapping,envMapCubeUVHeight:H,aoMap:N,lightMap:Ft,bumpMap:vt,normalMap:Dt,displacementMap:f&&wt,emissiveMap:Kt,normalMapObjectSpace:Dt&&S.normalMapType===sh,normalMapTangentSpace:Dt&&S.normalMapType===Ul,metalnessMap:It,roughnessMap:U,anisotropy:P,anisotropyMap:mt,clearcoat:W,clearcoatMap:bt,clearcoatNormalMap:Jt,clearcoatRoughnessMap:St,dispersion:$,iridescence:it,iridescenceMap:Lt,iridescenceThicknessMap:Xt,sheen:et,sheenColorMap:jt,sheenRoughnessMap:Ot,specularMap:te,specularColorMap:ne,specularIntensityMap:fe,transmission:At,transmissionMap:X,thicknessMap:Rt,gradientMap:st,opaque:S.transparent===!1&&S.blending===zo&&S.alphaToCoverage===!1,alphaMap:pt,alphaTest:Ut,alphaHash:dt,combine:S.combine,mapUv:Gt&&x(S.map.channel),aoMapUv:N&&x(S.aoMap.channel),lightMapUv:Ft&&x(S.lightMap.channel),bumpMapUv:vt&&x(S.bumpMap.channel),normalMapUv:Dt&&x(S.normalMap.channel),displacementMapUv:wt&&x(S.displacementMap.channel),emissiveMapUv:Kt&&x(S.emissiveMap.channel),metalnessMapUv:It&&x(S.metalnessMap.channel),roughnessMapUv:U&&x(S.roughnessMap.channel),anisotropyMapUv:mt&&x(S.anisotropyMap.channel),clearcoatMapUv:bt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Jt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Xt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:jt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&x(S.sheenRoughnessMap.channel),specularMapUv:te&&x(S.specularMap.channel),specularColorMapUv:ne&&x(S.specularColorMap.channel),specularIntensityMapUv:fe&&x(S.specularIntensityMap.channel),transmissionMapUv:X&&x(S.transmissionMap.channel),thicknessMapUv:Rt&&x(S.thicknessMap.channel),alphaMapUv:pt&&x(S.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Dt||P),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!F.attributes.uv&&(Gt||pt),fog:!!z,useFog:S.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Mt,skinning:L.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:yt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:ie,decodeVideoTexture:Gt&&S.map.isVideoTexture===!0&&Ce.getTransfer(S.map.colorSpace)===Oe,decodeVideoTextureEmissive:Kt&&S.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(S.emissiveMap.colorSpace)===Oe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===me,flipSided:S.side===gn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Et&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&S.extensions.multiDraw===!0||Nt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return se.vertexUv1s=c.has(1),se.vertexUv2s=c.has(2),se.vertexUv3s=c.has(3),c.clear(),se}function d(S){const b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(const R in S.defines)b.push(R),b.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(v(b,S),y(b,S),b.push(n.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function v(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function y(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){const b=m[S.type];let R;if(b){const D=si[b];R=Kh.clone(D.uniforms)}else R=S.uniforms;return R}function w(S,b){let R;for(let D=0,L=u.length;D<L;D++){const z=u[D];if(z.cacheKey===b){R=z,++R.usedTimes;break}}return R===void 0&&(R=new s1(n,b,S,s),u.push(R)),R}function M(S){if(--S.usedTimes===0){const b=u.indexOf(S);u[b]=u[u.length-1],u.pop(),S.destroy()}}function T(S){l.remove(S)}function E(){l.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:_,acquireProgram:w,releaseProgram:M,releaseShaderCache:T,programs:u,dispose:E}}function u1(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function o(r,a,l){n.get(r)[a]=l}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:o,dispose:s}}function h1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function a0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function l0(){const n=[];let t=0;const e=[],i=[],o=[];function s(){t=0,e.length=0,i.length=0,o.length=0}function r(h,f,p,m,x,g){let d=n[t];return d===void 0?(d={id:h.id,object:h,geometry:f,material:p,groupOrder:m,renderOrder:h.renderOrder,z:x,group:g},n[t]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=p,d.groupOrder=m,d.renderOrder=h.renderOrder,d.z=x,d.group=g),t++,d}function a(h,f,p,m,x,g){const d=r(h,f,p,m,x,g);p.transmission>0?i.push(d):p.transparent===!0?o.push(d):e.push(d)}function l(h,f,p,m,x,g){const d=r(h,f,p,m,x,g);p.transmission>0?i.unshift(d):p.transparent===!0?o.unshift(d):e.unshift(d)}function c(h,f){e.length>1&&e.sort(h||h1),i.length>1&&i.sort(f||a0),o.length>1&&o.sort(f||a0)}function u(){for(let h=t,f=n.length;h<f;h++){const p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:o,init:s,push:a,unshift:l,finish:u,sort:c}}function d1(){let n=new WeakMap;function t(i,o){const s=n.get(i);let r;return s===void 0?(r=new l0,n.set(i,[r])):o>=s.length?(r=new l0,s.push(r)):r=s[o],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function f1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new A,color:new xt};break;case"SpotLight":e={position:new A,direction:new A,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":e={color:new xt,position:new A,halfWidth:new A,halfHeight:new A};break}return n[t.id]=e,e}}}function p1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let m1=0;function g1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function v1(n){const t=new f1,e=p1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new A);const o=new A,s=new Ae,r=new Ae;function a(c){let u=0,h=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,m=0,x=0,g=0,d=0,v=0,y=0,_=0,w=0,M=0,T=0;c.sort(g1);for(let S=0,b=c.length;S<b;S++){const R=c[S],D=R.color,L=R.intensity,z=R.distance,F=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=D.r*L,h+=D.g*L,f+=D.b*L;else if(R.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(R.sh.coefficients[k],L);T++}else if(R.isDirectionalLight){const k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const V=R.shadow,H=e.get(R);H.shadowIntensity=V.intensity,H.shadowBias=V.bias,H.shadowNormalBias=V.normalBias,H.shadowRadius=V.radius,H.shadowMapSize=V.mapSize,i.directionalShadow[p]=H,i.directionalShadowMap[p]=F,i.directionalShadowMatrix[p]=R.shadow.matrix,v++}i.directional[p]=k,p++}else if(R.isSpotLight){const k=t.get(R);k.position.setFromMatrixPosition(R.matrixWorld),k.color.copy(D).multiplyScalar(L),k.distance=z,k.coneCos=Math.cos(R.angle),k.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),k.decay=R.decay,i.spot[x]=k;const V=R.shadow;if(R.map&&(i.spotLightMap[w]=R.map,w++,V.updateMatrices(R),R.castShadow&&M++),i.spotLightMatrix[x]=V.matrix,R.castShadow){const H=e.get(R);H.shadowIntensity=V.intensity,H.shadowBias=V.bias,H.shadowNormalBias=V.normalBias,H.shadowRadius=V.radius,H.shadowMapSize=V.mapSize,i.spotShadow[x]=H,i.spotShadowMap[x]=F,_++}x++}else if(R.isRectAreaLight){const k=t.get(R);k.color.copy(D).multiplyScalar(L),k.halfWidth.set(R.width*.5,0,0),k.halfHeight.set(0,R.height*.5,0),i.rectArea[g]=k,g++}else if(R.isPointLight){const k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),k.distance=R.distance,k.decay=R.decay,R.castShadow){const V=R.shadow,H=e.get(R);H.shadowIntensity=V.intensity,H.shadowBias=V.bias,H.shadowNormalBias=V.normalBias,H.shadowRadius=V.radius,H.shadowMapSize=V.mapSize,H.shadowCameraNear=V.camera.near,H.shadowCameraFar=V.camera.far,i.pointShadow[m]=H,i.pointShadowMap[m]=F,i.pointShadowMatrix[m]=R.shadow.matrix,y++}i.point[m]=k,m++}else if(R.isHemisphereLight){const k=t.get(R);k.skyColor.copy(R.color).multiplyScalar(L),k.groundColor.copy(R.groundColor).multiplyScalar(L),i.hemi[d]=k,d++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Vt.LTC_FLOAT_1,i.rectAreaLTC2=Vt.LTC_FLOAT_2):(i.rectAreaLTC1=Vt.LTC_HALF_1,i.rectAreaLTC2=Vt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const E=i.hash;(E.directionalLength!==p||E.pointLength!==m||E.spotLength!==x||E.rectAreaLength!==g||E.hemiLength!==d||E.numDirectionalShadows!==v||E.numPointShadows!==y||E.numSpotShadows!==_||E.numSpotMaps!==w||E.numLightProbes!==T)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=d,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=_+w-M,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=T,E.directionalLength=p,E.pointLength=m,E.spotLength=x,E.rectAreaLength=g,E.hemiLength=d,E.numDirectionalShadows=v,E.numPointShadows=y,E.numSpotShadows=_,E.numSpotMaps=w,E.numLightProbes=T,i.version=m1++)}function l(c,u){let h=0,f=0,p=0,m=0,x=0;const g=u.matrixWorldInverse;for(let d=0,v=c.length;d<v;d++){const y=c[d];if(y.isDirectionalLight){const _=i.directional[h];_.direction.setFromMatrixPosition(y.matrixWorld),o.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(o),_.direction.transformDirection(g),h++}else if(y.isSpotLight){const _=i.spot[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(y.matrixWorld),o.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(o),_.direction.transformDirection(g),p++}else if(y.isRectAreaLight){const _=i.rectArea[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),r.identity(),s.copy(y.matrixWorld),s.premultiply(g),r.extractRotation(s),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),m++}else if(y.isPointLight){const _=i.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){const _=i.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function c0(n){const t=new v1(n),e=[],i=[];function o(u){c.camera=u,e.length=0,i.length=0}function s(u){e.push(u)}function r(u){i.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:o,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:r}}function _1(n){let t=new WeakMap;function e(o,s=0){const r=t.get(o);let a;return r===void 0?(a=new c0(n),t.set(o,[a])):s>=r.length?(a=new c0(n),r.push(a)):a=r[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const x1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y1=`uniform sampler2D shadow_pass;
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
}`;function M1(n,t,e){let i=new Ol;const o=new _t,s=new _t,r=new Ie,a=new Wd({depthPacking:oh}),l=new Hd,c={},u=e.maxTextureSize,h={[ti]:gn,[gn]:ti,[me]:me},f=new Ge({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:x1,fragmentShader:y1}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const m=new we;m.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new B(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=E0;let d=this.type;this.render=function(M,T,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;const S=n.getRenderTarget(),b=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Ni),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const L=d!==_i&&this.type===_i,z=d===_i&&this.type!==_i;for(let F=0,k=M.length;F<k;F++){const V=M[F],H=V.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;o.copy(H.mapSize);const K=H.getFrameExtents();if(o.multiply(K),s.copy(H.mapSize),(o.x>u||o.y>u)&&(o.x>u&&(s.x=Math.floor(u/K.x),o.x=s.x*K.x,H.mapSize.x=s.x),o.y>u&&(s.y=Math.floor(u/K.y),o.y=s.y*K.y,H.mapSize.y=s.y)),H.map===null||L===!0||z===!0){const ct=this.type!==_i?{minFilter:wn,magFilter:wn}:{};H.map!==null&&H.map.dispose(),H.map=new bi(o.x,o.y,ct),H.map.texture.name=V.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();const tt=H.getViewportCount();for(let ct=0;ct<tt;ct++){const yt=H.getViewport(ct);r.set(s.x*yt.x,s.y*yt.y,s.x*yt.z,s.y*yt.w),D.viewport(r),H.updateMatrices(V,ct),i=H.getFrustum(),_(T,E,H.camera,V,this.type)}H.isPointLightShadow!==!0&&this.type===_i&&v(H,E),H.needsUpdate=!1}d=this.type,g.needsUpdate=!1,n.setRenderTarget(S,b,R)};function v(M,T){const E=t.update(x);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new bi(o.x,o.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(T,null,E,f,x,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(T,null,E,p,x,null)}function y(M,T,E,S){let b=null;const R=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(R!==void 0)b=R;else if(b=E.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const D=b.uuid,L=T.uuid;let z=c[D];z===void 0&&(z={},c[D]=z);let F=z[L];F===void 0&&(F=b.clone(),z[L]=F,T.addEventListener("dispose",w)),b=F}if(b.visible=T.visible,b.wireframe=T.wireframe,S===_i?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:h[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,E.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const D=n.properties.get(b);D.light=E}return b}function _(M,T,E,S,b){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&b===_i)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);const L=t.update(M),z=M.material;if(Array.isArray(z)){const F=L.groups;for(let k=0,V=F.length;k<V;k++){const H=F[k],K=z[H.materialIndex];if(K&&K.visible){const tt=y(M,K,S,b);M.onBeforeShadow(n,M,T,E,L,tt,H),n.renderBufferDirect(E,null,L,tt,M,H),M.onAfterShadow(n,M,T,E,L,tt,H)}}}else if(z.visible){const F=y(M,z,S,b);M.onBeforeShadow(n,M,T,E,L,F,null),n.renderBufferDirect(E,null,L,F,M,null),M.onAfterShadow(n,M,T,E,L,F,null)}}const D=M.children;for(let L=0,z=D.length;L<z;L++)_(D[L],T,E,S,b)}function w(M){M.target.removeEventListener("dispose",w);for(const E in c){const S=c[E],b=M.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}const w1={[Ua]:Na,[za]:Ba,[Oa]:ka,[Wo]:Fa,[Na]:Ua,[Ba]:za,[ka]:Oa,[Fa]:Wo};function S1(n,t){function e(){let X=!1;const Rt=new Ie;let st=null;const pt=new Ie(0,0,0,0);return{setMask:function(Ut){st!==Ut&&!X&&(n.colorMask(Ut,Ut,Ut,Ut),st=Ut)},setLocked:function(Ut){X=Ut},setClear:function(Ut,dt,Et,ie,se){se===!0&&(Ut*=ie,dt*=ie,Et*=ie),Rt.set(Ut,dt,Et,ie),pt.equals(Rt)===!1&&(n.clearColor(Ut,dt,Et,ie),pt.copy(Rt))},reset:function(){X=!1,st=null,pt.set(-1,0,0,0)}}}function i(){let X=!1,Rt=!1,st=null,pt=null,Ut=null;return{setReversed:function(dt){if(Rt!==dt){const Et=t.get("EXT_clip_control");Rt?Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT):Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT);const ie=Ut;Ut=null,this.setClear(ie)}Rt=dt},getReversed:function(){return Rt},setTest:function(dt){dt?ut(n.DEPTH_TEST):Mt(n.DEPTH_TEST)},setMask:function(dt){st!==dt&&!X&&(n.depthMask(dt),st=dt)},setFunc:function(dt){if(Rt&&(dt=w1[dt]),pt!==dt){switch(dt){case Ua:n.depthFunc(n.NEVER);break;case Na:n.depthFunc(n.ALWAYS);break;case za:n.depthFunc(n.LESS);break;case Wo:n.depthFunc(n.LEQUAL);break;case Oa:n.depthFunc(n.EQUAL);break;case Fa:n.depthFunc(n.GEQUAL);break;case Ba:n.depthFunc(n.GREATER);break;case ka:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pt=dt}},setLocked:function(dt){X=dt},setClear:function(dt){Ut!==dt&&(Rt&&(dt=1-dt),n.clearDepth(dt),Ut=dt)},reset:function(){X=!1,st=null,pt=null,Ut=null,Rt=!1}}}function o(){let X=!1,Rt=null,st=null,pt=null,Ut=null,dt=null,Et=null,ie=null,se=null;return{setTest:function(ee){X||(ee?ut(n.STENCIL_TEST):Mt(n.STENCIL_TEST))},setMask:function(ee){Rt!==ee&&!X&&(n.stencilMask(ee),Rt=ee)},setFunc:function(ee,ge,Wt){(st!==ee||pt!==ge||Ut!==Wt)&&(n.stencilFunc(ee,ge,Wt),st=ee,pt=ge,Ut=Wt)},setOp:function(ee,ge,Wt){(dt!==ee||Et!==ge||ie!==Wt)&&(n.stencilOp(ee,ge,Wt),dt=ee,Et=ge,ie=Wt)},setLocked:function(ee){X=ee},setClear:function(ee){se!==ee&&(n.clearStencil(ee),se=ee)},reset:function(){X=!1,Rt=null,st=null,pt=null,Ut=null,dt=null,Et=null,ie=null,se=null}}}const s=new e,r=new i,a=new o,l=new WeakMap,c=new WeakMap;let u={},h={},f=new WeakMap,p=[],m=null,x=!1,g=null,d=null,v=null,y=null,_=null,w=null,M=null,T=new xt(0,0,0),E=0,S=!1,b=null,R=null,D=null,L=null,z=null;const F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,V=0;const H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(H)[1]),k=V>=1):H.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),k=V>=2);let K=null,tt={};const ct=n.getParameter(n.SCISSOR_BOX),yt=n.getParameter(n.VIEWPORT),Bt=new Ie().fromArray(ct),j=new Ie().fromArray(yt);function lt(X,Rt,st,pt){const Ut=new Uint8Array(4),dt=n.createTexture();n.bindTexture(X,dt),n.texParameteri(X,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(X,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Et=0;Et<st;Et++)X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?n.texImage3D(Rt,0,n.RGBA,1,1,pt,0,n.RGBA,n.UNSIGNED_BYTE,Ut):n.texImage2D(Rt+Et,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ut);return dt}const rt={};rt[n.TEXTURE_2D]=lt(n.TEXTURE_2D,n.TEXTURE_2D,1),rt[n.TEXTURE_CUBE_MAP]=lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[n.TEXTURE_2D_ARRAY]=lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),rt[n.TEXTURE_3D]=lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ut(n.DEPTH_TEST),r.setFunc(Wo),vt(!1),Dt(Ql),ut(n.CULL_FACE),N(Ni);function ut(X){u[X]!==!0&&(n.enable(X),u[X]=!0)}function Mt(X){u[X]!==!1&&(n.disable(X),u[X]=!1)}function $t(X,Rt){return h[X]!==Rt?(n.bindFramebuffer(X,Rt),h[X]=Rt,X===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Rt),X===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Rt),!0):!1}function Nt(X,Rt){let st=p,pt=!1;if(X){st=f.get(Rt),st===void 0&&(st=[],f.set(Rt,st));const Ut=X.textures;if(st.length!==Ut.length||st[0]!==n.COLOR_ATTACHMENT0){for(let dt=0,Et=Ut.length;dt<Et;dt++)st[dt]=n.COLOR_ATTACHMENT0+dt;st.length=Ut.length,pt=!0}}else st[0]!==n.BACK&&(st[0]=n.BACK,pt=!0);pt&&n.drawBuffers(st)}function Gt(X){return m!==X?(n.useProgram(X),m=X,!0):!1}const ht={[Qi]:n.FUNC_ADD,[Iu]:n.FUNC_SUBTRACT,[Du]:n.FUNC_REVERSE_SUBTRACT};ht[Lu]=n.MIN,ht[Uu]=n.MAX;const ft={[Nu]:n.ZERO,[zu]:n.ONE,[Ou]:n.SRC_COLOR,[Da]:n.SRC_ALPHA,[Hu]:n.SRC_ALPHA_SATURATE,[Gu]:n.DST_COLOR,[Bu]:n.DST_ALPHA,[Fu]:n.ONE_MINUS_SRC_COLOR,[La]:n.ONE_MINUS_SRC_ALPHA,[Wu]:n.ONE_MINUS_DST_COLOR,[ku]:n.ONE_MINUS_DST_ALPHA,[Vu]:n.CONSTANT_COLOR,[Xu]:n.ONE_MINUS_CONSTANT_COLOR,[Yu]:n.CONSTANT_ALPHA,[Zu]:n.ONE_MINUS_CONSTANT_ALPHA};function N(X,Rt,st,pt,Ut,dt,Et,ie,se,ee){if(X===Ni){x===!0&&(Mt(n.BLEND),x=!1);return}if(x===!1&&(ut(n.BLEND),x=!0),X!==Cu){if(X!==g||ee!==S){if((d!==Qi||_!==Qi)&&(n.blendEquation(n.FUNC_ADD),d=Qi,_=Qi),ee)switch(X){case zo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ci:n.blendFunc(n.ONE,n.ONE);break;case tc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ec:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case zo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ci:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case tc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ec:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}v=null,y=null,w=null,M=null,T.set(0,0,0),E=0,g=X,S=ee}return}Ut=Ut||Rt,dt=dt||st,Et=Et||pt,(Rt!==d||Ut!==_)&&(n.blendEquationSeparate(ht[Rt],ht[Ut]),d=Rt,_=Ut),(st!==v||pt!==y||dt!==w||Et!==M)&&(n.blendFuncSeparate(ft[st],ft[pt],ft[dt],ft[Et]),v=st,y=pt,w=dt,M=Et),(ie.equals(T)===!1||se!==E)&&(n.blendColor(ie.r,ie.g,ie.b,se),T.copy(ie),E=se),g=X,S=!1}function Ft(X,Rt){X.side===me?Mt(n.CULL_FACE):ut(n.CULL_FACE);let st=X.side===gn;Rt&&(st=!st),vt(st),X.blending===zo&&X.transparent===!1?N(Ni):N(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),r.setFunc(X.depthFunc),r.setTest(X.depthTest),r.setMask(X.depthWrite),s.setMask(X.colorWrite);const pt=X.stencilWrite;a.setTest(pt),pt&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Kt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?ut(n.SAMPLE_ALPHA_TO_COVERAGE):Mt(n.SAMPLE_ALPHA_TO_COVERAGE)}function vt(X){b!==X&&(X?n.frontFace(n.CW):n.frontFace(n.CCW),b=X)}function Dt(X){X!==Ru?(ut(n.CULL_FACE),X!==R&&(X===Ql?n.cullFace(n.BACK):X===Pu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Mt(n.CULL_FACE),R=X}function wt(X){X!==D&&(k&&n.lineWidth(X),D=X)}function Kt(X,Rt,st){X?(ut(n.POLYGON_OFFSET_FILL),(L!==Rt||z!==st)&&(n.polygonOffset(Rt,st),L=Rt,z=st)):Mt(n.POLYGON_OFFSET_FILL)}function It(X){X?ut(n.SCISSOR_TEST):Mt(n.SCISSOR_TEST)}function U(X){X===void 0&&(X=n.TEXTURE0+F-1),K!==X&&(n.activeTexture(X),K=X)}function P(X,Rt,st){st===void 0&&(K===null?st=n.TEXTURE0+F-1:st=K);let pt=tt[st];pt===void 0&&(pt={type:void 0,texture:void 0},tt[st]=pt),(pt.type!==X||pt.texture!==Rt)&&(K!==st&&(n.activeTexture(st),K=st),n.bindTexture(X,Rt||rt[X]),pt.type=X,pt.texture=Rt)}function W(){const X=tt[K];X!==void 0&&X.type!==void 0&&(n.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function $(){try{n.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function it(){try{n.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function et(){try{n.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function At(){try{n.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function mt(){try{n.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function bt(){try{n.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Jt(){try{n.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function St(){try{n.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Lt(){try{n.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Xt(){try{n.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function jt(X){Bt.equals(X)===!1&&(n.scissor(X.x,X.y,X.z,X.w),Bt.copy(X))}function Ot(X){j.equals(X)===!1&&(n.viewport(X.x,X.y,X.z,X.w),j.copy(X))}function te(X,Rt){let st=c.get(Rt);st===void 0&&(st=new WeakMap,c.set(Rt,st));let pt=st.get(X);pt===void 0&&(pt=n.getUniformBlockIndex(Rt,X.name),st.set(X,pt))}function ne(X,Rt){const pt=c.get(Rt).get(X);l.get(Rt)!==pt&&(n.uniformBlockBinding(Rt,pt,X.__bindingPointIndex),l.set(Rt,pt))}function fe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},K=null,tt={},h={},f=new WeakMap,p=[],m=null,x=!1,g=null,d=null,v=null,y=null,_=null,w=null,M=null,T=new xt(0,0,0),E=0,S=!1,b=null,R=null,D=null,L=null,z=null,Bt.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:ut,disable:Mt,bindFramebuffer:$t,drawBuffers:Nt,useProgram:Gt,setBlending:N,setMaterial:Ft,setFlipSided:vt,setCullFace:Dt,setLineWidth:wt,setPolygonOffset:Kt,setScissorTest:It,activeTexture:U,bindTexture:P,unbindTexture:W,compressedTexImage2D:$,compressedTexImage3D:it,texImage2D:Lt,texImage3D:Xt,updateUBOMapping:te,uniformBlockBinding:ne,texStorage2D:Jt,texStorage3D:St,texSubImage2D:et,texSubImage3D:At,compressedTexSubImage2D:mt,compressedTexSubImage3D:bt,scissor:jt,viewport:Ot,reset:fe}}function b1(n,t,e,i,o,s,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _t,u=new WeakMap;let h;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(U,P){return p?new OffscreenCanvas(U,P):mr("canvas")}function x(U,P,W){let $=1;const it=It(U);if((it.width>W||it.height>W)&&($=W/Math.max(it.width,it.height)),$<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const et=Math.floor($*it.width),At=Math.floor($*it.height);h===void 0&&(h=m(et,At));const mt=P?m(et,At):h;return mt.width=et,mt.height=At,mt.getContext("2d").drawImage(U,0,0,et,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+et+"x"+At+")."),mt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),U;return U}function g(U){return U.generateMipmaps}function d(U){n.generateMipmap(U)}function v(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(U,P,W,$,it=!1){if(U!==null){if(n[U]!==void 0)return n[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let et=P;if(P===n.RED&&(W===n.FLOAT&&(et=n.R32F),W===n.HALF_FLOAT&&(et=n.R16F),W===n.UNSIGNED_BYTE&&(et=n.R8)),P===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(et=n.R8UI),W===n.UNSIGNED_SHORT&&(et=n.R16UI),W===n.UNSIGNED_INT&&(et=n.R32UI),W===n.BYTE&&(et=n.R8I),W===n.SHORT&&(et=n.R16I),W===n.INT&&(et=n.R32I)),P===n.RG&&(W===n.FLOAT&&(et=n.RG32F),W===n.HALF_FLOAT&&(et=n.RG16F),W===n.UNSIGNED_BYTE&&(et=n.RG8)),P===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(et=n.RG8UI),W===n.UNSIGNED_SHORT&&(et=n.RG16UI),W===n.UNSIGNED_INT&&(et=n.RG32UI),W===n.BYTE&&(et=n.RG8I),W===n.SHORT&&(et=n.RG16I),W===n.INT&&(et=n.RG32I)),P===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(et=n.RGB8UI),W===n.UNSIGNED_SHORT&&(et=n.RGB16UI),W===n.UNSIGNED_INT&&(et=n.RGB32UI),W===n.BYTE&&(et=n.RGB8I),W===n.SHORT&&(et=n.RGB16I),W===n.INT&&(et=n.RGB32I)),P===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(et=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(et=n.RGBA16UI),W===n.UNSIGNED_INT&&(et=n.RGBA32UI),W===n.BYTE&&(et=n.RGBA8I),W===n.SHORT&&(et=n.RGBA16I),W===n.INT&&(et=n.RGBA32I)),P===n.RGB&&W===n.UNSIGNED_INT_5_9_9_9_REV&&(et=n.RGB9_E5),P===n.RGBA){const At=it?fr:Ce.getTransfer($);W===n.FLOAT&&(et=n.RGBA32F),W===n.HALF_FLOAT&&(et=n.RGBA16F),W===n.UNSIGNED_BYTE&&(et=At===Oe?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(et=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(et=n.RGB5_A1)}return(et===n.R16F||et===n.R32F||et===n.RG16F||et===n.RG32F||et===n.RGBA16F||et===n.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function _(U,P){let W;return U?P===null||P===oo||P===Xo?W=n.DEPTH24_STENCIL8:P===ri?W=n.DEPTH32F_STENCIL8:P===ms&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===oo||P===Xo?W=n.DEPTH_COMPONENT24:P===ri?W=n.DEPTH_COMPONENT32F:P===ms&&(W=n.DEPTH_COMPONENT16),W}function w(U,P){return g(U)===!0||U.isFramebufferTexture&&U.minFilter!==wn&&U.minFilter!==Rn?Math.log2(Math.max(P.width,P.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?P.mipmaps.length:1}function M(U){const P=U.target;P.removeEventListener("dispose",M),E(P),P.isVideoTexture&&u.delete(P)}function T(U){const P=U.target;P.removeEventListener("dispose",T),b(P)}function E(U){const P=i.get(U);if(P.__webglInit===void 0)return;const W=U.source,$=f.get(W);if($){const it=$[P.__cacheKey];it.usedTimes--,it.usedTimes===0&&S(U),Object.keys($).length===0&&f.delete(W)}i.remove(U)}function S(U){const P=i.get(U);n.deleteTexture(P.__webglTexture);const W=U.source,$=f.get(W);delete $[P.__cacheKey],r.memory.textures--}function b(U){const P=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(P.__webglFramebuffer[$]))for(let it=0;it<P.__webglFramebuffer[$].length;it++)n.deleteFramebuffer(P.__webglFramebuffer[$][it]);else n.deleteFramebuffer(P.__webglFramebuffer[$]);P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer[$])}else{if(Array.isArray(P.__webglFramebuffer))for(let $=0;$<P.__webglFramebuffer.length;$++)n.deleteFramebuffer(P.__webglFramebuffer[$]);else n.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&n.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let $=0;$<P.__webglColorRenderbuffer.length;$++)P.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(P.__webglColorRenderbuffer[$]);P.__webglDepthRenderbuffer&&n.deleteRenderbuffer(P.__webglDepthRenderbuffer)}const W=U.textures;for(let $=0,it=W.length;$<it;$++){const et=i.get(W[$]);et.__webglTexture&&(n.deleteTexture(et.__webglTexture),r.memory.textures--),i.remove(W[$])}i.remove(U)}let R=0;function D(){R=0}function L(){const U=R;return U>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+o.maxTextures),R+=1,U}function z(U){const P=[];return P.push(U.wrapS),P.push(U.wrapT),P.push(U.wrapR||0),P.push(U.magFilter),P.push(U.minFilter),P.push(U.anisotropy),P.push(U.internalFormat),P.push(U.format),P.push(U.type),P.push(U.generateMipmaps),P.push(U.premultiplyAlpha),P.push(U.flipY),P.push(U.unpackAlignment),P.push(U.colorSpace),P.join()}function F(U,P){const W=i.get(U);if(U.isVideoTexture&&wt(U),U.isRenderTargetTexture===!1&&U.version>0&&W.__version!==U.version){const $=U.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(W,U,P);return}}e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+P)}function k(U,P){const W=i.get(U);if(U.version>0&&W.__version!==U.version){j(W,U,P);return}e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+P)}function V(U,P){const W=i.get(U);if(U.version>0&&W.__version!==U.version){j(W,U,P);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+P)}function H(U,P){const W=i.get(U);if(U.version>0&&W.__version!==U.version){lt(W,U,P);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+P)}const K={[ei]:n.REPEAT,[Qn]:n.CLAMP_TO_EDGE,[Ha]:n.MIRRORED_REPEAT},tt={[wn]:n.NEAREST,[nh]:n.NEAREST_MIPMAP_NEAREST,[Ms]:n.NEAREST_MIPMAP_LINEAR,[Rn]:n.LINEAR,[Or]:n.LINEAR_MIPMAP_NEAREST,[no]:n.LINEAR_MIPMAP_LINEAR},ct={[rh]:n.NEVER,[dh]:n.ALWAYS,[ah]:n.LESS,[k0]:n.LEQUAL,[lh]:n.EQUAL,[hh]:n.GEQUAL,[ch]:n.GREATER,[uh]:n.NOTEQUAL};function yt(U,P){if(P.type===ri&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===Rn||P.magFilter===Or||P.magFilter===Ms||P.magFilter===no||P.minFilter===Rn||P.minFilter===Or||P.minFilter===Ms||P.minFilter===no)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,K[P.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,K[P.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,K[P.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,tt[P.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,tt[P.minFilter]),P.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,ct[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===wn||P.minFilter!==Ms&&P.minFilter!==no||P.type===ri&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");n.texParameterf(U,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,o.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function Bt(U,P){let W=!1;U.__webglInit===void 0&&(U.__webglInit=!0,P.addEventListener("dispose",M));const $=P.source;let it=f.get($);it===void 0&&(it={},f.set($,it));const et=z(P);if(et!==U.__cacheKey){it[et]===void 0&&(it[et]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,W=!0),it[et].usedTimes++;const At=it[U.__cacheKey];At!==void 0&&(it[U.__cacheKey].usedTimes--,At.usedTimes===0&&S(P)),U.__cacheKey=et,U.__webglTexture=it[et].texture}return W}function j(U,P,W){let $=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&($=n.TEXTURE_3D);const it=Bt(U,P),et=P.source;e.bindTexture($,U.__webglTexture,n.TEXTURE0+W);const At=i.get(et);if(et.version!==At.__version||it===!0){e.activeTexture(n.TEXTURE0+W);const mt=Ce.getPrimaries(Ce.workingColorSpace),bt=P.colorSpace===Ui?null:Ce.getPrimaries(P.colorSpace),Jt=P.colorSpace===Ui||mt===bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let St=x(P.image,!1,o.maxTextureSize);St=Kt(P,St);const Lt=s.convert(P.format,P.colorSpace),Xt=s.convert(P.type);let jt=y(P.internalFormat,Lt,Xt,P.colorSpace,P.isVideoTexture);yt($,P);let Ot;const te=P.mipmaps,ne=P.isVideoTexture!==!0,fe=At.__version===void 0||it===!0,X=et.dataReady,Rt=w(P,St);if(P.isDepthTexture)jt=_(P.format===Yo,P.type),fe&&(ne?e.texStorage2D(n.TEXTURE_2D,1,jt,St.width,St.height):e.texImage2D(n.TEXTURE_2D,0,jt,St.width,St.height,0,Lt,Xt,null));else if(P.isDataTexture)if(te.length>0){ne&&fe&&e.texStorage2D(n.TEXTURE_2D,Rt,jt,te[0].width,te[0].height);for(let st=0,pt=te.length;st<pt;st++)Ot=te[st],ne?X&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,Ot.width,Ot.height,Lt,Xt,Ot.data):e.texImage2D(n.TEXTURE_2D,st,jt,Ot.width,Ot.height,0,Lt,Xt,Ot.data);P.generateMipmaps=!1}else ne?(fe&&e.texStorage2D(n.TEXTURE_2D,Rt,jt,St.width,St.height),X&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,St.width,St.height,Lt,Xt,St.data)):e.texImage2D(n.TEXTURE_2D,0,jt,St.width,St.height,0,Lt,Xt,St.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){ne&&fe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Rt,jt,te[0].width,te[0].height,St.depth);for(let st=0,pt=te.length;st<pt;st++)if(Ot=te[st],P.format!==Pn)if(Lt!==null)if(ne){if(X)if(P.layerUpdates.size>0){const Ut=Bc(Ot.width,Ot.height,P.format,P.type);for(const dt of P.layerUpdates){const Et=Ot.data.subarray(dt*Ut/Ot.data.BYTES_PER_ELEMENT,(dt+1)*Ut/Ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,dt,Ot.width,Ot.height,1,Lt,Et)}P.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,Ot.width,Ot.height,St.depth,Lt,Ot.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,st,jt,Ot.width,Ot.height,St.depth,0,Ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?X&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,Ot.width,Ot.height,St.depth,Lt,Xt,Ot.data):e.texImage3D(n.TEXTURE_2D_ARRAY,st,jt,Ot.width,Ot.height,St.depth,0,Lt,Xt,Ot.data)}else{ne&&fe&&e.texStorage2D(n.TEXTURE_2D,Rt,jt,te[0].width,te[0].height);for(let st=0,pt=te.length;st<pt;st++)Ot=te[st],P.format!==Pn?Lt!==null?ne?X&&e.compressedTexSubImage2D(n.TEXTURE_2D,st,0,0,Ot.width,Ot.height,Lt,Ot.data):e.compressedTexImage2D(n.TEXTURE_2D,st,jt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?X&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,Ot.width,Ot.height,Lt,Xt,Ot.data):e.texImage2D(n.TEXTURE_2D,st,jt,Ot.width,Ot.height,0,Lt,Xt,Ot.data)}else if(P.isDataArrayTexture)if(ne){if(fe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Rt,jt,St.width,St.height,St.depth),X)if(P.layerUpdates.size>0){const st=Bc(St.width,St.height,P.format,P.type);for(const pt of P.layerUpdates){const Ut=St.data.subarray(pt*st/St.data.BYTES_PER_ELEMENT,(pt+1)*st/St.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,pt,St.width,St.height,1,Lt,Xt,Ut)}P.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,St.width,St.height,St.depth,Lt,Xt,St.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,jt,St.width,St.height,St.depth,0,Lt,Xt,St.data);else if(P.isData3DTexture)ne?(fe&&e.texStorage3D(n.TEXTURE_3D,Rt,jt,St.width,St.height,St.depth),X&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,St.width,St.height,St.depth,Lt,Xt,St.data)):e.texImage3D(n.TEXTURE_3D,0,jt,St.width,St.height,St.depth,0,Lt,Xt,St.data);else if(P.isFramebufferTexture){if(fe)if(ne)e.texStorage2D(n.TEXTURE_2D,Rt,jt,St.width,St.height);else{let st=St.width,pt=St.height;for(let Ut=0;Ut<Rt;Ut++)e.texImage2D(n.TEXTURE_2D,Ut,jt,st,pt,0,Lt,Xt,null),st>>=1,pt>>=1}}else if(te.length>0){if(ne&&fe){const st=It(te[0]);e.texStorage2D(n.TEXTURE_2D,Rt,jt,st.width,st.height)}for(let st=0,pt=te.length;st<pt;st++)Ot=te[st],ne?X&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,Lt,Xt,Ot):e.texImage2D(n.TEXTURE_2D,st,jt,Lt,Xt,Ot);P.generateMipmaps=!1}else if(ne){if(fe){const st=It(St);e.texStorage2D(n.TEXTURE_2D,Rt,jt,st.width,st.height)}X&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Lt,Xt,St)}else e.texImage2D(n.TEXTURE_2D,0,jt,Lt,Xt,St);g(P)&&d($),At.__version=et.version,P.onUpdate&&P.onUpdate(P)}U.__version=P.version}function lt(U,P,W){if(P.image.length!==6)return;const $=Bt(U,P),it=P.source;e.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+W);const et=i.get(it);if(it.version!==et.__version||$===!0){e.activeTexture(n.TEXTURE0+W);const At=Ce.getPrimaries(Ce.workingColorSpace),mt=P.colorSpace===Ui?null:Ce.getPrimaries(P.colorSpace),bt=P.colorSpace===Ui||At===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);const Jt=P.isCompressedTexture||P.image[0].isCompressedTexture,St=P.image[0]&&P.image[0].isDataTexture,Lt=[];for(let pt=0;pt<6;pt++)!Jt&&!St?Lt[pt]=x(P.image[pt],!0,o.maxCubemapSize):Lt[pt]=St?P.image[pt].image:P.image[pt],Lt[pt]=Kt(P,Lt[pt]);const Xt=Lt[0],jt=s.convert(P.format,P.colorSpace),Ot=s.convert(P.type),te=y(P.internalFormat,jt,Ot,P.colorSpace),ne=P.isVideoTexture!==!0,fe=et.__version===void 0||$===!0,X=it.dataReady;let Rt=w(P,Xt);yt(n.TEXTURE_CUBE_MAP,P);let st;if(Jt){ne&&fe&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Rt,te,Xt.width,Xt.height);for(let pt=0;pt<6;pt++){st=Lt[pt].mipmaps;for(let Ut=0;Ut<st.length;Ut++){const dt=st[Ut];P.format!==Pn?jt!==null?ne?X&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ut,0,0,dt.width,dt.height,jt,dt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ut,te,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ne?X&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ut,0,0,dt.width,dt.height,jt,Ot,dt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ut,te,dt.width,dt.height,0,jt,Ot,dt.data)}}}else{if(st=P.mipmaps,ne&&fe){st.length>0&&Rt++;const pt=It(Lt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Rt,te,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(St){ne?X&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,Lt[pt].width,Lt[pt].height,jt,Ot,Lt[pt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,te,Lt[pt].width,Lt[pt].height,0,jt,Ot,Lt[pt].data);for(let Ut=0;Ut<st.length;Ut++){const Et=st[Ut].image[pt].image;ne?X&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ut+1,0,0,Et.width,Et.height,jt,Ot,Et.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ut+1,te,Et.width,Et.height,0,jt,Ot,Et.data)}}else{ne?X&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,jt,Ot,Lt[pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,te,jt,Ot,Lt[pt]);for(let Ut=0;Ut<st.length;Ut++){const dt=st[Ut];ne?X&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ut+1,0,0,jt,Ot,dt.image[pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ut+1,te,jt,Ot,dt.image[pt])}}}g(P)&&d(n.TEXTURE_CUBE_MAP),et.__version=it.version,P.onUpdate&&P.onUpdate(P)}U.__version=P.version}function rt(U,P,W,$,it,et){const At=s.convert(W.format,W.colorSpace),mt=s.convert(W.type),bt=y(W.internalFormat,At,mt,W.colorSpace),Jt=i.get(P),St=i.get(W);if(St.__renderTarget=P,!Jt.__hasExternalTextures){const Lt=Math.max(1,P.width>>et),Xt=Math.max(1,P.height>>et);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,et,bt,Lt,Xt,P.depth,0,At,mt,null):e.texImage2D(it,et,bt,Lt,Xt,0,At,mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,U),Dt(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,it,St.__webglTexture,0,vt(P)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,it,St.__webglTexture,et),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ut(U,P,W){if(n.bindRenderbuffer(n.RENDERBUFFER,U),P.depthBuffer){const $=P.depthTexture,it=$&&$.isDepthTexture?$.type:null,et=_(P.stencilBuffer,it),At=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=vt(P);Dt(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,mt,et,P.width,P.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,mt,et,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,et,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,At,n.RENDERBUFFER,U)}else{const $=P.textures;for(let it=0;it<$.length;it++){const et=$[it],At=s.convert(et.format,et.colorSpace),mt=s.convert(et.type),bt=y(et.internalFormat,At,mt,et.colorSpace),Jt=vt(P);W&&Dt(P)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Jt,bt,P.width,P.height):Dt(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Jt,bt,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,bt,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Mt(U,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,U),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=i.get(P.depthTexture);$.__renderTarget=P,(!$.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),F(P.depthTexture,0);const it=$.__webglTexture,et=vt(P);if(P.depthTexture.format===Oo)Dt(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0);else if(P.depthTexture.format===Yo)Dt(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function $t(U){const P=i.get(U),W=U.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==U.depthTexture){const $=U.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),$){const it=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,$.removeEventListener("dispose",it)};$.addEventListener("dispose",it),P.__depthDisposeCallback=it}P.__boundDepthTexture=$}if(U.depthTexture&&!P.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Mt(P.__webglFramebuffer,U)}else if(W){P.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[$]),P.__webglDepthbuffer[$]===void 0)P.__webglDepthbuffer[$]=n.createRenderbuffer(),ut(P.__webglDepthbuffer[$],U,!1);else{const it=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=P.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,et),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,et)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=n.createRenderbuffer(),ut(P.__webglDepthbuffer,U,!1);else{const $=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=P.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,it),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,it)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Nt(U,P,W){const $=i.get(U);P!==void 0&&rt($.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&$t(U)}function Gt(U){const P=U.texture,W=i.get(U),$=i.get(P);U.addEventListener("dispose",T);const it=U.textures,et=U.isWebGLCubeRenderTarget===!0,At=it.length>1;if(At||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=P.version,r.memory.textures++),et){W.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(P.mipmaps&&P.mipmaps.length>0){W.__webglFramebuffer[mt]=[];for(let bt=0;bt<P.mipmaps.length;bt++)W.__webglFramebuffer[mt][bt]=n.createFramebuffer()}else W.__webglFramebuffer[mt]=n.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){W.__webglFramebuffer=[];for(let mt=0;mt<P.mipmaps.length;mt++)W.__webglFramebuffer[mt]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(At)for(let mt=0,bt=it.length;mt<bt;mt++){const Jt=i.get(it[mt]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=n.createTexture(),r.memory.textures++)}if(U.samples>0&&Dt(U)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let mt=0;mt<it.length;mt++){const bt=it[mt];W.__webglColorRenderbuffer[mt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[mt]);const Jt=s.convert(bt.format,bt.colorSpace),St=s.convert(bt.type),Lt=y(bt.internalFormat,Jt,St,bt.colorSpace,U.isXRRenderTarget===!0),Xt=vt(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,Xt,Lt,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,W.__webglColorRenderbuffer[mt])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),ut(W.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(et){e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),yt(n.TEXTURE_CUBE_MAP,P);for(let mt=0;mt<6;mt++)if(P.mipmaps&&P.mipmaps.length>0)for(let bt=0;bt<P.mipmaps.length;bt++)rt(W.__webglFramebuffer[mt][bt],U,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,bt);else rt(W.__webglFramebuffer[mt],U,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);g(P)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let mt=0,bt=it.length;mt<bt;mt++){const Jt=it[mt],St=i.get(Jt);e.bindTexture(n.TEXTURE_2D,St.__webglTexture),yt(n.TEXTURE_2D,Jt),rt(W.__webglFramebuffer,U,Jt,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,0),g(Jt)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let mt=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(mt=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(mt,$.__webglTexture),yt(mt,P),P.mipmaps&&P.mipmaps.length>0)for(let bt=0;bt<P.mipmaps.length;bt++)rt(W.__webglFramebuffer[bt],U,P,n.COLOR_ATTACHMENT0,mt,bt);else rt(W.__webglFramebuffer,U,P,n.COLOR_ATTACHMENT0,mt,0);g(P)&&d(mt),e.unbindTexture()}U.depthBuffer&&$t(U)}function ht(U){const P=U.textures;for(let W=0,$=P.length;W<$;W++){const it=P[W];if(g(it)){const et=v(U),At=i.get(it).__webglTexture;e.bindTexture(et,At),d(et),e.unbindTexture()}}}const ft=[],N=[];function Ft(U){if(U.samples>0){if(Dt(U)===!1){const P=U.textures,W=U.width,$=U.height;let it=n.COLOR_BUFFER_BIT;const et=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=i.get(U),mt=P.length>1;if(mt)for(let bt=0;bt<P.length;bt++)e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let bt=0;bt<P.length;bt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),mt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,At.__webglColorRenderbuffer[bt]);const Jt=i.get(P[bt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Jt,0)}n.blitFramebuffer(0,0,W,$,0,0,W,$,it,n.NEAREST),l===!0&&(ft.length=0,N.length=0,ft.push(n.COLOR_ATTACHMENT0+bt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(ft.push(et),N.push(et),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ft))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),mt)for(let bt=0;bt<P.length;bt++){e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,At.__webglColorRenderbuffer[bt]);const Jt=i.get(P[bt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,Jt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){const P=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[P])}}}function vt(U){return Math.min(o.maxSamples,U.samples)}function Dt(U){const P=i.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function wt(U){const P=r.render.frame;u.get(U)!==P&&(u.set(U,P),U.update())}function Kt(U,P){const W=U.colorSpace,$=U.format,it=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||W!==Zo&&W!==Ui&&(Ce.getTransfer(W)===Oe?($!==Pn||it!==Si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),P}function It(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=D,this.setTexture2D=F,this.setTexture2DArray=k,this.setTexture3D=V,this.setTextureCube=H,this.rebindTextures=Nt,this.setupRenderTarget=Gt,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=Dt}function T1(n,t){function e(i,o=Ui){let s;const r=Ce.getTransfer(o);if(i===Si)return n.UNSIGNED_BYTE;if(i===Rl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Pl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===L0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===I0)return n.BYTE;if(i===D0)return n.SHORT;if(i===ms)return n.UNSIGNED_SHORT;if(i===Al)return n.INT;if(i===oo)return n.UNSIGNED_INT;if(i===ri)return n.FLOAT;if(i===ys)return n.HALF_FLOAT;if(i===U0)return n.ALPHA;if(i===N0)return n.RGB;if(i===Pn)return n.RGBA;if(i===z0)return n.LUMINANCE;if(i===O0)return n.LUMINANCE_ALPHA;if(i===Oo)return n.DEPTH_COMPONENT;if(i===Yo)return n.DEPTH_STENCIL;if(i===Cl)return n.RED;if(i===Il)return n.RED_INTEGER;if(i===F0)return n.RG;if(i===Dl)return n.RG_INTEGER;if(i===Ll)return n.RGBA_INTEGER;if(i===ar||i===lr||i===cr||i===ur)if(r===Oe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ar)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===lr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===cr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ur)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ar)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===lr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===cr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ur)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Va||i===Xa||i===Ya||i===Za)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Va)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ya)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Za)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===qa||i===ja||i===$a)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===qa||i===ja)return r===Oe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===$a)return r===Oe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ka||i===Ja||i===Qa||i===tl||i===el||i===nl||i===il||i===ol||i===sl||i===rl||i===al||i===ll||i===cl||i===ul)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ka)return r===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ja)return r===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Qa)return r===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===tl)return r===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===el)return r===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===nl)return r===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===il)return r===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ol)return r===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===sl)return r===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rl)return r===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===al)return r===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ll)return r===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===cl)return r===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ul)return r===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hr||i===hl||i===dl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===hr)return r===Oe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===hl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===dl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===B0||i===fl||i===pl||i===ml)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===hr)return s.COMPRESSED_RED_RGTC1_EXT;if(i===fl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ml)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const E1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A1=`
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

}`;class R1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const o=new vn,s=t.properties.get(o);s.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=o}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ge({vertexShader:E1,fragmentShader:A1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new B(new ce(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class P1 extends ro{constructor(t,e){super();const i=this;let o=null,s=1,r=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,m=null;const x=new R1,g=e.getContextAttributes();let d=null,v=null;const y=[],_=[],w=new _t;let M=null;const T=new An;T.viewport=new Ie;const E=new An;E.viewport=new Ie;const S=[T,E],b=new qd;let R=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let lt=y[j];return lt===void 0&&(lt=new ia,y[j]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(j){let lt=y[j];return lt===void 0&&(lt=new ia,y[j]=lt),lt.getGripSpace()},this.getHand=function(j){let lt=y[j];return lt===void 0&&(lt=new ia,y[j]=lt),lt.getHandSpace()};function L(j){const lt=_.indexOf(j.inputSource);if(lt===-1)return;const rt=y[lt];rt!==void 0&&(rt.update(j.inputSource,j.frame,c||r),rt.dispatchEvent({type:j.type,data:j.inputSource}))}function z(){o.removeEventListener("select",L),o.removeEventListener("selectstart",L),o.removeEventListener("selectend",L),o.removeEventListener("squeeze",L),o.removeEventListener("squeezestart",L),o.removeEventListener("squeezeend",L),o.removeEventListener("end",z),o.removeEventListener("inputsourceschange",F);for(let j=0;j<y.length;j++){const lt=_[j];lt!==null&&(_[j]=null,y[j].disconnect(lt))}R=null,D=null,x.reset(),t.setRenderTarget(d),p=null,f=null,h=null,o=null,v=null,Bt.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return o},this.setSession=async function(j){if(o=j,o!==null){if(d=t.getRenderTarget(),o.addEventListener("select",L),o.addEventListener("selectstart",L),o.addEventListener("selectend",L),o.addEventListener("squeeze",L),o.addEventListener("squeezestart",L),o.addEventListener("squeezeend",L),o.addEventListener("end",z),o.addEventListener("inputsourceschange",F),g.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(w),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let rt=null,ut=null,Mt=null;g.depth&&(Mt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=g.stencil?Yo:Oo,ut=g.stencil?Xo:oo);const $t={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:s};h=new XRWebGLBinding(o,e),f=h.createProjectionLayer($t),o.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new bi(f.textureWidth,f.textureHeight,{format:Pn,type:Si,depthTexture:new K0(f.textureWidth,f.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const rt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(o,e,rt),o.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new bi(p.framebufferWidth,p.framebufferHeight,{format:Pn,type:Si,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await o.requestReferenceSpace(a),Bt.setContext(o),Bt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function F(j){for(let lt=0;lt<j.removed.length;lt++){const rt=j.removed[lt],ut=_.indexOf(rt);ut>=0&&(_[ut]=null,y[ut].disconnect(rt))}for(let lt=0;lt<j.added.length;lt++){const rt=j.added[lt];let ut=_.indexOf(rt);if(ut===-1){for(let $t=0;$t<y.length;$t++)if($t>=_.length){_.push(rt),ut=$t;break}else if(_[$t]===null){_[$t]=rt,ut=$t;break}if(ut===-1)break}const Mt=y[ut];Mt&&Mt.connect(rt)}}const k=new A,V=new A;function H(j,lt,rt){k.setFromMatrixPosition(lt.matrixWorld),V.setFromMatrixPosition(rt.matrixWorld);const ut=k.distanceTo(V),Mt=lt.projectionMatrix.elements,$t=rt.projectionMatrix.elements,Nt=Mt[14]/(Mt[10]-1),Gt=Mt[14]/(Mt[10]+1),ht=(Mt[9]+1)/Mt[5],ft=(Mt[9]-1)/Mt[5],N=(Mt[8]-1)/Mt[0],Ft=($t[8]+1)/$t[0],vt=Nt*N,Dt=Nt*Ft,wt=ut/(-N+Ft),Kt=wt*-N;if(lt.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Kt),j.translateZ(wt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Mt[10]===-1)j.projectionMatrix.copy(lt.projectionMatrix),j.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{const It=Nt+wt,U=Gt+wt,P=vt-Kt,W=Dt+(ut-Kt),$=ht*Gt/U*It,it=ft*Gt/U*It;j.projectionMatrix.makePerspective(P,W,$,it,It,U),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function K(j,lt){lt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(lt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(o===null)return;let lt=j.near,rt=j.far;x.texture!==null&&(x.depthNear>0&&(lt=x.depthNear),x.depthFar>0&&(rt=x.depthFar)),b.near=E.near=T.near=lt,b.far=E.far=T.far=rt,(R!==b.near||D!==b.far)&&(o.updateRenderState({depthNear:b.near,depthFar:b.far}),R=b.near,D=b.far),T.layers.mask=j.layers.mask|2,E.layers.mask=j.layers.mask|4,b.layers.mask=T.layers.mask|E.layers.mask;const ut=j.parent,Mt=b.cameras;K(b,ut);for(let $t=0;$t<Mt.length;$t++)K(Mt[$t],ut);Mt.length===2?H(b,T,E):b.projectionMatrix.copy(T.projectionMatrix),tt(j,b,ut)};function tt(j,lt,rt){rt===null?j.matrix.copy(lt.matrixWorld):(j.matrix.copy(rt.matrixWorld),j.matrix.invert(),j.matrix.multiply(lt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(lt.projectionMatrix),j.projectionMatrixInverse.copy(lt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=gs*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let ct=null;function yt(j,lt){if(u=lt.getViewerPose(c||r),m=lt,u!==null){const rt=u.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let ut=!1;rt.length!==b.cameras.length&&(b.cameras.length=0,ut=!0);for(let Nt=0;Nt<rt.length;Nt++){const Gt=rt[Nt];let ht=null;if(p!==null)ht=p.getViewport(Gt);else{const N=h.getViewSubImage(f,Gt);ht=N.viewport,Nt===0&&(t.setRenderTargetTextures(v,N.colorTexture,f.ignoreDepthValues?void 0:N.depthStencilTexture),t.setRenderTarget(v))}let ft=S[Nt];ft===void 0&&(ft=new An,ft.layers.enable(Nt),ft.viewport=new Ie,S[Nt]=ft),ft.matrix.fromArray(Gt.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(Gt.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(ht.x,ht.y,ht.width,ht.height),Nt===0&&(b.matrix.copy(ft.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ut===!0&&b.cameras.push(ft)}const Mt=o.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&h){const Nt=h.getDepthInformation(rt[0]);Nt&&Nt.isValid&&Nt.texture&&x.init(t,Nt,o.renderState)}}for(let rt=0;rt<y.length;rt++){const ut=_[rt],Mt=y[rt];ut!==null&&Mt!==void 0&&Mt.update(ut,lt,c||r)}ct&&ct(j,lt),lt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:lt}),m=null}const Bt=new uu;Bt.setAnimationLoop(yt),this.setAnimationLoop=function(j){ct=j},this.dispose=function(){}}}const qi=new Zn,C1=new Ae;function I1(n,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function i(g,d){d.color.getRGB(g.fogColor.value,Z0(n)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function o(g,d,v,y,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(g,d):d.isMeshToonMaterial?(s(g,d),h(g,d)):d.isMeshPhongMaterial?(s(g,d),u(g,d)):d.isMeshStandardMaterial?(s(g,d),f(g,d),d.isMeshPhysicalMaterial&&p(g,d,_)):d.isMeshMatcapMaterial?(s(g,d),m(g,d)):d.isMeshDepthMaterial?s(g,d):d.isMeshDistanceMaterial?(s(g,d),x(g,d)):d.isMeshNormalMaterial?s(g,d):d.isLineBasicMaterial?(r(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?l(g,d,v,y):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===gn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===gn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);const v=t.get(d),y=v.envMap,_=v.envMapRotation;y&&(g.envMap.value=y,qi.copy(_),qi.x*=-1,qi.y*=-1,qi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),g.envMapRotation.value.setFromMatrix4(C1.makeRotationFromEuler(qi)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function r(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,v,y){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*v,g.scale.value=y*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function u(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function h(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function f(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,v){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===gn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function x(g,d){const v=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:o}}function D1(n,t,e,i){let o={},s={},r=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){const _=y.program;i.uniformBlockBinding(v,_)}function c(v,y){let _=o[v.id];_===void 0&&(m(v),_=u(v),o[v.id]=_,v.addEventListener("dispose",g));const w=y.program;i.updateUBOMapping(v,w);const M=t.render.frame;s[v.id]!==M&&(f(v),s[v.id]=M)}function u(v){const y=h();v.__bindingPointIndex=y;const _=n.createBuffer(),w=v.__size,M=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,w,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,_),_}function h(){for(let v=0;v<a;v++)if(r.indexOf(v)===-1)return r.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const y=o[v.id],_=v.uniforms,w=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let M=0,T=_.length;M<T;M++){const E=Array.isArray(_[M])?_[M]:[_[M]];for(let S=0,b=E.length;S<b;S++){const R=E[S];if(p(R,M,S,w)===!0){const D=R.__offset,L=Array.isArray(R.value)?R.value:[R.value];let z=0;for(let F=0;F<L.length;F++){const k=L[F],V=x(k);typeof k=="number"||typeof k=="boolean"?(R.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,D+z,R.__data)):k.isMatrix3?(R.__data[0]=k.elements[0],R.__data[1]=k.elements[1],R.__data[2]=k.elements[2],R.__data[3]=0,R.__data[4]=k.elements[3],R.__data[5]=k.elements[4],R.__data[6]=k.elements[5],R.__data[7]=0,R.__data[8]=k.elements[6],R.__data[9]=k.elements[7],R.__data[10]=k.elements[8],R.__data[11]=0):(k.toArray(R.__data,z),z+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(v,y,_,w){const M=v.value,T=y+"_"+_;if(w[T]===void 0)return typeof M=="number"||typeof M=="boolean"?w[T]=M:w[T]=M.clone(),!0;{const E=w[T];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return w[T]=M,!0}else if(E.equals(M)===!1)return E.copy(M),!0}return!1}function m(v){const y=v.uniforms;let _=0;const w=16;for(let T=0,E=y.length;T<E;T++){const S=Array.isArray(y[T])?y[T]:[y[T]];for(let b=0,R=S.length;b<R;b++){const D=S[b],L=Array.isArray(D.value)?D.value:[D.value];for(let z=0,F=L.length;z<F;z++){const k=L[z],V=x(k),H=_%w,K=H%V.boundary,tt=H+K;_+=K,tt!==0&&w-tt<V.storage&&(_+=w-tt),D.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=V.storage}}}const M=_%w;return M>0&&(_+=w-M),v.__size=_,v.__cache={},this}function x(v){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function g(v){const y=v.target;y.removeEventListener("dispose",g);const _=r.indexOf(y.__bindingPointIndex);r.splice(_,1),n.deleteBuffer(o[y.id]),delete o[y.id],delete s[y.id]}function d(){for(const v in o)n.deleteBuffer(o[v]);r=[],o={},s={}}return{bind:l,update:c,dispose:d}}class L1{constructor(t={}){const{canvas:e=Ph(),context:i=null,depth:o=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;const m=new Uint32Array(4),x=new Int32Array(4);let g=null,d=null;const v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=en,this.toneMapping=zi,this.toneMappingExposure=1;const _=this;let w=!1,M=0,T=0,E=null,S=-1,b=null;const R=new Ie,D=new Ie;let L=null;const z=new xt(0);let F=0,k=e.width,V=e.height,H=1,K=null,tt=null;const ct=new Ie(0,0,k,V),yt=new Ie(0,0,k,V);let Bt=!1;const j=new Ol;let lt=!1,rt=!1;this.transmissionResolutionScale=1;const ut=new Ae,Mt=new Ae,$t=new A,Nt=new Ie,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ht=!1;function ft(){return E===null?H:1}let N=i;function Ft(I,Y){return e.getContext(I,Y)}try{const I={alpha:!0,depth:o,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${El}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",dt,!1),N===null){const Y="webgl2";if(N=Ft(Y,I),N===null)throw Ft(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let vt,Dt,wt,Kt,It,U,P,W,$,it,et,At,mt,bt,Jt,St,Lt,Xt,jt,Ot,te,ne,fe,X;function Rt(){vt=new Hm(N),vt.init(),ne=new T1(N,vt),Dt=new zm(N,vt,t,ne),wt=new S1(N,vt),Dt.reverseDepthBuffer&&f&&wt.buffers.depth.setReversed(!0),Kt=new Ym(N),It=new u1,U=new b1(N,vt,wt,It,Dt,ne,Kt),P=new Fm(_),W=new Wm(_),$=new Kd(N),fe=new Um(N,$),it=new Vm(N,$,Kt,fe),et=new qm(N,it,$,Kt),jt=new Zm(N,Dt,U),St=new Om(It),At=new c1(_,P,W,vt,Dt,fe,St),mt=new I1(_,It),bt=new d1,Jt=new _1(vt),Xt=new Lm(_,P,W,wt,et,p,l),Lt=new M1(_,et,Dt),X=new D1(N,Kt,Dt,wt),Ot=new Nm(N,vt,Kt),te=new Xm(N,vt,Kt),Kt.programs=At.programs,_.capabilities=Dt,_.extensions=vt,_.properties=It,_.renderLists=bt,_.shadowMap=Lt,_.state=wt,_.info=Kt}Rt();const st=new P1(_,N);this.xr=st,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const I=vt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=vt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(I){I!==void 0&&(H=I,this.setSize(k,V,!1))},this.getSize=function(I){return I.set(k,V)},this.setSize=function(I,Y,nt=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=I,V=Y,e.width=Math.floor(I*H),e.height=Math.floor(Y*H),nt===!0&&(e.style.width=I+"px",e.style.height=Y+"px"),this.setViewport(0,0,I,Y)},this.getDrawingBufferSize=function(I){return I.set(k*H,V*H).floor()},this.setDrawingBufferSize=function(I,Y,nt){k=I,V=Y,H=nt,e.width=Math.floor(I*nt),e.height=Math.floor(Y*nt),this.setViewport(0,0,I,Y)},this.getCurrentViewport=function(I){return I.copy(R)},this.getViewport=function(I){return I.copy(ct)},this.setViewport=function(I,Y,nt,ot){I.isVector4?ct.set(I.x,I.y,I.z,I.w):ct.set(I,Y,nt,ot),wt.viewport(R.copy(ct).multiplyScalar(H).round())},this.getScissor=function(I){return I.copy(yt)},this.setScissor=function(I,Y,nt,ot){I.isVector4?yt.set(I.x,I.y,I.z,I.w):yt.set(I,Y,nt,ot),wt.scissor(D.copy(yt).multiplyScalar(H).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(I){wt.setScissorTest(Bt=I)},this.setOpaqueSort=function(I){K=I},this.setTransparentSort=function(I){tt=I},this.getClearColor=function(I){return I.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor(...arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha(...arguments)},this.clear=function(I=!0,Y=!0,nt=!0){let ot=0;if(I){let q=!1;if(E!==null){const Tt=E.texture.format;q=Tt===Ll||Tt===Dl||Tt===Il}if(q){const Tt=E.texture.type,Pt=Tt===Si||Tt===oo||Tt===ms||Tt===Xo||Tt===Rl||Tt===Pl,Ct=Xt.getClearColor(),Yt=Xt.getClearAlpha(),le=Ct.r,ae=Ct.g,oe=Ct.b;Pt?(m[0]=le,m[1]=ae,m[2]=oe,m[3]=Yt,N.clearBufferuiv(N.COLOR,0,m)):(x[0]=le,x[1]=ae,x[2]=oe,x[3]=Yt,N.clearBufferiv(N.COLOR,0,x))}else ot|=N.COLOR_BUFFER_BIT}Y&&(ot|=N.DEPTH_BUFFER_BIT),nt&&(ot|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),Xt.dispose(),bt.dispose(),Jt.dispose(),It.dispose(),P.dispose(),W.dispose(),et.dispose(),fe.dispose(),X.dispose(),At.dispose(),st.dispose(),st.removeEventListener("sessionstart",ue),st.removeEventListener("sessionend",Re),Be.stop()};function pt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Ut(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const I=Kt.autoReset,Y=Lt.enabled,nt=Lt.autoUpdate,ot=Lt.needsUpdate,q=Lt.type;Rt(),Kt.autoReset=I,Lt.enabled=Y,Lt.autoUpdate=nt,Lt.needsUpdate=ot,Lt.type=q}function dt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Et(I){const Y=I.target;Y.removeEventListener("dispose",Et),ie(Y)}function ie(I){se(I),It.remove(I)}function se(I){const Y=It.get(I).programs;Y!==void 0&&(Y.forEach(function(nt){At.releaseProgram(nt)}),I.isShaderMaterial&&At.releaseShaderCache(I))}this.renderBufferDirect=function(I,Y,nt,ot,q,Tt){Y===null&&(Y=Gt);const Pt=q.isMesh&&q.matrixWorld.determinant()<0,Ct=pe(I,Y,nt,ot,q);wt.setMaterial(ot,Pt);let Yt=nt.index,le=1;if(ot.wireframe===!0){if(Yt=it.getWireframeAttribute(nt),Yt===void 0)return;le=2}const ae=nt.drawRange,oe=nt.attributes.position;let be=ae.start*le,Pe=(ae.start+ae.count)*le;Tt!==null&&(be=Math.max(be,Tt.start*le),Pe=Math.min(Pe,(Tt.start+Tt.count)*le)),Yt!==null?(be=Math.max(be,0),Pe=Math.min(Pe,Yt.count)):oe!=null&&(be=Math.max(be,0),Pe=Math.min(Pe,oe.count));const We=Pe-be;if(We<0||We===1/0)return;fe.setup(q,ot,Ct,nt,Yt);let Ht,kt=Ot;if(Yt!==null&&(Ht=$.get(Yt),kt=te,kt.setIndex(Ht)),q.isMesh)ot.wireframe===!0?(wt.setLineWidth(ot.wireframeLinewidth*ft()),kt.setMode(N.LINES)):kt.setMode(N.TRIANGLES);else if(q.isLine){let zt=ot.linewidth;zt===void 0&&(zt=1),wt.setLineWidth(zt*ft()),q.isLineSegments?kt.setMode(N.LINES):q.isLineLoop?kt.setMode(N.LINE_LOOP):kt.setMode(N.LINE_STRIP)}else q.isPoints?kt.setMode(N.POINTS):q.isSprite&&kt.setMode(N.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Ki("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),kt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(vt.get("WEBGL_multi_draw"))kt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const zt=q._multiDrawStarts,he=q._multiDrawCounts,re=q._multiDrawCount,ln=Yt?$.get(Yt).bytesPerElement:1,ni=It.get(ot).currentProgram.getUniforms();for(let dn=0;dn<re;dn++)ni.setValue(N,"_gl_DrawID",dn),kt.render(zt[dn]/ln,he[dn])}else if(q.isInstancedMesh)kt.renderInstances(be,We,q.count);else if(nt.isInstancedBufferGeometry){const zt=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,he=Math.min(nt.instanceCount,zt);kt.renderInstances(be,We,he)}else kt.render(be,We)};function ee(I,Y,nt){I.transparent===!0&&I.side===me&&I.forceSinglePass===!1?(I.side=gn,I.needsUpdate=!0,an(I,Y,nt),I.side=ti,I.needsUpdate=!0,an(I,Y,nt),I.side=me):an(I,Y,nt)}this.compile=function(I,Y,nt=null){nt===null&&(nt=I),d=Jt.get(nt),d.init(Y),y.push(d),nt.traverseVisible(function(q){q.isLight&&q.layers.test(Y.layers)&&(d.pushLight(q),q.castShadow&&d.pushShadow(q))}),I!==nt&&I.traverseVisible(function(q){q.isLight&&q.layers.test(Y.layers)&&(d.pushLight(q),q.castShadow&&d.pushShadow(q))}),d.setupLights();const ot=new Set;return I.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const Tt=q.material;if(Tt)if(Array.isArray(Tt))for(let Pt=0;Pt<Tt.length;Pt++){const Ct=Tt[Pt];ee(Ct,nt,q),ot.add(Ct)}else ee(Tt,nt,q),ot.add(Tt)}),d=y.pop(),ot},this.compileAsync=function(I,Y,nt=null){const ot=this.compile(I,Y,nt);return new Promise(q=>{function Tt(){if(ot.forEach(function(Pt){It.get(Pt).currentProgram.isReady()&&ot.delete(Pt)}),ot.size===0){q(I);return}setTimeout(Tt,10)}vt.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let ge=null;function Wt(I){ge&&ge(I)}function ue(){Be.stop()}function Re(){Be.start()}const Be=new uu;Be.setAnimationLoop(Wt),typeof self<"u"&&Be.setContext(self),this.setAnimationLoop=function(I){ge=I,st.setAnimationLoop(I),I===null?Be.stop():Be.start()},st.addEventListener("sessionstart",ue),st.addEventListener("sessionend",Re),this.render=function(I,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(Y),Y=st.getCamera()),I.isScene===!0&&I.onBeforeRender(_,I,Y,E),d=Jt.get(I,y.length),d.init(Y),y.push(d),Mt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),j.setFromProjectionMatrix(Mt),rt=this.localClippingEnabled,lt=St.init(this.clippingPlanes,rt),g=bt.get(I,v.length),g.init(),v.push(g),st.enabled===!0&&st.isPresenting===!0){const Tt=_.xr.getDepthSensingMesh();Tt!==null&&Ve(Tt,Y,-1/0,_.sortObjects)}Ve(I,Y,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(K,tt),ht=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,ht&&Xt.addToRenderList(g,I),this.info.render.frame++,lt===!0&&St.beginShadows();const nt=d.state.shadowsArray;Lt.render(nt,I,Y),lt===!0&&St.endShadows(),this.info.autoReset===!0&&this.info.reset();const ot=g.opaque,q=g.transmissive;if(d.setupLights(),Y.isArrayCamera){const Tt=Y.cameras;if(q.length>0)for(let Pt=0,Ct=Tt.length;Pt<Ct;Pt++){const Yt=Tt[Pt];un(ot,q,I,Yt)}ht&&Xt.render(I);for(let Pt=0,Ct=Tt.length;Pt<Ct;Pt++){const Yt=Tt[Pt];qe(g,I,Yt,Yt.viewport)}}else q.length>0&&un(ot,q,I,Y),ht&&Xt.render(I),qe(g,I,Y);E!==null&&T===0&&(U.updateMultisampleRenderTarget(E),U.updateRenderTargetMipmap(E)),I.isScene===!0&&I.onAfterRender(_,I,Y),fe.resetDefaultState(),S=-1,b=null,y.pop(),y.length>0?(d=y[y.length-1],lt===!0&&St.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Ve(I,Y,nt,ot){if(I.visible===!1)return;if(I.layers.test(Y.layers)){if(I.isGroup)nt=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Y);else if(I.isLight)d.pushLight(I),I.castShadow&&d.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||j.intersectsSprite(I)){ot&&Nt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Mt);const Pt=et.update(I),Ct=I.material;Ct.visible&&g.push(I,Pt,Ct,nt,Nt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||j.intersectsObject(I))){const Pt=et.update(I),Ct=I.material;if(ot&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Nt.copy(I.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),Nt.copy(Pt.boundingSphere.center)),Nt.applyMatrix4(I.matrixWorld).applyMatrix4(Mt)),Array.isArray(Ct)){const Yt=Pt.groups;for(let le=0,ae=Yt.length;le<ae;le++){const oe=Yt[le],be=Ct[oe.materialIndex];be&&be.visible&&g.push(I,Pt,be,nt,Nt.z,oe)}}else Ct.visible&&g.push(I,Pt,Ct,nt,Nt.z,null)}}const Tt=I.children;for(let Pt=0,Ct=Tt.length;Pt<Ct;Pt++)Ve(Tt[Pt],Y,nt,ot)}function qe(I,Y,nt,ot){const q=I.opaque,Tt=I.transmissive,Pt=I.transparent;d.setupLightsView(nt),lt===!0&&St.setGlobalState(_.clippingPlanes,nt),ot&&wt.viewport(R.copy(ot)),q.length>0&&_n(q,Y,nt),Tt.length>0&&_n(Tt,Y,nt),Pt.length>0&&_n(Pt,Y,nt),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function un(I,Y,nt,ot){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[ot.id]===void 0&&(d.state.transmissionRenderTarget[ot.id]=new bi(1,1,{generateMipmaps:!0,type:vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float")?ys:Si,minFilter:no,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ce.workingColorSpace}));const Tt=d.state.transmissionRenderTarget[ot.id],Pt=ot.viewport||R;Tt.setSize(Pt.z*_.transmissionResolutionScale,Pt.w*_.transmissionResolutionScale);const Ct=_.getRenderTarget();_.setRenderTarget(Tt),_.getClearColor(z),F=_.getClearAlpha(),F<1&&_.setClearColor(16777215,.5),_.clear(),ht&&Xt.render(nt);const Yt=_.toneMapping;_.toneMapping=zi;const le=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),d.setupLightsView(ot),lt===!0&&St.setGlobalState(_.clippingPlanes,ot),_n(I,nt,ot),U.updateMultisampleRenderTarget(Tt),U.updateRenderTargetMipmap(Tt),vt.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let oe=0,be=Y.length;oe<be;oe++){const Pe=Y[oe],We=Pe.object,Ht=Pe.geometry,kt=Pe.material,zt=Pe.group;if(kt.side===me&&We.layers.test(ot.layers)){const he=kt.side;kt.side=gn,kt.needsUpdate=!0,je(We,nt,ot,Ht,kt,zt),kt.side=he,kt.needsUpdate=!0,ae=!0}}ae===!0&&(U.updateMultisampleRenderTarget(Tt),U.updateRenderTargetMipmap(Tt))}_.setRenderTarget(Ct),_.setClearColor(z,F),le!==void 0&&(ot.viewport=le),_.toneMapping=Yt}function _n(I,Y,nt){const ot=Y.isScene===!0?Y.overrideMaterial:null;for(let q=0,Tt=I.length;q<Tt;q++){const Pt=I[q],Ct=Pt.object,Yt=Pt.geometry,le=ot===null?Pt.material:ot,ae=Pt.group;Ct.layers.test(nt.layers)&&je(Ct,Y,nt,Yt,le,ae)}}function je(I,Y,nt,ot,q,Tt){I.onBeforeRender(_,Y,nt,ot,q,Tt),I.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),q.onBeforeRender(_,Y,nt,ot,I,Tt),q.transparent===!0&&q.side===me&&q.forceSinglePass===!1?(q.side=gn,q.needsUpdate=!0,_.renderBufferDirect(nt,Y,ot,q,I,Tt),q.side=ti,q.needsUpdate=!0,_.renderBufferDirect(nt,Y,ot,q,I,Tt),q.side=me):_.renderBufferDirect(nt,Y,ot,q,I,Tt),I.onAfterRender(_,Y,nt,ot,q,Tt)}function an(I,Y,nt){Y.isScene!==!0&&(Y=Gt);const ot=It.get(I),q=d.state.lights,Tt=d.state.shadowsArray,Pt=q.state.version,Ct=At.getParameters(I,q.state,Tt,Y,nt),Yt=At.getProgramCacheKey(Ct);let le=ot.programs;ot.environment=I.isMeshStandardMaterial?Y.environment:null,ot.fog=Y.fog,ot.envMap=(I.isMeshStandardMaterial?W:P).get(I.envMap||ot.environment),ot.envMapRotation=ot.environment!==null&&I.envMap===null?Y.environmentRotation:I.envMapRotation,le===void 0&&(I.addEventListener("dispose",Et),le=new Map,ot.programs=le);let ae=le.get(Yt);if(ae!==void 0){if(ot.currentProgram===ae&&ot.lightsStateVersion===Pt)return Zt(I,Ct),ae}else Ct.uniforms=At.getUniforms(I),I.onBeforeCompile(Ct,_),ae=At.acquireProgram(Ct,Yt),le.set(Yt,ae),ot.uniforms=Ct.uniforms;const oe=ot.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(oe.clippingPlanes=St.uniform),Zt(I,Ct),ot.needsLights=Te(I),ot.lightsStateVersion=Pt,ot.needsLights&&(oe.ambientLightColor.value=q.state.ambient,oe.lightProbe.value=q.state.probe,oe.directionalLights.value=q.state.directional,oe.directionalLightShadows.value=q.state.directionalShadow,oe.spotLights.value=q.state.spot,oe.spotLightShadows.value=q.state.spotShadow,oe.rectAreaLights.value=q.state.rectArea,oe.ltc_1.value=q.state.rectAreaLTC1,oe.ltc_2.value=q.state.rectAreaLTC2,oe.pointLights.value=q.state.point,oe.pointLightShadows.value=q.state.pointShadow,oe.hemisphereLights.value=q.state.hemi,oe.directionalShadowMap.value=q.state.directionalShadowMap,oe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,oe.spotShadowMap.value=q.state.spotShadowMap,oe.spotLightMatrix.value=q.state.spotLightMatrix,oe.spotLightMap.value=q.state.spotLightMap,oe.pointShadowMap.value=q.state.pointShadowMap,oe.pointShadowMatrix.value=q.state.pointShadowMatrix),ot.currentProgram=ae,ot.uniformsList=null,ae}function hn(I){if(I.uniformsList===null){const Y=I.currentProgram.getUniforms();I.uniformsList=dr.seqWithValue(Y.seq,I.uniforms)}return I.uniformsList}function Zt(I,Y){const nt=It.get(I);nt.outputColorSpace=Y.outputColorSpace,nt.batching=Y.batching,nt.batchingColor=Y.batchingColor,nt.instancing=Y.instancing,nt.instancingColor=Y.instancingColor,nt.instancingMorph=Y.instancingMorph,nt.skinning=Y.skinning,nt.morphTargets=Y.morphTargets,nt.morphNormals=Y.morphNormals,nt.morphColors=Y.morphColors,nt.morphTargetsCount=Y.morphTargetsCount,nt.numClippingPlanes=Y.numClippingPlanes,nt.numIntersection=Y.numClipIntersection,nt.vertexAlphas=Y.vertexAlphas,nt.vertexTangents=Y.vertexTangents,nt.toneMapping=Y.toneMapping}function pe(I,Y,nt,ot,q){Y.isScene!==!0&&(Y=Gt),U.resetTextureUnits();const Tt=Y.fog,Pt=ot.isMeshStandardMaterial?Y.environment:null,Ct=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Zo,Yt=(ot.isMeshStandardMaterial?W:P).get(ot.envMap||Pt),le=ot.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,ae=!!nt.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),oe=!!nt.morphAttributes.position,be=!!nt.morphAttributes.normal,Pe=!!nt.morphAttributes.color;let We=zi;ot.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(We=_.toneMapping);const Ht=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,kt=Ht!==void 0?Ht.length:0,zt=It.get(ot),he=d.state.lights;if(lt===!0&&(rt===!0||I!==b)){const xn=I===b&&ot.id===S;St.setState(ot,I,xn)}let re=!1;ot.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==he.state.version||zt.outputColorSpace!==Ct||q.isBatchedMesh&&zt.batching===!1||!q.isBatchedMesh&&zt.batching===!0||q.isBatchedMesh&&zt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&zt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&zt.instancing===!1||!q.isInstancedMesh&&zt.instancing===!0||q.isSkinnedMesh&&zt.skinning===!1||!q.isSkinnedMesh&&zt.skinning===!0||q.isInstancedMesh&&zt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&zt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&zt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&zt.instancingMorph===!1&&q.morphTexture!==null||zt.envMap!==Yt||ot.fog===!0&&zt.fog!==Tt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==St.numPlanes||zt.numIntersection!==St.numIntersection)||zt.vertexAlphas!==le||zt.vertexTangents!==ae||zt.morphTargets!==oe||zt.morphNormals!==be||zt.morphColors!==Pe||zt.toneMapping!==We||zt.morphTargetsCount!==kt)&&(re=!0):(re=!0,zt.__version=ot.version);let ln=zt.currentProgram;re===!0&&(ln=an(ot,Y,q));let ni=!1,dn=!1,di=!1;const ke=ln.getUniforms(),fn=zt.uniforms;if(wt.useProgram(ln.program)&&(ni=!0,dn=!0,di=!0),ot.id!==S&&(S=ot.id,dn=!0),ni||b!==I){wt.buffers.depth.getReversed()?(ut.copy(I.projectionMatrix),Ih(ut),Dh(ut),ke.setValue(N,"projectionMatrix",ut)):ke.setValue(N,"projectionMatrix",I.projectionMatrix),ke.setValue(N,"viewMatrix",I.matrixWorldInverse);const Tn=ke.map.cameraPosition;Tn!==void 0&&Tn.setValue(N,$t.setFromMatrixPosition(I.matrixWorld)),Dt.logarithmicDepthBuffer&&ke.setValue(N,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&ke.setValue(N,"isOrthographic",I.isOrthographicCamera===!0),b!==I&&(b=I,dn=!0,di=!0)}if(q.isSkinnedMesh){ke.setOptional(N,q,"bindMatrix"),ke.setOptional(N,q,"bindMatrixInverse");const xn=q.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),ke.setValue(N,"boneTexture",xn.boneTexture,U))}q.isBatchedMesh&&(ke.setOptional(N,q,"batchingTexture"),ke.setValue(N,"batchingTexture",q._matricesTexture,U),ke.setOptional(N,q,"batchingIdTexture"),ke.setValue(N,"batchingIdTexture",q._indirectTexture,U),ke.setOptional(N,q,"batchingColorTexture"),q._colorsTexture!==null&&ke.setValue(N,"batchingColorTexture",q._colorsTexture,U));const Fn=nt.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&jt.update(q,nt,ln),(dn||zt.receiveShadow!==q.receiveShadow)&&(zt.receiveShadow=q.receiveShadow,ke.setValue(N,"receiveShadow",q.receiveShadow)),ot.isMeshGouraudMaterial&&ot.envMap!==null&&(fn.envMap.value=Yt,fn.flipEnvMap.value=Yt.isCubeTexture&&Yt.isRenderTargetTexture===!1?-1:1),ot.isMeshStandardMaterial&&ot.envMap===null&&Y.environment!==null&&(fn.envMapIntensity.value=Y.environmentIntensity),dn&&(ke.setValue(N,"toneMappingExposure",_.toneMappingExposure),zt.needsLights&&Se(fn,di),Tt&&ot.fog===!0&&mt.refreshFogUniforms(fn,Tt),mt.refreshMaterialUniforms(fn,ot,H,V,d.state.transmissionRenderTarget[I.id]),dr.upload(N,hn(zt),fn,U)),ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(dr.upload(N,hn(zt),fn,U),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&ke.setValue(N,"center",q.center),ke.setValue(N,"modelViewMatrix",q.modelViewMatrix),ke.setValue(N,"normalMatrix",q.normalMatrix),ke.setValue(N,"modelMatrix",q.matrixWorld),ot.isShaderMaterial||ot.isRawShaderMaterial){const xn=ot.uniformsGroups;for(let Tn=0,zr=xn.length;Tn<zr;Tn++){const Wi=xn[Tn];X.update(Wi,ln),X.bind(Wi,ln)}}return ln}function Se(I,Y){I.ambientLightColor.needsUpdate=Y,I.lightProbe.needsUpdate=Y,I.directionalLights.needsUpdate=Y,I.directionalLightShadows.needsUpdate=Y,I.pointLights.needsUpdate=Y,I.pointLightShadows.needsUpdate=Y,I.spotLights.needsUpdate=Y,I.spotLightShadows.needsUpdate=Y,I.rectAreaLights.needsUpdate=Y,I.hemisphereLights.needsUpdate=Y}function Te(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(I,Y,nt){It.get(I.texture).__webglTexture=Y,It.get(I.depthTexture).__webglTexture=nt;const ot=It.get(I);ot.__hasExternalTextures=!0,ot.__autoAllocateDepthBuffer=nt===void 0,ot.__autoAllocateDepthBuffer||vt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ot.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,Y){const nt=It.get(I);nt.__webglFramebuffer=Y,nt.__useDefaultFramebuffer=Y===void 0};const Ne=N.createFramebuffer();this.setRenderTarget=function(I,Y=0,nt=0){E=I,M=Y,T=nt;let ot=!0,q=null,Tt=!1,Pt=!1;if(I){const Yt=It.get(I);if(Yt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(N.FRAMEBUFFER,null),ot=!1;else if(Yt.__webglFramebuffer===void 0)U.setupRenderTarget(I);else if(Yt.__hasExternalTextures)U.rebindTextures(I,It.get(I.texture).__webglTexture,It.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const oe=I.depthTexture;if(Yt.__boundDepthTexture!==oe){if(oe!==null&&It.has(oe)&&(I.width!==oe.image.width||I.height!==oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(I)}}const le=I.texture;(le.isData3DTexture||le.isDataArrayTexture||le.isCompressedArrayTexture)&&(Pt=!0);const ae=It.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(ae[Y])?q=ae[Y][nt]:q=ae[Y],Tt=!0):I.samples>0&&U.useMultisampledRTT(I)===!1?q=It.get(I).__webglMultisampledFramebuffer:Array.isArray(ae)?q=ae[nt]:q=ae,R.copy(I.viewport),D.copy(I.scissor),L=I.scissorTest}else R.copy(ct).multiplyScalar(H).floor(),D.copy(yt).multiplyScalar(H).floor(),L=Bt;if(nt!==0&&(q=Ne),wt.bindFramebuffer(N.FRAMEBUFFER,q)&&ot&&wt.drawBuffers(I,q),wt.viewport(R),wt.scissor(D),wt.setScissorTest(L),Tt){const Yt=It.get(I.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Yt.__webglTexture,nt)}else if(Pt){const Yt=It.get(I.texture),le=Y;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Yt.__webglTexture,nt,le)}else if(I!==null&&nt!==0){const Yt=It.get(I.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Yt.__webglTexture,nt)}S=-1},this.readRenderTargetPixels=function(I,Y,nt,ot,q,Tt,Pt){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=It.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Pt!==void 0&&(Ct=Ct[Pt]),Ct){wt.bindFramebuffer(N.FRAMEBUFFER,Ct);try{const Yt=I.texture,le=Yt.format,ae=Yt.type;if(!Dt.textureFormatReadable(le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=I.width-ot&&nt>=0&&nt<=I.height-q&&N.readPixels(Y,nt,ot,q,ne.convert(le),ne.convert(ae),Tt)}finally{const Yt=E!==null?It.get(E).__webglFramebuffer:null;wt.bindFramebuffer(N.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(I,Y,nt,ot,q,Tt,Pt){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=It.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Pt!==void 0&&(Ct=Ct[Pt]),Ct){const Yt=I.texture,le=Yt.format,ae=Yt.type;if(!Dt.textureFormatReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=I.width-ot&&nt>=0&&nt<=I.height-q){wt.bindFramebuffer(N.FRAMEBUFFER,Ct);const oe=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,oe),N.bufferData(N.PIXEL_PACK_BUFFER,Tt.byteLength,N.STREAM_READ),N.readPixels(Y,nt,ot,q,ne.convert(le),ne.convert(ae),0);const be=E!==null?It.get(E).__webglFramebuffer:null;wt.bindFramebuffer(N.FRAMEBUFFER,be);const Pe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Ch(N,Pe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,oe),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Tt),N.deleteBuffer(oe),N.deleteSync(Pe),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,Y=null,nt=0){I.isTexture!==!0&&(Ki("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,I=arguments[1]);const ot=Math.pow(2,-nt),q=Math.floor(I.image.width*ot),Tt=Math.floor(I.image.height*ot),Pt=Y!==null?Y.x:0,Ct=Y!==null?Y.y:0;U.setTexture2D(I,0),N.copyTexSubImage2D(N.TEXTURE_2D,nt,0,0,Pt,Ct,q,Tt),wt.unbindTexture()};const $e=N.createFramebuffer(),ze=N.createFramebuffer();this.copyTextureToTexture=function(I,Y,nt=null,ot=null,q=0,Tt=null){I.isTexture!==!0&&(Ki("WebGLRenderer: copyTextureToTexture function signature has changed."),ot=arguments[0]||null,I=arguments[1],Y=arguments[2],Tt=arguments[3]||0,nt=null),Tt===null&&(q!==0?(Ki("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Tt=q,q=0):Tt=0);let Pt,Ct,Yt,le,ae,oe,be,Pe,We;const Ht=I.isCompressedTexture?I.mipmaps[Tt]:I.image;if(nt!==null)Pt=nt.max.x-nt.min.x,Ct=nt.max.y-nt.min.y,Yt=nt.isBox3?nt.max.z-nt.min.z:1,le=nt.min.x,ae=nt.min.y,oe=nt.isBox3?nt.min.z:0;else{const Fn=Math.pow(2,-q);Pt=Math.floor(Ht.width*Fn),Ct=Math.floor(Ht.height*Fn),I.isDataArrayTexture?Yt=Ht.depth:I.isData3DTexture?Yt=Math.floor(Ht.depth*Fn):Yt=1,le=0,ae=0,oe=0}ot!==null?(be=ot.x,Pe=ot.y,We=ot.z):(be=0,Pe=0,We=0);const kt=ne.convert(Y.format),zt=ne.convert(Y.type);let he;Y.isData3DTexture?(U.setTexture3D(Y,0),he=N.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(U.setTexture2DArray(Y,0),he=N.TEXTURE_2D_ARRAY):(U.setTexture2D(Y,0),he=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,Y.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,Y.unpackAlignment);const re=N.getParameter(N.UNPACK_ROW_LENGTH),ln=N.getParameter(N.UNPACK_IMAGE_HEIGHT),ni=N.getParameter(N.UNPACK_SKIP_PIXELS),dn=N.getParameter(N.UNPACK_SKIP_ROWS),di=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ht.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ht.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,le),N.pixelStorei(N.UNPACK_SKIP_ROWS,ae),N.pixelStorei(N.UNPACK_SKIP_IMAGES,oe);const ke=I.isDataArrayTexture||I.isData3DTexture,fn=Y.isDataArrayTexture||Y.isData3DTexture;if(I.isDepthTexture){const Fn=It.get(I),xn=It.get(Y),Tn=It.get(Fn.__renderTarget),zr=It.get(xn.__renderTarget);wt.bindFramebuffer(N.READ_FRAMEBUFFER,Tn.__webglFramebuffer),wt.bindFramebuffer(N.DRAW_FRAMEBUFFER,zr.__webglFramebuffer);for(let Wi=0;Wi<Yt;Wi++)ke&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,It.get(I).__webglTexture,q,oe+Wi),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,It.get(Y).__webglTexture,Tt,We+Wi)),N.blitFramebuffer(le,ae,Pt,Ct,be,Pe,Pt,Ct,N.DEPTH_BUFFER_BIT,N.NEAREST);wt.bindFramebuffer(N.READ_FRAMEBUFFER,null),wt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(q!==0||I.isRenderTargetTexture||It.has(I)){const Fn=It.get(I),xn=It.get(Y);wt.bindFramebuffer(N.READ_FRAMEBUFFER,$e),wt.bindFramebuffer(N.DRAW_FRAMEBUFFER,ze);for(let Tn=0;Tn<Yt;Tn++)ke?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Fn.__webglTexture,q,oe+Tn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Fn.__webglTexture,q),fn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,xn.__webglTexture,Tt,We+Tn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,xn.__webglTexture,Tt),q!==0?N.blitFramebuffer(le,ae,Pt,Ct,be,Pe,Pt,Ct,N.COLOR_BUFFER_BIT,N.NEAREST):fn?N.copyTexSubImage3D(he,Tt,be,Pe,We+Tn,le,ae,Pt,Ct):N.copyTexSubImage2D(he,Tt,be,Pe,le,ae,Pt,Ct);wt.bindFramebuffer(N.READ_FRAMEBUFFER,null),wt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else fn?I.isDataTexture||I.isData3DTexture?N.texSubImage3D(he,Tt,be,Pe,We,Pt,Ct,Yt,kt,zt,Ht.data):Y.isCompressedArrayTexture?N.compressedTexSubImage3D(he,Tt,be,Pe,We,Pt,Ct,Yt,kt,Ht.data):N.texSubImage3D(he,Tt,be,Pe,We,Pt,Ct,Yt,kt,zt,Ht):I.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Tt,be,Pe,Pt,Ct,kt,zt,Ht.data):I.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Tt,be,Pe,Ht.width,Ht.height,kt,Ht.data):N.texSubImage2D(N.TEXTURE_2D,Tt,be,Pe,Pt,Ct,kt,zt,Ht);N.pixelStorei(N.UNPACK_ROW_LENGTH,re),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ln),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ni),N.pixelStorei(N.UNPACK_SKIP_ROWS,dn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,di),Tt===0&&Y.generateMipmaps&&N.generateMipmap(he),wt.unbindTexture()},this.copyTextureToTexture3D=function(I,Y,nt=null,ot=null,q=0){return I.isTexture!==!0&&(Ki("WebGLRenderer: copyTextureToTexture3D function signature has changed."),nt=arguments[0]||null,ot=arguments[1]||null,I=arguments[2],Y=arguments[3],q=arguments[4]||0),Ki('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,Y,nt,ot,q)},this.initRenderTarget=function(I){It.get(I).__webglFramebuffer===void 0&&U.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?U.setTextureCube(I,0):I.isData3DTexture?U.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?U.setTexture2DArray(I,0):U.setTexture2D(I,0),wt.unbindTexture()},this.resetState=function(){M=0,T=0,E=null,wt.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ce._getUnpackColorSpace()}}const u0={type:"change"},Hl={type:"start"},mu={type:"end"},Qs=new Er,h0=new oi,U1=Math.cos(70*gt.DEG2RAD),Qe=new A,En=2*Math.PI,Fe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},_a=1e-6;class N1 extends jd{constructor(t,e=null){super(t,e),this.state=Fe.NONE,this.enabled=!0,this.target=new A,this.cursor=new A,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:No.ROTATE,MIDDLE:No.DOLLY,RIGHT:No.PAN},this.touches={ONE:Co.ROTATE,TWO:Co.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new A,this._lastQuaternion=new Yn,this._lastTargetPosition=new A,this._quat=new Yn().setFromUnitVectors(t.up,new A(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Fc,this._sphericalDelta=new Fc,this._scale=1,this._panOffset=new A,this._rotateStart=new _t,this._rotateEnd=new _t,this._rotateDelta=new _t,this._panStart=new _t,this._panEnd=new _t,this._panDelta=new _t,this._dollyStart=new _t,this._dollyEnd=new _t,this._dollyDelta=new _t,this._dollyDirection=new A,this._mouse=new _t,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=O1.bind(this),this._onPointerDown=z1.bind(this),this._onPointerUp=F1.bind(this),this._onContextMenu=X1.bind(this),this._onMouseWheel=G1.bind(this),this._onKeyDown=W1.bind(this),this._onTouchStart=H1.bind(this),this._onTouchMove=V1.bind(this),this._onMouseDown=B1.bind(this),this._onMouseMove=k1.bind(this),this._interceptControlDown=Y1.bind(this),this._interceptControlUp=Z1.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(u0),this.update(),this.state=Fe.NONE}update(t=null){const e=this.object.position;Qe.copy(e).sub(this.target),Qe.applyQuaternion(this._quat),this._spherical.setFromVector3(Qe),this.autoRotate&&this.state===Fe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(i)&&isFinite(o)&&(i<-Math.PI?i+=En:i>Math.PI&&(i-=En),o<-Math.PI?o+=En:o>Math.PI&&(o-=En),i<=o?this._spherical.theta=Math.max(i,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+o)/2?Math.max(i,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(Qe.setFromSpherical(this._spherical),Qe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Qe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const a=Qe.length();r=this._clampDistance(a*this._scale);const l=a-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const a=new A(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new A(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),r=Qe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Qs.origin.copy(this.object.position),Qs.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Qs.direction))<U1?this.object.lookAt(this.target):(h0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Qs.intersectPlane(h0,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>_a||8*(1-this._lastQuaternion.dot(this.object.quaternion))>_a||this._lastTargetPosition.distanceToSquared(this.target)>_a?(this.dispatchEvent(u0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?En/60*this.autoRotateSpeed*t:En/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Qe.setFromMatrixColumn(e,0),Qe.multiplyScalar(-t),this._panOffset.add(Qe)}_panUp(t,e){this.screenSpacePanning===!0?Qe.setFromMatrixColumn(e,1):(Qe.setFromMatrixColumn(e,0),Qe.crossVectors(this.object.up,Qe)),Qe.multiplyScalar(t),this._panOffset.add(Qe)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;Qe.copy(o).sub(this.target);let s=Qe.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/i.clientHeight,this.object.matrix),this._panUp(2*e*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),o=t-i.left,s=e-i.top,r=i.width,a=i.height;this._mouse.x=o/r*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(En*this._rotateDelta.x/e.clientHeight),this._rotateUp(En*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),o=.5*(t.pageY+e.y);this._rotateStart.set(i,o)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),o=.5*(t.pageY+e.y);this._panStart.set(i,o)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,o=t.pageY-e.y,s=Math.sqrt(i*i+o*o);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),o=.5*(t.pageX+i.x),s=.5*(t.pageY+i.y);this._rotateEnd.set(o,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(En*this._rotateDelta.x/e.clientHeight),this._rotateUp(En*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),o=.5*(t.pageY+e.y);this._panEnd.set(i,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,o=t.pageY-e.y,s=Math.sqrt(i*i+o*o);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new _t,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function z1(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function O1(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function F1(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(mu),this.state=Fe.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function B1(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case No.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Fe.DOLLY;break;case No.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Fe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Fe.ROTATE}break;case No.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Fe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Fe.PAN}break;default:this.state=Fe.NONE}this.state!==Fe.NONE&&this.dispatchEvent(Hl)}function k1(n){switch(this.state){case Fe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Fe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Fe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function G1(n){this.enabled===!1||this.enableZoom===!1||this.state!==Fe.NONE||(n.preventDefault(),this.dispatchEvent(Hl),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(mu))}function W1(n){this.enabled!==!1&&this._handleKeyDown(n)}function H1(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Co.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Fe.TOUCH_ROTATE;break;case Co.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Fe.TOUCH_PAN;break;default:this.state=Fe.NONE}break;case 2:switch(this.touches.TWO){case Co.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Fe.TOUCH_DOLLY_PAN;break;case Co.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Fe.TOUCH_DOLLY_ROTATE;break;default:this.state=Fe.NONE}break;default:this.state=Fe.NONE}this.state!==Fe.NONE&&this.dispatchEvent(Hl)}function V1(n){switch(this._trackPointer(n),this.state){case Fe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Fe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Fe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Fe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Fe.NONE}}function X1(n){this.enabled!==!1&&n.preventDefault()}function Y1(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Z1(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Hn=24,Qt=Hn/2,Z={PLINTH_BOTTOM:-3.25,SEABED:-2.7,WATER:0,BOARDING:.65,PIER:1.65,CURB_TOP:1.87,BREAKWATER:1.88,PARAPET_TOP:2.58},J={skyHorizon:16055551,skyMid:13168122,sunGold:16773314,concreteTop:14476517,concreteWet:12767444,concreteBlockLight:13753051,concreteBlockMid:12175306,concreteBlockDark:9611438,concreteTidal:6062213,concreteMoss:6064246,tetrapod:13292501,plinthTrim:4546667,seabedSand:9353398,seabedGravel:7117212,waterShallow:9167060,waterMid:5092792,waterDeep:2521482,waterFoam:16187135,ropeOrange:15098938,ropeWet:10241579,ropeNatural:13218700,bollardIron:2898242,rust:11032379,rustDark:7551788,boatWhite:16186107,boatCream:15660018,boatStripeTeal:3116702,boatStripeBlue:3435942,boatStripeRed:14241603,boatHullBottom:2843251,boatDeck:14280424,tireBlack:2897470,lifebuoyOrange:15753013,raincoatYellow:16107574,warehouseWall:14476775,warehouseRoof:7310748,waitingWall:15660532,waitingTrim:6136232,waitingRoof:6787742,vendingBody:15660277,vendingAccent:5088199,woodWarm:12094298,woodLight:13938818,woodDark:7229239,hillGrass:8110728,hillGrassLight:10475930,treeLeafLight:9097612,treeLeafMid:6072440,treeLeafDark:4029795,crateWhite:15857399,crateBlue:3901132,lighthouseRed:14830915,lighthouseWhite:16251900,caseSilver:13358554,caseDarkTrim:6057850,inkOutline:2638671},de={westPier:{minX:-12,maxX:-3.2,minZ:-7.6,maxZ:12},southPier:{minX:-3.2,maxX:2.8,minZ:4.8,maxZ:12},hillside:{minX:-12,maxX:-3.2,minZ:-12,maxZ:-5.8},breakwater:{minX:-3.2,maxX:5.2,minZ:-9.4,maxZ:-7.4,headX:5.2,headZ:-8.4,headRadius:1.25},outerBreakwater:{minX:6.4,maxX:11.75,minZ:-11.75,maxZ:-11.05},steps:{minX:-1.4,maxX:.2,minZ:4.8,maxZ:6.2},boardingPlatform:{minX:-1.6,maxX:1.4,minZ:3.4,maxZ:4.8},slipway:{minX:2.8,maxX:6,minZ:8.4,maxZ:11.2,topY:Z.PIER,bottomY:-.35},warehouse:{minX:-11.4,maxX:-6,minZ:-5.2,maxZ:-.4,wallH:3.6},waitingRoom:{minX:-11,maxX:-6.2,minZ:.6,maxZ:4.4,wallH:2.85},vendingMachine:{x:-5.45,z:4.05,rotY:0}},ki=[{id:"boat1",name:"Shiomaru-1",type:"sportCabin",x:-2.22,z:.68,rotY:Math.PI+.04,length:3.35,beam:1.32,stripeColor:J.boatStripeTeal,phase:0,mooringQuayPoints:[{x:-3.55,y:Z.PIER+.22,z:-.55},{x:-3.55,y:Z.PIER+.22,z:2.65}],fenderSide:"port",quayNormalX:1},{id:"boat2",name:"Kaisei-2",type:"fishingWork",x:-2.18,z:-3.38,rotY:Math.PI-.03,length:3.52,beam:1.34,stripeColor:J.boatStripeBlue,phase:1.8,mooringQuayPoints:[{x:-3.55,y:Z.PIER+.22,z:-4.85},{x:-3.55,y:Z.PIER+.22,z:-1.55}],fenderSide:"port",quayNormalX:1},{id:"boat3",name:"Nagi-3",type:"sportCabin",x:.95,z:-6.18,rotY:Math.PI*.5+.04,length:3.45,beam:1.3,stripeColor:J.boatStripeRed,phase:3.4,mooringQuayPoints:[{x:-.65,y:Z.BREAKWATER+.2,z:-7.65},{x:2.55,y:Z.BREAKWATER+.2,z:-7.65}],fenderSide:"port",quayNormalZ:1},{id:"boat4",name:"Minato-4",type:"compactCabin",x:3.88,z:4.55,rotY:Math.PI-.14,length:3.05,beam:1.2,stripeColor:J.boatStripeTeal,phase:4.9,mooringQuayPoints:[{x:2.45,y:Z.PIER+.22,z:5.25},{x:2.45,y:Z.PIER+.22,z:6.45}],fenderSide:"starboard",quayNormalX:1}],q1=[{x:-3.55,z:-4.85,ropeToWater:!1},{x:-3.55,z:-1.55,ropeToWater:!1},{x:-3.55,z:-.55,ropeToWater:!1},{x:-3.55,z:2.65,ropeToWater:!1},{x:2.45,z:5.25,ropeToWater:!0},{x:2.45,z:6.45,ropeToWater:!0},{x:2.45,z:7.65,ropeToWater:!0},{x:2.45,z:11.45,ropeToWater:!0},{x:-.65,z:-7.65,y:Z.BREAKWATER,ropeToWater:!1},{x:2.55,z:-7.65,y:Z.BREAKWATER,ropeToWater:!1}],j1=[{x:-3.85,z:5.05,height:4.5,armAngle:.75},{x:-3.85,z:-5.45,height:4.5,armAngle:.2},{x:-9.8,z:5.5,height:4.4,armAngle:-.4}],io=[{x:-.6,z:8.6,rx:1.65,rz:1.15},{x:-4.8,z:7.2,rx:1.9,rz:1.25},{x:-4.5,z:1.9,rx:1.15,rz:1.45},{x:-4.6,z:-2.6,rx:1.05,rz:1.35},{x:.75,z:6.9,rx:1,rz:.85}],Mr={case1:{x:-2.45,z:7.35,rotY:.22},case2:{x:-1.78,z:7.52,rotY:.14},umbrella:{x:-1.62,z:5.52,rotY:.65},lighthouse:{x:5.2,y:Z.BREAKWATER,z:-8.4}},xa=[{x:-1.35,y:Z.PIER+.88,z:5.38,targetY:Z.PIER,isWater:!1},{x:-1.85,y:Z.PIER+.76,z:5.72,targetY:Z.PIER,isWater:!1},{x:-3.28,y:Z.PIER+4.35,z:5.55,targetY:Z.PIER,isWater:!1},{x:-3.05,y:Z.PIER+4.35,z:-5.3,targetY:Z.WATER,isWater:!0},{x:-1.55,y:.58,z:1.15,targetY:Z.WATER,isWater:!0},{x:-1.52,y:.58,z:-3.25,targetY:Z.WATER,isWater:!0},{x:.95,y:.58,z:-5.52,targetY:Z.WATER,isWater:!0},{x:4.45,y:.55,z:4.5,targetY:Z.WATER,isWater:!0}],Vl=[{x:10.6,y:-.25,z:10.6,scale:.92,rx:.25,ry:.4,rz:-.15},{x:9.5,y:-.35,z:10.95,scale:.88,rx:-.3,ry:1.8,rz:.25},{x:10.95,y:-.32,z:9.35,scale:.9,rx:.4,ry:2.5,rz:.1},{x:10.1,y:.42,z:10.1,scale:.85,rx:.85,ry:.9,rz:.35},{x:8.65,y:-.55,z:11.1,scale:.82,rx:.15,ry:3.7,rz:-.4},{x:11.15,y:-.52,z:8.15,scale:.84,rx:-.2,ry:.7,rz:.45},{x:9.25,y:.22,z:10.55,scale:.78,rx:1.1,ry:2.2,rz:-.3},{x:6.45,y:-.25,z:-8.9,scale:.82,rx:.3,ry:.5,rz:.2},{x:5.95,y:-.32,z:-9.65,scale:.85,rx:-.4,ry:1.6,rz:-.25},{x:4.85,y:-.3,z:-9.85,scale:.84,rx:.25,ry:2.8,rz:.15},{x:3.65,y:-.35,z:-9.8,scale:.82,rx:-.15,ry:3.9,rz:.3},{x:2.45,y:-.4,z:-9.85,scale:.8,rx:.5,ry:1.1,rz:-.35},{x:5.55,y:.32,z:-9.45,scale:.78,rx:.95,ry:2.1,rz:.2}];function ai(n,t,e){const i=Math.sin(n*.62+t*.38+e*1.35)*.048,o=Math.sin(-n*.45+t*.82+e*1.05+1.3)*.036,s=Math.cos(n*1.15-t*.95+e*1.9)*.018;return i+o+s}function gu(n,t,e){const o=ai(n+.25,t,e),s=ai(n-.25,t,e),r=ai(n,t+.25,e),a=ai(n,t-.25,e);return{dx:(o-s)/(2*.25),dz:(r-a)/(2*.25)}}function Xl(n,t,e=0){const i=de.westPier,o=de.southPier,s=de.breakwater,r=de.hillside;if(n>=i.minX-e&&n<=i.maxX+e&&t>=i.minZ-e&&t<=i.maxZ+e||n>=r.minX-e&&n<=r.maxX+e&&t>=r.minZ-e&&t<=r.maxZ+e||n>=o.minX-e&&n<=o.maxX+e&&t>=o.minZ-e&&t<=o.maxZ+e||n>=s.minX-e&&n<=s.maxX+e&&t>=s.minZ-e&&t<=s.maxZ+e)return!0;const a=n-s.headX,l=t-s.headZ;return a*a+l*l<=(s.headRadius+e)*(s.headRadius+e)}let ya=null,Ma=null,wa=null;function Sa(n){const t=n.length,e=new Uint8Array(t*4);for(let o=0;o<t;o++){const s=n[o];e[o*4+0]=s,e[o*4+1]=s,e[o*4+2]=s,e[o*4+3]=255}const i=new $0(e,t,1,Pn);return i.minFilter=wn,i.magFilter=wn,i.generateMipmaps=!1,i.needsUpdate=!0,i}function $1(n="soft3"){return n==="crisp4"?(Ma||(Ma=Sa([132,182,224,255])),Ma):n==="foliage"?(wa||(wa=Sa([122,178,228,255])),wa):(ya||(ya=Sa([148,206,255])),ya)}function O(n={}){const{color:t=16777215,map:e=null,gradient:i="soft3",transparent:o=!1,opacity:s=1,side:r=ti,emissive:a=0,emissiveIntensity:l=0,emissiveMap:c=null,depthWrite:u=!0,alphaTest:h=0,polygonOffset:f=!1,polygonOffsetFactor:p=0,polygonOffsetUnits:m=0}=n;return new Gd({color:t,map:e,gradientMap:$1(i),transparent:o,opacity:s,side:r,emissive:a,emissiveIntensity:l,emissiveMap:c,depthWrite:u,alphaTest:h,polygonOffset:f,polygonOffsetFactor:p,polygonOffsetUnits:m})}const ba=new Map;function K1(n=.018,t=J.inkOutline,e=.78){const i=`${n.toFixed(4)}_${t}_${e.toFixed(2)}`;if(ba.has(i))return ba.get(i);const o=new Ge({side:gn,transparent:e<.99,depthWrite:!0,uniforms:{uThickness:{value:n},uColor:{value:new xt(t)},uOpacity:{value:e}},vertexShader:`
      uniform float uThickness;
      void main() {
        // Compute world-space normal so non-uniform scaling doesn't bloat outlines
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vec3 worldNormal = normalize(mat3(modelMatrix) * normal);
        // Slightly scale thickness with camera distance so far elements stay crisp & slender
        float dist = length(cameraPosition - worldPos.xyz);
        float adaptive = uThickness * clamp(dist * 0.048, 0.55, 1.65);
        worldPos.xyz += worldNormal * adaptive;
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uOpacity;
      void main() {
        gl_FragColor = vec4(uColor, uOpacity);
      }
    `});return ba.set(i,o),o}function Nn(n,t=.016,e=J.inkOutline,i=.78){const o=new B(n.geometry,K1(t,e,i));return o.name=`${n.name||"mesh"}_outline`,o.castShadow=!1,o.receiveShadow=!1,o.userData.isOutline=!0,n.add(o),o}const Ta=new Map;function J1(n=J.inkOutline,t=.48){const e=`${n}_${t.toFixed(2)}`;if(Ta.has(e))return Ta.get(e);const i=new Ar({color:n,transparent:!0,opacity:t,depthWrite:!1});return Ta.set(e,i),i}function vu(n,t=28,e=J.inkOutline,i=.45){const o=new yd(n.geometry,t),s=new ad(o,J1(e,i));return s.name=`${n.name||"mesh"}_edges`,s.renderOrder=2,s.userData.isOutline=!0,n.add(s),s}const Ea=new Map;function On(n,t,e,i,{repeat:o=[1,1],srgb:s=!0}={}){if(Ea.has(n))return Ea.get(n);const r=document.createElement("canvas");r.width=t,r.height=e;const a=r.getContext("2d");i(a,t,e);const l=new Rr(r);return l.wrapS=ei,l.wrapT=ei,l.repeat.set(o[0],o[1]),s&&(l.colorSpace=en),l.anisotropy=4,l.needsUpdate=!0,Ea.set(n,l),l}function Ti(n=4,t=4){return On(`concrete_deck_${n}_${t}`,512,512,(e,i,o)=>{e.fillStyle="#dce5e6",e.fillRect(0,0,i,o);for(let r=0;r<48;r++){const a=r*97%i,l=r*173%o,c=28+r%5*18,u=e.createRadialGradient(a,l,2,a,l,c);u.addColorStop(0,r%3===0?"rgba(155, 184, 190, 0.24)":"rgba(246, 252, 253, 0.22)"),u.addColorStop(1,"rgba(200, 218, 222, 0)"),e.fillStyle=u,e.fillRect(0,0,i,o)}for(let r=0;r<1600;r++){const a=(r*53+r%19*11)%i,l=(r*127+r%23*7)%o;e.fillStyle=r%2===0?"rgba(120, 145, 152, 0.13)":"rgba(255, 255, 255, 0.22)",e.fillRect(a,l,2,2)}e.strokeStyle="rgba(104, 132, 140, 0.42)",e.lineWidth=2;const s=i/4;for(let r=0;r<=4;r++)e.beginPath(),e.moveTo(r*s,0),e.lineTo(r*s,o),e.stroke(),e.beginPath(),e.moveTo(0,r*s),e.lineTo(i,r*s),e.stroke();e.strokeStyle="rgba(255, 255, 255, 0.35)",e.lineWidth=1;for(let r=0;r<=4;r++)e.beginPath(),e.moveTo(r*s+2,0),e.lineTo(r*s+2,o),e.stroke()},{repeat:[n,t]})}function Ml(n=3){return On(`seawall_masonry_${n}`,512,512,(t,e,i)=>{const o=t.createLinearGradient(0,0,0,i);o.addColorStop(0,"#dae3e4"),o.addColorStop(.26,"#c6d3d6"),o.addColorStop(.36,"#9cb5ba"),o.addColorStop(.45,"#6d9496"),o.addColorStop(.56,"#4d7d78"),o.addColorStop(.75,"#46747e"),o.addColorStop(1,"#36606d"),t.fillStyle=o,t.fillRect(0,0,e,i);const s=7,r=i/s;for(let l=0;l<s;l++){const c=l*r,u=l===0?4:3,h=e/u,f=l%2*(h*.45);for(let p=-1;p<=u;p++){const m=p*h+f,x=((l*7+p*13)%5-2)*7;t.fillStyle=x>0?`rgba(255,255,255,${x*.009})`:`rgba(38,68,78,${-x*.011})`,t.fillRect(m+2,c+2,h-4,r-4),t.strokeStyle="rgba(42, 68, 78, 0.55)",t.lineWidth=3,t.strokeRect(m,c,h,r),t.strokeStyle="rgba(240, 250, 252, 0.28)",t.lineWidth=1.5,t.beginPath(),t.moveTo(m+2,c+3),t.lineTo(m+h-2,c+3),t.stroke()}}const a=(l,c,u,h)=>{t.strokeStyle=u,t.lineWidth=h,t.beginPath();for(let f=0;f<=e;f+=8){const p=l+Math.sin(f*.045)*c+Math.cos(f*.11)*(c*.5);f===0?t.moveTo(f,p):t.lineTo(f,p)}t.stroke()};a(i*.34,5,"rgba(72, 108, 114, 0.45)",9),a(i*.42,6,"rgba(56, 102, 88, 0.52)",14),a(i*.52,7,"rgba(42, 92, 78, 0.48)",18);for(let l=0;l<26;l++){const c=(l*37+11)%e,u=40+l%7*26;t.fillStyle="rgba(78, 108, 115, 0.16)",t.fillRect(c,0,3+l%3,u)}for(let l=0;l<260;l++){const c=(l*67+13)%e,u=i*.38+l*29%Math.floor(i*.28);t.fillStyle=l%3===0?"rgba(235, 240, 234, 0.55)":"rgba(196, 212, 206, 0.42)",t.beginPath(),t.arc(c,u,1.5+l%3,0,Math.PI*2),t.fill()}},{repeat:[n,1]})}function Q1(n=4){return On(`hazard_stripe_${n}`,256,128,(t,e,i)=>{t.fillStyle="#f6c82b",t.fillRect(0,0,e,i),t.fillStyle="#26323a";const o=36;for(let r=-i;r<e+i;r+=o*2)t.beginPath(),t.moveTo(r,0),t.lineTo(r+o,0),t.lineTo(r+o-i*.75,i),t.lineTo(r-i*.75,i),t.closePath(),t.fill();for(let r=0;r<120;r++){const a=r*41%e,l=r*19%i,c=2+r%5*1.6;t.fillStyle=r%3===0?"rgba(216, 224, 226, 0.48)":"rgba(130, 152, 158, 0.25)",t.fillRect(a,l,c*1.4,c*.8)}const s=t.createLinearGradient(0,i*.65,0,i);s.addColorStop(0,"rgba(65, 98, 108, 0)"),s.addColorStop(1,"rgba(55, 86, 96, 0.38)"),t.fillStyle=s,t.fillRect(0,i*.65,e,i*.35)},{repeat:[n,1]})}function Lo(n="#b8cad0",t=.35,e=2,i=1){return On(`corrugated_${n}_${t}_${e}_${i}`,256,256,(o,s,r)=>{o.fillStyle=n,o.fillRect(0,0,s,r);const a=16,l=s/a;for(let u=0;u<a;u++){const h=u*l;o.fillStyle="rgba(255, 255, 255, 0.26)",o.fillRect(h,0,l*.35,r),o.fillStyle="rgba(42, 72, 84, 0.22)",o.fillRect(h+l*.55,0,l*.35,r)}const c=Math.floor(35*t);for(let u=0;u<c;u++){const h=(u*59+17)%s,f=u%2===0?r-45-u%40:u%25;o.fillStyle="rgba(168, 92, 58, 0.34)",o.fillRect(h,f,4+u%7,18+u%34)}},{repeat:[e,i]})}function tv(n="#4f6d7e",t=4,e=3){return On(`roof_tile_${n}_${t}_${e}`,256,256,(i,o,s)=>{i.fillStyle=n,i.fillRect(0,0,o,s);const r=8,a=8,l=o/a,c=s/r;for(let u=0;u<r;u++)for(let h=0;h<a;h++){const f=h*l,p=u*c;i.fillStyle=(u+h)%2===0?"rgba(255,255,255,0.08)":"rgba(20,40,52,0.12)",i.fillRect(f,p,l,c),i.strokeStyle="rgba(28, 46, 58, 0.55)",i.lineWidth=2,i.beginPath(),i.moveTo(f,p+c),i.quadraticCurveTo(f+l*.5,p+c-5,f+l,p+c),i.stroke(),i.strokeStyle="rgba(220, 240, 248, 0.25)",i.lineWidth=1.5,i.beginPath(),i.moveTo(f+2,p+3),i.lineTo(f+2,p+c-2),i.stroke()}},{repeat:[t,e]})}function Fi(n="#c89e6e",t=2,e=2){return On(`wood_${n}_${t}_${e}`,256,256,(i,o,s)=>{i.fillStyle=n,i.fillRect(0,0,o,s);const r=6,a=s/r;for(let l=0;l<r;l++){const c=l*a;i.fillStyle=l%2===0?"rgba(255,245,225,0.1)":"rgba(72,48,30,0.1)",i.fillRect(0,c,o,a),i.strokeStyle="rgba(92, 62, 38, 0.16)",i.lineWidth=1;for(let u=0;u<5;u++)i.beginPath(),i.moveTo(0,c+6+u*(a/6)),i.bezierCurveTo(o*.33,c+4+u*6,o*.66,c+9+u*6,o,c+6+u*(a/6)),i.stroke();i.strokeStyle="rgba(65, 44, 28, 0.55)",i.lineWidth=2,i.beginPath(),i.moveTo(0,c),i.lineTo(o,c),i.stroke()}},{repeat:[t,e]})}function ev(){return On("harbor_sign_jp",512,384,(n,t,e)=>{n.fillStyle="#eff3ef",n.fillRect(0,0,t,e),n.strokeStyle="#3b7e8a",n.lineWidth=14,n.strokeRect(18,18,t-36,e-36),n.fillStyle="#3c8594",n.fillRect(30,30,t-60,96),n.fillStyle="#f7fbfc",n.font='bold 58px "Hiragino Kaku Gothic ProN", "Yu Gothic", sans-serif',n.textAlign="center",n.fillText("潮見漁港",t/2,98),n.fillStyle="#e05744",n.fillRect(46,152,t-92,88),n.fillStyle="#fff9f2",n.font='bold 50px "Hiragino Kaku Gothic ProN", "Yu Gothic", sans-serif',n.fillText("注意 落水危険",t/2,214),n.fillStyle="#33535e",n.font='bold 28px "Hiragino Kaku Gothic ProN", "Yu Gothic", sans-serif',n.fillText("足元が濡れています・立入注意",t/2,294),n.font="22px sans-serif",n.fillStyle="#5a7e8a",n.fillText("SHIOMI FISHING HARBOR  NO.3 PIER",t/2,336),n.fillStyle="rgba(244, 248, 245, 0.22)",n.fillRect(0,0,t,e);for(let i=0;i<18;i++){n.fillStyle="rgba(165, 86, 52, 0.32)";const o=i*89%t,s=i<9?14:e-32;n.fillRect(o,s,10+i%12,18)}},{repeat:[1,1]})}function nv(){return On("auction_chalkboard",512,320,(n,t,e)=>{n.fillStyle="#294542",n.fillRect(0,0,t,e),n.fillStyle="rgba(220, 240, 235, 0.07)",n.fillRect(24,24,t-48,e-48),n.strokeStyle="#9c6e44",n.lineWidth=18,n.strokeRect(9,9,t-18,e-18),n.fillStyle="#f5f9f2",n.font='bold 34px "Hiragino Kaku Gothic ProN", sans-serif',n.fillText("本日の水揚げ・競り値",36,68),n.strokeStyle="rgba(245, 249, 242, 0.65)",n.lineWidth=2,n.beginPath(),n.moveTo(32,82),n.lineTo(t-32,82),n.stroke();const i=[["マアジ","¥ 480 / kg","#ffe38a"],["サバ","¥ 350 / kg","#f2f7f5"],["マダイ","¥ 1,280 / kg","#ffbfa8"],["アオリイカ","¥ 760 / kg","#a8f0e4"],["カサゴ","¥ 620 / kg","#f2f7f5"]];n.font='26px "Hiragino Kaku Gothic ProN", sans-serif',i.forEach(([o,s,r],a)=>{const l=124+a*38;n.fillStyle=r,n.textAlign="left",n.fillText(o,42,l),n.textAlign="right",n.fillText(s,t-42,l)})},{repeat:[1,1]})}function iv(){return On("ferry_timetable",384,512,(n,t,e)=>{n.fillStyle="#f3f5ec",n.fillRect(0,0,t,e),n.fillStyle="#478b96",n.fillRect(16,16,t-32,64),n.fillStyle="#ffffff",n.font='bold 30px "Hiragino Kaku Gothic ProN", sans-serif',n.textAlign="center",n.fillText("定期船 時刻表",t/2,58),n.strokeStyle="#6f9ba3",n.lineWidth=2,[["07:15","潮見 → 青島"],["09:30","潮見 → 青島"],["11:45","潮見 → 青島"],["14:10","潮見 → 青島"],["16:25","潮見 → 青島"],["17:50","最終便"]].forEach(([o,s],r)=>{const a=112+r*60;n.fillStyle=r%2===0?"#e5f0ee":"#f7f9f4",n.fillRect(22,a-30,t-44,52),n.strokeRect(22,a-30,t-44,52),n.fillStyle=r===5?"#c94c42":"#2c4c57",n.font="bold 28px monospace",n.textAlign="left",n.fillText(o,36,a+6),n.font='22px "Hiragino Kaku Gothic ProN", sans-serif',n.fillText(s,152,a+4)}),n.fillStyle="rgba(246, 245, 232, 0.2)",n.fillRect(0,0,t,e)},{repeat:[1,1]})}function tr(n="radar"){return On(`screen_${n}`,256,256,(t,e,i)=>{if(n==="radar"){t.fillStyle="#0c292b",t.fillRect(0,0,e,i);const o=e/2,s=i/2;t.strokeStyle="#3ef0b4",t.lineWidth=2,[36,72,108].forEach(a=>{t.beginPath(),t.arc(o,s,a,0,Math.PI*2),t.stroke()}),t.beginPath(),t.moveTo(o-112,s),t.lineTo(o+112,s),t.moveTo(o,s-112),t.lineTo(o,s+112),t.stroke();const r=t.createRadialGradient(o,s,2,o,s,108);r.addColorStop(0,"rgba(92, 255, 198, 0.72)"),r.addColorStop(1,"rgba(62, 240, 180, 0.08)"),t.fillStyle=r,t.beginPath(),t.moveTo(o,s),t.arc(o,s,108,-.85,-.15),t.closePath(),t.fill(),t.fillStyle="#9dffdd",[[168,86,5],[96,152,4],[148,172,6]].forEach(([a,l,c])=>{t.beginPath(),t.arc(a,l,c,0,Math.PI*2),t.fill()})}else{t.fillStyle="#11304d",t.fillRect(0,0,e,i),t.strokeStyle="rgba(110, 215, 255, 0.35)",t.lineWidth=1.5;for(let o=40;o<i;o+=45)t.beginPath(),t.moveTo(0,o),t.lineTo(e,o),t.stroke();t.fillStyle="#e6923c",t.beginPath(),t.moveTo(0,i);for(let o=0;o<=e;o+=16)t.lineTo(o,i*.72+Math.sin(o*.04)*18);t.lineTo(e,i),t.closePath(),t.fill(),t.strokeStyle="#ffec70",t.lineWidth=4,[[72,110],[116,128],[164,96],[192,138]].forEach(([o,s])=>{t.beginPath(),t.arc(o,s,12,Math.PI*1.15,Math.PI*1.85),t.stroke()}),t.fillStyle="#c8f6ff",t.font="bold 26px monospace",t.fillText("14.8m",14,34)}},{repeat:[1,1]})}function ov(){return On("nautical_chart",256,192,(n,t,e)=>{n.fillStyle="#f5f0dd",n.fillRect(0,0,t,e),n.fillStyle="#d4e9e4",n.fillRect(10,10,t-20,e-20),n.fillStyle="#e7dfc0",n.beginPath(),n.moveTo(10,10),n.lineTo(118,10),n.quadraticCurveTo(92,74,135,112),n.lineTo(95,182),n.lineTo(10,182),n.closePath(),n.fill(),n.strokeStyle="#4c8b99",n.lineWidth=1.5,n.strokeRect(10,10,t-20,e-20),n.strokeStyle="#d95344",n.setLineDash([6,4]),n.beginPath(),n.moveTo(118,86),n.lineTo(188,52),n.lineTo(222,146),n.stroke(),n.setLineDash([]),n.strokeStyle="#3a6270",n.beginPath(),n.arc(196,126,22,0,Math.PI*2),n.stroke()},{repeat:[1,1]})}function sv(){return On("vending_display",256,256,(n,t,e)=>{n.fillStyle="#f6fcff",n.fillRect(0,0,t,e);const i=["#38a3d1","#e85d48","#5ec47c","#f5c238","#f28b50","#63c5c2","#4c79c7","#e87aa4"];for(let o=0;o<3;o++){const s=18+o*78;n.fillStyle="#dcedf2",n.fillRect(12,s,t-24,62);for(let r=0;r<7;r++){const a=20+r*31;n.fillStyle=i[(o*7+r)%i.length],n.fillRect(a,s+12,20,36),n.fillStyle="rgba(255,255,255,0.45)",n.fillRect(a+3,s+14,5,30),n.fillStyle=o===2&&r>4?"#e04e42":"#3a9ad9",n.fillRect(a,s+51,20,7)}}},{repeat:[1,1]})}function rv(){return On("clock_face",128,128,(n,t,e)=>{const i=t/2,o=e/2;n.fillStyle="#f8f8f2",n.beginPath(),n.arc(i,o,58,0,Math.PI*2),n.fill(),n.strokeStyle="#334d57",n.lineWidth=4,n.stroke();for(let s=0;s<12;s++){const r=s/12*Math.PI*2;n.beginPath(),n.moveTo(i+Math.cos(r)*44,o+Math.sin(r)*44),n.lineTo(i+Math.cos(r)*52,o+Math.sin(r)*52),n.stroke()}n.lineWidth=4,n.beginPath(),n.moveTo(i,o),n.lineTo(i+26,o+12),n.stroke(),n.lineWidth=2.5,n.beginPath(),n.moveTo(i,o),n.lineTo(i-28,o+28),n.stroke()},{repeat:[1,1]})}function _u(n=.28){return new Ge({transparent:!0,depthWrite:!1,blending:ci,side:me,uniforms:{uTime:{value:0},uIntensity:{value:n},uColorA:{value:new xt(10941934)},uColorB:{value:new xt(16773562)}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uIntensity;
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      varying vec2 vUv;

      float causticPattern(vec2 p, float t) {
        vec2 p1 = p * 5.2 + vec2(t * 0.42, t * 0.28);
        vec2 p2 = p * 6.8 - vec2(t * 0.35, -t * 0.48);
        float a = sin(p1.x + sin(p1.y * 1.4 + t * 0.7));
        float b = sin(p2.y + cos(p2.x * 1.3 - t * 0.8));
        float net = 1.0 - abs(a + b) * 0.52;
        return smoothstep(0.68, 0.96, net);
      }

      void main() {
        float c1 = causticPattern(vUv, uTime);
        float c2 = causticPattern(vUv * 1.3 + 0.4, uTime * 1.15);
        float pattern = clamp(c1 * 0.75 + c2 * 0.45, 0.0, 1.0);
        // Posterize slightly for crisp anime ceiling shimmer
        pattern = smoothstep(0.25, 0.45, pattern) * 0.55 + smoothstep(0.65, 0.78, pattern) * 0.45;
        // Soft edge fade
        vec2 edge = smoothstep(0.0, 0.16, vUv) * smoothstep(1.0, 0.84, vUv);
        float mask = edge.x * edge.y;
        vec3 col = mix(uColorA, uColorB, smoothstep(0.55, 0.9, pattern));
        gl_FragColor = vec4(col, pattern * mask * uIntensity);
      }
    `})}function Nr(n,t=!0,e=!0){return n.traverse(i=>{i.isMesh&&!i.userData.isOutline&&!i.userData.noShadow&&(i.castShadow=t,i.receiveShadow=e)}),n}function C(n,t,e={}){const{outline:i="none",outlineThickness:o=.015,outlineColor:s=J.inkOutline,outlineOpacity:r=.75,edgeAngle:a=28,edgeOpacity:l=.42,castShadow:c=!0,receiveShadow:u=!0,position:h=null,rotation:f=null,scale:p=null,name:m=""}=e,x=new B(n,t);return m&&(x.name=m),x.castShadow=c,x.receiveShadow=u,h&&x.position.set(h[0],h[1],h[2]),f&&x.rotation.set(f[0],f[1],f[2]),p&&(Array.isArray(p)?x.scale.set(p[0],p[1],p[2]):x.scale.setScalar(p)),(i==="hull"||i==="both")&&Nn(x,o,s,r),(i==="edges"||i==="both")&&vu(x,a,s,l),x}function av(n,t,e=.25,i=14){const o=[];for(let s=0;s<=i;s++){const r=s/i,a=gt.lerp(n.x,t.x,r),l=gt.lerp(n.z,t.z,r),c=4*r*(1-r)*e,u=gt.lerp(n.y,t.y,r)-c;o.push(new A(a,u,l))}return o}function Yl(n,t,e=.25,i=.025,o=14,s=6){const r=av(n,t,e,o),a=new He(r);return new Ue(a,o,i,s,!1)}function lv(n,t=.028,e=12,i=5){const o=new He([new A(0,0,0),new A(0,-.2,.5),new A(0,0,1)]),s=new Ue(o,e,t,i,!1),r=new B(s,n);r.castShadow=!0,r.receiveShadow=!1;const a=Array.from({length:e+1},()=>new A),l=new A,c=new A,u=new A,h=new A(0,1,0),f=new A(1,0,0);function p(m,x,g){const d=s.attributes.position,v=s.attributes.normal;for(let _=0;_<=e;_++){const w=_/e;a[_].set(m.x+(x.x-m.x)*w,m.y+(x.y-m.y)*w-4*w*(1-w)*g,m.z+(x.z-m.z)*w)}let y=0;for(let _=0;_<=e;_++){const w=a[Math.max(0,_-1)],M=a[Math.min(e,_+1)];l.subVectors(M,w).normalize();const T=Math.abs(l.y)>.92?f:h;c.crossVectors(l,T).normalize(),u.crossVectors(l,c).normalize();const E=a[_];for(let S=0;S<=i;S++){const b=S/i*Math.PI*2,R=Math.cos(b),D=Math.sin(b),L=c.x*R+u.x*D,z=c.y*R+u.y*D,F=c.z*R+u.z*D;d.setXYZ(y,E.x+L*t,E.y+z*t,E.z+F*t),v.setXYZ(y,L,z,F),y++}}d.needsUpdate=!0,v.needsUpdate=!0}return{mesh:r,update:p}}function uo(n){let t=n>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const wr=Z.PIER-Z.SEABED,wl=4.2,Li=6.4;function Gn(n=!1){return{positions:[],normals:[],uvs:[],colors:n?[]:null}}const d0=new A,f0=new A,er=new A;function p0(n,t,e,i,o,s,r,a,l=null,c=null,u=null){d0.set(e[0]-t[0],e[1]-t[1],e[2]-t[2]),f0.set(i[0]-t[0],i[1]-t[1],i[2]-t[2]),er.crossVectors(d0,f0);const h=er.x*a[0]+er.y*a[1]+er.z*a[2]<0,f=h?[t,i,e]:[t,e,i],p=h?[o,r,s]:[o,s,r],m=h?[l,u,c]:[l,c,u],x=a[0],g=a[1],d=a[2];for(let v=0;v<3;v++)if(n.positions.push(f[v][0],f[v][1],f[v][2]),n.normals.push(x,g,d),n.uvs.push(p[v][0],p[v][1]),n.colors){const y=m[v]||[1,1,1];n.colors.push(y[0],y[1],y[2])}}function rn(n,t,e,i,o,s,r,a,l,c,u=null,h=null,f=null,p=null){p0(n,t,e,i,s,r,a,c,u,h,f),p0(n,t,i,o,s,a,l,c,u,f,p)}function Wn(n){const t=new we;return t.setAttribute("position",new qt(n.positions,3)),t.setAttribute("normal",new qt(n.normals,3)),t.setAttribute("uv",new qt(n.uvs,2)),n.colors&&t.setAttribute("color",new qt(n.colors,3)),t.computeBoundingSphere(),t}function xi(n,t,e,i,o,s,r=1.2){const a=Math.max(1,Math.round((e-t)/r)),l=Math.max(1,Math.round((o-i)/r)),c=[0,1,0];for(let u=0;u<a;u++){const h=gt.lerp(t,e,u/a),f=gt.lerp(t,e,(u+1)/a);for(let p=0;p<l;p++){const m=gt.lerp(i,o,p/l),x=gt.lerp(i,o,(p+1)/l);rn(n,[h,s,m],[h,s,x],[f,s,x],[f,s,m],[h/Li,m/Li],[h/Li,x/Li],[f/Li,x/Li],[f/Li,m/Li],c)}}}function tn(n,t,e,i,o,s,r,a,l=0){const c=Math.hypot(i-t,o-e),u=l/wl,h=(l+c)/wl,f=gt.clamp((s-Z.SEABED)/wr,0,1),p=gt.clamp((r-Z.SEABED)/wr,0,1);rn(n,[t,s,e],[i,s,o],[i,r,o],[t,r,e],[u,f],[h,f],[h,p],[u,p],a)}function cv(n){const t=n.map(c=>c.index?c.toNonIndexed():c);let e=0,i=!0;for(const c of t)e+=c.attributes.position.count,c.attributes.uv||(i=!1);const o=new Float32Array(e*3),s=new Float32Array(e*3),r=i?new Float32Array(e*2):null;let a=0;for(const c of t){const u=c.attributes.position;c.attributes.normal||c.computeVertexNormals();const h=c.attributes.normal;o.set(u.array,a*3),s.set(h.array,a*3),r&&c.attributes.uv&&r.set(c.attributes.uv.array,a*2),a+=u.count}const l=new we;l.setAttribute("position",new Ze(o,3)),l.setAttribute("normal",new Ze(s,3)),r&&l.setAttribute("uv",new Ze(r,2)),l.computeBoundingSphere();for(let c=0;c<t.length;c++)t[c]!==n[c]&&t[c].dispose();return l}function uv(n,t,e=0){const i=de.slipway;return n>=i.minX-e&&n<=i.maxX+e&&t>=i.minZ-e&&t<=i.maxZ+e}function hv(n,t,e=0){const i=de.boardingPlatform;return n>=i.minX-e&&n<=i.maxX+e&&t>=i.minZ-e&&t<=i.maxZ+e}function Sr(n,t,e=0){return Xl(n,t,e)||uv(n,t,e)||hv(n,t,e)}function eo(n){const t=de.slipway,e=gt.clamp((n-t.minX)/(t.maxX-t.minX),0,1);return gt.lerp(t.topY,t.bottomY,e)}function wi(n,t){let e=-2.56+Math.sin(n*.42+t*.28)*.065+Math.cos(n*.68-t*.52+.7)*.045+Math.sin(n*1.15+t*.95)*.022;const i=n-10.25,o=t-10.15;e+=.46*Math.exp(-(i*i+o*o)/6.2);const s=(n-4.75)*.72,r=t+9.65;if(e+=.44*Math.exp(-(s*s+r*r)/5.2),n>-3.4&&n<-1&&t>-7.5&&t<4.8){const c=Math.max(0,n+3.2);e+=.16*Math.exp(-(c*c)/1.8)}if(n>2.6&&n<5.6&&t>4.6&&t<8.4){const c=Math.max(0,n-2.8);e+=.14*Math.exp(-(c*c)/1.6)}if(n>5.8&&n<7.8&&t>8&&t<11.4){const c=Math.max(0,n-6);e+=.15*Math.exp(-(c*c)/1.4)}const a=(n-3.6)*.45,l=(t-.2)*.35;return e-=.11*Math.exp(-(a*a+l*l)/3.8),gt.clamp(e,Z.SEABED+.015,-2.04)}function dv(){const n=new at;n.name="diorama_plinth";const t=O({color:J.plinthTrim,gradient:"crisp4"}),e=O({color:3361622,gradient:"crisp4"}),i=O({color:5205369,gradient:"crisp4"}),o=new G(Hn,.19,Hn),s=C(o,t,{outline:"edges",edgeOpacity:.55,position:[0,Z.PLINTH_BOTTOM+.095,0],name:"plinth_lower_frame"});n.add(s);const r=Gn(!1),a=Z.PLINTH_BOTTOM+.19,l=Z.PLINTH_BOTTOM+.26,c=Qt,u=Qt-.09,h=.7071;rn(r,[-c,a,c],[c,a,c],[u,l,u],[-u,l,u],[0,0],[1,0],[1,1],[0,1],[0,h,h]),rn(r,[c,a,c],[c,a,-c],[u,l,-u],[u,l,u],[0,0],[1,0],[1,1],[0,1],[h,h,0]),rn(r,[c,a,-c],[-c,a,-c],[-u,l,-u],[u,l,-u],[0,0],[1,0],[1,1],[0,1],[0,h,-h]),rn(r,[-c,a,-c],[-c,a,c],[-u,l,u],[-u,l,-u],[0,0],[1,0],[1,1],[0,1],[-h,h,0]);const f=C(Wn(r),e,{outline:"edges",edgeOpacity:.4,name:"plinth_chamfer"});n.add(f);const p=new G(Hn-.18,.06,Hn-.18),m=new B(p,e);m.position.set(0,Z.PLINTH_BOTTOM+.29,0),m.name="plinth_reveal_groove",n.add(m);const x=Z.SEABED-.005-(Z.PLINTH_BOTTOM+.32),g=new G(Hn,x,Hn),d=C(g,i,{outline:"edges",edgeOpacity:.42,position:[0,Z.PLINTH_BOTTOM+.32+x*.5,0],name:"plinth_upper_slab"});return n.add(d),n}function fv(){const n=new at;n.name="pier_and_seawall";const t=de.westPier,e=de.southPier,i=de.steps,o=de.boardingPlatform,s=de.slipway,r=Ti(1,1),a=Ml(1),l=O({color:J.concreteTop,map:r,gradient:"soft3"}),c=O({color:J.concreteWet,map:r,gradient:"soft3"}),u=O({color:16777215,map:a,gradient:"soft3"}),h=O({color:J.concreteBlockLight,map:r,gradient:"crisp4"}),f=Gn(!1);xi(f,t.minX,t.maxX,-Qt,t.maxZ,Z.PIER,1.4),xi(f,e.minX,e.maxX,i.maxZ,e.maxZ,Z.PIER,1.2),xi(f,e.minX,i.minX,e.minZ,i.maxZ,Z.PIER,.9),xi(f,i.maxX,e.maxX,e.minZ,i.maxZ,Z.PIER,1);const p=C(Wn(f),l,{outline:"none",name:"pier_top_deck"});n.add(p);const m=Z.PIER-.22,x=.065,g=Qt-x,d=-Qt+x,v=Gn(!1),y=Gn(!1);tn(v,t.minX,-Qt,t.maxX,-Qt,Z.SEABED,Z.PIER,[0,0,-1],0),tn(v,t.maxX,-Qt,t.maxX,e.minZ,Z.SEABED,Z.PIER,[1,0,0],1.2),tn(v,e.minX,e.minZ,o.minX,e.minZ,Z.SEABED,Z.PIER,[0,0,-1],.4),tn(v,o.minX,e.minZ,i.minX,e.minZ,Z.BOARDING,Z.PIER,[0,0,-1],2),tn(v,i.minX,i.minZ,i.minX,i.maxZ,Z.BOARDING,Z.PIER,[1,0,0],.3),tn(v,i.maxX,i.maxZ,i.maxX,i.minZ,Z.BOARDING,Z.PIER,[-1,0,0],.9),tn(v,i.maxX,e.minZ,o.maxX,e.minZ,Z.BOARDING,Z.PIER,[0,0,-1],.2),tn(v,o.maxX,e.minZ,e.maxX,e.minZ,Z.SEABED,Z.PIER,[0,0,-1],1.4),tn(v,e.maxX,e.minZ,e.maxX,Qt,Z.SEABED,Z.PIER,[1,0,0],.6),tn(y,e.maxX,Qt,t.minX,Qt,m,Z.PIER,[0,0,1],0),rn(y,[t.minX,m,g],[e.maxX,m,g],[e.maxX,m,Qt],[t.minX,m,Qt],[0,0],[3,0],[3,.1],[0,.1],[0,-1,0]),tn(v,e.maxX,g,d,g,Z.SEABED,m,[0,0,1],0),tn(v,e.maxX,g,e.maxX,Qt,Z.SEABED,m,[1,0,0],0),tn(y,-Qt,Qt,-Qt,-Qt,m,Z.PIER,[-1,0,0],0),rn(y,[-Qt,m,-Qt],[-Qt,m,Qt],[d,m,Qt],[d,m,-Qt],[0,0],[5,0],[5,.1],[0,.1],[0,-1,0]),tn(v,d,g,d,-Qt,Z.SEABED,m,[-1,0,0],.5),tn(v,-Qt,-Qt,d,-Qt,Z.SEABED,m,[0,0,-1],0);const _=C(Wn(v),u,{outline:"edges",edgeAngle:35,edgeOpacity:.35,name:"seawall_core_faces"});n.add(_);const w=C(Wn(y),h,{outline:"edges",edgeAngle:30,edgeOpacity:.42,name:"seawall_outer_coping"});n.add(w);const M=[new A(t.maxX,Z.PIER+.004,-Qt),new A(t.maxX,Z.PIER+.004,e.minZ),new A(i.minX,Z.PIER+.004,e.minZ),new A(i.minX,Z.PIER+.004,i.maxZ),new A(i.maxX,Z.PIER+.004,i.maxZ),new A(i.maxX,Z.PIER+.004,e.minZ),new A(e.maxX,Z.PIER+.004,e.minZ),new A(e.maxX,Z.PIER+.004,Qt),new A(t.minX,Z.PIER+.004,Qt),new A(t.minX,Z.PIER+.004,-Qt)],T=new we().setFromPoints(M),E=new xr(T,new Ar({color:J.inkOutline,transparent:!0,opacity:.52,depthWrite:!1}));E.renderOrder=2,E.userData.isOutline=!0,n.add(E);const S=new at;S.name="recessed_concrete_steps";const b=4,D=(Z.PIER-Z.BOARDING)/(b+1),L=(i.maxZ-i.minZ)/b,z=i.maxX-i.minX,F=(i.minX+i.maxX)*.5,k=O({color:J.concreteBlockMid,map:r,gradient:"crisp4"}),V=O({color:J.concreteTop,map:r,gradient:"soft3"}),H=O({color:J.concreteWet,gradient:"crisp4"}),K=Gn(!1);rn(K,[i.minX,Z.PIER-D,i.maxZ],[i.maxX,Z.PIER-D,i.maxZ],[i.maxX,Z.PIER,i.maxZ],[i.minX,Z.PIER,i.maxZ],[0,0],[1,0],[1,.25],[0,.25],[0,0,-1]),S.add(C(Wn(K),k,{outline:"edges",edgeOpacity:.42,name:"steps_top_riser"}));for(let dt=0;dt<b;dt++){const Et=Z.PIER-(dt+1)*D,ie=i.maxZ-dt*L,se=ie-L,ee=Et-Z.BOARDING,ge=new G(z-.004,ee,L),Wt=C(ge,[k,k,V,k,k,k],{outline:"edges",edgeOpacity:.44,position:[F,Z.BOARDING+ee*.5,(se+ie)*.5],name:`concrete_step_${dt+1}`});S.add(Wt);const ue=new G(z-.01,.026,.032),Re=new B(ue,H);Re.position.set(F,Et-.013,se+.014),S.add(Re)}const tt=O({color:9019302,gradient:"crisp4"}),ct=O({color:J.rust,gradient:"crisp4"}),yt=i.maxX-.085,Bt=[new A(yt,Z.PIER+.44,i.maxZ-.08),new A(yt,Z.BOARDING+.56,i.minZ+.1)],j=new ko(Bt[0],Bt[1]),lt=C(new Ue(j,6,.024,8,!1),tt,{outline:"hull",outlineThickness:.009,name:"steps_handrail_bar"});S.add(lt);for(let dt=0;dt<2;dt++){const Et=Bt[dt],ie=dt===0?Z.PIER-D:Z.BOARDING+D,se=Et.y-ie,ee=C(new Q(.02,.022,se,8),tt,{outline:"hull",outlineThickness:.008,position:[yt,ie+se*.5,Et.z]});S.add(ee);const ge=new B(new G(.085,.045,.045),ct);ge.position.set(i.maxX-.042,Et.y-.14,Et.z),S.add(ge)}n.add(S);const rt=new at;rt.name="boarding_platform";const ut=Gn(!1);xi(ut,o.minX,o.maxX,o.minZ,o.maxZ,Z.BOARDING,.75),rt.add(C(Wn(ut),c,{outline:"edges",edgeOpacity:.45,name:"boarding_platform_deck"}));const Mt=Gn(!1);tn(Mt,o.minX,o.maxZ,o.minX,o.minZ,Z.SEABED,Z.BOARDING,[-1,0,0],.2),tn(Mt,o.minX,o.minZ,o.maxX,o.minZ,Z.SEABED,Z.BOARDING,[0,0,-1],.5),tn(Mt,o.maxX,o.minZ,o.maxX,o.maxZ,Z.SEABED,Z.BOARDING,[1,0,0],.8),rt.add(C(Wn(Mt),u,{outline:"edges",edgeAngle:35,edgeOpacity:.4,name:"boarding_platform_walls"}));const $t=O({color:J.tireBlack,gradient:"crisp4"}),Nt=O({color:J.rustDark,gradient:"crisp4"});[{x:(o.minX+o.maxX)*.5,z:o.minZ-.032,sx:o.maxX-o.minX-.14,sz:.064},{x:o.minX-.032,z:(o.minZ+o.maxZ)*.5,sx:.064,sz:o.maxZ-o.minZ-.18},{x:o.maxX+.032,z:(o.minZ+o.maxZ)*.5,sx:.064,sz:o.maxZ-o.minZ-.18}].forEach((dt,Et)=>{const ie=C(new G(dt.sx,.11,dt.sz),$t,{outline:"hull",outlineThickness:.008,position:[dt.x,Z.BOARDING-.07,dt.z],name:`boarding_rubber_bumper_${Et}`});rt.add(ie)});for(let dt=0;dt<5;dt++){const Et=gt.lerp(o.minX+.25,o.maxX-.25,dt/4),ie=new B(new Q(.016,.016,.03,6),Nt);ie.rotation.x=Math.PI*.5,ie.position.set(Et,Z.BOARDING-.07,o.minZ-.064),rt.add(ie)}n.add(rt);const ht=new at;ht.name="harbor_slipway";const ft=s.maxX-s.minX,N=s.topY-s.bottomY,Ft=Math.atan2(-N,ft),vt=[N,ft,0],Dt=Math.hypot(vt[0],vt[1]);vt[0]/=Dt,vt[1]/=Dt;const wt=Gn(!1),Kt=(s.topY-Z.SEABED)/wr,It=(s.bottomY-Z.SEABED)/wr,U=ft/wl;rn(wt,[s.minX,Z.SEABED,s.minZ],[s.maxX,Z.SEABED,s.minZ],[s.maxX,s.bottomY,s.minZ],[s.minX,s.topY,s.minZ],[0,0],[U,0],[U,It],[0,Kt],[0,0,-1]),rn(wt,[s.maxX,Z.SEABED,s.maxZ],[s.minX,Z.SEABED,s.maxZ],[s.minX,s.topY,s.maxZ],[s.maxX,s.bottomY,s.maxZ],[0,0],[U,0],[U,Kt],[0,It],[0,0,1]),tn(wt,s.maxX,s.minZ,s.maxX,s.maxZ,Z.SEABED,s.bottomY,[1,0,0],.3),ht.add(C(Wn(wt),u,{outline:"edges",edgeAngle:32,edgeOpacity:.4,name:"slipway_masonry_wedge"}));const P=Gn(!0),W=24,$=new xt(J.concreteTop),it=new xt(10467516),et=new xt(4882284),At=new xt(4157035),mt=new xt,bt=dt=>{if(dt>.65)mt.copy($).lerp(it,gt.clamp((1.2-dt)/.55,0,.35));else if(dt>.18){const Et=1-(dt-.18)/.47000000000000003;mt.copy(it).lerp(et,Et*.85)}else if(dt>-.15){const Et=1-(dt+.15)/.33;mt.copy(et).lerp(At,Et*.45)}else mt.copy(At);return[mt.r,mt.g,mt.b]};for(let dt=0;dt<W;dt++){const Et=dt/W,ie=(dt+1)/W,se=gt.lerp(s.minX,s.maxX,Et),ee=gt.lerp(s.minX,s.maxX,ie),ge=eo(se),Wt=eo(ee),ue=bt(ge),Re=bt(Wt);rn(P,[se,ge,s.minZ],[se,ge,s.maxZ],[ee,Wt,s.maxZ],[ee,Wt,s.minZ],[Et*1.4,0],[Et*1.4,1.1],[ie*1.4,1.1],[ie*1.4,0],vt,ue,ue,Re,Re)}const Jt=O({color:16777215,map:r,gradient:"soft3"});Jt.vertexColors=!0,ht.add(C(Wn(P),Jt,{outline:"none",name:"slipway_ramp_surface"}));const St=.16,Lt=.15,Xt=.08,jt=Gn(!0),Ot=(dt,Et)=>{for(let Re=0;Re<12;Re++){const Be=Re/12,Ve=(Re+1)/12,qe=gt.lerp(s.minX,s.maxX,Be),un=gt.lerp(s.minX,s.maxX,Ve),_n=eo(qe),je=eo(un),an=_n+gt.lerp(Lt,Xt,Be),hn=je+gt.lerp(Lt,Xt,Ve),Zt=bt(_n+.12),pe=bt(je+.12);rn(jt,[qe,an,dt],[qe,an,Et],[un,hn,Et],[un,hn,dt],[Be,0],[Be,.15],[Ve,.15],[Ve,0],vt,Zt,Zt,pe,pe),rn(jt,[qe,_n,dt],[un,je,dt],[un,hn,dt],[qe,an,dt],[Be,0],[Ve,0],[Ve,.15],[Be,.15],[0,0,-1],Zt,pe,pe,Zt),rn(jt,[un,je,Et],[qe,_n,Et],[qe,an,Et],[un,hn,Et],[Ve,0],[Be,0],[Be,.15],[Ve,.15],[0,0,1],pe,Zt,Zt,pe)}const se=s.bottomY,ee=se+Xt,ge=bt(se);rn(jt,[s.maxX,se,dt],[s.maxX,se,Et],[s.maxX,ee,Et],[s.maxX,ee,dt],[0,0],[.15,0],[.15,.15],[0,.15],[1,0,0],ge,ge,ge,ge);const Wt=s.topY,ue=bt(Wt+.15);rn(jt,[s.minX,Wt,Et],[s.minX,Wt,dt],[s.minX,Wt+Lt,dt],[s.minX,Wt+Lt,Et],[0,0],[.15,0],[.15,.15],[0,.15],[-1,0,0],ue,ue,ue,ue)};Ot(s.minZ,s.minZ+St),Ot(s.maxZ-St,s.maxZ);const te=O({color:16777215,gradient:"crisp4"});te.vertexColors=!0,ht.add(C(Wn(jt),te,{outline:"edges",edgeAngle:30,edgeOpacity:.45,name:"slipway_side_curbs"}));const ne=17,fe=new G(.052,.016,s.maxZ-s.minZ-St*2-.1),X=O({color:16777215,gradient:"crisp4"}),Rt=new ui(fe,X,ne);Rt.name="slipway_traction_grooves";const st=new De,pt=(s.minZ+s.maxZ)*.5,Ut=new xt;for(let dt=0;dt<ne;dt++){const Et=(dt+.65)/(ne+.3),ie=gt.lerp(s.minX+.08,s.maxX-.08,Et),se=eo(ie);st.position.set(ie,se+.006,pt),st.rotation.set(0,0,Ft),st.scale.set(1,1,1),st.updateMatrix(),Rt.setMatrixAt(dt,st.matrix),se>.35?Ut.setHex(11846342):se>-.05?Ut.setHex(4288094):Ut.setHex(3562585),Rt.setColorAt(dt,Ut)}return Rt.instanceMatrix.needsUpdate=!0,Rt.instanceColor.needsUpdate=!0,ht.add(Rt),n.add(ht),n}function pv(){const n=de.westPier,t=de.southPier,e=de.steps,i=Z.PIER+.009,o=Gn(!1);xi(o,n.minX+.04,n.maxX-.02,-5.8,n.maxZ-.04,i,1),xi(o,t.minX,t.maxX-.04,e.maxZ,t.maxZ-.04,i,1),xi(o,t.minX,e.minX-.02,t.minZ+.03,e.maxZ,i,.8),xi(o,e.maxX+.02,t.maxX-.04,t.minZ+.03,e.maxZ,i,.8);const s=Wn(o),r={uReflectionMap:{value:null},uReflectionMatrix:{value:new Ae},uTime:{value:0},uSunIntensity:{value:1},uRipples:{value:Array.from({length:12},()=>new Ie(0,0,-100,0))},uHasReflection:{value:0},uRainIntensity:{value:.78}},a=io.map((u,h)=>`puddles[${h}] = vec4(${u.x.toFixed(3)}, ${u.z.toFixed(3)}, ${u.rx.toFixed(3)}, ${u.rz.toFixed(3)});`).join(`
        `),l=new Ge({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:r,vertexShader:`
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform sampler2D uReflectionMap;
      uniform mat4 uReflectionMatrix;
      uniform float uTime;
      uniform float uSunIntensity;
      uniform vec4 uRipples[12];
      uniform float uHasReflection;
      uniform float uRainIntensity;

      varying vec3 vWorldPos;

      float hash21(vec2 p) {
        p = fract(p * vec2(234.34, 435.345));
        p += dot(p, p + 34.23);
        return fract(p.x * p.y);
      }

      float noise2D(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash21(i);
        float b = hash21(i + vec2(1.0, 0.0));
        float c = hash21(i + vec2(0.0, 1.0));
        float d = hash21(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }

      float fbm(vec2 p) {
        float v = 0.0;
        v += 0.55 * noise2D(p);
        v += 0.30 * noise2D(p * 2.13 + vec2(4.2, 1.7));
        v += 0.15 * noise2D(p * 4.27 - vec2(2.3, 6.1));
        return v;
      }

      float smin(float a, float b, float k) {
        float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
        return mix(b, a, h) - k * h * (1.0 - h);
      }

      // Compute puddle SDF and organic noise
      float puddleDistance(vec2 xz) {
        float n = fbm(xz * 0.88 + vec2(1.7, 3.1));
        float nFine = noise2D(xz * 2.5 - vec2(0.8, 2.2));
        float warp = (n - 0.5) * 0.42 + (nFine - 0.5) * 0.14;

        vec4 puddles[${io.length}];
        ${a}

        float d = 10.0;
        for (int i = 0; i < ${io.length}; i++) {
          vec4 p = puddles[i];
          vec2 q = (xz - p.xy) / p.zw;
          float ed = length(q) + warp;
          d = smin(d, ed, 0.18);
        }
        return d;
      }

      // Compute procedural subtle ambient sunshower micro-ripples so puddles always feel alive
      void ambientRipples(vec2 xz, float t, out float ringVal, out vec2 grad) {
        ringVal = 0.0;
        grad = vec2(0.0);
        vec2 cell = floor(xz * 1.15);
        for (int ox = -1; ox <= 1; ox++) {
          for (int oz = -1; oz <= 1; oz++) {
            vec2 c = cell + vec2(float(ox), float(oz));
            float h = hash21(c);
            float period = 1.9 + h * 1.6;
            float phase = fract((t + h * 13.7) / period);
            vec2 dropPos = (c + vec2(0.2 + 0.6 * hash21(c + 7.1), 0.2 + 0.6 * hash21(c + 19.3))) / 1.15;
            vec2 diff = xz - dropPos;
            float dist = length(diff);
            float rad = phase * 0.46;
            float env = smoothstep(0.0, 0.08, phase) * (1.0 - smoothstep(0.35, 1.0, phase));
            float r1 = exp(-pow((dist - rad) * 54.0, 2.0));
            float r2 = exp(-pow((dist - rad * 0.65) * 62.0, 2.0)) * 0.45;
            float w = (r1 + r2) * env * 0.36;
            ringVal += w;
            if (dist > 0.001) {
              grad += (diff / dist) * (dist - rad) * r1 * env * 12.0;
            }
          }
        }
      }

      void main() {
        vec2 xz = vWorldPos.xz;

        // Softly mask out building footprints so wet sheen doesn't enter indoor floors
        float inWarehouse = step(-11.45, xz.x) * step(xz.x, -5.95) * step(-5.25, xz.y) * step(xz.y, -0.35);
        float inWaiting = step(-11.05, xz.x) * step(xz.x, -6.15) * step(0.55, xz.y) * step(xz.y, 4.45);
        if (inWarehouse > 0.5 || inWaiting > 0.5) discard;

        // Smooth C1 margin away from all L-shaped pier edges & recessed steps cutout (strict edge0 < edge1!)
        float edgeMask = 1.0;
        edgeMask *= smoothstep(-11.96, -11.78, xz.x);
        edgeMask *= (1.0 - smoothstep(11.78, 11.96, xz.y));
        edgeMask *= (1.0 - smoothstep(2.58, 2.76, xz.x));

        // Inner West quay edge (x = -3.2 when z < 4.8)
        float northOfSouthPier = 1.0 - smoothstep(4.78, 4.98, xz.y);
        float westArmEdge = 1.0 - smoothstep(-3.40, -3.22, xz.x);
        edgeMask *= mix(1.0, westArmEdge, northOfSouthPier);

        // Inner South pier north edge (z = 4.8 when x > -3.2)
        float onSouthPier = smoothstep(-3.26, -3.08, xz.x);
        float southPierNorthEdge = smoothstep(4.82, 5.00, xz.y);
        edgeMask *= mix(1.0, southPierNorthEdge, onSouthPier);

        // Keep puddles cleanly out of the steps cutout corner (continuous fade over 0.14m margin)
        if (xz.x > -1.56 && xz.x < 0.36 && xz.y < 6.36) {
          float dSteps = max(max(-1.42 - xz.x, xz.x - 0.22), xz.y - 6.22);
          edgeMask *= smoothstep(0.0, 0.14, dSteps);
        }

        float d = puddleDistance(xz);
        float waterMask = (1.0 - smoothstep(0.84, 0.91, d)) * edgeMask;
        float wetRimMask = (1.0 - smoothstep(0.89, 1.15, d)) * (1.0 - waterMask) * edgeMask;
        float meniscus = smoothstep(0.81, 0.875, d) * (1.0 - smoothstep(0.875, 0.92, d)) * edgeMask;

        // Gather hero ripples from uRipples[12] + subtle ambient sunshower ripples
        float rippleHighlight = 0.0;
        vec2 rippleGrad = vec2(0.0);

        for (int i = 0; i < 12; i++) {
          vec4 rip = uRipples[i];
          float age = uTime - rip.z;
          if (rip.w > 0.001 && age >= 0.0 && age < 2.2) {
            vec2 diff = xz - rip.xy;
            float dist = length(diff);
            float rad = age * 0.72;
            float fade = smoothstep(0.0, 0.05, age) * (1.0 - smoothstep(0.65, 2.2, age)) * rip.w;
            float ring1 = exp(-pow((dist - rad) * 48.0, 2.0));
            float ring2 = exp(-pow((dist - rad * 0.68) * 56.0, 2.0)) * 0.50;
            float ring3 = exp(-pow((dist - rad * 0.42) * 64.0, 2.0)) * 0.24;
            float rSum = (ring1 + ring2 + ring3) * fade * 0.78;
            rippleHighlight += rSum;
            if (dist > 0.001) {
              rippleGrad += (diff / dist) * (dist - rad) * ring1 * fade * 20.0;
            }
          }
        }

        float ambRing = 0.0;
        vec2 ambGrad = vec2(0.0);
        if (waterMask > 0.01) {
          ambientRipples(xz, uTime, ambRing, ambGrad);
          rippleHighlight += ambRing * uRainIntensity;
          rippleGrad += ambGrad * uRainIntensity;
        }

        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        vec3 N = normalize(vec3(rippleGrad.x * 0.14, 1.0, rippleGrad.y * 0.14));
        float ndotv = clamp(dot(N, viewDir), 0.0, 1.0);
        float fresnel = pow(1.0 - ndotv, 2.8);

        // Procedural bright sunshower anime sky fallback reflection
        vec3 reflDir = reflect(-viewDir, N);
        float skyT = clamp(reflDir.y * 1.45 + 0.15, 0.0, 1.0);
        vec3 skyHorizon = vec3(0.95, 0.99, 1.0);
        vec3 skyMid = vec3(0.75, 0.92, 0.98);
        vec3 skyZenith = vec3(0.56, 0.84, 0.95);
        vec3 fallbackRefl = mix(skyHorizon, skyMid, smoothstep(0.0, 0.45, skyT));
        fallbackRefl = mix(fallbackRefl, skyZenith, smoothstep(0.45, 1.0, skyT));
        // Soft sunlit anime cloud shimmer in reflection
        float cloudWisp = smoothstep(0.46, 0.72, fbm(xz * 0.42 + reflDir.xz * 2.2 + vec2(uTime * 0.04, 0.0)));
        fallbackRefl = mix(fallbackRefl, vec3(1.0, 0.99, 0.95), cloudWisp * 0.38);

        vec3 reflColor = fallbackRefl;
        if (uHasReflection > 0.5) {
          vec4 proj = uReflectionMatrix * vec4(vWorldPos, 1.0);
          vec2 rUv = proj.xy / max(abs(proj.w), 0.0001);
          rUv += rippleGrad * 0.0065;
          float valid =
            step(0.001, proj.w) *
            smoothstep(0.0, 0.04, rUv.x) *
            (1.0 - smoothstep(0.96, 1.0, rUv.x)) *
            smoothstep(0.0, 0.04, rUv.y) *
            (1.0 - smoothstep(0.96, 1.0, rUv.y));
          vec3 sampled = texture2D(uReflectionMap, clamp(rUv, 0.002, 0.998)).rgb;
          // Subtle anime cel-contrast & high-key lift on planar reflection
          sampled = floor(sampled * 7.0 + 0.35) / 7.0 * 0.35 + sampled * 0.65;
          sampled = mix(sampled, vec3(0.78, 0.94, 0.98), 0.16);
          reflColor = mix(fallbackRefl, sampled, valid);
        }

        // Warm sunshower directional specular glint across puddles
        vec3 sunDir = normalize(vec3(0.52, 0.72, -0.45));
        vec3 halfVec = normalize(sunDir + viewDir);
        float spec = pow(clamp(dot(N, halfVec), 0.0, 1.0), 42.0) * uSunIntensity;
        // Crisp stepped anime highlight glint
        float celSpec = smoothstep(0.32, 0.44, spec) * 0.65 + spec * 0.35;
        vec3 sunGold = vec3(1.0, 0.95, 0.76);

        // Combine puddle body color: cool shallow concrete tint + reflection + sky Fresnel + ripples
        vec3 puddleBase = vec3(0.55, 0.76, 0.83);
        vec3 waterCol = mix(puddleBase, reflColor, 0.58 + fresnel * 0.36);
        waterCol = mix(waterCol, vec3(0.86, 0.97, 1.0), fresnel * 0.32);
        waterCol += sunGold * celSpec * 0.55;

        // Crisp delicate thin white/gold concentric raindrop ripple highlights
        vec3 rippleCol = mix(vec3(0.96, 0.995, 1.0), sunGold, 0.35 * uSunIntensity);
        float crispRipple = smoothstep(0.22, 0.50, rippleHighlight) * 0.72 + clamp(rippleHighlight, 0.0, 1.0) * 0.20;
        waterCol = mix(waterCol, rippleCol, clamp(crispRipple, 0.0, 0.78));

        // Meniscus highlight along puddle perimeter
        waterCol = mix(waterCol, vec3(0.95, 0.99, 1.0), meniscus * 0.55);

        // Subtle wet concrete Fresnel sheen across the damp pier outside puddles
        float dampPatch = fbm(xz * 0.62 - vec2(3.1, 1.4));
        float wetSheenAlpha = (0.04 + 0.15 * fresnel) * smoothstep(0.28, 0.75, dampPatch) * edgeMask * (1.0 - waterMask);
        vec3 wetSheenCol = mix(vec3(0.76, 0.91, 0.96), sunGold, celSpec * 0.4);

        // Darker damp concrete halo hugging every puddle perimeter
        vec3 wetRimCol = vec3(0.42, 0.56, 0.62);
        float wetRimAlpha = wetRimMask * 0.34;

        // Water opacity stays semi-translucent when looking straight down (so real concrete shadows peek through!)
        // and becomes crisp & mirror-like at grazing viewing angles
        float waterAlpha = waterMask * (0.58 + fresnel * 0.30 + clamp(crispRipple, 0.0, 0.35) * 0.25);

        // Composite layers cleanly in one pass
        vec3 outCol = wetSheenCol;
        float outAlpha = wetSheenAlpha;

        // Blend wet concrete rim
        outCol = mix(outCol, wetRimCol, clamp(wetRimAlpha / max(outAlpha + wetRimAlpha, 0.0001), 0.0, 1.0));
        outAlpha = max(outAlpha, wetRimAlpha);

        // Blend water puddle body on top
        float wBlend = smoothstep(0.0, 0.15, waterAlpha);
        outCol = mix(outCol, waterCol, wBlend);
        outAlpha = mix(outAlpha, waterAlpha, wBlend);

        if (outAlpha < 0.01) discard;
        gl_FragColor = vec4(outCol, clamp(outAlpha, 0.0, 0.95));
      }
    `}),c=new B(s,l);return c.name="pier_wet_puddles_overlay",c.renderOrder=3,c.userData.noShadow=!0,c.onBeforeRender=()=>{r.uHasReflection.value=r.uReflectionMap.value?1:0},{puddleMesh:c,puddleUniforms:r}}function nr(n,t){const e=(t()-.5)*.06,i=new xt;return n>.45?i.setHex(t()>.45?J.concreteBlockLight:J.concreteBlockMid):n>.08?(i.setHex(J.concreteBlockDark),i.lerp(new xt(J.concreteTidal),.38)):n>-.58?(i.setHex(J.concreteMoss),i.lerp(new xt(J.concreteTidal),.42)):i.setHex(4945794),i.offsetHSL(0,0,e),i}function mv(n){const t=[],e=new at;e.name="masonry_3d_blocks";const i=de.westPier,o=de.southPier,s=Z.PIER-.22,r=6,a=(s-Z.SEABED)/r,l=Qt-.065,c=-Qt+.065;for(let d=0;d<r;d++){const v=Z.SEABED+(d+.5)*a,y=a-.042,w=d%2===0?.82:.44;t.push({x:-Qt+w*.5,y:v,z:l+.032,sx:w-.03,sy:y,sz:.064,color:nr(v,n)});let M=-Qt+w;for(;M<o.maxX-.14;){const T=Math.min(.95+n()*.65,o.maxX-.02-M);if(T<.28)break;const E=.044+n()*.021;t.push({x:M+T*.5,y:v,z:l+E*.5,sx:T-.04,sy:y,sz:E,color:nr(v,n)}),M+=T}}for(let d=0;d<r;d++){const v=Z.SEABED+(d+.5)*a,y=a-.045;let _=-Qt+.04+d%2*.52;for(;_<l-.14;){const w=Math.min(1.25+n()*.85,l-.02-_);if(w<.35)break;const M=.042+n()*.022;t.push({x:c-M*.5,y:v,z:_+w*.5,sx:M,sy:y,sz:w-.045,color:nr(v,n)}),_+=w}}const u=[{axis:"z",fixed:i.maxX,sign:1,min:-7.1,max:2.55},{axis:"z",fixed:i.maxX,sign:1,min:3.45,max:4.78},{axis:"x",fixed:o.minZ,sign:-1,min:-3.16,max:-1.68},{axis:"x",fixed:o.minZ,sign:-1,min:1.48,max:2.76},{axis:"z",fixed:o.maxX,sign:1,min:4.86,max:6.42},{axis:"z",fixed:o.maxX,sign:1,min:7.36,max:8.32}];for(const d of u)for(let v=0;v<r;v++){const y=Z.SEABED+(v+.5)*a,_=a-.05;let w=d.min+v%2*.38;for(;w<d.max-.25;){const M=Math.min(.85+n()*.65,d.max-w);if(M<.25)break;if(n()>.22){const T=.032+n()*.024,E=d.axis==="z";t.push({x:E?d.fixed+d.sign*T*.5:w+M*.5,y,z:E?w+M*.5:d.fixed+d.sign*T*.5,sx:E?T:M-.05,sy:_,sz:E?M-.05:T,color:nr(y,n)})}w+=M}}const h=new G(1,1,1),f=O({color:16777215,gradient:"crisp4"}),p=new ui(h,f,t.length);p.name="masonry_3d_blocks_instanced";const m=new De;for(let d=0;d<t.length;d++){const v=t[d];m.position.set(v.x,v.y,v.z),m.rotation.set(0,0,0),m.scale.set(v.sx,v.sy,v.sz),m.updateMatrix(),p.setMatrixAt(d,m.matrix),p.setColorAt(d,v.color)}p.instanceMatrix.needsUpdate=!0,p.instanceColor.needsUpdate=!0,e.add(p);const x=O({color:J.concreteMoss,transparent:!0,opacity:.4,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,gradient:"soft3"}),g=[{x:-.1,y:-.05,z:3.394,w:2.94,h:.56,ry:Math.PI},{x:-1.606,y:-.05,z:4.1,w:1.34,h:.56,ry:-Math.PI*.5},{x:1.406,y:-.05,z:4.1,w:1.34,h:.56,ry:Math.PI*.5}];for(let d=0;d<g.length;d++){const v=g[d],y=new ce(v.w,v.h,16,2),_=y.attributes.position;for(let M=0;M<_.count;M++){const T=_.getX(M),E=_.getY(M);_.setY(M,E+Math.sin(T*1.4+d*2.1)*.055+Math.cos(T*2.9)*.025)}y.computeVertexNormals();const w=new B(y,x);w.position.set(v.x,v.y,v.z),w.rotation.y=v.ry,w.userData.noShadow=!0,e.add(w)}return e}function gv(n){const t=new at;t.name="barnacles_and_oysters";const e=de.westPier,i=de.southPier,o=de.boardingPlatform,s=de.slipway,r=[{min:-11.5,max:-2.05,axis:"x",fixed:11.988,normal:[0,0,1],weight:4.5},{min:-1.15,max:2.6,axis:"x",fixed:11.988,normal:[0,0,1],weight:2.2},{min:-7.1,max:2.55,axis:"z",fixed:e.maxX+.026,normal:[1,0,0],weight:4.5},{min:3.45,max:4.65,axis:"z",fixed:e.maxX+.026,normal:[1,0,0],weight:.9},{min:-3.05,max:-1.72,axis:"x",fixed:i.minZ-.026,normal:[0,0,-1],weight:.9},{min:1.52,max:2.68,axis:"x",fixed:i.minZ-.026,normal:[0,0,-1],weight:.9},{min:4.95,max:6.45,axis:"z",fixed:i.maxX+.026,normal:[1,0,0],weight:1.2},{min:7.35,max:8.28,axis:"z",fixed:i.maxX+.026,normal:[1,0,0],weight:.9},{min:o.minX+.12,max:o.maxX-.12,axis:"x",fixed:o.minZ-.002,normal:[0,0,-1],weight:1.8},{min:o.minZ+.12,max:o.maxZ-.12,axis:"z",fixed:o.minX-.002,normal:[-1,0,0],weight:.8},{min:o.minZ+.12,max:o.maxZ-.12,axis:"z",fixed:o.maxX+.002,normal:[1,0,0],weight:.8},{min:4.9,max:5.92,axis:"x",fixed:s.minZ-.002,normal:[0,0,-1],weight:.9},{min:4.9,max:5.92,axis:"x",fixed:s.maxZ+.002,normal:[0,0,1],weight:1.1},{min:s.minZ+.15,max:s.maxZ-.15,axis:"z",fixed:s.maxX+.002,normal:[1,0,0],weight:1.2,maxY:-.42}],a=r.reduce((b,R)=>b+R.weight,0),l=()=>{let b=n()*a;for(const R of r)if(b-=R.weight,b<=0)return R;return r[0]},c=[];for(let b=0;b<42;b++){const R=l(),D=gt.lerp(R.min+.15,R.max-.15,n()),L=R.maxY!==void 0?R.maxY:.24,z=gt.lerp(-.76,L,n());c.push({surf:R,u:D,y:z})}const u=new A(0,1,0),h=new A,f=new Yn,p=new Yn,m=new De,x=new xt,g=220,d=new Q(.011,.038,.052,6);d.translate(0,.004,0);const v=O({color:16777215,gradient:"crisp4"}),y=new ui(d,v,g);y.name="barnacles_instanced";const _=[15265254,14213337,13292493,15790826];for(let b=0;b<g;b++){const R=c[b%c.length],D=R.surf,L=gt.clamp(R.u+(n()-.5)*.72,D.min,D.max);let z=D.maxY!==void 0?D.maxY:.32;(D.fixed===s.minZ-.002||D.fixed===s.maxZ+.002)&&(z=Math.min(z,eo(L)-.06));const F=gt.clamp(R.y+(n()-.5)*.26,-.85,z),k=D.axis==="x"?L:D.fixed,V=D.axis==="z"?L:D.fixed;h.set(D.normal[0],D.normal[1],D.normal[2]),f.setFromUnitVectors(u,h),p.setFromEuler(new Zn((n()-.5)*.45,n()*Math.PI*2,(n()-.5)*.45)),f.multiply(p),m.position.set(k,F,V),m.quaternion.copy(f);const H=.65+n()*.95;m.scale.set(H,H*(.75+n()*.6),H),m.updateMatrix(),y.setMatrixAt(b,m.matrix),x.setHex(_[Math.floor(n()*_.length)]),F<-.25&&x.lerp(new xt(8956837),.25),y.setColorAt(b,x)}y.instanceMatrix.needsUpdate=!0,y.instanceColor.needsUpdate=!0,t.add(y);const w=115,M=new $o(.054,0);M.scale(1.25,.44,.85),M.translate(0,.005,0);const T=O({color:16777215,gradient:"crisp4"}),E=new ui(M,T,w);E.name="oyster_shells_instanced";const S=[13226444,11714233,14541272,10135974];for(let b=0;b<w;b++){const R=c[b*3%c.length],D=R.surf,L=gt.clamp(R.u+(n()-.5)*.62,D.min,D.max);let z=D.maxY!==void 0?D.maxY:.16;(D.fixed===s.minZ-.002||D.fixed===s.maxZ+.002)&&(z=Math.min(z,eo(L)-.08));const F=gt.clamp(R.y+(n()-.5)*.28,-.84,z),k=D.axis==="x"?L:D.fixed,V=D.axis==="z"?L:D.fixed;h.set(D.normal[0],D.normal[1],D.normal[2]),f.setFromUnitVectors(u,h),p.setFromEuler(new Zn((n()-.5)*.7,n()*Math.PI*2,(n()-.5)*.7)),f.multiply(p),m.position.set(k,F,V),m.quaternion.copy(f);const H=.72+n()*.9;m.scale.set(H*(.85+n()*.4),H,H*(.8+n()*.45)),m.updateMatrix(),E.setMatrixAt(b,m.matrix),x.setHex(S[Math.floor(n()*S.length)]),F<-.2&&x.lerp(new xt(7181965),.28),E.setColorAt(b,x)}return E.instanceMatrix.needsUpdate=!0,E.instanceColor.needsUpdate=!0,t.add(E),t}function vv(n){const t=de.westPier,e=de.southPier,i=de.boardingPlatform,o=de.slipway,s=[],r=(v,y,_,w,M,T,E=.04,S=!1)=>{for(let b=0;b<v;b++){const R=gt.lerp(y,_,(b+.2+n()*.6)/v),D=gt.lerp(-.22,E,n());s.push({x:w==="x"?R:M,y:D,z:w==="z"?R:M,nx:T[0],nz:T[2],isFront:S})}};r(10,-11.3,-2.05,"x",11.995,[0,0,1],.02,!0),r(4,-1.15,2.5,"x",11.995,[0,0,1],.02,!0),r(12,-7,2.5,"z",t.maxX+.032,[1,0,0],.04,!1),r(4,3.45,4.65,"z",t.maxX+.032,[1,0,0],.02,!1),r(5,i.minX+.15,i.maxX-.15,"x",i.minZ-.01,[0,0,-1],.03,!1),r(6,4.95,8.2,"z",e.maxX+.032,[1,0,0],.03,!1),r(4,5,5.9,"x",o.maxZ+.01,[0,0,1],-.02,!1),r(3,o.minZ+.25,o.maxZ-.25,"z",o.maxX+.01,[1,0,0],-.4,!1);const a=[],l=[],c=[],u=[],h=[],f=5;let p=0;for(const v of s){const y=.34+n()*.36,_=.036+n()*.032,w=n()*Math.PI*2,M=-v.nz,T=v.nx;for(let E=0;E<=f;E++){const S=E/f,b=Math.sin(Math.min(1,S*1.15)*Math.PI*.85)*(1-S*.55)+.18*(1-S),R=_*b,D=v.isFront?.008+S*.026:.018+S*.085,L=v.y-S*y,z=v.x+v.nx*D,F=v.z+v.nz*D;a.push(z-M*R,L,F-T*R),a.push(z+M*R,L,F+T*R),l.push(0,S,1,S),c.push(w,w),u.push(v.nx,0,v.nz,v.nx,0,v.nz)}for(let E=0;E<f;E++){const S=p+E*2;h.push(S,S+1,S+2,S+1,S+3,S+2)}p+=(f+1)*2}const m=new we;m.setAttribute("position",new qt(a,3)),m.setAttribute("uv",new qt(l,2)),m.setAttribute("aPhase",new qt(c,1)),m.setAttribute("aWallNormal",new qt(u,3)),m.setIndex(h);const x={uTime:{value:0}},g=new Ge({transparent:!0,depthWrite:!1,side:me,uniforms:x,vertexShader:`
      uniform float uTime;
      attribute float aPhase;
      attribute vec3 aWallNormal;
      varying vec2 vUv;
      varying float vPhase;

      void main() {
        vUv = uv;
        vPhase = aPhase;
        vec3 pos = position;
        float flex = uv.y * uv.y;
        vec3 tangent = vec3(-aWallNormal.z, 0.0, aWallNormal.x);
        float swayT = sin(uTime * 1.65 + aPhase + uv.y * 2.4) * 0.095 * flex;
        float swayN = (0.5 + 0.5 * sin(uTime * 1.15 + aPhase * 1.3 + uv.y * 1.9)) * 0.07 * flex;
        pos += tangent * swayT + aWallNormal * swayN;
        // Clamp front seaweed strictly <= 12.04 so it stays flush with the diorama wall
        pos.z = min(pos.z, 12.04);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,fragmentShader:`
      varying vec2 vUv;
      varying float vPhase;

      void main() {
        vec3 rootCol = vec3(0.16, 0.42, 0.35);
        vec3 tipCol = vec3(0.31, 0.62, 0.49);
        vec3 col = mix(rootCol, tipCol, smoothstep(0.15, 0.9, vUv.y));
        // Subtle anime center vein & highlight
        float vein = 1.0 - smoothstep(0.0, 0.25, abs(vUv.x - 0.5));
        col += vec3(0.06, 0.11, 0.07) * vein;
        float alpha = (1.0 - smoothstep(0.78, 1.0, vUv.y)) * 0.84;
        gl_FragColor = vec4(col, alpha);
      }
    `}),d=new B(m,g);return d.name="swaying_seaweed_fronds",d.userData.noShadow=!0,d.renderOrder=3,{mesh:d,uniforms:x}}function _v(){const n=new at;n.name="mooring_rings";const t=O({color:J.bollardIron,gradient:"crisp4"}),e=O({color:J.rustDark,gradient:"crisp4"}),i=O({color:J.rust,gradient:"crisp4"}),o=new G(.22,.22,.032),s=new Q(.015,.015,.022,6);s.rotateX(Math.PI*.5);const r=new G(.055,.075,.068),a=new Ee(.105,.023,8,16);return[{x:-3.2,y:1.12,z:2,ry:Math.PI*.5},{x:-3.2,y:1.12,z:-.2,ry:Math.PI*.5},{x:-3.2,y:1.12,z:-2.55,ry:Math.PI*.5},{x:-3.2,y:1.12,z:-5.25,ry:Math.PI*.5},{x:-2.35,y:1.12,z:4.8,ry:Math.PI},{x:2.05,y:1.12,z:4.8,ry:Math.PI},{x:2.8,y:1.12,z:5.75,ry:Math.PI*.5},{x:2.8,y:1.12,z:7.95,ry:Math.PI*.5},{x:-8.6,y:1.08,z:12,ry:0},{x:-4.4,y:1.08,z:12,ry:0},{x:.85,y:1.08,z:12,ry:0},{x:-.85,y:.36,z:3.4,ry:Math.PI,scale:.78},{x:.78,y:.36,z:3.4,ry:Math.PI,scale:.78}].forEach((c,u)=>{const h=new at;h.name=`mooring_ring_${u}`,h.position.set(c.x,c.y,c.z),h.rotation.y=c.ry,c.scale&&h.scale.setScalar(c.scale);const f=C(o,t,{outline:"edges",edgeOpacity:.5,position:[0,0,.016]});h.add(f);const p=[[-.072,-.072],[.072,-.072],[-.072,.072],[.072,.072]];for(const[g,d]of p){const v=new B(s,e);v.position.set(g,d,.032),h.add(v)}const m=new B(r,e);m.position.set(0,.01,.042),h.add(m);const x=C(a,i,{outline:"hull",outlineThickness:.009,position:[0,-.078,.062],rotation:[.18,0,0]});h.add(x),n.add(h)}),n}function xv(){const n=new at;n.name="rusted_iron_ladders";const t=O({color:J.rustDark,gradient:"crisp4"}),e=O({color:J.rust,gradient:"crisp4"}),i=O({color:3889236,gradient:"crisp4"}),o=Z.PIER-.06,s=-1.35,r=o-s,a=(o+s)*.5,l=.42,c=new Q(.022,.022,r,8),u=new Q(.015,.015,l,8);u.rotateZ(Math.PI*.5);const h=new G(.032,.034,.068),f=new G(.072,.092,.018),p=(m,x,g,d)=>{const v=new at;v.name=m,v.position.set(x,0,g),v.rotation.y=d;const y=.018;for(const w of[-1,1]){const M=w*l*.5,T=C(c,t,{outline:"hull",outlineThickness:.008,position:[M,a,y]});v.add(T);const E=new B(new G(.036,.034,.068),e);E.position.set(M,o-.018,y-.03),v.add(E);for(const S of[1.32,.25,-.95]){const b=S<.1?i:e,R=new B(h,b);R.position.set(M,S,y-.03),v.add(R);const D=new B(f,t);D.position.set(M,S,y-.056),v.add(D)}}const _=10;for(let w=0;w<_;w++){const M=gt.lerp(o-.18,s+.14,w/(_-1)),T=M<.08?i:w%3===0?e:t,E=C(u,T,{outline:"hull",outlineThickness:.006,position:[0,M,y]});v.add(E)}return v};return n.add(p("ladder_south_pier_east",2.83,6.9,Math.PI*.5)),n.add(p("ladder_west_quay",-3.17,3,Math.PI*.5)),n.add(p("ladder_front_seawall",-1.6,12.03,0)),n}function yv(){const n=new at;n.name="underwater_seabed";const t=68,e=new ce(Hn,Hn,t,t);e.rotateX(-Math.PI*.5);const i=e.attributes.position,o=new Float32Array(i.count*3),s=new xt(J.seabedSand),r=new xt(J.seabedGravel),a=new xt(11127746),l=new xt(5144970),c=new xt,u=new Float32Array(i.count);for(let S=0;S<i.count;S++){const b=i.getX(S),R=i.getZ(S),L=Sr(b,R,-.08)?Z.SEABED+.01:wi(b,R);i.setY(S,L);const z=gt.clamp((L-Z.SEABED)/.62,0,1),F=.5+.5*Math.sin(b*.55+R*.42)*Math.cos(b*.35-R*.62);c.copy(r).lerp(s,z*.78+F*.22),z>.55?c.lerp(a,(z-.55)*.75):z<.22&&c.lerp(l,(.22-z)*1.4),o[S*3+0]=c.r,o[S*3+1]=c.g,o[S*3+2]=c.b,u[S]=Sr(b,R,.12)?0:1}e.setAttribute("color",new Ze(o,3)),e.computeVertexNormals();const h=O({color:16777215,gradient:"soft3"});h.vertexColors=!0;const f=new B(e,h);f.name="seabed_terrain",f.castShadow=!1,f.receiveShadow=!0,n.add(f);const p=Gn(!0),m=[.48,.68,.7],x=[.3,.48,.53],g=Z.SEABED-.005,d=(S,b,R,D,L,z)=>{for(let F=0;F<z;F++){const k=F/z,V=(F+1)/z,H=gt.lerp(S,R,k),K=gt.lerp(b,D,k),tt=gt.lerp(S,R,V),ct=gt.lerp(b,D,V),yt=wi(H,K),Bt=wi(tt,ct);rn(p,[H,g,K],[tt,g,ct],[tt,Bt,ct],[H,yt,K],[k,0],[V,0],[V,1],[k,1],L,x,x,m,m)}};d(2.8,Qt,Qt,Qt,[0,0,1],24),d(Qt,Qt,Qt,-Qt,[1,0,0],48),d(Qt,-Qt,-3.2,-Qt,[0,0,-1],32);const v=O({color:16777215,gradient:"crisp4"});v.vertexColors=!0;const y=new B(Wn(p),v);y.name="seabed_cross_section_skirts",n.add(y);const _=e.clone(),w=_.attributes.position;for(let S=0;S<w.count;S++)w.setY(S,w.getY(S)+.016);_.setAttribute("aMask",new Ze(u,1));const M={uTime:{value:0},uSunIntensity:{value:1}},T=new Ge({transparent:!0,depthWrite:!1,blending:ci,uniforms:M,vertexShader:`
      attribute float aMask;
      varying vec3 vWorldPos;
      varying float vMask;
      void main() {
        vMask = aMask;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uSunIntensity;
      varying vec3 vWorldPos;
      varying float vMask;

      float causticWeb(vec2 p, float t) {
        vec2 p1 = p * 1.15 + vec2(t * 0.24, t * 0.16);
        vec2 p2 = p * 1.55 - vec2(t * 0.19, -t * 0.27);
        float a = sin(p1.x + sin(p1.y * 1.35 + t * 0.65));
        float b = sin(p2.y + cos(p2.x * 1.25 - t * 0.72));
        float net = 1.0 - abs(a + b) * 0.52;
        return smoothstep(0.68, 0.95, net);
      }

      void main() {
        if (vMask < 0.05) discard;
        vec2 xz = vWorldPos.xz;
        float c1 = causticWeb(xz, uTime);
        float c2 = causticWeb(xz * 1.32 + vec2(3.4, -1.9), uTime * 1.12);
        float pat = clamp(c1 * 0.75 + c2 * 0.45, 0.0, 1.0);
        // Slight anime cel quantization
        pat = smoothstep(0.28, 0.45, pat) * 0.55 + smoothstep(0.68, 0.80, pat) * 0.45;
        vec3 col = mix(vec3(0.55, 0.95, 0.92), vec3(1.0, 0.96, 0.74), smoothstep(0.55, 0.92, pat));
        // Soft edge fade at outer diorama glass boundary (strict edge0 < edge1!)
        vec2 edge = 1.0 - smoothstep(11.4, 11.98, abs(xz));
        float alpha = pat * vMask * edge.x * edge.y * 0.34 * (0.45 + 0.55 * uSunIntensity);
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `}),E=new B(_,T);return E.name="seabed_caustics_overlay",E.userData.noShadow=!0,E.renderOrder=2,n.add(E),{group:n,causticUniforms:M}}function Mv(n){const t=new at;t.name="seabed_pebbles";const e=148,i=new Dr(.14,1),o=O({color:16777215,gradient:"crisp4"}),s=new ui(i,o,e);s.name="seabed_pebbles_instanced";const r=[10401720,12043962,7114902,13293265,7838611,8956075],a=new De,l=new xt;let c=0,u=0;for(;c<e&&u<1400;){u++;let h,f;if(c<28?(h=8.4+n()*3.3,f=7.8+n()*3.85):c<52?(h=2+n()*5.2,f=-11.4+n()*3):c<88?(h=3.2+n()*8.4,f=5.5+n()*6.2):(h=-3+n()*14.7,f=-11.6+n()*23.2),Math.abs(h)>Qt-.25||Math.abs(f)>Qt-.25||Sr(h,f,.22))continue;const p=wi(h,f),m=.55+n()*1.45,x=.32+n()*.62,g=.55+n()*1.35;a.position.set(h,p+x*.04,f),a.rotation.set((n()-.5)*.45,n()*Math.PI*2,(n()-.5)*.45),a.scale.set(m,x,g),a.updateMatrix(),s.setMatrixAt(c,a.matrix),l.setHex(r[Math.floor(n()*r.length)]),l.offsetHSL(0,0,(n()-.5)*.06),s.setColorAt(c,l),c++}return s.count=c,s.instanceMatrix.needsUpdate=!0,s.instanceColor.needsUpdate=!0,t.add(s),t}function wv(){const n=new at;n.name="sunken_old_tires";const t=O({color:3359821,gradient:"crisp4"}),e=O({color:2504255,gradient:"crisp4"}),i=O({color:6063485,gradient:"soft3"}),o=(s,r,a,l,c,u,h)=>{const f=new at;f.name=s;const p=wi(r,a)+l*.16;f.position.set(r,p,a),f.rotation.set(Math.PI*.5+c,h,u);const m=new Ee(l,l*.35,12,24);m.scale(1,1,.82);const x=C(m,t,{outline:"hull",outlineThickness:.011});f.add(x);const g=12,d=new G(l*.12,l*.05,l*.44);for(let _=0;_<g;_++){const w=_/g*Math.PI*2,M=new B(d,e),T=l+l*.33;M.position.set(Math.cos(w)*T,Math.sin(w)*T,0),M.rotation.z=w+Math.PI*.5,f.add(M)}const v=new Ee(l*.98,l*.13,6,12,Math.PI*.85),y=new B(v,i);return y.position.z=-l*.21,y.rotation.z=.6,f.add(y),f};return n.add(o("sunken_tire_1",6.42,9.35,.31,.24,-.18,.5)),n.add(o("sunken_tire_2",6.62,10.58,.33,-.16,.28,1.4)),n.add(o("sunken_tire_3",9.75,3.2,.34,.22,.15,2.3)),n}function Sv(){const n=new at;n.name="sunken_anchor_and_chain";const t=O({color:J.rustDark,gradient:"crisp4"}),e=O({color:J.rust,gradient:"crisp4"}),i=O({color:6061943,gradient:"soft3"}),o=8.15,s=7.65,r=wi(o,s)+.11,a=new at;a.name="sunken_rusted_anchor",a.position.set(o,r,s),a.rotation.set(.16,-.35,.14);const l=new Q(.036,.052,1.12,8);l.rotateX(Math.PI*.5),a.add(C(l,t,{outline:"hull",outlineThickness:.01}));const c=[];for(let F=0;F<=14;F++){const k=F/14,V=gt.lerp(-Math.PI*.44,Math.PI*.44,k),H=Math.sin(V)*.48,K=-.56+(1-Math.cos(V))*.36;c.push(new A(H,0,K))}const u=new He(c);a.add(C(new Ue(u,16,.036,8,!1),e,{outline:"hull",outlineThickness:.01})),a.add(C(new Me(.064,8,8),t,{position:[0,0,-.58]}));const h=new Cn;h.moveTo(0,.13),h.lineTo(-.085,-.09),h.lineTo(0,-.05),h.lineTo(.085,-.09),h.closePath();const f=new In(h,{depth:.026,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008,bevelSegments:1});f.center();for(const F of[-1,1]){const k=C(f,e,{outline:"hull",outlineThickness:.008,position:[F*.46,0,-.24],rotation:[Math.PI*.5,0,-F*.62]});a.add(k)}const p=new Q(.024,.024,.78,8),m=C(p,t,{outline:"hull",outlineThickness:.008,position:[0,0,.34],rotation:[0,0,.25]});a.add(m);for(const F of[-1,1]){const k=new B(new Me(.042,8,8),e);k.position.set(F*-.095,F*.38,.34),a.add(k)}const x=new Ee(.11,.024,8,16);x.rotateX(Math.PI*.5);const g=C(x,e,{outline:"hull",outlineThickness:.009,position:[0,0,.62]});a.add(g);const d=new B(new $o(.075,0),i);d.scale.set(1.3,.5,1.1),d.position.set(-.14,.04,-.46),a.add(d),n.add(a);const y=[[7.96,8.2],[7.68,9.15],[7.46,10.22],[7.05,11.34],[5.95,11.56],[4.95,11.52],[4.12,11.55]].map(([F,k])=>new A(F,wi(F,k)+.06,k)),_=new He(y),w=_.getLength(),M=Math.max(26,Math.round(w/.195)),T=new Ee(.078,.026,8,16);T.scale(1.52,.92,1),T.rotateX(Math.PI*.5);const E=O({color:16777215,gradient:"crisp4"}),S=new ui(T,E,M);S.name="anchor_chain_links_instanced";const b=[J.rustDark,J.rust,6437682,8735029,5194557],R=new De,D=new A,L=new A,z=new xt;for(let F=0;F<M;F++){const k=F/(M-1);_.getPointAt(k,L),_.getTangentAt(k,D);const V=Math.atan2(-D.z,D.x),H=F%2===0?.12:Math.PI*.44,K=F%2===0?0:.032;R.position.set(L.x,wi(L.x,L.z)+.048+K,L.z),R.rotation.set(0,0,0),R.rotateY(V),R.rotateX(H),R.scale.set(1,1,1),R.updateMatrix(),S.setMatrixAt(F,R.matrix),z.setHex(b[F%b.length]),S.setColorAt(F,z)}return S.instanceMatrix.needsUpdate=!0,S.instanceColor.needsUpdate=!0,n.add(S),n}function bv(n){const t=[[4.3,11.42],[5.55,11.48],[7.25,11.05],[6.18,8.78],[7.95,8.55],[8.85,6.95],[9.35,4.15],[10.25,2.55],[6.85,4.65],[4.75,6.75],[1.45,2.35],[-1.85,2.95],[2.65,-2.15],[6.25,-4.35],[8.55,-2.45],[3.85,-7.25]],e=[],i=[],o=[],s=[],r=[],a=5;let l=0;for(const[p,m]of t){if(Sr(p,m,.18))continue;const x=7+Math.floor(n()*5),g=n()*Math.PI*2;for(let d=0;d<x;d++){const v=d/x*Math.PI*2+(n()-.5)*.5,y=n()*.16,_=p+Math.cos(v)*y,w=m+Math.sin(v)*y,M=wi(_,w)-.03,T=.44+n()*.52,E=.032+n()*.024,S=.08+n()*.18,b=g+n()*1.4,R=n(),D=Math.cos(v),L=Math.sin(v),z=-L,F=D;for(let k=0;k<=a;k++){const V=k/a,H=E*(1-V*.88),K=V*V*S,tt=_+D*K,ct=M+V*T,yt=w+L*K;e.push(tt-z*H,ct,yt-F*H),e.push(tt+z*H,ct,yt+F*H),i.push(0,V,1,V),o.push(b,b),s.push(R,R)}for(let k=0;k<a;k++){const V=l+k*2;r.push(V,V+1,V+2,V+1,V+3,V+2)}l+=(a+1)*2}}const c=new we;c.setAttribute("position",new qt(e,3)),c.setAttribute("uv",new qt(i,2)),c.setAttribute("aPhase",new qt(o,1)),c.setAttribute("aTint",new qt(s,1)),c.setIndex(r);const u={uTime:{value:0}},h=new Ge({transparent:!0,depthWrite:!0,side:me,uniforms:u,vertexShader:`
      uniform float uTime;
      attribute float aPhase;
      attribute float aTint;
      varying vec2 vUv;
      varying float vTint;

      void main() {
        vUv = uv;
        vTint = aTint;
        vec3 pos = position;
        float bend = uv.y * uv.y;
        float w1 = sin(uTime * 1.45 + aPhase + uv.y * 1.8) * 0.13 * bend;
        float w2 = cos(uTime * 1.05 + aPhase * 0.7 + uv.y * 1.5) * 0.08 * bend;
        pos.x += w1;
        pos.z += w2;
        // Gently keep tips inside water basin boundaries
        pos.x = clamp(pos.x, -11.9, 11.9);
        pos.z = clamp(pos.z, -11.9, 11.9);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,fragmentShader:`
      varying vec2 vUv;
      varying float vTint;

      void main() {
        vec3 baseGreen = mix(vec3(0.18, 0.48, 0.42), vec3(0.22, 0.55, 0.44), vTint);
        vec3 tipGreen = mix(vec3(0.42, 0.76, 0.58), vec3(0.56, 0.84, 0.62), vTint);
        // Subtle 2-step anime cel band along height
        float cel = smoothstep(0.32, 0.46, vUv.y) * 0.55 + smoothstep(0.70, 0.82, vUv.y) * 0.45;
        vec3 col = mix(baseGreen, tipGreen, cel);
        float rib = 1.0 - smoothstep(0.0, 0.28, abs(vUv.x - 0.5));
        col += vec3(0.05, 0.10, 0.06) * rib;
        gl_FragColor = vec4(col, 0.94);
      }
    `}),f=new B(c,h);return f.name="underwater_seagrass_clumps",f.userData.noShadow=!0,{mesh:f,uniforms:u}}function Tv(){const n=[new _t(.001,0),new _t(.41,.04),new _t(.37,.24),new _t(.25,.86),new _t(.215,.94),new _t(.16,.975),new _t(.001,.98)],t=[new A(1,1,1).normalize(),new A(1,-1,-1).normalize(),new A(-1,1,-1).normalize(),new A(-1,-1,1).normalize()],e=new A(0,1,0),i=[],o=new Me(.43,12,10);i.push(o);for(const r of t){const a=new Pr(n,12),l=new Yn().setFromUnitVectors(e,r);a.applyQuaternion(l),i.push(a)}const s=cv(i);return i.forEach(r=>r.dispose()),s}function Ev(n){const t=new at;t.name="tetrapods_and_surf_foam";const e=Tv(),i=Ti(1,1),o=O({color:J.tetrapod,map:i,gradient:"crisp4"}),s=O({color:12043977,map:i,gradient:"crisp4"});Vl.forEach((d,v)=>{const y=d.y<-.34?s:o,_=C(e,y,{outline:"hull",outlineThickness:.017,outlineColor:J.inkOutline,outlineOpacity:.78,position:[d.x,d.y,d.z],rotation:[d.rx,d.ry,d.rz],scale:d.scale,name:`tetrapod_${v}`});t.add(_)});const r=new $o(.48,0),a=O({color:16777215,gradient:"crisp4"}),l=[[10.7,-1.65,10.6,1.35,.9,1.25],[9.45,-1.78,10.95,1.25,.82,1.15],[10.95,-1.72,9.25,1.18,.85,1.28],[9.95,-1.55,9.85,1.4,.95,1.3],[8.7,-1.92,10.95,1.05,.72,1.05],[11.05,-1.88,8.2,1.08,.76,1.1],[9.35,-1.85,9.55,1.15,.75,1.05],[6.35,-1.72,-8.95,1.25,.85,1.15],[5.8,-1.74,-9.65,1.3,.88,1.2],[4.75,-1.78,-9.85,1.25,.85,1.18],[3.6,-1.82,-9.8,1.2,.82,1.15],[2.5,-1.86,-9.85,1.15,.78,1.1]],c=new ui(r,a,l.length);c.name="tetrapod_riprap_foundation";const u=new De,h=new xt,f=[7114902,6062983,8036e3,5536637];l.forEach((d,v)=>{u.position.set(d[0],d[1],d[2]),u.rotation.set(n()*Math.PI,n()*Math.PI,n()*Math.PI),u.scale.set(d[3],d[4],d[5]),u.updateMatrix(),c.setMatrixAt(v,u.matrix),h.setHex(f[v%f.length]),c.setColorAt(v,h)}),c.instanceMatrix.needsUpdate=!0,c.instanceColor.needsUpdate=!0,t.add(c);const p={uTime:{value:0},uSunIntensity:{value:1}},m=new Ge({transparent:!0,depthWrite:!1,side:me,uniforms:p,vertexShader:`
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vWorldPos;

      float waveH(vec2 p, float t) {
        float w1 = sin(p.x * 0.62 + p.y * 0.38 + t * 1.35) * 0.048;
        float w2 = sin(-p.x * 0.45 + p.y * 0.82 + t * 1.05 + 1.3) * 0.036;
        float w3 = cos(p.x * 1.15 - p.y * 0.95 + t * 1.9) * 0.018;
        return w1 + w2 + w3;
      }

      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        // Clamp foam vertices cleanly within diorama outer boundary
        wp.x = clamp(wp.x, -11.96, 11.96);
        wp.z = clamp(wp.z, -11.96, 11.96);
        // Bob smoothly with shared layout.js wave math so foam rides the water surface!
        wp.y += waveH(wp.xz, uTime) * 0.88;
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uSunIntensity;
      varying vec2 vUv;
      varying vec3 vWorldPos;

      float hash21(vec2 p) {
        p = fract(p * vec2(127.1, 311.7));
        p += dot(p, p + 34.5);
        return fract(p.x * p.y);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
          mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      void main() {
        // Clip strictly inside diorama base boundary
        if (abs(vWorldPos.x) > 11.96 || abs(vWorldPos.z) > 11.96) discard;

        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        float ang = atan(p.y, p.x);

        // Surging anime wave oscillation radiating outward from tetrapod cluster
        float surge = sin(uTime * 1.85 - r * 3.6 + sin(ang * 3.0 + uTime * 0.7) * 0.65);
        float radialShift = 0.08 * sin(uTime * 1.55 + ang * 2.0);
        float n1 = noise(vWorldPos.xz * 2.1 + vec2(uTime * 0.35, -uTime * 0.25));
        float n2 = noise(vWorldPos.xz * 4.6 - vec2(uTime * 0.45, uTime * 0.32));
        float lace = n1 * 0.65 + n2 * 0.35;

        float distortedR = r + radialShift + (lace - 0.5) * 0.34;
        // Core frothy collar near r ∈ [0.22, 0.86] + outer expanding crest ring (strict edge0 < edge1!)
        float coreBand = (1.0 - smoothstep(0.56, 0.95, distortedR)) * smoothstep(0.08, 0.32, distortedR + 0.12);
        float outerRing = exp(-pow((distortedR - (0.72 + 0.14 * fract(uTime * 0.36))) * 9.5, 2.0));

        float foamField = coreBand * (0.65 + 0.35 * surge) + outerRing * 0.78;
        // Crisp anime cel-shaded lace holes
        float celWhite = smoothstep(0.46, 0.54, foamField - (1.0 - lace) * 0.22);
        float celAquaHalo = smoothstep(0.28, 0.38, foamField) * (1.0 - celWhite);

        vec3 whiteCol = mix(vec3(0.95, 0.995, 1.0), vec3(1.0, 0.99, 0.93), 0.18 * uSunIntensity);
        vec3 aquaCol = vec3(0.72, 0.95, 0.93);
        vec3 col = mix(aquaCol, whiteCol, celWhite);

        float edgeFade = 1.0 - smoothstep(0.78, 1.0, r);
        float alpha = (celWhite * 0.92 + celAquaHalo * 0.46) * edgeFade;
        if (alpha < 0.02) discard;

        gl_FragColor = vec4(col, alpha);
      }
    `}),x=[],g=(d,v,y,_,w=0,M=0)=>{const T=new ce(y*2,_*2,16,16);T.rotateX(-Math.PI*.5);const E=new B(T,m);E.position.set(d,Z.WATER+.032,v),E.rotation.y=w,E.renderOrder=5,E.userData.noShadow=!0,t.add(E),x.push({mesh:E,baseX:d,baseZ:v,baseRx:y,baseRz:_,phase:M})};return g(9.85,9.95,2.45,2.35,.45,0),g(8.95,10.65,1.45,1.25,-.3,1.2),g(10.75,8.65,1.35,1.45,.2,2.4),g(4.75,-9.75,3.15,1.45,-.06,.8),g(6.35,-9.05,1.45,1.35,.55,1.9),g(2.75,-9.85,1.55,1.15,.08,3.1),g(5.52,9.8,.58,1.42,0,1.5),{group:t,foamUniforms:p,foamPatches:x}}function Av(){const n=new at;n.name="base_and_seawall_root";const t=uo(20260719),e=dv();n.add(e);const i=fv();n.add(i);const{puddleMesh:o,puddleUniforms:s}=pv();n.add(o),n.add(mv(t)),n.add(gv(t));const{mesh:r,uniforms:a}=vv(t);n.add(r),n.add(_v()),n.add(xv());const{group:l,causticUniforms:c}=yv();n.add(l),n.add(Mv(t)),n.add(wv()),n.add(Sv());const{mesh:u,uniforms:h}=bv(t);n.add(u);const{group:f,foamUniforms:p,foamPatches:m}=Ev(t);n.add(f),Nr(n,!0,!0);const x=l.getObjectByName("seabed_terrain");x&&(x.castShadow=!1,x.receiveShadow=!0);let g=0;function d(y,_,w,M=1){const T=s.uRipples.value;T[g].set(y,_,w,M),g=(g+1)%T.length}n.userData.triggerPuddleRipple=d;function v(y,_,w){const M=w&&typeof w.sunIntensity=="number"?w.sunIntensity:1,T=w&&typeof w.rainIntensity=="number"?w.rainIntensity:.78;s.uTime.value=y,s.uSunIntensity.value=M,s.uRainIntensity.value=T,s.uHasReflection.value=s.uReflectionMap.value?1:0,a.uTime.value=y,h.uTime.value=y,c.uTime.value=y,c.uSunIntensity.value=M,p.uTime.value=y,p.uSunIntensity.value=M;for(let E=0;E<m.length;E++){const S=m[E],b=1+Math.sin(y*1.45+S.phase)*.065;S.mesh.scale.set(b,1,b);const R=ai(S.baseX,S.baseZ,y)*.25;S.mesh.position.y=Z.WATER+.032+R}}return{group:n,puddleUniforms:s,triggerPuddleRipple:d,update:v}}const Sl=`
float getWaveHeight(vec2 p, float t) {
  float w1 = sin(p.x * 0.62 + p.y * 0.38 + t * 1.35) * 0.048;
  float w2 = sin(-p.x * 0.45 + p.y * 0.82 + t * 1.05 + 1.3) * 0.036;
  float w3 = cos(p.x * 1.15 - p.y * 0.95 + t * 1.9) * 0.018;
  return w1 + w2 + w3;
}

vec3 getWaveNormal(vec2 p, float t) {
  float p1 = p.x * 0.62 + p.y * 0.38 + t * 1.35;
  float p2 = -p.x * 0.45 + p.y * 0.82 + t * 1.05 + 1.3;
  float p3 = p.x * 1.15 - p.y * 0.95 + t * 1.9;

  float dhdx = cos(p1) * (0.048 * 0.62)
             + cos(p2) * (0.036 * -0.45)
             - sin(p3) * (0.018 * 1.15);
  float dhdz = cos(p1) * (0.048 * 0.38)
             + cos(p2) * (0.036 * 0.82)
             - sin(p3) * (0.018 * -0.95);

  return normalize(vec3(-dhdx, 1.0, -dhdz));
}
`,ps=28,m0=Vl.length,Aa=ki.length;function g0(n,t,e=.2){if(Math.abs(n)>Qt-e||Math.abs(t)>Qt-e||Xl(n,t,e))return!1;const i=de.boardingPlatform;if(n>=i.minX-e&&n<=i.maxX+e&&t>=i.minZ-e&&t<=i.maxZ+e)return!1;const o=de.outerBreakwater;if(n>=o.minX-e&&n<=o.maxX+e&&t>=o.minZ-e&&t<=o.maxZ+e)return!1;const s=de.slipway;if(n>=s.minX-e&&n<=5.42+e&&t>=s.minZ-e&&t<=s.maxZ+e)return!1;for(let r=0;r<ki.length;r++){const a=ki[r],l=n-a.x,c=t-a.z,u=Math.sin(a.rotY),h=Math.cos(a.rotY),f=l*h-c*u,p=l*u+c*h;if(Math.abs(f)<a.beam*.55&&Math.abs(p)<a.length*.52)return!1}return!0}function Rv(){const n=new ce(Hn,Hn,112,112);n.rotateX(-Math.PI/2);const t=ki.map(a=>new Ie(a.x,a.z,a.rotY,a.phase)),e=ki.map(a=>new _t(a.length*.5,a.beam*.5)),i=Vl.map(a=>{const l=Math.abs(a.y),c=Math.max(.22,(.52-l*.42)*a.scale);return new A(a.x,a.z,c)}),o={uReflectionMap:{value:null},uReflectionMatrix:{value:new Ae},uTime:{value:0},uSunIntensity:{value:1},uRipples:{value:Array.from({length:ps},()=>new Ie(0,0,-100,0))},uHasReflection:{value:0},uReflMatrixBiased:{value:0},uSunDir:{value:new A(.45,.72,-.52).normalize()},uBoatPosRot:{value:t},uBoatSize:{value:e},uTetrapods:{value:i},uColorShallow:{value:new xt(J.waterShallow)},uColorMid:{value:new xt(J.waterMid)},uColorDeep:{value:new xt(J.waterDeep)},uColorFoam:{value:new xt(J.waterFoam)},uColorReflPeak:{value:new xt(15662330)},uColorReflLight:{value:new xt(9233370)},uColorReflMid:{value:new xt(5026744)},uColorReflMidDark:{value:new xt(3113876)},uColorReflShadow:{value:new xt(1924464)},uColorGlintGold:{value:new xt(16770452)},uColorSkyHorizon:{value:new xt(J.skyHorizon)}},s=new Ge({transparent:!0,depthWrite:!1,side:ti,uniforms:o,vertexShader:`
      uniform float uTime;
      uniform mat4 uReflectionMatrix;

      varying vec3 vWorldPos;
      varying float vWaveHeight;
      varying vec4 vReflClip;

      ${Sl}

      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        float waveH = getWaveHeight(worldPos.xz, uTime);

        // Project un-displaced mirror plane point (y = 0) so shoreline reflections stay anchored
        vReflClip = uReflectionMatrix * vec4(worldPos.x, 0.0, worldPos.z, 1.0);

        worldPos.y += waveH;
        vWorldPos = worldPos.xyz;
        vWaveHeight = waveH;

        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,fragmentShader:`
      uniform sampler2D uReflectionMap;
      uniform float uTime;
      uniform float uSunIntensity;
      uniform float uHasReflection;
      uniform float uReflMatrixBiased;
      uniform vec3 uSunDir;
      uniform vec4 uRipples[${ps}];
      uniform vec4 uBoatPosRot[${Aa}];
      uniform vec2 uBoatSize[${Aa}];
      uniform vec3 uTetrapods[${m0}];

      uniform vec3 uColorShallow;
      uniform vec3 uColorMid;
      uniform vec3 uColorDeep;
      uniform vec3 uColorFoam;
      uniform vec3 uColorReflPeak;
      uniform vec3 uColorReflLight;
      uniform vec3 uColorReflMid;
      uniform vec3 uColorReflMidDark;
      uniform vec3 uColorReflShadow;
      uniform vec3 uColorGlintGold;
      uniform vec3 uColorSkyHorizon;

      varying vec3 vWorldPos;
      varying float vWaveHeight;
      varying vec4 vReflClip;

      ${Sl}

      // Exact 2D SDF primitives
      float sdBox2D(vec2 p, vec2 bMin, vec2 bMax) {
        vec2 center = 0.5 * (bMin + bMax);
        vec2 halfSize = 0.5 * (bMax - bMin);
        vec2 d = abs(p - center) - halfSize;
        return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
      }

      float sdCircle2D(vec2 p, vec2 c, float r) {
        return length(p - c) - r;
      }

      // Signed distance to all solid land structures (negative inside solid land)
      float getDistToLand(vec2 p) {
        // Extend dry outer edges past +/-12 so no foam forms on outer dry walls
        float dWest = sdBox2D(p, vec2(-14.0, -14.0), vec2(-3.2, 14.0));
        float dSouth = sdBox2D(p, vec2(-3.2, 4.8), vec2(2.8, 14.0));
        float dBoard = sdBox2D(p, vec2(-1.6, 3.4), vec2(1.4, 4.8));
        float dBreakRect = sdBox2D(p, vec2(-3.2, -9.4), vec2(5.2, -7.4));
        float dBreakHead = sdCircle2D(p, vec2(5.2, -8.4), 1.25);
        float dBreak = min(dBreakRect, dBreakHead);
        float dOuter = sdBox2D(p, vec2(6.4, -11.75), vec2(11.75, -11.05));
        // Slipway waterline cutoff (ramp height > 0.02 for x < 5.38)
        float dSlip = sdBox2D(p, vec2(2.8, 8.4), vec2(5.38, 11.2));

        float d = min(dWest, dSouth);
        d = min(d, dBoard);
        d = min(d, dBreak);
        d = min(d, dOuter);
        d = min(d, dSlip);
        return d;
      }

      // Tapered boat hull 2D footprint SDF (local +Y = bow)
      float sdBoatHull(vec2 p, vec2 pos, float rotY, float halfLen, float halfBeam) {
        vec2 d = p - pos;
        float s = sin(rotY);
        float c = cos(rotY);
        vec2 lp = vec2(d.x * c - d.y * s, d.x * s + d.y * c);

        float tBow = clamp((lp.y + halfLen) / (2.0 * halfLen), 0.0, 1.0);
        float bowCurve = smoothstep(0.42, 1.0, tBow);
        float widthScale = mix(0.88, 0.14, pow(bowCurve, 1.65));
        widthScale *= mix(0.84, 1.0, smoothstep(0.0, 0.18, tBow));

        vec2 q = vec2(abs(lp.x) - halfBeam * 0.85 * widthScale, abs(lp.y) - halfLen * 0.90);
        return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 0.055;
      }

      // Fast deterministic hash for cellular anime water sparkles
      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      // Crisp horizontal diamond/lens cel glints riding wave crests
      float animeSparkleLayer(vec2 p, float scale, float t) {
        vec2 warped = p * scale + vec2(
          sin(p.y * 1.45 + t * 1.35) * 0.42,
          cos(p.x * 1.25 - t * 1.15) * 0.35
        );
        vec2 cell = floor(warped);
        vec2 f = fract(warped) - 0.5;

        float rnd = hash21(cell);
        float rnd2 = hash21(cell + 17.31);

        // Jitter center inside cell & animate blink phase
        vec2 center = vec2((rnd - 0.5) * 0.52, (rnd2 - 0.5) * 0.52);
        vec2 df = f - center;

        // Horizontal anime water lens shape (sleek delicate needle-glint, never chunky blotches)
        float diamond = abs(df.x) * 1.95 + abs(df.y) * 5.2;
        float core = 1.0 - smoothstep(0.04, 0.14, diamond);

        // Twinkle pulse synchronized smoothly over time
        float blink = pow(max(0.0, sin(t * (2.6 + rnd * 2.8) + rnd2 * 6.2831)), 5.0);
        return core * blink * step(0.56, rnd);
      }

      // Posterize planar reflection sample into crisp flat-painted anime watercolor cel blocks
      vec3 posterizeReflection(vec3 rawLinear) {
        // Gentle roll-off so sunlit white hulls & sky stay separated from midtone concrete
        vec3 normLin = max(rawLinear, vec3(0.0)) / (vec3(1.0) + max(rawLinear, vec3(0.0)) * 0.26);
        vec3 percep = pow(clamp(normLin, 0.0, 1.0), vec3(1.0 / 2.2));

        float lum = dot(percep, vec3(0.299, 0.587, 0.114));
        float maxC = max(percep.r, max(percep.g, percep.b));
        float minC = min(percep.r, min(percep.g, percep.b));
        float chroma = maxC - minC;
        float sat = chroma / max(maxC, 0.001);

        // Crisp 5-step high-key sea-glass cel palette (never muddy black!)
        vec3 cel = uColorReflShadow;
        cel = mix(cel, uColorReflMidDark, smoothstep(0.26, 0.30, lum));
        cel = mix(cel, uColorReflMid,     smoothstep(0.47, 0.51, lum));
        cel = mix(cel, uColorReflLight,   smoothstep(0.68, 0.72, lum));
        cel = mix(cel, uColorReflPeak,    smoothstep(0.85, 0.89, lum));

        // Preserve vivid storytelling accents (red lighthouse, orange ropes/buoys, yellow curb/raincoat)
        float accentMask = smoothstep(0.23, 0.35, sat) * smoothstep(0.11, 0.19, chroma);
        if (accentMask > 0.001) {
          vec3 pureHue = percep / max(maxC, 0.001);
          float accentStep = mix(0.64, 1.0, smoothstep(0.46, 0.52, lum));
          vec3 vividPercep = clamp(pureHue * accentStep, 0.0, 1.0);
          vec3 vividLinear = pow(vividPercep, vec3(2.2));
          // Harmonize gently with sea-glass water so reflections sit naturally in the basin
          vividLinear = mix(vividLinear, uColorReflLight, 0.15);
          // Warm reds/oranges/yellows pop strongest; foliage greens stay softer painterly aqua-green
          float warmAccent = smoothstep(0.04, 0.26, percep.r - percep.b);
          cel = mix(cel, vividLinear, accentMask * mix(0.66, 0.90, warmAccent));
        }

        return cel;
      }

      void main() {
        vec2 p = vWorldPos.xz;
        float t = uTime;

        // 1. Exact land SDF & discard strictly inside solid land
        float distToLand = getDistToLand(p);
        if (distToLand < -0.02) discard;

        // 2. Boat hull proximity & tetrapod cluster proximity
        float distToBoat = 100.0;
        float nearestBoatPhase = 0.0;
        for (int i = 0; i < ${Aa}; i++) {
          vec4 bpr = uBoatPosRot[i];
          vec2 bsz = uBoatSize[i];
          float db = sdBoatHull(p, bpr.xy, bpr.z, bsz.x, bsz.y);
          if (db < distToBoat) {
            distToBoat = db;
            nearestBoatPhase = bpr.w;
          }
        }

        float distToTetra = 100.0;
        for (int i = 0; i < ${m0}; i++) {
          vec3 tp = uTetrapods[i];
          vec2 td = p - tp.xy;
          float ang = atan(td.y + 1e-5, td.x + 1e-5);
          float lobe = sin(ang * 3.0 + tp.x * 2.1) * 0.055;
          float dtet = length(td) - (tp.z + lobe);
          distToTetra = min(distToTetra, dtet);
        }

        // 3. Concentric raindrop ripples (compute early so ripples gently bend reflections too)
        float rippleWhite = 0.0;
        float rippleGold = 0.0;
        vec2 rippleUvPush = vec2(0.0);
        vec2 sunDirXZ = normalize(uSunDir.xz + vec2(1e-5));

        for (int i = 0; i < ${ps}; i++) {
          vec4 r = uRipples[i];
          float age = t - r.z;
          if (age > 0.0 && age < 1.35 && r.w > 0.001) {
            vec2 d = p - r.xy;
            float maxR = age * 0.85 + 0.08;
            if (abs(d.x) < maxR && abs(d.y) < maxR) {
              float dist = length(d);
              float fade = (1.0 - smoothstep(0.55, 1.35, age)) * smoothstep(0.0, 0.05, age) * r.w;

              // Outer primary ring & trailing concentric inner ring
              float r1 = age * 0.85;
              float ring1 = 1.0 - smoothstep(0.007, 0.028, abs(dist - r1));
              float r2 = age * 0.62;
              float ring2 = (1.0 - smoothstep(0.006, 0.024, abs(dist - r2))) * 0.72 * smoothstep(0.08, 0.22, age);
              // Tiny bright splash pip right at droplet impact
              float splash = (1.0 - smoothstep(0.0, 0.055, dist)) * (1.0 - smoothstep(0.0, 0.14, age)) * 0.85;

              float totalRing = max(max(ring1, ring2), splash) * fade;
              rippleWhite = max(rippleWhite, totalRing);

              vec2 dir = d / max(dist, 0.001);
              float sunCatch = smoothstep(-0.15, 0.75, dot(dir, sunDirXZ));
              rippleGold = max(rippleGold, (ring1 * 0.85 + ring2 * 0.5) * fade * sunCatch);

              rippleUvPush += dir * (ring1 - ring2 * 0.5) * fade * 0.0055;
            }
          }
        }

        // 4. Per-pixel wave normal + subtle fine facet normal for glints & Fresnel
        vec3 baseN = getWaveNormal(p, t);
        float microX = cos(p.x * 3.4 + p.y * 2.1 + t * 2.4) * 0.045
                     + sin(p.x * 5.8 - p.y * 4.3 - t * 2.9) * 0.028;
        float microZ = sin(p.x * 2.7 - p.y * 4.1 + t * 2.1) * 0.045
                     + cos(p.x * 4.9 + p.y * 6.2 - t * 2.6) * 0.028;
        vec3 detailN = normalize(vec3(baseN.x + microX, baseN.y, baseN.z + microZ));

        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        float ndotv = clamp(dot(detailN, viewDir), 0.0, 1.0);
        // Stylized anime Fresnel curve so reflections read clearly even from elevated 3/4 diorama angle
        float fresnel = pow(1.0 - ndotv, 2.2);

        // 5. Base translucent sea-glass harbor water color (shallow aqua near piers -> rich cyan in basin)
        float openDist = clamp(distToLand / 4.8, 0.0, 1.0);
        float basinDepth = clamp((p.x + 3.5) / 14.5 * 0.55 + (1.0 - (p.y + 12.0) / 24.0) * 0.25 + openDist * 0.45, 0.0, 1.0);
        vec3 waterBase = mix(uColorShallow, uColorMid, smoothstep(0.08, 0.58, basinDepth));
        waterBase = mix(waterBase, uColorDeep, smoothstep(0.45, 0.98, basinDepth));

        // Subtle anime horizontal wave-crest cel ribbons & trough tint on open water
        float crestSignal = vWaveHeight + sin(p.x * 1.9 + p.y * 3.4 + t * 1.85) * 0.016;
        float celCrest = smoothstep(0.036, 0.056, crestSignal);
        float celTrough = 1.0 - smoothstep(-0.052, -0.026, crestSignal);
        waterBase = mix(waterBase, uColorReflLight, celCrest * 0.24);
        waterBase = mix(waterBase, uColorReflMidDark, celTrough * 0.18);

        // Subtle turquoise ambient-occlusion shadow directly hugging boat hulls & vertical seawalls
        float wallShadow = (1.0 - smoothstep(0.0, 0.72, distToLand)) * 0.24;
        float hullShadow = (1.0 - smoothstep(-0.15, 0.42, distToBoat)) * 0.42;
        waterBase = mix(waterBase, uColorReflShadow, max(wallShadow, hullShadow));

        // 6. Posterized Flat-Painted Anime Reflections (色块化平涂倒影)
        vec2 rawUv = vReflClip.xy / max(abs(vReflClip.w), 0.0001);
        vec2 baseReflUv = mix(rawUv * 0.5 + 0.5, rawUv, uReflMatrixBiased);

        // Multi-scale anime horizontal wave-band shear that splits & recombines reflections into graphic cel shards
        float shoreCalm = smoothstep(0.0, 0.52, distToLand) * smoothstep(0.0, 0.28, max(distToBoat, 0.0));
        float band1 = sin(p.x * 1.45 + p.y * 3.85 + t * 1.65)
                    + 0.55 * sin(-p.x * 2.15 + p.y * 5.7 - t * 1.35);
        float band2 = sin(p.x * 3.1 - p.y * 7.6 + t * 2.25)
                    * cos(p.x * 0.95 + p.y * 2.5 - t * 1.1);
        // Subtle cel-stepped wave slice creates floating watercolor reflection shards that split & merge
        float sliceStep = (smoothstep(-0.22, 0.28, sin(p.y * 5.4 + p.x * 0.85 + t * 1.9)) - 0.5) * 0.013;
        float shardShearX = (band1 * 0.015 + band2 * 0.008 + sliceStep + baseN.x * 0.058) * mix(0.28, 1.0, shoreCalm);
        float shardShearY = (cos(p.x * 1.15 + p.y * 4.8 + t * 1.75) * 0.013
                          + sin(p.x * 2.5 + p.y * 8.1 - t * 1.55) * 0.0055
                          + baseN.z * 0.038) * mix(0.28, 1.0, shoreCalm);

        vec2 reflUv = baseReflUv + vec2(shardShearX, shardShearY) + rippleUvPush;

        // Graceful procedural anime sky-and-basin fallback if reflection texture is absent or UV approaches edge
        float fallbackBand = smoothstep(0.15, 0.78, sin(p.x * 0.9 + p.y * 2.4 + t * 1.2) * 0.5 + 0.5);
        vec3 fallbackRefl = mix(uColorReflLight, mix(uColorReflPeak, uColorSkyHorizon, 0.45), fallbackBand * 0.55 + fresnel * 0.35);
        fallbackRefl = mix(fallbackRefl, uColorReflMidDark, wallShadow * 1.4);

        vec3 posterRefl = fallbackRefl;
        if (uHasReflection > 0.5) {
          vec2 edgeFadeVec = smoothstep(0.0, 0.04, reflUv) * smoothstep(1.0, 0.96, reflUv);
          float inBounds = edgeFadeVec.x * edgeFadeVec.y * step(0.001, vReflClip.w);
          vec2 safeUv = clamp(reflUv, vec2(0.002), vec2(0.998));

          vec3 sampleMain = texture2D(uReflectionMap, safeUv).rgb;
          vec3 postMain = posterizeReflection(sampleMain);
          posterRefl = mix(fallbackRefl, postMain, inBounds);
        }

        // Blend posterized reflection with translucent sea-glass water base
        // Clearer when looking steeply down at seabed; stronger cel reflections at grazing angles
        float reflMix = clamp(0.36 + fresnel * 0.48, 0.34, 0.82);
        vec3 finalColor = mix(waterBase, posterRefl, reflMix);

        // 7. Crisp Flat-Shaded Anime Shoreline, Boat Hull & Tetrapod Foam
        float lapNoise = sin(p.x * 2.9 + p.y * 2.3 + t * 2.1) * 0.032
                       + cos(p.x * 4.7 - p.y * 3.6 - t * 1.7) * 0.020
                       + sin((p.x + p.y) * 7.2 + t * 2.7) * 0.010;

        // Primary crisp white shoreline band (0 < distToLand < 0.24)
        float landFoamD = distToLand + lapNoise;
        float landFoamMain = 1.0 - smoothstep(0.185, 0.235, landFoamD);
        // Delicate outer lacy lapping dash line
        float laceBreak = sin(p.x * 3.6 - p.y * 3.2 + t * 1.9) * cos(p.x * 2.2 + p.y * 4.1 - t * 1.4);
        float landFoamOuter = (1.0 - smoothstep(0.015, 0.038, abs(landFoamD - 0.32))) * smoothstep(0.05, 0.35, laceBreak) * 0.65;

        // Boat hull foam ring + delicate bobbing outer wake ring
        float boatLap = sin(p.x * 4.2 + p.y * 3.8 + t * 2.3 + nearestBoatPhase) * 0.024;
        float boatFoamMain = (1.0 - smoothstep(0.10, 0.155, distToBoat + boatLap)) * smoothstep(-0.04, 0.01, distToBoat);
        float boatWaveOffset = 0.26 + sin(t * 1.7 + nearestBoatPhase) * 0.035;
        float boatFoamOuter = (1.0 - smoothstep(0.012, 0.032, abs(distToBoat - boatWaveOffset + boatLap * 0.6)))
                            * smoothstep(-0.1, 0.4, sin(p.x * 5.0 + p.y * 5.0 - t * 2.0)) * 0.55;

        // Tetrapod cluster sea-foam collars
        float tetraLap = sin(p.x * 5.1 - p.y * 4.4 + t * 2.5) * 0.032;
        float tetraFoam = (1.0 - smoothstep(0.11, 0.17, distToTetra + tetraLap)) * smoothstep(-0.08, 0.02, distToTetra);

        float foamMask = clamp(max(max(landFoamMain, landFoamOuter), max(max(boatFoamMain, boatFoamOuter), tetraFoam)), 0.0, 1.0);
        // Snap foam slightly for crisp cel-shaded anime edge
        float crispFoam = smoothstep(0.28, 0.52, foamMask);
        vec3 foamColor = mix(uColorReflPeak, uColorFoam, 0.72);
        finalColor = mix(finalColor, foamColor, crispFoam * 0.94);

        // 8. Delicate Warm-Gold Sunshower Glints (粼光闪烁 + 黄铜般的暖金色闪光 — crisp wave-crest slivers!)
        vec3 sunDir = normalize(uSunDir);
        vec3 halfVec = normalize(sunDir + viewDir);
        float specDot = clamp(dot(detailN, halfVec), 0.0, 1.0);
        // Tight wave-facet specular slivers modulated by sharp horizontal wave-crest ridges (no huge blotches!)
        float waveRidge = smoothstep(0.68, 0.94, sin(p.x * 2.4 + p.y * 5.8 + t * 2.0) * cos(p.x * 1.5 - p.y * 3.1 - t * 1.3));
        float facetSpec = smoothstep(0.972, 0.996, specDot) * waveRidge;
        float broadSunPath = smoothstep(0.76, 0.95, specDot);

        float sp1 = animeSparkleLayer(p, 2.85, t);
        float sp2 = animeSparkleLayer(p + vec2(3.7, -2.1), 4.9, t * 1.18);
        float crestBoost = smoothstep(0.0, 0.048, vWaveHeight);
        float sparkleMask = clamp((sp1 * 0.95 + sp2 * 0.78) * (0.42 + 0.65 * broadSunPath + 0.35 * crestBoost) + facetSpec * 0.95, 0.0, 1.0);
        // Suppress glints directly inside foam or deep boat underside
        sparkleMask *= (1.0 - crispFoam * 0.88) * smoothstep(-0.05, 0.25, distToBoat) * clamp(uSunIntensity, 0.0, 1.5);

        // Crisp 2-tier warm brass-gold -> pure white pinpoint glint
        float goldGlint = smoothstep(0.36, 0.56, sparkleMask);
        float whiteCore = smoothstep(0.74, 0.90, sparkleMask);
        vec3 glintCol = mix(uColorGlintGold, vec3(1.0, 0.995, 0.96), whiteCore);
        finalColor = mix(finalColor, glintCol * 1.12, goldGlint * 0.88);

        // 9. Concentric Raindrop Ripples in pale aqua-white + touch of warm sun-gold
        vec3 rippleCol = mix(uColorReflPeak, uColorGlintGold, clamp(rippleGold * 0.52 * uSunIntensity, 0.0, 0.45));
        float crispRipple = smoothstep(0.12, 0.48, rippleWhite) * (1.0 - crispFoam * 0.7);
        finalColor = mix(finalColor, rippleCol * 1.06, crispRipple * 0.82);

        // 10. Translucent Alpha (clear enough to showcase underwater seabed, tires, chain & fish!)
        float baseAlpha = mix(0.62, 0.85, clamp(fresnel * 0.78 + basinDepth * 0.26, 0.0, 1.0));
        float finalAlpha = max(baseAlpha, max(crispFoam * 0.95, max(goldGlint * 0.94, crispRipple * 0.86)));

        gl_FragColor = vec4(finalColor, clamp(finalAlpha, 0.58, 0.96));

        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),r=new B(n,s);return r.name="HarborWaterSurface",r.position.set(0,Z.WATER,0),r.renderOrder=3,r.castShadow=!1,r.receiveShadow=!1,r.userData.isWater=!0,r.userData.skipReflection=!0,r.userData.noShadow=!0,r.onBeforeRender=()=>{o.uHasReflection.value=o.uReflectionMap.value?1:0;const a=o.uReflectionMatrix.value.elements,l=a[3]*a[3]+a[7]*a[7]+a[11]*a[11];if(l>.01){const c=(a[0]*a[3]+a[4]*a[7]+a[8]*a[11])/l,u=(a[1]*a[3]+a[5]*a[7]+a[9]*a[11])/l,h=Math.abs(c-.5)<.16&&Math.abs(u-.5)<.16;o.uReflMatrixBiased.value=h?1:0}else o.uReflMatrixBiased.value=0},{waterSurface:r,waterUniforms:o}}function Pv(){const n=new at;n.name="WaterCrossSectionSidewalls";const t=Z.WATER-Z.SEABED,e=(Z.WATER+Z.SEABED)*.5,i={value:0},o={value:1};function s({name:r,width:a,segX:l,segY:c=8,pos:u,rotY:h}){const f=new ce(a,t,l,c),p=new Ge({transparent:!0,depthWrite:!1,side:ti,uniforms:{uTime:i,uSunIntensity:o,uPanelWidth:{value:a},uPanelHeight:{value:t},uColorTop:{value:new xt(9365726)},uColorMid:{value:new xt(3709606)},uColorBottom:{value:new xt(2255483)},uColorMeniscus:{value:new xt(15793919)},uColorCaustic:{value:new xt(13171957)},uColorSunGold:{value:new xt(J.sunGold)},uColorInk:{value:new xt(J.inkOutline)}},vertexShader:`
        uniform float uTime;

        varying vec2 vUv;
        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;

        ${Sl}

        void main() {
          vUv = uv;
          vec4 worldPos = modelMatrix * vec4(position, 1.0);

          // Exact shared wave displacement at top edge (uv.y = 1), locked flush on Y.SEABED at bottom (uv.y = 0)
          float waveH = getWaveHeight(worldPos.xz, uTime);
          worldPos.y += waveH * uv.y;

          vWorldPos = worldPos.xyz;
          vWorldNormal = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform float uSunIntensity;
        uniform float uPanelWidth;
        uniform float uPanelHeight;
        uniform vec3 uColorTop;
        uniform vec3 uColorMid;
        uniform vec3 uColorBottom;
        uniform vec3 uColorMeniscus;
        uniform vec3 uColorCaustic;
        uniform vec3 uColorSunGold;
        uniform vec3 uColorInk;

        varying vec2 vUv;
        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;

        void main() {
          float y = vUv.y;
          float t = uTime;

          // Crystal-clear translucent sea-glass vertical volume gradient (softly anime-banded)
          vec3 volCol = mix(uColorBottom, uColorMid, smoothstep(0.06, 0.56, y));
          volCol = mix(volCol, uColorTop, smoothstep(0.52, 0.96, y));

          // Subtle horizontal watercolor depth step for cel diorama feel
          float celBand = smoothstep(0.46, 0.52, y) * 0.08 + smoothstep(0.78, 0.84, y) * 0.08;
          volCol = mix(volCol, uColorTop, celBand);

          // Animated vertical caustic light curtains descending from top waves
          float horizCoord = vUv.x * uPanelWidth;
          float curtain1 = sin(horizCoord * 1.85 + sin(y * 3.4 - t * 1.45) * 0.7 + t * 0.95);
          float curtain2 = sin(horizCoord * 3.35 - cos(y * 4.6 + t * 1.15) * 0.55 - t * 1.35);
          float causticNet = smoothstep(0.32, 0.92, curtain1 * 0.62 + curtain2 * 0.48);
          // Posterize softly into crisp glowing anime underwater shafts
          float causticRays = smoothstep(0.28, 0.58, causticNet) * pow(y, 1.35) * (1.0 - smoothstep(0.95, 0.99, y));

          vec3 causticCol = mix(uColorCaustic, uColorSunGold, 0.24 * clamp(uSunIntensity, 0.0, 1.4));
          volCol = mix(volCol, causticCol, causticRays * (0.34 + 0.16 * uSunIntensity));

          // Subtle glass Fresnel rim along vertical slice
          vec3 viewDir = normalize(cameraPosition - vWorldPos);
          float fresnel = pow(1.0 - abs(dot(normalize(vWorldNormal), viewDir)), 2.5);
          volCol = mix(volCol, uColorTop * 1.08, fresnel * 0.22);

          // Crisp bright white-cyan meniscus line along top waving edge (vUv.y > 0.965)
          float subMeniscus = smoothstep(0.925, 0.965, y) * (1.0 - smoothstep(0.965, 0.985, y));
          float meniscus = smoothstep(0.962, 0.976, y);
          volCol = mix(volCol, uColorCaustic * 1.06, subMeniscus * 0.55);
          volCol = mix(volCol, uColorMeniscus * 1.08, meniscus);

          // Thin crisp cel-outline frame along bottom seabed seam & vertical corner edges
          float distEdgeX = min(vUv.x, 1.0 - vUv.x) * uPanelWidth;
          float distBottom = y * uPanelHeight;
          float cornerFrame = 1.0 - smoothstep(0.036, 0.056, distEdgeX);
          float bottomFrame = 1.0 - smoothstep(0.036, 0.056, distBottom);
          float inkFrame = max(cornerFrame, bottomFrame) * (1.0 - meniscus * 0.75);

          // Crisp pale glass highlight strip directly inside the ink corner frame
          float glassEdge = (1.0 - smoothstep(0.056, 0.11, distEdgeX)) * (1.0 - cornerFrame) * 0.35;
          volCol = mix(volCol, uColorMeniscus, glassEdge);
          volCol = mix(volCol, uColorInk, inkFrame * 0.78);

          // Translucent sea-glass opacity (~0.42..0.58 body, crisp high opacity on meniscus & frame)
          float baseAlpha = mix(0.56, 0.42, smoothstep(0.0, 0.82, y)) + fresnel * 0.08 + causticRays * 0.06;
          float alpha = max(baseAlpha, max(meniscus * 0.92, inkFrame * 0.82));

          gl_FragColor = vec4(volCol, clamp(alpha, 0.40, 0.94));

          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `}),m=new B(f,p);return m.name=r,m.position.set(u[0],e,u[2]),m.rotation.y=h,m.renderOrder=4,m.castShadow=!1,m.receiveShadow=!1,m.userData.isWaterSidewall=!0,m.userData.skipReflection=!0,m.userData.noShadow=!0,n.add(m),m}return s({name:"WaterSidewall_South",width:Qt-de.southPier.maxX,segX:48,segY:8,pos:[(de.southPier.maxX+Qt)*.5,e,Qt],rotY:0}),s({name:"WaterSidewall_East",width:Hn,segX:112,segY:8,pos:[Qt,e,0],rotY:Math.PI/2}),s({name:"WaterSidewall_North",width:Qt-de.westPier.maxX,segX:72,segY:8,pos:[(de.westPier.maxX+Qt)*.5,e,-Qt],rotY:Math.PI}),{sidewallsGroup:n,updateSidewalls(r,a){i.value=r,o.value=a}}}function Cv(){const n=de.outerBreakwater,t=n.maxX-n.minX,e=n.maxZ-n.minZ,i=(n.minX+n.maxX)*.5,o=(n.minZ+n.maxZ)*.5,s=new at;s.name="DistantOuterBreakwater";const r=6063508,a=O({color:9155773,gradient:"soft3"}),l=O({color:13427946,gradient:"soft3"}),c=O({color:14282482,gradient:"soft3"}),u=O({color:15136248,gradient:"soft3"}),h=O({color:14450295,gradient:"crisp4"}),f=O({color:15595257,gradient:"crisp4"}),p=new Xn({color:16774088}),m=2.72,x=new G(t,m,e),g=C(x,a,{name:"OuterBreakwater_Foundation",position:[i,Z.SEABED+m*.5,o],outline:"none",castShadow:!1,receiveShadow:!0});s.add(g);const d=.66,v=new G(t,d,e),y=C(v,l,{name:"OuterBreakwater_Deck",position:[i,.02+d*.5,o],outline:"edges",outlineColor:r,edgeOpacity:.34,castShadow:!0,receiveShadow:!0});s.add(y);const _=6,w=new G(.05,d*.85,.03);for(let rt=1;rt<_;rt++){const ut=n.minX+t/_*rt,Mt=new B(w,a);Mt.position.set(ut,.02+d*.45,n.maxZ-.01),s.add(Mt)}const M=.36,T=.16,E=6.94,S=n.maxX-.04,b=S-E,R=(E+S)*.5,D=n.minZ+T*.5+.03,L=new G(b,M,T),z=C(L,c,{name:"OuterBreakwater_Parapet",position:[R,.68+M*.5,D],outline:"edges",outlineColor:r,edgeOpacity:.32,castShadow:!0,receiveShadow:!0});s.add(z);const F=new G(b+.04,.06,T+.04),k=C(F,u,{name:"OuterBreakwater_Coping",position:[R,.68+M+.03,D],outline:"none",castShadow:!1,receiveShadow:!0});s.add(k);const V=new at;V.name="DistantBeaconPost",V.position.set(6.65,.68,-11.4);const H=C(new Q(.155,.18,.2,8),u,{position:[0,.1,0],outline:"hull",outlineThickness:.009,outlineColor:r,outlineOpacity:.42,castShadow:!0,receiveShadow:!0});V.add(H),[{y0:.2,h:.28,rB:.135,rT:.122,mat:h},{y0:.48,h:.28,rB:.122,rT:.11,mat:f},{y0:.76,h:.26,rB:.11,rT:.098,mat:h},{y0:1.02,h:.22,rB:.098,rT:.088,mat:f}].forEach(rt=>{const ut=C(new Q(rt.rT,rt.rB,rt.h,10),rt.mat,{position:[0,rt.y0+rt.h*.5,0],outline:"hull",outlineThickness:.008,outlineColor:r,outlineOpacity:.38,castShadow:!0,receiveShadow:!0});V.add(ut)});const tt=C(new Q(.13,.12,.05,10),u,{position:[0,1.265,0],outline:"none",castShadow:!1,receiveShadow:!0});V.add(tt);const ct=new B(new Q(.068,.068,.13,10),p);ct.position.set(0,1.355,0),ct.userData.noShadow=!0,V.add(ct);const yt=C(new Me(.082,10,6,0,Math.PI*2,0,Math.PI*.55),h,{position:[0,1.41,0],outline:"none",castShadow:!1,receiveShadow:!1});V.add(yt);const Bt=new B(new Q(.008,.014,.12,6),f);Bt.position.set(0,1.52,0),V.add(Bt),s.add(V);const j=new xt(13427430),lt=new xt(16774604);return{outerGroup:s,updateOuterBreakwater(rt){const ut=Math.pow(.5+.5*Math.sin(rt*2.2),3);p.color.copy(j).lerp(lt,.45+.55*ut)}}}function Iv(){const n=new at;n.name="FarSeaMistRibbons";const t={value:0},e={value:1},i=`
    varying vec2 vUv;
    varying vec3 vWorldPos;
    varying vec3 vWorldNormal;

    void main() {
      vUv = uv;
      vec4 worldPos = modelMatrix * vec4(position, 1.0);
      vWorldPos = worldPos.xyz;
      vWorldNormal = normalize(mat3(modelMatrix) * normal);
      gl_Position = projectionMatrix * viewMatrix * worldPos;
    }
  `,o=`
    uniform float uTime;
    uniform float uSunIntensity;
    uniform float uOpacity;
    uniform float uPhase;
    uniform float uSpeed;
    uniform float uHorizontal;
    uniform vec3 uMistColor;
    uniform vec3 uWarmColor;

    varying vec2 vUv;
    varying vec3 vWorldPos;
    varying vec3 vWorldNormal;

    // Smooth layered fBM-sine mist field (organic watercolor sea haze)
    float mistFbm(vec2 uv, float t) {
      vec2 p = uv * vec2(3.4, 2.2) + vec2(t * uSpeed + uPhase, sin(t * 0.18 + uPhase) * 0.25);
      float n = 0.0;
      float amp = 0.52;
      for (int i = 0; i < 4; i++) {
        float w = sin(p.x * 1.4 + sin(p.y * 1.7 + t * 0.22 + float(i)))
                * cos(p.y * 1.3 - cos(p.x * 1.5 - t * 0.19 - float(i) * 1.3));
        n += (w * 0.5 + 0.5) * amp;
        p = p * 1.85 + vec2(1.73, 0.91);
        amp *= 0.52;
      }
      return clamp(n, 0.0, 1.0);
    }

    void main() {
      float fbm1 = mistFbm(vUv, uTime);
      float fbm2 = mistFbm(vUv * 1.35 + vec2(0.4, 0.2), uTime * 0.72 + 4.2);
      float cloud = smoothstep(0.24, 0.82, fbm1 * 0.65 + fbm2 * 0.45);

      // Ultra-soft elliptical perimeter fade so no plane borders are ever visible
      float fadeX = smoothstep(0.0, 0.34, vUv.x) * smoothstep(1.0, 0.66, vUv.x);
      float fadeY = smoothstep(0.0, 0.36, vUv.y) * smoothstep(1.0, 0.64, vUv.y);
      float edgeMask = fadeX * fadeY;

      // Softly fade vertical ribbons when viewed near edge-on
      vec3 viewDir = normalize(cameraPosition - vWorldPos);
      float facing = abs(dot(normalize(vWorldNormal), viewDir));
      float angleFade = mix(smoothstep(0.12, 0.48, facing), 1.0, uHorizontal);

      float alpha = cloud * edgeMask * angleFade * uOpacity;
      if (alpha < 0.002) discard;

      vec3 col = mix(uMistColor, uWarmColor, 0.14 * clamp(uSunIntensity, 0.0, 1.3) * vUv.y);
      gl_FragColor = vec4(col, alpha);

      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }
  `,r=[{name:"SeaMist_BackVeil",w:5.4,h:1.08,basePos:[8.85,.74,-10.85],rot:[0,.06,0],opacity:.22,phase:.4,speed:.14,swayAmp:.12,horizontal:0},{name:"SeaMist_MidNE",w:6.1,h:1.12,basePos:[8.1,.84,-10.05],rot:[0,-.12,0],opacity:.19,phase:2.1,speed:.11,swayAmp:.14,horizontal:0},{name:"SeaMist_HarborMouth",w:5.4,h:.86,basePos:[7.55,.62,-9.15],rot:[0,.15,0],opacity:.16,phase:4.3,speed:.16,swayAmp:.11,horizontal:0},{name:"SeaMist_EastFlank",w:2.9,h:1.02,basePos:[10.15,.76,-9.85],rot:[0,-.42,0],opacity:.17,phase:5.7,speed:.13,swayAmp:.09,horizontal:0},{name:"SeaMist_LowSheet",w:6.2,h:2.5,basePos:[8.3,.3,-10.25],rot:[-Math.PI/2+.06,0,0],opacity:.15,phase:1.5,speed:.09,swayAmp:.1,horizontal:1}].map(a=>{const l=new ce(a.w,a.h,1,1),c=new Ge({transparent:!0,depthWrite:!1,side:me,uniforms:{uTime:t,uSunIntensity:e,uOpacity:{value:a.opacity},uPhase:{value:a.phase},uSpeed:{value:a.speed},uHorizontal:{value:a.horizontal},uMistColor:{value:new xt(15661823)},uWarmColor:{value:new xt(16774876)}},vertexShader:i,fragmentShader:o}),u=new B(l,c);return u.name=a.name,u.position.set(a.basePos[0],a.basePos[1],a.basePos[2]),u.rotation.set(a.rot[0],a.rot[1],a.rot[2]),u.renderOrder=5,u.castShadow=!1,u.receiveShadow=!1,u.userData.skipReflection=!0,u.userData.noShadow=!0,n.add(u),{mesh:u,spec:a}});return{mistGroup:n,updateMist(a,l){t.value=a,e.value=l;for(let c=0;c<r.length;c++){const{mesh:u,spec:h}=r[c];u.position.x=h.basePos[0]+Math.sin(a*.22+h.phase)*h.swayAmp,u.position.y=h.basePos[1]+Math.cos(a*.31+h.phase)*.035}}}}function Dv(){const n=new at;n.name="HarborWaterGroup";const{waterSurface:t,waterUniforms:e}=Rv(),{sidewallsGroup:i,updateSidewalls:o}=Pv(),{outerGroup:s,updateOuterBreakwater:r}=Cv(),{mistGroup:a,updateMist:l}=Iv();n.add(t),n.add(i),n.add(s),n.add(a);let c=0,u=0,h=0;const f=uo(20260419);function p(g,d,v=1){return g0(g,d,.14)?(e.uRipples.value[c].set(g,d,u,gt.clamp(v,.2,1.6)),c=(c+1)%ps,!0):!1}function m(g=null){for(let d=0;d<12;d++){const v=-3+f()*14.6,y=-11.5+f()*23;if(g0(v,y,.28)){const _=e.uRipples.value[c],w=.55+f()*.5,M=g!==null?g:u;_.set(v,y,M,w),c=(c+1)%ps;return}}}for(let g=0;g<8;g++)m(-.15-g*.14);function x(g,d=.016,v=null){u=g;const y=Math.min(Math.max(d||0,0),.1),_=v&&typeof v.sunIntensity=="number"?v.sunIntensity:v&&typeof v.sun=="number"?v.sun:e.uSunIntensity.value,w=v&&typeof v.rainIntensity=="number"?v.rainIntensity:v&&typeof v.rain=="number"?v.rain:1;if(e.uTime.value=g,e.uSunIntensity.value=_,v&&v.sunDirection&&e.uSunDir.value.set(v.sunDirection.x,v.sunDirection.y,v.sunDirection.z).normalize(),y>0&&w>.02){const M=9.5*gt.clamp(w,.15,2);h+=y*M;let T=0;for(;h>=1&&T<3;)h-=1,m(),T++}o(g,_),r(g),l(g,_)}return{group:n,waterSurface:t,waterUniforms:e,triggerRipple:p,update:x}}const Ra=new Map;function Ei(n,t,e,i,{repeat:o=[1,1],clamp:s=!1}={}){if(Ra.has(n))return Ra.get(n);const r=document.createElement("canvas");r.width=t,r.height=e;const a=r.getContext("2d");i(a,t,e);const l=new Rr(r);return l.wrapS=s?Qn:ei,l.wrapT=s?Qn:ei,l.repeat.set(o[0],o[1]),l.colorSpace=en,l.anisotropy=4,l.needsUpdate=!0,Ra.set(n,l),l}function Go(n){return`#${n.toString(16).padStart(6,"0")}`}function Lv(n,t){const e=Go(n),i=`hull_${e}_${t}`;return Ei(i,512,256,(o,s,r)=>{o.fillStyle=Go(J.boatWhite),o.fillRect(0,0,s,r);const a=o.createLinearGradient(0,0,0,r*.68);a.addColorStop(0,"rgba(255, 255, 255, 0.22)"),a.addColorStop(.65,"rgba(218, 236, 240, 0.08)"),a.addColorStop(1,"rgba(130, 178, 188, 0.18)"),o.fillStyle=a,o.fillRect(0,0,s,r*.68);const l=r*.65,c=o.createLinearGradient(0,l,0,r);c.addColorStop(0,"#275c6e"),c.addColorStop(.25,Go(J.boatHullBottom)),c.addColorStop(1,"#1e4857"),o.fillStyle=c,o.fillRect(0,l,s,r-l),o.fillStyle="#e7f5f6",o.fillRect(0,l-4,s,4),o.fillStyle="rgba(34, 86, 94, 0.42)",o.fillRect(0,l,s,5);const u=t==="fishingWork"?r*.18:r*.21,h=t==="fishingWork"?r*.11:r*.125;o.fillStyle=e,o.beginPath(),o.moveTo(0,u),o.lineTo(s*.72,u),o.quadraticCurveTo(s*.9,u+2,s,u+7),o.lineTo(s,u+h-4),o.quadraticCurveTo(s*.9,u+h,s*.72,u+h),o.lineTo(0,u+h),o.closePath(),o.fill(),o.fillStyle=e,o.globalAlpha=.85,o.fillRect(0,u+h+6,s*.92,4),o.globalAlpha=1,o.fillStyle="rgba(40, 67, 79, 0.24)",o.fillRect(0,0,s,9);const f=s*.87,p=r*.14,m=o.createLinearGradient(f,p,f,p+46);m.addColorStop(0,"rgba(168, 87, 59, 0.62)"),m.addColorStop(.55,"rgba(168, 87, 59, 0.24)"),m.addColorStop(1,"rgba(168, 87, 59, 0)"),o.fillStyle=m,o.beginPath(),o.moveTo(f-4,p+2),o.lineTo(f+5,p+2),o.lineTo(f+2,p+46),o.lineTo(f-2,p+42),o.closePath(),o.fill(),o.fillStyle="#33464f",o.beginPath(),o.ellipse(f,p,7,5,0,0,Math.PI*2),o.fill(),o.strokeStyle="#9aaeb4",o.lineWidth=2,o.stroke(),[.18,.36,.56].forEach((g,d)=>{const v=s*g,y=r*.45,_=26+d*5,w=o.createLinearGradient(v,y,v,y+_);w.addColorStop(0,"rgba(148, 84, 58, 0.44)"),w.addColorStop(.6,"rgba(120, 96, 80, 0.16)"),w.addColorStop(1,"rgba(120, 96, 80, 0)"),o.fillStyle=w,o.fillRect(v-4,y+2,8,_),o.fillStyle="#2d444e",o.fillRect(v-6,y-2,12,4)}),t==="fishingWork"&&(o.strokeStyle="rgba(65, 98, 110, 0.28)",o.lineWidth=2,o.beginPath(),o.moveTo(0,r*.41),o.lineTo(s,r*.41),o.stroke())},{clamp:!0})}function Uv(n,t,e){const i=`boatname_${n}_${e}`;return Ei(i,256,64,(o,s,r)=>{o.clearRect(0,0,s,r),o.fillStyle=Go(e),o.font='bold 34px "Hiragino Kaku Gothic ProN", "Yu Gothic", sans-serif',o.textAlign="center",o.textBaseline="middle",o.fillText(n,s*.36,r*.52),o.fillStyle="#33535e",o.font="bold 18px monospace",o.fillText(t,s*.76,r*.54)},{clamp:!0})}function Nv(){return Ei("boat_deck_grid",256,256,(n,t,e)=>{n.fillStyle=Go(J.boatDeck),n.fillRect(0,0,t,e),n.strokeStyle="rgba(116, 154, 162, 0.28)",n.lineWidth=1.5;const i=32;for(let o=0;o<=t;o+=i)n.beginPath(),n.moveTo(o,0),n.lineTo(o,e),n.stroke(),n.beginPath(),n.moveTo(0,o),n.lineTo(t,o),n.stroke();n.fillStyle="rgba(255, 255, 255, 0.22)",n.fillRect(18,22,92,64),n.fillRect(142,134,84,78)},{repeat:[2,3]})}function zv(){return Ei("lifebuoy_orange_white",256,64,(n,t,e)=>{n.fillStyle=Go(J.lifebuoyOrange),n.fillRect(0,0,t,e),n.fillStyle="#ffffff";const i=t/4;for(let o=0;o<4;o++)n.fillRect(o*i+i*.3,0,i*.34,e);n.fillStyle="rgba(40, 67, 79, 0.22)";for(let o=0;o<4;o++)n.fillRect(o*i+i*.3-2,0,2,e),n.fillRect(o*i+i*.64,0,2,e)},{repeat:[1,1]})}function Ov(n,t){const e=`sunshade_${n}_${t}`;return Ei(e,256,256,(i,o,s)=>{if(t==="fishingWork"){i.fillStyle="#cde8f2",i.fillRect(0,0,o,s),i.fillStyle="#8cc4d8";for(let r=0;r<s;r+=64)i.fillRect(0,r,o,24)}else{i.fillStyle="#f8fcfd",i.fillRect(0,0,o,s);const r=n===J.boatStripeRed?"#e88276":n===J.boatStripeBlue?"#6aa4d9":"#6bc4cf";i.fillStyle=r;const a=6,l=o/(a*2);for(let c=0;c<a;c++)i.fillRect(c*l*2,0,l,s)}i.strokeStyle="rgba(45, 78, 90, 0.24)",i.lineWidth=2;for(let r=32;r<s;r+=64)i.beginPath(),i.moveTo(0,r),i.lineTo(o,r),i.stroke()},{repeat:[1,1]})}function Fv(){return Ei("tide_table_card",128,192,(n,t,e)=>{n.fillStyle="#fbf9ef",n.fillRect(0,0,t,e),n.fillStyle="#387e91",n.fillRect(8,8,t-16,26),n.fillStyle="#ffffff",n.font="bold 16px sans-serif",n.textAlign="center",n.fillText("潮汐表",t/2,27),n.strokeStyle="#9ac0c8",n.lineWidth=1;for(let i=52;i<=116;i+=16)n.beginPath(),n.moveTo(12,i),n.lineTo(t-12,i),n.stroke();n.strokeStyle="#2d8ba6",n.lineWidth=3,n.beginPath();for(let i=12;i<=t-12;i+=4){const o=(i-12)/(t-24),s=84-Math.sin(o*Math.PI*2.3-.5)*24;i===12?n.moveTo(i,s):n.lineTo(i,s)}n.stroke(),n.fillStyle="#3a5966",n.font="bold 12px monospace",n.textAlign="left",n.fillText("満潮 06:24",14,142),n.fillText("干潮 12:48",14,160),n.fillStyle="#d45242",n.fillText("満潮 18:55",14,178)},{clamp:!0})}function Bv(){return Ei("omamori_charm",96,144,(n,t,e)=>{n.fillStyle="#d63e38",n.fillRect(0,0,t,e),n.strokeStyle="#f8d264",n.lineWidth=6,n.strokeRect(8,12,t-16,e-24),n.fillStyle="#fcf4dc",n.fillRect(28,28,t-56,e-56),n.strokeStyle="#d8a632",n.lineWidth=2,n.strokeRect(28,28,t-56,e-56),n.fillStyle="#2b2420",n.font='bold 17px "Hiragino Kaku Gothic ProN", serif',n.textAlign="center",["海","上","安","全"].forEach((o,s)=>{n.fillText(o,t/2,48+s*19)})},{clamp:!0})}function kv(n){return Ei(`catch_photo_${n}`,96,120,(t,e,i)=>{t.fillStyle="#fafbf8",t.fillRect(0,0,e,i);const o=t.createLinearGradient(8,8,8,92);n===0?(o.addColorStop(0,"#99def7"),o.addColorStop(.55,"#d9f4ff"),o.addColorStop(.56,"#3ea8b5"),o.addColorStop(1,"#26798a")):n===1?(o.addColorStop(0,"#ffd49c"),o.addColorStop(.5,"#ffeec2"),o.addColorStop(.52,"#4ba2b8"),o.addColorStop(1,"#2b6a82")):(o.addColorStop(0,"#a8e3f5"),o.addColorStop(.6,"#eaf9ff"),o.addColorStop(.62,"#5cc7bd"),o.addColorStop(1,"#318c94")),t.fillStyle=o,t.fillRect(8,10,e-16,82),t.save(),t.translate(e*.5,56),t.rotate(n===1?-.18:.14);const s=n===0?"#eb5e55":n===1?"#4c88c4":"#f29f4b";t.fillStyle=s,t.beginPath(),t.ellipse(0,0,26,13,0,0,Math.PI*2),t.fill(),t.beginPath(),t.moveTo(22,0),t.lineTo(35,-11),t.lineTo(35,11),t.closePath(),t.fill(),t.fillStyle="rgba(255, 250, 240, 0.72)",t.beginPath(),t.ellipse(-2,4,18,5,0,0,Math.PI*2),t.fill(),t.fillStyle="#1b2b33",t.beginPath(),t.arc(-14,-3,2.8,0,Math.PI*2),t.fill(),t.restore(),t.strokeStyle="#537380",t.lineWidth=2,t.beginPath(),t.moveTo(18,105),t.lineTo(e-22,105),t.stroke()},{clamp:!0})}function Gv(){return Ei("sampan_weathered_hull",512,256,(n,t,e)=>{const i=Fi("#b98d5e",2,2);i&&i.image?n.drawImage(i.image,0,0,t,e):(n.fillStyle="#b98d5e",n.fillRect(0,0,t,e));const o=7,s=e/o;for(let a=0;a<o;a++){const l=a*s;n.fillStyle=a%2===0?"rgba(240, 224, 198, 0.14)":"rgba(68, 44, 24, 0.12)",n.fillRect(0,l,t,s),n.strokeStyle="rgba(64, 42, 24, 0.52)",n.lineWidth=2,n.beginPath(),n.moveTo(0,l),n.lineTo(t,l),n.stroke()}n.fillStyle="rgba(220, 238, 242, 0.78)",n.fillRect(0,0,t,24),n.fillStyle="rgba(116, 168, 182, 0.72)",n.fillRect(0,24,t,18);for(let a=0;a<42;a++){const l=(a*47+13)%t,c=a*19%40;n.fillStyle="rgba(168, 126, 84, 0.65)",n.fillRect(l,c,8+a%14,5+a%6)}const r=n.createLinearGradient(0,0,t*.44,0);r.addColorStop(0,"rgba(54, 96, 84, 0.78)"),r.addColorStop(.45,"rgba(66, 108, 92, 0.46)"),r.addColorStop(1,"rgba(66, 108, 92, 0)"),n.fillStyle=r,n.fillRect(0,0,t*.44,e);for(let a=0;a<95;a++){const l=a*31%Math.floor(t*.36),c=a*53%e;n.fillStyle=a%2===0?"rgba(42, 84, 68, 0.48)":"rgba(84, 128, 98, 0.35)",n.beginPath(),n.arc(l,c,3+a%6,0,Math.PI*2),n.fill()}},{clamp:!0})}function Wv(){return{boatWhite:O({color:J.boatWhite,gradient:"soft3"}),boatCream:O({color:J.boatCream,gradient:"soft3"}),cabinInteriorWall:O({color:16052710,gradient:"soft3",side:me}),cabinFloorWood:O({color:16777215,map:Fi("#cca578",2,2),gradient:"soft3"}),deckNonslip:O({color:16777215,map:Nv(),gradient:"soft3"}),hullBottom:O({color:J.boatHullBottom,gradient:"soft3"}),rubRailDark:O({color:3425872,gradient:"crisp4"}),metalChrome:O({color:14279912,gradient:"crisp4"}),metalPipe:O({color:11847372,gradient:"crisp4"}),brass:O({color:14395720,gradient:"crisp4"}),consoleSlate:O({color:4545126,gradient:"crisp4"}),seatNavy:O({color:3892608,gradient:"soft3"}),woodWarm:O({color:J.woodWarm,gradient:"soft3"}),woodDark:O({color:J.woodDark,gradient:"soft3"}),woodLight:O({color:J.woodLight,gradient:"soft3"}),tireBlack:O({color:J.tireBlack,gradient:"crisp4"}),ropeOrange:O({color:J.ropeOrange,gradient:"soft3"}),ropeWet:O({color:J.ropeWet,gradient:"soft3"}),ropeNatural:O({color:J.ropeNatural,gradient:"soft3"}),chafeCanvas:O({color:14933968,gradient:"soft3"}),raincoatYellow:O({color:J.raincoatYellow,gradient:"soft3",side:me}),thermosTeal:O({color:5940397,gradient:"crisp4"}),thermosCap:O({color:2902871,gradient:"crisp4"}),mugWhite:O({color:16580350,gradient:"soft3"}),mugRimBlue:O({color:3042480,gradient:"crisp4"}),coffeeDark:O({color:6044198,gradient:"soft3"}),throttleRed:O({color:14700355,gradient:"crisp4"}),coolerWhite:O({color:J.crateWhite,gradient:"soft3"}),coolerBlueLid:O({color:4101831,gradient:"soft3"}),coolerTealLid:O({color:4434082,gradient:"soft3"}),crateBlue:O({color:J.crateBlue,gradient:"soft3"}),lifebuoy:O({color:16777215,map:zv(),gradient:"soft3"}),outboardNavy:O({color:3100003,gradient:"crisp4"}),navRed:O({color:16734797,emissive:16726832,emissiveIntensity:.75}),navGreen:O({color:5109147,emissive:2877054,emissiveIntensity:.75}),navWhite:O({color:16776166,emissive:16773818,emissiveIntensity:.75}),tapeTint:O({color:16050882,transparent:!0,opacity:.82,depthWrite:!1}),cabinGlass:new ru({color:13628927,transparent:!0,opacity:.23,roughness:.08,metalness:.05,clearcoat:1,clearcoatRoughness:.06,depthWrite:!1,side:me}),radarScreen:O({color:16777215,map:tr("radar"),emissive:16777215,emissiveMap:tr("radar"),emissiveIntensity:.88}),fishfinderScreen:O({color:16777215,map:tr("fishfinder"),emissive:16777215,emissiveMap:tr("fishfinder"),emissiveIntensity:.88}),nauticalChart:O({color:16777215,map:ov(),gradient:"soft3"}),tideTable:O({color:16777215,map:Fv(),gradient:"soft3"}),omamori:O({color:16777215,map:Bv(),gradient:"soft3",side:me}),catchPhotos:[0,1,2].map(n=>O({color:16777215,map:kv(n),gradient:"soft3",side:me})),sampanHull:O({color:16777215,map:Gv(),gradient:"soft3",side:me}),sampanWoodKeel:O({color:9397826,map:Fi("#8f6642",1,1),gradient:"soft3"}),oarWood:O({color:16777215,map:Fi("#cca474",1,1),gradient:"soft3"}),oarStripe:O({color:7252410,gradient:"soft3"})}}function Hv(n,t,e,i){const o=t*.5,s=e*.5,r=-o+n*t;let a;if(n<.42){const v=n/.42;a=.82+.18*Math.sin(v*Math.PI*.5)}else{const v=gt.clamp((n-.42)/.58,0,1);a=Math.max(.014,Math.pow(Math.max(0,1-v),.72))}const l=s*a,c=i==="fishingWork"?.3:i==="compactCabin"?.25:.28,h=(i==="compactCabin"?.53:.55)+.02*Math.sin(n*Math.PI)+c*Math.pow(Math.max(0,(n-.32)/.68),1.85),f=.82-.16*Math.pow(Math.max(0,(n-.45)/.55),1.3),p=l*f,m=-.09+.24*Math.pow(Math.max(0,(n-.62)/.38),1.8),x=i==="compactCabin"?-.29:-.33;let g=x+.08*Math.pow(1-n,2)*(n<.35?1:0);if(n>.78){const v=(n-.78)/.22;g=gt.lerp(x,h-.18,Math.pow(v,1.9))}const d=.14*Math.pow(Math.max(0,(n-.72)/.28),1.6);return{zBase:r,zBowRake:d,gunwaleHalfW:l,chineHalfW:p,yGunwale:h,yChine:m,yKeel:g}}function Le(n,t,e,i,o,s){const r=Hv(n,i,o,s);let a,l;if(t<=.42){const u=t/.42;a=r.chineHalfW*Math.pow(u,.88),l=gt.lerp(r.yKeel,r.yChine,Math.pow(u,1.15))}else{const u=(t-.42)/.58;a=gt.lerp(r.chineHalfW,r.gunwaleHalfW,Math.pow(u,.82)),l=gt.lerp(r.yChine,r.yGunwale,u)}const c=r.zBase+r.zBowRake*Math.pow(t,1.3);return new A(e*a,l,c)}function Vv(n,t,e){const r=[],a=[],l=[];for(let h=0;h<=20;h++){const f=h/20;for(let p=0;p<15;p++){let m,x;p<7?(m=1,x=1-p/7):p===7?(m=0,x=0):(m=-1,x=(p-7)/7);const g=Le(f,x,m,n,t,e);r.push(g.x,g.y,g.z),a.push(f,x)}}for(let h=0;h<20;h++)for(let f=0;f<14;f++){const p=h*15+f,m=(h+1)*15+f,x=(h+1)*15+(f+1),g=h*15+(f+1);l.push(p,m,x,p,x,g)}const c=r.length/3;for(let h=0;h<=7;h++){const f=h/7,p=Le(0,f,1,n,t,e),m=Le(0,f,-1,n,t,e);r.push(p.x,p.y,p.z),a.push(.02,f),r.push(m.x,m.y,m.z),a.push(.02,f)}for(let h=0;h<7;h++){const f=c+h*2,p=c+h*2+1,m=c+(h+1)*2+1,x=c+(h+1)*2;l.push(f,p,m,f,m,x)}const u=new we;return u.setAttribute("position",new qt(r,3)),u.setAttribute("uv",new qt(a,2)),u.setIndex(l),u.computeVertexNormals(),u}function Xv(n,t,e,i,o){const s=new at,r=.23,a=.055,l=e==="fishingWork"?.78:.68;{const h=[],f=[],p=[];for(let g=0;g<=12;g++){const d=gt.lerp(.015,l+.02,g/12),v=Le(d,.68,1,n,t,e),y=Math.max(.04,v.x-a*.85),_=v.z;h.push(y,r,_,-y,r,_),f.push(1,g/12,0,g/12)}for(let g=0;g<12;g++){const d=g*2,v=g*2+1,y=(g+1)*2+1,_=(g+1)*2;p.push(d,v,y,d,y,_)}const m=new we;m.setAttribute("position",new qt(h,3)),m.setAttribute("uv",new qt(f,2)),m.setIndex(p),m.computeVertexNormals();const x=new B(m,i.deckNonslip);x.name="cockpit_deck",s.add(x)}{const h=[],f=[],p=[];for(let _=0;_<=8;_++){const w=gt.lerp(l,.995,_/8),M=Le(w,.96,1,n,t,e),T=Math.max(.01,M.x-.02),E=M.z,S=M.y-.03,b=S+.032;h.push(T,S,E,0,b,E,-T,S,E),f.push(1,_/8,.5,_/8,0,_/8)}for(let _=0;_<8;_++){const w=_*3,M=(_+1)*3;p.push(w,w+1,M+1,w,M+1,M),p.push(w+1,w+2,M+2,w+1,M+2,M+1)}const m=new we;m.setAttribute("position",new qt(h,3)),m.setAttribute("uv",new qt(f,2)),m.setIndex(p),m.computeVertexNormals();const x=new B(m,i.boatWhite);x.name="foredeck",s.add(x);const g=Le(l,.94,1,n,t,e),d=Math.max(.2,(g.x-.04)*2),v=Math.max(.1,g.y-.03-r),y=C(new G(d,v,.045),i.boatCream,{position:[0,r+v*.5,g.z],name:"fore_bulkhead"});s.add(y)}{const h=[],f=[];for(let _=0;_<=12;_++){const w=gt.lerp(.015,l+.01,_/12),M=Le(w,1,1,n,t,e),T=Le(w,.65,1,n,t,e);h.push(Math.max(.05,T.x-a),r,T.z),h.push(Math.max(.05,M.x-a),M.y,M.z)}for(let _=0;_<12;_++){const w=_*2,M=_*2+1,T=(_+1)*2+1,E=(_+1)*2;f.push(w,E,T,w,T,M)}const p=h.length/3;for(let _=0;_<=12;_++){const w=gt.lerp(.015,l+.01,_/12),M=Le(w,1,-1,n,t,e),T=Le(w,.65,-1,n,t,e);h.push(Math.min(-.05,T.x+a),r,T.z),h.push(Math.min(-.05,M.x+a),M.y,M.z)}for(let _=0;_<12;_++){const w=p+_*2,M=p+_*2+1,T=p+(_+1)*2+1,E=p+(_+1)*2;f.push(w,M,T,w,T,E)}const m=new we;m.setAttribute("position",new qt(h,3)),m.setIndex(f),m.computeVertexNormals();const x=new B(m,i.boatCream);x.name="cockpit_liner",s.add(x);const g=Le(.02,1,1,n,t,e),d=(g.x-a)*2,v=g.y-r,y=C(new G(d,v,.05),i.boatCream,{position:[0,r+v*.5,g.z+.025]});s.add(y)}{const h=[],f=[];for(const d of[1,-1]){const v=h.length/3;for(let y=0;y<=18;y++){const _=y/18,w=Le(_,1,d,n,t,e),M=Math.min(a,Math.abs(w.x)*.85);h.push(w.x+d*.012,w.y+.008,w.z),h.push(w.x-d*M,w.y+.008,w.z)}for(let y=0;y<18;y++){const _=v+y*2,w=v+y*2+1,M=v+(y+1)*2+1,T=v+(y+1)*2;d===1?f.push(_,w,M,_,M,T):f.push(_,T,M,_,M,w)}}const p=new we;p.setAttribute("position",new qt(h,3)),p.setIndex(f),p.computeVertexNormals();const m=new B(p,i.boatWhite);m.name="gunwale_cap",s.add(m);for(const d of[1,-1]){const v=[];for(let M=0;M<=14;M++){const T=Le(M/14,.985,d,n,t,e);v.push(new A(T.x+d*.014,T.y-.012,T.z))}const y=new He(v),_=new Ue(y,18,.018,6,!1),w=new B(_,i.rubRailDark);s.add(w)}const x=Le(0,1,1,n,t,e),g=C(new G(x.x*2+.02,.032,.075),i.boatWhite,{position:[0,x.y+.005,x.z+.03]});s.add(g)}const c=Le(0,.96,0,n,t,e);if(e==="fishingWork"){const u=C(new Q(.042,.042,t*.48,10),i.metalPipe,{position:[0,c.y+.07,c.z+.02],rotation:[0,0,Math.PI/2],outline:"hull",outlineThickness:.01});s.add(u);for(const h of[-t*.25,t*.25])s.add(C(new G(.032,.11,.05),i.metalChrome,{position:[h,c.y+.04,c.z+.02]}))}else{const u=new at;u.position.set(0,c.y-.04,c.z-.07);const h=C(new G(.18,.22,.26),i.boatWhite,{position:[0,.11,-.05],outline:"hull",outlineThickness:.011});u.add(h),u.add(C(new G(.186,.045,.266),o,{position:[0,.14,-.05]})),u.add(C(new G(.16,.035,.23),i.outboardNavy,{position:[0,.23,-.05]}));const f=C(new G(.075,.44,.12),i.outboardNavy,{position:[0,-.18,-.02],outline:"hull",outlineThickness:.009});u.add(f),u.add(C(new Q(.028,.022,.08,8),i.metalChrome,{position:[0,-.34,-.08],rotation:[Math.PI/2,0,0]})),s.add(u)}return s}function Yv(n,t,e){const{length:i,beam:o,type:s,stripeColor:r}=n,a=new at,l=.23,c=s==="fishingWork"?.8:.72;for(const V of[1,-1]){const H=[];[c,(c+.97)*.5,.96].forEach((Bt,j)=>{const lt=Le(Bt,1,V,i,o,s),rt=lt.x-V*.035,ut=lt.y,Mt=j===2?.24:.2;H.push(new A(rt,ut+Mt,lt.z)),a.add(C(new Q(.01,.01,Mt,6),t.metalChrome,{position:[rt,ut+Mt*.5,lt.z]}))});const tt=Le(.99,1,0,i,o,s);H.push(new A(0,tt.y+.25,tt.z-.02));const ct=new He(H),yt=new B(new Ue(ct,12,.011,6,!1),t.metalChrome);a.add(yt)}const u=Le(.97,1,0,i,o,s);a.add(C(new G(.075,.035,.16),t.metalPipe,{position:[0,u.y+.01,u.z+.02]}));const h=new at;h.position.set(0,u.y+.03,u.z-.1),h.add(C(new Q(.01,.01,.22,6),t.rubRailDark,{rotation:[Math.PI/2,0,0]})),h.add(C(new G(.14,.018,.055),t.rubRailDark,{position:[0,0,-.07]})),a.add(h);const f=(V,H=0)=>{const K=new at;K.position.copy(V),K.rotation.y=H,K.add(C(new G(.032,.025,.045),t.metalChrome,{position:[0,.012,0]})),K.add(C(new Q(.011,.011,.13,6),t.metalChrome,{position:[0,.034,0],rotation:[Math.PI/2,0,0]}));const tt=new De;return tt.position.set(0,.036,0),K.add(tt),a.add(K),tt},p=n.id==="boat4"?.56:.84,m=.09,x=Le(p,1,e,i,o,s);x.x-=e*.035,x.y+=.01;const g=f(x,0),d=Le(m,1,e,i,o,s);d.x-=e*.035,d.y+=.01;const v=f(d,0),y=Le(.09,1,-e,i,o,s);y.x+=e*.035,y.y+=.01,f(y,0);const _=-i*.3;a.add(C(new G(o*.36,.026,.36),t.boatWhite,{position:[0,l+.013,_],outline:"edges",edgeOpacity:.4})),a.add(C(new G(.06,.012,.024),t.metalChrome,{position:[0,l+.03,_-.11]}));const w=new at,M=Le(s==="fishingWork"?.72:.8,.96,0,i,o,s),T=s==="fishingWork"?l+.016:M.y+.005;w.position.set(s==="fishingWork"?-o*.2:0,T,M.z);const E=n.id==="boat3"?t.ropeOrange:t.ropeNatural;for(let V=0;V<3;V++)w.add(C(new Ee(.065+V*.024,.013,6,16),E,{position:[0,V===2?.018:.01,0],rotation:[Math.PI/2,0,0]}));a.add(w);const S=new at,b=-o*.22,R=-i*.34;S.position.set(b,l,R),S.rotation.y=.14;const D=r===J.boatStripeRed?t.coolerBlueLid:t.coolerTealLid;if(S.add(C(new G(.28,.21,.19),t.coolerWhite,{position:[0,.105,0],outline:"hull",outlineThickness:.009})),S.add(C(new G(.295,.042,.205),D,{position:[0,.222,0],outline:"edges",edgeOpacity:.35})),S.add(C(new G(.04,.035,.018),t.metalChrome,{position:[0,.195,-.102]})),a.add(S),s==="fishingWork"){const V=i*.25;a.add(C(new G(.34,.2,.25),t.crateBlue,{position:[o*.16,l+.1,V],rotation:[0,-.22,0],outline:"hull",outlineThickness:.01})),a.add(C(new G(o*.38,.03,.42),t.boatWhite,{position:[-.04,l+.015,V+.32],outline:"edges",edgeOpacity:.4}))}else{const V=s==="compactCabin"?1:2;for(let H=0;H<V;H++){const K=Le(.14+H*.08,1,-e,i,o,s),tt=new at;tt.position.set(K.x+e*.03,K.y,K.z),tt.rotation.z=e*.28,tt.rotation.x=-.22,tt.add(C(new Q(.018,.018,.11,8),t.metalChrome,{position:[0,.03,0]})),tt.add(C(new Q(.013,.014,.24,6),t.rubRailDark,{position:[0,.14,0]})),tt.add(C(new Q(.004,.01,.85,6),t.boatCream,{position:[0,.66,0]})),tt.add(C(new Q(.022,.022,.028,8),t.brass,{position:[0,.24,-.025],rotation:[0,0,Math.PI/2]})),a.add(tt)}}const L={boat1:["潮丸","SM-104"],boat2:["海晴","KS-218"],boat3:["凪丸","NG-307"],boat4:["湊丸","MN-412"]},[z,F]=L[n.id]||["潮見丸","SM-001"],k=O({color:16777215,map:Uv(z,F,r),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});for(const V of[1,-1]){const H=Le(.68,.85,V,i,o,s),K=Le(.76,.85,V,i,o,s),ct=Le(.84,.85,V,i,o,s).clone().sub(H),yt=Math.atan2(ct.x,ct.z),Bt=V===1?yt+Math.PI*.5:yt-Math.PI*.5,j=Math.sin(Bt),lt=Math.cos(Bt),rt=new B(new ce(.4,.1),k);rt.position.set(K.x+j*.022,K.y+.012,K.z+lt*.022),rt.rotation.y=Bt,rt.userData.noShadow=!0,rt.castShadow=!1,rt.receiveShadow=!1,a.add(rt)}return{group:a,bowCleatNode:g,sternCleatNode:v}}function Zv(n,t,e,i,o){const{length:s,beam:r,type:a}=n,l=new at,u=.23+.03,h=r*(a==="compactCabin"?.75:.74),f=s*(a==="fishingWork"?.33:a==="compactCabin"?.37:.36),p=a==="fishingWork"?-s*.04:s*.09,m=h*.5,x=f*.5,g=p+x,d=p-x,v=a==="compactCabin"?.7:.73,y=a==="compactCabin"?1.38:1.46,_=.038,w=.042,M=y-v-.04,T=v-u;l.add(C(new G(h-.02,.03,f-.02),t.cabinFloorWood,{position:[0,u,p]}));const E=(Zt,pe,Se,Te,Ne,$e,ze=t.boatWhite,I=!0)=>{const Y=C(new G(Zt,pe,Se),ze,{position:[Te,Ne,$e],outline:I?"edges":"none",edgeOpacity:.38});return l.add(Y),Y};E(h,T,_,0,u+T*.5,g-_*.5),E(_,T,f,m-_*.5,u+T*.5,p),E(_,T,f,-m+_*.5,u+T*.5,p),E(h-_*2.1,T-.02,.01,0,u+T*.5,g-_-.008,t.cabinInteriorWall,!1),E(.01,T-.02,f-_*2.1,m-_-.008,u+T*.5,p,t.cabinInteriorWall,!1);const S=h*.34,b=m-S*.5;E(S,T,_,b,u+T*.5,d+_*.5),E(S,M,_,b,v+M*.5,d+_*.5);const R=h*.44,D=y-u-.08,L=new at;L.position.set(m-R*.46,u+D*.5+.02,d-.028),L.add(C(new G(R,T*.92,.022),t.boatCream,{position:[0,-D*.5+T*.46,0],outline:"edges",edgeOpacity:.4})),L.add(C(new G(R,.032,.024),t.boatWhite,{position:[0,D*.5-.016,0]})),L.add(C(new G(.032,D,.024),t.boatWhite,{position:[-R*.5+.016,0,0]})),L.add(C(new G(.032,D,.024),t.boatWhite,{position:[R*.5-.016,0,0]}));const z=T*.92,F=D*.5-.032,k=-D*.5+z,V=Math.max(.12,F-k),H=new B(new ce(R-.064,V),t.cabinGlass);H.position.set(0,(F+k)*.5,0),H.userData.noShadow=!0,H.castShadow=!1,H.receiveShadow=!1,H.renderOrder=4,L.add(H),L.add(C(new Q(.007,.007,.12,6),t.metalChrome,{position:[-R*.5+.042,.02,-.022]})),l.add(L);const K=v+M*.5;[[m-w*.5,g-w*.5],[-m+w*.5,g-w*.5],[-m+w*.5,d+w*.5],[m-w*.5,d+w*.5]].forEach(([Zt,pe])=>{E(w,M+.02,w,Zt,K,pe,t.boatWhite,!0)}),E(.026,M+.02,.032,0,K,g-.02,t.boatWhite,!1),E(.03,M+.02,.026,m-.02,K,p-.02,t.boatWhite,!1),E(.03,M+.02,.026,-m+.02,K,p-.02,t.boatWhite,!1),E(h,.045,.048,0,y-.022,g-.024),E(h,.045,.048,0,y-.022,d+.024),E(.048,.045,f,m-.024,y-.022,p),E(.048,.045,f,-m+.024,y-.022,p);const ct=(Zt,pe,Se,Te,Ne,$e=0)=>{const ze=new B(new ce(Zt,pe),t.cabinGlass);ze.position.set(Se,Te,Ne),ze.rotation.y=$e,ze.userData.noShadow=!0,ze.castShadow=!1,ze.receiveShadow=!1,ze.renderOrder=4,l.add(ze)};ct(h-w*2,M,0,K,g-.022,0),ct(f-w*2,M,m-.022,K,p,Math.PI/2),ct(f-w*2,M,-m+.022,K,p,-Math.PI/2);const yt=a==="fishingWork"?.18:.14,Bt=f+yt+.08,j=p+(yt-.08)*.5,lt=C(new G(h+.08,.065,Bt),t.boatWhite,{position:[0,y+.032,j],outline:"hull",outlineThickness:.012});vu(lt,30,J.inkOutline,.42),l.add(lt),l.add(C(new G(h+.092,.024,Bt+.01),e,{position:[0,y+.028,j]}));const rt=new B(new ce(h-.08,f-.08),t.cabinInteriorWall);rt.position.set(0,y-.004,p),rt.rotation.x=Math.PI/2,l.add(rt);const ut=g-.21,Mt=v+.03;l.add(C(new G(h-.1,Mt-u,.3),t.cabinInteriorWall,{position:[0,u+(Mt-u)*.5,ut+.03],outline:"edges",edgeOpacity:.35})),l.add(C(new G(h-.14,.14,.04),t.consoleSlate,{position:[0,Mt+.03,ut-.08],rotation:[-.36,0,0]}));const $t=-h*.16,Nt=p-x*.28;l.add(C(new Q(.024,.032,.34,8),t.metalChrome,{position:[$t,u+.17,Nt]})),l.add(C(new G(.24,.055,.22),t.seatNavy,{position:[$t,u+.36,Nt],outline:"edges",edgeOpacity:.35})),l.add(C(new G(.22,.15,.045),t.seatNavy,{position:[$t,u+.45,Nt-.1],rotation:[-.14,0,0],outline:"edges",edgeOpacity:.35}));const Gt=new at;Gt.position.set($t,Mt+.075,ut-.155),Gt.rotation.x=.38,Gt.add(C(new Q(.024,.034,.12,8),t.consoleSlate,{position:[0,0,.055],rotation:[Math.PI/2,0,0]}));const ht=a==="compactCabin"?.105:.12;Gt.add(C(new Ee(ht,.015,8,20),t.woodWarm,{outline:"hull",outlineThickness:.007})),Gt.add(C(new Q(.026,.026,.032,10),t.brass,{rotation:[Math.PI/2,0,0]}));for(let Zt=0;Zt<6;Zt++){const pe=Zt/6*Math.PI*2,Se=C(new Q(.0075,.0085,ht*1.38,6),Zt%2===0?t.woodDark:t.brass,{position:[Math.cos(pe)*ht*.69,Math.sin(pe)*ht*.69,0],rotation:[0,0,pe-Math.PI/2]});Gt.add(Se)}l.add(Gt);const ft=$t-.17;l.add(C(new G(.042,.06,.07),t.consoleSlate,{position:[ft,Mt+.03,ut-.05]})),l.add(C(new Q(.007,.007,.13,6),t.metalChrome,{position:[ft,Mt+.095,ut-.03],rotation:[.28,0,0]})),l.add(C(new Me(.019,8,8),t.throttleRed,{position:[ft,Mt+.155,ut-.01]}));const N=(Zt,pe,Se,Te,Ne,$e)=>{const ze=new at;ze.position.copy(Ne),ze.rotation.y=$e,ze.add(C(new G(pe*.72,.04,.036),t.consoleSlate,{position:[0,-Se*.5-.015,0]})),ze.add(C(new G(pe,Se,Te),t.consoleSlate,{outline:"edges",edgeOpacity:.45}));const I=new B(new ce(pe*.84,Se*.78),Zt);I.position.set(0,.005,-Te*.5-.003),I.rotation.y=Math.PI,I.userData.noShadow=!0,I.castShadow=!1,I.receiveShadow=!1,ze.add(I);const Y=new B(new G(.014,.009,.006),t.navGreen);Y.position.set(pe*.28,-Se*.41,-Te*.5-.003),Y.userData.noShadow=!0,ze.add(Y),l.add(ze)};N(t.radarScreen,.165,.145,.095,new A(-h*.16,Mt+.165,ut+.045),.2),N(t.fishfinderScreen,.155,.132,.088,new A(h*.03,Mt+.155,ut+.055),.34);const Ft=new at;Ft.position.set(h*.24,Mt+.052,ut-.025),Ft.rotation.set(-.85,Math.PI+.28,0),Ft.add(C(new G(.24,.19,.012),t.woodWarm,{outline:"edges",edgeOpacity:.4}));const vt=new B(new ce(.21,.16),t.nauticalChart);vt.position.set(-.006,-.005,.008),Ft.add(vt);const Dt=new B(new ce(.085,.125),t.tideTable);Dt.position.set(.068,-.008,.011),Dt.rotation.z=-.08,Ft.add(Dt),Ft.add(C(new G(.072,.024,.016),t.brass,{position:[0,.086,.012]})),Ft.add(C(new Q(.0045,.0045,.11,6),t.throttleRed,{position:[-.072,-.055,.013],rotation:[0,0,1.25]})),l.add(Ft);const wt=-h*.34,Kt=ut+.08,It=new at;It.position.set(wt,Mt+.004,Kt),It.add(C(new Q(.032,.034,.125,10),t.thermosTeal,{position:[0,.062,0],outline:"hull",outlineThickness:.006})),It.add(C(new Q(.0335,.0335,.028,10),t.metalChrome,{position:[0,.088,0]})),It.add(C(new Q(.022,.032,.024,10),t.metalChrome,{position:[0,.135,0]})),It.add(C(new Q(.024,.024,.034,10),t.thermosCap,{position:[0,.162,0]})),l.add(It);const U=new at;U.position.set(wt+.075,Mt+.004,Kt+.01),U.rotation.y=.55,U.add(C(new Q(.028,.026,.058,10),t.mugWhite,{position:[0,.029,0],outline:"hull",outlineThickness:.005})),U.add(C(new Ee(.027,.0042,6,14),t.mugRimBlue,{position:[0,.058,0],rotation:[Math.PI/2,0,0]}));const P=new B(new zn(.024,10),t.coffeeDark);P.position.set(0,.052,0),P.rotation.x=-Math.PI/2,U.add(P),U.add(C(new Ee(.016,.004,6,10,Math.PI),t.mugWhite,{position:[.028,.03,0],rotation:[0,0,-Math.PI/2]})),l.add(U);const W=new at,$=m-_-.032,it=y-.2,et=p-x*.25;W.position.set($,it,et),W.rotation.y=-Math.PI/2,W.add(C(new G(.036,.052,.012),t.brass,{position:[0,.04,-.01]})),W.add(C(new Ee(.016,.005,6,10,Math.PI),t.brass,{position:[0,.028,.01],rotation:[0,Math.PI/2,Math.PI]})),W.add(C(new Me(.056,10,8),t.raincoatYellow,{position:[0,.005,.032],scale:[.95,1.15,.8],outline:"hull",outlineThickness:.008}));const At=C(new Q(.068,.125,.44,8),t.raincoatYellow,{position:[0,-.22,.042],scale:[1.05,1,.48],outline:"hull",outlineThickness:.009});W.add(At);for(const Zt of[-1,1])W.add(C(new Q(.026,.034,.29,7),t.raincoatYellow,{position:[Zt*.095,-.17,.045],rotation:[0,0,Zt*.24],outline:"hull",outlineThickness:.007}));W.add(C(new G(.022,.39,.012),t.raincoatYellow,{position:[0,-.22,.092]}));for(let Zt=0;Zt<4;Zt++)W.add(C(new Me(.006,6,6),t.consoleSlate,{position:[0,-.09-Zt*.082,.1]}));l.add(W);const mt=new at;mt.position.set(.03,y-.045,g-.075),mt.add(C(new Q(.003,.003,.075,5),t.throttleRed,{position:[0,-.038,0]}));const bt=C(new G(.044,.068,.012),t.omamori,{position:[0,-.105,0],rotation:[0,-.25,0],outline:"hull",outlineThickness:.005});mt.add(bt),mt.add(C(new Me(.008,6,6),t.brass,{position:[0,-.072,0]})),l.add(mt),[{x:m-_-.012,y:v+M*.62,z:p+.1,rotY:-Math.PI/2,rotZ:.08},{x:m-_-.012,y:v+M*.43,z:p+.16,rotY:-Math.PI/2,rotZ:-.09},{x:m-.14,y:v+M*.68,z:g-.052,rotY:Math.PI,rotZ:.06}].forEach((Zt,pe)=>{const Se=new at;Se.position.set(Zt.x,Zt.y,Zt.z),Se.rotation.y=Zt.rotY,Se.rotation.z=Zt.rotZ;const Te=new B(new ce(.068,.085),t.catchPhotos[pe%t.catchPhotos.length]);Te.userData.noShadow=!0,Se.add(Te);const Ne=new B(new ce(.032,.011),t.tapeTint);Ne.position.set(0,.042,.002),Ne.rotation.z=pe%2===0?-.12:.14,Ne.userData.noShadow=!0,Se.add(Ne),l.add(Se)});const St=_u(.36),Lt=new B(new ce(h-.1,f-.1),St);Lt.position.set(0,y-.018,p),Lt.rotation.x=Math.PI/2,Lt.userData.noShadow=!0,Lt.castShadow=!1,Lt.receiveShadow=!1,Lt.renderOrder=3,l.add(Lt);const Xt=y+.065,jt=a==="compactCabin"?.68:.84,Ot=p+x*.16,te=new at;te.position.set(0,Xt,Ot),te.rotation.x=-.14,te.add(C(new Q(.016,.024,jt,8),t.boatWhite,{position:[0,jt*.5,0],outline:"hull",outlineThickness:.007})),te.add(C(new Q(.01,.012,jt*.55,6),t.boatWhite,{position:[0,jt*.24,-.11],rotation:[.46,0,0]})),te.add(C(new Q(.009,.009,.44,6),t.metalChrome,{position:[0,jt*.68,0],rotation:[0,0,Math.PI/2]}));const ne=new B(new Me(.024,8,8),t.navWhite);ne.position.set(0,jt+.022,0),ne.userData.noShadow=!0,te.add(ne),l.add(te);const fe=Xt+(a==="compactCabin"?.16:.21),X=Ot+.14;l.add(C(new Q(.032,.048,fe-Xt,8),t.metalPipe,{position:[0,Xt+(fe-Xt)*.5,X]}));const Rt=a==="compactCabin"?.125:.15;l.add(C(new Q(Rt,Rt,.065,16),t.boatWhite,{position:[0,fe+.032,X],outline:"hull",outlineThickness:.01})),l.add(C(new Me(Rt,16,8,0,Math.PI*2,0,Math.PI*.5),t.boatWhite,{position:[0,fe+.062,X],scale:[1,.34,1]})),l.add(C(new Ee(Rt+.002,.005,6,20),t.metalPipe,{position:[0,fe+.032,X],rotation:[Math.PI/2,0,0]})),[{x:m*.78,z:p+x*.32,h:.96,tiltX:-.18,tiltZ:-.06},{x:-m*.78,z:p-x*.18,h:.78,tiltX:-.14,tiltZ:.08}].forEach(Zt=>{l.add(C(new Q(.014,.018,.055,6),t.metalChrome,{position:[Zt.x,Xt+.025,Zt.z]}));const pe=C(new Q(.0035,.0075,Zt.h,5),t.boatWhite,{position:[Zt.x-Math.sin(Zt.tiltZ)*Zt.h*.5,Xt+.04+Math.cos(Zt.tiltX)*Zt.h*.5,Zt.z+Math.sin(Zt.tiltX)*Zt.h*.5],rotation:[Zt.tiltX,0,Zt.tiltZ]});l.add(pe)});const pt=p+x*.45;for(const[Zt,pe]of[[1,t.navRed],[-1,t.navGreen]]){const Se=C(new G(.048,.046,.065),t.consoleSlate,{position:[Zt*(m+.035),y+.032,pt]});l.add(Se);const Te=new B(new Me(.018,8,8),pe);Te.position.set(Zt*(m+.052),y+.032,pt+.018),Te.userData.noShadow=!0,l.add(Te)}const Ut=s*(a==="fishingWork"?.28:.29),dt=d+.02,Et=Math.max(-s*.44,dt-Ut),ie=dt-Et,se=h+.04,ee=y+.03,ge=y-.05,Wt=Le((Et+s*.5)/s,1,1,s,r,a),ue=Wt.y,Re=ge-ue;for(const Zt of[1,-1]){const pe=Zt*(se*.5-.02),Se=Zt*Math.max(.18,Wt.x-.04),Te=new ko(new A(Se,ue,Et),new A(pe,ge,Et));l.add(new B(new Ue(Te,4,.012,6,!1),t.metalPipe));const Ne=new ko(new A(pe,ee,dt),new A(pe,ge,Et));l.add(new B(new Ue(Ne,4,.012,6,!1),t.metalPipe));const $e=new ko(new A(pe,ge-Re*.34,Et),new A(pe,ge+.02,Et+ie*.28));l.add(new B(new Ue($e,4,.0085,6,!1),t.metalPipe))}for(let Zt=0;Zt<3;Zt++){const pe=Zt/2,Se=gt.lerp(dt-.04,Et,pe),Te=gt.lerp(ee,ge,pe);l.add(C(new Q(.011,.011,se,6),t.metalPipe,{position:[0,Te,Se],rotation:[0,0,Math.PI/2]}))}const Be=Math.atan2(ee-ge,ie),Ve=(dt+Et)*.5,qe=(ee+ge)*.5+.016,un=C(new G(se+.04,.02,ie+.04),i,{position:[0,qe,Ve],rotation:[-Be,0,0],outline:"edges",edgeOpacity:.36});l.add(un),l.add(C(new G(se+.04,.06,.012),i,{position:[0,ge-.02,Et-.018]}));const _n=(Zt,pe)=>{const Se=new at;Se.position.copy(Zt),Se.rotation.set(pe[0],pe[1],pe[2]);const Te=a==="compactCabin"?.135:.155,Ne=.039;Se.add(C(new Ee(Te,Ne,10,24),t.lifebuoy,{outline:"hull",outlineThickness:.008}));for(let $e=0;$e<4;$e++){const ze=$e/4*Math.PI*2+.12,I=($e+1)/4*Math.PI*2-.12,Y=(ze+I)*.5,nt=[new A(Math.cos(ze)*(Te+Ne*.85),Math.sin(ze)*(Te+Ne*.85),0),new A(Math.cos(Y)*(Te+Ne*1.38),Math.sin(Y)*(Te+Ne*1.38),0),new A(Math.cos(I)*(Te+Ne*.85),Math.sin(I)*(Te+Ne*.85),0)],ot=new He(nt);Se.add(new B(new Ue(ot,6,.006,5,!1),t.boatWhite))}l.add(Se)};_n(new A(-m-.042,u+T*.62,p-x*.25),[0,-Math.PI/2,0]),a!=="compactCabin"&&_n(new A(m+.042,u+T*.62,p-x*.25),[0,Math.PI/2,0]);const je=.065,an=-m*.82;l.add(C(new Q(.0085,.0085,f*.62,6),t.metalChrome,{position:[an,Xt+je,p-.04],rotation:[Math.PI/2,0,0]}));for(const Zt of[p-f*.3,p+f*.22])l.add(C(new Q(.008,.008,je,6),t.metalChrome,{position:[an,Xt+je*.5,Zt]}));const hn=new De;return hn.name=`${n.id}_roof_perch`,hn.position.set(an,Xt+je+.012,p-f*.16),l.add(hn),{group:l,causticMat:St,omamoriPivot:mt,perchNode:hn}}function qv(n,t,e){const{length:i,beam:o,type:s}=n,r=new at,a=[],l=n.id==="boat4"?[.22,.42,.62]:[.24,.48,.72],c=s==="compactCabin"?.125:.145,u=s==="compactCabin"?.048:.056;return l.forEach((h,f)=>{const p=Le(h,1,e,i,o,s),m=Le(h,.78,e,i,o,s),x=new at,g=Math.max(.24,m.y-.04),d=Math.max(.08,p.y-g-c*.85);x.position.set(m.x+e*(u*1.15+.015),g,m.z);const v=C(new Ee(c,u,9,18),t.tireBlack,{rotation:[0,Math.PI/2,0],scale:[1,1,.72],outline:"hull",outlineThickness:.008});x.add(v);const y=C(new Ee(c*.68,.014,6,14),t.rubRailDark,{position:[e*.022,0,0],rotation:[0,Math.PI/2,0]});x.add(y);const _=[new A(0,c*.85,0),new A(-e*.055,c*.85+d,0)],w=new ko(_[0],_[1]),M=new B(new Ue(w,4,.011,5,!1),t.ropeNatural);x.add(M),r.add(x),a.push({pivot:x,baseX:x.position.x,phaseOffset:f*.65,quaySideSign:e})}),{group:r,fenders:a}}function jv(n){if(n.quayNormalX||n.quayNormalZ){const t=-(n.quayNormalX||0),e=-(n.quayNormalZ||0),i=Math.cos(-n.rotY),o=Math.sin(-n.rotY),s=t*i+e*o;if(Math.abs(s)>.1)return s>=0?1:-1}return n.fenderSide==="starboard"?-1:1}function $v(n,t,e){const i=t.clone();if(n.quayNormalX){const o=t.x<0?de.westPier.maxX:de.southPier.maxX,s=gt.clamp((o-t.x)/Math.max(.05,e.x-t.x),.05,.85);i.x=o+.025,i.z=gt.lerp(t.z,e.z,s*.55),o>0&&i.z<de.southPier.minZ+.08&&(i.z=de.southPier.minZ+.08),i.y=Z.CURB_TOP+.022}else if(n.quayNormalZ){const o=de.breakwater.maxZ,s=gt.clamp((o-t.z)/Math.max(.05,e.z-t.z),.05,.85);i.z=o+.025,i.x=gt.lerp(t.x,e.x,s*.55),i.y=Z.BREAKWATER+.12}return i}function Kv(n,t,e,i,o){const s=new at,r=[];if(!n.mooringQuayPoints||n.mooringQuayPoints.length<2)return{group:s,mooringLines:r};t.updateMatrixWorld(!0);const a=new A,l=new A;e.getWorldPosition(a),i.getWorldPosition(l);const c=new A(n.mooringQuayPoints[0].x,n.mooringQuayPoints[0].y,n.mooringQuayPoints[0].z),u=new A(n.mooringQuayPoints[1].x,n.mooringQuayPoints[1].y,n.mooringQuayPoints[1].z),h=a.distanceTo(c)+l.distanceTo(u),f=a.distanceTo(u)+l.distanceTo(c),p=h<=f?[{cleatNode:e,initPos:a,bollard:c},{cleatNode:i,initPos:l,bollard:u}]:[{cleatNode:e,initPos:a,bollard:u},{cleatNode:i,initPos:l,bollard:c}],m=.024;return p.forEach((x,g)=>{const d=(n.phase+g)%2<1?o.ropeOrange:o.ropeWet,v=$v(n,x.bollard,x.initPos),y=Yl(x.bollard,v,-.015,m,6,5),_=new B(y,d);s.add(_);const w=x.initPos.clone().sub(v).normalize(),M=new B(new Q(m*1.48,m*1.48,.11,7),o.chafeCanvas);M.position.copy(v).addScaledVector(w,.015),M.quaternion.setFromUnitVectors(new A(0,1,0),w),s.add(M);const T=lv(d,m,14,5);s.add(T.mesh);const E=v.distanceTo(x.initPos);T.update(v,x.initPos,.16),r.push({cleatNode:x.cleatNode,lipPoint:v,dynRope:T,restDist:E,baseSag:.15+g*.03})}),{group:s,mooringLines:r}}function Jv(n=2.2,t=.92,e=.4){const i=n*.5,o=t*.5,s=16,r=5,a=r*2+1,l=(m,x,g)=>{const d=i-m*n;let v;if(m<.45){const S=m/.45;v=.68+.32*Math.sin(S*Math.PI*.5)}else{const S=(m-.45)/.55;v=Math.max(.03,Math.pow(Math.max(0,1-S),.78))}const y=o*v,_=y*.68,w=.045*Math.pow(Math.abs(m-.48)/.52,2),M=e-.042*Math.sin(m*Math.PI);let T,E;if(x<=.35){const S=x/.35;T=_*S,E=w+.02*S*S}else{const S=(x-.35)/.65;T=gt.lerp(_,y,S),E=gt.lerp(w+.02,M,S)}return new A(d,E,g*T)},c=[],u=[],h=[];for(let m=0;m<=s;m++){const x=m/s;for(let g=0;g<a;g++){let d,v;g<r?(d=1,v=1-g/r):g===r?(d=0,v=0):(d=-1,v=(g-r)/r);const y=l(x,v,d);c.push(y.x,y.y,y.z),u.push(x,v)}}for(let m=0;m<s;m++)for(let x=0;x<a-1;x++){const g=m*a+x,d=(m+1)*a+x,v=(m+1)*a+(x+1),y=m*a+(x+1);h.push(g,d,v,g,v,y)}const f=c.length/3;for(let m=0;m<=r;m++){const x=m/r,g=l(0,x,1),d=l(0,x,-1);c.push(g.x,g.y,g.z),u.push(.02,x),c.push(d.x,d.y,d.z),u.push(.02,x)}for(let m=0;m<r;m++){const x=f+m*2,g=f+m*2+1,d=f+(m+1)*2+1,v=f+(m+1)*2;h.push(x,g,d,x,d,v)}const p=new we;return p.setAttribute("position",new qt(c,3)),p.setAttribute("uv",new qt(u,2)),p.setIndex(h),p.computeVertexNormals(),p}function Qv(n){const t=de.slipway,e=t.maxX-t.minX,i=t.topY-t.bottomY,o=-Math.atan2(i,e),s=S=>t.topY-(S-t.minX)/e*i,r=4.15,a=9.75,l=s(r),c=new at;c.name="slipway_sampan_group",c.position.set(r,l,a),c.rotation.z=o;const u=new at;u.rotation.y=.12;const h=2.2,f=.92,p=.4,m=new at;m.rotation.x=Math.PI,m.position.y=p+.005;const x=Jv(h,f,p),g=C(x,n.sampanHull,{outline:"hull",outlineThickness:.013,name:"wooden_sampan_hull"});m.add(g);const d=[new A(-h*.46,.02,0),new A(-h*.22,-.002,0),new A(0,-.01,0),new A(h*.26,0,0),new A(h*.48,.026,0)],v=new He(d),y=C(new Ue(v,14,.026,6,!1),n.sampanWoodKeel,{scale:[1,1.15,.72],outline:"hull",outlineThickness:.008});m.add(y);for(const S of[-.45,.05,.55])m.add(C(new G(.05,.032,f*.64),n.woodDark,{position:[S,p*.55,0]}));m.add(C(new Ee(.025,.007,6,10),n.rubRailDark,{position:[-h*.5,p-.08,0],rotation:[0,Math.PI/2,0]})),u.add(m),c.add(u);const _=new A(-1.38,.024,-.18);c.add(C(new Q(.042,.048,.018,8),n.metalPipe,{position:[_.x,.009,_.z]})),c.add(C(new Ee(.036,.01,6,12),n.rubRailDark,{position:[_.x+.02,.024,_.z],rotation:[Math.PI/2,0,0]}));const w=new A(-h*.5,.085,0).applyAxisAngle(new A(0,1,0),.12),M=new He([_.clone().add(new A(.04,0,0)),new A((_.x+w.x)*.5,.022,(_.z+w.z)*.5+.07),w]),T=new B(new Ue(M,10,.015,6,!1),n.ropeNatural);c.add(T);const E=(S,b,R=!1)=>{const D=new at;D.position.copy(S),D.rotation.y=b;const L=1.68;D.add(C(new Q(.016,.021,L*.72,8),n.oarWood,{position:[-L*.12,0,0],rotation:[0,0,Math.PI/2],outline:"hull",outlineThickness:.006})),D.add(C(new Q(.013,.015,.18,7),n.woodDark,{position:[-L*.5,0,0],rotation:[0,0,Math.PI/2]})),D.add(C(new Q(.023,.023,.12,8),n.woodDark,{position:[-L*.18,0,0],rotation:[0,0,Math.PI/2]}));const z=C(new G(.56,.018,.125),n.oarWood,{position:[L*.34,0,0],rotation:[R?.12:-.06,0,0],outline:"hull",outlineThickness:.006});return D.add(z),D.add(C(new G(.14,.021,.128),n.oarStripe,{position:[L*.44,0,0],rotation:[R?.12:-.06,0,0]})),D};return c.add(E(new A(.02,.022,.68),.08,!1)),c.add(E(new A(.16,.044,.8),-.14,!0)),c}function t2(){const n=new at;n.name="harbor_boats_and_sampan";const t=Wv(),e=[],i=[],o=new A;ki.forEach(a=>{const l=new at;l.name=`${a.id}_${a.name}`,l.position.set(a.x,Z.WATER,a.z),l.rotation.y=a.rotY;const c=jv(a),u=O({color:16777215,map:Lv(a.stripeColor,a.type),gradient:"soft3"}),h=O({color:a.stripeColor,gradient:"soft3"}),f=O({color:16777215,map:Ov(a.stripeColor,a.type),gradient:"soft3"}),p=Vv(a.length,a.beam,a.type),m=C(p,u,{outline:"hull",outlineThickness:.015,name:`${a.id}_hull`});l.add(m),l.add(Xv(a.length,a.beam,a.type,t,h));const{group:x,bowCleatNode:g,sternCleatNode:d}=Yv(a,t,c);l.add(x);const{group:v,causticMat:y,omamoriPivot:_,perchNode:w}=Zv(a,t,h,f);l.add(v);const{group:M,fenders:T}=qv(a,t,c);l.add(M),n.add(l);const{group:E,mooringLines:S}=Kv(a,l,g,d,t);n.add(E);const b={id:a.id,name:a.name,root:l,perchNode:w,roofPerchWorldPos:new A};i.push(b),e.push({spec:a,root:l,causticMat:y,omamoriPivot:_,fenders:T,mooringLines:S,hook:b,quaySideSign:c,cosY:Math.cos(a.rotY),sinY:Math.sin(a.rotY)})});const s=Qv(t);n.add(s),Nr(n,!0,!0);function r(a=0,l=.016,c=null){const u=c&&typeof c.sunIntensity=="number"?.65+.35*gt.clamp(c.sunIntensity,0,1.4):1;for(let h=0;h<e.length;h++){const f=e[h],{spec:p,root:m,causticMat:x,omamoriPivot:g,fenders:d,mooringLines:v,hook:y,cosY:_,sinY:w}=f,M=p.phase,T=ai(p.x,p.z,a),E=gu(p.x,p.z,a),S=Math.sin(a*1.45+M)*.014,R=(Math.sin(a*.68+M)*.5+.5)*.065+Math.cos(a*.43+M*1.6)*.014,D=Math.sin(a*.52+M*1.2)*.032,L=p.quayNormalX||0,z=p.quayNormalZ||0,F=-z,k=L;m.position.set(p.x+L*R+F*D,Z.WATER+T+S,p.z+z*R+k*D);const V=E.dx*w+E.dz*_,H=E.dx*_-E.dz*w,K=-V*.72+Math.sin(a*1.25+M)*.016,tt=H*.88+Math.cos(a*1.55+M*1.3)*.026,ct=Math.sin(a*.58+M*.9)*.014;m.rotation.set(K,p.rotY+ct,tt),m.updateMatrixWorld(!0),y.perchNode.getWorldPosition(y.roofPerchWorldPos);const yt=1-gt.clamp(R/.08,0,1),Bt=gt.clamp(-tt*f.quaySideSign*6.5,0,1),j=gt.clamp(yt*.55+Bt*.45,0,1);for(let lt=0;lt<d.length;lt++){const rt=d[lt],ut=.85+.15*Math.sin(a*2.1+M+rt.phaseOffset),Mt=j*ut;rt.pivot.scale.set(1-Mt*.16,1+Mt*.08,1+Mt*.05),rt.pivot.position.x=rt.baseX-rt.quaySideSign*Mt*.018}for(let lt=0;lt<v.length;lt++){const rt=v[lt];rt.cleatNode.getWorldPosition(o);const Mt=rt.lipPoint.distanceTo(o)-rt.restDist,$t=gt.clamp(rt.baseSag-Mt*1.75,.038,.34);rt.dynRope.update(rt.lipPoint,o,$t)}g.rotation.z=-tt*1.4+Math.sin(a*2.2+M)*.05,g.rotation.x=-K*1.2+Math.cos(a*1.8+M)*.03,x.uniforms.uTime.value=a+M*.65,x.uniforms.uIntensity.value=.36*u}}return r(0,0,null),{group:n,boatHooks:i,update:r}}function qn(n,t,e,{repeat:i=[1,1],srgb:o=!0}={}){const s=document.createElement("canvas");s.width=n,s.height=t;const r=s.getContext("2d");e(r,n,t);const a=new Rr(s);return a.wrapS=ei,a.wrapT=ei,a.repeat.set(i[0],i[1]),o&&(a.colorSpace=en),a.anisotropy=4,a.needsUpdate=!0,a}function e2(){return qn(512,128,(n,t,e)=>{n.fillStyle="#eff4f2",n.fillRect(0,0,t,e),n.strokeStyle="#3b7482",n.lineWidth=8,n.strokeRect(8,8,t-16,e-16),n.strokeStyle="#7ba8b0",n.lineWidth=2,n.strokeRect(18,18,t-36,e-36),n.fillStyle="#254a57",n.font='bold 46px "Hiragino Kaku Gothic ProN", "Yu Gothic", sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText("潮見漁協 荷捌所",t/2,e*.45),n.fillStyle="#5a838f",n.font="bold 17px sans-serif",n.fillText("SHIOMI FISHERIES CO-OP  AUCTION & SORTING",t/2,e*.8),[[26,26],[t-26,26],[26,e-26],[t-26,e-26]].forEach(([o,s])=>{n.fillStyle="rgba(164, 88, 56, 0.42)",n.fillRect(o-5,s,10,26),n.fillStyle="#536770",n.beginPath(),n.arc(o,s,5,0,Math.PI*2),n.fill()}),n.fillStyle="rgba(246, 250, 248, 0.16)",n.fillRect(0,0,t,e)})}function n2(){return qn(256,96,(n,t,e)=>{n.fillStyle="#4e9199",n.fillRect(0,0,t,e),n.strokeStyle="#eef7f6",n.lineWidth=6,n.strokeRect(8,8,t-16,e-16),n.fillStyle="#ffffff",n.font='bold 42px "Hiragino Kaku Gothic ProN", "Yu Gothic", sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText("待 合 室",t/2,e*.44),n.fillStyle="#d7f1f2",n.font="bold 14px sans-serif",n.fillText("FERRY WAITING ROOM",t/2,e*.79)})}function i2(){return qn(256,256,(n,t,e)=>{n.fillStyle="#e7f0ee",n.fillRect(0,0,t,e);const i=4,o=t/i;for(let s=0;s<i;s++)for(let r=0;r<i;r++){n.fillStyle=(s+r)%2===0?"#eef5f3":"#dfe9e7",n.fillRect(r*o,s*o,o,o);for(let a=0;a<10;a++){const l=r*o+(a*23+s*11)%(o-6)+3,c=s*o+(a*37+r*17)%(o-6)+3;n.fillStyle=a%2===0?"rgba(120, 155, 160, 0.22)":"rgba(255, 255, 255, 0.45)",n.fillRect(l,c,2,2)}n.strokeStyle="rgba(130, 165, 168, 0.35)",n.lineWidth=2,n.strokeRect(r*o,s*o,o,o)}},{repeat:[3,3]})}function o2(){return qn(128,128,(n,t,e)=>{const i=t/2,o=e/2;n.fillStyle="#f8fbfa",n.beginPath(),n.arc(i,o,60,0,Math.PI*2),n.fill(),n.strokeStyle="#33505c",n.lineWidth=4,n.stroke();for(let s=0;s<20;s++){const r=s/20*Math.PI*2-Math.PI/2,a=s%4===0,l=a?40:46;n.strokeStyle=a?"#27434f":"#6c8a94",n.lineWidth=a?3:1.5,n.beginPath(),n.moveTo(i+Math.cos(r)*l,o+Math.sin(r)*l),n.lineTo(i+Math.cos(r)*54,o+Math.sin(r)*54),n.stroke()}n.fillStyle="#385866",n.font="bold 14px sans-serif",n.textAlign="center",n.fillText("kg",i,o+28),n.strokeStyle="#e0493e",n.lineWidth=4,n.beginPath(),n.moveTo(i-8,o+6),n.lineTo(i+34,o-22),n.stroke(),n.fillStyle="#2d4550",n.beginPath(),n.arc(i,o,6,0,Math.PI*2),n.fill()})}function s2(){return qn(256,64,(n,t,e)=>{n.fillStyle="#e8f2f5",n.fillRect(0,0,t,e),n.strokeStyle="#92b2bc",n.lineWidth=4,n.strokeRect(2,2,t-4,e-4),n.fillStyle="#1e3a42",n.fillRect(16,12,86,40),n.fillStyle="#6cf0d8",n.font="bold 26px monospace",n.textAlign="center",n.textBaseline="middle",n.fillText("-18°C",59,33),n.fillStyle="#4ad98b",n.beginPath(),n.arc(124,32,7,0,Math.PI*2),n.fill(),n.fillStyle="#4aa8cf",n.fillRect(146,18,92,28),n.fillStyle="#ffffff",n.font='bold 18px "Hiragino Kaku Gothic ProN", sans-serif',n.fillText("保冷中",192,33)})}function r2(){return qn(256,128,(n,t,e)=>{n.fillStyle="#f2ead9",n.fillRect(0,0,t,e),n.fillStyle="#dfd4bc",n.fillRect(12,14,126,e-28),n.strokeStyle="#9c8b6e",n.lineWidth=2;for(let o=20;o<e-18;o+=8)n.beginPath(),n.moveTo(16,o),n.lineTo(134,o),n.stroke();for(let o=22;o<134;o+=14)n.strokeStyle="rgba(128, 110, 82, 0.32)",n.beginPath(),n.moveTo(o,16),n.lineTo(o,e-16),n.stroke();n.fillStyle="#332b24",n.fillRect(148,16,96,50);const i=n.createLinearGradient(152,20,152,62);i.addColorStop(0,"#ffe89c"),i.addColorStop(1,"#f7be5e"),n.fillStyle=i,n.fillRect(152,20,88,42),n.strokeStyle="#5a4326",n.lineWidth=1.5;for(let o=158;o<=234;o+=10)n.beginPath(),n.moveTo(o,38),n.lineTo(o,54),n.stroke();n.fillStyle="#d94538",n.fillRect(194,20,3,42),n.fillStyle="#4e3c28",n.font="bold 11px monospace",n.fillText("FM 82.5",162,33),n.fillStyle="#9db0b5",n.fillRect(148,76,96,6)})}function a2(){return qn(128,160,(n,t,e)=>{n.fillStyle="#eef5f4",n.fillRect(0,0,t,e),n.fillStyle="#4499a8",n.fillRect(10,16,t-20,38),n.fillStyle="#ffffff",n.font='bold 20px "Hiragino Kaku Gothic ProN", sans-serif',n.textAlign="center",n.fillText("あきかん",t/2,42),n.strokeStyle="#4da37c",n.lineWidth=6,n.beginPath(),n.arc(t/2,96,22,0,Math.PI*2),n.stroke(),n.fillStyle="#3a6672",n.font="bold 13px sans-serif",n.fillText("CAN / PET",t/2,140)})}function l2(){return qn(512,256,(n,t,e)=>{const i=n.createLinearGradient(0,0,0,e);i.addColorStop(0,"#d8e1e2"),i.addColorStop(.55,"#c4d1d4"),i.addColorStop(.82,"#8eaa9c"),i.addColorStop(1,"#628d77"),n.fillStyle=i,n.fillRect(0,0,t,e);const o=6,s=3,r=t/o,a=e/s;for(let l=0;l<s;l++)for(let c=0;c<o;c++)n.strokeStyle="rgba(72, 98, 106, 0.36)",n.lineWidth=2,n.strokeRect(c*r,l*a,r,a),n.fillStyle="rgba(65, 90, 98, 0.38)",n.beginPath(),n.arc(c*r+r*.25,l*a+a*.5,3,0,Math.PI*2),n.arc(c*r+r*.75,l*a+a*.5,3,0,Math.PI*2),n.fill();for(let l=0;l<36;l++){const c=(l*43+9)%t,u=40+l%6*28;n.fillStyle="rgba(76, 112, 108, 0.16)",n.fillRect(c,0,3+l%4,u)}for(let l=0;l<48;l++){const c=l*29%t,u=10+l%5*7;n.fillStyle=l%2===0?"rgba(84, 138, 102, 0.34)":"rgba(112, 162, 116, 0.28)",n.beginPath(),n.arc(c,e-6-l%18,u,0,Math.PI*2),n.fill()}},{repeat:[2,1]})}function c2(){return qn(512,256,(n,t,e)=>{const i=n.createLinearGradient(0,0,0,e);i.addColorStop(0,"#6bb37b"),i.addColorStop(.08,"#559469"),i.addColorStop(.11,"#9c7d5e"),i.addColorStop(.32,"#8c725a"),i.addColorStop(.38,"#8d9699"),i.addColorStop(.72,"#78888f"),i.addColorStop(1,"#60737c"),n.fillStyle=i,n.fillRect(0,0,t,e),[[e*.11,"rgba(66, 98, 72, 0.45)",5],[e*.35,"rgba(92, 74, 58, 0.36)",7],[e*.58,"rgba(74, 92, 100, 0.32)",9],[e*.8,"rgba(56, 74, 84, 0.32)",8]].forEach(([s,r,a],l)=>{n.strokeStyle=r,n.lineWidth=a,n.beginPath();for(let c=0;c<=t;c+=12){const u=s+Math.sin(c*.025+l*1.4)*6;c===0?n.moveTo(c,u):n.lineTo(c,u)}n.stroke()});for(let s=0;s<180;s++){const r=(s*61+17)%t,a=e*.16+s*37%Math.floor(e*.8);n.fillStyle=s%3===0?"rgba(218, 224, 220, 0.24)":"rgba(48, 62, 70, 0.22)",n.beginPath(),n.ellipse(r,a,4+s%7,2.5+s%4,.2,0,Math.PI*2),n.fill()}},{repeat:[2,1]})}function u2(){return qn(512,512,(n,t,e)=>{n.fillStyle="#82c78d",n.fillRect(0,0,t,e);for(let i=0;i<85;i++){const o=(i*83+19)%t,s=(i*137+41)%e,r=22+i%6*14,a=n.createRadialGradient(o,s,2,o,s,r);a.addColorStop(0,i%3===0?"rgba(174, 228, 158, 0.42)":"rgba(84, 158, 114, 0.26)"),a.addColorStop(1,"rgba(130, 199, 141, 0)"),n.fillStyle=a,n.fillRect(0,0,t,e)}for(let i=0;i<420;i++){const o=(i*53+i%13*17)%t,s=(i*97+i%17*11)%e;n.strokeStyle=i%2===0?"rgba(182, 232, 165, 0.46)":"rgba(66, 134, 98, 0.34)",n.lineWidth=2,n.beginPath(),n.moveTo(o,s),n.lineTo(o+(i%3-1)*3,s-6-i%5),n.stroke(),i%29===0&&(n.fillStyle=i%58===0?"rgba(255, 248, 200, 0.72)":"rgba(246, 253, 255, 0.7)",n.beginPath(),n.arc(o,s-5,2.2,0,Math.PI*2),n.fill())}},{repeat:[3,3]})}function h2(){return qn(256,256,(n,t,e)=>{n.fillStyle="#c2d3d8",n.fillRect(0,0,t,e);const i=14,o=e/i;for(let s=0;s<i;s++){const r=s*o;n.fillStyle="rgba(255, 255, 255, 0.28)",n.fillRect(0,r,t,o*.34),n.fillStyle="rgba(46, 76, 88, 0.24)",n.fillRect(0,r+o*.62,t,o*.32),n.fillStyle="rgba(38, 62, 74, 0.45)",n.fillRect(0,r+o-1.5,t,1.5)}for(let s=0;s<16;s++){const r=(s*53+11)%t;n.fillStyle="rgba(164, 92, 58, 0.28)",n.fillRect(r,e-38-s%24,6+s%8,24+s%18)}n.fillStyle="rgba(84, 114, 122, 0.18)",n.fillRect(0,0,14,e),n.fillRect(t-14,0,14,e)})}function d2(){return qn(128,160,(n,t,e)=>{n.fillStyle="#e5f5f7",n.fillRect(0,0,t,e),n.fillStyle="#9fdcf0",n.fillRect(10,10,t-20,74),n.fillStyle="#ffe794",n.beginPath(),n.arc(t*.68,36,14,0,Math.PI*2),n.fill(),n.fillStyle="#48a6b0",n.fillRect(10,84,t-20,44),n.fillStyle="#2d5866",n.font='bold 15px "Hiragino Kaku Gothic ProN", sans-serif',n.textAlign="center",n.fillText("青島航路案内",t/2,146)})}function Zl(n=.2){return new Ke({color:14284796,roughness:.08,metalness:.12,transparent:!0,opacity:n,depthWrite:!1,side:me})}function bl(n,t,e,i=null){const o=n/2,s=new Cn;if(s.moveTo(-o,0),s.lineTo(o,0),s.lineTo(0,t),s.closePath(),i){const{minZ:c,maxZ:u,minY:h,maxY:f}=i,p=new vl;p.moveTo(c,h),p.lineTo(u,h),p.lineTo(u,f),p.lineTo(c,f),p.closePath(),s.holes.push(p)}const r=new In(s,{depth:e,bevelEnabled:!1}),a=r.attributes.position,l=r.attributes.uv;for(let c=0;c<a.count;c++){const u=a.getX(c),h=a.getY(c);l.setXY(c,(u+o)/n,h/Math.max(t,.001))}return l.needsUpdate=!0,r.translate(0,0,-e/2),r.rotateY(Math.PI/2),r.computeVertexNormals(),r}function v0({color:n=J.crateWhite,hasFish:t=!1,hasIce:e=!1,rng:i}){const o=new at,s=.66,r=.28,a=.44,l=.028,c=O({color:n,gradient:"soft3"}),u=O({color:n===J.crateWhite?14806254:3110069,gradient:"soft3"}),h=C(new G(s,l,a),c,{position:[0,l/2,0]}),f=C(new G(s,r,l),c,{position:[0,r/2,-a/2+l/2],outline:"edges",edgeOpacity:.35}),p=C(new G(s,r,l),c,{position:[0,r/2,a/2-l/2],outline:"edges",edgeOpacity:.35}),m=C(new G(l,r,a-l*2),c,{position:[-s/2+l/2,r/2,0],outline:"edges",edgeOpacity:.35}),x=C(new G(l,r,a-l*2),c,{position:[s/2-l/2,r/2,0],outline:"edges",edgeOpacity:.35}),g=new B(new G(s+.02,.03,.04),u);g.position.set(0,r-.015,-a/2+.01);const d=g.clone();d.position.z=a/2-.01;const v=new B(new G(.04,.03,a+.02),u);v.position.set(-s/2+.01,r-.015,0);const y=v.clone();if(y.position.x=s/2-.01,o.add(h,f,p,m,x,g,d,v,y),e||t){const _=new Ke({color:14678012,emissive:10348277,emissiveIntensity:.14,roughness:.16,metalness:.1}),w=new B(new G(s-.07,.12,a-.07),_);w.position.set(0,.14,0),o.add(w);const M=new G(.055,.045,.055);for(let T=0;T<8;T++){const E=new B(M,_);E.position.set((i()-.5)*(s-.16),.21+i()*.025,(i()-.5)*(a-.16)),E.rotation.set(i()*1.2,i()*2.4,i()*1.2),E.userData.noShadow=!0,o.add(E)}}if(t){const _=new Ke({color:10406367,emissive:2905710,emissiveIntensity:.12,roughness:.22,metalness:.45}),w=O({color:3894412}),M=5;for(let T=0;T<M;T++){const E=new at,S=new B(new Me(.048,8,6),_);S.scale.set(2.4,.52,.72);const b=new B(new Me(.038,7,5),w);b.scale.set(2,.32,.46),b.position.set(0,.015,0);const R=new B(new li(.036,.07,3),w);R.rotation.z=-Math.PI/2,R.scale.set(1,1,.35),R.position.set(-.12,0,0),E.add(S,b,R);const D=(T-2)*.11;E.position.set(D*.9+(i()-.5)*.05,.235+T%2*.018,(i()-.5)*.18),E.rotation.set((i()-.5)*.25,(i()-.5)*1.1,(i()-.5)*.18),E.userData.noShadow=!0,o.add(E)}}return o}function f2(n,t=3358792){const e=new at,i=O({color:n,gradient:"crisp4"}),o=O({color:t}),s=new B(new Q(.052,.044,.27,10),i);s.position.y=.16;const r=new B(new Ee(.052,.008,6,12),o);r.rotation.x=Math.PI/2,r.position.y=.295;const a=new B(new G(.088,.068,.155),i);a.position.set(0,.048,.048);const l=new B(new Me(.045,8,6),i);l.scale.set(.98,.78,1.12),l.position.set(0,.045,.125);const c=new B(new G(.094,.022,.21),o);return c.position.set(0,.011,.055),e.add(s,r,a,l,c),e}function p2(n){const t=de.warehouse,e=t.maxX-t.minX,i=t.maxZ-t.minZ,o=t.wallH,s=1.35,r=(t.minX+t.maxX)*.5,a=(t.minZ+t.maxZ)*.5,l=.16,c=new at;c.name="fishermens_warehouse",c.position.set(r,Z.PIER,a);const u=O({color:J.warehouseWall,map:Ti(2,1),gradient:"soft3"}),h=O({color:16777215,map:Lo("#c7d6dc",.4,3,1),gradient:"crisp4"}),f=O({color:16777215,map:Lo("#c7d6dc",.4,1,1),gradient:"crisp4"}),p=O({color:15134704,gradient:"soft3"}),m=O({color:13688288,map:Ti(2,2),gradient:"soft3"}),x=O({color:5665148,gradient:"crisp4"}),g=O({color:J.rust,gradient:"soft3"}),d=O({color:J.warehouseRoof,map:Lo("#b8cdd6",.45,4,2),gradient:"crisp4"}),v=Zl(.18),y=C(new G(e-.08,.05,i-.08),m,{position:[0,.025,0],name:"warehouse_floor"});c.add(y);const _=new Ke({color:10804710,emissive:3898250,emissiveIntensity:.08,roughness:.07,metalness:.22,transparent:!0,opacity:.56,depthWrite:!1}),w=new Xn({color:15268863,transparent:!0,opacity:.34,depthWrite:!1});[{x:1.55,z:-.15,rx:.88,rz:.68,rot:.22},{x:.65,z:.22,rx:.66,rz:.52,rot:-.35},{x:1.15,z:-1.05,rx:.62,rz:.46,rot:.48},{x:-.35,z:-.58,rx:.58,rz:.42,rot:-.15}].forEach((Ht,kt)=>{const zt=new B(new zn(1,20),_);zt.rotation.x=-Math.PI/2,zt.rotation.z=Ht.rot,zt.scale.set(Ht.rx,Ht.rz,1),zt.position.set(Ht.x,.056+kt*.001,Ht.z),zt.userData.noShadow=!0,c.add(zt);const he=new B(new Ko(.76,.94,20),w);he.rotation.x=-Math.PI/2,he.rotation.z=Ht.rot,he.scale.set(Ht.rx*.92,Ht.rz*.92,1),he.position.set(Ht.x+.04,.059+kt*.001,Ht.z-.03),he.userData.noShadow=!0,c.add(he)});const T=C(new G(e,1.1,l),u,{position:[0,.55,-i/2+l/2],outline:"edges"}),E=C(new G(e,o-1.1,l),h,{position:[0,1.1+(o-1.1)/2,-i/2+l/2],outline:"edges"}),S=new B(new G(e+.04,.06,l+.04),x);S.position.set(0,1.1,-i/2+l/2);const b=new B(new ce(e-l*2,o-.06),p);b.position.set(0,o/2,-i/2+l+.004),c.add(T,E,S,b);const R=C(new G(l,1.1,i),u,{position:[-e/2+l/2,.55,0],outline:"edges"}),D=C(new G(l,o-1.1,i),h,{position:[-e/2+l/2,1.1+(o-1.1)/2,0],outline:"edges"}),L=new B(new G(l+.04,.06,i+.04),x);L.position.set(-e/2+l/2,1.1,0);const z=new B(new ce(i-l*2,o-.06),p);z.rotation.y=Math.PI/2,z.position.set(-e/2+l+.004,o/2,0);const k=C(bl(i,s,l,{minZ:-.9,maxZ:.9,minY:.22,maxY:.74}),h,{position:[-e/2+l/2,o,0],outline:"edges"}),V=new B(new ce(1.78,.5),v);V.rotation.y=Math.PI/2,V.position.set(-e/2+l/2,o+.48,0),V.userData.noShadow=!0;const H=new B(new G(.06,.52,.04),x);H.position.set(-e/2+l/2,o+.48,0),c.add(R,D,L,z,k,V,H);const K=i/2-l/2,tt=C(new G(e,1.1,l),u,{position:[0,.55,K],outline:"edges"}),ct=C(new G(e,1.3,l),h,{position:[0,1.1+.65,K],outline:"edges"}),yt=new B(new G(e+.04,.06,l+.04),x);yt.position.set(0,1.1,K);const Bt=new B(new ce(e-l*2,2.38),p);Bt.rotation.y=Math.PI,Bt.position.set(0,1.2,K-l/2-.004);const j=.55,lt=C(new G(j,.9,l),f,{position:[-e/2+j/2,2.85,K],outline:"edges"}),rt=C(new G(j,.9,l),f,{position:[e/2-j/2,2.85,K],outline:"edges"}),ut=C(new G(e,.3,l),h,{position:[0,3.45,K],outline:"edges"}),Mt=e-j*2,$t=new B(new G(Mt+.08,.06,l+.06),x);$t.position.set(0,2.41,K);const Nt=new B(new G(Mt+.08,.05,l+.04),x);Nt.position.set(0,3.29,K);const Gt=new B(new ce(Mt,.86),v);Gt.position.set(0,2.85,K),Gt.userData.noShadow=!0,c.add(tt,ct,yt,Bt,lt,rt,ut,$t,Nt,Gt),[-1.075,0,1.075].forEach(Ht=>{const kt=new B(new G(.045,.88,.07),x);kt.position.set(Ht,2.85,K),c.add(kt)});const ht=e/2-l/2,ft=1;[-1,1].forEach(Ht=>{const kt=Ht*(i/2-ft/2),zt=C(new G(l,1.1,ft),u,{position:[ht,.55,kt],outline:"edges"}),he=C(new G(l,o-1.1,ft),f,{position:[ht,1.1+(o-1.1)/2,kt],outline:"edges"}),re=new B(new G(l+.04,.06,ft+.02),x);re.position.set(ht,1.1,kt),c.add(zt,he,re)});const N=C(new G(l,.45,2.8),f,{position:[ht,3.375,0],outline:"edges"});c.add(N);const vt=C(bl(i,s,l,{minZ:-.64,maxZ:.64,minY:.54,maxY:.92}),h,{position:[ht,o,0],outline:"edges"}),Dt=new B(new ce(1.26,.36),v);Dt.rotation.y=Math.PI/2,Dt.position.set(ht,o+.73,0),Dt.userData.noShadow=!0;const wt=new B(new G(.06,.38,.04),x);wt.position.set(ht,o+.73,0),c.add(vt,Dt,wt);const Kt=O({color:4940912});[-1.4,1.4].forEach(Ht=>{const kt=new B(new G(.09,3.16,.065),Kt);kt.position.set(ht+.05,1.58,Ht),c.add(kt)});const It=O({color:11189956,map:Lo("#a9bdc4",.55,2,1),gradient:"crisp4"}),U=C(new G(.32,.36,3.04),It,{position:[ht+.14,3.26,0],outline:"edges"});c.add(U);const P=O({color:16777215,map:h2(),gradient:"crisp4"}),W=C(new G(.05,.77,2.74),P,{position:[ht+.04,2.35+.77/2,0],outline:"edges",edgeOpacity:.5}),$=C(new G(.09,.065,2.78),x,{position:[ht+.05,2.35,0],outline:"edges"});[-.7,.7].forEach(Ht=>{const kt=new B(new G(.06,.035,.16),g);kt.position.set(ht+.1,2.41,Ht),c.add(kt)}),c.add(W,$);const it=e2(),et=O({color:16777215,map:it,gradient:"soft3"}),At=O({color:6454407}),mt=C(new G(.05,.48,2.44),[et,At,At,At,At,At],{position:[ht+.12,3.74,0],outline:"edges",name:"warehouse_sign_board"});c.add(mt);const bt=new B(new Q(.018,.018,.36,8),x);bt.rotation.z=Math.PI/2.6,bt.position.set(ht+.24,4.08,0);const Jt=new B(new li(.14,.09,12,1,!0),x);Jt.position.set(ht+.38,4.04,0);const St=new B(new Me(.04,8,6),new Ke({color:16775388,emissive:16772789,emissiveIntensity:.7}));St.position.set(ht+.38,4.01,0),c.add(bt,Jt,St);const Lt=.3,Xt=.3,jt=e+Lt*2,Ot=i/2+Xt,te=Math.atan2(s,i/2),ne=Ot*(s/(i/2)),fe=Math.hypot(Ot,ne),X=.08;[-1,1].forEach(Ht=>{const kt=C(new G(jt,X,fe),d,{position:[0,o+s-ne*.5+.02,Ht*(Ot*.5)],rotation:[Ht*te,0,0],outline:"edges",edgeOpacity:.5});c.add(kt);const zt=o+s-ne-.02,he=Ht*(Ot+.04),re=O({color:5665148,gradient:"crisp4",side:me}),ln=C(new Q(.055,.055,jt+.04,10,1,!0,Math.PI,Math.PI),re,{position:[0,zt,he],rotation:[0,0,Math.PI/2]});c.add(ln);const ni=e/2-.04,dn=Ht*(i/2+.07),di=new B(new Q(.032,.032,.32,8),x);di.rotation.x=Ht*.85,di.position.set(ni,zt-.1,Ht*(i/2+.19));const ke=new B(new Q(.032,.032,zt-.25,8),x);ke.position.set(ni,(zt-.25)/2+.08,dn);const fn=new B(new Q(.034,.034,.16,8),g);fn.rotation.z=-.65,fn.position.set(ni+.05,.09,dn),c.add(di,ke,fn)});const Rt=C(new G(jt+.06,.1,.22),x,{position:[0,o+s+.06,0],outline:"edges"});c.add(Rt);const st=O({color:J.woodDark,gradient:"soft3"});[-1.65,0,1.65].forEach(Ht=>{const kt=new B(new G(.09,.1,i-l*2),st);kt.position.set(Ht,o-.05,0);const zt=new B(new G(.08,s-.14,.08),st);zt.position.set(Ht,o+(s-.14)/2,0),c.add(kt,zt),[-1,1].forEach(he=>{const re=new B(new G(.07,.07,1.25),st);re.position.set(Ht,o+.34,he*.56),re.rotation.x=-he*.52,c.add(re)})}),[-.85,.95].forEach(Ht=>{const kt=new B(new Q(.01,.01,.48,6),x);kt.position.set(Ht,o-.29,0);const zt=new B(new li(.22,.12,12),x);zt.position.set(Ht,o-.54,0);const he=new B(new Me(.055,8,6),new Ke({color:16775390,emissive:16771496,emissiveIntensity:.85}));he.position.set(Ht,o-.61,0),he.userData.noShadow=!0,c.add(kt,zt,he)});const pt=_u(.35),Ut=e-.45,dt=Math.hypot(i/2-.22,s-.14);[-1,1].forEach(Ht=>{const kt=new B(new ce(Ut,dt),pt);kt.rotation.order="XYZ",kt.rotation.x=Math.PI/2+Ht*te,kt.position.set(0,o+s*.5-.08,Ht*(i*.24)),kt.userData.noShadow=!0,kt.renderOrder=3,c.add(kt)});const Et=nv(),ie=O({color:16777215,map:Et,emissive:16777215,emissiveMap:Et,emissiveIntensity:.18,gradient:"soft3"}),se=O({color:J.woodWarm}),ee=new at;ee.position.set(-.92,1.56,-i/2+l+.05),ee.rotation.y=-Math.PI/2;const ge=C(new G(.06,1.32,2.2),se,{outline:"edges"}),Wt=new B(new ce(2.12,1.24),ie);Wt.rotation.y=Math.PI/2,Wt.position.x=.034;const ue=new B(new G(.11,.04,2),se);ue.position.set(.06,-.66,0);const Re=new B(new G(.06,.04,.15),x);Re.position.set(.07,-.62,.42);const Be=O({color:16448501});[-.3,-.18,.05].forEach(Ht=>{const kt=new B(new Q(.008,.008,.08,6),Be);kt.rotation.x=Math.PI/2,kt.position.set(.075,-.63,Ht),ee.add(kt)}),ee.add(ge,Wt,ue,Re),c.add(ee);const Ve=new at;Ve.position.set(1.15,1.72,-i/2+l+.035);const qe=O({color:16777215,map:Fi("#c99d68",2,1)}),un=C(new G(1.52,.32,.045),qe,{outline:"edges"});Ve.add(un),[{x:-.52,color:J.raincoatYellow,sole:2898242},{x:0,color:2838123,sole:14213340},{x:.52,color:15448116,sole:3490636}].forEach(Ht=>{[-.1,.1].forEach((kt,zt)=>{const he=new B(new Q(.016,.016,.13,6),st);he.rotation.x=Math.PI/2,he.position.set(Ht.x+kt,.02,.08),Ve.add(he);const re=f2(Ht.color,Ht.sole);re.position.set(Ht.x+kt,.22,.12),re.rotation.z=Math.PI+(zt===0?.09:-.09),re.rotation.y=zt===0?-.18:.18,Ve.add(re)})}),c.add(Ve);const je=new at;je.position.set(-e/2+.56,.05,-.32),je.rotation.y=-Math.PI/2;const an=O({color:15857656,gradient:"soft3"}),hn=O({color:15200756,gradient:"crisp4"}),Zt=new Ke({color:14411498,roughness:.22,metalness:.65}),pe=new Ke({color:14284799,emissive:10939642,emissiveIntensity:.22,roughness:.15,transparent:!0,opacity:.85}),Se=C(new G(1.82,.86,.8),an,{position:[0,.43,0],outline:"edges"});[-.45,.45].forEach(Ht=>{const kt=C(new G(.89,.07,.82),hn,{position:[Ht,.895,0],outline:"edges"}),zt=new B(new G(.28,.035,.05),Zt);zt.position.set(Ht,.94,-.34),je.add(kt,zt)});const Te=new B(new G(1.84,.025,.825),pe);Te.position.set(0,.86,0);const Ne=s2(),$e=new B(new ce(.46,.12),new Ke({map:Ne,emissive:16777215,emissiveMap:Ne,emissiveIntensity:.25}));$e.rotation.y=Math.PI,$e.position.set(.46,.68,-.405);const ze=new B(new G(.42,.26,.02),x);ze.position.set(-.56,.28,-.4),je.add(Se,Te,$e,ze),c.add(je);const I=new at;I.position.set(.18,.05,-.32),I.rotation.y=Math.PI*.36;const Y=O({color:6064532,gradient:"crisp4"}),nt=O({color:13359324,gradient:"crisp4"}),ot=C(new G(.62,.1,.56),Y,{position:[0,.07,0],outline:"edges"}),q=C(new G(.56,.04,.5),nt,{position:[0,.14,.02],outline:"edges"}),Tt=C(new Q(.042,.055,1.12,10),Y,{position:[0,.66,-.25],outline:"hull",outlineThickness:.01}),Pt=C(new Q(.24,.24,.1,18),Y,{position:[0,1.32,-.22],rotation:[Math.PI/2,0,0],outline:"hull",outlineThickness:.012}),Ct=o2(),Yt=new B(new zn(.21,18),O({color:16777215,map:Ct,emissive:16777215,emissiveMap:Ct,emissiveIntensity:.14}));Yt.position.set(0,1.32,-.165);const le=v0({color:J.crateBlue,hasFish:!0,hasIce:!0,rng:n});le.scale.setScalar(.76),le.position.set(0,.16,.04),I.add(ot,q,Tt,Pt,Yt,le),c.add(I);const ae=(Ht,kt,zt)=>{let he=.05;zt.forEach(re=>{const ln=v0({color:re.color,hasFish:!!re.hasFish,hasIce:!!re.hasIce,rng:n});ln.position.set(Ht+(re.dx||0),he,kt+(re.dz||0)),ln.rotation.y=re.rot||0,c.add(ln),he+=.28})};ae(1.26,.68,[{color:J.crateWhite,rot:.08},{color:J.crateWhite,rot:.03,dx:.02},{color:J.crateWhite,rot:.12,hasFish:!0,hasIce:!0}]),ae(.54,.78,[{color:J.crateBlue,rot:-.06},{color:J.crateBlue,rot:-.02},{color:J.crateWhite,rot:.05,hasFish:!0,hasIce:!0}]),ae(1.36,-1.24,[{color:J.crateBlue,rot:-.14},{color:J.crateWhite,rot:-.08,hasFish:!0,hasIce:!0}]),ae(.66,-1.36,[{color:J.crateWhite,rot:.05},{color:J.crateWhite,rot:.11},{color:J.crateBlue,rot:.02,hasIce:!0}]),ae(-1.42,-1.38,[{color:J.crateBlue,rot:.04},{color:J.crateBlue,rot:-.02},{color:J.crateWhite,rot:.09},{color:J.crateWhite,rot:.02}]);const oe=new Ke({color:14678271,emissive:10349304,emissiveIntensity:.2,roughness:.07,metalness:.15,transparent:!0,opacity:.78}),be=[[1.68,-.05],[1.42,.25],[.92,.35],[1.56,-.78],[.85,-.82],[2.05,-.32],[1.92,.45]],Pe=new G(1,1,1);for(let Ht=0;Ht<42;Ht++){const kt=be[Ht%be.length],zt=.042+n()*.036,he=new B(Pe,oe);he.scale.set(zt,zt*(.72+n()*.35),zt*(.85+n()*.3)),he.position.set(kt[0]+(n()-.5)*.65,.05+zt*.38,kt[1]+(n()-.5)*.65),he.rotation.set(n()*.5,n()*Math.PI,n()*.5),he.userData.noShadow=!0,c.add(he)}const We=new Gl(16774102,.55,6.5,1.5);return We.position.set(.35,2.55,0),We.castShadow=!1,c.add(We),{group:c,causticsMat:pt,interiorLight:We}}function _0(n=1.9){const t=new at,e=O({color:16777215,map:Fi("#cca16e",2,1),gradient:"soft3"}),i=O({color:J.bollardIron});for(let o=0;o<3;o++){const s=C(new G(n,.04,.135),e,{position:[0,.42,-.15+o*.155],outline:"edges",edgeOpacity:.35});t.add(s)}for(let o=0;o<2;o++){const s=C(new G(n,.125,.036),e,{position:[0,.62+o*.16,-.24-o*.025],rotation:[-.14,0,0],outline:"edges",edgeOpacity:.35});t.add(s)}return[-n*.42,0,n*.42].forEach(o=>{const s=new B(new G(.04,.41,.04),i);s.position.set(o,.205,.16);const r=new B(new G(.04,.84,.04),i);r.position.set(o,.42,-.22);const a=new B(new G(.035,.035,.42),i);a.position.set(o,.38,-.03),t.add(s,r,a)}),t}function m2(n){const t=new at,e=O({color:13204312,gradient:"soft3"}),i=O({color:6047544}),o=new B(new Q(.24,.21,.04,14),e);o.position.y=.02;const s=C(new Q(.23,.17,.36,14),e,{position:[0,.22,0],outline:"hull",outlineThickness:.011}),r=new B(new Ee(.23,.022,6,16),e);r.rotation.x=Math.PI/2,r.position.y=.395;const a=new B(new Q(.21,.21,.03,12),i);a.position.y=.375;const l=new B(new Q(.024,.028,.56,8),O({color:7562056}));l.position.y=.64,t.add(o,s,r,a,l);const c=new Cn;c.moveTo(0,0),c.bezierCurveTo(.055,.025,.068,.095,0,.145),c.bezierCurveTo(-.068,.095,-.055,.025,0,0);const u=new kl(c,6),h=new Ke({color:7654524,roughness:.28,metalness:.05,side:me}),f=new Ke({color:5023844,roughness:.32,metalness:.05,side:me}),p=O({color:4624214}),m=new at;return m.position.y=.38,t.add(m),[.2,1.15,2.2,3.3,4.45,5.4].forEach((g,d)=>{const v=d%3===0,y=[];if(v)y.push(new A(Math.cos(g)*.04,.02,Math.sin(g)*.04),new A(Math.cos(g+.5)*.11,.24,Math.sin(g+.5)*.11),new A(Math.cos(g+1.1)*.12,.48,Math.sin(g+1.1)*.12),new A(Math.cos(g+1.5)*.18,.56,Math.sin(g+1.5)*.18));else{const T=.24+d%2*.09;y.push(new A(Math.cos(g)*.06,.02,Math.sin(g)*.06),new A(Math.cos(g)*.21,.14,Math.sin(g)*.21),new A(Math.cos(g+.15)*.31,-.04,Math.sin(g+.15)*.31),new A(Math.cos(g+.28)*.33,-T,Math.sin(g+.28)*.33))}const _=new He(y),w=new B(new Ue(_,10,.008,5,!1),p);m.add(w);const M=5;for(let T=1;T<=M;T++){const E=T/M,S=_.getPoint(E),b=new B(u,(d+T)%2===0?h:f);b.position.copy(S);const R=.85+n()*.42;b.scale.setScalar(R),b.rotation.set(.55+(n()-.5)*.5,g+(T%2===0?.55:-.55),(n()-.5)*.5),b.userData.noShadow=!0,m.add(b)}}),{group:t,foliagePivot:m}}function g2(n){const t=de.waitingRoom,e=t.maxX-t.minX,i=t.maxZ-t.minZ,o=t.wallH,s=(t.minX+t.maxX)*.5,r=(t.minZ+t.maxZ)*.5,a=.14,l=new at;l.name="ferry_waiting_room",l.position.set(s,Z.PIER,r);const c=O({color:J.waitingWall,gradient:"soft3"}),u=O({color:J.waitingTrim,gradient:"crisp4"}),h=O({color:J.waitingRoof,map:Lo("#a6c5cc",.25,3,2),gradient:"crisp4"}),f=O({color:16777215,map:i2(),gradient:"soft3"}),p=Zl(.2),m=new Xn({color:16777215,transparent:!0,opacity:.14,depthWrite:!1,side:me}),x=C(new G(e-.08,.05,i-.08),f,{position:[0,.025,0]});l.add(x);const g=new B(new G(.46,.018,.72),O({color:4947592}));g.position.set(e/2-.16,.056,1.02),l.add(g);const d=C(new G(e,o,a),c,{position:[0,o/2,-i/2+a/2],outline:"edges"}),v=C(new G(a,o,i),c,{position:[-e/2+a/2,o/2,0],outline:"edges"}),y=new B(new G(e+.03,.26,a+.03),u);y.position.set(0,.13,-i/2+a/2);const _=new B(new G(a+.03,.26,i+.03),u);_.position.set(-e/2+a/2,.13,0);const w=new B(new G(e-a*2,.05,.03),u);w.position.set(0,.9,-i/2+a+.015);const M=new B(new G(.03,.05,i-a*2),u);M.position.set(-e/2+a+.015,.9,0),l.add(d,v,y,_,w,M);const T=i/2-.05,E=C(new G(e,.2,.1),u,{position:[0,.1,T],outline:"edges"}),S=C(new G(e,.22,.12),u,{position:[0,o-.11,T],outline:"edges"}),b=new B(new G(e-.16,.05,.07),u);b.position.set(0,2.18,T),[-e/2+.06,-1.16,0,1.16,e/2-.06].forEach(Pt=>{const Ct=C(new G(.08,o,.09),u,{position:[Pt,o/2,T],outline:"edges",edgeOpacity:.35});l.add(Ct)});const R=new B(new ce(e-.16,o-.42),p);R.position.set(0,.2+(o-.42)/2,T),R.userData.noShadow=!0,R.renderOrder=4;const D=new B(new ce(.28,2.1),m);D.position.set(.58,1.45,T+.015),D.rotation.z=-.32,D.userData.noShadow=!0,D.renderOrder=5,l.add(E,S,b,R,D);const L=e/2-.05,z=C(new G(.12,.22,i),u,{position:[L,o-.11,0],outline:"edges"}),F=new B(new G(.07,.05,i-.16),u);F.position.set(L,2.18,0);const k=C(new G(.1,.2,1.21),u,{position:[L,.1,-1.155]}),V=new B(new ce(1.18,o-.42),p);V.rotation.y=Math.PI/2,V.position.set(L,.2+(o-.42)/2,-1.155),V.userData.noShadow=!0,V.renderOrder=4,[-i/2+.06,-.55,1.45].forEach(Pt=>{const Ct=C(new G(.09,o,.08),u,{position:[L,o/2,Pt],outline:"edges",edgeOpacity:.35});l.add(Ct)});const H=new B(new G(.1,.2,.35),u);H.position.set(L,.1,1.625);const K=new B(new ce(.32,o-.42),p);K.rotation.y=Math.PI/2,K.position.set(L,.2+(o-.42)/2,1.625),K.userData.noShadow=!0,K.renderOrder=4;const tt=new B(new ce(1.98,.44),p);tt.rotation.y=Math.PI/2,tt.position.set(L,2.42,.45),tt.userData.noShadow=!0,tt.renderOrder=4;const ct=new B(new G(.09,.025,2),u);ct.position.set(L,.055,.45);const yt=new B(new ce(.95,2.08),p);yt.rotation.y=Math.PI/2,yt.position.set(L-.02,1.11,-.06),yt.userData.noShadow=!0,yt.renderOrder=4;const Bt=new at;Bt.position.set(L+.03,.06,.26);const j=.84,lt=2.08,rt=new B(new G(.04,.06,j),u);rt.position.y=lt-.03;const ut=new B(new G(.04,.09,j),u);ut.position.y=.045;const Mt=new B(new G(.04,lt,.05),u);Mt.position.set(0,lt/2,-j/2+.025);const $t=new B(new G(.04,lt,.05),u);$t.position.set(0,lt/2,j/2-.025);const Nt=new B(new ce(j-.08,lt-.14),p);Nt.rotation.y=Math.PI/2,Nt.position.y=lt/2,Nt.userData.noShadow=!0,Nt.renderOrder=5;const Gt=new B(new Q(.012,.012,.34,8),O({color:15134704}));Gt.position.set(.04,1.05,j/2-.08);const ht=new B(new ce(j-.08,.055),new Xn({color:5678256,transparent:!0,opacity:.65,side:me}));ht.rotation.y=Math.PI/2,ht.position.set(.008,1.06,0),ht.userData.noShadow=!0,Bt.add(rt,ut,Mt,$t,Nt,Gt,ht),l.add(z,F,k,V,H,K,tt,ct,yt,Bt);const ft=e+.58,N=i+.7,Ft=.07,vt=.13,Dt=.052,wt=new at;wt.position.set(Ft,o+.08,vt),wt.rotation.z=Dt;const Kt=C(new G(ft,.12,N),h,{outline:"edges",edgeOpacity:.5}),It=C(new G(ft+.05,.15,.05),u,{position:[0,-.02,-N/2]}),U=C(new G(ft+.05,.15,.05),u,{position:[0,-.02,N/2]}),P=C(new G(.05,.15,N+.05),u,{position:[-ft/2,-.02,0]}),W=C(new G(.05,.15,N+.05),u,{position:[ft/2,-.02,0]}),$=new B(new ce(ft-.1,N-.1),O({color:16055033}));$.rotation.x=Math.PI/2,$.position.y=-.065;const it=new Ke({color:16777215,emissive:16775398,emissiveIntensity:.65});[-.95,.85].forEach(Pt=>{const Ct=new B(new G(.9,.04,.09),it);Ct.position.set(Pt,-.09,-.1),Ct.userData.noShadow=!0,wt.add(Ct)}),wt.add(Kt,It,U,P,W,$),l.add(wt);const et=n2(),At=O({color:16777215,map:et,gradient:"soft3"}),mt=O({color:J.waitingTrim}),bt=new at;bt.position.set(1.18,o+.42,i/2+.14);const Jt=C(new G(1.18,.38,.055),[mt,mt,mt,mt,At,mt],{outline:"edges",name:"waiting_room_sign"});[-.42,.42].forEach(Pt=>{const Ct=new B(new Q(.018,.018,.28,6),mt);Ct.position.set(Pt,-.26,0),bt.add(Ct)}),bt.add(Jt),l.add(bt);const St=_0(1.92);St.position.set(.05,.05,-1.18);const Lt=_0(1.62);Lt.rotation.y=Math.PI/2,Lt.position.set(-1.66,.05,.28),l.add(St,Lt);const Xt=iv(),jt=O({color:J.waitingTrim}),Ot=O({color:16777215,map:Xt,emissive:16777215,emissiveMap:Xt,emissiveIntensity:.14}),te=new at;te.position.set(.05,1.66,-i/2+a+.03);const ne=C(new G(1.06,1.38,.045),jt,{outline:"edges"}),fe=new B(new ce(.98,1.3),Ot);fe.position.z=.026,te.add(ne,fe),l.add(te);const X=d2(),Rt=new B(new ce(.46,.58),O({color:16777215,map:X}));Rt.position.set(1.02,1.72,-i/2+a+.02),l.add(Rt);const st=new at;st.position.set(-1.75,.05,-1.15);const pt=O({color:16777215,map:Fi("#cfa674",1,1)}),Ut=C(new G(.56,.045,.54),pt,{position:[0,.72,0],outline:"edges"}),dt=new B(new G(.5,.03,.48),pt);dt.position.set(0,.28,0),[[-.23,-.22],[.23,-.22],[-.23,.22],[.23,.22]].forEach(([Pt,Ct])=>{const Yt=new B(new G(.045,.71,.045),pt);Yt.position.set(Pt,.355,Ct),st.add(Yt)});const Et=O({color:16250347,gradient:"crisp4"}),ie=O({color:6066073}),se=C(new Q(.105,.115,.26,14),Et,{position:[-.07,.87,-.02],outline:"hull",outlineThickness:.008}),ee=new B(new Q(.102,.106,.05,14),ie);ee.position.set(-.07,1.02,-.02);const ge=new B(new G(.055,.05,.07),ie);ge.position.set(.03,.99,-.02);const Wt=new B(new Ee(.08,.014,6,10,Math.PI),ie);Wt.rotation.z=Math.PI/2,Wt.position.set(-.18,.88,-.02);const ue=new B(new Me(.012,6,6),new Ke({color:16739154,emissive:16734780,emissiveIntensity:.9}));ue.position.set(-.02,.94,.088);const Re=new B(new G(.2,.015,.24),ie);Re.position.set(.14,.75,.05);const Be=O({color:16447728});for(let Pt=0;Pt<4;Pt++){const Ct=new B(new Q(.036,.025,.075,10),Be);Ct.position.set(.14,.79+Pt*.022,.01),st.add(Ct)}const Ve=new B(new Q(.036,.025,.075,10),Be);Ve.position.set(.15,.79,.11),st.add(Ut,dt,se,ee,ge,Wt,ue,Re,Ve),l.add(st);const qe=new at;qe.position.set(-1.64,.05,1.44),qe.rotation.y=.34;const un=C(new G(.56,.04,.42),pt,{position:[0,.58,0],outline:"edges"});[[-.22,-.15],[.22,-.15],[-.22,.15],[.22,.15]].forEach(([Pt,Ct])=>{const Yt=new B(new Q(.018,.014,.57,8),pt);Yt.position.set(Pt,.285,Ct),qe.add(Yt)});const _n=O({color:J.woodWarm,gradient:"soft3"}),je=r2(),an=new Ke({map:je,emissive:16769694,emissiveMap:je,emissiveIntensity:.32,roughness:.35}),hn=C(new G(.39,.22,.17),_n,{position:[0,.71,0],outline:"edges"}),Zt=new B(new ce(.35,.18),an);Zt.position.set(0,.71,.088);const pe=O({color:16051420});[.08,.145].forEach(Pt=>{const Ct=new B(new Q(.019,.02,.024,10),pe);Ct.rotation.x=Math.PI/2,Ct.position.set(Pt,.655,.095),qe.add(Ct)});const Se=new Ke({color:15134962,roughness:.18,metalness:.85}),Te=new B(new Q(.004,.007,.44,6),Se);Te.position.set(-.18,1,-.03),Te.rotation.z=.26;const Ne=new B(new Me(.012,6,6),Se);Ne.position.set(-.235,1.21,-.03),qe.add(un,hn,Zt,Te,Ne),l.add(qe);const{group:$e,foliagePivot:ze}=m2(n);$e.position.set(1.7,.05,-1.25),l.add($e);const I=new at;I.position.set(-e/2+a+.035,2.02,.18),I.rotation.x=.16;const Y=C(new Q(.3,.3,.06,20),O({color:J.waitingTrim}),{rotation:[0,0,Math.PI/2],outline:"hull",outlineThickness:.01}),nt=rv(),ot=new B(new zn(.265,20),O({color:16777215,map:nt,emissive:16777215,emissiveMap:nt,emissiveIntensity:.16}));ot.rotation.y=Math.PI/2,ot.position.x=.034;const q=new B(new zn(.305,18),new Xn({color:2772828,transparent:!0,opacity:.22,depthWrite:!1}));q.rotation.y=Math.PI/2,q.position.set(-.031,-.025,.02),q.userData.noShadow=!0,I.add(q,Y,ot),l.add(I);const Tt=new Gl(16775142,.45,5.5,1.5);return Tt.position.set(0,2.32,.18),Tt.castShadow=!1,l.add(Tt),{group:l,pothosFoliage:ze,interiorLight:Tt}}function v2(){const n=de.vendingMachine,t=new at;t.name="coastal_vending_machine",t.position.set(n.x,Z.PIER,n.z),t.rotation.y=n.rotY;const e=.95,i=1.85,o=.65,s=O({color:J.vendingBody,gradient:"soft3"}),r=O({color:J.vendingAccent,gradient:"crisp4"}),a=O({color:J.rust,gradient:"soft3"}),l=O({color:J.rustDark,gradient:"soft3"}),c=O({color:2767941});[[-.38,-.24],[.38,-.24],[-.38,.24],[.38,.24]].forEach(([K,tt])=>{const ct=new B(new Q(.04,.045,.07,8),l);ct.position.set(K,.035,tt),t.add(ct)});const u=C(new G(e,i-.06,o),s,{position:[0,.06+(i-.06)/2,0],outline:"edges",edgeOpacity:.48}),h=new B(new G(e+.01,.64,.025),r);h.position.set(0,.42,o/2);const f=new B(new G(e+.02,.08,o+.02),r);f.position.set(0,i-.03,0);const p=new B(new G(e+.016,.11,o+.016),a);p.position.set(0,.115,0),t.add(u,h,f,p);const m=sv(),x=new Ke({map:m,emissive:16774880,emissiveMap:m,emissiveIntensity:.75,roughness:.24,metalness:.05}),g=C(new G(.84,.88,.04),r,{position:[0,1.32,o/2+.005],outline:"edges"}),d=new B(new ce(.78,.82),x);d.position.set(0,1.32,o/2+.028);const v=new B(new ce(.8,.84),Zl(.16));v.position.set(0,1.32,o/2+.036),v.userData.noShadow=!0,t.add(g,d,v);const y=new B(new G(.22,.24,.03),c);y.position.set(.28,.72,o/2+.014);const _=new B(new ce(.1,.04),new Ke({color:16741975,emissive:16734780,emissiveIntensity:.95}));_.position.set(.28,.78,o/2+.032);const w=new B(new G(.66,.26,.04),c);w.position.set(0,.34,o/2+.012);const M=new B(new G(.6,.16,.02),O({color:13227996}));M.position.set(0,.36,o/2+.028),t.add(y,_,w,M);const T=new Gl(16774358,.35,2.5,1.6);T.position.set(0,1.24,o/2+.3),T.castShadow=!1,t.add(T);const E=O({color:16777215,map:Lo("#a6755d",.92,2,1),gradient:"crisp4"}),S=new at;S.position.set(0,i+.13,.16);const b=C(new G(1.18,.045,.88),E,{rotation:[.22,0,0],outline:"edges",edgeOpacity:.55}),R=new B(new G(1.2,.055,.04),l);R.position.set(0,-.095,.42),S.add(b,R),[-.46,.46].forEach(K=>{const tt=new B(new G(.035,.42,.035),l);tt.position.set(K,-.08,-.44);const ct=new B(new G(.03,.03,.72),l);ct.position.set(K,-.03,-.09),ct.rotation.x=.22;const yt=new B(new G(.026,.026,.36),l);yt.position.set(K,-.16,-.26),yt.rotation.x=-.68,S.add(tt,ct,yt)}),t.add(S);const D=new at;D.position.set(-4.72-n.x,0,4.08-n.z);const L=O({color:15397617}),z=O({color:4954792}),F=C(new G(.36,.62,.34),L,{position:[0,.31,0],outline:"edges"}),k=C(new G(.38,.18,.36),z,{position:[0,.71,0],outline:"edges"}),V=new B(new G(.368,.07,.348),a);V.position.y=.035,[-.085,.085].forEach(K=>{const tt=new B(new zn(.048,12),c);tt.position.set(K,.72,.184),D.add(tt)});const H=new B(new ce(.28,.36),O({color:16777215,map:a2()}));return H.position.set(0,.34,.174),D.add(F,k,V,H),t.add(D),{group:t,displayMat:x,vendLight:T}}const xu=[{id:"house1",x:-9.7,z:-9.9,terraceY:5.3,padRX:1.12,padRZ:.94,blend:.8,rotY:.14},{id:"house2",x:-6.2,z:-9.4,terraceY:4.2,padRX:1.15,padRZ:.96,blend:.8,rotY:-.18},{id:"house3",x:-9.5,z:-7.3,terraceY:3.75,padRX:1.02,padRZ:.84,blend:.7,rotY:.08}],ye={centerX:-4.7,halfW:.46,zStart:-5.82,zEnd:-8.52,yStart:Z.PIER,yEnd:3.92,steps:12};function x0(n,t,e){const i=gt.clamp((e-n)/(t-n),0,1);return i*i*(3-2*i)}function ji(n,t){const e=de.hillside,i=gt.clamp((e.maxX-n)/(e.maxX-e.minX),0,1),o=gt.clamp((e.maxZ-t)/(e.maxZ-e.minZ),0,1);let s=3.08+.55*Math.pow(i,1.08)+.66*Math.pow(o,1.08)+2.72*Math.pow(i*o,.78)+Math.sin(n*.72+t*.55)*.13*(.28+.72*i*o)+Math.cos(n*.48-t*.82)*.1*(.24+.76*o);for(const r of xu){const a=Math.max(0,Math.abs(n-r.x)-r.padRX),l=Math.max(0,Math.abs(t-r.z)-r.padRZ),c=Math.hypot(a,l),u=1-x0(0,r.blend,c);s=gt.lerp(s,r.terraceY,u)}if(t<=ye.zStart+.1&&t>=ye.zEnd-.55){const r=Math.max(0,Math.abs(n-ye.centerX)-(ye.halfW+.04)),a=t<ye.zEnd?ye.zEnd-t:0,l=Math.hypot(r,a);if(l<.65){const c=gt.clamp((ye.zStart-t)/(ye.zStart-ye.zEnd),0,1),u=gt.lerp(ye.yStart-.02,ye.yEnd-.06,c),h=1-x0(0,.62,l);s=gt.lerp(s,u,h)}}return s}function ir(n,t,e=!1){const i=[],o=[],s=[];let r=0;const a=[0];for(let u=1;u<n.length;u++)r+=Math.hypot(n[u].x-n[u-1].x,n[u].z-n[u-1].z),a.push(r);const l=Math.max(r,.001);for(let u=0;u<n.length;u++){const h=n[u],f=a[u]/l;i.push(h.x,t,h.z),o.push(f,0),i.push(h.x,h.y,h.z),o.push(f,1)}for(let u=0;u<n.length-1;u++){const h=u*2,f=h+1,p=h+2,m=h+3;e?s.push(h,p,f,f,p,m):s.push(h,f,p,f,m,p)}const c=new we;return c.setAttribute("position",new qt(i,3)),c.setAttribute("uv",new qt(o,2)),c.setIndex(s),c.computeVertexNormals(),c}function _2(n,t){const e=new at;e.position.set(n.x,n.terraceY,n.z),e.rotation.y=n.rotY;const i=O({color:16054260,gradient:"soft3"}),o=O({color:16777215,map:Fi("#8c6747",2,1),gradient:"soft3"}),s=O({color:J.woodDark}),r=O({color:12898514,map:Ti(1,1)}),a=new Ke({color:16773577,emissive:16766850,emissiveIntensity:.36,roughness:.25}),l=O({color:7032892});let c=2.05,u=1.65,h=1.75,f=.26,p="#4a697b";t===1?(c=1.78,u=1.42,h=1.76,f=.26,p="#4a697b"):t===2?(c=1.82,u=1.42,h=1.72,f=.24,p="#94584c"):(c=1.62,u=1.28,h=1.88,f=.42,p="#4c6c80");const m=C(new G(c+.14,f+.5,u+.14),r,{position:[0,f/2-.25,0],outline:"edges"});e.add(m);const x=f;if(t===2){const L=h*.48,z=h-L,F=C(new G(c,L,u),o,{position:[0,x+L/2,0],outline:"edges"}),k=C(new G(c,z,u),i,{position:[0,x+L+z/2,0],outline:"edges"}),V=new B(new G(c+.08,.06,u+.08),s);V.position.set(0,x+L,0),e.add(F,k,V)}else{const L=C(new G(c,h,u),i,{position:[0,x+h/2,0],outline:"edges"});e.add(L)}const g=.88,d=O({color:16777215,map:tv(p,3,2),gradient:"crisp4"}),v=O({color:15331053}),y=bl(u,g,.08);[-1,1].forEach(L=>{const z=C(y,i,{position:[L*(c/2-.04),x+h,0],outline:"edges"});e.add(z)});const _=.22,M=u/2+.22,T=Math.atan2(g,u/2),E=M*(g/(u/2)),S=Math.hypot(M,E),b=x+h+g;[-1,1].forEach(L=>{const z=C(new G(c+_*2,.09,S),d,{position:[0,b-E*.5+.03,L*(M*.5)],rotation:[L*T,0,0],outline:"edges",edgeOpacity:.55});e.add(z)});const R=C(new G(c+_*2+.08,.14,.18),v,{position:[0,b+.08,0],outline:"edges"});e.add(R);const D=(L,z,F,k,V,H=0,K=!1)=>{const tt=new at;tt.position.set(L,z,F),tt.rotation.y=H;const ct=new B(new G(k+.08,V+.08,.05),s),yt=new B(new ce(k,V),a);yt.position.z=.03;const Bt=new B(new G(.025,V,.03),s);Bt.position.z=.032;const j=new B(new G(k,.025,.03),s);j.position.z=.032,tt.add(ct,yt,Bt,j),K&&[-1,1].forEach(lt=>{const rt=C(new G(k*.42,V+.04,.04),l,{position:[lt*(k*.5+k*.24),0,.025],outline:"edges"});tt.add(rt)}),e.add(tt)};if(D(-.38,x+h*.66,u/2+.01,.46,.42,0,t===3),D(.38,x+h*.66,u/2+.01,.46,.42,0,t===3),D(0,x+h*.28,u/2+.01,.64,.46,0,!1),D(c/2+.01,x+h*.66,0,.48,.4,Math.PI/2,t===3),D(c/2+.01,x+h*.28,.2,.38,.42,Math.PI/2,!1),t===1){const L=C(new G(c*.86,.07,.32),s,{position:[0,x+h*.48,u/2+.16],outline:"edges"}),z=new B(new G(c*.86,.04,.04),s);z.position.set(0,x+h*.48+.32,u/2+.3),e.add(L,z);for(let F=-3;F<=3;F++){const k=new B(new G(.03,.32,.03),s);k.position.set(F*.22,x+h*.48+.16,u/2+.3),e.add(k)}}else if(t===2){const L=O({color:15265769}),z=C(new G(c*.9,.52,.14),L,{position:[.06,.26,u/2+.38],outline:"edges"}),F=C(new G(c*.94,.09,.22),d,{position:[.06,.56,u/2+.38],outline:"edges"});e.add(z,F)}else if(t===3){const L=O({color:4545897}),z=new B(new Q(.014,.018,.86,6),L);z.position.set(.32,b+.46,0);const F=new B(new Q(.01,.01,.62,6),L);F.rotation.z=Math.PI/2,F.position.set(.32,b+.82,0),e.add(z,F),[-.24,-.08,.08,.24].forEach((k,V)=>{const H=new B(new Q(.007,.007,.44-V*.05,5),L);H.rotation.x=Math.PI/2,H.position.set(.32+k,b+.82,0),e.add(H)})}return{group:e,windowLitMat:a}}function x2(n,t,e,i){const o=new at,{trunkMat:s,leafLightMat:r,leafMidMat:a,leafDarkMat:l,puffGeo:c}=i,u=(n==="pine"?1.18:.88)*t,h=(e()-.5)*.14,f=(e()-.5)*.14,p=C(new Q(.055*t,.095*t,u+.35,7),s,{position:[0,u*.5-.16,0],rotation:[f,0,h],outline:"hull",outlineThickness:.01});o.add(p);const m=new at;return m.position.set(-Math.sin(h)*u,u*.88,Math.sin(f)*u),o.add(m),n==="pine"?[{y:.06,r:.58,sy:.42,mat:l,ox:.06,oz:-.04},{y:.36,r:.52,sy:.44,mat:a,ox:-.08,oz:.06},{y:.62,r:.38,sy:.52,mat:r,ox:.02,oz:.02}].forEach(g=>{const d=new B(c,g.mat);d.scale.set(g.r*t*1.18,g.r*t*g.sy,g.r*t*1.1),d.position.set(g.ox*t,g.y*t,g.oz*t),d.rotation.y=e()*Math.PI,Nn(d,.013,J.inkOutline,.62),m.add(d)}):[{x:0,y:.38,z:0,r:.56,mat:r},{x:-.34,y:.16,z:.18,r:.45,mat:a},{x:.35,y:.2,z:-.14,r:.46,mat:a},{x:.12,y:.12,z:.34,r:.42,mat:r},{x:-.14,y:.04,z:-.28,r:.44,mat:l}].forEach(g=>{const d=.88+e()*.24,v=new B(c,g.mat);v.scale.set(g.r*t*d,g.r*t*(.86+e()*.2),g.r*t*d),v.position.set(g.x*t,g.y*t,g.z*t),Nn(v,.013,J.inkOutline,.62),m.add(v)}),{group:o,canopyPivot:m}}function y2(){const n=new at,t=-10.8,e=-6.1,i=3.15,o=7.22,s=o-i;n.position.set(t,i,e);const r=O({color:13687002,map:Ti(1,2),gradient:"soft3"}),a=O({color:6058362,gradient:"crisp4"}),l=O({color:16251900}),c=O({color:9348011,gradient:"crisp4"}),u=C(new Q(.062,.095,s,10),r,{position:[0,s/2,0],outline:"hull",outlineThickness:.01});n.add(u),[o-i-.26,o-i-.64].forEach((m,x)=>{const g=x===0?1.15:.86,d=C(new G(.075,.075,g),a,{position:[0,m,0],rotation:[0,.35,0],outline:"edges"});n.add(d),(x===0?[-.46,0,.46]:[-.32,.32]).forEach(y=>{const _=Math.sin(.35)*y,w=Math.cos(.35)*y,M=new B(new Q(.032,.042,.095,8),l);M.position.set(_,m+.08,w),n.add(M)})});const f=C(new Q(.15,.15,.42,12),c,{position:[.18,o-i-1.24,.06],outline:"edges"}),p=new B(new G(.24,.05,.08),a);p.position.set(.08,o-i-1.24,.04),n.add(f,p);for(let m=0;m<6;m++){const x=new B(new Q(.01,.01,.14,5),a);x.rotation.z=Math.PI/2,x.position.set(m%2===0?.1:-.1,1.3+m*.35,0),n.add(x)}return n}function M2(n){const t=de.hillside,e=new at;e.name="back_left_hillside";const i=44,o=32,s=t.minX,r=t.maxX,a=t.minZ,l=t.maxZ,c=r-s,u=l-a,h=[],f=[],p=[],m=[],x=new xt(J.hillGrassLight),g=new xt(J.hillGrass),d=new xt(6136691),v=new xt;for(let W=0;W<=o;W++){const $=W/o,it=a+$*u;for(let et=0;et<=i;et++){const At=et/i,mt=s+At*c,bt=ji(mt,it);h.push(mt,bt,it),f.push(At,$);const Jt=gt.clamp((bt-3)/3.4,0,1);Jt>.5?v.copy(g).lerp(x,(Jt-.5)*1.6):v.copy(d).lerp(g,Jt*2),p.push(v.r,v.g,v.b)}}const y=i+1;for(let W=0;W<o;W++)for(let $=0;$<i;$++){const it=W*y+$,et=it+1,At=it+y,mt=At+1;m.push(it,At,et,et,At,mt)}const _=new we;_.setAttribute("position",new qt(h,3)),_.setAttribute("uv",new qt(f,2)),_.setAttribute("color",new qt(p,3)),_.setIndex(m),_.computeVertexNormals();const w=O({color:16777215,map:u2(),gradient:"foliage"});w.vertexColors=!0,w.needsUpdate=!0;const M=new B(_,w);M.name="hillside_terrain",e.add(M);const T=O({color:16777215,map:c2(),gradient:"soft3"}),E=O({color:16777215,map:l2(),gradient:"soft3"}),S=O({color:J.concreteTop,map:Ti(2,1),gradient:"soft3"}),b=[];for(let W=o;W>=0;W--){const $=a+W/o*u;b.push({x:s,y:ji(s,$),z:$})}const R=new B(ir(b,Z.PIER,!1),T);R.name="hillside_cut_west";const D=[];for(let W=0;W<=i;W++){const $=s+W/i*c;D.push({x:$,y:ji($,a),z:a})}const L=new B(ir(D,Z.PIER,!1),T);L.name="hillside_cut_north";const z=new Ar({color:J.inkOutline,transparent:!0,opacity:.55}),F=new xr(new we().setFromPoints(b.map(W=>new A(W.x+.004,W.y+.012,W.z))),z),k=new xr(new we().setFromPoints(D.map(W=>new A(W.x,W.y+.012,W.z+.004))),z);e.add(R,L,F,k);const V=[];for(let W=0;W<=o;W++){const $=a+W/o*u;V.push({x:r,y:ji(r,$)+.06,z:$})}const H=new B(ir(V,Z.PIER,!1),E);H.name="hillside_retaining_east",e.add(H);for(let W=0;W<V.length-1;W+=2){const $=V[W],it=V[Math.min(W+2,V.length-1)],et=Math.hypot(it.z-$.z,it.y-$.y),At=Math.atan2(it.y-$.y,it.z-$.z),mt=C(new G(.22,.11,et),S,{position:[r-.11,($.y+it.y)*.5+.01,($.z+it.z)*.5],rotation:[-At,0,0],outline:"edges",edgeOpacity:.32});e.add(mt)}const K=ye.centerX-ye.halfW,tt=ye.centerX+ye.halfW,ct=(W,$,it)=>{const et=[];for(let mt=0;mt<=it;mt++){const bt=gt.lerp(W,$,mt/it),Jt=ji(bt,l)+.09;et.push({x:bt,y:Jt,z:l})}const At=new B(ir(et,Z.PIER,!0),E);At.name="hillside_retaining_south",e.add(At);for(let mt=0;mt<it;mt++){const bt=et[mt],Jt=et[mt+1],St=Math.hypot(Jt.x-bt.x,Jt.y-bt.y),Lt=Math.atan2(Jt.y-bt.y,Jt.x-bt.x),Xt=C(new G(St,.12,.24),S,{position:[(bt.x+Jt.x)*.5,(bt.y+Jt.y)*.5+.01,l-.12],rotation:[0,0,Lt],outline:"edges",edgeOpacity:.35});e.add(Xt)}};ct(s,K,24),ct(tt,r,6);const yt=O({color:6058362});[-11.3,-10.2,-9.1,-8,-6.9,-5.8,-3.7].forEach(W=>{const $=new B(new Q(.042,.042,.14,8),yt);$.rotation.x=Math.PI/2,$.position.set(W,Z.PIER+.58,l+.02);const it=new B(new zn(.032,8),new Xn({color:2373696}));it.position.set(W,Z.PIER+.58,l+.092),e.add($,it)});const j=new at,lt=ye.steps,rt=ye.yEnd-ye.yStart,ut=ye.zStart-ye.zEnd,Mt=rt/lt,$t=ut/lt,Nt=ye.halfW*2,Gt=O({color:13884893,map:Ti(1,1),gradient:"soft3"}),ht=O({color:4943480});for(let W=0;W<lt;W++){const $=ye.yStart+(W+1)*Mt,it=ye.zStart-(W+.5)*$t,et=$-Z.PIER,At=C(new G(Nt,et,$t+.03),Gt,{position:[ye.centerX,Z.PIER+et/2,it],outline:"edges",edgeOpacity:.38});j.add(At)}const ft=Math.atan2(rt,ut),N=Math.hypot(rt,ut);[-1,1].forEach(W=>{const $=ye.centerX+W*(ye.halfW+.07),it=C(new G(.14,.52,N),S,{position:[$,(ye.yStart+ye.yEnd)*.5+.16,(ye.zStart+ye.zEnd)*.5],rotation:[ft,0,0],outline:"edges"});j.add(it)});const Ft=ye.centerX+ye.halfW+.07,vt=new B(new Q(.022,.022,N+.15,8),ht);vt.rotation.x=Math.PI/2+ft,vt.position.set(Ft,(ye.yStart+ye.yEnd)*.5+.88,(ye.zStart+ye.zEnd)*.5),j.add(vt);for(let W=0;W<=4;W++){const $=W/4,it=gt.lerp(ye.yStart,ye.yEnd,$),et=gt.lerp(ye.zStart-.06,ye.zEnd+.06,$),At=new B(new Q(.018,.018,.72,6),ht);At.position.set(Ft,it+.52,et),j.add(At)}e.add(j);const Dt=[];xu.forEach((W,$)=>{const{group:it,windowLitMat:et}=_2(W,$+1);e.add(it),Dt.push(et)});const wt={trunkMat:O({color:J.woodDark,gradient:"soft3"}),leafLightMat:O({color:J.treeLeafLight,gradient:"foliage"}),leafMidMat:O({color:J.treeLeafMid,gradient:"foliage"}),leafDarkMat:O({color:J.treeLeafDark,gradient:"foliage"}),puffGeo:new Dr(1,2)},Kt=[{x:-11.2,z:-11.22,s:.82,type:"pine"},{x:-10.35,z:-11.2,s:.66,type:"broadleaf"},{x:-9.02,z:-11.22,s:.66,type:"broadleaf"},{x:-8.1,z:-11.12,s:.82,type:"pine"},{x:-7.15,z:-11.12,s:.82,type:"broadleaf"},{x:-11.2,z:-10.22,s:.66,type:"broadleaf"},{x:-11.18,z:-9.12,s:.78,type:"pine"},{x:-8.08,z:-10.22,s:.74,type:"broadleaf"},{x:-7.92,z:-9.12,s:.72,type:"broadleaf"},{x:-7.88,z:-8.12,s:.78,type:"pine"},{x:-6.15,z:-11.14,s:.78,type:"broadleaf"},{x:-5.15,z:-11.12,s:.82,type:"pine"},{x:-4.18,z:-11.08,s:.84,type:"broadleaf"},{x:-3.96,z:-10.22,s:.76,type:"broadleaf"},{x:-4.45,z:-9.62,s:.74,type:"pine"},{x:-3.96,z:-9.08,s:.74,type:"broadleaf"},{x:-7.35,z:-7.45,s:.84,type:"broadleaf"},{x:-6.52,z:-7.42,s:.9,type:"broadleaf"},{x:-5.82,z:-7.12,s:.76,type:"pine"},{x:-7.55,z:-6.48,s:.78,type:"broadleaf"},{x:-6.62,z:-6.42,s:.76,type:"broadleaf"},{x:-5.88,z:-6.36,s:.7,type:"broadleaf"},{x:-11.18,z:-7.95,s:.72,type:"broadleaf"},{x:-11.2,z:-7.08,s:.66,type:"broadleaf"},{x:-3.82,z:-7.75,s:.6,type:"pine"},{x:-3.82,z:-6.68,s:.6,type:"broadleaf"}],It=[];Kt.forEach(W=>{const $=ji(W.x,W.z),{group:it,canopyPivot:et}=x2(W.type,W.s,n,wt);it.position.set(W.x,$,W.z),it.rotation.y=n()*Math.PI*2,e.add(it),It.push({node:et,phase:n()*Math.PI*2,speed:1.15+n()*.55,amp:.022+n()*.016})}),[[-11.45,-6.22],[-10.12,-6.22],[-8.85,-6.22],[-7.75,-6.32],[-6.35,-6.2],[-5.55,-6.22],[-3.78,-6.22],[-3.72,-7.15],[-3.72,-8.35],[-3.72,-9.62],[-3.72,-8.85],[-5.68,-7.85],[-7.52,-8.52],[-8.32,-8.82],[-11.12,-8.45],[-11.15,-9.65],[-7.42,-10.55],[-4.78,-10.52]].forEach(([W,$],it)=>{const et=ji(W,$),At=it%3===0?wt.leafLightMat:it%3===1?wt.leafMidMat:wt.leafDarkMat,mt=.22+it%4*.055,bt=new B(wt.puffGeo,At);bt.scale.set(mt*1.25,mt*.85,mt*1.15),bt.position.set(W,et+mt*.45,$),Nn(bt,.011,J.inkOutline,.55),e.add(bt)});const P=y2();return e.add(P),{group:e,swayNodes:It,houseWindowMats:Dt}}function w2(){const n=uo(20260718),t=new at;t.name="buildings_and_hillside";const e=p2(n),i=g2(n),o=v2(),s=M2(n);t.add(e.group,i.group,o.group,s.group),Nr(t,!0,!0);function r(a,l,c=null){const u=c&&typeof c.sunIntensity=="number"?gt.clamp(c.sunIntensity,.25,1.35):1;e.causticsMat.uniforms.uTime.value=a,e.causticsMat.uniforms.uIntensity.value=.34*u;const h=c&&typeof c.windStrength=="number"?c.windStrength:1;for(let p=0;p<s.swayNodes.length;p++){const m=s.swayNodes[p],x=Math.sin(a*m.speed+m.phase)+Math.sin(a*m.speed*.53+m.phase*1.7)*.45;m.node.rotation.z=x*m.amp*h,m.node.rotation.x=Math.cos(a*m.speed*.8+m.phase)*m.amp*.65*h}i.pothosFoliage&&(i.pothosFoliage.rotation.z=Math.sin(a*1.45)*.018*h,i.pothosFoliage.rotation.x=Math.cos(a*1.1)*.012*h);const f=c&&typeof c.eveningFactor=="number"?c.eveningFactor:0;o.displayMat.emissiveIntensity=.74+Math.sin(a*2.1)*.025+f*.35,o.vendLight.intensity=.35+f*.3,e.interiorLight.intensity=.55+f*.25,i.interiorLight.intensity=.45+f*.28;for(let p=0;p<s.houseWindowMats.length;p++)s.houseWindowMats[p].emissiveIntensity=.36+f*.55}return{group:t,update:r}}function Qo(n,t,e,{repeat:i=[1,1],srgb:o=!0,clamp:s=!1}={}){const r=document.createElement("canvas");r.width=n,r.height=t;const a=r.getContext("2d");e(a,n,t);const l=new Rr(r);return l.wrapS=s?Qn:ei,l.wrapT=s?Qn:ei,l.repeat.set(i[0],i[1]),o&&(l.colorSpace=en),l.anisotropy=4,l.needsUpdate=!0,l}function S2(){return Qo(512,512,(n,t,e)=>{const i=["#f7fbfc","#e24d43","#f7fbfc","#e24d43"],o=e/i.length;i.forEach((r,a)=>{n.fillStyle=r,n.fillRect(0,a*o,t,o+1)});for(let r=1;r<i.length;r++)n.strokeStyle="rgba(40, 67, 79, 0.36)",n.lineWidth=3,n.beginPath(),n.moveTo(0,r*o),n.lineTo(t,r*o),n.stroke();for(let r=0;r<42;r++){const a=(r*53+19)%t,l=r*29%(e*.7),c=36+r%6*24;n.fillStyle=r%2===0?"rgba(84, 118, 128, 0.13)":"rgba(255, 255, 255, 0.14)",n.fillRect(a,l,3+r%3,c)}const s=n.createLinearGradient(0,e*.84,0,e);s.addColorStop(0,"rgba(130, 155, 162, 0)"),s.addColorStop(1,"rgba(82, 112, 120, 0.28)"),n.fillStyle=s,n.fillRect(0,e*.84,t,e*.16)},{repeat:[1,1],clamp:!0})}function yu(){return Qo(256,256,(n,t,e)=>{n.clearRect(0,0,t,e),n.fillStyle="rgba(42, 112, 108, 0.22)",n.fillRect(0,0,t,e);const i=16;n.strokeStyle="rgba(28, 86, 84, 0.88)",n.lineWidth=2.1;for(let o=-e;o<=t+e;o+=i)n.beginPath(),n.moveTo(o,0),n.lineTo(o+e,e),n.stroke(),n.beginPath(),n.moveTo(o+e,0),n.lineTo(o,e),n.stroke();n.fillStyle="rgba(128, 206, 192, 0.52)";for(let o=0;o<=e;o+=i)for(let s=0;s<=t;s+=i)n.beginPath(),n.arc(s,o,1.6,0,Math.PI*2),n.fill();n.fillStyle="rgba(45, 92, 90, 0.92)",n.fillRect(0,0,t,5),n.fillRect(0,e-5,t,5)},{repeat:[3.2,2.2]})}function b2(n,t="#ee7344",e="#f5f2e6"){return Qo(512,256,(i,o,s)=>{i.fillStyle=t,i.fillRect(0,0,o,s);const r=i.createLinearGradient(0,0,0,s*.45);r.addColorStop(0,"rgba(255, 250, 238, 0.34)"),r.addColorStop(1,"rgba(255, 250, 238, 0)"),i.fillStyle=r,i.fillRect(0,0,o,s*.45);const a=i.createLinearGradient(0,s*.68,0,s);a.addColorStop(0,"rgba(34, 68, 76, 0)"),a.addColorStop(1,"rgba(34, 68, 76, 0.48)"),i.fillStyle=a,i.fillRect(0,s*.68,o,s*.32),i.fillStyle=e,i.fillRect(0,s*.34,o,s*.32),i.strokeStyle="rgba(40, 67, 79, 0.55)",i.lineWidth=4,i.beginPath(),i.moveTo(0,s*.34),i.lineTo(o,s*.34),i.moveTo(0,s*.66),i.lineTo(o,s*.66),i.stroke(),i.fillStyle="rgba(38, 56, 68, 0.82)",i.font='bold 64px "Arial Black", "Helvetica Neue", sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillText(n,o*.25,s*.51),i.fillText(n,o*.75,s*.51);for(let l=0;l<160;l++){const c=(l*73+17)%o,u=(l*41+9)%s,h=2+l%4*1.4;i.fillStyle=l%3===0?"rgba(245, 248, 246, 0.42)":"rgba(96, 78, 66, 0.18)",i.fillRect(c,u,h*1.8,h)}},{repeat:[1,1]})}function T2(){return Qo(256,256,(n,t,e)=>{const i=["#f26a33","#f7faf9","#f26a33","#f7faf9","#f26a33"],o=e/i.length;i.forEach((s,r)=>{n.fillStyle=s,n.fillRect(0,r*o,t,o+1)}),n.strokeStyle="rgba(42, 68, 78, 0.25)",n.lineWidth=2;for(let s=1;s<i.length;s++)n.beginPath(),n.moveTo(0,s*o),n.lineTo(t,s*o),n.stroke();n.fillStyle="rgba(255, 252, 244, 0.12)",n.fillRect(0,0,t,e)},{repeat:[1,1],clamp:!0})}function E2(){return Qo(256,128,(n,t,e)=>{n.fillStyle="#2d8bd4",n.fillRect(0,0,t,e),n.fillStyle="#f6fcff",n.fillRect(0,e*.34,t,e*.32),n.fillStyle="#53b8d9",n.fillRect(0,0,t*.18,e),n.fillStyle="#f8feff",n.beginPath(),n.arc(t*.095,e*.5,16,0,Math.PI*2),n.fill(),n.strokeStyle="#265c87",n.lineWidth=3,n.stroke();for(let i=0;i<e;i+=8)n.fillStyle="rgba(255, 255, 255, 0.06)",n.fillRect(0,i,t,2)},{repeat:[1,1],clamp:!0})}function A2(){return Qo(128,128,(n,t,e)=>{n.clearRect(0,0,t,e),n.fillStyle="#fff9e6",n.beginPath(),n.arc(t/2,e/2,56,0,Math.PI*2),n.fill(),n.strokeStyle="#5ab8b2",n.lineWidth=8,n.stroke(),n.fillStyle="#ffe385",n.beginPath(),n.arc(t/2,e/2,39,0,Math.PI*2),n.fill(),n.fillStyle="#2d5c6b",n.beginPath(),n.ellipse(54,78,12,9,-.35,0,Math.PI*2),n.fill(),n.fillRect(62,34,6,44),n.beginPath(),n.moveTo(68,34),n.quadraticCurveTo(88,42,82,60),n.lineTo(75,58),n.quadraticCurveTo(80,46,68,42),n.closePath(),n.fill()},{repeat:[1,1],clamp:!0})}function ls({x0:n,z0:t,x1:e,z1:i,scupperSpacing:o=2.4,hazardMat:s,name:r}){const a=e-n,l=i-t,c=Math.hypot(a,l),u=Math.atan2(-l,a),h=.22,f=.28,p=.062,m=.34,x=new Cn;x.moveTo(0,0);const g=[];if(o>0&&c>=1.55){const D=c-.9,L=Math.max(1,Math.round(D/o));for(let z=0;z<L;z++){const F=(z+1)/(L+1)*c;F-m*.5>.28&&F+m*.5<c-.28&&g.push(F)}}for(const D of g)x.lineTo(D-m*.5,0),x.lineTo(D-m*.5,p),x.lineTo(D+m*.5,p),x.lineTo(D+m*.5,0);x.lineTo(c,0),x.lineTo(c,h),x.lineTo(0,h),x.closePath();const d=new In(x,{depth:f,bevelEnabled:!1,curveSegments:1});d.translate(-c*.5,0,-f*.5);const v=d.attributes.position,y=d.attributes.uv,_=new A,w=new A,M=new A,T=new A,E=new A,S=new A,b=1.65;for(let D=0;D<v.count;D+=3){_.fromBufferAttribute(v,D),w.fromBufferAttribute(v,D+1),M.fromBufferAttribute(v,D+2),T.subVectors(w,_),E.subVectors(M,_),S.crossVectors(T,E).normalize();for(let L=0;L<3;L++){const z=D+L,F=v.getX(z)+c*.5,k=v.getY(z),V=v.getZ(z)+f*.5;Math.abs(S.y)>.6?y.setXY(z,F/b,.55+V/f*.45):Math.abs(S.z)>.6?y.setXY(z,F/b,k/h):y.setXY(z,V/b,k/h)}}return y.needsUpdate=!0,C(d,s,{outline:"edges",edgeAngle:32,edgeOpacity:.48,position:[(n+e)*.5,Z.PIER,(t+i)*.5],rotation:[0,u,0],name:r})}function R2(){const n=new at;n.name="wheel_guard_curbs";const t=O({color:16777215,map:Q1(1),gradient:"crisp4"});return n.add(ls({x0:-3.35,z0:-7.4,x1:-3.35,z1:4.7,scupperSpacing:2.4,hazardMat:t,name:"curb_west_quay"})),n.add(ls({x0:-3.2,z0:4.95,x1:-1.48,z1:4.95,scupperSpacing:1.8,hazardMat:t,name:"curb_south_inner_west"})),n.add(ls({x0:.28,z0:4.95,x1:2.79,z1:4.95,scupperSpacing:2.2,hazardMat:t,name:"curb_south_inner_east"})),n.add(ls({x0:2.65,z0:5.09,x1:2.65,z1:8.32,scupperSpacing:2.4,hazardMat:t,name:"curb_south_east_north"})),n.add(ls({x0:2.65,z0:11.28,x1:2.65,z1:11.9,scupperSpacing:0,hazardMat:t,name:"curb_south_east_south"})),n}function y0(n,t,e,i,o,s=42){const r=[];for(let l=0;l<=s;l++){const c=l/s,u=c*i*Math.PI*2,h=n+Math.sin(c*Math.PI)*.008,f=gt.lerp(t,e,c);r.push(new A(Math.cos(u)*h,f,Math.sin(u)*h))}const a=new He(r);return new Ue(a,s,o,6,!1)}function P2(n,t,e,i,o=46){const s=[];for(let a=0;a<=o;a++){const l=a/o,c=l*e*Math.PI*2,u=gt.lerp(n,t,l),h=i*.9+Math.sin(c*2)*.004;s.push(new A(Math.cos(c)*u,h,Math.sin(c)*u))}const r=new He(s);return new Ue(r,o,i,6,!1)}function C2(n,t,e,i,o,s){const r=uo(4100+s*97),a=(r()-.5)*.14,l=2.95+r()*.1,c=[new A(n+.06,t+.22,e+.03),new A(n+.14,t+.25,e+a*.35),new A(2.65,Z.CURB_TOP+.025,e+a*.65),new A(2.86,Z.PIER-.04,e+a*.85),new A(l-.03,.92,e+a),new A(l,.32,e+a*1.1),new A(l+.04,-.36,e+a*1.25)],u=new He(c),h=new Ue(u,28,.023,6,!1),f=h.attributes.position,p=new Float32Array(f.count*3),m=new xt(i),x=new xt(o),g=new xt(o).multiplyScalar(.68),d=new xt,v=new Float32Array(f.array);for(let w=0;w<f.count;w++){const M=f.getY(w);if(M>=.58)d.copy(m);else if(M>=.18){const T=gt.smoothstep(M,.18,.58);d.copy(x).lerp(m,T)}else{const T=gt.clamp((M+.35)/.53,0,1);d.copy(g).lerp(x,T)}p[w*3+0]=d.r,p[w*3+1]=d.g,p[w*3+2]=d.b}h.setAttribute("color",new Ze(p,3));const y=O({color:16777215,gradient:"soft3"});return y.vertexColors=!0,{mesh:C(h,y,{outline:"hull",outlineThickness:.008,outlineOpacity:.65,name:`water_dipping_rope_${s}`}),geo:h,basePositions:v,phase:s*1.37,xRef:l,zRef:e}}function I2(){const n=new at;n.name="cast_iron_bollards";const t=[],e=O({color:J.bollardIron,gradient:"crisp4"}),i=O({color:J.rustDark,gradient:"soft3"}),o=O({color:J.ropeOrange,gradient:"soft3"}),s=O({color:J.ropeNatural,gradient:"soft3"}),r=O({color:J.ropeWet,gradient:"soft3"}),a=new G(.19,.032,.22),l=new Q(.013,.013,.018,6),c=new Q(.082,.095,.045,12),u=new Q(.062,.078,.255,12),h=new Q(.114,.064,.068,12),f=new Me(.114,12,8,0,Math.PI*2,0,Math.PI*.46),p=new Q(.032,.036,.245,10);p.rotateX(Math.PI*.5);const m=y0(.088,.11,.245,3,.021,44),x=y0(.09,.1,.225,2.5,.022,38),g=P2(.055,.185,3.2,.019,44);return q1.forEach((d,v)=>{const y=d.y??Z.PIER,_=d.y===Z.BREAKWATER,w=new at;w.name=`bollard_${v}`,w.position.set(d.x,y,d.z),_&&(w.rotation.y=Math.PI*.5);const M=C(a,e,{outline:"edges",edgeOpacity:.45,position:[0,.016,0]});w.add(M),[[-.068,-.08],[.068,-.08],[-.068,.08],[.068,.08]].forEach(([R,D])=>{const L=C(l,i,{position:[R,.036,D]});w.add(L)}),w.add(C(c,e,{position:[0,.052,0]})),w.add(C(u,e,{outline:"hull",outlineThickness:.013,position:[0,.195,0]})),w.add(C(h,e,{outline:"hull",outlineThickness:.013,position:[0,.345,0]}));const T=C(f,e,{outline:"hull",outlineThickness:.012,position:[0,.376,0],scale:[1,.44,1]});w.add(T),w.add(C(p,e,{outline:"hull",outlineThickness:.012,position:[0,.342,0]}));const E=v%3===1,S=d.ropeToWater?E?s:o:v%2===0?o:r,b=C(v%2===0?m:x,S,{outline:"hull",outlineThickness:.008,outlineOpacity:.65,rotation:[0,v*.9,0]});if(w.add(b),v===1||v===3||v===5||v===8){const R=_?0:d.x<0?-.3:-.28,L=C(g,v===5?r:s,{outline:"hull",outlineThickness:.008,outlineOpacity:.62,position:[R,0,_?-.3:.18],rotation:[0,v*1.2,0]});w.add(L)}if(n.add(w),d.ropeToWater){const R=E?J.ropeNatural:J.ropeOrange,D=E?7232835:J.ropeWet,L=C2(d.x,y,d.z,R,D,v);n.add(L.mesh),t.push(L)}}),{group:n,animatedWaterRopes:t}}function D2(){const n=new at;n.name="lamp_posts_and_wires";const t=[],e=O({color:13688032,gradient:"crisp4"}),i=O({color:J.concreteBlockMid,gradient:"soft3"}),o=O({color:J.rust,gradient:"soft3"}),s=O({color:15134706,gradient:"crisp4",side:me}),r=O({color:16775394,emissive:16769180,emissiveIntensity:.25,gradient:"soft3",side:me}),a=O({color:7110794,gradient:"crisp4"}),l=O({color:16054778,gradient:"soft3"}),c=O({color:2507858,gradient:"soft3"}),u=[];j1.forEach((m,x)=>{const g=new at;g.name=`harbor_lamp_${x}`,g.position.set(m.x,Z.PIER,m.z);const d=C(new Q(.115,.145,.24,8),i,{outline:"edges",edgeOpacity:.42,position:[0,.12,0]});g.add(d),g.add(C(new Q(.088,.102,.08,12),o,{outline:"hull",outlineThickness:.011,position:[0,.27,0]})),g.add(C(new Q(.075,.082,.26,12),o,{position:[0,.43,0]}));const v=m.height-.56,y=C(new Q(.042,.072,v,12),e,{outline:"hull",outlineThickness:.013,position:[0,.52+v*.5,0]});g.add(y),g.add(C(new G(.095,.22,.06),a,{outline:"edges",edgeOpacity:.4,position:[0,.92,.055]})),g.add(C(new Q(.056,.058,.06,12),a,{position:[0,m.height*.54,0]}));const _=m.height-.55,w=C(new G(.035,.035,.34),a,{position:[0,_,0],rotation:[0,m.armAngle,0]});g.add(w),[-.13,.13].forEach(ct=>{const yt=-Math.sin(m.armAngle)*ct,Bt=Math.cos(m.armAngle)*ct;g.add(C(new Q(.022,.026,.048,8),l,{position:[yt,_+.03,Bt]}))}),u.push({high:new A(m.x,Z.PIER+_+.04,m.z),low:new A(m.x,Z.PIER+_-.14,m.z)});const M=Math.cos(m.armAngle),T=Math.sin(m.armAngle),E=.79,S=m.height-.15,b=new He([new A(0,m.height-.32,0),new A(M*.12,m.height+.04,T*.12),new A(M*.44,m.height+.16,T*.44),new A(M*.72,m.height+.04,T*.72),new A(M*E,S+.11,T*E)]),R=C(new Ue(b,18,.026,8,!1),e,{outline:"hull",outlineThickness:.011});g.add(R);const D=new He([new A(0,m.height-.52,0),new A(M*.36,m.height-.04,T*.36)]);g.add(C(new Ue(D,6,.013,6,!1),a,{}));const L=new at;L.position.set(M*E,S,T*E),L.add(C(new Q(.036,.042,.075,10),a,{position:[0,.11,0]})),L.add(C(new li(.155,.085,16),s,{outline:"hull",outlineThickness:.011,position:[0,.055,0]}));const z=C(new Q(.24,.285,.052,22,1,!0),s,{outline:"hull",outlineThickness:.01,position:[0,-.005,0]});L.add(z);const F=C(new Ee(.262,.016,8,24),s,{outline:"hull",outlineThickness:.009,position:[0,.012,0],rotation:[Math.PI*.5,0,0]});L.add(F);const k=new B(new Ko(.075,.15,18),r);k.rotation.x=Math.PI*.5,k.position.y=.014,k.userData.noShadow=!0,L.add(k);for(let ct=0;ct<3;ct++){const yt=ct/3*Math.PI*2+.3,Bt=C(new Q(.007,.007,.15,6),a,{position:[Math.cos(yt)*.18,.024,Math.sin(yt)*.18],rotation:[0,-yt,Math.PI*.42]});L.add(Bt)}const V=O({color:16775391,emissive:16766842,emissiveIntensity:.85,gradient:"soft3"}),H=new B(new Me(.076,12,10),V);H.position.y=-.042,H.scale.set(1,1.12,1),H.userData.noShadow=!0,L.add(H);const K=new Xn({color:16771238,transparent:!0,opacity:.22,blending:ci,depthWrite:!1,side:me}),tt=new B(new Me(.15,10,8),K);tt.position.y=-.04,tt.userData.noShadow=!0,L.add(tt),t.push({bulbMat:V,haloMat:K,phase:x*2.1}),g.add(L),n.add(g)});const h=new A(-10.8,7.1,-6.1),f=new A(-10.8,6.9,-6.1);return[{p0:u[0].high,p1:u[1].high,sag:.56},{p0:u[0].low,p1:u[1].low,sag:.72},{p0:u[0].high,p1:u[2].high,sag:.36},{p0:u[1].high,p1:h,sag:.44},{p0:u[1].low,p1:f,sag:.58}].forEach((m,x)=>{const g=Yl(m.p0,m.p1,m.sag,.012,20,5),d=new B(g,c);d.name=`overhead_utility_wire_${x}`,d.castShadow=!1,d.receiveShadow=!1,d.userData.noShadow=!0,n.add(d)}),{group:n,lampBulbs:t}}function L2(){const n=new at;n.name="breakwater_and_lighthouse";const t=de.breakwater,e=Z.SEABED,i=.14,o=Z.BREAKWATER-i,s=o-e,r=(e+o)*.5,a=O({color:16777215,map:Ml(3),gradient:"soft3"}),l=O({color:16777215,map:Ml(2),gradient:"soft3"}),c=O({color:16777215,map:Ti(1,1),gradient:"soft3"}),u=O({color:J.concreteBlockLight,gradient:"soft3"}),h=O({color:J.concreteTop,gradient:"crisp4"}),f=4.95-t.minX,p=t.maxZ-t.minZ,m=C(new G(f,s,p),a,{outline:"edges",edgeAngle:35,edgeOpacity:.35,position:[(t.minX+4.95)*.5,r,t.headZ],name:"breakwater_masonry_trunk"});n.add(m);const x=C(new Q(t.headRadius,t.headRadius+.08,s,28),l,{position:[t.headX,r,t.headZ],name:"breakwater_pier_head_wall"});n.add(x);const g=new Cn,d=.03,v=(t.maxZ-t.minZ)*.5+d,y=t.headRadius+d,_=9.43,w=7.37,M=8.4,T=Math.sqrt(y*y-v*v),E=t.headX-T,S=Math.atan2(v,-T);g.moveTo(t.minX,w),g.lineTo(E,w),g.absarc(t.headX,M,y,-S,S,!1),g.lineTo(t.minX,_),g.closePath();const b=new In(g,{depth:i,bevelEnabled:!1,curveSegments:24});b.rotateX(-Math.PI*.5);const R=b.attributes.position,D=b.attributes.uv;for(let Wt=0;Wt<R.count;Wt++)D.setXY(Wt,R.getX(Wt)/3.8,R.getZ(Wt)/3.8);D.needsUpdate=!0;const L=C(b,[c,u],{outline:"edges",edgeAngle:32,edgeOpacity:.42,position:[0,o,0],name:"breakwater_deck_slab"});n.add(L);const z=O({color:J.concreteMoss,gradient:"soft3"}),F=O({color:15133669,gradient:"soft3"}),k=C(new G(f-.1,.34,.03),z,{position:[(t.minX+4.95)*.5,-.02,t.maxZ+.012],castShadow:!1});n.add(k);const V=C(new Q(t.headRadius+.036,t.headRadius+.044,.36,24,1,!0),z,{position:[t.headX,-.03,t.headZ],castShadow:!1});n.add(V);const H=uo(8421),K=new $o(.034,0),tt=44,ct=new ui(K,F,tt);ct.castShadow=!1,ct.receiveShadow=!0;const yt=new De;for(let Wt=0;Wt<tt;Wt++){if(Wt<24){const ue=t.minX+.3+H()*(4.4-t.minX),Re=-.14+H()*.36;yt.position.set(ue,Re,t.maxZ+.02)}else{const ue=-Math.PI*.72+H()*Math.PI*1.44,Re=t.headRadius+.04;yt.position.set(t.headX+Math.cos(ue)*Re,-.14+H()*.36,t.headZ+Math.sin(ue)*Re)}yt.scale.set(.7+H()*.85,.55+H()*.65,.6+H()*.6),yt.rotation.set(H()*3,H()*3,H()*3),yt.updateMatrix(),ct.setMatrixAt(Wt,yt.matrix)}ct.instanceMatrix.needsUpdate=!0,n.add(ct);const Bt=O({color:J.rustDark,gradient:"soft3"});[-.14,.14].forEach(Wt=>{n.add(C(new Q(.014,.014,1.95,6),Bt,{position:[3.75+Wt,.82,t.maxZ+.04]}))});for(let Wt=0;Wt<6;Wt++)n.add(C(new Q(.011,.011,.28,6),Bt,{position:[3.75,.04+Wt*.3,t.maxZ+.04],rotation:[0,0,Math.PI*.5]}));const j=Z.PARAPET_TOP-Z.BREAKWATER,lt=4.6-t.minX,rt=C(new G(lt,j-.07,.34),h,{outline:"edges",edgeAngle:28,edgeOpacity:.44,position:[(t.minX+4.6)*.5,Z.BREAKWATER+(j-.07)*.5,-9.2],name:"breakwater_parapet_wall"});n.add(rt);const ut=C(new G(lt+.06,.07,.4),u,{outline:"edges",edgeAngle:28,edgeOpacity:.46,position:[(t.minX+4.6)*.5,Z.PARAPET_TOP-.035,-9.2],name:"breakwater_parapet_cap"});n.add(ut),[-2.6,-.4,3.6].forEach(Wt=>{n.add(C(new G(.16,j-.14,.12),u,{outline:"edges",edgeOpacity:.36,position:[Wt,Z.BREAKWATER+(j-.14)*.5,-8.98]}))});const Mt=[1.32,.94,.56],$t=.18;Mt.forEach((Wt,ue)=>{const Re=C(new G(Wt,$t,.28),u,{outline:"edges",edgeOpacity:.42,position:[1.8-(1.32-Wt)*.5,Z.BREAKWATER+$t*(ue+.5),-8.89],name:`breakwater_maintenance_step_${ue}`});n.add(Re)});const Nt=Mr.lighthouse,Gt=new at;Gt.name="striped_lighthouse",Gt.position.set(Nt.x,Nt.y,Nt.z);const ht=O({color:16777215,map:S2(),gradient:"crisp4"}),ft=O({color:J.lighthouseRed,gradient:"crisp4"}),N=O({color:J.lighthouseWhite,gradient:"crisp4"}),Ft=O({color:6059394,gradient:"crisp4"}),vt=O({color:2901330,gradient:"soft3"}),Dt=O({color:14395723,emissive:7358480,emissiveIntensity:.2,gradient:"crisp4"}),wt=C(new Q(.68,.75,.26,8),N,{outline:"edges",edgeAngle:26,edgeOpacity:.45,position:[0,.13,0]});Gt.add(wt);const Kt=2.58,It=C(new Q(.4,.58,Kt,24),ht,{outline:"hull",outlineThickness:.016,outlineOpacity:.8,position:[0,.26+Kt*.5,0],name:"lighthouse_tower"});Gt.add(It);const U=new at;U.position.set(-.54,.64,0),U.rotation.y=-Math.PI*.5,U.add(C(new G(.32,.68,.12),vt,{outline:"edges",edgeOpacity:.45})),U.add(C(new G(.25,.61,.135),N,{outline:"edges",edgeOpacity:.4,position:[0,-.01,.005]})),U.add(C(new Q(.048,.048,.025,10),vt,{position:[0,.14,.075],rotation:[Math.PI*.5,0,0]})),U.add(C(new G(.055,.016,.03),Dt,{position:[.075,-.03,.08]})),U.add(C(new G(.38,.08,.2),u,{outline:"edges",edgeOpacity:.38,position:[0,-.35,.09]})),Gt.add(U);const P=new at;P.position.set(-.18,1.88,.43),P.rotation.y=-.38,P.add(C(new Ee(.075,.018,8,14),vt,{}));const W=new B(new zn(.068,12),O({color:8110804,emissive:3897482,emissiveIntensity:.25}));W.position.z=.004,W.userData.noShadow=!0,P.add(W),Gt.add(P);const $=new at;$.rotation.y=.58;const it=.61,et=.44,At=2.66,mt=Math.atan2(it-et,2.62);[-.085,.085].forEach(Wt=>{$.add(C(new Q(.01,.01,At,6),Ft,{position:[-1.05*.5,1.56,Wt],rotation:[0,0,-mt]}))});for(let Wt=0;Wt<11;Wt++){const ue=Wt/10,Re=.34+ue*2.46,Be=-gt.lerp(it,et,ue);$.add(C(new Q(.008,.008,.17,6),Ft,{position:[Be,Re,0],rotation:[Math.PI*.5,0,0]}))}Gt.add($);const bt=C(new Q(.57,.41,.14,22),N,{outline:"hull",outlineThickness:.013,position:[0,2.91,0]});Gt.add(bt),[3.23,3.1].forEach((Wt,ue)=>{Gt.add(C(new Ee(.54,ue===0?.015:.01,6,26),N,{outline:"hull",outlineThickness:.007,position:[0,Wt,0],rotation:[Math.PI*.5,0,0]}))});const Jt=12,St=new Q(.009,.009,.27,6);for(let Wt=0;Wt<Jt;Wt++){const ue=Wt/Jt*Math.PI*2;Gt.add(C(St,N,{position:[Math.cos(ue)*.54,3.11,Math.sin(ue)*.54]}))}Gt.add(C(new Q(.35,.37,.14,18),N,{outline:"hull",outlineThickness:.011,position:[0,3.05,0]}));const Lt=new ru({color:14678015,transparent:!0,opacity:.34,roughness:.12,metalness:.05,side:me,depthWrite:!1}),Xt=new B(new Q(.325,.325,.38,18,1,!0),Lt);Xt.position.y=3.31,Xt.userData.noShadow=!0,Gt.add(Xt);const jt=new Q(.009,.009,.39,6);for(let Wt=0;Wt<8;Wt++){const ue=Wt/8*Math.PI*2;Gt.add(C(jt,vt,{position:[Math.cos(ue)*.33,3.31,Math.sin(ue)*.33]}))}Gt.add(C(new Q(.16,.19,.1,12),Dt,{position:[0,3.16,0]}));const Ot=O({color:16772789,emissive:16765030,emissiveIntensity:.55,gradient:"soft3"}),te=new B(new Q(.145,.145,.24,10),Ot);te.position.y=3.31,te.userData.noShadow=!0,Gt.add(te),[-.07,0,.07].forEach(Wt=>{const ue=new B(new Ee(.15,.01,6,14),Dt);ue.rotation.x=Math.PI*.5,ue.position.y=3.31+Wt,ue.userData.noShadow=!0,Gt.add(ue)}),Gt.add(C(new Ee(.365,.022,8,22),ft,{outline:"hull",outlineThickness:.01,position:[0,3.51,0],rotation:[Math.PI*.5,0,0]}));const ne=C(new Me(.355,18,12,0,Math.PI*2,0,Math.PI*.52),ft,{outline:"hull",outlineThickness:.014,position:[0,3.51,0],scale:[1,.92,1]});Gt.add(ne),Gt.add(C(new Me(.055,10,8),ft,{outline:"hull",outlineThickness:.009,position:[0,3.86,0]})),Gt.add(C(new Q(.006,.013,.28,6),Ft,{position:[0,4.02,0]}));const fe=new at;fe.position.set(0,3.31,0);const X=new Ge({transparent:!0,depthWrite:!1,blending:ci,side:me,uniforms:{uIntensity:{value:.06},uColorCore:{value:new xt(16775121)},uColorEdge:{value:new xt(16763230)}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vNormalView = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform float uIntensity;
      uniform vec3 uColorCore;
      uniform vec3 uColorEdge;
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      void main() {
        // vUv.y = 1 at tip (near lens), 0 at far open mouth
        float axialFade = smoothstep(0.0, 0.82, vUv.y) * (1.0 - smoothstep(0.92, 1.0, vUv.y));
        float edgeSoft = pow(abs(dot(normalize(vNormalView), normalize(vViewDir))), 1.35);
        float alpha = axialFade * edgeSoft * uIntensity;
        vec3 col = mix(uColorEdge, uColorCore, smoothstep(0.35, 0.95, vUv.y));
        gl_FragColor = vec4(col, alpha);
      }
    `}),Rt=5.4,st=new li(.88,Rt,20,1,!0);st.translate(0,-Rt*.5,0);const pt=new B(st,X);pt.rotation.z=Math.PI*.5,pt.position.x=.14,pt.userData.noShadow=!0,fe.add(pt);const Ut=new B(st,X);Ut.rotation.z=-Math.PI*.5,Ut.position.x=-.14,Ut.userData.noShadow=!0,fe.add(Ut);const dt=new Xn({color:16774074,transparent:!0,opacity:.18,blending:ci,depthWrite:!1}),Et=new B(new Me(.34,14,12),dt);Et.userData.noShadow=!0,fe.add(Et),Gt.add(fe),n.add(Gt);let ie=0,se=0;const ee={setFlash(Wt){ie=gt.clamp(Number(Wt)||0,0,1)}};function ge(Wt,ue){const Re=Math.min(1,ue*8);se+=(ie-se)*Re,fe.rotation.y+=ue*(.45+se*1.65);const Be=.03+Math.sin(Wt*1.4)*.015;Ot.emissiveIntensity=.45+se*2.8,X.uniforms.uIntensity.value=se*.58+Be*.35,dt.opacity=.14+se*.65,Et.scale.setScalar(.85+se*.95),te.rotation.y=fe.rotation.y}return{group:n,lighthouseHooks:ee,updateLighthouse:ge}}function U2({isBlue:n=!1,withIce:t=!1,mats:e}){const i=new at,o=n?.52:.56,s=n?.36:.38,r=n?.26:.24,a=.026,l=n?e.blueCrate:e.whiteCrate;i.add(C(new G(o,a,s),l,{position:[0,a*.5,0]}));const c=new G(o,r-a,a),u=new G(a,r-a,s-a*2);[-1,1].forEach(m=>{i.add(C(c,l,{outline:"edges",edgeOpacity:.3,position:[0,a+(r-a)*.5,m*(s*.5-a*.5)]})),i.add(C(u,l,{outline:"edges",edgeOpacity:.3,position:[m*(o*.5-a*.5),a+(r-a)*.5,0]}))});const h=.026,f=.036;[-1,1].forEach(m=>{i.add(C(new G(o+.02,h,f),l,{outline:"edges",edgeOpacity:.34,position:[0,r-h*.5,m*(s*.5-f*.35)]})),i.add(C(new G(f,h,s-f*.8),l,{outline:"edges",edgeOpacity:.34,position:[m*(o*.5-f*.35),r-h*.5,0]}))});const p=new G(.026,r-.03,.026);if([-1,1].forEach(m=>{[-1,1].forEach(x=>{i.add(C(p,l,{position:[m*(o*.5-.008),r*.5,x*(s*.5-.008)]}))}),i.add(C(new G(.032,.042,.12),e.slotDark,{position:[m*(o*.5-.008),r-.068,0],castShadow:!1}))}),n&&[-.14,0,.14].forEach(m=>{[-1,1].forEach(x=>{i.add(C(new G(.022,r-.04,.016),l,{position:[m,r*.5,x*(s*.5+.004)]}))})}),t){const m=C(new G(o-.08,.075,s-.08),e.ice,{position:[0,.09,0],castShadow:!1});i.add(m)}return{mesh:i,height:r}}function N2(){const n=new at;n.name="fish_crates_and_baskets";const t={whiteCrate:O({color:J.crateWhite,gradient:"crisp4"}),blueCrate:O({color:J.crateBlue,gradient:"crisp4"}),slotDark:O({color:2509660,gradient:"soft3"}),ice:O({color:14481919,emissive:9167600,emissiveIntensity:.18,gradient:"soft3"})};function e(i,o,s,r){const a=new at;a.position.set(i,Z.PIER,o),a.rotation.y=s,r.forEach(l=>{const{mesh:c}=U2({isBlue:l.isBlue,withIce:!!l.withIce,mats:t});c.position.set(l.x,l.y,l.z),c.rotation.set(l.rx??0,l.ry??0,l.rz??0),a.add(c)}),n.add(a)}return e(-5.35,-4.55,.12,[{isBlue:!1,x:0,y:0,z:0,ry:.04},{isBlue:!1,x:.02,y:.24,z:-.01,ry:-.07},{isBlue:!1,x:-.01,y:.48,z:.02,ry:.09,withIce:!0},{isBlue:!0,x:.05,y:0,z:.48,ry:.18},{isBlue:!0,x:.04,y:.26,z:.49,ry:.05}]),e(-5.25,.15,-.08,[{isBlue:!0,x:0,y:0,z:0,ry:.03},{isBlue:!0,x:-.01,y:.26,z:.01,ry:-.08},{isBlue:!0,x:.01,y:.52,z:-.01,ry:.11},{isBlue:!1,x:-.04,y:0,z:-.45,ry:-.14},{isBlue:!1,x:-.02,y:.24,z:-.44,ry:.06,withIce:!0}]),e(-4.85,6.2,.24,[{isBlue:!1,x:0,y:0,z:0,ry:-.05},{isBlue:!1,x:.01,y:.24,z:.01,ry:.08,withIce:!0},{isBlue:!0,x:-.58,y:0,z:.1,ry:.22},{isBlue:!0,x:-.57,y:.26,z:.11,ry:.1},{isBlue:!1,x:-.22,y:0,z:.47,ry:.36}]),n}function z2(){const n=new at;n.name="drying_fishing_net_rack",n.position.set(-8.2,Z.PIER,8.8),n.rotation.y=.25;const t=O({color:9348011,gradient:"crisp4"}),e=O({color:J.rust,gradient:"soft3"}),i=O({color:16777215,map:yu(),transparent:!0,opacity:.88,side:me,depthWrite:!1,gradient:"soft3"}),o=O({color:J.ropeNatural,gradient:"soft3"}),s=2.48,r=1.72,a=.44,l=Math.atan2(a,r),c=Math.hypot(a,r);[-s*.5,s*.5].forEach(y=>{[-1,1].forEach(_=>{n.add(C(new Q(.055,.06,.026,8),e,{position:[y,.013,_*a]})),n.add(C(new Q(.024,.028,c,8),t,{outline:"hull",outlineThickness:.01,position:[y,r*.5,_*a*.5],rotation:[-_*l,0,0]}))}),n.add(C(new Q(.018,.018,a*1.25,8),e,{position:[y,.72,0],rotation:[Math.PI*.5,0,0]})),n.add(C(new Q(.036,.036,.09,8),e,{position:[y,r,0],rotation:[0,0,Math.PI*.5]}))}),n.add(C(new Q(.027,.027,s+.34,10),t,{outline:"hull",outlineThickness:.011,position:[0,r,0],rotation:[0,0,Math.PI*.5]})),n.add(C(new Q(.018,.018,s,8),e,{position:[0,.72,.24],rotation:[0,0,Math.PI*.5]}));const u=[];function h(y,_,w,M,T){const b=new ce(y,1,16,18),R=b.attributes.position;for(let z=0;z<R.count;z++){const F=R.getX(z),k=R.getY(z)+.5,V=(F+y*.5)/y,H=Math.sin(V*Math.PI*5+T)*.045,K=Math.sin(V*Math.PI)*.11;let tt,ct;if(k<.44){const yt=1-k/.44;tt=r-yt*(M+K),ct=-.055-yt*.22+H*yt}else if(k>.56){const yt=(k-.56)/.44;tt=r-yt*(w+K),ct=.055+yt*.26+H*yt}else{const yt=(k-.44)/.12*Math.PI;tt=r+Math.sin(yt)*.045,ct=-Math.cos(yt)*.055}R.setXYZ(z,F+_,Math.max(.14,tt),ct)}b.computeVertexNormals();const D=new Float32Array(R.array),L=new B(b,i);L.castShadow=!0,L.receiveShadow=!0,n.add(L),u.push({geo:b,basePos:D,phaseOffset:T})}h(1.42,-.38,1.32,1.18,.2),h(.92,.68,1.12,1.02,2.1);const p=[15755320,16107580,7328968,15235934,15899192,8379592].map(y=>O({color:y,gradient:"crisp4"})),m=new Me(.072,12,10),x=new Ee(.074,.012,6,12),g=[];function d(y,_,w,M,T){const E=new at,S=y.clone().add(_).multiplyScalar(.5);E.position.copy(S);const b=y.clone().sub(S),R=_.clone().sub(S),D=Yl(b,R,w,.015,18,6);E.add(C(D,o,{}));for(let L=0;L<M;L++){const z=(L+1)/(M+1),F=gt.lerp(b.x,R.x,z),k=gt.lerp(b.y,R.y,z)-4*z*(1-z)*w,V=gt.lerp(b.z,R.z,z),H=.85+L*7%4*.12,K=p[(L+Math.round(T*3))%p.length],tt=C(m,K,{outline:"hull",outlineThickness:.008,outlineOpacity:.72,position:[F,k-.02,V],scale:H});E.add(tt);const ct=C(x,o,{position:[F,k-.02,V],rotation:[0,Math.PI*.5,0],scale:H});E.add(ct)}n.add(E),g.push({pivot:E,phase:T})}d(new A(-1.24,1.66,.14),new A(1.24,1.64,.14),.58,6,.4),d(new A(.28,1.48,.22),new A(1.34,1.56,-.06),.44,4,1.8);function v(y,_){const w=.65+_*.55;for(const M of u){const T=M.geo.attributes.position,E=M.basePos;for(let S=0;S<T.count;S++){const b=E[S*3+0],R=E[S*3+1],D=E[S*3+2],L=gt.clamp((r-R)/1.35,0,1),z=L*L,F=Math.sin(y*2.3+b*2.8+R*1.9+M.phaseOffset)*.055+Math.sin(y*3.8-b*4.2+M.phaseOffset)*.02;T.setXYZ(S,b+F*.25*z*w,R+Math.abs(F)*.18*z,D+F*z*w)}T.needsUpdate=!0}for(const M of g)M.pivot.rotation.x=Math.sin(y*1.9+M.phase)*.07*w}return{group:n,updateNetRack:v}}function O2(){const n=new at;n.name="winch_and_davit_crane",n.position.set(-3.85,Z.PIER,-4.75);const t=O({color:4544611,gradient:"crisp4"}),e=O({color:J.rust,gradient:"soft3"}),i=O({color:J.rustDark,gradient:"soft3"}),o=O({color:3688786,gradient:"soft3"}),s=O({color:J.woodWarm,gradient:"soft3"});n.add(C(new G(.36,.036,.42),i,{outline:"edges",edgeOpacity:.45,position:[-.04,.018,0]})),[-.14,.14].forEach(d=>{n.add(C(new G(.24,.56,.035),e,{outline:"edges",edgeOpacity:.42,position:[-.1,.31,d]}))}),n.add(C(new G(.18,.06,.3),t,{position:[-.1,.14,0]})),n.add(C(new Q(.088,.088,.25,14),o,{position:[-.1,.42,0],rotation:[Math.PI*.5,0,0]})),[-.12,.12].forEach(d=>{n.add(C(new Q(.125,.125,.018,14),i,{position:[-.1,.42,d],rotation:[Math.PI*.5,0,0]}))});const r=new at;r.position.set(-.1,.42,.175),r.add(C(new Q(.14,.14,.024,16),t,{outline:"hull",outlineThickness:.009,rotation:[Math.PI*.5,0,0]}));const a=new G(.028,.036,.024);for(let d=0;d<12;d++){const v=d/12*Math.PI*2;r.add(C(a,i,{position:[Math.cos(v)*.148,Math.sin(v)*.148,0],rotation:[0,0,v]}))}n.add(r);const l=new at;l.position.set(-.1,.42,-.175),l.add(C(new Q(.022,.022,.06,8),t,{rotation:[Math.PI*.5,0,0]})),l.add(C(new G(.03,.24,.022),e,{position:[.06,.09,-.025],rotation:[0,0,-.58]})),l.add(C(new Q(.02,.02,.13,8),s,{outline:"hull",outlineThickness:.008,position:[.13,.18,-.09],rotation:[Math.PI*.5,0,0]})),n.add(l);const c=new He([new A(.06,.03,0),new A(.06,1.05,0),new A(.18,1.62,.02),new A(.52,1.94,.05),new A(.84,1.92,.06)]),u=C(new Ue(c,22,.044,10,!1),t,{outline:"hull",outlineThickness:.013,name:"davit_boom"});n.add(u),n.add(C(new Q(.068,.082,.22,10),e,{position:[.06,.14,0]}));const h=new A(.84,1.9,.06);n.add(C(new Q(.072,.072,.032,12),i,{outline:"hull",outlineThickness:.009,position:[h.x,h.y-.06,h.z],rotation:[Math.PI*.5,0,0]}));const f=new He([new A(-.08,.51,0),new A(.32,1.38,.03),new A(h.x,h.y-.02,h.z)]);n.add(C(new Ue(f,10,.009,5,!1),o,{}));const p=new at;p.position.set(h.x,h.y-.08,h.z);const m=.88;p.add(C(new Q(.008,.008,m,6),o,{position:[0,-m*.5,0]})),p.add(C(new Me(.052,10,8),e,{outline:"hull",outlineThickness:.009,position:[0,-m,0]}));const x=C(new Ee(.058,.015,7,14,Math.PI*1.45),t,{outline:"hull",outlineThickness:.008,position:[0,-m-.09,0],rotation:[0,.35,-Math.PI*.82]});p.add(x),n.add(p);function g(d,v){const y=.65+v*.45;p.rotation.z=Math.sin(d*1.48)*.085*y+Math.sin(d*2.6)*.025,p.rotation.x=Math.cos(d*1.15+.6)*.055*y}return{group:n,updateWinch:g}}function F2(){const n=new at;n.name="numbered_mooring_buoys";const t=O({color:J.rustDark,gradient:"soft3"}),e=O({color:J.ropeNatural,gradient:"soft3"}),i=O({color:3496033,gradient:"soft3"});function o(m,x,g,d){const v=new at,y=b2(m,g,d),_=O({color:16777215,map:y,gradient:"crisp4"}),w=C(new Me(x,18,14),_,{outline:"hull",outlineThickness:.012,scale:[1,.94,1]});return v.add(w),v.add(C(new Q(x*.24,x*.3,.04,10),t,{position:[0,x*.92,0]})),v.add(C(new Ee(x*.18,.014,6,12),t,{position:[0,x*1.02,0]})),v}const s=o("03",.235,"#ee7040","#f4f0e2");s.position.set(-4.55,Z.PIER+.22,5.25),s.rotation.set(.32,.65,-.24),n.add(s);const r=o("07",.205,"#f2a538","#f5f4ea");r.position.set(-4.15,Z.PIER+.192,5.45),r.rotation.set(-.28,-.45,.35),n.add(r);const a=new He([new A(-4.46,Z.PIER+.42,5.32),new A(-4.35,Z.PIER+.05,5.38),new A(-4.22,Z.PIER+.35,5.42),new A(-4.02,Z.PIER+.025,5.64),new A(-4.18,Z.PIER+.022,5.76)]);n.add(C(new Ue(a,22,.016,6,!1),e,{outline:"hull",outlineThickness:.006,outlineOpacity:.55}));const l=4.85,c=1.45,u=o("12",.295,"#e8643a","#f6f5eb");u.position.set(l,Z.WATER+.04,c),u.rotation.y=.85,n.add(u);const h=2.65,f=new B(new Q(.012,.015,h,6),i);f.position.set(0,-.25-h*.5,0),f.castShadow=!1,f.userData.noShadow=!0,u.add(f);function p(m){const x=ai(l,c,m),g=gu(l,c,m);u.position.y=Z.WATER+x+.03,u.rotation.z=-g.dx*1.15+Math.sin(m*1.1)*.05,u.rotation.x=g.dz*1.15+Math.cos(m*.9)*.05}return{group:n,updateFloatingBuoy:p}}function B2(){const n=new at;n.name="landing_nets_and_buckets";const t=O({color:13283458,gradient:"soft3"}),e=O({color:3360594,gradient:"soft3"}),i=O({color:10203320,gradient:"crisp4"}),o=O({color:16777215,map:yu(),transparent:!0,opacity:.84,side:me,depthWrite:!1,gradient:"soft3"}),s=O({color:J.crateBlue,gradient:"crisp4",side:me}),r=O({color:J.crateWhite,gradient:"crisp4",side:me}),a=O({color:9347755,gradient:"crisp4"}),l=O({color:8707540,transparent:!0,opacity:.72,gradient:"soft3"});function c(){const x=new at,g=1.62;x.add(C(new Q(.015,.018,g,8),t,{outline:"hull",outlineThickness:.007,position:[0,g*.5,0]})),x.add(C(new Q(.02,.02,.24,8),e,{position:[0,.13,0]}));const d=.22,v=C(new Ee(d,.012,7,18),i,{outline:"hull",outlineThickness:.007,position:[0,g+d-.01,0],scale:[.88,1.08,1]});x.add(v);const y=new Q(d*.94,.055,.36,14,4,!0),_=new B(y,o);return _.position.set(0,g+d-.06,.15),_.rotation.x=Math.PI*.5+.32,_.scale.set(.88,1,1.05),_.castShadow=!1,x.add(_),x}function u(x){const g=new at,d=x?s:r,v=.29;g.add(C(new Q(.155,.122,v,16,1,!0),d,{outline:"hull",outlineThickness:.009,position:[0,v*.5,0]}));const y=new B(new zn(.122,14),d);if(y.rotation.x=-Math.PI*.5,y.position.y=.008,g.add(y),g.add(C(new Ee(.156,.012,6,18),d,{position:[0,v,0],rotation:[Math.PI*.5,0,0]})),g.add(C(new Ee(.16,.006,6,16,Math.PI),a,{position:[0,v-.01,0],rotation:[.95,.4,0]})),x){const _=new B(new zn(.142,14),l);_.rotation.x=-Math.PI*.5,_.position.y=v*.68,_.userData.noShadow=!0,g.add(_)}return g}const h=c();h.position.set(-5.66,Z.PIER,-.45),h.rotation.order="ZYX",h.rotation.set(.03,Math.PI*.5+.12,.095),n.add(h);const f=c();f.position.set(-5.84,Z.PIER,.85),f.rotation.order="ZYX",f.rotation.set(-.03,Math.PI*.5-.1,.095),n.add(f);const p=u(!0);p.position.set(-5.68,Z.PIER,-.62),p.rotation.y=.6,n.add(p);const m=u(!1);return m.position.set(-5.86,Z.PIER,1.08),m.rotation.y=-.9,n.add(m),n}function k2(){const n=new at;n.name="faded_harbor_sign",n.position.set(1.65,Z.PIER,5.65),n.rotation.y=.28;const t=O({color:9347240,gradient:"crisp4"}),e=O({color:J.rust,gradient:"soft3"}),i=O({color:12372430,gradient:"crisp4"}),o=O({color:16777215,map:ev(),gradient:"soft3"});[-.32,.32].forEach(l=>{n.add(C(new Q(.048,.058,.09,8),e,{position:[l,.045,0]})),n.add(C(new Q(.022,.025,1.46,8),t,{outline:"hull",outlineThickness:.009,position:[l,.73,0]})),n.add(C(new Q(.027,.029,.22,8),e,{position:[l,.19,0]}))});const s=new G(.98,.74,.032),a=C(s,[i,i,i,i,o,i],{outline:"both",outlineThickness:.01,edgeAngle:30,edgeOpacity:.45,position:[0,1.12,.022],name:"harbor_sign_panel"});return n.add(a),[.92,1.32].forEach(l=>{n.add(C(new G(.78,.035,.022),e,{position:[0,l,-.006]}))}),n}function G2(){const n=new at;n.name="windsock_and_pennant";const t=O({color:13819875,gradient:"crisp4"}),e=O({color:J.rust,gradient:"soft3"}),i=O({color:4940398,gradient:"soft3"}),o=new at;o.name="breakwater_windsock",o.position.set(-2.55,Z.BREAKWATER,-8.35),o.add(C(new Q(.085,.095,.04,8),e,{position:[0,.02,0]}));const s=Math.atan2(-.415,-.91),r=new at;r.rotation.set(.04,0,.085);const a=2.82;r.add(C(new Q(.02,.036,a,10),t,{outline:"hull",outlineThickness:.01,position:[0,a*.5,0]})),r.add(C(new Me(.034,8,8),e,{position:[0,a+.02,0]}));const l=new at;l.position.set(0,a-.12,0),l.rotation.y=s;const c=.135;l.add(C(new Ee(c,.01,6,16),i,{position:[.16,0,0],rotation:[0,Math.PI*.5,0]})),[0,Math.PI*2/3,Math.PI*4/3].forEach(R=>{const D=new He([new A(0,0,0),new A(.16,Math.cos(R)*c,Math.sin(R)*c)]);l.add(new B(new Ue(D,4,.005,4,!1),i))});const u=1.08,h=new Q(.062,c,u,16,16,!0);h.rotateZ(-Math.PI*.5),h.translate(.16+u*.5,0,0);const f=new Float32Array(h.attributes.position.array),p=O({color:16777215,map:T2(),side:me,gradient:"crisp4"}),m=C(h,p,{outline:"hull",outlineThickness:.009,outlineOpacity:.65,name:"windsock_fabric"});l.add(m),r.add(l),o.add(r),n.add(o);const x=new at;x.name="south_pier_pennant_flag",x.position.set(2.2,Z.PIER,11.4),x.add(C(new Q(.055,.065,.036,8),e,{position:[0,.018,0]}));const g=new at;g.rotation.set(.025,0,.05);const d=2.02;g.add(C(new Q(.016,.024,d,8),t,{outline:"hull",outlineThickness:.009,position:[0,d*.5,0]})),g.add(C(new Me(.032,10,8),O({color:15910482,gradient:"crisp4"}),{position:[0,d+.02,0]}));const v=.72,y=.34,_=new ce(v,y,16,6),w=_.attributes.position;for(let R=0;R<w.count;R++){const D=w.getX(R)+v*.5,L=w.getY(R),z=D/v,F=L*(1-z*.92);w.setXYZ(R,D+.025,F,0)}_.computeVertexNormals();const M=new Float32Array(w.array),T=O({color:16777215,map:E2(),side:me,gradient:"crisp4"}),E=new at;E.position.set(0,d-.22,0),E.rotation.y=s;const S=new B(_,T);S.castShadow=!0,S.receiveShadow=!0,E.add(S),g.add(E),x.add(g),n.add(x);function b(R,D){const L=.72+D*.55+Math.sin(R*.85)*.14;l.rotation.y=s+Math.sin(R*1.15)*.14*L,l.rotation.z=-.09+Math.sin(R*1.7+.5)*.065*L;const z=h.attributes.position;for(let k=0;k<z.count;k++){const V=f[k*3+0],H=f[k*3+1],K=f[k*3+2],tt=gt.clamp((V-.16)/u,0,1),ct=tt*tt,yt=Math.sin(R*7.2-tt*6.5)*.085*ct*L,Bt=Math.cos(R*5.6-tt*5.2)*.045*ct*L-.06*ct/Math.max(.6,L);z.setXYZ(k,V,H+Bt,K+yt)}z.needsUpdate=!0,E.rotation.y=s+Math.sin(R*1.45+1.1)*.16*L;const F=_.attributes.position;for(let k=0;k<F.count;k++){const V=M[k*3+0],H=M[k*3+1],K=gt.clamp((V-.025)/v,0,1),tt=(Math.sin(R*8.6-K*7.8)*.075+Math.sin(R*13-K*11.5)*.022)*Math.pow(K,1.35)*L,ct=Math.cos(R*6.4-K*6)*.018*K*L;F.setXYZ(k,V,H+ct,tt)}F.needsUpdate=!0}return{group:n,updateWindProps:b}}function M0(n,t,e){const i=new Cn,o=n*.5,s=t*.5;return i.moveTo(-o+e,-s),i.lineTo(o-e,-s),i.quadraticCurveTo(o,-s,o,-s+e),i.lineTo(o,s-e),i.quadraticCurveTo(o,s,o-e,s),i.lineTo(-o+e,s),i.quadraticCurveTo(-o,s,-o,s-e),i.lineTo(-o,-s+e),i.quadraticCurveTo(-o,-s,-o+e,-s),i}function w0({length:n,height:t,depth:e,withSticker:i=!1,withCharm:o=!1,mats:s}){const r=new at,a=.016,l=.018,c=new Q(.014,.016,a,8);[-1,1].forEach(y=>{[-1,1].forEach(_=>{r.add(C(c,s.trim,{position:[y*(n*.34),a*.5,_*(e*.34)]}))})});const u=M0(n-l*2,t-l*2,.036),h=new In(u,{depth:e-l*2,bevelEnabled:!0,bevelThickness:l,bevelSize:l,bevelSegments:2,curveSegments:8});h.center();const f=a+t*.5,p=C(h,s.silver,{outline:"hull",outlineThickness:.011,outlineOpacity:.78,position:[0,f,0]});r.add(p);const m=M0(n-.008,t-.008,.044),x=new In(m,{depth:.018,bevelEnabled:!1,curveSegments:8});x.center(),r.add(C(x,s.trim,{position:[0,f,0],scale:[1.008,1.008,1]}));const g=t>.27?3:2;for(let y=0;y<g;y++){const _=f+(y-(g-1)*.5)*t*.27;[-1,1].forEach(w=>{r.add(C(new G(n*.76,.016,.01),s.silverHighlight,{outline:"edges",edgeOpacity:.25,position:[0,_,w*(e*.5+.003)]}))})}const d=new G(.056,.056,.056);[-1,1].forEach(y=>{[-1,1].forEach(_=>{[-1,1].forEach(w=>{r.add(C(d,s.trim,{position:[y*(n*.5-.022),f+_*(t*.5-.022),w*(e*.5-.022)]}))})})}),[-n*.27,n*.27].forEach(y=>{r.add(C(new G(.046,.024,.052),s.chrome,{outline:"edges",edgeOpacity:.45,position:[y,a+t+.004,0]}))});const v=new He([new A(-.075,a+t,0),new A(-.068,a+t+.056,0),new A(.068,a+t+.056,0),new A(.075,a+t,0)]);if(r.add(C(new Ue(v,12,.012,6,!1),s.trim,{outline:"hull",outlineThickness:.006})),[-1,1].forEach(y=>{r.add(C(new Ee(.016,.004,5,10),s.chrome,{position:[y*(n*.5+.008),f+t*.24,0],rotation:[0,Math.PI*.5,0]}))}),i){const y=new B(new zn(.034,18),s.sticker);y.position.set(n*.23,f+.042,e*.5+.007),y.rotation.z=-.18,y.userData.noShadow=!0,r.add(y)}if(o){const y=C(new G(.036,.054,.008),s.charmTag,{position:[.07,a+t+.015,.038],rotation:[.35,.25,-.2]});r.add(y)}return r}function W2(){const n=new at;n.name="instrument_hard_cases";const t={silver:O({color:J.caseSilver,gradient:"crisp4"}),silverHighlight:O({color:14673899,gradient:"crisp4"}),trim:O({color:J.caseDarkTrim,gradient:"crisp4"}),chrome:O({color:15660536,gradient:"crisp4"}),sticker:new Xn({map:A2(),transparent:!0,depthWrite:!1}),charmTag:O({color:16769146,gradient:"soft3"})},e=Mr.case1,i=w0({length:.68,height:.31,depth:.21,withSticker:!0,mats:t});i.name="instrument_case_1",i.position.set(e.x,Z.PIER,e.z),i.rotation.y=e.rotY,n.add(i);const o=Mr.case2,s=w0({length:.46,height:.24,depth:.175,withCharm:!0,mats:t});return s.name="instrument_case_2",s.position.set(o.x,Z.PIER,o.z),s.rotation.y=o.rotY,n.add(s),n}function Ro(n,t,e,i){const s=t*8/(Math.PI*2),r=s-Math.floor(s),a=Math.sin(r*Math.PI),l=e*n*(1-.042*a*n*n),c=i*(1-Math.pow(n,1.82))+.012*a*n*(1-n*.55);return{x:Math.cos(t)*l,y:c,z:Math.sin(t)*l}}function H2(){const n=Mr.umbrella,t=new at;t.name="transparent_vinyl_umbrella",t.position.set(n.x,Z.PIER,n.z),t.rotation.y=n.rotY;const e=.54,i=.24,o=.65,s=Math.atan2(o,e),r=e*Math.sin(s)+.012,a=new at;a.position.set(-.09,r,0),a.rotation.z=-s;const l=8,u=l*4,h=9,f=[],p=[],m=[];for(let j=0;j<=h;j++){const lt=j/h;for(let rt=0;rt<=u;rt++){const ut=rt/u*Math.PI*2,Mt=Ro(lt,ut,e,i);f.push(Mt.x,Mt.y,Mt.z),p.push(rt/u,lt)}}for(let j=0;j<h;j++)for(let lt=0;lt<u;lt++){const rt=j*(u+1)+lt,ut=rt+1,Mt=rt+(u+1),$t=Mt+1;m.push(rt,Mt,ut),m.push(ut,Mt,$t)}const x=new we;x.setAttribute("position",new qt(f,3)),x.setAttribute("uv",new qt(p,2)),x.setIndex(m),x.computeVertexNormals();const g=new Ge({transparent:!0,depthWrite:!1,side:me,uniforms:{uTime:{value:0},uBaseColor:{value:new xt(15137023)},uRimColor:{value:new xt(16777215)},uSunColor:{value:new xt(16774348)},uSunDir:{value:new A(.55,.68,-.48).normalize()},uOpacity:{value:.34}},vertexShader:`
      varying vec3 vWorldNormal;
      varying vec3 vWorldPos;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform vec3 uBaseColor;
      uniform vec3 uRimColor;
      uniform vec3 uSunColor;
      uniform vec3 uSunDir;
      uniform float uOpacity;
      varying vec3 vWorldNormal;
      varying vec3 vWorldPos;
      varying vec2 vUv;

      void main() {
        vec3 N = normalize(vWorldNormal);
        if (!gl_FrontFacing) N = -N;
        vec3 V = normalize(cameraPosition - vWorldPos);
        float ndotv = abs(dot(N, V));
        float fresnel = pow(1.0 - ndotv, 2.1);

        // Anime cel-stepped warm golden sunlight specular band on clear vinyl
        vec3 Hvec = normalize(uSunDir + V);
        float spec = pow(max(dot(N, Hvec), 0.0), 34.0);
        float celSpec = smoothstep(0.32, 0.48, spec);

        // Delicate white translucent hem piping line at outer edge
        float hemBorder = smoothstep(0.92, 0.99, vUv.y);

        vec3 col = mix(uBaseColor, uRimColor, fresnel * 0.85 + hemBorder * 0.5);
        col = mix(col, uSunColor, celSpec * 0.75);
        float alpha = clamp(uOpacity + fresnel * 0.36 + celSpec * 0.28 + hemBorder * 0.22, 0.22, 0.82);

        gl_FragColor = vec4(col, alpha);
      }
    `}),d=new B(x,g);d.name="umbrella_clear_canopy",d.renderOrder=4,d.castShadow=!1,d.receiveShadow=!1,d.userData.noShadow=!0,a.add(d);const v=O({color:12767446,gradient:"crisp4"}),y=O({color:16251900,gradient:"crisp4"}),_=i+.09,w=-o+.14,M=_-w;a.add(C(new Q(.008,.009,M,8),y,{outline:"hull",outlineThickness:.005,position:[0,(_+w)*.5,0]})),a.add(C(new Q(.006,.015,.09,8),y,{position:[0,i+.055,0]}));const T=.01;a.add(C(new Q(.018,.018,.036,10),y,{position:[0,T,0]}));const E=.068,S=[];S.push(new A(0,w+.02,0)),S.push(new A(0,-o+E,0));for(let j=1;j<=10;j++){const lt=Math.PI+j/10*Math.PI,rt=-o+E+Math.sin(lt)*E,ut=E+Math.cos(lt)*E;S.push(new A(0,rt,ut))}S.push(new A(0,-o+E+.036,E*2));const b=new He(S);a.add(C(new Ue(b,18,.014,8,!1),y,{outline:"hull",outlineThickness:.006}));for(let j=0;j<l;j++){const lt=j/l*Math.PI*2,rt=[];for(let Gt=0;Gt<=6;Gt++){const ht=Ro(Gt/6,lt,e,i);rt.push(new A(ht.x,ht.y-.004,ht.z))}const ut=new He(rt);a.add(C(new Ue(ut,10,.0045,5,!1),v,{castShadow:!0,receiveShadow:!1}));const Mt=rt[rt.length-1];a.add(C(new Me(.009,6,6),y,{position:[Mt.x,Mt.y,Mt.z],castShadow:!1}));const $t=Ro(.52,lt,e,i),Nt=new He([new A(0,T,0),new A($t.x,$t.y-.006,$t.z)]);a.add(C(new Ue(Nt,4,.0038,4,!1),v,{castShadow:!1}))}const R=38,D=new Me(.013,8,7),L=new Ke({color:16055807,emissive:16771768,emissiveIntensity:.42,roughness:.06,metalness:.15,transparent:!0,opacity:.88}),z=new ui(D,L,R);z.name="umbrella_3d_raindrops",z.renderOrder=5,z.castShadow=!1,z.receiveShadow=!1,z.userData.noShadow=!0;const F=uo(314159),k=new De,V=.015,H=new A,K=new A,tt=new A,ct=new A,yt=new A(0,1,0);for(let j=0;j<R;j++){const lt=.22+Math.pow(F(),.72)*.75,rt=F()*Math.PI*2,ut=Ro(lt,rt,e,i),Mt=Ro(Math.min(1,lt+V),rt,e,i),$t=Ro(lt,rt+V,e,i);H.set(ut.x,ut.y,ut.z),K.set(Mt.x-ut.x,Mt.y-ut.y,Mt.z-ut.z),tt.set($t.x-ut.x,$t.y-ut.y,$t.z-ut.z),ct.crossVectors(tt,K).normalize(),ct.y<0&&ct.negate();const Nt=.65+F()*.85;k.position.copy(H).addScaledVector(ct,.005*Nt),k.quaternion.setFromUnitVectors(yt,ct),k.scale.set(Nt,Nt*.62,Nt*(1+F()*.28)),k.updateMatrix(),z.setMatrixAt(j,k.matrix)}z.instanceMatrix.needsUpdate=!0,a.add(z),t.add(a);function Bt(j,lt){L.emissiveIntensity=(.34+Math.sin(j*2.4)*.1)*(.65+lt*.45),g.uniforms.uTime.value=j}return{group:t,updateUmbrella:Bt}}function V2(){const n=new at;n.name="harbor_props";const t=R2();n.add(t);const{group:e,animatedWaterRopes:i}=I2();n.add(e);const{group:o,lampBulbs:s}=D2();n.add(o);const{group:r,lighthouseHooks:a,updateLighthouse:l}=L2();n.add(r),n.add(N2());const{group:c,updateNetRack:u}=z2();n.add(c);const{group:h,updateWinch:f}=O2();n.add(h);const{group:p,updateFloatingBuoy:m}=F2();n.add(p),n.add(B2()),n.add(k2());const{group:x,updateWindProps:g}=G2();n.add(x),n.add(W2());const{group:d,updateUmbrella:v}=H2();n.add(d),Nr(n,!0,!0);function y(_,w=.016,M={}){const T=Math.min(Math.max(w||.016,.001),.1),E=M?.rainIntensity??1,S=M?.windStrength??M?.wind??.85+E*.25,b=M?.cloudFactor??M?.sunIntensity??M?.sun??1;l(_,T),u(_,S),f(_,S),m(_),g(_,S),v(_,b);for(const D of i){const L=ai(D.xRef,D.zRef,_),z=D.geo.attributes.position,F=D.basePositions,k=Math.sin(_*1.65+D.phase)*.045+L*.35,V=Math.cos(_*1.35+D.phase)*.05;for(let H=0;H<z.count;H++){const K=F[H*3+0],tt=F[H*3+1],ct=F[H*3+2];if(tt<1.45){const yt=gt.clamp((1.45-tt)/1.8,0,1),Bt=yt*yt;z.setXYZ(H,K+k*Bt,tt+L*.22*Bt,ct+V*Bt)}}z.needsUpdate=!0}const R=gt.clamp(1.25-b*.3,.75,1.35);for(const D of s){const L=.92+Math.sin(_*1.8+D.phase)*.08;D.bulbMat.emissiveIntensity=.78*R*L,D.haloMat.opacity=.2*R*L}}return{group:n,lighthouseHooks:a,update:y}}const Jn=new A(.55,.68,-.48).normalize(),Uo=new _t(-.91,.415).normalize();function ho(n,{skipReflection:t=!1,skipOutline:e=!0,noShadow:i=!0}={}){return n.traverse(o=>{e&&(o.userData.skipOutline=!0),i&&(o.userData.noShadow=!0),t&&(o.userData.skipReflection=!0),o.isMesh&&i&&(o.castShadow=!1,o.receiveShadow=!1)}),n}function X2(){const n=new Me(120,48,32),t=new Ge({side:gn,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uSunDir:{value:Jn.clone()},uCloudFactor:{value:1},uWarmthBoost:{value:0},uHorizonColor:{value:new xt(16186879)},uMidColor:{value:new xt(13036794)},uZenithColor:{value:new xt(9885682)},uBelowColor:{value:new xt(14480635)},uSunHaloColor:{value:new xt(16773572)},uSunCoreColor:{value:new xt(16776690)}},vertexShader:`
      varying vec3 vWorldDir;
      void main() {
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform float uCloudFactor;
      uniform float uWarmthBoost;
      uniform vec3 uHorizonColor;
      uniform vec3 uMidColor;
      uniform vec3 uZenithColor;
      uniform vec3 uBelowColor;
      uniform vec3 uSunHaloColor;
      uniform vec3 uSunCoreColor;
      varying vec3 vWorldDir;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      float noise2(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash21(i);
        float b = hash21(i + vec2(1.0, 0.0));
        float c = hash21(i + vec2(0.0, 1.0));
        float d = hash21(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float amp = 0.5;
        for (int i = 0; i < 3; i++) {
          v += amp * noise2(p);
          p = p * 2.08 + vec2(13.1, 7.7);
          amp *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 dir = normalize(vWorldDir);
        float h = dir.y;

        // High-key anime watercolor vertical gradient
        vec3 col;
        if (h >= 0.0) {
          float tMid = smoothstep(0.0, 0.34, pow(max(h, 0.0001), 0.78));
          float tZen = smoothstep(0.26, 0.90, h);
          col = mix(uHorizonColor, uMidColor, tMid);
          col = mix(col, uZenithColor, tZen);
        } else {
          col = mix(uHorizonColor, uBelowColor, smoothstep(0.0, -0.35, h));
        }

        // Subtle high-altitude anime gouache cirrus veil
        if (h > 0.04) {
          vec2 skyUv = dir.xz / (h + 0.32) * 1.15 + vec2(uTime * 0.008, -uTime * 0.004);
          float wisp = fbm(skyUv * 1.45);
          float veil = smoothstep(0.46, 0.80, wisp) * smoothstep(0.04, 0.25, h) * smoothstep(0.95, 0.35, h);
          col = mix(col, vec3(0.97, 0.995, 1.0), veil * 0.26);
        }

        // Luminous warm sunshower halo & veiled sun bloom
        float sunDot = max(dot(dir, normalize(uSunDir)), 0.0001);
        float lightMod = mix(0.86, 1.08, clamp((uCloudFactor - 0.84) / 0.22, 0.0, 1.0)) + uWarmthBoost * 0.14;

        float broadScatter = pow(sunDot, 3.0) * 0.22 * lightMod;
        float midHalo = pow(sunDot, 14.0) * 0.34 * lightMod;
        float innerBloom = pow(sunDot, 72.0) * 0.32 * lightMod;
        float sunDisc = smoothstep(0.9945, 0.9992, sunDot) * 0.45;

        col = mix(col, uSunHaloColor, clamp(broadScatter + midHalo, 0.0, 0.62));
        col += uSunCoreColor * (innerBloom * 0.42 + sunDisc * 0.55);

        // Airy sunshower horizon luminance band
        float horizonGlow = exp(-abs(h) * 12.0) * 0.16;
        col = mix(col, uHorizonColor, horizonGlow);

        // Gentle atmospheric response to passing cloud cover
        col *= mix(0.95, 1.03, clamp((uCloudFactor - 0.84) / 0.22, 0.0, 1.0));

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),e=new B(n,t);return e.name="SkyDome",e.renderOrder=-10,ho(e,{skipReflection:!1,skipOutline:!0,noShadow:!0}),{mesh:e,material:t}}function Y2(n){const t=new at;t.name="DriftingThinClouds";const e=new ce(1,1,8,8);e.rotateX(-Math.PI/2);const i=e.attributes.position;for(let h=0;h<i.count;h++){const f=i.getX(h),p=i.getZ(h),m=f*f+p*p;i.setY(h,Math.max(0,.25-m)*.45)}e.computeVertexNormals();const o=`
    varying vec2 vUv;
    varying vec3 vWorldNormal;
    varying vec3 vWorldPos;
    void main() {
      vUv = uv;
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vWorldPos = wp.xyz;
      vWorldNormal = normalize(mat3(modelMatrix) * normal);
      gl_Position = projectionMatrix * viewMatrix * wp;
    }
  `,s=`
    uniform float uTime;
    uniform float uSeed;
    uniform float uOpacity;
    uniform float uEdgeFade;
    uniform vec3 uSunDir;
    uniform vec3 uLitColor;
    uniform vec3 uShadeColor;
    varying vec2 vUv;
    varying vec3 vWorldNormal;
    varying vec3 vWorldPos;

    float hash21(vec2 p) {
      p = fract(p * vec2(234.34, 435.345));
      p += dot(p, p + 34.23);
      return fract(p.x * p.y);
    }

    float noise2(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
        mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
        f.y
      );
    }

    float fbm(vec2 p) {
      float v = 0.0;
      float a = 0.52;
      for (int i = 0; i < 4; i++) {
        v += a * noise2(p);
        p = p * 2.03 + vec2(9.2, 5.7);
        a *= 0.48;
      }
      return v;
    }

    void main() {
      vec2 p = vUv * 2.0 - 1.0;
      float r = length(p * vec2(1.0, 1.12));
      if (r > 1.0) discard;

      // Soft multi-lobe stylized watercolor cloud density
      vec2 nUv = p * 1.9 + vec2(uSeed * 7.3, uSeed * 4.1) + vec2(uTime * 0.014, -uTime * 0.008);
      float n1 = fbm(nUv);
      float n2 = fbm(nUv * 1.9 - vec2(uTime * 0.01, 0.0));

      float radial = 1.0 - smoothstep(0.16, 0.96, r);
      float density = radial * (0.48 + 0.72 * n1 + 0.25 * n2);
      // Soft painterly threshold with wispy watercolor edges
      float alpha = smoothstep(0.24, 0.68, density);

      // Prevent razor edge-on artifacts when viewed purely horizontally
      vec3 viewDir = normalize(cameraPosition - vWorldPos);
      float viewSoft = smoothstep(0.04, 0.22, abs(dot(normalize(vWorldNormal), viewDir)));

      // Sunlit cream-gold silver lining on sun-facing flank, pale cyan-white in belly
      vec2 sun2 = normalize(uSunDir.xz);
      float sunSide = clamp(dot(normalize(p + vec2(0.0001)), sun2) * 0.5 + 0.5, 0.0, 1.0);
      float silverRim = smoothstep(0.28, 0.62, density) * (1.0 - smoothstep(0.58, 0.92, density));
      float shadeMix = clamp(sunSide * 0.62 + n1 * 0.35 + silverRim * 0.38, 0.0, 1.0);
      vec3 col = mix(uShadeColor, uLitColor, shadeMix);
      // Slight warm translucent rim where sunlight thins through cloud edge
      col += vec3(0.07, 0.055, 0.025) * silverRim * (0.45 + 0.55 * sunSide);

      float finalAlpha = alpha * uOpacity * uEdgeFade * (0.35 + 0.65 * viewSoft);
      if (finalAlpha < 0.005) discard;

      gl_FragColor = vec4(col, finalAlpha);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }
  `,r=[{x:14,y:16,z:-11.5,rx:14.5,rz:9.5,opacity:.46,speed:.62},{x:-10.5,y:17.2,z:-.5,rx:16,rz:10.5,opacity:.48,speed:.56},{x:28,y:15.2,z:-18,rx:13.5,rz:9,opacity:.44,speed:.66},{x:-6,y:14.4,z:-16,rx:15,rz:9.2,opacity:.42,speed:.52},{x:4.5,y:18.2,z:4.5,rx:16.5,rz:10,opacity:.4,speed:.48},{x:-20,y:15.8,z:14,rx:14,rz:9,opacity:.45,speed:.58},{x:18.5,y:18.9,z:16.5,rx:15.5,rz:10.2,opacity:.38,speed:.46},{x:-24,y:14,z:-22,rx:13,rz:8.8,opacity:.44,speed:.54},{x:8,y:19.3,z:-25,rx:16,rz:9.8,opacity:.36,speed:.44}],a=[];r.forEach((h,f)=>{const p=new at;p.position.set(h.x,h.y,h.z),p.rotation.y=(n()-.5)*.55;const m=[];[{ox:0,oy:0,oz:0,sx:h.rx,sz:h.rz,opMul:1,tiltX:0,tiltZ:0},{ox:(n()-.5)*2.4,oy:.42,oz:(n()-.5)*1.8,sx:h.rx*.72,sz:h.rz*.72,opMul:.74,tiltX:(n()-.5)*.14,tiltZ:(n()-.5)*.14}].forEach((g,d)=>{const v=new Ge({transparent:!0,depthWrite:!1,side:me,uniforms:{uTime:{value:0},uSeed:{value:f*3.17+d*1.73+n()*5},uOpacity:{value:h.opacity*g.opMul},uEdgeFade:{value:1},uSunDir:{value:Jn.clone()},uLitColor:{value:new xt(16776694)},uShadeColor:{value:new xt(14152187)}},vertexShader:o,fragmentShader:s}),y=new B(e,v);y.position.set(g.ox,g.oy,g.oz),y.scale.set(g.sx,1,g.sz),y.rotation.set(g.tiltX,(n()-.5)*.4,g.tiltZ),y.renderOrder=-4,p.add(y),m.push(v)}),ho(p,{skipReflection:!1,skipOutline:!0,noShadow:!0}),t.add(p),a.push({group:p,layers:m,x:h.x,y:h.y,z:h.z,rx:h.rx,rz:h.rz,opacity:h.opacity,speed:h.speed})});const l=34;let c=.98;function u(h,f){let p=0;for(let g=0;g<a.length;g++){const d=a[g];d.x+=Uo.x*d.speed*f,d.z+=Uo.y*d.speed*f,d.x<-l&&(d.x+=l*2),d.x>l&&(d.x-=l*2),d.z<-l&&(d.z+=l*2),d.z>l&&(d.z-=l*2),d.group.position.set(d.x,d.y+Math.sin(h*.25+g)*.14,d.z);const v=Math.max(Math.abs(d.x),Math.abs(d.z)),y=1-gt.smoothstep(v,25.5,l);for(let b=0;b<d.layers.length;b++)d.layers[b].uniforms.uTime.value=h,d.layers[b].uniforms.uEdgeFade.value=y;const _=(d.y-Z.PIER)/Jn.y,w=Jn.x*_,M=Jn.z*_,T=(d.x-w)/(d.rx*.56),E=(d.z-M)/(d.rz*.56),S=T*T+E*E;S<3.6&&(p+=Math.exp(-S*.9)*d.opacity*y)}const m=Math.sin(h*.19)*.022+Math.cos(h*.09+1.1)*.016,x=gt.clamp(1.045-p*.42+m,.84,1.06);return c=gt.lerp(c,x,Math.min(1,f*1.4)),c}return{group:t,update:u}}function Z2(n){const t=new at;t.name="GoldenGodRays";const e=new A(0,1,0),i=new Yn().setFromUnitVectors(e,Jn),o=`
    varying vec2 vUv;
    varying vec3 vWorldPos;
    varying vec3 vWorldNormal;
    void main() {
      vUv = uv;
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vWorldPos = wp.xyz;
      vWorldNormal = normalize(mat3(modelMatrix) * normal);
      gl_Position = projectionMatrix * viewMatrix * wp;
    }
  `,s=`
    uniform float uTime;
    uniform float uPhase;
    uniform float uIntensity;
    uniform vec3 uColorTop;
    uniform vec3 uColorBottom;
    varying vec2 vUv;
    varying vec3 vWorldPos;
    varying vec3 vWorldNormal;

    void main() {
      // Smooth longitudinal fade (no harsh top or floor cutoffs)
      float vFade = smoothstep(0.0, 0.24, vUv.y) * smoothstep(1.0, 0.14, vUv.y);

      // Soft view-dependent Fresnel cylinder edge softness (zero card edges from any orbit angle!)
      vec3 viewDir = normalize(cameraPosition - vWorldPos);
      float ndv = abs(dot(normalize(vWorldNormal), viewDir));
      float fresnelSoft = pow(clamp(ndv, 0.0001, 1.0), 1.85);

      // Delicate striped ray substructure shifting slowly as clouds drift
      float a = vUv.x * 6.2831853;
      float s1 = 0.5 + 0.5 * sin(a * 4.0 + uTime * 0.26 + uPhase);
      float s2 = 0.5 + 0.5 * sin(a * 7.0 - uTime * 0.18 + uPhase * 1.7);
      float rays = 0.62 + 0.26 * s1 + 0.14 * s2;

      // Subtle breathing shimmer
      float pulse = 0.90 + 0.10 * sin(uTime * 0.55 + uPhase);

      vec3 col = mix(uColorBottom, uColorTop, smoothstep(0.1, 0.85, vUv.y));
      float alpha = vFade * fresnelSoft * rays * pulse * uIntensity;
      if (alpha < 0.002) discard;

      gl_FragColor = vec4(col, alpha);
      #include <colorspace_fragment>
    }
  `,r=[{name:"BeamWarehouseHighWindow",anchor:new A(-7.55,2.05,-1.15),length:8.6,topR:.42,bottomR:.78,baseIntensity:.092},{name:"BeamWarehouseShutter",anchor:new A(-7.15,1.85,-.55),length:8,topR:.48,bottomR:.88,baseIntensity:.084},{name:"BeamBoat1Cabin",anchor:new A(-2.65,.85,1.42),length:9.2,topR:.44,bottomR:.8,baseIntensity:.082},{name:"BeamBoat2Cabin",anchor:new A(-2.61,.85,-2.78),length:9.2,topR:.44,bottomR:.8,baseIntensity:.078},{name:"BeamBoardingSteps",anchor:new A(-.65,.78,4.45),length:12.2,topR:.88,bottomR:1.52,baseIntensity:.048},{name:"BeamHarborWater",anchor:new A(3.4,.15,1.6),length:13.8,topR:1.25,bottomR:2.15,baseIntensity:.044},{name:"BeamBreakwater",anchor:new A(3.2,1.45,-7.8),length:13.2,topR:1.12,bottomR:1.92,baseIntensity:.042}],a=[];r.forEach((_,w)=>{const M=new Q(_.topR,_.bottomR,_.length,20,1,!0),T=new Ge({transparent:!0,depthWrite:!1,blending:ci,side:me,uniforms:{uTime:{value:0},uPhase:{value:w*1.37+n()*2},uIntensity:{value:_.baseIntensity},uColorTop:{value:new xt(16773566)},uColorBottom:{value:new xt(14220277)}},vertexShader:o,fragmentShader:s}),E=new B(M,T);E.name=_.name,E.quaternion.copy(i),E.position.copy(_.anchor).addScaledVector(Jn,_.length*.5),E.renderOrder=6,t.add(E),a.push({mesh:E,material:T,cfg:_,phase:w*.95})});const l=150,c=new Float32Array(l*3),u=new Float32Array(l),h=new Float32Array(l),f=[],p=new A().crossVectors(Jn,new A(0,1,0)).normalize(),m=new A().crossVectors(Jn,p).normalize();for(let _=0;_<l;_++){const w=_%r.length,M=n(),T=n()*Math.PI*2,E=Math.sqrt(n())*.85;f.push({bIdx:w,along:M,angle:T,radFrac:E,fallSpeed:.05+n()*.06,driftPhase:n()*Math.PI*2}),u[_]=n()*Math.PI*2,h[_]=14+n()*16}const x=new we;x.setAttribute("position",new Ze(c,3)),x.setAttribute("aPhase",new Ze(u,1)),x.setAttribute("aSize",new Ze(h,1));const g=new Ge({transparent:!0,depthWrite:!1,blending:ci,uniforms:{uTime:{value:0},uIntensity:{value:1},uColor:{value:new xt(16774342)}},vertexShader:`
      attribute float aPhase;
      attribute float aSize;
      uniform float uTime;
      varying float vTwinkle;
      void main() {
        float tw = 0.5 + 0.5 * sin(uTime * 2.8 + aPhase * 6.2831);
        vTwinkle = 0.35 + 0.65 * tw * tw;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = aSize * (10.0 / max(-mvPos.z, 1.0));
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform float uIntensity;
      uniform vec3 uColor;
      varying float vTwinkle;
      void main() {
        vec2 uv = gl_PointCoord - 0.5;
        float d = length(uv);
        if (d > 0.5) discard;
        // Soft sunlit star-sparkle mote
        float core = exp(-d * d * 28.0);
        float halo = smoothstep(0.5, 0.0, d) * 0.45;
        float alpha = (core + halo) * vTwinkle * uIntensity * 0.52;
        gl_FragColor = vec4(uColor, alpha);
        #include <colorspace_fragment>
      }
    `}),d=new cd(x,g);d.name="SunbeamSparkleMotes",d.renderOrder=7,d.frustumCulled=!1,t.add(d),ho(t,{skipReflection:!0,skipOutline:!0,noShadow:!0});const v=new A;function y(_,w,M,T){const E=gt.clamp((M-.84)/.22,0,1),S=gt.lerp(.62,1.24,E)+T*.18;for(let R=0;R<a.length;R++){const D=a[R],L=.88+.12*Math.sin(_*.34+D.phase);D.material.uniforms.uTime.value=_,D.material.uniforms.uIntensity.value=D.cfg.baseIntensity*S*L}const b=x.attributes.position.array;for(let R=0;R<l;R++){const D=f[R],L=r[D.bIdx];D.along-=D.fallSpeed*w,D.along<.06&&(D.along+=.86);const z=gt.lerp(L.bottomR,L.topR,D.along)*D.radFrac,F=Math.sin(_*.9+D.driftPhase)*.14,k=D.angle+F;v.copy(L.anchor).addScaledVector(Jn,L.length*D.along).addScaledVector(p,Math.cos(k)*z).addScaledVector(m,Math.sin(k)*z),b[R*3+0]=v.x,b[R*3+1]=v.y,b[R*3+2]=v.z}x.attributes.position.needsUpdate=!0,g.uniforms.uTime.value=_,g.uniforms.uIntensity.value=gt.clamp(S,.55,1.35)}return{group:t,update:y}}function q2(){const e=new Float32Array([-.0085,0,0,.0085,0,0,.0032,1,0,-.0085,0,0,.0032,1,0,-.0032,1,0,0,0,-.0085,0,0,.0085,0,1,.0032,0,0,-.0085,0,1,.0032,0,1,-.0032]),i=new Float32Array([0,0,1,0,1,1,0,0,1,1,0,1,0,0,1,0,1,1,0,0,1,1,0,1]),o=new we;return o.setAttribute("position",new Ze(e,3)),o.setAttribute("uv",new Ze(i,2)),o}function S0(n,t){for(let o=0;o<io.length;o++){const s=io[o],r=(n-s.x)/s.rx,a=(t-s.z)/s.rz;if(r*r+a*a<=1)return{y:Z.PIER,type:"puddle"}}if(Xl(n,t,0)){const o=de.breakwater;return{y:n>=o.minX&&n<=o.maxX+o.headRadius&&t>=o.minZ-o.headRadius&&t<=o.maxZ+o.headRadius?Z.BREAKWATER:Z.PIER,type:"land"}}const e=de.boardingPlatform;if(n>=e.minX&&n<=e.maxX&&t>=e.minZ&&t<=e.maxZ)return{y:Z.BOARDING,type:"land"};const i=de.slipway;if(n>=i.minX&&n<=i.maxX&&t>=i.minZ&&t<=i.maxZ){const o=gt.clamp((n-i.minX)/(i.maxX-i.minX),0,1),s=gt.lerp(i.topY,i.bottomY,o);if(s>Z.WATER)return{y:s,type:"land"}}for(let o=0;o<ki.length;o++){const s=ki[o],r=n-s.x,a=t-s.z,l=Math.cos(-s.rotY),c=Math.sin(-s.rotY),u=r*l-a*c,h=r*c+a*l;if(Math.abs(u)<=s.beam*.56&&Math.abs(h)<=s.length*.52)return{y:.62,type:"boat"}}return Math.abs(n)<=11.7&&Math.abs(t)<=11.7?{y:Z.WATER,type:"water"}:{y:.1,type:"outer"}}function j2(n,t){const i=q2(),o=new Float32Array(420),s=new Float32Array(420);for(let g=0;g<420;g++)o[g]=n()*Math.PI*2,s[g]=(g+n()*.5)/420;i.setAttribute("aPhase",new gr(o,1)),i.setAttribute("aRank",new gr(s,1));const r=new Ge({transparent:!0,depthWrite:!1,blending:ci,side:me,uniforms:{uTime:{value:0},uRainIntensity:{value:1},uSunShimmer:{value:1},uColorHead:{value:new xt(16775124)},uColorMid:{value:new xt(16774082)},uColorTail:{value:new xt(14482679)}},vertexShader:`
      attribute float aPhase;
      attribute float aRank;
      varying vec2 vUv;
      varying float vPhase;
      varying float vRank;
      void main() {
        vUv = uv;
        vPhase = aPhase;
        vRank = aRank;
        vec4 localPos = vec4(position, 1.0);
        #ifdef USE_INSTANCING
          localPos = instanceMatrix * localPos;
        #endif
        gl_Position = projectionMatrix * modelViewMatrix * localPos;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uRainIntensity;
      uniform float uSunShimmer;
      uniform vec3 uColorHead;
      uniform vec3 uColorMid;
      uniform vec3 uColorTail;
      varying vec2 vUv;
      varying float vPhase;
      varying float vRank;

      void main() {
        // Smoothly thin active raindrop count during rain lulls (zero popping!)
        float activeMask = 1.0 - smoothstep(uRainIntensity - 0.14, uRainIntensity + 0.06, vRank);
        if (activeMask <= 0.005) discard;

        // Crisp glowing leading bead tapering into airy golden thread
        float head = smoothstep(0.0, 0.12, vUv.y);
        float tail = pow(max(1.0 - vUv.y, 0.0001), 1.35);
        float across = 1.0 - abs(vUv.x * 2.0 - 1.0);
        across = smoothstep(0.0, 0.65, across);

        // Sparkling sunshower glint
        float sparkle = 0.72 + 0.34 * sin(uTime * 7.5 + vPhase * 3.0);

        vec3 col = mix(uColorHead, uColorMid, smoothstep(0.0, 0.35, vUv.y));
        col = mix(col, uColorTail, smoothstep(0.45, 1.0, vUv.y));

        float baseAlpha = mix(0.42, 0.68, clamp(uSunShimmer * 0.65, 0.0, 1.0)) * (0.58 + 0.42 * uRainIntensity);
        float alpha = head * tail * across * sparkle * activeMask * baseAlpha;
        if (alpha < 0.005) discard;

        gl_FragColor = vec4(col, alpha);
        #include <colorspace_fragment>
      }
    `}),a=new ui(i,r,420);a.name="SunshowerGoldenRain",a.renderOrder=8,a.frustumCulled=!1,ho(a,{skipReflection:!0,skipOutline:!0,noShadow:!0});const l=new A(Uo.x*1.92,-9.75,Uo.y*1.92),c=l.clone().negate().normalize(),u=new Yn().setFromUnitVectors(new A(0,1,0),c),h=[];for(let g=0;g<420;g++){const d=(n()*2-1)*13.5,v=(n()*2-1)*13.5,y=.2+n()*16.3,_=S0(d,v);h.push({x:d,y:Math.max(y,_.y+.15),z:v,speedMul:.84+n()*.36,len:.56+n()*.48,widthMul:.85+n()*.45,rank:s[g],landingY:_.y,landingType:_.type})}const f=new De;f.quaternion.copy(u);let p=0,m=0;function x(g,d,v,y){r.uniforms.uTime.value=g,r.uniforms.uRainIntensity.value=v,r.uniforms.uSunShimmer.value=gt.clamp((y-.82)/.24,.25,1.25),p=Math.min(3,p+d*(11.5*v)),m=Math.min(2.5,m+d*(6.5*v));for(let _=0;_<420;_++){const w=h[_],M=d*w.speedMul;if(w.x+=l.x*M,w.y+=l.y*M,w.z+=l.z*M,w.y<=w.landingY||w.y<.1){w.rank<=v&&(w.landingType==="water"&&p>=1&&n()<.24?(t?.onWaterRipple?.(w.x,w.z,.24+n()*.24),p-=1):w.landingType==="puddle"&&m>=1&&n()<.55&&(t?.onPuddleRipple?.(w.x,w.z,.3+n()*.28),m-=1)),w.x=(n()*2-1)*13.5-Uo.x*1.4,w.z=(n()*2-1)*13.5-Uo.y*1.4,w.x>13.5&&(w.x-=27),w.x<-13.5&&(w.x+=27),w.z>13.5&&(w.z-=27),w.z<-13.5&&(w.z+=27),w.y=14.4+n()*2.1;const S=(w.y-.5)/Math.abs(l.y),b=w.x+l.x*S,R=w.z+l.z*S,D=S0(b,R);w.landingY=D.y,w.landingType=D.type}f.position.set(w.x,w.y,w.z),f.scale.set(w.widthMul,w.len,w.widthMul),f.updateMatrix(),a.setMatrixAt(_,f.matrix)}a.instanceMatrix.needsUpdate=!0}return{mesh:a,update:x}}function $2(n,t){const e=new at;e.name="DrippingWaterDroplets";const i=[new _t(0,0),new _t(.018,.008),new _t(.028,.026),new _t(.025,.048),new _t(.015,.072),new _t(.005,.092),new _t(0,.104)],o=new Pr(i,10),s=new Ge({transparent:!0,depthWrite:!1,uniforms:{uSunDir:{value:Jn.clone()},uBaseColor:{value:new xt(14481919)},uSpecColor:{value:new xt(16777215)}},vertexShader:`
      varying vec3 vNormalW;
      varying vec3 vPosW;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vPosW = wp.xyz;
        vNormalW = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform vec3 uSunDir;
      uniform vec3 uBaseColor;
      uniform vec3 uSpecColor;
      varying vec3 vNormalW;
      varying vec3 vPosW;
      void main() {
        vec3 N = normalize(vNormalW);
        vec3 V = normalize(cameraPosition - vPosW);
        vec3 H = normalize(normalize(uSunDir) + V);
        float fresnel = pow(max(1.0 - max(dot(N, V), 0.0), 0.0001), 2.0);
        float spec = pow(max(dot(N, H), 0.0001), 22.0);
        vec3 col = mix(uBaseColor, uSpecColor, clamp(fresnel * 0.55 + spec * 1.1, 0.0, 1.0));
        float alpha = clamp(0.68 + fresnel * 0.25 + spec * 0.3, 0.0, 0.96);
        gl_FragColor = vec4(col, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),r=new Ko(.68,1,20);r.rotateX(-Math.PI/2);const a=12,l=[],c=[];for(let p=0;p<a;p++){const m=new B(o,s);m.visible=!1,m.renderOrder=8,e.add(m);const x=new Xn({color:16056063,transparent:!0,opacity:0,depthWrite:!1,side:me}),g=new B(r,x);g.visible=!1,g.renderOrder=7,e.add(g);const d=p%xa.length;l.push({mesh:m,sourceIdx:d,state:"idle",timer:.35+n()*3.4,hangDur:.45+n()*.35,x:0,y:0,z:0,vy:0,targetY:Z.PIER,isWater:!1}),c.push({mesh:g,mat:x,active:!1,age:0,duration:.52,maxRadius:.24,isWater:!1,x:0,y:0,z:0})}ho(e,{skipReflection:!0,skipOutline:!0,noShadow:!0});let u=0;function h(p,m,x,g){const d=c[u];u=(u+1)%c.length,d.active=!0,d.age=0,d.duration=g?.58:.44,d.maxRadius=g?.32:.22,d.isWater=g,d.x=p,d.y=m,d.z=x,d.mesh.position.set(p,m+.02,x),d.mesh.scale.setScalar(.03),d.mesh.visible=!0,d.mat.opacity=.78}function f(p,m,x){const g=gt.lerp(.65,1.15,x);for(let d=0;d<l.length;d++){const v=l[d];if(v.state==="idle"){if(v.timer-=m*g,v.timer<=0){v.sourceIdx=(v.sourceIdx+1+Math.floor(n()*3))%xa.length;const y=xa[v.sourceIdx];v.x=y.x+(n()-.5)*.08,v.y=y.y,v.z=y.z+(n()-.5)*.08,v.targetY=y.targetY,v.isWater=y.isWater,v.state="hanging",v.timer=0,v.hangDur=.42+n()*.36,v.vy=0,v.mesh.position.set(v.x,v.y,v.z),v.mesh.scale.setScalar(.28),v.mesh.visible=!0}}else if(v.state==="hanging"){v.timer+=m;const y=Math.min(1,v.timer/v.hangDur),_=.32+.78*gt.smoothstep(y,0,1);v.mesh.position.set(v.x,v.y-y*.035,v.z),v.mesh.scale.set(_*.92,_*(1+y*.22),_*.92),y>=1&&(v.state="falling",v.y-=.035,v.vy=-.35)}else if(v.state==="falling"){v.vy-=9.8*m,v.y+=v.vy*m;const y=1+Math.min(.75,Math.abs(v.vy)*.085),_=1/Math.sqrt(y);v.mesh.position.set(v.x,v.y,v.z),v.mesh.scale.set(_,y,_);const w=v.isWater?Z.WATER+ai(v.x,v.z,p):v.targetY;v.y<=w&&(v.mesh.visible=!1,v.state="idle",v.timer=1.15+n()*2.9,h(v.x,w,v.z,v.isWater),v.isWater?t?.onWaterRipple?.(v.x,v.z,.52):t?.onPuddleRipple?.(v.x,v.z,.48))}}for(let d=0;d<c.length;d++){const v=c[d];if(!v.active)continue;v.age+=m;const y=v.age/v.duration;if(y>=1){v.active=!1,v.mesh.visible=!1;continue}const w=.025+(1-Math.pow(1-y,2.2))*v.maxRadius,M=v.isWater?Z.WATER+ai(v.x,v.z,p)+.025:v.y+.018;v.mesh.position.set(v.x,M,v.z),v.mesh.scale.setScalar(w),v.mat.opacity=(1-y)*(1-y)*.72}}return{group:e,update:f}}function K2(){const n=O({color:16317693,gradient:"soft3"}),t=O({color:13163234,gradient:"soft3"}),e=O({color:3492180,gradient:"soft3"}),i=O({color:15903290,gradient:"soft3"}),o=O({color:15243318,gradient:"soft3"}),s=O({color:2373184,gradient:"soft3"}),r=new Me(.11,12,10);r.scale(.84,.78,2.08);const a=new Me(.072,10,8),l=new li(.023,.115,6);l.rotateX(Math.PI/2);const c=new Me(.012,6,6),u=new Cn;u.moveTo(-.04,0),u.lineTo(.04,0),u.lineTo(.088,-.18),u.lineTo(-.088,-.18),u.closePath();const h=new In(u,{depth:.016,bevelEnabled:!1});h.rotateX(Math.PI/2);const f=new Cn;f.moveTo(0,.095),f.quadraticCurveTo(.14,.115,.27,.065),f.lineTo(.27,-.055),f.quadraticCurveTo(.14,-.075,0,-.08),f.closePath();const p=new In(f,{depth:.018,bevelEnabled:!1});p.rotateX(Math.PI/2),p.translate(0,.009,0);const m=new Cn;m.moveTo(0,.065),m.lineTo(.18,.015),m.lineTo(.15,-.075),m.lineTo(0,-.055),m.closePath();const x=new In(m,{depth:.015,bevelEnabled:!1});x.rotateX(Math.PI/2),x.translate(0,.0075,0);const g=new Cn;g.moveTo(.15,.018),g.lineTo(.3,-.055),g.lineTo(.27,-.095),g.lineTo(.14,-.075),g.closePath();const d=new In(g,{depth:.013,bevelEnabled:!1});d.rotateX(Math.PI/2),d.translate(0,.0065,0);const v=new Me(.105,10,8);v.scale(.36,.68,2.05);const y=new li(.036,.18,6);y.rotateX(-Math.PI/2);const _=new Q(.009,.009,.125,6),w=new li(.036,.075,3);return w.rotateX(Math.PI/2),w.scale(1,.22,1),{mats:{matWhite:n,matWingGrey:t,matWingTip:e,matBeak:i,matFeet:o,matEye:s},geos:{bodyGeo:r,headGeo:a,beakGeo:l,eyeGeo:c,tailGeo:h,innerWingGeo:p,outerMidGeo:x,wingTipGeo:d,foldedGeo:v,foldedTipGeo:y,legGeo:_,footGeo:w}}}function Pa(n,t="flying"){const{mats:e,geos:i}=n,o=new at,s=new at;o.add(s),t==="perched"&&(s.position.set(0,.185,0),s.rotation.x=-.14);const r=new B(i.bodyGeo,e.matWhite);r.castShadow=!0,Nn(r,.011,J.inkOutline,.72),s.add(r);const a=new B(i.tailGeo,e.matWhite);a.position.set(0,.008,-.17),a.rotation.x=.08,Nn(a,.009,J.inkOutline,.68),s.add(a);const l=new at;l.position.set(0,t==="perched"?.085:.055,.19),s.add(l);const c=new B(i.headGeo,e.matWhite);c.castShadow=!0,Nn(c,.01,J.inkOutline,.72),l.add(c);const u=new B(i.beakGeo,e.matBeak);u.position.set(0,-.008,.105),u.rotation.x=.06,Nn(u,.007,J.inkOutline,.68),l.add(u);const h=new B(i.eyeGeo,e.matEye);h.position.set(-.054,.016,.042);const f=new B(i.eyeGeo,e.matEye);f.position.set(.054,.016,.042),l.add(h,f);let p=null,m=null,x=null,g=null;if(t==="flying"){const d=M=>{const T=new at;T.position.set(M*.065,.032,.03),M<0&&(T.scale.x=-1),s.add(T);const E=new at;T.add(E);const S=new B(i.innerWingGeo,e.matWingGrey);S.castShadow=!0,Nn(S,.009,J.inkOutline,.65),E.add(S);const b=new at;b.position.set(.265,0,0),E.add(b);const R=new B(i.outerMidGeo,e.matWingGrey);R.castShadow=!0,Nn(R,.009,J.inkOutline,.65),b.add(R);const D=new B(i.wingTipGeo,e.matWingTip);return D.castShadow=!0,Nn(D,.008,J.inkOutline,.68),b.add(D),{innerPivot:E,outerPivot:b}},v=d(1),y=d(-1);m=v.innerPivot,g=v.outerPivot,p=y.innerPivot,x=y.outerPivot;const _=new B(i.footGeo,e.matFeet);_.position.set(-.028,-.052,-.15),_.rotation.x=Math.PI;const w=new B(i.footGeo,e.matFeet);w.position.set(.028,-.052,-.15),w.rotation.x=Math.PI,s.add(_,w)}else[-1,1].forEach(d=>{const v=new B(i.foldedGeo,e.matWingGrey);v.position.set(d*.072,.015,-.025),v.rotation.y=d*-.12,v.rotation.x=-.05,v.castShadow=!0,Nn(v,.009,J.inkOutline,.7),s.add(v);const y=new B(i.foldedTipGeo,e.matWingTip);y.position.set(d*.032,.012,-.245),y.rotation.y=d*.16,Nn(y,.008,J.inkOutline,.68),s.add(y)}),[-1,1].forEach(d=>{const v=new B(i.legGeo,e.matFeet);v.position.set(d*.036,.068,.01),o.add(v);const y=new B(i.footGeo,e.matFeet);y.position.set(d*.036,.01,.036),o.add(y)});return{root:o,bodyPivot:s,headPivot:l,leftInner:p,rightInner:m,leftOuter:x,rightOuter:g}}function J2(n,t){const e=new at;e.name="SeagullFlock";const i=K2(),s=[{cx:1.8,cz:-.6,rx:9.2,rz:7.4,baseY:7.4,ampY:1.15,speed:.25,phase:.2,scale:1.04,dir:1},{cx:3,cz:.4,rx:7.8,rz:6.4,baseY:6.3,ampY:.75,speed:.29,phase:1.9,scale:.96,dir:-1},{cx:-.2,cz:-2.2,rx:10.8,rz:8.6,baseY:9,ampY:1.05,speed:.21,phase:3.5,scale:1.08,dir:1},{cx:2.4,cz:-1.6,rx:8.4,rz:6.8,baseY:8.2,ampY:.9,speed:.27,phase:4.8,scale:.98,dir:1},{cx:4.2,cz:1.8,rx:6.8,rz:5.8,baseY:5.9,ampY:.45,speed:.31,phase:5.7,scale:.94,dir:-1}].map((M,T)=>{const E=Pa(i,"flying");return E.root.scale.setScalar(M.scale),E.root.name=`SoaringSeagull_${T+1}`,e.add(E.root),{bird:E,spec:M,flapPhase:n()*Math.PI*2}}),r=Pa(i,"flying");r.root.scale.setScalar(1),r.root.name="SkimmingSeagull",e.add(r.root);const a={bird:r,flapPhase:0,rippleCooldown:0},l=[{name:"PerchedSeagull_Bollard",pos:new A(2.45,Z.PIER+.56,7.65),rotY:.62,scale:.96,phase:.7},{name:"PerchedSeagull_Parapet",pos:new A(1.6,Z.PARAPET_TOP+.08,-9.2),rotY:-.38,scale:.98,phase:3.1}],c=t?.boatHooks?.[1]||t?.boatHooks?.[0]||null;c&&c.roofPerchWorldPos&&l.push({name:"PerchedSeagull_BoatRoof",pos:c.roofPerchWorldPos.clone(),rotY:.95,scale:.92,phase:4.6,followBoatHook:c});const u=l.map(M=>{const T=Pa(i,"perched");return T.root.name=M.name,T.root.position.copy(M.pos),T.root.rotation.y=M.rotY,T.root.scale.setScalar(M.scale),e.add(T.root),{bird:T,cfg:M,targetYaw:0,targetPitch:0,nextLookTimer:1.5+n()*2.5}}),h=new A,f=new A,p=new A,m=new A,x=new A,g=new A;function d(M,T,E){const S=T*M.speed*M.dir+M.phase,b=Math.sin(S*2+M.phase)*.95,R=M.cx+Math.cos(S)*(M.rx+b*.6),D=M.cz+Math.sin(S)*(M.rz-b*.45);let L=M.baseY+Math.sin(S*1+.6)*M.ampY;return R<-2.5&&D<-4.5&&(L=Math.max(L,7.6)),E.set(R,gt.clamp(L,5.5,10.2),D)}function v(M,T){const S=((M+3.2)%14.5+14.5)%14.5/14.5,b=S*Math.PI*2,R=5+Math.cos(b)*3.1,D=-.5+Math.sin(b)*2.65,L=Math.abs(S-.5),z=1-gt.smoothstep(L,.04,.24),F=z*z*(3-2*z),k=5.15+Math.sin(b+.8)*.85,V=gt.lerp(k,Z.WATER+.35,F);return{pos:T.set(R,V,D),dipAmount:F}}function y(M,T,E,S=1){const b=.14*S,R=-.24*S,D=Math.sin(T)*.56+.06,L=Math.sin(T-.85)*.44-.14,z=gt.lerp(b,D,E),F=gt.lerp(R,L,E);M.rightInner.rotation.z=z,M.rightOuter.rotation.z=F,M.leftInner.rotation.z=z,M.leftOuter.rotation.z=F,M.bodyPivot.position.y=-Math.sin(T)*.024*E}function _(M,T,E,S,b,R=.42){M.root.position.copy(E),M.root.lookAt(S),m.subVectors(S,E).normalize(),x.subVectors(E,T),g.subVectors(S,E).sub(x);const D=m.z*g.x-m.x*g.z,L=gt.clamp(-D*140*R,-.48,.48),z=1-Math.exp(-b*6.5);M.bodyPivot.rotation.z=gt.lerp(M.bodyPivot.rotation.z,L,z)}function w(M,T){for(let z=0;z<s.length;z++){const F=s[z];d(F.spec,M-.06,p),d(F.spec,M,h),d(F.spec,M+.06,f);const k=Math.sin(M*.44+F.spec.phase*1.4)*.5+.5,V=f.y>h.y?.25:0,H=gt.smoothstep(k+V,.48,.86);F.flapPhase+=T*gt.lerp(2.4,5.4,H),_(F.bird,p,h,f,T,.44),y(F.bird,F.flapPhase,H,1)}const S=v(M-.06,p),b=v(M,h),R=v(M+.06,f),D=R.pos.y-b.pos.y>.025,L=b.dipAmount>.65?.05:D?.95:.35;a.flapPhase+=T*gt.lerp(2.8,6.4,L),_(a.bird,S.pos,b.pos,R.pos,T,.34),y(a.bird,a.flapPhase,L,1.15),a.rippleCooldown-=T,b.pos.y<Z.WATER+.72&&a.rippleCooldown<=0&&(t?.onWaterRipple?.(b.pos.x,b.pos.z,.42),a.rippleCooldown=.19);for(let z=0;z<u.length;z++){const F=u[z];F.cfg.followBoatHook&&F.cfg.followBoatHook.roofPerchWorldPos&&F.bird.root.position.copy(F.cfg.followBoatHook.roofPerchWorldPos);const k=Math.sin(M*2.1+F.cfg.phase);F.bird.bodyPivot.scale.set(1+k*.018,1-k*.022,1),F.bird.bodyPivot.position.y=.185+k*.004,F.nextLookTimer-=T,F.nextLookTimer<=0&&(F.nextLookTimer=2+n()*3.4,F.targetYaw=(n()-.5)*1.05,F.targetPitch=(n()-.42)*.32),F.bird.headPivot.rotation.y=gt.lerp(F.bird.headPivot.rotation.y,F.targetYaw,Math.min(1,T*4.5)),F.bird.headPivot.rotation.x=gt.lerp(F.bird.headPivot.rotation.x,F.targetPitch,Math.min(1,T*4.5))}}return{group:e,update:w}}function Q2(n){const t=new at;t.name="UnderwaterLittleFish";const e=new Me(.082,10,7);e.scale(.42,.76,1.78);const i=new Cn;i.moveTo(0,0),i.lineTo(-.095,.068),i.lineTo(-.068,0),i.lineTo(-.095,-.068),i.closePath();const o=new In(i,{depth:.008,bevelEnabled:!1});o.rotateY(-Math.PI/2),o.translate(.004,0,0);const s=new Cn;s.moveTo(.04,0),s.lineTo(-.05,.045),s.lineTo(-.075,0),s.closePath();const r=new In(s,{depth:.007,bevelEnabled:!1});r.rotateY(-Math.PI/2),r.translate(.0035,0,0);const a=new Me(.011,6,6),l=O({color:1979197,gradient:"soft3"}),c=[{body:15268348,fin:10349544,emissive:7198430},{body:9169637,fin:14679289,emissive:5425356},{body:12252900,fin:16773310,emissive:7263416},{body:16762516,fin:16771496,emissive:15109980}].map(_=>({bodyMat:O({color:_.body,emissive:_.emissive,emissiveIntensity:.24,gradient:"soft3"}),finMat:O({color:_.fin,emissive:_.emissive,emissiveIntensity:.2,transparent:!0,opacity:.88,gradient:"soft3"})})),u=[{count:10,speed:.24,dir:1,sample(_,w){const M=_*Math.PI*2,T=7.7+Math.cos(M)*2.45+Math.sin(M*2)*.35,E=2.8+Math.sin(M)*4.05,S=-1.36+Math.sin(M*2+.7)*.34;return w.set(T,S,E)}},{count:8,speed:.21,dir:-1,sample(_,w){const M=_*Math.PI*2,T=4.3+Math.cos(M)*3.95,E=-1.05+Math.sin(M)*2.55+Math.sin(M*2)*.3,S=-1.32+Math.cos(M*2-.5)*.32;return w.set(T,S,E)}}],h=[];u.forEach((_,w)=>{for(let M=0;M<_.count;M++){const T=M%5===0?3:(M+w)%3,E=c[T],S=new at,b=new at;S.add(b);const R=new B(e,E.bodyMat);b.add(R);const D=new B(r,E.finMat);D.position.set(0,.052,.01),b.add(D);const L=new at;L.position.set(0,0,-.135);const z=new B(o,E.finMat);L.add(z),b.add(L);const F=new B(a,l);F.position.set(-.029,.014,.092);const k=new B(a,l);k.position.set(.029,.014,.092),b.add(F,k);const V=.82+n()*.44;S.scale.setScalar(V),t.add(S),h.push({root:S,bodyPivot:b,tailPivot:L,school:_,uOffset:M/_.count*.22+(n()-.5)*.04,lateralOff:(n()-.5)*.72,verticalOff:(n()-.5)*.42,swimFreq:9.5+n()*4.2,phase:n()*Math.PI*2})}}),ho(t,{skipReflection:!0,skipOutline:!0,noShadow:!0});const f=new A,p=new A,m=new A,x=new A,g=new A,d=new A(0,1,0);function v(_,w,M){const T=(w*_.school.speed*_.school.dir+_.uOffset)%1,E=T<0?T+1:T;_.school.sample(E,M),_.school.sample((E+.015*_.school.dir+1)%1,m),x.subVectors(m,M).normalize(),g.crossVectors(x,d).normalize();const S=_.lateralOff+Math.sin(w*.8+_.phase)*.16,b=_.verticalOff+Math.cos(w*.95+_.phase)*.1;return M.addScaledVector(g,S),M.y=gt.clamp(M.y+b,-2.02,-.74),M}function y(_){for(let w=0;w<h.length;w++){const M=h[w];v(M,_,f),v(M,_+.08,p),M.root.position.copy(f),M.root.lookAt(p);const T=Math.sin(_*M.swimFreq+M.phase);M.tailPivot.rotation.y=T*.52,M.bodyPivot.rotation.y=-T*.09}}return{group:t,update:y}}function t_(){const i=new Ko(8.1,10.65,64,1,0,Math.PI),o=i.attributes.position,s=i.attributes.uv;for(let l=0;l<o.count;l++){const c=o.getX(l),u=o.getY(l),h=Math.hypot(c,u),f=Math.atan2(u,c),p=gt.clamp(f/Math.PI,0,1),m=gt.clamp((h-8.1)/(10.65-8.1),0,1);s.setXY(l,p,m)}s.needsUpdate=!0;const r=new Ge({transparent:!0,depthWrite:!1,side:me,uniforms:{uTime:{value:0},uOpacity:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uOpacity;
      varying vec2 vUv;

      void main() {
        if (uOpacity <= 0.001) discard;

        // Soft Gaussian radial envelope (zero hard inner or outer band edges!)
        float radial = vUv.y;
        float rCentered = (radial - 0.5) / 0.29;
        float bandEnv = exp(-rCentered * rCentered);

        // Soft mist fade at both lower feet above the sea horizon
        float archLift = sin(vUv.x * 3.14159265);
        float footFade = smoothstep(0.06, 0.34, archLift);

        // Delicate linear-space pastel watercolor spectrum (violet-lavender inner -> rose-peach outer)
        // Encodes cleanly via colorspace_fragment into luminous high-key anime pastel hues!
        vec3 cViolet = vec3(0.54, 0.46, 0.96);
        vec3 cSky    = vec3(0.36, 0.74, 1.00);
        vec3 cMint   = vec3(0.40, 0.92, 0.72);
        vec3 cLemon  = vec3(1.00, 0.90, 0.44);
        vec3 cPeach  = vec3(1.00, 0.66, 0.40);
        vec3 cRose   = vec3(0.98, 0.46, 0.56);

        float t = clamp((radial - 0.14) / 0.72, 0.0, 1.0);
        vec3 col = mix(cViolet, cSky, smoothstep(0.00, 0.20, t));
        col = mix(col, cMint,   smoothstep(0.20, 0.40, t));
        col = mix(col, cLemon,  smoothstep(0.40, 0.58, t));
        col = mix(col, cPeach,  smoothstep(0.58, 0.78, t));
        col = mix(col, cRose,   smoothstep(0.78, 1.00, t));

        // Subtle watercolor mist breath along the arc
        float shimmer = 0.92 + 0.08 * sin(vUv.x * 12.0 - uTime * 0.45);
        float alpha = bandEnv * footFade * shimmer * uOpacity;
        if (alpha < 0.002) discard;

        gl_FragColor = vec4(col, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),a=new B(i,r);return a.name="FaintPastelRainbow",a.position.set(6.5,.2,-9),a.rotation.y=-.46,a.renderOrder=3,a.visible=!1,ho(a,{skipReflection:!1,skipOutline:!0,noShadow:!0}),{mesh:a,material:r}}function e_(n){const s=Math.max(0,Math.round((n-20)/48)),r=s===0?0:s*7%5*1.4-2,a=20+s*48+r,l=n-a;let c=0;if(l>-2.6&&l<10+2.6){const m=gt.smoothstep(l,-2.6,1.4),x=1-gt.smoothstep(l,10-1.2,10+2.6);c=m*x}let u=0;if(l>0&&l<10){const m=l/10;u=gt.smoothstep(m,0,.28)*(1-gt.smoothstep(m,.72,1))}const h=Math.sin(n*.27)*.045+Math.cos(n*.13+.8)*.03,f=gt.clamp(1+h-c*.58,.38,1),p=u*.26;return{rainIntensity:f,rainbowOpacity:p,lullStrength:c}}function n_(n){const o=Math.max(0,Math.round((n-12)/35)),s=o===0?0:o*5%4*1.1,r=12+o*35+s,a=n-r;if(a<=0||a>=3.2)return 0;const l=a/3.2;return Math.pow(Math.sin(l*Math.PI),1.8)}function i_(n={}){const t=new at;t.name="WeatherAndLife";const e=uo(20260719),i=X2();t.add(i.mesh);const o=Y2(e);t.add(o.group);const s=Z2(e);t.add(s.group);const r=j2(e,n);t.add(r.mesh);const a=$2(e,n);t.add(a.group);const l=J2(e,n);t.add(l.group);const c=Q2(e);t.add(c.group);const u=t_();t.add(u.mesh);let h=null,f=-1;function p(m,x,g){const d=Math.min(Math.max(x||.016,1e-4),.1),{rainIntensity:v,rainbowOpacity:y,lullStrength:_}=e_(m),w=n_(m),M=o.update(m,d),T=gt.clamp(M+_*.045,.84,1.06);g&&(h===null&&(h=typeof g.sunAngle=="number"?g.sunAngle:0),g.cloudFactor=T,g.rainIntensity=v,g.sunAngle=h+Math.sin(m*.065)*.032,g.rainbowOpacity=y),i.material.uniforms.uTime.value=m,i.material.uniforms.uCloudFactor.value=T,i.material.uniforms.uWarmthBoost.value=_,s.update(m,d,T,_),r.update(m,d,v,T),a.update(m,d,v),l.update(m,d),c.update(m),u.mesh.visible=y>.001,u.mesh.visible&&(u.material.uniforms.uTime.value=m,u.material.uniforms.uOpacity.value=y),(w>5e-4||f>0)&&(n?.onLighthouseFlash?.(w),f=w)}return{group:t,update:p}}const Ye=new L1({antialias:!0,powerPreference:"high-performance"});Ye.setPixelRatio(Math.min(window.devicePixelRatio,2));Ye.setSize(window.innerWidth,window.innerHeight);Ye.outputColorSpace=en;Ye.toneMapping=P0;Ye.toneMappingExposure=1.04;Ye.shadowMap.enabled=!0;Ye.shadowMap.type=A0;Ye.localClippingEnabled=!0;document.body.appendChild(Ye.domElement);const bn=new id;bn.background=new xt(J.skyMid);const cn=new An(34,window.innerWidth/window.innerHeight,.2,260);cn.position.set(13.8,15.8,33.6);const Sn=new N1(cn,Ye.domElement);Sn.target.set(-.2,.35,.1);Sn.enableDamping=!0;Sn.dampingFactor=.06;Sn.minDistance=4;Sn.maxDistance=60;Sn.minPolarAngle=.08;Sn.maxPolarAngle=Math.PI*.57;Sn.panSpeed=.75;Sn.rotateSpeed=.82;Sn.zoomSpeed=.92;Sn.update();const o_=new Zd(15268348,.62);bn.add(o_);const ql=new Vd(16055807,9228493,.85);ql.position.set(0,30,0);bn.add(ql);const Dn=new cu(16774356,1.52);Dn.position.set(22,27.2,-19.2);Dn.castShadow=!0;Dn.shadow.mapSize.set(2048,2048);Dn.shadow.camera.near=6;Dn.shadow.camera.far=75;Dn.shadow.camera.left=-18;Dn.shadow.camera.right=18;Dn.shadow.camera.top=18;Dn.shadow.camera.bottom=-18;Dn.shadow.bias=-45e-5;Dn.shadow.normalBias=.032;Dn.shadow.radius=2.4;bn.add(Dn);const Mu=new cu(14087423,.44);Mu.position.set(-18,13,22);bn.add(Mu);const Bi=Av(),jo=Dv(),jl=t2(),wu=w2(),$l=V2();let Ca=0,br=0;function Su(n,t,e=1){if(typeof Bi.triggerPuddleRipple=="function"){Bi.triggerPuddleRipple(n,t,br,e);return}const i=Bi.puddleUniforms?.uRipples?.value;!i||!i.length||(i[Ca].set(n,t,br,e),Ca=(Ca+1)%i.length)}const bu=i_({boatHooks:jl.boatHooks,onWaterRipple:(n,t,e)=>{jo.triggerRipple?.(n,t,e)},onPuddleRipple:(n,t,e)=>{Su(n,t,e)},onLighthouseFlash:n=>{$l.lighthouseHooks?.setFlash?.(n)}});bn.add(Bi.group);bn.add(jo.group);bn.add(jl.group);bn.add(wu.group);bn.add($l.group);bn.add(bu.group);const Kl=new bi(1024,1024,{minFilter:Rn,magFilter:Rn,format:Pn,depthBuffer:!0});Kl.texture.colorSpace=en;const Jl=new bi(640,640,{minFilter:Rn,magFilter:Rn,format:Pn,depthBuffer:!0});Jl.texture.colorSpace=en;jo.waterUniforms?.uReflectionMap&&(jo.waterUniforms.uReflectionMap.value=Kl.texture);Bi.puddleUniforms?.uReflectionMap&&(Bi.puddleUniforms.uReflectionMap.value=Jl.texture);const ii=new An,s_=new Ae().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r_=new oi(new A(0,1,0),.02),a_=new oi(new A(0,1,0),-1.65+.02),or=new A,$i=new A,sr=new A,rr=new Ae,us=[];bn.traverse(n=>{(n.userData.isWater||n.userData.skipReflection)&&us.push(n)});function b0(n,t,e,i){if(cn.position.y<=n+.05)return;ii.fov=cn.fov,ii.aspect=cn.aspect,ii.near=cn.near,ii.far=cn.far,ii.updateProjectionMatrix(),cn.updateMatrixWorld(),cn.matrixWorld.extractBasis(or,sr,$i),$i.y=-$i.y,$i.normalize(),sr.crossVectors($i,or).normalize(),or.crossVectors(sr,$i).normalize(),rr.makeBasis(or,sr,$i),rr.setPosition(cn.position.x,2*n-cn.position.y,cn.position.z),ii.matrixWorld.copy(rr),ii.matrixWorldInverse.copy(rr).invert(),e&&e.value.copy(s_).multiply(ii.projectionMatrix).multiply(ii.matrixWorldInverse);const o=[];for(let a=0;a<us.length;a++){const l=us[a];o.push(l.visible),l.visible=!1}const s=Ye.getRenderTarget(),r=Ye.shadowMap.autoUpdate;Ye.shadowMap.autoUpdate=!1,Ye.clippingPlanes=[i],Ye.setRenderTarget(t),Ye.clear(),Ye.render(bn,ii),Ye.clippingPlanes=[],Ye.setRenderTarget(s),Ye.shadowMap.autoUpdate=r;for(let a=0;a<us.length;a++)us[a].visible=o[a]}const kn={cloudFactor:1,rainIntensity:1,rainbowOpacity:0,sunIntensity:1};let T0=performance.now(),Ia=0;function Tu(n,t){br=n,jl.update?.(n,t,kn),bu.update?.(n,t,kn);const e=kn.cloudFactor*(1+kn.rainbowOpacity*.25);if(kn.sunIntensity=e,Dn.intensity=1.52*e,ql.intensity=.85*(.94+.08*kn.cloudFactor),Ia+=t*(.55+.65*kn.rainIntensity),Ia>.28){Ia=0;const i=io[Math.floor(Math.random()*io.length)],o=Math.random()*Math.PI*2,s=Math.sqrt(Math.random())*.75;Su(i.x+Math.cos(o)*i.rx*s,i.z+Math.sin(o)*i.rz*s,.7+Math.random()*.45)}Bi.update?.(n,t,kn),jo.update?.(n,t,kn),wu.update?.(n,t,kn),$l.update?.(n,t,kn)}function Tl(){Sn.update(),b0(Z.WATER,Kl,jo.waterUniforms?.uReflectionMatrix,r_),b0(Z.PIER,Jl,Bi.puddleUniforms?.uReflectionMatrix,a_),Ye.render(bn,cn)}let Eu=!1;function Au(n){requestAnimationFrame(Au);const t=Math.min((n-T0)*.001,.05);T0=n,Eu||Tu(br+t,t),Tl()}requestAnimationFrame(Au);window.addEventListener("resize",()=>{cn.aspect=window.innerWidth/window.innerHeight,cn.updateProjectionMatrix(),Ye.setSize(window.innerWidth,window.innerHeight)});window.__HARBOR__={camera:cn,controls:Sn,scene:bn,envState:kn,setView(n,t){cn.position.set(n[0],n[1],n[2]),Sn.target.set(t[0],t[1],t[2]),Sn.update(),Tl()},setTime(n){Eu=!0,Tu(n,.016),Tl()}};
