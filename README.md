# Derli

Temizlik ve düzeni oyuna dönüştüren bir iOS uygulaması (Android sonra). Expo SDK 58 + Expo Router + TypeScript.

> Çalışma adı **Derli**. İsim değişirse: `app.json` (`name`, `scheme`, bundle id'ler) ve `src/i18n/*.ts` içindeki `app.name` / `premium.eyebrow`.

## Çalıştırma

```bash
npm install
npx expo start          # Expo Go veya simülatör
npm test                # birim testleri (jest)
npm run typecheck       # tsc --noEmit
npx eslint .            # lint
```

Yerel depolama ve SVG native modüller Expo Go'da hazır gelir; ek bir development build gerekmez.

## Neler var

| Ekran | Dosya |
|---|---|
| Evcil hayvan seçimi (isteğe bağlı) | `src/app/onboarding.tsx` |
| Ana sayfa: sanal ev, oda skorları, bugünün görevleri | `src/app/(tabs)/index.tsx` |
| Odalar ve oda detayı | `src/app/(tabs)/tasks.tsx`, `src/app/room/[id].tsx` |
| Görev ekle (modal) | `src/app/task/new.tsx` |
| "15 dakikam var" hızlı mod + geri sayım | `src/app/quick.tsx` |
| Kusursuz Düzen modu | `src/app/(tabs)/modes.tsx` |
| Sahneler: sabah yatak odası, akşam mutfak, misafir salonu | `src/app/(tabs)/scenes.tsx`, `src/app/scene/[id].tsx` |
| Mağaza (puanla dekor) | `src/app/shop.tsx` |
| Haftalık rapor (Premium) | `src/app/report.tsx` |
| Profil ve ayarlar | `src/app/(tabs)/profile.tsx` |
| Premium paywall | `src/app/premium.tsx` |

## Yapı

```
src/
  app/            Expo Router ekranları
  components/     UI parçaları (ui.tsx, Icon, TaskRow, ScenePlayer)
  domain/         Saf iş mantığı: skor, vade, seri, hızlı plan, sahneler, mağaza (+ testler)
  store/          Zustand + AsyncStorage ile kalıcı durum
  i18n/           tr / en metinler (cihaz diline göre seçilir)
  theme/          Renk, yazı tipi, boşluk tokenları
  illustrations/  generated.ts — SVG çizimlerin derlenmiş hali
assets/illustrations/   Kaynak SVG'ler (oda katmanları, evcil hayvanlar, mağaza)
design/illustration-sources/   SVG'leri üreten Python betikleri
```

### Skor mantığı (`src/domain/scoring.ts`)

- Her görevin sıklığına göre bir aralığı var (günlük 1, haftalık 7, aylık 30 gün).
- Görev sağlığı: yeni yapıldığında 1, vakti geldiğinde 0,5, aralığın iki katı geçince 0.
- Oda skoru = odadaki tekrarlayan görevlerin ortalaması × 100. Evcil hayvanın ruh hali ev ortalamasından gelir.
- Puan = süre × 2 (en az 5). Seri = arka arkaya en az bir iş yapılan gün sayısı.

### Çizimleri güncellemek

SVG'yi `assets/illustrations/<grup>/` altına koy, sonra:

```bash
node scripts/build-illustrations.mjs
```

Sahne çizimleri 390 × 470'lik bir tuvalde; her eşyanın `*_messy.svg` ve `*_tidy.svg` katmanı var. Dokunma alanları `src/domain/scenes.ts` içinde aynı koordinatlarla tanımlı.

## Henüz yapılmayanlar

- **Satın alma:** Premium şimdilik yerel bir bayrak. Geliştirme sürümünde Profil > "Geliştirici: Premium aç/kapat" ile açılır. RevenueCat/StoreKit bağlanacak; fiyatlar `[YILLIK FİYAT]` / `[AYLIK FİYAT]` yer tutucusu.
- **Bildirimler:** Ayar anahtarı var, `expo-notifications` ile zamanlama henüz yok.
- **Ev halkı:** Bulut senkronizasyonu gerektiriyor; ekran şimdilik "yakında" durumunda.
- **Uygulama ikonu ve açılış ekranı:** Expo şablonundaki varsayılanlar duruyor.
