import type { SiteContent } from './types.ts';

export const HERO_IMAGE_PATH = '/src/assets/images/hero_issykkul_panorama_1796352406283.jpg';
export const KARAKOL_IMAGE_PATH = '/src/assets/images/karakol_ski_base_1796352406773.jpg';
export const ALA_TOO_IMAGE_PATH = '/src/assets/images/ala_too_resort_1796352408622.jpg';
export const JETI_OGUZ_IMAGE_PATH = '/src/assets/images/jeti_oguz_valley_1796352408342.jpg';
export const CULTURE_IMAGE_PATH = '/src/assets/images/kyrgyz_culture_hospitality_1796352408287.jpg';
export const GUIDE_IMAGE_PATH = '/src/assets/images/guide_portrait_1796352408513.jpg';

export const DEFAULT_SITE_CONTENT: SiteContent = {
  guide: {
    fullName: 'Local Guide — Discover Issyk-Kul',
    photoUrl: GUIDE_IMAGE_PATH,
    headline: {
      en: 'Your Local Guide to the Beauty of Kyrgyzstan.',
      ru: 'Ваш местный гид по красотам Кыргызстана.',
      kg: 'Кыргызстандын кооздугун көрсөтүүчү жергиликтүү гидиңиз.',
    },
    bio: {
      en: 'Welcome to Discover Issyk-Kul!\n\nI help visitors discover the beautiful landscapes, culture and hospitality of Kyrgyzstan.\n\nI welcome guests in Bishkek and the Issyk-Kul region, help organize transportation and accommodation, and create memorable travel experiences.\n\nMy goal is to make your journey comfortable, enjoyable and unforgettable.',
      ru: 'Добро пожаловать в Discover Issyk-Kul!\n\nЯ помогаю гостям открыть удивительную природу, культуру и гостеприимство Кыргызстана.\n\nЯ встречаю путешественников в Бишкеке и на Иссык-Куле, помогаю организовать транспорт и размещение, а также создаю запоминающиеся маршруты.\n\nМоя цель — сделать ваше путешествие комфортным, душевным и незабываемым.',
      kg: 'Discover Issyk-Kul сайтына кош келиңиз!\n\nМен конокторго Кыргызстандын кооз жаратылышын, маданиятын жана меймандостугун таанытууга жардам берем.\n\nБишкекте жана Ысык-Көл аймагында конокторду тосуп алып, транспорт менен жатакана уюштурууга көмөктөшөм жана эсте каларлык саякаттарды түзөм.\n\nМенин максатым — саякатыңызды ыңгайлуу, жагымдуу жана унутулгус кылуу.',
    },
    experience: {
      en: 'Local hospitality, personalized trip coordination, and regional guidance across Bishkek and the Issyk-Kul basin.',
      ru: 'Местное гостеприимство, индивидуальная координация поездок и сопровождение по Бишкеку и Иссык-Кульской области.',
      kg: 'Бишкек жана Ысык-Көл аймагы боюнча жергиликтүү меймандостук, жеке саякат уюштуруу жана коштоп жүрүү.',
    },
    spokenLanguages: {
      en: ['Kyrgyz (Native)', 'Russian (Fluent)'],
      ru: ['Кыргызский (родной)', 'Русский (свободно)'],
      kg: ['Кыргыз тили (эне тили)', 'Орус тили (эркин)'],
    },
    expertise: {
      en: [
        'Personal guest pickup in Bishkek & Issyk-Kul',
        'Third-party transport & airport transfer coordination',
        'Hotel & guesthouse selection and check-in assistance',
        'Winter & summer mountain resort trips (Karakol & Ala-Too)',
        'Cultural immersion & Issyk-Kul lake nature routes',
      ],
      ru: [
        'Встреча гостей в Бишкеке и на Иссык-Куле',
        'Координация трансфера и транспорта через проверенных партнёров',
        'Помощь в выборе отелей, гостевых домов и при заселении',
        'Зимние и летние поездки на курорты Каракол и Ала-Тоо',
        'Природные маршруты вокруг Иссык-Куля и местная культура',
      ],
      kg: [
        'Бишкекте жана Ысык-Көлдө конокторду тосуп алуу',
        'Өнөктөш айдоочулар аркылуу аэропорттон тосуу жана транспорт уюштуруу',
        'Мейманкана жана конок үйлөрүн тандоого, жайгашууга жардам',
        'Каракол жана Ала-Тоо тоо курортторуна кышкы жана жайкы сапарлар',
        'Ысык-Көл жээгиндеги жаратылыш жана маданий маршруттар',
      ],
    },
  },
  contact: {
    brandName: 'DISCOVER ISSYK-KUL',
    whatsappNumber: '+996702155157',
    whatsappLink: 'https://wa.me/996702155157',
    serviceArea: {
      en: 'Bishkek and Issyk-Kul, Kyrgyzstan',
      ru: 'Бишкек и Иссык-Куль, Кыргызстан',
      kg: 'Бишкек жана Ысык-Көл, Кыргызстан',
    },
    email: '',
    instagramHandle: '',
    instagramUrl: '',
  },
  destinations: [
    {
      id: 'dest-karakol',
      slug: 'karakol-ski-base',
      title: {
        en: 'Karakol Ski Base',
        ru: 'Горнолыжная база Каракол',
        kg: 'Каракол лыжа базасы',
      },
      subtitle: {
        en: 'Alpine Winter Escape in the Tian Shan Pine Forests',
        ru: 'Зимний горнолыжный отдых среди елей Тянь-Шаня',
        kg: 'Тянь-Шань карагай токоюндагы кышкы тоо эс алуусу',
      },
      heroImage: KARAKOL_IMAGE_PATH,
      seasonTag: {
        en: 'Winter Tourism · Mountain Scenery',
        ru: 'Зимний туризм · Горные пейзажи',
        kg: 'Кышкы туризм · Тоо көрүнүштөрү',
      },
      description: {
        en: 'Located above the city of Karakol on the eastern side of Lake Issyk-Kul, Karakol Ski Base is renowned for its sweeping mountain panoramas, evergreens, and crisp alpine air. Your local guide helps organize your entire journey from Bishkek or Issyk-Kul, coordinates suitable mountain transport through partner drivers, and assists with nearby hotel or chalet check-in.',
        ru: 'Расположенная выше города Каракол на восточном берегу Иссык-Куля, горнолыжная база «Каракол» славится величественными панорамами Тянь-Шаня, хвойными склонами и чистым горным воздухом. Ваш местный гид поможет организовать поездку из Бишкека или с побережья Иссык-Куля, подберёт горный транспорт через надёжных водителей-партнёров и поможет с размещением.',
        kg: 'Ысык-Көлдүн чыгыш тарабында, Каракол шаарынан жогору жайгашкан Каракол лыжа базасы бийик Тянь-Шань чокулары, карагайлуу токойлору жана таза тоо абасы менен белгилүү. Жергиликтүү гид Бишкектен же Ысык-Көлдөн баруучу сапарыңызды пландап, өнөктөш айдоочулар аркылуу ылайыктуу транспорт таап, жатаканага жайгашууга жардам берет.',
      },
      resortOrRegionInfo: {
        en: 'Seasonal resort schedules, lift pass rates, and equipment rental availability vary by weather and winter season. Before confirming your trip, the guide checks current on-the-ground conditions directly with local contacts in Karakol so you receive accurate, up-to-date details.',
        ru: 'Сезонное расписание работы базы, тарифы на подъёмники и прокат снаряжения зависят от погоды и периода зимы. Перед подтверждением поездки гид уточняет актуальную информацию на месте в Караколе.',
        kg: 'Базанын иштөө тартиби, аркан жол баалары жана жабдууларды ижарага алуу мезгилге жана аба ырайына жараша өзгөрөт. Сапарды тастыктоодон мурун гид Караколдогу учурдагы маалыматты тактап берет.',
      },
      excursions: {
        en: [
          'Guided scenic day trips to Karakol Ski Base viewpoints',
          'Combination winter itinerary with Karakol town & local cuisine',
          'Optional Jeti-Oguz winter canyon photo stop',
          'Assistance coordinating ski gear rental & mountain stay',
        ],
        ru: [
          'Экскурсионные поездки к живописным панорамам горнолыжной базы Каракол',
          'Комбинированный зимний маршрут по городу Каракол и местной кухне',
          'Возможный заезд в зимнее ущелье Джеты-Огуз',
          'Помощь с координацией проката снаряжения и подбором жилья в Караколе',
        ],
        kg: [
          'Каракол лыжа базасынын кооз көрүнүштөрүнө экскурсиялык сапарлар',
          'Каракол шаары жана улуттук тамак-аш менен айкалышкан кышкы маршрут',
          'Жети-Өгүз капчыгайына кышкы кошумча сапар',
          'Лыжа жабдууларын ижарага алууга жана конок үйүн тандоого жардам',
        ],
      },
      transportArrangement: {
        en: 'The guide does not own a private vehicle. Winter-equipped 4WD cars or minivans are arranged through trusted third-party drivers from Bishkek, Balykchy, Cholpon-Ata, or Karakol.',
        ru: 'Гид не владеет личным автомобилем. Зимний полноприводный транспорт или минивэн организуется через проверенных водителей-партнёров из Бишкека, Балыкчы, Чолпон-Аты или Каракола.',
        kg: 'Гиддин жеке унаасы жок. Кышкы шартка даярдалган 4WD унаалар же минивэндер Бишкектен, Балыкчыдан, Чолпон-Атадан же Караколдон өнөктөш айдоочулар аркылуу уюштурулат.',
      },
      accommodationNote: {
        en: 'Assistance selecting and coordinating arrival at mountain chalets, Karakol town hotels, or family guesthouses.',
        ru: 'Помощь в подборе горных шале, отелей в Караколе или уютных гостевых домов и координация заселения.',
        kg: 'Тоодогу шалелерди, Караколдогу мейманканаларды же конок үйлөрүн тандоого жана жайгашууга жардам.',
      },
      duration: {
        en: '1 to 4 days (customizable)',
        ru: 'От 1 до 4 дней (индивидуально)',
        kg: '1 күндөн 4 күнгө чейин (жеке график)',
      },
      price: {
        en: 'Price upon request',
        ru: 'Цена по запросу',
        kg: 'Баасы суроо-талап боюнча',
      },
      highlights: [
        {
          id: 'k-1',
          name: {
            en: 'Tian Shan Alpine Views',
            ru: 'Панорамы Тянь-Шаня',
            kg: 'Тянь-Шань чокулары',
          },
          summary: {
            en: 'Forest trails and panoramic snow ridges above Karakol.',
            ru: 'Хвойные склоны и заснеженные хребты над Караколом.',
            kg: 'Каракол үстүндөгү карагайлуу токойлор жана кардуу тоо кыркалары.',
          },
        },
        {
          id: 'k-2',
          name: {
            en: 'Partner Mountain Transport',
            ru: 'Горный трансфер от партнёров',
            kg: 'Өнөктөш тоо транспорту',
          },
          summary: {
            en: 'Coordinated pickup and winter-ready vehicles arranged to match your group size.',
            ru: 'Координация встречи и подбор зимнего транспорта под размер вашей группы.',
            kg: 'Тобуңуздун санына жараша кышкы унааны өнөктөштөр аркылуу уюштуруу.',
          },
        },
      ],
    },
    {
      id: 'dest-alatoo',
      slug: 'ala-too-resort',
      title: {
        en: 'Ala-Too Resort',
        ru: 'Ала-Тоо Резорт',
        kg: 'Ала-Тоо Резорт',
      },
      subtitle: {
        en: 'Scenic Mountain Landscapes & Restful Resort Coordination',
        ru: 'Живописные горные ландшафты и комфортный отдых',
        kg: 'Кооз тоо жаратылышы жана жайлуу курорттук эс алуу',
      },
      heroImage: ALA_TOO_IMAGE_PATH,
      seasonTag: {
        en: 'Mountain Landscapes · Resort Retreats',
        ru: 'Горные пейзажи · Курортный отдых',
        kg: 'Тоо пейзаждары · Курорттук эс алуу',
      },
      description: {
        en: 'Set amidst Kyrgyzstan’s dramatic mountain valleys, Ala-Too Resort offers peaceful alpine scenery for families, couples, and mountain travelers. Your guide assists with planning your visit, coordinating accommodation check-in, arranging reliable third-party transport, and pairing your stay with local excursions.',
        ru: 'Ала-Тоо Резорт окружён живописными горными долинами и предлагает спокойный отдых для семей, пар и ценителей природы Кыргызстана. Гид поможет спланировать поездку, скоординировать размещение, организовать транспорт через партнёров и дополнить отдых экскурсиями.',
        kg: 'Ала-Тоо Резорт Кыргызстандын кооз тоо өрөөндөрүндө жайгашып, үй-бүлөлөр, жубайлар жана жаратылышты сүйүүчүлөр үчүн тынч эс алуу сунуштайт. Гид сапарыңызды пландап, жатаканага жайгашууга, өнөктөш унаа табууга жана тегеректеги экскурсияларды уюштурууга жардам берет.',
      },
      resortOrRegionInfo: {
        en: 'Resort facilities, seasonal openings, and room availability depend on the season and property schedule. The guide verifies current availability directly during trip planning.',
        ru: 'Наличие номеров, сезонный режим работы и услуги курорта зависят от сезона. Гид уточняет актуальные условия напрямую при планировании вашей поездки.',
        kg: 'Курорттун мүмкүнчүлүктөрү жана бөлмөлөрдүн боштугу мезгилге жараша болот. Гид сапарды пландаштыруу учурунда так маалыматты текшерип берет.',
      },
      excursions: {
        en: [
          'Mountain valley walks and panoramic photography stops',
          'Custom multi-day stays combined with Issyk-Kul shore visits',
          'Cultural dining and local hospitality introductions',
          'Flexible itinerary adjustments for families and small groups',
        ],
        ru: [
          'Прогулки по горным долинам и остановки на видовых площадках',
          'Многодневные маршруты в сочетании с побережьем Иссык-Куля',
          'Знакомство с местной кухней и кыргызским гостеприимством',
          'Гибкая программа для семей и небольших компаний',
        ],
        kg: [
          'Тоо өрөөндөрүндө сейилдөө жана кооз көрүнүш аянтчаларына баруу',
          'Ысык-Көл жээги менен айкалышкан көп күндүк сапарлар',
          'Улуттук тамак-аш жана кыргыз меймандостугу менен таанышуу',
          'Үй-бүлөлөр жана чакан топтор үчүн ийкемдүү маршрут',
        ],
      },
      transportArrangement: {
        en: 'Transportation is organized via third-party drivers and partner transport providers from Bishkek or Issyk-Kul, tailored to your arrival schedule.',
        ru: 'Трансфер из Бишкека или Иссык-Куля организуется через сторонних водителей и транспортных партнёров с учётом вашего расписания.',
        kg: 'Бишкектен же Ысык-Көлдөн транспорт сиздин убактыңызга ылайык өнөктөш айдоочулар аркылуу уюштурулат.',
      },
      accommodationNote: {
        en: 'Direct coordination for guest arrival, check-in communication in Kyrgyz or Russian, and nearby lodging options if dates are full.',
        ru: 'Помощь при заезде, общение с администрацией на русском или кыргызском языках и подбор альтернативных вариантов при необходимости.',
        kg: 'Келгенде тосуп алуу, кыргыз жана орус тилдеринде жайгашууга көмөктөшүү жана кошумча жатакана сунуштоо.',
      },
      duration: {
        en: '1 to 3 days (customizable)',
        ru: 'От 1 до 3 дней (индивидуально)',
        kg: '1 күндөн 3 күнгө чейин (жеке график)',
      },
      price: {
        en: 'Price upon request',
        ru: 'Цена по запросу',
        kg: 'Баасы суроо-талап боюнча',
      },
      highlights: [
        {
          id: 'a-1',
          name: {
            en: 'Accommodation Coordination',
            ru: 'Помощь с размещением',
            kg: 'Жайгашууга жардам',
          },
          summary: {
            en: 'Smooth communication with local hosts and check-in support.',
            ru: 'Удобная координация заезда и общение с принимающей стороной.',
            kg: 'Кабыл алуучу тарап менен сүйлөшүү жана жайгашууну координациялоо.',
          },
        },
        {
          id: 'a-2',
          name: {
            en: 'Private Itinerary Pace',
            ru: 'Индивидуальный темп',
            kg: 'Жеке саякат ыргагы',
          },
          summary: {
            en: 'Designed around couples, families, or small groups.',
            ru: 'Маршрут подстраивается под пары, семьи или небольшие группы.',
            kg: 'Жубайлар, үй-бүлөлөр же чакан топтор үчүн ылайыкташтырылат.',
          },
        },
      ],
    },
    {
      id: 'dest-issykkul',
      slug: 'issyk-kul-nature-tours',
      title: {
        en: 'Issyk-Kul Nature Tours',
        ru: 'Природные туры по Иссык-Кулю',
        kg: 'Ысык-Көл табият турлары',
      },
      subtitle: {
        en: 'Jeti-Oguz, Cholpon-Ata, Balykchy, Karakol & Nomadic Heritage',
        ru: 'Джеты-Огуз, Чолпон-Ата, Балыкчы, Каракол и кочевая культура',
        kg: 'Жети-Өгүз, Чолпон-Ата, Балыкчы, Каракол жана улуттук маданият',
      },
      heroImage: JETI_OGUZ_IMAGE_PATH,
      seasonTag: {
        en: 'Lake Beaches · Canyons · Local Culture',
        ru: 'Пляжи озера · Ущелья · Местная культура',
        kg: 'Көл жээги · Капчыгайлар · Жергиликтүү маданият',
      },
      description: {
        en: 'Encircled by snow-dusted peaks, Lake Issyk-Kul connects dramatic red-rock canyons, quiet sandy beaches, historic petroglyph sites, and living Kyrgyz hospitality. Explore Balykchy, Cholpon-Ata, Karakol, and Jeti-Oguz at your own pace with a knowledgeable local guide.',
        ru: 'Озеро Иссык-Куль в окружении снежных вершин объединяет красные скалы ущелий, чистые песчаные пляжи, древние петроглифы и живое кыргызское гостеприимство. Исследуйте Балыкчы, Чолпон-Ату, Каракол и Джеты-Огуз в комфортном темпе с местным гидом.',
        kg: 'Карлуу чокулар курчаган Ысык-Көл кызыл аскалуу капчыгайларды, таза кумдуу жээктерди, байыркы таш жазууларды жана кыргыз меймандостугун бириктирет. Балыкчы, Чолпон-Ата, Каракол жана Жети-Өгүздү жергиликтүү гид менен өз ыргагыңызда изилдеңиз.',
      },
      resortOrRegionInfo: {
        en: 'Routes can cover either the northern shore (Balykchy & Cholpon-Ata), the eastern mountains (Karakol & Jeti-Oguz), or a full lake circle journey starting from Bishkek.',
        ru: 'Маршруты могут охватывать северный берег (Балыкчы и Чолпон-Ата), восток (Каракол и Джеты-Огуз) или полный круг вокруг озера с выездом из Бишкека.',
        kg: 'Маршруттар түндүк жээкти (Балыкчы, Чолпон-Ата), чыгыш тарапты (Каракол, Жети-Өгүз) же Бишкектен баштап көлдү толук айланууну камтый алат.',
      },
      excursions: {
        en: [
          'Jeti-Oguz red sandstone cliffs and alpine valley walks',
          'Cholpon-Ata shoreline, beaches, and cultural stops',
          'Balykchy gateway views along the western lakeshore',
          'Karakol historical architecture, market visit & regional cuisine',
          'Traditional Kyrgyz yurt hospitality and felt heritage experiences',
        ],
        ru: [
          'Красные скалы Джеты-Огуз и прогулки по альпийской долине',
          'Побережье и пляжи Чолпон-Аты, культурные памятники',
          'Виды западного берега озера в районе Балыкчы',
          'Историческая архитектура Каракола, местный рынок и национальная кухня',
          'Знакомство с юрточным бытом и традициями кыргызского гостеприимства',
        ],
        kg: [
          'Жети-Өгүздүн кызыл аскалары жана жашыл жайлоодогу сейилдөө',
          'Чолпон-Ата жээги, көл пляждары жана маданий жайлар',
          'Балыкчы тараптагы көлдүн батыш жээгинин көрүнүштөрү',
          'Караколдун тарыхый жайлары, базары жана даамдуу тамактары',
          'Боз үй маданияты жана салттуу кыргыз меймандостугу',
        ],
      },
      transportArrangement: {
        en: 'The guide organizes suitable sedans, SUVs, or minivans through independent partner drivers depending on your itinerary and group size.',
        ru: 'Гид подбирает и координирует подходящий седан, внедорожник или минивэн через проверенных водителей-партнёров.',
        kg: 'Гид сапарыңызга жана адам санына жараша өнөктөш айдоочулар аркылуу жеңил унаа, жол тандабас же минивэн уюштурат.',
      },
      accommodationNote: {
        en: 'Support choosing lakefront guesthouses in Cholpon-Ata, boutique stays in Karakol, or traditional yurt camps.',
        ru: 'Помощь с выбором гостевых домов у озера в Чолпон-Ате, отелей в Караколе или юртовых лагерей.',
        kg: 'Чолпон-Атадагы көл жээгиндеги конок үйлөрүн, Караколдогу мейманканаларды же боз үй лагерлерин тандоого жардам.',
      },
      duration: {
        en: '1 to 6 days (customizable)',
        ru: 'От 1 до 6 дней (индивидуально)',
        kg: '1 күндөн 6 күнгө чейин (жеке график)',
      },
      price: {
        en: 'Price upon request',
        ru: 'Цена по запросу',
        kg: 'Баасы суроо-талап боюнча',
      },
      highlights: [
        {
          id: 'i-1',
          name: {
            en: 'Jeti-Oguz & Karakol',
            ru: 'Джеты-Огуз и Каракол',
            kg: 'Жети-Өгүз жана Каракол',
          },
          summary: {
            en: 'Iconic Seven Bulls red cliffs, alpine pastures, and eastern Karakol culture.',
            ru: 'Легендарные красные скалы, зелёные долины и колорит восточного Каракола.',
            kg: 'Атактуу кызыл аскалар, жашыл жайлоолор жана Караколдун өзгөчө маданияты.',
          },
        },
        {
          id: 'i-2',
          name: {
            en: 'Balykchy & Cholpon-Ata',
            ru: 'Балыкчы и Чолпон-Ата',
            kg: 'Балыкчы жана Чолпон-Ата',
          },
          summary: {
            en: 'Western lake gateway, clear turquoise beaches, and sunny northern shore resorts.',
            ru: 'Ворота Иссык-Куля, прозрачная вода и солнечные пляжи северного побережья.',
            kg: 'Көлдүн батыш дарбазасы, тунук суу жана түндүк жээктеги кумдуу пляждар.',
          },
        },
        {
          id: 'i-3',
          name: {
            en: 'Beaches & Local Culture',
            ru: 'Пляжи и местная культура',
            kg: 'Пляждар жана улуттук маданият',
          },
          summary: {
            en: 'Balanced itineraries combining mountain hikes, lakeside rest, and Kyrgyz tea.',
            ru: 'Гармоничное сочетание горных прогулок, отдыха у воды и традиционного чаепития.',
            kg: 'Тоодо сейилдөө, көл жээгинде эс алуу жана салттуу кыргыз чайы.',
          },
        },
      ],
    },
  ],
  tours: [
    {
      id: 'tour-1',
      destinationSlug: 'issyk-kul-nature-tours',
      title: {
        en: 'Bishkek to Issyk-Kul Discovery Route',
        ru: 'Маршрут Бишкек — Иссык-Куль',
        kg: 'Бишкек — Ысык-Көл саякат маршруту',
      },
      summary: {
        en: 'Private guided journey from Bishkek through Balykchy and Cholpon-Ata to Karakol and Jeti-Oguz, with partner transport and lodging assistance.',
        ru: 'Индивидуальное путешествие из Бишкека через Балыкчы и Чолпон-Ату в Каракол и Джеты-Огуз с организацией транспорта и помощи по размещению.',
        kg: 'Бишкектен Балыкчы, Чолпон-Ата аркылуу Каракол жана Жети-Өгүзгө чейинки жеке гид коштоосундагы саякат.',
      },
      duration: {
        en: '2–5 Days (Flexible)',
        ru: '2–5 дней (гибкий график)',
        kg: '2–5 күн (ийкемдүү)',
      },
      price: {
        en: 'Price upon request',
        ru: 'Цена по запросу',
        kg: 'Баасы суроо-талап боюнча',
      },
      imageUrl: HERO_IMAGE_PATH,
      season: {
        en: 'Spring · Summer · Autumn',
        ru: 'Весна · Лето · Осень',
        kg: 'Жаз · Жай · Күз',
      },
      includedServices: {
        en: [
          'Personal local guide (Kyrgyz & Russian)',
          'Third-party transport coordination',
          'Accommodation selection & check-in help',
          'Flexible stops in Balykchy, Cholpon-Ata & Jeti-Oguz',
        ],
        ru: [
          'Личное сопровождение местного гида (кыргызский и русский языки)',
          'Организация транспорта через партнёров',
          'Помощь в подборе и заселении в отели',
          'Остановки в Балыкчы, Чолпон-Ате и Джеты-Огузе',
        ],
        kg: [
          'Жергиликтүү гиддин коштоосу (кыргыз жана орус тилдери)',
          'Өнөктөштөр аркылуу транспорт уюштуруу',
          'Мейманкана тандоого жана жайгашууга жардам',
          'Балыкчы, Чолпон-Ата жана Жети-Өгүздөгү кооз жайлар',
        ],
      },
      transportDisclosure: {
        en: 'Transport is provided by independent partner drivers arranged by the guide.',
        ru: 'Транспорт предоставляется независимыми водителями-партнёрами по согласованию с гидом.',
        kg: 'Транспорт гид аркылуу өнөктөш айдоочулардан уюштурулат.',
      },
    },
    {
      id: 'tour-2',
      destinationSlug: 'karakol-ski-base',
      title: {
        en: 'Karakol Ski Base Winter Escape',
        ru: 'Зимний тур на базу Каракол',
        kg: 'Каракол лыжа базасына кышкы сапар',
      },
      summary: {
        en: 'Organized winter trip from Bishkek or Issyk-Kul to Karakol Ski Base with winter-ready third-party transfer and local hospitality.',
        ru: 'Организованная зимняя поездка из Бишкека или с Иссык-Куля на горнолыжную базу Каракол с зимним трансфером и местным сопровождением.',
        kg: 'Бишкектен же Ысык-Көлдөн Каракол лыжа базасына кышкы унаа уюштуруу жана гид коштоосундагы сапар.',
      },
      duration: {
        en: '2–4 Days (Winter Season)',
        ru: '2–4 дня (зимний сезон)',
        kg: '2–4 күн (кышкы мезгил)',
      },
      price: {
        en: 'Price upon request',
        ru: 'Цена по запросу',
        kg: 'Баасы суроо-талап боюнча',
      },
      imageUrl: KARAKOL_IMAGE_PATH,
      season: {
        en: 'Winter Season',
        ru: 'Зимний сезон',
        kg: 'Кышкы мезгил',
      },
      includedServices: {
        en: [
          'Pickup in Bishkek or Issyk-Kul',
          'Winter 4WD/minivan arranged via partner driver',
          'Hotel or guesthouse check-in coordination',
          'Local guidance around Karakol',
        ],
        ru: [
          'Встреча в Бишкеке или на Иссык-Куле',
          'Зимний транспорт через водителя-партнёра',
          'Помощь с размещением в Караколе',
          'Местное сопровождение и рекомендации',
        ],
        kg: [
          'Бишкекте же Ысык-Көлдө тосуп алуу',
          'Өнөктөш айдоочу аркылуу кышкы унаа уюштуруу',
          'Караколдогу жатаканага жайгашууга жардам',
          'Жергиликтүү гиддин кеңештери жана коштоосу',
        ],
      },
      transportDisclosure: {
        en: 'Winter transport is coordinated through third-party drivers; ski passes and rental fees are paid directly on site.',
        ru: 'Транспорт организуется через сторонних водителей; ски-пассы и прокат оплачиваются отдельно на месте.',
        kg: 'Унаа өнөктөш айдоочулар аркылуу уюштурулат; лыжа акысы базада өзүнчө төлөнөт.',
      },
    },
    {
      id: 'tour-3',
      destinationSlug: 'ala-too-resort',
      title: {
        en: 'Ala-Too Resort Mountain Retreat',
        ru: 'Горный отдых в Ала-Тоо Резорт',
        kg: 'Ала-Тоо Резорт тоо эс алуусу',
      },
      summary: {
        en: 'Custom mountain stay coordination at Ala-Too Resort with guest pickup, third-party transfer, and guided alpine excursions.',
        ru: 'Индивидуальная организация отдыха в Ала-Тоо Резорт: встреча гостей, трансфер от партнёров, помощь с заселением и горные прогулки.',
        kg: 'Ала-Тоо Резортко жеке сапар: конокторду тосуп алуу, транспорт уюштуруу, жайгашууга жардам жана тоо сейили.',
      },
      duration: {
        en: '1–3 Days (All Seasons)',
        ru: '1–3 дня (круглый год)',
        kg: '1–3 күн (жыл бою)',
      },
      price: {
        en: 'Price upon request',
        ru: 'Цена по запросу',
        kg: 'Баасы суроо-талап боюнча',
      },
      imageUrl: ALA_TOO_IMAGE_PATH,
      season: {
        en: 'All Seasons',
        ru: 'Круглый год',
        kg: 'Жыл бою',
      },
      includedServices: {
        en: [
          'Guest arrival & resort check-in assistance',
          'Third-party vehicle transfer from Bishkek or Issyk-Kul',
          'Tailored scenic valley excursions',
          'Bilingual guidance in Kyrgyz & Russian',
        ],
        ru: [
          'Встреча гостей и помощь при заселении',
          'Трансфер от Бишкека или Иссык-Куля через партнёров',
          'Индивидуальные горные прогулки по окрестностям',
          'Сопровождение на кыргызском и русском языках',
        ],
        kg: [
          'Конокторду тосуп алуу жана жайгашууга көмөктөшүү',
          'Бишкектен же Ысык-Көлдөн өнөктөш транспорт',
          'Айланадагы тоо өрөөндөрүнө жеке экскурсиялар',
          'Кыргыз жана орус тилдеринде гид кызматы',
        ],
      },
      transportDisclosure: {
        en: 'Transport is arranged with licensed third-party drivers matched to your group.',
        ru: 'Трансфер организуется через проверенных сторонних водителей под вашу группу.',
        kg: 'Транспорт тобуңузга ылайык өнөктөш айдоочулар аркылуу уюштурулат.',
      },
    },
    {
      id: 'tour-4',
      destinationSlug: 'issyk-kul-nature-tours',
      title: {
        en: 'Jeti-Oguz & Kyrgyz Culture Day Tour',
        ru: 'Джеты-Огуз и кыргызское гостеприимство',
        kg: 'Жети-Өгүз жана кыргыз маданияты туру',
      },
      summary: {
        en: 'Explore the dramatic red sandstone canyons of Jeti-Oguz and experience authentic Kyrgyz mountain culture, tea, and local traditions.',
        ru: 'Поездка к красным скалам Джеты-Огуза и знакомство с подлинной кыргызской культурой, традиционным чаепитием и бытом.',
        kg: 'Жети-Өгүздүн кызыл аскаларын көрүп, кыргыздын салттуу меймандостугу жана дасторкону менен таанышуу.',
      },
      duration: {
        en: 'Full Day (Custom Hours)',
        ru: '1 день (гибкое время)',
        kg: '1 күн (ийкемдүү убакыт)',
      },
      price: {
        en: 'Price upon request',
        ru: 'Цена по запросу',
        kg: 'Баасы суроо-талап боюнча',
      },
      imageUrl: CULTURE_IMAGE_PATH,
      season: {
        en: 'Spring · Summer · Autumn',
        ru: 'Весна · Лето · Осень',
        kg: 'Жаз · Жай · Күз',
      },
      includedServices: {
        en: [
          'Personal guide from Karakol or Cholpon-Ata',
          'Coordinated third-party transport',
          'Jeti-Oguz valley walk & photo stops',
          'Introduction to traditional Kyrgyz hospitality',
        ],
        ru: [
          'Сопровождение гида из Каракола или Чолпон-Аты',
          'Организованный транспорт от партнёров',
          'Прогулка по ущелью Джеты-Огуз',
          'Знакомство с кыргызскими традициями и кухней',
        ],
        kg: [
          'Караколдон же Чолпон-Атадан гиддин коштоосу',
          'Өнөктөш транспорт уюштуруу',
          'Жети-Өгүз өрөөнүндө сейилдөө',
          'Улуттук меймандостук жана каада-салттар менен таанышуу',
        ],
      },
      transportDisclosure: {
        en: 'Guide arranges third-party transport; optional cultural meals agreed in advance.',
        ru: 'Транспорт организуется через партнёров; питание в гостях согласуется заранее.',
        kg: 'Транспорт өнөктөштөр аркылуу уюштурулат; тамактануу алдын ала макулдашылат.',
      },
    },
  ],
  gallery: [
    {
      id: 'gal-1',
      imageUrl: HERO_IMAGE_PATH,
      category: 'lake',
      caption: {
        en: 'Morning reflection on Lake Issyk-Kul framed by the Tian Shan range',
        ru: 'Утреннее отражение гор Тянь-Шаня в водах Иссык-Куля',
        kg: 'Тянь-Шань чокулары чагылган Ысык-Көлдүн таңкы көрүнүшү',
      },
      location: {
        en: 'Issyk-Kul Lakeshore',
        ru: 'Побережье Иссык-Куля',
        kg: 'Ысык-Көл жээги',
      },
    },
    {
      id: 'gal-2',
      imageUrl: KARAKOL_IMAGE_PATH,
      category: 'winter',
      caption: {
        en: 'Snowy alpine trails through evergreen spruce forests at Karakol Ski Base',
        ru: 'Заснеженные склоны среди тянь-шаньских елей на базе Каракол',
        kg: 'Каракол лыжа базасындагы карагайлуу кар жолдору',
      },
      location: {
        en: 'Karakol Ski Base',
        ru: 'Горнолыжная база Каракол',
        kg: 'Каракол лыжа базасы',
      },
    },
    {
      id: 'gal-3',
      imageUrl: ALA_TOO_IMAGE_PATH,
      category: 'resorts',
      caption: {
        en: 'Timber chalets nestled in alpine meadows beneath high mountain peaks',
        ru: 'Уютные горные шале среди альпийских лугов у подножия хребтов',
        kg: 'Бийик тоолордун этегиндеги Ала-Тоо Резорт эс алуу жайы',
      },
      location: {
        en: 'Ala-Too Resort',
        ru: 'Ала-Тоо Резорт',
        kg: 'Ала-Тоо Резорт',
      },
    },
    {
      id: 'gal-4',
      imageUrl: JETI_OGUZ_IMAGE_PATH,
      category: 'mountains',
      caption: {
        en: 'Iconic red sandstone cliffs and green pastures of Jeti-Oguz Valley',
        ru: 'Знаменитые красные скалы и зелёные луга долины Джеты-Огуз',
        kg: 'Жети-Өгүз өрөөнүнүн кызыл аскалары жана жашыл жайлоосу',
      },
      location: {
        en: 'Jeti-Oguz, Issyk-Kul Region',
        ru: 'Джеты-Огуз, Иссык-Куль',
        kg: 'Жети-Өгүз, Ысык-Көл',
      },
    },
    {
      id: 'gal-5',
      imageUrl: CULTURE_IMAGE_PATH,
      category: 'culture',
      caption: {
        en: 'Traditional Kyrgyz tea, boorsok, and handcrafted felt shyrdak hospitality',
        ru: 'Традиционное кыргызское чаепитие на войлочном ковре шырдак',
        kg: 'Шырдак үстүндөгү салттуу кыргыз чайы жана меймандостук',
      },
      location: {
        en: 'Highland Yurt Pasture',
        ru: 'Горное пастбище, Иссык-Куль',
        kg: 'Ысык-Көл жайлоосу',
      },
    },
    {
      id: 'gal-6',
      imageUrl: GUIDE_IMAGE_PATH,
      category: 'summer',
      caption: {
        en: 'Welcoming guests along the tranquil eastern shores of Lake Issyk-Kul',
        ru: 'Встреча и сопровождение гостей на берегах Иссык-Куля',
        kg: 'Ысык-Көл жээгинде конокторду тосуп алуу',
      },
      location: {
        en: 'Eastern Issyk-Kul',
        ru: 'Восточный Иссык-Куль',
        kg: 'Чыгыш Ысык-Көл',
      },
    },
  ],
  reviews: [],
  updatedAt: new Date().toISOString(),
};
