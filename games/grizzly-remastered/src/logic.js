// The rules of Grizzly Remastered: he winds up, you block, he sways, you hit him, and then up he goes. Every move is a sign that is drawn. No drawing and no sound in here. Seconds.
export const CARD = [ { id:'kjell', name:'KJEKKE KJELL', line:'Har speil i bagen', warn:1 }, { id:'berit', name:'BETONG-BERIT', line:'Slår to ganger, for sikkerhets skyld', warn:1.06, twice:.6 }, { id:'vondt', name:'DOKTOR VONDT', line:'Ikke den typen doktor', warn:.86, twice:.25 }, { id:'toller', name:"TOLLER'N FRA SVINESUND", line:'Later som han slår. Så slår han', warn:1, feint:.5 }, { id:'kongen', name:'KONG KNEKK', line:'Har aldri ligget nede', warn:.94, feint:.32, twice:.42 } ];
export const FLUTE = 6, LAST = .28;                         // how long the flute rests, what counts as the last moment
export let S = null; let emit = () => {}, R = Math.random; export const listen = f => { emit = f; }, dice = f => { R = f; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
/** known: the signs somebody has already drawn once. Until then the clock all but stops and waits for them. */
export function reset(known = {}){ return S = { state:'wait', phase:'calm', health:100, crowd:0, score:0, opp:1, wait:9, k:0, warn:1.5, guard:0, sharp:false, left:0, open:1, hits:0, busy:0, next:'', twice:false, feint:0, flute:0, boost:false, champ:false, row:0, blocks:0, lasts:0, dengs:0, tosses:0, known:{ ...known }, met:false, paused:false }; }
/** How many it takes before he can be lifted. */
export const ripe = () => S.opp < 3 ? 2 : 3;
export const foe = (n = S.opp) => n <= CARD.length ? CARD[n-1] : CARD[(n*7+3)%CARD.length];
const gain = n => Math.round(n*Math.max(.55, .98-.075*(S.opp-1)));               // a harder man is harder to get the hall going against
const cheer = n => { const was = S.crowd; S.crowd = clamp(S.crowd+gain(n), 0, 100); if (S.crowd >= 100 && was < 100) emit('full'); };
const knows = s => { if (!S.known[s]){ S.known[s] = 1; emit('learnt', s); } };
/** The sign that would do most good right now, or nothing. */
export function want(){ if (!S || S.state !== 'fight' || S.busy > .6) return ''; if (S.phase === 'wind') return S.feint || S.guard > 0 ? '' : 'block'; if (S.crowd >= 100) return 'eclipse'; if (S.phase === 'open') return S.hits >= ripe() ? 'toss' : 'deng'; return S.phase === 'calm' && S.flute <= 0 && S.met && !S.boost ? 'flute' : ''; }
function calm(t){ S.phase = 'calm'; S.wait = t; S.guard = 0; emit('calm'); }
function wind(again){ const f = foe(), n = S.opp-1; S.phase = 'wind'; S.k = 0; S.guard = 0; S.sharp = false; S.warn = Math.max(.44, 1.42-.16*n)*f.warn*(.92+.16*R())*(again ? .74 : 1); S.feint = !again && S.known.block && (f.feint || (n > 4 ? .15 : 0)) > R() ? .45+.25*R() : 0; S.twice = !again && !S.feint && S.known.block && (f.twice || (n > 4 ? .15 : 0)) > R(); emit('wind', !!again); }
/** The bell. */
export function bell(){ S.state = 'fight'; S.phase = 'calm'; S.wait = 1.2; S.busy = 0; S.next = ''; S.met = false; emit('bell'); }
const deaf = () => !S || S.state !== 'fight' || S.paused;
export const moves = {
  block(){ if (S.phase !== 'wind'){ emit('no', 'block'); return; } const last = (1-S.k)*S.warn < LAST; if (S.guard && !(last && !S.sharp)) return; S.guard = 1; S.sharp = last && !S.feint; emit('guard'); },
  deng(){ if (S.phase === 'wind'){ emit('no', 'wind'); return; } if (S.phase !== 'open'){ emit('poke'); S.busy = .4; return; } knows('deng'); S.hits++; S.dengs++; S.score++; S.busy = .40; cheer(S.sharp ? 10 : 8); emit('deng', S.hits); if (S.hits === ripe()) emit('ripe'); if (S.hits >= 5){ S.left = Math.min(S.left, .5); } },
  toss(){ if (S.phase === 'wind'){ emit('no', 'wind'); return; } if (S.phase !== 'open' || S.hits < ripe()){ emit('no', 'toss'); return; } knows('toss'); S.tosses++; S.row++; S.score += 2; cheer(20+Math.min(8, 2*S.row)); const big = S.tosses%2 === 1; S.met = true; S.busy = big ? 3.1 : 2.0; emit('toss', big); calm((big ? 3.7 : 2.6)+(S.known.flute || S.crowd >= 100 ? 0 : 1.0)+rest()); },
  flute(){ if (S.phase !== 'calm'){ emit('no', S.phase === 'wind' ? 'wind' : 'flute'); return; } if (S.crowd >= 100){ emit('full'); return; } if (S.flute > 0){ emit('rest'); return; } knows('flute'); S.flute = FLUTE; S.health = clamp(S.health+6, 0, 100); S.boost = true; S.wait = Math.max(S.wait, 2.1); S.busy = 1.2; emit('flute'); cheer(13); },
  eclipse(){ if (S.crowd < 100){ emit('cold'); return; } knows('eclipse'); S.state = 'special'; S.phase = 'calm'; S.score += 3; S.next = ''; emit('eclipse'); },
};
const rest = () => Math.max(.25, .95-.12*(S.opp-1))*(.8+.5*R());
/** Somebody has drawn a sign. One can wait in line behind the move he is making. A sign that does not fit costs nothing. */
export function draw(sign){ if (deaf() || !moves[sign]) return; if (S.busy > 0 && sign !== 'block'){ S.next = sign; return; } moves[sign](); }
function blow(){                                                                  // here it comes
  if (S.guard > 0){ knows('block'); S.blocks++; if (S.sharp) S.lasts++; S.guard = 0; cheer(S.sharp ? 9 : 5); emit('parry', S.sharp, S.twice); if (S.state !== 'fight') return; if (S.twice){ S.twice = false; S.phase = 'calm'; S.wait = .28; S.again = true; return; } S.phase = 'open'; S.hits = 0; S.busy = .22; S.open = S.left = Math.max(1.9, 3.6-.30*(S.opp-1))*(S.sharp ? 1.25 : 1)*(S.boost ? 1.4 : 1); S.wide = S.boost; S.boost = false; emit('open'); return; }
  S.health = clamp(S.health-Math.min(34, 15+2.6*S.opp), 0, 100); S.crowd = clamp(S.crowd-8, 0, 100); S.row = 0; S.again = false; emit('hurt'); if (S.health <= 0){ S.state = 'dead'; emit('dead'); return; } calm(1.0+rest());
}
/** Called when he has been counted out. */
export function won(){ S.crowd = 20; S.health = clamp(S.health+15, 0, 100); S.row = 0; const first = S.opp === CARD.length && !S.champ; if (first) S.champ = true; S.opp++; S.state = 'wait'; emit(first ? 'belt' : 'next'); }
export function run(dt){
  if (deaf()) return; if (S.flute > 0 && (S.flute -= dt) <= 0){ S.flute = 0; emit('ready'); }
  if (S.busy > 0 && (S.busy -= dt) <= 0 && S.next){ const n = S.next; S.next = ''; moves[n](); if (deaf()) return; }
  if (S.phase === 'calm'){ const w = want(), wait = S.wait < .5 && w && !S.known[w]; S.wait -= dt*(wait ? .10 : w === 'eclipse' && S.wait < .5 ? .35 : 1); if (S.wait <= 0){ const a = S.again; S.again = false; wind(a); } }
  else if (S.phase === 'wind'){ const slow = !S.known.block && S.k > .5 && S.guard <= 0; S.k += dt/S.warn*(slow ? .10 : 1); if (S.feint && S.k >= S.feint){ S.feint = 0; S.phase = 'calm'; S.wait = .25+.35*R(); S.again = true; S.guard = 0; emit('feint'); return; } if (S.k >= 1){ S.k = 1; blow(); } }
  else if (S.phase === 'open'){ const w = want(); S.left -= dt*(w && !S.known[w] ? .10 : 1); if (S.left <= 0){ S.row = 0; emit('shut'); calm(.6+rest()); } }
}
