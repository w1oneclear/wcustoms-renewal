#!/usr/bin/env python3
"""관세청 주간 고시환율 → fx-data.json

공공데이터포털 '관세청_관세환율정보(GW)'에서 이번 주(일~토)와, 이미 고시됐다면 다음 주 환율을 받아 둔다.
인증키는 환경변수 CUSTOMS_FX_KEY(GitHub 저장소 시크릿)로만 받는다. 저장소가 공개이므로 키나 요청 주소를 출력하지 않는다.
사용: CUSTOMS_FX_KEY=... python3 tools/fxrates.py
"""
import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from decimal import Decimal
from pathlib import Path

API = 'https://apis.data.go.kr/1220000/retrieveTrifFxrtInfo/getRetrieveTrifFxrtInfo'
OUT = Path(__file__).resolve().parent.parent / 'fx-data.json'
KST = timezone(timedelta(hours=9))
KIND = {'exp': '1', 'imp': '2'}
# 1단위 금액이 너무 작아 100단위로 보여 주는 통화. 값이 기준보다 작으면 1단위 고시로 보고 100을 곱한다.
PER100 = {'JPY': Decimal(50), 'VND': Decimal(1), 'IDR': Decimal(1)}
# 응답이 엉뚱할 때 잘못된 환율을 싣지 않기 위한 범위
SANE = {'USD': (500, 3000), 'EUR': (500, 4000), 'JPY': (300, 3000), 'CNY': (50, 500)}


class FxError(Exception):
    pass


def request(day, kind, key):
    query = urllib.parse.urlencode({'serviceKey': key, 'aplyBgnDt': day.strftime('%Y%m%d'), 'weekFxrtTpcd': kind})
    problem = ''
    for attempt in range(3):
        if attempt:
            time.sleep(5 * attempt)
        try:
            with urllib.request.urlopen(f'{API}?{query}', timeout=30) as res:
                return res.read()
        except urllib.error.HTTPError as e:
            problem = f'HTTP {e.code}'
        except OSError as e:
            problem = type(e).__name__
    raise FxError(f'관세청 API에 연결하지 못했습니다({problem})')


def parse(body, day):
    """응답을 {통화: [환율, 단위]}로 바꾼다. 아직 고시되지 않은 주는 빈 dict."""
    try:
        root = ET.fromstring(body)
    except ET.ParseError:
        raise FxError('응답이 XML이 아닙니다') from None
    auth = root.findtext('.//returnAuthMsg')
    if auth:
        raise FxError(f'인증 오류: {auth}')
    code = (root.findtext('.//resultCode') or '').strip()
    if code not in ('00', '0'):
        raise FxError(f'API 오류 {code}: {root.findtext(".//resultMsg")}')
    rates = {}
    for item in root.iter('item'):
        cur = (item.findtext('currSgn') or '').strip()
        raw = (item.findtext('fxrt') or '').strip().replace(',', '')
        start = (item.findtext('aplyBgnDt') or '').strip().replace('-', '')
        if not cur or not raw or cur == 'KRW':
            continue
        if start != day.strftime('%Y%m%d'):
            raise FxError(f'적용개시일이 다릅니다(요청 {day}, 응답 {start})')
        value, unit = Decimal(raw), 1
        if cur in PER100:
            unit = 100
            if value < PER100[cur]:
                value = value.scaleb(2)
        rates[cur] = [f'{value:f}', unit]
    if rates:
        for cur, (low, high) in SANE.items():
            if cur not in rates or not low < Decimal(rates[cur][0]) < high:
                raise FxError(f'{cur} 환율이 없거나 예상 범위를 벗어났습니다: {rates.get(cur)}')
    return rates


def week(day, key):
    data = {name: parse(request(day, kind, key), day) for name, kind in KIND.items()}
    if not all(data.values()):
        return None
    return {'from': day.isoformat(), 'to': (day + timedelta(days=6)).isoformat(), **data}


def main():
    key = urllib.parse.unquote(os.environ.get('CUSTOMS_FX_KEY', '').strip())
    if not key:
        print('::notice::CUSTOMS_FX_KEY 시크릿이 없어 환율을 갱신하지 않았습니다.')
        return 0
    today = datetime.now(KST).date()
    sunday = today - timedelta(days=(today.weekday() + 1) % 7)
    weeks = {w['from']: w for w in json.loads(OUT.read_text('utf-8'))['weeks']} if OUT.exists() else {}
    for offset in (-7, 0, 7):  # 지난주는 전주 대비 표시에 쓴다
        day = sunday + timedelta(days=offset)
        if day.isoformat() in weeks:
            continue
        try:
            got = week(day, key)
        except FxError as e:
            print(f'::warning::{day} 주간: {e}')
            continue
        if got:
            weeks[got['from']] = got
            print(f"{day} 주간: 수출 {len(got['exp'])}개, 수입 {len(got['imp'])}개 통화")
        else:
            print(f'{day} 주간: 아직 고시되지 않음')
    keep = [weeks[k] for k in sorted(weeks) if k >= (sunday - timedelta(days=7)).isoformat()]
    if keep:
        OUT.write_text(json.dumps({'weeks': keep}, ensure_ascii=False, separators=(',', ':')) + '\n', 'utf-8')
    if sunday.isoformat() not in weeks:
        print('::error::이번 주 고시환율을 받지 못했습니다.')
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
