// All portfolio data lives here as plain TypeScript — no backend, no fetch.
// Photo URLs point to remote hosts (Unsplash direct CDN) so no images need
// to be committed to the repo. Swap any URL freely without rebuilds.

export type Photo = {
  id: number;
  title: string;
  category: string;
  location: string;
  year: number;
  camera: string;
  film: string;
  image_url: string;
  caption: string;
};

export const photos: Photo[] = [
  {
    id: 1,
    title: 'The Cumbrian Fog',
    category: 'Landscapes',
    location: 'Lake District, UK',
    year: 2022,
    camera: 'Mamiya 7',
    film: 'Ilford HP5 Plus',
    image_url: 'https://images.unsplash.com/photo-1502786129293-79981df4e689?w=900&q=80&auto=format&fit=crop',
    caption: 'A morning in November when the fog arrived and did not leave for three days. Seven exposures; this the only one the light permitted.',
  },
  {
    id: 2,
    title: 'Clara & Jonah',
    category: 'Weddings',
    location: 'Cotswolds, UK',
    year: 2024,
    camera: 'Leica M6',
    film: 'Kodak Portra 400',
    image_url: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=900&q=80&auto=format&fit=crop',
    caption: 'They married in a barley field at the end of August. No chairs, no music. The ceremony lasted six minutes.',
  },
  {
    id: 3,
    title: 'Silver birch, after rain',
    category: 'Landscapes',
    location: 'Perthshire, Scotland',
    year: 2023,
    camera: 'Mamiya 7',
    film: 'Kodak T-MAX 400',
    image_url: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=900&q=80&auto=format&fit=crop',
    caption: 'From a series on the Caledonian forest. The tree, as it happened, had been there for longer than the parish church down the road.',
  },
  {
    id: 4,
    title: 'Still life, with anemones',
    category: 'Fine Art',
    location: 'Brighton Studio',
    year: 2024,
    camera: 'Linhof Technika 4x5',
    film: 'Ilford FP4 Plus',
    image_url: 'https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=900&q=80&auto=format&fit=crop',
    caption: 'An exercise in restraint. The flowers had been cut that morning and were already tired by the time I finished the exposure.',
  },
  {
    id: 5,
    title: 'Anya in repose',
    category: 'Editorial',
    location: 'London, UK',
    year: 2024,
    camera: 'Hasselblad 500 C/M',
    film: 'Kodak Portra 160',
    image_url: 'https://images.unsplash.com/photo-1518806118471-f28b20a1d79d?w=900&q=80&auto=format&fit=crop',
    caption: 'Commissioned for The New Yorker. The dancer had been rehearsing for eleven hours. Two frames.',
  },
  {
    id: 6,
    title: 'The Longships Light',
    category: 'Landscapes',
    location: 'Cornwall, UK',
    year: 2023,
    camera: 'Mamiya 7',
    film: 'Ilford HP5 Plus',
    image_url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&q=80&auto=format&fit=crop',
    caption: 'Four hours in a borrowed oilskin, waiting for the sea to compose itself. It did, eventually, for about eleven seconds.',
  },
  {
    id: 7,
    title: 'Portrait in black velvet',
    category: 'Editorial',
    location: 'Brighton Studio',
    year: 2024,
    camera: 'Hasselblad 500 C/M',
    film: 'Kodak Portra 400',
    image_url: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=900&q=80&auto=format&fit=crop',
    caption: 'For Aperture magazine\'s winter issue. A single tungsten lamp and a sheet of white card.',
  },
  {
    id: 8,
    title: 'Sunday morning, empty chair',
    category: 'Fine Art',
    location: 'Lighthouse Studio',
    year: 2023,
    camera: 'Linhof Technika 4x5',
    film: 'Ilford HP5 Plus',
    image_url: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=900&q=80&auto=format&fit=crop',
    caption: 'My mother\'s chair, photographed the morning after she passed. This print hangs in the V&A permanent collection.',
  },
];

export type Collection = {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  year: string;
  count: number;
  cover_url: string;
};

export const collections: Collection[] = [
  {
    id: 1,
    title: 'Letters from the Lighthouse',
    subtitle: 'A ten-year portrait of the English coast',
    description:
      'Between 2014 and 2024, I walked the same three-mile stretch of Sussex coastline at the first light of every solstice and equinox. This is what the sea remembered of me.',
    year: '2014 — 2024',
    count: 48,
    cover_url: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=900&q=80&auto=format&fit=crop',
  },
  {
    id: 2,
    title: 'The Winter People',
    subtitle: 'Portraits from the slow months',
    description:
      'Thirty-one portraits of the people I loved during the winter of 2022, made in kitchens, in firelight, and in the particular silence that only January brings.',
    year: '2022 — 2023',
    count: 31,
    cover_url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=900&q=80&auto=format&fit=crop',
  },
  {
    id: 3,
    title: 'Roads of Salt',
    subtitle: 'A landscape in sixteen panels',
    description:
      'A journey by foot and by train across the north of Scotland, photographed on expired film stock I found in a shoebox that had belonged to my grandfather.',
    year: '2021',
    count: 16,
    cover_url: 'https://images.unsplash.com/photo-1500627965408-b5f2c8793f56?w=900&q=80&auto=format&fit=crop',
  },
  {
    id: 4,
    title: 'The Empty Room',
    subtitle: 'On absence, light, and memory',
    description:
      'An essay on grief conducted entirely through photographs of rooms where something important had recently happened, and was no longer happening.',
    year: '2023 — 2024',
    count: 22,
    cover_url: 'https://images.unsplash.com/photo-1513467535987-fd81bc7d62f8?w=900&q=80&auto=format&fit=crop',
  },
];

export type Testimonial = {
  id: number;
  name: string;
  role: string;
  quote: string;
  publication: string;
};

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Hannah Beachler',
    role: 'Creative Director',
    quote:
      "Eleanor's photographs don't record a moment so much as convict it. You cannot look away, and afterwards you cannot look at anything else the same way.",
    publication: 'Aperture Magazine',
  },
  {
    id: 2,
    name: 'Teju Cole',
    role: 'Author & Critic',
    quote:
      'She works in the slow register, and the slow register is where the truth is allowed to arrive on its own terms.',
    publication: 'The New York Times',
  },
  {
    id: 3,
    name: 'Sir David Campany',
    role: 'Curator',
    quote:
      'Auden understands what most photographers have forgotten — that the photograph is not a window, but a letter.',
    publication: 'International Center of Photography',
  },
  {
    id: 4,
    name: 'Emma Clifton',
    role: 'Editor-in-Chief',
    quote:
      'Her portraits possess the stillness of a country church at four in the afternoon. We have commissioned her every year since 2019, and we will continue to.',
    publication: 'Monocle',
  },
];
