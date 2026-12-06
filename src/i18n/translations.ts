import type { Language } from '../types.ts';

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  deliveryType: 'personal' | 'partner' | 'combined';
  deliveryLabel: string;
}

export interface TranslationDictionary {
  brandTagline: string;
  nav: {
    home: string;
    about: string;
    tours: string;
    destinations: string;
    accommodation: string;
    gallery: string;
    contact: string;
    bookNow: string;
    menu: string;
    close: string;
  };
  hero: {
    locationNote: string;
    headline: string;
    subtitle: string;
    exploreTours: string;
    planTrip: string;
    contactWhatsapp: string;
    trustLanguagesLabel: string;
    trustLanguagesValue: string;
    trustTransportLabel: string;
    trustTransportValue: string;
    trustAreaLabel: string;
    trustAreaValue: string;
    trustBookingLabel: string;
    trustBookingValue: string;
  };
  services: {
    eyebrow: string;
    title: string;
    intro: string;
    legendPersonal: string;
    legendPartner: string;
    transportNoticeTitle: string;
    transportNoticeBody: string;
    items: ServiceItem[];
  };
  destinations: {
    eyebrow: string;
    title: string;
    subtitle: string;
    viewDestination: string;
    allDestinations: string;
    backToDestinations: string;
    durationLabel: string;
    priceLabel: string;
    seasonLabel: string;
    excursionsTitle: string;
    resortInfoTitle: string;
    transportTitle: string;
    accommodationTitle: string;
    highlightsTitle: string;
    bookDestination: string;
    askWhatsapp: string;
    noFakeHoursNote: string;
    issykKulTownsTitle: string;
    issykKulTowns: { name: string; role: string; desc: string }[];
  };
  tours: {
    eyebrow: string;
    title: string;
    subtitle: string;
    includedTitle: string;
    requestTour: string;
    durationLabel: string;
    priceLabel: string;
    filterAll: string;
  };
  about: {
    eyebrow: string;
    spokenLanguagesTitle: string;
    languageTransparencyTitle: string;
    languageTransparencyBody: string;
    experienceTitle: string;
    expertiseTitle: string;
    transportPolicyTitle: string;
    transportPolicyBody: string;
    planWithGuide: string;
  };
  accommodation: {
    eyebrow: string;
    title: string;
    subtitle: string;
    howWeHelpTitle: string;
    steps: { num: string; title: string; body: string }[];
    regionsTitle: string;
    regions: { name: string; options: string; note: string }[];
    ctaTitle: string;
    ctaBody: string;
    ctaButton: string;
  };
  gallery: {
    eyebrow: string;
    title: string;
    subtitle: string;
    categories: {
      all: string;
      lake: string;
      mountains: string;
      resorts: string;
      culture: string;
      winter: string;
      summer: string;
    };
    closeLightbox: string;
  };
  reviews: {
    eyebrow: string;
    title: string;
    subtitle: string;
    emptyTitle: string;
    emptyBody: string;
    emptyCta: string;
    verifiedLabel: string;
  };
  booking: {
    eyebrow: string;
    title: string;
    subtitle: string;
    confirmationNotice: string;
    transportReminder: string;
    languageReminder: string;
    fields: {
      fullName: string;
      country: string;
      whatsappNumber: string;
      email: string;
      arrivalDate: string;
      departureDate: string;
      guestsCount: string;
      pickupLocation: string;
      destination: string;
      accommodationNeeds: string;
      transportationNeeds: string;
      preferredLanguage: string;
      message: string;
    };
    placeholders: {
      fullName: string;
      country: string;
      whatsappNumber: string;
      email: string;
      pickupLocation: string;
      accommodationNeeds: string;
      transportationNeeds: string;
      message: string;
    };
    pickupOptions: string[];
    destinationOptions: string[];
    languageOptions: string[];
    submitButton: string;
    submitting: string;
    successTitle: string;
    successBody: string;
    referenceLabel: string;
    statusLabel: string;
    statusValue: string;
    openWhatsappButton: string;
    copyMessageButton: string;
    copiedLabel: string;
    submitAnother: string;
    validationError: string;
    depositButton: string;
    depositNote: string;
    paymentVerifying: string;
    paymentSuccessTitle: string;
    paymentSuccessBody: string;
    paymentPaidLabel: string;
    paymentCancelled: string;
    paymentNotCompleted: string;
    backToBooking: string;
    paymentUnavailable: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    brandLabel: string;
    serviceAreaLabel: string;
    whatsappLabel: string;
    spokenLanguagesLabel: string;
    spokenLanguagesValue: string;
    emailLabel: string;
    instagramLabel: string;
    notProvidedYet: string;
    directWhatsappCta: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    contactDetailLabel: string;
    subjectLabel: string;
    messageLabel: string;
    sendButton: string;
    sending: string;
    sentSuccess: string;
  };
  whatsapp: {
    floatingLabel: string;
    prefilledMessage: string;
  };
  chatbot: {
    launcherLabel: string;
    title: string;
    subtitle: string;
    welcomeMessage: string;
    inputPlaceholder: string;
    sendLabel: string;
    clearLabel: string;
    closeLabel: string;
    thinkingLabel: string;
    planTripCta: string;
    whatsappCta: string;
    quickQuestions: string[];
  };
  footer: {
    navigationTitle: string;
    destinationsTitle: string;
    contactTitle: string;
    transportDisclosure: string;
    languageDisclosure: string;
    ownerStudioLink: string;
    copyright: string;
  };
  seo: Record<
    string,
    {
      title: string;
      description: string;
    }
  >;
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  en: {
    brandTagline: 'Discover Kyrgyzstan with a Local Guide.',
    nav: {
      home: 'Home',
      about: 'About',
      tours: 'Tours',
      destinations: 'Destinations',
      accommodation: 'Stay',
      gallery: 'Gallery',
      contact: 'Contact',
      bookNow: 'Plan Trip',
      menu: 'Menu',
      close: 'Close',
    },
    hero: {
      locationNote: 'Bishkek & Issyk-Kul Region, Kyrgyzstan',
      headline: 'Discover the Beauty of Issyk-Kul',
      subtitle:
        'Explore Kyrgyzstan with a local guide. Personalized tours, guest pickup, transportation arrangements and accommodation assistance.',
      exploreTours: 'Explore Tours',
      planTrip: 'Plan Your Trip',
      contactWhatsapp: 'Contact on WhatsApp',
      trustLanguagesLabel: 'Guide Spoken Languages',
      trustLanguagesValue: 'Kyrgyz & Russian',
      trustTransportLabel: 'Transportation',
      trustTransportValue: 'Arranged via partner drivers',
      trustAreaLabel: 'Service Region',
      trustAreaValue: 'Bishkek & Issyk-Kul',
      trustBookingLabel: 'Booking Confirmation',
      trustBookingValue: 'Personal reply via WhatsApp',
    },
    services: {
      eyebrow: 'How We Help You Travel',
      title: 'Personal Local Guidance & Coordinated Logistics',
      intro:
        'Every trip is arranged transparently. Below is a clear overview of what your guide provides personally and what is coordinated through trusted local partners.',
      legendPersonal: 'Provided personally by your guide',
      legendPartner: 'Arranged via third-party partners',
      transportNoticeTitle: 'Transparent Transportation Policy',
      transportNoticeBody:
        'The guide does not own a private vehicle. Depending on your group size, season, and route, the guide selects and coordinates reliable third-party drivers and transport providers on your behalf.',
      items: [
        {
          number: '01',
          title: 'Guest Pickup',
          description: 'Personal welcome and meeting of guests in Bishkek or across the Issyk-Kul region.',
          deliveryType: 'personal',
          deliveryLabel: 'Personal guide service',
        },
        {
          number: '02',
          title: 'Airport Pickup',
          description:
            'Coordinated airport pickup from Manas International Airport (Bishkek) or Tamchy (Issyk-Kul) through vetted partner drivers.',
          deliveryType: 'partner',
          deliveryLabel: 'Arranged via partner drivers',
        },
        {
          number: '03',
          title: 'Transportation Organization',
          description:
            'Sourcing and coordinating suitable sedans, 4WD SUVs, or minivans through independent transport providers based on your itinerary.',
          deliveryType: 'partner',
          deliveryLabel: 'Arranged via transport providers',
        },
        {
          number: '04',
          title: 'Hotel Accommodation Assistance',
          description:
            'Guidance selecting hotels, guesthouses, or mountain chalets plus arrival and check-in coordination with local hosts.',
          deliveryType: 'personal',
          deliveryLabel: 'Personal guide service',
        },
        {
          number: '05',
          title: 'Personal Guide Services',
          description:
            'On-the-ground cultural context, local hospitality, and sightseeing guidance conducted in Kyrgyz and Russian.',
          deliveryType: 'personal',
          deliveryLabel: 'Personal guide service',
        },
        {
          number: '06',
          title: 'Private Tours',
          description:
            'Custom travel itineraries tailored for solo travelers, couples, families, and small private groups.',
          deliveryType: 'personal',
          deliveryLabel: 'Personal guide service',
        },
        {
          number: '07',
          title: 'Mountain Resort Tours',
          description:
            'Organized excursions and stays at Karakol Ski Base and Ala-Too Resort with coordinated mountain transport.',
          deliveryType: 'combined',
          deliveryLabel: 'Guide coordination + partner transport',
        },
      ],
    },
    destinations: {
      eyebrow: 'Curated Destinations',
      title: 'Where the Lake Meets the Tian Shan',
      subtitle:
        'Explore mountain ski bases, tranquil alpine resorts, and the cultural towns circling Lake Issyk-Kul.',
      viewDestination: 'View Destination',
      allDestinations: 'All Destinations',
      backToDestinations: 'Back to Destinations',
      durationLabel: 'Suggested Duration',
      priceLabel: 'Pricing',
      seasonLabel: 'Focus',
      excursionsTitle: 'Available Excursions & Experiences',
      resortInfoTitle: 'Seasonal & Practical Information',
      transportTitle: 'Transportation Arrangements',
      accommodationTitle: 'Accommodation Assistance',
      highlightsTitle: 'Key Highlights',
      bookDestination: 'Request This Destination',
      askWhatsapp: 'Ask on WhatsApp',
      noFakeHoursNote:
        'Opening hours, seasonal lift tariffs, and property availability change by season and are verified directly with local providers upon inquiry.',
      issykKulTownsTitle: 'Key Places Along the Issyk-Kul Route',
      issykKulTowns: [
        {
          name: 'Balykchy',
          role: 'Western Lake Gateway',
          desc: 'Where the road from Bishkek opens onto the vast turquoise expanse of Lake Issyk-Kul.',
        },
        {
          name: 'Cholpon-Ata',
          role: 'Northern Shore & Beaches',
          desc: 'Sunlit sandy beaches, lakeside resorts, and open-air historical petroglyphs.',
        },
        {
          name: 'Karakol',
          role: 'Eastern Mountain Hub',
          desc: 'Gateway to the high Tian Shan peaks, historic wooden architecture, and vibrant local cuisine.',
        },
        {
          name: 'Jeti-Oguz',
          role: 'Red Sandstone Valley',
          desc: 'Iconic terracotta cliffs, green spruce canyons, and summer highland pastures.',
        },
      ],
    },
    tours: {
      eyebrow: 'Private & Customizable Routes',
      title: 'Personalized Tours Across Bishkek & Issyk-Kul',
      subtitle:
        'Every itinerary is adapted to your travel dates, preferred pace, and group size. Quotes are shared directly after reviewing your trip details.',
      includedTitle: 'What Is Coordinated',
      requestTour: 'Book This Tour',
      durationLabel: 'Duration',
      priceLabel: 'Rate',
      filterAll: 'All Routes',
    },
    about: {
      eyebrow: 'Meet Your Local Host',
      spokenLanguagesTitle: 'Languages Spoken by the Guide',
      languageTransparencyTitle: 'Language Note for International Guests',
      languageTransparencyBody:
        'This website is available in English, Russian, and Kyrgyz so international travelers can explore services easily. In person, the guide speaks Kyrgyz and Russian. You are welcome to write in English on WhatsApp — messages are translated carefully so we can plan your trip clearly.',
      experienceTitle: 'Regional Background',
      expertiseTitle: 'Areas of Expertise',
      transportPolicyTitle: 'Vehicle & Transport Clarity',
      transportPolicyBody:
        'Your guide does not own a private vehicle. All transfers and day-trip vehicles are arranged through reliable third-party drivers suited to mountain and highway routes.',
      planWithGuide: 'Plan Your Trip with the Guide',
    },
    accommodation: {
      eyebrow: 'Hospitality & Stays',
      title: 'Hotel & Guesthouse Accommodation Assistance',
      subtitle:
        'Finding the right place to stay in Bishkek, Cholpon-Ata, Karakol, or near mountain resorts is effortless when a local host coordinates directly with properties.',
      howWeHelpTitle: 'How Accommodation Assistance Works',
      steps: [
        {
          num: '01',
          title: 'Preference Discovery',
          body: 'Share your travel dates, group size, preferred comfort level, and towns you wish to visit.',
        },
        {
          num: '02',
          title: 'Local Property Selection',
          body: 'The guide recommends vetted hotels, boutique lodges, family guesthouses, or mountain chalets matching your budget.',
        },
        {
          num: '03',
          title: 'Direct Arrival & Check-In Support',
          body: 'Coordination in Kyrgyz and Russian with hosts and reception teams so your arrival and check-in go smoothly.',
        },
      ],
      regionsTitle: 'Key Accommodation Areas',
      regions: [
        {
          name: 'Bishkek',
          options: 'City hotels & quiet boutique stays',
          note: 'Ideal for arrival nights before traveling toward Issyk-Kul.',
        },
        {
          name: 'Cholpon-Ata & Northern Shore',
          options: 'Lakeside resorts & family guesthouses',
          note: 'Convenient access to beaches and clear summer waters.',
        },
        {
          name: 'Karakol & Mountain Valleys',
          options: 'Town hotels, ski chalets & yurt camps',
          note: 'Base for Karakol Ski Base, Jeti-Oguz, and Ala-Too mountain trips.',
        },
      ],
      ctaTitle: 'Need Help Choosing Where to Stay?',
      ctaBody: 'Send your dates and preferred style of accommodation via our booking form or directly on WhatsApp.',
      ctaButton: 'Request Accommodation Help',
    },
    gallery: {
      eyebrow: 'Visual Journal',
      title: 'Scenes from Issyk-Kul & the Tian Shan',
      subtitle: 'Lake shores, winter ski slopes, alpine resorts, red sandstone valleys, and warm Kyrgyz hospitality.',
      categories: {
        all: 'All Photos',
        lake: 'Issyk-Kul Lake',
        mountains: 'Mountains & Valleys',
        resorts: 'Resorts',
        culture: 'Kyrgyz Culture',
        winter: 'Winter Tourism',
        summer: 'Summer & Beaches',
      },
      closeLightbox: 'Close photo viewer',
    },
    reviews: {
      eyebrow: 'Guest Feedback',
      title: 'Traveler Impressions',
      subtitle: 'Only authentic, authorized reviews published directly by the guide appear here.',
      emptyTitle: 'Verified Traveler Reviews Coming Soon',
      emptyBody:
        'We never publish fabricated testimonials. Authorized reviews and traveler photos shared with permission are added directly by the guide after completed journeys.',
      emptyCta: 'Inquire on WhatsApp',
      verifiedLabel: 'Verified Guest Review',
    },
    booking: {
      eyebrow: 'Trip Inquiry & Booking Request',
      title: 'Plan Your Journey to Issyk-Kul',
      subtitle:
        'Complete the form below to prepare your personalized travel request. Submitting sends your details directly to the guide on WhatsApp.',
      confirmationNotice:
        'Important: Submitting this form creates a booking request only. A reservation is not confirmed until the guide personally reviews availability and confirms with you on WhatsApp.',
      transportReminder:
        'Note: Transportation is organized through third-party drivers and transport providers based on your needs.',
      languageReminder:
        'Note: The guide speaks Kyrgyz and Russian in person. Written English inquiries on WhatsApp are warmly welcomed.',
      fields: {
        fullName: 'Full Name *',
        country: 'Country *',
        whatsappNumber: 'WhatsApp Number *',
        email: 'Email Address *',
        arrivalDate: 'Arrival Date *',
        departureDate: 'Departure Date *',
        guestsCount: 'Number of Guests *',
        pickupLocation: 'Pickup Location *',
        destination: 'Destination / Route *',
        accommodationNeeds: 'Accommodation Requirements',
        transportationNeeds: 'Transportation Requirements',
        preferredLanguage: 'Preferred Communication Language *',
        message: 'Additional Message',
      },
      placeholders: {
        fullName: 'Your full name',
        country: 'e.g., Germany, Kazakhstan, UAE',
        whatsappNumber: '+...',
        email: 'you@example.com',
        pickupLocation: 'e.g., Manas Airport (Bishkek), Bishkek Hotel, Tamchy',
        accommodationNeeds: 'Hotel standard, chalet, guesthouse, or already booked',
        transportationNeeds: 'Sedan, 4WD SUV, or minivan via partner driver',
        message: 'Share any special interests, ski plans, or questions...',
      },
      pickupOptions: [
        'Manas International Airport (Bishkek)',
        'Bishkek City Hotel / Address',
        'Tamchy Airport (Issyk-Kul)',
        'Cholpon-Ata / Balykchy',
        'Karakol',
        'Other (specify in message)',
      ],
      destinationOptions: [
        'Issyk-Kul Nature Tours (Jeti-Oguz, Cholpon-Ata, Karakol)',
        'Karakol Ski Base',
        'Ala-Too Resort',
        'Bishkek to Issyk-Kul Custom Multi-Day Tour',
        'Airport Pickup & Accommodation Assistance Only',
      ],
      languageOptions: ['Russian (Guide spoken)', 'Kyrgyz (Guide spoken)', 'English (Written WhatsApp translation)'],
      submitButton: 'Generate Booking Request & Open WhatsApp',
      submitting: 'Preparing your request...',
      successTitle: 'Booking Request Saved — Send via WhatsApp to Confirm',
      successBody:
        'Your request details have been prepared. Click the button below to send the prefilled message directly to the guide on WhatsApp. Please remember your booking is pending until the guide personally confirms.',
      referenceLabel: 'Request Reference',
      statusLabel: 'Current Status',
      statusValue: 'Pending personal confirmation from guide',
      openWhatsappButton: 'Send Prefilled Message on WhatsApp',
      copyMessageButton: 'Copy Message Text',
      copiedLabel: 'Copied to clipboard',
      submitAnother: 'Prepare Another Request',
      validationError: 'Please check all required fields and make sure dates and email are valid.',
      depositButton: 'Pay ${amount} deposit',
      depositNote: 'Secure your booking with a ${amount} deposit via Stripe. The rest of the tour price is agreed with your guide.',
      paymentVerifying: 'Checking your payment…',
      paymentSuccessTitle: 'Deposit received – thank you!',
      paymentSuccessBody: 'Your booking deposit has been paid. Your guide will contact you on WhatsApp or by email to confirm the details.',
      paymentPaidLabel: 'Deposit paid',
      paymentCancelled: 'Payment was cancelled. Your booking request is saved – you can pay the deposit later or contact the guide on WhatsApp.',
      paymentNotCompleted: 'We could not confirm the payment. If you were charged, please contact the guide with your booking reference.',
      backToBooking: 'Back to booking form',
      paymentUnavailable: 'Online payment is temporarily unavailable. Your request is saved – the guide will contact you.',
    },
    contact: {
      eyebrow: 'Direct Communication',
      title: 'Get in Touch with Discover Issyk-Kul',
      subtitle: 'Questions about routes, third-party transfer options, or stays in Bishkek and Issyk-Kul? Reach out directly.',
      brandLabel: 'Brand',
      serviceAreaLabel: 'Service Area',
      whatsappLabel: 'WhatsApp Direct',
      spokenLanguagesLabel: 'Guide Spoken Languages',
      spokenLanguagesValue: 'Kyrgyz & Russian (English supported via written translation)',
      emailLabel: 'Email',
      instagramLabel: 'Instagram',
      notProvidedYet: 'Available on request via WhatsApp',
      directWhatsappCta: 'Message on WhatsApp',
      formTitle: 'Send a Direct Inquiry',
      formSubtitle: 'Leave your question below or switch directly to WhatsApp for faster coordination.',
      nameLabel: 'Your Name *',
      contactDetailLabel: 'WhatsApp or Email *',
      subjectLabel: 'Subject',
      messageLabel: 'Message *',
      sendButton: 'Send Inquiry',
      sending: 'Sending...',
      sentSuccess: 'Your inquiry has been received. For the fastest reply, you may also message us on WhatsApp.',
    },
    whatsapp: {
      floatingLabel: 'WhatsApp',
      prefilledMessage:
        'Hello! I found your Discover Issyk-Kul website. I would like to learn more about your tours and travel services.',
    },
    chatbot: {
      launcherLabel: 'Travel Chat',
      title: 'Issyk-Kul Travel Assistant',
      subtitle: 'Ask about routes, transport, stays, and trip planning',
      welcomeMessage:
        'Hello! I can help you explore tours around Lake Issyk-Kul, Karakol Ski Base, Ala-Too Resort, third-party transfer coordination, and accommodation assistance. What would you like to know?',
      inputPlaceholder: 'Ask a question in English, Russian, or Kyrgyz...',
      sendLabel: 'Send',
      clearLabel: 'Clear',
      closeLabel: 'Close chat',
      thinkingLabel: 'Typing...',
      planTripCta: 'Plan Trip Form',
      whatsappCta: 'WhatsApp Guide',
      quickQuestions: [
        'How is transport from Bishkek organized?',
        'Tell me about Karakol Ski Base trips',
        'What languages does the guide speak?',
        'How do I request a booking?',
      ],
    },
    footer: {
      navigationTitle: 'Explore',
      destinationsTitle: 'Destinations',
      contactTitle: 'Direct Contact',
      transportDisclosure:
        'Transportation Disclosure: The guide does not own a private vehicle and organizes transport through independent third-party drivers and transport providers.',
      languageDisclosure:
        'Language Disclosure: Guided services are conducted in Kyrgyz and Russian. International guests are welcome to message in English via WhatsApp.',
      ownerStudioLink: 'Owner Studio',
      copyright: 'All rights reserved.',
    },
    seo: {
      home: {
        title: 'DISCOVER ISSYK-KUL – Private Tour Guide Issyk-Kul & Bishkek',
        description:
          'Private tour guide in Issyk-Kul and Bishkek, Kyrgyzstan. Personalized tours, Karakol Ski Base & Ala-Too Resort trips, airport pickup, and hotel assistance.',
      },
      about: {
        title: 'About the Guide – DISCOVER ISSYK-KUL Travel Guide Kyrgyzstan',
        description:
          'Meet your local Kyrgyz and Russian speaking guide for Bishkek and Issyk-Kul. Guest pickup, third-party transport coordination, and personalized travel planning.',
      },
      tours: {
        title: 'Tours – Bishkek to Issyk-Kul, Karakol & Ala-Too Resort Tours',
        description:
          'Explore customizable private tours from Bishkek to Issyk-Kul, Karakol Ski Base, Ala-Too Resort, and Jeti-Oguz with local guide support.',
      },
      destinations: {
        title: 'Destinations – Karakol Ski Base, Ala-Too Resort & Issyk-Kul',
        description:
          'Discover Karakol Ski Base, Ala-Too Resort, Jeti-Oguz, Cholpon-Ata, Balykchy, and Lake Issyk-Kul with coordinated transport and local guidance.',
      },
      karakol: {
        title: 'Karakol Ski Base Tours – Winter Guide & Transfer | DISCOVER ISSYK-KUL',
        description:
          'Plan your winter trip to Karakol Ski Base with a local guide. Third-party mountain transport from Bishkek or Issyk-Kul and accommodation assistance.',
      },
      alatoo: {
        title: 'Ala-Too Resort Tours – Mountain Stays & Transport | DISCOVER ISSYK-KUL',
        description:
          'Visit Ala-Too Resort in Kyrgyzstan with local guide support, accommodation check-in assistance, and coordinated third-party mountain transfers.',
      },
      issykkul: {
        title: 'Issyk-Kul Nature Tours – Jeti-Oguz, Cholpon-Ata & Karakol',
        description:
          'Guided nature and cultural tours around Lake Issyk-Kul visiting Jeti-Oguz, Cholpon-Ata beaches, Balykchy, and Karakol.',
      },
      accommodation: {
        title: 'Accommodation Assistance – Bishkek & Issyk-Kul Hotels | DISCOVER ISSYK-KUL',
        description:
          'Local assistance selecting hotels, guesthouses, and mountain chalets across Bishkek, Cholpon-Ata, and Karakol with smooth check-in support.',
      },
      gallery: {
        title: 'Gallery – Lake Issyk-Kul, Karakol & Kyrgyz Culture Photos',
        description:
          'View authentic photographs of Lake Issyk-Kul, Karakol Ski Base, Ala-Too Resort, Jeti-Oguz Valley, and traditional Kyrgyz hospitality.',
      },
      contact: {
        title: 'Contact & WhatsApp Booking – DISCOVER ISSYK-KUL',
        description:
          'Contact DISCOVER ISSYK-KUL via WhatsApp (+996702155157) for private tours, Issyk-Kul airport pickup, and accommodation coordination in Kyrgyzstan.',
      },
      book: {
        title: 'Plan Your Trip – Request a Tour | DISCOVER ISSYK-KUL',
        description:
          'Submit your travel dates, pickup location, and destination preferences to generate a personalized WhatsApp booking request for Kyrgyzstan.',
      },
    },
  },
  ru: {
    brandTagline: 'Откройте Кыргызстан вместе с местным гидом.',
    nav: {
      home: 'Главная',
      about: 'О гиде',
      tours: 'Туры',
      destinations: 'Направления',
      accommodation: 'Жильё',
      gallery: 'Галерея',
      contact: 'Контакты',
      bookNow: 'Заявка',
      menu: 'Меню',
      close: 'Закрыть',
    },
    hero: {
      locationNote: 'Бишкек и Иссык-Кульская область, Кыргызстан',
      headline: 'Откройте для себя красоту Иссык-Куля',
      subtitle:
        'Путешествуйте по Кыргызстану с местным гидом. Встреча гостей, организация транспорта, помощь с размещением и индивидуальные экскурсии.',
      exploreTours: 'Выбрать тур',
      planTrip: 'Спланировать поездку',
      contactWhatsapp: 'Написать в WhatsApp',
      trustLanguagesLabel: 'Языки гида',
      trustLanguagesValue: 'Кыргызский и русский',
      trustTransportLabel: 'Транспорт',
      trustTransportValue: 'Через водителей-партнёров',
      trustAreaLabel: 'Регион работы',
      trustAreaValue: 'Бишкек и Иссык-Куль',
      trustBookingLabel: 'Подтверждение',
      trustBookingValue: 'Лично через WhatsApp',
    },
    services: {
      eyebrow: 'Услуги и координация',
      title: 'Личное сопровождение и надёжная организация поездки',
      intro:
        'Мы открыто рассказываем об условиях работы: ниже указано, какие услуги гид оказывает лично, а какие организует через проверенных местных партнёров.',
      legendPersonal: 'Оказывается лично гидом',
      legendPartner: 'Организуется через сторонних партнёров',
      transportNoticeTitle: 'Прозрачные условия по транспорту',
      transportNoticeBody:
        'Гид не владеет личным автомобилем. В зависимости от маршрута, сезона и числа гостей гид подбирает и координирует подходящий транспорт через сторонних водителей и транспортные компании.',
      items: [
        {
          number: '01',
          title: 'Встреча гостей',
          description: 'Личная встреча путешественников в Бишкеке или на побережье Иссык-Куля.',
          deliveryType: 'personal',
          deliveryLabel: 'Личная услуга гида',
        },
        {
          number: '02',
          title: 'Встреча в аэропорту',
          description:
            'Организация встречи в аэропорту «Манас» (Бишкек) или Тамчы (Иссык-Куль) через проверенных водителей-партнёров.',
          deliveryType: 'partner',
          deliveryLabel: 'Через водителей-партнёров',
        },
        {
          number: '03',
          title: 'Организация транспорта',
          description:
            'Поиск и координация подходящего седана, внедорожника или минивэна через сторонних перевозчиков под задачи вашей поездки.',
          deliveryType: 'partner',
          deliveryLabel: 'Через сторонних перевозчиков',
        },
        {
          number: '04',
          title: 'Помощь с размещением в отелях',
          description:
            'Помощь в подборе отелей, гостевых домов или горных шале, а также координация приезда и заселения.',
          deliveryType: 'personal',
          deliveryLabel: 'Личная услуга гида',
        },
        {
          number: '05',
          title: 'Услуги персонального гида',
          description:
            'Сопровождение на русском и кыргызском языках, знакомство с достопримечательностями и культурой Кыргызстана.',
          deliveryType: 'personal',
          deliveryLabel: 'Личная услуга гида',
        },
        {
          number: '06',
          title: 'Индивидуальные туры',
          description:
            'Составление персональных маршрутов для индивидуальных путешественников, пар, семей и небольших групп.',
          deliveryType: 'personal',
          deliveryLabel: 'Личная услуга гида',
        },
        {
          number: '07',
          title: 'Поездки на горные курорты',
          description:
            'Организация выездов на горнолыжную базу «Каракол» и в «Ала-Тоо Резорт» с координацией горного трансфера.',
          deliveryType: 'combined',
          deliveryLabel: 'Гид + транспорт от партнёров',
        },
      ],
    },
    destinations: {
      eyebrow: 'Направления',
      title: 'Где озеро встречает вершины Тянь-Шаня',
      subtitle:
        'Откройте для себя горнолыжные склоны Каракола, горный курорт Ала-Тоо Резорт и природные жемчужины вокруг Иссык-Куля.',
      viewDestination: 'Подробнее',
      allDestinations: 'Все направления',
      backToDestinations: 'Ко всем направлениям',
      durationLabel: 'Рекомендуемая длительность',
      priceLabel: 'Стоимость',
      seasonLabel: 'Формат',
      excursionsTitle: 'Доступные экскурсии и поездки',
      resortInfoTitle: 'Сезонная и практическая информация',
      transportTitle: 'Организация транспорта',
      accommodationTitle: 'Помощь с размещением',
      highlightsTitle: 'Ключевые особенности',
      bookDestination: 'Запросить поездку',
      askWhatsapp: 'Спросить в WhatsApp',
      noFakeHoursNote:
        'Часы работы, сезонные тарифы на подъёмники и наличие мест зависят от сезона и уточняются гидом напрямую при запросе.',
      issykKulTownsTitle: 'Ключевые точки маршрута по Иссык-Кулю',
      issykKulTowns: [
        {
          name: 'Балыкчы',
          role: 'Западные ворота озера',
          desc: 'Место, где дорога из Бишкека открывает панораму бирюзового Иссык-Куля.',
        },
        {
          name: 'Чолпон-Ата',
          role: 'Северный берег и пляжи',
          desc: 'Солнечные песчаные пляжи, курортные зоны и древние петроглифы.',
        },
        {
          name: 'Каракол',
          role: 'Восточный горный центр',
          desc: 'База для поездок в высокие горы, деревянная архитектура и знаменитая местная кухня.',
        },
        {
          name: 'Джеты-Огуз',
          role: 'Долина красных скал',
          desc: 'Живописные скалы из красного песчаника, еловые леса и альпийские луга.',
        },
      ],
    },
    tours: {
      eyebrow: 'Индивидуальные маршруты',
      title: 'Экскурсии по Иссык-Кулю и из Бишкека',
      subtitle:
        'Каждый маршрут адаптируется под ваши даты, темп и состав группы. Точная стоимость рассчитывается после обсуждения деталей.',
      includedTitle: 'Что координируется',
      requestTour: 'Забронировать тур',
      durationLabel: 'Длительность',
      priceLabel: 'Стоимость',
      filterAll: 'Все туры',
    },
    about: {
      eyebrow: 'Ваш проводник по Кыргызстану',
      spokenLanguagesTitle: 'Языки, на которых говорит гид',
      languageTransparencyTitle: 'Информация о языках общения',
      languageTransparencyBody:
        'Сайт переведён на английский, русский и кыргызский языки для удобства зарубежных гостей. Личное общение и экскурсии гид ведёт на кыргызском и русском языках. Вы также можете писать на английском в WhatsApp — мы переведём сообщение и подробно ответим.',
      experienceTitle: 'Опыт и подход',
      expertiseTitle: 'Специализация',
      transportPolicyTitle: 'Важно о транспорте',
      transportPolicyBody:
        'У гида нет собственного автомобиля. Весь транспорт для трансферов и экскурсий организуется через надёжных водителей-партнёров.',
      planWithGuide: 'Спланировать поездку с гидом',
    },
    accommodation: {
      eyebrow: 'Размещение и гостеприимство',
      title: 'Помощь с выбором отелей и заселением',
      subtitle:
        'Поможем подобрать надёжное жильё в Бишкеке, Чолпон-Ате, Караколе или в горах и согласуем ваш приезд с администрацией.',
      howWeHelpTitle: 'Как мы помогаем с размещением',
      steps: [
        {
          num: '01',
          title: 'Пожелания и даты',
          body: 'Вы сообщаете даты, количество гостей, желаемый уровень комфорта и города маршрута.',
        },
        {
          num: '02',
          title: 'Подбор вариантов',
          body: 'Гид предлагает проверенные отели, уютные гостевые дома или горные шале под ваш бюджет.',
        },
        {
          num: '03',
          title: 'Координация заселения',
          body: 'Помогаем с коммуникацией на русском и кыргызском языках при заезде и встрече на месте.',
        },
      ],
      regionsTitle: 'Основные районы проживания',
      regions: [
        {
          name: 'Бишкек',
          options: 'Городские отели и бутик-гостиницы',
          note: 'Удобно для первой ночи после прилёта перед выездом на озеро.',
        },
        {
          name: 'Чолпон-Ата и северный берег',
          options: 'Пансионаты у воды и гостевые дома',
          note: 'Близость к пляжам и спокойный отдых на побережье.',
        },
        {
          name: 'Каракол и горные ущелья',
          options: 'Отели, горные шале и юрточные лагеря',
          note: 'Удобная база для горнолыжного курорта Каракол, Джеты-Огуза и Ала-Тоо.',
        },
      ],
      ctaTitle: 'Нужна помощь с подбором жилья?',
      ctaBody: 'Укажите ваши пожелания в заявке на поездку или напишите напрямую в WhatsApp.',
      ctaButton: 'Запросить помощь с отелем',
    },
    gallery: {
      eyebrow: 'Фотогалерея',
      title: 'Природа Иссык-Куля и культура Кыргызстана',
      subtitle: 'Панорамы озера, зимние склоны Каракола, горный курорт Ала-Тоо, красные скалы Джеты-Огуз и местные традиции.',
      categories: {
        all: 'Все фото',
        lake: 'Озеро Иссык-Куль',
        mountains: 'Горы и ущелья',
        resorts: 'Курорты',
        culture: 'Культура и быт',
        winter: 'Зимний отдых',
        summer: 'Лето и пляжи',
      },
      closeLightbox: 'Закрыть просмотр',
    },
    reviews: {
      eyebrow: 'Отзывы гостей',
      title: 'Впечатления путешественников',
      subtitle: 'Здесь публикуются только реальные отзывы гостей, добавленные владельцем сайта с их согласия.',
      emptyTitle: 'Раздел реальных отзывов открыт для публикаций',
      emptyBody:
        'Мы не размещаем вымышленные оценки и комментарии. Подлинные отзывы и разрешённые фотографии гостей добавляются гидом после завершения поездок.',
      emptyCta: 'Связаться в WhatsApp',
      verifiedLabel: 'Подтверждённый отзыв гостя',
    },
    booking: {
      eyebrow: 'Запрос на поездку',
      title: 'Спланируйте путешествие на Иссык-Куль',
      subtitle:
        'Заполните форму ниже — мы сформируем готовую заявку и откроем чат WhatsApp с вашим гидом.',
      confirmationNotice:
        'Важно: отправка формы создаёт предварительный запрос. Бронирование считается подтверждённым только после личного ответа и подтверждения гида в WhatsApp.',
      transportReminder:
        'Напоминание: транспорт организуется через сторонних водителей и транспортных партнёров с учётом ваших пожеланий.',
      languageReminder:
        'Напоминание: гид лично общается на кыргызском и русском языках.',
      fields: {
        fullName: 'Полное имя *',
        country: 'Страна *',
        whatsappNumber: 'Номер WhatsApp *',
        email: 'Электронная почта *',
        arrivalDate: 'Дата приезда *',
        departureDate: 'Дата отъезда *',
        guestsCount: 'Количество гостей *',
        pickupLocation: 'Место встречи *',
        destination: 'Направление *',
        accommodationNeeds: 'Пожелания по жилью',
        transportationNeeds: 'Пожелания по транспорту',
        preferredLanguage: 'Предпочитаемый язык *',
        message: 'Дополнительное сообщение',
      },
      placeholders: {
        fullName: 'Имя и фамилия',
        country: 'Например: Россия, Казахстан, Германия',
        whatsappNumber: '+...',
        email: 'you@example.com',
        pickupLocation: 'Аэропорт Манас, отель в Бишкеке, Тамчы...',
        accommodationNeeds: 'Отель, гостевой дом, шале или жильё уже выбрано',
        transportationNeeds: 'Седан, внедорожник 4WD или минивэн через партнёров',
        message: 'Расскажите об интересах, лыжных планах или задайте вопросы...',
      },
      pickupOptions: [
        'Международный аэропорт Манас (Бишкек)',
        'Отель / адрес в Бишкеке',
        'Аэропорт Тамчы (Иссык-Куль)',
        'Чолпон-Ата / Балыкчы',
        'Каракол',
        'Другое (укажите в сообщении)',
      ],
      destinationOptions: [
        'Природные туры по Иссык-Кулю (Джеты-Огуз, Чолпон-Ата, Каракол)',
        'Горнолыжная база Каракол',
        'Ала-Тоо Резорт',
        'Индивидуальный тур Бишкек — Иссык-Куль',
        'Только трансфер и помощь с размещением',
      ],
      languageOptions: ['Русский (язык гида)', 'Кыргызский (язык гида)', 'English (переписка в WhatsApp с переводом)'],
      submitButton: 'Сформировать заявку и перейти в WhatsApp',
      submitting: 'Подготовка заявки...',
      successTitle: 'Заявка сохранена — отправьте её в WhatsApp',
      successBody:
        'Текст вашей заявки готов. Нажмите кнопку ниже, чтобы отправить заполненное сообщение гиду в WhatsApp. Бронирование будет подтверждено только после личного ответа гида.',
      referenceLabel: 'Номер заявки',
      statusLabel: 'Статус',
      statusValue: 'Ожидает личного подтверждения гида',
      openWhatsappButton: 'Отправить заявку в WhatsApp',
      copyMessageButton: 'Скопировать текст',
      copiedLabel: 'Текст скопирован',
      submitAnother: 'Создать новую заявку',
      validationError: 'Пожалуйста, заполните все обязательные поля и проверьте даты и email.',
      depositButton: 'Оплатить депозит ${amount}',
      depositNote: 'Закрепите бронь депозитом ${amount} через Stripe. Остальная стоимость тура согласуется с гидом.',
      paymentVerifying: 'Проверяем оплату…',
      paymentSuccessTitle: 'Депозит получен — спасибо!',
      paymentSuccessBody: 'Депозит за бронирование оплачен. Гид свяжется с вами в WhatsApp или по email, чтобы подтвердить детали.',
      paymentPaidLabel: 'Депозит оплачен',
      paymentCancelled: 'Оплата отменена. Заявка сохранена — вы можете оплатить депозит позже или написать гиду в WhatsApp.',
      paymentNotCompleted: 'Не удалось подтвердить оплату. Если деньги списались, напишите гиду и укажите номер заявки.',
      backToBooking: 'Вернуться к форме',
      paymentUnavailable: 'Онлайн-оплата временно недоступна. Заявка сохранена — гид свяжется с вами.',
    },
    contact: {
      eyebrow: 'Прямая связь',
      title: 'Связаться с Discover Issyk-Kul',
      subtitle: 'Есть вопросы по экскурсиям, трансферу Бишкек — Иссык-Куль или отелям? Напишите нам напрямую.',
      brandLabel: 'Бренд',
      serviceAreaLabel: 'Регион работы',
      whatsappLabel: 'WhatsApp',
      spokenLanguagesLabel: 'Языки гида',
      spokenLanguagesValue: 'Кыргызский и русский',
      emailLabel: 'Email',
      instagramLabel: 'Instagram',
      notProvidedYet: 'Уточняйте через WhatsApp',
      directWhatsappCta: 'Написать в WhatsApp',
      formTitle: 'Отправить сообщение',
      formSubtitle: 'Оставьте вопрос в форме или сразу перейдите в WhatsApp.',
      nameLabel: 'Ваше имя *',
      contactDetailLabel: 'WhatsApp или Email *',
      subjectLabel: 'Тема',
      messageLabel: 'Сообщение *',
      sendButton: 'Отправить сообщение',
      sending: 'Отправка...',
      sentSuccess: 'Сообщение получено. Для быстрого ответа рекомендуем также написать в WhatsApp.',
    },
    whatsapp: {
      floatingLabel: 'WhatsApp',
      prefilledMessage:
        'Здравствуйте! Я нашёл ваш сайт Discover Issyk-Kul. Хотел бы узнать подробнее о турах и услугах.',
    },
    chatbot: {
      launcherLabel: 'Помощник',
      title: 'Помощник по Иссык-Кулю',
      subtitle: 'Вопросы о маршрутах, транспорте и жилье',
      welcomeMessage:
        'Здравствуйте! Я помогу вам с информацией о турах по Иссык-Кулю, поездках на базу Каракол и в Ала-Тоо Резорт, организации транспорта через партнёров и подборе жилья. Чем могу помочь?',
      inputPlaceholder: 'Задайте вопрос на русском, кыргызском или английском...',
      sendLabel: 'Отправить',
      clearLabel: 'Очистить',
      closeLabel: 'Закрыть чат',
      thinkingLabel: 'Печатает...',
      planTripCta: 'Форма заявки',
      whatsappCta: 'Написать гиду',
      quickQuestions: [
        'Как организован трансфер из Бишкека?',
        'Расскажите о поездке в Каракол',
        'На каких языках говорит гид?',
        'Как отправить заявку на тур?',
      ],
    },
    footer: {
      navigationTitle: 'Разделы',
      destinationsTitle: 'Направления',
      contactTitle: 'Контакты',
      transportDisclosure:
        'Информация о транспорте: гид не владеет собственным автомобилем и организует поездки через сторонних водителей и транспортных партнёров.',
      languageDisclosure:
        'Языки сопровождения: кыргызский и русский. Зарубежные гости могут писать сообщения на английском через WhatsApp.',
      ownerStudioLink: 'Кабинет владельца',
      copyright: 'Все права защищены.',
    },
    seo: {
      home: {
        title: 'DISCOVER ISSYK-KUL – Частный гид Иссык-Куль и Бишкек',
        description:
          'Частный гид на Иссык-Куле и в Бишкеке. Экскурсии по Иссык-Кулю, трансфер Бишкек — Иссык-Куль, горнолыжная база Каракол и Ала-Тоо Резорт.',
      },
      about: {
        title: 'О гиде – DISCOVER ISSYK-KUL Гид на Иссык-Куле',
        description:
          'Познакомьтесь с вашим местным гидом на Иссык-Куле и в Бишкеке. Общение на русском и кыргызском языках, встреча гостей и помощь с жильём.',
      },
      tours: {
        title: 'Туры и экскурсии по Иссык-Кулю | DISCOVER ISSYK-KUL',
        description:
          'Индивидуальные экскурсии по Иссык-Кулю из Бишкека, поездки на горнолыжную базу Каракол и в Ала-Тоо Резорт с организацией транспорта.',
      },
      destinations: {
        title: 'Направления – Каракол, Ала-Тоо Резорт и Иссык-Куль',
        description:
          'Каракол горнолыжная база, Ала-Тоо Резорт, Джеты-Огуз, Чолпон-Ата и Балыкчы с местным гидом.',
      },
      karakol: {
        title: 'Каракол горнолыжная база – Туры и трансфер | DISCOVER ISSYK-KUL',
        description:
          'Организация зимнего отдыха на горнолыжной базе Каракол: трансфер через партнёров из Бишкека и с Иссык-Куля, помощь с размещением.',
      },
      alatoo: {
        title: 'Ала-Тоо Резорт – Горный отдых и туры | DISCOVER ISSYK-KUL',
        description:
          'Поездки в Ала-Тоо Резорт в Кыргызстане: помощь с заселением, горные прогулки и координация трансфера.',
      },
      issykkul: {
        title: 'Экскурсии по Иссык-Кулю – Джеты-Огуз, Чолпон-Ата, Каракол',
        description:
          'Природные и культурные туры вокруг озера Иссык-Куль: Джеты-Огуз, Чолпон-Ата, Балыкчы, Каракол и пляжи озера.',
      },
      accommodation: {
        title: 'Помощь с отелями на Иссык-Куле и в Бишкеке | DISCOVER ISSYK-KUL',
        description:
          'Подбор отелей, гостевых домов и шале на Иссык-Куле и в Бишкеке с поддержкой при заселении.',
      },
      gallery: {
        title: 'Галерея – Фото Иссык-Куля, Каракола и культуры Кыргызстана',
        description:
          'Фотографии озера Иссык-Куль, горнолыжной базы Каракол, Ала-Тоо Резорт, ущелья Джеты-Огуз и традиционного гостеприимства.',
      },
      contact: {
        title: 'Контакты и WhatsApp +996702155157 | DISCOVER ISSYK-KUL',
        description:
          'Свяжитесь с гидом на Иссык-Куле через WhatsApp (+996702155157) для организации трансфера Бишкек — Иссык-Куль и туров.',
      },
      book: {
        title: 'Заявка на тур по Кыргызстану | DISCOVER ISSYK-KUL',
        description:
          'Оставьте заявку на экскурсию по Иссык-Кулю, трансфер из аэропорта или поездку в Каракол и отправьте её в WhatsApp.',
      },
    },
  },
  kg: {
    brandTagline: 'Кыргызстанды жергиликтүү гид менен тааныңыз.',
    nav: {
      home: 'Башкы бет',
      about: 'Гид жөнүндө',
      tours: 'Турлар',
      destinations: 'Багыттар',
      accommodation: 'Жатакана',
      gallery: 'Галерея',
      contact: 'Байланыш',
      bookNow: 'Буйрутма',
      menu: 'Меню',
      close: 'Жабуу',
    },
    hero: {
      locationNote: 'Бишкек жана Ысык-Көл аймагы, Кыргызстан',
      headline: 'Ысык-Көлдүн кереметин биз менен ачыңыз',
      subtitle:
        'Жергиликтүү гид менен Кыргызстанды тааныңыз. Конокторду тосуп алуу, транспорт уюштуруу жана эс алууну пландаштырууга жардам.',
      exploreTours: 'Турларды көрүү',
      planTrip: 'Сапарды пландаштыруу',
      contactWhatsapp: 'WhatsApp аркылуу байланышуу',
      trustLanguagesLabel: 'Гиддин тилдери',
      trustLanguagesValue: 'Кыргыз жана орус тилдери',
      trustTransportLabel: 'Транспорт',
      trustTransportValue: 'Өнөктөш айдоочулар аркылуу',
      trustAreaLabel: 'Кызмат аймагы',
      trustAreaValue: 'Бишкек жана Ысык-Көл',
      trustBookingLabel: 'Тастыктоо',
      trustBookingValue: 'WhatsApp аркылуу жеке жооп',
    },
    services: {
      eyebrow: 'Биздин кызматтар',
      title: 'Жеке гид коштоосу жана сапарды уюштуруу',
      intro:
        'Биз бардык шарттарды ачык көрсөтөбүз: кайсы кызматтарды гид өзү аткарарын, кайсылар өнөктөштөр аркылуу уюштуруларын төмөндөн көрө аласыз.',
      legendPersonal: 'Гиддин жеке кызматы',
      legendPartner: 'Өнөктөштөр аркылуу уюштурулат',
      transportNoticeTitle: 'Транспорт боюнча маанилүү маалымат',
      transportNoticeBody:
        'Гиддин жеке менчик унаасы жок. Коноктордун санына, мезгилге жана багытка жараша гид ишенимдүү өнөктөш айдоочулар жана транспорт кызматтары аркылуу ылайыктуу унаа таап уюштурат.',
      items: [
        {
          number: '01',
          title: 'Конокторду тосуп алуу',
          description: 'Бишкек шаарында же Ысык-Көл аймагында конокторду жеке тосуп алуу.',
          deliveryType: 'personal',
          deliveryLabel: 'Гиддин жеке кызматы',
        },
        {
          number: '02',
          title: 'Аэропорттон тосуп алуу',
          description:
            '«Манас» (Бишкек) же Тамчы (Ысык-Көл) аэропортторунан өнөктөш айдоочулар аркылуу тосуп алууну уюштуруу.',
          deliveryType: 'partner',
          deliveryLabel: 'Өнөктөш айдоочулар аркылуу',
        },
        {
          number: '03',
          title: 'Транспорт уюштуруу',
          description:
            'Сапарыңыздын талабына жараша өнөктөш ташуучулардан жеңил унаа, жол тандабас же минивэн таап координациялоо.',
          deliveryType: 'partner',
          deliveryLabel: 'Өнөктөш ташуучулар аркылуу',
        },
        {
          number: '04',
          title: 'Мейманканага жайгашууга жардам',
          description:
            'Мейманкана, конок үйү же тоо шалесин тандоого көмөктөшүү жана келгенде жайгашууну уюштуруу.',
          deliveryType: 'personal',
          deliveryLabel: 'Гиддин жеке кызматы',
        },
        {
          number: '05',
          title: 'Жеке гид кызматы',
          description:
            'Кыргыз жана орус тилдеринде жергиликтүү кооз жайларды көрсөтүү жана кыргыз маданияты менен тааныштыруу.',
          deliveryType: 'personal',
          deliveryLabel: 'Гиддин жеке кызматы',
        },
        {
          number: '06',
          title: 'Жеке турлар',
          description:
            'Жеке саякатчылар, жубайлар, үй-бүлөлөр жана топтор үчүн ыңгайлуу жеке маршруттарды түзүү.',
          deliveryType: 'personal',
          deliveryLabel: 'Гиддин жеке кызматы',
        },
        {
          number: '07',
          title: 'Тоо курортторуна турлар',
          description:
            'Каракол лыжа базасына жана Ала-Тоо Резортко сапарларды уюштуруу жана тоо транспортун координациялоо.',
          deliveryType: 'combined',
          deliveryLabel: 'Гид + өнөктөш транспорт',
        },
      ],
    },
    destinations: {
      eyebrow: 'Багыттар',
      title: 'Ысык-Көл жана Тянь-Шань берметтери',
      subtitle:
        'Каракол лыжа базасын, Ала-Тоо Резортту жана Ысык-Көлдүн тегерегиндеги кооз жерлерди изилдеңиз.',
      viewDestination: 'Толук маалымат',
      allDestinations: 'Бардык багыттар',
      backToDestinations: 'Багыттарга кайтуу',
      durationLabel: 'Сунушталган мөөнөт',
      priceLabel: 'Баасы',
      seasonLabel: 'Багыт',
      excursionsTitle: 'Сунушталган экскурсиялар',
      resortInfoTitle: 'Мезгилдик жана пайдалуу маалымат',
      transportTitle: 'Транспорт уюштуруу',
      accommodationTitle: 'Жатакана боюнча жардам',
      highlightsTitle: 'Негизги өзгөчөлүктөр',
      bookDestination: 'Бул багытка суроо жөнөтүү',
      askWhatsapp: 'WhatsApp аркылуу суроо',
      noFakeHoursNote:
        'Иштөө убактысы, мезгилдик баалар жана бош орундар аба ырайына жана мезгилге жараша болот; суроо-талап келгенде гид жергиликтүү жайлардан тактап берет.',
      issykKulTownsTitle: 'Ысык-Көл багытындагы негизги жайлар',
      issykKulTowns: [
        {
          name: 'Балыкчы',
          role: 'Көлдүн батыш дарбазасы',
          desc: 'Бишкектен келген жол Ысык-Көлдүн кенен жээгине ачылган жер.',
        },
        {
          name: 'Чолпон-Ата',
          role: 'Түндүк жээк жана пляждар',
          desc: 'Күнөстүү кумдуу жээктер, эс алуу жайлары жана ачык асман алдындагы петроглифтер.',
        },
        {
          name: 'Каракол',
          role: 'Чыгыш тоо борбору',
          desc: 'Бийик тоолорго чыгуунун башаты, тарыхый имараттар жана даамдуу улуттук ашкана.',
        },
        {
          name: 'Жети-Өгүз',
          role: 'Кызыл аскалар өрөөнү',
          desc: 'Атактуу кызыл аскалар, карагай токойлору жана жайлоолор.',
        },
      ],
    },
    tours: {
      eyebrow: 'Жеке маршруттар',
      title: 'Бишкек жана Ысык-Көл боюнча турлар',
      subtitle:
        'Ар бир сапар сиздин датаңызга, убактыңызга жана тобуңузга ылайык түзүлөт. Так баа макулдашуудан кийин айтылат.',
      includedTitle: 'Эмнелер уюштурулат',
      requestTour: 'Турду брондоо',
      durationLabel: 'Мөөнөтү',
      priceLabel: 'Баасы',
      filterAll: 'Бардык турлар',
    },
    about: {
      eyebrow: 'Жергиликтүү гид',
      spokenLanguagesTitle: 'Гид сүйлөгөн тилдер',
      languageTransparencyTitle: 'Эл аралык коноктор үчүн тил маалыматы',
      languageTransparencyBody:
        'Бул сайт чет элдик конокторго ыңгайлуу болушу үчүн англис, орус жана кыргыз тилдеринде жасалган. Гид жеке өзү кыргыз жана орус тилдеринде сүйлөйт. WhatsApp аркылуу англисче жазсаңыз болот — каттарды которуп так жооп беребиз.',
      experienceTitle: 'Тажрыйба',
      expertiseTitle: 'Негизги багыттар',
      transportPolicyTitle: 'Транспорт боюнча эскертүү',
      transportPolicyBody:
        'Гиддин жеке унаасы жок. Бардык жол жүрүү кызматтары ишенимдүү өнөктөш айдоочулар аркылуу уюштурулат.',
      planWithGuide: 'Гид менен сапар пландаштыруу',
    },
    accommodation: {
      eyebrow: 'Жайгашуу жана меймандостук',
      title: 'Мейманкана жана конок үйлөрүн тандоого жардам',
      subtitle:
        'Бишкекте, Чолпон-Атада, Караколдо же тоо курортторунун жанында ыңгайлуу жатакана табууга жана жайгашууга жардам беребиз.',
      howWeHelpTitle: 'Жайгашууга кантип жардам беребиз',
      steps: [
        {
          num: '01',
          title: 'Талаптарды тактоо',
          body: 'Сапар датасын, коноктордун санын жана каалаган шарттарды бөлүшөсүз.',
        },
        {
          num: '02',
          title: 'Ылайыктуу жай тандоо',
          body: 'Гид бюджетиңизге ылайык мейманкана, конок үйү же тоо шалесин сунуштайт.',
        },
        {
          num: '03',
          title: 'Тосуп алуу жана жайгаштыруу',
          body: 'Кабыл алуучу тарап менен кыргыз жана орус тилдеринде байланышып, жайгашууну жеңилдетет.',
        },
      ],
      regionsTitle: 'Негизги жашай турган аймактар',
      regions: [
        {
          name: 'Бишкек',
          options: 'Шаардык мейманканалар жана бутик-отелдер',
          note: 'Учуп келгенден кийин Ысык-Көлгө чыгар алдында эс алууга ыңгайлуу.',
        },
        {
          name: 'Чолпон-Ата жана түндүк жээк',
          options: 'Көл жээгиндеги пансионаттар жана конок үйлөрү',
          note: 'Пляждарга жакын, жайкы эс алуу үчүн эң ыңгайлуу.',
        },
        {
          name: 'Каракол жана тоо өрөөндөрү',
          options: 'Мейманканалар, тоо шалелери жана боз үйлөр',
          note: 'Каракол лыжа базасы, Жети-Өгүз жана Ала-Тоого барууга ыңгайлуу.',
        },
      ],
      ctaTitle: 'Жатакана тандоодо жардам керекпи?',
      ctaBody: 'Датаңызды жана каалооңузду буйрутма формасы же WhatsApp аркылуу жөнөтүңүз.',
      ctaButton: 'Жатакана боюнча суроо',
    },
    gallery: {
      eyebrow: 'Сүрөт галереясы',
      title: 'Ысык-Көл жана Кыргызстан көз ирмемдери',
      subtitle: 'Көл жээги, Караколдун кышкы тоолору, Ала-Тоо Резорт, Жети-Өгүз жана улуттук меймандостук.',
      categories: {
        all: 'Баары',
        lake: 'Ысык-Көл',
        mountains: 'Тоолор жана өрөөндөр',
        resorts: 'Курорттор',
        culture: 'Кыргыз маданияты',
        winter: 'Кышкы туризм',
        summer: 'Жайкы эс алуу',
      },
      closeLightbox: 'Сүрөттү жабуу',
    },
    reviews: {
      eyebrow: 'Коноктордун пикири',
      title: 'Саякатчылардын ой-пикирлери',
      subtitle: 'Бул жерде гид тарабынан уруксат менен жарыяланган чыныгы пикирлер гана көрсөтүлөт.',
      emptyTitle: 'Чыныгы пикирлер жакында жарыяланат',
      emptyBody:
        'Биз жасалма пикирлерди жарыялабайбыз. Коноктордун уруксаты менен берилген чыныгы пикирлери жана сүрөттөрү сайттын ээси тарабынан кошулат.',
      emptyCta: 'WhatsApp аркылуу жазуу',
      verifiedLabel: 'Тастыкталган пикир',
    },
    booking: {
      eyebrow: 'Сапар буйрутмасы',
      title: 'Ысык-Көл сапарыңызды пландаштырыңыз',
      subtitle:
        'Төмөнкү форманы толтуруңуз — маалыматтар даярдалып, WhatsApp аркылуу гидге жөнөтүлөт.',
      confirmationNotice:
        'Маанилүү: форманы жөнөтүү алдын ала суроо-талап болуп саналат. Гид WhatsApp аркылуу жеке тастыктагандан кийин гана буйрутма бекитилет.',
      transportReminder:
        'Эскертүү: транспорт сиздин талабыңызга жараша өнөктөш айдоочулар аркылуу уюштурулат.',
      languageReminder:
        'Эскертүү: гид кыргыз жана орус тилдеринде сүйлөйт.',
      fields: {
        fullName: 'Толук аты-жөнүңүз *',
        country: 'Өлкө *',
        whatsappNumber: 'WhatsApp номериңиз *',
        email: 'Электрондук почта *',
        arrivalDate: 'Келүү күнү *',
        departureDate: 'Кетүү күнү *',
        guestsCount: 'Коноктордун саны *',
        pickupLocation: 'Тосуп алуу жери *',
        destination: 'Багыт *',
        accommodationNeeds: 'Жатакана боюнча каалоолор',
        transportationNeeds: 'Транспорт боюнча каалоолор',
        preferredLanguage: 'Ыңгайлуу тил *',
        message: 'Кошумча билдирүү',
      },
      placeholders: {
        fullName: 'Аты-жөнүңүз',
        country: 'Мисалы: Кыргызстан, Казакстан, Германия',
        whatsappNumber: '+...',
        email: 'you@example.com',
        pickupLocation: 'Манас аэропорту, Бишкек мейманканасы, Тамчы...',
        accommodationNeeds: 'Мейманкана, конок үйү, шале же орун бар',
        transportationNeeds: 'Жеңил унаа, 4WD же минивэн өнөктөштөрдөн',
        message: 'Сапар тууралуу суроолоруңузду же каалоолоруңузду жазыңыз...',
      },
      pickupOptions: [
        'Манас эл аралык аэропорту (Бишкек)',
        'Бишкек шаарындагы мейманкана / дарек',
        'Тамчы аэропорту (Ысык-Көл)',
        'Чолпон-Ата / Балыкчы',
        'Каракол',
        'Башка (билдирүүдө жазыңыз)',
      ],
      destinationOptions: [
        'Ысык-Көл табият турлары (Жети-Өгүз, Чолпон-Ата, Каракол)',
        'Каракол лыжа базасы',
        'Ала-Тоо Резорт',
        'Бишкек — Ысык-Көл жеке көп күндүк тур',
        'Аэропорттон тосуп алуу жана жатакана жардамы',
      ],
      languageOptions: ['Кыргыз тили (гид тили)', 'Орус тили (гид тили)', 'English (WhatsApp жазуу түрүндө)'],
      submitButton: 'Суроо-талап түзүү жана WhatsApp ачуу',
      submitting: 'Даярдалууда...',
      successTitle: 'Суроо-талап сакталды — WhatsApp аркылуу жөнөтүңүз',
      successBody:
        'Маалыматтар даярдалды. Төмөнкү баскычты басып, гидге WhatsApp аркылуу жөнөтүңүз. Гид жеке тастыктамайынча буйрутма бекитилди деп эсептелбейт.',
      referenceLabel: 'Суроо номери',
      statusLabel: 'Учурдагы абалы',
      statusValue: 'Гиддин жеке тастыктоосун күтүүдө',
      openWhatsappButton: 'WhatsApp аркылуу жөнөтүү',
      copyMessageButton: 'Текстти көчүрүү',
      copiedLabel: 'Көчүрүлдү',
      submitAnother: 'Дагы суроо жөнөтүү',
      validationError: 'Бардык милдеттүү талааларды туура толтуруңуз.',
      depositButton: '${amount} депозит төлөө',
      depositNote: 'Брондооңузду Stripe аркылуу ${amount} депозит менен бекитиңиз. Турдун калган баасы гид менен макулдашылат.',
      paymentVerifying: 'Төлөм текшерилүүдө…',
      paymentSuccessTitle: 'Депозит алынды — рахмат!',
      paymentSuccessBody: 'Брондоо депозити төлөндү. Гид деталдарды тактоо үчүн WhatsApp же email аркылуу байланышат.',
      paymentPaidLabel: 'Депозит төлөндү',
      paymentCancelled: 'Төлөм жокко чыгарылды. Арызыңыз сакталды — депозитти кийинчерээк төлөсөңүз же гидге WhatsApp аркылуу жазсаңыз болот.',
      paymentNotCompleted: 'Төлөмдү ырастай алган жокпуз. Акча чегерилген болсо, арыз номерин көрсөтүп гидге жазыңыз.',
      backToBooking: 'Формага кайтуу',
      paymentUnavailable: 'Онлайн төлөм убактылуу жеткиликсиз. Арызыңыз сакталды — гид сиз менен байланышат.',
    },
    contact: {
      eyebrow: 'Түз байланыш',
      title: 'Discover Issyk-Kul менен байланышыңыз',
      subtitle: 'Ысык-Көлгө турлар, транспорт же жатакана боюнча суроолоруңуз барбы? Түз жазыңыз.',
      brandLabel: 'Аталышы',
      serviceAreaLabel: 'Кызмат аймагы',
      whatsappLabel: 'WhatsApp түз номери',
      spokenLanguagesLabel: 'Гиддин тилдери',
      spokenLanguagesValue: 'Кыргыз жана орус тилдери',
      emailLabel: 'Электрондук почта',
      instagramLabel: 'Instagram',
      notProvidedYet: 'WhatsApp аркылуу тактаңыз',
      directWhatsappCta: 'WhatsApp аркылуу жазуу',
      formTitle: 'Билдирүү калтыруу',
      formSubtitle: 'Сурооңузду жазыңыз же тез жооп алуу үчүн WhatsApp аркылуу кайрылыңыз.',
      nameLabel: 'Атыңыз *',
      contactDetailLabel: 'WhatsApp же Email *',
      subjectLabel: 'Тема',
      messageLabel: 'Билдирүү *',
      sendButton: 'Жөнөтүү',
      sending: 'Жөнөтүлүүдө...',
      sentSuccess: 'Билдирүүңүз кабыл алынды. Тез жооп үчүн WhatsApp аркылуу да жазсаңыз болот.',
    },
    whatsapp: {
      floatingLabel: 'WhatsApp',
      prefilledMessage:
        'Саламатсызбы! Discover Issyk-Kul сайтыңызды көрдүм. Турлар жана кызматтар тууралуу маалымат алгым келет.',
    },
    chatbot: {
      launcherLabel: 'Чат-бот',
      title: 'Ысык-Көл саякат жардамчысы',
      subtitle: 'Турлар, транспорт жана жатакана боюнча суроолор',
      welcomeMessage:
        'Саламатсызбы! Мен сизге Ысык-Көл, Каракол лыжа базасы, Ала-Тоо Резорт турлары, өнөктөш транспорт уюштуруу жана мейманкана тандоо тууралуу маалымат бере алам. Кайсы багыт боюнча сурооңуз бар?',
      inputPlaceholder: 'Кыргыз, орус же англис тилинде суроо бериңиз...',
      sendLabel: 'Жөнөтүү',
      clearLabel: 'Тазалоо',
      closeLabel: 'Чатты жабуу',
      thinkingLabel: 'Жооп даярдалууда...',
      planTripCta: 'Буйрутма формасы',
      whatsappCta: 'WhatsApp гид',
      quickQuestions: [
        'Бишкектен транспорт кантип уюштурулат?',
        'Каракол лыжа базасы тууралуу айтып бериңиз',
        'Гид кайсы тилдерде сүйлөйт?',
        'Турду кантип буйрутма кылсам болот?',
      ],
    },
    footer: {
      navigationTitle: 'Бөлүмдөр',
      destinationsTitle: 'Багыттар',
      contactTitle: 'Байланыш',
      transportDisclosure:
        'Транспорт маалыматы: гиддин жеке унаасы жок, унаалар өнөктөш айдоочулар аркылуу уюштурулат.',
      languageDisclosure:
        'Тил маалыматы: экскурсиялар кыргыз жана орус тилдеринде өткөрүлөт. Англис тилиндеги каттар WhatsApp аркылуу кабыл алынат.',
      ownerStudioLink: 'Ээсинин панели',
      copyright: 'Бардык укуктар корголгон.',
    },
    seo: {
      home: {
        title: 'DISCOVER ISSYK-KUL – Ысык-Көл гид жана экскурсиялар',
        description:
          'Ысык-Көлгө тур, Ысык-Көл гид, Каракол лыжа базасы, Ала-Тоо Резорт жана Бишкектен Ысык-Көлгө саякат уюштуруу.',
      },
      about: {
        title: 'Гид жөнүндө – DISCOVER ISSYK-KUL',
        description:
          'Бишкек жана Ысык-Көл боюнча кыргыз жана орус тилдеринде сүйлөгөн жергиликтүү гид тууралуу маалымат.',
      },
      tours: {
        title: 'Ысык-Көлгө турлар жана экскурсиялар | DISCOVER ISSYK-KUL',
        description:
          'Бишкектен Ысык-Көлгө саякат, Ысык-Көл боюнча экскурсия жана тоо курортторуна жеке турлар.',
      },
      destinations: {
        title: 'Багыттар – Каракол лыжа базасы, Ала-Тоо Резорт, Ысык-Көл',
        description:
          'Каракол лыжа базасы, Ала-Тоо Резорт, Жети-Өгүз, Чолпон-Ата жана Балыкчы багыттары.',
      },
      karakol: {
        title: 'Каракол лыжа базасы – Кышкы турлар | DISCOVER ISSYK-KUL',
        description:
          'Каракол лыжа базасына Бишкектен же Ысык-Көлдөн транспорт уюштуруу жана гид кызматы.',
      },
      alatoo: {
        title: 'Ала-Тоо Резорт – Тоо эс алуусу | DISCOVER ISSYK-KUL',
        description:
          'Ала-Тоо Резортко сапар: жатаканага жайгашууга жардам жана өнөктөш транспорт уюштуруу.',
      },
      issykkul: {
        title: 'Ысык-Көл боюнча экскурсия – Жети-Өгүз, Чолпон-Ата, Каракол',
        description:
          'Ысык-Көл жээги, Жети-Өгүз, Чолпон-Ата, Балыкчы жана Каракол боюнча табият жана маданият турлары.',
      },
      accommodation: {
        title: 'Мейманканага жайгашууга жардам | DISCOVER ISSYK-KUL',
        description:
          'Бишкек жана Ысык-Көлдө мейманкана, конок үйү же тоо шалесин тандоого көмөктөшүү.',
      },
      gallery: {
        title: 'Галерея – Ысык-Көл, Каракол, Ала-Тоо сүрөттөрү',
        description:
          'Ысык-Көл, Каракол лыжа базасы, Жети-Өгүз жана кыргыз маданиятынын сүрөттөрү.',
      },
      contact: {
        title: 'Байланыш – WhatsApp +996702155157 | DISCOVER ISSYK-KUL',
        description:
          'Ысык-Көл гиди менен WhatsApp (+996702155157) аркылуу байланышыңыз.',
      },
      book: {
        title: 'Сапарды пландаштыруу | DISCOVER ISSYK-KUL',
        description:
          'Ысык-Көлгө тур буйрутмасын толтуруп, WhatsApp аркылуу гидге жөнөтүңүз.',
      },
    },
  },
};
