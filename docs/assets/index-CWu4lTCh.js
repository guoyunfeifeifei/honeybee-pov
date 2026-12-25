(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Yc="170",I0=0,Cl=1,D0=2,oh=1,ah=2,jn=3,Wn=0,qe=1,pe=2,ni=0,Wi=1,_r=2,Rl=3,Pl=4,U0=5,Hi=100,N0=101,F0=102,O0=103,z0=104,B0=200,k0=201,H0=202,G0=203,qa=204,Ya=205,V0=206,W0=207,X0=208,q0=209,Y0=210,$0=211,Z0=212,K0=213,J0=214,$a=0,Za=1,Ka=2,Cs=3,Ja=4,ja=5,Qa=6,tc=7,ch=0,j0=1,Q0=2,Mi=0,lh=1,uh=2,hh=3,$c=4,tf=5,fh=6,dh=7,ph=300,Rs=301,Ps=302,ec=303,nc=304,Po=306,Ls=1e3,zn=1001,ic=1002,Ke=1003,ef=1004,Rr=1005,Rn=1006,Xo=1007,xi=1008,ri=1009,mh=1010,gh=1011,xr=1012,Zc=1013,Ei=1014,Bn=1015,Hn=1016,Kc=1017,Jc=1018,Is=1020,vh=35902,_h=1021,xh=1022,Pn=1023,Mh=1024,yh=1025,Xi=1026,Ds=1027,jc=1028,Qc=1029,Sh=1030,tl=1031,el=1033,co=33776,lo=33777,uo=33778,ho=33779,sc=35840,rc=35841,oc=35842,ac=35843,cc=36196,lc=37492,uc=37496,hc=37808,fc=37809,dc=37810,pc=37811,mc=37812,gc=37813,vc=37814,_c=37815,xc=37816,Mc=37817,yc=37818,Sc=37819,wc=37820,bc=37821,fo=36492,Ec=36494,Tc=36495,wh=36283,Ac=36284,Cc=36285,Rc=36286,nf=3200,sf=3201,bh=0,rf=1,ti="",nn="srgb",Bs="srgb-linear",Lo="linear",ue="srgb",ns=7680,Ll=519,of=512,af=513,cf=514,Eh=515,lf=516,uf=517,hf=518,ff=519,Il=35044,Dl="300 es",ei=2e3,vo=2001;class ks{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qo=Math.PI/180,Pc=180/Math.PI;function Hs(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function Be(i,t,e){return Math.max(t,Math.min(e,i))}function df(i,t){return(i%t+t)%t}function Yo(i,t,e){return(1-e)*i+e*t}function Zs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function tn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class lt{constructor(t=0,e=0){lt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qt{constructor(t,e,n,s,r,o,a,c,l){qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],v=s[0],m=s[3],p=s[6],M=s[1],x=s[4],_=s[7],b=s[2],w=s[5],E=s[8];return r[0]=o*v+a*M+c*b,r[3]=o*m+a*x+c*w,r[6]=o*p+a*_+c*E,r[1]=l*v+u*M+h*b,r[4]=l*m+u*x+h*w,r[7]=l*p+u*_+h*E,r[2]=f*v+d*M+g*b,r[5]=f*m+d*x+g*w,r[8]=f*p+d*_+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,g=e*h+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=h*v,t[1]=(s*l-u*n)*v,t[2]=(a*n-s*o)*v,t[3]=f*v,t[4]=(u*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply($o.makeScale(t,e)),this}rotate(t){return this.premultiply($o.makeRotation(-t)),this}translate(t,e){return this.premultiply($o.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const $o=new qt;function Th(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function _o(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function pf(){const i=_o("canvas");return i.style.display="block",i}const Ul={};function cr(i){i in Ul||(Ul[i]=!0,console.warn(i))}function mf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function gf(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function vf(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const jt={enabled:!0,workingColorSpace:Bs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ue&&(i.r=ii(i.r),i.g=ii(i.g),i.b=ii(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ue&&(i.r=Ss(i.r),i.g=Ss(i.g),i.b=Ss(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ti?Lo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Nl=[.64,.33,.3,.6,.15,.06],Fl=[.2126,.7152,.0722],Ol=[.3127,.329],zl=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bl=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);jt.define({[Bs]:{primaries:Nl,whitePoint:Ol,transfer:Lo,toXYZ:zl,fromXYZ:Bl,luminanceCoefficients:Fl,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:Nl,whitePoint:Ol,transfer:ue,toXYZ:zl,fromXYZ:Bl,luminanceCoefficients:Fl,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}});let is;class _f{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{is===void 0&&(is=_o("canvas")),is.width=t.width,is.height=t.height;const n=is.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=is}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=_o("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ii(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ii(e[n]/255)*255):e[n]=ii(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let xf=0;class Ah{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=Hs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Zo(s[o].image)):r.push(Zo(s[o]))}else r=Zo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Zo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_f.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Mf=0;class Ye extends ks{constructor(t=Ye.DEFAULT_IMAGE,e=Ye.DEFAULT_MAPPING,n=zn,s=zn,r=Rn,o=xi,a=Pn,c=ri,l=Ye.DEFAULT_ANISOTROPY,u=ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=Hs(),this.name="",this.source=new Ah(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ph)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ls:t.x=t.x-Math.floor(t.x);break;case zn:t.x=t.x<0?0:1;break;case ic:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ls:t.y=t.y-Math.floor(t.y);break;case zn:t.y=t.y<0?0:1;break;case ic:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=ph;Ye.DEFAULT_ANISOTROPY=1;class le{constructor(t=0,e=0,n=0,s=1){le.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,_=(d+1)/2,b=(p+1)/2,w=(u+f)/4,E=(h+v)/4,A=(g+m)/4;return x>_&&x>b?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=w/n,r=E/n):_>b?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=A/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=E/r,s=A/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(h-v)/M,this.z=(f-u)/M,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class yf extends ks{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ye(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Ah(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vn extends yf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ch extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Sf extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class In{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3];const f=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(h!==v||c!==f||l!==d||u!==g){let m=1-a;const p=c*f+l*d+u*g+h*v,M=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const b=Math.sqrt(x),w=Math.atan2(b,p*M);m=Math.sin(m*w)/b,a=Math.sin(a*w)/b}const _=a*M;if(c=c*m+f*_,l=l*m+d*_,u=u*m+g*_,h=h*m+v*_,m===1-a){const b=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=b,l*=b,u*=b,h*=b}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+u*h+c*d-l*f,t[e+1]=c*g+u*f+l*h-a*d,t[e+2]=l*g+u*d+a*f-c*h,t[e+3]=u*g-a*h-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Be(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ko.copy(this).projectOnVector(t),this.sub(Ko)}reflect(t){return this.sub(Ko.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ko=new P,kl=new In;class Qi{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Sn):Sn.fromBufferAttribute(r,o),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pr.copy(n.boundingBox)),Pr.applyMatrix4(t.matrixWorld),this.union(Pr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ks),Lr.subVectors(this.max,Ks),ss.subVectors(t.a,Ks),rs.subVectors(t.b,Ks),os.subVectors(t.c,Ks),hi.subVectors(rs,ss),fi.subVectors(os,rs),Li.subVectors(ss,os);let e=[0,-hi.z,hi.y,0,-fi.z,fi.y,0,-Li.z,Li.y,hi.z,0,-hi.x,fi.z,0,-fi.x,Li.z,0,-Li.x,-hi.y,hi.x,0,-fi.y,fi.x,0,-Li.y,Li.x,0];return!Jo(e,ss,rs,os,Lr)||(e=[1,0,0,0,1,0,0,0,1],!Jo(e,ss,rs,os,Lr))?!1:(Ir.crossVectors(hi,fi),e=[Ir.x,Ir.y,Ir.z],Jo(e,ss,rs,os,Lr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Yn=[new P,new P,new P,new P,new P,new P,new P,new P],Sn=new P,Pr=new Qi,ss=new P,rs=new P,os=new P,hi=new P,fi=new P,Li=new P,Ks=new P,Lr=new P,Ir=new P,Ii=new P;function Jo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ii.fromArray(i,r);const a=s.x*Math.abs(Ii.x)+s.y*Math.abs(Ii.y)+s.z*Math.abs(Ii.z),c=t.dot(Ii),l=e.dot(Ii),u=n.dot(Ii);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const wf=new Qi,Js=new P,jo=new P;class Gs{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):wf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Js.subVectors(t,this.center);const e=Js.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Js,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Js.copy(t.center).add(jo)),this.expandByPoint(Js.copy(t.center).sub(jo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const $n=new P,Qo=new P,Dr=new P,di=new P,ta=new P,Ur=new P,ea=new P;class Rh{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$n)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=$n.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($n.copy(this.origin).addScaledVector(this.direction,e),$n.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Qo.copy(t).add(e).multiplyScalar(.5),Dr.copy(e).sub(t).normalize(),di.copy(this.origin).sub(Qo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Dr),a=di.dot(this.direction),c=-di.dot(Dr),l=di.lengthSq(),u=Math.abs(1-o*o);let h,f,d,g;if(u>0)if(h=o*c-a,f=o*a-c,g=r*u,h>=0)if(f>=-g)if(f<=g){const v=1/u;h*=v,f*=v,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Qo).addScaledVector(Dr,f),d}intersectSphere(t,e){$n.subVectors(t.center,this.origin);const n=$n.dot(this.direction),s=$n.dot($n)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,$n)!==null}intersectTriangle(t,e,n,s,r){ta.subVectors(e,t),Ur.subVectors(n,t),ea.crossVectors(ta,Ur);let o=this.direction.dot(ea),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;di.subVectors(this.origin,t);const c=a*this.direction.dot(Ur.crossVectors(di,Ur));if(c<0)return null;const l=a*this.direction.dot(ta.cross(di));if(l<0||c+l>o)return null;const u=-a*di.dot(ea);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Jt{constructor(t,e,n,s,r,o,a,c,l,u,h,f,d,g,v,m){Jt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,h,f,d,g,v,m)}set(t,e,n,s,r,o,a,c,l,u,h,f,d,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/as.setFromMatrixColumn(t,0).length(),r=1/as.setFromMatrixColumn(t,1).length(),o=1/as.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const f=o*u,d=o*h,g=a*u,v=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=d+g*l,e[5]=f-v*l,e[9]=-a*c,e[2]=v-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*u,d=c*h,g=l*u,v=l*h;e[0]=f+v*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-g,e[6]=v+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*u,d=c*h,g=l*u,v=l*h;e[0]=f-v*a,e[4]=-o*h,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*u,e[9]=v-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*u,d=o*h,g=a*u,v=a*h;e[0]=c*u,e[4]=g*l-d,e[8]=f*l+v,e[1]=c*h,e[5]=v*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,g=a*c,v=a*l;e[0]=c*u,e[4]=v-f*h,e[8]=g*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*h+g,e[10]=f-v*h}else if(t.order==="XZY"){const f=o*c,d=o*l,g=a*c,v=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+v,e[5]=o*u,e[9]=d*h-g,e[2]=g*h-d,e[6]=a*u,e[10]=v*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bf,t,Ef)}lookAt(t,e,n){const s=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),pi.crossVectors(n,an),pi.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),pi.crossVectors(n,an)),pi.normalize(),Nr.crossVectors(an,pi),s[0]=pi.x,s[4]=Nr.x,s[8]=an.x,s[1]=pi.y,s[5]=Nr.y,s[9]=an.y,s[2]=pi.z,s[6]=Nr.z,s[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],M=n[3],x=n[7],_=n[11],b=n[15],w=s[0],E=s[4],A=s[8],S=s[12],y=s[1],R=s[5],D=s[9],U=s[13],B=s[2],V=s[6],z=s[10],K=s[14],X=s[3],st=s[7],ft=s[11],ut=s[15];return r[0]=o*w+a*y+c*B+l*X,r[4]=o*E+a*R+c*V+l*st,r[8]=o*A+a*D+c*z+l*ft,r[12]=o*S+a*U+c*K+l*ut,r[1]=u*w+h*y+f*B+d*X,r[5]=u*E+h*R+f*V+d*st,r[9]=u*A+h*D+f*z+d*ft,r[13]=u*S+h*U+f*K+d*ut,r[2]=g*w+v*y+m*B+p*X,r[6]=g*E+v*R+m*V+p*st,r[10]=g*A+v*D+m*z+p*ft,r[14]=g*S+v*U+m*K+p*ut,r[3]=M*w+x*y+_*B+b*X,r[7]=M*E+x*R+_*V+b*st,r[11]=M*A+x*D+_*z+b*ft,r[15]=M*S+x*U+_*K+b*ut,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*d-n*c*d)+v*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+m*(+e*l*h-e*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+p*(-s*a*u-e*c*h+e*a*f+s*o*h-n*o*f+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],M=h*m*l-v*f*l+v*c*d-a*m*d-h*c*p+a*f*p,x=g*f*l-u*m*l-g*c*d+o*m*d+u*c*p-o*f*p,_=u*v*l-g*h*l+g*a*d-o*v*d-u*a*p+o*h*p,b=g*h*c-u*v*c-g*a*f+o*v*f+u*a*m-o*h*m,w=e*M+n*x+s*_+r*b;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/w;return t[0]=M*E,t[1]=(v*f*r-h*m*r-v*s*d+n*m*d+h*s*p-n*f*p)*E,t[2]=(a*m*r-v*c*r+v*s*l-n*m*l-a*s*p+n*c*p)*E,t[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*d-n*c*d)*E,t[4]=x*E,t[5]=(u*m*r-g*f*r+g*s*d-e*m*d-u*s*p+e*f*p)*E,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*E,t[7]=(o*f*r-u*c*r+u*s*l-e*f*l-o*s*d+e*c*d)*E,t[8]=_*E,t[9]=(g*h*r-u*v*r-g*n*d+e*v*d+u*n*p-e*h*p)*E,t[10]=(o*v*r-g*a*r+g*n*l-e*v*l-o*n*p+e*a*p)*E,t[11]=(u*a*r-o*h*r-u*n*l+e*h*l+o*n*d-e*a*d)*E,t[12]=b*E,t[13]=(u*v*s-g*h*s+g*n*f-e*v*f-u*n*m+e*h*m)*E,t[14]=(g*a*s-o*v*s-g*n*c+e*v*c+o*n*m-e*a*m)*E,t[15]=(o*h*s-u*a*s+u*n*c-e*h*c-o*n*f+e*a*f)*E,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,g=r*h,v=o*u,m=o*h,p=a*h,M=c*l,x=c*u,_=c*h,b=n.x,w=n.y,E=n.z;return s[0]=(1-(v+p))*b,s[1]=(d+_)*b,s[2]=(g-x)*b,s[3]=0,s[4]=(d-_)*w,s[5]=(1-(f+p))*w,s[6]=(m+M)*w,s[7]=0,s[8]=(g+x)*E,s[9]=(m-M)*E,s[10]=(1-(f+v))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=as.set(s[0],s[1],s[2]).length();const o=as.set(s[4],s[5],s[6]).length(),a=as.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],wn.copy(this);const l=1/r,u=1/o,h=1/a;return wn.elements[0]*=l,wn.elements[1]*=l,wn.elements[2]*=l,wn.elements[4]*=u,wn.elements[5]*=u,wn.elements[6]*=u,wn.elements[8]*=h,wn.elements[9]*=h,wn.elements[10]*=h,e.setFromRotationMatrix(wn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ei){const c=this.elements,l=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),f=(n+s)/(n-s);let d,g;if(a===ei)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===vo)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ei){const c=this.elements,l=1/(e-t),u=1/(n-s),h=1/(o-r),f=(e+t)*l,d=(n+s)*u;let g,v;if(a===ei)g=(o+r)*h,v=-2*h;else if(a===vo)g=r*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const as=new P,wn=new Jt,bf=new P(0,0,0),Ef=new P(1,1,1),pi=new P,Nr=new P,an=new P,Hl=new Jt,Gl=new In;class Mn{constructor(t=0,e=0,n=0,s=Mn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Be(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Be(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Be(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Be(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gl.setFromEuler(this),this.setFromQuaternion(Gl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Mn.DEFAULT_ORDER="XYZ";class Ph{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Tf=0;const Vl=new P,cs=new In,Zn=new Jt,Fr=new P,js=new P,Af=new P,Cf=new In,Wl=new P(1,0,0),Xl=new P(0,1,0),ql=new P(0,0,1),Yl={type:"added"},Rf={type:"removed"},ls={type:"childadded",child:null},na={type:"childremoved",child:null};class De extends ks{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=Hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=De.DEFAULT_UP.clone();const t=new P,e=new Mn,n=new In,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new qt}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=De.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ph,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.multiply(cs),this}rotateOnWorldAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.premultiply(cs),this}rotateX(t){return this.rotateOnAxis(Wl,t)}rotateY(t){return this.rotateOnAxis(Xl,t)}rotateZ(t){return this.rotateOnAxis(ql,t)}translateOnAxis(t,e){return Vl.copy(t).applyQuaternion(this.quaternion),this.position.add(Vl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wl,t)}translateY(t){return this.translateOnAxis(Xl,t)}translateZ(t){return this.translateOnAxis(ql,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fr.copy(t):Fr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(js,Fr,this.up):Zn.lookAt(Fr,js,this.up),this.quaternion.setFromRotationMatrix(Zn),s&&(Zn.extractRotation(s.matrixWorld),cs.setFromRotationMatrix(Zn),this.quaternion.premultiply(cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yl),ls.child=t,this.dispatchEvent(ls),ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rf),na.child=t,this.dispatchEvent(na),na.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yl),ls.child=t,this.dispatchEvent(ls),ls.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,t,Af),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,Cf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}De.DEFAULT_UP=new P(0,1,0);De.DEFAULT_MATRIX_AUTO_UPDATE=!0;De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const bn=new P,Kn=new P,ia=new P,Jn=new P,us=new P,hs=new P,$l=new P,sa=new P,ra=new P,oa=new P,aa=new le,ca=new le,la=new le;class Cn{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),bn.subVectors(t,e),s.cross(bn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){bn.subVectors(s,e),Kn.subVectors(n,e),ia.subVectors(t,e);const o=bn.dot(bn),a=bn.dot(Kn),c=bn.dot(ia),l=Kn.dot(Kn),u=Kn.dot(ia),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(l*c-a*u)*f,g=(o*u-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Jn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Jn.x),c.addScaledVector(o,Jn.y),c.addScaledVector(a,Jn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return aa.setScalar(0),ca.setScalar(0),la.setScalar(0),aa.fromBufferAttribute(t,e),ca.fromBufferAttribute(t,n),la.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(aa,r.x),o.addScaledVector(ca,r.y),o.addScaledVector(la,r.z),o}static isFrontFacing(t,e,n,s){return bn.subVectors(n,e),Kn.subVectors(t,e),bn.cross(Kn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),bn.cross(Kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Cn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Cn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Cn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Cn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Cn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;us.subVectors(s,n),hs.subVectors(r,n),sa.subVectors(t,n);const c=us.dot(sa),l=hs.dot(sa);if(c<=0&&l<=0)return e.copy(n);ra.subVectors(t,s);const u=us.dot(ra),h=hs.dot(ra);if(u>=0&&h<=u)return e.copy(s);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(us,o);oa.subVectors(t,r);const d=us.dot(oa),g=hs.dot(oa);if(g>=0&&d<=g)return e.copy(r);const v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(hs,a);const m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return $l.subVectors(r,s),a=(h-u)/(h-u+(d-g)),e.copy(s).addScaledVector($l,a);const p=1/(m+v+f);return o=v*p,a=f*p,e.copy(n).addScaledVector(us,o).addScaledVector(hs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Lh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Or={h:0,s:0,l:0};function ua(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class rt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=jt.workingColorSpace){if(t=df(t,1),e=Be(e,0,1),n=Be(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ua(o,r,t+1/3),this.g=ua(o,r,t),this.b=ua(o,r,t-1/3)}return jt.toWorkingColorSpace(this,s),this}setStyle(t,e=nn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){const n=Lh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ii(t.r),this.g=ii(t.g),this.b=ii(t.b),this}copyLinearToSRGB(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return jt.fromWorkingColorSpace(We.copy(this),t),Math.round(Be(We.r*255,0,255))*65536+Math.round(Be(We.g*255,0,255))*256+Math.round(Be(We.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.fromWorkingColorSpace(We.copy(this),e);const n=We.r,s=We.g,r=We.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=jt.workingColorSpace){return jt.fromWorkingColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=nn){jt.fromWorkingColorSpace(We.copy(this),t);const e=We.r,n=We.g,s=We.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(mi),this.setHSL(mi.h+t,mi.s+e,mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(mi),t.getHSL(Or);const n=Yo(mi.h,Or.h,e),s=Yo(mi.s,Or.s,e),r=Yo(mi.l,Or.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const We=new rt;rt.NAMES=Lh;let Pf=0;class Vs extends ks{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=Hs(),this.name="",this.blending=Wi,this.side=Wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qa,this.blendDst=Ya,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=Cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ll,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ns,this.stencilZFail=ns,this.stencilZPass=ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Wi&&(n.blending=this.blending),this.side!==Wn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==qa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ya&&(n.blendDst=this.blendDst),this.blendEquation!==Hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Cs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ll&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class oi extends Vs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ce=new P,zr=new lt;class He{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Il,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)zr.fromBufferAttribute(this,e),zr.applyMatrix3(t),this.setXY(e,zr.x,zr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Zs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=tn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Zs(e,this.array)),e}setX(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Zs(e,this.array)),e}setY(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Zs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Zs(e,this.array)),e}setW(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array),s=tn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array),s=tn(s,this.array),r=tn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Il&&(t.usage=this.usage),t}}class Ih extends He{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Dh extends He{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ct extends He{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Lf=0;const dn=new Jt,ha=new De,fs=new P,cn=new Qi,Qs=new Qi,ze=new P;class se extends ks{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Th(t)?Dh:Ih)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return dn.makeRotationFromQuaternion(t),this.applyMatrix4(dn),this}rotateX(t){return dn.makeRotationX(t),this.applyMatrix4(dn),this}rotateY(t){return dn.makeRotationY(t),this.applyMatrix4(dn),this}rotateZ(t){return dn.makeRotationZ(t),this.applyMatrix4(dn),this}translate(t,e,n){return dn.makeTranslation(t,e,n),this.applyMatrix4(dn),this}scale(t,e,n){return dn.makeScale(t,e,n),this.applyMatrix4(dn),this}lookAt(t){return ha.lookAt(t),ha.updateMatrix(),this.applyMatrix4(ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ct(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(cn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Qs.setFromBufferAttribute(a),this.morphTargetsRelative?(ze.addVectors(cn.min,Qs.min),cn.expandByPoint(ze),ze.addVectors(cn.max,Qs.max),cn.expandByPoint(ze)):(cn.expandByPoint(Qs.min),cn.expandByPoint(Qs.max))}cn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ze.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ze));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)ze.fromBufferAttribute(a,l),c&&(fs.fromBufferAttribute(t,l),ze.add(fs)),s=Math.max(s,n.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new He(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new P,c[A]=new P;const l=new P,u=new P,h=new P,f=new lt,d=new lt,g=new lt,v=new P,m=new P;function p(A,S,y){l.fromBufferAttribute(n,A),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,y),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,y),u.sub(l),h.sub(l),d.sub(f),g.sub(f);const R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(R),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(R),a[A].add(v),a[S].add(v),a[y].add(v),c[A].add(m),c[S].add(m),c[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let A=0,S=M.length;A<S;++A){const y=M[A],R=y.start,D=y.count;for(let U=R,B=R+D;U<B;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const x=new P,_=new P,b=new P,w=new P;function E(A){b.fromBufferAttribute(s,A),w.copy(b);const S=a[A];x.copy(S),x.sub(b.multiplyScalar(b.dot(S))).normalize(),_.crossVectors(w,S);const R=_.dot(c[A])<0?-1:1;o.setXYZW(A,x.x,x.y,x.z,R)}for(let A=0,S=M.length;A<S;++A){const y=M[A],R=y.start,D=y.count;for(let U=R,B=R+D;U<B;U+=3)E(t.getX(U+0)),E(t.getX(U+1)),E(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new P,r=new P,o=new P,a=new P,c=new P,l=new P,u=new P,h=new P;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u);let d=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*u;for(let p=0;p<u;p++)f[g++]=l[d++]}return new He(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new se,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){const f=l[u],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const d=l[h];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(e))}const r=t.morphAttributes;for(const l in r){const u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Zl=new Jt,Di=new Rh,Br=new Gs,Kl=new P,kr=new P,Hr=new P,Gr=new P,fa=new P,Vr=new P,Jl=new P,Wr=new P;class Gt extends De{constructor(t=new se,e=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Vr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],h=r[c];u!==0&&(fa.fromBufferAttribute(h,t),o?Vr.addScaledVector(fa,u):Vr.addScaledVector(fa.sub(e),u))}e.add(Vr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(r),Di.copy(t.ray).recast(t.near),!(Br.containsPoint(Di.origin)===!1&&(Di.intersectSphere(Br,Kl)===null||Di.origin.distanceToSquared(Kl)>(t.far-t.near)**2))&&(Zl.copy(r).invert(),Di.copy(t.ray).applyMatrix4(Zl),!(n.boundingBox!==null&&Di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Di)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),x=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=M,b=x;_<b;_+=3){const w=a.getX(_),E=a.getX(_+1),A=a.getX(_+2);s=Xr(this,p,t,n,l,u,h,w,E,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const M=a.getX(m),x=a.getX(m+1),_=a.getX(m+2);s=Xr(this,o,t,n,l,u,h,M,x,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),x=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=M,b=x;_<b;_+=3){const w=_,E=_+1,A=_+2;s=Xr(this,p,t,n,l,u,h,w,E,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const M=m,x=m+1,_=m+2;s=Xr(this,o,t,n,l,u,h,M,x,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function If(i,t,e,n,s,r,o,a){let c;if(t.side===qe?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Wn,a),c===null)return null;Wr.copy(a),Wr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Wr);return l<e.near||l>e.far?null:{distance:l,point:Wr.clone(),object:i}}function Xr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,kr),i.getVertexPosition(c,Hr),i.getVertexPosition(l,Gr);const u=If(i,t,e,n,kr,Hr,Gr,Jl);if(u){const h=new P;Cn.getBarycoord(Jl,kr,Hr,Gr,h),s&&(u.uv=Cn.getInterpolatedAttribute(s,a,c,l,h,new lt)),r&&(u.uv1=Cn.getInterpolatedAttribute(r,a,c,l,h,new lt)),o&&(u.normal=Cn.getInterpolatedAttribute(o,a,c,l,h,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new P,materialIndex:0};Cn.getNormal(kr,Hr,Gr,f.normal),u.face=f,u.barycoord=h}return u}class Ws extends se{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],h=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ct(l,3)),this.setAttribute("normal",new Ct(u,3)),this.setAttribute("uv",new Ct(h,2));function g(v,m,p,M,x,_,b,w,E,A,S){const y=_/E,R=b/A,D=_/2,U=b/2,B=w/2,V=E+1,z=A+1;let K=0,X=0;const st=new P;for(let ft=0;ft<z;ft++){const ut=ft*R-U;for(let At=0;At<V;At++){const et=At*y-D;st[v]=et*M,st[m]=ut*x,st[p]=B,l.push(st.x,st.y,st.z),st[v]=0,st[m]=0,st[p]=w>0?1:-1,u.push(st.x,st.y,st.z),h.push(At/E),h.push(1-ft/A),K+=1}}for(let ft=0;ft<A;ft++)for(let ut=0;ut<E;ut++){const At=f+ut+V*ft,et=f+ut+V*(ft+1),G=f+(ut+1)+V*(ft+1),O=f+(ut+1)+V*ft;c.push(At,et,O),c.push(et,G,O),X+=6}a.addGroup(d,X,S),d+=X,f+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ws(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Us(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ze(i){const t={};for(let e=0;e<i.length;e++){const n=Us(i[e]);for(const s in n)t[s]=n[s]}return t}function Df(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Uh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}const Ns={clone:Us,merge:Ze};var Uf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ie extends Vs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Uf,this.fragmentShader=Nf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Us(t.uniforms),this.uniformsGroups=Df(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Nh extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=ei}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const gi=new P,jl=new lt,Ql=new lt;class ln extends Nh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Pc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(qo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Pc*2*Math.atan(Math.tan(qo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gi.x,gi.y).multiplyScalar(-t/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gi.x,gi.y).multiplyScalar(-t/gi.z)}getViewSize(t,e){return this.getViewBounds(t,jl,Ql),e.subVectors(Ql,jl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(qo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ds=-90,ps=1;class Ff extends De{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ln(ds,ps,t,e);s.layers=this.layers,this.add(s);const r=new ln(ds,ps,t,e);r.layers=this.layers,this.add(r);const o=new ln(ds,ps,t,e);o.layers=this.layers,this.add(o);const a=new ln(ds,ps,t,e);a.layers=this.layers,this.add(a);const c=new ln(ds,ps,t,e);c.layers=this.layers,this.add(c);const l=new ln(ds,ps,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===vo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Fh extends Ye{constructor(t,e,n,s,r,o,a,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:Rs,super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Of extends vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Fh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Rn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ws(5,5,5),r=new Ie({name:"CubemapFromEquirect",uniforms:Us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:ni});r.uniforms.tEquirect.value=e;const o=new Gt(s,r),a=e.minFilter;return e.minFilter===xi&&(e.minFilter=Rn),new Ff(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const da=new P,zf=new P,Bf=new qt;class zi{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=da.subVectors(n,e).cross(zf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(da),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Bf.getNormalMatrix(t),s=this.coplanarPoint(da).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ui=new Gs,qr=new P;class nl{constructor(t=new zi,e=new zi,n=new zi,s=new zi,r=new zi,o=new zi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ei){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],h=s[6],f=s[7],d=s[8],g=s[9],v=s[10],m=s[11],p=s[12],M=s[13],x=s[14],_=s[15];if(n[0].setComponents(c-r,f-l,m-d,_-p).normalize(),n[1].setComponents(c+r,f+l,m+d,_+p).normalize(),n[2].setComponents(c+o,f+u,m+g,_+M).normalize(),n[3].setComponents(c-o,f-u,m-g,_-M).normalize(),n[4].setComponents(c-a,f-h,m-v,_-x).normalize(),e===ei)n[5].setComponents(c+a,f+h,m+v,_+x).normalize();else if(e===vo)n[5].setComponents(a,h,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(t){return Ui.center.set(0,0,0),Ui.radius=.7071067811865476,Ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(qr.x=s.normal.x>0?t.max.x:t.min.x,qr.y=s.normal.y>0?t.max.y:t.min.y,qr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(qr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Oh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function kf(i){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){const g=h[f],v=h[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){const v=h[d];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class ci extends se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=t/a,f=e/c,d=[],g=[],v=[],m=[];for(let p=0;p<u;p++){const M=p*f-o;for(let x=0;x<l;x++){const _=x*h-r;g.push(_,-M,0),v.push(0,0,1),m.push(x/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){const x=M+l*p,_=M+l*(p+1),b=M+1+l*(p+1),w=M+1+l*p;d.push(x,_,w),d.push(_,b,w)}this.setIndex(d),this.setAttribute("position",new Ct(g,3)),this.setAttribute("normal",new Ct(v,3)),this.setAttribute("uv",new Ct(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ci(t.width,t.height,t.widthSegments,t.heightSegments)}}var Hf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gf=`#ifdef USE_ALPHAHASH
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
#endif`,Vf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yf=`#ifdef USE_AOMAP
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
#endif`,$f=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zf=`#ifdef USE_BATCHING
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
#endif`,Kf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,td=`#ifdef USE_IRIDESCENCE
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
#endif`,ed=`#ifdef USE_BUMPMAP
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
#endif`,nd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,id=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,od=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ad=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ld=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ud=`#define PI 3.141592653589793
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
} // validated`,hd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fd=`vec3 transformedNormal = objectNormal;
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
#endif`,dd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,md=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vd="gl_FragColor = linearToOutputTexel( gl_FragColor );",_d=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xd=`#ifdef USE_ENVMAP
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
#endif`,Md=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,yd=`#ifdef USE_ENVMAP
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
#endif`,Sd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wd=`#ifdef USE_ENVMAP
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
#endif`,bd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ed=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Td=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ad=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cd=`#ifdef USE_GRADIENTMAP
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
}`,Rd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ld=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Id=`uniform bool receiveShadow;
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
#endif`,Dd=`#ifdef USE_ENVMAP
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
#endif`,Ud=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Od=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zd=`PhysicalMaterial material;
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
#endif`,Bd=`struct PhysicalMaterial {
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
}`,kd=`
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
#endif`,Hd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$d=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kd=`#if defined( USE_POINTS_UV )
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
#endif`,Jd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ep=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,np=`#ifdef USE_MORPHTARGETS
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
#endif`,ip=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lp=`#ifdef USE_NORMALMAP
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
#endif`,up=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_p=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ep=`float getShadowMask() {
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
}`,Tp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ap=`#ifdef USE_SKINNING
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
#endif`,Cp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rp=`#ifdef USE_SKINNING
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
#endif`,Pp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ip=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Up=`#ifdef USE_TRANSMISSION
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
#endif`,Np=`#ifdef USE_TRANSMISSION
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
#endif`,Fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const kp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hp=`uniform sampler2D t2D;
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
}`,Gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qp=`#include <common>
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
}`,Yp=`#if DEPTH_PACKING == 3200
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
}`,$p=`#define DISTANCE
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
}`,Zp=`#define DISTANCE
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
}`,Kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jp=`uniform float scale;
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
}`,Qp=`uniform vec3 diffuse;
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
}`,tm=`#include <common>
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
}`,em=`uniform vec3 diffuse;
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
}`,nm=`#define LAMBERT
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
}`,im=`#define LAMBERT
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
}`,sm=`#define MATCAP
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
}`,rm=`#define MATCAP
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
}`,om=`#define NORMAL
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
}`,am=`#define NORMAL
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
}`,cm=`#define PHONG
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
}`,lm=`#define PHONG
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
}`,um=`#define STANDARD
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
}`,hm=`#define STANDARD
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
}`,fm=`#define TOON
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
}`,dm=`#define TOON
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
}`,pm=`uniform float size;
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
}`,mm=`uniform vec3 diffuse;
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
}`,gm=`#include <common>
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
}`,vm=`uniform vec3 color;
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
}`,_m=`uniform float rotation;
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
}`,xm=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:Hf,alphahash_pars_fragment:Gf,alphamap_fragment:Vf,alphamap_pars_fragment:Wf,alphatest_fragment:Xf,alphatest_pars_fragment:qf,aomap_fragment:Yf,aomap_pars_fragment:$f,batching_pars_vertex:Zf,batching_vertex:Kf,begin_vertex:Jf,beginnormal_vertex:jf,bsdfs:Qf,iridescence_fragment:td,bumpmap_pars_fragment:ed,clipping_planes_fragment:nd,clipping_planes_pars_fragment:id,clipping_planes_pars_vertex:sd,clipping_planes_vertex:rd,color_fragment:od,color_pars_fragment:ad,color_pars_vertex:cd,color_vertex:ld,common:ud,cube_uv_reflection_fragment:hd,defaultnormal_vertex:fd,displacementmap_pars_vertex:dd,displacementmap_vertex:pd,emissivemap_fragment:md,emissivemap_pars_fragment:gd,colorspace_fragment:vd,colorspace_pars_fragment:_d,envmap_fragment:xd,envmap_common_pars_fragment:Md,envmap_pars_fragment:yd,envmap_pars_vertex:Sd,envmap_physical_pars_fragment:Dd,envmap_vertex:wd,fog_vertex:bd,fog_pars_vertex:Ed,fog_fragment:Td,fog_pars_fragment:Ad,gradientmap_pars_fragment:Cd,lightmap_pars_fragment:Rd,lights_lambert_fragment:Pd,lights_lambert_pars_fragment:Ld,lights_pars_begin:Id,lights_toon_fragment:Ud,lights_toon_pars_fragment:Nd,lights_phong_fragment:Fd,lights_phong_pars_fragment:Od,lights_physical_fragment:zd,lights_physical_pars_fragment:Bd,lights_fragment_begin:kd,lights_fragment_maps:Hd,lights_fragment_end:Gd,logdepthbuf_fragment:Vd,logdepthbuf_pars_fragment:Wd,logdepthbuf_pars_vertex:Xd,logdepthbuf_vertex:qd,map_fragment:Yd,map_pars_fragment:$d,map_particle_fragment:Zd,map_particle_pars_fragment:Kd,metalnessmap_fragment:Jd,metalnessmap_pars_fragment:jd,morphinstance_vertex:Qd,morphcolor_vertex:tp,morphnormal_vertex:ep,morphtarget_pars_vertex:np,morphtarget_vertex:ip,normal_fragment_begin:sp,normal_fragment_maps:rp,normal_pars_fragment:op,normal_pars_vertex:ap,normal_vertex:cp,normalmap_pars_fragment:lp,clearcoat_normal_fragment_begin:up,clearcoat_normal_fragment_maps:hp,clearcoat_pars_fragment:fp,iridescence_pars_fragment:dp,opaque_fragment:pp,packing:mp,premultiplied_alpha_fragment:gp,project_vertex:vp,dithering_fragment:_p,dithering_pars_fragment:xp,roughnessmap_fragment:Mp,roughnessmap_pars_fragment:yp,shadowmap_pars_fragment:Sp,shadowmap_pars_vertex:wp,shadowmap_vertex:bp,shadowmask_pars_fragment:Ep,skinbase_vertex:Tp,skinning_pars_vertex:Ap,skinning_vertex:Cp,skinnormal_vertex:Rp,specularmap_fragment:Pp,specularmap_pars_fragment:Lp,tonemapping_fragment:Ip,tonemapping_pars_fragment:Dp,transmission_fragment:Up,transmission_pars_fragment:Np,uv_pars_fragment:Fp,uv_pars_vertex:Op,uv_vertex:zp,worldpos_vertex:Bp,background_vert:kp,background_frag:Hp,backgroundCube_vert:Gp,backgroundCube_frag:Vp,cube_vert:Wp,cube_frag:Xp,depth_vert:qp,depth_frag:Yp,distanceRGBA_vert:$p,distanceRGBA_frag:Zp,equirect_vert:Kp,equirect_frag:Jp,linedashed_vert:jp,linedashed_frag:Qp,meshbasic_vert:tm,meshbasic_frag:em,meshlambert_vert:nm,meshlambert_frag:im,meshmatcap_vert:sm,meshmatcap_frag:rm,meshnormal_vert:om,meshnormal_frag:am,meshphong_vert:cm,meshphong_frag:lm,meshphysical_vert:um,meshphysical_frag:hm,meshtoon_vert:fm,meshtoon_frag:dm,points_vert:pm,points_frag:mm,shadow_vert:gm,shadow_frag:vm,sprite_vert:_m,sprite_frag:xm},_t={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Fn={basic:{uniforms:Ze([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:Ze([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new rt(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:Ze([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:Ze([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:Ze([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new rt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:Ze([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:Ze([_t.points,_t.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:Ze([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:Ze([_t.common,_t.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:Ze([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:Ze([_t.sprite,_t.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:Ze([_t.common,_t.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:Ze([_t.lights,_t.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Fn.physical={uniforms:Ze([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};const Yr={r:0,b:0,g:0},Ni=new Mn,Mm=new Jt;function ym(i,t,e,n,s,r,o){const a=new rt(0);let c=r===!0?0:1,l,u,h=null,f=0,d=null;function g(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?e:t).get(x)),x}function v(M){let x=!1;const _=g(M);_===null?p(a,c):_&&_.isColor&&(p(_,1),x=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,x){const _=g(x);_&&(_.isCubeTexture||_.mapping===Po)?(u===void 0&&(u=new Gt(new Ws(1,1,1),new Ie({name:"BackgroundCubeMaterial",uniforms:Us(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ni.copy(x.backgroundRotation),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Mm.makeRotationFromEuler(Ni)),u.material.toneMapped=jt.getTransfer(_.colorSpace)!==ue,(h!==_||f!==_.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=_,f=_.version,d=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Gt(new ci(2,2),new Ie({name:"BackgroundMaterial",uniforms:Us(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=jt.getTransfer(_.colorSpace)!==ue,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,x){M.getRGB(Yr,Uh(i)),n.buffers.color.setClear(Yr.r,Yr.g,Yr.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(M,x=1){a.set(M),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:v,addToRenderList:m}}function Sm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(y,R,D,U,B){let V=!1;const z=h(U,D,R);r!==z&&(r=z,l(r.object)),V=d(y,U,D,B),V&&g(y,U,D,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,_(y,R,D,U),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function h(y,R,D){const U=D.wireframe===!0;let B=n[y.id];B===void 0&&(B={},n[y.id]=B);let V=B[R.id];V===void 0&&(V={},B[R.id]=V);let z=V[U];return z===void 0&&(z=f(c()),V[U]=z),z}function f(y){const R=[],D=[],U=[];for(let B=0;B<e;B++)R[B]=0,D[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:U,object:y,attributes:{},index:null}}function d(y,R,D,U){const B=r.attributes,V=R.attributes;let z=0;const K=D.getAttributes();for(const X in K)if(K[X].location>=0){const ft=B[X];let ut=V[X];if(ut===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(ut=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(ut=y.instanceColor)),ft===void 0||ft.attribute!==ut||ut&&ft.data!==ut.data)return!0;z++}return r.attributesNum!==z||r.index!==U}function g(y,R,D,U){const B={},V=R.attributes;let z=0;const K=D.getAttributes();for(const X in K)if(K[X].location>=0){let ft=V[X];ft===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(ft=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(ft=y.instanceColor));const ut={};ut.attribute=ft,ft&&ft.data&&(ut.data=ft.data),B[X]=ut,z++}r.attributes=B,r.attributesNum=z,r.index=U}function v(){const y=r.newAttributes;for(let R=0,D=y.length;R<D;R++)y[R]=0}function m(y){p(y,0)}function p(y,R){const D=r.newAttributes,U=r.enabledAttributes,B=r.attributeDivisors;D[y]=1,U[y]===0&&(i.enableVertexAttribArray(y),U[y]=1),B[y]!==R&&(i.vertexAttribDivisor(y,R),B[y]=R)}function M(){const y=r.newAttributes,R=r.enabledAttributes;for(let D=0,U=R.length;D<U;D++)R[D]!==y[D]&&(i.disableVertexAttribArray(D),R[D]=0)}function x(y,R,D,U,B,V,z){z===!0?i.vertexAttribIPointer(y,R,D,B,V):i.vertexAttribPointer(y,R,D,U,B,V)}function _(y,R,D,U){v();const B=U.attributes,V=D.getAttributes(),z=R.defaultAttributeValues;for(const K in V){const X=V[K];if(X.location>=0){let st=B[K];if(st===void 0&&(K==="instanceMatrix"&&y.instanceMatrix&&(st=y.instanceMatrix),K==="instanceColor"&&y.instanceColor&&(st=y.instanceColor)),st!==void 0){const ft=st.normalized,ut=st.itemSize,At=t.get(st);if(At===void 0)continue;const et=At.buffer,G=At.type,O=At.bytesPerElement,J=G===i.INT||G===i.UNSIGNED_INT||st.gpuType===Zc;if(st.isInterleavedBufferAttribute){const q=st.data,ct=q.stride,ht=st.offset;if(q.isInstancedInterleavedBuffer){for(let bt=0;bt<X.locationSize;bt++)p(X.location+bt,q.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let bt=0;bt<X.locationSize;bt++)m(X.location+bt);i.bindBuffer(i.ARRAY_BUFFER,et);for(let bt=0;bt<X.locationSize;bt++)x(X.location+bt,ut/X.locationSize,G,ft,ct*O,(ht+ut/X.locationSize*bt)*O,J)}else{if(st.isInstancedBufferAttribute){for(let q=0;q<X.locationSize;q++)p(X.location+q,st.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let q=0;q<X.locationSize;q++)m(X.location+q);i.bindBuffer(i.ARRAY_BUFFER,et);for(let q=0;q<X.locationSize;q++)x(X.location+q,ut/X.locationSize,G,ft,ut*O,ut/X.locationSize*q*O,J)}}else if(z!==void 0){const ft=z[K];if(ft!==void 0)switch(ft.length){case 2:i.vertexAttrib2fv(X.location,ft);break;case 3:i.vertexAttrib3fv(X.location,ft);break;case 4:i.vertexAttrib4fv(X.location,ft);break;default:i.vertexAttrib1fv(X.location,ft)}}}}M()}function b(){A();for(const y in n){const R=n[y];for(const D in R){const U=R[D];for(const B in U)u(U[B].object),delete U[B];delete R[D]}delete n[y]}}function w(y){if(n[y.id]===void 0)return;const R=n[y.id];for(const D in R){const U=R[D];for(const B in U)u(U[B].object),delete U[B];delete R[D]}delete n[y.id]}function E(y){for(const R in n){const D=n[R];if(D[y.id]===void 0)continue;const U=D[y.id];for(const B in U)u(U[B].object),delete U[B];delete D[y.id]}}function A(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:S,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function wm(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];e.update(d,n,1)}function c(l,u,h,f){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*f[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function bm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Pn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const A=E===Hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==ri&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Bn&&!A)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:b,maxSamples:w}}function Em(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new zi,a=new qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){const g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{const M=r?0:n,x=M*4;let _=p.clippingState||null;c.value=_,_=u(g,f,x,d);for(let b=0;b!==x;++b)_[b]=e[b];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,g){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=d+v*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,_=d;x!==v;++x,_+=4)o.copy(h[x]).applyMatrix4(M,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Tm(i){let t=new WeakMap;function e(o,a){return a===ec?o.mapping=Rs:a===nc&&(o.mapping=Ps),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ec||a===nc)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Of(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class il extends Nh{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const xs=4,tu=[.125,.215,.35,.446,.526,.582],Gi=20,pa=new il,eu=new rt;let ma=null,ga=0,va=0,_a=!1;const Bi=(1+Math.sqrt(5))/2,ms=1/Bi,nu=[new P(-Bi,ms,0),new P(Bi,ms,0),new P(-ms,0,Bi),new P(ms,0,Bi),new P(0,Bi,-ms),new P(0,Bi,ms),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class xo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ma=this._renderer.getRenderTarget(),ga=this._renderer.getActiveCubeFace(),va=this._renderer.getActiveMipmapLevel(),_a=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ru(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=su(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ma,ga,va),this._renderer.xr.enabled=_a,t.scissorTest=!1,$r(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Rs||t.mapping===Ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ma=this._renderer.getRenderTarget(),ga=this._renderer.getActiveCubeFace(),va=this._renderer.getActiveMipmapLevel(),_a=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Rn,minFilter:Rn,generateMipmaps:!1,type:Hn,format:Pn,colorSpace:Bs,depthBuffer:!1},s=iu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=iu(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Am(r)),this._blurMaterial=Cm(r,t,e)}return s}_compileMaterial(t){const e=new Gt(this._lodPlanes[0],t);this._renderer.compile(e,pa)}_sceneToCubeUV(t,e,n,s){const a=new ln(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(eu),u.toneMapping=Mi,u.autoClear=!1;const d=new oi({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),g=new Gt(new Ws,d);let v=!1;const m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,v=!0):(d.color.copy(eu),v=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):M===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const x=this._cubeSize;$r(s,M*x,p>2?x:0,x,x),u.setRenderTarget(s),v&&u.render(g,a),u.render(t,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Rs||t.mapping===Ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ru()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=su());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Gt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;$r(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,pa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=nu[(s-r-1)%nu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Gt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Gi-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):Gi;m>Gi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Gi}`);const p=[];let M=0;for(let E=0;E<Gi;++E){const A=E/v,S=Math.exp(-A*A/2);p.push(S),E===0?M+=S:E<m&&(M+=2*S)}for(let E=0;E<p.length;E++)p[E]=p[E]/M;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;const _=this._sizeLods[s],b=3*_*(s>x-xs?s-x+xs:0),w=4*(this._cubeSize-_);$r(e,b,w,3*_,2*_),c.setRenderTarget(e),c.render(h,pa)}}function Am(i){const t=[],e=[],n=[];let s=i;const r=i-xs+1+tu.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-xs?c=tu[o-i+xs-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,v=3,m=2,p=1,M=new Float32Array(v*g*d),x=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let w=0;w<d;w++){const E=w%3*2/3-1,A=w>2?0:-1,S=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];M.set(S,v*g*w),x.set(f,m*g*w);const y=[w,w,w,w,w,w];_.set(y,p*g*w)}const b=new se;b.setAttribute("position",new He(M,v)),b.setAttribute("uv",new He(x,m)),b.setAttribute("faceIndex",new He(_,p)),t.push(b),s>xs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function iu(i,t,e){const n=new vn(i,t,e);return n.texture.mapping=Po,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $r(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Cm(i,t,e){const n=new Float32Array(Gi),s=new P(0,1,0);return new Ie({name:"SphericalGaussianBlur",defines:{n:Gi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:sl(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function su(){return new Ie({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sl(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function ru(){return new Ie({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function sl(){return`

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
	`}function Rm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===ec||c===nc,u=c===Rs||c===Ps;if(l||u){let h=t.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new xo(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new xo(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Pm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&cr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Lm(i,t,e,n){const s={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const v=f.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(h){const f=h.attributes;for(const g in f)t.update(f[g],i.ARRAY_BUFFER);const d=h.morphAttributes;for(const g in d){const v=d[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],i.ARRAY_BUFFER)}}function l(h){const f=[],d=h.index,g=h.attributes.position;let v=0;if(d!==null){const M=d.array;v=d.version;for(let x=0,_=M.length;x<_;x+=3){const b=M[x+0],w=M[x+1],E=M[x+2];f.push(b,w,w,E,E,b)}}else if(g!==void 0){const M=g.array;v=g.version;for(let x=0,_=M.length/3-1;x<_;x+=3){const b=x+0,w=x+1,E=x+2;f.push(b,w,w,E,E,b)}}else return;const m=new(Th(f)?Dh:Ih)(f,1);m.version=v;const p=r.get(h);p&&t.remove(p),r.set(h,m)}function u(h){const f=r.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Im(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function u(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function h(f,d,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,g);let p=0;for(let M=0;M<g;M++)p+=d[M]*v[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Dm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Um(i,t,e){const n=new WeakMap,s=new le;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let y=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var d=y;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let b=a.attributes.position.count*_,w=1;b>t.maxTextureSize&&(w=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const E=new Float32Array(b*w*4*h),A=new Ch(E,b,w,h);A.type=Bn,A.needsUpdate=!0;const S=_*4;for(let R=0;R<h;R++){const D=p[R],U=M[R],B=x[R],V=b*w*4*R;for(let z=0;z<D.count;z++){const K=z*S;g===!0&&(s.fromBufferAttribute(D,z),E[V+K+0]=s.x,E[V+K+1]=s.y,E[V+K+2]=s.z,E[V+K+3]=0),v===!0&&(s.fromBufferAttribute(U,z),E[V+K+4]=s.x,E[V+K+5]=s.y,E[V+K+6]=s.z,E[V+K+7]=0),m===!0&&(s.fromBufferAttribute(B,z),E[V+K+8]=s.x,E[V+K+9]=s.y,E[V+K+10]=s.z,E[V+K+11]=B.itemSize===4?s.w:1)}}f={count:h,texture:A,size:new lt(b,w)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const v=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Nm(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}class rl extends Ye{constructor(t,e,n,s,r,o,a,c,l,u=Xi){if(u!==Xi&&u!==Ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Xi&&(n=Ei),n===void 0&&u===Ds&&(n=Is),super(null,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ke,this.minFilter=c!==void 0?c:Ke,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const zh=new Ye,ou=new rl(1,1),Bh=new Ch,kh=new Sf,Hh=new Fh,au=[],cu=[],lu=new Float32Array(16),uu=new Float32Array(9),hu=new Float32Array(4);function Xs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=au[s];if(r===void 0&&(r=new Float32Array(s),au[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ne(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Io(i,t){let e=cu[t];e===void 0&&(e=new Int32Array(t),cu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Fm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Om(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2fv(this.addr,t),Fe(e,t)}}function zm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;i.uniform3fv(this.addr,t),Fe(e,t)}}function Bm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4fv(this.addr,t),Fe(e,t)}}function km(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;hu.set(n),i.uniformMatrix2fv(this.addr,!1,hu),Fe(e,n)}}function Hm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;uu.set(n),i.uniformMatrix3fv(this.addr,!1,uu),Fe(e,n)}}function Gm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;lu.set(n),i.uniformMatrix4fv(this.addr,!1,lu),Fe(e,n)}}function Vm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Wm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2iv(this.addr,t),Fe(e,t)}}function Xm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3iv(this.addr,t),Fe(e,t)}}function qm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4iv(this.addr,t),Fe(e,t)}}function Ym(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function $m(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2uiv(this.addr,t),Fe(e,t)}}function Zm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3uiv(this.addr,t),Fe(e,t)}}function Km(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4uiv(this.addr,t),Fe(e,t)}}function Jm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ou.compareFunction=Eh,r=ou):r=zh,e.setTexture2D(t||r,s)}function jm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||kh,s)}function Qm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Hh,s)}function tg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Bh,s)}function eg(i){switch(i){case 5126:return Fm;case 35664:return Om;case 35665:return zm;case 35666:return Bm;case 35674:return km;case 35675:return Hm;case 35676:return Gm;case 5124:case 35670:return Vm;case 35667:case 35671:return Wm;case 35668:case 35672:return Xm;case 35669:case 35673:return qm;case 5125:return Ym;case 36294:return $m;case 36295:return Zm;case 36296:return Km;case 35678:case 36198:case 36298:case 36306:case 35682:return Jm;case 35679:case 36299:case 36307:return jm;case 35680:case 36300:case 36308:case 36293:return Qm;case 36289:case 36303:case 36311:case 36292:return tg}}function ng(i,t){i.uniform1fv(this.addr,t)}function ig(i,t){const e=Xs(t,this.size,2);i.uniform2fv(this.addr,e)}function sg(i,t){const e=Xs(t,this.size,3);i.uniform3fv(this.addr,e)}function rg(i,t){const e=Xs(t,this.size,4);i.uniform4fv(this.addr,e)}function og(i,t){const e=Xs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ag(i,t){const e=Xs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function cg(i,t){const e=Xs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function lg(i,t){i.uniform1iv(this.addr,t)}function ug(i,t){i.uniform2iv(this.addr,t)}function hg(i,t){i.uniform3iv(this.addr,t)}function fg(i,t){i.uniform4iv(this.addr,t)}function dg(i,t){i.uniform1uiv(this.addr,t)}function pg(i,t){i.uniform2uiv(this.addr,t)}function mg(i,t){i.uniform3uiv(this.addr,t)}function gg(i,t){i.uniform4uiv(this.addr,t)}function vg(i,t,e){const n=this.cache,s=t.length,r=Io(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||zh,r[o])}function _g(i,t,e){const n=this.cache,s=t.length,r=Io(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||kh,r[o])}function xg(i,t,e){const n=this.cache,s=t.length,r=Io(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Hh,r[o])}function Mg(i,t,e){const n=this.cache,s=t.length,r=Io(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Bh,r[o])}function yg(i){switch(i){case 5126:return ng;case 35664:return ig;case 35665:return sg;case 35666:return rg;case 35674:return og;case 35675:return ag;case 35676:return cg;case 5124:case 35670:return lg;case 35667:case 35671:return ug;case 35668:case 35672:return hg;case 35669:case 35673:return fg;case 5125:return dg;case 36294:return pg;case 36295:return mg;case 36296:return gg;case 35678:case 36198:case 36298:case 36306:case 35682:return vg;case 35679:case 36299:case 36307:return _g;case 35680:case 36300:case 36308:case 36293:return xg;case 36289:case 36303:case 36311:case 36292:return Mg}}class Sg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=eg(e.type)}}class wg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yg(e.type)}}class bg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const xa=/(\w+)(\])?(\[|\.)?/g;function fu(i,t){i.seq.push(t),i.map[t.id]=t}function Eg(i,t,e){const n=i.name,s=n.length;for(xa.lastIndex=0;;){const r=xa.exec(n),o=xa.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){fu(e,l===void 0?new Sg(a,i,t):new wg(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new bg(a),fu(e,h)),e=h}}}class po{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Eg(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function du(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Tg=37297;let Ag=0;function Cg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const pu=new qt;function Rg(i){jt._getMatrix(pu,jt.workingColorSpace,i);const t=`mat3( ${pu.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(i)){case Lo:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function mu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Cg(i.getShaderSource(t),o)}else return s}function Pg(i,t){const e=Rg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Lg(i,t){let e;switch(t){case lh:e="Linear";break;case uh:e="Reinhard";break;case hh:e="Cineon";break;case $c:e="ACESFilmic";break;case fh:e="AgX";break;case dh:e="Neutral";break;case tf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Zr=new P;function Ig(){jt.getLuminanceCoefficients(Zr);const i=Zr.x.toFixed(4),t=Zr.y.toFixed(4),e=Zr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lr).join(`
`)}function Ug(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ng(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function lr(i){return i!==""}function gu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function vu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Fg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lc(i){return i.replace(Fg,zg)}const Og=new Map;function zg(i,t){let e=Yt[t];if(e===void 0){const n=Og.get(t);if(n!==void 0)e=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Lc(e)}const Bg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _u(i){return i.replace(Bg,kg)}function kg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Hg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===oh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ah?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===jn&&(t="SHADOWMAP_TYPE_VSM"),t}function Gg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Rs:case Ps:t="ENVMAP_TYPE_CUBE";break;case Po:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Vg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ps:t="ENVMAP_MODE_REFRACTION";break}return t}function Wg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ch:t="ENVMAP_BLENDING_MULTIPLY";break;case j0:t="ENVMAP_BLENDING_MIX";break;case Q0:t="ENVMAP_BLENDING_ADD";break}return t}function Xg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function qg(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Hg(e),l=Gg(e),u=Vg(e),h=Wg(e),f=Xg(e),d=Dg(e),g=Ug(r),v=s.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(lr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(lr).join(`
`),p.length>0&&(p+=`
`)):(m=[xu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lr).join(`
`),p=[xu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mi?"#define TONE_MAPPING":"",e.toneMapping!==Mi?Yt.tonemapping_pars_fragment:"",e.toneMapping!==Mi?Lg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,Pg("linearToOutputTexel",e.outputColorSpace),Ig(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(lr).join(`
`)),o=Lc(o),o=gu(o,e),o=vu(o,e),a=Lc(a),a=gu(a,e),a=vu(a,e),o=_u(o),a=_u(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Dl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Dl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=M+m+o,_=M+p+a,b=du(s,s.VERTEX_SHADER,x),w=du(s,s.FRAGMENT_SHADER,_);s.attachShader(v,b),s.attachShader(v,w),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function E(R){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(v).trim(),U=s.getShaderInfoLog(b).trim(),B=s.getShaderInfoLog(w).trim();let V=!0,z=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,b,w);else{const K=mu(s,b,"vertex"),X=mu(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+K+`
`+X)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(U===""||B==="")&&(z=!1);z&&(R.diagnostics={runnable:V,programLog:D,vertexShader:{log:U,prefix:m},fragmentShader:{log:B,prefix:p}})}s.deleteShader(b),s.deleteShader(w),A=new po(s,v),S=Ng(s,v)}let A;this.getUniforms=function(){return A===void 0&&E(this),A};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,Tg)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ag++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=w,this}let Yg=0;class $g{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Zg(t),e.set(t,n)),n}}class Zg{constructor(t){this.id=Yg++,this.code=t,this.usedTimes=0}}function Kg(i,t,e,n,s,r,o){const a=new Ph,c=new $g,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,y,R,D,U){const B=D.fog,V=U.geometry,z=S.isMeshStandardMaterial?D.environment:null,K=(S.isMeshStandardMaterial?e:t).get(S.envMap||z),X=K&&K.mapping===Po?K.image.height:null,st=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const ft=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ut=ft!==void 0?ft.length:0;let At=0;V.morphAttributes.position!==void 0&&(At=1),V.morphAttributes.normal!==void 0&&(At=2),V.morphAttributes.color!==void 0&&(At=3);let et,G,O,J;if(st){const re=Fn[st];et=re.vertexShader,G=re.fragmentShader}else et=S.vertexShader,G=S.fragmentShader,c.update(S),O=c.getVertexShaderID(S),J=c.getFragmentShaderID(S);const q=i.getRenderTarget(),ct=i.state.buffers.depth.getReversed(),ht=U.isInstancedMesh===!0,bt=U.isBatchedMesh===!0,xt=!!S.map,Et=!!S.matcap,Ht=!!K,N=!!S.aoMap,he=!!S.lightMap,Ot=!!S.bumpMap,zt=!!S.normalMap,Mt=!!S.displacementMap,kt=!!S.emissiveMap,yt=!!S.metalnessMap,L=!!S.roughnessMap,T=S.anisotropy>0,W=S.clearcoat>0,nt=S.dispersion>0,ot=S.iridescence>0,Q=S.sheen>0,It=S.transmission>0,gt=T&&!!S.anisotropyMap,tt=W&&!!S.clearcoatMap,wt=W&&!!S.clearcoatNormalMap,j=W&&!!S.clearcoatRoughnessMap,at=ot&&!!S.iridescenceMap,Pt=ot&&!!S.iridescenceThicknessMap,Rt=Q&&!!S.sheenColorMap,dt=Q&&!!S.sheenRoughnessMap,Bt=!!S.specularMap,Lt=!!S.specularColorMap,fe=!!S.specularIntensityMap,F=It&&!!S.transmissionMap,pt=It&&!!S.thicknessMap,Z=!!S.gradientMap,it=!!S.alphaMap,vt=S.alphaTest>0,St=!!S.alphaHash,Vt=!!S.extensions;let de=Mi;S.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(de=i.toneMapping);const Oe={shaderID:st,shaderType:S.type,shaderName:S.name,vertexShader:et,fragmentShader:G,defines:S.defines,customVertexShaderID:O,customFragmentShaderID:J,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:bt,batchingColor:bt&&U._colorsTexture!==null,instancing:ht,instancingColor:ht&&U.instanceColor!==null,instancingMorph:ht&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Bs,alphaToCoverage:!!S.alphaToCoverage,map:xt,matcap:Et,envMap:Ht,envMapMode:Ht&&K.mapping,envMapCubeUVHeight:X,aoMap:N,lightMap:he,bumpMap:Ot,normalMap:zt,displacementMap:f&&Mt,emissiveMap:kt,normalMapObjectSpace:zt&&S.normalMapType===rf,normalMapTangentSpace:zt&&S.normalMapType===bh,metalnessMap:yt,roughnessMap:L,anisotropy:T,anisotropyMap:gt,clearcoat:W,clearcoatMap:tt,clearcoatNormalMap:wt,clearcoatRoughnessMap:j,dispersion:nt,iridescence:ot,iridescenceMap:at,iridescenceThicknessMap:Pt,sheen:Q,sheenColorMap:Rt,sheenRoughnessMap:dt,specularMap:Bt,specularColorMap:Lt,specularIntensityMap:fe,transmission:It,transmissionMap:F,thicknessMap:pt,gradientMap:Z,opaque:S.transparent===!1&&S.blending===Wi&&S.alphaToCoverage===!1,alphaMap:it,alphaTest:vt,alphaHash:St,combine:S.combine,mapUv:xt&&v(S.map.channel),aoMapUv:N&&v(S.aoMap.channel),lightMapUv:he&&v(S.lightMap.channel),bumpMapUv:Ot&&v(S.bumpMap.channel),normalMapUv:zt&&v(S.normalMap.channel),displacementMapUv:Mt&&v(S.displacementMap.channel),emissiveMapUv:kt&&v(S.emissiveMap.channel),metalnessMapUv:yt&&v(S.metalnessMap.channel),roughnessMapUv:L&&v(S.roughnessMap.channel),anisotropyMapUv:gt&&v(S.anisotropyMap.channel),clearcoatMapUv:tt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:wt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:at&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:dt&&v(S.sheenRoughnessMap.channel),specularMapUv:Bt&&v(S.specularMap.channel),specularColorMapUv:Lt&&v(S.specularColorMap.channel),specularIntensityMapUv:fe&&v(S.specularIntensityMap.channel),transmissionMapUv:F&&v(S.transmissionMap.channel),thicknessMapUv:pt&&v(S.thicknessMap.channel),alphaMapUv:it&&v(S.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(zt||T),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!V.attributes.uv&&(xt||it),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:ct,skinning:U.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:At,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:xt&&S.map.isVideoTexture===!0&&jt.getTransfer(S.map.colorSpace)===ue,decodeVideoTextureEmissive:kt&&S.emissiveMap.isVideoTexture===!0&&jt.getTransfer(S.emissiveMap.colorSpace)===ue,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===pe,flipSided:S.side===qe,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Vt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&S.extensions.multiDraw===!0||bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function p(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const R in S.defines)y.push(R),y.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(M(y,S),x(y,S),y.push(i.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function M(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function x(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){const y=g[S.type];let R;if(y){const D=Fn[y];R=Ns.clone(D.uniforms)}else R=S.uniforms;return R}function b(S,y){let R;for(let D=0,U=u.length;D<U;D++){const B=u[D];if(B.cacheKey===y){R=B,++R.usedTimes;break}}return R===void 0&&(R=new qg(i,y,S,r),u.push(R)),R}function w(S){if(--S.usedTimes===0){const y=u.indexOf(S);u[y]=u[u.length-1],u.pop(),S.destroy()}}function E(S){c.remove(S)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:b,releaseProgram:w,releaseShaderCache:E,programs:u,dispose:A}}function Jg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function jg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Mu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function yu(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,f,d,g,v,m){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},i[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=v,p.group=m),t++,p}function a(h,f,d,g,v,m){const p=o(h,f,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(h,f,d,g,v,m){const p=o(h,f,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(h,f){e.length>1&&e.sort(h||jg),n.length>1&&n.sort(f||Mu),s.length>1&&s.sort(f||Mu)}function u(){for(let h=t,f=i.length;h<f;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function Qg(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new yu,i.set(n,[o])):s>=r.length?(o=new yu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function tv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new rt};break;case"SpotLight":e={position:new P,direction:new P,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":e={color:new rt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function ev(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let nv=0;function iv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function sv(i){const t=new tv,e=ev(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);const s=new P,r=new Jt,o=new Jt;function a(l){let u=0,h=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,M=0,x=0,_=0,b=0,w=0,E=0;l.sort(iv);for(let S=0,y=l.length;S<y;S++){const R=l[S],D=R.color,U=R.intensity,B=R.distance,V=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=D.r*U,h+=D.g*U,f+=D.b*U;else if(R.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(R.sh.coefficients[z],U);E++}else if(R.isDirectionalLight){const z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const K=R.shadow,X=e.get(R);X.shadowIntensity=K.intensity,X.shadowBias=K.bias,X.shadowNormalBias=K.normalBias,X.shadowRadius=K.radius,X.shadowMapSize=K.mapSize,n.directionalShadow[d]=X,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=R.shadow.matrix,M++}n.directional[d]=z,d++}else if(R.isSpotLight){const z=t.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(D).multiplyScalar(U),z.distance=B,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,n.spot[v]=z;const K=R.shadow;if(R.map&&(n.spotLightMap[b]=R.map,b++,K.updateMatrices(R),R.castShadow&&w++),n.spotLightMatrix[v]=K.matrix,R.castShadow){const X=e.get(R);X.shadowIntensity=K.intensity,X.shadowBias=K.bias,X.shadowNormalBias=K.normalBias,X.shadowRadius=K.radius,X.shadowMapSize=K.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=V,_++}v++}else if(R.isRectAreaLight){const z=t.get(R);z.color.copy(D).multiplyScalar(U),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=z,m++}else if(R.isPointLight){const z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){const K=R.shadow,X=e.get(R);X.shadowIntensity=K.intensity,X.shadowBias=K.bias,X.shadowNormalBias=K.normalBias,X.shadowRadius=K.radius,X.shadowMapSize=K.mapSize,X.shadowCameraNear=K.camera.near,X.shadowCameraFar=K.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=R.shadow.matrix,x++}n.point[g]=z,g++}else if(R.isHemisphereLight){const z=t.get(R);z.skyColor.copy(R.color).multiplyScalar(U),z.groundColor.copy(R.groundColor).multiplyScalar(U),n.hemi[p]=z,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const A=n.hash;(A.directionalLength!==d||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==M||A.numPointShadows!==x||A.numSpotShadows!==_||A.numSpotMaps!==b||A.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+b-w,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,A.directionalLength=d,A.pointLength=g,A.spotLength=v,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=M,A.numPointShadows=x,A.numSpotShadows=_,A.numSpotMaps=b,A.numLightProbes=E,n.version=nv++)}function c(l,u){let h=0,f=0,d=0,g=0,v=0;const m=u.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){const x=l[p];if(x.isDirectionalLight){const _=n.directional[h];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),h++}else if(x.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(x.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function Su(i){const t=new sv(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function rv(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Su(i),t.set(s,[a])):r>=o.length?(a=new Su(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class ov extends Vs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=nf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class av extends Vs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const cv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lv=`uniform sampler2D shadow_pass;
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
}`;function uv(i,t,e){let n=new nl;const s=new lt,r=new lt,o=new le,a=new ov({depthPacking:sf}),c=new av,l={},u=e.maxTextureSize,h={[Wn]:qe,[qe]:Wn,[pe]:pe},f=new Ie({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:cv,fragmentShader:lv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new se;g.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Gt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oh;let p=this.type;this.render=function(w,E,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const S=i.getRenderTarget(),y=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),D=i.state;D.setBlending(ni),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const U=p!==jn&&this.type===jn,B=p===jn&&this.type!==jn;for(let V=0,z=w.length;V<z;V++){const K=w[V],X=K.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const st=X.getFrameExtents();if(s.multiply(st),r.copy(X.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/st.x),s.x=r.x*st.x,X.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/st.y),s.y=r.y*st.y,X.mapSize.y=r.y)),X.map===null||U===!0||B===!0){const ut=this.type!==jn?{minFilter:Ke,magFilter:Ke}:{};X.map!==null&&X.map.dispose(),X.map=new vn(s.x,s.y,ut),X.map.texture.name=K.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();const ft=X.getViewportCount();for(let ut=0;ut<ft;ut++){const At=X.getViewport(ut);o.set(r.x*At.x,r.y*At.y,r.x*At.z,r.y*At.w),D.viewport(o),X.updateMatrices(K,ut),n=X.getFrustum(),_(E,A,X.camera,K,this.type)}X.isPointLightShadow!==!0&&this.type===jn&&M(X,A),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,y,R)};function M(w,E){const A=t.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new vn(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(E,null,A,f,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(E,null,A,d,v,null)}function x(w,E,A,S){let y=null;const R=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)y=R;else if(y=A.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const D=y.uuid,U=E.uuid;let B=l[D];B===void 0&&(B={},l[D]=B);let V=B[U];V===void 0&&(V=y.clone(),B[U]=V,E.addEventListener("dispose",b)),y=V}if(y.visible=E.visible,y.wireframe=E.wireframe,S===jn?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:h[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,A.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const D=i.properties.get(y);D.light=A}return y}function _(w,E,A,S,y){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===jn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);const U=t.update(w),B=w.material;if(Array.isArray(B)){const V=U.groups;for(let z=0,K=V.length;z<K;z++){const X=V[z],st=B[X.materialIndex];if(st&&st.visible){const ft=x(w,st,S,y);w.onBeforeShadow(i,w,E,A,U,ft,X),i.renderBufferDirect(A,null,U,ft,w,X),w.onAfterShadow(i,w,E,A,U,ft,X)}}}else if(B.visible){const V=x(w,B,S,y);w.onBeforeShadow(i,w,E,A,U,V,null),i.renderBufferDirect(A,null,U,V,w,null),w.onAfterShadow(i,w,E,A,U,V,null)}}const D=w.children;for(let U=0,B=D.length;U<B;U++)_(D[U],E,A,S,y)}function b(w){w.target.removeEventListener("dispose",b);for(const A in l){const S=l[A],y=w.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const hv={[$a]:Za,[Ka]:Qa,[Ja]:tc,[Cs]:ja,[Za]:$a,[Qa]:Ka,[tc]:Ja,[ja]:Cs};function fv(i,t){function e(){let F=!1;const pt=new le;let Z=null;const it=new le(0,0,0,0);return{setMask:function(vt){Z!==vt&&!F&&(i.colorMask(vt,vt,vt,vt),Z=vt)},setLocked:function(vt){F=vt},setClear:function(vt,St,Vt,de,Oe){Oe===!0&&(vt*=de,St*=de,Vt*=de),pt.set(vt,St,Vt,de),it.equals(pt)===!1&&(i.clearColor(vt,St,Vt,de),it.copy(pt))},reset:function(){F=!1,Z=null,it.set(-1,0,0,0)}}}function n(){let F=!1,pt=!1,Z=null,it=null,vt=null;return{setReversed:function(St){if(pt!==St){const Vt=t.get("EXT_clip_control");pt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT);const de=vt;vt=null,this.setClear(de)}pt=St},getReversed:function(){return pt},setTest:function(St){St?q(i.DEPTH_TEST):ct(i.DEPTH_TEST)},setMask:function(St){Z!==St&&!F&&(i.depthMask(St),Z=St)},setFunc:function(St){if(pt&&(St=hv[St]),it!==St){switch(St){case $a:i.depthFunc(i.NEVER);break;case Za:i.depthFunc(i.ALWAYS);break;case Ka:i.depthFunc(i.LESS);break;case Cs:i.depthFunc(i.LEQUAL);break;case Ja:i.depthFunc(i.EQUAL);break;case ja:i.depthFunc(i.GEQUAL);break;case Qa:i.depthFunc(i.GREATER);break;case tc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=St}},setLocked:function(St){F=St},setClear:function(St){vt!==St&&(pt&&(St=1-St),i.clearDepth(St),vt=St)},reset:function(){F=!1,Z=null,it=null,vt=null,pt=!1}}}function s(){let F=!1,pt=null,Z=null,it=null,vt=null,St=null,Vt=null,de=null,Oe=null;return{setTest:function(re){F||(re?q(i.STENCIL_TEST):ct(i.STENCIL_TEST))},setMask:function(re){pt!==re&&!F&&(i.stencilMask(re),pt=re)},setFunc:function(re,$e,rn){(Z!==re||it!==$e||vt!==rn)&&(i.stencilFunc(re,$e,rn),Z=re,it=$e,vt=rn)},setOp:function(re,$e,rn){(St!==re||Vt!==$e||de!==rn)&&(i.stencilOp(re,$e,rn),St=re,Vt=$e,de=rn)},setLocked:function(re){F=re},setClear:function(re){Oe!==re&&(i.clearStencil(re),Oe=re)},reset:function(){F=!1,pt=null,Z=null,it=null,vt=null,St=null,Vt=null,de=null,Oe=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let u={},h={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,M=null,x=null,_=null,b=null,w=null,E=new rt(0,0,0),A=0,S=!1,y=null,R=null,D=null,U=null,B=null;const V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,K=0;const X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=K>=1):X.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=K>=2);let st=null,ft={};const ut=i.getParameter(i.SCISSOR_BOX),At=i.getParameter(i.VIEWPORT),et=new le().fromArray(ut),G=new le().fromArray(At);function O(F,pt,Z,it){const vt=new Uint8Array(4),St=i.createTexture();i.bindTexture(F,St),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<Z;Vt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(pt+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return St}const J={};J[i.TEXTURE_2D]=O(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=O(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=O(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=O(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(i.DEPTH_TEST),o.setFunc(Cs),Ot(!1),zt(Cl),q(i.CULL_FACE),N(ni);function q(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function ct(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function ht(F,pt){return h[F]!==pt?(i.bindFramebuffer(F,pt),h[F]=pt,F===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=pt),F===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=pt),!0):!1}function bt(F,pt){let Z=d,it=!1;if(F){Z=f.get(pt),Z===void 0&&(Z=[],f.set(pt,Z));const vt=F.textures;if(Z.length!==vt.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let St=0,Vt=vt.length;St<Vt;St++)Z[St]=i.COLOR_ATTACHMENT0+St;Z.length=vt.length,it=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,it=!0);it&&i.drawBuffers(Z)}function xt(F){return g!==F?(i.useProgram(F),g=F,!0):!1}const Et={[Hi]:i.FUNC_ADD,[N0]:i.FUNC_SUBTRACT,[F0]:i.FUNC_REVERSE_SUBTRACT};Et[O0]=i.MIN,Et[z0]=i.MAX;const Ht={[B0]:i.ZERO,[k0]:i.ONE,[H0]:i.SRC_COLOR,[qa]:i.SRC_ALPHA,[Y0]:i.SRC_ALPHA_SATURATE,[X0]:i.DST_COLOR,[V0]:i.DST_ALPHA,[G0]:i.ONE_MINUS_SRC_COLOR,[Ya]:i.ONE_MINUS_SRC_ALPHA,[q0]:i.ONE_MINUS_DST_COLOR,[W0]:i.ONE_MINUS_DST_ALPHA,[$0]:i.CONSTANT_COLOR,[Z0]:i.ONE_MINUS_CONSTANT_COLOR,[K0]:i.CONSTANT_ALPHA,[J0]:i.ONE_MINUS_CONSTANT_ALPHA};function N(F,pt,Z,it,vt,St,Vt,de,Oe,re){if(F===ni){v===!0&&(ct(i.BLEND),v=!1);return}if(v===!1&&(q(i.BLEND),v=!0),F!==U0){if(F!==m||re!==S){if((p!==Hi||_!==Hi)&&(i.blendEquation(i.FUNC_ADD),p=Hi,_=Hi),re)switch(F){case Wi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _r:i.blendFunc(i.ONE,i.ONE);break;case Rl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _r:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Rl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}M=null,x=null,b=null,w=null,E.set(0,0,0),A=0,m=F,S=re}return}vt=vt||pt,St=St||Z,Vt=Vt||it,(pt!==p||vt!==_)&&(i.blendEquationSeparate(Et[pt],Et[vt]),p=pt,_=vt),(Z!==M||it!==x||St!==b||Vt!==w)&&(i.blendFuncSeparate(Ht[Z],Ht[it],Ht[St],Ht[Vt]),M=Z,x=it,b=St,w=Vt),(de.equals(E)===!1||Oe!==A)&&(i.blendColor(de.r,de.g,de.b,Oe),E.copy(de),A=Oe),m=F,S=!1}function he(F,pt){F.side===pe?ct(i.CULL_FACE):q(i.CULL_FACE);let Z=F.side===qe;pt&&(Z=!Z),Ot(Z),F.blending===Wi&&F.transparent===!1?N(ni):N(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const it=F.stencilWrite;a.setTest(it),it&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),kt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(F){y!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),y=F)}function zt(F){F!==I0?(q(i.CULL_FACE),F!==R&&(F===Cl?i.cullFace(i.BACK):F===D0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ct(i.CULL_FACE),R=F}function Mt(F){F!==D&&(z&&i.lineWidth(F),D=F)}function kt(F,pt,Z){F?(q(i.POLYGON_OFFSET_FILL),(U!==pt||B!==Z)&&(i.polygonOffset(pt,Z),U=pt,B=Z)):ct(i.POLYGON_OFFSET_FILL)}function yt(F){F?q(i.SCISSOR_TEST):ct(i.SCISSOR_TEST)}function L(F){F===void 0&&(F=i.TEXTURE0+V-1),st!==F&&(i.activeTexture(F),st=F)}function T(F,pt,Z){Z===void 0&&(st===null?Z=i.TEXTURE0+V-1:Z=st);let it=ft[Z];it===void 0&&(it={type:void 0,texture:void 0},ft[Z]=it),(it.type!==F||it.texture!==pt)&&(st!==Z&&(i.activeTexture(Z),st=Z),i.bindTexture(F,pt||J[F]),it.type=F,it.texture=pt)}function W(){const F=ft[st];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function nt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ot(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function It(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function gt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function wt(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function at(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Pt(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Rt(F){et.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),et.copy(F))}function dt(F){G.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),G.copy(F))}function Bt(F,pt){let Z=l.get(pt);Z===void 0&&(Z=new WeakMap,l.set(pt,Z));let it=Z.get(F);it===void 0&&(it=i.getUniformBlockIndex(pt,F.name),Z.set(F,it))}function Lt(F,pt){const it=l.get(pt).get(F);c.get(pt)!==it&&(i.uniformBlockBinding(pt,it,F.__bindingPointIndex),c.set(pt,it))}function fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},st=null,ft={},h={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,M=null,x=null,_=null,b=null,w=null,E=new rt(0,0,0),A=0,S=!1,y=null,R=null,D=null,U=null,B=null,et.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:ct,bindFramebuffer:ht,drawBuffers:bt,useProgram:xt,setBlending:N,setMaterial:he,setFlipSided:Ot,setCullFace:zt,setLineWidth:Mt,setPolygonOffset:kt,setScissorTest:yt,activeTexture:L,bindTexture:T,unbindTexture:W,compressedTexImage2D:nt,compressedTexImage3D:ot,texImage2D:at,texImage3D:Pt,updateUBOMapping:Bt,uniformBlockBinding:Lt,texStorage2D:wt,texStorage3D:j,texSubImage2D:Q,texSubImage3D:It,compressedTexSubImage2D:gt,compressedTexSubImage3D:tt,scissor:Rt,viewport:dt,reset:fe}}function wu(i,t,e,n){const s=dv(n);switch(e){case _h:return i*t;case Mh:return i*t;case yh:return i*t*2;case jc:return i*t/s.components*s.byteLength;case Qc:return i*t/s.components*s.byteLength;case Sh:return i*t*2/s.components*s.byteLength;case tl:return i*t*2/s.components*s.byteLength;case xh:return i*t*3/s.components*s.byteLength;case Pn:return i*t*4/s.components*s.byteLength;case el:return i*t*4/s.components*s.byteLength;case co:case lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case uo:case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rc:case ac:return Math.max(i,16)*Math.max(t,8)/4;case sc:case oc:return Math.max(i,8)*Math.max(t,8)/2;case cc:case lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case dc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case pc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case mc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case gc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case vc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case _c:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case xc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case yc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case wc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case bc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case fo:case Ec:case Tc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case wh:case Ac:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Cc:case Rc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function dv(i){switch(i){case ri:case mh:return{byteLength:1,components:1};case xr:case gh:case Hn:return{byteLength:2,components:1};case Kc:case Jc:return{byteLength:2,components:4};case Ei:case Zc:case Bn:return{byteLength:4,components:1};case vh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function pv(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new lt,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,T){return d?new OffscreenCanvas(L,T):_o("canvas")}function v(L,T,W){let nt=1;const ot=yt(L);if((ot.width>W||ot.height>W)&&(nt=W/Math.max(ot.width,ot.height)),nt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Q=Math.floor(nt*ot.width),It=Math.floor(nt*ot.height);h===void 0&&(h=g(Q,It));const gt=T?g(Q,It):h;return gt.width=Q,gt.height=It,gt.getContext("2d").drawImage(L,0,0,Q,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+Q+"x"+It+")."),gt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(L,T,W,nt,ot=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Q=T;if(T===i.RED&&(W===i.FLOAT&&(Q=i.R32F),W===i.HALF_FLOAT&&(Q=i.R16F),W===i.UNSIGNED_BYTE&&(Q=i.R8)),T===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.R8UI),W===i.UNSIGNED_SHORT&&(Q=i.R16UI),W===i.UNSIGNED_INT&&(Q=i.R32UI),W===i.BYTE&&(Q=i.R8I),W===i.SHORT&&(Q=i.R16I),W===i.INT&&(Q=i.R32I)),T===i.RG&&(W===i.FLOAT&&(Q=i.RG32F),W===i.HALF_FLOAT&&(Q=i.RG16F),W===i.UNSIGNED_BYTE&&(Q=i.RG8)),T===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RG8UI),W===i.UNSIGNED_SHORT&&(Q=i.RG16UI),W===i.UNSIGNED_INT&&(Q=i.RG32UI),W===i.BYTE&&(Q=i.RG8I),W===i.SHORT&&(Q=i.RG16I),W===i.INT&&(Q=i.RG32I)),T===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),W===i.UNSIGNED_INT&&(Q=i.RGB32UI),W===i.BYTE&&(Q=i.RGB8I),W===i.SHORT&&(Q=i.RGB16I),W===i.INT&&(Q=i.RGB32I)),T===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),W===i.UNSIGNED_INT&&(Q=i.RGBA32UI),W===i.BYTE&&(Q=i.RGBA8I),W===i.SHORT&&(Q=i.RGBA16I),W===i.INT&&(Q=i.RGBA32I)),T===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),T===i.RGBA){const It=ot?Lo:jt.getTransfer(nt);W===i.FLOAT&&(Q=i.RGBA32F),W===i.HALF_FLOAT&&(Q=i.RGBA16F),W===i.UNSIGNED_BYTE&&(Q=It===ue?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function _(L,T){let W;return L?T===null||T===Ei||T===Is?W=i.DEPTH24_STENCIL8:T===Bn?W=i.DEPTH32F_STENCIL8:T===xr&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ei||T===Is?W=i.DEPTH_COMPONENT24:T===Bn?W=i.DEPTH_COMPONENT32F:T===xr&&(W=i.DEPTH_COMPONENT16),W}function b(L,T){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ke&&L.minFilter!==Rn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function w(L){const T=L.target;T.removeEventListener("dispose",w),A(T),T.isVideoTexture&&u.delete(T)}function E(L){const T=L.target;T.removeEventListener("dispose",E),y(T)}function A(L){const T=n.get(L);if(T.__webglInit===void 0)return;const W=L.source,nt=f.get(W);if(nt){const ot=nt[T.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&S(L),Object.keys(nt).length===0&&f.delete(W)}n.remove(L)}function S(L){const T=n.get(L);i.deleteTexture(T.__webglTexture);const W=L.source,nt=f.get(W);delete nt[T.__cacheKey],o.memory.textures--}function y(L){const T=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(T.__webglFramebuffer[nt]))for(let ot=0;ot<T.__webglFramebuffer[nt].length;ot++)i.deleteFramebuffer(T.__webglFramebuffer[nt][ot]);else i.deleteFramebuffer(T.__webglFramebuffer[nt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[nt])}else{if(Array.isArray(T.__webglFramebuffer))for(let nt=0;nt<T.__webglFramebuffer.length;nt++)i.deleteFramebuffer(T.__webglFramebuffer[nt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let nt=0;nt<T.__webglColorRenderbuffer.length;nt++)T.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[nt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const W=L.textures;for(let nt=0,ot=W.length;nt<ot;nt++){const Q=n.get(W[nt]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(W[nt])}n.remove(L)}let R=0;function D(){R=0}function U(){const L=R;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),R+=1,L}function B(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function V(L,T){const W=n.get(L);if(L.isVideoTexture&&Mt(L),L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){const nt=L.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(W,L,T);return}}e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+T)}function z(L,T){const W=n.get(L);if(L.version>0&&W.__version!==L.version){G(W,L,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+T)}function K(L,T){const W=n.get(L);if(L.version>0&&W.__version!==L.version){G(W,L,T);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+T)}function X(L,T){const W=n.get(L);if(L.version>0&&W.__version!==L.version){O(W,L,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+T)}const st={[Ls]:i.REPEAT,[zn]:i.CLAMP_TO_EDGE,[ic]:i.MIRRORED_REPEAT},ft={[Ke]:i.NEAREST,[ef]:i.NEAREST_MIPMAP_NEAREST,[Rr]:i.NEAREST_MIPMAP_LINEAR,[Rn]:i.LINEAR,[Xo]:i.LINEAR_MIPMAP_NEAREST,[xi]:i.LINEAR_MIPMAP_LINEAR},ut={[of]:i.NEVER,[ff]:i.ALWAYS,[af]:i.LESS,[Eh]:i.LEQUAL,[cf]:i.EQUAL,[hf]:i.GEQUAL,[lf]:i.GREATER,[uf]:i.NOTEQUAL};function At(L,T){if(T.type===Bn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Rn||T.magFilter===Xo||T.magFilter===Rr||T.magFilter===xi||T.minFilter===Rn||T.minFilter===Xo||T.minFilter===Rr||T.minFilter===xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,st[T.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,st[T.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,st[T.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,ft[T.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,ft[T.minFilter]),T.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,ut[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ke||T.minFilter!==Rr&&T.minFilter!==xi||T.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function et(L,T){let W=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",w));const nt=T.source;let ot=f.get(nt);ot===void 0&&(ot={},f.set(nt,ot));const Q=B(T);if(Q!==L.__cacheKey){ot[Q]===void 0&&(ot[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ot[Q].usedTimes++;const It=ot[L.__cacheKey];It!==void 0&&(ot[L.__cacheKey].usedTimes--,It.usedTimes===0&&S(T)),L.__cacheKey=Q,L.__webglTexture=ot[Q].texture}return W}function G(L,T,W){let nt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(nt=i.TEXTURE_3D);const ot=et(L,T),Q=T.source;e.bindTexture(nt,L.__webglTexture,i.TEXTURE0+W);const It=n.get(Q);if(Q.version!==It.__version||ot===!0){e.activeTexture(i.TEXTURE0+W);const gt=jt.getPrimaries(jt.workingColorSpace),tt=T.colorSpace===ti?null:jt.getPrimaries(T.colorSpace),wt=T.colorSpace===ti||gt===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let j=v(T.image,!1,s.maxTextureSize);j=kt(T,j);const at=r.convert(T.format,T.colorSpace),Pt=r.convert(T.type);let Rt=x(T.internalFormat,at,Pt,T.colorSpace,T.isVideoTexture);At(nt,T);let dt;const Bt=T.mipmaps,Lt=T.isVideoTexture!==!0,fe=It.__version===void 0||ot===!0,F=Q.dataReady,pt=b(T,j);if(T.isDepthTexture)Rt=_(T.format===Ds,T.type),fe&&(Lt?e.texStorage2D(i.TEXTURE_2D,1,Rt,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,Rt,j.width,j.height,0,at,Pt,null));else if(T.isDataTexture)if(Bt.length>0){Lt&&fe&&e.texStorage2D(i.TEXTURE_2D,pt,Rt,Bt[0].width,Bt[0].height);for(let Z=0,it=Bt.length;Z<it;Z++)dt=Bt[Z],Lt?F&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,dt.width,dt.height,at,Pt,dt.data):e.texImage2D(i.TEXTURE_2D,Z,Rt,dt.width,dt.height,0,at,Pt,dt.data);T.generateMipmaps=!1}else Lt?(fe&&e.texStorage2D(i.TEXTURE_2D,pt,Rt,j.width,j.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,j.width,j.height,at,Pt,j.data)):e.texImage2D(i.TEXTURE_2D,0,Rt,j.width,j.height,0,at,Pt,j.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Lt&&fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,Rt,Bt[0].width,Bt[0].height,j.depth);for(let Z=0,it=Bt.length;Z<it;Z++)if(dt=Bt[Z],T.format!==Pn)if(at!==null)if(Lt){if(F)if(T.layerUpdates.size>0){const vt=wu(dt.width,dt.height,T.format,T.type);for(const St of T.layerUpdates){const Vt=dt.data.subarray(St*vt/dt.data.BYTES_PER_ELEMENT,(St+1)*vt/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,St,dt.width,dt.height,1,at,Vt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,dt.width,dt.height,j.depth,at,dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,Rt,dt.width,dt.height,j.depth,0,dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Lt?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,dt.width,dt.height,j.depth,at,Pt,dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Z,Rt,dt.width,dt.height,j.depth,0,at,Pt,dt.data)}else{Lt&&fe&&e.texStorage2D(i.TEXTURE_2D,pt,Rt,Bt[0].width,Bt[0].height);for(let Z=0,it=Bt.length;Z<it;Z++)dt=Bt[Z],T.format!==Pn?at!==null?Lt?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,dt.width,dt.height,at,dt.data):e.compressedTexImage2D(i.TEXTURE_2D,Z,Rt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Lt?F&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,dt.width,dt.height,at,Pt,dt.data):e.texImage2D(i.TEXTURE_2D,Z,Rt,dt.width,dt.height,0,at,Pt,dt.data)}else if(T.isDataArrayTexture)if(Lt){if(fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,Rt,j.width,j.height,j.depth),F)if(T.layerUpdates.size>0){const Z=wu(j.width,j.height,T.format,T.type);for(const it of T.layerUpdates){const vt=j.data.subarray(it*Z/j.data.BYTES_PER_ELEMENT,(it+1)*Z/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,j.width,j.height,1,at,Pt,vt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,at,Pt,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Rt,j.width,j.height,j.depth,0,at,Pt,j.data);else if(T.isData3DTexture)Lt?(fe&&e.texStorage3D(i.TEXTURE_3D,pt,Rt,j.width,j.height,j.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,at,Pt,j.data)):e.texImage3D(i.TEXTURE_3D,0,Rt,j.width,j.height,j.depth,0,at,Pt,j.data);else if(T.isFramebufferTexture){if(fe)if(Lt)e.texStorage2D(i.TEXTURE_2D,pt,Rt,j.width,j.height);else{let Z=j.width,it=j.height;for(let vt=0;vt<pt;vt++)e.texImage2D(i.TEXTURE_2D,vt,Rt,Z,it,0,at,Pt,null),Z>>=1,it>>=1}}else if(Bt.length>0){if(Lt&&fe){const Z=yt(Bt[0]);e.texStorage2D(i.TEXTURE_2D,pt,Rt,Z.width,Z.height)}for(let Z=0,it=Bt.length;Z<it;Z++)dt=Bt[Z],Lt?F&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,at,Pt,dt):e.texImage2D(i.TEXTURE_2D,Z,Rt,at,Pt,dt);T.generateMipmaps=!1}else if(Lt){if(fe){const Z=yt(j);e.texStorage2D(i.TEXTURE_2D,pt,Rt,Z.width,Z.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at,Pt,j)}else e.texImage2D(i.TEXTURE_2D,0,Rt,at,Pt,j);m(T)&&p(nt),It.__version=Q.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function O(L,T,W){if(T.image.length!==6)return;const nt=et(L,T),ot=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+W);const Q=n.get(ot);if(ot.version!==Q.__version||nt===!0){e.activeTexture(i.TEXTURE0+W);const It=jt.getPrimaries(jt.workingColorSpace),gt=T.colorSpace===ti?null:jt.getPrimaries(T.colorSpace),tt=T.colorSpace===ti||It===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);const wt=T.isCompressedTexture||T.image[0].isCompressedTexture,j=T.image[0]&&T.image[0].isDataTexture,at=[];for(let it=0;it<6;it++)!wt&&!j?at[it]=v(T.image[it],!0,s.maxCubemapSize):at[it]=j?T.image[it].image:T.image[it],at[it]=kt(T,at[it]);const Pt=at[0],Rt=r.convert(T.format,T.colorSpace),dt=r.convert(T.type),Bt=x(T.internalFormat,Rt,dt,T.colorSpace),Lt=T.isVideoTexture!==!0,fe=Q.__version===void 0||nt===!0,F=ot.dataReady;let pt=b(T,Pt);At(i.TEXTURE_CUBE_MAP,T);let Z;if(wt){Lt&&fe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,pt,Bt,Pt.width,Pt.height);for(let it=0;it<6;it++){Z=at[it].mipmaps;for(let vt=0;vt<Z.length;vt++){const St=Z[vt];T.format!==Pn?Rt!==null?Lt?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,vt,0,0,St.width,St.height,Rt,St.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,vt,Bt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,vt,0,0,St.width,St.height,Rt,dt,St.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,vt,Bt,St.width,St.height,0,Rt,dt,St.data)}}}else{if(Z=T.mipmaps,Lt&&fe){Z.length>0&&pt++;const it=yt(at[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,pt,Bt,it.width,it.height)}for(let it=0;it<6;it++)if(j){Lt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,at[it].width,at[it].height,Rt,dt,at[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Bt,at[it].width,at[it].height,0,Rt,dt,at[it].data);for(let vt=0;vt<Z.length;vt++){const Vt=Z[vt].image[it].image;Lt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,vt+1,0,0,Vt.width,Vt.height,Rt,dt,Vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,vt+1,Bt,Vt.width,Vt.height,0,Rt,dt,Vt.data)}}else{Lt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Rt,dt,at[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Bt,Rt,dt,at[it]);for(let vt=0;vt<Z.length;vt++){const St=Z[vt];Lt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,vt+1,0,0,Rt,dt,St.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,vt+1,Bt,Rt,dt,St.image[it])}}}m(T)&&p(i.TEXTURE_CUBE_MAP),Q.__version=ot.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function J(L,T,W,nt,ot,Q){const It=r.convert(W.format,W.colorSpace),gt=r.convert(W.type),tt=x(W.internalFormat,It,gt,W.colorSpace),wt=n.get(T),j=n.get(W);if(j.__renderTarget=T,!wt.__hasExternalTextures){const at=Math.max(1,T.width>>Q),Pt=Math.max(1,T.height>>Q);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,Q,tt,at,Pt,T.depth,0,It,gt,null):e.texImage2D(ot,Q,tt,at,Pt,0,It,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),zt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,ot,j.__webglTexture,0,Ot(T)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,ot,j.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function q(L,T,W){if(i.bindRenderbuffer(i.RENDERBUFFER,L),T.depthBuffer){const nt=T.depthTexture,ot=nt&&nt.isDepthTexture?nt.type:null,Q=_(T.stencilBuffer,ot),It=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=Ot(T);zt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,Q,T.width,T.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,Q,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Q,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,L)}else{const nt=T.textures;for(let ot=0;ot<nt.length;ot++){const Q=nt[ot],It=r.convert(Q.format,Q.colorSpace),gt=r.convert(Q.type),tt=x(Q.internalFormat,It,gt,Q.colorSpace),wt=Ot(T);W&&zt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,tt,T.width,T.height):zt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt,tt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,tt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ct(L,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const nt=n.get(T.depthTexture);nt.__renderTarget=T,(!nt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),V(T.depthTexture,0);const ot=nt.__webglTexture,Q=Ot(T);if(T.depthTexture.format===Xi)zt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0);else if(T.depthTexture.format===Ds)zt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function ht(L){const T=n.get(L),W=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const nt=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),nt){const ot=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,nt.removeEventListener("dispose",ot)};nt.addEventListener("dispose",ot),T.__depthDisposeCallback=ot}T.__boundDepthTexture=nt}if(L.depthTexture&&!T.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");ct(T.__webglFramebuffer,L)}else if(W){T.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[nt]),T.__webglDepthbuffer[nt]===void 0)T.__webglDepthbuffer[nt]=i.createRenderbuffer(),q(T.__webglDepthbuffer[nt],L,!1);else{const ot=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=T.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),q(T.__webglDepthbuffer,L,!1);else{const nt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(L,T,W){const nt=n.get(L);T!==void 0&&J(nt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&ht(L)}function xt(L){const T=L.texture,W=n.get(L),nt=n.get(T);L.addEventListener("dispose",E);const ot=L.textures,Q=L.isWebGLCubeRenderTarget===!0,It=ot.length>1;if(It||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=T.version,o.memory.textures++),Q){W.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer[gt]=[];for(let tt=0;tt<T.mipmaps.length;tt++)W.__webglFramebuffer[gt][tt]=i.createFramebuffer()}else W.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer=[];for(let gt=0;gt<T.mipmaps.length;gt++)W.__webglFramebuffer[gt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(It)for(let gt=0,tt=ot.length;gt<tt;gt++){const wt=n.get(ot[gt]);wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&zt(L)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let gt=0;gt<ot.length;gt++){const tt=ot[gt];W.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[gt]);const wt=r.convert(tt.format,tt.colorSpace),j=r.convert(tt.type),at=x(tt.internalFormat,wt,j,tt.colorSpace,L.isXRRenderTarget===!0),Pt=Ot(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,at,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,W.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),q(W.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),At(i.TEXTURE_CUBE_MAP,T);for(let gt=0;gt<6;gt++)if(T.mipmaps&&T.mipmaps.length>0)for(let tt=0;tt<T.mipmaps.length;tt++)J(W.__webglFramebuffer[gt][tt],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,tt);else J(W.__webglFramebuffer[gt],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);m(T)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let gt=0,tt=ot.length;gt<tt;gt++){const wt=ot[gt],j=n.get(wt);e.bindTexture(i.TEXTURE_2D,j.__webglTexture),At(i.TEXTURE_2D,wt),J(W.__webglFramebuffer,L,wt,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,0),m(wt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(gt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,nt.__webglTexture),At(gt,T),T.mipmaps&&T.mipmaps.length>0)for(let tt=0;tt<T.mipmaps.length;tt++)J(W.__webglFramebuffer[tt],L,T,i.COLOR_ATTACHMENT0,gt,tt);else J(W.__webglFramebuffer,L,T,i.COLOR_ATTACHMENT0,gt,0);m(T)&&p(gt),e.unbindTexture()}L.depthBuffer&&ht(L)}function Et(L){const T=L.textures;for(let W=0,nt=T.length;W<nt;W++){const ot=T[W];if(m(ot)){const Q=M(L),It=n.get(ot).__webglTexture;e.bindTexture(Q,It),p(Q),e.unbindTexture()}}}const Ht=[],N=[];function he(L){if(L.samples>0){if(zt(L)===!1){const T=L.textures,W=L.width,nt=L.height;let ot=i.COLOR_BUFFER_BIT;const Q=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(L),gt=T.length>1;if(gt)for(let tt=0;tt<T.length;tt++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let tt=0;tt<T.length;tt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[tt]);const wt=n.get(T[tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,wt,0)}i.blitFramebuffer(0,0,W,nt,0,0,W,nt,ot,i.NEAREST),c===!0&&(Ht.length=0,N.length=0,Ht.push(i.COLOR_ATTACHMENT0+tt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Ht.push(Q),N.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ht))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let tt=0;tt<T.length;tt++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,It.__webglColorRenderbuffer[tt]);const wt=n.get(T[tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.TEXTURE_2D,wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const T=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Ot(L){return Math.min(s.maxSamples,L.samples)}function zt(L){const T=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Mt(L){const T=o.render.frame;u.get(L)!==T&&(u.set(L,T),L.update())}function kt(L,T){const W=L.colorSpace,nt=L.format,ot=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||W!==Bs&&W!==ti&&(jt.getTransfer(W)===ue?(nt!==Pn||ot!==ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),T}function yt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=D,this.setTexture2D=V,this.setTexture2DArray=z,this.setTexture3D=K,this.setTextureCube=X,this.rebindTextures=bt,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=Et,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=J,this.useMultisampledRTT=zt}function mv(i,t){function e(n,s=ti){let r;const o=jt.getTransfer(s);if(n===ri)return i.UNSIGNED_BYTE;if(n===Kc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mh)return i.BYTE;if(n===gh)return i.SHORT;if(n===xr)return i.UNSIGNED_SHORT;if(n===Zc)return i.INT;if(n===Ei)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===Hn)return i.HALF_FLOAT;if(n===_h)return i.ALPHA;if(n===xh)return i.RGB;if(n===Pn)return i.RGBA;if(n===Mh)return i.LUMINANCE;if(n===yh)return i.LUMINANCE_ALPHA;if(n===Xi)return i.DEPTH_COMPONENT;if(n===Ds)return i.DEPTH_STENCIL;if(n===jc)return i.RED;if(n===Qc)return i.RED_INTEGER;if(n===Sh)return i.RG;if(n===tl)return i.RG_INTEGER;if(n===el)return i.RGBA_INTEGER;if(n===co||n===lo||n===uo||n===ho)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sc||n===rc||n===oc||n===ac)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cc||n===lc||n===uc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===cc||n===lc)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===uc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===hc||n===fc||n===dc||n===pc||n===mc||n===gc||n===vc||n===_c||n===xc||n===Mc||n===yc||n===Sc||n===wc||n===bc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_c)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fo||n===Ec||n===Tc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===fo)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wh||n===Ac||n===Cc||n===Rc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===fo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class gv extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Te extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}}const vv={type:"move"};class Ma{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vv)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Te;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const _v=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xv=`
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

}`;class Mv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Ye,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ie({vertexShader:_v,fragmentShader:xv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Gt(new ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class yv extends ks{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null;const v=new Mv,m=e.getContextAttributes();let p=null,M=null;const x=[],_=[],b=new lt;let w=null;const E=new ln;E.viewport=new le;const A=new ln;A.viewport=new le;const S=[E,A],y=new gv;let R=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let O=x[G];return O===void 0&&(O=new Ma,x[G]=O),O.getTargetRaySpace()},this.getControllerGrip=function(G){let O=x[G];return O===void 0&&(O=new Ma,x[G]=O),O.getGripSpace()},this.getHand=function(G){let O=x[G];return O===void 0&&(O=new Ma,x[G]=O),O.getHandSpace()};function U(G){const O=_.indexOf(G.inputSource);if(O===-1)return;const J=x[O];J!==void 0&&(J.update(G.inputSource,G.frame,l||o),J.dispatchEvent({type:G.type,data:G.inputSource}))}function B(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",V);for(let G=0;G<x.length;G++){const O=_[G];O!==null&&(_[G]=null,x[G].disconnect(O))}R=null,D=null,v.reset(),t.setRenderTarget(p),d=null,f=null,h=null,s=null,M=null,et.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",B),s.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(b),s.renderState.layers===void 0){const O={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,O),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new vn(d.framebufferWidth,d.framebufferHeight,{format:Pn,type:ri,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let O=null,J=null,q=null;m.depth&&(q=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,O=m.stencil?Ds:Xi,J=m.stencil?Is:Ei);const ct={colorFormat:e.RGBA8,depthFormat:q,scaleFactor:r};h=new XRWebGLBinding(s,e),f=h.createProjectionLayer(ct),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new vn(f.textureWidth,f.textureHeight,{format:Pn,type:ri,depthTexture:new rl(f.textureWidth,f.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,O),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),et.setContext(s),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V(G){for(let O=0;O<G.removed.length;O++){const J=G.removed[O],q=_.indexOf(J);q>=0&&(_[q]=null,x[q].disconnect(J))}for(let O=0;O<G.added.length;O++){const J=G.added[O];let q=_.indexOf(J);if(q===-1){for(let ht=0;ht<x.length;ht++)if(ht>=_.length){_.push(J),q=ht;break}else if(_[ht]===null){_[ht]=J,q=ht;break}if(q===-1)break}const ct=x[q];ct&&ct.connect(J)}}const z=new P,K=new P;function X(G,O,J){z.setFromMatrixPosition(O.matrixWorld),K.setFromMatrixPosition(J.matrixWorld);const q=z.distanceTo(K),ct=O.projectionMatrix.elements,ht=J.projectionMatrix.elements,bt=ct[14]/(ct[10]-1),xt=ct[14]/(ct[10]+1),Et=(ct[9]+1)/ct[5],Ht=(ct[9]-1)/ct[5],N=(ct[8]-1)/ct[0],he=(ht[8]+1)/ht[0],Ot=bt*N,zt=bt*he,Mt=q/(-N+he),kt=Mt*-N;if(O.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(kt),G.translateZ(Mt),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),ct[10]===-1)G.projectionMatrix.copy(O.projectionMatrix),G.projectionMatrixInverse.copy(O.projectionMatrixInverse);else{const yt=bt+Mt,L=xt+Mt,T=Ot-kt,W=zt+(q-kt),nt=Et*xt/L*yt,ot=Ht*xt/L*yt;G.projectionMatrix.makePerspective(T,W,nt,ot,yt,L),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function st(G,O){O===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(O.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let O=G.near,J=G.far;v.texture!==null&&(v.depthNear>0&&(O=v.depthNear),v.depthFar>0&&(J=v.depthFar)),y.near=A.near=E.near=O,y.far=A.far=E.far=J,(R!==y.near||D!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),R=y.near,D=y.far),E.layers.mask=G.layers.mask|2,A.layers.mask=G.layers.mask|4,y.layers.mask=E.layers.mask|A.layers.mask;const q=G.parent,ct=y.cameras;st(y,q);for(let ht=0;ht<ct.length;ht++)st(ct[ht],q);ct.length===2?X(y,E,A):y.projectionMatrix.copy(E.projectionMatrix),ft(G,y,q)};function ft(G,O,J){J===null?G.matrix.copy(O.matrixWorld):(G.matrix.copy(J.matrixWorld),G.matrix.invert(),G.matrix.multiply(O.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(O.projectionMatrix),G.projectionMatrixInverse.copy(O.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Pc*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(G){c=G,f!==null&&(f.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let ut=null;function At(G,O){if(u=O.getViewerPose(l||o),g=O,u!==null){const J=u.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let q=!1;J.length!==y.cameras.length&&(y.cameras.length=0,q=!0);for(let ht=0;ht<J.length;ht++){const bt=J[ht];let xt=null;if(d!==null)xt=d.getViewport(bt);else{const Ht=h.getViewSubImage(f,bt);xt=Ht.viewport,ht===0&&(t.setRenderTargetTextures(M,Ht.colorTexture,f.ignoreDepthValues?void 0:Ht.depthStencilTexture),t.setRenderTarget(M))}let Et=S[ht];Et===void 0&&(Et=new ln,Et.layers.enable(ht),Et.viewport=new le,S[ht]=Et),Et.matrix.fromArray(bt.transform.matrix),Et.matrix.decompose(Et.position,Et.quaternion,Et.scale),Et.projectionMatrix.fromArray(bt.projectionMatrix),Et.projectionMatrixInverse.copy(Et.projectionMatrix).invert(),Et.viewport.set(xt.x,xt.y,xt.width,xt.height),ht===0&&(y.matrix.copy(Et.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),q===!0&&y.cameras.push(Et)}const ct=s.enabledFeatures;if(ct&&ct.includes("depth-sensing")){const ht=h.getDepthInformation(J[0]);ht&&ht.isValid&&ht.texture&&v.init(t,ht,s.renderState)}}for(let J=0;J<x.length;J++){const q=_[J],ct=x[J];q!==null&&ct!==void 0&&ct.update(q,O,l||o)}ut&&ut(G,O),O.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:O}),g=null}const et=new Oh;et.setAnimationLoop(At),this.setAnimationLoop=function(G){ut=G},this.dispose=function(){}}}const Fi=new Mn,Sv=new Jt;function wv(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Uh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,x,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,M,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===qe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===qe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),x=M.envMap,_=M.envMapRotation;x&&(m.envMap.value=x,Fi.copy(_),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),m.envMapRotation.value.setFromMatrix4(Sv.makeRotationFromEuler(Fi)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function bv(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,x){const _=x.program;n.uniformBlockBinding(M,_)}function l(M,x){let _=s[M.id];_===void 0&&(g(M),_=u(M),s[M.id]=_,M.addEventListener("dispose",m));const b=x.program;n.updateUBOMapping(M,b);const w=t.render.frame;r[M.id]!==w&&(f(M),r[M.id]=w)}function u(M){const x=h();M.__bindingPointIndex=x;const _=i.createBuffer(),b=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,b,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,_),_}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const x=s[M.id],_=M.uniforms,b=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let w=0,E=_.length;w<E;w++){const A=Array.isArray(_[w])?_[w]:[_[w]];for(let S=0,y=A.length;S<y;S++){const R=A[S];if(d(R,w,S,b)===!0){const D=R.__offset,U=Array.isArray(R.value)?R.value:[R.value];let B=0;for(let V=0;V<U.length;V++){const z=U[V],K=v(z);typeof z=="number"||typeof z=="boolean"?(R.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,D+B,R.__data)):z.isMatrix3?(R.__data[0]=z.elements[0],R.__data[1]=z.elements[1],R.__data[2]=z.elements[2],R.__data[3]=0,R.__data[4]=z.elements[3],R.__data[5]=z.elements[4],R.__data[6]=z.elements[5],R.__data[7]=0,R.__data[8]=z.elements[6],R.__data[9]=z.elements[7],R.__data[10]=z.elements[8],R.__data[11]=0):(z.toArray(R.__data,B),B+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,x,_,b){const w=M.value,E=x+"_"+_;if(b[E]===void 0)return typeof w=="number"||typeof w=="boolean"?b[E]=w:b[E]=w.clone(),!0;{const A=b[E];if(typeof w=="number"||typeof w=="boolean"){if(A!==w)return b[E]=w,!0}else if(A.equals(w)===!1)return A.copy(w),!0}return!1}function g(M){const x=M.uniforms;let _=0;const b=16;for(let E=0,A=x.length;E<A;E++){const S=Array.isArray(x[E])?x[E]:[x[E]];for(let y=0,R=S.length;y<R;y++){const D=S[y],U=Array.isArray(D.value)?D.value:[D.value];for(let B=0,V=U.length;B<V;B++){const z=U[B],K=v(z),X=_%b,st=X%K.boundary,ft=X+st;_+=st,ft!==0&&b-ft<K.storage&&(_+=b-ft),D.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=K.storage}}}const w=_%b;return w>0&&(_+=b-w),M.__size=_,M.__cache={},this}function v(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function m(M){const x=M.target;x.removeEventListener("dispose",m);const _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class Ev{constructor(t={}){const{canvas:e=pf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const M=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=nn,this.toneMapping=Mi,this.toneMappingExposure=1;const _=this;let b=!1,w=0,E=0,A=null,S=-1,y=null;const R=new le,D=new le;let U=null;const B=new rt(0);let V=0,z=e.width,K=e.height,X=1,st=null,ft=null;const ut=new le(0,0,z,K),At=new le(0,0,z,K);let et=!1;const G=new nl;let O=!1,J=!1;const q=new Jt,ct=new Jt,ht=new P,bt=new le,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Et=!1;function Ht(){return A===null?X:1}let N=n;function he(C,k){return e.getContext(C,k)}try{const C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Yc}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",St,!1),N===null){const k="webgl2";if(N=he(k,C),N===null)throw he(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Ot,zt,Mt,kt,yt,L,T,W,nt,ot,Q,It,gt,tt,wt,j,at,Pt,Rt,dt,Bt,Lt,fe,F;function pt(){Ot=new Pm(N),Ot.init(),Lt=new mv(N,Ot),zt=new bm(N,Ot,t,Lt),Mt=new fv(N,Ot),zt.reverseDepthBuffer&&f&&Mt.buffers.depth.setReversed(!0),kt=new Dm(N),yt=new Jg,L=new pv(N,Ot,Mt,yt,zt,Lt,kt),T=new Tm(_),W=new Rm(_),nt=new kf(N),fe=new Sm(N,nt),ot=new Lm(N,nt,kt,fe),Q=new Nm(N,ot,nt,kt),Rt=new Um(N,zt,L),j=new Em(yt),It=new Kg(_,T,W,Ot,zt,fe,j),gt=new wv(_,yt),tt=new Qg,wt=new rv(Ot),Pt=new ym(_,T,W,Mt,Q,d,c),at=new uv(_,Q,zt),F=new bv(N,kt,zt,Mt),dt=new wm(N,Ot,kt),Bt=new Im(N,Ot,kt),kt.programs=It.programs,_.capabilities=zt,_.extensions=Ot,_.properties=yt,_.renderLists=tt,_.shadowMap=at,_.state=Mt,_.info=kt}pt();const Z=new yv(_,N);this.xr=Z,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const C=Ot.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Ot.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(C){C!==void 0&&(X=C,this.setSize(z,K,!1))},this.getSize=function(C){return C.set(z,K)},this.setSize=function(C,k,Y=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=C,K=k,e.width=Math.floor(C*X),e.height=Math.floor(k*X),Y===!0&&(e.style.width=C+"px",e.style.height=k+"px"),this.setViewport(0,0,C,k)},this.getDrawingBufferSize=function(C){return C.set(z*X,K*X).floor()},this.setDrawingBufferSize=function(C,k,Y){z=C,K=k,X=Y,e.width=Math.floor(C*Y),e.height=Math.floor(k*Y),this.setViewport(0,0,C,k)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(ut)},this.setViewport=function(C,k,Y,$){C.isVector4?ut.set(C.x,C.y,C.z,C.w):ut.set(C,k,Y,$),Mt.viewport(R.copy(ut).multiplyScalar(X).round())},this.getScissor=function(C){return C.copy(At)},this.setScissor=function(C,k,Y,$){C.isVector4?At.set(C.x,C.y,C.z,C.w):At.set(C,k,Y,$),Mt.scissor(D.copy(At).multiplyScalar(X).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(C){Mt.setScissorTest(et=C)},this.setOpaqueSort=function(C){st=C},this.setTransparentSort=function(C){ft=C},this.getClearColor=function(C){return C.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(C=!0,k=!0,Y=!0){let $=0;if(C){let H=!1;if(A!==null){const mt=A.texture.format;H=mt===el||mt===tl||mt===Qc}if(H){const mt=A.texture.type,Tt=mt===ri||mt===Ei||mt===xr||mt===Is||mt===Kc||mt===Jc,Dt=Pt.getClearColor(),Ut=Pt.getClearAlpha(),Wt=Dt.r,Xt=Dt.g,Nt=Dt.b;Tt?(g[0]=Wt,g[1]=Xt,g[2]=Nt,g[3]=Ut,N.clearBufferuiv(N.COLOR,0,g)):(v[0]=Wt,v[1]=Xt,v[2]=Nt,v[3]=Ut,N.clearBufferiv(N.COLOR,0,v))}else $|=N.COLOR_BUFFER_BIT}k&&($|=N.DEPTH_BUFFER_BIT),Y&&($|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),tt.dispose(),wt.dispose(),yt.dispose(),T.dispose(),W.dispose(),Q.dispose(),fe.dispose(),F.dispose(),It.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Ml),Z.removeEventListener("sessionend",yl),Pi.stop()};function it(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const C=kt.autoReset,k=at.enabled,Y=at.autoUpdate,$=at.needsUpdate,H=at.type;pt(),kt.autoReset=C,at.enabled=k,at.autoUpdate=Y,at.needsUpdate=$,at.type=H}function St(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Vt(C){const k=C.target;k.removeEventListener("dispose",Vt),de(k)}function de(C){Oe(C),yt.remove(C)}function Oe(C){const k=yt.get(C).programs;k!==void 0&&(k.forEach(function(Y){It.releaseProgram(Y)}),C.isShaderMaterial&&It.releaseShaderCache(C))}this.renderBufferDirect=function(C,k,Y,$,H,mt){k===null&&(k=xt);const Tt=H.isMesh&&H.matrixWorld.determinant()<0,Dt=R0(C,k,Y,$,H);Mt.setMaterial($,Tt);let Ut=Y.index,Wt=1;if($.wireframe===!0){if(Ut=ot.getWireframeAttribute(Y),Ut===void 0)return;Wt=2}const Xt=Y.drawRange,Nt=Y.attributes.position;let ne=Xt.start*Wt,ge=(Xt.start+Xt.count)*Wt;mt!==null&&(ne=Math.max(ne,mt.start*Wt),ge=Math.min(ge,(mt.start+mt.count)*Wt)),Ut!==null?(ne=Math.max(ne,0),ge=Math.min(ge,Ut.count)):Nt!=null&&(ne=Math.max(ne,0),ge=Math.min(ge,Nt.count));const ve=ge-ne;if(ve<0||ve===1/0)return;fe.setup(H,$,Dt,Y,Ut);let Qe,oe=dt;if(Ut!==null&&(Qe=nt.get(Ut),oe=Bt,oe.setIndex(Qe)),H.isMesh)$.wireframe===!0?(Mt.setLineWidth($.wireframeLinewidth*Ht()),oe.setMode(N.LINES)):oe.setMode(N.TRIANGLES);else if(H.isLine){let Ft=$.linewidth;Ft===void 0&&(Ft=1),Mt.setLineWidth(Ft*Ht()),H.isLineSegments?oe.setMode(N.LINES):H.isLineLoop?oe.setMode(N.LINE_LOOP):oe.setMode(N.LINE_STRIP)}else H.isPoints?oe.setMode(N.POINTS):H.isSprite&&oe.setMode(N.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)oe.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Ot.get("WEBGL_multi_draw"))oe.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Ft=H._multiDrawStarts,qn=H._multiDrawCounts,ae=H._multiDrawCount,yn=Ut?nt.get(Ut).bytesPerElement:1,es=yt.get($).currentProgram.getUniforms();for(let on=0;on<ae;on++)es.setValue(N,"_gl_DrawID",on),oe.render(Ft[on]/yn,qn[on])}else if(H.isInstancedMesh)oe.renderInstances(ne,ve,H.count);else if(Y.isInstancedBufferGeometry){const Ft=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,qn=Math.min(Y.instanceCount,Ft);oe.renderInstances(ne,ve,qn)}else oe.render(ne,ve)};function re(C,k,Y){C.transparent===!0&&C.side===pe&&C.forceSinglePass===!1?(C.side=qe,C.needsUpdate=!0,Cr(C,k,Y),C.side=Wn,C.needsUpdate=!0,Cr(C,k,Y),C.side=pe):Cr(C,k,Y)}this.compile=function(C,k,Y=null){Y===null&&(Y=C),p=wt.get(Y),p.init(k),x.push(p),Y.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),C!==Y&&C.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();const $=new Set;return C.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const mt=H.material;if(mt)if(Array.isArray(mt))for(let Tt=0;Tt<mt.length;Tt++){const Dt=mt[Tt];re(Dt,Y,H),$.add(Dt)}else re(mt,Y,H),$.add(mt)}),x.pop(),p=null,$},this.compileAsync=function(C,k,Y=null){const $=this.compile(C,k,Y);return new Promise(H=>{function mt(){if($.forEach(function(Tt){yt.get(Tt).currentProgram.isReady()&&$.delete(Tt)}),$.size===0){H(C);return}setTimeout(mt,10)}Ot.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let $e=null;function rn(C){$e&&$e(C)}function Ml(){Pi.stop()}function yl(){Pi.start()}const Pi=new Oh;Pi.setAnimationLoop(rn),typeof self<"u"&&Pi.setContext(self),this.setAnimationLoop=function(C){$e=C,Z.setAnimationLoop(C),C===null?Pi.stop():Pi.start()},Z.addEventListener("sessionstart",Ml),Z.addEventListener("sessionend",yl),this.render=function(C,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(k),k=Z.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,k,A),p=wt.get(C,x.length),p.init(k),x.push(p),ct.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),G.setFromProjectionMatrix(ct),J=this.localClippingEnabled,O=j.init(this.clippingPlanes,J),m=tt.get(C,M.length),m.init(),M.push(m),Z.enabled===!0&&Z.isPresenting===!0){const mt=_.xr.getDepthSensingMesh();mt!==null&&Wo(mt,k,-1/0,_.sortObjects)}Wo(C,k,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(st,ft),Et=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,Et&&Pt.addToRenderList(m,C),this.info.render.frame++,O===!0&&j.beginShadows();const Y=p.state.shadowsArray;at.render(Y,C,k),O===!0&&j.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=m.opaque,H=m.transmissive;if(p.setupLights(),k.isArrayCamera){const mt=k.cameras;if(H.length>0)for(let Tt=0,Dt=mt.length;Tt<Dt;Tt++){const Ut=mt[Tt];wl($,H,C,Ut)}Et&&Pt.render(C);for(let Tt=0,Dt=mt.length;Tt<Dt;Tt++){const Ut=mt[Tt];Sl(m,C,Ut,Ut.viewport)}}else H.length>0&&wl($,H,C,k),Et&&Pt.render(C),Sl(m,C,k);A!==null&&(L.updateMultisampleRenderTarget(A),L.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(_,C,k),fe.resetDefaultState(),S=-1,y=null,x.pop(),x.length>0?(p=x[x.length-1],O===!0&&j.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Wo(C,k,Y,$){if(C.visible===!1)return;if(C.layers.test(k.layers)){if(C.isGroup)Y=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(k);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||G.intersectsSprite(C)){$&&bt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ct);const Tt=Q.update(C),Dt=C.material;Dt.visible&&m.push(C,Tt,Dt,Y,bt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||G.intersectsObject(C))){const Tt=Q.update(C),Dt=C.material;if($&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),bt.copy(C.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),bt.copy(Tt.boundingSphere.center)),bt.applyMatrix4(C.matrixWorld).applyMatrix4(ct)),Array.isArray(Dt)){const Ut=Tt.groups;for(let Wt=0,Xt=Ut.length;Wt<Xt;Wt++){const Nt=Ut[Wt],ne=Dt[Nt.materialIndex];ne&&ne.visible&&m.push(C,Tt,ne,Y,bt.z,Nt)}}else Dt.visible&&m.push(C,Tt,Dt,Y,bt.z,null)}}const mt=C.children;for(let Tt=0,Dt=mt.length;Tt<Dt;Tt++)Wo(mt[Tt],k,Y,$)}function Sl(C,k,Y,$){const H=C.opaque,mt=C.transmissive,Tt=C.transparent;p.setupLightsView(Y),O===!0&&j.setGlobalState(_.clippingPlanes,Y),$&&Mt.viewport(R.copy($)),H.length>0&&Ar(H,k,Y),mt.length>0&&Ar(mt,k,Y),Tt.length>0&&Ar(Tt,k,Y),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function wl(C,k,Y,$){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new vn(1,1,{generateMipmaps:!0,type:Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float")?Hn:ri,minFilter:xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));const mt=p.state.transmissionRenderTarget[$.id],Tt=$.viewport||R;mt.setSize(Tt.z,Tt.w);const Dt=_.getRenderTarget();_.setRenderTarget(mt),_.getClearColor(B),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),Et&&Pt.render(Y);const Ut=_.toneMapping;_.toneMapping=Mi;const Wt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),O===!0&&j.setGlobalState(_.clippingPlanes,$),Ar(C,Y,$),L.updateMultisampleRenderTarget(mt),L.updateRenderTargetMipmap(mt),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let Nt=0,ne=k.length;Nt<ne;Nt++){const ge=k[Nt],ve=ge.object,Qe=ge.geometry,oe=ge.material,Ft=ge.group;if(oe.side===pe&&ve.layers.test($.layers)){const qn=oe.side;oe.side=qe,oe.needsUpdate=!0,bl(ve,Y,$,Qe,oe,Ft),oe.side=qn,oe.needsUpdate=!0,Xt=!0}}Xt===!0&&(L.updateMultisampleRenderTarget(mt),L.updateRenderTargetMipmap(mt))}_.setRenderTarget(Dt),_.setClearColor(B,V),Wt!==void 0&&($.viewport=Wt),_.toneMapping=Ut}function Ar(C,k,Y){const $=k.isScene===!0?k.overrideMaterial:null;for(let H=0,mt=C.length;H<mt;H++){const Tt=C[H],Dt=Tt.object,Ut=Tt.geometry,Wt=$===null?Tt.material:$,Xt=Tt.group;Dt.layers.test(Y.layers)&&bl(Dt,k,Y,Ut,Wt,Xt)}}function bl(C,k,Y,$,H,mt){C.onBeforeRender(_,k,Y,$,H,mt),C.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),H.onBeforeRender(_,k,Y,$,C,mt),H.transparent===!0&&H.side===pe&&H.forceSinglePass===!1?(H.side=qe,H.needsUpdate=!0,_.renderBufferDirect(Y,k,$,H,C,mt),H.side=Wn,H.needsUpdate=!0,_.renderBufferDirect(Y,k,$,H,C,mt),H.side=pe):_.renderBufferDirect(Y,k,$,H,C,mt),C.onAfterRender(_,k,Y,$,H,mt)}function Cr(C,k,Y){k.isScene!==!0&&(k=xt);const $=yt.get(C),H=p.state.lights,mt=p.state.shadowsArray,Tt=H.state.version,Dt=It.getParameters(C,H.state,mt,k,Y),Ut=It.getProgramCacheKey(Dt);let Wt=$.programs;$.environment=C.isMeshStandardMaterial?k.environment:null,$.fog=k.fog,$.envMap=(C.isMeshStandardMaterial?W:T).get(C.envMap||$.environment),$.envMapRotation=$.environment!==null&&C.envMap===null?k.environmentRotation:C.envMapRotation,Wt===void 0&&(C.addEventListener("dispose",Vt),Wt=new Map,$.programs=Wt);let Xt=Wt.get(Ut);if(Xt!==void 0){if($.currentProgram===Xt&&$.lightsStateVersion===Tt)return Tl(C,Dt),Xt}else Dt.uniforms=It.getUniforms(C),C.onBeforeCompile(Dt,_),Xt=It.acquireProgram(Dt,Ut),Wt.set(Ut,Xt),$.uniforms=Dt.uniforms;const Nt=$.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Nt.clippingPlanes=j.uniform),Tl(C,Dt),$.needsLights=L0(C),$.lightsStateVersion=Tt,$.needsLights&&(Nt.ambientLightColor.value=H.state.ambient,Nt.lightProbe.value=H.state.probe,Nt.directionalLights.value=H.state.directional,Nt.directionalLightShadows.value=H.state.directionalShadow,Nt.spotLights.value=H.state.spot,Nt.spotLightShadows.value=H.state.spotShadow,Nt.rectAreaLights.value=H.state.rectArea,Nt.ltc_1.value=H.state.rectAreaLTC1,Nt.ltc_2.value=H.state.rectAreaLTC2,Nt.pointLights.value=H.state.point,Nt.pointLightShadows.value=H.state.pointShadow,Nt.hemisphereLights.value=H.state.hemi,Nt.directionalShadowMap.value=H.state.directionalShadowMap,Nt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Nt.spotShadowMap.value=H.state.spotShadowMap,Nt.spotLightMatrix.value=H.state.spotLightMatrix,Nt.spotLightMap.value=H.state.spotLightMap,Nt.pointShadowMap.value=H.state.pointShadowMap,Nt.pointShadowMatrix.value=H.state.pointShadowMatrix),$.currentProgram=Xt,$.uniformsList=null,Xt}function El(C){if(C.uniformsList===null){const k=C.currentProgram.getUniforms();C.uniformsList=po.seqWithValue(k.seq,C.uniforms)}return C.uniformsList}function Tl(C,k){const Y=yt.get(C);Y.outputColorSpace=k.outputColorSpace,Y.batching=k.batching,Y.batchingColor=k.batchingColor,Y.instancing=k.instancing,Y.instancingColor=k.instancingColor,Y.instancingMorph=k.instancingMorph,Y.skinning=k.skinning,Y.morphTargets=k.morphTargets,Y.morphNormals=k.morphNormals,Y.morphColors=k.morphColors,Y.morphTargetsCount=k.morphTargetsCount,Y.numClippingPlanes=k.numClippingPlanes,Y.numIntersection=k.numClipIntersection,Y.vertexAlphas=k.vertexAlphas,Y.vertexTangents=k.vertexTangents,Y.toneMapping=k.toneMapping}function R0(C,k,Y,$,H){k.isScene!==!0&&(k=xt),L.resetTextureUnits();const mt=k.fog,Tt=$.isMeshStandardMaterial?k.environment:null,Dt=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Bs,Ut=($.isMeshStandardMaterial?W:T).get($.envMap||Tt),Wt=$.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Xt=!!Y.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Nt=!!Y.morphAttributes.position,ne=!!Y.morphAttributes.normal,ge=!!Y.morphAttributes.color;let ve=Mi;$.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ve=_.toneMapping);const Qe=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,oe=Qe!==void 0?Qe.length:0,Ft=yt.get($),qn=p.state.lights;if(O===!0&&(J===!0||C!==y)){const fn=C===y&&$.id===S;j.setState($,C,fn)}let ae=!1;$.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==qn.state.version||Ft.outputColorSpace!==Dt||H.isBatchedMesh&&Ft.batching===!1||!H.isBatchedMesh&&Ft.batching===!0||H.isBatchedMesh&&Ft.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ft.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ft.instancing===!1||!H.isInstancedMesh&&Ft.instancing===!0||H.isSkinnedMesh&&Ft.skinning===!1||!H.isSkinnedMesh&&Ft.skinning===!0||H.isInstancedMesh&&Ft.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ft.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ft.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ft.instancingMorph===!1&&H.morphTexture!==null||Ft.envMap!==Ut||$.fog===!0&&Ft.fog!==mt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==j.numPlanes||Ft.numIntersection!==j.numIntersection)||Ft.vertexAlphas!==Wt||Ft.vertexTangents!==Xt||Ft.morphTargets!==Nt||Ft.morphNormals!==ne||Ft.morphColors!==ge||Ft.toneMapping!==ve||Ft.morphTargetsCount!==oe)&&(ae=!0):(ae=!0,Ft.__version=$.version);let yn=Ft.currentProgram;ae===!0&&(yn=Cr($,k,H));let es=!1,on=!1,Ys=!1;const _e=yn.getUniforms(),Dn=Ft.uniforms;if(Mt.useProgram(yn.program)&&(es=!0,on=!0,Ys=!0),$.id!==S&&(S=$.id,on=!0),es||y!==C){Mt.buffers.depth.getReversed()?(q.copy(C.projectionMatrix),gf(q),vf(q),_e.setValue(N,"projectionMatrix",q)):_e.setValue(N,"projectionMatrix",C.projectionMatrix),_e.setValue(N,"viewMatrix",C.matrixWorldInverse);const li=_e.map.cameraPosition;li!==void 0&&li.setValue(N,ht.setFromMatrixPosition(C.matrixWorld)),zt.logarithmicDepthBuffer&&_e.setValue(N,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&_e.setValue(N,"isOrthographic",C.isOrthographicCamera===!0),y!==C&&(y=C,on=!0,Ys=!0)}if(H.isSkinnedMesh){_e.setOptional(N,H,"bindMatrix"),_e.setOptional(N,H,"bindMatrixInverse");const fn=H.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),_e.setValue(N,"boneTexture",fn.boneTexture,L))}H.isBatchedMesh&&(_e.setOptional(N,H,"batchingTexture"),_e.setValue(N,"batchingTexture",H._matricesTexture,L),_e.setOptional(N,H,"batchingIdTexture"),_e.setValue(N,"batchingIdTexture",H._indirectTexture,L),_e.setOptional(N,H,"batchingColorTexture"),H._colorsTexture!==null&&_e.setValue(N,"batchingColorTexture",H._colorsTexture,L));const $s=Y.morphAttributes;if(($s.position!==void 0||$s.normal!==void 0||$s.color!==void 0)&&Rt.update(H,Y,yn),(on||Ft.receiveShadow!==H.receiveShadow)&&(Ft.receiveShadow=H.receiveShadow,_e.setValue(N,"receiveShadow",H.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Dn.envMap.value=Ut,Dn.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&k.environment!==null&&(Dn.envMapIntensity.value=k.environmentIntensity),on&&(_e.setValue(N,"toneMappingExposure",_.toneMappingExposure),Ft.needsLights&&P0(Dn,Ys),mt&&$.fog===!0&&gt.refreshFogUniforms(Dn,mt),gt.refreshMaterialUniforms(Dn,$,X,K,p.state.transmissionRenderTarget[C.id]),po.upload(N,El(Ft),Dn,L)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(po.upload(N,El(Ft),Dn,L),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&_e.setValue(N,"center",H.center),_e.setValue(N,"modelViewMatrix",H.modelViewMatrix),_e.setValue(N,"normalMatrix",H.normalMatrix),_e.setValue(N,"modelMatrix",H.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const fn=$.uniformsGroups;for(let li=0,ui=fn.length;li<ui;li++){const Al=fn[li];F.update(Al,yn),F.bind(Al,yn)}}return yn}function P0(C,k){C.ambientLightColor.needsUpdate=k,C.lightProbe.needsUpdate=k,C.directionalLights.needsUpdate=k,C.directionalLightShadows.needsUpdate=k,C.pointLights.needsUpdate=k,C.pointLightShadows.needsUpdate=k,C.spotLights.needsUpdate=k,C.spotLightShadows.needsUpdate=k,C.rectAreaLights.needsUpdate=k,C.hemisphereLights.needsUpdate=k}function L0(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,k,Y){yt.get(C.texture).__webglTexture=k,yt.get(C.depthTexture).__webglTexture=Y;const $=yt.get(C);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=Y===void 0,$.__autoAllocateDepthBuffer||Ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,k){const Y=yt.get(C);Y.__webglFramebuffer=k,Y.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(C,k=0,Y=0){A=C,w=k,E=Y;let $=!0,H=null,mt=!1,Tt=!1;if(C){const Ut=yt.get(C);if(Ut.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(N.FRAMEBUFFER,null),$=!1;else if(Ut.__webglFramebuffer===void 0)L.setupRenderTarget(C);else if(Ut.__hasExternalTextures)L.rebindTextures(C,yt.get(C.texture).__webglTexture,yt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Nt=C.depthTexture;if(Ut.__boundDepthTexture!==Nt){if(Nt!==null&&yt.has(Nt)&&(C.width!==Nt.image.width||C.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(C)}}const Wt=C.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Tt=!0);const Xt=yt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Xt[k])?H=Xt[k][Y]:H=Xt[k],mt=!0):C.samples>0&&L.useMultisampledRTT(C)===!1?H=yt.get(C).__webglMultisampledFramebuffer:Array.isArray(Xt)?H=Xt[Y]:H=Xt,R.copy(C.viewport),D.copy(C.scissor),U=C.scissorTest}else R.copy(ut).multiplyScalar(X).floor(),D.copy(At).multiplyScalar(X).floor(),U=et;if(Mt.bindFramebuffer(N.FRAMEBUFFER,H)&&$&&Mt.drawBuffers(C,H),Mt.viewport(R),Mt.scissor(D),Mt.setScissorTest(U),mt){const Ut=yt.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ut.__webglTexture,Y)}else if(Tt){const Ut=yt.get(C.texture),Wt=k||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ut.__webglTexture,Y||0,Wt)}S=-1},this.readRenderTargetPixels=function(C,k,Y,$,H,mt,Tt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=yt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Tt!==void 0&&(Dt=Dt[Tt]),Dt){Mt.bindFramebuffer(N.FRAMEBUFFER,Dt);try{const Ut=C.texture,Wt=Ut.format,Xt=Ut.type;if(!zt.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!zt.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=C.width-$&&Y>=0&&Y<=C.height-H&&N.readPixels(k,Y,$,H,Lt.convert(Wt),Lt.convert(Xt),mt)}finally{const Ut=A!==null?yt.get(A).__webglFramebuffer:null;Mt.bindFramebuffer(N.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(C,k,Y,$,H,mt,Tt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=yt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Tt!==void 0&&(Dt=Dt[Tt]),Dt){const Ut=C.texture,Wt=Ut.format,Xt=Ut.type;if(!zt.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!zt.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=C.width-$&&Y>=0&&Y<=C.height-H){Mt.bindFramebuffer(N.FRAMEBUFFER,Dt);const Nt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Nt),N.bufferData(N.PIXEL_PACK_BUFFER,mt.byteLength,N.STREAM_READ),N.readPixels(k,Y,$,H,Lt.convert(Wt),Lt.convert(Xt),0);const ne=A!==null?yt.get(A).__webglFramebuffer:null;Mt.bindFramebuffer(N.FRAMEBUFFER,ne);const ge=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await mf(N,ge,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Nt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,mt),N.deleteBuffer(Nt),N.deleteSync(ge),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,k=null,Y=0){C.isTexture!==!0&&(cr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,C=arguments[1]);const $=Math.pow(2,-Y),H=Math.floor(C.image.width*$),mt=Math.floor(C.image.height*$),Tt=k!==null?k.x:0,Dt=k!==null?k.y:0;L.setTexture2D(C,0),N.copyTexSubImage2D(N.TEXTURE_2D,Y,0,0,Tt,Dt,H,mt),Mt.unbindTexture()},this.copyTextureToTexture=function(C,k,Y=null,$=null,H=0){C.isTexture!==!0&&(cr("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,C=arguments[1],k=arguments[2],H=arguments[3]||0,Y=null);let mt,Tt,Dt,Ut,Wt,Xt,Nt,ne,ge;const ve=C.isCompressedTexture?C.mipmaps[H]:C.image;Y!==null?(mt=Y.max.x-Y.min.x,Tt=Y.max.y-Y.min.y,Dt=Y.isBox3?Y.max.z-Y.min.z:1,Ut=Y.min.x,Wt=Y.min.y,Xt=Y.isBox3?Y.min.z:0):(mt=ve.width,Tt=ve.height,Dt=ve.depth||1,Ut=0,Wt=0,Xt=0),$!==null?(Nt=$.x,ne=$.y,ge=$.z):(Nt=0,ne=0,ge=0);const Qe=Lt.convert(k.format),oe=Lt.convert(k.type);let Ft;k.isData3DTexture?(L.setTexture3D(k,0),Ft=N.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(L.setTexture2DArray(k,0),Ft=N.TEXTURE_2D_ARRAY):(L.setTexture2D(k,0),Ft=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,k.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,k.unpackAlignment);const qn=N.getParameter(N.UNPACK_ROW_LENGTH),ae=N.getParameter(N.UNPACK_IMAGE_HEIGHT),yn=N.getParameter(N.UNPACK_SKIP_PIXELS),es=N.getParameter(N.UNPACK_SKIP_ROWS),on=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ve.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ve.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ut),N.pixelStorei(N.UNPACK_SKIP_ROWS,Wt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Xt);const Ys=C.isDataArrayTexture||C.isData3DTexture,_e=k.isDataArrayTexture||k.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const Dn=yt.get(C),$s=yt.get(k),fn=yt.get(Dn.__renderTarget),li=yt.get($s.__renderTarget);Mt.bindFramebuffer(N.READ_FRAMEBUFFER,fn.__webglFramebuffer),Mt.bindFramebuffer(N.DRAW_FRAMEBUFFER,li.__webglFramebuffer);for(let ui=0;ui<Dt;ui++)Ys&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,yt.get(C).__webglTexture,H,Xt+ui),C.isDepthTexture?(_e&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,yt.get(k).__webglTexture,H,ge+ui),N.blitFramebuffer(Ut,Wt,mt,Tt,Nt,ne,mt,Tt,N.DEPTH_BUFFER_BIT,N.NEAREST)):_e?N.copyTexSubImage3D(Ft,H,Nt,ne,ge+ui,Ut,Wt,mt,Tt):N.copyTexSubImage2D(Ft,H,Nt,ne,ge+ui,Ut,Wt,mt,Tt);Mt.bindFramebuffer(N.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else _e?C.isDataTexture||C.isData3DTexture?N.texSubImage3D(Ft,H,Nt,ne,ge,mt,Tt,Dt,Qe,oe,ve.data):k.isCompressedArrayTexture?N.compressedTexSubImage3D(Ft,H,Nt,ne,ge,mt,Tt,Dt,Qe,ve.data):N.texSubImage3D(Ft,H,Nt,ne,ge,mt,Tt,Dt,Qe,oe,ve):C.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,H,Nt,ne,mt,Tt,Qe,oe,ve.data):C.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,H,Nt,ne,ve.width,ve.height,Qe,ve.data):N.texSubImage2D(N.TEXTURE_2D,H,Nt,ne,mt,Tt,Qe,oe,ve);N.pixelStorei(N.UNPACK_ROW_LENGTH,qn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ae),N.pixelStorei(N.UNPACK_SKIP_PIXELS,yn),N.pixelStorei(N.UNPACK_SKIP_ROWS,es),N.pixelStorei(N.UNPACK_SKIP_IMAGES,on),H===0&&k.generateMipmaps&&N.generateMipmap(Ft),Mt.unbindTexture()},this.copyTextureToTexture3D=function(C,k,Y=null,$=null,H=0){return C.isTexture!==!0&&(cr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,$=arguments[1]||null,C=arguments[2],k=arguments[3],H=arguments[4]||0),cr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,k,Y,$,H)},this.initRenderTarget=function(C){yt.get(C).__webglFramebuffer===void 0&&L.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?L.setTextureCube(C,0):C.isData3DTexture?L.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?L.setTexture2DArray(C,0):L.setTexture2D(C,0),Mt.unbindTexture()},this.resetState=function(){w=0,E=0,A=null,Mt.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}}class Do{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new rt(t),this.density=e}clone(){return new Do(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class br extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Tv extends Ye{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Ke,u=Ke,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bu extends He{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const gs=new Jt,Eu=new Jt,Kr=[],Tu=new Qi,Av=new Jt,tr=new Gt,er=new Gs;class Gh extends Gt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new bu(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Av)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),Tu.copy(t.boundingBox).applyMatrix4(gs),this.boundingBox.union(Tu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),er.copy(t.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(er)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(tr.geometry=this.geometry,tr.material=this.material,tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),er.copy(this.boundingSphere),er.applyMatrix4(n),t.ray.intersectsSphere(er)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gs),Eu.multiplyMatrices(n,gs),tr.matrixWorld=Eu,tr.raycast(t,Kr);for(let o=0,a=Kr.length;o<a;o++){const c=Kr[o];c.instanceId=r,c.object=this,e.push(c)}Kr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new bu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Tv(new Float32Array(s*this.count),s,this.count,jc,Bn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Cv extends Vs{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Au=new Jt,Ic=new Rh,Jr=new Gs,jr=new P;class Rv extends De{constructor(t=new se,e=new Cv){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere),Jr.applyMatrix4(s),Jr.radius+=r,t.ray.intersectsSphere(Jr)===!1)return;Au.copy(s).invert(),Ic.copy(t.ray).applyMatrix4(Au);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,v=d;g<v;g++){const m=l.getX(g);jr.fromBufferAttribute(h,m),Cu(jr,m,c,s,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,v=d;g<v;g++)jr.fromBufferAttribute(h,g),Cu(jr,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Cu(i,t,e,n,s,r,o){const a=Ic.distanceSqToPoint(i);if(a<e){const c=new P;Ic.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Vh extends Ye{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Xn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new lt:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new P,s=[],r=[],o=[],a=new P,c=new Jt;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Be(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Be(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Uo extends Xn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new lt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Pv extends Uo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ol(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Qr=new P,ya=new ol,Sa=new ol,wa=new ol;class qi extends Xn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Qr.subVectors(s[0],s[1]).add(s[0]),l=Qr);const h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Qr.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Qr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),ya.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,v,m),Sa.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,v,m),wa.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(ya.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Sa.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),wa.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(ya.calc(c),Sa.calc(c),wa.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ru(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Lv(i,t){const e=1-i;return e*e*t}function Iv(i,t){return 2*(1-i)*i*t}function Dv(i,t){return i*i*t}function fr(i,t,e,n){return Lv(i,t)+Iv(i,e)+Dv(i,n)}function Uv(i,t){const e=1-i;return e*e*e*t}function Nv(i,t){const e=1-i;return 3*e*e*i*t}function Fv(i,t){return 3*(1-i)*i*i*t}function Ov(i,t){return i*i*i*t}function dr(i,t,e,n,s){return Uv(i,t)+Nv(i,e)+Fv(i,n)+Ov(i,s)}class Wh extends Xn{constructor(t=new lt,e=new lt,n=new lt,s=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new lt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(dr(t,s.x,r.x,o.x,a.x),dr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class zv extends Xn{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(dr(t,s.x,r.x,o.x,a.x),dr(t,s.y,r.y,o.y,a.y),dr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Xh extends Xn{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bv extends Xn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qh extends Xn{constructor(t=new lt,e=new lt,n=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new lt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(fr(t,s.x,r.x,o.x),fr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Yh extends Xn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(fr(t,s.x,r.x,o.x),fr(t,s.y,r.y,o.y),fr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $h extends Xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Ru(a,c.x,l.x,u.x,h.x),Ru(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new lt().fromArray(s))}return this}}var Dc=Object.freeze({__proto__:null,ArcCurve:Pv,CatmullRomCurve3:qi,CubicBezierCurve:Wh,CubicBezierCurve3:zv,EllipseCurve:Uo,LineCurve:Xh,LineCurve3:Bv,QuadraticBezierCurve:qh,QuadraticBezierCurve3:Yh,SplineCurve:$h});class kv extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Dc[s.type]().fromJSON(s))}return this}}class Pu extends kv{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Xh(this.currentPoint.clone(),new lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new qh(this.currentPoint.clone(),new lt(t,e),new lt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new Wh(this.currentPoint.clone(),new lt(t,e),new lt(n,s),new lt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new $h(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new Uo(t,e,n,s,r,o,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class al extends se{constructor(t=[new lt(0,-.5),new lt(.5,0),new lt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Be(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],u=1/e,h=new P,f=new lt,d=new P,g=new P,v=new P;let m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(g)}for(let M=0;M<=e;M++){const x=n+M*u*s,_=Math.sin(x),b=Math.cos(x);for(let w=0;w<=t.length-1;w++){h.x=t[w].x*_,h.y=t[w].y,h.z=t[w].x*b,o.push(h.x,h.y,h.z),f.x=M/e,f.y=w/(t.length-1),a.push(f.x,f.y);const E=c[3*w+0]*_,A=c[3*w+1],S=c[3*w+0]*b;l.push(E,A,S)}}for(let M=0;M<e;M++)for(let x=0;x<t.length-1;x++){const _=x+M*t.length,b=_,w=_+t.length,E=_+t.length+1,A=_+1;r.push(b,w,A),r.push(E,A,w)}this.setIndex(r),this.setAttribute("position",new Ct(o,3)),this.setAttribute("uv",new Ct(a,2)),this.setAttribute("normal",new Ct(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new al(t.points,t.segments,t.phiStart,t.phiLength)}}class No extends se{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new P,u=new lt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){const d=n+h/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ct(o,3)),this.setAttribute("normal",new Ct(a,3)),this.setAttribute("uv",new Ct(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new No(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class qs extends se{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],f=[],d=[];let g=0;const v=[],m=n/2;let p=0;M(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new Ct(h,3)),this.setAttribute("normal",new Ct(f,3)),this.setAttribute("uv",new Ct(d,2));function M(){const _=new P,b=new P;let w=0;const E=(e-t)/n;for(let A=0;A<=r;A++){const S=[],y=A/r,R=y*(e-t)+t;for(let D=0;D<=s;D++){const U=D/s,B=U*c+a,V=Math.sin(B),z=Math.cos(B);b.x=R*V,b.y=-y*n+m,b.z=R*z,h.push(b.x,b.y,b.z),_.set(V,E,z).normalize(),f.push(_.x,_.y,_.z),d.push(U,1-y),S.push(g++)}v.push(S)}for(let A=0;A<s;A++)for(let S=0;S<r;S++){const y=v[S][A],R=v[S+1][A],D=v[S+1][A+1],U=v[S][A+1];(t>0||S!==0)&&(u.push(y,R,U),w+=3),(e>0||S!==r-1)&&(u.push(R,D,U),w+=3)}l.addGroup(p,w,0),p+=w}function x(_){const b=g,w=new lt,E=new P;let A=0;const S=_===!0?t:e,y=_===!0?1:-1;for(let D=1;D<=s;D++)h.push(0,m*y,0),f.push(0,y,0),d.push(.5,.5),g++;const R=g;for(let D=0;D<=s;D++){const B=D/s*c+a,V=Math.cos(B),z=Math.sin(B);E.x=S*z,E.y=m*y,E.z=S*V,h.push(E.x,E.y,E.z),f.push(0,y,0),w.x=V*.5+.5,w.y=z*.5*y+.5,d.push(w.x,w.y),g++}for(let D=0;D<s;D++){const U=b+D,B=R+D;_===!0?u.push(B,B+1,U):u.push(B+1,B,U),A+=3}l.addGroup(p,A,_===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qs(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Fo extends qs{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Fo(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class cl extends se{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new Ct(r,3)),this.setAttribute("normal",new Ct(r.slice(),3)),this.setAttribute("uv",new Ct(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const x=new P,_=new P,b=new P;for(let w=0;w<e.length;w+=3)d(e[w+0],x),d(e[w+1],_),d(e[w+2],b),c(x,_,b,M)}function c(M,x,_,b){const w=b+1,E=[];for(let A=0;A<=w;A++){E[A]=[];const S=M.clone().lerp(_,A/w),y=x.clone().lerp(_,A/w),R=w-A;for(let D=0;D<=R;D++)D===0&&A===w?E[A][D]=S:E[A][D]=S.clone().lerp(y,D/R)}for(let A=0;A<w;A++)for(let S=0;S<2*(w-A)-1;S++){const y=Math.floor(S/2);S%2===0?(f(E[A][y+1]),f(E[A+1][y]),f(E[A][y])):(f(E[A][y+1]),f(E[A+1][y+1]),f(E[A+1][y]))}}function l(M){const x=new P;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(M),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function u(){const M=new P;for(let x=0;x<r.length;x+=3){M.x=r[x+0],M.y=r[x+1],M.z=r[x+2];const _=m(M)/2/Math.PI+.5,b=p(M)/Math.PI+.5;o.push(_,1-b)}g(),h()}function h(){for(let M=0;M<o.length;M+=6){const x=o[M+0],_=o[M+2],b=o[M+4],w=Math.max(x,_,b),E=Math.min(x,_,b);w>.9&&E<.1&&(x<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),b<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,x){const _=M*3;x.x=t[_+0],x.y=t[_+1],x.z=t[_+2]}function g(){const M=new P,x=new P,_=new P,b=new P,w=new lt,E=new lt,A=new lt;for(let S=0,y=0;S<r.length;S+=9,y+=6){M.set(r[S+0],r[S+1],r[S+2]),x.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),w.set(o[y+0],o[y+1]),E.set(o[y+2],o[y+3]),A.set(o[y+4],o[y+5]),b.copy(M).add(x).add(_).divideScalar(3);const R=m(b);v(w,y+0,M,R),v(E,y+2,x,R),v(A,y+4,_,R)}}function v(M,x,_,b){b<0&&M.x===1&&(o[x]=M.x-1),_.x===0&&_.z===0&&(o[x]=b/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cl(t.vertices,t.indices,t.radius,t.details)}}class ll extends Pu{constructor(t){super(t),this.uuid=Hs(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Pu().fromJSON(s))}return this}}const Hv={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Zh(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,u,h,f,d;if(n&&(r=qv(i,t,r,e)),i.length>80*e){a=l=i[0],c=u=i[1];for(let g=e;g<s;g+=e)h=i[g],f=i[g+1],h<a&&(a=h),f<c&&(c=f),h>l&&(l=h),f>u&&(u=f);d=Math.max(l-a,u-c),d=d!==0?32767/d:0}return Mr(r,o,e,a,c,d,0),o}};function Zh(i,t,e,n,s){let r,o;if(s===i_(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Lu(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Lu(r,i[r],i[r+1],o);return o&&Oo(o,o.next)&&(Sr(o),o=o.next),o}function Ki(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Oo(e,e.next)||ye(e.prev,e,e.next)===0)){if(Sr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Mr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Jv(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Vv(i,n,s,r):Gv(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Sr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Wv(Ki(i),t,e),Mr(i,t,e,n,s,r,2)):o===2&&Xv(i,t,e,n,s,r):Mr(Ki(i),t,e,n,s,r,1);break}}}function Gv(i){const t=i.prev,e=i,n=i.next;if(ye(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=s<r?s<o?s:o:r<o?r:o,h=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l;let g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&Ms(s,a,r,c,o,l,g.x,g.y)&&ye(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Vv(i,t,e,n){const s=i.prev,r=i,o=i.next;if(ye(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,g=u<h?u<f?u:f:h<f?h:f,v=a>c?a>l?a:l:c>l?c:l,m=u>h?u>f?u:f:h>f?h:f,p=Uc(d,g,t,e,n),M=Uc(v,m,t,e,n);let x=i.prevZ,_=i.nextZ;for(;x&&x.z>=p&&_&&_.z<=M;){if(x.x>=d&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Ms(a,u,c,h,l,f,x.x,x.y)&&ye(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=d&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Ms(a,u,c,h,l,f,_.x,_.y)&&ye(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Ms(a,u,c,h,l,f,x.x,x.y)&&ye(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=M;){if(_.x>=d&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Ms(a,u,c,h,l,f,_.x,_.y)&&ye(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Wv(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!Oo(s,r)&&Kh(s,n,n.next,r)&&yr(s,r)&&yr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Sr(n),Sr(n.next),n=i=r),n=n.next}while(n!==i);return Ki(n)}function Xv(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&t_(o,a)){let c=Jh(o,a);o=Ki(o,o.next),c=Ki(c,c.next),Mr(o,t,e,n,s,r,0),Mr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function qv(i,t,e,n){const s=[];let r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Zh(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Qv(l));for(s.sort(Yv),r=0;r<s.length;r++)e=$v(s[r],e);return e}function Yv(i,t){return i.x-t.x}function $v(i,t){const e=Zv(i,t);if(!e)return t;const n=Jh(e,i);return Ki(n,n.next),Ki(e,e.next)}function Zv(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let u=1/0,h;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Ms(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(r-e.x),yr(e,i)&&(h<u||h===u&&(e.x>s.x||e.x===s.x&&Kv(s,e)))&&(s=e,u=h)),e=e.next;while(e!==a);return s}function Kv(i,t){return ye(i.prev,i,t.prev)<0&&ye(t.next,i,i.next)<0}function Jv(i,t,e,n){let s=i;do s.z===0&&(s.z=Uc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,jv(s)}function jv(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function Uc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Qv(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ms(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function t_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!e_(i,t)&&(yr(i,t)&&yr(t,i)&&n_(i,t)&&(ye(i.prev,i,t.prev)||ye(i,t.prev,t))||Oo(i,t)&&ye(i.prev,i,i.next)>0&&ye(t.prev,t,t.next)>0)}function ye(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Oo(i,t){return i.x===t.x&&i.y===t.y}function Kh(i,t,e,n){const s=eo(ye(i,t,e)),r=eo(ye(i,t,n)),o=eo(ye(e,n,i)),a=eo(ye(e,n,t));return!!(s!==r&&o!==a||s===0&&to(i,e,t)||r===0&&to(i,n,t)||o===0&&to(e,i,n)||a===0&&to(e,t,n))}function to(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function eo(i){return i>0?1:i<0?-1:0}function e_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Kh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function yr(i,t){return ye(i.prev,i,i.next)<0?ye(i,t,i.next)>=0&&ye(i,i.prev,t)>=0:ye(i,t,i.prev)<0||ye(i,i.next,t)<0}function n_(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Jh(i,t){const e=new Nc(i.i,i.x,i.y),n=new Nc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Lu(i,t,e,n){const s=new Nc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Sr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function i_(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class pr{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return pr.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Iu(t),Du(n,t);let o=t.length;e.forEach(Iu);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Du(n,e[c]);const a=Hv.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Iu(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Du(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class zo extends cl{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new zo(t.radius,t.detail)}}class ul extends se{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],u=[];let h=t;const f=(e-t)/s,d=new P,g=new lt;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const p=r+m/n*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,u.push(g.x,g.y)}h+=f}for(let v=0;v<s;v++){const m=v*(n+1);for(let p=0;p<n;p++){const M=p+m,x=M,_=M+n+1,b=M+n+2,w=M+1;a.push(x,_,w),a.push(_,b,w)}}this.setIndex(a),this.setAttribute("position",new Ct(c,3)),this.setAttribute("normal",new Ct(l,3)),this.setAttribute("uv",new Ct(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ul(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Bo extends se{constructor(t=new ll([new lt(0,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ct(s,3)),this.setAttribute("normal",new Ct(r,3)),this.setAttribute("uv",new Ct(o,2));function l(u){const h=s.length/3,f=u.extractPoints(e);let d=f.shape;const g=f.holes;pr.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){const M=g[m];pr.isClockWise(M)===!0&&(g[m]=M.reverse())}const v=pr.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){const M=g[m];d=d.concat(M)}for(let m=0,p=d.length;m<p;m++){const M=d[m];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,p=v.length;m<p;m++){const M=v[m],x=M[0]+h,_=M[1]+h,b=M[2]+h;n.push(x,_,b),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return s_(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new Bo(n,t.curveSegments)}}function s_(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Je extends se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new P,f=new P,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const M=[],x=p/n;let _=0;p===0&&o===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){const w=b/e;h.x=-t*Math.cos(s+w*r)*Math.sin(o+x*a),h.y=t*Math.cos(o+x*a),h.z=t*Math.sin(s+w*r)*Math.sin(o+x*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),m.push(w+_,1-x),M.push(l++)}u.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const x=u[p][M+1],_=u[p][M],b=u[p+1][M],w=u[p+1][M+1];(p!==0||o>0)&&d.push(x,_,w),(p!==n-1||c<Math.PI)&&d.push(_,b,w)}this.setIndex(d),this.setAttribute("position",new Ct(g,3)),this.setAttribute("normal",new Ct(v,3)),this.setAttribute("uv",new Ct(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Je(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class hl extends se{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],u=new P,h=new P,f=new P;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const v=g/s*r,m=d/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(v),h.y=(t+e*Math.cos(m))*Math.sin(v),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const v=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,M=(s+1)*d+g;o.push(v,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new Ct(a,3)),this.setAttribute("normal",new Ct(c,3)),this.setAttribute("uv",new Ct(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hl(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ws extends se{constructor(t=new Yh(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new P,c=new P,l=new lt;let u=new P;const h=[],f=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Ct(h,3)),this.setAttribute("normal",new Ct(f,3)),this.setAttribute("uv",new Ct(d,2));function v(){for(let x=0;x<e;x++)m(x);m(r===!1?e:0),M(),p()}function m(x){u=t.getPointAt(x/e,u);const _=o.normals[x],b=o.binormals[x];for(let w=0;w<=s;w++){const E=w/s*Math.PI*2,A=Math.sin(E),S=-Math.cos(E);c.x=S*_.x+A*b.x,c.y=S*_.y+A*b.y,c.z=S*_.z+A*b.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=e;x++)for(let _=1;_<=s;_++){const b=(s+1)*(x-1)+(_-1),w=(s+1)*x+(_-1),E=(s+1)*x+_,A=(s+1)*(x-1)+_;g.push(b,w,A),g.push(w,E,A)}}function M(){for(let x=0;x<=e;x++)for(let _=0;_<=s;_++)l.x=x/e,l.y=_/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ws(new Dc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class r_ extends Ie{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class Ee extends Vs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bh,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Pe extends Ee{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new lt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Be(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class fl extends De{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class jh extends fl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ba=new Jt,Uu=new P,Nu=new P;class Qh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nl,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Uu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Uu),Nu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nu),e.updateMatrixWorld(),ba.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ba),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ba)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Fu=new Jt,nr=new P,Ea=new P;class o_ extends Qh{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new lt(4,2),this._viewportCount=6,this._viewports=[new le(2,1,1,1),new le(0,1,1,1),new le(3,1,1,1),new le(1,1,1,1),new le(3,0,1,1),new le(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),nr.setFromMatrixPosition(t.matrixWorld),n.position.copy(nr),Ea.copy(n.position),Ea.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ea),n.updateMatrixWorld(),s.makeTranslation(-nr.x,-nr.y,-nr.z),Fu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fu)}}class a_ extends fl{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new o_}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class c_ extends Qh{constructor(){super(new il(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class mr extends fl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new c_}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class l_{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ou(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Ou();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Ou(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yc);const t0={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Ri{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const u_=new il(-1,1,1,-1,0,1);class h_ extends se{constructor(){super(),this.setAttribute("position",new Ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ct([0,2,0,0,2,0],2))}}const f_=new h_;class Er{constructor(t){this._mesh=new Gt(f_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,u_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class d_ extends Ri{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ie?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ns.clone(t.uniforms),this.material=new Ie({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Er(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class zu extends Ri{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class p_ extends Ri{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class m_{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new lt);this._width=n.width,this._height=n.height,e=new vn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Hn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new d_(t0),this.copyPass.material.blending=ni,this.clock=new l_}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}zu!==void 0&&(o instanceof zu?n=!0:o instanceof p_&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new lt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class g_ extends Ri{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new rt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const v_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new rt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Fs extends Ri{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new lt(t.x,t.y):new lt(256,256),this.clearColor=new rt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new vn(r,o,{type:Hn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const f=new vn(r,o,{type:Hn});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new vn(r,o,{type:Hn});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}const a=v_;this.highPassUniforms=Ns.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ie({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new lt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=t0;this.copyUniforms=Ns.clone(u.uniforms),this.blendMaterial=new Ie({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:_r,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new rt,this.oldClearAlpha=1,this.basic=new oi,this.fsQuad=new Er(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new lt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=Fs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Fs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ie({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new lt(.5,.5)},direction:{value:new lt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Ie({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Fs.BlurDirectionX=new lt(1,0);Fs.BlurDirectionY=new lt(0,1);const __={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class x_ extends Ri{constructor(){super();const t=__;this.uniforms=Ns.clone(t.uniforms),this.material=new r_({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Er(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},jt.getTransfer(this._outputColorSpace)===ue&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===lh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===uh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===hh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===$c?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===fh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===dh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const e0=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,M_=`
  #include <common>
  #include <packing>
  varying vec2 vUv;
  uniform sampler2D tColor, tDepth;
  uniform vec2 uRes;
  uniform float uFocus, uAperture, uMaxBlur, uNear, uFar, uEnabled;

  float viewDist(float depth) { return -perspectiveDepthToViewZ(depth, uNear, uFar); }
  float blurPx(float d) {
    float coc = abs(1.0 - uFocus / max(d, 0.0005));
    return clamp(coc * uAperture * (uRes.y / 1000.0), 0.0, uMaxBlur * (uRes.y / 1000.0));
  }
  float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
  float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }

  void main() {
    vec3 center = texture2D(tColor, vUv).rgb;
    if (uEnabled < 0.5) { gl_FragColor = vec4(center, 1.0); return; }
    float cd = viewDist(texture2D(tDepth, vUv).x);
    float R = blurPx(cd);
    if (R < 0.55) { gl_FragColor = vec4(center, 1.0); return; }
    float noise = ign(gl_FragCoord.xy + vec2(uFocus * 37.0, 3.7));
    const int N = 18;
    vec3 acc = center * 1.25;
    float wsum = 1.25;
    for (int i = 0; i < N; i++) {
      float fi = float(i) + 0.5;
      float rr = sqrt(fi / float(N));
      float th = fi * 2.39996323 + noise * 6.2831853;
      vec2 ofs = vec2(cos(th), sin(th)) * rr * R;
      vec2 uv = vUv + ofs / uRes;
      vec3 c = texture2D(tColor, uv).rgb;
      float d = viewDist(texture2D(tDepth, uv).x);
      float td = blurPx(d);
      float dist = rr * R;
      float w = 1.0;
      if (d > cd + max(0.004, cd * 0.025)) {
        // farther tap: only if its own blur radius reaches this pixel
        w = smoothstep(0.28, 0.95, td / max(dist, 0.75));
      } else if (d < cd - max(0.002, cd * 0.02)) {
        // closer tap (foreground bleed): contribute strongly when far out of focus
        w = 1.15;
      }
      // keep sharp foreground from smearing too far over blurred background
      if (d < cd - 0.04 && td < 1.2) w = smoothstep(0.40, 0.92, R / max(dist / max(td, 0.4), 1.0)) * 0.35 + 0.25;
      w *= 1.0 + smoothstep(0.85, 2.6, luma(c)) * 0.45;
      acc += c * w; wsum += w;
    }
    gl_FragColor = vec4(acc / wsum, 1.0);
  }
`;class y_ extends Ri{constructor(){super(),this.needsSwap=!0,this.uniforms={tColor:{value:null},tDepth:{value:null},uRes:{value:new lt(1,1)},uFocus:{value:1},uAperture:{value:.01},uMaxBlur:{value:28},uNear:{value:.02},uFar:{value:600},uEnabled:{value:1}},this.material=new Ie({uniforms:this.uniforms,vertexShader:e0,fragmentShader:M_,depthTest:!1,depthWrite:!1}),this.fsQuad=new Er(this.material)}render(t,e,n){this.uniforms.tColor.value=n.texture,this.uniforms.tDepth.value=n.depthTexture,this.renderToScreen?t.setRenderTarget(null):(t.setRenderTarget(e),this.clear&&t.clear()),this.fsQuad.render(t)}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Ta={uniforms:{tDiffuse:{value:null},uTime:{value:0},uRes:{value:new lt(1e3,1e3)},uAspect:{value:1.6},uVision:{value:1},uCells:{value:90},uFacetShift:{value:.52},uNat:{value:new le(1.09,1.055,.3,7e-4)},uBee:{value:new le(1.14,1.075,.48,.002)},uVignetteScale:{value:1},uGrain:{value:.028},uExposureLDR:{value:1}},vertexShader:e0,fragmentShader:`
    precision highp float;
    uniform sampler2D tDiffuse;
    uniform vec2 uRes; uniform float uTime, uAspect, uVision, uCells, uFacetShift, uVignetteScale, uGrain, uExposureLDR;
    uniform vec4 uNat, uBee;
    varying vec2 vUv;

    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float luma(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }
    vec2 barrel(vec2 uv, float k) {
      // sample inward from the edge (barrel-looking wide lens, never samples outside the frame)
      vec2 c = uv - 0.5; c.x *= uAspect; float r2 = dot(c, c) / uAspect;
      c *= 1.0 - k * r2 - k * 0.38 * r2 * r2;
      c.x /= uAspect; return c + 0.5;
    }
    vec4 hexCoords(vec2 uv) {
      const vec2 r = vec2(1.0, 1.7320508);
      const vec2 h = r * 0.5;
      vec2 a = mod(uv, r) - h;
      vec2 b = mod(uv - h, r) - h;
      vec2 gv = dot(a, a) < dot(b, b) ? a : b;
      vec2 id = uv - gv;
      return vec4(gv, id);
    }
    vec3 sampleDirect(vec2 uv) {
      if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) return vec3(0.0);
      return texture2D(tDiffuse, clamp(uv, 0.001, 0.999)).rgb;
    }
    vec3 sampleCA(vec2 uv, float ca, vec2 dir) {
      vec2 c = uv - 0.5;
      vec2 off = c * (0.25 + dot(c, c)) * ca + dir * ca * 0.5;
      return vec3(sampleDirect(uv + off).r, sampleDirect(uv).g, sampleDirect(uv - off).b);
    }
    vec3 beeGrade(vec3 c) {
      float l = luma(c);
      // approximate UV reflectance from the blue/violet end + bright pale surfaces
      float uvSig = clamp(0.10 * c.r + 0.05 * c.g + 0.55 * c.b + 0.28 * pow(l, 1.8), 0.0, 2.0);
      // trichromatic remap: UV -> violet-blue, blue -> blue, green -> green; warm ambers stay golden, pure reds fade
      float redExcess = smoothstep(0.44, 0.86, c.r - max(c.g, c.b));
      vec3 b = vec3(c.r * 0.72 + uvSig * 0.26, c.g * 0.98 + c.r * 0.05 + c.b * 0.06, c.b * 1.00 + uvSig * 0.24 + c.r * 0.06);
      b.r *= 1.0 - 0.58 * redExcess;
      b.g += 0.10 * redExcess * c.r;
      b = mix(vec3(luma(b)), b, 1.07);
      b = (b - 0.5) * 1.035 + 0.5;
      b += vec3(0.008, 0.0, 0.022) * (1.0 - smoothstep(0.0, 0.42, l));
      return b;
    }
    vec3 grade(vec3 c, vec4 g) {
      float l = luma(c);
      c = mix(vec3(l), c, g.x);
      c = (c - 0.5) * g.y + 0.5;
      return max(c, 0.0);
    }
    void main() {
      vec2 uv = vUv;
      vec2 c0 = uv - 0.5;

      // ----- natural lens path -----
      vec2 uvN = barrel(uv, 0.016);
      vec3 nat = sampleCA(uvN, uNat.w, c0);
      nat = grade(nat, uNat);
      // split tone: cool shadows, warm highs
      float lN = luma(nat);
      nat += (1.0 - smoothstep(0.0, 0.45, lN)) * vec3(-0.004, 0.0, 0.007);
      nat += smoothstep(0.55, 1.0, lN) * vec3(0.012, 0.005, -0.008);

      // ----- compound eye path (also computed for smooth cross-fade) -----
      vec3 comp = nat;
      if (uVision > 0.002) {
        vec2 duv = barrel(uv, 0.055);
        vec2 fuv = (duv - 0.5) * vec2(uAspect, 1.0) * uCells;
        vec4 hc = hexCoords(fuv);
        vec2 gv = hc.xy; vec2 id = hc.zw;
        float m = max(abs(gv.x), abs(gv.x) * 0.5 + abs(gv.y) * 0.8660254); // 0 centre .. 0.5 edge
        float edge = m * 2.0;
        // anisotropic lenslet bend: pull every facet toward its own centre, with a tiny prism dispersion
        vec2 gvAspect = gv / vec2(uAspect, 1.0) / uCells;
        vec2 base = duv - gvAspect * uFacetShift * (0.84 + 0.16 * edge);
        vec2 dispDir = normalize(gv + vec2(1e-5, 2e-5));
        vec2 disp = dispDir / vec2(uAspect, 1.0) / uCells * 0.085;
        vec3 facet;
        facet.r = sampleDirect(base + disp).r;
        facet.g = sampleDirect(base).g;
        facet.b = sampleDirect(base - disp).b;
        // micro jitter in facet sensitivity
        float rnd = hash(id + 3.1);
        facet *= 0.95 + 0.10 * rnd;
        // keep a good part of the crisp smooth image so the world stays sharp and legible
        vec3 smoothC = sampleCA(barrel(uv, 0.035), 0.0012, c0);
        facet = mix(smoothC, facet, 0.83);
        // ommatidia walls: soft hexagonal lattice with a faint ridge glint
        float rim = smoothstep(0.50, 0.28, m);
        facet *= mix(0.84, 1.0, rim) * vec3(0.98, 0.975, 1.0) + vec3(0.014, 0.010, 0.026) * smoothstep(0.34, 0.45, m);
        // facet border violet fringe
        float fr = smoothstep(0.46, 0.50, m);
        facet = mix(facet, facet * vec3(0.82, 0.76, 0.95) + vec3(0.006, 0.0, 0.020), fr * 0.45);
        // biological colour remapping: UV -> violet, blue, green
        comp = beeGrade(facet);
        comp = grade(comp, uBee) * 0.95;
        // compound split-tone
        float lB = luma(comp);
        comp += (1.0 - smoothstep(0.0, 0.48, lB)) * vec3(-0.008, 0.0, 0.020);
        comp += smoothstep(0.56, 1.0, lB) * vec3(0.018, 0.006, 0.012);
        // gentle edge halo (lenslet scattering)
        comp += vec3(0.035, 0.026, 0.06) * smoothstep(0.25, 0.0, edge) * smoothstep(0.55, 0.9, lB);
      }

      vec3 col = mix(nat, comp, smoothstep(0.0, 1.0, uVision));
      float sat = mix(uNat.x, uBee.x, uVision), con = mix(uNat.y, uBee.y, uVision);

      // ----- vignette: natural lens vs. oval compound-eye falloff -----
      vec2 vc = c0; vc.x *= mix(1.0, 0.86, uVision);
      float r2 = dot(vc, vc);
      float vigN = smoothstep(1.02, 0.26, r2 * 1.62);
      float vigB = smoothstep(1.00, 0.16, r2 * 1.68) * (0.92 + 0.08 * smoothstep(0.0, 0.4, abs(c0.y)));
      float vigAmt = mix(uNat.z, uBee.z, uVision) * uVignetteScale;
      float vig = mix(1.0, mix(vigN, vigB, uVision), vigAmt);
      col *= mix(1.0, vig, 0.86);
      // subtle cool edge tint in compound mode
      col = mix(col, col * vec3(0.80, 0.78, 1.0) + vec3(0.004, 0.0, 0.014), uVision * smoothstep(0.12, 0.62, r2) * 0.55);

      // ----- film grain & tiny exposure breathing -----
      col *= uExposureLDR;
      float n = hash(gl_FragCoord.xy + vec2(fract(uTime) * 413.7, fract(uTime * 0.37) * 177.3)) - 0.5;
      float gl = luma(col);
      col += n * uGrain * (1.05 - smoothstep(0.0, 1.0, gl) * 0.55);
      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `};class S_ extends Ri{constructor(){super(),this.needsSwap=!0,this.material=new Ie({uniforms:Ns.clone(Ta.uniforms),vertexShader:Ta.vertexShader,fragmentShader:Ta.fragmentShader,depthTest:!1,depthWrite:!1}),this.uniforms=this.material.uniforms,this.fsQuad=new Er(this.material)}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.renderToScreen?t.setRenderTarget(null):(t.setRenderTarget(e),this.clear&&t.clear()),this.fsQuad.render(t)}setSize(t,e){this.uniforms.uRes.value.set(t,e),this.uniforms.uAspect.value=t/Math.max(1,e),this.uniforms.uCells.value=Math.max(60,Math.min(124,e/10.5))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Ae=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),gn=(i,t,e)=>i+(t-i)*e,Mo=(i,t,e)=>{const n=Ae((e-i)/(t-i));return n*n*(3-2*n)};function no(i,t,e=0){let n=Math.imul(i|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e|0,1442695041);return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967296}function w_(i,t,e=0){const n=Math.floor(i),s=Math.floor(t),r=i-n,o=t-s,a=r*r*(3-2*r),c=o*o*(3-2*o),l=no(n,s,e),u=no(n+1,s,e),h=no(n,s+1,e),f=no(n+1,s+1,e);return gn(gn(l,u,a),gn(h,f,a),c)}function Bu(i,t,e=4,n=0){let s=.5,r=1,o=0,a=0;for(let c=0;c<e;c++)o+=s*w_(i*r+c*17.31,t*r-c*9.17,n+c*101),a+=s,s*=.5,r*=2.03;return o/a}function we(i,t){const e=Bu(i*.042+1.7,t*.042+4.2,4,7),n=Bu(i*.17+9.1,t*.17+2.3,2,19);return(e-.5)*1.9+(n-.5)*.2-.12}const ko=i=>{const t=Math.hypot(...i);return i.map(e=>e/t)},n0=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],Ue={x:.7,z:-3.6,h:2.08,faceRaw:[.17,.13,.975]},Qn=ko(Ue.faceRaw),gr=ko(n0([0,1,0],Qn)),ki=ko(n0(Qn,gr)),Yi=[Ue.x,we(Ue.x,Ue.z)+Ue.h,Ue.z],b_=we(Ue.x,Ue.z);function ce({fwd:i=0,right:t=0,up:e=0,back:n=0,down:s=0}={}){return[Yi[0]+Qn[0]*i+gr[0]*t+ki[0]*e-Qn[0]*n-ki[0]*s,Yi[1]+Qn[1]*i+gr[1]*t+ki[1]*e-Qn[1]*n-ki[1]*s,Yi[2]+Qn[2]*i+gr[2]*t+ki[2]*e-Qn[2]*n-ki[2]*s]}const On={xMin:-8.4,xMax:-1.15,zMin:-3.6,zMax:2.55,rowGap:.38,bushGap:.48},E_={xMin:.15,xMax:7.6,zMin:-3,zMax:8.8},T_={xMin:.15,xMax:5.4,zMin:-1.5,zMax:9.8},A_={xMin:-8.2,xMax:.4,zMin:3.1,zMax:11},C_={xMin:-8.2,xMax:5,zMin:2.8,zMax:11.5},io={xMin:-8,xMax:7.5,zMin:-3,zMax:10.5},vi={xMin:2,xMax:13.6,zMin:-19.5,zMax:-7.2},ts=ko([-.54,.215,-.815]),Un={heroHead:Yi,heroDisc:ce({fwd:.034,right:.03,up:.036}),heroPetal:ce({fwd:.035,right:-.185,up:.07}),heroFloret:ce({fwd:.036,right:.03,up:.045}),lavender:[-2.6,we(-2.6,.2)+.6,.2],lavenderNear:[-2,we(-2,1.4)+.56,1.4],poppy:[2.6,we(2.6,4.2)+.66,4.2],cosmos:[1.8,we(1.8,5.2)+.98,5.2],sunflowerField:[6.2,we(6.2,-9.8)+2.05,-9.8],mountain:[-6,9,-90]},Nn=(i,t,e)=>[i,we(i,t)+e,t],Ji={meadow:{name:"GOLDEN HOUR",skyTop:[.022,.062,.23],skyMid:[.13,.28,.62],skyHorizon:[1.22,.52,.2],haze:[1.06,.48,.22],skyGround:[.24,.16,.1],sunColor:[1,.5,.18],sunDir:ts,cloudLit:[1.3,.78,.46],cloudShadow:[.15,.15,.28],cloud:.52,cirrus:.55,glow:1.18,sunInt:46,sunAng:.0085,fogColor:[.8,.52,.34],fogDensity:.003,sunLight:[1,.7,.42],sunIntensity:3.15,hemiSky:[.4,.54,.92],hemiGround:[.24,.18,.1],hemiIntensity:.62,exposure:.88,bloom:{strength:.36,radius:.52,threshold:1.08},dof:{maxblur:28},grade:{sat:1.09,contrast:1.055,vignette:.3,grain:.022,ca:7e-4,lift:[.006,.002,-.006],gain:[1.035,1,.945]},wind:1},hive:{name:"AMBER HIVE",skyTop:[.02,.01,.004],skyMid:[.05,.025,.01],skyHorizon:[.2,.1,.03],haze:[.25,.12,.04],skyGround:[.03,.015,.006],sunColor:[1,.62,.28],sunDir:[.15,.6,.78],cloudLit:[.4,.25,.12],cloudShadow:[.05,.025,.01],cloud:0,cirrus:0,glow:.4,sunInt:20,sunAng:.02,fogColor:[.08,.04,.018],fogDensity:1.7,exposure:.94,bloom:{strength:.46,radius:.58,threshold:1.12},dof:{maxblur:30},grade:{sat:1.1,contrast:1.065,vignette:.4,grain:.026,ca:.0012,lift:[.008,.002,-.007],gain:[1.05,1,.93]},wind:0}},te=(i,t,e,n,s,r=0,o=.01)=>({t:i,pos:t,target:e,fov:n,aperture:s,roll:r,bob:o}),Se=[{id:"hive",num:"01",scene:"hive",theme:"hive",duration:16,audio:"hive",title:"The Hive",short:"Hive",en:"Amber Awakening",displayEn:"Amber",desc:"Wake in the amber dark of the comb. Every hexagonal cell holds a small window of honey; above, the entrance is already glowing.",tags:["Hexagonal comb","Liquid amber","Workers 12–15 mm"],hud:"34.8 °C · CELL 5.2 MM ACROSS FLATS · 58% RH",keys:()=>[te(0,[-.05,-.034,.062],[-.034,-.026,0],46,.03,.03,.0018),te(.17,[-.042,-.022,.047],[-.022,-.014,0],43,.034,-.02,.0018),te(.34,[-.014,-.032,.047],[.007,-.026,0],42,.036,.03,.0016),te(.48,[.011,-.02,.058],[.004,-.011,0],44,.034,-.015,.0016),te(.61,[-.004,-.006,.064],[-.026,.002,0],46,.031,.02,.0015),te(.75,[.006,.013,.071],[0,.036,0],48,.026,0,.0018),te(.88,[0,.045,.08],[0,.06,-.02],52,.022,.02,.002),te(1,[0,.061,.03],[0,.062,-.12],58,.02,0,.002)],labels:[{t0:.13,t1:.37,anchor:"hiveHoney",side:"right",title:"Hexagonal cells",sub:"5.2 mm across flats · built from beeswax"},{t0:.46,t1:.64,anchor:"hiveWalker",side:"left",title:"Worker honeybee",sub:"Apis mellifera · 12–15 mm long"},{t0:.8,t1:.94,anchor:"hiveEntrance",side:"left",title:"The entrance",sub:"A tunnel of light toward the flowers"}]},{id:"meadow",num:"02",scene:"meadow",theme:"meadow",duration:20,audio:"meadow",title:"The Meadow",short:"Meadow",en:"Golden Flight",displayEn:"Flight",desc:"Grass grows into forest; lavender becomes violet towers. Fly against the low gold of the sun, through the whole wind.",tags:["Lavender","Poppies","Cosmos","Backlight"],hud:"ALT 0.9 M · SUN 12° · WIND 2.1 M/S · ~6,900 OMMATIDIA PER EYE",keys:()=>[te(0,Nn(-3.3,10.2,1.12),Nn(-1.7,3.8,1),58,.006,.012,.022),te(.16,Nn(-2.75,6.6,1.28),Nn(-1,1.8,.94),55,.007,-.05,.024),te(.34,Nn(-1.6,3.35,.72),Nn(.25,-.2,.9),54,.012,.04,.018),te(.5,Nn(.15,1.1,1.36),ce({fwd:.12,up:-.05}),52,.009,-.03,.014),te(.68,Nn(.95,-.55,1.8),ce({fwd:.34,up:-.06}),48,.007,.03,.011),te(.85,Nn(2.75,-1.55,2.26),Nn(-1.4,-6.2,2.02),45,.006,-.04,.01),te(1,ce({fwd:2.35,right:.64,up:.16}),ce({fwd:0,up:.06}),44,.008,0,.01)],labels:[{t0:.2,t1:.38,anchor:"lavenderNear",side:"right",title:"Lavender",sub:"Lavandula · violet-blue that bees adore"},{t0:.6,t1:.84,anchor:"heroHead",side:"right",title:"Sunflower",sub:"Helianthus annuus · a 45 cm head of gold"}]},{id:"sunflower",num:"03",scene:"meadow",theme:"meadow",duration:22,audio:"sunflower",title:"The Sunflower",short:"Sunflower",en:"The Landing",displayEn:"Landing",desc:"Land. One thousand nine hundred disc florets spiral at 137.5°, and every one of them is offering pollen.",tags:["137.5° golden angle","Disc florets","Pollen","Macro"],hud:"21 CM FROM THE DISC · HEAD ⌀ 45 CM · 1,900 FLORETS · 137.5°",keys:()=>[te(0,ce({fwd:2.38,right:.72,up:.18}),ce({fwd:0,up:.06}),44,.008,.02,.01),te(.13,ce({fwd:1.38,right:.56,up:.2}),ce({fwd:0,up:.045,right:.02}),40,.013,-.03,.009),te(.27,ce({fwd:.7,right:.33,up:.16}),ce({fwd:.02,up:.042,right:.016}),38,.022,.03,.006),te(.39,ce({fwd:.36,right:.145,up:.095}),ce({fwd:.03,up:.03,right:.028}),35,.03,.01,.0028),te(.5,ce({fwd:.262,right:.1,up:.068}),ce({fwd:.034,up:.027,right:.032}),33,.036,-.006,.0016),te(.62,ce({fwd:.238,right:.03,up:.042}),ce({fwd:.03,up:.036,right:.07}),31,.038,.008,.0012),te(.72,ce({fwd:.222,right:-.04,up:.038}),ce({fwd:.03,up:.04,right:.032}),30,.04,-.004,.001),te(.82,ce({fwd:.31,right:.078,up:.068}),ce({fwd:.032,up:.04,right:.02}),34,.034,.006,.0014),te(.91,ce({fwd:.82,right:.42,up:.28}),ce({fwd:.032,up:.04}),40,.02,.04,.009),te(1,ce({fwd:2.05,right:-.75,up:.66}),ce({fwd:.25,up:.32,right:.12}),46,.01,-.05,.012)],labels:[{t0:.1,t1:.27,anchor:"heroPetal",side:"right",title:"Ray florets",sub:"The billboard that calls pollinators in"},{t0:.44,t1:.6,anchor:"heroFloret",side:"right",title:"Disc florets",sub:"1,900 tiny flowers at the 137.5° golden angle"},{t0:.65,t1:.79,anchor:"heroDisc",side:"left",title:"Pollen",sub:"A forager's main source of protein"},{t0:.84,t1:.92,anchor:"beeFriend",side:"left",title:"A sister worker",sub:"Another Apis mellifera · about 13 mm"}]},{id:"honey",num:"04",scene:"hive",theme:"hive",duration:18,audio:"honey",title:"Honey Light",short:"Honey",en:"Homecoming",displayEn:"Return",desc:"Carry the evening home. Hexagon by hexagon, the light comes on — the coordinates a bee writes with her own body.",tags:["Homecoming","Waggle dance","Ripening honey","Amber"],hud:"35.1 °C · HONEY STORES 43% · WAGGLE DANCE 13 HZ",keys:()=>[te(0,[0,.064,.074],[.002,.045,0],52,.028,.02,.002),te(.15,[-.018,.03,.062],[-.022,.018,0],46,.03,-.02,.0018),te(.31,[-.034,.004,.06],[-.026,-.012,0],44,.034,.03,.0016),te(.47,[0,-.012,.058],[.01,-.021,0],42,.034,-.02,.0014),te(.63,[.02,-.004,.05],[.031,-.032,0],40,.036,.02,.0012),te(.79,[.005,-.021,.05],[.001,-.037,0],38,.04,-.01,.001),te(.92,[.005,-.018,.036],[.003,-.03,0],36,.044,0,8e-4),te(1,[.004,-.021,.026],[.002,-.031,0],34,.046,0,6e-4)],labels:[{t0:.26,t1:.44,anchor:"hiveHoney2",side:"right",title:"Capped honey",sub:"Sealed wax · ripened below 18% moisture"},{t0:.5,t1:.7,anchor:"hiveBee",side:"right",title:"Waggle dance",sub:"Angle and duration encode direction and distance"},{t0:.81,t1:.93,anchor:"honeyFinal",side:"left",title:"Ripening honey",sub:"Nectar turning into amber, cell by cell"}]}],$i=Se.reduce((i,t)=>i+t.duration,0),yo=Se.map((i,t)=>Se.slice(0,t).reduce((e,n)=>e+n.duration,0));function So(i){if(typeof i=="number")return R_(i,0,Se.length-1);const t=String(i??"").toLowerCase();let e=Se.findIndex(n=>n.id===t||n.num===t);return e<0&&/^[1-4]$/.test(t)&&(e=Number(t)-1),e<0?0:e}function R_(i,t,e){return Math.max(t,Math.min(e,i))}function i0(i){let t=0;for(let e=0;e<Se.length;e++){const n=Se[e].duration;if(i<t+n||e===Se.length-1)return{index:e,p:Math.max(0,Math.min(1,(i-t)/n))};t+=n}return{index:0,p:0}}const un={uTime:{value:0},uWind:{value:1},uSunDir:{value:new P(...ts)},uSunColor:{value:new rt(1,.84,.62)}};function P_(i,t,e,n){const s=`float wPh = wOrigin.x * 1.31 + wOrigin.z * 1.87 + wOrigin.y * 0.9;
    float wSway = sin(uTime * ${n.toFixed(2)} + wPh) + 0.42 * sin(uTime * ${(n*2.13).toFixed(2)} + wPh * 1.63 + 1.3);
    float wGust = 0.62 + 0.38 * sin(uTime * 0.31 + wOrigin.x * 0.21 + wOrigin.z * 0.17);
    float wAmp = ${t.toFixed(4)};
    float wSpan = ${e.toFixed(4)};`;return i==="inst"?`
    ${s}
    float wAmt = pow(clamp(transformed.y / wSpan, 0.0, 1.0), 1.65);
    transformed.z += wSway * wGust * wAmt * wAmp;
    transformed.x += cos(uTime * ${(n*.83).toFixed(2)} + wPh * 0.7) * wGust * wAmt * wAmp * 0.42;
  `:i==="petal"?`
    ${s}
    float wAmt = pow(clamp(transformed.z / wSpan, 0.0, 1.5), 1.8);
    transformed.y += (0.6 * wSway + 0.3) * wGust * wAmt * wAmp;
    transformed.x += cos(uTime * ${(n*.91).toFixed(2)} + wPh) * wGust * wAmt * wAmp * 0.55;
  `:i==="leaf"?`
    ${s}
    float wAmt = pow(clamp(max(transformed.z, 0.0) / wSpan, 0.0, 1.3), 1.7);
    transformed.y += (0.55 * wSway + 0.2 * sin(uTime * ${(n*2.7).toFixed(2)} + wPh * 1.9)) * wGust * wAmt * wAmp;
    transformed.x += cos(uTime * ${(n*.7).toFixed(2)} + wPh) * wGust * wAmt * wAmp * 0.5;
  `:i==="card"?`
    ${s}
    float wAmt = clamp(length(position.xy) / max(wSpan, 0.001), 0.0, 1.5);
    transformed.z += wSway * wGust * (0.25 + wAmt) * wAmp;
    transformed.x += sin(uTime * ${(n*1.4).toFixed(2)} + wPh) * wGust * wAmt * wAmp * 0.4;
  `:""}function Gn(i,{wind:t="none",windAmp:e=.04,windSpan:n=1,windFreq:s=1.2,translucency:r=0,transColor:o=new rt(.85,.95,.3),key:a=""}={}){const c=P_(t,e,n,s),l=`fol-${t}-${e}-${n}-${s}-${r>0?"t":"n"}-${a}`;return i.onBeforeCompile=u=>{u.uniforms.uTime=un.uTime,u.uniforms.uWind=un.uWind,u.uniforms.uSunDir=un.uSunDir,u.uniforms.uSunColor=un.uSunColor,u.uniforms.uTransStrength={value:r},u.uniforms.uTransColor={value:o},u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
        uniform float uTime;
        uniform float uWind;
        varying vec3 vWPosF;
      `).replace("#include <begin_vertex>",`#include <begin_vertex>
        #ifdef USE_INSTANCING
          vec3 wOrigin = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        #else
          vec3 wOrigin = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        #endif
        ${c}
        vec4 wPosF4 = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          wPosF4 = instanceMatrix * wPosF4;
        #endif
        vWPosF = (modelMatrix * wPosF4).xyz;
      `),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
        uniform float uTransStrength;
        uniform vec3 uTransColor;
        uniform vec3 uSunDir;
        uniform vec3 uSunColor;
        varying vec3 vWPosF;
      `),r>0&&(u.fragmentShader=u.fragmentShader.replace("#include <opaque_fragment>",`
        {
          vec3 camToFrag = normalize(vWPosF - cameraPosition);
          float back = pow(clamp(dot(camToFrag, normalize(uSunDir)), 0.0, 1.0), 2.0);
          vec3 nrm = normalize(normal);
          float thin = 0.35 + 0.65 * abs(dot(nrm, normalize(vViewPosition)));
          outgoingLight += diffuseColor.rgb * uTransColor * uSunColor * (back * thin * uTransStrength);
        }
        #include <opaque_fragment>
      `))},i.customProgramCacheKey=()=>l,i}function L_(i={}){return new Pe({color:15924223,roughness:.025,metalness:0,ior:1.333,clearcoat:1,clearcoatRoughness:.012,reflectivity:1,transparent:!0,opacity:.46,depthWrite:!1,envMapIntensity:2.6,specularIntensity:1.25,specularColor:16777215,...i})}function I_(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new se;let l=0;for(let u=0;u<i.length;++u){const h=i[u];let f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(e){let u=0;const h=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(const u in r){const h=ku(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let v=0;v<o[u].length;++v)d.push(o[u][v][f]);const g=ku(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function ku(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const o=new t(r),a=new He(o,e,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const h=c/e;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<e;g++){const v=u.getComponent(f,g);a.setComponent(f+h,g,v)}}else o.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}function D_(i){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function me(i){const t=D_(i),e=()=>t();return e.range=(n,s)=>n+(s-n)*t(),e.int=(n,s)=>Math.floor(n+(s-n+1)*t()),e.sign=()=>t()<.5?-1:1,e.pick=n=>n[Math.floor(t()*n.length)],e.chance=n=>t()<n,e}const ie=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),_n=(i,t,e)=>i+(t-i)*e,Qt=(i,t,e)=>{const n=ie((e-i)/(t-i));return n*n*(3-2*n)};function Ge(i,t=i){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function sn(i,{srgb:t=!0,repeat:e=null,anisotropy:n=8,wrap:s=!0,clampT:r=!1,minFilter:o=null}={}){const a=new Vh(i);return t?a.colorSpace=nn:a.colorSpace=ti,a.anisotropy=n,s?(a.wrapS=Ls,a.wrapT=r?zn:Ls):(a.wrapS=zn,a.wrapT=zn),e&&a.repeat.set(e[0],e[1]),a.minFilter=o||xi,a.magFilter=Rn,a.generateMipmaps=!0,a.needsUpdate=!0,a}function U_(i,t,e,n=2){const s=Ge(t,e),r=s.getContext("2d"),o=r.createImageData(t,e),a=o.data,c=(l,u)=>i[(u+e)%e*t+(l+t)%t];for(let l=0;l<e;l++)for(let u=0;u<t;u++){const h=(c(u+1,l)-c(u-1,l))*n,f=(c(u,l+1)-c(u,l-1))*n;let d=-h,g=f,v=1;const m=Math.hypot(d,g,v);d/=m,g/=m,v/=m;const p=(l*t+u)*4;a[p]=(d*.5+.5)*255,a[p+1]=(g*.5+.5)*255,a[p+2]=(v*.5+.5)*255,a[p+3]=255}return r.putImageData(o,0,0),s}function Zt(i,t,e){return[_n(i[0],t[0],e),_n(i[1],t[1],e),_n(i[2],t[2],e)]}function Ti(i,t,e,{radial:n=8,segments:s=24,rFn:r=null,closed:o=!1}={}){const a=new qi(i.map(v=>v.isVector3?v:new P(...v)),o,"catmullrom",.5),c=a.computeFrenetFrames(s,o),l=[],u=[],h=[],f=[];for(let v=0;v<=s;v++){const m=v/s,p=a.getPointAt(o?m%1:m),M=c.normals[v],x=c.binormals[v],_=r?r(m):_n(t,e,m);for(let b=0;b<=n;b++){const w=b/n*Math.PI*2,E=Math.cos(w),A=Math.sin(w),S=M.x*E+x.x*A,y=M.y*E+x.y*A,R=M.z*E+x.z*A;l.push(p.x+S*_,p.y+y*_,p.z+R*_),u.push(_>1e-9?S:0,_>1e-9?y:1,_>1e-9?R:0),h.push(b/n,m)}}const d=n+1;for(let v=0;v<s;v++)for(let m=0;m<n;m++){const p=v*d+m,M=(v+1)*d+m,x=(v+1)*d+m+1,_=v*d+m+1;f.push(p,M,_,M,x,_)}const g=new se;return g.setAttribute("position",new Ct(l,3)),g.setAttribute("normal",new Ct(u,3)),g.setAttribute("uv",new Ct(h,2)),g.setIndex(f),g}function hn(i,t,e,{uvFn:n=null,colorFn:s=null}={}){const r=[],o=[],a=[],c=[];for(let _=0;_<=t;_++)for(let b=0;b<=i;b++){const w=b/i,E=_/t,A=e(w,E);r.push(A[0],A[1],A[2]);const S=n?n(w,E):[w,E];if(o.push(S[0],S[1]),s){const y=s(w,E);a.push(y[0],y[1],y[2])}}const l=i+1;for(let _=0;_<t;_++)for(let b=0;b<i;b++){const w=_*l+b,E=w+1,A=w+l,S=A+1;c.push(w,A,E,E,A,S)}const u=new se;u.setAttribute("position",new Ct(r,3)),u.setAttribute("uv",new Ct(o,2)),a.length&&u.setAttribute("color",new Ct(a,3)),u.setIndex(c);const h=u.attributes.position,f=u.index.array,d=[],g=new P,v=new P,m=new P,p=new P,M=new P;for(let _=0;_<f.length;_+=3)g.fromBufferAttribute(h,f[_]),v.fromBufferAttribute(h,f[_+1]),m.fromBufferAttribute(h,f[_+2]),p.subVectors(v,g).cross(M.subVectors(m,g)).lengthSq()>1e-18&&d.push(f[_],f[_+1],f[_+2]);u.setIndex(d),u.computeVertexNormals();const x=u.attributes.normal;for(let _=0;_<x.count;_++){const b=x.getX(_),w=x.getY(_),E=x.getZ(_);(!Number.isFinite(b+w+E)||b*b+w*w+E*E<1e-12)&&x.setXYZ(_,0,1,0)}return u}new Jt;new P;new P;function xn(i,t){const e=i.attributes.position,n=e.count,s=new Float32Array(n*3),r=i.attributes.uv;for(let o=0;o<n;o++){let a;typeof t=="function"?a=t(e.getX(o),e.getY(o),e.getZ(o),o,r):a=t,s[o*3]=a[0],s[o*3+1]=a[1],s[o*3+2]=a[2]}return i.setAttribute("color",new He(s,3)),i}function N_(i){const t=i.index?i:i.toNonIndexed();for(const e of Object.keys(t.attributes))["position","normal","uv","color"].includes(e)||t.deleteAttribute(e);if(!t.index){const e=t.attributes.position.count,n=[];for(let s=0;s<e;s++)n.push(s);t.setIndex(n)}return t}function je(i){const t=[];for(const n of i){if(!n)continue;let s=n.clone();if(s.attributes.normal||s.computeVertexNormals(),!s.attributes.uv){const r=s.attributes.position.count;s.setAttribute("uv",new He(new Float32Array(r*2),2))}s.attributes.color||xn(s,[1,1,1]),s=N_(s),t.push(s)}const e=I_(t,!1);if(!e)throw new Error("mergeGeometries failed");return e}function Vn(i,t,e,n=0){const s=Math.floor(i),r=Math.floor(t),o=i-s,a=t-r,c=o*o*(3-2*o),l=a*a*(3-2*a),u=m=>(m%e+e)%e,h=(m,p)=>{let M=Math.imul(u(m)+1,374761393)^Math.imul(u(p)+1,668265263)^Math.imul(n+1,1442695041);return M=Math.imul(M^M>>>13,1274126177),((M^M>>>16)>>>0)/4294967296},f=h(s,r),d=h(s+1,r),g=h(s,r+1),v=h(s+1,r+1);return _n(_n(f,d,c),_n(g,v,c),l)}function yi(i,t,e,n=4,s=0){let r=0,o=.5,a=0,c=e;for(let l=0;l<n;l++)r+=o*Vn(i*c,t*c,c,s+l*37),a+=o,o*=.5,c*=2;return r/a}const Xe=(i,t,e)=>[_n(i[0],t[0],e),_n(i[1],t[1],e),_n(i[2],t[2],e)],Os=i=>Math.min(1,Math.max(0,i));function Tr(i,t=2){const e=i.width,n=i.height,s=i.getContext("2d").getImageData(0,0,e,n).data,r=new Float32Array(e*n);for(let o=0;o<e*n;o++)r[o]=s[o*4]/255;return U_(r,e,n,t)}function F_(){const t=Ge(1024),e=Ge(1024),n=t.getContext("2d"),s=e.getContext("2d"),r=n.createImageData(1024,1024),o=s.createImageData(1024,1024),a=me(311),c=[92,72,45],l=[72,90,38],u=[98,114,50],h=[142,120,66];for(let f=0;f<1024;f++)for(let d=0;d<1024;d++){const g=d/1024,v=f/1024,m=yi(g,v,3,4,11),p=yi(g,v,9,3,23),M=Vn(g*180,v*180,180,5);let x=Xe(c,l,Qt(.35,.68,m*.7+p*.3));x=Xe(x,u,Qt(.5,.8,p)*.55),x=Xe(x,h,Qt(.55,.85,yi(g,v,5,3,71))*.35);const _=.74+M*.38+(p-.5)*.25,b=(f*1024+d)*4;r.data[b]=ie(x[0]*_,0,255),r.data[b+1]=ie(x[1]*_,0,255),r.data[b+2]=ie(x[2]*_,0,255),r.data[b+3]=255;const w=Os(.35+M*.25+p*.3)*255;o.data[b]=o.data[b+1]=o.data[b+2]=w,o.data[b+3]=255}n.putImageData(r,0,0),s.putImageData(o,0,0);for(let f=0;f<5200;f++){const d=a()*1024,g=a()*1024,v=3+a()*11,m=a()*Math.PI,p=["#34401c","#4f5a24","#6d6836","#8a7a48","#3f2f1c","#5e4d2e"][a.int(0,5)];n.strokeStyle=p,n.globalAlpha=.25+a()*.4,n.lineWidth=.7+a()*.9,n.beginPath(),n.moveTo(d,g),n.lineTo(d+Math.cos(m)*v,g+Math.sin(m)*v),n.stroke(),s.strokeStyle="rgba(255,255,255,0.25)",s.lineWidth=n.lineWidth,s.beginPath(),s.moveTo(d,g),s.lineTo(d+Math.cos(m)*v,g+Math.sin(m)*v),s.stroke()}n.globalAlpha=1;for(let f=0;f<90;f++){const d=a()*1024,g=a()*1024,v=1.5+a()*4.5;n.fillStyle="rgba(120,108,92,0.35)",n.beginPath(),n.ellipse(d,g,v,v*.7,a()*3,0,6.3),n.fill()}return{map:sn(t,{repeat:[36,36],anisotropy:16}),normalMap:sn(Tr(e,2.2),{srgb:!1,repeat:[36,36],anisotropy:8})}}function O_(){const e=Ge(512,1024),n=Ge(512,1024),s=e.getContext("2d"),r=n.getContext("2d"),o=s.createImageData(512,1024),a=r.createImageData(512,1024);for(let l=0;l<1024;l++)for(let u=0;u<512;u++){const h=u/512,f=l/1024,d=yi(h*1,f*.22,8,4,5),g=Vn(h*64,f*28,64,12),v=Math.pow(Os(d*1.25-.18),1.4),m=Qt(.38,.28,d);let p=Xe([42,33,25],[122,100,76],v);p=Xe(p,[30,24,19],m*.85),p=Xe(p,[112,112,86],Qt(.62,.8,yi(h,f,3,3,44))*.22);const M=.8+g*.35,x=(l*512+u)*4;o.data[x]=ie(p[0]*M,0,255),o.data[x+1]=ie(p[1]*M,0,255),o.data[x+2]=ie(p[2]*M,0,255),o.data[x+3]=255;const _=Os(v*.85+g*.12-m*.4)*255;a.data[x]=a.data[x+1]=a.data[x+2]=_,a.data[x+3]=255}s.putImageData(o,0,0),r.putImageData(a,0,0);const c=me(51);for(let l=0;l<420;l++){let u=c()*512,h=c()*1024;const f=30+c()*150,d=c()>.45;s.strokeStyle=d?"rgba(26,20,15,0.28)":"rgba(160,140,110,0.16)",s.lineWidth=.6+c()*1.8,s.beginPath(),s.moveTo(u,h),s.lineTo(u+c.range(-4,4),h+f),s.stroke(),r.strokeStyle=d?"rgba(0,0,0,0.3)":"rgba(255,255,255,0.22)",r.lineWidth=s.lineWidth,r.beginPath(),r.moveTo(u,h),r.lineTo(u,h+f),r.stroke()}return{map:sn(e,{repeat:[2,2.2],anisotropy:8}),normalMap:sn(Tr(n,2.6),{srgb:!1,repeat:[2,2.2]})}}function z_(i=3){const n=Ge(512,768),s=Ge(512,768),r=n.getContext("2d"),o=s.getContext("2d"),a=r.createImageData(512,768),c=o.createImageData(512,768);for(let u=0;u<768;u++)for(let h=0;h<512;h++){const f=h/512,d=1-u/768,g=yi(f,d,4,4,i),v=Vn(f*128,d*180,128,i+4),m=Vn(f*64+3,d*96,64,9),p=Qt(.44,.5,Math.abs(f-.5))*(1-d*.4)*(Vn(f*20,d*40,20,8)*.7+.3);let M=Xe([186,204,128],[222,226,150],g);M=Xe(M,[160,182,100],Math.max(0,g-.56)*1.6),M=Xe(M,[225,196,112],p*.55);const x=m>.78?.9:1,_=(.88+v*.2)*x,b=(u*512+h)*4;a.data[b]=ie(M[0]*_,0,255),a.data[b+1]=ie(M[1]*_,0,255),a.data[b+2]=ie(M[2]*_,0,255),a.data[b+3]=255;const w=Os(.5+v*.16+(m-.5)*.3)*255;c.data[b]=c.data[b+1]=c.data[b+2]=w,c.data[b+3]=255}r.putImageData(a,0,0),o.putImageData(c,0,0),o.lineCap=r.lineCap="round";const l=(u,h,f)=>{u.strokeStyle=h,u.lineWidth=f,u.beginPath(),u.moveTo(512*.5,768),u.quadraticCurveTo(512*.5+4,768*.5,512*.5,8),u.stroke()};l(r,"rgba(214,226,160,0.85)",5),l(o,"rgba(255,255,255,0.95)",7);for(let u=0;u<7;u++){const h=768*(.86-u*.115);for(const f of[-1,1]){r.strokeStyle="rgba(206,220,148,0.72)",o.strokeStyle="rgba(235,235,235,0.8)",r.lineWidth=2.6-u*.15,o.lineWidth=4;const d=512*(.5+f*.5),g=h-768*(.06+u*.012);r.beginPath(),r.moveTo(512*.5,h),r.quadraticCurveTo(512*(.5+f*.28),h-20,d,g),r.stroke(),o.beginPath(),o.moveTo(512*.5,h),o.quadraticCurveTo(512*(.5+f*.28),h-20,d,g),o.stroke();for(let v=1;v<=5;v++){const m=v/6,p=512*.5+f*m*.5*512,M=h-m*768*.045,x=p+f*(12+u*3%7),_=M-768*.035;r.strokeStyle="rgba(205,218,150,0.36)",o.strokeStyle="rgba(210,210,210,0.4)",r.lineWidth=1,o.lineWidth=1.6,r.beginPath(),r.moveTo(p,M),r.quadraticCurveTo(p+f*5,M-8,x,_),r.stroke(),o.beginPath(),o.moveTo(p,M),o.quadraticCurveTo(p+f*5,M-8,x,_),o.stroke()}}}return{map:sn(n,{repeat:[1,1],wrap:!1,anisotropy:16}),normalMap:sn(Tr(s,2.2),{srgb:!1,wrap:!1,anisotropy:8})}}function B_(){const e=Ge(256,512),n=Ge(256,512),s=e.getContext("2d"),r=n.getContext("2d"),o=s.createImageData(256,512),a=r.createImageData(256,512);for(let c=0;c<512;c++)for(let l=0;l<256;l++){const u=l/256,h=1-c/512,f=yi(u*1.6,h*.42,14,3,27),d=Vn(u*120,h*64,120,4),g=Math.pow(Math.abs(Math.sin((u*18+.32*Math.sin(h*6))*Math.PI)),10);let v=Xe([246,228,170],[255,243,196],Qt(.2,.8,h));const m=Qt(.52,.8,f)*(1-h*.4);v=Xe(v,[236,172,82],m*.62),v=Xe(v,[220,150,56],g*.34),v=Xe(v,[232,190,96],Qt(.64,.48,u)*.16);const p=.9+d*.2,M=(c*256+l)*4;o.data[M]=ie(v[0]*p,0,255),o.data[M+1]=ie(v[1]*p,0,255),o.data[M+2]=ie(v[2]*p,0,255),o.data[M+3]=255;const x=Os(.45+g*.42+f*.22+d*.12)*255;a.data[M]=a.data[M+1]=a.data[M+2]=x,a.data[M+3]=255}return s.putImageData(o,0,0),r.putImageData(a,0,0),{map:sn(e,{wrap:!1,anisotropy:16}),normalMap:sn(Tr(n,2.4),{srgb:!1,wrap:!1})}}function k_(){const t=Ge(512),e=Ge(512),n=t.getContext("2d"),s=e.getContext("2d"),r=n.createImageData(512,512),o=s.createImageData(512,512);for(let c=0;c<512;c++)for(let l=0;l<512;l++){const u=l/512,h=c/512,f=yi(u,h,3,4,61),d=Vn(u*140,h*140,140,17),g=Vn(u*46,h*46,46,3);let v=Xe([202,160,92],[244,214,146],Qt(.28,.72,f));v=Xe(v,[154,106,48],Qt(.62,.86,g)*.42),v=Xe(v,[255,236,178],Qt(.7,.9,Vn(u*28,h*28,28,7))*.2);const m=.86+d*.28,p=(c*512+l)*4;r.data[p]=ie(v[0]*m,0,255),r.data[p+1]=ie(v[1]*m,0,255),r.data[p+2]=ie(v[2]*m,0,255),r.data[p+3]=255;const M=Os(.35+f*.35+d*.2+(g-.5)*.35)*255;o.data[p]=o.data[p+1]=o.data[p+2]=M,o.data[p+3]=255}n.putImageData(r,0,0),s.putImageData(o,0,0);const a=me(71);for(let c=0;c<130;c++){const l=a()*512,u=a()*512,h=.6+a()*2;n.fillStyle="rgba(120,84,40,0.22)",n.beginPath(),n.arc(l,u,h,0,6.3),n.fill(),s.fillStyle="rgba(20,20,20,0.35)",s.beginPath(),s.arc(l,u,h,0,6.3),s.fill()}return{map:sn(t,{repeat:[3,3],anisotropy:8}),normalMap:sn(Tr(e,2),{srgb:!1,repeat:[3,3]})}}function Aa(i=5,t="green"){const n=Ge(512),s=n.getContext("2d");s.clearRect(0,0,512,512);const r=me(i),o={green:[[52,83,30],[84,116,38],[124,148,56],[162,166,70],[48,70,26]],olive:[[72,82,32],[108,116,42],[148,144,60],[178,156,82],[58,68,28]],dark:[[32,52,26],[48,74,32],[72,96,40],[96,112,50],[28,42,22]]},a=o[t]||o.green,c=(h,f,d,g,v,m=.95,p=1)=>{s.save(),s.translate(h,f),s.rotate(d);const M=g*.34,x=s.createLinearGradient(0,-M,0,M);x.addColorStop(0,`rgba(${v[0]*p|0},${v[1]*p|0},${v[2]*p|0},${m})`),x.addColorStop(.55,`rgba(${Math.min(255,v[0]*1.12*p)|0},${Math.min(255,v[1]*1.1*p)|0},${Math.min(255,v[2]*1.05*p)|0},${m})`),x.addColorStop(1,`rgba(${v[0]*.8*p|0},${v[1]*.8*p|0},${v[2]*.8*p|0},${m})`),s.fillStyle=x,s.beginPath(),s.moveTo(0,0),s.bezierCurveTo(g*.25,-M,g*.78,-M*.72,g,0),s.bezierCurveTo(g*.78,M*.72,g*.25,M,0,0),s.fill(),s.strokeStyle=`rgba(${Math.min(255,v[0]*1.6)|0},${Math.min(255,v[1]*1.5)|0},${Math.min(255,v[2]*1.3)|0},0.5)`,s.lineWidth=Math.max(1,g*.035),s.beginPath(),s.moveTo(g*.04,0),s.lineTo(g*.94,0),s.stroke(),s.restore()},l=[];for(let h=0;h<12;h++){const f=r()*Math.PI*2,d=h===0?0:.11+r()*.21;l.push([512*(.5+Math.cos(f)*d*1.08),512*(.5+Math.sin(f)*d*.98)])}for(let h=0;h<460;h++){const f=l[Math.floor(r()*l.length)],d=f[0]+(r()-.5)*512*.29,g=f[1]+(r()-.5)*512*.27;if(Math.hypot(d-512/2,g-512/2)/(512*.5)>.95)continue;const m=a[r.int(0,a.length-1)],p=.72+r()*.5;c(d,g,r()*Math.PI*2,30+r()*34,m,.9+r()*.1,p)}return sn(n,{wrap:!1,anisotropy:4})}function H_(){const e=Ge(256,512),n=e.getContext("2d");n.clearRect(0,0,256,512);const s=n.createLinearGradient(0,0,256,512);s.addColorStop(0,"rgba(236,244,252,0.42)"),s.addColorStop(.5,"rgba(222,236,250,0.30)"),s.addColorStop(1,"rgba(214,228,246,0.20)"),n.fillStyle=s,n.fillRect(0,0,256,512);const r=me(9);for(let l=0;l<900;l++){const u=r()*256,h=r()*512,f=3+r()*8,d=r()*6.3;n.strokeStyle=`rgba(255,255,255,${.03+r()*.07})`,n.lineWidth=.7,n.beginPath(),n.moveTo(u,h),n.lineTo(u+Math.cos(d)*f,h+Math.sin(d)*f),n.stroke()}n.lineCap="round",n.lineJoin="round";const o=(l,u,h=.85)=>{n.strokeStyle=`rgba(92,62,30,${h})`,n.lineWidth=u,n.beginPath(),n.moveTo(l[0][0]*256,(1-l[0][1])*512);for(let f=1;f<l.length;f++)n.lineTo(l[f][0]*256,(1-l[f][1])*512);n.stroke()},a=(l,u,h)=>{n.strokeStyle=`rgba(92,62,30,${h})`,n.lineWidth=u,n.beginPath(),n.moveTo(l[0][0]*256,(1-l[0][1])*512),n.quadraticCurveTo(l[1][0]*256,(1-l[1][1])*512,l[2][0]*256,(1-l[2][1])*512),n.stroke()};return o([[.06,.5],[.35,.64],[.62,.82],[.92,.9]],5),o([[.06,.5],[.3,.55],[.58,.58],[.9,.62]],3.6),o([[.12,.54],[.36,.76],[.68,.94]],2.6,.7),a([[.36,.64],[.5,.5],[.62,.38]],2.4,.7),a([[.58,.72],[.7,.6],[.78,.46]],2.2,.66),a([[.62,.82],[.78,.78],[.92,.8]],2,.62),a([[.3,.55],[.3,.38],[.38,.25]],2.2,.62),a([[.58,.58],[.62,.42],[.72,.3]],1.8,.55),n.fillStyle="rgba(78,48,22,0.72)",n.beginPath(),n.ellipse(256*.76,512*.32,12,5,.5,0,6.3),n.fill(),sn(e,{wrap:!1,anisotropy:4})}function Ca(i="monarch"){const e=Ge(512),n=e.getContext("2d");me(i.length*97+3),n.clearRect(0,0,512,512);const s=38,r=512*.5;if(i==="monarch"){const o=n.createRadialGradient(s,r,10,281.6,r,317.44);o.addColorStop(0,"#e26d0a"),o.addColorStop(.55,"#ff8f1c"),o.addColorStop(1,"#f6a327"),n.fillStyle=o,n.fillRect(0,0,512,512),n.strokeStyle="#1b120c",n.lineCap="round";for(let a=0;a<13;a++){const c=-1.15+a/12*2.3;n.lineWidth=12-Math.abs(Math.sin(c))*3,n.beginPath(),n.moveTo(s,r),n.quadraticCurveTo(s+180,r+Math.sin(c)*130,s+400,r+Math.sin(c)*250),n.stroke()}n.strokeStyle="#150e0a",n.lineWidth=36,n.beginPath(),n.arc(s,r,512*.49,.58,1.31),n.stroke(),n.fillStyle="#fff6e2",n.font="bold 13px sans-serif";for(let a=0;a<16;a++){const c=.62+a/15*1.28,l=s+Math.cos(c)*512*.483,u=r+Math.sin(c)*512*.483;n.beginPath(),n.arc(l,u,3.6,0,6.3),n.fill()}}else if(i==="cabbage"){const o=n.createLinearGradient(s,r,512,r);o.addColorStop(0,"#f2efd8"),o.addColorStop(.6,"#fffbea"),o.addColorStop(1,"#ece6c8"),n.fillStyle=o,n.fillRect(0,0,512,512);const a=n.createLinearGradient(512*.72,0,512,0);a.addColorStop(0,"rgba(44,42,36,0)"),a.addColorStop(1,"rgba(38,36,32,0.92)"),n.fillStyle=a,n.fillRect(512*.7,0,512*.3,512),n.fillStyle="#292722",n.beginPath(),n.arc(512*.62,512*.24,15,0,6.3),n.fill(),n.beginPath(),n.arc(512*.7,512*.72,11,0,6.3),n.fill(),n.strokeStyle="rgba(150,148,120,0.45)",n.lineWidth=3;for(let l=0;l<8;l++){const u=-.9+l*.25;n.beginPath(),n.moveTo(s,r),n.quadraticCurveTo(s+160,r+Math.sin(u)*110,s+340,r+Math.sin(u)*220),n.stroke()}const c=n.createRadialGradient(s,r,5,s,r,150);c.addColorStop(0,"rgba(240,202,70,0.55)"),c.addColorStop(1,"rgba(240,202,70,0)"),n.fillStyle=c,n.fillRect(0,0,512,512)}else{const o=n.createLinearGradient(s,r,512,512);o.addColorStop(0,"#2a66f0"),o.addColorStop(.45,"#3d8bff"),o.addColorStop(1,"#1b3eb8"),n.fillStyle=o,n.fillRect(0,0,512,512),n.strokeStyle="#0a102b",n.lineWidth=46,n.beginPath(),n.arc(s,r,512*.48,.58,1.31),n.stroke(),n.strokeStyle="rgba(10,16,43,0.85)",n.lineWidth=8;for(let a=0;a<9;a++){const c=-.95+a*.23;n.beginPath(),n.moveTo(s,r),n.quadraticCurveTo(s+170,r+Math.sin(c)*120,s+370,r+Math.sin(c)*235),n.stroke()}n.fillStyle="#fff";for(let a=0;a<10;a++){const c=.64+a/9*1.22;n.beginPath(),n.arc(s+Math.cos(c)*512*.478,r+Math.sin(c)*512*.478,3.2,0,6.3),n.fill()}}return sn(e,{wrap:!1,anisotropy:8})}function G_(){const i=F_(),t=O_(),e=z_(),n=B_(),s=k_();return{ground:i,bark:t,leaf:e,petal:n,wax:s,clusterGreen:Aa(5,"green"),clusterOlive:Aa(9,"olive"),clusterDark:Aa(14,"dark"),beeWing:H_(),butterflyMonarch:Ca("monarch"),butterflyCabbage:Ca("cabbage"),butterflyBlue:Ca("blue")}}const s0=me,V_=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    gl_Position.z = gl_Position.w * 0.99998;
  }
`,W_=`
  precision highp float;
  varying vec3 vDir;
  uniform vec3 uTop, uMid, uHorizon, uHaze, uGround, uSunColor, uCloudLit, uCloudShadow, uSunDir;
  uniform float uTime, uSunInt, uSunAng, uCloud, uCirrus, uGlow;

  float hash21(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
  float vnoise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i), b = hash21(i + vec2(1.0, 0.0)), c = hash21(i + vec2(0.0, 1.0)), d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }
  float fbm(vec2 p) {
    float s = 0.0, a = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 5; i++) { s += a * vnoise(p); p = rot * p * 2.03 + vec2(13.7, 7.1); a *= 0.5; }
    return s;
  }
  void main() {
    vec3 dir = normalize(vDir);
    float y = dir.y;
    vec3 sd3 = normalize(uSunDir);
    float sdot = clamp(dot(dir, sd3), 0.0, 1.0);

    // vertical sky gradient
    vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.17, y));
    col = mix(col, uTop, smoothstep(0.07, 0.70, y));
    // warm glow around the sun
    col += uSunColor * uGlow * (pow(sdot, 5.0) * 0.22 + pow(sdot, 28.0) * 0.62 + pow(sdot, 140.0) * 1.45);
    // horizon haze band
    col = mix(col, uHaze, exp(-max(y, 0.0) * 24.0) * 0.46);
    // below horizon: hazy ground tone
    col = mix(col, uGround, smoothstep(0.02, -0.12, y));

    // high cirrus streaks (stretched)
    if (y > 0.015) {
      vec2 cu = dir.xz / (y + 0.42);
      vec2 p = vec2(cu.x * 0.55, cu.y * 1.9) + vec2(uTime * 0.0032, uTime * 0.0014);
      float n = fbm(p + vec2(1.8, 4.0));
      float w = fbm(p * 2.3 + n * 1.4 + vec2(-3.2, 1.1));
      float streak = smoothstep(0.55, 0.86, n * 0.72 + w * 0.42);
      float fade = smoothstep(0.02, 0.17, y) * (0.45 + 0.55 * smoothstep(0.9, 0.2, y));
      vec3 cc = mix(mix(uCloudShadow, vec3(1.05, 0.55, 0.44), 0.55), mix(uCloudLit, vec3(1.3, 0.76, 0.6), 0.5), smoothstep(0.35, 0.8, w + pow(sdot, 2.0) * 0.55));
      col = mix(col, cc, streak * fade * uCirrus * 0.62);
    }
    // golden-hour cumulus layer
    if (y > 0.01) {
      vec2 cu = dir.xz / (y + 0.20);
      vec2 p = cu * 1.15 + vec2(uTime * 0.0070, uTime * 0.0022) + vec2(3.4, -1.2);
      float warp = fbm(p * 0.7 + 4.0);
      float n = fbm(p + vec2(warp, warp * 0.6));
      float n2 = fbm(p * 2.35 + n * 0.9 + vec2(-2.6, 5.2));
      float d = n * 0.72 + n2 * 0.38;
      float cover = smoothstep(0.66 - uCloud * 0.20, 0.78 - uCloud * 0.12, d);
      float edge = smoothstep(0.52 - uCloud * 0.16, 0.68, d) * (1.0 - cover * 0.55);
      // sun-facing shading: dense cores darker, edges & sun side bright
      float lit = smoothstep(0.42, 0.86, n2 * (0.72 + 0.55 * pow(sdot, 2.5)) + pow(sdot, 3.0) * 0.32);
      float topLight = smoothstep(0.1, 0.55, y) * 0.14;
      vec3 cloud = mix(uCloudShadow, uCloudLit, clamp(lit + topLight, 0.0, 1.0));
      cloud += uSunColor * edge * (0.22 + pow(sdot, 5.0) * 1.5);
      cloud += uSunColor * cover * pow(sdot, 9.0) * 0.65;
      float f = smoothstep(0.03, 0.15, y) * smoothstep(1.0, 0.86, y * 0.86);
      col = mix(col, cloud, cover * f * 0.90);
    }
    // sun disc (HDR, feeds bloom)
    float ang = acos(clamp(dot(dir, sd3), -1.0, 1.0));
    float disc = smoothstep(uSunAng + 0.0022, uSunAng - 0.0004, ang);
    float limb = 1.0 - 0.35 * smoothstep(uSunAng * 0.25, uSunAng, ang);
    col += uSunColor * disc * uSunInt * limb * vec3(1.0, 0.92, 0.72);

    gl_FragColor = vec4(max(col, 0.0), 1.0);
  }
`;function X_(i){return new Ie({uniforms:{uTop:{value:new P(...i.skyTop)},uMid:{value:new P(...i.skyMid)},uHorizon:{value:new P(...i.skyHorizon)},uHaze:{value:new P(...i.haze)},uGround:{value:new P(...i.skyGround)},uSunColor:{value:new P(...i.sunColor)},uCloudLit:{value:new P(...i.cloudLit)},uCloudShadow:{value:new P(...i.cloudShadow)},uSunDir:{value:new P(...i.sunDir)},uTime:{value:0},uSunInt:{value:i.sunInt??40},uSunAng:{value:i.sunAng??.0085},uCloud:{value:i.cloud??.55},uCirrus:{value:i.cirrus??.7},uGlow:{value:i.glow??1}},vertexShader:V_,fragmentShader:W_,side:qe,depthWrite:!1,depthTest:!0,fog:!1})}function r0(i,t=600){const e=new Gt(new Je(t,48,24),X_(i));return e.frustumCulled=!1,e.renderOrder=-100,e.name="sky",e}function q_(i,t){const e=new br,n=r0(t,60);e.add(n);const s=new Gt(new No(50,40),new oi({color:new rt(.075,.065,.03)}));s.rotation.x=-Math.PI/2,s.position.y=-.6,e.add(s);const r=me(91),o=[new rt(.09,.16,.035),new rt(.22,.24,.05),new rt(.42,.28,.04),new rt(.27,.12,.35)];for(let l=0;l<26;l++){const u=l/26*Math.PI*2+r.range(-.12,.12),h=10+r.range(0,7),f=.5+r.range(0,8),d=r.range(1.2,3.4),g=new Gt(new zo(d,1),new oi({color:o[l%o.length].clone().multiplyScalar(r.range(.6,1.4))}));g.position.set(Math.cos(u)*h,f,Math.sin(u)*h),g.scale.y=r.range(.5,1.2),e.add(g)}const a=new xo(i),c=a.fromScene(e,.03,.1,100);return a.dispose(),n.geometry.dispose(),n.material.dispose(),s.geometry.dispose(),s.material.dispose(),c.texture.name="meadow-env",c.texture}function Y_(i){const t=new br;t.background=new rt(.018,.008,.003);const e=(r,o,a,c,l)=>{const u=new Gt(new ci(r,o),new oi({color:new rt(...a),side:pe}));u.position.set(...c),l&&u.rotation.set(...l),t.add(u)};e(7,4.2,[6.4,4.2,2.1],[1.2,3.6,6.5],[-.25,-.2,0]),e(3.2,4.2,[1.9,2.7,4.4],[-5.2,3,3.2],[0,1.15,0]),e(2,5,[2.6,1.4,.45],[-6.5,1.5,-1],[0,1.4,0]),e(3,3,[1.5,.65,.16],[5.2,-2.4,1],[.2,-.9,0]),e(18,12,[.12,.055,.018],[0,0,-8],[0,0,0]),e(18,12,[.05,.022,.008],[0,0,8],[0,Math.PI,0]);const n=new xo(i),s=n.fromScene(t,.035,.1,80);return n.dispose(),s.texture.name="hive-env",s.texture}function Ra({radius:i,baseY:t,peak:e,rough:n,seed:s,bottom:r,top:o,sunTint:a,sunSide:c=1}){const h=[],f=[],d=[],v=s0(s)()*10,m=new P(...ts),p=Math.atan2(m.x,-m.z),M=(y,R)=>{let D=0,U=.5,B=1,V=0;for(let z=0;z<4;z++){const K=Math.abs(Math.sin(y*R*B+v*(z+1)*1.3+z*2.1+.45*Math.sin(y*R*B*.43+1.7+z)));D+=U*Math.pow(K,1.15),V+=U,U*=.5,B*=2.07}return D/V},x=new rt(...r),_=new rt(...o),b=new rt(...a),w=[];for(let y=0;y<=220;y++){const R=y/220*Math.PI*2,D=Math.pow(M(R+.4,3),n)*(.72+.28*M(R,1));w.push(t+e*(.25+.75*D))}for(let y=0;y<=220;y++){const R=y/220*Math.PI*2,D=Math.cos(R),U=Math.sin(R),B=Math.atan2(D,-U),V=Math.atan2(Math.sin(B-p),Math.cos(B-p)),z=Math.exp(-(V*V)/.85)*c;for(let K=0;K<6;K++){const X=K/5,st=K_(t,w[y],Math.pow(X,.85)),ft=i*(1-.05*X*(.5+.5*M(R*2,2)));h.push(D*ft,st,U*ft);const ut=x.clone().lerp(_,Math.pow(X,.72));ut.lerp(b,z*(.22+.42*X)),f.push(ut.r,ut.g,ut.b)}}for(let y=0;y<220;y++)for(let R=0;R<5;R++){const D=y*6+R,U=(y+1)*6+R;d.push(D,U,D+1,U,U+1,D+1)}const E=new se;E.setAttribute("position",new Ct(h,3)),E.setAttribute("color",new Ct(f,3)),E.setIndex(d);const A=new oi({vertexColors:!0,fog:!1,side:pe,depthWrite:!0}),S=new Gt(E,A);return S.name="ridge",S.renderOrder=-20,S.frustumCulled=!1,S}function $_(){const i=new Te;return i.name="mountains",i.add(Ra({radius:430,baseY:-12,peak:98,rough:1.2,seed:11,bottom:[.74,.43,.28],top:[.25,.28,.5],sunTint:[1.08,.58,.28]})),i.add(Ra({radius:305,baseY:-11,peak:58,rough:1.4,seed:23,bottom:[.68,.4,.27],top:[.13,.17,.33],sunTint:[.98,.49,.22]})),i.add(Ra({radius:208,baseY:-9,peak:30,rough:1.55,seed:41,bottom:[.55,.34,.24],top:[.055,.085,.135],sunTint:[.74,.35,.14]})),i}function Z_(){const i=new Te;i.name="treeline";const t=new P(...ts),e=Math.atan2(t.x,-t.z),n=({radius:s,baseH:r,amp:o,seed:a,bottom:c,top:l,warm:u})=>{const d=[],g=[],v=[],p=s0(a)()*10,M=A=>{const S=.5+.38*Math.sin(A*4+p)+.22*Math.sin(A*9+p*2.3)+.12*Math.sin(A*17+p*.7),y=Math.pow(Math.max(0,Math.sin(A*57+p)*.5+.5),2.2)*.38+Math.pow(Math.max(0,Math.sin(A*113+p*3.1)*.5+.5),3)*.34+Math.pow(Math.max(0,Math.sin(A*211+p*1.3)*.5+.5),4)*.26;return .22+.55*Math.max(0,S)+.62*y},x=new rt(...c),_=new rt(...l),b=new rt(...u);for(let A=0;A<=260;A++){const S=A/260*Math.PI*2,y=Math.cos(S),R=Math.sin(S),D=Math.atan2(y,-R),U=Math.atan2(Math.sin(D-e),Math.cos(D-e)),B=Math.exp(-(U*U)/1),V=r+o*M(S);for(let z=0;z<4;z++){const K=z/3,X=s+(1-K)*3.5-K*2.2;d.push(y*X,-2+K*(V+2),R*X);const st=x.clone().lerp(_,Math.pow(K,1.2));st.lerp(b,B*K*.55),g.push(st.r,st.g,st.b)}}for(let A=0;A<260;A++)for(let S=0;S<3;S++){const y=A*4+S,R=(A+1)*4+S;v.push(y,R,y+1,R,R+1,y+1)}const w=new se;w.setAttribute("position",new Ct(d,3)),w.setAttribute("color",new Ct(g,3)),w.setIndex(v);const E=new Gt(w,new oi({vertexColors:!0,fog:!0,side:pe}));return E.frustumCulled=!1,E.renderOrder=-10,E};return i.add(n({radius:122,baseH:5.2,amp:7.4,seed:5,bottom:[.016,.03,.011],top:[.038,.064,.024],warm:[.11,.085,.025]})),i.add(n({radius:98,baseH:3.4,amp:5.6,seed:17,bottom:[.011,.022,.009],top:[.027,.048,.017],warm:[.085,.07,.02]})),i}function K_(i,t,e){return i+(t-i)*e}const wo=new In,o0=new P(0,1,0),Hu=new P;function ai(i,t,e,n,s=5,r=7){const o=Ti(i,t,e,{radial:s,segments:r});return xn(o,n),o}function J_(i,t,e=1){const n=[],s=new qs(.00125,8e-4,.004,4,1,!0);s.translate(0,.002,0),xn(s,(u,h)=>Zt(i,Zt(i,t,.45),ie(h/.004))),n.push(s);const r=[],o=[],a=[],c=Zt(i,t,.55);for(let u=0;u<5;u++){const h=u/5*Math.PI*2,f=Math.cos(h),d=Math.sin(h),g=55e-5,v=.0042,m=.0028,p=.0058,M=.0014,x=.0045,_=[[f*g,v,d*g,c],[Math.cos(h+.58)*M,x,Math.sin(h+.58)*M,Zt(i,t,.35)],[f*m,p,d*m,t],[Math.cos(h-.58)*M,x,Math.sin(h-.58)*M,Zt(i,t,.35)]],b=r.length/3;for(const w of _)r.push(w[0]*e,w[1]*e,w[2]*e),o.push(w[3][0],w[3][1],w[3][2]);a.push(b,b+1,b+2,b,b+2,b+3)}const l=new se;return l.setAttribute("position",new Ct(r,3)),l.setAttribute("color",new Ct(o,3)),l.setIndex(a),l.computeVertexNormals(),l.setAttribute("uv",new Ct(new Float32Array(r.length/3*2),2)),n.push(l),je(n)}const Pa={detail:null,simple:null};function Gu(i=!0){if(Pa[i?"detail":"simple"])return Pa[i?"detail":"simple"];const t=.53,e=[],n=ai([[0,0,0],[.007,t*.36,.004],[-.006,t*.7,-.003],[.007,t,.005]],.0017,9e-4,[.17,.23,.12],5,8);e.push(n);const s=me(33),r=[[[.1,.045,.28],[.3,.15,.72],[.62,.46,1]],[[.12,.04,.26],[.36,.14,.68],[.8,.44,.98]],[[.08,.05,.32],[.22,.2,.78],[.52,.54,1]]],o=i?8:4,a=i?5:3,c=r.map(([h,f,d])=>J_(f,d,i?1.34:1.68));for(let h=0;h<o;h++){const f=h/(o-1),d=t*(.46+.54*f)+s.range(-.004,.004),g=Math.sin(f*5.2+1)*.007,v=Math.cos(f*4.1)*.005;for(let m=0;m<a;m++){const p=m/a*Math.PI*2+h*2.1+s.range(-.2,.2),M=i?.62:.8;Hu.set(Math.cos(p)*M,1,Math.sin(p)*M).normalize(),wo.setFromUnitVectors(o0,Hu);const x=i?.004:.0034,b=c[s.int(0,2)].clone();b.applyMatrix4(new Jt().compose(new P(g+Math.cos(p)*x,d,v+Math.sin(p)*x),wo,new P(.92+s()*.3,.9+s()*.35,.92+s()*.3))),e.push(b)}}const l=c[2].clone();l.applyMatrix4(new Jt().compose(new P(.006,t-.001,.004),new In,new P(.8,.9,.8))),e.push(l);const u=je(e);return Pa[i?"detail":"simple"]=u,u}function j_(i=1){const t=me(i),e=[];for(let n=0;n<13;n++){const s=n/13*Math.PI*2+t.range(-.25,.25),r=.19+t()*.1,o=.0085+t()*.004,a=.08+t()*.07,c=[.045,.085,.032],l=[.125,.19,.075],u=hn(4,2,(h,f)=>{const d=f*2-1,g=o*Math.pow(Math.sin(Math.PI*(.08+.88*h)),.7),v=.02+a*Math.pow(h,1.15);return[Math.cos(s)*v-Math.sin(s)*d*g,h*r,Math.sin(s)*v+Math.cos(s)*d*g]},{colorFn:(h,f)=>{const d=f*2-1,g=Zt(c,l,h),v=.86+.16*(1-Math.abs(d));return[g[0]*v,g[1]*v,g[2]*v]}});e.push(u)}return je(e)}function La(i=0,t=1){const e=me(t+i*19),n=i===1?.62:.56,s=[],r=e.range(-.035,.035),o=ai([[0,0,0],[r*.3,n*.35,r*.2],[r*.8,n*.75,-r*.3],[r,n,0]],.0038,.0026,[.3,.4,.17],5,7);s.push(o);for(const h of[-1,1]){const f=hn(7,4,(d,g)=>{const v=g*2-1,m=.02*Math.sin(Math.PI*(.08+.86*d))*(.7+.3*Math.sin(d*18+.6))*(1-.4*Math.abs(v)*(1-d));return[h*(.02+d*.11+.02*d*d),.05+.3*d-.15*d*d+.03*Math.sin(d*9),v*m]},{colorFn:d=>Zt([.22,.32,.13],[.44,.52,.24],d)});s.push(f)}const a=[r,n,0],c=i===1?{base:[.34,.07,.015],mid:[.86,.24,.035],tip:[1,.58,.12]}:i===2?{base:[.38,.1,.12],mid:[.92,.44,.44],tip:[1,.74,.7]}:{base:[.18,.012,.02],mid:[.8,.045,.03],tip:[1,.2,.05]},l=[e()*6,e()*6,e()*6,e()*6];for(let h=0;h<4;h++){const f=h/4*Math.PI*2+e.range(-.2,.2),d=hn(8,8,(g,v)=>{const m=v*2-1,p=.012+.092*Math.pow(g,.82),M=1.08*(.18+.82*Math.sin(Math.PI*(.07+.88*g)))*(1-.1*g),x=f+m*M,_=.016*Math.pow(g,2.2)*Math.sin(m*5.2+l[h]+g*2.3)*(.5+.5*Math.abs(m)),b=p*(1+.1*_*2.2),w=.004+.03*g*g-.016*m*m*g+_+.012*Math.pow(g,4)*Math.pow(Math.abs(m),2);return[a[0]+Math.cos(x)*b,a[1]-.006+w,a[2]+Math.sin(x)*b]},{colorFn:(g,v)=>{const m=v*2-1;let p=g<.34?Zt(c.base,c.mid,Qt(.03,.34,g)):Zt(c.mid,c.tip,Qt(.34,.98,g));const M=.86+.2*(.5+.5*Math.sin(m*5+l[h]+g*2.8)),x=1-.12*Math.pow(Math.abs(m),3)*Qt(.7,1,g),_=M*x;return[p[0]*_,p[1]*_,p[2]*_]}});s.push(d)}const u=new Je(.01,10,8);u.scale(1,.95,1),u.translate(a[0],a[1]+.004,a[2]),xn(u,[.16,.18,.07]),s.push(u);for(let h=0;h<14;h++){const f=h/14*Math.PI*2+e()*.2,d=.014+e()*.004,g=.012+e()*.004,v=ai([[a[0]+Math.cos(f)*.007,a[1]+.002,a[2]+Math.sin(f)*.007],[a[0]+Math.cos(f)*d,a[1]+.004+g,a[2]+Math.sin(f)*d]],7e-4,5e-4,[.12,.08,.06],3,2);s.push(v)}return{geometry:je(s),height:n}}function a0({petals:i,r0:t,r1:e,halfAng:n,base:s,tip:r,cup:o=.012,droop:a=.012,notch:c=.14,ruffle:l=.004,seed:u=1,nu:h=6,nv:f=4,y0:d=0}){const g=me(u),v=[];for(let m=0;m<i;m++){const p=m/i*Math.PI*2+g.range(-.05,.05),M=g()*6,x=.9+g()*.22,_=hn(h,f,(b,w)=>{const E=w*2-1,A=.35+.65*Math.pow(b,.72),S=n*A,y=(t+(e-t)*b*x)*(1-c*Math.exp(-Math.pow(E/.26,2))*Qt(.8,1,b)),R=p+E*S,D=d+.006+o*Math.pow(b,1.5)-a*Math.pow(b,3)+l*Math.pow(Math.abs(E),1.8)*Math.sin(E*4.6+M+b*3)*b;return[Math.cos(R)*y,D,Math.sin(R)*y]},{colorFn:(b,w)=>{const E=w*2-1;let A=Zt(s,r,Math.pow(b,.62));const S=.92+.1*Math.cos(E*Math.PI*1.5)+.06*(1-Math.abs(E));return[A[0]*S,A[1]*S,A[2]*S]}});v.push(_)}return v}function Ia(i=0,t=1){const e=me(t+i*7),n=.82+e()*.14,s=[],r=e.range(-.05,.05),o=e.range(-.04,.04);s.push(ai([[0,0,0],[r*.3,n*.35,o*.2],[r*.85,n*.72,-o*.4],[r,n,0]],.0036,.0022,[.27,.38,.16],5,8));for(let u=0;u<2;u++){const h=u?1:-1,f=.28+u*.16,d=hn(6,4,(g,v)=>{const m=v*2-1,p=.014*Math.sin(Math.PI*(.08+.88*g))*(.6+.4*Math.abs(Math.sin(g*13+1)))*(1-.5*Math.abs(m)*Math.abs(Math.sin(g*13+1)));return[r*g+h*(.02+.14*g),f-.03*g*g+.02*Math.sin(g*8),m*p]},{colorFn:g=>Zt([.19,.3,.12],[.38,.48,.21],g)});s.push(d)}const a=i===0?{base:[.55,.2,.36],tip:[1,.62,.82]}:i===1?{base:[.4,.055,.26],tip:[.92,.24,.66]}:{base:[.72,.64,.56],tip:[1,.96,.9]},c=8;for(const u of a0({petals:c,r0:.01,r1:.052+e()*.007,halfAng:.36,base:a.base,tip:a.tip,cup:.014,droop:.006,notch:.22,ruffle:.003,seed:t+i*3,nu:6,nv:4}))u.translate(r,n,0),s.push(u);const l=new Je(.0125,12,8,0,Math.PI*2,0,Math.PI*.55);l.scale(1,.55,1),l.rotateX(Math.PI),l.translate(r,n+.011,0),xn(l,(u,h)=>Zt([.55,.28,.04],[1,.72,.14],ie((h-n)/.012+.3))),s.push(l);for(let u=0;u<10;u++){const h=u/10*Math.PI*2+e()*.3,f=.014+e()*.003,d=.009+e()*.004;s.push(ai([[r+Math.cos(h)*.01,n+.008,Math.sin(h)*.01],[r+Math.cos(h)*f,n+.008+d,Math.sin(h)*f]],8e-4,5e-4,u%2?[.95,.66,.12]:[.55,.32,.06],3,2))}return{geometry:je(s),height:n}}function Vu(i=0,t=1){const e=me(t+i*11),n=.34+e()*.12,s=[],r=e.range(-.03,.03);s.push(ai([[0,0,0],[r*.4,n*.4,.01],[r,n,0]],.003,.0018,[.27,.37,.15],4,6));const o=i===0?{base:[.78,.76,.66],tip:[1,.99,.94]}:{base:[.86,.78,.62],tip:[1,.9,.72]};for(const c of a0({petals:16,r0:.008,r1:.04+e()*.006,halfAng:.19,base:o.base,tip:o.tip,cup:.005,droop:.007,notch:.1,ruffle:.0013,seed:t+5,nu:4,nv:3}))c.translate(r,n,0),s.push(c);const a=new Je(.0135,14,8,0,Math.PI*2,0,Math.PI*.56);return a.scale(1,.42,1),a.rotateX(Math.PI),a.translate(r,n+.008,0),xn(a,(c,l)=>Zt([.72,.4,.04],[1,.8,.18],ie((l-n)/.008+.25))),s.push(a),{geometry:je(s),height:n}}function Wu(i=0,t=1){const e=me(t+i*13),n=[],s=i===0,r=.17+e()*.05;n.push(ai([[0,0,0],[.01,r*.5,.01],[0,r,.01]],.0018,.0012,[.24,.36,.14],4,5));for(let c=0;c<3;c++){const l=c/3*Math.PI*2+.3,u=hn(4,4,(h,f)=>{const d=f*2-1;return[Math.cos(l)*(.025+h*.036)-Math.sin(l)*d*.022,.055+.035*h+.007*d*d,Math.sin(l)*(.025+h*.036)+Math.cos(l)*d*.022]},{colorFn:(h,f)=>{const d=f*2-1,g=Zt([.16,.3,.1],[.36,.52,.2],h),v=1-.22*Math.exp(-d*d*9);return[g[0]*v,g[1]*v,g[2]*v]}});n.push(u)}const o=30,a=.015;for(let c=0;c<o;c++){const l=1-(c+.5)/o*2,u=Math.sqrt(Math.max(0,1-l*l)),h=c*2.39996323,f=Math.cos(h)*u*a,d=Math.sin(h)*u*a,g=l*a+r-.002,v=s?c%3?[.95,.58,.76]:[.86,.42,.64]:[1,.97,.9],m=s?[.55,.22,.36]:[.76,.7,.6],p=new P(f,g-r+.006,d).normalize(),M=new qs(.003,.002,.007,4,1);M.translate(0,.0035,0),xn(M,(x,_)=>_<.004?Zt(m,v,.15):Zt(m,v,.85)),wo.setFromUnitVectors(o0,p),M.applyMatrix4(new Jt().compose(new P(f,g,d),wo,new P(1,1,1))),n.push(M)}return{geometry:je(n),height:r}}function Xu(i=1){const t=me(i),e=.62+t()*.2,n=t.range(-.12,.12),s=t.range(-.08,.08),r=[];r.push(ai([[0,0,0],[n*.3,e*.4,s*.3],[n*.8,e*.78,s*.8],[n,e,s]],.0016,.0011,[.42,.46,.24],4,7));const o=26,a=.085;for(let c=0;c<o;c++){const l=c/(o-1),u=e-a+l*a,h=n*(.86+.14*l),f=s*(.86+.14*l),d=.0055*(.55+.6*Math.sin(Math.PI*(.1+.88*l))),g=c*2.4;for(let v=0;v<2;v++){const m=g+v*Math.PI,p=hn(2,2,(M,x)=>{const _=x*2-1;return[h+Math.cos(m)*(.002+M*.02)-Math.sin(m)*_*d,u+M*.016,f+Math.sin(m)*(.002+M*.02)+Math.cos(m)*_*d]},{colorFn:M=>Zt([.38,.36,.19],[.82,.72,.44],M)});r.push(p)}}return{geometry:je(r),height:e}}function Da(i=0,t=1){const e=me(t+i*29),n=1.62+i*.15+e()*.22,s=[],r=e.range(-.12,.12),o=e.range(-.1,.1);s.push(ai([[0,0,0],[r*.4,n*.35,o*.4],[r*.85,n*.72,o*.9],[r,n-.02,o]],.014,.009,[.27,.35,.13],6,8));for(let m=0;m<6;m++){const p=.18+m*.115,M=n*p,x=m%2?1:-1,_=m*2.4+.4,b=.22+(m<3?.05:0)-m*.012,w=.18*(b/.26),E=hn(8,6,(A,S)=>{const y=S*2-1,R=w*(.26+.92*Math.pow(Math.sin(Math.PI*Math.pow(A,.62)),.85))*(1-.18*A),D=y*R,U=.012-.2*w*y*y+.016*Math.sin(A*10+m)*Math.abs(y)-.08*b*A*A,B=A*b,V=Math.cos(_),z=Math.sin(_);return[r*p+D*V-B*z+x*.015,M+U+.02,o*p+D*z+B*V]},{colorFn:(A,S)=>{const y=S*2-1,R=Zt([.11,.21,.055],[.28,.41,.13],A),D=1-.2*Math.exp(-y*y*7);return[R[0]*D,R[1]*D,R[2]*D]}});s.push(E)}const a=new In().setFromEuler(new Mn(.42+e.range(-.12,.12),e.range(-.25,.25),e.range(-.12,.12),"YXZ")),c=new P(r,n,o),l=[],u=new Je(.104,16,8,0,Math.PI*2,0,Math.PI*.5);u.rotateX(Math.PI),u.scale(1,.45,1),xn(u,[.16,.26,.09]),l.push(u);for(let m=0;m<16;m++){const p=m/16*Math.PI*2,M=hn(3,2,(x,_)=>{const b=_*2-1,w=.013*Math.sin(Math.PI*(.1+.85*x));return[Math.cos(p)*(.081+x*.05)-Math.sin(p)*b*w,-.022-.028*x,Math.sin(p)*(.081+x*.05)+Math.cos(p)*b*w]},{colorFn:x=>Zt([.14,.22,.075],[.28,.38,.135],x)});l.push(M)}const h=[[.84,.46,.08],[1,.7,.15],[1,.86,.36]];for(let m=0;m<2;m++){const p=m===0?21:16,M=.08,x=m===0?.214:.186;for(let _=0;_<p;_++){const b=_/p*Math.PI*2+m*.19+e.range(-.06,.06),w=.88+e()*.24,E=hn(7,3,(A,S)=>{const y=S*2-1,R=.0232*(.42+.6*Math.sin(Math.PI*(.08+.86*A)))*(1-.14*A)*(1-.34*A*A*Math.exp(-y*y*2.4)),D=M+(x-M)*A*w,U=.004+.024*Math.sin(A*2.1)-.022*A*A*A+.006*y*y*(1-A*.5);return[Math.cos(b)*D-Math.sin(b)*y*R,U,Math.sin(b)*D+Math.cos(b)*y*R]},{colorFn:(A,S)=>{const y=S*2-1,R=Zt(h[0],h[1],Qt(0,.55,A)),D=Zt(R,h[2],Qt(.6,1,A)),U=.9+.12*(1-Math.abs(y));return[D[0]*U,D[1]*U,D[2]*U]}});l.push(E)}}const f=8,d=32;for(let m=0;m<f;m++){const p=.011+m/f*.072;for(let M=0;M<d;M++){const x=M/d*Math.PI*2+m*.24,_=p+e.range(-.002,.002),b=Math.cos(x)*_,w=Math.sin(x)*_,E=.042*Math.sqrt(Math.max(0,1-Math.pow(_/.094,2))),A=new Fo(.0052,.012,4,1,!1);A.rotateX(.35*Math.cos(x)),A.rotateZ(-.35*Math.sin(x)),A.translate(b,E+.005,w);const S=m>=f-4,y=S?[.62,.32,.075]:m>=2?[.34,.16,.045]:[.2,.095,.035];xn(A,(R,D)=>Zt(y,[.95,.62,.14],ie((D-E)/.01)*(S?.55:.15))),l.push(A)}}const g=new Je(.086,20,10,0,Math.PI*2,0,Math.PI*.5);g.scale(1,.5,1),xn(g,(m,p,M)=>{const x=Math.hypot(m,M)/.086;return Zt([.16,.075,.028],[.48,.25,.07],Qt(.45,1,x))}),l.push(g);const v=je(l);return v.applyMatrix4(new Jt().compose(c,a,new P(1,1,1))),s.push(v),{geometry:je(s),height:n}}let Ua=null;function Q_(){if(Ua)return Ua;const i=4,t=2,e=[],n=[],s=[],r=[],o=[.052,.095,.022],a=[.15,.25,.055],c=[.48,.55,.2];for(let h=0;h<=i;h++){const f=h/i,d=.5*Math.pow(1-f*.94,.72);for(let g=0;g<=t;g++){const v=g/t*2-1,m=(1-Math.abs(v))*-.16*d*(1-f*.6);e.push(v*d,f,.34*Math.pow(f,1.85)+m),n.push(g/t,f);const p=f<.45?Zt(o,a,f/.45):Zt(a,c,(f-.45)/.55),M=.86+.2*(1-Math.abs(v))+.06*(g===1?0:1-f);s.push(p[0]*M,p[1]*M,p[2]*M)}}const l=t+1;for(let h=0;h<i;h++)for(let f=0;f<t;f++){const d=h*l+f,g=d+1,v=d+l,m=v+1;r.push(d,v,g,g,v,m)}const u=new se;return u.setAttribute("position",new Ct(e,3)),u.setAttribute("uv",new Ct(n,2)),u.setAttribute("color",new Ct(s,3)),u.setIndex(r),u.computeVertexNormals(),Ua=u,u}const tx=`
  precision highp float;
  varying vec2 vUv; varying float vSeed;
  uniform vec3 uColor; uniform float uTime, uOpacity, uSeed;
  float hash(float n) { return fract(sin(n) * 43758.5453123); }
  float n1(float x) { float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(hash(i), hash(i + 1.0), f); }
  void main() {
    float across = abs(vUv.x - 0.5) * 2.0;
    float width = exp(-across * across * 3.2) * smoothstep(1.02, 0.72, across);
    float top = smoothstep(1.0, 0.82, vUv.y);
    float bottom = smoothstep(0.0, 0.5, vUv.y);
    float along = top * bottom * (0.45 + 0.55 * vUv.y);
    float s = uSeed * 7.3;
    float streak = 0.66 + 0.34 * n1(vUv.x * 9.0 + s + sin(vUv.x * 31.0 + s) * 0.6) * (0.7 + 0.3 * sin(vUv.x * 23.0 + s * 2.0 + uTime * 0.06));
    float dust = 0.82 + 0.18 * sin(vUv.y * 26.0 + uTime * 0.22 + s * 2.0) * sin(vUv.y * 11.0 - s);
    float a = clamp(width * along * streak * dust * uOpacity, 0.0, 1.0);
    gl_FragColor = vec4(uColor * a, 1.0);
  }
`;function ex({count:i=9,color:t=16761978,opacity:e=.16,seed:n=3}={}){const s=me(n),r=new ci(1,1,1,1),o=new Ie({uniforms:{uColor:{value:new rt(t)},uTime:un.uTime,uOpacity:{value:e},uSeed:{value:.5}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:tx,transparent:!0,depthWrite:!1,blending:_r,side:pe,fog:!1}),a=new Te;a.name="god-rays";const c=new P(0,1,0);for(let l=0;l<i;l++){const u=new P(s.range(-.45,-.16),s.range(-.9,-.68),s.range(-.25,.2)).normalize(),h=new P(s.range(-16,9),s.range(11,17),s.range(-22,-2)),f=s.range(26,44),d=s.range(2.6,7.5),g=new Gt(r,o.clone());g.material.uniforms.uColor.value=new rt(t),g.material.uniforms.uOpacity.value=e*s.range(.55,1.2),g.material.uniforms.uSeed.value=s()*10,g.material.uniforms.uTime=un.uTime,g.position.copy(h).addScaledVector(u,f*.5),g.quaternion.setFromUnitVectors(c,u),g.scale.set(d,f,d),g.renderOrder=6,g.frustumCulled=!1,a.add(g)}return a}const nx=`
  uniform float uTime, uViewH, uWorldSize, uNear, uFar, uTwinkle, uBokeh;
  attribute vec4 aSeed; attribute float aSize;
  varying float vAlpha; varying float vWarm; varying float vHue;
  void main() {
    vec3 p = position;
    float ph = aSeed.y * 6.2831 + aSeed.x * 3.0;
    float sp = aSeed.x;
    float dr = aSeed.z;
    p.x += sin(uTime * 0.21 * sp + ph) * dr + sin(uTime * 0.07 + ph * 2.0) * dr * 0.45 + uTime * 0.045 * sp;
    p.y += sin(uTime * 0.27 * sp + ph * 1.7) * dr * 0.55 + cos(uTime * 0.13 + ph) * dr * 0.3;
    p.z += cos(uTime * 0.19 * sp + ph * 1.3) * dr + sin(uTime * 0.05 + ph * 3.0) * dr * 0.35;
    // wrap horizontally in a soft window
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float dist = max(-mv.z, 0.003);
    gl_Position = projectionMatrix * mv;
    float px = uWorldSize * aSize * uViewH * projectionMatrix[1][1] * 0.5 / dist;
    gl_PointSize = clamp(px, 1.0, uBokeh);
    float fadeIn = smoothstep(uNear * 0.4, uNear * 1.6, dist);
    float fadeOut = 1.0 - smoothstep(uFar * 0.55, uFar, dist);
    float tw = 0.62 + 0.38 * sin(uTime * (0.8 + sp * 0.9) * uTwinkle + ph * 4.0);
    vAlpha = fadeIn * fadeOut * tw;
    vWarm = fract(aSeed.y * 7.31 + aSeed.x);
    vHue = aSeed.w;
  }
`,ix=`
  precision highp float;
  uniform vec3 uColor, uColor2, uColor3; uniform float uOpacity, uHard, uRing;
  varying float vAlpha, vWarm, vHue;
  void main() {
    vec2 q = gl_PointCoord - 0.5; float r = length(q) * 2.0;
    if (r > 1.0) discard;
    float g = pow(max(0.0, 1.0 - r), uHard);
    float core = smoothstep(0.52, 0.0, r);
    float ring = smoothstep(0.50, 0.40, r) * smoothstep(0.0, 0.12, r) * 0.06 * uRing;
    vec3 col = mix(uColor, uColor2, vWarm);
    col = mix(col, uColor3, smoothstep(0.55, 1.0, vHue) * 0.8);
    float a = (g * 0.72 + core * 0.55 + ring) * vAlpha * uOpacity;
    col *= 0.85 + core * 0.9;
    gl_FragColor = vec4(col, clamp(a, 0.0, 1.0));
  }
`;function bo({count:i=500,area:t=null,positions:e=null,color:n=16770736,color2:s=16763e3,color3:r=16183551,worldSize:o=.0022,sizeVar:a=[.35,1.5],opacity:c=.8,seed:l=1,drift:u=.35,near:h=.12,far:f=16,twinkle:d=1,hard:g=2.3,ring:v=0,additive:m=!0,bokehMax:p=48}={}){const M=me(l),x=e||new Float32Array(i*3),_=new Float32Array(i*4),b=new Float32Array(i);if(!e)for(let R=0;R<i;R++)x[R*3]=M.range(t.x0,t.x1),x[R*3+1]=M.range(t.y0,t.y1),x[R*3+2]=M.range(t.z0,t.z1);const w=e?e.length/3:i;for(let R=0;R<w;R++)_[R*4]=M.range(.35,1.4),_[R*4+1]=M(),_[R*4+2]=u*M.range(.25,1),_[R*4+3]=M(),b[R]=M.range(a[0],a[1]);const E=new se;E.setAttribute("position",new He(x,3)),E.setAttribute("aSeed",new He(_,4)),E.setAttribute("aSize",new He(b,1));const A=new Ie({uniforms:{uTime:un.uTime,uViewH:{value:1e3},uWorldSize:{value:o},uNear:{value:h},uFar:{value:f},uTwinkle:{value:d},uBokeh:{value:p},uColor:{value:new rt(n)},uColor2:{value:new rt(s)},uColor3:{value:new rt(r)},uOpacity:{value:c},uHard:{value:g},uRing:{value:v}},vertexShader:nx,fragmentShader:ix,transparent:!0,depthWrite:!1,depthTest:!0,blending:m?_r:Wi,fog:!1}),S=new Rv(E,A);S.frustumCulled=!1,S.renderOrder=7,S.name="motes";const y=new lt;return S.onBeforeRender=R=>{R.getDrawingBufferSize(y),A.uniforms.uViewH.value=y.y},S}const bs=.108,c0=.036,l0=.004,Fc=1900,sx=2.399963229728653;function rx(i){const t=ie(i/bs,0,.999);return l0+c0*Math.sqrt(1-t*t)}function ox(i,t,e,n,s,r,o){const c=.012+o()*.005,l=o.range(-.0018,.0018),u=o.range(-.01,.01);return hn(20,9,(d,g)=>{const v=g*2-1,m=(.48+.62*Math.pow(Math.sin(Math.PI*(.06+.86*d)),.55))*(1-.1*d),p=e*m*(1+.045*Math.sin(d*16+s+r));let M=.083+(t-.083)*d;M-=c*Math.exp(-Math.pow(v/.24,2))*Qt(.8,1,d),M+=l*Math.exp(-Math.pow((Math.abs(v)-.55)/.2,2))*Qt(.86,1,d);const x=v*p,_=.003+n*d+.015*Math.sin(d*2.3+s*.25)-.038*Math.pow(d,2.9)+.0068*Math.pow(Math.abs(v),1.9)*(1-d*.35)-.0032*Math.exp(-Math.pow(v/.2,2))*(1-d*.6)+.0052*Math.sin(d*15+s+v*1.8)*Math.pow(Math.abs(v),2.2)*Math.pow(d,1.3)+u*v*d*1.25,b=Math.cos(i),w=Math.sin(i);return[b*M-w*x,_,w*M+b*x]},{uvFn:(d,g)=>[g,d],colorFn:(d,g)=>{const v=g*2-1,m=r===0?[.74,.38,.055]:[.82,.46,.08],p=[1,.7,.16],M=r===0?[1,.85,.35]:[1,.9,.45];let x=d<.42?Zt(m,p,Qt(0,.42,d)):Zt(p,M,Qt(.42,1,d));const _=.9+.1*Math.cos(v*Math.PI*1.5),b=1-.07*Math.exp(-Math.pow(v/.22,2)),w=1+.05*Math.pow(Math.abs(v),2),E=_*b*w;return[x[0]*E,x[1]*E,x[2]*E]}})}function ax(i){const t=me(2027),e=[],n=[],s=[],r=[],o=[],a=(_,b)=>(e.push(_[0],_[1],_[2]),n.push(b[0],b[1],b[2]),s.push(0,0),e.length/3-1),c=(_,b,w,E,A,S)=>{const y=a(_,E),R=a(b,A),D=a(w,S);r.push(y,R,D)},l=(_,b,w,E,A,S,y,R)=>{const D=a(_,A),U=a(b,S),B=a(w,y),V=a(E,R);r.push(D,U,B,D,B,V)},u=new Jt,h=new In,f=new In,d=new P(0,1,0),g=new P;let v=0,m=0;for(let _=0;_<Fc;_++){const b=bs*.955*Math.sqrt((_+.5)/Fc),w=b/bs,E=_*sx+.35+t.range(-.025,.025),A=Math.cos(E)*b,S=Math.sin(E)*b,y=rx(b),R=Math.min(1,.335*w/Math.sqrt(Math.max(.05,1-w*w)));g.set(R*Math.cos(E)+t.range(-.14,.14),1,R*Math.sin(E)+t.range(-.14,.14)).normalize(),h.setFromUnitVectors(d,g),f.setFromAxisAngle(d,t()*Math.PI*2),h.multiply(f),u.makeRotationFromQuaternion(h);const D=u.elements,U=[D[0],D[1],D[2]],B=[D[4],D[5],D[6]],V=[D[8],D[9],D[10]],z=(J,q,ct)=>[A+U[0]*J+B[0]*q+V[0]*ct,y+U[1]*J+B[1]*q+V[1]*ct,S+U[2]*J+B[2]*q+V[2]*ct],K=t(),X=w<.185+(K-.5)*.045,st=!X&&w<.315+(K-.5)*.06,ft=!X&&!st,ut=(X?78e-5:86e-5)*(.9+t()*.22),At=X?.0024+.0012*t():st?.0042:.005+8e-4*t(),et=6,G=X?[.36,.33,.13]:[.58,.24,.065],O=X?[.74,.64,.24]:st?[.92,.5,.1]:[.92,.46,.09];for(let J=0;J<et;J++){const q=J/et*Math.PI*2,ct=(J+1)/et*Math.PI*2,ht=z(Math.cos(q)*ut*.82,0,Math.sin(q)*ut*.82),bt=z(Math.cos(ct)*ut*.82,0,Math.sin(ct)*ut*.82),xt=z(Math.cos(q)*ut,At,Math.sin(q)*ut),Et=z(Math.cos(ct)*ut,At,Math.sin(ct)*ut);l(ht,bt,Et,xt,G,G,O,O)}if(X){m++;const J=z(0,At+.0011+t()*7e-4,0),q=K>.55?[.58,.4,.14]:[.82,.7,.28];for(let ct=0;ct<et;ct++){const ht=ct/et*Math.PI*2,bt=(ct+1)/et*Math.PI*2;c(z(Math.cos(ht)*ut*.9,At-1e-4,Math.sin(ht)*ut*.9),z(Math.cos(bt)*ut*.9,At-1e-4,Math.sin(bt)*ut*.9),J,O,O,q)}}else{v++;const J=5,q=t()*Math.PI*2,ct=st?.002:.0035+t()*6e-4,ht=t.range(-.04,.07),bt=[.88,.47,.085],xt=[ie(1.02+ht,0,1.08),ie(.67+ht*.5,0,1),.135],Et=[1.06,ie(.9+ht*.4,0,1.05),.36];for(let Mt=0;Mt<J;Mt++){const kt=q+Mt/J*Math.PI*2+t.range(-.07,.07),yt=Math.cos(kt),L=Math.sin(kt),T=z(yt*ut*.55,At+2e-4,L*ut*.55),W=Math.cos(kt-.62),nt=Math.cos(kt+.62),ot=Math.sin(kt-.62),Q=Math.sin(kt+.62),It=z(W*(ut+9e-4),At+5e-4,ot*(ut+9e-4)),gt=z(nt*(ut+9e-4),At+5e-4,Q*(ut+9e-4)),tt=At+(st?8e-4:9e-4)+t.range(0,9e-4),wt=ut+ct+(st?-2e-4:t.range(-3e-4,4e-4)),j=z(yt*wt,tt,L*wt);c(T,It,j,bt,xt,Et),c(T,j,gt,bt,Et,xt)}const Ht=st?.0019:.0032+t()*8e-4,N=78e-5,he=[.34,.18,.075],Ot=[.6,.36,.11];for(let Mt=0;Mt<5;Mt++){const kt=Mt/5*Math.PI*2+q,yt=(Mt+1)/5*Math.PI*2+q;l(z(Math.cos(kt)*N*1.12,At+2e-4,Math.sin(kt)*N*1.12),z(Math.cos(yt)*N*1.12,At+2e-4,Math.sin(yt)*N*1.12),z(Math.cos(yt)*N*1.28,At+Ht,Math.sin(yt)*N*1.28),z(Math.cos(kt)*N*1.28,At+Ht,Math.sin(kt)*N*1.28),he,he,Ot,Ot)}const zt=[1.08,.82+t()*.08,ie(.2+t()*.14,0,1)];for(let Mt=0;Mt<5;Mt++){const kt=Mt/5*Math.PI*2+q,yt=(Mt+1)/5*Math.PI*2+q,L=.00105,T=z(Math.cos(kt)*N*1.25,At+Ht,Math.sin(kt)*N*1.25),W=z(Math.cos(yt)*N*1.25,At+Ht,Math.sin(yt)*N*1.25),nt=z((Math.cos(kt)+Math.cos(yt))*.25*L,At+Ht+.001,(Math.sin(kt)+Math.sin(yt))*.25*L);c(T,W,nt,zt,zt,[Math.min(1.05,zt[0]*1.03),Math.min(1.05,zt[1]*1.06),.32])}if(ft)for(let kt=0;kt<3;kt++){const yt=t()*Math.PI*2,L=9e-4+t()*.0014,T=At+Ht+3e-4+t()*.0015,W=z(Math.cos(yt)*L,T,Math.sin(yt)*L);o.push(W[0],W[1],W[2])}}}const p=new se;p.setAttribute("position",new Ct(e,3)),p.setAttribute("color",new Ct(n,3)),p.setAttribute("uv",new Ct(s,2)),p.setIndex(r),p.computeVertexNormals();const M=new Pe({vertexColors:!0,roughness:.62,metalness:0,sheen:.55,sheenColor:new rt(1,.72,.35),sheenRoughness:.45,envMapIntensity:.55,side:Wn}),x=new Gt(p,M);return x.name="disc-florets",x.castShadow=!0,x.receiveShadow=!0,{mesh:x,pollenP:o,openCount:v,budCount:m,tris:r.length/3}}function cx({L:i,W:t,seed:e,phase:n=0}){const s=me(e),r=[.13,.25,.37,.49,.61,.72];return hn(26,14,(c,l)=>{const u=l*2-1,h=.23+.92*Math.pow(Math.sin(Math.PI*Math.pow(c,.6)),.86),f=t*h*(1-.15*c),d=u*f,g=c*i;let v=-.24*t*u*u-.17*i*Math.pow(c,2.3)+.02*Math.sin(c*2.6+n)*c;v+=.012*Math.pow(Math.abs(u),1.9)*Math.sin(c*23+u*2.1+n)*Math.pow(c,.8),v+=.0048*Math.exp(-Math.pow(u/.055,2))*(1-.45*c);for(let m=0;m<r.length;m++){const p=r[m],M=.2+.08*(1-p),x=ie((c-p)/M,0,1.15),_=.93*Math.pow(x,.82);if(x>.02&&x<1.1){const b=Qt(0,.16,x)*(1-Qt(.78,1.05,x));v+=.0026*Math.exp(-Math.pow((Math.abs(u)-_)/.055,2))*b*(1-.2*c)}}return[d,v,g]},{uvFn:(c,l)=>[l,c],colorFn:(c,l)=>{const u=l*2-1,h=[.14,.29,.07],f=[.24,.43,.105],d=[.34,.5,.15];let g=c<.45?Zt(h,f,Qt(0,.45,c)):Zt(f,d,Qt(.45,1,c));const v=Math.exp(-Math.pow(u/.06,2))*(1-.4*c);let m=0;for(const b of r){const w=.2+.08*(1-b),E=ie((c-b)/w,0,1.15),A=.93*Math.pow(E,.82);E>.02&&E<1.1&&(m=Math.max(m,Math.exp(-Math.pow((Math.abs(u)-A)/.06,2))*Qt(0,.16,E)*(1-Qt(.78,1.05,E))))}const p=Zt(g,[.42,.58,.2],ie(v*.72+m*.55,0,1)),M=Qt(.86,1,Math.abs(u))*(.25+.3*s())*(.5+.5*Math.sin(c*17+n)),x=Zt(p,[.44,.5,.15],M*.65),_=.9+.16*Math.sin(c*33+u*11+n*2)*Math.sin(c*9+1);return[x[0]*_,x[1]*_,x[2]*_]}})}function lx({tex:i,seed:t=1}={}){const e=me(t+500),n=new Te;n.name="hero-sunflower",n.position.set(Ue.x,b_,Ue.z);const s=Ue.h,r=new P(...Qn),o=new P(...gr),a=new P(...ki),c=new P(0,s,0),l=c.clone().addScaledVector(r,-.026),u=[new P(0,0,0),new P(.026,s*.3,.016),new P(-.022,s*.6,.02),l.clone().addScaledVector(r,-.11).add(new P(.018,0,.01)),l.clone().addScaledVector(r,-.035),l],h=new qi(u,!1,"catmullrom",.5),f=new Ee({color:7178046,roughness:.74,metalness:0,envMapIntensity:.4}),d=Ti(u,1,1,{radial:12,segments:40,rFn:O=>_n(.03,.018,Math.pow(O,.8))*(1+.04*Math.sin(O*60))}),g=new Gt(d,f);g.castShadow=!0,g.receiveShadow=!0,n.add(g);const v=new Ee({color:9216077,roughness:.8,envMapIntensity:.3}),m=new Pe({map:i.leaf.map,normalMap:i.leaf.normalMap,normalScale:new lt(1.25,1.25),vertexColors:!0,roughness:.58,metalness:0,sheen:.55,sheenColor:new rt(.62,.8,.36),sheenRoughness:.45,side:pe,envMapIntensity:.4});Gn(m,{wind:"leaf",windAmp:.012,windSpan:.32,windFreq:1.05,translucency:.78,transColor:new rt(.72,.95,.24),key:"hero-leaf"}),[{f:.25,a:.35,L:.4,W:.165,pitch:.46,roll:.1},{f:.37,a:2.55,L:.42,W:.176,pitch:.42,roll:-.12},{f:.49,a:4.65,L:.4,W:.168,pitch:.38,roll:.09},{f:.6,a:.95,L:.37,W:.158,pitch:.32,roll:-.1},{f:.7,a:3.2,L:.34,W:.146,pitch:.28,roll:.12},{f:.79,a:5.35,L:.3,W:.128,pitch:.22,roll:-.08},{f:.86,a:1.65,L:.26,W:.108,pitch:.16,roll:.1}].forEach((O,J)=>{const q=h.getPointAt(ie(O.f,0,1)),ct=new P(Math.cos(O.a),0,Math.sin(O.a)),ht=.07+O.L*.16,bt=q.clone().addScaledVector(ct,ht);bt.y+=.02;const xt=[q.clone().addScaledVector(r,0),q.clone().addScaledVector(ct,ht*.45).add(new P(0,.012,0)),bt.clone()],Et=new Gt(Ti(xt,.0068,.0048,{radial:6,segments:8}),v);Et.castShadow=!0,n.add(Et);const Ht=cx({L:O.L,W:O.W,seed:100+J*17,phase:J*1.3}),N=new Gt(Ht,m);N.position.copy(bt),N.rotation.order="YXZ",N.rotation.set(J<2?-.16:-.05+O.pitch*.25,Math.PI/2-O.a,O.roll),N.castShadow=!0,N.receiveShadow=!0,N.userData.baseRot=N.rotation.clone(),n.add(N)});const M=new Te;M.name="hero-head",M.position.copy(c);const x=new Jt().makeBasis(o.clone().negate(),r,a);M.quaternion.setFromRotationMatrix(x),n.add(M);const _=M.quaternion.clone(),b=new Pe({vertexColors:!0,roughness:.62,metalness:0,sheen:.4,sheenColor:new rt(.55,.72,.3),sheenRoughness:.5,side:pe,envMapIntensity:.35});Gn(b,{wind:"petal",windAmp:.0055,windSpan:.22,windFreq:1.35,translucency:.5,transColor:new rt(1,.72,.28),key:"hero-petal"});const w=new Je(.113,30,14,0,Math.PI*2,0,Math.PI*.55);w.scale(1,.46,1),w.rotateX(Math.PI),w.translate(0,-.036,0),xn(w,(O,J)=>Zt([.14,.22,.07],[.38,.46,.17],ie((J+.04)/.045+.2)));const E=new Gt(w,b);E.castShadow=!0,E.receiveShadow=!0,M.add(E);const A=[];for(let O=0;O<3;O++){const J=O===0||O===1?16:12;for(let q=0;q<J;q++){const ct=q/J*Math.PI*2+O*.21+e.range(-.08,.08),ht=(O===0?.066:O===1?.076:.06)*(.86+e()*.3),bt=.032+e()*.009,xt=O===0?.52:O===1?.95:1.2,Et=.086+O*.002,Ht=hn(6,4,(N,he)=>{const Ot=he*2-1,zt=bt*Math.pow(Math.sin(Math.PI*(.1+.86*N)),.7)*(1-.25*N),Mt=Et+ht*.92*N*Math.cos(xt*.85),kt=-.004-N*ht*Math.sin(xt*.85)+.006*Ot*Ot*(1-N),yt=Ot*zt,L=Math.cos(ct),T=Math.sin(ct);return[L*Mt-T*yt,kt,T*Mt+L*yt]},{colorFn:(N,he)=>{const Ot=he*2-1;let zt=Zt([.12,.21,.06],[.36,.46,.16],N);zt=Zt(zt,[.3,.28,.1],Qt(.35,1,Math.abs(Ot))*.4);const Mt=.88+.16*Math.sin(N*15+Ot*2+O);return[zt[0]*Mt,zt[1]*Mt,zt[2]*Mt]}});A.push(Ht)}}const S=new Gt(je(A),b);S.castShadow=!0,S.receiveShadow=!0,M.add(S);const y=[],R=[];for(let O=0;O<2;O++){const J=O===0?24:15;for(let q=0;q<J;q++){const ct=q/J*Math.PI*2+O*.13+e.range(-.055,.055),ht=O===0?.214+e()*.028:.184+e()*.022,bt=O===0?.028+e()*.006:.022+e()*.005,xt=O===0?.004+e()*.01:.013+e()*.007,Et=e()*10;y.push(ox(ct,ht,bt,xt,Et,O,e)),R.push({a0:ct,len:ht,width:bt,lift:xt,phase:Et,layer:O})}}const D=new Pe({map:i.petal.map,normalMap:i.petal.normalMap,normalScale:new lt(1.1,1.1),vertexColors:!0,roughness:.52,metalness:0,sheen:.65,sheenColor:new rt(1,.82,.42),sheenRoughness:.42,side:pe,envMapIntensity:.5});Gn(D,{wind:"petal",windAmp:.0055,windSpan:.22,windFreq:1.35,translucency:.5,transColor:new rt(1,.72,.28),key:"hero-petal"});const U=new Gt(je(y),D);U.castShadow=!0,U.receiveShadow=!0,U.name="ray-petals",M.add(U);const B=new Je(bs,60,24,0,Math.PI*2,0,Math.PI/2);B.scale(1,c0/bs,1),B.translate(0,l0,0),xn(B,(O,J,q)=>{const ct=Math.hypot(O,q)/bs,ht=.5+.5*Math.sin(O*900+q*700)*Math.sin(O*430-q*610+1.7);let bt=Zt([.26,.13,.055],[.54,.29,.095],Qt(.2,.98,ct));return bt=Zt(bt,[.46,.32,.11],ht*.22),bt});const V=new Ee({vertexColors:!0,roughness:.72,metalness:0,envMapIntensity:.3}),z=new Gt(B,V);z.castShadow=!1,z.receiveShadow=!0,M.add(z);const K=ax();K.mesh.name="disc-florets",M.add(K.mesh),K.mesh.position.y=0;const X=bo({positions:new Float32Array(K.pollenP),count:K.pollenP.length/3,color:16761930,color2:16769162,color3:16773824,worldSize:92e-5,sizeVar:[.35,1.1],opacity:.82,seed:9,drift:5e-4,near:.02,far:2.2,twinkle:.5,hard:1.8,additive:!0,bokehMax:22});X.name="hero-pollen",M.add(X);const st=L_(),ft=new Je(1,16,12),ut=new Te;ut.name="hero-dew",M.add(ut);const At=R.filter(O=>O.layer===0);for(let O=0;O<16;O++){const J=At[e.int(0,At.length-1)],q=e.range(.42,.9),ct=e.range(-.5,.5),ht=.0012+Math.pow(e(),2.2)*.0018,bt=(.48+.62*Math.pow(Math.sin(Math.PI*(.06+.86*q)),.55))*(1-.1*q),xt=.083+(J.len-.083)*q+e.range(-.008,.008),Et=ct*J.width*bt,Ht=.003+J.lift*q+.012*Math.sin(q*2.3+J.phase*.25)-.03*Math.pow(q,2.9)+.0052*Math.pow(Math.abs(ct),1.9)*(1-q*.35)+ht*.55,N=Math.cos(J.a0),he=Math.sin(J.a0),Ot=new Gt(ft,st);Ot.position.set(N*xt-he*Et,Ht,he*xt+N*Et),Ot.scale.set(ht,ht*.62,ht),Ot.rotation.y=J.a0+e.range(-.4,.4),Ot.renderOrder=2,ut.add(Ot)}let et=0;return n.traverse(O=>{O.isMesh&&O.geometry.index&&(et+=O.geometry.index.count/3)}),{group:n,headGroup:M,petals:U,disc:K,pollen:X,update:O=>{const J=Math.sin(O*.9)*.55+Math.sin(O*1.73+1.1)*.3,q=Math.sin(O*.7+.6)*.5+Math.sin(O*1.39+2)*.25,ct=new In().setFromEuler(new Mn(.0045*q,0,.004*J,"XYZ"));M.quaternion.copy(_).multiply(ct),n.children.forEach(ht=>{ht.isMesh&&ht!==g&&ht.userData.baseRot&&ht.userData.baseRot.isEuler&&(ht.rotation.x=ht.userData.baseRot.x+Math.sin(O*1.15+ht.userData.baseRot.y*3.1)*.004,ht.rotation.z=ht.userData.baseRot.z+Math.sin(O*1.5+ht.userData.baseRot.y*2+1.3)*.006)})},stats:{florets:Fc,open:K.openCount,buds:K.budCount,petals:R.length,leafTris:et,totalTris:et+K.tris+R.length*20*9*2}}}function ux(i=0){const n=Ge(128,256),s=n.getContext("2d"),r=me(7+i*13),o=[["#d8952a","#f2bb4c"],["#e2a02f","#f8ca62"],["#c98724","#e7ad3f"]][i%3];s.fillStyle=o[0],s.fillRect(0,0,128,256);for(let c=0;c<900;c++){const l=r()*128,u=r()*256,h=1+r()*2.6;s.fillStyle=r()>.5?"rgba(255,224,140,0.16)":"rgba(70,40,12,0.12)",s.beginPath(),s.arc(l,u,h,0,6.3),s.fill()}const a=[[.05,.22],[.34,.5],[.61,.75],[.84,1]];for(const[c,l]of a){const u=s.createLinearGradient(0,c*256,0,l*256);u.addColorStop(0,"rgba(24,15,8,0)"),u.addColorStop(.16,"rgba(22,14,8,0.96)"),u.addColorStop(.84,"rgba(22,14,8,0.96)"),u.addColorStop(1,"rgba(24,15,8,0)"),s.fillStyle=u,s.fillRect(0,c*256,128,(l-c)*256),s.fillStyle="rgba(255,205,110,0.22)",s.fillRect(0,c*256-2,128,3)}for(let c=0;c<600;c++){const l=r()*128,u=r()*256;s.strokeStyle=r()>.5?"rgba(255,224,160,0.12)":"rgba(30,18,10,0.16)",s.lineWidth=.8,s.beginPath(),s.moveTo(l,u),s.lineTo(l+r.range(-1.5,1.5),u+2+r()*4),s.stroke()}return sn(n,{wrap:!1,anisotropy:4})}function qu({count:i,rx:t,ry:e,rz:n,lenMin:s,lenMax:r,baseCol:o,tipCol:a,seed:c=1,upBias:l=.25,offset:u=[0,0,0],body:h=f=>f*.95}){const f=me(c),d=[],g=[],v=[];for(let p=0;p<i;p++){let M=f.range(-1,1),x=f.range(-1,1)+l,_=f.range(-1,1)-.62;const b=Math.hypot(M,x,_)||1;M/=b,x/=b,_/=b;const w=s+(r-s)*Math.pow(f(),1.5),E=M*t*.96,A=x*e*.96,S=_*n*.96,y=M*(t+w*.5)+f.range(-.22,.22)*w-.15*w,R=x*(e+w*.62)+f.range(-.12,.2)*w,D=_*(n+w*.5)+f.range(-.2,.2)*w,U=-_,B=M,V=Math.hypot(U,B)||1,z=w*.11,K=U/V*z,X=B/V*z,st=d.length/3;d.push(E+K+u[0],A+u[1],S+X+u[2]),d.push(E-K+u[0],A+u[1],S-X+u[2]),d.push(y+u[0],R+u[1],D+u[2]),d.push(E-K+u[0],A+u[1],S-X+u[2]),d.push(E+K+u[0],A+u[1],S+X+u[2]),d.push(y+u[0],R+u[1],D+u[2]);const ft=.72+f()*.5;for(let ut=0;ut<6;ut++){const At=ut%3===2?1:0,et=At?a:o,G=(At?1.08:.72)*ft;g.push(et[0]*G,et[1]*G,et[2]*G)}v.push(st,st+1,st+2,st+3,st+4,st+5)}const m=new se;return m.setAttribute("position",new Ct(d,3)),m.setAttribute("color",new Ct(g,3)),m.setIndex(v),m.computeVertexNormals(),m}function so(i="fore",t=1){const e=new ll;i==="fore"?(e.moveTo(0,0),e.bezierCurveTo(.22,.19,.62,.21,.94,.1),e.bezierCurveTo(1.02,.06,1,-.04,.86,-.11),e.bezierCurveTo(.68,-.19,.34,-.16,0,0)):(e.moveTo(0,0),e.bezierCurveTo(.22,.12,.56,.13,.72,.03),e.bezierCurveTo(.76,-.08,.52,-.22,.24,-.2),e.bezierCurveTo(.1,-.16,.02,-.07,0,0));const n=new Bo(e,10),s=n.attributes.position,r=n.attributes.uv;for(let o=0;o<s.count;o++)r.setXY(o,s.getX(o),s.getY(o)*.5+.5);return t<0&&n.scale(-1,1,1),n.computeVertexNormals(),n}function hx(){const t=Ge(128),e=t.getContext("2d");e.fillStyle="#808080",e.fillRect(0,0,128,128);const n=7,s=n*1.732,r=n*1.5;for(let a=-1;a<12;a++)for(let c=-1;c<12;c++){const l=c*s+(a&1?s/2:0),u=a*r,h=e.createRadialGradient(l-1.5,u-1.5,0,l,u,n*1.05);h.addColorStop(0,"#f2f2f2"),h.addColorStop(.72,"#b0b0b0"),h.addColorStop(1,"#3c3c3c"),e.fillStyle=h,e.beginPath(),e.arc(l,u,n*1.03,0,6.3),e.fill()}const o=new Vh(t);return o.wrapS=o.wrapT=Ls,o.repeat.set(3,3),o}const Na=new Map;function fx(i=0){if(Na.has(i))return Na.get(i);const t=ux(i),e=hx(),n=new Pe({map:t,roughness:.58,sheen:1,sheenColor:new rt(1,.76,.38),sheenRoughness:.45,clearcoat:.16,clearcoatRoughness:.5,envMapIntensity:.7}),s=new Pe({color:9067044,roughness:.84,sheen:1,sheenColor:new rt(.95,.7,.36),sheenRoughness:.42,envMapIntensity:.45}),r=new Pe({color:2890510,roughness:.78,sheen:.85,sheenColor:new rt(.8,.56,.3),sheenRoughness:.5,envMapIntensity:.45}),o=new Pe({color:1708298,roughness:.34,clearcoat:.65,clearcoatRoughness:.3,envMapIntensity:1}),a=new Pe({color:854793,roughness:.1,metalness:.1,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:2,bumpMap:e,bumpScale:.12}),c=new Pe({color:15180326,roughness:.75,sheen:.6,sheenColor:new rt(1,.8,.35),envMapIntensity:.5}),l=new Ee({vertexColors:!0,roughness:.82,side:pe,envMapIntensity:.35}),u=new Pe({color:1774092,roughness:.36,clearcoat:.5,envMapIntensity:.8}),h=[];for(let E=0;E<=18;E++){const A=.015+E/18*.985,S=(.55+.45*Math.sin(Math.PI*Math.pow(A,.55)))*(1-.985*Math.pow(A,5.2));h.push(new lt(Math.max(.012,S),A))}const f=new al(h,28);f.rotateX(-Math.PI/2);const d=new Je(1,22,16),g=new Je(1,20,14),v=new Je(1,16,12),m=qu({count:760,rx:.0036,ry:.0034,rz:.0043,lenMin:42e-5,lenMax:.00122,baseCol:[.26,.16,.06],tipCol:[.86,.64,.32],seed:21+i,offset:[0,5e-4,.0034],upBias:.32}),p=qu({count:170,rx:.0027,ry:.0029,rz:.0023,lenMin:32e-5,lenMax:85e-5,baseCol:[.12,.08,.045],tipCol:[.64,.5,.32],seed:33+i,offset:[0,3e-4,.0076],upBias:.18}),M=je([m,p]),x=[];for(const E of[-1,1])x.push(Ti([new P(E*8e-4,.0015,.0086),new P(E*.0014,.003,.0102),new P(E*.0019,.003,.0122),new P(E*.0024,.002,.0138)],115e-6,5e-5,{radial:5,segments:10}));const _=[{z:.006,out:.0032,dy:-.0044,fz:.0022},{z:.004,out:.0038,dy:-.0056,fz:2e-4},{z:.0022,out:.0038,dy:-.0061,fz:-.0028}];for(const E of[-1,1])for(const A of _)x.push(Ti([new P(E*.0022,-.0016,A.z),new P(E*A.out,-.0018,A.z+A.fz*.25),new P(E*(A.out+.001),A.dy,A.z+A.fz*.72),new P(E*(A.out+5e-4),A.dy-3e-4,A.z+A.fz)],17e-5,65e-6,{radial:5,segments:10}));const b=je(x);Ge(256,512).getContext("2d"),null;const w={furMat:n,thoraxMat:s,headMat:r,darkMat:o,eyeMat:a,pollenMat:c,fuzzMat:l,antMat:u,abdGeo:f,thoraxGeo:d,headGeo:g,eyeGeo:v,fuzzGeo:M,darkGeo:b,eyeBump:e,wingShapes:{foreR:so("fore",1),foreL:so("fore",-1),hindR:so("hind",1),hindL:so("hind",-1)}};return Na.set(i,w),w}function u0({tex:i=null,seed:t=1,variant:e=0,scale:n=1}={}){const s=fx(e),r=new Te;r.name="honeybee";const o=new Pe({map:i,color:16777215,roughness:.12,metalness:0,transparent:!0,opacity:.92,side:pe,depthWrite:!1,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.9,iridescence:.7,iridescenceIOR:1.32,iridescenceThicknessRange:[130,420]}),a=new Te;a.name="bee-body",r.add(a);const c=(m,p,M,x,_)=>{const b=new Gt(m,p);return b.position.set(...M),b.scale.set(...x),_&&b.rotation.set(..._),a.add(b),b};c(s.abdGeo,s.furMat,[0,0,.001],[.00405,.00415,.0062]),c(s.thoraxGeo,s.thoraxMat,[0,5e-4,.0035],[.0036,.0034,.0043]),c(new Fo(5e-4,.0016,6),s.darkMat,[0,-1e-4,-.0058],[1,1,1],[-Math.PI/2,0,0]),c(s.headGeo,s.headMat,[0,3e-4,.0076],[.00265,.00295,.0023]);for(const m of[-1,1])c(s.eyeGeo,s.eyeMat,[m*.00208,65e-5,.00765],[72e-5,.00145,.00128],[0,m*.28,0]);const l=new Gt(s.fuzzGeo,s.fuzzMat);a.add(l);const u=new Gt(s.darkGeo,s.darkMat);a.add(u);for(const m of[-1,1]){const p=c(s.headGeo,s.pollenMat,[m*.0044,-.0047,-9e-4],[95e-5,.00125,.001]);p.name="pollen-basket"}const h=Ti([new P(0,-.002,.0082),new P(0,-.0033,.0106),new P(0,-.0038,.0124)],26e-5,1e-4,{radial:5,segments:6}),f=new Gt(h,s.darkMat);f.visible=!1,a.add(f);const d=[],g=(m,p,M,x,_)=>{const b=new Te;b.position.set(...x);const w=p==="fore"?m>0?s.wingShapes.foreR:s.wingShapes.foreL:m>0?s.wingShapes.hindR:s.wingShapes.hindL,E=new Gt(w,o);E.scale.set(M,M,M),E.renderOrder=4,E.userData.isWing=!0,b.add(E),b.userData={side:m,kind:p,baseYaw:_},a.add(b),d.push(b)};for(const m of[-1,1])g(m,"fore",.0096,[m*.0017,.0036,.0048],m*Math.PI*.5),g(m,"hind",.0064,[m*.0015,.0032,.004],m*Math.PI*.5);a.traverse(m=>{m.isMesh&&!m.userData.isWing&&(m.castShadow=!0,m.receiveShadow=!1)}),r.scale.setScalar(n);const v=(m,{mode:p="fly",speed:M=62,seedPhase:x=t*1.7}={})=>{const _=d;if(p==="fly")for(const b of _){const{side:w,kind:E,baseYaw:A}=b.userData,S=m*M+w*.25+(E==="hind"?.5:0)+x,y=.22+Math.sin(S)*1.02;b.rotation.order="YXZ",b.rotation.y=A-w*.1,b.rotation.z=-w*y,b.rotation.x=Math.cos(S)*.16}else for(const b of _){const{side:w,kind:E,baseYaw:A}=b.userData,S=m*38+x+(E==="hind"?.6:0);b.rotation.order="YXZ",b.rotation.y=A-w*.1,b.rotation.z=-w*(.085+Math.sin(S)*.022),b.rotation.x=.1+(E==="hind"?-.04:0)}f.visible=p!=="fly"};return v(0,{mode:"fly"}),{group:r,body:a,wings:d,update:v,materials:s,wingMat:o}}function dx(i,t){const e=new ll;i==="fore"?(e.moveTo(0,0),e.bezierCurveTo(.25,.34,.72,.44,.98,.28),e.bezierCurveTo(1.03,.1,.86,-.2,.62,-.22),e.bezierCurveTo(.36,-.24,.12,-.12,0,0)):(e.moveTo(0,0),e.bezierCurveTo(.34,.1,.74,.04,.8,-.14),e.bezierCurveTo(.86,-.42,.5,-.58,.28,-.46),e.bezierCurveTo(.12,-.36,.02,-.16,0,0));const n=new Bo(e,10);n.rotateX(Math.PI/2),t<0&&n.scale(-1,1,1),n.computeVertexNormals();const s=n.attributes.position,r=n.attributes.uv,o=0,a=1.02,c=-.58,l=.44;for(let u=0;u<s.count;u++){const h=Math.abs(s.getX(u));r.setXY(u,(h-o)/(a-o),(s.getZ(u)-c)/(l-c))}return n}function px({map:i,kind:t="monarch",size:e=.064,seed:n=1}){const s=new Te;s.name="butterfly";const r=new Ee({map:i,roughness:.68,metalness:0,side:pe,envMapIntensity:.5,emissive:new rt(1313538),emissiveIntensity:.25});Gn(r,{wind:"none",translucency:.55,transColor:new rt(1,.75,.42),key:"bfly"+t});const o=new Ee({color:2299921,roughness:.7}),a=new Gt(Ti([new P(0,0,.028),new P(0,0,0),new P(0,-.001,-.03)],.0038,.0022,{radial:6,segments:8}),o);s.add(a);const c=new Gt(new Je(.0042,10,8),o);c.position.set(0,0,.03),s.add(c);const l=[];for(const f of[-1,1])for(const d of["fore","hind"]){const g=new Te;g.position.set(f*.003,.004,d==="fore"?.012:-.001);const v=new Gt(dx(d,f),r);v.scale.setScalar(e*(d==="fore"?1:.82)),v.renderOrder=3,g.add(v),s.add(g),l.push({pivot:g,side:f,wk:d})}const u=je([-1,1].map(f=>Ti([new P(f*.0015,.001,.031),new P(f*.007,.016,.05),new P(f*.014,.024,.058)],6e-4,3e-4,{radial:4,segments:6})));s.add(new Gt(u,o));const h=(f,{flapHz:d=5.4,glide:g=.25}={})=>{for(const{pivot:v,side:m,wk:p}of l){const M=f*d*Math.PI*2+n*1.3-(p==="hind"?.55:0),x=1.08*(1-g*.4);v.rotation.z=m*(.18+g+Math.sin(M)*x),v.rotation.x=Math.cos(M)*.1*(p==="fore"?1:-.4)}};return h(0),{group:s,update:h,wings:l}}const ir=new De,Yu=new rt;function Si(i,t,e,{cast:n=!1,receive:s=!0,name:r=""}={}){if(!e.length)return null;const o=new Gh(i,t,e.length);o.name=r;for(let a=0;a<e.length;a++){const c=e[a];ir.position.set(c.x,c.y,c.z),ir.rotation.set(c.rx||0,c.ry||0,c.rz||0,c.order||"YXZ"),ir.scale.set(c.sx??c.s??1,c.sy??c.s??1,c.sz??c.s??1),ir.updateMatrix(),o.setMatrixAt(a,ir.matrix),c.c&&(Yu.setRGB(c.c[0],c.c[1],c.c[2]),o.setColorAt(a,Yu))}return o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0),o.castShadow=n,o.receiveShadow=s,o.frustumCulled=!1,o}const dl=(i,t,e=0)=>i>On.xMin-e&&i<On.xMax+e&&t>On.zMin-e&&t<On.zMax+e;function ro({variants:i,counts:t,rect:e,rng:n,avoidLav:s=!0,minR:r=.22,colors:o=null,scale:a=[.85,1.15],tilt:c=.055,name:l="flowers"}){const u=i.map(()=>[]),h=t.reduce((g,v)=>g+v,0);let f=0,d=0;for(;f<h&&d++<h*30;){const g=n.range(e.xMin,e.xMax),v=n.range(e.zMin,e.zMax);if(s&&dl(g,v,.25)||Math.hypot(g-Ue.x,v-Ue.z)<r)continue;const p=.7+.3*Math.sin(g*.7+v*.45+1.7);if(n()>p)continue;let M=0,x=0;const _=n()*h;for(let A=0;A<t.length;A++)if(x+=t[A],_<x){M=A;break}const b=n.range(a[0],a[1]),w=o?o[M]:null,E=.86+n()*.26;u[M].push({x:g,y:we(g,v)-.01,z:v,ry:n()*Math.PI*2,rx:n.range(-c,c),rz:n.range(-c,c),s:b,c:w?[w[0]*E,w[1]*E,w[2]*E]:null}),f++}return u.map((g,v)=>({geo:i[v],items:g}))}function mx(i,t){const e=Q_(),n=new Ee({vertexColors:!0,side:pe,roughness:.64,metalness:0,envMapIntensity:.28});Gn(n,{wind:"inst",windAmp:.16,windSpan:1,windFreq:1.15,translucency:.9,transColor:new rt(.7,.88,.25),key:"grass"});const s=[],r=[[.72,.95,.48],[.88,1,.54],[1,.97,.58],[.6,.8,.48],[1.12,.96,.62],[.8,.9,.4],[.52,.7,.4]],o=(u,h,f=1)=>{const d=(.11+Math.pow(t(),1.7)*.4)*f,g=(.0094+t()*.0084)*(.8+f*.16),v=r[t.int(0,r.length-1)],m=.8+t()*.34;s.push({x:u,y:we(u,h)-.012,z:h,ry:t()*6.283,s:1,sx:g,sy:d,sz:d,c:[v[0]*m,v[1]*m,v[2]*m]})};let a=0,c=0;for(;a<33e3&&c++<18e4;){const u=t.range(-11,11),h=t.range(-14,14);dl(u,h,.05)&&t()>.16||Math.hypot(u-Ue.x,h-Ue.z)<.3||u>vi.xMin-.3&&h<vi.zMax+.5&&t()>.5||(o(u,h,1),a++)}for(a=0,c=0;a<16e3&&c++<1e5;){const u=t.range(-36,36),h=t.range(-40,28);Math.abs(u)<11&&h>-14&&h<14||(o(u,h,1.25+t()*.25),a++)}return{mesh:Si(e,n,s,{cast:!1,receive:!0,name:"grass"}),count:s.length}}function gx(i,t){const e=Gu(!0),n=Gu(!1),s=j_(5),r=new Ee({vertexColors:!0,roughness:.62,side:pe,envMapIntensity:.35});Gn(r,{wind:"inst",windAmp:.031,windSpan:.46,windFreq:1.36,translucency:.55,transColor:new rt(.55,.72,.72),key:"lavender"});const o=new Pe({vertexColors:!0,roughness:.58,side:pe,sheen:.55,sheenColor:new rt(.68,.55,1),sheenRoughness:.5,envMapIntensity:.45});Gn(o,{wind:"inst",windAmp:.031,windSpan:.46,windFreq:1.36,translucency:.55,transColor:new rt(.55,.72,.72),key:"lavender"});const a=[],c=[],l=[],u=[[.92,.82,1.08],[1.04,.84,1.05],[.85,.9,1.12],[1.1,.86,.98],[.98,.94,1.1]];for(let v=On.xMin;v<=On.xMax;v+=On.rowGap)for(let m=On.zMin;m<=On.zMax;m+=On.bushGap){const p=v+t.range(-.08,.08),M=m+t.range(-.09,.09);if(t()<.07||Math.hypot(p-Ue.x,M-Ue.z)<.55)continue;const x=we(p,M);a.push({x:p,y:x-.01,z:M,ry:t()*6.283,s:.85+t()*.25,c:(()=>{const w=.85+t()*.3;return[w,w*.98,w*.98]})()});const _=p>-3.9&&M<2.8,b=_?8:12;for(let w=0;w<b;w++){const E=t()*6.283,A=Math.sqrt(t())*.17,S=p+Math.cos(E)*A,y=M+Math.sin(E)*A,R=.92+t()*.18,D=u[t.int(0,u.length-1)],U=.86+t()*.26,B={x:S,y:we(S,y)+.005,z:y,rx:t.range(-.11,.11),ry:t()*6.283,rz:t.range(-.11,.11),sx:R,sy:R*(.86+t()*.24),sz:R,order:"YXZ",c:[D[0]*U,D[1]*U,D[2]*U]};(_?c:l).push(B)}}const h=new Te;h.name="lavender";const f=Si(s,r,a,{cast:!1,receive:!0,name:"lavender-foliage"});h.add(f);const d=Si(e,o,c,{cast:!1,receive:!0,name:"lavender-detail"});h.add(d);const g=Si(n,o,l,{cast:!1,receive:!0,name:"lavender-simple"});return h.add(g),{group:h,counts:{bushes:a.length,detail:c.length,simple:l.length,leaves:s.index.count/3,detailTris:e.index.count/3,simpleTris:n.index.count/3}}}function vx(i,t){const e=new Te;e.name="trees";const n=new Ee({map:i.bark.map,normalMap:i.bark.normalMap,normalScale:new lt(1.5,1.5),roughness:.86,metalness:0,envMapIntensity:.35});n.color.setRGB(1.55,1.36,1.12);const s=["clusterGreen","clusterOlive","clusterDark"].map((a,c)=>{const l=new Ee({map:i[a],alphaTest:.34,side:pe,roughness:.8,metalness:0,envMapIntensity:.3});return Gn(l,{wind:"card",windAmp:.038,windSpan:2.8,windFreq:.9,translucency:.55,transColor:new rt(.78,.9,.3),key:"treecard"}),l}),r=new ci(1,1,2,2);return[[-17,3.2,11.5,0],[-22.5,-7,12.5,1],[-26,9,11,2],[-15,-12.5,10.5,0],[-31,-16,12,1],[-20,-25,11.5,2],[-35,3,12,0],[18.5,4,11,1],[23.5,-6,12.5,0],[17,12,10.5,2],[28,-15,12,1],[21,-22,11,0],[34,8,11.5,2],[9.5,-31,11,0],[-6.5,-34,12.5,2],[22,-30,11.5,1],[-25,-32,12,0],[37,-18,12,2],[-37,-9,12,1],[12,20,11,0],[-10,21,11.5,1]].forEach(([a,c,l,u],h)=>{const f=new P(a,we(a,c)-.25,c),d=me(1e3+h*37),g=d.range(-.7,.7),v=d.range(-.7,.7),m=f.clone().add(new P(g,l,v)),p=[f,f.clone().add(new P(g*.3,l*.3,v*.35)),f.clone().add(new P(g*.8,l*.64,v*.8)),m],M=new qi(p),x=new ws(M,12,.46,10,!1),_=x.attributes.position;for(let y=0;y<_.count;y++){const D=Math.floor(y/11)/12,U=M.getPointAt(Math.min(1,D)),B=_n(1.08,.34,Math.pow(D,.8)),V=_.getX(y)-U.x,z=_.getY(y)-U.y,K=_.getZ(y)-U.z;_.setXYZ(y,U.x+V*B,U.y+z*B,U.z+K*B)}x.computeVertexNormals();const b=new Gt(x,n);b.frustumCulled=!1,e.add(b);const w=[],E=6;for(let y=0;y<E;y++){const R=.42+y*.085+d.range(-.025,.025),D=M.getPointAt(Math.min(.98,R)),U=y*2.39+d.range(-.45,.45),B=d.range(.2,.36)*l,V=D.clone().add(new P(Math.cos(U)*B*.52,B*.48,Math.sin(U)*B*.52)),z=D.clone().add(new P(Math.cos(U+d.range(-.25,.25))*B,B*.92,Math.sin(U)*B)),K=new qi([D,V,z]);e.add(new Gt(new ws(K,6,.115,6,!1),n)),w.push(z.clone()),w.push(V.clone());const X=V.clone().add(new P(Math.cos(U+.85)*B*.5,B*.42,Math.sin(U+.85)*B*.5));e.add(new Gt(new ws(new qi([V,V.clone().lerp(X,.5).add(new P(0,.2,0)),X]),5,.07,5,!1),n)),w.push(X)}w.push(m.clone());const A=[[],[],[]],S=64;for(let y=0;y<S;y++){const R=w[y%w.length],D=d.range(-1,1)*l*.11,U=d.range(-.75,.95)*l*.12,B=d.range(-1,1)*l*.11,V=d.range(.36,.54)*l*.82,z=.62+d()*.5;A[(y+u)%3].push({x:R.x+D,y:R.y+U+l*.03,z:R.z+B,rx:d.range(-.55,.55),ry:d()*6.283,rz:d.range(-.5,.5),sx:V,sy:V*d.range(.78,1.02),sz:1,order:"YXZ",c:[z*1.04,z,z*.92]})}A.forEach((y,R)=>{if(!y.length)return;const D=Si(r,s[R],y,{cast:!1,receive:!1,name:"tree-canopy"});D.renderOrder=-1,e.add(D)})}),e}function _x(i,t){const e=[],n=(c,l,u=1.12)=>{const h=u0({tex:i.beeWing,seed:l,variant:c,scale:u});return h.group.traverse(f=>{f.isMesh&&(f.frustumCulled=!1)}),h},s=we,r=[{c:ce({fwd:.42,up:.08,right:.1}),ax:.42,ay:.22,az:.32,w:.78,ph:.4,sp:58,v:0,seed:2,scale:1.16},{c:[-3,s(-3,-1)+.72,-1],ax:.8,ay:.26,az:.6,w:.62,ph:2.1,sp:56,v:1,seed:4,scale:1.05},{c:[3.3,s(3.3,4.8)+.95,4.8],ax:1.3,ay:.3,az:.9,w:.5,ph:4.2,sp:54,v:2,seed:6,scale:1.1},{c:[5.8,s(5.8,-10.2)+2.05,-10.2],ax:1.6,ay:.34,az:1,w:.42,ph:1.1,sp:55,v:0,seed:8,scale:1.25},{c:[-1.2,s(-1.2,4.4)+1.15,4.4],ax:1.9,ay:.36,az:1.3,w:.38,ph:3.3,sp:60,v:1,seed:10,scale:1.25},{c:ce({fwd:.9,up:.42,right:-.5}),ax:.85,ay:.3,az:.65,w:.56,ph:5,sp:57,v:2,seed:12,scale:1.05},{c:[7.4,s(7.4,-3.2)+1.5,-3.2],ax:1.4,ay:.4,az:1.5,w:.47,ph:.9,sp:52,v:1,seed:14,scale:1.2}];for(const c of r){const l=n(c.v,c.seed,c.scale);t.add(l.group),e.push({bee:l,kind:"fly",sp:c})}const o=n(1,5,1.2);return o.group.position.set(0,.012,0),{bees:e,crawler:o}}function xx(i,t){const e=Ji.meadow,n=me(20261225),s=new br;s.name="meadow",s.background=new rt(.05,.07,.12),s.fog=new Do(new rt(...e.fogColor),e.fogDensity);const r=q_(i,e);s.environment=r,s.environmentIntensity=.82;const o=r0(e,600);s.add(o),s.add($_()),s.add(Z_());const a=new P(...ts),c=new mr(new rt(...e.sunLight),e.sunIntensity);c.position.copy(a).multiplyScalar(45).add(new P(0,0,-3)),c.target.position.set(0,0,-3),s.add(c.target),c.castShadow=!0,c.shadow.mapSize.set(2048,2048);const l=c.shadow.camera;l.left=-13,l.right=13,l.top=15,l.bottom=-10,l.near=2,l.far=110,c.shadow.bias=-6e-4,c.shadow.normalBias=.022,c.shadow.autoUpdate=!1,c.shadow.needsUpdate=!0,s.add(c);const u=new jh(new rt(...e.hemiSky),new rt(...e.hemiGround),e.hemiIntensity);s.add(u);const h=new mr(new rt(1,.62,.36),.34);h.position.set(8,5,16),s.add(h),t.ground.map.repeat.set(44,44),t.ground.normalMap.repeat.set(44,44);const f=new ci(260,260,150,150);f.rotateX(-Math.PI/2);const d=f.attributes.position,g=new Float32Array(d.count*3);for(let et=0;et<d.count;et++){const G=d.getX(et),O=d.getZ(et);d.setY(et,we(G,O));const J=Math.hypot(G,O+2),q=.5+.5*Math.sin(G*.21+O*.17+Math.sin(G*.07)*2),ct=ie(1-J/55,.15,1);g[et*3]=.86+.2*q+.22*(1-ct),g[et*3+1]=.94+.1*q+.05*(1-ct),g[et*3+2]=.74+.1*q}f.setAttribute("color",new He(g,3)),f.computeVertexNormals();const v=new Ee({map:t.ground.map,normalMap:t.ground.normalMap,normalScale:new lt(1.1,1.1),vertexColors:!0,roughness:.96,metalness:0,envMapIntensity:.25}),m=new Gt(f,v);m.receiveShadow=!0,m.name="terrain",s.add(m);const p=mx(t,n);s.add(p.mesh);const M=gx(t,n);s.add(M.group),s.add(vx(t));const x=lx({tex:t,seed:7});s.add(x.group);const _={petal:(()=>{const et=new Pe({vertexColors:!0,roughness:.58,side:pe,sheen:.55,sheenColor:new rt(1,.78,.55),sheenRoughness:.45,envMapIntensity:.42});return Gn(et,{wind:"inst",windAmp:.035,windSpan:.75,windFreq:1.25,translucency:.62,transColor:new rt(.86,.86,.5),key:"wildflower"}),et})(),green:(()=>{const et=new Ee({vertexColors:!0,roughness:.62,side:pe,envMapIntensity:.35});return Gn(et,{wind:"inst",windAmp:.035,windSpan:.75,windFreq:1.25,translucency:.62,transColor:new rt(.86,.86,.5),key:"wildflower"}),et})()},b=(et,G,O,J=!1)=>{et.forEach(({geo:q,items:ct},ht)=>{if(!ct.length)return;const bt=Si(q,G,ct,{cast:J,receive:!0,name:O+"-"+ht});s.add(bt)})};{const et=[La(0,3).geometry,La(1,5).geometry,La(2,8).geometry],G=ro({variants:et,counts:[92,42,26],rect:E_,rng:n,minR:.52,name:"poppies",scale:[1.02,1.34],colors:[[1,.96,.94],[1.04,.99,.9],[1,.98,1]]});b(G,_.petal,"poppies")}{const et=[Ia(0,2).geometry,Ia(1,4).geometry,Ia(2,6).geometry],G=ro({variants:et,counts:[56,46,42],rect:T_,rng:n,minR:.52,name:"cosmos",scale:[.98,1.28],colors:[[1,.98,1],[1.02,.96,1.02],[1,.99,.96]]});b(G,_.petal,"cosmos")}{const et=[Vu(0,4).geometry,Vu(1,6).geometry],G=ro({variants:et,counts:[104,72],rect:A_,rng:n,avoidLav:!1,minR:.25,name:"daisies",scale:[1,1.36],colors:[[1,.99,.96],[1,.94,.85]]});b(G,_.petal,"daisies")}{const et=[Wu(0,3).geometry,Wu(1,7).geometry],G=ro({variants:et,counts:[180,110],rect:C_,rng:n,minR:.3,name:"clover",scale:[.95,1.36],colors:[[1,.95,.98],[1,.99,.95]]});b(G,_.petal,"clover")}{const et=[Xu(1).geometry,Xu(2).geometry],G=[[],[]];for(let O=0;O<170;O++){const J=n.range(io.xMin,io.xMax),q=n.range(io.zMin,io.zMax);if(dl(J,q,.1)&&n()>.25||Math.hypot(J-Ue.x,q-Ue.z)<.4)continue;const ct=n.range(.78,1.12),ht=.82+n()*.32;G[O%2].push({x:J,y:we(J,q)-.01,z:q,ry:n()*6.283,rx:n.range(-.08,.08),rz:n.range(-.08,.08),s:ct,c:[ht*1.04,ht,ht*.82]})}et.forEach((O,J)=>{if(G[J].length){const q=Si(O,_.green,G[J],{receive:!0,name:"foxtail-"+J});s.add(q)}})}{const et=[Da(0,11).geometry,Da(1,13).geometry,Da(2,17).geometry],G=[[],[],[]],O=8,J=6,q=(vi.xMax-vi.xMin)/O,ct=(vi.zMax-vi.zMin)/J;let ht=0;for(let xt=0;xt<J;xt++)for(let Et=0;Et<O;Et++){if(n()<.08)continue;const Ht=vi.xMin+(Et+.5+n.range(-.36,.36))*q,N=vi.zMin+(xt+.5+n.range(-.36,.36))*ct,he=ht++%3,Ot=.92+n()*.22,zt=.86+n()*.25;G[he].push({x:Ht,y:we(Ht,N)-.02,z:N,ry:n.range(-.42,.14),rx:n.range(-.04,.04),rz:n.range(-.05,.05),s:Ot,c:[zt*1.03,zt,zt*.95]})}const bt=[[-2.8,-6.6,1,.92],[-5.2,-8.4,2,.86],[-1.9,-9.4,0,.9],[-7.6,-7.4,0,.84],[-10.2,-11.8,2,.9],[-4.2,-12.8,1,.88],[14.4,-5.6,1,.86],[15.8,-8.6,0,.84],[-13.5,-8.2,1,.88],[8.8,-5,2,.82]];for(const[xt,Et,Ht,N]of bt)G[Ht].push({x:xt,y:we(xt,Et)-.02,z:Et,ry:n.range(-.38,.08),s:N,c:[1,.98,.94]});et.forEach((xt,Et)=>{if(G[Et].length){const Ht=Si(xt,_.green,G[Et],{cast:!1,receive:!0,name:"field-sunflowers-"+Et});s.add(Ht)}})}const{bees:w,crawler:E}=_x(t,s);x.headGroup.add(E.group);const A=[],S=[{kind:"cabbage",map:t.butterflyCabbage,c:[1.4,we(1.4,5.2)+1.15,5.2],ax:2,ay:.32,az:1.5,w:.31,ph:.3,flap:5.8,size:.054,seed:1},{kind:"monarch",map:t.butterflyMonarch,c:[-2.5,we(-2.5,.2)+1.3,.2],ax:1.7,ay:.36,az:1.25,w:.27,ph:2.4,flap:4.9,size:.058,seed:2},{kind:"blue",map:t.butterflyBlue,c:[4.8,we(4.8,-8.2)+2.25,-8.2],ax:2.3,ay:.4,az:1.6,w:.36,ph:4.6,flap:6.4,size:.055,seed:3},{kind:"cabbage",map:t.butterflyCabbage,c:[-5.2,we(-5.2,5.8)+1.35,5.8],ax:1.6,ay:.25,az:1.8,w:.24,ph:1.3,flap:6,size:.05,seed:4}];for(const et of S){const G=px({map:et.map,kind:et.kind,size:et.size,seed:et.seed});G.group.traverse(O=>{O.isMesh&&(O.frustumCulled=!1,O.castShadow=!1)}),s.add(G.group),A.push({b:G,sp:et})}const y=bo({count:900,area:{x0:-8.5,x1:10,y0:.25,y1:4,z0:-8,z1:12},color:16769704,color2:16760430,color3:16774108,worldSize:.0023,sizeVar:[.4,1.6],opacity:.9,seed:21,drift:.55,near:.1,far:15,twinkle:1.2,hard:2,ring:.5,additive:!0});s.add(y);const R=new Float32Array(450);for(let et=0;et<150;et++){const G=n()*6.283,O=Math.sqrt(n())*.24,J=n.range(-.08,.22);R[et*3]=Yi[0]+Math.cos(G)*O,R[et*3+1]=Yi[1]+J,R[et*3+2]=Yi[2]+Math.sin(G)*O+.05}const D=bo({positions:R,count:150,color:16764792,color2:16770216,color3:16777215,worldSize:.00125,sizeVar:[.35,1.25],opacity:.9,seed:33,drift:.035,near:.015,far:2.2,twinkle:.8,hard:2,additive:!0,bokehMax:22});s.add(D),s.add(ex({count:8,color:16761468,opacity:.15,seed:5}));const U=et=>new P(et[0],et[1],et[2]),B={heroHead:U(Un.heroHead),heroDisc:U(Un.heroDisc),heroPetal:U(Un.heroPetal),heroFloret:U(Un.heroFloret),lavender:U(Un.lavender),lavenderNear:U(Un.lavenderNear),poppy:U(Un.poppy),cosmos:U(Un.cosmos),sunflowerField:U(Un.sunflowerField),mountain:U(Un.mountain)},V=new P,z=new P,K=new P,X=et=>{if(et==="beeFriend")return E.group.getWorldPosition(new P);if(et==="heroFront")return new P(...ce({fwd:.02,up:.02}));const G=B[et];return Array.isArray(G)?new P(G[0],G[1],G[2]):G.clone()},st=(et,G)=>{const O=et.sp,J=O.w,q=O.ph;return V.set(O.c[0]+Math.cos(G*J+q)*O.ax+Math.cos(G*J*2.3+q*1.7)*O.ax*.22,O.c[1]+Math.sin(G*J*1.7+q*.6)*O.ay+Math.sin(G*J*3.1+q)*O.ay*.18,O.c[2]+Math.sin(G*J+q)*O.az+Math.sin(G*J*2.1+q*.7)*O.az*.25),V},ft=(et,G)=>{const O=et.sp,J=O.w,q=O.ph;return V.set(O.c[0]+Math.cos(G*J+q)*O.ax+Math.cos(G*J*2.7+q)*O.ax*.28,O.c[1]+Math.sin(G*J*1.9+q*.8)*O.ay+Math.sin(G*J*4.1+q)*.07,O.c[2]+Math.sin(G*J+q+.5)*O.az+Math.sin(G*J*2.2+q)*O.az*.3)};let ut={grass:p.count,lavender:M.counts};const At=(et,G,O)=>{o.material.uniforms.uTime.value=et,x.update(et);const J=-2.42+.22*Math.sin(et*.1),q=.098+.0038*Math.sin(et*.21),ct=Math.cos(J)*q,ht=Math.sin(J)*q,bt=.004+.036*Math.sqrt(Math.max(0,1-Math.pow(q/.108,2)));E.group.position.set(ct,bt+.0028+5e-4*Math.sin(et*5),ht),E.group.rotation.set(.04*Math.sin(et*.8),-J+.45+.18*Math.sin(et*.27),0,"YXZ"),E.update(et,{mode:"crawl"});for(const xt of w){const Et=st(xt,et).clone(),Ht=st(xt,et+.03).clone();xt.bee.group.position.copy(Et),K.copy(Et).add(z.subVectors(Ht,Et).multiplyScalar(12)),xt.bee.group.lookAt(K),xt.bee.group.rotateZ(Math.sin(et*xt.sp.w+xt.sp.ph)*.22),xt.bee.update(et,{mode:"fly",speed:xt.sp.sp,seedPhase:xt.sp.ph})}for(const xt of A){const Et=ft(xt,et).clone(),Ht=ft(xt,et+.03).clone();xt.b.group.position.copy(Et),K.copy(Et).add(z.subVectors(Ht,Et).multiplyScalar(10)),xt.b.group.lookAt(K),xt.b.group.rotateZ(Math.sin(et*xt.sp.w*2+xt.sp.ph)*.24),xt.b.update(et,{flapHz:xt.sp.flap,glide:.25+.22*Math.sin(et*.7+xt.sp.ph)})}};return At(0),{scene:s,envMap:r,hero:x,sky:o,sun:c,hemi:u,update:At,getAnchor:X,staticAnchors:B,stats:{...ut,pollenMotes:900,heroMotes:150,bees:w.length+1,butterflies:A.length,sunflowers:54}}}const An=.00345,Vi=82e-5,Re={x:0,y:.062,rx:.021,ry:.028},sr=new De,$u=new rt;function Mx(){const i=[{r:An-Vi,z:-.0115,c:[.22,.16,.095]},{r:An-Vi,z:-.001,c:[.52,.43,.31]},{r:An-Vi*.9,z:3e-4,c:[.8,.73,.6]},{r:An-Vi*.56,z:.0011,c:[.98,.93,.84]},{r:An*1.012,z:92e-5,c:[.88,.8,.67]},{r:An*1.03,z:-.0018,c:[.24,.17,.1]}],t=[],e=[],n=[],s=[],r=6;for(let a=0;a<i.length-1;a++){const c=i[a],l=i[a+1];for(let u=0;u<r;u++){const h=u/r*Math.PI*2+Math.PI/6,f=(u+1)/r*Math.PI*2+Math.PI/6,d=[Math.cos(h),Math.sin(h)],g=[Math.cos(f),Math.sin(f)],v=[d[0]*c.r,d[1]*c.r,c.z],m=[g[0]*c.r,g[1]*c.r,c.z],p=[g[0]*l.r,g[1]*l.r,l.z],M=[d[0]*l.r,d[1]*l.r,l.z],x=t.length/3;t.push(...v,...m,...p,...M),e.push(...c.c,...c.c,...l.c,...l.c),n.push(u/r,a/4,(u+1)/r,a/4,(u+1)/r,(a+1)/4,u/r,(a+1)/4),s.push(x,x+2,x+1,x,x+3,x+2)}}const o=new se;return o.setAttribute("position",new Ct(t,3)),o.setAttribute("color",new Ct(e,3)),o.setAttribute("uv",new Ct(n,2)),o.setIndex(s),o.computeVertexNormals(),o}function Fa(i=22,t=5,e="honey"){const n=[],s=[],r=[],o=[],a=e==="honey"?{center:[1,.94,.78],mid:[.96,.76,.46],rim:[.38,.19,.06]}:e==="wax"?{center:[.98,.94,.85],mid:[.92,.86,.74],rim:[.55,.45,.31]}:{center:[1,.93,.7],mid:[.94,.76,.4],rim:[.5,.3,.1]},c=h=>e==="honey"?Math.pow(1-Math.pow(h,5),.62):Math.pow(1-Math.pow(h,2.4),.9),l=h=>{const f=ie(h/.92,0,1);return f<.56?Zt(a.center,a.mid,Qt(0,.56,f)):Zt(a.mid,a.rim,Qt(.56,1,f))};n.push(0,0,c(0)),s.push(...a.center),r.push(.5,.5);for(let h=1;h<=t;h++){const f=h===t?.997:.94*Math.pow(h/t,1);for(let d=0;d<i;d++){const g=d/i*Math.PI*2,v=Math.cos(g)*f*.5+.5,m=Math.sin(g)*f*.5+.5;n.push(Math.cos(g)*f,Math.sin(g)*f,c(f));const p=l(f);s.push(...p),r.push(v,m)}}for(let h=0;h<i;h++)o.push(0,1+h,1+(h+1)%i);for(let h=0;h<t-1;h++){const f=1+h*i,d=1+(h+1)*i;for(let g=0;g<i;g++){const v=f+g,m=f+(g+1)%i,p=d+g,M=d+(g+1)%i;o.push(v,p,m,m,p,M)}}const u=new se;return u.setAttribute("position",new Ct(n,3)),u.setAttribute("color",new Ct(s,3)),u.setAttribute("uv",new Ct(r,2)),u.setIndex(o),u.computeVertexNormals(),u}function yx(){const i=[],t=[],e=[],n=(An-Vi)*1.06;i.push(0,0,0),t.push(.11,.065,.033);for(let r=0;r<6;r++){const o=r/6*Math.PI*2+Math.PI/6;i.push(Math.cos(o)*n,Math.sin(o)*n,0),t.push(.32,.21,.11)}for(let r=0;r<6;r++)e.push(0,1+r,1+(r+1)%6);const s=new se;return s.setAttribute("position",new Ct(i,3)),s.setAttribute("color",new Ct(t,3)),s.setIndex(e),s.computeVertexNormals(),s.setAttribute("uv",new Ct(new Float32Array(i.length/3*2),2)),s}const Sx=(i,t)=>Math.abs(i)<.17&&Math.abs(t)<.152,Oa={honey:[[.024,-.031,.023,.023],[-.028,-.024,.021,.019],[.047,.012,.017,.021],[-.055,.027,.016,.02],[-.061,-.058,.021,.017],[.006,-.079,.027,.014],[.072,-.047,.018,.019],[-.085,-.008,.017,.018]],pollen:[[0,-.004,.0125,.011],[.034,.017,.012,.011],[-.034,.003,.011,.01],[-.02,-.06,.011,.009],[.058,-.021,.01,.011]],brood:[[-.034,-.08,.03,.022],[.054,-.06,.025,.023],[-.078,.004,.022,.028],[.082,-.082,.021,.019],[0,-.106,.03,.017]]},za=(i,t,e)=>((i-e[0])/e[2])**2+((t-e[1])/e[3])**2;function wx(i,t){const e=Ji.hive,n=me(413),s=new br;s.name="hive",s.background=new rt(.009,.0045,.002),s.fog=new Do(new rt(...e.fogColor),e.fogDensity);const r=Y_(i);s.environment=r,s.environmentIntensity=.95;const o=new mr(new rt(1,.88,.74),1.25);o.position.set(.11,.21,.27),o.target.position.set(0,.01,0),s.add(o.target),o.castShadow=!0,o.shadow.mapSize.set(2048,2048);const a=o.shadow.camera;a.left=-.19,a.right=.19,a.top=.2,a.bottom=-.19,a.near=.02,a.far=.8,o.shadow.bias=-6e-4,o.shadow.normalBias=.001,o.shadow.radius=2.4,o.shadow.autoUpdate=!1,o.shadow.needsUpdate=!0,s.add(o);const c=new mr(new rt(.6,.72,1),.3);c.position.set(-.25,-.12,.22),c.target.position.set(0,0,0),s.add(c.target),s.add(c);const l=new mr(new rt(1,.58,.28),.55);l.position.set(-.12,.24,-.12),l.target.position.set(0,0,0),s.add(l.target),s.add(l);const u=new jh(new rt(1,.62,.3),new rt(.1,.045,.02),.18);s.add(u);const h=new a_(new rt(1,.72,.36),.018,.45,2);h.position.set(0,.062,.078),s.add(h);const f=Mx(),d=Fa(22,5,"honey"),g=Fa(18,4,"wax"),v=Fa(16,4,"pollen"),m=yx(),p=new zo(1,0),M=new Pe({map:t.wax.map,normalMap:t.wax.normalMap,normalScale:new lt(.8,.8),vertexColors:!0,roughness:.42,metalness:0,clearcoat:.2,clearcoatRoughness:.42,envMapIntensity:.62,side:pe});M.color.setRGB(.96,.93,.86);const x=new Pe({vertexColors:!0,roughness:.035,metalness:0,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:2.7,emissive:new rt(1,.25,.02),emissiveIntensity:.075,side:Wn}),_=new Pe({map:t.wax.map,normalMap:t.wax.normalMap,normalScale:new lt(.6,.6),vertexColors:!0,roughness:.44,metalness:0,clearcoat:.2,clearcoatRoughness:.38,sheen:.28,sheenColor:new rt(1,.86,.64),envMapIntensity:.48}),b=new Ee({vertexColors:!0,roughness:.9,metalness:0,envMapIntensity:.22}),w=new Ee({vertexColors:!0,roughness:.86,metalness:0,envMapIntensity:.2}),E=new Pe({color:16777215,roughness:.34,metalness:0,clearcoat:.55,clearcoatRoughness:.3,sheen:.6,sheenColor:new rt(1,.95,.82),envMapIntensity:.9}),A=new Ee({color:16777215,roughness:.82,metalness:0,envMapIntensity:.25,flatShading:!0}),S={rims:[],honey:[],capped:[],broodCap:[],pollen:[],back:[],larva:[],granules:[]},y=[[.96,.5,.055],[.84,.36,.035],[1,.6,.1],[.76,.28,.03],[.92,.44,.05],[1,.68,.19],[.86,.39,.04],[1,.55,.07]],R=[[.84,.7,.45],[.76,.6,.36],[.9,.78,.55],[.7,.53,.31],[.82,.68,.43],[.75,.59,.35]],D=[[.8,.62,.34],[.72,.53,.28],[.86,.69,.4],[.66,.47,.25]],U=[[1,.66,.09],[1,.5,.06],[.9,.32,.04],[1,.78,.2],[.82,.44,.08],[.95,.57,.05]],B=An-Vi*.5,V=An-Vi*.52;let z=0;const K=36,X=32;for(let tt=-X;tt<=X;tt++)for(let wt=-K;wt<=K;wt++){const j=Math.sqrt(3)*An*(wt+tt/2),at=1.5*An*tt;if(!Sx(j,at))continue;const Pt=(j-Re.x)/Re.rx,Rt=(at-Re.y)/Re.ry;if(Pt*Pt+Rt*Rt<1)continue;z++;const dt=.86+n()*.17;S.rims.push({x:j,y:at,z:0,rz:n.range(-.008,.008),sx:1+n.range(-.007,.007),sy:1+n.range(-.007,.007),sz:1+n.range(-.05,.05),c:[dt,dt*.965,dt*.9]});let Bt="empty",Lt=1e9;for(const F of Oa.honey)Lt=Math.min(Lt,za(j,at,F));if(j>.001&&j<.055&&at>-.054&&at<-.018)Bt=n()<.92?"honey":"capped";else if(Lt<1)Bt=n()<.86?"honey":"capped";else if(Oa.pollen.some(F=>za(j,at,F)<1))Bt="pollen";else if(Oa.brood.some(F=>za(j,at,F)<1))Bt=n()<.36?"larva":"broodCap";else{const F=.5+.28*Math.sin(j*78+1.3)*Math.cos(at*64-.4)+.22*Math.sin(j*141+at*97);Bt=F>.6?"capped":F>.42?"empty":F>.27?"honey":F>.19?"pollen":"capped"}if(Bt==="honey"){const F=n()>.26,pt=F?7e-4+n()*5e-4:9e-4+n()*6e-4,Z=F?-55e-5-n()*4e-4:-.003-n()*.0016,it=y[n.int(0,y.length-1)],vt=.9+n()*.18;S.honey.push({x:j,y:at,z:Z,rz:n()*6.283,sx:B*(1+n.range(-.012,.01)),sy:B*(1+n.range(-.012,.01)),sz:pt,c:[it[0]*vt,it[1]*vt,it[2]*vt]})}else if(Bt==="capped"){const F=5e-4+n()*45e-5,pt=R[n.int(0,R.length-1)],Z=.9+n()*.18;S.capped.push({x:j,y:at,z:1e-4,rz:n()*6.283,sx:V*(1+n.range(-.01,.008)),sy:V*(1+n.range(-.01,.008)),sz:F,c:[pt[0]*Z,pt[1]*Z,pt[2]*Z]})}else if(Bt==="broodCap"){const F=65e-5+n()*55e-5,pt=D[n.int(0,D.length-1)],Z=.9+n()*.18;S.broodCap.push({x:j,y:at,z:12e-5,rz:n()*6.283,sx:V*(1+n.range(-.01,.008)),sy:V*(1+n.range(-.01,.008)),sz:F,c:[pt[0]*Z,pt[1]*Z,pt[2]*Z]})}else if(Bt==="pollen"){const F=7e-4+n()*5e-4,pt=U[n.int(0,U.length-1)],Z=.82+n()*.24;S.pollen.push({x:j,y:at,z:-15e-5,rz:n()*6.283,sx:V,sy:V,sz:F,c:[pt[0]*Z,pt[1]*Z,pt[2]*Z]});const it=36;for(let vt=0;vt<it;vt++){const St=n()*6.283,Vt=Math.sqrt(n())*V*.86,de=23e-5+n()*17e-5,Oe=Vt/V,re=-15e-5+F*Math.pow(Math.max(0,1-Math.pow(Oe,2.4)),.9)+de*.25,$e=U[n.int(0,U.length-1)],rn=.66+n()*.42;S.granules.push({x:j+Math.cos(St)*Vt,y:at+Math.sin(St)*Vt,z:re,rx:n()*6,ry:n()*6,rz:n()*6,sx:de*(.85+n()*.4),sy:de*(.82+n()*.35),sz:de*(.7+n()*.3),c:[$e[0]*rn,$e[1]*rn,$e[2]*rn]})}S.back.push({x:j,y:at,z:-.0115+.0014,rz:0,sx:1,sy:1,sz:1})}else if(Bt==="larva"){S.back.push({x:j,y:at,z:-.0115+.0014,rz:0,sx:1,sy:1,sz:1});const F=.86+n()*.18;S.larva.push({x:j,y:at,z:-.006-n()*.0012,rz:n.range(.4,3.4),sx:1,sy:1,sz:1,c:[F*1,F*.95,F*.84]})}else S.back.push({x:j,y:at,z:-.0115+.0012,rz:0,sx:1,sy:1,sz:1})}const st=(tt,wt,j,at,{cast:Pt=!1,receive:Rt=!0}={})=>{const dt=new Gh(tt,wt,j.length);dt.name=at,dt.frustumCulled=!1;for(let Bt=0;Bt<j.length;Bt++){const Lt=j[Bt];sr.position.set(Lt.x,Lt.y,Lt.z),sr.rotation.set(Lt.rx||0,Lt.ry||0,Lt.rz||0),sr.scale.set(Lt.sx??Lt.s??1,Lt.sy??Lt.s??1,Lt.sz??Lt.s??1),sr.updateMatrix(),dt.setMatrixAt(Bt,sr.matrix),Lt.c&&($u.setRGB(Lt.c[0],Lt.c[1],Lt.c[2]),dt.setColorAt(Bt,$u))}return dt.instanceMatrix.needsUpdate=!0,dt.instanceColor&&(dt.instanceColor.needsUpdate=!0),dt.castShadow=Pt,dt.receiveShadow=Rt,dt},ft=new Te;ft.name="comb",s.add(ft),ft.add(st(f,M,S.rims,"cell-rims",{cast:!0,receive:!0})),ft.add(st(d,x,S.honey,"honey",{cast:!1,receive:!0})),ft.add(st(g,_,S.capped,"capped-honey",{cast:!0,receive:!0})),ft.add(st(g,_,S.broodCap,"capped-brood",{cast:!0,receive:!0})),ft.add(st(v,b,S.pollen,"pollen",{cast:!1,receive:!0})),ft.add(st(m,w,S.back,"cell-backs",{cast:!1,receive:!0})),ft.add(st(p,A,S.granules,"pollen-granules",{cast:!1,receive:!0}));const ut=new hl(.00128,68e-5,8,14,Math.PI*1.5);ut.scale(1,1,.82),ut.computeVertexNormals(),S.larva.length&&ft.add(st(ut,E,S.larva,"larvae",{cast:!1,receive:!0}));const At=new Gt(new ci(.44,.4),new Ee({color:1707784,roughness:.92,metalness:0}));At.position.set(0,.01,-.22),At.scale.set(1.25,1.25,1),ft.add(At);const et=new Ee({map:t.bark.map,normalMap:t.bark.normalMap,roughness:.82,envMapIntensity:.35});et.color.setRGB(1.25,.95,.62);const G=[[.196,.01,.198,.36,-.008,.03],[-.196,.01,.198,.36,-.008,.03],[0,.178,.4,.034,-.008,.03],[0,-.158,.4,.034,-.008,.03]];for(const[tt,wt,j,at,Pt,Rt]of G){const dt=new Gt(new Ws(j,at,Rt),et);dt.position.set(tt,wt,Pt),ft.add(dt)}const O=new Pe({map:t.wax.map,normalMap:t.wax.normalMap,normalScale:new lt(.8,.8),roughness:.42,color:14728330,clearcoat:.22,envMapIntensity:.6}),q=new Uo(Re.x,Re.y,Re.rx+6e-4,Re.ry+6e-4,0,Math.PI*2,!1,0).getPoints(56).map(tt=>new P(tt.x,tt.y,.0018)),ct=new Gt(new ws(new qi(q,!0),72,.0026,10,!0),O);ct.castShadow=!0,s.add(ct);const ht=new ul(1,1.82,56,1),bt=new Gt(ht,new Ee({map:t.wax.map,color:6965800,roughness:.68,metalness:0,envMapIntensity:.3}));bt.scale.set(Re.rx+8e-4,Re.ry+8e-4,1),bt.position.set(Re.x,Re.y,-.0026),s.add(bt);const xt=new qs(.024,.024,.092,32,1,!0);xt.rotateX(Math.PI/2),xt.scale(1,1.3,1);const Et=new Ee({color:5912601,roughness:.72,side:qe,emissive:new rt(.36,.16,.04),emissiveIntensity:.35}),Ht=new Gt(xt,Et);Ht.position.set(Re.x,Re.y,-.048),s.add(Ht);const N=new Te;N.position.set(Re.x,Re.y,-.095),s.add(N);const he=(tt,wt,j)=>{const at=new Gt(new No(1,44),new oi({color:new rt(...wt),fog:!1}));return at.scale.set(tt[0],tt[1],1),at.position.z=j,at};N.add(he([.036,.046,1],[3.4,2.2,1],0)),N.add(he([.026,.034,1],[7.8,5,2.2],.001)),N.add(he([.013,.019,1],[17,12,6],.002));const Ot=(()=>{const tt=new se,wt=[[0,0,0],[.0042,.0012,3e-4],[.0018,.003,6e-4],[8e-4,6e-4,9e-4]],j=[0,1,2,0,2,3,0,3,1,1,3,2];return tt.setAttribute("position",new Ct(wt.flat(),3)),tt.setIndex(j),tt.computeVertexNormals(),tt.setAttribute("uv",new Ct([0,0,1,0,1,.5,0,.3],2)),tt})(),zt=new Ee({color:13805672,roughness:.55,metalness:0,side:pe,envMapIntensity:.5}),Mt=[];for(let tt=0;tt<70;tt++){const wt=n.range(-.15,.15),j=n.range(-.13,.14);((wt-Re.x)/(Re.rx+.02))**2+((j-Re.y)/(Re.ry+.02))**2<1||Mt.push({x:wt,y:j,z:.0017,rx:n()*3,ry:n()*3,rz:n()*6,s:n.range(.3,.7)})}s.add(st(Ot,zt,Mt,"wax-flakes",{cast:!1,receive:!0}));const kt=(tt,wt,j)=>{const at=u0({tex:t.beeWing,seed:wt,variant:tt,scale:j});return at.group.traverse(Pt=>{Pt.isMesh&&(Pt.frustumCulled=!1)}),at},yt=(tt,wt,j,at=.0079,Pt=Math.PI)=>{const Rt=new Te;Rt.position.set(wt,j,at);const dt=new Te;return dt.rotation.x=Math.PI/2,dt.add(tt.group),Rt.add(dt),s.add(Rt),{mount:Rt,tilt:dt,bee:tt}},L=yt(kt(1,3,1.06),.032,-.033),T=yt(kt(0,7,1),-.046,-.03,.0079,Math.PI),W=yt(kt(2,11,.98),.064,-.006,.0079,.6),nt=yt(kt(0,15,1),-.06,.038,.0079,-2.2),ot=bo({count:150,area:{x0:-.09,x1:.09,y0:-.06,y1:.11,z0:.004,z1:.1},color:16766346,color2:16757850,color3:16773840,worldSize:4e-4,sizeVar:[.4,1.6],opacity:.8,seed:61,drift:.004,near:.006,far:.25,twinkle:1.4,hard:2,additive:!0,bokehMax:16});s.add(ot);const Q={hiveHoney:new P(.024,-.032,.0026),hiveHoney2:new P(-.028,-.024,.0026),honeyFinal:new P(.006,-.031,.003),hiveEntrance:new P(0,.062,-.004)},It=tt=>{if(tt==="hiveBee"){const wt=new P;return L.mount.getWorldPosition(wt),wt.z+=.004,wt}if(tt==="hiveWalker"){const wt=new P;return T.mount.getWorldPosition(wt),wt.z+=.004,wt}return Q[tt]?Q[tt].clone():new P},gt=tt=>{{const Pt=.032+.0048*Math.cos(tt*2.6),Rt=-.033+.0031*Math.sin(2*2.6*tt)*.85,dt=-.0048*2.6*Math.sin(tt*2.6),Bt=2*.0031*2.6*Math.cos(2*2.6*tt)*.85,Lt=Math.atan2(dt,-Bt);L.mount.position.set(Pt+Math.sin(tt*13*6.2832)*1e-4,Rt,.0079+Math.abs(Math.sin(tt*2.6))*4e-4),L.mount.rotation.z=Lt+Math.sin(tt*13*6.2832)*.04,L.tilt.rotation.x=Math.PI/2+Math.sin(tt*2*2.6)*.055,L.bee.update(tt,{mode:"crawl"})}{const wt=tt*.0075%1,j=-.056+wt*.021+Math.sin(tt*.5)*.0012,at=-.034+wt*.018;T.mount.position.set(j,at,.0078),T.mount.rotation.z=Math.atan2(.021,-.018)+Math.sin(tt*1.1)*.3,T.tilt.rotation.x=Math.PI/2+Math.sin(tt*1.6)*.04,T.bee.update(tt,{mode:"crawl"})}[[W,.064,-.006],[nt,-.06,.038]].forEach(([wt,j,at],Pt)=>{const Rt=tt*.9+Pt*2.3;wt.mount.position.set(j+Math.sin(Rt)*6e-4,at+Math.sin(Rt*.7)*5e-4,.0079+Math.sin(Rt*1.3)*4e-4),wt.mount.rotation.z=(Pt===0?.6:-2.2)+Math.sin(Rt)*.15,wt.tilt.rotation.x=Math.PI/2+.06*Math.sin(Rt*1.5),wt.bee.update(tt,{mode:"crawl"})})};return gt(0),{scene:s,envMap:r,update:gt,getAnchor:It,anchors:Q,stats:{cells:z,honey:S.honey.length,capped:S.capped.length,broodCap:S.broodCap.length,pollen:S.pollen.length,larvae:S.larva.length,granules:S.granules.length,rims:S.rims.length}}}function bx(){let i=null,t=null,e=null,n=null,s=null,r=[],o=null,a=null,c=[],l=null,u=!1,h="meadow";const f={hive:{wind:.06,windF:300,pad:.05,padF:[110,164.8,220,329.6],hum:.065,humF:[146.8,220,293.7],birds:0,buzz:.015,buzzF:196,cricket:0},meadow:{wind:.2,windF:560,pad:.038,padF:[130.8,196,261.6,392],hum:.012,humF:[146.8,220,293.7],birds:.8,buzz:.02,buzzF:214,cricket:.12},sunflower:{wind:.14,windF:480,pad:.042,padF:[123.5,185,261.6,370],hum:.01,humF:[146.8,220,293.7],birds:.55,buzz:.03,buzzF:228,cricket:.1},honey:{wind:.05,windF:280,pad:.05,padF:[110,164.8,246.9,329.6],hum:.06,humF:[146.8,220,293.7],birds:0,buzz:.012,buzzF:205,cricket:0}};function d(x=4){const _=Math.floor(i.sampleRate*x),b=i.createBuffer(1,_,i.sampleRate),w=b.getChannelData(0);let E=0,A=0,S=0;for(let R=0;R<_;R++){const D=Math.random()*2-1;E=.997*E+D*.1,A=.963*A+D*.28,S=.57*S+D*.9,w[R]=(E+A+S+D*.18)*.16}const y=Math.floor(i.sampleRate*.08);for(let R=0;R<y;R++){const D=R/y;w[R]=w[R]*D+w[_-y+R]*(1-D)}return b}function g(){if(i)return;const x=window.AudioContext||window.webkitAudioContext;i=new x,t=i.createGain(),t.gain.value=0,t.connect(i.destination);const _=i.createBufferSource();_.buffer=d(5),_.loop=!0,n=i.createBiquadFilter(),n.type="lowpass",n.frequency.value=500,n.Q.value=.55,e=i.createGain(),e.gain.value=.15,_.connect(n),n.connect(e),e.connect(t),_.start();const b=i.createOscillator();b.frequency.value=.08;const w=i.createGain();w.gain.value=190,b.connect(w),w.connect(n.frequency),b.start();const E=i.createOscillator();E.frequency.value=.11;const A=i.createGain();A.gain.value=.06,E.connect(A),A.connect(e.gain),E.start(),s=i.createGain(),s.gain.value=.04,s.connect(t),[130.8,196,261.6,392].forEach((R,D)=>{const U=i.createOscillator();U.type=D===1?"triangle":"sine",U.frequency.value=R;const B=i.createGain();B.gain.value=D===2?.3:.42;const V=i.createOscillator();V.frequency.value=.07+D*.045;const z=i.createGain();z.gain.value=R*.003,V.connect(z),z.connect(U.frequency),V.start(),U.connect(B),B.connect(s),U.start(),r.push(U),r.push({g:B})}),o=i.createGain(),o.gain.value=.01;const S=i.createBiquadFilter();S.type="lowpass",S.frequency.value=620,S.Q.value=.7,o.connect(S),S.connect(t),[146.8,220,293.7].forEach((R,D)=>{const U=i.createOscillator();U.type=D===0?"sawtooth":"triangle",U.frequency.value=R;const B=i.createGain();B.gain.value=D===0?.26:.22;const V=i.createOscillator();V.frequency.value=3.1+D*1.37;const z=i.createGain();z.gain.value=2.2+D,V.connect(z),z.connect(U.frequency),V.start(),U.connect(B),B.connect(o),U.start()}),a=i.createGain(),a.gain.value=0;const y=i.createBiquadFilter();y.type="bandpass",y.frequency.value=430,y.Q.value=2.6,a.connect(y),y.connect(t),[1,2.006,3.01].forEach((R,D)=>{const U=i.createOscillator();U.type="sawtooth",U.frequency.value=214*R;const B=i.createGain();B.gain.value=D===0?.5:D===1?.22:.1;const V=i.createOscillator();V.type="sawtooth",V.frequency.value=27+D;const z=i.createGain();z.gain.value=1.6,V.connect(z),z.connect(U.frequency),V.start(),U.connect(B),B.connect(a),U.start(),c.push(U)}),l=setInterval(p,900)}function v({f0:x,f1:_,dur:b,type:w="sine",gain:E=.03,when:A=0}){const S=i.currentTime+A,y=i.createOscillator();y.type=w;const R=i.createGain();y.frequency.setValueAtTime(x,S),y.frequency.exponentialRampToValueAtTime(Math.max(30,_),S+b),R.gain.setValueAtTime(1e-4,S),R.gain.exponentialRampToValueAtTime(E,S+Math.min(.03,b*.3)),R.gain.exponentialRampToValueAtTime(1e-4,S+b),y.connect(R),R.connect(t),y.start(S),y.stop(S+b+.04)}function m(){const x=f[h];if(Math.random()<.6&&x.birds>.05){const _=2300+Math.random()*1900,b=2+Math.floor(Math.random()*4);for(let w=0;w<b;w++){const E=_*(.86+Math.random()*.4),A=E*(.72+Math.random()*.75);v({f0:E,f1:A,dur:.06+Math.random()*.1,type:"sine",gain:(.015+Math.random()*.014)*x.birds,when:w*(.09+Math.random()*.05)})}}else if(x.cricket>.05){const _=2+Math.floor(Math.random()*3);for(let b=0;b<_;b++)for(let w=0;w<4;w++)v({f0:4200+Math.random()*260,f1:3950,dur:.018,type:"triangle",gain:.008*x.cricket,when:b*.38+w*.034})}}function p(){!u||!i||Math.random()<.7&&m()}function M(x,_=1.2){const b=i.currentTime;e.gain.cancelScheduledValues(b),e.gain.linearRampToValueAtTime(x.wind,b+_),n.frequency.cancelScheduledValues(b),n.frequency.linearRampToValueAtTime(x.windF,b+_),s.gain.cancelScheduledValues(b),s.gain.linearRampToValueAtTime(x.pad,b+_),o.gain.cancelScheduledValues(b),o.gain.linearRampToValueAtTime(x.hum,b+_),a.gain.cancelScheduledValues(b),a.gain.linearRampToValueAtTime(x.buzz,b+_),r.filter(E=>E.frequency!==void 0).forEach((E,A)=>{x.padF[A]&&E.frequency.linearRampToValueAtTime(x.padF[A],b+_*1.2)}),c.forEach((E,A)=>{E.frequency.linearRampToValueAtTime(x.buzzF*[1,2.006,3.01][A],b+_)})}return{get enabled(){return u},async setEnabled(x){x?(g(),i.state==="suspended"&&await i.resume(),u=!0,M(f[h],1.4),t.gain.cancelScheduledValues(i.currentTime),t.gain.linearRampToValueAtTime(.9,i.currentTime+1.3)):i&&(u=!1,t.gain.cancelScheduledValues(i.currentTime),t.gain.linearRampToValueAtTime(1e-4,i.currentTime+.4))},setMode(x){h=f[x]?x:"meadow",i&&u&&M(f[h],1)},dispose(){if(l&&clearInterval(l),i)try{i.close()}catch{}i=null}}}const Kt=i=>document.getElementById(i),xe=new URLSearchParams(location.search),Ex=xe.get("freeze")==="1"||xe.get("still")==="1"||xe.get("ui")==="0",mo=xe.get("freeze")==="1",Tx=xe.get("skipintro")==="1"||xe.get("ui")==="0",Zi=xe.get("ui")!=="0",Ax=xe.get("adaptive")==="0"||xe.has("dpr"),Oc=xe.get("vision")==="natural"?"natural":"compound",pl=xe.get("labels")!=="0"&&Zi,h0=xe.has("chapter")?So(xe.get("chapter")):0,Cx=xe.has("p")||xe.has("t"),f0=xe.has("p")?Ae(parseFloat(xe.get("p"))||0,0,1):0,zc=xe.has("t")&&parseFloat(xe.get("t"))||0;xe.has("p")&&xe.has("t");const Zu=new P(0,1,0),Rx=["#ffe8c5","#ffe8c2","#0c0805","#f3c173"],I={chapter:0,p:0,playing:!1,frozen:!1,entered:!1,labels:pl,sound:!1,ui:Zi,vision:Oc,visionMix:Oc==="compound"?1:0,worldTime:6,lookYaw:0,lookPitch:0,zoom:1,scrubbing:!1,lastInteract:-1e9,introVisible:!0,loaded:!1};let be,$t,pn,Ai,Me,kn,Ku,Le,Ba=null,go=null,ur=null,Es=null,ke=Se[0],mn=null,Bc=[],ee=null,d0=!1,hr=!1,ka=0,Ha=0,wr=performance.now(),Ju=0,ju=!1,kc=performance.now(),Qu=!1,Ga=0,th=0,Ts=1.5,wi=[],Hc={chapter:h0,p:Cx?f0:0};const Tn={};let Gc="",Vc="";const En=Kt("gl"),_i=Kt("loader"),As=Kt("intro"),vr=Kt("veil"),eh=Kt("pins"),Eo=Kt("rail"),Ln=Kt("track"),Px=Kt("trackFill"),nh=Kt("trackKnob"),Lx=Kt("trackTicks"),p0=Kt("trackLabels"),Va=Kt("caption"),ys=Kt("toast"),Wc=Kt("playBtn"),Ix=Kt("timeNow"),Dx=Kt("timeTotal");let To,m0,g0,v0,Ao,Co,oo,ih,Xc;function _0(i){const t=Math.max(0,Math.floor(i+1e-4));return Math.floor(t/60)+":"+String(t%60).padStart(2,"0")}function vs(){return new Promise(i=>requestAnimationFrame(()=>setTimeout(i,24)))}function ji(i,t=2200){ys&&(ys.textContent=i,ys.classList.add("show"),clearTimeout(Ju),Ju=setTimeout(()=>ys.classList.remove("show"),t))}function Ux(i){const t=Kt("fatal");if(t){t.hidden=!1;const e=Kt("fatalMsg");e&&(e.textContent=String(i))}_i&&(_i.hidden=!0),window.__app&&(window.__app.error=String(i),window.__app.ready=!0),console.error("[fatal]",i)}function Nx(){be=new Ev({canvas:En,antialias:!1,alpha:!1,stencil:!1,depth:!0,powerPreference:"high-performance"}),be.outputColorSpace=nn,be.toneMapping=$c,be.toneMappingExposure=1,be.shadowMap.enabled=!0,be.shadowMap.type=ah,be.setClearColor(460036,1),xe.has("dpr")?Ts=Ae(parseFloat(xe.get("dpr"))||1,.5,2.2):Ts=Math.min(window.devicePixelRatio||1,1.5),$t=new ln(50,window.innerWidth/Math.max(1,window.innerHeight),.016,800);const i=new br;i.background=new rt(.02,.014,.01);const t=new rl(1,1);t.format=Xi,t.type=Ei,t.minFilter=Ke,t.magFilter=Ke;const e=new vn(1,1,{type:Hn,samples:2,depthBuffer:!0,depthTexture:t});e.texture.name="scene-hdr",pn=new m_(be,e),Ai=new g_(i,$t),Me=new y_,kn=new Fs(new lt(256,256),.42,.55,.88),Ku=new x_,Le=new S_,pn.addPass(Ai),pn.addPass(Me),pn.addPass(kn),pn.addPass(Ku),pn.addPass(Le);const n=xe.get("post");n==="raw"&&(Me.enabled=!1,kn.enabled=!1,Le.enabled=!1),n==="nodof"&&(Me.enabled=!1),n==="nobloom"&&(kn.enabled=!1),n==="nolens"&&(Le.enabled=!1)}function Ro(){if(!be)return;const i=Math.max(1,window.innerWidth),t=Math.max(1,window.innerHeight),e=Math.min(window.devicePixelRatio||1,Ts);be.setPixelRatio(e),be.setSize(i,t,!1),pn.setPixelRatio(e),pn.setSize(i,t),$t.aspect=i/Math.max(1,t),$t.updateProjectionMatrix(),Le&&Le.setSize(i*e,t*e),requestAnimationFrame(x0)}window.addEventListener("resize",Ro);function Fx(i,t,e,n,s){const r=s*s,o=r*s;return(2*o-3*r+1)*i+(o-2*r+s)*e+(-2*o+3*r)*t+(o-r)*n}function sh(i,t,e,n){const s=i[t],r=i[t+1],o=r.t-s.t,a=i[t-1]||s,c=i[t+2]||r,l=[0,0,0];for(let u=0;u<3;u++){const h=s[n][u],f=r[n][u],d=t>0?(f-a[n][u])/(r.t-a.t)*.72:(f-h)/o*.72,g=t+2<i.length?(c[n][u]-h)/(c.t-s.t)*.72:(f-h)/o*.72;l[u]=Fx(h,f,d*o,g*o,e)}return l}function Ox(i,t){const e=i.length;if(t<=i[0].t)return{pos:i[0].pos.slice(),target:i[0].target.slice(),fov:i[0].fov,aperture:i[0].aperture,roll:i[0].roll||0,bob:i[0].bob??.01};if(t>=i[e-1].t){const c=i[e-1];return{pos:c.pos.slice(),target:c.target.slice(),fov:c.fov,aperture:c.aperture,roll:c.roll||0,bob:c.bob??.01}}let n=0;for(;n<e-2&&t>i[n+1].t;)n++;const s=i[n],r=i[n+1],o=Ae((t-s.t)/(r.t-s.t),0,1),a=o*o*(3-2*o);return{pos:sh(i,n,o,"pos"),target:sh(i,n,o,"target"),fov:gn(s.fov,r.fov,a),aperture:gn(s.aperture||0,r.aperture||0,a),roll:gn(s.roll||0,r.roll||0,a),bob:gn(s.bob??.01,r.bob??.01,a)}}const rr=new P,or=new P,ao=new P,Oi=new P,Wa=new P;function Ci(i,t=!1){if(!Bc.length||!mn)return;const e=Ox(Bc,Ae(I.p,0,1));rr.set(e.pos[0],e.pos[1],e.pos[2]),or.set(e.target[0],e.target[1],e.target[2]),ao.subVectors(or,rr).normalize(),Oi.crossVectors(ao,Zu),Oi.lengthSq()<1e-8&&Oi.set(1,0,0),Oi.normalize(),Wa.crossVectors(Oi,ao);const n=I.worldTime,s=e.bob,r=(Math.sin(n*7.1+.3)*.55+Math.sin(n*12.7+1.1)*.25)*s,o=(Math.sin(n*9.3+.5)*.65+Math.sin(n*15.1)*.2)*s,a=Math.sin(n*3.3+.7)*s*.32;rr.addScaledVector(Oi,r).addScaledVector(Wa,o).addScaledVector(ao,a),or.addScaledVector(Oi,r*.35).addScaledVector(Wa,o*.35),$t.position.copy(rr),$t.up.set(0,1,0),$t.lookAt(or);const c=e.roll+Math.sin(n*1.7+.4)*.01*Math.min(1,s/.01)-I.lookYaw*.06;Math.abs(c)>1e-5&&$t.rotateZ(c),(Math.abs(I.lookYaw)>1e-5||Math.abs(I.lookPitch)>1e-5)&&($t.rotateOnWorldAxis(Zu,I.lookYaw),$t.rotateX(I.lookPitch));const l=Ae(e.fov/I.zoom,17,92);Math.abs($t.fov-l)>.001&&($t.fov=l,$t.updateProjectionMatrix()),$t.updateMatrixWorld(!0);const u=ke.scene==="hive",h=Ae(rr.distanceTo(or),u?.005:.04,300),f=Ji[ke.theme],d=e.aperture>0?e.aperture:f.dof.aperture||.008;Me.uniforms.uFocus.value=t?h:gn(Me.uniforms.uFocus.value,h,1-Math.exp(-i*7)),Me.uniforms.uAperture.value=t?d:gn(Me.uniforms.uAperture.value,d,1-Math.exp(-i*4.5)),Me.uniforms.uMaxBlur.value=f.dof.maxblur,Me.uniforms.uNear.value=$t.near,Me.uniforms.uFar.value=$t.far}function zx(){To=Kt("visionBtn"),m0=Kt("visionBtnLabel"),g0=Kt("visionStatus"),v0=Kt("visionStatusText"),Ao=Kt("labelsBtn"),Co=Kt("soundBtn"),oo=Kt("fullBtn"),ih=Kt("hideBtn"),Xc=Kt("playStateLabel"),ys&&document.body.appendChild(ys),Eo.innerHTML=Se.map((t,e)=>`
    <button class="rail-item" data-i="${e}" type="button" aria-label="Chapter ${e+1}: ${t.title}">
      <span class="rail-num">${t.num}</span>
      <span class="rail-line"><i></i></span>
      <span class="rail-copy"><span class="rail-cn">${t.short||t.title}</span><span class="rail-en">${t.displayEn}</span></span>
    </button>`).join(""),Eo.querySelectorAll(".rail-item").forEach(t=>t.addEventListener("click",()=>{I.entered&&qc(Number(t.dataset.i))})),Lx.innerHTML=Se.slice(1).map((t,e)=>`<span class="track-tick" style="left:${(yo[e+1]/$i*100).toFixed(3)}%"></span>`).join(""),p0.innerHTML=Se.map((t,e)=>`<span class="track-label" data-i="${e}" style="left:${(yo[e]/$i*100).toFixed(3)}%">${t.num}<b>${t.title}</b></span>`).join(""),Dx.textContent=_0($i),Kt("enterBtn").addEventListener("click",()=>zs(!0)),Wc.addEventListener("click",()=>S0()),To.addEventListener("click",()=>Vo(I.vision==="compound"?"natural":"compound")),Ao.addEventListener("click",()=>Go(!I.labels)),Co.addEventListener("click",()=>xl()),oo.addEventListener("click",()=>b0()),ih.addEventListener("click",()=>E0()),Ln.addEventListener("pointerdown",qx),Ln.addEventListener("pointermove",Yx),Ln.addEventListener("pointerup",rh),Ln.addEventListener("pointercancel",rh),window.addEventListener("keydown",Xx),En.addEventListener("pointerdown",t=>{if(!(!I.entered||ee)&&!(t.pointerType==="mouse"&&t.button!==0)){hr=!0,ka=t.clientX,Ha=t.clientY,I.lastInteract=performance.now(),En.classList.add("is-dragging");try{En.setPointerCapture(t.pointerId)}catch{}}}),En.addEventListener("pointermove",t=>{if(!hr)return;const e=t.clientX-ka,n=t.clientY-Ha;ka=t.clientX,Ha=t.clientY,I.lookYaw=Ae(I.lookYaw+e*.0026,-2,2),I.lookPitch=Ae(I.lookPitch+n*.002,-.8,.8),I.lastInteract=performance.now()});const i=t=>{if(hr){hr=!1,En.classList.remove("is-dragging"),I.lastInteract=performance.now();try{En.releasePointerCapture(t.pointerId)}catch{}}};En.addEventListener("pointerup",i),En.addEventListener("pointercancel",i),En.addEventListener("wheel",t=>{if(!I.entered||ee)return;t.preventDefault();const e=Math.exp(-Ae(t.deltaY,-400,400)*.0011);I.zoom=Ae(I.zoom*e,.78,1.45),I.lastInteract=performance.now()},{passive:!1}),En.addEventListener("dblclick",()=>w0(!0)),document.addEventListener("fullscreenchange",()=>{oo&&oo.classList.toggle("is-on",!!document.fullscreenElement)})}function x0(){for(const i of wi)i.w=(i.card.offsetWidth||210)+60,i.h=i.card.offsetHeight||60}function M0(i,t){document.body.dataset.chapter=i.id,Eo.querySelectorAll(".rail-item").forEach((e,n)=>{const s=n===t;e.classList.toggle("is-active",s),e.setAttribute("aria-current",s?"true":"false")}),p0.querySelectorAll(".track-label").forEach((e,n)=>e.classList.toggle("is-active",n===t)),Kt("capNum").textContent=i.num,Kt("capEn").textContent=i.en,Kt("capTitle").textContent=i.title,Kt("capDesc").textContent=i.desc,Kt("capTags").innerHTML=i.tags.map(e=>`<span>${e}</span>`).join(""),Kt("capHud").textContent=i.hud,Va.classList.remove("swap"),Va.offsetWidth,Va.classList.add("swap"),Bx(i)}function Bx(i){eh.innerHTML="",wi=[],i.labels.forEach(t=>{const e=document.createElement("div");e.className="pin",e.dataset.side=t.side,e.innerHTML=`<span class="pin-dot"></span><span class="pin-line"></span><div class="pin-card"><b>${t.title}</b><span>${t.sub}</span></div>`,eh.appendChild(e),wi.push({el:e,card:e.querySelector(".pin-card"),side:t.side,t0:t.t0,t1:t.t1,anchor:t.anchor,w:270,h:60})}),x0()}const ar=new P;function kx(){const i=window.innerWidth,t=window.innerHeight;if(!(I.entered&&I.labels&&I.ui&&!ee&&!I.introVisible&&i>860&&wi.length>0)){for(const n of wi)n.el.classList.remove("is-on");return}for(const n of wi){if(!(I.p>=n.t0&&I.p<=n.t1)){n.el.classList.remove("is-on");continue}const r=mn.getAnchor(n.anchor);if(ar.copy(r).project($t),ar.z>1||ar.z<-1){n.el.classList.remove("is-on");continue}let o=(ar.x*.5+.5)*i,a=(1-(ar.y*.5+.5))*t;if(o<4||o>i-4||a<4||a>t-4){n.el.classList.remove("is-on");continue}n.side==="right"?o=Ae(o,24,i-24-n.w):o=Ae(o,24+n.w,i-24),a=Ae(a,118,t-190),n.el.style.transform=`translate3d(${o.toFixed(1)}px, ${a.toFixed(1)}px, 0)`,n.el.classList.add("is-on")}}function si(){const i=I.playing&&!I.frozen;Wc.dataset.playing=i?"true":"false",Wc.setAttribute("aria-label",i?"Pause":"Play");const t=i?"In flight":"Paused";t!==Vc&&(Vc=t,Xc&&(Xc.textContent=t))}function ml(i=!1){const t=I.vision==="compound";To.classList.toggle("is-on",t),To.setAttribute("aria-pressed",t?"true":"false"),m0.textContent=t?"Compound":"Natural",g0.classList.toggle("natural",!t),v0.textContent=t?"COMPOUND VISION · UV / BLUE / GREEN":"NATURAL LIGHT · HUMAN COLOUR",i||ji(t?"Compound vision · UV / blue / green receptors":"Natural light · human colour")}function y0(){Co.classList.toggle("is-on",I.sound),Co.setAttribute("aria-pressed",I.sound?"true":"false")}function gl(i=!1){Ao.classList.toggle("is-on",I.labels),Ao.setAttribute("aria-pressed",I.labels?"true":"false"),i||ji(I.labels?"Annotations on":"Annotations off")}function bi(i,{p:t=0,instant:e=!0,resetLook:n=!0,updateUI:s=!0}={}){const r=(i%Se.length+Se.length)%Se.length,o=Se[r],a=o.scene==="hive"?ur:go,c=mn===a&&ke.id===o.id&&wi.length>0;I.chapter=r,I.p=Ae(t,0,1),ke=o,mn=a,Bc=o.keys(),n&&(I.lookYaw=0,I.lookPitch=0,I.zoom=1,I.lastInteract=-1e9),o.scene==="hive"?($t.near=.0012,$t.far=2.4):($t.near=.016,$t.far=800),$t.updateProjectionMatrix();const l=Ji[o.theme];be.toneMappingExposure=l.exposure,kn.strength=l.bloom.strength,kn.radius=l.bloom.radius,kn.threshold=l.bloom.threshold,Le.uniforms.uNat.value.set(l.grade.sat,l.grade.contrast,l.grade.vignette,l.grade.ca),Le.uniforms.uBee.value.set(l.grade.sat*1.1,l.grade.contrast*1.055,Math.min(.52,l.grade.vignette+(o.scene==="hive"?.11:.12)),Math.max(.0016,l.grade.ca*2.1)),Le.uniforms.uGrain.value=l.grade.grain;const u=I.vision==="compound"?1:0;e&&(I.visionMix=u),Le.uniforms.uVision.value=I.visionMix,Me.uniforms.uEnabled.value=1,un.uWind.value=l.wind,o.scene==="meadow"&&un.uSunDir.value.set(...ts),Es&&Es.setMode(o.audio),Ai.scene=a.scene,Ai.camera=$t,s&&(!c||!I.entered)&&M0(o,r),Gc="",Vc="",Ci(0,!0)}function vl(i,{play:t=!0,dur:e=1.05,onSwitch:n=null}={}){if(ee)return;const s=(i%Se.length+Se.length)%Se.length;ee={t:0,dur:e,to:s,switched:!1,onSwitch:n,veil:Rx[s]||"#0c0805"},t&&(I.playing=!0,I.frozen=!1),si()}function Hx(i){if(!ee)return;ee.t+=i;const t=ee.dur*.5;!ee.switched&&ee.t>=t&&(ee.switched=!0,ee.onSwitch&&ee.onSwitch(),ee.to!==null&&(bi(ee.to,{p:0,instant:!0,resetLook:!0}),I.p=0)),ee.t>=ee.dur&&(ee=null)}function Gx(){if(!I.entered)return null;if(ke.id==="hive"){const i=Mo(.935,.997,I.p);if(i>.002)return{color:"#ffe8c5",o:i}}if(ke.id==="honey"){const i=Mo(.94,.997,I.p);if(i>.002)return{color:"#f3c173",o:i}}return null}function Ho(){if(!vr)return;let i=0,t="#0c0805";const e=Gx();if(e&&(i=e.o,t=e.color),ee){const n=ee.dur*.5,s=ee.t<n?Mo(0,n*.86,ee.t):1-Mo(n,ee.dur,ee.t);s>=i&&(i=s,t=ee.veil)}vr.style.backgroundColor=t,vr.style.opacity=i.toFixed(3)}function _l(){I.introVisible=!1,As&&(As.classList.add("out"),As.hidden=!0),document.body.classList.add("entered")}function Vx(){I.introVisible=!1,As&&(As.classList.add("out"),setTimeout(()=>{I.introVisible===!1&&(As.hidden=!0)},1e3)),document.body.classList.add("entered")}function zs(i=!1){if(!I.entered){if(!window.__app.secondaryWarmed&&typeof window.__warmHive=="function")try{window.__warmHive()}catch{}Vx(),I.entered=!0,I.frozen=!1,I.playing=!0,I.worldTime=0,I.lookYaw=0,I.lookPitch=0,I.zoom=1,I.labels=pl,I.ui=Zi,document.body.classList.toggle("ui-hidden",!Zi),bi(Hc.chapter,{p:Hc.p,instant:!0}),I.worldTime=zc,Ci(0,!0),si(),gl(!0),ml(!0),wr=performance.now(),setTimeout(()=>{I.entered&&ji("Drag to look around · Scroll to zoom · Press M for ambient sound",3e3)},1100)}}function qc(i){if(!I.entered){Hc={chapter:i,p:0},zs();return}ee||(I.frozen=!1,I.playing=!0,vl(i,{play:!0}))}function S0(){if(!I.entered){zs();return}I.frozen?(I.frozen=!1,I.playing=!0):I.playing=!I.playing,si()}function w0(i=!1){I.lookYaw=0,I.lookPitch=0,I.zoom=1,I.lastInteract=-1e9,i&&ji("View reset",1200)}function Go(i,t=!1){if(I.labels=!!i&&I.ui,gl(t),!I.labels)for(const e of wi)e.el.classList.remove("is-on")}function Vo(i,t=!1){I.vision=i==="natural"?"natural":"compound",ml(t),I.frozen&&(I.visionMix=I.vision==="compound"?1:0,Le.uniforms.uVision.value=I.visionMix)}async function xl(i){const t=i!==void 0?!!i:!I.sound;I.sound=t,t?(await Es.setEnabled(!0),Es.setMode(ke.audio)):await Es.setEnabled(!1),y0(),ji(t?"Ambient sound on · wind, birds and hive hum":"Ambient sound off")}function b0(){document.fullscreenElement?document.exitFullscreen?.().catch(()=>{}):document.documentElement.requestFullscreen?.().catch(()=>{})}function E0(){I.ui=!I.ui,document.body.classList.toggle("ui-hidden",!I.ui),I.ui?ji("Interface restored",1400):ji("Interface hidden · press H to restore",1800)}function Wx(){Vo(I.vision==="compound"?"natural":"compound")}function Xx(i){if(i.metaKey||i.ctrlKey||i.altKey)return;const t=i.code;if(!I.entered){if(t==="Space"||t==="Enter"||t==="NumpadEnter"){if(document.activeElement&&document.activeElement.id==="enterBtn"&&t==="Enter")return;i.preventDefault(),zs(!0)}return}switch(t){case"Space":i.preventDefault(),S0();break;case"ArrowRight":i.preventDefault(),qc((I.chapter+1)%Se.length);break;case"ArrowLeft":i.preventDefault(),qc((I.chapter+Se.length-1)%Se.length);break;case"KeyL":Go(!I.labels);break;case"KeyV":Wx();break;case"KeyM":xl();break;case"KeyF":b0();break;case"KeyH":E0();break;case"KeyR":w0(!0);break}}function qx(i){if(!(!I.entered||ee)){i.preventDefault(),i.stopPropagation(),I.scrubbing=!0,d0=I.playing,I.playing=!1,Ln.classList.add("is-scrubbing"),si();try{Ln.setPointerCapture(i.pointerId)}catch{}T0(i)}}function Yx(i){I.scrubbing&&T0(i)}function rh(i){if(I.scrubbing){I.scrubbing=!1,Ln.classList.remove("is-scrubbing"),I.playing=d0&&!I.frozen,si(),I.lastInteract=performance.now();try{Ln.releasePointerCapture(i.pointerId)}catch{}}}function T0(i){const t=Ln.getBoundingClientRect(),e=Ae((i.clientX-t.left)/Math.max(1,t.width),0,1);$x(e*$i)}function $x(i,t=!0){const e=i0(Ae(i,0,$i-1e-4));e.index!==I.chapter?bi(e.index,{p:e.p,instant:t,resetLook:!1}):(I.p=e.p,Ci(0,!0)),Ho()}function Zx(){const i=yo[I.chapter]+I.p*ke.duration,t=Ae(i/$i,0,1)*100;Px.style.width=t.toFixed(3)+"%",nh.style.left=t.toFixed(3)+"%";const e=Math.floor(i+1e-4),n=_0(e);n!==Gc&&(Gc=n,Ix.textContent=n,Ln.setAttribute("aria-valuenow",String(e)),Ln.setAttribute("aria-valuetext",`${ke.title} ${n}`)),nh.style.opacity=I.p>=.999?"0.4":"1",Eo.querySelectorAll(".rail-item").forEach((s,r)=>{const o=s.querySelector(".rail-line i");if(!o)return;const a=r<I.chapter?1:r===I.chapter?I.p:0;o.style.transform=`scaleX(${a.toFixed(3)})`,s.classList.toggle("is-done",r<I.chapter)})}const Xa=new lt;function A0(i){requestAnimationFrame(A0);const t=i===void 0?performance.now():i;let e=(t-wr)/1e3;if(wr=t,e>0||(e=.016),e>.05&&(e=.05),!I.loaded)return;if(!Qu&&!Ax&&I.entered&&!mo&&!I.frozen&&(Ga++,th+=e,Ga>=150&&(Qu=!0,th/Ga>.029&&Ts>.9&&(Ts=Math.min(Ts,.9),Ro()))),I.entered?I.frozen||(I.worldTime+=e):I.frozen||(I.worldTime+=e*.45),I.entered&&I.playing&&!I.frozen&&!I.scrubbing&&!ee&&(I.p+=e/ke.duration,I.p>=1&&(I.p=1,vl((I.chapter+1)%Se.length,{play:!0}))),ee&&Hx(e),I.entered&&!hr&&!I.frozen&&!ee&&(performance.now()-I.lastInteract)/1e3>2.2&&(Math.abs(I.lookYaw)>1e-4||Math.abs(I.lookPitch)>1e-4)){const r=1-Math.exp(-e*1.8);I.lookYaw=gn(I.lookYaw,0,r),I.lookPitch=gn(I.lookPitch,0,r),Math.abs(I.lookYaw)<2e-4&&(I.lookYaw=0),Math.abs(I.lookPitch)<2e-4&&(I.lookPitch=0)}const n=!I.entered||I.introVisible?0:I.vision==="compound"?1:0;I.frozen?I.visionMix=n:I.visionMix=gn(I.visionMix,n,1-Math.exp(-e*4.2)),Le.uniforms.uVision.value=I.visionMix,Le.uniforms.uTime.value=I.frozen?I.worldTime%1e3:I.worldTime,mn&&(mn.update(I.worldTime,$t,e),Ai.scene=mn.scene,Ai.camera=$t,Ci(e,!1)),Ho(),be&&pn&&pn.render(e),kx(),Zx(),si(),ju||(ju=!0,Tn.firstFrame=+(performance.now()-kc).toFixed(0),window.__app.timings=Tn,window.__app.ready=!0)}async function Kx(){kc=performance.now(),document.body.classList.toggle("still",Ex),document.body.classList.toggle("ui-hidden",!Zi),Nx(),Ro(),_s(6,"Spreading the evening sky…"),await vs();let i=performance.now();Ba=G_(),Tn.textures=+(performance.now()-i).toFixed(0),_s(24,"Sowing seventy thousand blades of grass and a field of lavender…"),await vs(),i=performance.now(),go=xx(be,Ba),Tn.meadow=+(performance.now()-i).toFixed(0),_s(64,"Raising an amber honeycomb…"),await vs(),i=performance.now(),ur=wx(be,Ba),Tn.hive=+(performance.now()-i).toFixed(0),window.__app.meadowScene=go,window.__app.hiveScene=ur,_s(86,"Calibrating ommatidia and the 137.5° spiral…"),await vs(),await Promise.race([document.fonts.ready,new Promise(s=>setTimeout(s,2500))]),zx(),Es=bx(),Ro(),_s(94,"Lighting the first sunbeam…"),await vs();const t=mo||Tx,e=s=>{try{const r=Ji.meadow,o=Ji.hive;if(s==="cover"||s==="meadow"){const a=I.vision;I.vision="natural",I.visionMix=0,bi(2,{p:.275,instant:!0,updateUI:!1}),I.vision=a,un.uTime.value=6.6,un.uWind.value=r.wind,un.uSunDir.value.set(...ts),Le.uniforms.uVision.value=0,go.update(6.6,$t,.016),pn.render(.016)}s==="hive"&&($t.near=.0012,$t.far=2.4,$t.fov=44,$t.updateProjectionMatrix(),$t.position.set(-.03,-.02,.06),$t.lookAt(0,-.01,0),$t.updateMatrixWorld(!0),Ai.scene=ur.scene,Ai.camera=$t,Me.uniforms.uEnabled.value=1,Me.uniforms.uFocus.value=.06,Me.uniforms.uAperture.value=.03,Me.uniforms.uMaxBlur.value=30,Me.uniforms.uNear.value=.0012,Me.uniforms.uFar.value=2.4,Le.uniforms.uVision.value=0,Le.uniforms.uNat.value.set(o.grade.sat,o.grade.contrast,o.grade.vignette,o.grade.ca),Le.uniforms.uBee.value.set(o.grade.sat*1.06,o.grade.contrast*1.03,Math.min(.5,o.grade.vignette+.1),.0016),Le.uniforms.uGrain.value=o.grade.grain,kn.strength=o.bloom.strength,kn.radius=o.bloom.radius,kn.threshold=o.bloom.threshold,be.toneMappingExposure=o.exposure,un.uWind.value=o.wind,ur.update(0,$t,.016),pn.render(.016))}catch(r){console.warn("[warmup]",r)}};i=performance.now(),t?(e("meadow"),e("hive")):e("cover"),Tn.warmup=+(performance.now()-i).toFixed(0),_s(100,"Ready"),await vs(),I.loaded=!0,I.labels=pl,I.ui=Zi,I.vision=Oc,ml(!0),gl(!0),y0(),t?(_l(),_i&&(_i.classList.add("is-done"),_i.hidden=!0),document.body.classList.add("entered"),Zi||document.body.classList.add("ui-hidden"),I.entered=!0,I.frozen=mo,I.playing=!mo,I.worldTime=zc,I.visionMix=I.vision==="compound"?1:0,bi(h0,{p:f0,instant:!0}),I.worldTime=zc,Ci(0,!0),I.frozen||(I.playing=!0),Vo(I.vision,!0),Go(I.labels,!0),M0(ke,I.chapter)):(I.entered=!1,I.introVisible=!0,I.frozen=!1,I.playing=!1,I.worldTime=6.6,I.visionMix=0,bi(2,{p:.275,instant:!0}),I.entered=!1,I.visionMix=0,Le.uniforms.uVision.value=0,_i&&(_i.classList.add("is-done"),setTimeout(()=>{_i.hidden=!0},1e3)));const n=()=>{if(window.__app.secondaryWarmed)return;const s=performance.now();e("hive"),Tn.warmupSecondary=+(performance.now()-s).toFixed(0),window.__app.timings=Tn,window.__app.secondaryWarmed=!0};window.__warmHive=n,t?window.__app.secondaryWarmed=!0:(window.__app.secondaryWarmed=!1,setTimeout(()=>{!I.entered&&!window.__app.secondaryWarmed&&n()},380)),Tn.boot=+(performance.now()-kc).toFixed(0),window.__app.timings=Tn,wr=performance.now(),requestAnimationFrame(A0)}function _s(i,t){const e=Kt("loaderBar"),n=Kt("loaderStage"),s=Kt("loaderPct");e&&(e.style.width=i+"%"),n&&(n.textContent=t),s&&(s.textContent=i+"%")}function en(){const i=I.playing&&!I.frozen,t=yo[I.chapter]+I.p*ke.duration;return{chapter:I.chapter,index:I.chapter,id:ke.id,title:ke.title,theme:ke.theme,p:+I.p.toFixed(5),playing:i,frozen:I.frozen,entered:I.entered,labels:I.labels,sound:I.sound,vision:I.vision,visionMix:+I.visionMix.toFixed(3),worldTime:+I.worldTime.toFixed(3),time:+t.toFixed(3),fov:+$t.fov.toFixed(2),cameraPos:$t.position.toArray().map(e=>+e.toFixed(4)),focus:+Me.uniforms.uFocus.value.toFixed(4),aperture:+Me.uniforms.uAperture.value.toFixed(4),lookYaw:+I.lookYaw.toFixed(4),lookPitch:+I.lookPitch.toFixed(4),zoom:+I.zoom.toFixed(3),ui:I.ui,transition:!!ee,dpr:be.getPixelRatio(),introHidden:!I.introVisible}}function C0(i,t=0,e=0){const n=So(i);return _l(),I.entered=!0,I.frozen=!0,I.playing=!1,ee=null,vr&&(vr.style.opacity="0"),I.worldTime=e,I.visionMix=I.vision==="compound"?1:0,bi(n,{p:Ae(t,0,1),instant:!0,resetLook:!0}),I.worldTime=e,Ci(0,!0),Ho(),en()}function Jx(i,t=24){const e=Ae(i/t,0,$i-1e-4),n=i0(e);return C0(n.index,n.p,e)}window.__app={ready:!1,error:null,timings:Tn,state:en,seek:(i,t,e)=>C0(i,t,e??0),seekFrame:(i,t=24)=>Jx(i,t),setProgress:i=>(I.p=Ae(i,0,1),Ci(0,!0),Ho(),en()),setTime:i=>(I.worldTime=i,Ci(0,!0),en()),go:i=>{if(!I.entered){const t=So(i);return _l(),I.entered=!0,I.worldTime=0,I.frozen=!1,I.playing=!0,bi(t,{p:0,instant:!0}),si(),en()}return I.frozen=!1,I.playing=!0,vl(So(i),{play:!0}),en()},freeze:(i=!0)=>(I.frozen=!!i,I.visionMix=jx(),si(),en()),play:(i=!0)=>i&&!I.entered?(zs(),en()):(I.frozen=!1,I.playing=!!i,!i&&I.scrubbing&&(I.scrubbing=!1),si(),en()),setLabels:i=>(Go(i,!0),en()),setUI:i=>(I.ui=!!i,document.body.classList.toggle("ui-hidden",!I.ui),en()),setVision:i=>(Vo(i,!0),en()),setSound:async i=>(await xl(i),en()),enter:()=>(zs(!1),en()),theme:()=>Ji[ke.theme].name,probe:i=>{if(!mn||!mn.getAnchor)return null;const t=mn.getAnchor(i),e=t.clone().project($t);return{anchor:i,pos:t.toArray().map(n=>+n.toFixed(5)),screen:[Math.round((e.x*.5+.5)*window.innerWidth),Math.round((1-(e.y*.5+.5))*window.innerHeight)],ndcZ:+e.z.toFixed(4),camera:$t.position.toArray().map(n=>+n.toFixed(4)),chapter:ke.id}},debug:()=>{const i=be?be.info:null;return be.getDrawingBufferSize(Xa),{calls:i?.render.calls,triangles:i?.render.triangles,points:i?.render.points,geometries:i?.memory.geometries,textures:i?.memory.textures,programs:i?.programs?.length,buffer:[Xa.x,Xa.y],dpr:be.getPixelRatio(),scene:ke.scene,stats:mn?.stats,hero:mn?.hero?.stats||null,dof:{focus:+Me.uniforms.uFocus.value.toFixed(4),aperture:+Me.uniforms.uAperture.value.toFixed(4),enabled:Me.uniforms.uEnabled.value},vision:+Le.uniforms.uVision.value.toFixed(3),trans:!!ee}},camera:$t,renderer:be};function jx(){return I.vision==="compound"?1:0}window.addEventListener("error",i=>console.error("[app-error]",i.message||i.error));window.addEventListener("unhandledrejection",i=>console.error("[app-rejection]",i.reason));document.addEventListener("visibilitychange",()=>{document.hidden||(wr=performance.now())});Kx().catch(i=>{console.error(i),Ux(i?.message||String(i))});
