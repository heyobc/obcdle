# OBCDLE Sekizle · Pages yayın paketi

Bu aday, mevcut Kelime Zinciri yayın paketini ve Sekizle RC4’ün 8.497 tahmin ile 1.295 cevap listesini içerir. RC4 AI ön incelemesi insan onayı olarak kaydedilmedi.

## Kullanıcı yayın kararları

- Kullanıcı RC4 için yayın onayı verdi.
- Sekizle Günlük başlangıcı **12 Aralık 2026**, saat dilimi **Europe/Istanbul**.
- Merkezi kelime bildirimi ve Cloudflare Turnstile etkin. Kullanıcı, Supabase CAPTCHA ayarını ve IP başına saatte 30 anonim kayıt sınırını doğruladı.
- Yayın GitHub Pages üzerinden yapılır. Ücretli servis kullanılmaz.

## Yerel doğrulama

```powershell
npm.cmd ci
npm.cmd test
npm.cmd run build:pages
npm.cmd run lint
npm.cmd run preview
```

Vite’ın gösterdiği adresin `/obcdle/` yolunu aç. Ana sayfadan iki oyuna da ulaşılabilir. Sekizle Günlük 12 Aralık 2026 saat 00.00’da İstanbul saatine göre açılır. Üretim build’i ilk sezonun sıralı RC4 cevap havuzunu sabit SHA-256 ile doğrular. Yeni sözlük sürümü eklenirken önceki sezonların cevap havuzları ve seçim algoritması korunmalıdır. Sekizle üretim kayıtları geliştirmeden ayrı anahtarlarla saklanır.

## Veri ve lisans

`release/pages/` mevcut Kelime Zinciri paketinin doğrulanmış kopyasıdır. `release/sekizle-dictionary/` yalnız Sekizle listelerini, BOUN ve Türkçe Wikisözlük için CC BY-SA 4.0 lisans ve atıf kayıtlarını içerir. Wikisözlük atıf tablosu kullanılan biçimlerle sınırlıdır ve kök madde bağlantılarını korur. Uygulama içi **Sözlük ve Kaynaklar** ekranı dosyaları `/obcdle/__sekizle_dictionary__/` altından açar. Veri lisansı oyun kodunun lisansından ayrı değerlendirilir. `FILES.json` ve `SHA256SUMS` temiz kaynak adayını tanımlar.

## Merkezi bildirim

Varsayılan akış cihazda kayıt ve kopyalamadır. GitHub’da **Settings → Secrets and variables → Actions → Variables** altında `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, `VITE_TURNSTILE_SITE_KEY` ve `VITE_WORD_REPORTS_ENABLED=true` değerlerini tanımla. Pages build, merkezi gönderim açıkken site anahtarını zorunlu tutar. Turnstile Secret Key yalnız Supabase Dashboard’a girilir. [GitHub Actions değişkenleri](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-variables)

Yayından sonra `heyobc.github.io` adresinde yeni bir tarayıcı oturumundan ilk merkezi gönderimi ve aynı oturumla sonraki gönderimi doğrula. Doğrulama veya ağ hatasında yerel kayıt ve kopyalama kullanılabilir. [Supabase CAPTCHA kurulumu](https://supabase.com/docs/guides/auth/auth-captcha)

## Yayın öncesi

Kullanıcı yayın onayı, AI inceleme kayıtlarının insan inceleme durumunu değiştirmez. `FILES.json` kapsamındaki dosyalar yayın deposuna aktarılır. Mevcut Pages workflow’u varsayılan dalda başarılı build sonrasında deploy eder. Aktarım diff’ini ve yapılandırmayı incelemeden varsayılan dala push etme.
