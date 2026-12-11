import type { Place } from '../../types';

/** The outer districts: the western shore, the far west and the far east (Asian side). */
export const outerPlaces: Place[] = [
  // ───────────────── Western shore: Zeytinburnu, Bakırköy, Yeşilköy, Florya ─────────────────
  {
    id: 'ist-panorama-1453', districtId: 'west', category: 'museum', paid: true,
    lat: 41.0175, lng: 28.9195, minutes: 60,
    name: { en: 'Panorama 1453 History Museum', ar: 'متحف بانوراما 1453', tr: 'Panorama 1453 Tarih Müzesi' },
    description: {
      en: 'Stand in the middle of the conquest of Constantinople: a 360° painted dome with cannons, Janissaries and the walls breached, right outside the real walls at Topkapı.',
      ar: 'قف في قلب فتح القسطنطينية: قبة مرسومة بزاوية 360 درجة فيها المدافع والإنكشارية والأسوار وهي تُخترق، خارج الأسوار الحقيقية عند طوب قابي مباشرة.',
      tr: 'İstanbul’un fethinin tam ortasında durun: toplar, yeniçeriler ve yarılan surlarla 360 derecelik boyalı bir kubbe; Topkapı’da gerçek surların hemen dışında.',
    },
    tip: {
      en: 'Great with children. Walk to the land walls afterwards to see where it really happened.',
      ar: 'رائع مع الأطفال. امشِ بعدها إلى الأسوار البرّية لترى أين حدث ذلك فعلًا.',
      tr: 'Çocuklarla harika. Sonra gerçekte nerede olduğunu görmek için kara surlarına yürüyün.',
    },
  },
  {
    id: 'ist-merkez-efendi', districtId: 'west', category: 'historic', gem: true, paid: false,
    lat: 41.0095, lng: 28.9150, minutes: 30,
    name: { en: 'Merkez Efendi complex', ar: 'مجمّع مركز أفندي', tr: 'Merkez Efendi Külliyesi' },
    description: {
      en: 'The mosque and tomb of Merkez Efendi, the 16th-century scholar and healer who created the famous spiced “mesir” paste. A deeply local, peaceful spot with an old healing well.',
      ar: 'جامع وضريح مركز أفندي، العالم والطبيب من القرن السادس عشر الذي ابتكر معجون “المسير” المتبّل الشهير. مكان هادئ ومحلي جدًا فيه بئر قديمة.',
      tr: 'Ünlü mesir macununu yapan 16. yüzyıl âlimi ve hekimi Merkez Efendi’nin camisi ve türbesi. Eski bir kuyusuyla çok yerel ve huzurlu bir yer.',
    },
    tip: {
      en: 'Combine with Panorama 1453 and Yedikule; all three are close to each other along the walls.',
      ar: 'اجمعه مع بانوراما 1453 ويدي كوله؛ الثلاثة قريبة من بعضها على امتداد الأسوار.',
      tr: 'Panorama 1453 ve Yedikule ile birleştirin; üçü de surlar boyunca birbirine yakın.',
    },
  },
  {
    id: 'ist-yesilkoy', districtId: 'west', category: 'neighborhood', gem: true, paid: false,
    lat: 40.9620, lng: 28.8230, minutes: 75,
    name: { en: 'Yeşilköy seaside village', ar: 'قرية يشيل كوي الساحلية', tr: 'Yeşilköy' },
    description: {
      en: 'A green old seaside quarter of wooden mansions, a striped lighthouse and quiet streets. The 1878 peace treaty with Russia was signed here, when it was called San Stefano.',
      ar: 'حيّ ساحلي قديم أخضر فيه قصور خشبية ومنارة مخطّطة وشوارع هادئة. هنا وُقّعت معاهدة الصلح مع روسيا عام 1878، حين كان اسمه سان ستيفانو.',
      tr: 'Ahşap köşkleri, çizgili feneri ve sakin sokaklarıyla yeşil, eski bir sahil semti. Rusya ile 1878 barış antlaşması, adı Ayastefanos iken burada imzalandı.',
    },
    tip: {
      en: 'Walk along the shore to the lighthouse at sunset, with planes gliding over the sea towards the old airport.',
      ar: 'امشِ على الشاطئ إلى المنارة عند الغروب، والطائرات تنساب فوق البحر.',
      tr: 'Gün batımında sahil boyunca fenere yürüyün; uçaklar denizin üzerinden süzülür.',
    },
  },
  {
    id: 'ist-florya-kosk', districtId: 'west', category: 'palace', gem: true,
    lat: 40.9710, lng: 28.7920, minutes: 45,
    name: { en: 'Florya Atatürk Marine Mansion', ar: 'قصر فلوريا البحري', tr: 'Florya Atatürk Deniz Köşkü' },
    description: {
      en: 'A 1930s summer house built on stilts out over the sea, reached by a wooden pier. Simple, elegant and surrounded by water on three sides.',
      ar: 'بيت صيفي من الثلاثينيات مبني على أعمدة فوق البحر، تصل إليه عبر رصيف خشبي؛ بسيط وأنيق ويحيط به الماء من ثلاث جهات.',
      tr: 'Denizin üzerine kazıklar üstünde kurulmuş, ahşap bir iskeleyle ulaşılan 1930’lardan bir yazlık. Sade, zarif ve üç yanı suyla çevrili.',
    },
    tip: {
      en: 'Istanbul Aquarium is a few minutes away: make it a half day in Florya.',
      ar: 'أكواريوم إسطنبول على بعد دقائق: اجعلها نصف يوم في فلوريا.',
      tr: 'İstanbul Akvaryum birkaç dakika uzakta: Florya’da yarım gün geçirin.',
    },
  },

  // ───────────────── Far west: Büyükçekmece, Silivri, Çatalca & the western Black Sea ─────────────────
  {
    id: 'ist-sinan-bridge', districtId: 'farwest', category: 'historic', gem: true, must: true, paid: false,
    lat: 41.0225, lng: 28.5840, minutes: 45,
    name: { en: 'Mimar Sinan Bridge, Büyükçekmece', ar: 'جسر المعمار سنان في بويوك تشكمجة', tr: 'Büyükçekmece Mimar Sinan Köprüsü' },
    description: {
      en: 'A 636-metre stone bridge of four linked spans across the lagoon, built in 1567 for Suleiman the Magnificent. Sinan is said to have counted it among his favourite works.',
      ar: 'جسر حجري بطول 636 مترًا من أربعة أقسام متصلة فوق البحيرة، بُني عام 1567 للسلطان سليمان القانوني. يُقال إن سنان عدّه من أحبّ أعماله إليه.',
      tr: 'Kanuni Sultan Süleyman için 1567’de yapılmış, gölün üzerinden dört bölümle geçen 636 metrelik taş köprü. Sinan’ın en sevdiği eserlerden saydığı söylenir.',
    },
    tip: {
      en: 'Walk across at sunset and look for the inscriptions. The lakeside cultural park next to it is good for a picnic.',
      ar: 'اعبره مشيًا عند الغروب وابحث عن النقوش. حديقة الثقافة على البحيرة بجانبه مناسبة للنزهة.',
      tr: 'Gün batımında üzerinden yürüyün ve kitabelere bakın. Yanındaki göl kenarı kültür parkı piknik için güzel.',
    },
  },
  {
    id: 'ist-silivri', districtId: 'farwest', category: 'neighborhood', gem: true, paid: false,
    lat: 41.0735, lng: 28.2465, minutes: 120,
    name: { en: 'Silivri old town & seafront', ar: 'بلدة سيليفري القديمة وساحلها', tr: 'Silivri eski çarşı ve sahil' },
    description: {
      en: 'Istanbul’s far-western seaside town, with the 16th-century Piri Mehmed Pasha Mosque, an old hilltop quarter and a long promenade. Famous across Turkey for its yoghurt.',
      ar: 'بلدة إسطنبول الساحلية في أقصى الغرب، فيها جامع بيري محمد باشا من القرن السادس عشر وحيّ قديم على تلّة وممشى طويل. مشهورة في تركيا كلها بزبادييها.',
      tr: 'İstanbul’un en batıdaki sahil kasabası: 16. yüzyıldan Piri Mehmed Paşa Camii, tepede eski bir mahalle ve uzun bir sahil yolu. Yoğurduyla bütün Türkiye’de meşhur.',
    },
    tip: {
      en: 'Have Silivri yoghurt and a plate of köfte by the sea before you head back.',
      ar: 'تناول زبادي سيليفري وطبق كفتة على البحر قبل العودة.',
      tr: 'Dönmeden önce deniz kenarında Silivri yoğurdu ve bir porsiyon köfte yiyin.',
    },
  },
  {
    id: 'ist-incegiz', districtId: 'farwest', category: 'historic', gem: true, paid: false,
    lat: 41.1290, lng: 28.3730, minutes: 60,
    name: { en: 'İnceğiz rock-cut caves', ar: 'كهوف إنجه غيز المنحوتة', tr: 'İnceğiz Mağaraları' },
    description: {
      en: 'Cappadocia in Istanbul: a valley of caves carved into the rock near Çatalca, used as shelters and chapels since ancient times. Almost nobody from the city has heard of them.',
      ar: 'كابادوكيا في إسطنبول: وادٍ من الكهوف المنحوتة في الصخر قرب تشاتالجا، استُخدمت ملاجئ ومعابد منذ العصور القديمة. لم يسمع بها تقريبًا أحد من أهل المدينة.',
      tr: 'İstanbul’daki Kapadokya: Çatalca yakınında kayalara oyulmuş, antik çağlardan beri sığınak ve şapel olarak kullanılmış bir mağaralar vadisi. Şehirde neredeyse kimse duymamıştır.',
    },
    tip: {
      en: 'Wear good shoes and bring a torch. Go with someone, as the site is unstaffed.',
      ar: 'البس حذاءً جيدًا وأحضر مصباحًا. اذهب برفقة أحد، فالموقع بلا حرّاس.',
      tr: 'İyi ayakkabı giyin ve fener getirin. Alan görevlisiz olduğu için yalnız gitmeyin.',
    },
  },
  {
    id: 'ist-terkos', districtId: 'farwest', category: 'nature', gem: true, paid: false,
    lat: 41.3260, lng: 28.5920, minutes: 120,
    name: { en: 'Lake Terkos & the Durusu dunes', ar: 'بحيرة تيركوس وكثبان دوروسو', tr: 'Terkos Gölü ve Durusu kumulları' },
    description: {
      en: 'Istanbul’s largest lake, separated from the Black Sea by a strip of sand dunes and reeds. Wild, empty and full of birds, it’s a world away from the city.',
      ar: 'أكبر بحيرة في إسطنبول، يفصلها عن البحر الأسود شريط من الكثبان الرملية والقصب. برّية وخالية ومليئة بالطيور، وكأنها عالم آخر بعيد عن المدينة.',
      tr: 'İstanbul’un en büyük gölü; Karadeniz’den kum tepeleri ve sazlıklarla ayrılır. Vahşi, ıssız ve kuşlarla dolu; şehirden bambaşka bir dünya.',
    },
    tip: {
      en: 'Swimming in the lake is forbidden (it’s drinking water). Come for a walk and a picnic, and combine with Karaburun.',
      ar: 'السباحة في البحيرة ممنوعة (فهي مياه شرب). تعال للمشي والنزهة، واجمعها مع كارابورون.',
      tr: 'Gölde yüzmek yasak (içme suyu). Yürüyüş ve piknik için gelin, Karaburun ile birleştirin.',
    },
  },
  {
    id: 'ist-karaburun', districtId: 'farwest', category: 'neighborhood', gem: true, paid: false,
    lat: 41.3500, lng: 28.6880, minutes: 90,
    name: { en: 'Karaburun Black Sea village', ar: 'قرية كارابورون على البحر الأسود', tr: 'Karaburun' },
    description: {
      en: 'A fishing village on a headland where Istanbul meets the open Black Sea: colourful boats, a small harbour and fish restaurants on the cliffs.',
      ar: 'قرية صيّادين على رأس حيث تلتقي إسطنبول بالبحر الأسود المفتوح: قوارب ملوّنة ومرفأ صغير ومطاعم سمك على المنحدرات.',
      tr: 'İstanbul’un açık Karadeniz’le buluştuğu bir burunda balıkçı köyü: renkli tekneler, küçük bir liman ve yamaçlarda balık lokantaları.',
    },
    tip: {
      en: 'The Black Sea gets rough: enjoy it from the cliffs and don’t swim when the red flag is up.',
      ar: 'البحر الأسود يهيج: استمتع به من المنحدرات، ولا تسبح حين ترتفع الراية الحمراء.',
      tr: 'Karadeniz hırçınlaşır: yamaçlardan keyfini çıkarın, kırmızı bayrak varken yüzmeyin.',
    },
  },

  // ───────────────── Far east: Beykoz, Polonezköy, Şile, Ağva & the eastern shore ─────────────────
  {
    id: 'ist-anadolu-hisari', districtId: 'east', category: 'historic', gem: true, paid: false,
    lat: 41.0823, lng: 29.0665, minutes: 30,
    name: { en: 'Anadolu Hisarı (Anatolian Fortress)', ar: 'قلعة الأناضول (أناضولو حصاري)', tr: 'Anadolu Hisarı' },
    description: {
      en: 'Rumeli Hisarı’s older sister, built in the 1390s at the narrowest point of the Bosphorus. A tiny village of wooden houses lies around it, where the Göksu stream meets the sea.',
      ar: 'الأخت الأقدم لقلعة روملي، بُنيت في تسعينيات القرن الرابع عشر عند أضيق نقطة في البوسفور، وحولها قرية صغيرة من البيوت الخشبية حيث يصبّ جدول غوكسو في البحر.',
      tr: 'Rumeli Hisarı’nın ablası; 1390’larda Boğaz’ın en dar yerinde yapıldı. Çevresinde Göksu deresinin denize kavuştuğu yerde ahşap evlerden küçük bir köy var.',
    },
    tip: {
      en: 'Look across the water at Rumeli Hisarı: together they closed the Bosphorus in 1452. Küçüksu Pavilion is a short walk south.',
      ar: 'انظر عبر الماء إلى قلعة روملي: معًا أغلقتا البوسفور عام 1452. قصر كوتشوك صو على بعد خطوات جنوبًا.',
      tr: 'Karşıdaki Rumeli Hisarı’na bakın: 1452’de ikisi birlikte Boğaz’ı kapattı. Küçüksu Kasrı birkaç dakika güneyde.',
    },
  },
  {
    id: 'ist-beykoz-kasri', districtId: 'east', category: 'palace', gem: true, paid: true,
    lat: 41.1320, lng: 29.0960, minutes: 45,
    name: { en: 'Beykoz Pavilion (Mecidiye Kasrı)', ar: 'قصر بيكوز (مجيدية)', tr: 'Beykoz Mecidiye Kasrı' },
    description: {
      en: 'An 1850s waterside pavilion built by the family of Muhammad Ali Pasha of Egypt and presented to Sultan Abdülmecid, with fine ceilings and a garden by the Bosphorus.',
      ar: 'قصر على الماء من خمسينيات القرن التاسع عشر بنته أسرة محمد علي باشا والي مصر وأهدته للسلطان عبد المجيد، بأسقف بديعة وحديقة على البوسفور.',
      tr: 'Mısır valisi Kavalalı Mehmed Ali Paşa ailesinin yaptırıp Sultan Abdülmecid’e hediye ettiği, zarif tavanları ve Boğaz kıyısında bahçesi olan 1850’lerden bir yalı köşk.',
    },
    tip: {
      en: 'Check opening days before you go. Beykoz’s seafront is known for its fish and its stuffed mussels.',
      ar: 'تحقّق من أيام الفتح قبل الذهاب. ساحل بيكوز مشهور بالسمك وبلح البحر المحشو.',
      tr: 'Gitmeden açık günlerine bakın. Beykoz sahili balığı ve midye dolmasıyla bilinir.',
    },
  },
  {
    id: 'ist-polonezkoy', districtId: 'east', category: 'neighborhood', gem: true, paid: false,
    lat: 41.1140, lng: 29.2170, minutes: 120,
    name: { en: 'Polonezköy (the Polish village)', ar: 'بولونيزكوي (القرية البولندية)', tr: 'Polonezköy' },
    description: {
      en: 'A village in the forest founded in 1842 by Polish exiles welcomed by the Ottomans. Old wooden houses, a nature park and fresh country breakfasts.',
      ar: 'قرية في الغابة أسّسها عام 1842 منفيّون بولنديون استقبلهم العثمانيون. بيوت خشبية قديمة وحديقة طبيعية وفطور ريفي طازج.',
      tr: '1842’de Osmanlı’nın kabul ettiği Polonyalı sürgünlerin ormanda kurduğu köy. Eski ahşap evler, bir tabiat parkı ve taze köy kahvaltıları.',
    },
    tip: {
      en: 'Make a day of it with the zip lines and horse riding nearby. For breakfast, ask for a halal menu or stick to eggs, cheese and honey.',
      ar: 'اجعله يومًا كاملًا مع الزيب لاين وركوب الخيل القريبين. في الفطور اطلب قائمة حلال أو اكتفِ بالبيض والجبن والعسل.',
      tr: 'Yakındaki zipline ve binicilikle tam güne çevirin. Kahvaltıda helal menü isteyin ya da yumurta, peynir ve balla yetinin.',
    },
  },
  {
    id: 'ist-riva', districtId: 'east', category: 'nature', gem: true, paid: false,
    lat: 41.2200, lng: 29.2250, minutes: 120,
    name: { en: 'Riva river mouth & beach', ar: 'مصبّ نهر ريفا وشاطئه', tr: 'Riva Deresi ağzı ve plajı' },
    description: {
      en: 'A slow river winds through the forest to a wide, wild Black Sea beach watched over by the ruins of a Genoese castle on the hill.',
      ar: 'نهر هادئ يتعرّج عبر الغابة إلى شاطئ واسع برّي على البحر الأسود، تحرسه أطلال قلعة جنوية على التلّة.',
      tr: 'Yavaş akan bir dere ormanın içinden geniş, vahşi bir Karadeniz plajına kıvrılır; tepeden bir Ceneviz kalesinin kalıntıları bakar.',
    },
    tip: {
      en: 'The sea here has dangerous currents: paddle on the river, not in the waves.',
      ar: 'في البحر هنا تيارات خطيرة: جدّف في النهر لا بين الأمواج.',
      tr: 'Buradaki denizde tehlikeli akıntılar var: dalgalarda değil derede kürek çekin.',
    },
  },
  {
    id: 'ist-sile-town', districtId: 'east', category: 'neighborhood', paid: false,
    lat: 41.1760, lng: 29.6110, minutes: 120,
    name: { en: 'Şile town, castle & lighthouse', ar: 'بلدة شيلة وقلعتها ومنارتها', tr: 'Şile, kalesi ve feneri' },
    description: {
      en: 'Istanbul’s north-eastern seaside town: a castle on a rocky islet, Turkey’s largest historic lighthouse, and whitewashed lanes famous for hand-woven Şile cloth.',
      ar: 'بلدة إسطنبول الساحلية في الشمال الشرقي: قلعة على جزيرة صخرية وأكبر منارة تاريخية في تركيا، وأزقّة بيضاء مشهورة بقماش شيلة المنسوج يدويًا.',
      tr: 'İstanbul’un kuzeydoğudaki sahil kasabası: kayalık bir adacıkta kale, Türkiye’nin en büyük tarihi feneri ve el dokuması Şile beziyle ünlü beyaz sokaklar.',
    },
    tip: {
      en: 'Have breakfast in Şile, then drive 30 minutes on to Ağva for the afternoon.',
      ar: 'افطر في شيلة ثم تابع 30 دقيقة بالسيارة إلى آغفا لبقية اليوم.',
      tr: 'Şile’de kahvaltı yapın, öğleden sonra için 30 dakika sürerek Ağva’ya geçin.',
    },
  },
  {
    id: 'ist-agva', districtId: 'east', category: 'nature', gem: true, paid: false,
    lat: 41.1350, lng: 29.8520, minutes: 180,
    name: { en: 'Ağva, the village of two rivers', ar: 'آغفا، قرية النهرين', tr: 'Ağva, iki dere arasındaki köy' },
    description: {
      en: 'The far eastern edge of Istanbul: two green rivers flow into the Black Sea, with riverside cabins, forest walks and Kilimli Bay over the hill.',
      ar: 'أقصى الطرف الشرقي لإسطنبول: نهران أخضران يصبّان في البحر الأسود، مع أكواخ على الضفة ونزهات في الغابة وخليج كيليملي خلف التلّة.',
      tr: 'İstanbul’un en doğu ucu: iki yeşil dere Karadeniz’e dökülür; dere kenarı bungalovlar, orman yürüyüşleri ve tepenin ardında Kilimli Koyu.',
    },
    tip: {
      en: 'Stay overnight in a river bungalow: the morning mist over the water is magical.',
      ar: 'بِت ليلة في كوخ على النهر: ضباب الصباح فوق الماء ساحر.',
      tr: 'Bir gece dere kenarı bungalovda kalın: sabah suyun üstündeki sis büyüleyicidir.',
    },
  },
  {
    id: 'ist-maltepe-park', districtId: 'east', category: 'nature', family: true, paid: false,
    lat: 40.9230, lng: 29.1310, minutes: 60,
    name: { en: 'Maltepe seaside park', ar: 'حديقة مالتبه الساحلية', tr: 'Maltepe Sahil Parkı' },
    description: {
      en: 'Kilometres of lawns, playgrounds and cycle paths along the Marmara with the Princes’ Islands just offshore. It’s where the eastern districts come to breathe.',
      ar: 'كيلومترات من المروج وملاعب الأطفال ومسارات الدراجات على بحر مرمرة وجزر الأميرات أمامها مباشرة؛ هنا تتنفّس الأحياء الشرقية.',
      tr: 'Marmara boyunca kilometrelerce çimen, oyun alanı ve bisiklet yolu; Adalar hemen karşıda. Doğu ilçelerinin nefes aldığı yer.',
    },
    tip: {
      en: 'Come for a sunset picnic. The bike path continues all the way west to Kadıköy.',
      ar: 'تعال لنزهة الغروب. مسار الدراجات يمتد غربًا حتى قاضي كوي.',
      tr: 'Gün batımı pikniği için gelin. Bisiklet yolu batıda Kadıköy’e kadar devam eder.',
    },
  },
  {
    id: 'ist-tuzla', districtId: 'east', category: 'neighborhood', gem: true, paid: false,
    lat: 40.8160, lng: 29.2990, minutes: 90,
    name: { en: 'Tuzla fishing harbour', ar: 'مرفأ الصيد في توزلا', tr: 'Tuzla balıkçı barınağı' },
    description: {
      en: 'The south-eastern tip of Istanbul: a working fishing harbour with seafood restaurants on the water, a long promenade, and wetlands nearby where flamingos sometimes stop.',
      ar: 'الطرف الجنوبي الشرقي لإسطنبول: مرفأ صيد عامل ومطاعم سمك على الماء وممشى طويل، وأراضٍ رطبة قريبة تتوقف فيها طيور الفلامنغو أحيانًا.',
      tr: 'İstanbul’un güneydoğu ucu: suyun üstünde balık lokantalarıyla çalışan bir balıkçı barınağı, uzun bir sahil yolu ve yakında bazen flamingoların konakladığı sulak alanlar.',
    },
    tip: {
      en: 'Ask for the catch of the day and eat by the boats. Karting at Istanbul Park is 15 minutes away.',
      ar: 'اطلب صيد اليوم وكُل بجانب القوارب. الكارتينغ في إسطنبول بارك على بعد 15 دقيقة.',
      tr: 'Günün balığını isteyin ve teknelerin yanında yiyin. İstanbul Park’taki karting 15 dakika uzakta.',
    },
  },
];
