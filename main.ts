import fs from'node:fs';
const P=process.env,I=P.MAKEFUN_INPUT_DIR??'/input',O=P.MAKEFUN_OUTPUT_DIR??'/output',E=c=>({e:c}),A1='#VALUE!',B1='#NUM!',C1='#DIV/0!',D1='#N/A',Q=v=>v?.e;let m;
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v===null?0:Q(v)?v:typeof v=='boolean'?+v:(m=NT.exec(v))?m[2]?+m[1]/100:+m[1]:E(A1);
const S=v=>typeof v=='string'?v:v===null?'':Q(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const B=v=>typeof v=='boolean'?v:Q(v)?v:v===null?false:typeof v=='number'?v!==0:({TRUE:true,FALSE:false})[v.toUpperCase()]??E(A1);
const K=v=>v===+v?0:typeof v=='string'?1:2;
const W=(a,b)=>{if(a===null)a=[0,'',false][K(b)];if(b===null)b=[0,'',false][K(a)];const d=K(a)-K(b);if(d)return d<0?-1:1;if(K(a)===1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b);};
const H=x=>isFinite(x)?x:E(B1);
const V2=(a,x,y)=>a.length<x||a.length>y?E(A1):0;
const TK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d*(?::\$?[A-Z]\$?[1-9]\d*)?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const a=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function J(s){const t=[],S=[],G=[];let i=0;TK.lastIndex=0;while(TK.lastIndex<s.length&&(m=TK.exec(s)))t.push(m);
const o=v=>t[i]&&t[i][5]===v;
const p=()=>{const e=t[i++];if(e[1])return['l',+e[1]];if(e[2])return['l',e[2].slice(1,-1).replace(/""/g,'"')];
if(e[3]){const q=e[3].replace(/\$/g,'').split(':').map(a),u=q[0],v=q[1]||u;if(q.length===1){const n=['r',u[0],u[1]];return S.push(n),n;}const n=['g',Math.min(u[0],v[0]),Math.min(u[1],v[1]),Math.max(u[0],v[0]),Math.max(u[1],v[1])];return G.push(n),n;}
if(e[4]){const w=e[4].toUpperCase();if(o('(')){i++;const n=[];if(!o(')')){n.push(c());while(o(',')){i++;n.push(c());}}i++;return['f',w,n];}return{TRUE:['l',true],FALSE:['l',false]}[w]||['w',w];}
const n=c();i++;return n;};
const b=(n,x)=>()=>{let a=n();while(t[i]&&x.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a;};
const y=()=>{let a=o('-')||o('+')?['u',t[i++][5],y()]:p();while(o('%')){i++;a=['p',a];}return a;};
const c=b(b(b(b(b(y,'^'),'*/'),'+-'),'&'),'<>=<=');
return[c(),S,G];}
function w(text){const A={},L=[];for(const l of text.trim().split('\n')){const[r,s]=l.split('\t'),q=a(r),d=s[0]==='=';const n=d?J(s.slice(1)):null;const x={c:q[0],r:q[1],f:r,ast:n&&n[0],s:n&&n[1],g:n&&n[2],v:d?undefined:s[0]==="'"?s.slice(1):({TRUE:true,FALSE:false})[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s)};A[q[1]*32+q[0]]=x;if(d)L.push(x);}
for(const x of L){x.d=[];for(const n of x.s){const y=A[n[2]*32+n[1]];if(y&&y.ast)x.d.push(y);}for(const q of x.g)for(const y of L)if(y.c>=q[1]&&y.c<=q[3]&&y.r>=q[2]&&y.r<=q[4])x.d.push(y);}
for(const x of L){const s=new Set([x]),q=[...x.d];let y;while(y=q.pop()){if(y===x){x.i=1;break;}if(!s.has(y)){s.add(y);q.push(...y.d);}}}
const G=(c,r)=>{const x=A[r*32+c];if(!x)return null;if(!x.ast)return x.v;if(x.i)return E('#CIRC!');if(x.v===undefined)x.v=e(x.ast)??0;return x.v;};
const R=n=>n[0]==='g'?n:n[0]==='r'?['g',n[1],n[2],n[1],n[2]]:null;
const Y=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(G(c,r));return o;};
const T=v=>Q(v)?v:Math.trunc(v);
const U=x=>x.reduce((s,y)=>s+y,0);
const M=x=>{const o=[];for(const n of x){const q=R(n),v=q?Y(q):[N(e(n))];for(const w of v){if(Q(w))return w;if(!q||typeof w=='number')o.push(w);}}return o;};
function d(a,l){let w=V2(a,1,2);if(w)return w;const t=S(e(a[0]));if(Q(t))return t;const n=a[1]?T(N(e(a[1]))):1;if(Q(n))return n;if(n<0)return E(A1);return l?t.slice(0,n):n===0?'':t.slice(-n);}
function p2(a,i){if(a.length!==1)return E(A1);let n=N(e(a[0]));if(Q(n))return n;n=parseInt(n);if(n<61||n>2958465)return E(B1);const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][i];}
const MM=(a,v)=>{const x=M(a);if(Q(x))return x;let m=x.length?x[0]:0;for(const y of x)if(v?y>m:y<m)m=y;return m;};
const F={SUM:a=>{const x=M(a);return Q(x)?x:H(U(x));},AVERAGE:a=>{const x=M(a);return Q(x)?x:x.length?H(U(x)/x.length):E(C1);},MIN:a=>MM(a,0),MAX:a=>MM(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=R(x);if(q)for(const v of Y(q))n+=typeof v=='number';else{const v=e(x);n+=v!==null&&typeof v!=='object'&&!Q(N(v));}}return n;},
IF:a=>{let w=V2(a,2,3);if(w)return w;const c=B(e(a[0]));if(Q(c))return c;return c?e(a[1]):a[2]?e(a[2]):false;},
VLOOKUP:a=>{let w=V2(a,3,4);if(w)return w;const v=e(a[0]);if(Q(v))return v;if(v===null)return E(D1);const q=R(a[1]);if(!q)return E(A1);const c=T(N(e(a[2])));if(Q(c))return c;const p=a[3]?B(e(a[3])):true;if(Q(p))return p;if(c<1)return E(A1);if(c>q[3]-q[1]+1)return E('#REF!');return F.INDEX([a[1],['l',F.MATCH([a[0],['g',q[1],q[2],q[1],q[4]],['l',p]])],['l',c]]);},
INDEX:a=>{let w=V2(a,2,3);if(w)return w;const q=R(a[0]);if(!q)return E(A1);let r=T(N(e(a[1]))),c=a[2]?T(N(e(a[2]))):1;if(Q(r))return r;if(Q(c))return c;if(!a[2]&&q[2]===q[4]&&q[3]>q[1]){c=r;r=1;}if(r<1||c<1)return E(A1);if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return E('#REF!');return G(q[1]+c-1,q[2]+r-1);},
MATCH:a=>{let w=V2(a,2,3);if(w)return w;const v=e(a[0]);if(Q(v))return v;if(v===null)return E(D1);const q=R(a[1]);if(!q)return E(A1);let t=a[2]?T(N(e(a[2]))):1;if(Q(t))return t;t=Math.sign(t);if(q[2]!==q[4]&&q[1]!==q[3])return E(D1);const l=Y(q);let k=-1;for(let i=0,x,o;i<l.length;i++){if((x=l[i])==null||v==null||Q(x)||Q(v)||K(x)!==K(v))continue;o=W(x,v);if(t===0){if(o===0){k=i;break;}}else if(o*t<=0)k=i;else break;}return k<0?E(D1):k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=R(x);for(let v of q?Y(q):[e(x)]){v=S(v);if(Q(v))return v;s+=v;}}return s;},
LEFT:a=>d(a,1),RIGHT:a=>d(a,0),
LEN:a=>{if(a.length!==1)return E(A1);const t=S(e(a[0]));return Q(t)?t:t.length;},
DATE:a=>{if(a.length!==3)return E(A1);const p=a.map(x=>T(N(e(x))));for(const y of p)if(Q(y))return y;if(p[0]<1900||p[0]>9999)return E(B1);const o=p[0]*12+(p[1]-1),s=Date.UTC(o/12|0,o%12,1)/864e5+25569+(p[2]-1);return s<61||s>2958465?E(B1):s;},
YEAR:a=>p2(a,0),MONTH:a=>p2(a,1),DAY:a=>p2(a,2),};
function e(n){const k=n[0];if(k==='l')return n[1];if(k==='r')return G(n[1],n[2]);if(k==='g'||k==='w')return E(k==='g'?A1:'#NAME?');
if(k==='u'){const v=e(n[2]);if(n[1]==='+')return v;const x=N(v);return Q(x)?x:-x||0;}
if(k==='p'){const x=N(e(n[1]));return Q(x)?x:x/100;}
if(k==='f'){const t=F[n[1]];return t?t(n[2]):E('#NAME?');}
const op=n[1],a=e(n[2]),b=e(n[3]);
if(op==='&'){const s=S(a),t=Q(s)?s:S(b);return Q(t)?t:s+t;}
if(op[0]==='<'||op[0]==='>'||op==='='){if(Q(a))return a;if(Q(b))return b;const o=W(a,b);return o===0?op==='='||op[1]==='=':o<0?op[0]==='<':op[0]==='>'||op==='<>';}
const x=N(a),y=Q(x)?x:N(b);if(Q(x))return x;if(Q(y))return y;
if(op==='/')return y===0?E(C1):H(x/y);
if(op==='^'){if(!x)return y?y<0?E(C1):0:E(B1);return H(x**y);}
return H(op==='+'?x+y:op==='-'?x-y:x*y);}
const X=v=>Q(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+(v||0);
return L.map(x=>x.f+'\t'+X(G(x.c,x.r))+'\n').join('');}
for(const id of fs.readdirSync(I).sort()){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',w(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
