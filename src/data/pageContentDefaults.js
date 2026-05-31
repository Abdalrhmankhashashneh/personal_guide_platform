export const pageContentDefaults = {
  landing: {
    hero: {
      image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=75',
      eyebrow: tr('Private trips by one guide', 'رحلات خاصة من مرشد واحد', 'Private Reisen von einem Guide'),
      title: tr('Personal travel plans, guided with a human touch', 'برامج سفر شخصية بإرشاد إنساني واضح', 'Persönliche Reisepläne mit echter Begleitung'),
      subtitle: tr(
        'Explore curated personal trips from an independent guide. Each itinerary is prepared for small groups and guests who want thoughtful routes, local context, and a clear day-by-day plan.',
        'استكشف رحلات شخصية منسّقة من مرشد مستقل. كل برنامج مُعد للمجموعات الصغيرة والضيوف الذين يريدون مسارات مدروسة وسياقاً محلياً وخطة يومية واضحة.',
        'Entdecke kuratierte private Reisen eines unabhängigen Guides. Jeder Reiseplan ist für kleine Gruppen und Gäste gedacht, die klare Routen, lokalen Kontext und einen Tagesplan möchten.'
      ),
      primaryCta: tr('View available trips', 'عرض الرحلات المتاحة', 'Verfügbare Reisen ansehen'),
      secondaryCta: tr('Meet the guide', 'تعرّف على المرشد', 'Guide kennenlernen'),
    },
    guide: {
      image: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=75',
      eyebrow: tr('Your personal guide', 'مرشدك الشخصي', 'Dein persönlicher Guide'),
      title: tr('One guide, a focused collection of trips', 'مرشد واحد ومجموعة رحلات مركّزة', 'Ein Guide, eine fokussierte Auswahl an Reisen'),
      body: tr(
        "This site presents a single guide's available private itineraries. Browse the trips, open the route details, and see what each journey feels like before choosing the experience that fits you.",
        'هذا الموقع يعرض الرحلات الخاصة المتاحة لمرشد واحد. تصفح الرحلات، وافتح تفاصيل المسار، وشاهد إحساس كل رحلة قبل اختيار التجربة المناسبة لك.',
        'Diese Seite zeigt die verfügbaren privaten Reisepläne eines einzelnen Guides. Durchsuche die Reisen, öffne die Routendetails und bekomme ein Gefühl für jede Reise, bevor du dich entscheidest.'
      ),
    },
    stats: [
      { icon: 'pi pi-map-marker', value: tr('4', '4', '4'), label: tr('Available trips', 'رحلات متاحة', 'Verfügbare Reisen') },
      { icon: 'pi pi-language', value: tr('3', '3', '3'), label: tr('Languages', 'لغات', 'Sprachen') },
      { icon: 'pi pi-star', value: tr('Private', 'خاص', 'Privat'), label: tr('Guide style', 'أسلوب الإرشاد', 'Guide-Stil') },
    ],
    featuredTrips: {
      eyebrow: tr('Featured trips', 'رحلات مميزة', 'Ausgewählte Reisen'),
      title: tr('Start with a route that already has a rhythm', 'ابدأ بمسار له إيقاع واضح', 'Beginne mit einer Route, die bereits Rhythmus hat'),
      linkLabel: tr('See all trips', 'عرض كل الرحلات', 'Alle Reisen ansehen'),
      count: 3,
    },
  },
  about: {
    hero: {
      image: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1400&q=75',
      eyebrow: tr('About the guide', 'عن المرشد', 'Über den Guide'),
      title: tr("Travel planning shaped by one guide's eye", 'تخطيط سفر بلمسة مرشد واحد', 'Reiseplanung mit dem Blick eines einzelnen Guides'),
      subtitle: tr(
        'Personal Guide is built around a single independent guide who designs private trips with clear routes, considered pacing, and local context.',
        'المرشد الشخصي مبني حول مرشد مستقل واحد يصمم رحلات خاصة بمسارات واضحة وإيقاع مدروس وسياق محلي.',
        'Personal Guide dreht sich um einen unabhängigen Guide, der private Reisen mit klaren Routen, gutem Tempo und lokalem Kontext gestaltet.'
      ),
      primaryCta: tr('View available trips', 'عرض الرحلات المتاحة', 'Verfügbare Reisen ansehen'),
    },
    contact: {
      label: tr('Contact the guide', 'تواصل مع المرشد', 'Guide kontaktieren'),
      email: 'guide@example.com',
      subject: '',
      body: '',
    },
    story: {
      eyebrow: tr('How it works', 'كيف تعمل التجربة', 'So funktioniert es'),
      title: tr('Small-scale trips, prepared with attention', 'رحلات صغيرة بتفاصيل مدروسة', 'Kleine Reisen, aufmerksam vorbereitet'),
      paragraphs: [
        tr(
          'Each itinerary starts as a route the guide would be proud to walk through with a guest: not too rushed, not too generic, and always clear about what happens next.',
          'كل برنامج يبدأ كمسار يفتخر المرشد بمرافقته مع الضيف: غير مستعجل، وغير عام، وواضح دائماً في ما سيحدث بعد ذلك.',
          'Jeder Reiseplan beginnt als Route, die der Guide gern mit einem Gast erleben würde: nicht gehetzt, nicht beliebig und immer klar im nächsten Schritt.'
        ),
        tr(
          'The available trips are presented here so guests can browse before booking, understand the rhythm of each journey, and open the details page whenever they want the full day-by-day view.',
          'تُعرض الرحلات المتاحة هنا حتى يستطيع الضيوف تصفحها قبل الحجز، وفهم إيقاع كل رحلة، وفتح صفحة التفاصيل عند الحاجة إلى العرض الكامل يوماً بيوم.',
          'Die verfügbaren Reisen werden hier gezeigt, damit Gäste vorab stöbern, den Rhythmus jeder Reise verstehen und bei Bedarf die vollständige Tagesansicht öffnen können.'
        ),
      ],
    },
    values: {
      eyebrow: tr('Guiding style', 'أسلوب الإرشاد', 'Guide-Stil'),
      title: tr('What makes the experience personal', 'ما الذي يجعل التجربة شخصية', 'Was die Erfahrung persönlich macht'),
      items: [
        { icon: 'pi pi-map', title: tr('Local context', 'سياق محلي', 'Lokaler Kontext'), body: tr('Stops are chosen for meaning, timing, and how they fit into the wider story of the place.', 'يتم اختيار المحطات حسب معناها وتوقيتها وكيف تخدم القصة الأوسع للمكان.', 'Stopps werden nach Bedeutung, Timing und ihrem Platz in der Geschichte des Ortes ausgewählt.') },
        { icon: 'pi pi-clock', title: tr('Comfortable pacing', 'إيقاع مريح', 'Angenehmes Tempo'), body: tr('The routes leave room to arrive, look around, ask questions, and enjoy the trip without feeling rushed.', 'تترك المسارات مساحة للوصول، والنظر حولك، وطرح الأسئلة، والاستمتاع بالرحلة دون استعجال.', 'Die Routen lassen Raum zum Ankommen, Umschauen, Fragenstellen und Genießen.') },
        { icon: 'pi pi-comments', title: tr('Clear communication', 'تواصل واضح', 'Klare Kommunikation'), body: tr('Guests can preview routes, maps, times, and notes before stepping into the journey.', 'يمكن للضيوف معاينة المسارات والخرائط والأوقات والملاحظات قبل بدء الرحلة.', 'Gäste können Routen, Karten, Zeiten und Hinweise ansehen, bevor die Reise beginnt.') },
      ],
    },
    cta: {
      eyebrow: tr('Available trips', 'الرحلات المتاحة', 'Verfügbare Reisen'),
      title: tr("Browse the guide's current private itineraries", 'تصفح البرامج الخاصة الحالية للمرشد', 'Durchsuche die aktuellen privaten Reisepläne des Guides'),
      body: tr('Open any trip to view the itinerary details page and explore the journey structure.', 'افتح أي رحلة لعرض صفحة تفاصيل البرنامج واستكشاف هيكل الرحلة.', 'Öffne eine Reise, um die Detailseite zu sehen und den Aufbau der Route zu erkunden.'),
      buttonLabel: tr('See all trips', 'عرض كل الرحلات', 'Alle Reisen ansehen'),
    },
  },
};

export function tr(en = '', ar = '', de = '') {
  return { en, ar, de };
}

export function localized(value, language) {
  if (typeof value === 'string') return value;
  const lang = language?.split('-')[0] ?? 'en';
  return value?.[lang] ?? value?.en ?? Object.values(value ?? {}).find(Boolean) ?? '';
}

export function mergePageContent(pageKey, content) {
  return deepMerge(pageContentDefaults[pageKey], content ?? {});
}

function deepMerge(base, override) {
  if (Array.isArray(base)) return Array.isArray(override) ? override : base;
  if (!base || typeof base !== 'object') return override ?? base;

  return Object.keys(base).reduce((result, key) => {
    result[key] = deepMerge(base[key], override?.[key]);
    return result;
  }, {});
}
