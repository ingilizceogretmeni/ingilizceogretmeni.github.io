"""hafta*.txt + hikaye*.txt -> kartlar.json, hikaye.json. İlk 15 kart ilk15.jsonl dosyasından gelir."""
import json,re,glob,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
K={'P':('Geniş zaman (Present Simple)','Her zaman doğru olan veya tekrarlanan işler geniş zamanla anlatılır. he / she / it ile fiil -s alır, diğer öznelerle yalın kalır.'),
'PN':('Geniş zaman olumsuz','Olumsuz: do not / does not + yalın fiil. he / she / it ile does gelir ve fiildeki -s düşer.'),
'Q':('Geniş zaman soru','Soru sırası: (soru kelimesi) + do / does + özne + yalın fiil.'),
'C':('Şimdiki zaman (Present Continuous)','Şu an olan veya değişmekte olan iş: am / is / are + fiil-ing.'),
'CQ':('Şimdiki zaman soru','Soruda am / is / are öznenin önüne geçer: (soru kelimesi) + are + özne + fiil-ing.'),
'S':('Geçmiş zaman (Past Simple)','Geçmişte bitmiş iş: düzenli fiil -ed alır, düzensiz fiilin ikinci hâli kullanılır. Bütün öznelerle aynıdır.'),
'SN':('Geçmiş zaman olumsuz','Olumsuz: did not + yalın fiil. Geçmişi did gösterir, fiile -ed eklenmez.'),
'SQ':('Geçmiş zaman soru','Soru: did + özne + yalın fiil. Soru kelimesi öznenin kendisiyse did gelmez: Who / What + geçmiş fiil.'),
'F':('Gelecek zaman (will)','will + yalın fiil, bütün öznelerle aynıdır. Olumsuzu will not. to ve -s gelmez.'),
'FQ':('Gelecek zaman soru','Soruda will öznenin önüne geçer: Will + özne + yalın fiil.'),
'G':('Gelecek plan (going to)','Önceden verilmiş karar: am / is / are + going to + yalın fiil.'),
'GQ':('Gelecek plan (going to)','Soruda am / is / are öznenin önüne geçer: Are you going to + yalın fiil?'),
'M':('can / could','can\'den sonra fiil yalın gelir, to ve -s almaz. Soruda can başa geçer, olumsuzu cannot.'),
'MN':('can / could','Yapamamak: cannot + yalın fiil. do not can denmez.'),
'H':('should / must','Tavsiye için should, zorunluluk için must (ya da have to) + yalın fiil. should ve must\'tan sonra to gelmez.'),
'HN':('should / must','Olumsuz: should not / must not + yalın fiil.'),
'T':('to + fiil','want, try, hope, plan, learn gibi fiillerden sonra ikinci fiil to + yalın hâliyle gelir.'),
'I':('Emir cümlesi','Emir öznesiz ve yalın fiille başlar. "Bana" gibi kişi, fiilden hemen sonra gelir.'),
'IN':('Emir cümlesi','Olumsuz emir: Do not + yalın fiil.'),
'E':('Edatlar','Bu cümlede doğru edat (at, in, for, to, with) gerekiyor. Karttaki ipucuna bak.'),
'O':('I wish + geçmiş zaman','Şimdiki durum için "keşke" derken I wish + geçmiş zaman kullanılır.')}
ids=lambda w:w.replace(' ','-')
L=json.load(open('kelimeler.json'));sira={ids(x['kelime']):i for i,x in enumerate(L)};an={ids(x['kelime']):x['anlam'] for x in L}
out={};SAH='sehir kahve yol ofis ev deniz kar uzay'.split()
for l in open('ilk15.jsonl'):
    r=json.loads(l);d=r['data'];w=r['id']
    for c in d['ceviri']:
        stem=w[:-1] if w[-1] in 'ey' else w
        irr={'keep':'kept','win':'won','forget':'forgot','choose':'chose','say':'said'}.get(w,'~')
        m=re.search(r'\b('+stem+r'\w*|'+irr+r'|lying)\b',c['en'][0],re.I);assert m,(w,c);c['f']=m[1]
    out[w]=d
for f in sorted(glob.glob('hafta*.txt')):
    cur=None
    for n,l in enumerate(open(f),1):
        l=l.rstrip('\n')
        if not l: continue
        p=l.split('|')
        if l[0]=='#':
            w=p[0][1:];assert len(p)==4,(f,n,l);assert ids(w) in sira,(w);assert ids(w) not in out,w
            cur=out[ids(w)]={'ornek':p[1],'ornekTr':p[2],'ipucu':p[3],'sahne':SAH[sira[ids(w)]%8],'ceviri':[]}
        else:
            assert len(p)==3,(f,n,l);k,tr,en=p;m=re.search(r'\[(.+?)\]',en);assert m,(f,n)
            en=[x.strip() for x in en.replace('[','').replace(']','').split(' / ')]
            assert re.search(r'\b'+re.escape(m[1])+r'\b',en[0]).start()==p[2].index('['),(n,l)
            cur['ceviri'].append({'tr':tr,'en':en,'konu':K[k][0],'kural':K[k][1],'f':m[1]})
for w,d in out.items(): assert len(d['ceviri'])==3,w
order=sorted(out,key=sira.get);print(len(out),'kart; sıra kesintisiz:',[sira[w] for w in order]==list(range(len(order))))
S=[]
for f in sorted(glob.glob('hikaye*.txt')):
    for b in re.split(r'(?m)^=',open(f).read())[1:]:
        r=[x for x in b.strip().split('\n') if x];k=int(r[0]);Q=[]
        for l in r[2:]:
            p=l.split('|');n=5 if p[0]=='Y' else 4;assert len(p)==n+4,(k,l);assert len(set(p[2:2+n]))==n
            assert p[-2] in [L[i]['kelime'] for i in range((k-1)*15,k*15)],(k,p[-2])
            Q.append({'b':1 if n==5 else 2,'soru':p[1].replace('\\n','\n'),'sik':p[2:2+n],'d':0,'kelime':p[-2],'acik':p[-1]})
        assert len(Q)==8,k;S.append({'k':k,'w':[ids(L[i]['kelime']) for i in range((k-1)*15,k*15)],'hikaye':r[1],'sorular':Q})
        pk=re.findall(r"[a-z]+",r[1].lower());print(k,len(pk),'kelime')
json.dump(out,open('kartlar.json','w'),ensure_ascii=False,separators=(',',':'));json.dump(S,open('hikaye.json','w'),ensure_ascii=False,separators=(',',':'))
