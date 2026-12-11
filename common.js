// RWC 2027 picker: tournament data, engine and summary drawing (shared by every page)
const T={NZ:['New Zealand','#111111'],AUS:['Australia','#f2c200'],CHI:['Chile','#d52b1e'],HKC:['Hong Kong China','#de2910'],
RSA:['South Africa','#007a4d'],ITA:['Italy','#0064b5'],GEO:['Georgia','#e8e8e8'],ROU:['Romania','#fcd116'],
ARG:['Argentina','#75aadb'],FIJ:['Fiji','#62b5e5'],ESP:['Spain','#c60b1e'],CAN:['Canada','#d80621'],
IRE:['Ireland','#169b62'],SCO:['Scotland','#0b3c8c'],URU:['Uruguay','#5eb6e4'],POR:['Portugal','#006600'],
FRA:['France','#002395'],JPN:['Japan','#bc002d'],USA:['USA','#0a3161'],SAM:['Samoa','#1d4fa0'],
ENG:['England','#ffffff'],WAL:['Wales','#c8102e'],TGA:['Tonga','#a50000'],ZIM:['Zimbabwe','#319b42']};
const POOLS={A:['NZ','AUS','CHI','HKC'],B:['RSA','ITA','GEO','ROU'],C:['ARG','FIJ','ESP','CAN'],D:['IRE','SCO','URU','POR'],E:['FRA','JPN','USA','SAM'],F:['ENG','WAL','TGA','ZIM']};
const PL=Object.keys(POOLS);
// Official schedule (local kick-off times): no, day, time, pool, team1, team2, venue
const F=[[1,'Fri 1 Oct','18:45','A','AUS','HKC','Perth'],[2,'Sat 2 Oct','12:15','F','WAL','ZIM','Adelaide'],[3,'Sat 2 Oct','13:15','A','NZ','CHI','Perth'],[4,'Sat 2 Oct','17:45','E','FRA','USA','Melbourne'],[5,'Sat 2 Oct','20:15','F','ENG','TGA','Brisbane'],[6,'Sun 3 Oct','12:15','E','JPN','SAM','Newcastle'],[7,'Sun 3 Oct','14:15','B','RSA','ITA','Adelaide'],[8,'Sun 3 Oct','17:15','D','SCO','URU','Melbourne'],[9,'Sun 3 Oct','20:15','B','GEO','ROU','Townsville'],[10,'Mon 4 Oct','14:15','C','FIJ','ESP','Newcastle'],[11,'Mon 4 Oct','17:15','D','IRE','POR','Sydney (SFS)'],[12,'Mon 4 Oct','18:45','C','ARG','CAN','Brisbane'],
[13,'Fri 8 Oct','18:15','F','WAL','TGA','Melbourne'],[14,'Fri 8 Oct','20:15','F','ENG','ZIM','Adelaide'],[15,'Sat 9 Oct','12:15','E','USA','SAM','Perth'],[16,'Sat 9 Oct','17:10','A','NZ','AUS','Sydney (Stadium Aus)'],[17,'Sat 9 Oct','18:45','E','FRA','JPN','Brisbane'],[18,'Sat 9 Oct','20:15','A','CHI','HKC','Townsville'],[19,'Sun 10 Oct','12:15','C','FIJ','CAN','Adelaide'],[20,'Sun 10 Oct','15:15','C','ARG','ESP','Melbourne'],[21,'Sun 10 Oct','16:45','B','RSA','GEO','Brisbane'],[22,'Sun 10 Oct','17:45','D','IRE','SCO','Perth'],[23,'Mon 11 Oct','17:15','D','URU','POR','Newcastle'],[24,'Mon 11 Oct','19:45','B','ITA','ROU','Sydney (SFS)'],
[25,'Fri 15 Oct','17:15','A','NZ','HKC','Melbourne'],[26,'Fri 15 Oct','20:00','E','JPN','USA','Adelaide'],[27,'Fri 15 Oct','20:15','F','TGA','ZIM','Townsville'],[28,'Sat 16 Oct','13:15','C','ARG','FIJ','Adelaide'],[29,'Sat 16 Oct','15:10','A','AUS','CHI','Brisbane'],[30,'Sat 16 Oct','19:45','F','ENG','WAL','Sydney (Stadium Aus)'],[31,'Sat 16 Oct','20:15','C','ESP','CAN','Townsville'],[32,'Sun 17 Oct','12:15','B','ITA','GEO','Newcastle'],[33,'Sun 17 Oct','14:45','D','IRE','URU','Melbourne'],[34,'Sun 17 Oct','16:15','D','SCO','POR','Brisbane'],[35,'Sun 17 Oct','19:45','E','FRA','SAM','Sydney (SFS)'],[36,'Sun 17 Oct','19:15','B','RSA','ROU','Perth']];
const ROUNDS=[{n:1,d:'1–4 Oct',g:F.slice(0,12)},{n:2,d:'8–11 Oct',g:F.slice(12,24)},{n:3,d:'15–17 Oct',g:F.slice(24,36)}];
// Knockouts: no, stage label, day, time, venue, slot1, slot2
const K=[[37,'R16 1','Sat 23 Oct','14:15','Sydney (SFS)','C2','F2'],[38,'R16 2','Sat 23 Oct','15:45','Brisbane','A1','3A'],[39,'R16 3','Sat 23 Oct','19:15','Melbourne','E1','D2'],[40,'R16 4','Sat 23 Oct','18:45','Perth','B1','3B'],[41,'R16 5','Sun 24 Oct','14:15','Sydney (SFS)','C1','3C'],[42,'R16 6','Sun 24 Oct','16:45','Melbourne','D1','3D'],[43,'R16 7','Sun 24 Oct','18:15','Brisbane','A2','E2'],[44,'R16 8','Sun 24 Oct','18:45','Perth','F1','B2'],
[45,'QF 1','Sat 30 Oct','16:45','Sydney (Stadium Aus)','W38','W40'],[46,'QF 2','Sat 30 Oct','18:45','Brisbane','W37','W39'],[47,'QF 3','Sun 31 Oct','16:00','Brisbane','W41','W42'],[48,'QF 4','Sun 31 Oct','20:00','Sydney (Stadium Aus)','W43','W44'],
[49,'Semi 1','Fri 5 Nov','20:00','Sydney (Stadium Aus)','W45','W46'],[50,'Semi 2','Sat 6 Nov','20:00','Sydney (Stadium Aus)','W47','W48'],[51,'Bronze final','Fri 12 Nov','19:45','Sydney (Stadium Aus)','L49','L50'],[52,'Final','Sat 13 Nov','20:00','Sydney (Stadium Aus)','W49','W50']];
const KM=Object.fromEntries(K.map(k=>[k[0],k]));
const NEXT={37:'QF 2',38:'QF 1',39:'QF 2',40:'QF 1',41:'QF 3',42:'QF 3',43:'QF 4',44:'QF 4',45:'Semi 1',46:'Semi 1',47:'Semi 2',48:'Semi 2',49:'Final',50:'Final'};
const THIRD_OPTS={A:'C/E/F',B:'D/E/F',C:'A/E/F',D:'B/E/F'};
// World Rugby R16 third-place permutations: which 3rd plays each of A1–D1
const EF={AB:{E:'A',F:'B'},AC:{E:'B',F:'D'},AD:{E:'A',F:'D'},BC:{E:'B',F:'C'},BD:{E:'A',F:'C'},CD:{E:'C',F:'D'}};
function alloc(q){const m={},fix={A:'C',B:'D',C:'A',D:'B'};for(const p of 'ABCD')if(q.includes(p))m[fix[p]]=p;
 const ef=q.filter(p=>p==='E'||p==='F'),open='ABCD'.split('').filter(w=>!m[w]);
 if(ef.length===1)m[open[0]]=ef[0];
 if(ef.length===2){const r=EF[q.filter(p=>'ABCD'.includes(p)).sort().join('')];m[r.E]='E';m[r.F]='F'}
 return m}

