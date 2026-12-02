const fs=require("fs");
const DB=eval(fs.readFileSync(__dirname+"/../data/characters.js","utf8")+";ROSTER_DATA");
const E=require("../engine.js");
// 1) cada clave de reglas debe existir en el roster
const dead=[];
for(const [list,keys] of Object.entries(E.L)) for(const k of keys){ if(!DB.some(c=>E._matches(c,k))) dead.push(list+":"+k); }
for(const k of Object.keys(E.WEAK)) if(!DB.some(c=>E._matches(c,k))) dead.push("WEAK:"+k);
console.log("claves sin personaje:",dead);
const f=n=>{const x=DB.filter(c=>E._matches(c,E._N(n)));if(x.length!==1)console.log("!! ambiguo/ninguno",n,x.map(c=>c.name));return x[0]};
const S=m=>E.buildSheet(Object.fromEntries(Object.entries(m).map(([k,v])=>[k,f(v)])));
const sc=(arena,time)=>({arena,time,arenaLabel:arena,timeLabel:time});
const show=(t,r)=>{console.log("\n=== "+t,"A",r.scoreA.toFixed(1),"B",r.scoreB.toFixed(1),"→",r.winnerReferee);[...r.eventsA.map(e=>"A "+e.phase+" "+e.kind+" "+e.code),...r.eventsB.map(e=>"B "+e.phase+" "+e.kind+" "+e.code)].forEach(x=>console.log("  ",x))};
const base={fuerza:"All Might",velocidad:"Tenya Iida",habilidades:"Satoru Gojo",iq:"Momo Yaoyorozu",durabilidad:"Kirishima",arma:"Kento Nanami",voluntad:"Monkey D. Luffy",debilidad:"Kyoka Jiro",estetica:"Nico Robin",mentalidad:"Giyu"};
// Test 1: Deku sin durabilidad vs con Tracer; Alya en debilidad + Giyu
const A=S({...base,fuerza:"Izuku Midoriya",durabilidad:"Mina Ashido",debilidad:"Alisa Mikhailovna",mentalidad:"Giyu Tomioka"});
const B=S({...base,fuerza:"Izuku Midoriya",durabilidad:"Mina Ashido",habilidades:"Tracer",debilidad:"Alisa Mikhailovna",mentalidad:"Mikhail Asimov"});
show("Deku sin cura / Alya+Giyu  vs  Deku+Tracer",E.duel(A,B,sc("ARENA_PLAIN","TIME_OF_DAY_DAY")));
// Test 2: demonios de día en el mar vs usuario de fruta
const C=S({...base,fuerza:"Muzan",velocidad:"Akaza",habilidades:"Kokushibo",debilidad:"Nezuko"});
const D=S({...base,fuerza:"Kaido",habilidades:"Trafalgar Law",durabilidad:"Aokiji",debilidad:"Buggy"});
show("Demonios Día/Mar vs Frutas",E.duel(C,D,sc("ARENA_SEA","TIME_OF_DAY_DAY")));
show("Demonios Noche/Planicie vs Frutas",E.duel(C,D,sc("ARENA_PLAIN","TIME_OF_DAY_NIGHT")));
// Test 3: Sombra vs cyborgs; Asta antimagia; 1 MORE persona
const G=S({...base,habilidades:"Sombra",iq:"Silver Wolf"});
const H=S({...base,fuerza:"Genji",velocidad:"Firefly",durabilidad:"D.Va",debilidad:"Mitsuru Kirijo",arma:"Boothill"});
show("EMP vs tech + Mitsuru",E.duel(G,H,sc("ARENA_ROCKS","TIME_OF_DAY_DAY")));
const I=S({...base,habilidades:"Asta",debilidad:"Mitsuru"});
const J=S({...base,habilidades:"Roxy Migurdia",arma:"Endeavor"});
show("Asta antimagia + fuego",E.duel(I,J,sc("ARENA_FOREST","TIME_OF_DAY_DAY")));
// Test 4: draft y torneo 3 jugadores
const rd=new E.RoomDraft(DB,["p1","p2","p3"],42);
const hs={};["p1","p2","p3"].forEach(p=>hs[p]=rd.draw(p));
const same=hs.p1.find(id=>hs.p2.includes(id));
console.log("\ncartas repetidas entre manos:",same);
if(same){const r1=rd.lock("p1",same,"fuerza");const r2=rd.lock("p2",same,"fuerza");console.log("p1",r1.ok,"p2",r2.ok,r2.reason,"redibujo",r2.hand?.length);}
console.log("reroll",rd.reroll("p3").ok,rd.reroll("p3").reason);
// partida completa automática
const slots=E.SLOTS.map(s=>s.key);
for(let t=0;t<10;t++)for(const p of ["p1","p2","p3"]){const pl=rd.players[p];if(Object.keys(pl.sheet).length>=10)continue;if(!pl.hand.length)rd.draw(p);const free=slots.find(s=>!pl.sheet[s]);rd.lock(p,pl.hand[0],free);}
const T=E.runTournament(["p1","p2","p3"].map(id=>({id,name:id,sheet:rd.sheetFor(id)})),E.rollScenario(E.mulberry32(7)));
console.log("torneo:",T.standings.map(s=>s.id+" "+s.pts+"pts"),"duelos",T.duels.length, "ficha p1 completa", Object.keys(rd.players.p1.sheet).length);
console.log("eventos duelo1 A:",T.duels[0].result.eventsA.length,"| B:",T.duels[0].result.eventsB.length);
// Tests v3: SPEED_TIER, Subaru + telepatía, ARENA_SNOW y totales
const CHK=(n,ok)=>console.log((ok?"OK  ":"FAIL")+" "+n);
const codes=r=>[...r.eventsA,...r.eventsB].map(e=>e.code);
let rr=E.duel(S({...base,velocidad:"Tracer"}),S(base),sc("ARENA_PLAIN","TIME_OF_DAY_NIGHT")); CHK("Tracer TIER_5 vs TIER_1 → BLITZ",codes(rr).includes("BLITZ"));
rr=E.duel(S({...base,velocidad:"Feixiao"}),S({...base,velocidad:"Katsuki Bakugo"}),sc("ARENA_PLAIN","TIME_OF_DAY_NIGHT")); CHK("Feixiao T3 > Bakugo T2 → iniciativa",codes(rr).includes("TIER")&&!codes(rr).includes("BLITZ"));
rr=E.duel(S({...base,iq:"Subaru",habilidades:"Kafka"}),S(base),sc("ARENA_PLAIN","TIME_OF_DAY_NIGHT")); CHK("Subaru + telepatía activa (Kafka en Habilidades)",codes(rr).includes("SUBARU_SATELLA"));
rr=E.duel(S({...base,fuerza:"Bakugo",velocidad:"Hagakure"}),S({...base,fuerza:"Simo",velocidad:"Lyudmila"}),sc("ARENA_SNOW","TIME_OF_DAY_DAY")); CHK("ARENA_SNOW: frío vs especialistas",codes(rr).includes("SNOW_COLD")&&codes(rr).includes("SNOW_SPEC"));
CHK("466 cartas / 23 universos",DB.length===466&&new Set(DB.map(c=>c.universe)).size===23);
CHK("sin tagsPending",!DB.some(c=>c.tagsPending));

