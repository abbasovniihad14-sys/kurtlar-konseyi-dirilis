KURTLAR KONSEYI — RAILWAY QURULUMU

PAKETIN TƏRKİBİ
- index.html: oyun interfeysi
- kurtlar-konseyi-server.js: eyni servisdə HTTP + WebSocket server
- package.json: Node.js asılılıqları və start əmri
- railway.json: Railway deploy və /health yoxlaması

RAILWAY-YƏ YÜKLƏMƏ
1. Bu ZIP-i kompüterə çıxart.
2. Faylları GitHub repository-yə yüklə.
3. Railway-də New Project -> Deploy from GitHub Repo seç və repository-ni qoş.
4. Railway Node.js layihəsini tanıyacaq; start əmri npm start olacaq.
5. Deploy bitəndən sonra Railway domenini aç. Oyun səhifəsi / ünvanında görünməlidir.
6. Oyun daxilində 3D dünya -> “20 nəfərlik server” düyməsinə bas. Ünvan avtomatik həmin Railway domenindən wss:// ilə təklif olunacaq.
7. Railway-də public domain yarat. HTTPS səhifəsində WebSocket bağlantısı wss:// ilə işləyir.

SERVER
- Tək ümumi otaqdır.
- Maksimum 20 eyni vaxtda qoşulan oyunçu.
- 21-ci bağlantı rədd edilir.
- Server HTTP ilə oyunun index.html faylını verir və WebSocket signaling təmin edir.
- Oyunçu mövqeləri WebRTC DataChannel ilə P2P ötürülür.

VACİB QEYDLƏR
- 20 oyunçulu tam mesh P2P şəbəkəsində 190 cüt bağlantı yarana bilər. Bəzi NAT/router şəbəkələrində TURN relay tələb oluna bilər.
- Bu mərhələdə 3D şəhər səhnəsi seçilmiş Azərbaycan şəhərinin adını/rayonunu istifadə edən oyun səhnəsidir. Xəritə fonu OpenStreetMap-in real küçə və coğrafi məlumatlarıdır; hər binanın fotorealistik 3D modeli deyil.
- Xəritə üçün internet lazımdır. Xəritə Leaflet + OpenStreetMap tile-ları ilə yüklənir. OpenStreetMap attribution xəritədə göstərilir.
- Rütbə redaktoru mövcud layihədə Komandir səlahiyyəti ilə işləyir; Komandir rütbə yarada, adını/rəngini dəyişə və üzvlərə təyin edə bilər.
- Döyüş və mini-oyun mexanikaları prototip səviyyəsindədir. P2P modelində server oyun nəticələrini təsdiqləmir; anti-cheat və davamlı hesab/inventar saxlanması hələ əlavə edilməyib.
- Railway-yə deploy etmək üçün GitHub hesabı və Railway layihəsi lazımdır. Bu paket deploy üçün hazırdır, lakin deploy əməliyyatı hesabında ayrıca edilməlidir.

XƏRİTƏ ƏHATƏSİ
- İlk buraxılışda xəritədə 15 əsas şəhər seçimi və həmin şəhərlərin mövcud rayon/məhəllə seçimləri var.
- OSM xəritə qatı real coğrafi xəritədir. 3D oynanılan səhnə isə hələlik həmin şəhərin tam ölçülü, küçə-küçə fotorealistik rekonstruksiyası deyil.

MƏLUMAT VƏ RÜTBƏLƏR
- Mövcud rütbə redaktoru Komandirə xüsusi rütbələr yaratmağa və üzvlərə verməyə imkan verir.
- Hazırkı prototipdə rütbə, pul, inventar və hesabların bütün oyunçular arasında etibarlı server sinxronizasiyası hələ tamamlanmayıb; bunlar localStorage/client tərəfdə qala bilər.