const FLAG={'NZ':'nz','AUS':'au','CHI':'cl','HKC':'hk','RSA':'za','ITA':'it','GEO':'ge','ROU':'ro','ARG':'ar','FIJ':'fj','ESP':'es','CAN':'ca','IRE':'ie','SCO':'gb-sct','URU':'uy','POR':'pt','FRA':'fr','JPN':'jp','USA':'us','SAM':'ws','ENG':'gb-eng','WAL':'gb-wls','TGA':'to','ZIM':'zw'};

// ---- Engine: works out tables, thirds and bracket from a picks state {p,t,k}
function engine(s){
 const C={};
 function pool(L){if(C[L])return C[L];
  const rows=POOLS[L].map(c=>({c,P:0,W:0,L:0,Pts:0})),by=Object.fromEntries(rows.map(r=>[r.c,r]));
  const g=F.filter(f=>f[3]===L);let done=0;
  for(const f of g){const w=s.p[f[0]];if(!w)continue;done++;const l=w===f[4]?f[5]:f[4];by[w].P++;by[w].W++;by[w].Pts+=4;by[l].P++;by[l].L++}
  const complete=done===g.length,ties=[];let order=[...rows].sort((a,b)=>b.Pts-a.Pts);
  if(complete){const out=[];let i=0;
   while(i<order.length){const grp=order.filter(r=>r.Pts===order[i].Pts);i+=grp.length;
    if(grp.length===1){out.push(grp[0]);continue}
    const codes=grp.map(r=>r.c),key=L+':'+[...codes].sort().join(','),ord=(s.t[key]||[]).filter(c=>codes.includes(c));
    const seq=[...ord,...codes.filter(c=>!ord.includes(c))];
    if(ord.length<codes.length-1)ties.push({key,codes,ord,need:codes.length-1,pts:grp[0].Pts,L});
    seq.forEach(c=>out.push(by[c]))}
   order=out}
  return C[L]={rows:order,complete,done:complete&&!ties.length,ties,picked:done}}
 function thirds(){if(C.th!==undefined)return C.th;
  if(!PL.every(L=>pool(L).done))return C.th=null;
  const th=PL.map(L=>({...pool(L).rows[2],pl:L})).sort((a,b)=>b.Pts-a.Pts);
  let q=null,tie=null;
  if(th[3].Pts>th[4].Pts)q=th.slice(0,4);
  else{const cut=th[3].Pts,above=th.filter(r=>r.Pts>cut),grp=th.filter(r=>r.Pts===cut),need=4-above.length,codes=grp.map(r=>r.c);
   const key='3rd:'+[...codes].sort().join(','),ord=(s.t[key]||[]).filter(c=>codes.includes(c));
   if(ord.length>=need)q=[...above,...ord.slice(0,need).map(c=>grp.find(r=>r.c===c))];
   else tie={key,codes,ord,need,pts:cut,L:'3rd'};
   const rest=[...ord,...codes.filter(c=>!ord.includes(c))].map(c=>grp.find(r=>r.c===c));
   th.splice(above.length,grp.length,...rest)}
  return C.th={list:th,q:q&&q.map(r=>r.pl),tie}}
 function team(slot){
  if(/^[A-F][12]$/.test(slot)){const p=pool(slot[0]);return p.done?p.rows[+slot[1]-1].c:null}
  if(slot[0]==='3'){const th=thirds();if(!th||!th.q)return null;return pool(alloc(th.q)[slot[1]]).rows[2].c}
  const k=KM[+slot.slice(1)],a=team(k[5]),b=team(k[6]),w=kw(k[0]);
  if(!w)return null;return slot[0]==='W'?w:(w===a?b:a)}
 function kw(no){const k=KM[no],a=team(k[5]),b=team(k[6]),w=s.k[no];return a&&b&&(w===a||w===b)?w:null}
 return {pool,thirds,team,kw}}
