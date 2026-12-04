export const CATEGORIES = [
  { id: 'all', label: 'All Curations' },
  { id: 'fiction', label: 'Literary Fiction' },
  { id: 'philosophy', label: 'Philosophy & Essays' },
  { id: 'design', label: 'Art & Architecture' },
  { id: 'scifi', label: 'Speculative & Sci-Fi' },
  { id: 'history', label: 'History & Myth' },
  { id: 'rare', label: 'Collector Editions' }
];

export const COLLECTIONS_META = [
  { id: 'all', label: 'Featured' },
  { id: 'bestsellers', label: 'Bestsellers' },
  { id: 'new-arrivals', label: 'New Arrivals' },
  { id: 'staff-picks', label: 'Staff Picks' },
  { id: 'rare', label: 'Rare & Foil' }
];

export const SPOTLIGHT_BOOK = {
  id: 'bn-03',
  eyebrow: 'Book of the Month · Collector Spotlight',
  quote: '“One of the greatest works of modern myth-making—every chapter feels carved from ancient stone and starlight.”',
  critic: '— The Literary Review'
};

export const BOOKS = [
  {
    id: 'bn-01',
    title: "Harry Potter and the Philosopher's Stone",
    author: 'J.K. Rowling',
    category: 'fiction',
    collection: ['bestsellers', 'staff-picks'],
    price: 28.00,
    originalPrice: 34.00,
    rating: 4.9,
    reviews: 2840,
    pages: 332,
    year: 1997,
    isbn: '978-0-7475-3269-9',
    badge: 'Bestseller',
    palette: { bg: '#3A151B', accent: '#E5B85C', text: '#FAF4E8', spine: '#220A0E' },
    coverMotif: 'celestial',
    synopsis:
      'Rescued from a life of neglect on Privet Drive, eleven-year-old Harry Potter discovers his magical heritage and steps through Platform Nine and Three-Quarters into Hogwarts School of Witchcraft and Wizardry.',
    editions: [
      { type: 'Hardcover', delta: 0 },
      { type: 'Paperback', delta: -10 },
      { type: 'Clothbound Foil', delta: 18 }
    ]
  },
  {
    id: 'bn-02',
    title: 'A Game of Thrones',
    author: 'George R.R. Martin',
    category: 'fiction',
    collection: ['bestsellers', 'rare'],
    price: 36.00,
    originalPrice: 44.00,
    rating: 4.9,
    reviews: 1920,
    pages: 694,
    year: 1996,
    isbn: '978-0-553-10354-0',
    badge: 'Epic Classic',
    palette: { bg: '#1D2228', accent: '#D4AF37', text: '#F4F1EA', spine: '#101317' },
    coverMotif: 'compass',
    synopsis:
      'In the Seven Kingdoms of Westeros, where summers span decades and winters can last a lifetime, noble houses Stark, Lannister, and Targaryen clash for the Iron Throne while an ancient threat stirs beyond the Wall.',
    editions: [
      { type: 'Hardcover', delta: 0 },
      { type: 'Paperback', delta: -12 },
      { type: 'Gilded Edition', delta: 24 }
    ]
  },
  {
    id: 'bn-03',
    title: 'The Fellowship of the Ring',
    author: 'J.R.R. Tolkien',
    category: 'fiction',
    collection: ['bestsellers', 'staff-picks', 'rare'],
    price: 38.00,
    originalPrice: 46.00,
    rating: 5.0,
    reviews: 3150,
    pages: 423,
    year: 1954,
    isbn: '978-0-618-57494-0',
    badge: 'Staff Pick',
    palette: { bg: '#1A2D23', accent: '#DFC070', text: '#F7F3E9', spine: '#0F1C15' },
    coverMotif: 'orbit',
    synopsis:
      'Frodo Baggins inherits a seemingly simple gold ring from his cousin Bilbo, only to learn it is the One Ring of the Dark Lord Sauron—sparking an unforgettable quest across Middle-earth.',
    editions: [
      { type: 'Clothbound Foil', delta: 0 },
      { type: 'Paperback', delta: -16 },
      { type: 'Collector Slipcase', delta: 34 }
    ]
  },
  {
    id: 'bn-04',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    category: 'fiction',
    collection: ['bestsellers', 'staff-picks'],
    price: 24.00,
    originalPrice: null,
    rating: 4.8,
    reviews: 1640,
    pages: 180,
    year: 1925,
    isbn: '978-0-7432-7356-5',
    badge: 'Modern Classic',
    palette: { bg: '#141D2B', accent: '#E5C158', text: '#F9F6EE', spine: '#0B1018' },
    coverMotif: 'arch',
    synopsis:
      'A shimmering portrait of the Jazz Age on Long Island, chronicling the mysterious millionaire Jay Gatsby and his obsessive pursuit of Daisy Buchanan across glittering parties and shattered illusions.',
    editions: [
      { type: 'Hardcover', delta: 0 },
      { type: 'Paperback', delta: -8 },
      { type: 'Art Deco Foil', delta: 16 }
    ]
  },
  {
    id: 'bn-05',
    title: '1984',
    author: 'George Orwell',
    category: 'fiction',
    collection: ['bestsellers', 'staff-picks'],
    price: 25.00,
    originalPrice: null,
    rating: 4.9,
    reviews: 2410,
    pages: 328,
    year: 1949,
    isbn: '978-0-452-28423-4',
    badge: 'Essential',
    palette: { bg: '#2B1919', accent: '#D87A68', text: '#F5EFE8', spine: '#190D0D' },
    coverMotif: 'grid',
    synopsis:
      'In the totalitarian superstate of Oceania, Winston Smith works at the Ministry of Truth rewriting history—until a forbidden love affair awakens his rebellion against Big Brother.',
    editions: [
      { type: 'Hardcover', delta: 0 },
      { type: 'Paperback', delta: -9 }
    ]
  },
  {
    id: 'bn-06',
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    category: 'fiction',
    collection: ['bestsellers'],
    price: 26.00,
    originalPrice: 30.00,
    rating: 4.9,
    reviews: 2105,
    pages: 336,
    year: 1960,
    isbn: '978-0-06-112008-4',
    badge: 'Pulitzer Winner',
    palette: { bg: '#2B241B', accent: '#D9AD6A', text: '#F8F4EC', spine: '#19140E' },
    coverMotif: 'botanical',
    synopsis:
      'Told through the eyes of young Scout Finch in Depression-era Alabama, this deeply humane classic follows her father Atticus as he defends an innocent man against entrenched prejudice.',
    editions: [
      { type: 'Hardcover', delta: 0 },
      { type: 'Paperback', delta: -8 }
    ]
  },
  {
    id: 'bn-07',
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    category: 'fiction',
    collection: ['staff-picks', 'rare'],
    price: 29.00,
    originalPrice: null,
    rating: 4.9,
    reviews: 1780,
    pages: 432,
    year: 1813,
    isbn: '978-0-14-143951-8',
    badge: 'Clothbound',
    palette: { bg: '#23302B', accent: '#E4C29B', text: '#FAF6F0', spine: '#151E1B' },
    coverMotif: 'botanical',
    synopsis:
      'Elizabeth Bennet and the proud Mr. Darcy navigate social expectations, misunderstandings, and sparkling wit in Jane Austen’s beloved comedy of manners in Regency England.',
    editions: [
      { type: 'Clothbound Foil', delta: 0 },
      { type: 'Paperback', delta: -12 }
    ]
  },
  {
    id: 'bn-08',
    title: 'The Catcher in the Rye',
    author: 'J.D. Salinger',
    category: 'fiction',
    collection: ['bestsellers'],
    price: 22.00,
    originalPrice: null,
    rating: 4.6,
    reviews: 1340,
    pages: 277,
    year: 1951,
    isbn: '978-0-316-76948-8',
    badge: 'Classic',
    palette: { bg: '#3B1E1A', accent: '#E8B878', text: '#FBF6EE', spine: '#24110E' },
    coverMotif: 'horizon',
    synopsis:
      'Over three wintry days wandering New York City after leaving Pencey Prep, sixteen-year-old Holden Caulfield reflects on innocence, alienation, and the compromises of adulthood.',
    editions: [
      { type: 'Hardcover', delta: 0 },
      { type: 'Paperback', delta: -7 }
    ]
  },
  {
    id: 'bn-09',
    title: 'One Hundred Years of Solitude',
    author: 'Gabriel García Márquez',
    category: 'fiction',
    collection: ['staff-picks', 'rare'],
    price: 31.00,
    originalPrice: 36.00,
    rating: 4.9,
    reviews: 1520,
    pages: 417,
    year: 1967,
    isbn: '978-0-06-088328-7',
    badge: 'Nobel Laureate',
    palette: { bg: '#2E2314', accent: '#E8B954', text: '#FAF4E8', spine: '#1B140A' },
    coverMotif: 'celestial',
    synopsis:
      'The multi-generational chronicle of the Buendía family in the mythical town of Macondo—a masterpiece of magical realism weaving memory, fate, and Latin American history.',
    editions: [
      { type: 'Hardcover', delta: 0 },
      { type: 'Paperback', delta: -11 }
    ]
  },
  {
    id: 'bn-10',
    title: 'The Shadow of the Wind',
    author: 'Carlos Ruiz Zafón',
    category: 'fiction',
    collection: ['new-arrivals', 'staff-picks'],
    price: 29.50,
    originalPrice: null,
    rating: 4.8,
    reviews: 980,
    pages: 487,
    year: 2001,
    isbn: '978-0-14-303490-2',
    badge: 'Staff Pick',
    palette: { bg: '#1D1A29', accent: '#D8B37C', text: '#F7F3EA', spine: '#100E18' },
    coverMotif: 'arch',
    synopsis:
      'In 1945 Barcelona, young Daniel Sempere visits the secret Cemetery of Forgotten Books and selects a single novel that draws him into a gothic labyrinth of passion and intrigue.',
    editions: [
      { type: 'Hardcover', delta: 0 },
      { type: 'Paperback', delta: -10 }
    ]
  },
  {
    id: 'bn-11',
    title: 'Kafka on the Shore',
    author: 'Haruki Murakami',
    category: 'fiction',
    collection: ['new-arrivals', 'staff-picks'],
    price: 28.00,
    originalPrice: null,
    rating: 4.8,
    reviews: 1120,
    pages: 467,
    year: 2002,
    isbn: '978-1-4000-7927-8',
    badge: 'New Arrival',
    palette: { bg: '#162832', accent: '#E0A96D', text: '#F5F2EB', spine: '#0C171E' },
    coverMotif: 'waves',
    synopsis:
      'A runaway teenager named Kafka Tamura and an aging eccentric who can speak with cats travel across Japan in a surreal tale of Oedipal prophecy, music, and parallel worlds.',
    editions: [
      { type: 'Hardcover', delta: 0 },
      { type: 'Paperback', delta: -9 }
    ]
  },
  {
    id: 'bn-12',
    title: 'The Song of Achilles',
    author: 'Madeline Miller',
    category: 'fiction',
    collection: ['new-arrivals', 'bestsellers'],
    price: 27.00,
    originalPrice: 32.00,
    rating: 4.9,
    reviews: 1890,
    pages: 378,
    year: 2011,
    isbn: '978-0-06-206062-4',
    badge: 'Bestseller',
    palette: { bg: '#302316', accent: '#E5BE67', text: '#FAF5EB', spine: '#1C140B' },
    coverMotif: 'orbit',
    synopsis:
      'A luminous retelling of the Iliad through the eyes of Patroclus, tracing his exile, his bond with the golden prince Achilles, and their fateful voyage to the shores of Troy.',
    editions: [
      { type: 'Hardcover', delta: 0 },
      { type: 'Paperback', delta: -9 }
    ]
  },
  {
    id: 'bn-13',
    title: 'Meditations',
    author: 'Marcus Aurelius',
    category: 'philosophy',
    collection: ['bestsellers', 'staff-picks', 'rare'],
    price: 32.00,
    originalPrice: 38.00,
    rating: 4.9,
    reviews: 2150,
    pages: 256,
    year: 180,
    isbn: '978-0-14-044933-4',
    badge: 'Stoic Classic',
    palette: { bg: '#1F1E1C', accent: '#C9A25D', text: '#F4EFE6', spine: '#121110' },
    coverMotif: 'orbit',
    synopsis:
      'Written on military campaigns by the Roman Emperor Marcus Aurelius for his own private reflection, these twelve books remain the cornerstone of Stoic wisdom on duty, calm, and mortality.',
    editions: [
      { type: 'Clothbound Foil', delta: 0 },
      { type: 'Paperback', delta: -14 },
      { type: 'Signed Slipcase', delta: 28 }
    ]
  },
  {
    id: 'bn-14',
    title: 'Letters from a Stoic',
    author: 'Lucius Annaeus Seneca',
    category: 'philosophy',
    collection: ['staff-picks'],
    price: 26.00,
    originalPrice: null,
    rating: 4.9,
    reviews: 870,
    pages: 254,
    year: 65,
    isbn: '978-0-14-044210-6',
    badge: 'Staff Pick',
    palette: { bg: '#26231D', accent: '#D8B46C', text: '#F6F1E7', spine: '#161410' },
    coverMotif: 'arch',
    synopsis:
      'Practical, witty, and deeply humane epistles written to his friend Lucilius on how to use time wisely, face adversity without fear, and cultivate inner freedom.',
    editions: [
      { type: 'Hardcover', delta: 0 },
      { type: 'Paperback', delta: -9 }
    ]
  },
  {
    id: 'bn-15',
    title: 'Beyond Good and Evil',
    author: 'Friedrich Nietzsche',
    category: 'philosophy',
    collection: ['bestsellers'],
    price: 24.00,
    originalPrice: null,
    rating: 4.7,
    reviews: 640,
    pages: 240,
    year: 1886,
    isbn: '978-0-14-044923-5',
    badge: 'Essential',
    palette: { bg: '#1B1B24', accent: '#D1A054', text: '#F4F0E8', spine: '#0F0F15' },
    coverMotif: 'horizon',
    synopsis:
      'A daring critique of traditional morality and dogmatic philosophy, introducing Nietzsche’s perspectivism and his call for free spirits who create their own values.',
    editions: [
      { type: 'Hardcover', delta: 0 },
      { type: 'Paperback', delta: -8 }
    ]
  },
  {
    id: 'bn-16',
    title: 'The Republic',
    author: 'Plato',
    category: 'philosophy',
    collection: ['rare', 'staff-picks'],
    price: 34.00,
    originalPrice: 40.00,
    rating: 4.8,
    reviews: 910,
    pages: 416,
    year: -375,
    isbn: '978-0-14-045511-3',
    badge: 'Archival Print',
    palette: { bg: '#1D2B36', accent: '#DFBA6E', text: '#F6F2E9', spine: '#101920' },
    coverMotif: 'arch',
    synopsis:
      'Socrates and his companions debate the nature of justice, the ideal city-state, and the allegory of the cave in the most influential dialogue of Western philosophy.',
    editions: [
      { type: 'Hardcover', delta: 0 },
      { type: 'Paperback', delta: -12 }
    ]
  },
  {
    id: 'bn-17',
    title: 'Nicomachean Ethics',
    author: 'Aristotle',
    category: 'philosophy',
    collection: ['new-arrivals'],
    price: 28.00,
    originalPrice: null,
    rating: 4.8,
    reviews: 530,
    pages: 329,
    year: -340,
    isbn: '978-0-14-044949-5',
    badge: 'New Edition',
    palette: { bg: '#2B221A', accent: '#D4A55E', text: '#F7F2E8', spine: '#18120D' },
    coverMotif: 'compass',
    synopsis:
      'Aristotle’s foundational inquiry into eudaimonia—human flourishing—exploring virtue as the golden mean, friendship, and the contemplative life.',
    editions: [
      { type: 'Hardcover', delta: 0 },
      { type: 'Paperback', delta: -10 }
    ]
  },
  {
    id: 'bn-18',
    title: 'The Book of Five Rings',
    author: 'Miyamoto Musashi',
    category: 'philosophy',
    collection: ['bestsellers', 'rare'],
    price: 30.00,
    originalPrice: null,
    rating: 4.8,
    reviews: 780,
    pages: 160,
    year: 1645,
    isbn: '978-1-59030-248-4',
    badge: 'Foil Edition',
    palette: { bg: '#1C1917', accent: '#C84B31', text: '#F5EFE6', spine: '#100E0D' },
    coverMotif: 'orbit',
    synopsis:
      'Composed by Japan’s undefeated swordsman in a mountain cave, this treatise on strategy, perception, and discipline transcends combat to illuminate mastery in any craft.',
    editions: [
      { type: 'Clothbound Foil', delta: 0 },
      { type: 'Paperback', delta: -12 }
    ]
  },
  {
    id: 'bn-19',
    title: "Man's Search for Meaning",
    author: 'Viktor E. Frankl',
    category: 'philosophy',
    collection: ['bestsellers', 'staff-picks'],
    price: 23.00,
    originalPrice: 28.00,
    rating: 5.0,
    reviews: 2630,
    pages: 184,
    year: 1946,
    isbn: '978-0-8070-1427-1',
    badge: 'Bestseller',
    palette: { bg: '#232B2B', accent: '#E0BA72', text: '#F6F3EC', spine: '#131818' },
    coverMotif: 'horizon',
    synopsis:
      'Psychiatrist Viktor Frankl recounts his survival in Nazi concentration camps and introduces logotherapy—the conviction that our primary human drive is the pursuit of meaning.',
    editions: [
      { type: 'Hardcover', delta: 0 },
      { type: 'Paperback', delta: -8 }
    ]
  },
  {
    id: 'bn-20',
    title: 'The Complete Essays',
    author: 'Michel de Montaigne',
    category: 'philosophy',
    collection: ['new-arrivals', 'rare'],
    price: 48.00,
    originalPrice: 56.00,
    rating: 4.9,
    reviews: 340,
    pages: 1280,
    year: 1580,
    isbn: '978-0-14-044604-3',
    badge: 'Folio Edition',
    palette: { bg: '#2F1F18', accent: '#DFBA73', text: '#F9F4EB', spine: '#1B110D' },
    coverMotif: 'botanical',
    synopsis:
      'With disarming candor and endless curiosity, Montaigne invented the personal essay—examining solitude, friendship, books, and the art of living well.',
    editions: [
      { type: 'Clothbound Foil', delta: 0 },
      { type: 'Collector Slipcase', delta: 30 }
    ]
  },
  {
    id: 'bn-21',
    title: 'The Story of Art',
    author: 'E.H. Gombrich',
    category: 'design',
    collection: ['bestsellers', 'staff-picks'],
    price: 52.00,
    originalPrice: 60.00,
    rating: 4.9,
    reviews: 1410,
    pages: 688,
    year: 1950,
    isbn: '978-0-7148-3247-0',
    badge: 'Art Classic',
    palette: { bg: '#2B1B22', accent: '#E6C073', text: '#FAF6EE', spine: '#180E12' },
    coverMotif: 'arch',
    synopsis:
      'The world’s best-loved introduction to visual art, guiding readers from prehistoric cave paintings through Renaissance masters to modern abstraction with lucid warmth.',
    editions: [
      { type: 'Hardcover', delta: 0 },
      { type: 'Pocket Edition', delta: -18 }
    ]
  },
  {
    id: 'bn-22',
    title: 'Ways of Seeing',
    author: 'John Berger',
    category: 'design',
    collection: ['staff-picks'],
    price: 22.00,
    originalPrice: null,
    rating: 4.8,
    reviews: 890,
    pages: 176,
    year: 1972,
    isbn: '978-0-14-013515-2',
    badge: 'Staff Pick',
    palette: { bg: '#1D2228', accent: '#E3B25C', text: '#F7F4EC', spine: '#101317' },
    coverMotif: 'grid',
    synopsis:
      'Based on the landmark BBC series, John Berger’s incisive essays transform how we look at oil paintings, photography, advertising, and visual culture.',
    editions: [
      { type: 'Paperback', delta: 0 },
      { type: 'Hardcover', delta: 12 }
    ]
  },
  {
    id: 'bn-23',
    title: 'Towards a New Architecture',
    author: 'Le Corbusier',
    category: 'design',
    collection: ['rare', 'new-arrivals'],
    price: 38.00,
    originalPrice: null,
    rating: 4.7,
    reviews: 410,
    pages: 304,
    year: 1923,
    isbn: '978-0-486-25023-6',
    badge: 'Modernist',
    palette: { bg: '#202624', accent: '#D9B467', text: '#F5F2EA', spine: '#121614' },
    coverMotif: 'grid',
    synopsis:
      'Le Corbusier’s fiery manifesto of modernist architecture, celebrating pure geometric form, reinforced concrete, ocean liners, and the house as a machine for living in.',
    editions: [
      { type: 'Hardcover', delta: 0 },
      { type: 'Paperback', delta: -12 }
    ]
  },
  {
    id: 'bn-24',
    title: 'The Design of Everyday Things',
    author: 'Don Norman',
    category: 'design',
    collection: ['bestsellers'],
    price: 26.00,
    originalPrice: 30.00,
    rating: 4.8,
    reviews: 1560,
    pages: 368,
    year: 1988,
    isbn: '978-0-465-05065-9',
    badge: 'Bestseller',
    palette: { bg: '#1A2B34', accent: '#E8B86B', text: '#F7F4EC', spine: '#0F191F' },
    coverMotif: 'compass',
    synopsis:
      'A foundational primer on human-centered design, affordances, and signifiers—explaining why intuitive objects delight us while poorly designed doors frustrate us.',
    editions: [
      { type: 'Paperback', delta: 0 },
      { type: 'Hardcover', delta: 14 }
    ]
  },
  {
    id: 'bn-25',
    title: 'Interaction of Color',
    author: 'Josef Albers',
    category: 'design',
    collection: ['rare', 'staff-picks'],
    price: 46.00,
    originalPrice: 54.00,
    rating: 4.9,
    reviews: 520,
    pages: 208,
    year: 1963,
    isbn: '978-0-300-17935-4',
    badge: 'Collector Print',
    palette: { bg: '#322019', accent: '#F0AE5D', text: '#FAF5EB', spine: '#1E120E' },
    coverMotif: 'grid',
    synopsis:
      'Bauhaus master Josef Albers demonstrates how color is never seen as it physically is—revealing the relativity, luminosity, and optical magic of juxtaposed hues.',
    editions: [
      { type: 'Hardcover', delta: 0 },
      { type: '50th Anniversary Box', delta: 38 }
    ]
  },
  {
    id: 'bn-26',
    title: 'Thinking with Type',
    author: 'Ellen Lupton',
    category: 'design',
    collection: ['new-arrivals'],
    price: 29.00,
    originalPrice: null,
    rating: 4.8,
    reviews: 690,
    pages: 256,
    year: 2024,
    isbn: '978-1-61689-045-2',
    badge: 'New Arrival',
    palette: { bg: '#2C1B20', accent: '#E7C178', text: '#FAF6EE', spine: '#190E11' },
    coverMotif: 'grid',
    synopsis:
      'A newly expanded, authoritative guide to typography for designers, writers, and editors—covering letterform anatomy, hierarchy, grids, and variable fonts.',
    editions: [
      { type: 'Paperback', delta: 0 },
      { type: 'Hardcover', delta: 14 }
    ]
  },
  {
    id: 'bn-27',
    title: 'Grid Systems in Graphic Design',
    author: 'Josef Müller-Brockmann',
    category: 'design',
    collection: ['rare'],
    price: 58.00,
    originalPrice: null,
    rating: 4.9,
    reviews: 440,
    pages: 176,
    year: 1981,
    isbn: '978-3-7212-0145-1',
    badge: 'Swiss Classic',
    palette: { bg: '#1B1C1E', accent: '#D8A956', text: '#F4F1EA', spine: '#0F1011' },
    coverMotif: 'grid',
    synopsis:
      'The definitive manual of Swiss typographic discipline, demonstrating how mathematical proportion and modular grids bring clarity and elegance to books and posters.',
    editions: [
      { type: 'Hardcover', delta: 0 },
      { type: 'Clothbound Foil', delta: 22 }
    ]
  },
  {
    id: 'bn-28',
    title: 'In Praise of Shadows',
    author: "Jun'ichirō Tanizaki",
    category: 'design',
    collection: ['staff-picks', 'new-arrivals'],
    price: 21.00,
    originalPrice: null,
    rating: 4.9,
    reviews: 740,
    pages: 88,
    year: 1933,
    isbn: '978-0-918172-02-0',
    badge: 'Staff Pick',
    palette: { bg: '#1B221E', accent: '#CFA861', text: '#F5F0E6', spine: '#0F1411' },
    coverMotif: 'arch',
    synopsis:
      'A poetic meditation on traditional Japanese aesthetics—exploring how lacquerware, shoji paper, and timber alcoves come alive in soft, subtle shadow rather than harsh glare.',
    editions: [
      { type: 'Hardcover', delta: 0 },
      { type: 'Paperback', delta: -6 }
    ]
  },
  {
    id: 'bn-29',
    title: 'Dune',
    author: 'Frank Herbert',
    category: 'scifi',
    collection: ['bestsellers', 'rare', 'staff-picks'],
    price: 36.00,
    originalPrice: 45.00,
    rating: 4.9,
    reviews: 3420,
    pages: 688,
    year: 1965,
    isbn: '978-0-441-17271-9',
    badge: 'Bestseller',
    palette: { bg: '#3B2114', accent: '#F0B45B', text: '#FDF6EA', spine: '#24130A' },
    coverMotif: 'horizon',
    synopsis:
      'On the desert planet Arrakis—sole source of the priceless spice melange—young Paul Atreides must survive political betrayal and embrace his destiny among the Fremen.',
    editions: [
      { type: 'Deluxe Hardcover', delta: 0 },
      { type: 'Paperback', delta: -14 },
      { type: 'Foil Slipcase', delta: 30 }
    ]
  },
  {
    id: 'bn-30',
    title: 'Foundation',
    author: 'Isaac Asimov',
    category: 'scifi',
    collection: ['bestsellers'],
    price: 27.00,
    originalPrice: null,
    rating: 4.8,
    reviews: 1290,
    pages: 296,
    year: 1951,
    isbn: '978-0-553-29335-7',
    badge: 'Hugo Winner',
    palette: { bg: '#16202E', accent: '#E2B464', text: '#F6F3EB', spine: '#0C121B' },
    coverMotif: 'celestial',
    synopsis:
      'Using the mathematical science of psychohistory, Hari Seldon predicts the fall of the Galactic Empire and establishes a sanctuary of scholars at the galaxy’s edge to shorten the coming dark age.',
    editions: [
      { type: 'Hardcover', delta: 0 },
      { type: 'Paperback', delta: -9 }
    ]
  },
  {
    id: 'bn-31',
    title: 'Neuromancer',
    author: 'William Gibson',
    category: 'scifi',
    collection: ['staff-picks', 'rare'],
    price: 26.00,
    originalPrice: null,
    rating: 4.7,
    reviews: 1050,
    pages: 271,
    year: 1984,
    isbn: '978-0-441-56959-5',
    badge: 'Cyberpunk',
    palette: { bg: '#181A28', accent: '#79C7C5', text: '#F2F5F7', spine: '#0D0E17' },
    coverMotif: 'grid',
    synopsis:
      'Washed-up console cowboy Case is hired for one last run into the matrix by a mysterious employer—coining “cyberspace” and defining an entire genre of speculative fiction.',
    editions: [
      { type: 'Hardcover', delta: 0 },
      { type: 'Paperback', delta: -8 }
    ]
  },
  {
    id: 'bn-32',
    title: 'The Three-Body Problem',
    author: 'Cixin Liu',
    category: 'scifi',
    collection: ['bestsellers', 'new-arrivals'],
    price: 29.00,
    originalPrice: 34.00,
    rating: 4.8,
    reviews: 1670,
    pages: 400,
    year: 2008,
    isbn: '978-0-7653-7706-7',
    badge: 'Hugo Winner',
    palette: { bg: '#19222B', accent: '#E59F58', text: '#F6F3EC', spine: '#0E1319' },
    coverMotif: 'orbit',
    synopsis:
      'A secret military signal sent into deep space during China’s Cultural Revolution draws an alien civilization on the brink of destruction toward Earth.',
    editions: [
      { type: 'Hardcover', delta: 0 },
      { type: 'Paperback', delta: -10 }
    ]
  },
  {
    id: 'bn-33',
    title: 'Project Hail Mary',
    author: 'Andy Weir',
    category: 'scifi',
    collection: ['bestsellers', 'new-arrivals'],
    price: 30.00,
    originalPrice: null,
    rating: 4.9,
    reviews: 2380,
    pages: 496,
    year: 2021,
    isbn: '978-0-593-13520-4',
    badge: 'New Arrival',
    palette: { bg: '#1C2430', accent: '#E8B85F', text: '#F7F4EC', spine: '#10151D' },
    coverMotif: 'celestial',
    synopsis:
      'Ryland Grace awakens alone on a spacecraft light-years from Earth with his crewmates dead and his memory fractured—only to discover he is humanity’s last hope.',
    editions: [
      { type: 'Hardcover', delta: 0 },
      { type: 'Paperback', delta: -10 }
    ]
  },
  {
    id: 'bn-34',
    title: 'Brave New World',
    author: 'Aldous Huxley',
    category: 'scifi',
    collection: ['staff-picks'],
    price: 24.00,
    originalPrice: null,
    rating: 4.7,
    reviews: 1450,
    pages: 288,
    year: 1932,
    isbn: '978-0-06-085052-4',
    badge: 'Classic',
    palette: { bg: '#1E2D2C', accent: '#DFBC73', text: '#F6F3EA', spine: '#101A19' },
    coverMotif: 'arch',
    synopsis:
      'In a genetically engineered World State where citizens are conditioned for effortless pleasure, Bernard Marx and John “the Savage” question the price of manufactured bliss.',
    editions: [
      { type: 'Hardcover', delta: 0 },
      { type: 'Paperback', delta: -8 }
    ]
  },
  {
    id: 'bn-35',
    title: 'The Left Hand of Darkness',
    author: 'Ursula K. Le Guin',
    category: 'scifi',
    collection: ['staff-picks', 'rare'],
    price: 28.00,
    originalPrice: null,
    rating: 4.8,
    reviews: 920,
    pages: 304,
    year: 1969,
    isbn: '978-0-441-47812-5',
    badge: 'Staff Pick',
    palette: { bg: '#1B2836', accent: '#D8C293', text: '#F6F4EE', spine: '#0F1720' },
    coverMotif: 'waves',
    synopsis:
      'A lone human envoy journeys to the frozen world of Winter to persuade its ambisexual inhabitants to join an interstellar coalition, forging an unforgettable bond across the ice.',
    editions: [
      { type: 'Hardcover', delta: 0 },
      { type: 'Paperback', delta: -10 }
    ]
  },
  {
    id: 'bn-36',
    title: 'Hyperion',
    author: 'Dan Simmons',
    category: 'scifi',
    collection: ['new-arrivals'],
    price: 29.00,
    originalPrice: 34.00,
    rating: 4.8,
    reviews: 1140,
    pages: 482,
    year: 1989,
    isbn: '978-0-553-28368-6',
    badge: 'Hugo Winner',
    palette: { bg: '#2C1B26', accent: '#E3B66B', text: '#FAF5EC', spine: '#190E15' },
    coverMotif: 'orbit',
    synopsis:
      'Seven pilgrims travel toward the Time Tombs on the planet Hyperion, each sharing a haunting tale of love, war, and the enigmatic Shrike.',
    editions: [
      { type: 'Hardcover', delta: 0 },
      { type: 'Paperback', delta: -10 }
    ]
  },
  {
    id: 'bn-37',
    title: 'Sapiens: A Brief History of Humankind',
    author: 'Yuval Noah Harari',
    category: 'history',
    collection: ['bestsellers', 'staff-picks'],
    price: 32.00,
    originalPrice: 38.00,
    rating: 4.8,
    reviews: 2940,
    pages: 464,
    year: 2011,
    isbn: '978-0-06-231609-7',
    badge: 'Bestseller',
    palette: { bg: '#29221A', accent: '#E3B463', text: '#F9F5EB', spine: '#17130E' },
    coverMotif: 'compass',
    synopsis:
      'From foraging bands in East Africa to the age of artificial intelligence, Harari traces how shared myths, agriculture, and money united Homo sapiens to reshape the planet.',
    editions: [
      { type: 'Hardcover', delta: 0 },
      { type: 'Paperback', delta: -11 }
    ]
  },
  {
    id: 'bn-38',
    title: 'Mythos',
    author: 'Stephen Fry',
    category: 'history',
    collection: ['bestsellers', 'new-arrivals'],
    price: 30.00,
    originalPrice: null,
    rating: 4.9,
    reviews: 1580,
    pages: 416,
    year: 2017,
    isbn: '978-0-7181-8872-6',
    badge: 'Bestseller',
    palette: { bg: '#1D2C3A', accent: '#E5C06B', text: '#FAF6EE', spine: '#101922' },
    coverMotif: 'celestial',
    synopsis:
      'Stephen Fry retells the Greek myths—from the birth of Gaia and the rise of Zeus to Prometheus and Pandora—with sparkling wit, drama, and narrative verve.',
    editions: [
      { type: 'Hardcover', delta: 0 },
      { type: 'Paperback', delta: -10 }
    ]
  },
  {
    id: 'bn-39',
    title: 'The Silk Roads: A New History of the World',
    author: 'Peter Frankopan',
    category: 'history',
    collection: ['staff-picks', 'rare'],
    price: 36.00,
    originalPrice: 42.00,
    rating: 4.8,
    reviews: 1120,
    pages: 636,
    year: 2015,
    isbn: '978-1-101-91237-9',
    badge: 'Staff Pick',
    palette: { bg: '#321E18', accent: '#DFB668', text: '#FAF4EA', spine: '#1D100D' },
    coverMotif: 'compass',
    synopsis:
      'Re-centering global history around the trade routes linking Persia, Central Asia, India, and China, Frankopan reveals how ideas, religions, and empires flowed across the East.',
    editions: [
      { type: 'Hardcover', delta: 0 },
      { type: 'Illustrated Edition', delta: 22 }
    ]
  },
  {
    id: 'bn-40',
    title: 'SPQR: A History of Ancient Rome',
    author: 'Mary Beard',
    category: 'history',
    collection: ['bestsellers'],
    price: 31.00,
    originalPrice: null,
    rating: 4.8,
    reviews: 1030,
    pages: 608,
    year: 2015,
    isbn: '978-0-87140-423-7',
    badge: 'Landmark',
    palette: { bg: '#34181A', accent: '#E4BF70', text: '#FAF5EC', spine: '#1E0D0E' },
    coverMotif: 'arch',
    synopsis:
      'Classicist Mary Beard charts Rome’s rise from an obscure Iron Age village to a Mediterranean superpower, illuminating the lives of emperors, slaves, and everyday citizens.',
    editions: [
      { type: 'Hardcover', delta: 0 },
      { type: 'Paperback', delta: -11 }
    ]
  },
  {
    id: 'bn-41',
    title: 'Guns, Germs, and Steel',
    author: 'Jared Diamond',
    category: 'history',
    collection: ['staff-picks'],
    price: 28.00,
    originalPrice: null,
    rating: 4.7,
    reviews: 1490,
    pages: 528,
    year: 1997,
    isbn: '978-0-393-31755-8',
    badge: 'Pulitzer Winner',
    palette: { bg: '#212D24', accent: '#D8B76C', text: '#F6F3EA', spine: '#121A14' },
    coverMotif: 'botanical',
    synopsis:
      'Why did human societies develop at different paces across continents? Jared Diamond examines geography, domesticated crops, and immunity across 13,000 years of history.',
    editions: [
      { type: 'Hardcover', delta: 0 },
      { type: 'Paperback', delta: -9 }
    ]
  },
  {
    id: 'bn-42',
    title: 'The Odyssey (Emily Wilson Translation)',
    author: 'Homer',
    category: 'history',
    collection: ['new-arrivals', 'staff-picks'],
    price: 34.00,
    originalPrice: 40.00,
    rating: 4.9,
    reviews: 1260,
    pages: 592,
    year: 2017,
    isbn: '978-0-393-08905-9',
    badge: 'Acclaimed',
    palette: { bg: '#182936', accent: '#E2BA6A', text: '#F7F4EC', spine: '#0D1720' },
    coverMotif: 'waves',
    synopsis:
      'Emily Wilson’s brisk, musical iambic pentameter brings fresh urgency to Odysseus’s ten-year voyage home to Ithaca past Sirens, Cyclopes, and vengeful gods.',
    editions: [
      { type: 'Hardcover', delta: 0 },
      { type: 'Paperback', delta: -12 }
    ]
  },
  {
    id: 'bn-43',
    title: 'Norse Mythology',
    author: 'Neil Gaiman',
    category: 'history',
    collection: ['new-arrivals', 'bestsellers'],
    price: 26.00,
    originalPrice: null,
    rating: 4.8,
    reviews: 1840,
    pages: 304,
    year: 2017,
    isbn: '978-0-393-60909-7',
    badge: 'Bestseller',
    palette: { bg: '#1D2228', accent: '#D9AE5F', text: '#F5F2EA', spine: '#101317' },
    coverMotif: 'compass',
    synopsis:
      'From the creation of the nine worlds to the twilight of Ragnarök, Neil Gaiman breathes vivid life into Odin, Thor, Freya, and the trickster Loki.',
    editions: [
      { type: 'Hardcover', delta: 0 },
      { type: 'Paperback', delta: -9 }
    ]
  },
  {
    id: 'bn-44',
    title: 'The Hobbit (Illustrated Folio Edition)',
    author: 'J.R.R. Tolkien',
    category: 'rare',
    collection: ['rare', 'bestsellers', 'staff-picks'],
    price: 75.00,
    originalPrice: 90.00,
    rating: 5.0,
    reviews: 1420,
    pages: 368,
    year: 1937,
    isbn: '978-0-00-847188-0',
    badge: 'Collector Edition',
    palette: { bg: '#1E3125', accent: '#E4C16B', text: '#FAF6EC', spine: '#111E16' },
    coverMotif: 'botanical',
    synopsis:
      'Bilbo Baggins is swept from his peaceful hobbit-hole into an unexpected journey with thirteen dwarves to reclaim the Lonely Mountain—presented with Tolkien’s own color plates and fold-out maps.',
    editions: [
      { type: 'Folio Slipcase', delta: 0 },
      { type: 'Signed Archival', delta: 45 }
    ]
  },
  {
    id: 'bn-45',
    title: 'Harry Potter & the Chamber of Secrets (MinaLima)',
    author: 'J.K. Rowling',
    category: 'rare',
    collection: ['rare', 'new-arrivals'],
    price: 44.00,
    originalPrice: 52.00,
    rating: 4.9,
    reviews: 980,
    pages: 400,
    year: 1998,
    isbn: '978-1-338-71653-5',
    badge: 'Foil & Pop-Up',
    palette: { bg: '#182A38', accent: '#E5BD67', text: '#FAF6EE', spine: '#0D1821' },
    coverMotif: 'arch',
    synopsis:
      'The second year at Hogwarts unfolds with interactive paper-engineered elements, fold-out Floo Network fireplaces, and gilded artwork by Studio MinaLima.',
    editions: [
      { type: 'MinaLima Hardcover', delta: 0 },
      { type: 'Slipcase Edition', delta: 28 }
    ]
  },
  {
    id: 'bn-46',
    title: "A Clash of Kings (Collector's Illustrated)",
    author: 'George R.R. Martin',
    category: 'rare',
    collection: ['rare'],
    price: 64.00,
    originalPrice: 76.00,
    rating: 4.9,
    reviews: 760,
    pages: 768,
    year: 1998,
    isbn: '978-1-9848-2115-7',
    badge: 'Limited Print',
    palette: { bg: '#2C1919', accent: '#E1B55C', text: '#FAF4E8', spine: '#190D0D' },
    coverMotif: 'compass',
    synopsis:
      'As a red comet blazes across the sky, five kings contend for the Iron Throne in a clothbound, ribbon-marked collector’s volume featuring over twenty full-color illustrations.',
    editions: [
      { type: 'Clothbound Slipcase', delta: 0 },
      { type: 'Numbered Edition', delta: 50 }
    ]
  },
  {
    id: 'bn-47',
    title: 'The Complete Sherlock Holmes (Leatherbound)',
    author: 'Arthur Conan Doyle',
    category: 'rare',
    collection: ['rare', 'bestsellers'],
    price: 58.00,
    originalPrice: 68.00,
    rating: 4.9,
    reviews: 1180,
    pages: 1096,
    year: 1892,
    isbn: '978-1-4351-1494-4',
    badge: 'Leatherbound',
    palette: { bg: '#2B1F19', accent: '#DFB664', text: '#F9F4EA', spine: '#19110D' },
    coverMotif: 'grid',
    synopsis:
      'All four novels and fifty-six short stories of Baker Street’s peerless consulting detective, bound in debossed leather with gilded page edges and marbled endpapers.',
    editions: [
      { type: 'Gilded Leatherbound', delta: 0 },
      { type: 'Archival Boxed Set', delta: 36 }
    ]
  },
  {
    id: 'bn-48',
    title: 'The Divine Comedy (Gilded Slipcase)',
    author: 'Dante Alighieri',
    category: 'rare',
    collection: ['rare', 'staff-picks'],
    price: 72.00,
    originalPrice: 85.00,
    rating: 4.9,
    reviews: 540,
    pages: 720,
    year: 1320,
    isbn: '978-0-14-119749-4',
    badge: 'Folio Edition',
    palette: { bg: '#26181F', accent: '#E3BA66', text: '#FAF5EB', spine: '#150C11' },
    coverMotif: 'celestial',
    synopsis:
      'Dante’s monumental journey through Inferno, Purgatorio, and Paradiso, accompanied by Gustave Doré’s celebrated engravings on heavyweight archival cotton stock.',
    editions: [
      { type: 'Gilded Slipcase', delta: 0 },
      { type: 'Collector Folio', delta: 40 }
    ]
  },
  {
    id: 'bn-49',
    title: 'The Art of Spirited Away',
    author: 'Hayao Miyazaki',
    category: 'rare',
    collection: ['rare', 'new-arrivals'],
    price: 49.00,
    originalPrice: null,
    rating: 5.0,
    reviews: 890,
    pages: 240,
    year: 2002,
    isbn: '978-1-56931-777-8',
    badge: 'Art Monograph',
    palette: { bg: '#2F1B20', accent: '#EBB767', text: '#FAF5EB', spine: '#1B0E12' },
    coverMotif: 'waves',
    synopsis:
      'Original watercolor backgrounds, character sketches, and production notes from Studio Ghibli’s Academy Award-winning masterpiece, printed in oversized hardcover.',
    editions: [
      { type: 'Oversized Hardcover', delta: 0 },
      { type: 'Slipcase Edition', delta: 25 }
    ]
  },
  {
    id: 'bn-50',
    title: 'Fahrenheit 451 (Signed Archival Edition)',
    author: 'Ray Bradbury',
    category: 'rare',
    collection: ['rare', 'staff-picks'],
    price: 62.00,
    originalPrice: 74.00,
    rating: 4.9,
    reviews: 1090,
    pages: 249,
    year: 1953,
    isbn: '978-1-4516-7331-9',
    badge: 'Collector Edition',
    palette: { bg: '#381B14', accent: '#F0AE5A', text: '#FDF6EC', spine: '#220F0A' },
    coverMotif: 'horizon',
    synopsis:
      'Ray Bradbury’s timeless warning about censorship and the preservation of books, presented in a heat-reactive cloth binding with foil stamping and archival introduction.',
    editions: [
      { type: 'Clothbound Foil', delta: 0 },
      { type: 'Numbered Slipcase', delta: 38 }
    ]
  }
];
