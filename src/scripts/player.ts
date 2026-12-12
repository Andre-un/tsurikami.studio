// Prosty wspólny stan odtwarzania dla całej strony.
// Gdy w danych pojawi się `src`, odtwarzany jest prawdziwy plik audio.
import tracks from '../data/tracks.json';
import albums from '../data/albums.json';

export type Playing =
  | { kind: 'track'; index: number; meta: { title: string; artist: string; time: string } }
  | { kind: 'album'; index: number; meta: { title: string; artist: string; time: string } }
  | { kind: 'ambient'; index: 0; meta: { title: string; artist: string; time: string } }
  | null;

type Req = { kind: 'track' | 'album' | 'ambient'; index: number };
type Fn = (s: Playing) => void;

const subs = new Set<Fn>();
const audio = typeof Audio !== 'undefined' ? new Audio() : null;
let state: Playing = null;

function metaFor(r: Req) {
  if (r.kind === 'track') { const t = tracks[r.index]; return { meta: { title: t.title, artist: t.artist, time: t.time }, src: t.src }; }
  if (r.kind === 'album') { const a = albums[r.index]; return { meta: { title: a.title, artist: a.artist, time: a.tracks }, src: a.src }; }
  return { meta: { title: 'Tsurikami', artist: 'Studio', time: '' }, src: '' };
}

function emit() { subs.forEach((f) => f(state)); }

export const player = {
  get state() { return state; },
  play(r: Req) {
    const { meta, src } = metaFor(r);
    state = { kind: r.kind, index: r.index, meta } as Playing;
    if (audio) { if (src) { audio.src = src; audio.play().catch(() => {}); } else audio.pause(); }
    emit();
  },
  stop() { state = null; audio?.pause(); emit(); },
  toggle(r: Req) {
    if (state && state.kind === r.kind && state.index === r.index) this.stop();
    else this.play(r);
  },
  subscribe(fn: Fn) { subs.add(fn); fn(state); return () => subs.delete(fn); },
};
