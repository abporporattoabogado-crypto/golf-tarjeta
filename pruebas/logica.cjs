/* Comprueba los cálculos y los datos de cancha de index.html. Uso: node pruebas/logica.cjs */
const fs = require('fs'), path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const bloque = html.match(/\/\* <logica>[\s\S]*?\/\* <\/logica> \*\//);
eval(bloque[0] + ';globalThis.L={redondear,handicapCancha,handicapJuego,golpesRecibidos,puntosStableford,resumenRonda,validarCancha,puttsValidos,greenEnRegulacion,golpesMatch,hoyoMatch,resumenMatch,textoMatch,resumenContraPar,yardasEntre,golpesLimpios,resumenDe,grupoDe,posicionesGrupo,CANCHAS_AAG};');
const L = globalThis.L; let fallas = 0;
const ok = (nombre, cond, extra) => { if (!cond) fallas++; console.log((cond ? 'OK    ' : 'FALLA ') + nombre + (extra ? ' -> ' + extra : '')); };
const suma = a => a.reduce((x, y) => x + y, 0);

/* Totales oficiales (par y yardas) de cada cancha, tee Blanco. */
const totales = { 'villa-allende':[72,6053], 'valle-del-golf':[72,6061], 'ascochinga':[71,6148], 'la-cumbre':[70,5695], 'alta-gracia':[72,6527], 'potrerillo':[72,6055], 'las-delicias':[71,6514] };
for (const c of L.CANCHAS_AAG) {
  const t = totales[c.id];
  ok('datos de ' + c.id, t && suma(c.par) === t[0] && suma(c.yardas) === t[1] && L.validarCancha(c).length === 0 &&
     c.hcp.slice(0, 9).every(v => v % 2 === 1) && c.hcp.slice(9).every(v => v % 2 === 0), 'par ' + suma(c.par) + ', ' + suma(c.yardas) + ' yardas');
}
ok('formula del handicap de cancha', Math.abs(L.handicapCancha(10, 113, 72, 72) - 10) < 1e-9 && Math.abs(L.handicapCancha(20, 130, 70.5, 72) - (20 * 130 / 113 - 1.5)) < 1e-9);
ok('redondeo: 12,5 sube a 13 y 12,49 baja a 12', L.redondear(12.5) === 13 && L.redondear(12.49) === 12);
let bien = true; for (let hj = -10; hj <= 54; hj++) { let s = 0; for (let si = 1; si <= 18; si++) s += L.golpesRecibidos(hj, si); if (s !== hj) bien = false; }
ok('la suma de golpes recibidos es el handicap de juego (de +10 a 54)', bien);
ok('juego 15: recibe en hcp 15 y no en hcp 16', L.golpesRecibidos(15, 15) === 1 && L.golpesRecibidos(15, 16) === 0);
ok('juego 20: dos golpes en hcp 1 y 2, uno en hcp 3', L.golpesRecibidos(20, 1) === 2 && L.golpesRecibidos(20, 2) === 2 && L.golpesRecibidos(20, 3) === 1);
ok('juego +2: devuelve en hcp 17 y 18', L.golpesRecibidos(-2, 18) === -1 && L.golpesRecibidos(-2, 17) === -1 && L.golpesRecibidos(-2, 16) === 0);
ok('Stableford: par neto 2, birdie neto 3, bogey neto 1, doble neto 0', L.puntosStableford(4, 5, 1) === 2 && L.puntosStableford(4, 4, 1) === 3 && L.puntosStableford(4, 6, 1) === 1 && L.puntosStableford(4, 7, 1) === 0 && L.puntosStableford(4, 9, 1) === 0);
const c = L.CANCHAS_AAG[0], t = L.resumenRonda({ hJuego: 15, par: c.par, hcp: c.hcp, golpes: c.par.map(p => p + 1) });
ok('ronda toda en bogey con juego 15: 90 golpes, neto 75, 33 puntos', t.golpes === 90 && t.neto === 75 && t.puntos === 33 && t.completa && t.neto === t.golpes - 15);
const g2 = c.par.slice(); g2[0] = 'x'; g2[17] = null; const t2 = L.resumenRonda({ hJuego: 15, par: c.par, hcp: c.hcp, golpes: g2 });
ok('hoyo levantado: 0 puntos y no suma golpes; hoyo sin jugar no cuenta', t2.jugados === 17 && t2.conGolpes === 16 && t2.levantados === 1 && !t2.completa && t2.hoyos[0].puntos === 0 && t2.hoyos[17].puntos === null);
const mal = JSON.parse(JSON.stringify(c)); mal.hcp[1] = 17; ok('detecta un handicap de hoyo repetido', L.validarCancha(mal).length === 1);
const mal2 = JSON.parse(JSON.stringify(c)); mal2.par[3] = 2; mal2.slope = 200; ok('detecta par y slope fuera de rango', L.validarCancha(mal2).length === 2);
/* Putts: dato aparte, incluido en los golpes. */
const base = { hJuego: 15, par: c.par, hcp: c.hcp };
const tp1 = L.resumenRonda(Object.assign({}, base, { golpes: c.par.map(p => p + 1), putts: c.par.map(() => 2) }));
ok('los putts no cambian golpes, neto ni puntos', tp1.golpes === 90 && tp1.neto === 75 && tp1.puntos === 33);
ok('todo en bogey con 2 putts: 36 putts, 0 greens en regulacion, 0 tres putts', tp1.putts === 36 && tp1.conPutts === 18 && tp1.gir === 0 && tp1.tresPutts === 0 && tp1.ida.putts === 18 && tp1.vuelta.putts === 18);
const tp2 = L.resumenRonda(Object.assign({}, base, { golpes: c.par.slice(), putts: c.par.map(() => 2) }));
ok('todo en par con 2 putts: 18 greens en regulacion', tp2.gir === 18 && tp2.putts === 36);
const g3 = c.par.slice(), p3 = c.par.map(() => null); g3[0] = c.par[0] + 2; p3[0] = 3; g3[1] = c.par[1] - 1; p3[1] = 1; g3[2] = 4; p3[2] = 4; g3[3] = 'x'; p3[3] = 2; g3[4] = null; p3[4] = 2;
const tp3 = L.resumenRonda(Object.assign({}, base, { golpes: g3, putts: p3 }));
ok('tres putts, green en regulacion con birdie, putts invalidos y hoyos sin golpes', tp3.conPutts === 2 && tp3.putts === 4 && tp3.tresPutts === 1 && tp3.gir === 1 && tp3.hoyos[0].gir === false && tp3.hoyos[1].gir === true && tp3.hoyos[2].puttsMal === true && tp3.hoyos[2].putts === null && tp3.hoyos[3].putts === null && tp3.hoyos[4].putts === null);
ok('hoyo en uno: 1 golpe y 0 putts vale; putts iguales o mayores que los golpes no', L.puttsValidos(1, 0) && !L.puttsValidos(1, 1) && !L.puttsValidos(4, 4) && L.puttsValidos(4, 3) && !L.puttsValidos(4, -1) && !L.puttsValidos(4, 1.5));
ok('green en regulacion: par 4 en 4 golpes con 2 putts si; en 5 con 2 putts no; par 3 en 3 con 1 putt no', L.greenEnRegulacion(4, 4, 2) && !L.greenEnRegulacion(4, 5, 2) && L.greenEnRegulacion(5, 4, 2) && L.greenEnRegulacion(3, 3, 2) && !L.greenEnRegulacion(3, 3, 1));
const viejo = L.resumenRonda(Object.assign({}, base, { golpes: c.par.map(p => p + 1) }));
ok('ronda vieja sin putts: se calcula igual y figura sin putts', viejo.golpes === 90 && viejo.conPutts === 0 && viejo.hoyos.every(x => x.putts === null));
/* Modalidades: match play y contra el par. Cancha: Villa Allende (hcp 1 en el hoyo 3, hcp 2 en el 11, hcp 3 en el 5). */
const nul = () => c.par.map(() => null), bog = () => c.par.map(p => p + 1);
const gm = (a, b) => c.hcp.map(h => L.golpesMatch(a, b, h));
ok('match 15 contra 18: el rival recibe 3 golpes, en los hoyos 3, 5 y 11; usted ninguno', gm(15, 18).every(x => x.yo === 0) && suma(gm(15, 18).map(x => x.rival)) === 3 && [2, 4, 10].every(i => gm(15, 18)[i].rival === 1));
ok('match 18 contra 15: los 3 golpes los recibe usted; 10 contra 10: nadie', suma(gm(18, 15).map(x => x.yo)) === 3 && gm(18, 15).every(x => x.rival === 0) && gm(10, 10).every(x => x.yo === 0 && x.rival === 0));
ok('match +2 contra 8: el rival recibe 10; 5 contra 25: recibe 20, dos en los hcp 1 y 2', suma(gm(-2, 8).map(x => x.rival)) === 10 && suma(gm(5, 25).map(x => x.rival)) === 20 && gm(5, 25)[2].rival === 2 && gm(5, 25)[10].rival === 2 && gm(5, 25)[4].rival === 1);
ok('hoyo de match: gana, pierde y empata con la ventaja', L.hoyoMatch(4, 5, 0, 0) === 'g' && L.hoyoMatch(5, 5, 0, 1) === 'p' && L.hoyoMatch(5, 6, 0, 1) === 'e' && L.hoyoMatch(6, 5, 1, 0) === 'e');
ok('hoyo de match: levantar es perder, lo concedido manda, sin datos queda sin definir', L.hoyoMatch('x', 5, 0, 0) === 'p' && L.hoyoMatch('x', null, 0, 0) === 'p' && L.hoyoMatch('x', 'g', 0, 0) === 'g' && L.hoyoMatch(null, 'e', 0, 0) === 'e' && L.hoyoMatch(4, null, 0, 0) === null && L.hoyoMatch(null, 5, 0, 0) === null);
const partido = (golpes, rivalGolpes, hj, hjr, orden) => L.resumenMatch({ hJuego: hj, rival: { hJuego: hjr }, hcp: c.hcp, par: c.par, golpes, rivalGolpes, orden });
/* Mano a mano: gana los hoyos 1, 2 y 3 y empata el resto. */
const mio = c.par.slice(), suyo = c.par.slice(); suyo[0]++; suyo[1]++; suyo[2]++;
const h15 = partido(mio.map((g, i) => i < 15 ? g : null), suyo, 10, 10);
ok('3 arriba con 3 por jugar: dormie y sigue el partido', !h15.terminado && h15.dormie && h15.dif === 3 && h15.faltan === 3 && L.textoMatch(h15) === '3 arriba');
const h16 = partido(mio.map((g, i) => i < 16 ? g : null), suyo, 10, 10);
ok('3 arriba con 2 por jugar: gano 3 y 2', h16.terminado && L.textoMatch(h16) === 'Ganó 3 y 2' && h16.jugados === 16);
const suyo2 = suyo.slice(); suyo2[16]--; suyo2[17]--; const h18 = partido(mio, suyo2, 10, 10);
ok('los hoyos jugados despues de definido no cuentan: sigue 3 y 2', L.textoMatch(h18) === 'Ganó 3 y 2' && !h18.hoyos[16].cuenta && !h18.hoyos[17].cuenta && h18.hoyos[16].res === 'p' && h18.perdidos === 0);
const s1 = c.par.slice(); s1[0]++; ok('gana el hoyo 1 y empata el resto: gano 1 arriba en el 18', L.textoMatch(partido(mio, s1, 10, 10)) === 'Ganó 1 arriba');
ok('todos los hoyos empatados: empatado', L.textoMatch(partido(mio, mio, 10, 10)) === 'Empatado' && partido(mio, mio, 10, 10).empatados === 18);
const s18 = c.par.slice(); s18[17]--; ok('pierde solo el 18: perdio 1 abajo', L.textoMatch(partido(mio, s18, 10, 10)) === 'Perdió 1 abajo');
const s10 = c.par.map((p, i) => i < 10 ? p + 1 : p), h10 = partido(mio, s10, 10, 10);
ok('gana los diez primeros: gano 10 y 8', L.textoMatch(h10) === 'Ganó 10 y 8' && h10.jugados === 10);
/* Salida por el 10: pierde el 10, 11 y 12 y empata el resto. El partido se define en el hoyo 7 (el 16.º jugado). */
const sd = c.par.slice(); sd[9]--; sd[10]--; sd[11]--; const ord10 = [9, 10, 11, 12, 13, 14, 15, 16, 17, 0, 1, 2, 3, 4, 5, 6, 7, 8];
const hd = partido(mio, sd, 10, 10, ord10), hn = partido(mio, sd, 10, 10);
ok('salida por el 10: perdio 3 y 2 y no cuentan los hoyos 8 y 9', L.textoMatch(hd) === 'Perdió 3 y 2' && !hd.hoyos[7].cuenta && !hd.hoyos[8].cuenta && hd.hoyos[17].cuenta && hd.hoyos[6].dif === -3);
ok('sin orden guardado se toma la salida por el 1: no cuentan el 17 y el 18', L.textoMatch(hn) === 'Perdió 3 y 2' && !hn.hoyos[16].cuenta && !hn.hoyos[17].cuenta && hn.hoyos[7].cuenta);
/* Con ventaja: 15 contra 18, los dos hacen bogey en todos. El rival gana los hoyos 3, 5 y 11, donde recibe golpe. */
const hv = partido(bog(), bog(), 15, 18);
ok('con ventaja: pierde los hoyos 3, 5 y 11 y el partido 3 y 2', hv.hoyos[2].res === 'p' && hv.hoyos[4].res === 'p' && hv.hoyos[10].res === 'p' && hv.hoyos[0].res === 'e' && L.textoMatch(hv) === 'Perdió 3 y 2' && hv.ventaja === -3);
const hv2 = partido(bog(), bog(), 18, 15);
ok('con la ventaja a favor: gana esos mismos hoyos y el partido 3 y 2', L.textoMatch(hv2) === 'Ganó 3 y 2' && hv2.ventaja === 3 && hv2.hoyos[2].recYo === 1);
const gc = nul(), rc = nul(); rc[0] = 'g'; gc[1] = 'x'; gc[2] = 4; const hc2 = partido(gc, rc, 10, 10);
ok('hoyo concedido cuenta sin golpes; levantado se pierde; con golpes solos queda sin definir', hc2.jugados === 2 && hc2.ganados === 1 && hc2.perdidos === 1 && hc2.hoyos[2].res === null && L.textoMatch(hc2) === 'Empatados');
ok('match sin hoyos: sin empezar', L.textoMatch(partido(nul(), nul(), 10, 10)) === 'Sin empezar');
ok('ronda de match vieja o sin rival no rompe el calculo', L.resumenMatch({ hJuego: 10, hcp: c.hcp, par: c.par, golpes: nul() }).jugados === 0);
const cp = L.resumenContraPar({ hJuego: 15, par: c.par, hcp: c.hcp, golpes: bog() });
ok('contra el par, juego 15, todo en bogey: 15 empatados y 3 perdidos (-3)', cp.jugados === 18 && cp.empatados === 15 && cp.perdidos === 3 && cp.dif === -3 && cp.hoyos[0].res === 'p' && cp.hoyos[9].res === 'p' && cp.hoyos[17].res === 'p');
const cp2 = L.resumenContraPar({ hJuego: 15, par: c.par, hcp: c.hcp, golpes: c.par.slice() });
ok('contra el par, juego 15, todo en par: 15 ganados y 3 empatados (+15)', cp2.ganados === 15 && cp2.empatados === 3 && cp2.dif === 15);
const gp = nul(); gp[0] = 'x'; gp[2] = 4; const cp3 = L.resumenContraPar({ hJuego: 15, par: c.par, hcp: c.hcp, golpes: gp });
ok('contra el par: levantar pierde el hoyo; los hoyos sin jugar no cuentan', cp3.jugados === 2 && cp3.perdidos === 1 && cp3.ganados === 1 && cp3.dif === 0);
ok('las modalidades no cambian golpes, neto ni Stableford', L.resumenRonda({ hJuego: 15, par: c.par, hcp: c.hcp, golpes: bog(), modalidad: 'match', rival: { hJuego: 18 }, rivalGolpes: bog() }).puntos === 33);
/* Tees: La Cumbre trae el Azul además del Blanco (app Matriculados de la AAG, 18/12/2026). */
const lc = L.CANCHAS_AAG.find(x => x.id === 'la-cumbre'), az = lc.otrosTees.find(o => o.tee === 'Azul');
ok('La Cumbre Azul: ida 3147, vuelta 2860, total 6007 yardas', suma(az.yardas.slice(0, 9)) === 3147 && suma(az.yardas.slice(9)) === 2860 && suma(az.yardas) === 6007);
ok('La Cumbre Azul: slope 114 y calificacion 68,3; ningun hoyo mas corto que desde el Blanco', az.slope === 114 && az.calificacion === 68.3 && az.yardas.every((y, i) => y >= lc.yardas[i]));
ok('La Cumbre Azul, indice 20: handicap de cancha 18,48 y de juego 18', Math.abs(L.handicapCancha(20, az.slope, az.calificacion, suma(lc.par)) - 18.477) < 0.001 && L.handicapJuego(L.handicapCancha(20, az.slope, az.calificacion, suma(lc.par)), 100) === 18);
ok('todas las canchas de la AAG siguen validas, con o sin otros tees', L.CANCHAS_AAG.every(x => L.validarCancha(x).length === 0));
const conTees = t => L.validarCancha(Object.assign({}, lc, { otrosTees: t }));
ok('otro tee sin nombre, repetido o igual al principal: error', conTees([{ tee: '', slope: 114, calificacion: 68.3, yardas: az.yardas }]).length === 1 && conTees([az, Object.assign({}, az, { tee: 'azul' })]).length === 1 && conTees([Object.assign({}, az, { tee: 'BLANCO' })]).length === 1);
ok('otro tee con slope o calificacion fuera de rango, o sin las 18 yardas: error', conTees([Object.assign({}, az, { slope: 200 })]).length === 1 && conTees([Object.assign({}, az, { calificacion: 20 })]).length === 1 && conTees([Object.assign({}, az, { yardas: [1, 2] })]).length === 1);
ok('cancha vieja sin lista de tees sigue siendo valida', L.validarCancha(Object.assign({}, lc, { otrosTees: undefined })).length === 0);
/* Todos los tees cargados: yardas de ida, vuelta y total según la app Matriculados de la AAG (18/12/2026). */
const TOT = { 'la-cumbre': { 'Azul': [3147, 2860], 'Rojo Caballeros': [2836, 2405] }, 'ascochinga': { 'Azul': [3239, 3412] },
  'valle-del-golf': { 'Azul': [3386, 3152], 'Negro': [3551, 3375], 'Dorado': [3787, 3543], 'Rojo Caballeros': [2642, 2530] },
  'villa-allende': { 'Azul': [3088, 3415], 'Negro': [3284, 3599], 'Amarillo': [2685, 2938], 'Rojo Caballeros': [2645, 2883] },
  'alta-gracia': { 'Negro': [3342, 3524], 'Amarillo': [3025, 3172], 'Rojo Caballeros': [2914, 2886] },
  'potrerillo': { 'Azul': [3135, 3390], 'Negro': [3461, 3704], 'Amarillo': [2771, 2971], 'Rojo Caballeros': [2570, 2642] },
  'las-delicias': { 'Azul': [3395, 3393], 'Amarillo': [2990, 3037], 'Rojo Caballeros': [2870, 2855] } };
let nTees = 0;
for (const x of L.CANCHAS_AAG){
  const esp = TOT[x.id] || {};
  ok('tees de ' + x.id + ': ' + Object.keys(esp).join(', '), (x.otrosTees || []).length === Object.keys(esp).length && (x.otrosTees || []).every(o => { nTees++; const t = esp[o.tee]; return t && suma(o.yardas.slice(0, 9)) === t[0] && suma(o.yardas.slice(9)) === t[1] && o.slope >= 55 && o.slope <= 155 && o.v >= 2; }));
}
ok('son 21 tees ademas de los siete Blancos', nTees === 21 && L.CANCHAS_AAG.length === 7);
const ag = L.CANCHAS_AAG.find(x => x.id === 'alta-gracia'), agr = ag.otrosTees.find(o => o.tee === 'Rojo Caballeros');
ok('Alta Gracia, Rojo Caballeros: par propio 71, con el hoyo 9 de par 4', suma(agr.par) === 71 && agr.par[8] === 4 && ag.par[8] === 5 && agr.par.filter((p, i) => p !== ag.par[i]).length === 1);
ok('ningun otro tee cambia el par de su cancha', L.CANCHAS_AAG.every(x => (x.otrosTees || []).every(o => !o.par || (x.id === 'alta-gracia' && o.tee === 'Rojo Caballeros'))));
ok('par propio de un tee mal cargado: error', conTees([Object.assign({}, az, { par: [4, 4] })]).length === 1 && conTees([Object.assign({}, az, { par: lc.par.map(() => 9) })]).length === 1 && conTees([Object.assign({}, az, { par: lc.par.slice() })]).length === 0);
/* GPS: distancia entre dos puntos. Un milésimo de grado de latitud son 111,195 m, es decir 121,60 yardas. */
const cerca = (a, b, t) => Math.abs(a - b) <= t;
ok('distancia: un milesimo de grado de latitud son 121,60 yardas', cerca(L.yardasEntre([-30.975, -64.49], [-30.976, -64.49]), 121.60, 0.01));
ok('distancia: un milesimo de grado de longitud a 30,975 grados sur son 104,26 yardas', cerca(L.yardasEntre([-30.975, -64.49], [-30.975, -64.491]), 104.26, 0.01));
ok('distancia: mismo punto da cero y no depende del sentido', L.yardasEntre([-31.3, -64.3], [-31.3, -64.3]) === 0 && cerca(L.yardasEntre([-31.3, -64.3], [-31.302, -64.303]), L.yardasEntre([-31.302, -64.303], [-31.3, -64.3]), 1e-9));
ok('distancia: 150 yardas hacia el sur', cerca(L.yardasEntre([-31.3, -64.3], [-31.3 - 150 / 121603.4, -64.3]), 150, 0.01));

/* Varios jugadores. Cancha de prueba: 18 hoyos de par 4, hándicap de hoyos 1 a 18. */
{
  const todos = v => Array(18).fill(v), hcp = Array.from({ length:18 }, (_, i) => i + 1);
  const r = { par:todos(4), hcp, hJuego:18, golpes:todos(5), putts:todos(null), modalidad:'medal', otros:[
    { nombre:'Ana', hJuego:0, golpes:[3].concat(Array(17).fill(4)) },                       // scratch: un birdie y 17 pares
    { nombre:'', hJuego:null, golpes:Array(9).fill(5).concat(Array(9).fill(null)) },        // sin hándicap, 9 hoyos
    { nombre:'Caro', hJuego:36, golpes:todos(6) } ] };                                      // recibe 2 por hoyo
  const g = L.grupoDe(r);
  ok('grupo: usted primero y despues los companeros, en orden', g.map(j => j.k).join() === 'yo,0,1,2' && g[0].nombre === 'Usted');
  ok('grupo: sin nombre se llama por su lugar en el grupo', g[2].nombre === 'Jugador 3');
  ok('grupo: usted, 18 bogeys recibiendo 1 por hoyo = 90 golpes, neto 72, 36 puntos', g[0].t.golpes === 90 && g[0].t.neto === 72 && g[0].t.puntos === 36);
  ok('grupo: scratch con un birdie = 71 golpes, neto 71, 37 puntos', g[1].conHcp && g[1].t.golpes === 71 && g[1].t.neto === 71 && g[1].t.puntos === 37);
  ok('grupo: sin handicap lleva solo golpes (45 en 9 hoyos)', !g[2].conHcp && g[2].hJuego === null && g[2].t.golpes === 45 && g[2].t.jugados === 9);
  ok('grupo: handicap 36 recibe 2 por hoyo: 108 golpes, neto 72, 36 puntos', g[3].t.hoyos[0].recibe === 2 && g[3].t.golpes === 108 && g[3].t.neto === 72 && g[3].t.puntos === 36);
  const pos = L.posicionesGrupo(r);
  ok('posiciones: gana el de mas puntos', pos[0].nombre === 'Ana' && pos[0].puesto === 1);
  ok('posiciones: a igual puntaje, mismo puesto', pos[1].puesto === 2 && pos[2].puesto === 2 && pos[1].nombre === 'Usted' && pos[2].nombre === 'Caro');
  ok('posiciones: quien no tiene handicap va al final y sin puesto', pos[3].nombre === 'Jugador 3' && pos[3].puesto === null && pos.length === 4);
  const vacia = Object.assign({}, r, { golpes:todos(null), otros:[{ nombre:'Ana', hJuego:0, golpes:todos(null) }] });
  ok('posiciones: sin hoyos cargados no hay posiciones', L.posicionesGrupo(vacia).length === 0);
  ok('grupo: levantar la pelota da 0 puntos y no suma golpes', (() => { const t = L.resumenDe(r, ['x', 4].concat(Array(16).fill(null)), 0); return t.jugados === 2 && t.levantados === 1 && t.golpes === 4 && t.puntos === 2; })());
  ok('grupo: datos rotos no rompen (golpes que no son lista, valores raros)', L.golpesLimpios('nada').every(x => x === null) && L.golpesLimpios([4, 'x', 'g', -0, undefined, '5']).slice(0, 6).join('|') === '4|x||0||' && L.grupoDe({ par:todos(4), hcp, hJuego:0, golpes:todos(null), otros:[null, 7, { nombre:'Z' }] }).length === 2);
  ok('grupo: una ronda vieja, sin companeros, es un grupo de uno', L.grupoDe({ par:todos(4), hcp, hJuego:0, golpes:todos(4) }).length === 1);
  const m = { par:todos(4), hcp, hJuego:10, golpes:todos(4), modalidad:'match', rival:{ nombre:'', hJuego:12 }, rivalGolpes:[5, 'g', 'p'].concat(Array(15).fill(null)), otros:[{ nombre:'Leo', hJuego:null, golpes:todos(null) }] };
  const gm = L.grupoDe(m);
  ok('grupo en match: el rival va segundo; los hoyos concedidos no suman golpes', gm.map(j => j.k).join() === 'yo,rival,0' && gm[1].rival && gm[1].nombre === 'Rival' && gm[1].t.golpes === 5 && gm[1].t.jugados === 1);
  ok('grupo en match: los companeros no cambian el partido', L.textoMatch(L.resumenMatch(m)) === L.textoMatch(L.resumenMatch(Object.assign({}, m, { otros:[] }))));
}

/* Las Delicias: las yardas de cada tee suman lo que muestra la app de la AAG (ida, vuelta y total). */
{
  const ld = L.CANCHAS_AAG.find(x => x.id === 'las-delicias'), s = (a, d, h) => a.slice(d, h).reduce((x, y) => x + y, 0);
  const tot = { Blanco:[3281, 3233, 6514], Azul:[3395, 3393, 6788], Amarillo:[2990, 3037, 6027], 'Rojo Caballeros':[2870, 2855, 5725] };
  const tees = [{ tee:ld.tee, yardas:ld.yardas }].concat(ld.otrosTees);
  ok('Las Delicias: par 35 + 36 = 71', s(ld.par, 0, 9) === 35 && s(ld.par, 9, 18) === 36);
  ok('Las Delicias: cuatro tees, y las yardas de cada uno suman lo de la AAG', tees.length === 4 && tees.every(t => tot[t.tee] && s(t.yardas, 0, 9) === tot[t.tee][0] && s(t.yardas, 9, 18) === tot[t.tee][1] && s(t.yardas, 0, 18) === tot[t.tee][2]));
  ok('Las Delicias: handicap de los hoyos, impares en la ida y pares en la vuelta, del 1 al 18 sin repetir', ld.hcp.slice(0, 9).every(x => x % 2 === 1) && ld.hcp.slice(9).every(x => x % 2 === 0) && ld.hcp.slice().sort((a, b) => a - b).join() === Array.from({ length:18 }, (_, i) => i + 1).join());
  /* En el hoyo 9 la AAG da 353 yardas al Amarillo y 356 al Rojo Caballeros: se carga como figura. */
  ok('Las Delicias: ningun tee es mas largo que el Azul en ningun hoyo; Blanco nunca mas corto que Amarillo', tees.every(t => t.yardas.every((y, i) => y <= ld.otrosTees[0].yardas[i])) && ld.yardas.every((y, i) => y >= ld.otrosTees[1].yardas[i]));
}
console.log(fallas ? 'FALLAS: ' + fallas : 'TODO BIEN'); process.exit(fallas ? 1 : 0);
