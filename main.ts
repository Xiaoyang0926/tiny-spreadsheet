import S from'node:fs';
const P=process.env,I=P.MAKEFUN_INPUT_DIR||'/input',O=P.MAKEFUN_OUTPUT_DIR||'/output';
const[Y,Z,J,K,Q,X,H]='#VALUE! #DIV/0! #REF! #N/A #NUM! #CIRC! #NAME?'.split(' ').map(c=>({e:c}));
const e=v=>v?.e,TOK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g,at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function parse(s){
 const t=[...s.matchAll(TOK)];let i=0;
 const op=v=>t[i]?.[5]===v,cb=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a},pr=()=>{const x=t[i++];if(x[1]||x[2])return['l',x[1]?+x[1]:x[2].slice(1,-1).replaceAll('""','"')];if(x[3]){const v=x[3].replaceAll('$','').split(':'),a=at(v[0]),b=at(v[1]||v[0]);return v[1]?['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]:['r',a[0],a[1]]}if(x[4]){const w=x[4].toUpperCase();if(op('(')){const a=[];for(i++;!op(')');op(',')&&i++)a.push(cm());i++;return['f',w,a]}return['l',w=='TRUE'?true:w=='FALSE'?false:H]}const y=cm();return i++,y},un=()=>{let a=op('-')||op('+')?['u',t[i++][5],un()]:pr();for(;op('%');i++)a=['p',a];return a},cm=cb(cb(cb(cb(cb(un,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
 return cm();
}
function wb(text){
 const C=new Map(),od=[];
 for(const l of text.split('\n')){
  if(!l)continue;
  const[f,s]=l.split('\t'),c=f.charCodeAt(0)-64,r=+f.slice(1),x={};
  if(s[0]=='='){x.a=parse(s.slice(1));od.push(f)}
  else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
  C.set(r*32+c,x)}
 const fs=[...C.values()].filter(x=>x.a),D=new Map();
 for(const f of fs){const o=new Set(),ad=g=>{if(g&&g.a)o.add(g)},w=n=>{if(Array.isArray(n)){if(n[0]=='r')ad(C.get(n[2]*32+n[1]));if(n[0]=='g')for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)ad(C.get(r*32+c));n.forEach(w)}};w(f.a);D.set(f,o)}
 const cc=new Set();
 for(const f of fs){const sn=new Set([f]),s=[...D.get(f)];while(s.length){const x=s.pop();if(x===f){cc.add(f);break}if(!sn.has(x))sn.add(x),s.push(...D.get(x))}}
 const NT=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/,
 N=v=>v===+v?v:v===null?0:e(v)?v:v===!0||v===!1?+v:(m=>m?m[4]?+m[1]/100:+m[1]:Y)(NT.exec(v)),
 T=v=>typeof v=='string'?v:v===null?'':e(v)?v:v===!0?'TRUE':v===!1?'FALSE':''+ +v.toPrecision(15),
 B=v=>v===!0||v===!1?v:e(v)?v:v===null?false:v===+v?v!==0:({TRUE:true,FALSE:false})[v.toUpperCase()]??Y,
 rk=v=>v===+v?0:typeof v=='string'?1:2,z=(a,b)=>a??[0,'',false][rk(b)],
 or=(a,b)=>{a=z(a,b);b=z(b,a);const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0},
 fi=x=>isFinite(x)?x:Q,
 get=(c,r)=>{const x=C.get(r*32+c);if(!x||!x.a)return x?x.v:null;if(cc.has(x))return X;if(x.v==null)x.v=ev(x.a)??0;return x.v},
 rc=n=>n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:null,
 al=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(get(c,r));return o},
 nu=a=>{const o=[];for(const x of a){const q=rc(x);if(q){for(const v of al(q)){if(e(v))return v;v===+v&&o.push(v)}}else{const v=N(ev(x));if(e(v))return v;o.push(v)}}return o},
 lk=(v,l,t)=>{let f=-1;const r=rk(v);for(let k=0;k<l.length;k++){const x=l[k];if(x===null||e(x)||rk(x)!=r)continue;const o=or(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f},
 gi=a=>(v=>e(v)?v:Math.trunc(v))(N(ev(a))),
 sm=a=>{const x=nu(a);if(e(x))return x;return[x.reduce((s,y)=>s+y,0),x.length]},
 ex=(a,h)=>{const x=nu(a);if(e(x))return x;let m=x.length?x[0]:0;for(const y of x)if(h?y>m:y<m)m=y;return m},
 ac=(a,l,h)=>a.length<l||a.length>h,
 pa=(a,k)=>{if(ac(a,1,1))return Y;let n=N(ev(a[0]));if(e(n))return n;if((n=Math.floor(n))<61||n>2958465)return Q;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]},
 sd=(a,l)=>{if(ac(a,1,2))return Y;const t=T(ev(a[0]));if(e(t))return t;const n=a.length==2?gi(a[1]):1;if(e(n))return n;if(n<0)return Y;return l?t.slice(0,n):n==0?'':t.slice(-n)},
 F={SUM(a){const r=sm(a);return e(r)?r:fi(r[0])},AVERAGE(a){const r=sm(a);return e(r)?r:r[1]?fi(r[0]/r[1]):Z},MIN:a=>ex(a,0),MAX:a=>ex(a,1),
  COUNT(a){let n=0;for(const x of a){const q=rc(x);if(q){for(const v of al(q))n+=v===+v}else{const v=ev(x);n+=v===+v||v===!0||v===!1||typeof v=='string'&&!e(N(v))?1:0}}return n},
  IF(a){if(ac(a,2,3))return Y;const c=B(ev(a[0]));if(e(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},
  VLOOKUP(a){if(ac(a,3,4))return Y;const v=ev(a[0]);if(e(v))return v;if(v===null)return K;const q=rc(a[1]);if(!q)return Y;const c=gi(a[2]);if(e(c))return c;const p=a.length==4?B(ev(a[3])):true;if(e(p))return p;if(c<1)return Y;if(c>q[3]-q[1]+1)return J;const k=lk(v,al(['g',q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return K;return get(q[1]+c-1,q[2]+k)},
  INDEX(a){if(ac(a,2,3))return Y;const q=rc(a[0]);if(!q)return Y;let r=gi(a[1]);if(e(r))return r;let c=1;if(a.length==3){c=gi(a[2]);if(e(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return Y;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return J;return get(q[1]+c-1,q[2]+r-1)},
  MATCH(a){if(ac(a,2,3))return Y;const v=ev(a[0]);if(e(v))return v;if(v===null)return K;const q=rc(a[1]);if(!q)return Y;let t=1;if(a.length==3){t=gi(a[2]);if(e(t))return t;t=Math.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return K;const k=lk(v,al(q),t);return k<0?K:k+1},
  CONCAT(a){let s='';for(const x of a){const q=rc(x);for(const v of q?al(q):[ev(x)]){const t=T(v);if(e(t))return t;s+=t}}return s},
  LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
  LEN(a){if(ac(a,1,1))return Y;const t=T(ev(a[0]));return e(t)?t:t.length},
  DATE(a){if(ac(a,3,3))return Y;const p=a.map(gi);for(const v of p)if(e(v))return v;const o=p[0]*12+p[1]-1,g=Math.floor(o/12),d=new Date(0);d.setUTCFullYear(g,o-g*12,1);const s=d.getTime()/864e5+p[2]-1+25569;return s>=61&&s<=2958465?s:Q},
  YEAR:a=>pa(a,0),MONTH:a=>pa(a,1),DAY:a=>pa(a,2)},
 bi=(o,a,b)=>{if(o=='&')return(s=>e(s)?s:(t=>e(t)?t:s+t)(T(b)))(T(a));if('=<>'.includes(o[0])){if(e(a))return a;if(e(b))return b;const p=or(a,b);return p==0?o.includes('='):p<0?o.includes('<'):o.includes('>')}const x=N(a);if(e(x))return x;const y=N(b);if(e(y))return y;if(o=='/')return y==0?Z:fi(x/y);if(o!='^')return fi(o=='+'?x+y:o=='-'?x-y:x*y);if(x==0&&y==0)return Q;if(x==0&&y<0)return Z;const p=Math.pow(x,y);return p!=p?Q:fi(p)},
 ev=n=>{switch(n[0]){case 'l':return n[1];case 'r':return get(n[1],n[2]);case 'g':return Y;case 'u':return n[1]=='+'?ev(n[2]):(x=>e(x)?x:-x||0)(N(ev(n[2])));case 'p':return(x=>e(x)?x:x/100)(N(ev(n[1])));case 'f':return(F[n[1]]||(()=>H))(n[2]);case 'b':return bi(n[1],ev(n[2]),ev(n[3]))}},
 fm=v=>e(v)?v.e:typeof v=='string'?JSON.stringify(v):v===!0?'TRUE':v===!1?'FALSE':''+(v||0);
 return od.map(r=>`${r}\t${fm(get(...at(r)))}\n`).join('');
}
for(const id of S.readdirSync(I)){const o=O+'/'+id;S.mkdirSync(o,{recursive:!0});S.writeFileSync(o+'/values.txt',wb(S.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