// Tests v4: Slot-Gating (habilidades activas solo en Habilidades / Arma)
const PL=sc("ARENA_PLAIN","TIME_OF_DAY_NIGHT"), plain=S(base);
const cd=(x,y)=>codes(E.duel(x,y,PL));
CHK("Aizawa en Velocidad NO ejecuta Erasure",!cd(S({...base,velocidad:"Eraser Head"}),plain).includes("ERASURE"));
CHK("Aizawa en Habilidades SÍ ejecuta Erasure",cd(S({...base,habilidades:"Eraser Head"}),plain).includes("ERASURE"));
CHK("Aizawa en Arma (equipo propio) SÍ ejecuta Erasure",cd(S({...base,arma:"Eraser Head"}),plain).includes("ERASURE"));
CHK("Aizawa en IQ NO ejecuta Erasure",!cd(S({...base,iq:"Eraser Head"}),plain).includes("ERASURE"));
CHK("Deku en IQ sin cura: sin SELF_DESTRUCT (no usa One For All)",!codes(E.duel(S({...base,iq:"Izuku Midoriya",durabilidad:"Mina Ashido"}),plain,PL)).includes("SELF_DESTRUCT"));
CHK("Deku en Habilidades sin cura: SELF_DESTRUCT",codes(E.duel(S({...base,habilidades:"Izuku Midoriya",durabilidad:"Mina Ashido"}),plain,PL)).includes("SELF_DESTRUCT"));
CHK("Tracer en Velocidad conserva TIER_5 (BLITZ) pero sin bucle temporal",(()=>{const c=cd(S({...base,velocidad:"Tracer"}),plain);return c.includes("BLITZ")&&!c.includes("LOOP");})());
CHK("Asta en Fuerza NO aplica antimagia al rival",!cd(S({...base,fuerza:"Asta"}),plain).includes("ANTIMAGIC"));
CHK("Asta en Habilidades SÍ aplica antimagia",cd(S({...base,habilidades:"Asta"}),plain).includes("ANTIMAGIC"));
CHK("Sombra en IQ NO ejecuta PEM contra cyborgs",!cd(S({...base,iq:"Sombra"}),S({...base,fuerza:"Genji"})).includes("EMP"));
CHK("Sombra en Habilidades SÍ ejecuta PEM",cd(S({...base,habilidades:"Sombra"}),S({...base,fuerza:"Genji"})).includes("EMP"));
CHK("Rasgo pasivo conserva efecto fuera de Habilidades (Genji cyborg en Fuerza apagado por PEM)",cd(S({...base,habilidades:"Sombra"}),S({...base,fuerza:"Genji"})).includes("EMP"));
