'use client';
import { useState } from 'react';
import Extras from './Extras';

const API = 'http://localhost:8000';
const btn = 'rounded bg-teal-800 px-3 py-2 text-sm text-white disabled:opacity-50';
const inp = 'w-full rounded border border-gray-400 px-3 py-2 text-sm';

export default function Home() {
  const [data, setData] = useState<any>(null);
  const [f, setF] = useState<any>({ category: 'Market' });
  const [question, setQuestion] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const c = data?.company;

  async function api(path: string, method = 'GET', body?: any) {
    const form = body instanceof FormData;
    const r = await fetch(API + path, { method, body: form ? body : body && JSON.stringify(body),
      headers: body && !form ? { 'Content-Type': 'application/json' } : undefined });
    const j = await r.json();
    if (!r.ok) throw new Error(j.detail || 'Request failed');
    return j;
  }
  async function run(fn: () => Promise<any>) {
    setBusy(true); setMsg('Working. Crawling can take several minutes.');
    try { await fn(); setMsg(''); } catch (e: any) { setMsg(e.message); }
    setBusy(false);
  }
  const load = async (id: number) => setData(await api(`/companies/${id}`));
  const act = (path: string, method = 'POST', body?: any) => run(async () => { await api(path, method, body); await load(c.id); });
  const field = (k: string, label: string) => (
    <input className={inp} aria-label={label} placeholder={label} value={f[k] || ''} onChange={(e) => setF({ ...f, [k]: e.target.value })} />
  );
  const ask = () => run(async () => setQuestion((await api(`/companies/${c.id}/question`, 'POST')).question || ''));
  const answer = (text: string) => run(async () => {
    await api(`/companies/${c.id}`, 'PUT', { qa: [...c.qa, { q: question, a: text }] });
    setF({ ...f, a: '' }); setQuestion(''); await load(c.id);
  });

  return (
    <div className="w-full max-w-3xl space-y-6">
      <h1 className="text-3xl font-bold">Signal Stack</h1>
      <p role="status">{msg}</p>
      {!c ? (
        <div className="space-y-3">
          {field('name', 'Company name')}{field('website', 'Website, starting with https://')}
          <button className={btn} disabled={busy} onClick={() => run(async () => load((await api('/companies', 'POST', f)).id))}>Start research</button>
          {field('id', 'Or enter a saved company number')}
          <button className={btn} disabled={busy} onClick={() => run(() => load(Number(f.id)))}>Open company</button>
        </div>
      ) : (<>
        <section className="space-y-2">
          <h2 className="text-xl font-semibold">{c.name} (company {c.id})</h2>
          {['verified', 'assumptions'].map((k) => (
            <div key={k}><h3 className="font-medium">{k === 'verified' ? 'Stated on the website' : 'Assumptions'}</h3>
              <ul className="list-disc pl-5 text-sm">{(c.profile[k] || []).map((x: any, i: number) => <li key={i}>{String(x)}</li>)}</ul></div>
          ))}
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-semibold">Interview ({c.qa.length} of 10)</h2>
          {c.qa.map((x: any, i: number) => (
            <label key={`${c.id}-${i}`} className="block text-sm">{x.q}
              <input className={inp} defaultValue={x.a} onBlur={(e) => e.target.value !== x.a &&
                act(`/companies/${c.id}`, 'PUT', { qa: c.qa.map((y: any, n: number) => n === i ? { ...y, a: e.target.value } : y) })} /></label>
          ))}
          {question ? (<>
            <p className="font-medium">{question}</p>{field('a', 'Your answer')}
            <button className={btn} disabled={busy} onClick={() => answer(f.a || '')}>Save answer</button>{' '}
            <button className={btn} disabled={busy} onClick={() => answer('(skipped)')}>Skip</button>
          </>) : c.qa.length < 10 && <button className={btn} disabled={busy} onClick={ask}>Next question</button>}
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-semibold">Sources ({data.source.filter((s: any) => s.approved).length} approved)</h2>
          <button className={btn} disabled={busy} onClick={() => act(`/companies/${c.id}/discover`)}>Find sources</button>
          {data.source.map((s: any) => (
            <div key={s.id} className="border-b pb-2 text-sm">
              <input type="checkbox" aria-label={`Approve ${s.name}`} checked={s.approved} onChange={() => act(`/sources/${s.id}`, 'PATCH')} />{' '}
              <a className="underline" href={s.url} target="_blank" rel="noreferrer">{s.name}</a> ({s.category}, {s.health}){' '}
              <button className="text-red-700 underline" onClick={() => act(`/sources/${s.id}`, 'DELETE')}>Remove</button>
              <p>{s.reason}</p>
            </div>
          ))}
          <select className={inp} aria-label="Category" value={f.category} onChange={(e) => setF({ ...f, category: e.target.value })}>
            {['Customers', 'Competitors', 'Market', 'Internal'].map((x) => <option key={x}>{x}</option>)}
          </select>
          {field('url', 'Source URL')}{field('reason', 'Why monitor it?')}
          <button className={btn} disabled={busy} onClick={() => act(`/companies/${c.id}/sources`, 'POST', { url: f.url, reason: f.reason, category: f.category })}>Add source</button>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-semibold">Monitor and report</h2>
          <button className={btn} disabled={busy} onClick={() => act(`/companies/${c.id}/crawl`)}>Crawl now</button>{' '}
          <button className={btn} disabled={busy} onClick={() => act(`/companies/${c.id}/brief`)}>Create brief</button>{' '}
          <button className={btn} disabled={busy} onClick={() => act(`/companies/${c.id}/audit`)}>Audit sources</button>
          <label className="block text-sm">Upload internal file (CSV, XLSX, PDF, TXT)
            <input type="file" className="block" onChange={(e) => { const b = new FormData(); if (e.target.files?.[0]) { b.append('file', e.target.files[0]); act(`/companies/${c.id}/upload`, 'POST', b); } }} /></label>
          {data.run.slice(-5).map((r: any) => <p key={r.id} className="text-xs">{new Date(r.at).toLocaleString()} {r.job}{r.failed ? ' failed' : ''}: {r.errors?.length || 0} errors {r.errors?.join('; ')}</p>)}
        </section>
        <Extras key={c.id} data={data} api={API} act={act} />
      </>)}
    </div>
  );
}
