// 인터넷 없이 data/sites.csv 형식을 점검한다(Node 18+, 설치할 것 없음).
// 실행: node scripts/validate.mjs        자체 시험: node scripts/validate.mjs --self-test
// 오류(형식이 틀림)가 하나라도 있으면 종료 코드 1, 경고(겹침 등)는 알리기만 한다.
import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'

export const COLS = ['id', 'category', 'sido', 'sigungu', 'name', 'url', 'phone', 'address', 'region_code', 'lat', 'lng', 'url_scope', 'source_id', 'source_detail', 'collected']
export const CATEGORIES = ['local_gov', 'local_gov_blog', 'local_gov_news', 'local_gov_promo', 'local_gov_tourism', 'district_office', 'community_center', 'council',
  'youtube_channel', 'kakao_channel', 'local_gift_card', 'fire_hq', 'fire_station', 'fire_safety_center', 'police', 'tax_office', 'employment_center', 'health_center']
export const SIDO = ['서울특별시', '부산광역시', '대구광역시', '인천광역시', '광주광역시', '대전광역시', '울산광역시', '세종특별자치시', '경기도', '강원특별자치도',
  '충청북도', '충청남도', '전북특별자치도', '전라남도', '경상북도', '경상남도', '제주특별자치도', '전남광주통합특별시']
export const SCOPES = ['official', 'dedicated', 'parent', 'unverified', 'none']

/** 따옴표를 아는 CSV 읽기 → 행 배열 */
export function parseCsv(text) {
  const rows = []; let row = [], cell = '', q = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (q) { if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++ } else q = false } else cell += c }
    else if (c === '"') q = true
    else if (c === ',') { row.push(cell); cell = '' }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cell); rows.push(row); row = []; cell = '' }
    else cell += c
  }
  if (cell || row.length) { row.push(cell); rows.push(row) }
  return rows.filter((r) => r.length > 1 || r[0])
}

/** 한 줄 점검 → 오류 문장 배열 */
export function checkRow(r, sourceIds) {
  const e = []
  if (!/^KPO-\d{5}$/.test(r.id)) e.push('id 형식')
  if (!CATEGORIES.includes(r.category)) e.push(`category 모름: ${r.category}`)
  if (!SIDO.includes(r.sido)) e.push(`sido 모름: ${r.sido}`)
  if (!r.name) e.push('name 빈칸')
  if (!r.url) { if (r.url_scope !== 'none') e.push('url 빈칸(누리집이 없으면 url_scope=none)') }
  else { try { const u = new URL(r.url); if (!/^https?:$/.test(u.protocol)) e.push('url 은 http/https') } catch { e.push(`url 형식: ${r.url}`) } }
  if (r.phone && !/^(0\d{1,2}-\d{3,4}-\d{4}(~\d+)?|1\d{3}-\d{4})$/.test(r.phone)) e.push(`phone 형식: ${r.phone}`)
  if (r.region_code && !/^\d{10}$/.test(r.region_code)) e.push('region_code 는 10자리')
  if (r.lat && !(+r.lat > 32 && +r.lat < 39.5)) e.push('lat 범위')
  if (r.lng && !(+r.lng > 124 && +r.lng < 132)) e.push('lng 범위')
  if (r.url_scope && !SCOPES.includes(r.url_scope)) e.push(`url_scope 모름: ${r.url_scope}`)
  if (!sourceIds.has(r.source_id)) e.push(`source_id 가 sources.csv 에 없음: ${r.source_id}`)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(r.collected)) e.push('collected 는 YYYY-MM-DD')
  return e
}

export function validate(sitesText, sourcesText) {
  const [head, ...body] = parseCsv(sitesText.replace(/^﻿/, ''))
  const errors = [], warnings = []
  if (head.join() !== COLS.join()) errors.push(`칸이 다름: ${head.join()}`)
  const sourceIds = new Set(parseCsv(sourcesText.replace(/^﻿/, '')).slice(1).map((r) => r[0]))
  const ids = new Set(), seen = new Map()
  for (const cells of body) {
    const r = Object.fromEntries(COLS.map((c, i) => [c, cells[i] ?? '']))
    if (cells.length !== COLS.length) errors.push(`${r.id}: 칸 수 ${cells.length}`)
    for (const m of checkRow(r, sourceIds)) errors.push(`${r.id}: ${m}`)
    if (ids.has(r.id)) errors.push(`${r.id}: id 겹침`); ids.add(r.id)
    const k = `${r.category}|${r.sido}|${r.sigungu}|${r.name}|${r.url}`
    if (seen.has(k)) warnings.push(`${r.id}: ${seen.get(k)} 와 같은 곳(${r.name})`); else seen.set(k, r.id)
  }
  return { rows: body.length, errors, warnings }
}

