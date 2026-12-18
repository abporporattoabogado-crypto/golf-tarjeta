/* Comprueba los cálculos y los datos de cancha de index.html. Uso: node pruebas/logica.cjs */
const fs = require('fs'), path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const bloque = html.match(/\/\* <logica>[\s\S]*?\/\* <\/logica> \*\//);
eval(bloque[0] + ';globalThis.L={redondear,handicapCancha,handicapJuego,golpesRecibidos,puntosStableford,resumenRonda,validarCancha,puttsValidos,greenEnRegulacion,CANCHAS_AAG};');
const L = globalThis.L; let fallas = 0;
const ok = (nombre, cond, extra) => { if (!cond) fallas++; console.log((cond ? 'OK    ' : 'FALLA ') + nombre + (extra ? ' -> ' + extra : '')); };
const suma = a => a.reduce((x, y) => x + y, 0);

/* Totales oficiales (par y yardas) de cada cancha, tee Blanco. */
const totales = { 'villa-allende':[72,6053], 'valle-del-golf':[72,6061], 'ascochinga':[71,6148], 'la-cumbre':[70,5695], 'alta-gracia':[72,6527], 'potrerillo':[72,6055] };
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
console.log(fallas ? 'FALLAS: ' + fallas : 'TODO BIEN'); process.exit(fallas ? 1 : 0);
