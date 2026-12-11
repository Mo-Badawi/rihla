import type { Place } from '../../types';

/** More places across every district (added in v1.2). */
export const extraPlaces: Place[] = [
  // ── Sultanahmet & Eminönü ──
  {
    id: 'ist-turkish-islamic-arts', districtId: 'sultanahmet', category: 'museum', paid: true,
    lat: 41.0063, lng: 28.9752, minutes: 75,
    name: { en: 'Museum of Turkish and Islamic Arts', ar: 'متحف الفنون التركية والإسلامية', tr: 'Türk ve İslam Eserleri Müzesi' },
    description: {
      en: 'Housed in the palace of İbrahim Pasha on the Hippodrome, it holds one of the world’s finest collections of carpets, early Qur’an manuscripts and relics from Damascus.',
      ar: 'يقع في قصر إبراهيم باشا على ميدان الخيل، ويضم واحدة من أروع مجموعات السجاد في العالم ومخطوطات مصاحف مبكرة وآثارًا من دمشق.',
      tr: 'Hipodrom’daki İbrahim Paşa Sarayı’nda; dünyanın en iyi halı koleksiyonlarından birini, erken dönem Kur’an yazmalarını ve Şam’dan eserleri barındırır.',
    },
    tip: {
      en: 'Don’t miss the ethnography floor showing a nomad tent, and the café terrace facing the Blue Mosque.',
      ar: 'لا تفوّت طابق الإثنوغرافيا الذي يعرض خيمة البدو، وشرفة المقهى المقابلة للجامع الأزرق.',
      tr: 'Göçebe çadırının sergilendiği etnografya katını ve Sultanahmet Camii’ne bakan kafe terasını kaçırmayın.',
    },
  },
  {
    id: 'ist-cemberlitas', districtId: 'sultanahmet', category: 'historic', paid: false,
    lat: 41.0087, lng: 28.9714, minutes: 10,
    name: { en: 'Column of Constantine (Çemberlitaş)', ar: 'عمود قسطنطين (تشمبرلي طاش)', tr: 'Çemberlitaş Sütunu' },
    description: {
      en: 'A 1,700-year-old porphyry column, bound with iron hoops after fires and earthquakes. It once marked the centre of the city’s grand oval forum.',
      ar: 'عمود من حجر البورفير عمره 1700 عام، طُوِّق بحلقات حديدية بعد الحرائق والزلازل، وكان يتوسّط ساحة المدينة البيضاوية الكبرى.',
      tr: '1.700 yıllık porfir bir sütun; yangın ve depremlerden sonra demir çemberlerle sarılmış. Bir zamanlar şehrin büyük oval forumunun merkeziydi.',
    },
    tip: {
      en: 'It’s right on the tram line between the Grand Bazaar and Sultanahmet, so stop on the way.',
      ar: 'يقع على خط الترام بين البازار الكبير والسلطان أحمد، فتوقّف عنده في طريقك.',
      tr: 'Kapalıçarşı ile Sultanahmet arasında tramvay hattının üzerinde; yolda uğrayın.',
    },
  },
  {
    id: 'ist-nuruosmaniye', districtId: 'sultanahmet', category: 'mosque', gem: true, paid: false,
    lat: 41.0105, lng: 28.9700, minutes: 20,
    name: { en: 'Nuruosmaniye Mosque', ar: 'جامع نور عثمانية', tr: 'Nuruosmaniye Camii' },
    description: {
      en: 'The first Ottoman Baroque mosque, flooded with light from dozens of windows, at the gate of the Grand Bazaar. Most shoppers walk straight past it.',
      ar: 'أول جامع عثماني على الطراز الباروكي، يغمره الضوء من عشرات النوافذ، عند بوابة البازار الكبير. معظم المتسوّقين يمرّون بجانبه دون أن يدخلوا.',
      tr: 'Kapalıçarşı’nın kapısında, onlarca pencereden ışık alan ilk Osmanlı barok camisi. Alışveriş yapanların çoğu önünden geçip gider.',
    },
    tip: {
      en: 'Pray here before or after the bazaar; the courtyard is a quiet escape from the crowds.',
      ar: 'صلِّ هنا قبل البازار أو بعده؛ الفناء ملاذ هادئ من الزحام.',
      tr: 'Çarşıdan önce ya da sonra burada namaz kılın; avlu kalabalıktan sakin bir kaçış.',
    },
  },
  {
    id: 'ist-sahaflar', districtId: 'sultanahmet', category: 'bazaar', gem: true, paid: false,
    lat: 41.0104, lng: 28.9640, minutes: 30,
    name: { en: 'Sahaflar old book bazaar', ar: 'سوق الكتب القديمة (صحّافلر)', tr: 'Sahaflar Çarşısı' },
    description: {
      en: 'A shaded courtyard of booksellers between the Grand Bazaar and Beyazıt Mosque, trading since Byzantine times. Look for old maps, calligraphy and Qur’an covers.',
      ar: 'فناء ظليل لبائعي الكتب بين البازار الكبير وجامع بايزيد، يتاجرون منذ العهد البيزنطي. ابحث عن الخرائط القديمة واللوحات الخطّية وأغلفة المصاحف.',
      tr: 'Kapalıçarşı ile Beyazıt Camii arasında, Bizans’tan beri ticaret yapılan gölgeli bir sahaf avlusu. Eski haritalara, hat levhalarına ve Kur’an kaplarına bakın.',
    },
    tip: {
      en: 'Exit the Grand Bazaar by the Beyazıt gate and it’s right there.',
      ar: 'اخرج من البازار الكبير من بوابة بايزيد وستجده أمامك.',
      tr: 'Kapalıçarşı’dan Beyazıt kapısından çıkın, hemen karşınızda.',
    },
  },

  // ── Fatih, Fener & Balat ──
  {
    id: 'ist-hirka-serif', districtId: 'fatih', category: 'mosque', gem: true, paid: false,
    lat: 41.0206, lng: 28.9406, minutes: 30,
    name: { en: 'Hırka-i Şerif Mosque', ar: 'جامع الخرقة الشريفة', tr: 'Hırka-i Şerif Camii' },
    description: {
      en: 'Built to house the cloak (burda) of the Prophet (peace be upon him), which is shown to the public during Ramadan.',
      ar: 'بُني ليحفظ بُردة النبي صلى الله عليه وسلم، وتُعرض للزوار خلال شهر رمضان.',
      tr: 'Peygamber Efendimizin (s.a.v.) Hırka-i Şerif’ini korumak için yapılmış; hırka Ramazan’da ziyarete açılır.',
    },
    tip: {
      en: 'In Ramadan, expect long but fast-moving queues; go after tarawih. The surrounding streets have great local sweet shops.',
      ar: 'في رمضان توقّع طوابير طويلة لكنها سريعة؛ اذهب بعد التراويح. في الشوارع المحيطة محلات حلويات محلية رائعة.',
      tr: 'Ramazan’da uzun ama hızlı ilerleyen kuyruklar olur; teravihten sonra gidin. Çevredeki sokaklarda güzel tatlıcılar var.',
    },
  },
  {
    id: 'ist-yavuz-selim', districtId: 'fatih', category: 'mosque', gem: true, paid: false,
    lat: 41.0272, lng: 28.9512, minutes: 25,
    name: { en: 'Yavuz Sultan Selim Mosque', ar: 'جامع السلطان سليم الأول (ياووز)', tr: 'Yavuz Sultan Selim Camii' },
    description: {
      en: 'A dignified, single-domed mosque on the fifth hill, with a terrace that looks straight down over Fener, Balat and the Golden Horn.',
      ar: 'جامع مهيب بقبة واحدة على التلة الخامسة، وله ساحة تطلّ مباشرة على الفنار وبلاط والقرن الذهبي.',
      tr: 'Beşinci tepede vakur, tek kubbeli bir cami; terası doğrudan Fener, Balat ve Haliç’e bakar.',
    },
    tip: {
      en: 'Walk down the steep lanes from here to Balat: it’s the best way into the neighbourhood.',
      ar: 'انزل من هنا عبر الأزقة المنحدرة إلى بلاط؛ أفضل طريقة لدخول الحي.',
      tr: 'Buradan dik sokaklardan Balat’a inin: mahalleye girmenin en güzel yolu.',
    },
  },
  {
    id: 'ist-mihrimah-edirnekapi', districtId: 'fatih', category: 'mosque', gem: true, paid: false,
    lat: 41.0291, lng: 28.9355, minutes: 25,
    name: { en: 'Mihrimah Sultan Mosque (Edirnekapı)', ar: 'جامع مهرماه سلطان (أدرنة قابي)', tr: 'Mihrimah Sultan Camii (Edirnekapı)' },
    description: {
      en: 'Sinan’s great love letter of light: the walls are almost entirely windows. It sits on the highest hill of the old city, beside the Byzantine land walls.',
      ar: 'رسالة الحب الضوئية الكبرى من المعمار سنان: جدرانه تكاد تكون كلها نوافذ. يقع على أعلى تلّة في المدينة القديمة بجانب الأسوار البيزنطية البرّية.',
      tr: 'Sinan’ın ışıktan aşk mektubu: duvarları neredeyse tamamen pencere. Tarihi yarımadanın en yüksek tepesinde, kara surlarının yanında.',
    },
    tip: {
      en: 'Come on a sunny afternoon, when the light pours through. Chora (Kariye) is a 5-minute walk away.',
      ar: 'تعال في عصر مشمس حين ينسكب الضوء. كنيسة خورا (كاريه) على بعد 5 دقائق سيرًا.',
      tr: 'Işığın içeri döküldüğü güneşli bir öğleden sonra gelin. Kariye 5 dakika yürüme mesafesinde.',
    },
  },

  // ── Eyüp & the Golden Horn ──
  {
    id: 'ist-miniaturk', districtId: 'eyup', category: 'experience', paid: true,
    lat: 41.0587, lng: 28.9508, minutes: 90,
    name: { en: 'Miniatürk', ar: 'مينيا تورك', tr: 'Miniatürk' },
    description: {
      en: 'An open-air park of more than a hundred miniature models of landmarks from Turkey and the old Ottoman lands, including Masjid al-Aqsa and the Dome of the Rock.',
      ar: 'حديقة مفتوحة فيها أكثر من مئة مجسّم مصغّر لمعالم تركيا والأراضي العثمانية القديمة، منها المسجد الأقصى وقبة الصخرة.',
      tr: 'Türkiye’den ve eski Osmanlı topraklarından, Mescid-i Aksa ve Kubbetü’s-Sahra dahil yüzü aşkın simgenin minyatürünün bulunduğu açık hava parkı.',
    },
    tip: {
      en: 'Great with children. Combine with the Rahmi M. Koç Museum along the Golden Horn.',
      ar: 'رائع مع الأطفال. اجمعه مع متحف رحمي كوتش على ضفاف القرن الذهبي.',
      tr: 'Çocuklarla harika. Haliç boyundaki Rahmi M. Koç Müzesi ile birleştirin.',
    },
  },
  {
    id: 'ist-zal-mahmut', districtId: 'eyup', category: 'mosque', gem: true, paid: false,
    lat: 41.0445, lng: 28.9375, minutes: 20,
    name: { en: 'Zal Mahmut Pasha Mosque', ar: 'جامع زال محمود باشا', tr: 'Zal Mahmut Paşa Camii' },
    description: {
      en: 'An unusual two-level Sinan mosque on a slope, with a lower and an upper courtyard and an intimate prayer hall. Hardly any visitors know it.',
      ar: 'جامع غير مألوف من أعمال سنان على منحدر، بفناءين سفلي وعلوي وقاعة صلاة حميمة. قلّة من الزوار يعرفونه.',
      tr: 'Yamaçta, alt ve üst avlulu, samimi harimiyle alışılmadık bir Sinan camisi. Neredeyse hiçbir ziyaretçi bilmez.',
    },
    tip: {
      en: 'It is on the walk from the Golden Horn shore up to Eyüp Sultan.',
      ar: 'يقع على طريق المشي من ساحل القرن الذهبي صعودًا إلى أبي أيوب.',
      tr: 'Haliç sahilinden Eyüp Sultan’a yürürken yolunuzun üzerinde.',
    },
  },

  // ── Beyoğlu, Galata & Karaköy ──
  {
    id: 'ist-kilic-ali-mosque', districtId: 'beyoglu', category: 'mosque', paid: false,
    lat: 41.0272, lng: 28.9810, minutes: 20,
    name: { en: 'Kılıç Ali Pasha Mosque', ar: 'جامع قلج علي باشا', tr: 'Kılıç Ali Paşa Camii' },
    description: {
      en: 'Built by Sinan for the famous Ottoman admiral, it is a small-scale echo of Hagia Sophia, by the water in Tophane, with its hamam next door.',
      ar: 'بناه سنان للأميرال العثماني الشهير، وهو صدى مصغّر لآيا صوفيا، على الماء في طوب خانه، وبجانبه حمّامه.',
      tr: 'Sinan’ın ünlü Osmanlı amirali için yaptığı, Tophane’de su kenarında Ayasofya’nın küçük ölçekli bir yankısı; hamamı hemen yanında.',
    },
    tip: {
      en: 'Pair it with Nusretiye Mosque two minutes away, and Istanbul Modern on the shore.',
      ar: 'اجمعه مع جامع نصرتية على بعد دقيقتين، ومتحف إسطنبول للفن الحديث على الشاطئ.',
      tr: 'İki dakika uzaktaki Nusretiye Camii ve sahildeki İstanbul Modern ile birleştirin.',
    },
  },
  {
    id: 'ist-nusretiye', districtId: 'beyoglu', category: 'mosque', gem: true, paid: false,
    lat: 41.0268, lng: 28.9835, minutes: 15,
    name: { en: 'Nusretiye Mosque', ar: 'جامع نصرتية', tr: 'Nusretiye Camii' },
    description: {
      en: 'A slender, tall Ottoman Empire-style mosque of the 1820s with pencil-thin minarets and rich marble, built to celebrate the new army.',
      ar: 'جامع عثماني ممشوق من عشرينيات القرن التاسع عشر على طراز الإمبراطورية، بمآذن رفيعة كالأقلام ورخام فاخر، بُني احتفالًا بالجيش الجديد.',
      tr: '1820’lerden ampir üslubunda, kalem gibi ince minareli ve zengin mermerli, yeni orduyu kutlamak için yapılmış narin ve yüksek bir cami.',
    },
    tip: {
      en: 'Look up at the gilded inscriptions around the dome.',
      ar: 'ارفع نظرك إلى الكتابات المذهّبة حول القبة.',
      tr: 'Kubbenin etrafındaki yaldızlı yazılara bakın.',
    },
  },

  // ── Beşiktaş & the Bosphorus shore ──
  {
    id: 'ist-bebek', districtId: 'besiktas', category: 'neighborhood', paid: false,
    lat: 41.0770, lng: 29.0435, minutes: 60,
    name: { en: 'Bebek Bay', ar: 'خليج بيبك', tr: 'Bebek Koyu' },
    description: {
      en: 'The prettiest bay on the European Bosphorus: a small mosque on the water, a waterside park, boats bobbing and an elegant promenade.',
      ar: 'أجمل خليج على البوسفور الأوروبي: جامع صغير على الماء، وحديقة ساحلية، وقوارب تتمايل، وممشى أنيق.',
      tr: 'Avrupa yakası Boğaz’ın en güzel koyu: suyun kıyısında küçük bir cami, sahil parkı, sallanan tekneler ve şık bir yürüyüş yolu.',
    },
    tip: {
      en: 'Try the famous almond cookies from the old patisserie on the main road, and sit in Bebek Park facing the water.',
      ar: 'جرّب كعك اللوز الشهير من الحلواني القديم على الشارع الرئيسي، واجلس في حديقة بيبك مقابل الماء.',
      tr: 'Ana caddedeki eski pastanenin meşhur badem kurabiyesini deneyin ve suya bakan Bebek Parkı’nda oturun.',
    },
  },
  {
    id: 'ist-sakip-sabanci', districtId: 'besiktas', category: 'museum', paid: true,
    lat: 41.1063, lng: 29.0557, minutes: 90,
    name: { en: 'Sakıp Sabancı Museum', ar: 'متحف صاقب صابانجي', tr: 'Sakıp Sabancı Müzesi' },
    description: {
      en: 'A hilltop villa in Emirgan holding a superb collection of Ottoman calligraphy and Qur’an manuscripts, plus world-class temporary exhibitions.',
      ar: 'فيلا على تلّة في أميرغان تضم مجموعة رائعة من الخط العثماني ومخطوطات المصاحف، ومعارض مؤقتة عالمية المستوى.',
      tr: 'Emirgan’da tepedeki bir köşkte muhteşem bir Osmanlı hat ve Kur’an yazmaları koleksiyonu ile dünya çapında geçici sergiler.',
    },
    tip: {
      en: 'The garden terrace has one of the best Bosphorus views; combine with Emirgan Park.',
      ar: 'في شرفة الحديقة واحدة من أجمل إطلالات البوسفور؛ اجمعه مع حديقة أميرغان.',
      tr: 'Bahçe terası Boğaz’ın en güzel manzaralarından birine sahip; Emirgan Korusu ile birleştirin.',
    },
  },

  // ── Upper Bosphorus & the North ──
  {
    id: 'ist-hidiv', districtId: 'bosphorus', category: 'palace', gem: true, paid: false,
    lat: 41.1046, lng: 29.0812, minutes: 60,
    name: { en: 'Khedive’s Palace (Hıdiv Kasrı)', ar: 'قصر الخديوي (هيديف كصري)', tr: 'Hıdiv Kasrı' },
    description: {
      en: 'An Art Nouveau summer palace built by Abbas Hilmi, the last Khedive of Egypt, in a hillside forest on the Asian shore. Its rose garden blooms in spring.',
      ar: 'قصر صيفي على طراز الفن الحديث بناه عباس حلمي آخر خديوي لمصر، في غابة على سفح الساحل الآسيوي. حديقة الورد فيه تتفتّح في الربيع.',
      tr: 'Mısır’ın son hidivi Abbas Hilmi’nin Anadolu yakasında yamaçtaki bir korunun içinde yaptırdığı Art Nouveau yazlık köşk. Gül bahçesi baharda açar.',
    },
    tip: {
      en: 'Walk up from Kanlıca after the famous yoghurt.',
      ar: 'اصعد إليه سيرًا من كانليجا بعد الزبادي الشهير.',
      tr: 'Meşhur yoğurttan sonra Kanlıca’dan yürüyerek çıkın.',
    },
  },
  {
    id: 'ist-rumeli-kavagi', districtId: 'bosphorus', category: 'neighborhood', gem: true, paid: false,
    lat: 41.1806, lng: 29.0750, minutes: 60,
    name: { en: 'Rumeli Kavağı fishing village', ar: 'قرية الصيّادين رومللي كافاغي', tr: 'Rumeli Kavağı balıkçı köyü' },
    description: {
      en: 'The last stop of the Bosphorus ferry on the European side: a quiet village of fishing boats, a little mosque and seafood by the water, where the strait opens to the Black Sea.',
      ar: 'آخر محطة لعبّارة البوسفور على الجانب الأوروبي: قرية هادئة فيها قوارب صيد وجامع صغير ومأكولات بحرية على الماء، حيث ينفتح المضيق على البحر الأسود.',
      tr: 'Boğaz vapurunun Avrupa yakasındaki son durağı: balıkçı tekneleri, küçük bir cami ve su kenarında balıkla, Boğaz’ın Karadeniz’e açıldığı sakin bir köy.',
    },
    tip: {
      en: 'Try mussels stuffed with spiced rice (midye dolma) from a stall at the pier.',
      ar: 'جرّب بلح البحر المحشو بالأرز المتبّل (ميديه دولما) من كشك عند الرصيف.',
      tr: 'İskeledeki tezgâhlardan midye dolma deneyin.',
    },
  },

  // ── Üsküdar ──
  {
    id: 'ist-atik-valide', districtId: 'uskudar', category: 'mosque', gem: true, paid: false,
    lat: 41.0198, lng: 29.0247, minutes: 30,
    name: { en: 'Atik Valide Mosque', ar: 'جامع عتيق والدة', tr: 'Atik Valide Camii' },
    description: {
      en: 'One of Sinan’s last great complexes, on a hill above Üsküdar, with a vast, tree-shaded courtyard and İznik tiles around the mihrab.',
      ar: 'من آخر المجمّعات الكبرى للمعمار سنان، على تلّة فوق أسكدار، بفناء واسع تظلّله الأشجار وبلاط إزنيق حول المحراب.',
      tr: 'Sinan’ın son büyük külliyelerinden; Üsküdar’ın yukarısında bir tepede, ağaçlarla gölgelenen geniş bir avlu ve mihrap çevresinde İznik çinileri.',
    },
    tip: {
      en: 'Wander the old wooden houses of the surrounding neighbourhood on your way down.',
      ar: 'تجوّل بين البيوت الخشبية القديمة في الحي المحيط وأنت نازل.',
      tr: 'İnerken çevredeki mahallenin eski ahşap evleri arasında dolaşın.',
    },
  },
  {
    id: 'ist-validebag', districtId: 'uskudar', category: 'nature', gem: true, paid: false,
    lat: 41.0195, lng: 29.0440, minutes: 45,
    name: { en: 'Validebağ Grove', ar: 'غابة والدة باغ', tr: 'Validebağ Korusu' },
    description: {
      en: 'A protected woodland with a small Ottoman pavilion in the middle of the Asian side, where locals walk, jog and feed the resident cats.',
      ar: 'غابة محمية فيها قصر عثماني صغير وسط الجانب الآسيوي، يمشي فيها الأهالي ويركضون ويطعمون قططها.',
      tr: 'Anadolu yakasının ortasında, küçük bir Osmanlı kasrı olan koruma altındaki bir koru; yerliler burada yürür, koşar ve kedileri besler.',
    },
    tip: {
      en: 'Enter from the Acıbadem side, walk the shaded loop and leave via Altunizade.',
      ar: 'ادخل من جهة أجي بادم، وامشِ في الحلقة الظليلة، واخرج من ألتوني زاده.',
      tr: 'Acıbadem tarafından girin, gölgeli turu yürüyün ve Altunizade’den çıkın.',
    },
  },

  // ── Kadıköy & Moda ──
  {
    id: 'ist-fenerbahce-park', districtId: 'kadikoy', category: 'nature', gem: true, paid: false,
    lat: 40.9700, lng: 29.0360, minutes: 45,
    name: { en: 'Fenerbahçe Park & lighthouse', ar: 'حديقة فنربهتشه والمنارة', tr: 'Fenerbahçe Parkı ve feneri' },
    description: {
      en: 'A green point jutting into the Marmara with an old lighthouse, pine trees, tea gardens and sunsets over the Princes’ Islands.',
      ar: 'رأس أخضر يمتد في بحر مرمرة فيه منارة قديمة وأشجار صنوبر ومقاهي شاي وغروب فوق جزر الأميرات.',
      tr: 'Marmara’ya uzanan, eski bir feneri, çam ağaçları, çay bahçeleri ve Adalar üzerinde gün batımı olan yeşil bir burun.',
    },
    tip: {
      en: 'Bring a blanket for the lawn and simit for the sunset.',
      ar: 'أحضر بساطًا للعشب وسميتًا للغروب.',
      tr: 'Çimler için bir örtü, gün batımı için simit getirin.',
    },
  },
  {
    id: 'ist-bagdat', districtId: 'kadikoy', category: 'neighborhood', paid: false,
    lat: 40.9670, lng: 29.0650, minutes: 90,
    name: { en: 'Bağdat Avenue', ar: 'جادة بغداد', tr: 'Bağdat Caddesi' },
    description: {
      en: 'A 6 km tree-lined avenue of shops, patisseries and cafés on the Asian side. It’s where Istanbul families come for an evening stroll.',
      ar: 'جادة مشجّرة بطول 6 كم من المتاجر والحلويات والمقاهي في الجانب الآسيوي؛ إليها تأتي العائلات الإسطنبولية لنزهة المساء.',
      tr: 'Anadolu yakasında mağazalar, pastaneler ve kafelerle dolu 6 km’lik ağaçlı cadde; İstanbullu ailelerin akşam yürüyüşü adresi.',
    },
    tip: {
      en: 'Walk the Suadiye to Caddebostan stretch, then cut down to the seaside park.',
      ar: 'امشِ في الجزء الممتد من سوادية إلى جادة بوستان، ثم انزل إلى حديقة الساحل.',
      tr: 'Suadiye–Caddebostan arasını yürüyün, sonra sahil parkına inin.',
    },
  },

  // ── Princes' Islands ──
  {
    id: 'ist-kinaliada', districtId: 'islands', category: 'neighborhood', gem: true, paid: false,
    lat: 40.9100, lng: 29.0520, minutes: 90,
    name: { en: 'Kınalıada', ar: 'جزيرة كينالي أدا', tr: 'Kınalıada' },
    description: {
      en: 'The closest and least visited of the islands, named for its henna-red cliffs. A short hilltop walk gives you a view over all the others.',
      ar: 'أقرب الجزر وأقلّها زيارة، سُمّيت بلون منحدراتها الأحمر كالحنّاء. نزهة قصيرة إلى قمّتها تمنحك إطلالة على الجزر الأخرى كلها.',
      tr: 'Adaların en yakını ve en az ziyaret edileni; adını kına kırmızısı yamaçlarından alır. Tepeye kısa bir yürüyüş diğer tüm adaları gösterir.',
    },
    tip: {
      en: 'Make it your first stop on the island ferry, then continue to Burgazada.',
      ar: 'اجعلها محطتك الأولى في عبّارة الجزر، ثم أكمل إلى برغاز أدا.',
      tr: 'Ada vapurunda ilk durağınız yapın, sonra Burgazada’ya devam edin.',
    },
  },
];