// 사업(복지·공공서비스) 표 — data/services.csv
export const SVC_COLS = ['service_id', 'source_id', 'name', 'category', 'scope', 'sido', 'sigungu', 'summary', 'who', 'criteria', 'what', 'how', 'when', 'contact', 'phone', 'url', 'targets', 'regions', 'collected']
export function validateServices(text, sourcesText) {
  const [head, ...body] = parseCsv(text.replace(/^﻿/, ''))
  const errors = [], ids = new Set()
  if (head.join() !== SVC_COLS.join()) errors.push(`services 칸이 다름: ${head.join()}`)
  const sourceIds = new Set(parseCsv(sourcesText.replace(/^﻿/, '')).slice(1).map((r) => r[0]))
  for (const cells of body) {
    const r = Object.fromEntries(SVC_COLS.map((c, i) => [c, cells[i] ?? '']))
    const e = []
    if (cells.length !== SVC_COLS.length) e.push(`칸 수 ${cells.length}`)
    if (!/^(gov24|bokjiro|local):[\w-]+$/.test(r.service_id)) e.push('service_id 형식')
    if (ids.has(r.service_id)) e.push('service_id 겹침'); ids.add(r.service_id)
    if (!sourceIds.has(r.source_id)) e.push(`source_id 모름: ${r.source_id}`)
    if (!r.name) e.push('name 빈칸')
    if (!['nation', 'province', 'city'].includes(r.scope)) e.push(`scope 모름: ${r.scope}`)
    if (r.scope !== 'nation' && !SIDO.includes(r.sido)) e.push(`sido 모름: ${r.sido}`)
    if (r.scope === 'city' && !r.sigungu) e.push('city 인데 sigungu 빈칸')
    try { if (!/^https?:$/.test(new URL(r.url).protocol)) e.push('url 은 http/https') } catch { e.push(`url 형식: ${r.url}`) }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(r.collected)) e.push('collected 는 YYYY-MM-DD')
    for (const m of e) errors.push(`${r.service_id}: ${m}`)
  }
  return { rows: body.length, errors }
}

const main = import.meta.url === pathToFileURL(process.argv[1] || '').href // 다른 스크립트가 불러올 때는 점검을 돌리지 않음
if (!main) { /* 불러다 쓰기만 */ } else if (process.argv.includes('--self-test')) {
  assert.deepEqual(parseCsv('a,"b,c","d""e"\n1,2,3\n'), [['a', 'b,c', 'd"e'], ['1', '2', '3']])
  const ok = { id: 'KPO-00001', category: 'police', sido: '서울특별시', name: '종로경찰서', url: 'https://x.go.kr/', phone: '02-123-4567', region_code: '', lat: '', lng: '', url_scope: 'official', source_id: 's', collected: '2026-12-03' }
  assert.deepEqual(checkRow(ok, new Set(['s'])), [])
  assert.ok(checkRow({ ...ok, url: 'ftp://x' }, new Set(['s'])).some((m) => m.includes('http')))
  assert.ok(checkRow({ ...ok, phone: '729-3995' }, new Set(['s'])).some((m) => m.includes('phone')))
  assert.ok(checkRow({ ...ok, sido: '서울' }, new Set(['s'])).some((m) => m.includes('sido')))
  console.log('validate self-test ok')
} else {
  const base = new URL('../data/', import.meta.url)
  const { rows, errors, warnings } = validate(readFileSync(new URL('sites.csv', base), 'utf8'), readFileSync(new URL('sources.csv', base), 'utf8'))
  for (const w of warnings.slice(0, 20)) console.log('경고', w)
  for (const e of errors.slice(0, 50)) console.log('오류', e)
  console.log(`sites ${rows}줄 · 오류 ${errors.length} · 경고 ${warnings.length}`)
  let svcErr = 0
  try {
    const v = validateServices(readFileSync(new URL('services.csv', base), 'utf8'), readFileSync(new URL('sources.csv', base), 'utf8'))
    for (const e of v.errors.slice(0, 30)) console.log('오류', e)
    console.log(`services ${v.rows}줄 · 오류 ${v.errors.length}`); svcErr = v.errors.length
  } catch (e) { if (e.code !== 'ENOENT') throw e }
  process.exit(errors.length || svcErr ? 1 : 0)
}
