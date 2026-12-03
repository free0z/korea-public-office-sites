// data/sites.csv 의 주소가 지금 열리는지 점검한다(Node 18+, 설치할 것 없음).
// 실행: node scripts/check_links.mjs [--category police] [--limit 100]
// 결과: reports/url_status_YYYYMMDD.csv (id·url·상태·최종주소·까닭) + 화면에 요약.
// 관공서 사이트를 괴롭히지 않게 같은 사이트는 동시에 2개, 전체 12개까지만, 15초 넘으면 시간 초과로 본다.
// 해외 서버(예: GitHub Actions)에서는 국내 관공서가 막는 일이 많아 「실패」가 실제보다 많이 나온다 — 국내 PC에서 돌리기를 권한다.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { request } from 'node:https'
import { COLS, parseCsv } from './validate.mjs'

const arg = (k) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null }
const ONLY = arg('--category'), LIMIT = +(arg('--limit') || 0)
const PER_HOST = 2, TOTAL = 12, TIMEOUT = 15000

const [, ...body] = parseCsv(readFileSync(new URL('../data/sites.csv', import.meta.url), 'utf8').replace(/^﻿/, ''))
let list = body.map((c) => Object.fromEntries(COLS.map((k, i) => [k, c[i] ?? '']))).filter((r) => r.url && (!ONLY || r.category === ONLY))
const uniq = [...new Map(list.map((r) => [r.url, r])).values()] // 같은 주소는 한 번만
if (LIMIT) uniq.length = Math.min(uniq.length, LIMIT)

// 관공서 사이트는 중간 인증서가 빠졌거나 이름이 안 맞는 곳이 많다 — 브라우저는 대개 열리므로, 인증서만 문제면 검사를 끄고 한 번 더 열어 「tls_warning」으로 따로 적는다
const TLS = /CERT|SIGNATURE|SELF_SIGNED|UNABLE_TO_VERIFY|ALTNAME|EPROTO/
function insecure(url) {
  return new Promise((ok) => {
    const req = request(url, { method: 'GET', rejectUnauthorized: false, timeout: TIMEOUT, headers: { 'User-Agent': 'Mozilla/5.0 (korea-public-office-sites link check)' } }, (res) => { res.resume(); ok(res.statusCode) })
    req.on('timeout', () => { req.destroy(); ok(0) }); req.on('error', () => ok(0)); req.end()
  })
}

// 도메인 기간이 끝나 남이 사들인 옛 주소는 「열림」이어도 엉뚱한 사이트(도박 등)로 넘어간다 — 넘어간 곳이 원래 사이트 집안도 아니고 .go.kr 도 아니면 suspicious_redirect
const base = (h) => h.replace(/^www\./, '').split('.').slice(-3).join('.').replace(/^[^.]+\.(?=(go|or|co|ne|re)\.kr$)/, '')
export function judge(url, final) {
  try {
    const a = new URL(url).host, b = new URL(final).host
    if (/(^|\/)(error|errors?\/?40\d|notfound|not_found)|\/40[34]\.html/i.test(new URL(final).pathname)) return 'error_page'
    if (a !== b && !a.endsWith('.go.kr') && !b.endsWith('.go.kr') && base(a) !== base(b)) return 'suspicious_redirect' // .go.kr 이 스스로 넘긴 것(부산 → visitbusan.net)은 기관의 선택
  } catch { /* 주소가 이상하면 그대로 */ }
  return 'ok'
}

async function probe(url) {
  const r0 = await probeRaw(url)
  if (r0.reason === 'ok' && r0.final) { const j = judge(url, r0.final); if (j !== 'ok') return { ...r0, reason: j } }
  return r0
}

async function probeRaw(url) {
  let r = await probe1(url)
  if (r.status === 0 && !TLS.test(r.reason)) { await new Promise((ok) => setTimeout(ok, 2000)); r = await probe1(url) } // 끊김·시간 초과는 한 번 더
  if (r.status === 0 && TLS.test(r.reason)) {
    const st = await insecure(url.replace(/^http:/, 'https:')) // http 주소가 https 로 넘어가며 걸린 경우도
    if (st && st < 400) return { status: st, final: url, reason: 'tls_warning' }
    if (st) return { status: st, final: url, reason: `http ${st} (tls_warning)` }
  }
  return r
}

async function probe1(url) {
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), TIMEOUT)
  try {
    const res = await fetch(url, { redirect: 'follow', signal: ctl.signal, headers: { 'User-Agent': 'Mozilla/5.0 (korea-public-office-sites link check)', Accept: 'text/html,*/*' } })
    res.body?.cancel?.()
    return { status: res.status, final: res.url, reason: res.ok ? 'ok' : `http ${res.status}` }
  } catch (e) {
    return { status: 0, final: '', reason: e.name === 'AbortError' ? 'timeout' : (e.cause?.code || e.message || 'error') }
  } finally { clearTimeout(t) }
}

const host = (u) => { try { return new URL(u).host } catch { return u } }
const active = new Map(); let running = 0, next = 0
const result = new Map()
await new Promise((done) => {
  const pump = () => {
    if (next >= uniq.length && running === 0) return done()
    for (let i = next; i < uniq.length && running < TOTAL; i++) {
      const r = uniq[i], h = host(r.url)
      if ((active.get(h) || 0) >= PER_HOST) continue
      if (i !== next) [uniq[i], uniq[next]] = [uniq[next], uniq[i]]
      const item = uniq[next++]; running++; active.set(h, (active.get(h) || 0) + 1)
      probe(item.url).then((x) => { result.set(item.url, x) }).finally(() => { running--; active.set(h, active.get(h) - 1); process.stdout.write(`\r${result.size}/${uniq.length}`); pump() })
    }
  }
  pump()
})

const day = new Date().toISOString().slice(0, 10).replaceAll('-', '')
mkdirSync(new URL('../reports/', import.meta.url), { recursive: true })
const esc = (s) => (/[",\n]/.test(s) ? `"${String(s).replaceAll('"', '""')}"` : String(s))
const lines = ['id,category,name,url,status,final_url,reason']
for (const r of list) { const x = result.get(r.url); if (x) lines.push([r.id, r.category, r.name, r.url, x.status, x.final, x.reason].map(esc).join(',')) }
writeFileSync(new URL(`../reports/url_status_${day}.csv`, import.meta.url), lines.join('\n') + '\n')
const vals = [...result.values()], tls = vals.filter((x) => x.reason === 'tls_warning').length, bad = vals.filter((x) => !['ok', 'tls_warning'].includes(x.reason)).length
console.log(`\n주소 ${result.size}개 중 열림 ${result.size - bad - tls} · 인증서 경고지만 열림 ${tls} · 안 열림 ${bad} → reports/url_status_${day}.csv`)
