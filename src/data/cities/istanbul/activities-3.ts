import type { Activity } from '../../types';

/** Things to do in the outer districts: the far west and the far east. */
export const activitiesOuter: Activity[] = [
  {
    id: 'act-land-walls', kind: 'activity', districtId: 'activities', category: 'outdoors', gem: true, must: true, price: 0,
    lat: 41.0200, lng: 28.9250, minutes: 210,
    name: { en: 'Walk the Theodosian land walls end to end', ar: 'امشِ على طول أسوار ثيودوسيوس البرّية', tr: 'Kara surlarını baştan sona yürüyün' },
    area: { en: 'Yedikule to Ayvansaray (≈6.5 km), along Zeytinburnu & Fatih', ar: 'من يدي كوله إلى أيوان سراي (≈6.5 كم)', tr: 'Yedikule’den Ayvansaray’a (≈6,5 km)' },
    description: {
      en: 'Follow the 1,600-year-old walls from the Sea of Marmara to the Golden Horn, past towers, old gates, vegetable gardens and Topkapı gate, where the city was conquered in 1453.',
      ar: 'اتبع الأسوار التي عمرها 1600 عام من بحر مرمرة إلى القرن الذهبي، مرورًا بالأبراج والبوابات القديمة وبساتين الخضار وبوابة طوب قابي حيث فُتحت المدينة عام 1453.',
      tr: '1.600 yıllık surları Marmara’dan Haliç’e kadar izleyin: kuleler, eski kapılar, bostanlar ve şehrin 1453’te fethedildiği Topkapı.',
    },
    tip: {
      en: 'Walk on the city side of the walls and do it in daylight. Stop at Panorama 1453 and the Mihrimah Sultan Mosque on the way.',
      ar: 'امشِ من جهة المدينة نهارًا. توقّف في بانوراما 1453 وجامع مهرماه سلطان في الطريق.',
      tr: 'Surların şehir tarafından ve gündüz yürüyün. Yolda Panorama 1453 ve Mihrimah Sultan Camii’ne uğrayın.',
    },
  },
  {
    id: 'act-cycle-west', kind: 'activity', districtId: 'activities', category: 'outdoors', family: true, price: 0,
    lat: 40.9750, lng: 28.8600, minutes: 120,
    name: { en: 'Cycle the western shore', ar: 'ركوب الدراجة على الساحل الغربي', tr: 'Batı sahilinde bisiklet' },
    area: { en: 'Bakırköy to Florya & Yeşilköy', ar: 'من باكيركوي إلى فلوريا ويشيل كوي', tr: 'Bakırköy – Florya – Yeşilköy' },
    description: {
      en: 'A long flat seaside path on the European side, past parks and fishermen with ships waiting offshore, ending at Florya’s beaches and the marine mansion.',
      ar: 'مسار ساحلي طويل مستوٍ على الجانب الأوروبي، مرورًا بالحدائق والصيّادين والسفن الراسية في البحر، وينتهي عند شواطئ فلوريا والقصر البحري.',
      tr: 'Avrupa yakasında parkların ve balıkçıların yanından, açıkta bekleyen gemilere bakarak uzanan düz bir sahil yolu; Florya plajları ve Deniz Köşkü’nde biter.',
    },
    tip: {
      en: 'Rent an İsbike at Bakırköy and return it in Florya. Finish at the aquarium if you have children.',
      ar: 'استأجر دراجة İsbike في باكيركوي وأعدها في فلوريا. واختم بالأكواريوم إن كان معك أطفال.',
      tr: 'Bakırköy’de İsbike alıp Florya’da bırakın. Çocuklarla iseniz akvaryumda bitirin.',
    },
  },
  {
    id: 'act-horse-catalca', kind: 'activity', districtId: 'activities', category: 'outdoors', sunnah: true, family: true, price: 2, dayTrip: true,
    lat: 41.1430, lng: 28.4620, minutes: 120, search: 'binicilik Çatalca',
    name: { en: 'Horse riding on the Çatalca farms', ar: 'ركوب الخيل في مزارع تشاتالجا', tr: 'Çatalca’da çiftlikte binicilik' },
    area: { en: 'Çatalca countryside (≈55 km west)', ar: 'ريف تشاتالجا (≈55 كم غربًا)', tr: 'Çatalca kırsalı (≈55 km batı)' },
    description: {
      en: 'Rolling fields, oak woods and big skies: riding farms in Çatalca offer lessons in the arena and longer rides across open country, far from the traffic.',
      ar: 'حقول متموّجة وغابات بلوط وسماء واسعة: تقدّم مزارع الخيل في تشاتالجا دروسًا في الحلبة وجولات أطول في الريف المفتوح، بعيدًا عن الزحام.',
      tr: 'İnişli çıkışlı tarlalar, meşelikler ve geniş gökyüzü: Çatalca’daki binicilik çiftlikleri manejde ders ve trafikten uzak, açık arazide uzun turlar sunar.',
    },
    tip: {
      en: 'Combine with the İnceğiz caves and the Sinan bridge in Büyükçekmece on the way back.',
      ar: 'اجمعها مع كهوف إنجه غيز وجسر سنان في بويوك تشكمجة في طريق العودة.',
      tr: 'Dönüşte İnceğiz Mağaraları ve Büyükçekmece’deki Sinan köprüsüyle birleştirin.',
    },
  },
  {
    id: 'act-riva-boat', kind: 'activity', districtId: 'activities', category: 'water', gem: true, family: true, price: 1,
    lat: 41.2190, lng: 29.2230, minutes: 60,
    name: { en: 'Boat up the Riva river', ar: 'رحلة بالقارب في نهر ريفا', tr: 'Riva Deresi’nde tekne gezisi' },
    area: { en: 'Riva, Beykoz', ar: 'ريفا، بيكوز', tr: 'Riva, Beykoz' },
    description: {
      en: 'Little boats chug up the calm river under overhanging trees, past herons and fishermen. You can also rent a canoe and paddle yourself.',
      ar: 'قوارب صغيرة تشق النهر الهادئ تحت الأشجار المتدلية، مرورًا بمالك الحزين والصيّادين. ويمكنك استئجار كانو والتجديف بنفسك.',
      tr: 'Küçük tekneler sarkan ağaçların altından, balıkçıl ve balıkçıların yanından sakin derede ilerler. Kano kiralayıp kendiniz de kürek çekebilirsiniz.',
    },
    tip: {
      en: 'Go on a weekday; summer weekends get crowded and the road traffic is heavy.',
      ar: 'اذهب في يوم عمل؛ عطلات الصيف مزدحمة والطريق مكتظ.',
      tr: 'Hafta içi gidin; yaz hafta sonları kalabalık ve yol trafiği yoğun olur.',
    },
  },
  {
    id: 'act-omerli', kind: 'activity', districtId: 'activities', category: 'calm', gem: true, family: true, price: 1,
    lat: 41.0550, lng: 29.3650, minutes: 180, search: 'Ömerli Barajı piknik',
    name: { en: 'Forest picnic by the Ömerli reservoir', ar: 'نزهة في الغابة عند بحيرة سد أومرلي', tr: 'Ömerli Barajı kıyısında orman pikniği' },
    area: { en: 'Çekmeköy & Ömerli (Asian side, ≈35 km)', ar: 'تشكمه كوي وأومرلي (الجانب الآسيوي، ≈35 كم)', tr: 'Çekmeköy ve Ömerli (Anadolu yakası, ≈35 km)' },
    description: {
      en: 'Pine and oak forests around a big blue reservoir on the Asian side. Families grill, kids run and the only sound is the wind. It feels far from a city of 16 million.',
      ar: 'غابات صنوبر وبلوط حول بحيرة سد زرقاء كبيرة في الجانب الآسيوي. العائلات تشوي والأطفال يركضون، ولا صوت إلا الريح؛ تشعر أنك بعيد عن مدينة الستة عشر مليونًا.',
      tr: 'Anadolu yakasında büyük, mavi bir baraj gölünün çevresinde çam ve meşe ormanları. Aileler mangal yakar, çocuklar koşar, tek ses rüzgârdır. 16 milyonluk bir şehirden çok uzak hissettirir.',
    },
    tip: {
      en: 'Use the official picnic areas (small entry fee per car) and take your rubbish home. Swimming in the reservoir is forbidden.',
      ar: 'استخدم أماكن النزهة الرسمية (رسم دخول بسيط للسيارة) وخذ نفاياتك معك. السباحة في البحيرة ممنوعة.',
      tr: 'Resmî piknik alanlarını kullanın (araç başı küçük bir giriş ücreti) ve çöpünüzü geri götürün. Barajda yüzmek yasak.',
    },
  },
];
