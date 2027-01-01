// Tüm sınıf ve tema materyalleri bu tek dosyadan yönetilir.
// Yeni bir dosya eklediğinizde sadece ilgili temanın "materials" dizisine 1 satır ekleyin.
// Türler (type): "app" (Akıllı Tahta HTML), "song" (MP4/MP3), "poster" (JPG/PNG), "plan" (Google Docs / PDF)

window.THEMES_DATA = {
  g2: {
    label: "2. Sınıf",
    subtitle: "İlkokul İngilizce (A1.1)",
    themes: [
      { id: "t1", code: "Theme 1", title: "School Life", materials: [] },
      { id: "t2", code: "Theme 2", title: "Classroom Life", materials: [] },
      { id: "t3", code: "Theme 3", title: "Personal Life", materials: [] },
      { id: "t4", code: "Theme 4", title: "Family Life", materials: [] },
      { id: "t5", code: "Theme 5", title: "Homes & Houses & The Neighbourhood", materials: [] },
      { id: "t6", code: "Theme 6", title: "Life in the City & The World", materials: [] }
    ]
  },
  g3: {
    label: "3. Sınıf",
    subtitle: "İlkokul İngilizce (A1.2 – TYMM)",
    themes: [
      { id: "t1", code: "Theme 1", title: "School Life", materials: [] },
      { id: "t2", code: "Theme 2", title: "Classroom Life", materials: [] },
      {
        id: "t3",
        code: "Theme 3",
        title: "Personal Life",
        materials: [
          {
            type: "app",
            page: "s. 62",
            title: "Vücudun Bölümleri (Akıllı Tahta)",
            desc: "13 kitap kelimesi + a tooth, Hızlı Quiz, Tekil/Çoğul ve TPR",
            url: "g3/t3/t3_s62_akilli_tahta.html"
          },
          {
            type: "song",
            page: "s. 62",
            title: "Parts of the Body Isınma Şarkısı",
            desc: "Sayfa 62 hedef kelimeleri (TPR uyumlu, 1:32)",
            url: "g3/t3/t3_s62_song.mp4"
          },
          {
            type: "poster",
            page: "s. 62",
            title: "Kelime Posteri 1 (Yeni / Düzensiz 8 Kelime)",
            desc: "eyelashes, eyebrow, chin, back, tooth, teeth, foot, feet",
            url: "g3/t3/t3_s62_poster1.jpg"
          },
          {
            type: "poster",
            page: "s. 62",
            title: "Kelime Posteri 2 (Tanıdık 6 Kelime)",
            desc: "hair, ear, nose, arm, hand, leg",
            url: "g3/t3/t3_s62_poster2.jpg"
          },
          {
            type: "app",
            page: "s. 63",
            title: "Zıt Sıfatlar (Akıllı Tahta)",
            desc: "8 zıt sıfat çifti (16 kelime), Hızlı Quiz ve Ex. 9 Daire İçine Al",
            url: "g3/t3/t3_s63_akilli_tahta.html"
          },
          {
            type: "song",
            page: "s. 63",
            title: "Opposites Isınma Şarkısı",
            desc: "8 zıt sıfat çifti (TPR uyumlu, 1:45)",
            url: "g3/t3/t3_s63_song.mp4"
          },
          {
            type: "poster",
            page: "s. 63",
            title: "Zıt Sıfatlar Posteri 1",
            desc: "strong, weak, happy, sad, tall, short, old, young",
            url: "g3/t3/t3_s63_poster1.jpg"
          },
          {
            type: "poster",
            page: "s. 63",
            title: "Zıt Sıfatlar Posteri 2",
            desc: "hardworking, lazy, good, bad, beautiful, ugly, fat, thin",
            url: "g3/t3/t3_s63_poster2.jpg"
          },
          {
            type: "app",
            page: "s. 64",
            title: "Giysiler ve Aksesuarlar (Akıllı Tahta)",
            desc: "15 görsel kart, sesli dinleme, Quiz ve Ex. 11",
            url: "g3/t3/t3_s64_akilli_tahta.html"
          },
          {
            type: "song",
            page: "s. 64",
            title: "Wardrobe Isınma Şarkısı",
            desc: "Sayfa 64 hedef kelimeleri (TPR uyumlu, 1:43)",
            url: "g3/t3/t3_s64_song.mp4"
          },
          {
            type: "poster",
            page: "s. 64",
            title: "Kelime Posteri 1 (Yeni / Zor 8 Kelime)",
            desc: "sweatshirt, jumper, uniform, boots, earrings, necklace, sunglasses, coat",
            url: "g3/t3/t3_s64_poster1.jpg"
          },
          {
            type: "poster",
            page: "s. 64",
            title: "Kelime Posteri 2 (7 Kelime + Scarf)",
            desc: "bag, shoes, jeans, jacket, skirt, dress, socks, scarf",
            url: "g3/t3/t3_s64_poster2.jpg"
          },
          {
            type: "app",
            page: "s. 65",
            title: "Hava Durumu ve Giysiler (Akıllı Tahta)",
            desc: "8 hava durumu kartı, Ne Giyelim?, Quiz ve Ex. 12",
            url: "g3/t3/t3_s65_akilli_tahta.html"
          },
          {
            type: "song",
            page: "s. 65",
            title: "Weather & Clothes Isınma Şarkısı",
            desc: "Hava durumu ve giysi kalıpları (TPR uyumlu, 1:47)",
            url: "g3/t3/t3_s65_song.mp4"
          },
          {
            type: "poster",
            page: "s. 65",
            title: "Hava Durumu Posteri",
            desc: "sunny, rainy, snowy, windy, hot, warm, cold, cloudy",
            url: "g3/t3/t3_s65_poster1.jpg"
          },
          {
            type: "plan",
            page: "s. 58–74",
            title: "Theme 3 Günlük Ders Planları (10 Ders)",
            desc: "MEB TYMM resmi 23 öğrenme çıktısıyla (Google Doküman)",
            url: "https://docs.google.com/document/d/1pgXLKtb3DY3eCc-nwgu2dvdiB2QVK4_ORrzUQlT6bUk/edit?usp=drivesdk",
            external: true
          }
        ]
      },
      { id: "t4", code: "Theme 4", title: "Family Life", materials: [] },
      { id: "t5", code: "Theme 5", title: "Homes & Houses & The Neighbourhood", materials: [] },
      { id: "t6", code: "Theme 6", title: "Life in the City & The World", materials: [] }
    ]
  },
  g4: {
    label: "4. Sınıf",
    subtitle: "İlkokul İngilizce",
    themes: [
      { id: "t1", code: "Theme 1", title: "Tema 1", materials: [] },
      { id: "t2", code: "Theme 2", title: "Tema 2", materials: [] },
      { id: "t3", code: "Theme 3", title: "Tema 3", materials: [] },
      { id: "t4", code: "Theme 4", title: "Tema 4", materials: [] },
      { id: "t5", code: "Theme 5", title: "Tema 5", materials: [] },
      { id: "t6", code: "Theme 6", title: "Tema 6", materials: [] }
    ]
  }
};
