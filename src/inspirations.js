// Pictures for the Inspirations cards on the About page, in the same order as the cards.
// To add one: put the file in public/assets/inspirations/ and add it to that card's `images`.
// One image shows still; two or more cross-fade in turn. An empty list shows text only.
// Only use images you're allowed to publish: your own drawings or photos, or openly licensed ones
// (e.g. Wikimedia Commons, credited the way the licence asks).
export default [
  {
    key: 'ive',
    images: [
      {
        src: '/assets/inspirations/jony-ive.jpg',
        position: 'center 20%',
        credit: 'Photo: Gary Cohen, CC BY-SA 2.0, via Wikimedia Commons',
        source: 'https://commons.wikimedia.org/wiki/File:Jonathan_Ive_2009.jpg',
      },
    ],
  },
  {
    key: 'norman',
    images: [
      {
        src: '/assets/inspirations/don-norman.jpg',
        position: 'center 25%',
        credit: 'Photo: jordanfischer, CC BY 2.0, via Wikimedia Commons',
        source: 'https://commons.wikimedia.org/wiki/File:Donald_Norman_at_AWF05.jpg',
      },
    ],
  },
  {
    key: 'brancusi',
    images: [
      {
        src: '/assets/inspirations/brancusi.jpg',
        position: 'center 20%',
        credit: 'Photo: unknown, c. 1905, public domain, via Wikimedia Commons',
        source: 'https://commons.wikimedia.org/wiki/File:Constantin_Brancusi_c.1905.jpg',
      },
    ],
  },
  {
    key: 'incredibles',
    images: [
      {
        src: '/assets/inspirations/edna-house.jpg',
        position: 'center 30%',
        credit: 'Edna Mode’s house, The Incredibles © Disney/Pixar',
      },
      {
        src: '/assets/inspirations/incredibles-lair.jpg',
        position: 'center 25%',
        credit: 'Concept art for the island lair, The Incredibles © Disney/Pixar',
      },
      {
        src: '/assets/inspirations/mid-century-building.jpg',
        position: 'center',
        credit: 'The real thing: mid-century modern in the desert',
      },
    ],
  },
];
