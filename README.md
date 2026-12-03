# 전국 관공서 누리집 주소 모음 (korea-public-office-sites)

대한민국 시·도청, 시·군·구청, 읍·면·동 행정복지센터, 지방의회, 소방, 경찰, 세무서, 고용복지+센터, 보건소, 119안전센터의 **누리집·채널·전화 7,820줄**을 한 표로 모았습니다.
그리고 지역마다 받을 수 있는 **정부24·복지로 사업(복지·공공서비스) 11,427건**을 시·도, 시·군·구와 이어 붙인 표가 함께 있습니다.

지자체 주소는 공공데이터포털에도 한곳에 모여 있지 않고, 기관마다 주소 형식이 제각각입니다. 이 데이터는 그것을 모아 정리하고, 틀린 곳은 사람이 확인해 고친 것입니다. 「우리동네 도유미」(하온랩) 서비스를 만들며 모았고, 매달 주소가 열리는지 점검합니다.

- 만든 이: 하온랩(HaOnLab) · free0z
- 라이선스: **CC BY 4.0** — 상업적 이용을 포함해 자유롭게 쓰고 고칠 수 있습니다. 출처만 밝혀 주세요
- 출처 표시 예: `korea-public-office-sites, 하온랩(free0z), CC BY 4.0`

## 숫자로 보기

| 항목 | 수 |
|---|---:|
| 기관·채널 줄 | **7,820** |
| 서로 다른 누리집 주소 | **3,262** (2026-12-03 점검: 열림 3,111 · 인증서 경고지만 열림 27 · 안 열림 124) |
| 지역 사업(복지·공공서비스) | **11,427** (전국 242 · 시·도 1,264 · 시·군·구 9,921) |
| 사업과 이어진 지역 | **230** 시·군·구(전국 모든 시·군·구) |
| 시·도 / 시·군·구 / 읍·면·동 | **16** / **229** / **3,555** |
| 대표 전화가 있는 기관 | **4,946** (행정복지센터 3,426 / 3,555 · 119안전센터 1,115 / 1,118) |
| 도로명주소가 있는 기관 | 5,220 |
| 위도·경도가 있는 기관 | 399 |
| 행정표준 지역코드가 붙은 줄 | 1,974 |
| 원본을 사람이 고친 기록 | **218** (보건소 누리집 138, 유튜브 채널 46, 도서관 28 등) |
| 출처 | 18곳(국토교통부 마이홈포털·소방청·행정안전부·경찰청·국세청·고용노동부·한국사회보장정보원·건강보험심사평가원 등) |

**시·도별 기관·채널 수**

| 시·도 | 곳 | 시·도 | 곳 |
|---|---:|---|---:|
| 경기도 | 1,290 | 인천광역시 | 357 |
| 서울특별시 | 900 | 충청북도 | 350 |
| 전남광주통합특별시 | 832 | 대구광역시 | 315 |
| 경상북도 | 703 | 대전광역시 | 180 |
| 경상남도 | 666 | 울산광역시 | 148 |
| 충청남도 | 493 | 제주특별자치도 | 108 |
| 전북특별자치도 | 488 | 세종특별자치시 | 49 |
| 강원특별자치도 | 487 | | |
| 부산광역시 | 454 | **합계** | **7,820** |

**사업 갈래별 건수**: 돈·생활 4,322 · 농어업 1,275 · 건강·의료 1,157 · 임신·출산 1,046 · 교육·보육 903 · 돌봄 736 · 주거 495 · 안전·법률 457 · 일자리 344 · 문화·여가 180 · 기타 512

> 2026년 7월 광주광역시·전라남도 통합으로, 원본마다 섞여 있던 옛 이름(광주광역시·전라남도)은 모두 `전남광주통합특별시`로 맞췄습니다.

## AI에게 시키기

이 저장소는 AI가 바로 읽도록 만들었습니다. 저장소 주소만 주고 아래처럼 시키면 됩니다. AI는 [`llms.txt`](llms.txt)와 [`datapackage.json`](datapackage.json)에서 칸 뜻을 읽습니다.

