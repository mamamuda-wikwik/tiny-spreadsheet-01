import{readFileSync as R,readdirSync as D,mkdirSync as K,writeFileSync as W}from'node:fs';
import{tmpdir as T}from'node:os';
const DV='#DIV/0!',VL='#VALUE!',RF='#REF!',NM='#NAME?',NA='#N/A',NU='#NUM!',CI='#CIRC!';
function N(v){if(typeof v!='string')return+v||0;let m=/^([+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?)\s*(%?)$/.exec(v.trim());if(!m)throw VL;let x=Number(m[1]);return m[5]?x/100:x}
function Tx(v){if(typeof v=='number')return''+ +v.toPrecision(15);return v==null?'':v===true?'TRUE':v===false?'FALSE':v}
function Bo(v){if(typeof v!='string')return!!v;let t=v.toLowerCase();if(t=='true')return!0;if(t=='false')return!1;throw VL}
function cp(a,b){a??=df(b);b??=df(a);let x=typeof a,y=typeof b;if(x!=y)return x=='number'||y=='boolean'?-1:1;if(x=='string'){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
const df=v=>typeof v=='number'?0:typeof v=='string'?'':!1;
const TH=x=>{throw x};
function ck(x){if(!isFinite(x))throw NU;return x||0}
function bn(o,l,r){
  if(o=='&')return Tx(l)+Tx(r);
  if(o[0]=='='||o[0]=='<'||o[0]=='>'){let c=cp(l,r);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}
  let a=N(l),b=N(r);
  if(o=='/'&&b==0)throw DV;
  let x={'+':a+b,'-':a-b,'*':a*b,'/':a/b}[o]??a**b;
  if(o=='^'&&!a){if(!b)throw NU;if(b<0)throw DV}
  return ck(x);
}
function Z(g,i){return Math.trunc(N(ev(g[i])))}
function BB(a){return Array.isArray(a)&&(a[0]=='R'?a.slice(1):a[0]=='r'?[a[1],a[2],a[1],a[2]]:null)}
function L(a){let b=BB(a);if(!b)return null;let o=[];for(let r=b[1];r<=b[3];r++)for(let c=b[0];c<=b[2];c++)o.push(c*1000+r);return o}
function ag(g){let s=0,n=0,mn=1/0,mx=-1/0;for(let a of g)for(let v of L(a)?.map(cell)??[N(ev(a))]){if(v?.e)throw v.e;if(typeof v=='number'){s+=v;n++;mn=Math.min(mn,v);mx=Math.max(mx,v)}}return[s,n,mn,mx]}
function ct(g){let n=0;for(let a of g){let c=L(a);if(c){for(let k of c)if(typeof cell(k)=='number')n++}else{try{let v=ev(a);if(v!=null&&typeof v!='string')n++;else if(typeof v=='string'){try{N(v);n++}catch(e){}}}catch(e){}}}return n}
function cc(g){let o='';for(let a of g)for(let v of L(a)?.map(cell)??[ev(a)]){if(v?.e)throw v.e;o+=Tx(v)}return o}
function lk(v,ks,t){let b=-1;for(let i=0;i<ks.length;i++){let x=cell(ks[i]);if(x==null||typeof x!=typeof v)continue;let c=cp(x,v);if(!t){if(!c)return i}else{if(t==1?c>0:c<0)break;b=i}}return b}
const FN='SUM AVERAGE MIN MAX COUNT CONCAT IF VLOOKUP INDEX MATCH LEFT RIGHT LEN DATE YEAR MONTH DAY'.split(' ');
function call(f,g){
  if(f<0)throw NM;let a='00000023221113111'[f];if(g.length<a)throw VL;
  if(f<4){let r=ag(g);return f==0?ck(r[0]):f==1?r[1]?ck(r[0]/r[1]):TH(DV):r[1]?(f==2?r[2]:r[3]):0}
  if(f==4)return ct(g);
  if(f==5)return cc(g);
  if(f==6)return Bo(ev(g[0]))?ev(g[1]):g.length>2?ev(g[2]):false;
  if(f==7){
    let v=ev(g[0]);if(v==null)throw NA;
    let b=BB(g[1]);if(!b)throw VL;
    let c=Z(g,2),ap=g.length>3?Bo(ev(g[3])):true;
    if(c<1||c>b[2]-b[0]+1)throw c<1?VL:RF;
    let p=lk(v,L(['R',b[0],b[1],b[0],b[3]]),ap?1:0);if(p<0)throw NA;
    return cell((b[0]+c-1)*1000+b[1]+p);
  }
  if(f==8){
    let b=BB(g[0]);if(!b)throw VL;
    let r=Z(g,1),row=r,col=1;
    if(g.length>2)col=Z(g,2);
    else if(b[3]==b[1]&&b[2]>b[0]){col=r;row=1}
    if(row<1||col<1)throw VL;if(row>b[3]-b[1]+1||col>b[2]-b[0]+1)throw RF;
    return cell((b[0]+col-1)*1000+b[1]+row-1);
  }
  if(f==9){
    let v=ev(g[0]);if(v==null)throw NA;
    let b=BB(g[1]);if(!b)throw VL;
    let t=g.length>2?Math.sign(Z(g,2)):1;
    if(b[3]>b[1]&&b[2]>b[0])throw NA;
    let p=lk(v,L(['R',b[0],b[1],b[2],b[3]]),t);if(p<0)throw NA;return p+1;
  }
  if(f>=10&&f<=12){let s=Tx(ev(g[0]));if(f==12)return s.length;let n=g.length>1?Z(g,1):1;if(n<0)throw VL;return f==10?s.slice(0,n):n==0?'':s.slice(-n)}
  if(f==13){
    let y=Z(g,0),m=Z(g,1),d=Z(g,2);
    if(y<1900||y>9999)throw NU;
    let s=Date.UTC(y,m-1,d)/864e5+25569;if(!(s>=61)||s>2958465)throw NU;return s;
  }
  let x=Z(g,0);
  if(x<61||x>2958465)throw NU;
  let d=new Date((x-25569)*864e5);return f==14?d.getUTCFullYear():f==15?d.getUTCMonth()+1:d.getUTCDate();
}
function ev(n){
  if(n==null||typeof n!='object')return n;
  if(n[0]=='r'){let v=cell(n[1]*1000+n[2]);if(v?.e)throw v.e;return v}
  if(n[0]=='R')throw VL;
  if(n[0]=='f'){let v=call(n[1],n[2]);if(v?.e)throw v.e;return v}
  if(n[0]=='e')throw n[1];
  return bn(n[0],ev(n[1]),ev(n[2]));
}
let G={},H={},Y={},CY={},sc={};
function cell(k){if(k in Y)return Y[k];if(!(k in H))return G[k]??null;try{return Y[k]=CY[k]?{e:CI}:ev(G[k])}catch(e){return Y[k]={e}}}
let S='',P=0,RC=[];
function sk(){while(S[P]<=' ')P++}
function wd(){let m=/^[A-Za-z0-9_$.]+/.exec(S.slice(P));P+=m[0].length;return m[0]}
function nm(){let m=/^\d+(\.\d+)?/.exec(S.slice(P));P+=m[0].length;return+m[0]}
function st(){let m=S.slice(P).match(/^"((?:[^"]|"")*)"/);P+=m[0].length;return m[1].replaceAll('""','"')}
function rf(w){let m=/^\$?([A-Za-z])\$?([1-9]\d{0,2})$/.exec(w);return m?[(m[1].charCodeAt(0)|32)-97,m[2]-1]:null}
function pr(){
  sk();let c=S[P];
  if(c>='0'&&c<='9')return nm();
  if(c=='"')return st();
  if(c=='('){P++;let v=ex(1);sk();if(S[P]==')')P++;return v}
  if(c&&/[A-Za-z$_]/.test(c)){
    let w=wd(),u=w.toUpperCase();sk();
    if(S[P]=='('){P++;let g=[];sk();if(S[P]!=')')for(;;){g.push(ex(1));if(S[P]!=',')break;P++}if(S[P]==')')P++;return['f',FN.indexOf(u),g]}
    let m=rf(w);
    if(m){let a=m[0],b=m[1];sk();if(S[P]==':'){P++;sk();let r=rf(wd());if(r){let p=Math.min(a,r[0]),q=Math.min(b,r[1]),s=Math.max(a,r[0]),t=Math.max(b,r[1]);for(let y=q;y<=t;y++)for(let x=p;x<=s;x++)RC.push(x*1000+y);return['R',p,q,s,t]}}RC.push(a*1000+b);return['r',a,b]}
    if(u=='TRUE')return true;
    if(u=='FALSE')return false;
    return['e',NM];
  }
  return['e',VL];
}
function un(){sk();let c=S[P];if(c=='-'||c=='+'){P++;let v=un();return c=='-'?['-',0,v]:v}let v=pr();for(sk();S[P]=='%';sk()){P++;v=['/',v,100]}return v}
function ex(p){let l=un();for(;;){sk();let o=S.substr(P,2),q=o=='<>'||o=='<='||o=='>='?1:0;if(!q){let c=S[P];q={'=':1,'<':1,'>':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5}[c]||0;o=c}if(!q||q<p)break;P+=o.length;l=[o,l,ex(q+1)]}return l}
let{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O}=process.env;
if(!O){try{K('/output',{recursive:true});O='/output'}catch(e){O=T()}}
for(let id of D(I).sort()){
  G={};H={};Y={};CY={};
  let lines=R(I+'/'+id+'/workbook.txt','utf8').split('\n'),forms=[];
  for(let ln of lines){
    let t=ln.indexOf('\t');if(t<0)continue;
    let k=(ln.charCodeAt(0)-65)*1000+(ln.slice(1,t)-1),v=ln.slice(t+1);
    if(v[0]=='='){S=v.slice(1);P=0;RC=[];G[k]=ex(1);H[k]=1;sc[k]=RC;forms.push(k)}
    else G[k]=v[0]=="'"?v.slice(1):v=='TRUE'?true:v=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(v)?+v:v;
  }
  for(let k in H){let seen={},st=sc[k].slice();while(st.length){let x=st.pop();if(x==k){CY[k]=1;break}if(x in H&&!seen[x]){seen[x]=1;st.push(...sc[x])}}}
  let out='';
  for(let k of forms){
    let v=cell(k),s=v==null?0:typeof v=='number'?v:typeof v=='string'?JSON.stringify(v):v===true?'TRUE':v===false?'FALSE':v.e;
    out+=String.fromCharCode(65+k/1000|0)+(k%1000+1)+'\t'+s+'\n';
  }
  let p=O+'/'+id;K(p,{recursive:true});
  W(p+'/values.txt',out);
}
