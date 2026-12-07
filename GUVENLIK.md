# Gem's tanıtım sitesi: güvenlik raporu (36 madde)

Bu site statik bir tanıtım sayfasıdır: sunucu kodu, veritabanı, form, giriş ve çerez yoktur. Uygulamadaki 36 madde siteye uyduğu ölçüde uygulandı; uymayanların nedeni yazıldı.
✅ yapıldı · ➖ sitede karşılığı yok · ⚠️ yayına alırken yapılacak

| # | Madde | Durum | Nasıl |
|---|---|---|---|
| 1 | Sağlam kimlik doğrulama | ➖ | Sitede giriş yok. Üye girişi yalnızca uygulamada. |
| 2 | API anahtarlarını gizle | ✅ | Sitede hiçbir anahtar ya da token yok. |
| 3 | Veritabanı güvenliği | ➖ | Veritabanı yok. |
| 4 | HTTPS zorunlu | ✅ | GitHub Pages'te "Enforce HTTPS"; CSP `upgrade-insecure-requests`; `.htaccess` 301 yönlendirme. |
| 5 | Şifre hash'leme | ➖ | Şifre yok. |
| 6 | Sunucuda form doğrulama | ➖ | Form yok (`form-action 'none'`). |
| 7 | XSS koruması | ✅ | Sıkı CSP (`default-src 'none'`, satır içi script/stil yok), tüm metinler kaçışlanıyor, URL/hash/referrer okunmuyor. |
| 8 | Şüpheli hareket kaydı | ➖ | Sunucu yok; alan adına taşınınca barındırıcının erişim kayıtları kullanılır. |
| 9 | Yönetim yollarını kısıtla | ➖ | Yönetim paneli yok. |
| 10 | Parametreli sorgular | ➖ | Sorgu yok. |
| 11 | Ortam değişkenleri | ➖ | Ortam değişkeni yok. |
| 12 | İstek sınırı | ➖/⚠️ | GitHub Pages kendi sınırını uygular; alan adında Cloudflare (ücretsiz) önerilir. |
| 13 | CORS kısıtla | ✅ | Hiçbir `Access-Control-*` izni yok; CORP `same-origin`. |
| 14 | Güvenlik başlıkları | ✅/⚠️ | GitHub Pages'te CSP meta etiketiyle. Alan adına taşınınca `_headers` (Netlify/Cloudflare) ya da `.htaccess` (Apache) ile HSTS, X-Frame-Options, nosniff, Referrer/Permissions-Policy, COOP, CORP. |
| 15 | Açık test uçları | ✅ | Test/debug dosyası yok. |
| 16 | Oturum çerezleri | ➖ | Çerez yok. |
| 17 | CSRF | ➖ | Form yok. |
| 18 | Süreli sıfırlama linkleri | ➖ | Hesap yok. |
| 19 | Yükleme sınırı | ➖ | Dosya yükleme yok. |
| 20 | Fiyat doğrulama | ✅ | Fiyatlar yalnızca gösterim; ödeme sitede alınmıyor. Fiyatların örnek olduğu sayfada yazıyor. |
| 21 | Debug kapalı | ✅ | Kaynak haritası, konsol çıktısı, yorumlu iç bilgi yok. |
| 22 | Açıklı bağımlılık | ✅ | Hiç kütüphane yok; saf HTML/CSS/JS. |
| 23 | Kullanılmayan paket | ✅ | Paket yok. |
| 24 | Açıkta kalan dosyalar | ✅ | Sır içeren dosya yok; `.htaccess` gizli dosyaları 404'ler. |
| 25 | Git geçmişinde sızıntı | ✅ | Depo yalnızca site dosyalarını içerir. |
| 26 | Sızan anahtar iptali | ➖ | Anahtar yok. |
| 27 | Detaylı güvenlik incelemesi | ✅ | Kod incelemesi + aşağıdaki sızma testi. |
| 28 | Korumaları sına | ✅ | Headless Chrome ile CSP altında hatasız yükleme, XSS denemeleri (`#<img onerror>`, `?q=<script>`) etkisiz. |
| 29 | Robot testi | ➖ | Kayıt yok. |
| 30 | Görsel kullanım hakları | ✅ | Tüm görseller ve logo üretildi; yazı tipleri SIL OFL (`fonts/OFL.txt`). |
| 31 | Kendi görselini üret | ✅ | Instagram görselleri yazılı reel kapakları olduğu için kullanılmadı; çizimler üretildi. |
| 32 | Çerez politikası | ✅ | Altbilgide "Gizlilik ve çerezler": çerez, yerel depolama, takip kodu yok. |
| 33 | Ücretsiz çözüm | ✅ | GitHub Pages ücretsiz; fontlar yerel (Google'a istek yok, KVKK açısından da temiz). |
| 34 | Ücretli adımı sormadan yapma | ✅ | Ücretli işlem yok. |
| 35 | Kaynak kodu yedeği | ✅ | GitHub deposu. |
| 36 | Hacker alt ajan testi | ✅ | Yapıldı, bulgular aşağıda. |

## Sızma testi bulguları
| Bulgu | Önem | Durum |
|---|---|---|
| HSTS `includeSubDomains; preload` arkadaşın alan adının tüm alt alanlarını kilitler | Orta | ✅ `max-age=31536000`'e indirildi; preload alan adı sahibi onaylarsa. |
| GitHub Pages'te clickjacking koruması verilemez (meta CSP `frame-ancestors`'u yok sayar) | Düşük | ℹ️ Form/giriş yok, etkisi düşük. Alan adında başlıkla kapanır. |
| `.htaccess` gizli dosya kuralı dar | Düşük | ✅ Tüm noktalı yollar (`.well-known` hariç) ve `_headers` 404. |
| 404 sayfası göreli yol, CSP'siz | Düşük | ✅ Mutlak yol + CSP eklendi. |
| OFL dosyasında Barlow telif satırı eksik | Düşük | ✅ Eklendi. |
| security.txt Expires 12 aydan uzun, Canonical yok | Düşük | ✅ Düzeltildi. |
| `interest-cohort` eski, CORP tutarsız, robots.txt gereksiz satır | Bilgi | ✅ Düzeltildi. |
| `.htaccess`/`_headers` herkese açık okunabilir | Bilgi | ℹ️ İçlerinde sır yok. |
| E-posta adresi açık | Bilgi | ℹ️ Instagram'da da açık, kabul edildi. |

DOM XSS, ters tabnabbing, open redirect, prototype pollution, ReDoS: bulgu yok.