function label(slot){if(/^[A-F]1$/.test(slot))return 'Winner Pool '+slot[0];if(/^[A-F]2$/.test(slot))return 'Runner-up Pool '+slot[0];
 if(slot[0]==='3')return '3rd Pool '+THIRD_OPTS[slot[1]];return (slot[0]==='W'?'Winner ':'Loser ')+KM[+slot.slice(1)][1]}

// Snapshot saved when someone publishes
function snapshot(s){const E=engine(s),th=E.thirds(),pools={},ko={};
 for(const L of PL)pools[L]={rows:E.pool(L).rows.map(r=>({c:r.c,W:r.W,L:r.L,Pts:r.Pts})),q3:!!(th&&th.q&&th.q.includes(L))};
 for(const k of K)ko[k[0]]={a:E.team(k[5]),b:E.team(k[6]),w:E.kw(k[0])};
 return {pools,ko,champion:E.kw(52)}}

// ---- Shared bits for drawing
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const has=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const nm=c=>has(T,c)?T[c][0]:'',dot=c=>has(FLAG,c)?`<img class="flag" src="flags/${FLAG[c]}.svg" alt="" width="24" height="18">`:'<span class="flag none"></span>';
const CROWN=`<svg class="crown" viewBox="0 0 64 44" aria-hidden="true"><path d="M4 40h56l-4-30-14 12L32 3 22 22 8 10z" fill="#f5c518" stroke="#a9780a" stroke-width="2.5" stroke-linejoin="round"/><circle cx="8" cy="9" r="4" fill="#f5c518" stroke="#a9780a" stroke-width="2"/><circle cx="32" cy="4" r="4" fill="#f5c518" stroke="#a9780a" stroke-width="2"/><circle cx="56" cy="9" r="4" fill="#f5c518" stroke="#a9780a" stroke-width="2"/><rect x="4" y="34" width="56" height="7" rx="2" fill="#e0a800"/></svg>`;

