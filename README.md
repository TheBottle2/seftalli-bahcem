# 🍑 Şeftalli

**Web Tasarımı Satış ve Pazarlama** dersi için hazırlanmış profesyonel e-ticaret sitesi.

---

## 📋 Proje Özeti

Şeftalli, doğal şeftali ürünlerinin satıldığı modern ve kullanıcı dostu bir e-ticaret sitesidir. Proje, **HTML + CSS + JavaScript** teknolojileri kullanılarak sıfırdan geliştirilmiştir. Tüm veriler `db.js` dosyasında tutulmakta ve `localStorage` ile kalıcı hale getirilmektedir.

---

## ✨ Özellikler

### 🛍️ Ürün Kataloğu (24 Ürün)
- **Taze Şeftali Çeşitleri:**
  - Tüylü Sarı / Beyaz Şeftali
  - Nektarin (Tüysüz Şeftali)
  - Yarı Tüylü Şeftali (Pêche de Vigne)
  - Yassı / Donut Şeftali
  - Hoşaf Şeftalisi

- **İşlenmiş Ürünler:**
  - Reçel & Marmelat (3 çeşit)
  - Kurutulmuş Şeftali (3 çeşit)
  - Şeftali Çayı (3 çeşit)
  - Şeftali Sirkesi (2 çeşit)
  - Hoşaf & Komposto (3 çeşit)
  - İçecekler (Şeftali Suyu, Likör)

### 👤 Kullanıcı Sistemi
- Kayıt Olma (`register.html`)
- Giriş Yapma (`login.html`)
- **Profil Sayfası** (`profile.html`)
  - Kullanıcı bilgileri
  - Kendi sipariş geçmişi
  - Sipariş detayları

### 🛒 Satın Alma Akışı
- Sepete Ekleme
- Sepet Yönetimi (`cart.html`)
- Ödeme & Teslimat Bilgileri (`checkout.html`)
- **Tahmini Ulaşma Süresi:** 2-4 İş Günü

### 📦 Sipariş Yönetimi
- Siparişler `localStorage`'da saklanır
- Admin panelinden tüm siparişler görüntülenebilir

### 🔧 Yönetim Paneli (`admin.html`)
- Şifre korumalı (`1234`)
- Ürün ekleme / silme
- Gelen siparişleri listeleme

---

## 📁 Proje Yapısı

```
seftalli-site/
├── index.html              # Ana sayfa (Hero + Kategoriler)
├── products.html           # Ürün kataloğu + Filtreler
├── cart.html               # Sepet
├── checkout.html           # Ödeme + Teslimat
├── login.html              # Giriş
├── register.html           # Kayıt
├── profile.html            # Kullanıcı profili + Siparişler
├── admin.html              # Yönetim paneli
├── about.html              # Hakkımızda
├── contact.html            # İletişim
│
├── css/
│   └── style.css           # Modern, temiz tasarım
│
├── js/
│   └── db.js               # Ürünler, Kullanıcılar, Siparişler
│
└── README.md
```

---

## 🚀 Başlatma

Projeyi çalıştırmak için **herhangi bir ek kurulum gerekmez**.

1. Klasörü indirin veya klonlayın
2. `index.html` dosyasını tarayıcıda açın

veya

```bash
# Basit HTTP sunucusu ile (opsiyonel)
cd seftalli-site
python3 -m http.server 8000
# Tarayıcıda: http://localhost:8000
```

---

## 💾 Veri Depolama

Tüm veriler `js/db.js` dosyasında tanımlıdır:

```js
const DB = {
  products: [...],   // 24 şeftali ürünü
  users: [...],      // Kayıtlı kullanıcılar
  orders: [...]      // Sipariş geçmişi
};
```

Veriler ilk çalıştırmada `localStorage`'a kopyalanır ve değişiklikler burada saklanır.

---

## 🎨 Tasarım Özellikleri

- Modern, temiz ve profesyonel arayüz
- Tam responsive (mobil uyumlu)
- Kategori bazlı filtreleme
- Gerçek ürün fotoğrafları (Unsplash)
- Satış ve pazarlama odaklı CTA butonları
- Güven sinyalleri (doğal, hızlı teslimat, yerel üretim)

---

## 📚 Ders Bilgisi

**Ders:** Web Tasarımı Satış ve Pazarlama  
**Konu:** E-ticaret sitesi tasarımı ve geliştirilmesi  
**Teknolojiler:** HTML5, CSS3, Vanilla JavaScript

---

## 📝 Notlar

- Admin paneli şifresi: `1234`
- Demo kullanıcı: `ahmet@email.com` / `123456`
- Tüm veriler tarayıcıda saklanır (sunucu gerektirmez)
- Gerçek hayatta kullanılacaksa backend + veritabanı önerilir

---

## 👨‍💻 Geliştirici

Bu proje eğitim amaçlı olarak hazırlanmıştır.

---

**© 2025 Şeftalli • Doğal Şeftali Ürünleri**
