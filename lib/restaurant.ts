export const restaurant = {
  name: "MOKKOS",
  city: "Кокшетау",
  address: {
    ru: "ЖК Liberty, проспект Нурсултана Назарбаева, 101",
    kz: "Liberty ТҮК, Нұрсұлтан Назарбаев даңғылы, 101",
  },
  addressShort: "Нурсултана Назарбаева, 101",
  phone: "+7 708 109 2652",
  phoneHref: "tel:+77081092652",
  whatsapp: {
    href: "https://wa.me/77081092652",
    hrefWithText: (text: string) =>
      `https://wa.me/77081092652?text=${encodeURIComponent(text)}`,
  },
  instagram: {
    handle: "@mokkos__",
    href: "https://www.instagram.com/mokkos__/",
  },
  hours: {
    open: "10:00",
    close: "00:00",
    label: "10:00 – 00:00, без выходных",
  },
  rating: {
    value: 4.9,
    count: 426,
    reviewsCount: 189,
    source: "2ГИС",
    badge: "Номинант 2GIS Awards 2026",
  },
  avgCheck: 5000,
  coordinates: {
    lat: 53.278171,
    lng: 69.389718,
  },
  team: [
    {
      name: "Екатерина",
      role: { ru: "Администратор", kz: "Администратор" },
      quote: {
        ru: "Видно, что она любит своё дело и заботится о каждом госте",
        kz: "Ол өз ісін жақсы көретіні және әр қонаққа қамқорлық жасайтыны көрініп тұрады",
      },
    },
    {
      name: "Алина",
      role: { ru: "Администратор", kz: "Администратор" },
      quote: {
        ru: "Помогла с бронированием, всё рассказала, подсказала",
        kz: "Үстел бронымен көмектесті, бәрін айтып, кеңес берді",
      },
    },
    {
      name: "Карина",
      role: { ru: "Официант", kz: "Даяшы" },
      quote: {
        ru: "Внимательная и вежливая, что добавило приятных впечатлений",
        kz: "Зейінді және сыпайы, бұл ұнамды әсер қалдырды",
      },
    },
    {
      name: "Снежана",
      role: { ru: "Официант", kz: "Даяшы" },
      quote: {
        ru: "Главное — хороший сервис",
        kz: "Ең бастысы — жақсы қызмет көрсету",
      },
    },
  ],
} as const;

export type Restaurant = typeof restaurant;