// Summary: pool tables + bracket with gold winner boxes + crowned champion
function summaryHTML(snap){
 const tables=PL.map(L=>{const P=snap.pools[L];return `<div class="pool"><h3>Pool ${L}</h3><table><thead><tr><th></th><th>Team</th><th>W</th><th>L</th><th>Pts</th></tr></thead><tbody>${P.rows.map((r,i)=>`<tr class="${i<2?'q':i===2&&P.q3?'q3':'out'}"><td>${i+1}</td><td class="tm">${dot(r.c)}${esc(nm(r.c))}</td><td>${+r.W||0}</td><td>${+r.L||0}</td><td><b>${+r.Pts||0}</b></td></tr>`).join('')}</tbody></table></div>`}).join('');
 const box=no=>{const m=snap.ko[no]||{},side=c=>`<div class="${c&&c===m.w?'w':'l'}">${dot(c)}<span>${esc(nm(c)||'TBD')}</span></div>`;
  return `<div class="bx"><small>${KM[no][1]}</small>${side(m.a)}${side(m.b)}</div>`};
 const col=(t,nos)=>`<div class="col"><h4>${t}</h4><div class="cb">${nos.map(box).join('')}</div></div>`;
 const ch=snap.champion;
 const champ=`<div class="champcard">${CROWN}<div class="cn">${dot(ch)}${esc(nm(ch)||'TBD')}</div><small>World champions</small></div><div class="bronze">${box(51)}</div>`;
 return `<h2 class="sh">Pool tables</h2><div class="grid">${tables}</div>
 <div class="key"><span><i style="background:var(--win)"></i>Through as top two</span><span><i style="background:var(--acc)"></i>Through as a best third</span></div>
 <h2 class="sh">Knockouts</h2><div class="scroll"><div class="bk">${col('Round of 16',[38,40,37,39,41,42,43,44])}${col('Quarter-finals',[45,46,47,48])}${col('Semi-finals',[49,50])}<div class="col fin"><h4>Final</h4><div class="cb">${box(52)}${champ}</div></div></div></div>`}
