/* Comprueba los cálculos y los datos de cancha de index.html. Uso: node pruebas/logica.cjs */
const fs = require('fs'), path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const bloque = html.match(/\/\* <logica>[\s\S]*?\/\* <\/logica> \*\//);
eval(bloque[0] + ';globalThis.L={redondear,handicapCancha,handicapJuego,golpesRecibidos,puntosStableford,resumenRonda,validarCancha,CANCHAS_AAG};');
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
console.log(fallas ? 'FALLAS: ' + fallas : 'TODO BIEN'); process.exit(fallas ? 1 : 0);
