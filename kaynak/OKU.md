# İçerik ekleme

- `hafta1.txt`: her fiil `#fiil|örnek|örnek Türkçesi|ipucu`, altında 3 satır `KOD|Türkçe cümle|İngilizcesi / başka doğru / ...`. İlk İngilizce cümlede fiil köşeli parantezde: `She [keeps] asking.` Kodlar `derle.py` içinde.
- `hikaye1.txt`: `=paket no`, hikâye satırı, 5 `H|` (4 şık) ve 3 `Y|` (5 şık) sorusu. İlk şık her zaman doğru olan. Sondan ikinci alan pakette geçen fiil, son alan açıklama. Paket n = `kelimeler.json` içindeki (n-1)*15+1 ile n*15 arası fiiller.
- Yeni içerik yeni dosyaya: `hafta2.txt`, `hikaye2.txt`...
- Yayın: `cd kaynak && python3 derle.py && python3 telefon.py`, sonra commit ve push. `sayfa.html` uygulamanın kendisi.
- `yerel.js`: telefondaki kayıt, yükleme ekranı, yedek. `oyun.js`: kayıt ekranı, puan, seviye, rozet, yarış.
