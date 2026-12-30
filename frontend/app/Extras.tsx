'use client';
import { useState } from 'react';

const box = 'rounded border border-gray-400 px-2 py-1 text-sm';

export default function Extras({ data, api, act }: { data: any; api: string; act: (p: string, m?: string, b?: any) => void }) {
  const c = data.company;
  const [f, setF] = useState<any>({ cat: '', comp: '', from: '', rel: 0, imp: 0, ver: '' });
  const [st, setSt] = useState<any>({ day: 0, crawl_days: 7, audit_day: 1, ...c.settings });
  const [note, setNote] = useState('');
  const set = (k: string, v: any) => setF({ ...f, [k]: v });
  const uniq = (k: string) => Array.from(new Set(data.signal.map((s: any) => s[k]).filter(Boolean))) as string[];
  const pick = (k: string, label: string, list: string[]) => (
    <select className={box} aria-label={label} value={f[k]} onChange={(e) => set(k, e.target.value)}>
      <option value="">All {label}</option>{list.map((x) => <option key={x}>{x}</option>)}</select>);
  const num = (obj: any, fn: any, k: string, label: string) => (
    <label className="text-sm">{label} <input className={box + ' w-20'} type="number" value={obj[k]} onChange={(e) => fn(k, Number(e.target.value))} /></label>);
  const feed = data.signal.filter((s: any) => (!f.cat || s.category === f.cat) && (!f.comp || s.competitor === f.comp) &&
    (!f.ver || s.verification === f.ver) && (!f.from || s.discovered >= f.from) &&
    (s.scores?.relevance || 0) >= f.rel && (s.scores?.impact || 0) >= f.imp)
    .sort((a: any, b: any) => b.discovered.localeCompare(a.discovered));
  const reports = data.run.filter((r: any) => r.job === 'monthly audit' || r.job === 'reassessment').slice(-3);

  return (<>
    <section className="space-y-2"><h2 className="text-xl font-semibold">Intelligence feed</h2>
      <div className="flex flex-wrap gap-2">{pick('cat', 'categories', uniq('category'))}{pick('comp', 'competitors', uniq('competitor'))}{pick('ver', 'statuses', uniq('verification'))}
        <label className="text-sm">Found since <input type="date" className={box} value={f.from} onChange={(e) => set('from', e.target.value)} /></label>
        {num(f, set, 'rel', 'Min relevance')}{num(f, set, 'imp', 'Min impact')}</div>
      {feed.map((s: any) => <p key={s.id} className="border-b pb-2 text-sm"><b>{s.score}</b> {s.what} ({s.category}, {s.type}, found {s.discovered.slice(0, 10)}) <a className="underline" href={s.url} target="_blank" rel="noreferrer">Evidence</a></p>)}
    </section>

    <section className="space-y-1"><h2 className="text-xl font-semibold">Actions</h2>
      {data.action.map((a: any) => <p key={a.id} className="text-sm"><button className={box} onClick={() => act(`/actions/${a.id}`, 'PATCH')}>{a.status}</button> {a.text} ({a.priority}, {a.owner})</p>)}
    </section>

    <section className="space-y-1"><h2 className="text-xl font-semibold">Brief history</h2>
      {data.brief.map((b: any) => <details key={b.id} className="text-sm"><summary>{new Date(b.at).toLocaleString()}</summary>
        <a className="underline" href={`${api}/briefs/${b.id}/md`}>Download</a>{' | '}<a className="underline" href={`${api}/briefs/${b.id}/eml`}>Email-ready file</a>
        <pre className="whitespace-pre-wrap">{b.markdown}</pre></details>)}
    </section>

    <section className="space-y-2"><h2 className="text-xl font-semibold">Settings</h2>
      <div className="flex flex-wrap gap-2">
        <label className="text-sm">Time zone <input className={box} value={st.tz} onChange={(e) => setSt({ ...st, tz: e.target.value })} /></label>
        {num(st, (k: string, v: number) => setSt({ ...st, [k]: v }), 'day', 'Brief day (0 = Monday)')}
        {num(st, (k: string, v: number) => setSt({ ...st, [k]: v }), 'hour', 'Hour')}
        {num(st, (k: string, v: number) => setSt({ ...st, [k]: v }), 'crawl_days', 'Check sources every (days)')}
        {num(st, (k: string, v: number) => setSt({ ...st, [k]: v }), 'audit_day', 'Monthly audit day')}
        <button className={box} onClick={() => act(`/companies/${c.id}`, 'PUT', { settings: st })}>Save settings</button></div>
      <label className="block text-sm">What changed in the business?<input className={box + ' w-full'} value={note} onChange={(e) => setNote(e.target.value)} /></label>
      <button className={box} onClick={() => act(`/companies/${c.id}/reassess`, 'POST', { note })}>Reassess sources</button>
    </section>

    <section className="space-y-2"><h2 className="text-xl font-semibold">Source health and changes</h2>
      {reports.map((r: any) => <div key={r.id} className="text-sm"><b>{r.job}, {new Date(r.at).toLocaleString()}</b>
        {Object.entries(r).filter(([k]) => !['id', 'cid', 'at', 'job', 'period'].includes(k)).map(([k, v]: any) => <p key={k}>{k.replace('_', ' ')}: {Array.isArray(v) ? v.join('; ') || 'none' : String(v)}</p>)}</div>)}
    </section>
  </>);
}
