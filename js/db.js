// Şeftalli - Web Tasarımı Satış ve Pazarlama
// Veritabanı (localStorage ile kalıcı hale getirilir)

const DB = {
  products: [
    // TÜYLÜ ŞEFTALİ ÇEŞİTLERİ
    {
      id: 1,
      name: "Tüylü Sarı Şeftali (1 kg)",
      price: 75,
      category: "Taze Şeftali",
      description: "Klasik tüylü kabuklu, sarı etli, sulu ve tatlı şeftali. En geleneksel tür.",
      image: "https://images.unsplash.com/photo-1629828875512-2d2f1d2e2f1e?w=600",
      stock: 45
    },
    {
      id: 2,
      name: "Tüylü Beyaz Şeftali (1 kg)",
      price: 80,
      category: "Taze Şeftali",
      description: "Tüylü kabuklu, beyaz etli, narin ve hafif ekşimsi tat. Yazın vazgeçilmezi.",
      image: "https://images.unsplash.com/photo-1597378683377-6a8a2a0a3f5e?w=600",
      stock: 38
    },
    {
      id: 3,
      name: "Freestone Tüylü Şeftali",
      price: 78,
      category: "Taze Şeftali",
      description: "Çekirdeği kolay ayrılan tüylü şeftali. Yemek ve konserve için ideal.",
      image: "https://images.unsplash.com/photo-1557800634-abaa9c1c2f5e?w=600",
      stock: 30
    },
    {
      id: 4,
      name: "Clingstone Tüylü Şeftali",
      price: 72,
      category: "Taze Şeftali",
      description: "Çekirdeğe yapışık tüylü şeftali. Reçel ve marmelat için en uygun çeşit.",
      image: "https://images.unsplash.com/photo-1568702846914-96b305d2eb4d?w=600",
      stock: 25
    },

    // TÜYSÜZ ŞEFTALİ (NEKTARİN) ÇEŞİTLERİ
    {
      id: 5,
      name: "Nektarin - Tüysüz Sarı Şeftali (1 kg)",
      price: 85,
      category: "Taze Şeftali",
      description: "Tüysüz, parlak kabuklu, sarı etli nektarin. Şeftalinin modern ve premium versiyonu.",
      image: "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=600",
      stock: 42
    },
    {
      id: 6,
      name: "Nektarin - Tüysüz Beyaz Şeftali (1 kg)",
      price: 90,
      category: "Taze Şeftali",
      description: "Tüysüz, beyaz etli, çok tatlı ve sulu nektarin. Lüks restoranların tercihi.",
      image: "https://images.unsplash.com/photo-1585056291898-1f2c3f4e5f6a?w=600",
      stock: 28
    },
    {
      id: 7,
      name: "Yarı Tüylü Şeftali (Pêche de Vigne)",
      price: 95,
      category: "Taze Şeftali",
      description: "Hafif tüylü, koyu kırmızı kabuklu, şarap yapımına uygun aromatik şeftali.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
      stock: 18
    },

    // YASSI / DONUT ŞEFTALİ
    {
      id: 8,
      name: "Yassı / Donut Şeftali (500g)",
      price: 65,
      category: "Taze Şeftali",
      description: "Düz şekilli, kolay dilimlenen, çekirdeksiz görünümde premium şeftali.",
      image: "https://images.unsplash.com/photo-1557800634-abaa9c1c2f5e?w=600",
      stock: 22
    },

    // HOŞAF & KOMPOTO ŞEFTALİLERİ
    {
      id: 9,
      name: "Hoşaf Şeftalisi (1 kg)",
      price: 68,
      category: "Taze Şeftali",
      description: "Hoşaf ve komposto için özel yetiştirilmiş, sert yapılı şeftali. Pişmeye dayanıklı.",
      image: "https://images.unsplash.com/photo-1629828875512-2d2f1d2e2f1e?w=600",
      stock: 35
    },
    {
      id: 10,
      name: "Şeftali Hoşafı (1 L)",
      price: 55,
      category: "Hoşaf & Komposto",
      description: "Geleneksel yöntemle hazırlanmış, doğal şeftali hoşafı. Soğuk servis için ideal.",
      image: "https://images.unsplash.com/photo-1547595628-c61a29f495f0?w=600",
      stock: 20
    },
    {
      id: 11,
      name: "Şeftali Kompostosu (720 ml)",
      price: 48,
      category: "Hoşaf & Komposto",
      description: "Kavanozda saklanmış, şekersiz doğal şeftali kompostosu. Kışın tüketim için.",
      image: "https://images.unsplash.com/photo-1582716401301-b2407dc7563d?w=600",
      stock: 15
    },

    // REÇEL & MARMELAT
    {
      id: 12,
      name: "Doğal Şeftali Reçeli (380g)",
      price: 85,
      category: "Reçel & Marmelat",
      description: "Taze tüylü şeftalilerden hazırlanmış, katkısız ev yapımı reçel.",
      image: "https://images.unsplash.com/photo-1606923821103-1346a2a0a3f5?w=600",
      stock: 24
    },
    {
      id: 13,
      name: "Şeftali Marmelatı (380g)",
      price: 95,
      category: "Reçel & Marmelat",
      description: "Yoğun kıvamlı, premium şeftali marmelatı. Kahvaltıların kralı.",
      image: "https://images.unsplash.com/photo-1473093295043-cdd812d0c2f9?w=600",
      stock: 15
    },
    {
      id: 14,
      name: "Nektarin Reçeli (380g)",
      price: 92,
      category: "Reçel & Marmelat",
      description: "Tüysüz şeftaliden yapılmış, daha tatlı ve yoğun nektarin reçeli.",
      image: "https://images.unsplash.com/photo-1606923821103-1346a2a0a3f5?w=600",
      stock: 12
    },

    // KURUTULMUŞ MEYVE
    {
      id: 15,
      name: "Kurutulmuş Tüylü Şeftali Dilimleri (250g)",
      price: 65,
      category: "Kurutulmuş Meyve",
      description: "Doğal olarak kurutulmuş, şekersiz tüylü şeftali dilimleri. Atıştırmalık için ideal.",
      image: "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=600",
      stock: 40
    },
    {
      id: 16,
      name: "Kurutulmuş Nektarin Dilimleri (250g)",
      price: 70,
      category: "Kurutulmuş Meyve",
      description: "Tüysüz şeftaliden kurutulmuş, daha tatlı ve yumuşak nektarin kurusu.",
      image: "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=600",
      stock: 32
    },
    {
      id: 17,
      name: "Şeftali Kurusu (250g)",
      price: 55,
      category: "Kurutulmuş Meyve",
      description: "Özenle kurutulmuş, doğal şekerli şeftali kurusu. Enerji deposu.",
      image: "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=600",
      stock: 35
    },

    // ÇAYLAR
    {
      id: 18,
      name: "Şeftali Yaprağı Çayı (50g)",
      price: 45,
      category: "Şeftali Çayı",
      description: "Taze şeftali yapraklarından elde edilmiş aromatik bitki çayı. Rahatlatıcı.",
      image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600",
      stock: 30
    },
    {
      id: 19,
      name: "Şeftali Çiçeği Çayı (40g)",
      price: 52,
      category: "Şeftali Çayı",
      description: "Şeftali çiçeklerinden kurutulmuş, hafif ve çiçeksi aroma.",
      image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600",
      stock: 18
    },
    {
      id: 20,
      name: "Şeftali Yaprağı + Nane Çayı (60g)",
      price: 48,
      category: "Şeftali Çayı",
      description: "Şeftali yaprağı ve nane karışımı, ferahlatıcı bitki çayı.",
      image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600",
      stock: 25
    },

    // SİRKELER
    {
      id: 21,
      name: "Şeftali Sirkesi (500 ml)",
      price: 55,
      category: "Şeftali Sirkesi",
      description: "Fermente şeftalilerden üretilmiş doğal şeftali sirkesi. Salata ve marinasyon için.",
      image: "https://images.unsplash.com/photo-1582716401301-b2407dc7563d?w=600",
      stock: 18
    },
    {
      id: 22,
      name: "Şeftali Elma Sirkesi Karışımı (500 ml)",
      price: 50,
      category: "Şeftali Sirkesi",
      description: "Şeftali ve elma karışımından elde edilmiş doğal fermente sirke.",
      image: "https://images.unsplash.com/photo-1582716401301-b2407dc7563d?w=600",
      stock: 14
    },

    // İÇECEKLER
    {
      id: 23,
      name: "Şeftali Suyu / Nektarı (1 L)",
      price: 42,
      category: "İçecekler",
      description: "Taze sıkılmış şeftali suyu. %100 doğal, şekersiz.",
      image: "https://images.unsplash.com/photo-1547595628-c61a29f495f0?w=600",
      stock: 28
    },
    {
      id: 24,
      name: "Şeftali Likörü (500 ml)",
      price: 125,
      category: "İçecekler",
      description: "Doğal şeftaliden damıtılmış premium likör. Tatlı ve aromatik.",
      image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=600",
      stock: 8
    }
  ],

  users: [
    {
      id: 1,
      name: "Ahmet Yılmaz",
      email: "ahmet@email.com",
      password: "123456"
    }
  ],

  orders: []
};

// LocalStorage'a yükle
function initDB() {
  if (!localStorage.getItem("products")) {
    localStorage.setItem("products", JSON.stringify(DB.products));
  }
  if (!localStorage.getItem("users")) {
    localStorage.setItem("users", JSON.stringify(DB.users));
  }
  if (!localStorage.getItem("orders")) {
    localStorage.setItem("orders", JSON.stringify(DB.orders));
  }
}

initDB();
