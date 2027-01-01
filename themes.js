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
      {
        id: "t2",
        code: "Theme 2",
        title: "Classroom Life",
        materials: [
          {
            type: "app",
            page: "s. 41–42",
            title: "Sınıf İçi Yönergeler (Akıllı Tahta)",
            desc: "12 yönerge kartı, Hızlı Quiz, Simon Says (TPR) ve Classroom Language",
            url: "g3/t2/t2_instructions_akilli_tahta.html"
          },
          {
            type: "song",
            page: "s. 41–42",
            title: "Classroom Instructions Isınma Şarkısı",
            desc: "Sınıf içi yönergeler (TPR uyumlu, 1:42)",
            url: "g3/t2/t2_instructions_song.mp4"
          },
          {
            type: "poster",
            page: "s. 41–42",
            title: "Sınıf İçi Yönergeler Posteri 1",
            desc: "Open/Close your book, Take your seat, Listen and repeat, Watch the video, May I come in?",
            url: "g3/t2/t2_instructions_poster1.jpg"
          },
          {
            type: "poster",
            page: "s. 41–42",
            title: "Sınıf İçi Yönergeler Posteri 2",
            desc: "Colour it, Circle it, Work in pairs, Match the words, Answer the question, Speak louder",
            url: "g3/t2/t2_instructions_poster2.jpg"
          },
          {
            type: "app",
            page: "s. 44",
            title: "Okul Dersleri ve Ders Programı (Akıllı Tahta)",
            desc: "9 kitap dersi + Free Activities, etkileşimli ders programı (Ex. 10), Quiz ve günler",
            url: "g3/t2/t2_s44_akilli_tahta.html"
          },
          {
            type: "song",
            page: "s. 44",
            title: "School Subjects & Timetable Isınma Şarkısı",
            desc: "Dersler, günler ve What time is it? (1:50)",
            url: "g3/t2/t2_s44_song.mp4"
          },
          {
            type: "poster",
            page: "s. 44",
            title: "Okul Dersleri Posteri",
            desc: "Life Study, Maths, Turkish, English, Music, Science, PE, Art, Sports",
            url: "g3/t2/t2_s44_poster1.jpg"
          },
          {
            type: "app",
            page: "s. 45",
            title: "Mevsimler ve Hava Durumu (Akıllı Tahta)",
            desc: "4 mevsim + 6 hava durumu kartı, Hangi Mevsimde? ve How is the weather? Quizi",
            url: "g3/t2/t2_seasons_weather_akilli_tahta.html"
          },
          {
            type: "song",
            page: "s. 45",
            title: "Seasons & Weather Isınma Şarkısı",
            desc: "Mevsimler ve hava durumu kalıpları (1:44)",
            url: "g3/t2/t2_seasons_weather_song.mp4"
          },
          {
            type: "poster",
            page: "s. 45",
            title: "Mevsimler Posteri (Seasons of the Year)",
            desc: "spring, summer, autumn, winter",
            url: "g3/t2/t2_seasons_poster.jpg"
          },
          {
            type: "poster",
            page: "s. 45",
            title: "Hava Durumu Posteri (Weather)",
            desc: "sunny, rainy, snowy, warm, windy, freezing",
            url: "g3/t2/t2_weather_poster.jpg"
          },
          {
            type: "app",
            page: "s. 46 & s. 53",
            title: "20–50 Sayıları (Akıllı Tahta)",
            desc: "20–50 (+51–60) kartlar, Ex. 22 Matematik, Dinle & Bul Quizi ve 3×3 Number Bingo",
            url: "g3/t2/t2_s46_s53_akilli_tahta.html"
          },
          {
            type: "song",
            page: "s. 46 & s. 53",
            title: "Numbers 20–50 Isınma Şarkısı",
            desc: "20–50 sayıları ritmik sayma (2:01)",
            url: "g3/t2/t2_s46_song.mp4"
          },
          {
            type: "poster",
            page: "s. 46",
            title: "20–50 Sayıları Posteri",
            desc: "twenty, thirty, forty, fifty ve örnek kalıp",
            url: "g3/t2/t2_s46_poster1.jpg"
          },
          {
            type: "poster",
            page: "Ek",
            title: "1–20 Sayıları Posteri",
            desc: "1'den 20'ye tüm sayılar",
            url: "g3/t2/t2_numbers_1_20_poster.jpg"
          },
          {
            type: "poster",
            page: "Ek",
            title: "10–100 Onar Onar Sayılar Posteri",
            desc: "ten, twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety, one hundred",
            url: "g3/t2/t2_numbers_10_100_poster.jpg"
          },
          {
            type: "app",
            page: "s. 52",
            title: "Sınıf Mobilya, Eşya ve Cihazları (Akıllı Tahta)",
            desc: "9 kelime kartı, Grupla! (Ex. 21), Hızlı Quiz ve Cümle Pratiği",
            url: "g3/t2/t2_s52_akilli_tahta.html"
          },
          {
            type: "song",
            page: "s. 52",
            title: "Classroom Life Isınma Şarkısı",
            desc: "Furniture, Objects ve Devices kelimeleri (1:42)",
            url: "g3/t2/t2_s52_song.mp4"
          },
          {
            type: "poster",
            page: "s. 52",
            title: "Classroom Life Posteri (3×3)",
            desc: "bookshelf, locker, student's desk, map, paintbrushes, bin, mouse, keyboard, computer",
            url: "g3/t2/t2_s52_poster1.jpg"
          },
          {
            type: "plan",
            page: "s. 37–56",
            title: "Theme 2 Günlük Ders Planları (10 Ders)",
            desc: "MEB TYMM resmi 23 öğrenme çıktısıyla (Google Doküman)",
            url: "https://docs.google.com/document/d/14qzQOw2fV0xZMq9nSVOaoc_b_q2RUUE-cOQ4WL15lXc/edit?usp=drivesdk",
            external: true
          }
        ]
      },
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