```
https://github.com/free0z/korea-public-office-sites 의 llms.txt 를 먼저 읽고,
data/sites.csv 에서 「경기도 부천시」 의 행정복지센터·보건소·경찰서·소방서 누리집을 표로 정리해 줘.
reports/ 의 가장 최근 url_status 파일을 url 로 이어서, 지금 안 열리는 주소에는 「점검 실패」 표시를 붙여 줘.
```

```
data/services.csv 에서 「전북특별자치도 전주시」 주민이 받을 수 있는 사업을 찾아 줘.
scope 가 nation 인 전국 사업과, regions 칸에 「전북특별자치도 전주시」 가 들어 있는 사업을 합쳐서,
targets 에 singleparent(한부모)가 있는 것만 이름·지원 내용(what)·신청 방법(how)·url 로 정리해 줘.
```

```
data/sites.csv 와 reports/ 최신 점검 결과를 보고, 시·도별로 안 열리는 주소 수와 까닭(http 404·ENOTFOUND·timeout 등)을 표로 만들어 줘.
```

AI가 지킬 점:
- 점검 결과는 `id`보다 **`url`로 이어 붙이세요**. `id`는 판이 바뀌면 다시 매깁니다.
- `url_scope=parent`는 그 기관 전용 페이지가 아니라 시·군·구청 첫 화면입니다. 「전용 페이지」라고 말하면 안 됩니다.
- `suspicious_redirect`(남의 사이트로 넘어감)·`error_page` 주소는 사람에게 안내하지 마세요.
- 사업 정보는 바뀝니다. 신청 전에는 `url`(정부24·복지로 원문)을 확인하라고 덧붙이세요.

## 무엇이 들어 있나

| category | 내용 | 곳 수 |
|---|---|---:|
| `local_gov` | 시·도청, 시·군·구청 누리집 | 245 |
| `local_gov_blog` · `local_gov_news` · `local_gov_promo` · `local_gov_tourism` | 지자체 블로그 · 새소식 · 홍보 · 문화관광 페이지 | 241 · 245 · 244 · 243 |
| `district_office` | 행정구(수원 장안구 등) 구청 누리집 | 32 |
| `community_center` | 읍·면·동 행정복지센터(누리집·대표번호 3,426·주소) | 3,555 |
| `council` | 시·도의회, 시·군·구의회 누리집 | 243 |
| `youtube_channel` · `kakao_channel` | 지자체 공식 유튜브 · 카카오톡 채널 | 245 · 133 |
| `local_gift_card` | 지역사랑상품권 안내 페이지 | 192 |
| `fire_hq` · `fire_station` | 시·도 소방본부 · 소방서 누리집 | 19 · 245 |
| `fire_safety_center` | 119안전센터 전화·주소(누리집 없음, 관할 소방서는 `source_detail`) — 2023-12-31 기준 | 1,118 |
| `police` | 시·도 경찰청, 경찰서 누리집 | 281 |
| `tax_office` | 세무서 누리집과 관할구역 | 140 |
| `employment_center` | 고용복지+센터 누리집·전화·위치 | 134 |
| `health_center` | 보건소·보건의료원 누리집·전화·주소·위치 | 265 |

**사업 표(`data/services.csv`)**

| source_id | 내용 | 건수 |
|---|---|---:|
| `gov24` | 정부24 공공서비스(혜택) — 지역 것은 그 지역에 이어 붙임 | 7,367 |
| `bokjiro_local` | 복지로 지자체 복지서비스 | 4,020 |
| `bokjiro_central` | 복지로 중앙부처 복지서비스 | 40 |

`scope`가 `nation`이면 전국 공통, `province`는 시·도, `city`는 시·군·구 사업입니다. `regions` 칸에 그 사업이 나오는 지역이 들어 있습니다.

## 파일

```
data/sites.csv         표(UTF-8, 첫 줄이 칸 이름) — 한 줄 = 기관 하나
data/sites.jsonl       같은 내용, 한 줄에 JSON 하나
data/services.csv      사업(복지·공공서비스) 표 — 한 줄 = 사업 하나
data/services.jsonl    같은 내용, 한 줄에 JSON 하나
data/sources.csv       출처 링크 모음(source_id 로 이어짐)
data/corrections.csv   원본의 틀린 주소·이름을 사람이 확인해 고친 기록
datapackage.json       칸 설명(Frictionless Data Package 표준)
llms.txt               AI·에이전트용 한 장 안내
scripts/validate.mjs   형식 점검(인터넷 없이, 두 표 모두)
scripts/check_links.mjs 주소가 지금 열리는지 점검
reports/               주소 점검 결과
```

