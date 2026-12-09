# OBCDLE

Türkçe kelime zinciri oyunu. Klasik, Sınırsız ve Günlük modları vardır. Ayarlar, geri bildirim ve istatistikler tarayıcıda saklanır. GitHub Pages sürümü merkezi geri bildirim, CAPTCHA veya kullanıcı hesabı kullanmaz.

Original RC3 içeriği yapay zekâ desteğiyle bağımsız olarak üretildi ve insan tarafından dilsel olarak incelendi. [Veri yayın izni](release/pages/README.md) yalnız OBCDLE kapsamında herkese açık yayını ve tarayıcılara veri dağıtımını kapsar.

## Kurulum ve derleme

```powershell
npm.cmd ci
npm.cmd test
npm.cmd run build:pages
```

GitHub’da **Settings → Pages → Source → GitHub Actions** seç. Varsayılan dalın Pages iş akışı onaylı veriyi doğrular ve `dist/` çıktısını `/obcdle/` altında yayımlar.

Arayüzde Plus Jakarta Sans kullanılır (SIL Open Font License 1.1). Tarayıcı paketinin üçüncü taraf yazılım bildirimleri [public/third-party](public/third-party/) dizinindedir.
