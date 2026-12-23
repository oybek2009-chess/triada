"""Append priced clothing albums from the public @tripppa feed."""
import io, json, os, re, sys, time
from pathlib import Path
from datetime import datetime
from urllib.request import Request, urlopen
from bs4 import BeautifulSoup
from PIL import Image, ImageOps

BASE = 4198
RULES = {
    1: r'лонгслив\w*|longsliv\w*|long ?sleeve\w*',
    2: r'худи|свитер\w*|кардиган\w*|свитшот\w*|толстовк\w*|зипк\w*|hoodie\w*|hudi|sweater\w*',
    3: r'куртк\w*|пальто|жакет\w*|пуховик\w*|ветровк\w*|джинсовк\w*|jacket\w*|kurtka|coat',
    4: r'футболк\w*|поло|джерси|t[ -]?shirt\w*|futbolka|tee',
    5: r'кросс\w*|кед[ыаи]|ботинк\w*|обувь|крокс\w*|лофер\w*|кроссовк\w*|туфли|sneakers?|shoes?|poyabzal|krossovka|air force|air max',
    6: r'джинсы|джинс|брюки|штаны|jeans|pants|shim|jinsi',
    7: r'шапк\w*|сумк\w*|кепк\w*|шарф\w*|ремень|ремни|очки|часы|рюкзак\w*|браслет\w*|bag|cap|sumka',
    8: r'рубашк\w*|плать\w*|shirt|dress|ko.ylak|koylak',
    10: r'шорты|шорт\w*|shorts?|shorti\w*',
}
PRICE = re.compile(r'(?<!\d)(\d{1,3}(?:[ .,]\d{3})+|\d{4,8})\s*(?:сум|сўм|so[‘’\x27ʻ]?m|uzs)\b',re.I)

def product(text):
    goods = re.split(r'\b(?:карго|kargo|cargo|доставка)\b', text, flags=re.I)[0]
    prices = PRICE.findall(goods)
    if len(prices)!=1:
        return None
    name = re.split(r'\b(?:цена|narx\w*|price)\b|'+PRICE.pattern, goods, flags=re.I)[0]
    name = re.sub(r'[^\w +.,()/-]', ' ', name)
    name = ' '.join(name.split()).strip(' .-/')
    check = re.sub(r't[ -]?shirt','tee',name.lower())
    cats = [c for c,words in RULES.items() if re.search(r'\b(?:'+words+r')\b',check)]
    price = int(re.sub(r'\D','',prices[0]))
    if len(cats)==1 and 3000<=price<=50000000 and 2<=len(name)<=90:
        return name,price,cats[0]

def fetch(url):
    for attempt in range(3):
        try:
            with urlopen(Request(url,headers={'User-Agent':'Mozilla/5.0'}),timeout=25) as res:
                data=res.read(12000001)
                if len(data)>12000000: raise ValueError('Oversized response')
                return data
        except OSError:
            if attempt==2: raise
            time.sleep(3)

def messages(limit):
    before=''
    found={}
    for _ in range(30):
        soup=BeautifulSoup(fetch('https://t.me/s/tripppa'+before),'html.parser')
        page={int(m['data-post'].split('/')[1]):m for m in soup.select('[data-post^="tripppa/"]')}
        if not page or min(page) in found: raise RuntimeError('Feed unavailable or pagination stalled')
        found.update(page)
        if min(page)<=limit: return sorted((k,v) for k,v in found.items() if k>limit)
        before='?before='+str(min(page))
    raise RuntimeError('Check channel backlog')

def photo(url):
    if not re.fullmatch(r'https://cdn\d+\.(?:telesco\.pe|telegram-cdn\.org)/file/[\w=.-]+',url):
        raise ValueError('Unknown Telegram photo URL')
    with Image.open(io.BytesIO(fetch(url))) as im:
        if im.width*im.height>20000000: raise ValueError('Oversized image')
        im=ImageOps.exif_transpose(im).convert('RGB')
        im.thumbnail((1080,1080))
        buf=io.BytesIO()
        im.save(buf,'WEBP',quality=86)
        return buf.getvalue()

def sync(site):
    path=site/'index.html'
    html=path.read_text()
    prefix='const arrivals='
    raw=html.split(prefix,1)[1].splitlines()[0]
    rows=json.loads(raw)
    known={row[0] for row in rows}
    limit=max(BASE,max(known,default=BASE)-80)
    summary=[]
    for pid,m in messages(limit):
        if pid in known: continue
        txt=m.select_one('.tgme_widget_message_text')
        text=txt.get_text(' ',strip=True) if txt else ''
        if not PRICE.search(text): continue
        urls=[]
        for a in m.select('.tgme_widget_message_photo_wrap'):
            match=re.search(r"url\('([^']+)'\)",a.get('style',''))
            if match: urls.append(match[1])
        info=product(text)
        if not info or not urls:
            summary.append(f'Review: https://t.me/tripppa/{pid}')
            continue
        pictures=[photo(u) for u in dict.fromkeys(urls)]
        if any((site/'img'/f'{old[0]}-0.webp').read_bytes()==pictures[0] for old in rows):
            continue
        for n,data in enumerate(pictures):
            folder=site/'img'
            if n: folder=folder/'gallery'
            folder.mkdir(parents=True,exist_ok=True)
            (folder/f'{pid}-{n}.webp').write_bytes(data)
        posted=int(datetime.fromisoformat(m.select_one('time')['datetime']).timestamp())
        rows.append([pid,*info,len(pictures),posted])
        summary.append(f'Added: https://t.me/tripppa/{pid}')
    if len(rows)>len(known):
        path.write_text(html.replace(prefix+raw,prefix+json.dumps(rows,ensure_ascii=False),1))
    summary.append(f'New products: {len(rows)-len(known)}')
    print(*summary,sep='\n')
    if os.getenv('GITHUB_STEP_SUMMARY'):
        with open(os.environ['GITHUB_STEP_SUMMARY'],'a') as out:
            print(*summary,sep='\n\n',file=out)

if __name__=='__main__':
    sync(Path(sys.argv[1]))