## 칸

| 칸 | 뜻 |
|---|---|
| `id` | KPO-00001 꼴 번호(판이 바뀌면 다시 매김) |
| `category` | 위 표의 갈래 |
| `sido` · `sigungu` | 광역 시·도 공식 이름 · 시·군·구(광역 기관이면 빈칸) |
| `name` · `url` | 기관 이름 · 누리집/채널 주소 |
| `phone` · `address` | 대표 전화 · 도로명주소(원본에 있을 때만) |
| `region_code` | 행정표준코드 지역코드 10자리(지자체 갈래) |
| `lat` · `lng` | 위도·경도(원본에 있을 때만) |
| `url_scope` | `official` 공식 주소 · `dedicated` 행정복지센터 전용 페이지 · `parent` 전용 페이지가 없어 시·군·구청 첫 화면 · `unverified` 모을 때 열리지 않음 · `none` 주소 없음 |
| `source_id` · `source_detail` | 출처 번호(→ sources.csv) · 줄마다 덧붙인 출처·관할구역 |
| `collected` | 모은 날 |

자세한 형식은 [`datapackage.json`](datapackage.json)에 있습니다.

## 바로 쓰기

```python
import pandas as pd
df = pd.read_csv("https://raw.githubusercontent.com/free0z/korea-public-office-sites/main/data/sites.csv", dtype=str)
df[(df.sido == "경기도") & (df.sigungu == "부천시")]
```

```js
const text = await (await fetch("https://raw.githubusercontent.com/free0z/korea-public-office-sites/main/data/sites.jsonl")).text()
const sites = text.trim().split("\n").map(JSON.parse)
```

## 점검

Node 18 이상이면 따로 설치할 것이 없습니다.

```bash
node scripts/validate.mjs            # 두 표의 칸·형식·출처 번호·겹침 점검(인터넷 없이)
node scripts/check_links.mjs         # 주소가 열리는지(같은 사이트 동시 2개·전체 12개·15초 제한)
node scripts/check_links.mjs --category police --limit 50
```

주소 점검은 단순히 「열리나」만 보지 않습니다. 도메인 기간이 끝나 남에게 넘어간 옛 주소(실제로 도박 사이트로 넘어가는 보건소 옛 주소가 있었습니다)는 `suspicious_redirect`, 오류 화면으로 넘어가면 `error_page`, 인증서만 문제인 곳은 `tls_warning`으로 따로 적습니다.

관공서 사이트는 해외 접속을 막는 곳이 많아서, GitHub Actions 같은 해외 서버에서 돌리면 「안 열림」이 실제보다 많이 나옵니다. 국내 PC에서 돌리는 것을 권합니다.

## 어떻게 모았나

1. 행정안전부·내고장알리미·경찰청·국세청·고용복지+센터·한국소방안전원 등 공식 목록에서 받았습니다.
2. 목록이 없는 것(소방서, 행정복지센터 대표번호, 지자체 유튜브·카카오톡 채널)은 각 기관 누리집의 메뉴와 첫 화면 링크에서 모았습니다.
3. 원본에 틀린 주소·옛 이름이 있으면 사람이 누리집에 들어가 확인한 뒤 고쳤고, 그 기록을 `data/corrections.csv`에 남겼습니다.
4. 매달 주소 열림을 점검합니다. 2026년 7월 행정 개편(인천 구 개편, 전남광주 통합) 뒤로 경찰·소방·의회 누리집이 늦게 개편되며 주소가 바뀐 곳이 있습니다.
5. 보건소 주소는 건강보험심사평가원 원본에 오래된 주소(옛 도메인·끝난 도메인)가 많아, 138곳을 시·군·구청 누리집에서 보건소 페이지를 찾아 고쳤습니다(찾지 못한 곳은 시·군·구청 첫 화면, `url_scope=parent`). 고친 내용은 `data/corrections.csv`에 있습니다.

## 한계

