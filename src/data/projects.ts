export type ProjectImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export type ProjectFact = {
  label: string;
  value: string;
};

export type Project = {
  slug: string;
  title: string;
  department: "Architecture" | "Interior" | "Cultural Complexes";
  category: string;
  location: string;
  summary: string;
  source: string;
  facts: ProjectFact[];
  images: ProjectImage[];
};

export const departments = [
  {
    id: "architecture",
    label: "Architecture",
    title: "Built from the ground up.",
    intro: "Houses, campuses and workplaces, planned with a clear spatial idea.",
  },
  {
    id: "interior",
    label: "Interior",
    title: "Finished around daily life.",
    intro: "Rooms shaped by light, material and the way a place is actually used.",
  },
  {
    id: "cultural-complexes",
    label: "Cultural Complexes",
    title: "Places to gather.",
    intro: "Temples, precincts and community buildings made for public life.",
  },
] as const;

export const projects = [
  {
    "slug": "house-of-horizontal-harmony",
    "title": "House of Horizontal Harmony",
    "department": "Architecture",
    "category": "Private bungalows",
    "location": "Ahmedabad, Gujarat",
    "summary": "A long, low family house arranged as a sequence of shaded rooms, deep verandahs and quiet outdoor rooms.",
    "facts": [
      {
        "label": "Plot",
        "value": "6,302 sq. ft."
      },
      {
        "label": "Built-up",
        "value": "19,000 sq. ft."
      }
    ],
    "source": "https://prashantparmar.com/project/house-of-horizontal-harmony-at-ahmedabad/",
    "images": [
      {
        "src": "/images/projects/house-of-horizontal-harmony/02.webp",
        "width": 1600,
        "height": 900,
        "alt": "Reference photograph 2 of House of Horizontal Harmony, Ahmedabad, Gujarat"
      },
      {
        "src": "/images/projects/house-of-horizontal-harmony/03.webp",
        "width": 1600,
        "height": 900,
        "alt": "Reference photograph 3 of House of Horizontal Harmony, Ahmedabad, Gujarat"
      },
      {
        "src": "/images/projects/house-of-horizontal-harmony/04.webp",
        "width": 1600,
        "height": 900,
        "alt": "Reference photograph 4 of House of Horizontal Harmony, Ahmedabad, Gujarat"
      },
      {
        "src": "/images/projects/house-of-horizontal-harmony/05.webp",
        "width": 1600,
        "height": 900,
        "alt": "Reference photograph 5 of House of Horizontal Harmony, Ahmedabad, Gujarat"
      }
    ]
  },
  {
    "slug": "the-screened-villa",
    "title": "The Screened Villa",
    "department": "Architecture",
    "category": "Private bungalows",
    "location": "Gandhinagar, Gujarat",
    "summary": "A compact villa where a layered screen softens the sun and gives the family rooms a measured sense of privacy.",
    "facts": [
      {
        "label": "Plot",
        "value": "3,573 sq. ft."
      },
      {
        "label": "Built-up",
        "value": "7,317 sq. ft."
      }
    ],
    "source": "https://prashantparmar.com/project/the-screened-villa-at-gandhinagar/",
    "images": [
      {
        "src": "/images/projects/the-screened-villa/01.webp",
        "width": 1600,
        "height": 900,
        "alt": "Reference photograph 1 of The Screened Villa, Gandhinagar, Gujarat"
      },
      {
        "src": "/images/projects/the-screened-villa/02.webp",
        "width": 1600,
        "height": 900,
        "alt": "Reference photograph 2 of The Screened Villa, Gandhinagar, Gujarat"
      },
      {
        "src": "/images/projects/the-screened-villa/03.webp",
        "width": 1600,
        "height": 900,
        "alt": "Reference photograph 3 of The Screened Villa, Gandhinagar, Gujarat"
      }
    ]
  },
  {
    "slug": "bungalow-at-nirant-park",
    "title": "Bungalow at Nirant Park",
    "department": "Architecture",
    "category": "Private bungalows",
    "location": "Ahmedabad, Gujarat",
    "summary": "A generous family house planned around deep edges, a calm court and rooms that open toward the garden.",
    "facts": [
      {
        "label": "Plot",
        "value": "12,300 sq. ft."
      },
      {
        "label": "Built-up",
        "value": "31,082 sq. ft."
      }
    ],
    "source": "https://prashantparmar.com/project/bungalow-at-nirant-park-ahmedabad/",
    "images": [
      {
        "src": "/images/projects/bungalow-at-nirant-park/01.webp",
        "width": 1600,
        "height": 900,
        "alt": "Reference photograph 1 of Bungalow at Nirant Park, Ahmedabad, Gujarat"
      },
      {
        "src": "/images/projects/bungalow-at-nirant-park/02.webp",
        "width": 1600,
        "height": 900,
        "alt": "Reference photograph 2 of Bungalow at Nirant Park, Ahmedabad, Gujarat"
      },
      {
        "src": "/images/projects/bungalow-at-nirant-park/03.webp",
        "width": 1600,
        "height": 900,
        "alt": "Reference photograph 3 of Bungalow at Nirant Park, Ahmedabad, Gujarat"
      },
      {
        "src": "/images/projects/bungalow-at-nirant-park/04.webp",
        "width": 1600,
        "height": 900,
        "alt": "Reference photograph 4 of Bungalow at Nirant Park, Ahmedabad, Gujarat"
      }
    ]
  },
  {
    "slug": "bungalow-at-morbi",
    "title": "Bungalow at Morbi",
    "department": "Architecture",
    "category": "Private bungalows",
    "location": "Morbi, Gujarat",
    "summary": "A tight plot drawn upward into a bright family home, with light brought in through carefully placed openings.",
    "facts": [
      {
        "label": "Plot",
        "value": "3,988 sq. ft."
      },
      {
        "label": "Built-up",
        "value": "11,060 sq. ft."
      }
    ],
    "source": "https://prashantparmar.com/project/bungalow-at-morbi/",
    "images": [
      {
        "src": "/images/projects/bungalow-at-morbi/01.webp",
        "width": 1600,
        "height": 900,
        "alt": "Reference photograph 1 of Bungalow at Morbi, Morbi, Gujarat"
      },
      {
        "src": "/images/projects/bungalow-at-morbi/02.webp",
        "width": 1600,
        "height": 1026,
        "alt": "Reference photograph 2 of Bungalow at Morbi, Morbi, Gujarat"
      },
      {
        "src": "/images/projects/bungalow-at-morbi/03.webp",
        "width": 1600,
        "height": 900,
        "alt": "Reference photograph 3 of Bungalow at Morbi, Morbi, Gujarat"
      },
      {
        "src": "/images/projects/bungalow-at-morbi/04.webp",
        "width": 1600,
        "height": 900,
        "alt": "Reference photograph 4 of Bungalow at Morbi, Morbi, Gujarat"
      }
    ]
  },
  {
    "slug": "courtyard-villas-bhat",
    "title": "The Courtyard Villas",
    "department": "Architecture",
    "category": "Residential housing schemes",
    "location": "Bhat, Kasindra, Ahmedabad",
    "summary": "A small community of courtyard villas on the city’s southern edge, planned so each home keeps a private outdoor heart.",
    "facts": [
      {
        "label": "Scheme plot",
        "value": "1.18 lakh sq. ft."
      },
      {
        "label": "Villa built-up",
        "value": "5,100 sq. ft."
      }
    ],
    "source": "https://prashantparmar.com/project/the-courtyard-villas-at-bhat-kasindra/",
    "images": [
      {
        "src": "/images/projects/courtyard-villas-bhat/01.webp",
        "width": 1600,
        "height": 900,
        "alt": "Reference photograph 1 of The Courtyard Villas, Bhat, Kasindra, Ahmedabad"
      },
      {
        "src": "/images/projects/courtyard-villas-bhat/02.webp",
        "width": 1600,
        "height": 900,
        "alt": "Reference photograph 2 of The Courtyard Villas, Bhat, Kasindra, Ahmedabad"
      },
      {
        "src": "/images/projects/courtyard-villas-bhat/03.webp",
        "width": 1600,
        "height": 900,
        "alt": "Reference photograph 3 of The Courtyard Villas, Bhat, Kasindra, Ahmedabad"
      },
      {
        "src": "/images/projects/courtyard-villas-bhat/04.webp",
        "width": 1600,
        "height": 900,
        "alt": "Reference photograph 4 of The Courtyard Villas, Bhat, Kasindra, Ahmedabad"
      },
      {
        "src": "/images/projects/courtyard-villas-bhat/05.webp",
        "width": 1600,
        "height": 1068,
        "alt": "Reference photograph 5 of The Courtyard Villas, Bhat, Kasindra, Ahmedabad"
      }
    ]
  },
  {
    "slug": "bhuj-heritage-villas",
    "title": "Bhuj Heritage Villas",
    "department": "Architecture",
    "category": "Residential housing schemes",
    "location": "Bhuj, Gujarat",
    "summary": "Villas that borrow the climate sense and material memory of Kutch, without turning heritage into costume.",
    "facts": [],
    "source": "https://prashantparmar.com/project/bhuj-heritage-villas/",
    "images": [
      {
        "src": "/images/projects/bhuj-heritage-villas/01.webp",
        "width": 1600,
        "height": 900,
        "alt": "Reference photograph 1 of Bhuj Heritage Villas, Bhuj, Gujarat"
      },
      {
        "src": "/images/projects/bhuj-heritage-villas/02.webp",
        "width": 1600,
        "height": 1066,
        "alt": "Reference photograph 2 of Bhuj Heritage Villas, Bhuj, Gujarat"
      },
      {
        "src": "/images/projects/bhuj-heritage-villas/03.webp",
        "width": 1600,
        "height": 900,
        "alt": "Reference photograph 3 of Bhuj Heritage Villas, Bhuj, Gujarat"
      }
    ]
  },
  {
    "slug": "architects-house-mumbai",
    "title": "The Architect’s House",
    "department": "Architecture",
    "category": "Residential housing schemes",
    "location": "Mumbai, Maharashtra",
    "summary": "A tightly stacked city house, opened vertically to light and planned for several generations under one roof.",
    "facts": [
      {
        "label": "Plot",
        "value": "5,280 sq. ft."
      },
      {
        "label": "Built-up",
        "value": "30,000 sq. ft."
      }
    ],
    "source": "https://prashantparmar.com/project/the-architects-house-in-mumbai/",
    "images": [
      {
        "src": "/images/projects/architects-house-mumbai/01.webp",
        "width": 1600,
        "height": 1163,
        "alt": "Reference photograph 1 of The Architect’s House, Mumbai, Maharashtra"
      },
      {
        "src": "/images/projects/architects-house-mumbai/02.webp",
        "width": 1163,
        "height": 1600,
        "alt": "Reference photograph 2 of The Architect’s House, Mumbai, Maharashtra"
      },
      {
        "src": "/images/projects/architects-house-mumbai/03.webp",
        "width": 1163,
        "height": 1600,
        "alt": "Reference photograph 3 of The Architect’s House, Mumbai, Maharashtra"
      },
      {
        "src": "/images/projects/architects-house-mumbai/04.webp",
        "width": 1163,
        "height": 1600,
        "alt": "Reference photograph 4 of The Architect’s House, Mumbai, Maharashtra"
      }
    ]
  },
  {
    "slug": "it-office-sez",
    "title": "IT Office at SEZ",
    "department": "Architecture",
    "category": "Industrial complexes",
    "location": "Gandhinagar, Gujarat",
    "summary": "A workplace building shaped for clear arrival, focused teams and a calm relationship to the campus around it.",
    "facts": [
      {
        "label": "Plot",
        "value": "35,000 sq. ft."
      },
      {
        "label": "Built-up",
        "value": "25,000 sq. ft."
      }
    ],
    "source": "https://prashantparmar.com/project/international-it-corporate-office-design-at-sez-by-prashant-parmar/",
    "images": [
      {
        "src": "/images/projects/it-office-sez/01.webp",
        "width": 1067,
        "height": 1600,
        "alt": "Reference photograph 1 of IT Office at SEZ, Gandhinagar, Gujarat"
      },
      {
        "src": "/images/projects/it-office-sez/02.webp",
        "width": 1600,
        "height": 1067,
        "alt": "Reference photograph 2 of IT Office at SEZ, Gandhinagar, Gujarat"
      },
      {
        "src": "/images/projects/it-office-sez/03.webp",
        "width": 1600,
        "height": 1600,
        "alt": "Reference photograph 3 of IT Office at SEZ, Gandhinagar, Gujarat"
      }
    ]
  },
  {
    "slug": "factory-at-changodar",
    "title": "Factory at Changodar",
    "department": "Architecture",
    "category": "Industrial complexes",
    "location": "Ahmedabad, Gujarat",
    "summary": "An industrial complex that treats process, daylight and the moment of arrival with equal care.",
    "facts": [
      {
        "label": "Plot",
        "value": "1,00,000 sq. ft."
      },
      {
        "label": "Built-up",
        "value": "2,25,000 sq. ft."
      }
    ],
    "source": "https://prashantparmar.com/project/factory-at-changodar/",
    "images": [
      {
        "src": "/images/projects/factory-at-changodar/01.webp",
        "width": 1600,
        "height": 1029,
        "alt": "Reference photograph 1 of Factory at Changodar, Ahmedabad, Gujarat"
      },
      {
        "src": "/images/projects/factory-at-changodar/02.webp",
        "width": 1600,
        "height": 1029,
        "alt": "Reference photograph 2 of Factory at Changodar, Ahmedabad, Gujarat"
      },
      {
        "src": "/images/projects/factory-at-changodar/03.webp",
        "width": 1600,
        "height": 1029,
        "alt": "Reference photograph 3 of Factory at Changodar, Ahmedabad, Gujarat"
      },
      {
        "src": "/images/projects/factory-at-changodar/04.webp",
        "width": 1600,
        "height": 1029,
        "alt": "Reference photograph 4 of Factory at Changodar, Ahmedabad, Gujarat"
      },
      {
        "src": "/images/projects/factory-at-changodar/05.webp",
        "width": 1600,
        "height": 1029,
        "alt": "Reference photograph 5 of Factory at Changodar, Ahmedabad, Gujarat"
      }
    ]
  },
  {
    "slug": "neptune-tafe",
    "title": "Neptune Tafe",
    "department": "Architecture",
    "category": "Industrial complexes",
    "location": "Nadiad, Gujarat",
    "summary": "A compact industrial facility planned so the working floor stays legible, shaded and easy to move through.",
    "facts": [
      {
        "label": "Plot",
        "value": "27,000 sq. ft."
      },
      {
        "label": "Built-up",
        "value": "10,000 sq. ft."
      }
    ],
    "source": "https://prashantparmar.com/project/neptune-tafe-industrial-complex-by-prashant-parmar-architect/",
    "images": [
      {
        "src": "/images/projects/neptune-tafe/01.webp",
        "width": 1600,
        "height": 1066,
        "alt": "Reference photograph 1 of Neptune Tafe, Nadiad, Gujarat"
      },
      {
        "src": "/images/projects/neptune-tafe/02.webp",
        "width": 1600,
        "height": 1066,
        "alt": "Reference photograph 2 of Neptune Tafe, Nadiad, Gujarat"
      },
      {
        "src": "/images/projects/neptune-tafe/03.webp",
        "width": 1600,
        "height": 965,
        "alt": "Reference photograph 3 of Neptune Tafe, Nadiad, Gujarat"
      },
      {
        "src": "/images/projects/neptune-tafe/04.webp",
        "width": 1080,
        "height": 608,
        "alt": "Reference photograph 4 of Neptune Tafe, Nadiad, Gujarat"
      }
    ]
  },
  {
    "slug": "bhagatji-vidhya-mandir",
    "title": "Bhagatji Maharaj Vidhya Mandir",
    "department": "Architecture",
    "category": "Institutional buildings",
    "location": "Mahuva, Gujarat",
    "summary": "A school composed as connected courts and bright learning rooms, scaled for a large student community.",
    "facts": [
      {
        "label": "Plot",
        "value": "40,000 sq. ft."
      },
      {
        "label": "Built-up",
        "value": "76,000 sq. ft."
      }
    ],
    "source": "https://prashantparmar.com/project/bhagatji-maharaj-vidhya-mandir/",
    "images": [
      {
        "src": "/images/projects/bhagatji-vidhya-mandir/01.webp",
        "width": 1600,
        "height": 1005,
        "alt": "Reference photograph 1 of Bhagatji Maharaj Vidhya Mandir, Mahuva, Gujarat"
      },
      {
        "src": "/images/projects/bhagatji-vidhya-mandir/02.webp",
        "width": 1600,
        "height": 1005,
        "alt": "Reference photograph 2 of Bhagatji Maharaj Vidhya Mandir, Mahuva, Gujarat"
      },
      {
        "src": "/images/projects/bhagatji-vidhya-mandir/03.webp",
        "width": 1600,
        "height": 1005,
        "alt": "Reference photograph 3 of Bhagatji Maharaj Vidhya Mandir, Mahuva, Gujarat"
      },
      {
        "src": "/images/projects/bhagatji-vidhya-mandir/04.webp",
        "width": 1600,
        "height": 1003,
        "alt": "Reference photograph 4 of Bhagatji Maharaj Vidhya Mandir, Mahuva, Gujarat"
      }
    ]
  },
  {
    "slug": "ytk-randesan",
    "title": "Girls Training Center, Randesan",
    "department": "Architecture",
    "category": "Institutional buildings",
    "location": "Gandhinagar, Gujarat",
    "summary": "A training campus planned for study, gathering and the daily rhythm of a residential learning community.",
    "facts": [
      {
        "label": "Plot",
        "value": "72,500 sq. ft."
      },
      {
        "label": "Built-up",
        "value": "73,000 sq. ft."
      }
    ],
    "source": "https://prashantparmar.com/project/girls-training-center-ytk-randesan-by-prashant-parmar-architect/",
    "images": [
      {
        "src": "/images/projects/ytk-randesan/01.webp",
        "width": 1120,
        "height": 1600,
        "alt": "Reference photograph 1 of Girls Training Center, Randesan, Gandhinagar, Gujarat"
      },
      {
        "src": "/images/projects/ytk-randesan/02.webp",
        "width": 1600,
        "height": 960,
        "alt": "Reference photograph 2 of Girls Training Center, Randesan, Gandhinagar, Gujarat"
      },
      {
        "src": "/images/projects/ytk-randesan/03.webp",
        "width": 1600,
        "height": 960,
        "alt": "Reference photograph 3 of Girls Training Center, Randesan, Gandhinagar, Gujarat"
      }
    ]
  },
  {
    "slug": "the-storeys-apartment",
    "title": "The Storeys Apartment",
    "department": "Interior",
    "category": "Residential bungalows and apartments",
    "location": "Ahmedabad, Gujarat",
    "summary": "A large family apartment finished in warm timber, stone and quiet metal, with rooms that can hold a full household.",
    "facts": [
      {
        "label": "Carpet",
        "value": "4,450 sq. ft."
      }
    ],
    "source": "https://prashantparmar.com/project/the-4bhk-apartment-at-the-storeys/",
    "images": [
      {
        "src": "/images/projects/the-storeys-apartment/01.webp",
        "width": 1600,
        "height": 1067,
        "alt": "Reference photograph 1 of The Storeys Apartment, Ahmedabad, Gujarat"
      },
      {
        "src": "/images/projects/the-storeys-apartment/02.webp",
        "width": 1067,
        "height": 1600,
        "alt": "Reference photograph 2 of The Storeys Apartment, Ahmedabad, Gujarat"
      },
      {
        "src": "/images/projects/the-storeys-apartment/03.webp",
        "width": 1067,
        "height": 1600,
        "alt": "Reference photograph 3 of The Storeys Apartment, Ahmedabad, Gujarat"
      },
      {
        "src": "/images/projects/the-storeys-apartment/04.webp",
        "width": 1067,
        "height": 1600,
        "alt": "Reference photograph 4 of The Storeys Apartment, Ahmedabad, Gujarat"
      },
      {
        "src": "/images/projects/the-storeys-apartment/05.webp",
        "width": 1067,
        "height": 1600,
        "alt": "Reference photograph 5 of The Storeys Apartment, Ahmedabad, Gujarat"
      }
    ]
  },
  {
    "slug": "bungalow-at-sabarmati",
    "title": "Bungalow at Sabarmati",
    "department": "Interior",
    "category": "Residential bungalows and apartments",
    "location": "Ahmedabad, Gujarat",
    "summary": "Interiors for a riverside bungalow, closely fitted and calm, with bedrooms and living rooms tuned to everyday use.",
    "facts": [
      {
        "label": "Plot",
        "value": "3,500 sq. ft."
      },
      {
        "label": "Built-up",
        "value": "6,800 sq. ft."
      }
    ],
    "source": "https://prashantparmar.com/project/bungalow-at-sabarmati-ahmedabad/",
    "images": [
      {
        "src": "/images/projects/bungalow-at-sabarmati/01.webp",
        "width": 1600,
        "height": 1067,
        "alt": "Reference photograph 1 of Bungalow at Sabarmati, Ahmedabad, Gujarat"
      },
      {
        "src": "/images/projects/bungalow-at-sabarmati/02.webp",
        "width": 1067,
        "height": 1600,
        "alt": "Reference photograph 2 of Bungalow at Sabarmati, Ahmedabad, Gujarat"
      },
      {
        "src": "/images/projects/bungalow-at-sabarmati/03.webp",
        "width": 1600,
        "height": 1169,
        "alt": "Reference photograph 3 of Bungalow at Sabarmati, Ahmedabad, Gujarat"
      },
      {
        "src": "/images/projects/bungalow-at-sabarmati/04.webp",
        "width": 1600,
        "height": 1067,
        "alt": "Reference photograph 4 of Bungalow at Sabarmati, Ahmedabad, Gujarat"
      }
    ]
  },
  {
    "slug": "ayaan-apartment",
    "title": "Apartment at Ayaan",
    "department": "Interior",
    "category": "Residential bungalows and apartments",
    "location": "Bopal–Ambli Road, Ahmedabad",
    "summary": "A five-bedroom apartment interior along Bopal–Ambli Road, layered for family life and a softer evening light.",
    "facts": [],
    "source": "https://prashantparmar.com/project/the-5bhk-apartment-interiors-at-ayaan/",
    "images": [
      {
        "src": "/images/projects/ayaan-apartment/01.webp",
        "width": 1067,
        "height": 1600,
        "alt": "Reference photograph 1 of Apartment at Ayaan, Bopal–Ambli Road, Ahmedabad"
      },
      {
        "src": "/images/projects/ayaan-apartment/02.webp",
        "width": 1067,
        "height": 1600,
        "alt": "Reference photograph 2 of Apartment at Ayaan, Bopal–Ambli Road, Ahmedabad"
      },
      {
        "src": "/images/projects/ayaan-apartment/03.webp",
        "width": 1067,
        "height": 1600,
        "alt": "Reference photograph 3 of Apartment at Ayaan, Bopal–Ambli Road, Ahmedabad"
      }
    ]
  },
  {
    "slug": "viola-apartment",
    "title": "Viola Apartment",
    "department": "Interior",
    "category": "Residential bungalows and apartments",
    "location": "Ahmedabad, Gujarat",
    "summary": "A generous apartment interior with a collected palette, made to feel composed rather than decorated.",
    "facts": [
      {
        "label": "Carpet",
        "value": "4,600 sq. ft."
      }
    ],
    "source": "https://prashantparmar.com/project/gracefull-5bhk-interiors-at-viola-apartment/",
    "images": [
      {
        "src": "/images/projects/viola-apartment/01.webp",
        "width": 1600,
        "height": 1067,
        "alt": "Reference photograph 1 of Viola Apartment, Ahmedabad, Gujarat"
      },
      {
        "src": "/images/projects/viola-apartment/02.webp",
        "width": 1067,
        "height": 1600,
        "alt": "Reference photograph 2 of Viola Apartment, Ahmedabad, Gujarat"
      },
      {
        "src": "/images/projects/viola-apartment/03.webp",
        "width": 1600,
        "height": 1067,
        "alt": "Reference photograph 3 of Viola Apartment, Ahmedabad, Gujarat"
      },
      {
        "src": "/images/projects/viola-apartment/04.webp",
        "width": 1067,
        "height": 1600,
        "alt": "Reference photograph 4 of Viola Apartment, Ahmedabad, Gujarat"
      },
      {
        "src": "/images/projects/viola-apartment/05.webp",
        "width": 1067,
        "height": 1600,
        "alt": "Reference photograph 5 of Viola Apartment, Ahmedabad, Gujarat"
      }
    ]
  },
  {
    "slug": "siddhraj-z-square",
    "title": "Tech Office at Siddhraj Z-Square",
    "department": "Interior",
    "category": "Corporate",
    "location": "Kudasan, Gandhinagar",
    "summary": "A technology workplace planned for collaboration, quiet focus and a clear path from reception to the working floor.",
    "facts": [
      {
        "label": "Carpet",
        "value": "7,300 sq. ft."
      }
    ],
    "source": "https://prashantparmar.com/project/modern-tech-office-at-siddhraj-z-square/",
    "images": [
      {
        "src": "/images/projects/siddhraj-z-square/01.webp",
        "width": 1600,
        "height": 1067,
        "alt": "Reference photograph 1 of Tech Office at Siddhraj Z-Square, Kudasan, Gandhinagar"
      },
      {
        "src": "/images/projects/siddhraj-z-square/02.webp",
        "width": 1600,
        "height": 1067,
        "alt": "Reference photograph 2 of Tech Office at Siddhraj Z-Square, Kudasan, Gandhinagar"
      },
      {
        "src": "/images/projects/siddhraj-z-square/03.webp",
        "width": 1600,
        "height": 1067,
        "alt": "Reference photograph 3 of Tech Office at Siddhraj Z-Square, Kudasan, Gandhinagar"
      },
      {
        "src": "/images/projects/siddhraj-z-square/04.webp",
        "width": 1600,
        "height": 1067,
        "alt": "Reference photograph 4 of Tech Office at Siddhraj Z-Square, Kudasan, Gandhinagar"
      }
    ]
  },
  {
    "slug": "modern-office-interior",
    "title": "Modern Office Interior",
    "department": "Interior",
    "category": "Corporate",
    "location": "Ahmedabad, Gujarat",
    "summary": "A city office with a restrained material palette, built so meetings and focused work can sit comfortably together.",
    "facts": [],
    "source": "https://prashantparmar.com/project/modern-office-interior-design-by-prashant-parmar-architect/",
    "images": [
      {
        "src": "/images/projects/modern-office-interior/01.webp",
        "width": 1600,
        "height": 1600,
        "alt": "Reference photograph 1 of Modern Office Interior, Ahmedabad, Gujarat"
      },
      {
        "src": "/images/projects/modern-office-interior/02.webp",
        "width": 1600,
        "height": 1067,
        "alt": "Reference photograph 2 of Modern Office Interior, Ahmedabad, Gujarat"
      },
      {
        "src": "/images/projects/modern-office-interior/03.webp",
        "width": 1067,
        "height": 1600,
        "alt": "Reference photograph 3 of Modern Office Interior, Ahmedabad, Gujarat"
      }
    ]
  },
  {
    "slug": "gala-empire-office",
    "title": "Office at Gala Empire",
    "department": "Interior",
    "category": "Corporate",
    "location": "Ahmedabad, Gujarat",
    "summary": "A corporate interior tuned to a compact city floor plate, with reception, workrooms and meeting spaces in one clear sequence.",
    "facts": [],
    "source": "https://prashantparmar.com/project/corporate-interior-design-by-prashant-parmar-architect/",
    "images": [
      {
        "src": "/images/projects/gala-empire-office/01.webp",
        "width": 1066,
        "height": 1600,
        "alt": "Reference photograph 1 of Office at Gala Empire, Ahmedabad, Gujarat"
      },
      {
        "src": "/images/projects/gala-empire-office/02.webp",
        "width": 1600,
        "height": 1066,
        "alt": "Reference photograph 2 of Office at Gala Empire, Ahmedabad, Gujarat"
      },
      {
        "src": "/images/projects/gala-empire-office/03.webp",
        "width": 1600,
        "height": 1066,
        "alt": "Reference photograph 3 of Office at Gala Empire, Ahmedabad, Gujarat"
      },
      {
        "src": "/images/projects/gala-empire-office/04.webp",
        "width": 1600,
        "height": 1066,
        "alt": "Reference photograph 4 of Office at Gala Empire, Ahmedabad, Gujarat"
      }
    ]
  },
  {
    "slug": "ratnanjali-hospital",
    "title": "Hospital at Ratnanjali Solitaire",
    "department": "Interior",
    "category": "Hospitals",
    "location": "Ahmedabad, Gujarat",
    "summary": "A clinic interior designed to feel calm from the first waiting room, with clear circulation and a softer clinical palette.",
    "facts": [
      {
        "label": "Carpet",
        "value": "3,720 sq. ft."
      }
    ],
    "source": "https://prashantparmar.com/project/modern-hospital-interior-at-ratnanjali-solitaire/",
    "images": [
      {
        "src": "/images/projects/ratnanjali-hospital/01.webp",
        "width": 1600,
        "height": 1067,
        "alt": "Reference photograph 1 of Hospital at Ratnanjali Solitaire, Ahmedabad, Gujarat"
      },
      {
        "src": "/images/projects/ratnanjali-hospital/02.webp",
        "width": 1600,
        "height": 1067,
        "alt": "Reference photograph 2 of Hospital at Ratnanjali Solitaire, Ahmedabad, Gujarat"
      },
      {
        "src": "/images/projects/ratnanjali-hospital/03.webp",
        "width": 1067,
        "height": 1600,
        "alt": "Reference photograph 3 of Hospital at Ratnanjali Solitaire, Ahmedabad, Gujarat"
      },
      {
        "src": "/images/projects/ratnanjali-hospital/04.webp",
        "width": 1600,
        "height": 1067,
        "alt": "Reference photograph 4 of Hospital at Ratnanjali Solitaire, Ahmedabad, Gujarat"
      },
      {
        "src": "/images/projects/ratnanjali-hospital/05.webp",
        "width": 1600,
        "height": 1067,
        "alt": "Reference photograph 5 of Hospital at Ratnanjali Solitaire, Ahmedabad, Gujarat"
      }
    ]
  },
  {
    "slug": "narnarayan-hospital",
    "title": "Shree Narnarayan Children Hospital",
    "department": "Interior",
    "category": "Hospitals",
    "location": "Gandhinagar, Gujarat",
    "summary": "Interiors for a children’s hospital, bright enough to reassure and simple enough to navigate with a family in tow.",
    "facts": [],
    "source": "https://prashantparmar.com/project/shree-narnarayan-children-hospital-by-prashant-parmar/",
    "images": [
      {
        "src": "/images/projects/narnarayan-hospital/01.webp",
        "width": 1600,
        "height": 1067,
        "alt": "Reference photograph 1 of Shree Narnarayan Children Hospital, Gandhinagar, Gujarat"
      },
      {
        "src": "/images/projects/narnarayan-hospital/02.webp",
        "width": 1600,
        "height": 1067,
        "alt": "Reference photograph 2 of Shree Narnarayan Children Hospital, Gandhinagar, Gujarat"
      },
      {
        "src": "/images/projects/narnarayan-hospital/03.webp",
        "width": 1067,
        "height": 1600,
        "alt": "Reference photograph 3 of Shree Narnarayan Children Hospital, Gandhinagar, Gujarat"
      }
    ]
  },
  {
    "slug": "cg-road-boutique",
    "title": "Jewellery Boutique, C.G. Road",
    "department": "Interior",
    "category": "Retail shops",
    "location": "Ahmedabad, Gujarat",
    "summary": "A jewellery boutique planned as a sequence of intimate display rooms, with light held close to the pieces.",
    "facts": [
      {
        "label": "Carpet",
        "value": "1,500 sq. ft."
      }
    ],
    "source": "https://prashantparmar.com/project/a-jewellery-boutique-design-at-c-g-road/",
    "images": [
      {
        "src": "/images/projects/cg-road-boutique/01.webp",
        "width": 1600,
        "height": 1600,
        "alt": "Reference photograph 1 of Jewellery Boutique, C.G. Road, Ahmedabad, Gujarat"
      },
      {
        "src": "/images/projects/cg-road-boutique/02.webp",
        "width": 1600,
        "height": 1067,
        "alt": "Reference photograph 2 of Jewellery Boutique, C.G. Road, Ahmedabad, Gujarat"
      },
      {
        "src": "/images/projects/cg-road-boutique/03.webp",
        "width": 1600,
        "height": 1067,
        "alt": "Reference photograph 3 of Jewellery Boutique, C.G. Road, Ahmedabad, Gujarat"
      },
      {
        "src": "/images/projects/cg-road-boutique/04.webp",
        "width": 1600,
        "height": 1238,
        "alt": "Reference photograph 4 of Jewellery Boutique, C.G. Road, Ahmedabad, Gujarat"
      }
    ]
  },
  {
    "slug": "taj-skyline-boutique",
    "title": "Boutique at Taj Skyline",
    "department": "Interior",
    "category": "Retail shops",
    "location": "Ahmedabad, Gujarat",
    "summary": "A retail interior for an Indian boutique, warm in material and precise in the way garments and objects are shown.",
    "facts": [],
    "source": "https://prashantparmar.com/project/indian-boutique-store-in-ahmedabad-by-architect-prashant-parmar/",
    "images": [
      {
        "src": "/images/projects/taj-skyline-boutique/01.webp",
        "width": 1600,
        "height": 1600,
        "alt": "Reference photograph 1 of Boutique at Taj Skyline, Ahmedabad, Gujarat"
      },
      {
        "src": "/images/projects/taj-skyline-boutique/02.webp",
        "width": 1600,
        "height": 1067,
        "alt": "Reference photograph 2 of Boutique at Taj Skyline, Ahmedabad, Gujarat"
      },
      {
        "src": "/images/projects/taj-skyline-boutique/03.webp",
        "width": 1067,
        "height": 1600,
        "alt": "Reference photograph 3 of Boutique at Taj Skyline, Ahmedabad, Gujarat"
      }
    ]
  },
  {
    "slug": "sydney-cultural-precinct",
    "title": "Hindu Mandir and Cultural Precinct",
    "department": "Cultural Complexes",
    "category": "Cultural centers",
    "location": "Sydney, Australia",
    "summary": "A large temple and cultural precinct planned as a public landscape of courts, gathering halls and ceremonial arrival.",
    "facts": [
      {
        "label": "Plot",
        "value": "25 acres"
      },
      {
        "label": "Built-up",
        "value": "5,00,000 sq. ft."
      }
    ],
    "source": "https://prashantparmar.com/project/hindu-mandir-design-in-sydney-by-prashant-parmar-architect/",
    "images": [
      {
        "src": "/images/projects/sydney-cultural-precinct/01.webp",
        "width": 1200,
        "height": 674,
        "alt": "Reference photograph 1 of Hindu Mandir and Cultural Precinct, Sydney, Australia"
      },
      {
        "src": "/images/projects/sydney-cultural-precinct/02.webp",
        "width": 1199,
        "height": 675,
        "alt": "Reference photograph 2 of Hindu Mandir and Cultural Precinct, Sydney, Australia"
      },
      {
        "src": "/images/projects/sydney-cultural-precinct/03.webp",
        "width": 1600,
        "height": 1067,
        "alt": "Reference photograph 3 of Hindu Mandir and Cultural Precinct, Sydney, Australia"
      },
      {
        "src": "/images/projects/sydney-cultural-precinct/04.webp",
        "width": 1600,
        "height": 1067,
        "alt": "Reference photograph 4 of Hindu Mandir and Cultural Precinct, Sydney, Australia"
      },
      {
        "src": "/images/projects/sydney-cultural-precinct/05.webp",
        "width": 1200,
        "height": 674,
        "alt": "Reference photograph 5 of Hindu Mandir and Cultural Precinct, Sydney, Australia"
      }
    ]
  },
  {
    "slug": "johannesburg-mandir",
    "title": "Swaminarayan Mandir, Johannesburg",
    "department": "Cultural Complexes",
    "category": "Cultural centers",
    "location": "Johannesburg, South Africa",
    "summary": "A temple complex composed as a place of gathering as much as worship, set within a broad landscaped campus.",
    "facts": [
      {
        "label": "Plot",
        "value": "14 acres"
      },
      {
        "label": "Built-up",
        "value": "4,00,000 sq. ft."
      }
    ],
    "source": "https://prashantparmar.com/project/baps-shri-swaminarayan-temple-johannesburg-south-africa-by-prashant-parmar-architect/",
    "images": [
      {
        "src": "/images/projects/johannesburg-mandir/01.webp",
        "width": 1600,
        "height": 933,
        "alt": "Reference photograph 1 of Swaminarayan Mandir, Johannesburg, Johannesburg, South Africa"
      },
      {
        "src": "/images/projects/johannesburg-mandir/02.webp",
        "width": 1600,
        "height": 933,
        "alt": "Reference photograph 2 of Swaminarayan Mandir, Johannesburg, Johannesburg, South Africa"
      },
      {
        "src": "/images/projects/johannesburg-mandir/03.webp",
        "width": 1600,
        "height": 1095,
        "alt": "Reference photograph 3 of Swaminarayan Mandir, Johannesburg, Johannesburg, South Africa"
      },
      {
        "src": "/images/projects/johannesburg-mandir/04.webp",
        "width": 1600,
        "height": 933,
        "alt": "Reference photograph 4 of Swaminarayan Mandir, Johannesburg, Johannesburg, South Africa"
      }
    ]
  },
  {
    "slug": "jodhpur-mandir",
    "title": "Swaminarayan Temple, Jodhpur",
    "department": "Cultural Complexes",
    "category": "Cultural centers",
    "location": "Jodhpur, Rajasthan",
    "summary": "A Rajasthan temple campus scaled for processions, quiet courts and the long view across the site.",
    "facts": [
      {
        "label": "Plot",
        "value": "17 acres"
      },
      {
        "label": "Built-up",
        "value": "2,50,000 sq. ft."
      }
    ],
    "source": "https://prashantparmar.com/project/baps-swaminarayan-temple-jodhpur-by-prashant-parmar-architect/",
    "images": [
      {
        "src": "/images/projects/jodhpur-mandir/01.webp",
        "width": 1199,
        "height": 800,
        "alt": "Reference photograph 1 of Swaminarayan Temple, Jodhpur, Jodhpur, Rajasthan"
      },
      {
        "src": "/images/projects/jodhpur-mandir/02.webp",
        "width": 1280,
        "height": 876,
        "alt": "Reference photograph 2 of Swaminarayan Temple, Jodhpur, Jodhpur, Rajasthan"
      },
      {
        "src": "/images/projects/jodhpur-mandir/03.webp",
        "width": 1200,
        "height": 675,
        "alt": "Reference photograph 3 of Swaminarayan Temple, Jodhpur, Jodhpur, Rajasthan"
      }
    ]
  },
  {
    "slug": "ambli-vali-pol",
    "title": "Ambli Vali Pol",
    "department": "Cultural Complexes",
    "category": "Cultural centers",
    "location": "Ahmedabad, Gujarat",
    "summary": "A contemporary reading of Ahmedabad’s pol, built for community life, shared courts and a dense urban edge.",
    "facts": [
      {
        "label": "Plot",
        "value": "16,000 sq. ft."
      },
      {
        "label": "Built-up",
        "value": "42,000 sq. ft."
      }
    ],
    "source": "https://prashantparmar.com/project/amblivali-pol-designed-by-prashant-parmar-architect/",
    "images": [
      {
        "src": "/images/projects/ambli-vali-pol/01.webp",
        "width": 1600,
        "height": 1065,
        "alt": "Reference photograph 1 of Ambli Vali Pol, Ahmedabad, Gujarat"
      },
      {
        "src": "/images/projects/ambli-vali-pol/02.webp",
        "width": 1065,
        "height": 1600,
        "alt": "Reference photograph 2 of Ambli Vali Pol, Ahmedabad, Gujarat"
      },
      {
        "src": "/images/projects/ambli-vali-pol/03.webp",
        "width": 1600,
        "height": 1278,
        "alt": "Reference photograph 3 of Ambli Vali Pol, Ahmedabad, Gujarat"
      },
      {
        "src": "/images/projects/ambli-vali-pol/04.webp",
        "width": 1212,
        "height": 1600,
        "alt": "Reference photograph 4 of Ambli Vali Pol, Ahmedabad, Gujarat"
      }
    ]
  }
] as const satisfies readonly Project[];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index < 0) return { previous: undefined, next: undefined };
  return {
    previous: projects[index - 1],
    next: projects[index + 1],
  };
}
