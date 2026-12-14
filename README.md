# Başvuru Takibi

İş başvurularını ekleyip listeleyebildiğin, durumunu güncelleyebildiğin ve silebildiğin küçük bir React uygulaması. Veriler tarayıcının LocalStorage'ında saklanır.

## Teknolojiler
React 18 · Vite · Tailwind CSS 4 · LocalStorage

## Özellikler
- **Ekle:** şirket, pozisyon, durum, tarih ve not ile yeni başvuru
- **Listele:** durum filtresi ve durum sayaçları
- **Güncelle:** karttaki "Düzenle" ile aynı formda düzenleme
- **Sil:** onay penceresiyle silme

## Çalıştırma
```bash
npm install
npm run dev
```

## Klasör yapısı
```
src/
  components/   ApplicationForm, ApplicationList, StatsBar
  pages/        Dashboard
  interfaces/   Application tipi ve durum sabitleri
  hooks/        useLocalStorage
```

## Yayınlama (Netlify)
Build komutu `npm run build`, yayın klasörü `dist` (netlify.toml içinde ayarlı).