- 모든 주소를 사람이 하나하나 열어 본 것은 아닙니다. 자동 점검과 무작위 표본 확인을 거쳤습니다.
- 지자체가 누리집을 개편하고 따로 알리지 않는 일이 많습니다. 쓰기 전에 `reports/`의 최근 점검 결과를 보거나 `check_links.mjs`를 돌려 주세요.
- `community_center`의 3,365곳은 동 전용 페이지가 없어 시·군·구청 첫 화면(`url_scope=parent`)을 넣었습니다.
- 2026년 행정 개편(인천 구 개편, 전남광주통합특별시 등)을 반영했습니다. 지역코드는 짝을 찾은 곳만 넣었습니다.
- 지자체 로고·상징물은 각 지자체의 것이라 넣지 않았습니다.

## 출처 링크 모음

| source_id | 출처 | 제공 기관 | 주소 |
|---|---|---|---|
| `mois_localgov` | 지자체 누리집 목록 | 행정안전부 | https://www.mois.go.kr/frt/sub/a04/localGovernment/screen.do |
| `laiis_localgov` | 내고장알리미 지자체 정보(블로그·새소식·홍보·문화관광) | 행정안전부 | https://www.laiis.go.kr/ |
| `laiis_council` | 내고장알리미 지방의회 누리집 | 행정안전부 | https://www.laiis.go.kr/lips/mlo/lcl/localityAssemblyHomeList.do |
| `laiis_giftcard` | 내고장알리미 지역사랑상품권 | 행정안전부 | https://www.laiis.go.kr/ |
| `city_sites` | 각 시청·구청 누리집(직접 확인) | 각 지방자치단체 | 줄마다 `source_detail` |
| `mois_subagency` | 읍면동 하부행정기관 현황 | 행정안전부 | https://www.data.go.kr/data/15059715/fileData.do |
| `kfsi_fire` | 소방정보센터 관련 사이트 | 한국소방안전원 | https://www.kfsi.or.kr/ |
| `fire_hq_menus` | 각 시·도 소방본부 누리집 소방서 바로가기 | 각 시·도 소방본부 | 줄마다 `source_detail` |
| `nfa_119` | 119안전센터 주소 현황(2023.12.31) — 공공누리 제1유형 | 소방청 | https://www.data.go.kr/ |
| `police` | 전국 경찰관서 누리집 | 경찰청 | https://www.police.go.kr/user/bbs/BD_selectBbsList.do?q_bbsCode=1038&q_tab=5 |
| `nts` | 전국 세무관서 찾기 | 국세청 | https://www.nts.go.kr/nts/imArea/selectImAreaNmList.do |
| `workplus` | 고용복지+센터 | 고용노동부 | https://www.workplus.go.kr/workplusNewIndex.do |
| `hira` | 병원정보서비스(보건소·보건의료원) | 건강보험심사평가원 | https://www.data.go.kr/data/15001698/openapi.do |
| `localgov_home_links` | 각 지자체 누리집 첫 화면 링크 + 손 확인 | 각 지방자치단체 | 줄마다 `source_detail` |
| `gov24` | 대한민국 공공서비스(혜택) 정보 — 이용허락범위 제한 없음 | 행정안전부 | https://www.data.go.kr/data/15113968/openapi.do |
| `bokjiro_central` | 중앙부처 복지서비스 — 이용허락범위 제한 없음 | 한국사회보장정보원 | https://www.data.go.kr/data/15090532/openapi.do |
| `bokjiro_local` | 지자체 복지서비스 — 이용허락범위 제한 없음 | 한국사회보장정보원 | https://www.data.go.kr/data/15108347/openapi.do |

함께 쓰면 좋은 공공데이터(이 저장소에는 다시 싣지 않음 — 원본에서 받아 주세요):
전국도서관표준데이터 · 전국보건기관표준데이터(공공데이터포털 https://www.data.go.kr/ 에서 이름으로 검색) ·
[행정표준코드](https://www.code.go.kr/) ·
[행정동 경계(SGIS, vuski/admdongkor)](https://github.com/vuski/admdongkor)

## 고침·제보

틀린 주소를 찾으면 GitHub Issue로 알려 주세요(기관 이름, 틀린 주소, 맞는 주소, 확인한 곳).
