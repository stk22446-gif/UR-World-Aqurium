/**
 * UR WORLD AQUARIUM & PET SHOP - CENTRAL CATALOG DATA SOURCE
 * ==========================================================
 * Single Source of Truth for all Live Pets and Pet Shop Products.
 * 
 * APPROVED LIVE PETS (68):
 * - Dogs & Puppies (12 Breeds)
 * - Cats & Kittens (4 Breeds)
 * - Pet & Songbirds (17 Species & Colour Morphs)
 * - Hamsters & Small Pets (2 Species: Guinea Pig, Hamster)
 * - Aquarium Fish & Shrimp (32 Freshwater, Exotic & Shrimp Varieties)
 * - Rabbits (1: Companion Rabbit with Baby, Adult, Young Pair variants)
 * 
 * APPROVED PET SHOP PRODUCTS (137):
 * - Fish Food (28 Products)
 * - Aquarium Accessories: Stones & Pebbles (11 Varieties)
 * - Indian Fish Tanks (9 Tanks with Tank Top)
 * - Imported Fish Tanks (18 Tanks: 6x8x8 Set, PF Series, RS Series)
 * - Fish Bowls (5 Sizes: 4" to 12")
 * - Wall-Mounted Tanks (5 Sizes: 4" to 12")
 * - Aquarium Accessories: Fish Net (1 Product with 7 Sizes: 3" to 12")
 * - Aquarium Accessories: Air Pumps & Filters (22 Items)
 * - Aquarium Accessories: Submersible Lamp (1 Product with 5 Models: BL 20F..60F)
 * - Aquarium Accessories: Bio Sponge (4 Items: XY2535..XY380)
 * - Aquarium Accessories: UV Light (1 Item: BLF01)
 * - Aquarium Accessories: Turtle Stand (1 Item: TL40 - Enquire for Price)
 * - Bird Accessories: Bird Cages (6 Sizes: 1ft x 1ft to 36x36x18)
 * - Bird Accessories: Wooden Cages (3 Sizes: 18x15x12 to 30x18x24)
 * - Bird Accessories: Breeding Boxes (4 Sizes: 6x6x6 to 12x8x8)
 * - Bird Accessories: Lovebird Breeding Pots (1 Item: 6 Inch)
 */

(function (window) {
  'use strict';

  // 1. TOP-LEVEL CATEGORIES METADATA
  const CATEGORIES_METADATA = {
    "dogs": {
      "id": "dogs",
      "name": "Dogs & Puppies",
      "index": "01",
      "cardTitle": "Dogs & Puppies",
      "badge": "LOYAL COMPANIONS",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1795454280/b2eee979-1dc6-437e-abe9-a01fe3170e09.png",
      "eyebrow": "CANINE COMPANIONS & CARE",
      "heading": "Canine Breeds & Lineup",
      "subheading": "Explore verified canine companions, breed profiles, temperament guides, and ethical care standards.",
      "cardDesc": "Devoted companions filled with affection, loyalty, and boundless joy. We offer trusted guidance on puppy care, nutrition, and training accessories.",
      "specs": [
        {
          "label": "Care",
          "val": "Daily Exercise"
        },
        {
          "label": "Diet",
          "val": "High-Protein"
        },
        {
          "label": "Nature",
          "val": "Affectionate"
        }
      ],
      "collectionUrl": "collections/dogs.html"
    },
    "cats": {
      "id": "cats",
      "name": "Cats & Kittens",
      "index": "02",
      "cardTitle": "Cats & Kittens",
      "badge": "GRACEFUL & CALM",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1795454113/f7410798-5fd5-4ab2-88e3-7a483322d036.png",
      "eyebrow": "FELINE GRACE & AFFECTION",
      "heading": "Feline Breeds & Lineup",
      "subheading": "Explore tranquil, playful, and affectionate cat breeds with verified health inspections.",
      "cardDesc": "Independent, curious, and deeply soothing. Perfect indoor companions that enjoy cozy corners, playful moments, and quality feline nutrition.",
      "specs": [
        {
          "label": "Care",
          "val": "Indoor / Play"
        },
        {
          "label": "Diet",
          "val": "Taurine-Rich"
        },
        {
          "label": "Nature",
          "val": "Gentle & Curious"
        }
      ],
      "collectionUrl": "collections/cats.html"
    },
    "birds": {
      "id": "birds",
      "name": "Pet & Songbirds",
      "index": "03",
      "cardTitle": "Pet & Songbirds",
      "badge": "MELODIC WONDERS",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1795454223/33fd80d0-849f-479b-83a5-b67e03679fac.png",
      "eyebrow": "FEATHERED MELODIES & COLOR",
      "heading": "Bird Species & Collection",
      "subheading": "Explore cheerful songbirds, social parrots, and vibrant finches for joyful homes.",
      "cardDesc": "Charming melodies, vibrant plumage, and spirited intelligence. From cheerful budgies and finches to gentle cockatiels and pet birds.",
      "specs": [
        {
          "label": "Care",
          "val": "Spacious Cage"
        },
        {
          "label": "Diet",
          "val": "Seeds & Fruits"
        },
        {
          "label": "Nature",
          "val": "Social & Vocal"
        }
      ],
      "collectionUrl": "collections/birds.html"
    },
    "small-pets": {
      "id": "small-pets",
      "name": "Hamsters & Small Pets",
      "index": "04",
      "cardTitle": "Hamsters & Small Pets",
      "badge": "SWEET & GENTLE",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1795455443/84d97113-68fb-41f9-9280-bfbf2a1a835c.png",
      "eyebrow": "POCKET PETS & SMALL MAMMALS",
      "heading": "Small Pets & Lineup",
      "subheading": "Discover curious hamsters, playful guinea pigs, and small pocket pets with starter habitat advice.",
      "cardDesc": "Syrian and dwarf hamsters, guinea pigs, and small furry pets. Wonderful first-time pets that enjoy soft bedding, exercise wheels, and fresh treats.",
      "specs": [
        {
          "label": "Care",
          "val": "Wheel & Bedding"
        },
        {
          "label": "Diet",
          "val": "Balanced Muesli"
        },
        {
          "label": "Nature",
          "val": "Quiet & Sweet"
        }
      ],
      "collectionUrl": "collections/small-pets.html"
    },
    "aquarium-fish": {
      "id": "aquarium-fish",
      "name": "Aquarium Fish",
      "index": "05",
      "cardTitle": "Aquarium Fish",
      "badge": "LIVING UNDERWATER ART",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1795456336/0dfee566-b4f3-4890-a71c-09b60ae22136.png",
      "eyebrow": "FRESHWATER ECOSYSTEMS",
      "heading": "Aquarium Fish Collection",
      "subheading": "Healthy, quarantined tropical fish, vibrant schooling species, and showpiece aquatic life.",
      "cardDesc": "Showstopper Bettas, peaceful neon tetras, fancy guppies, and healthy tropical freshwater fish that turn your aquarium into a peaceful sanctuary.",
      "specs": [
        {
          "label": "Care",
          "val": "Filtered Tank"
        },
        {
          "label": "Diet",
          "val": "Spirulina Flakes"
        },
        {
          "label": "Nature",
          "val": "Peaceful & Serene"
        }
      ],
      "collectionUrl": "collections/aquarium-fish.html"
    },
    "rabbits": {
      "id": "rabbits",
      "name": "Rabbits",
      "index": "06",
      "cardTitle": "Rabbits",
      "badge": "GENTLE COMPANIONS",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1795456518/5304e333-3fb1-4319-9a4b-b1835b554bb6.png",
      "eyebrow": "GENTLE COMPANIONS",
      "heading": "Domestic Rabbits & Lineup",
      "subheading": "Soft-furred, docile companion rabbits ideal for family petting and indoor bunny pens.",
      "cardDesc": "Soft-furred, docile domestic rabbits ideal for family petting and indoor bunny pens. Wholesome nutrition, cage accessories, and care guidance.",
      "specs": [
        {
          "label": "Care",
          "val": "Indoor Pen / Play"
        },
        {
          "label": "Diet",
          "val": "Timothy Hay & Greens"
        },
        {
          "label": "Nature",
          "val": "Docile & Affectionate"
        }
      ],
      "collectionUrl": "collections/rabbits.html"
    }
  };

  // 2. LIVE COMPANIONS CATALOGUE (Approved 75 Records)
  const PET_BREEDS_CATALOG = {

    // ==========================================
    // DOGS & PUPPIES
    // ==========================================
    // --- Dog Breeds (Enquire for Price) ---
    "german-shepherd": {
      "id": "german-shepherd",
      "category": "dogs",
      "categoryName": "Dogs & Puppies",
      "name": "German Shepherd",
      "breed": "German Shepherd Dog",
      "isEnquiry": true,
      "price": 0,
      "priceDisplay": "Enquire for Price",
      "badge": "Loyal Guardian",
      "availability": "Enquire for Availability • Direct WhatsApp Confirmation",
      "healthInfo": "Registered lineage, dewormed, core puppy vaccination administered",
      "tagline": "Noble working pedigree celebrated for unwavering loyalty, supreme intelligence, and guardian instincts.",
      "description": "The German Shepherd is renowned globally as the ultimate multi-purpose working and family guardian breed. Highly trainable, brave, and deeply devoted to its family.",
      "characteristics": {
        "temperament": "Loyal, Confident, Courageous",
        "lifespan": "10–14 Years",
        "exercise": "60+ mins daily active exercise",
        "diet": "Large-breed protein nutrition"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797119497/german_shepherd_family.webp"
      ]
    },
    "labrador-retriever": {
      "id": "labrador-retriever",
      "category": "dogs",
      "categoryName": "Dogs & Puppies",
      "name": "Labrador Retriever",
      "breed": "Labrador Retriever",
      "isEnquiry": true,
      "price": 0,
      "priceDisplay": "Enquire for Price",
      "badge": "World's #1 Family Dog",
      "availability": "Enquire for Availability • Direct WhatsApp Confirmation",
      "healthInfo": "Vet health cleared, dewormed, vaccinated as per age protocol",
      "tagline": "Warmhearted, water-loving, and endlessly patient retriever that adores children and active homes.",
      "description": "The Labrador Retriever holds the title of the world's most popular companion dog thanks to its friendly disposition, high intelligence, and gentle mouth.",
      "characteristics": {
        "temperament": "Outgoing, Even-Tempered, Gentle",
        "lifespan": "10–12 Years",
        "exercise": "45–60 mins daily play & walks",
        "diet": "Nutritious balanced canine kibble"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797119490/labrador_family.webp"
      ]
    },
    "great-dane": {
      "id": "great-dane",
      "category": "dogs",
      "categoryName": "Dogs & Puppies",
      "name": "Great Dane",
      "breed": "Deutsche Dogge (Great Dane)",
      "isEnquiry": true,
      "price": 0,
      "priceDisplay": "Enquire for Price",
      "badge": "Gentle Giant",
      "availability": "Enquire for Availability • Direct WhatsApp Confirmation",
      "healthInfo": "Giant breed health screening, joint support guidance, vaccinated",
      "tagline": "Majestic regal stature paired with a famously calm, affectionate, and couch-loving temperament.",
      "description": "The 'Apollo of Dogs,' the Great Dane is an imposing yet thoroughly gentle giant that thrives on companionship, soft beds, and leaning affectionately against its humans.",
      "characteristics": {
        "temperament": "Friendly, Patient, Dependable",
        "lifespan": "8–10 Years",
        "exercise": "Moderate daily walks, avoid over-exercising young joints",
        "diet": "Specialized giant-breed nutrition formula"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797119490/great_dane_family.webp"
      ]
    },
    "pug": {
      "id": "pug",
      "category": "dogs",
      "categoryName": "Dogs & Puppies",
      "name": "Pug",
      "breed": "Pug (Miniature Molosser)",
      "isEnquiry": true,
      "price": 0,
      "priceDisplay": "Enquire for Price",
      "badge": "Charming Comedian",
      "availability": "Enquire for Availability • Direct WhatsApp Confirmation",
      "healthInfo": "Respiratory check passed, dewormed, certified companion litter",
      "tagline": "Comical wrinkled brow, curled tail, and loving house companion with boundless humor.",
      "description": "Known by the motto 'Multum in Parvo' (a lot of dog in a little space), Pugs are playful, sturdy toy companions with endless personality and devotion.",
      "characteristics": {
        "temperament": "Charming, Mischievous, Loving",
        "lifespan": "12–15 Years",
        "exercise": "Short daily walks in temperate weather",
        "diet": "Portion-controlled toy breed kibble"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797119491/pug_family.webp"
      ]
    },
    "pomeranian": {
      "id": "pomeranian",
      "category": "dogs",
      "categoryName": "Dogs & Puppies",
      "name": "Pomeranian",
      "breed": "Pomeranian Spitz",
      "isEnquiry": true,
      "price": 0,
      "priceDisplay": "Enquire for Price",
      "badge": "Spirited Toy Breed",
      "availability": "Enquire for Availability • Direct WhatsApp Confirmation",
      "healthInfo": "Microchipped, vaccinated, plush coat condition, vet checked",
      "tagline": "Fluffy double-coated pocket companion with fox-like alertness and lively, affectionate charm.",
      "description": "Tiny in body but huge in personality, the Pomeranian is an exuberant toy spitz with an iconic lion-like ruff and cheerful intelligence.",
      "characteristics": {
        "temperament": "Lively, Bold, Inquisitive",
        "lifespan": "12–16 Years",
        "exercise": "20–30 mins daily play & indoor activities",
        "diet": "Small-bite nutrient dense puppy food"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797119491/pomeranian_family.webp"
      ]
    },
    "siberian-husky": {
      "id": "siberian-husky",
      "category": "dogs",
      "categoryName": "Dogs & Puppies",
      "name": "Siberian Husky",
      "breed": "Siberian Husky",
      "isEnquiry": true,
      "price": 0,
      "priceDisplay": "Enquire for Price",
      "badge": "Arctic Wonder",
      "availability": "Enquire for Availability • Direct WhatsApp Confirmation",
      "healthInfo": "Clear eye certification, dewormed, vaccinated, energetic disposition",
      "tagline": "Striking wolf-like mask, piercing blue or heterochromatic eyes, and high-energy athletic spirit.",
      "description": "Famous sled dogs of the Siberian Arctic, Huskies possess remarkable endurance, a gentle pack-oriented nature, and expressive vocal personalities.",
      "characteristics": {
        "temperament": "Loyal, Mischievous, Outgoing",
        "lifespan": "12–14 Years",
        "exercise": "60–90 mins vigorous exercise daily",
        "diet": "High-energy clean protein nutrition"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797119494/siberian_husky_family.webp"
      ]
    },
    "dalmatian": {
      "id": "dalmatian",
      "category": "dogs",
      "categoryName": "Dogs & Puppies",
      "name": "Dalmatian",
      "breed": "Dalmatian",
      "isEnquiry": true,
      "price": 0,
      "priceDisplay": "Enquire for Price",
      "badge": "Distinctive Spots",
      "availability": "Enquire for Availability • Direct WhatsApp Confirmation",
      "healthInfo": "Hearing tested, vaccinated, sound pedigree, dewormed",
      "tagline": "Sleek athletic carriage decorated with iconic spotted coat; loyal, energetic, and dignified.",
      "description": "An elegant, muscular carriage dog with an unforgettable spotted coat. Dalmatians are devoted family protectors, spirited running partners, and graceful companions.",
      "characteristics": {
        "temperament": "Energetic, Sensitive, Playful",
        "lifespan": "11–13 Years",
        "exercise": "1+ hour active daily running or agility",
        "diet": "Low-purine high quality canine nutrition"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797119496/dalmatian_family.webp"
      ]
    },
    "shih-tzu": {
      "id": "shih-tzu",
      "category": "dogs",
      "categoryName": "Dogs & Puppies",
      "name": "Shih Tzu",
      "breed": "Shih Tzu (Lion Dog)",
      "isEnquiry": true,
      "price": 0,
      "priceDisplay": "Enquire for Price",
      "badge": "Imperial Lap Dog",
      "availability": "Enquire for Availability • Direct WhatsApp Confirmation",
      "healthInfo": "Hypoallergenic coat check, vaccinated, dewormed, certified health records",
      "tagline": "Flowing silky locks and sweet expressive eyes bred exclusively for royal lap companionship.",
      "description": "Bred centuries ago for Chinese emperors, the Shih Tzu is a warmhearted, non-shedding toy dog whose primary mission in life is to love and be loved.",
      "characteristics": {
        "temperament": "Affectionate, Playful, Outgoing",
        "lifespan": "10–16 Years",
        "exercise": "Short relaxed daily neighborhood strolls",
        "diet": "Small-breed kibble with coat-enriching oils"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797119493/shih_tzu_family.webp"
      ]
    },
    "beagle": {
      "id": "beagle",
      "category": "dogs",
      "categoryName": "Dogs & Puppies",
      "name": "Beagle",
      "breed": "Beagle Hound",
      "isEnquiry": true,
      "price": 0,
      "priceDisplay": "Enquire for Price",
      "badge": "Merry Scent Hound",
      "availability": "Enquire for Availability • Direct WhatsApp Confirmation",
      "healthInfo": "Vaccinated, dewormed, healthy floppy ears, sound hound conformation",
      "tagline": "Sturdy scent hound with soulful droopy ears, merry disposition, and tail that never stops wagging.",
      "description": "Compact, hardy, and cheerful, Beagles are fantastic family pets with an endearing pleading look, warm disposition, and keen scenting instinct.",
      "characteristics": {
        "temperament": "Merry, Friendly, Curious",
        "lifespan": "12–15 Years",
        "exercise": "45 mins daily scent walks and games",
        "diet": "Balanced medium-breed dog food"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797119494/beagle_family.webp"
      ]
    },
    "cocker-spaniel": {
      "id": "cocker-spaniel",
      "category": "dogs",
      "categoryName": "Dogs & Puppies",
      "name": "Cocker Spaniel",
      "breed": "English / American Cocker Spaniel",
      "isEnquiry": true,
      "price": 0,
      "priceDisplay": "Enquire for Price",
      "badge": "Silky & Gentle",
      "availability": "Enquire for Availability • Direct WhatsApp Confirmation",
      "healthInfo": "Ear canals clean, vaccinated, vet health approved, dewormed",
      "tagline": "Lush feathered ears, gentle loving eyes, and joyful, tail-wagging family companionship.",
      "description": "The beloved Cocker Spaniel enchants with its dark melting eyes, silky feathered coat, and delightful desire to please everyone it meets.",
      "characteristics": {
        "temperament": "Gentle, Smart, Happy",
        "lifespan": "10–14 Years",
        "exercise": "45 mins active walks & fetch sessions",
        "diet": "Balanced protein and omega nutrition"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797119495/cocker_spaniel_family.webp"
      ]
    },
    "mudul-dog": {
      "id": "mudul-dog",
      "category": "dogs",
      "categoryName": "Dogs & Puppies",
      "name": "Mudul Dog",
      "breed": "Mudhol Hound (Caravan Hound)",
      "isEnquiry": true,
      "price": 0,
      "priceDisplay": "Enquire for Price",
      "badge": "Native Sight Hound",
      "availability": "Enquire for Availability • Direct WhatsApp Confirmation",
      "healthInfo": "Robust indigenous immunity, vet checked, vaccinated, dewormed",
      "tagline": "Ancient, deeply loyal Indian sight hound renowned for unmatched speed, lean grace, and devoted guarding.",
      "description": "An extraordinary indigenous sight hound native to the Deccan Plateau of Karnataka. Aerodynamic, fierce in defense of its masters, and exceptionally hardy in Indian climates.",
      "characteristics": {
        "temperament": "Fiercely Loyal, Independent, Alert",
        "lifespan": "12–15 Years",
        "exercise": "Open sprints and vigorous running exercises",
        "diet": "Lean protein, rice, bone broth & calcium"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797119490/mudhol_hound_family.webp"
      ]
    },
    "raj-plirm": {
      "id": "raj-plirm",
      "category": "dogs",
      "categoryName": "Dogs & Puppies",
      "name": "Raj Plirm",
      "breed": "Rajapalayam Hound (Indian Royal Sight Hound)",
      "isEnquiry": true,
      "price": 0,
      "priceDisplay": "Enquire for Price",
      "badge": "Royal Indian Hound",
      "availability": "Enquire for Availability • Direct WhatsApp Confirmation",
      "healthInfo": "Pure white coat, pink skin pigmentation checked, vaccinated, dewormed",
      "tagline": "Historic milky-white southern Indian sight hound with distinctive pink nose and brave protective fidelity.",
      "description": "The majestic Rajapalayam was bred by Tamil royalty for hunting and estate guarding. Characterized by its milky-white coat, pink nose, and fearless, aristocratic loyalty.",
      "characteristics": {
        "temperament": "Courageous, Dignified, Loyal",
        "lifespan": "10–12 Years",
        "exercise": "Daily brisk walks and secure running space",
        "diet": "Fresh meats, wholesome grains, vet supplements"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797119492/rajapalayam_family.webp"
      ]
    },

    // ==========================================
    // CATS & KITTENS
    // ==========================================
    // --- Cat Breeds (Persian, Domestic, Siberian, Himalayan) ---
    "persian-cat": {
      "id": "persian-cat",
      "category": "cats",
      "categoryName": "Cats & Kittens",
      "name": "Persian Cat",
      "breed": "Persian Longhair",
      "unit": "Per Piece",
      "badge": "Royal Longhair",
      "price": 7500,
      "reservationDeposit": 1500,
      "availability": "Available for Reservation • In-Store Handover",
      "variants": [
        {
          "id": "baby",
          "name": "Baby (Per Piece)",
          "price": 7500,
          "default": true
        },
        {
          "id": "adult",
          "name": "Adult (Per Piece)",
          "price": 8000
        }
      ],
      "healthInfo": "Vaccinated, dewormed, litter trained, groomed coat, vet certified",
      "tagline": "Luxuriously coated, calm, and affectionate companion with sweet pansy-like facial expression.",
      "description": "The Persian is the aristocrat of cat breeds, famous for its lavish flowing coat, pansy-like sweet face, and peaceful lap-warming temperament.",
      "characteristics": {
        "temperament": "Calm, Sweet, Quiet",
        "lifespan": "12–17 Years",
        "diet": "Premium kitten/cat kibble, omega coat supplement",
        "housing": "Indoor sanctuary with soft bedding & scratching posts"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797112564/persian_cats.webp"
      ]
    },
    "domestic-cat": {
      "id": "domestic-cat",
      "category": "cats",
      "categoryName": "Cats & Kittens",
      "name": "Domestic Cat",
      "breed": "Domestic Short-Hair Kitten",
      "unit": "Per Piece",
      "badge": "Playful & Loving",
      "price": 300,
      "reservationDeposit": 100,
      "availability": "Available in Shop • Immediate Adoption",
      "variants": [
        {
          "id": "baby",
          "name": "Baby (Per Piece)",
          "price": 300,
          "default": true
        }
      ],
      "healthInfo": "Vet health inspected, active and playful, dewormed, litter trained",
      "tagline": "Resilient, spirited local companion kitten with high affection and natural pest deterrence.",
      "description": "Hardy, intelligent, and deeply devoted. Domestic short-hairs adapt seamlessly to family homes, bringing boundless playful energy, gentle purrs, and warm companionship.",
      "characteristics": {
        "temperament": "Adaptable, Playful, Loyal",
        "lifespan": "15–20 Years",
        "diet": "Wholesome wet & dry cat food, fresh clean water",
        "housing": "Indoor home environment with interactive cat toys"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797112566/domestic_cat.webp"
      ]
    },
    "siberian-cat": {
      "id": "siberian-cat",
      "category": "cats",
      "categoryName": "Cats & Kittens",
      "name": "Siberian Cat",
      "breed": "Siberian Forest Cat",
      "unit": "Per Piece",
      "badge": "Hypoallergenic Coat",
      "price": 7500,
      "reservationDeposit": 1500,
      "availability": "Available for Reservation • In-Store Handover",
      "variants": [
        {
          "id": "baby",
          "name": "Baby (Per Piece)",
          "price": 7500,
          "default": true
        },
        {
          "id": "adult",
          "name": "Adult (Per Piece)",
          "price": 10000
        }
      ],
      "healthInfo": "Core vaccinations administered, microchip ready, dewormed, robust build",
      "tagline": "Magnificent hypoallergenic triple-coated feline with loving dog-like devotion.",
      "description": "An ancient Russian forest breed possessing powerful muscular grace, an all-weather waterproof coat, and an affectionate, adventurous dog-like personality.",
      "characteristics": {
        "temperament": "Affectionate, Intelligent, Agile",
        "lifespan": "12–15 Years",
        "diet": "High-protein carnivorous diet, salmon oil",
        "housing": "Indoor home with tall climbing towers"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797112565/Siberian_cats.webp"
      ]
    },
    "himalayan-cat": {
      "id": "himalayan-cat",
      "category": "cats",
      "categoryName": "Cats & Kittens",
      "name": "Himalayan Cat",
      "breed": "Himalayan Persian Colourpoint",
      "unit": "Per Piece",
      "badge": "Sapphire Eyes",
      "price": 10000,
      "reservationDeposit": 2000,
      "availability": "Available for Reservation • In-Store Handover",
      "variants": [
        {
          "id": "baby",
          "name": "Baby (Per Piece)",
          "price": 10000,
          "default": true
        },
        {
          "id": "adult",
          "name": "Adult (Per Piece)",
          "price": 12000
        }
      ],
      "healthInfo": "Pedigree certified line, vaccinations updated, eyes clean, vet inspected",
      "tagline": "Exquisite Persian-type build with striking Siamese colour-point markings and sapphire eyes.",
      "description": "Combining the sweet, placid temperament of the Persian with the striking mask, points, and hypnotic blue eyes of the Siamese. A truly breathtaking companion cat.",
      "characteristics": {
        "temperament": "Docile, Gentle, People-Oriented",
        "lifespan": "12–15 Years",
        "diet": "Premium feline nutrition, dental treats, fresh water",
        "housing": "Peaceful indoor household with daily coat combing"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797112567/himalayan_cats.webp"
      ]
    },

    // ==========================================
    // PET & SONGBIRDS
    // ==========================================
    // --- Budgerigars, Conures & Lovebirds ---
    "budgerigar": {
      "id": "budgerigar",
      "category": "birds",
      "categoryName": "Pet & Songbirds",
      "name": "Budgerigar (Budgie)",
      "breed": "Budgerigar (Melopsittacus undulatus)",
      "unit": "Pair",
      "badge": "Playful Chirper",
      "price": 750,
      "reservationDeposit": 250,
      "availability": "Available for Reservation • In-Store Handover",
      "age": "Young / Adult",
      "quantityOptions": [
        "Pair"
      ],
      "ageOptions": [
        "Young",
        "Adult"
      ],
      "variants": [
        {
          "id": "young-pair",
          "name": "Young Pair",
          "price": 750,
          "default": true
        },
        {
          "id": "adult-pair",
          "name": "Adult Pair",
          "price": 1200
        }
      ],
      "healthInfo": "Active aviary flock, balanced seed & mineral diet, vet health verified",
      "tagline": "Vibrant, social parakeets known for cheerful chirps, gentle nature, and easy care.",
      "description": "The Budgerigar is among the world's most beloved companion birds, celebrated for its playful intelligence, cheerful vocal chirps, and vivid colour varieties. Perfectly suited for beginner and experienced bird lovers alike.",
      "characteristics": {
        "temperament": "Social, Curious, Cheerful",
        "lifespan": "7–12 Years",
        "diet": "Seeds, Millets, Fresh Greens & Cuttlebone",
        "housing": "Spacious Wire Flight Cage with Perches"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797114412/budgerigars.webp"
      ]
    },
    "sun-conure": {
      "id": "sun-conure",
      "category": "birds",
      "categoryName": "Pet & Songbirds",
      "name": "Sun Conure",
      "breed": "Sun Parakeet (Aratinga solstitialis)",
      "unit": "Pair",
      "badge": "Brilliant Colours",
      "price": 25000,
      "reservationDeposit": 5000,
      "availability": "Available for Reservation • In-Store Handover",
      "age": "Young / Adult",
      "quantityOptions": [
        "Pair"
      ],
      "ageOptions": [
        "Young",
        "Adult"
      ],
      "variants": [
        {
          "id": "young",
          "name": "Young (Pair)",
          "price": 25000,
          "default": true
        },
        {
          "id": "adult",
          "name": "Adult (Pair)",
          "price": 30000
        }
      ],
      "healthInfo": "Comprehensive health check, closed-banded, acclimatized to premium nutrition",
      "tagline": "Stunning golden-yellow and fiery orange plumage with deep affectionate companion personality.",
      "description": "The Sun Conure is a showstopper South American parrot renowned for its radiant rainbow colours and loving, cuddly disposition. Highly interactive, curious, and devoted to its human family.",
      "characteristics": {
        "temperament": "Affectionate, Playful, Vocal",
        "lifespan": "25–30 Years",
        "diet": "Pellets, Exotic Seeds, Fruits & Veggies",
        "housing": "Large parrot cage with climbing ladders & toys"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797114388/sun_conures.webp"
      ]
    },
    "lovebirds": {
      "id": "lovebirds",
      "category": "birds",
      "categoryName": "Pet & Songbirds",
      "name": "Lovebirds",
      "breed": "Agapornis Lovebird Pair",
      "unit": "Pair",
      "badge": "Bonded Pair",
      "price": 2800,
      "reservationDeposit": 500,
      "availability": "Available for Reservation • In-Store Handover",
      "variants": [
        {
          "id": "green",
          "name": "Green (Pair)",
          "price": 2800,
          "default": true
        },
        {
          "id": "blue",
          "name": "Blue (Pair)",
          "price": 3500
        },
        {
          "id": "yellow",
          "name": "Yellow (Pair)",
          "price": 3500
        }
      ],
      "healthInfo": "Bonded aviary pair, active grooming, complete nutritional support",
      "tagline": "Charming, deeply devoted pocket parrots in vibrant green, blue, and yellow colour mutations.",
      "description": "Lovebirds are famous for their affectionate pair bonding, acrobatic energy, and expressive chirps. These petite parrots thrive in spacious cages with enrichment perches and toys.",
      "characteristics": {
        "temperament": "Affectionate, Inquisitive, Feisty",
        "lifespan": "10–15 Years",
        "diet": "Small parrot seed mix, millets, leafy greens",
        "housing": "Minimum 24x18x24 inch cage with bathing dish"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797114389/lovebirds.webp"
      ]
    },

    // --- Finches ---
    "finches": {
      "id": "finches",
      "category": "birds",
      "categoryName": "Pet & Songbirds",
      "name": "Finches",
      "breed": "Estrildid Finch Pair",
      "unit": "Pair",
      "badge": "Musical Aviary",
      "price": 750,
      "reservationDeposit": 200,
      "availability": "Available in Shop • Instant Adoption",
      "variants": [
        {
          "id": "adult-pair",
          "name": "Adult (Pair)",
          "price": 750,
          "default": true
        }
      ],
      "healthInfo": "Aviary acclimatized, active fliers, wholesome seed and grit diet",
      "tagline": "Delightful, active aviary birds known for soft melodic beeps and colorful social flitting.",
      "description": "Finches bring peaceful vitality and soothing song to any home. They are quiet, clean, and best enjoyed in peaceful pairs or harmonious aviary flights.",
      "characteristics": {
        "temperament": "Peaceful, Active, Musical",
        "lifespan": "5–8 Years",
        "diet": "Finch seed blend, spray millet, mineral grit",
        "housing": "Horizontal flight cage with multiple natural perches"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797114390/finches.webp"
      ]
    },

    // --- Cockatiels (Grey, Pearl, Albino) ---
    "grey-cockatiel": {
      "id": "grey-cockatiel",
      "category": "birds",
      "categoryName": "Pet & Songbirds",
      "name": "Grey Cockatiel",
      "breed": "Normal Grey Cockatiel (Nymphicus hollandicus)",
      "unit": "Pair",
      "badge": "Whistling Genius",
      "price": 4500,
      "reservationDeposit": 1000,
      "availability": "Available for Reservation • In-Store Handover",
      "healthInfo": "Health checked, calm temperament, whistle trained, core diet",
      "tagline": "Classic natural grey cockatiel with bright orange cheek patches and whistling intelligence.",
      "description": "The Grey Cockatiel is beloved worldwide for its gentle nature, expressive feather crest, and uncanny ability to mimic tunes and whistles. A loyal family companion.",
      "characteristics": {
        "temperament": "Gentle, Musical, Affectionate",
        "lifespan": "15–20 Years",
        "diet": "Cockatiel seed mix, pellets, sprouts, cuttlefish bone",
        "housing": "Tall flight cage with horizontal bars for climbing"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797114392/Grey_cockatiel.webp"
      ]
    },
    "pearl-cockatiel": {
      "id": "pearl-cockatiel",
      "category": "birds",
      "categoryName": "Pet & Songbirds",
      "name": "Pearl Cockatiel",
      "breed": "Pearl Mutation Cockatiel",
      "unit": "Pair",
      "badge": "Lace Wing Pattern",
      "price": 6000,
      "reservationDeposit": 1500,
      "availability": "Available for Reservation • In-Store Handover",
      "healthInfo": "Aviary raised, healthy plumage, vet checked, nutritious feeding regimen",
      "tagline": "Exquisite feathered lacework with gentle disposition and melodic personality.",
      "description": "The Pearl Cockatiel features delicate scalloped patterns across its wings and back, creating an ornamental lace effect. Sweet-natured, sociable, and fond of head scratches.",
      "characteristics": {
        "temperament": "Docile, Curious, Vocal",
        "lifespan": "15–20 Years",
        "diet": "Seeds, fresh vegetables, calcium blocks",
        "housing": "Medium to large bird cage with diverse perches"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797114393/pearl-cockatiel.webp"
      ]
    },
    "albino-cockatiel": {
      "id": "albino-cockatiel",
      "category": "birds",
      "categoryName": "Pet & Songbirds",
      "name": "Albino Cockatiel",
      "breed": "Whiteface Lutino Cockatiel",
      "unit": "Pair",
      "badge": "Pure Snow White",
      "price": 7500,
      "reservationDeposit": 1500,
      "availability": "Available for Reservation • In-Store Handover",
      "healthInfo": "Pure genetics, healthy eyes and crest, dewormed, vet verified",
      "tagline": "Pure snow-white plumage with ruby eyes, rare beauty, and gentle nature.",
      "description": "A rare and prized colour mutation completely devoid of grey and yellow pigments. The Albino Cockatiel displays an ethereal pure white elegance paired with typical cockatiel sweetness.",
      "characteristics": {
        "temperament": "Gentle, Calm, Affectionate",
        "lifespan": "15–20 Years",
        "diet": "Nutritional seed blends, vitamins, green veggies",
        "housing": "Indoor wire flight cage with soft rope perches"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797114395/albino-cockatiel.webp"
      ]
    },

    // --- Doves ---
    "diamond-dove": {
      "id": "diamond-dove",
      "category": "birds",
      "categoryName": "Pet & Songbirds",
      "name": "Diamond Dove",
      "breed": "Geopelia cuneata",
      "unit": "Pair",
      "badge": "Peaceful Coo",
      "price": 3000,
      "reservationDeposit": 600,
      "availability": "Available in Shop • Instant Adoption",
      "healthInfo": "Healthy aviary pairs, calm behavior, clean feathers and bright eyes",
      "tagline": "Petite Australian ground dove adorned with delicate white diamond wing spots.",
      "description": "One of the world's smallest doves, the Diamond Dove has soft blue-grey plumage, brilliant red eye rings, and starry diamond-dusted wings. Celebrated for its tranquil, soothing coo.",
      "characteristics": {
        "temperament": "Placid, Gentle, Quiet",
        "lifespan": "10–14 Years",
        "diet": "Small dove and finch seed mix, fine grit",
        "housing": "Spacious horizontal cage with ground walking space"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797114396/dove-pair.webp"
      ]
    },

    // --- Conures ---
    "pineapple-conure": {
      "id": "pineapple-conure",
      "category": "birds",
      "categoryName": "Pet & Songbirds",
      "name": "Pineapple Conure",
      "breed": "Green-Cheeked Conure Mutation",
      "unit": "Pair",
      "badge": "Warm Tropical Blend",
      "price": 9000,
      "reservationDeposit": 2000,
      "availability": "Available for Reservation • In-Store Handover",
      "variants": [
        {
          "id": "adult-pair",
          "name": "Adult (Pair)",
          "price": 9000,
          "default": true
        }
      ],
      "healthInfo": "Full health examination, closed-ring banded, active and hand-tamed",
      "tagline": "Warm red and golden chest mutation of the green-cheeked conure; curious and gentle.",
      "description": "A stunning visual blend of cinnamon and yellow-sided mutations, the Pineapple Conure exhibits bright lime wings, a ruby chest, and pearly cheeks. Very playful and quieter than larger conures.",
      "characteristics": {
        "temperament": "Playful, Loving, Intelligent",
        "lifespan": "20–25 Years",
        "diet": "Pellets, seed mix, fresh fruit slices, vegetables",
        "housing": "Sturdy wire cage with foraging toys and perches"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797114398/Pineapple_Conure.webp"
      ]
    },

    // --- Lovebirds ---
    "african-lovebirds-albino": {
      "id": "african-lovebirds-albino",
      "category": "birds",
      "categoryName": "Pet & Songbirds",
      "name": "African Lovebirds (Albino)",
      "breed": "Agapornis personatus / fischeri Albino",
      "unit": "Pair",
      "badge": "Exotic White Mutation",
      "price": 3500,
      "reservationDeposit": 700,
      "availability": "Available for Reservation • In-Store Handover",
      "healthInfo": "Active paired companions, pristine plumage, routine vet check cleared",
      "tagline": "Striking pure white African lovebird pair with bright pink beaks and playful spirit.",
      "description": "The Albino African Lovebird displays a breathtaking pure white coat, striking ruby eyes, and soft pink feet. Active, curious, and intensely bonded as a companion pair.",
      "characteristics": {
        "temperament": "Energetic, Loyal, Inquisitive",
        "lifespan": "10–15 Years",
        "diet": "Premium lovebird mix, green leaves, mineral stone",
        "housing": "Medium flight cage with shredding toys and branches"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797114400/African_Lovebirds__Albino.webp"
      ]
    },

    // --- Sparrows ---
    "java-sparrow": {
      "id": "java-sparrow",
      "category": "birds",
      "categoryName": "Pet & Songbirds",
      "name": "Java Sparrow",
      "breed": "Lonchura oryzivora",
      "unit": "Pair",
      "badge": "Silky Slate & Rose",
      "price": 1900,
      "reservationDeposit": 400,
      "availability": "Available in Shop • Instant Adoption",
      "healthInfo": "Flock healthy, robust posture, smooth feathering, clean bill of health",
      "tagline": "Gentle aviary finch with distinctive coral beak, white cheek patches, and peaceful chirp.",
      "description": "A dignified, peaceful cage companion boasting satin blue-grey body feathers, a velvet black cap, snowy cheek rounds, and an unmistakable rosy pink bill. Delightful to watch.",
      "characteristics": {
        "temperament": "Gentle, Clean, Gregarious",
        "lifespan": "7–10 Years",
        "diet": "Paddy rice, millet, canary seed, egg food",
        "housing": "Wide horizontal cage with shallow bath dish"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797114401/Java_Sparrow.webp"
      ]
    },

    // --- Sun Conure Colour Morphs ---
    "green-yellow-sun-conure": {
      "id": "green-yellow-sun-conure",
      "category": "birds",
      "categoryName": "Pet & Songbirds",
      "name": "Green Cheek Conure",
      "breed": "Sun Conure Colour Morph (Aratinga solstitialis)",
      "unit": "Variant Dependent",
      "badge": "Exotic Conure",
      "price": 4500,
      "reservationDeposit": 1000,
      "availability": "Available for Reservation • In-Store Handover",
      "age": "Hand-feeding Chicks / Breeding Pair",
      "variants": [
        {
          "id": "breeding-pair",
          "name": "Breeding Pair",
          "price": 7500
        },
        {
          "id": "hand-feeding-chicks",
          "name": "Hand-feeding Chicks",
          "price": 4500,
          "default": true
        }
      ],
      "healthInfo": "Vet health inspected, closed banded, thriving on hand-feeding formula / aviary seeds",
      "tagline": "Radiant green and yellow plumage with playful personality, high intelligence, and cuddly affection.",
      "description": "The Green Cheek Conure is a gorgeous colour variation of the beloved South American conure. Renowned for vibrant plumage, friendly disposition, and interactive companion bonding.",
      "characteristics": {
        "temperament": "Playful, Affectionate, Interactive",
        "lifespan": "20–30 Years",
        "diet": "Pellets, seed mix, hand-feeding formula (chicks), fresh fruits",
        "housing": "Spacious flight cage with perches and foraging toys"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797114403/green_cheek_conure.webp"
      ]
    },

    // --- Exotic Parrots, Cockatoos & Macaws ---
    "cockatoo": {
      "id": "cockatoo",
      "category": "birds",
      "categoryName": "Pet & Songbirds",
      "name": "Cockatoo",
      "breed": "Cockatoo (Cacatuidae)",
      "unit": "Single",
      "badge": "Majestic Companion",
      "price": 250000,
      "reservationDeposit": 25000,
      "availability": "Available for Reservation • In-Store Handover",
      "age": "Baby",
      "variants": [
        {
          "id": "baby",
          "name": "Baby",
          "price": 250000,
          "default": true
        }
      ],
      "healthInfo": "Closed banded, DNA sexed certificate, comprehensive avian health clearance",
      "tagline": "Remarkable companion parrot known for dramatic crest feathers, profound intelligence, and deep devotion.",
      "description": "Cockatoos are among the most magnificent parrots in the world, celebrated for their expressive movable crest, high social intelligence, and deeply affectionate nature.",
      "characteristics": {
        "temperament": "Affectionate, Intelligent, Social",
        "lifespan": "40–60+ Years",
        "diet": "Nutrient-balanced parrot pellets, nuts, seeds, fresh produce",
        "housing": "Extra-large heavy-gauge parrot aviary with enrichment toys"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797114404/cockatoo.webp"
      ]
    },
    "macaw": {
      "id": "macaw",
      "category": "birds",
      "categoryName": "Pet & Songbirds",
      "name": "Macaw",
      "breed": "Macaw (Ara sp.)",
      "unit": "Single",
      "badge": "Showstopper Giant",
      "price": 150000,
      "reservationDeposit": 15000,
      "availability": "Available for Reservation • In-Store Handover",
      "age": "Baby",
      "variants": [
        {
          "id": "baby",
          "name": "Baby",
          "price": 150000,
          "default": true
        }
      ],
      "healthInfo": "Avian vet checked, DNA certified, hand-tamed and well socialized",
      "tagline": "Breathtaking rainbow plumage and extraordinary intellect — the undisputed royalty of the parrot world.",
      "description": "Macaws are iconic neotropical parrots featuring vibrant plumage, impressive wingspans, and engaging playful personalities. Hand-raised babies form indelible lifelong bonds with their human companions.",
      "characteristics": {
        "temperament": "Outgoing, Intelligent, Playful",
        "lifespan": "50–70+ Years",
        "diet": "Large parrot pellets, macadamia/walnuts, wholesome fresh fruits",
        "housing": "Extra-large walk-in aviary or massive heavy-duty cage"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797114406/macaw.webp"
      ]
    },
    "galah-cockatoo": {
      "id": "galah-cockatoo",
      "category": "birds",
      "categoryName": "Pet & Songbirds",
      "name": "Galah Cockatoo",
      "breed": "Rose-breasted Cockatoo (Eolophus roseicapilla)",
      "unit": "Single",
      "badge": "Rose-Breasted Wonder",
      "price": 120000,
      "reservationDeposit": 12000,
      "availability": "Available for Reservation • In-Store Handover",
      "age": "Baby",
      "variants": [
        {
          "id": "baby",
          "name": "Baby",
          "price": 120000,
          "default": true
        }
      ],
      "healthInfo": "Closed banded, vet checked, DNA sexed, hand-raised and docile",
      "tagline": "Distinctive rose-pink chest with silver-grey wings; charming, playful, and affectionate acrobat.",
      "description": "Also known as the Rose-breasted Cockatoo, the Galah is beloved worldwide for its striking pink-and-grey plumage, affectionate personality, and comical acrobatic antics.",
      "characteristics": {
        "temperament": "Playful, Affectionate, Comical",
        "lifespan": "40–50 Years",
        "diet": "Low-fat parrot pellets, seeds, sprouted grains, fresh greens",
        "housing": "Spacious flight cage with plenty of chewing toys"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797114407/galah_cockatoo.webp"
      ]
    },
    "eclectus-parrot": {
      "id": "eclectus-parrot",
      "category": "birds",
      "categoryName": "Pet & Songbirds",
      "name": "Eclectus Parrot",
      "breed": "Eclectus Parrot (Eclectus roratus)",
      "unit": "Single",
      "badge": "Brilliant Dimorphism",
      "price": 75000,
      "reservationDeposit": 10000,
      "availability": "Available for Reservation • In-Store Handover",
      "age": "Young / Adult",
      "variants": [
        {
          "id": "standard",
          "name": "Standard",
          "price": 75000,
          "default": true
        }
      ],
      "healthInfo": "Full health inspection, closed banded, specialized fiber-rich nutrition regimen",
      "tagline": "Spectacular emerald green (male) or vivid crimson and royal blue (female) feathers with calm intelligence.",
      "description": "The Eclectus Parrot is renowned for its extreme sexual dimorphism and tranquil, thoughtful personality. They possess silky plumage and an inquisitive, gentle nature.",
      "characteristics": {
        "temperament": "Calm, Gentle, Inquisitive",
        "lifespan": "30–40 Years",
        "diet": "Fresh fruits, vegetables, sprouted legumes, specialized soft diet",
        "housing": "Large parrot cage with natural branches and perches"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797114409/eclectus_parrots.webp"
      ]
    },
    "african-grey-parrot": {
      "id": "african-grey-parrot",
      "category": "birds",
      "categoryName": "Pet & Songbirds",
      "name": "African Grey Parrot",
      "breed": "Congo African Grey (Psittacus erithacus)",
      "unit": "Single",
      "badge": "Genius Talker",
      "price": 75000,
      "reservationDeposit": 10000,
      "availability": "Available for Reservation • In-Store Handover",
      "age": "Young / Adult",
      "variants": [
        {
          "id": "standard",
          "name": "Standard",
          "price": 75000,
          "default": true
        }
      ],
      "healthInfo": "Closed banded, DNA health tested, calcium-balanced aviary diet",
      "tagline": "World-famous for legendary cognitive intelligence, problem-solving skills, and unmatched vocal mimicry.",
      "description": "The African Grey is celebrated as the intellectual giant of the bird world. With shimmering silver-grey plumage and a brilliant scarlet tail, they form profound communicative bonds with their families.",
      "characteristics": {
        "temperament": "Highly Intelligent, Sensitive, Loyal",
        "lifespan": "40–60 Years",
        "diet": "Calcium-rich parrot pellets, nuts, seeds, fresh vegetables",
        "housing": "Substantial wire cage with puzzle and foraging toys"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797114411/african_grey_parrot.webp"
      ]
    },

    // ==========================================
    // HAMSTERS & SMALL PETS
    // ==========================================
    // --- Guinea Pigs ---
    "guinea-pig": {
      "id": "guinea-pig",
      "category": "small-pets",
      "categoryName": "Hamsters & Small Pets",
      "name": "Guinea Pig",
      "breed": "Domestic Cavy (Cavia porcellus)",
      "unit": "Pair",
      "badge": "Gentle & Vocal",
      "price": 1500,
      "reservationDeposit": 300,
      "availability": "Available in Shop • Instant Adoption",
      "healthInfo": "Healthy coat, dewormed, Vitamin C fortified diet, vet inspected",
      "tagline": "Affectionate, social companion pair that chirps excitedly at veggie time and loves lap cuddles.",
      "description": "Guinea pigs are celebrated for their gentle nature, rarely biting and communicating with cheerful wheeks and purrs. They thrive as bonded pairs with daily fresh vegetables.",
      "characteristics": {
        "temperament": "Gentle, Social, Vocal",
        "lifespan": "5–8 Years",
        "diet": "Unlimited timothy hay, Vitamin-C pellets, bell peppers",
        "housing": "Flat-bottom spacious cage with cozy hideouts"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797115171/guinea_pigs.webp"
      ]
    },

    // --- Hamsters ---
    "hamster": {
      "id": "hamster",
      "category": "small-pets",
      "categoryName": "Hamsters & Small Pets",
      "name": "Hamster",
      "breed": "Domestic Dwarf / Syrian Companion",
      "unit": "Pair",
      "badge": "Pocket Companion",
      "price": 1200,
      "reservationDeposit": 250,
      "availability": "Available in Shop • Instant Adoption",
      "healthInfo": "Active nocturnal runner, clean pouches, parasite free",
      "tagline": "Curious pocket companion pair that loves tunnel exploration and wheel running.",
      "description": "Hamsters are charming small pets with amusing cheek pouches, boundless wheel-running energy, and fascinating burrowing habits. Easy to care for and quiet roommates.",
      "characteristics": {
        "temperament": "Curious, Solitary / Paired, Active",
        "lifespan": "2–3 Years",
        "diet": "Hamster seed & grain mix, mealworms, occasional fruit",
        "housing": "Deep-bedding tank or wire cage with running wheel"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797115171/hamster.webp"
      ]
    },

    // ==========================================
    // AQUARIUM FISH
    // ==========================================
    // --- Guppies ---
    "guppy": {
      "id": "guppy",
      "category": "aquarium-fish",
      "categoryName": "Aquarium Fish",
      "name": "Guppy",
      "breed": "Fancy Guppy (Poecilia reticulata)",
      "unit": "Pair",
      "badge": "Peaceful Community",
      "price": 80,
      "availability": "In Stock at Store • Direct Pickup",
      "healthInfo": "Quarantined, active schooling, vibrant tail finnage, disease free",
      "tagline": "Colorful, active livebearer with flowing kaleidoscopic tails; perfect for beginner community tanks.",
      "description": "Guppies are among the most colorful and hardy freshwater fish in the aquarium hobby. Active, peaceful, and endlessly entertaining.",
      "characteristics": {
        "temperament": "Peaceful Community",
        "tankSize": "10+ Litres",
        "waterTemp": "22–28°C",
        "diet": "Flakes, micro pellets, baby brine shrimp"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797118180/guppy_fish.webp"
      ]
    },

    // --- Goldfish (Standard, Oranda, Red Cap) ---
    "goldfish": {
      "id": "goldfish",
      "category": "aquarium-fish",
      "categoryName": "Aquarium Fish",
      "name": "Goldfish",
      "breed": "Carassius auratus",
      "badge": "Coldwater Classic",
      "price": 50,
      "variants": [
        {
          "id": "s",
          "name": "S",
          "price": 50,
          "default": true
        },
        {
          "id": "m",
          "name": "M",
          "price": 150
        },
        {
          "id": "l",
          "name": "L",
          "price": 300
        }
      ],
      "availability": "In Stock at Store",
      "healthInfo": "Well-fed, clear scales, lively swimming, coldwater conditioned",
      "tagline": "Timeless golden freshwater classic admired for friendly swimming and bright coloration.",
      "description": "Goldfish are hardy, friendly, and iconic freshwater pets. Available in Small, Medium, and Large sizes to suit tanks and outdoor lotus ponds.",
      "characteristics": {
        "temperament": "Peaceful & Social",
        "tankSize": "40+ Litres",
        "waterTemp": "18–24°C",
        "diet": "Goldfish floating pellets, sinking crisps, peas"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797118179/goldfish.webp"
      ]
    },
    "oranda-goldfish": {
      "id": "oranda-goldfish",
      "category": "aquarium-fish",
      "categoryName": "Aquarium Fish",
      "name": "Oranda Goldfish",
      "breed": "Oranda Fancy Goldfish",
      "unit": "Pair",
      "badge": "Distinctive Wen Cap",
      "price": 150,
      "variants": [
        {
          "id": "s",
          "name": "S (Pair)",
          "price": 150,
          "default": true
        },
        {
          "id": "m",
          "name": "M (Pair)",
          "price": 250
        },
        {
          "id": "l",
          "name": "L (Pair)",
          "price": 350
        }
      ],
      "availability": "In Stock at Store",
      "healthInfo": "Healthy head growth (wen), clear eyes, balanced swim bladder, quarantined",
      "tagline": "Aristocratic fancy goldfish showcasing a majestic crown-like raspberry wen on its head.",
      "description": "The Oranda is one of the most celebrated fancy goldfish varieties, distinguished by its raspberry-like wen growth, round egg-shaped body, and flowing split caudal fin.",
      "characteristics": {
        "temperament": "Gentle & Sociable",
        "tankSize": "60+ Litres",
        "waterTemp": "18–23°C",
        "diet": "Sinking pellets, bloodworms, blanched spinach"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797118184/oranda-goldfish.webp"
      ]
    },
    "red-cap-goldfish": {
      "id": "red-cap-goldfish",
      "category": "aquarium-fish",
      "categoryName": "Aquarium Fish",
      "name": "Red Cap Goldfish",
      "breed": "Red Cap Oranda",
      "unit": "Pair",
      "badge": "Cherry Red Wen",
      "price": 150,
      "variants": [
        {
          "id": "s",
          "name": "S (Pair)",
          "price": 150,
          "default": true
        },
        {
          "id": "m",
          "name": "M (Pair)",
          "price": 250
        },
        {
          "id": "l",
          "name": "L (Pair)",
          "price": 350
        }
      ],
      "availability": "In Stock at Store",
      "healthInfo": "Pure white body scales with vibrant ruby-red hood, active swimmer",
      "tagline": "Striking silver-white body crowned with a cherry-red velvet cap atop the head.",
      "description": "A beloved oriental favourite, the Red Cap Oranda combines pure pearlescent white body scales with a vivid crimson wen, creating a stunning visual contrast.",
      "characteristics": {
        "temperament": "Docile Community",
        "tankSize": "60+ Litres",
        "waterTemp": "18–23°C",
        "diet": "Sinking goldfish pellets, vegetable flakes"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797118366/Red_Cap_Goldfish.webp"
      ]
    },

    // --- Flowerhorn ---
    "flowerhorn": {
      "id": "flowerhorn",
      "category": "aquarium-fish",
      "categoryName": "Aquarium Fish",
      "name": "Flowerhorn",
      "breed": "Show Flowerhorn Cichlid Hybrid",
      "unit": "3 Inches, Per Piece",
      "badge": "Majestic Kok & Pearls",
      "price": 1999,
      "availability": "Available in Shop • Hand-Selected Showpiece",
      "healthInfo": "Prominent head kok development, intense red coloration, interactive personality",
      "tagline": "Exotic showpiece cichlid with pronounced nuchal hump (kok) and dazzling metallic flower markings.",
      "description": "A legendary exhibition cichlid admired for its large nuchal hump, vibrant coloration, and interactive pet-like personality that interacts eagerly with its owner through the glass.",
      "characteristics": {
        "temperament": "Semi-Aggressive / Solo King",
        "tankSize": "150+ Litres",
        "waterTemp": "28–31°C",
        "diet": "High-protein Flowerhorn pellets, krill"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797118178/flowerhorn.webp"
      ]
    },

    // --- Arowana (Silver, Green) ---
    "silver-arowana": {
      "id": "silver-arowana",
      "category": "aquarium-fish",
      "categoryName": "Aquarium Fish",
      "name": "Silver Arowana",
      "breed": "Osteoglossum bicirrhosum",
      "unit": "Per Piece",
      "isEnquiry": true,
      "price": 0,
      "priceDisplay": "Enquire for Price",
      "badge": "Aquatic Dragon",
      "availability": "Enquire for Availability • Direct WhatsApp Booking",
      "healthInfo": "Clear barbels, straight dorsal spine, pristine shimmering scales",
      "tagline": "Prehistoric dragon fish with ribbon-like swimming grace and lustrous metallic silver scales.",
      "description": "An awe-inspiring monster fish that glides like an ancient dragon across the water surface. Feeds enthusiastically and serves as the crowning centerpiece of large aquariums.",
      "characteristics": {
        "temperament": "Predatory Surface Swimmer",
        "tankSize": "300+ Litres",
        "waterTemp": "24–29°C",
        "diet": "Carnivore pellets, freeze-dried shrimp, crickets"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797118186/silver-arowana.webp"
      ]
    },

    // --- Monster & Predatory Fish (Alligator Gar) ---
    "alligator-gar": {
      "id": "alligator-gar",
      "category": "aquarium-fish",
      "categoryName": "Aquarium Fish",
      "name": "Alligator Gar",
      "breed": "Atractosteus spatula",
      "unit": "Per Piece",
      "badge": "Prehistoric Predator",
      "price": 950,
      "variants": [
        {
          "id": "s",
          "name": "S",
          "price": 950,
          "default": true
        },
        {
          "id": "m",
          "name": "M",
          "price": 1500
        },
        {
          "id": "l",
          "name": "L",
          "price": 5000
        }
      ],
      "availability": "Available in Shop",
      "healthInfo": "Strong ganoid scales, sharp snout, voracious feeder, healthy fins",
      "tagline": "Living fossil with diamond-hard scales and toothy alligator snout for monster aquariums.",
      "description": "A formidable prehistoric predator capable of growing to impressive dimensions. Its dual rows of sharp teeth and armor-like enamel scales make it a fascinating specimen.",
      "characteristics": {
        "temperament": "Monster Predator",
        "tankSize": "300+ Litres (Pond recommended for L)",
        "waterTemp": "20–28°C",
        "diet": "Meaty feeder pellets, fish fillets, shrimp"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797118177/Alligator_Gar.webp"
      ]
    },

    // --- Gouramis (Giant & Normal) ---
    "giant-gourami": {
      "id": "giant-gourami",
      "category": "aquarium-fish",
      "categoryName": "Aquarium Fish",
      "name": "Giant Gourami",
      "breed": "Osphronemus goramy",
      "unit": "Per Piece",
      "badge": "Interactive Wet Pet",
      "price": 450,
      "variants": [
        {
          "id": "s",
          "name": "S",
          "price": 450,
          "default": true
        },
        {
          "id": "m",
          "name": "M",
          "price": 850
        },
        {
          "id": "l",
          "name": "L",
          "price": 7000
        }
      ],
      "availability": "Available in Shop",
      "healthInfo": "Long tactile pelvic fins, healthy appetite, sociable demeanor",
      "tagline": "Affectionate 'wet pet' that recognizes its owner, eats from hands, and reaches magnificent size.",
      "description": "The Giant Gourami possesses genuine dog-like personality, swimming up to greet keepers and enjoying fruits, vegetables, and pellets directly from your fingers.",
      "characteristics": {
        "temperament": "Friendly & Intelligent",
        "tankSize": "200+ Litres",
        "waterTemp": "24–30°C",
        "diet": "Omnivore sticks, banana, lettuce, pellets"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797118179/Giant_Gourami.webp"
      ]
    },
    "normal-gourami": {
      "id": "normal-gourami",
      "category": "aquarium-fish",
      "categoryName": "Aquarium Fish",
      "name": "Normal Gourami",
      "breed": "Trichopodus trichopterus (Three-Spot/Blue)",
      "unit": "Pair",
      "badge": "Hardy Labyrinth",
      "price": 150,
      "availability": "In Stock at Store",
      "healthInfo": "Breathes atmospheric air via labyrinth organ, peaceful schooling, active",
      "tagline": "Hardy, attractive labyrinth fish capable of thriving in varied community tank setups.",
      "description": "Classic blue and opaline gouramis are resilient, peaceful additions that use delicate sensory feelers to explore surroundings and browse surface algae.",
      "characteristics": {
        "temperament": "Peaceful Community",
        "tankSize": "50+ Litres",
        "waterTemp": "23–28°C",
        "diet": "Flakes, micro pellets, bloodworms"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797118180/gourami.webp"
      ]
    },

    // --- Betta Fish (Halfmoon & Fullmoon) ---
    "betta-fish-halfmoon": {
      "id": "betta-fish-halfmoon",
      "category": "aquarium-fish",
      "categoryName": "Aquarium Fish",
      "name": "Betta Fish (Halfmoon)",
      "breed": "Betta splendens (Halfmoon Tail)",
      "unit": "Per Piece",
      "badge": "180° Caudal Spread",
      "price": 200,
      "availability": "In Stock at Store",
      "healthInfo": "Magnificent 180-degree tail flare, vibrant coloration, active bubble nester",
      "tagline": "Dramatic fighting fish boasting a breathtaking 180-degree halfmoon fin spread.",
      "description": "A pinnacle of betta selective breeding, displaying massive caudal fins that form a complete D-shape when flared. Ideal centerpiece for desktop planted aquariums.",
      "characteristics": {
        "temperament": "Solitary Male / Majestic",
        "tankSize": "10+ Litres",
        "waterTemp": "24–29°C",
        "diet": "Betta pellets, freeze-dried bloodworms"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797118177/betta_halfmoon.webp"
      ]
    },
    "betta-fish-fullmoon": {
      "id": "betta-fish-fullmoon",
      "category": "aquarium-fish",
      "categoryName": "Aquarium Fish",
      "name": "Betta Fish (Fullmoon)",
      "breed": "Betta splendens (Fullmoon / Over-Halfmoon)",
      "unit": "Per Piece",
      "badge": "Full Voluminous Veil",
      "price": 250,
      "availability": "In Stock at Store",
      "healthInfo": "Exceptional ray branching, intense jewel tones, active flare response",
      "tagline": "Voluminous circular finnage with over-180 degree spread resembling a full glowing moon.",
      "description": "Features ultra-dense branched fin rays that create a circular, flowing cape of color around the body. A living jewel in any nano planted aquarium.",
      "characteristics": {
        "temperament": "Solitary Male / Showcase",
        "tankSize": "15+ Litres",
        "waterTemp": "24–29°C",
        "diet": "High-grade betta micro pellets, daphnia"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797118177/betta_fullmoon.webp"
      ]
    },

    // --- Schooling Fish (Tetras, Reminos & Zebra Danios) ---
    "neon-tetra": {
      "id": "neon-tetra",
      "category": "aquarium-fish",
      "categoryName": "Aquarium Fish",
      "name": "Neon Tetra",
      "breed": "Paracheirodon innesi",
      "unit": "Pair",
      "badge": "Electric Iridescent",
      "price": 70,
      "availability": "In Stock at Store",
      "healthInfo": "Vivid electric blue and crimson stripes, active schooling behavior",
      "tagline": "Gleaming neon blue and scarlet shoaling fish that illuminate planted aquariums.",
      "description": "The crown jewel of planted nature aquariums. Their iridescent electric blue lateral stripe and bright red tail create a shimmering schooling spectacle.",
      "characteristics": {
        "temperament": "Peaceful Shoaler",
        "tankSize": "30+ Litres",
        "waterTemp": "20–26°C",
        "diet": "Micro flakes, baby brine, cyclops"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797118183/neon_tetra.webp"
      ]
    },
    "reminos": {
      "id": "reminos",
      "category": "aquarium-fish",
      "categoryName": "Aquarium Fish",
      "name": "Reminos",
      "breed": "Rummynose Tetra (Hemigrammus rhodostomus)",
      "unit": "Pair",
      "badge": "Tight Schooler",
      "price": 180,
      "availability": "In Stock at Store",
      "healthInfo": "Bright cherry red nose indicating pristine water quality, zebra striped tail",
      "tagline": "Celebrated as the tightest schooling freshwater fish, with ruby-red snouts and zebra tails.",
      "description": "Rummynose tetras swim in synchronized formation like a single organism. Their glowing red snout serves as a natural barometer of superb aquarium health.",
      "characteristics": {
        "temperament": "Tight Schooling Peaceful",
        "tankSize": "50+ Litres",
        "waterTemp": "24–28°C",
        "diet": "Fine flakes, micro bits, golden pearls"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797118186/rummy_nose_tetra.webp"
      ]
    },
    "mixed-zebra-danio": {
      "id": "mixed-zebra-danio",
      "category": "aquarium-fish",
      "categoryName": "Aquarium Fish",
      "name": "Mixed Zebra Danio",
      "breed": "Danio rerio (Mixed Colours)",
      "unit": "Pair",
      "badge": "High Energy Swimmer",
      "price": 50,
      "availability": "In Stock at Store",
      "healthInfo": "Bulletproof hardiness, energetic surface swimming, multi-color mix",
      "tagline": "Zippy, virtually indestructible schooling fish with electric horizontal stripes.",
      "description": "Zebra Danios are famous for their playful speed and ironclad adaptability. They continuously dart across upper water layers, adding perpetual motion to community tanks.",
      "characteristics": {
        "temperament": "Very Active & Peaceful",
        "tankSize": "30+ Litres",
        "waterTemp": "18–26°C",
        "diet": "Crushed flakes, micro pellets"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797118183/Mixed_Zebra_Danio.webp"
      ]
    },

    // --- Koi Carp & Tiger Shark ---
    "koi-carp": {
      "id": "koi-carp",
      "category": "aquarium-fish",
      "categoryName": "Aquarium Fish",
      "name": "Koi Carp",
      "breed": "Cyprinus carpio (Ornamental Nishikigoi)",
      "unit": "Pair",
      "badge": "Living Jewel of Ponds",
      "price": 150,
      "variants": [
        {
          "id": "s",
          "name": "S (Pair)",
          "price": 150,
          "default": true
        },
        {
          "id": "m",
          "name": "M (Pair)",
          "price": 250
        },
        {
          "id": "l",
          "name": "L (Pair)",
          "price": 600
        }
      ],
      "availability": "In Stock at Store",
      "healthInfo": "Crisp pattern contrast, clear barbel whiskers, robust coldwater swimmers",
      "tagline": "Magnificent Japanese garden pond fish featuring brilliant Kohaku, Sanke, and Ogon patterns.",
      "description": "Known in Japan as 'living jewels,' Koi Carp become family heirlooms that live for decades, eating hand-fed treats and recognizing their caretakers.",
      "characteristics": {
        "temperament": "Docile & Social",
        "tankSize": "150+ Litres (Ideal for Ponds)",
        "waterTemp": "15–25°C",
        "diet": "Koi growth pellets, spirulina sticks, wheatgerm"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797118561/koi_fish.webp"
      ]
    },
    "tiger-shark": {
      "id": "tiger-shark",
      "category": "aquarium-fish",
      "categoryName": "Aquarium Fish",
      "name": "Tiger Shark",
      "breed": "Pangasius hypophthalmus (Iridescent Shark)",
      "unit": "Pair",
      "badge": "Active Shark Silhouette",
      "price": 100,
      "availability": "In Stock at Store",
      "healthInfo": "Smooth iridescent gunmetal skin, fast schooling swimmer",
      "tagline": "Active open-water swimmer with metallic silver sheen and authentic shark-like silhouette.",
      "description": "Sleek and energetic, these catfish resemble miniature marine sharks as they patrol midwater zones with fluid swimming motions.",
      "characteristics": {
        "temperament": "Active Open-Water Swimmer",
        "tankSize": "150+ Litres",
        "waterTemp": "23–28°C",
        "diet": "Sinking carnivore pellets, flake foods"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797118178/black_shark_catfish.webp"
      ]
    },

    // --- Cichlids, Parrot Fish, Molly & Barbs ---
    "red-parrot-fish": {
      "id": "red-parrot-fish",
      "category": "aquarium-fish",
      "categoryName": "Aquarium Fish",
      "name": "Red Parrot Fish",
      "breed": "Blood Parrot Cichlid",
      "unit": "Pair",
      "badge": "Vivid Crimson Smile",
      "price": 850,
      "availability": "In Stock at Store",
      "healthInfo": "Deep ruby-orange coloration, comical beak-shaped mouth, curious swimmer",
      "tagline": "Cheerful round hybrid cichlid displaying a perpetual smile and luminous red-orange coloration.",
      "description": "Blood Parrots are famous for their friendly, clumsy swimming, endearing beak-shaped mouth, and curious temperament that quickly learns feeding schedules.",
      "characteristics": {
        "temperament": "Playful & Semi-Aggressive",
        "tankSize": "120+ Litres",
        "waterTemp": "25–28°C",
        "diet": "Colour-enhancing floating cichlid pellets"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797118184/red_parrot_cichlid.webp"
      ]
    },
    "yellow-parrot-fish": {
      "id": "yellow-parrot-fish",
      "category": "aquarium-fish",
      "categoryName": "Aquarium Fish",
      "name": "Yellow Parrot Fish",
      "breed": "Yellow Blood Parrot Cichlid",
      "unit": "Pair",
      "badge": "Golden Canary Tone",
      "price": 950,
      "availability": "In Stock at Store",
      "healthInfo": "Warm canary yellow scales, bright curious eyes, well conditioned",
      "tagline": "Vibrant lemon-yellow variation of the popular parrot cichlid, bringing sunshine to aquariums.",
      "description": "A bright canary-yellow cousin of the classic red parrot fish, radiating sunny warmth in community cichlid setups.",
      "characteristics": {
        "temperament": "Sociable & Active",
        "tankSize": "120+ Litres",
        "waterTemp": "25–28°C",
        "diet": "Specialized yellow parrot pellets, krill"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797118188/yellow_parrot_cichlid.webp"
      ]
    },
    "banana-fish": {
      "id": "banana-fish",
      "category": "aquarium-fish",
      "categoryName": "Aquarium Fish",
      "name": "Banana Fish",
      "breed": "Yellow Lab Cichlid (Labidochromis caeruleus)",
      "unit": "Pair",
      "badge": "Electric Yellow African",
      "price": 300,
      "availability": "In Stock at Store",
      "healthInfo": "Electric yellow body with jet-black dorsal accent stripe, Lake Malawi native",
      "tagline": "Stunning electric banana-yellow Lake Malawi cichlid with bold black-edged dorsal fin.",
      "description": "One of the most peaceful and popular African Mbuna cichlids, displaying solid canary-yellow body coloration contrasted by crisp black dorsal lining.",
      "characteristics": {
        "temperament": "Peaceful Mbuna Cichlid",
        "tankSize": "100+ Litres",
        "waterTemp": "24–28°C",
        "diet": "Spirulina flakes, cichlid pellets, vegetable matter"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797118177/Banana_Fish.webp"
      ]
    },
    "mixed-cichlids": {
      "id": "mixed-cichlids",
      "category": "aquarium-fish",
      "categoryName": "Aquarium Fish",
      "name": "Mixed Cichlids",
      "breed": "Assorted African & American Cichlids",
      "unit": "Pair",
      "badge": "Rainbow Cichlid Mix",
      "price": 180,
      "availability": "In Stock at Store",
      "healthInfo": "Dynamic mix of active juveniles, assorted coloration, territorial health checked",
      "tagline": "Assorted colourful cichlids providing a lively, multi-hued display in rockwork aquariums.",
      "description": "A colourful assortment of popular cichlid species that thrive in hard water setups with rocky caves and territories.",
      "characteristics": {
        "temperament": "Territorial & Colorful",
        "tankSize": "100+ Litres",
        "waterTemp": "24–28°C",
        "diet": "Cichlid bites, spirulina pellets"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797118181/Mixed_Cichlids.webp"
      ]
    },
    "molly": {
      "id": "molly",
      "category": "aquarium-fish",
      "categoryName": "Aquarium Fish",
      "name": "Molly",
      "breed": "Poecilia sphenops (Black/Sailfin/Gold)",
      "unit": "Pair",
      "badge": "Peaceful Livebearer",
      "price": 50,
      "availability": "In Stock at Store",
      "healthInfo": "Clean scales, active livebearer, healthy nibbler of soft algae",
      "tagline": "Resilient livebearer available in velvet black, orange, and dalmatian patterns.",
      "description": "Mollies are peaceful community favorites that naturally graze on soft algae while adding rich velvety colours to community setups.",
      "characteristics": {
        "temperament": "Community Friendly",
        "tankSize": "30+ Litres",
        "waterTemp": "22–28°C",
        "diet": "Algae flakes, tropical crisps, boiled peas"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797118182/mixed_mollies.webp"
      ]
    },
    "tinfoil-barb": {
      "id": "tinfoil-barb",
      "category": "aquarium-fish",
      "categoryName": "Aquarium Fish",
      "name": "Tinfoil Barb",
      "breed": "Barbonymus schwanenfeldii",
      "unit": "Pair",
      "badge": "Mirror Silver & Red",
      "price": 150,
      "variants": [
        {
          "id": "s",
          "name": "S (Pair)",
          "price": 150,
          "default": true
        },
        {
          "id": "l",
          "name": "L (Pair)",
          "price": 500
        }
      ],
      "availability": "In Stock at Store",
      "healthInfo": "Foil-reflective scales, bright blood-red tail margin, strong schooling",
      "tagline": "Fast-swimming river barb with mirror-like tinfoil scales and vibrant red-tipped fins.",
      "description": "A dazzling, powerful swimmer that reflects aquarium lights like polished silver foil. Excellent dither fish for larger aquariums.",
      "characteristics": {
        "temperament": "Active & Peaceful",
        "tankSize": "150+ Litres",
        "waterTemp": "22–27°C",
        "diet": "Vegetable pellets, sinking wafers, worms"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797118185/redtail_tinfoil_barb.webp"
      ]
    },

    // --- Oscars (Albino, Tiger) ---
    "albino-oscar": {
      "id": "albino-oscar",
      "category": "aquarium-fish",
      "categoryName": "Aquarium Fish",
      "name": "Albino Oscar",
      "breed": "Astronotus ocellatus (Albino)",
      "unit": "Pair",
      "badge": "Porcelain & Orange",
      "price": 750,
      "availability": "In Stock at Store",
      "healthInfo": "Pink eyes, pearly white base with fiery orange marbling, voracious appetite",
      "tagline": "Stunning albino river giant with cream body, orange filigree, and playful intelligence.",
      "description": "Oscars are famed as 'water dogs' because they recognize faces and re-decorate tanks. The albino variety contrasts soft cream with fiery orange.",
      "characteristics": {
        "temperament": "Intelligent & Robust",
        "tankSize": "200+ Litres",
        "waterTemp": "24–28°C",
        "diet": "Oscar pellets, crickets, freeze dried krill"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797118188/Albino_Oscar.webp"
      ]
    },
    "tiger-oscar": {
      "id": "tiger-oscar",
      "category": "aquarium-fish",
      "categoryName": "Aquarium Fish",
      "name": "Tiger Oscar",
      "breed": "Astronotus ocellatus (Tiger)",
      "unit": "Pair",
      "badge": "Fiery Tiger Stripes",
      "price": 750,
      "availability": "In Stock at Store",
      "healthInfo": "Classic dark olive base with electric orange tiger-stripe marbling",
      "tagline": "Classic Amazonian predator showcasing black velvet flanks splashed with fiery tiger stripes.",
      "description": "The quintessential Oscar variety. Exhibits high intelligence, hearty appetite, and dramatic coloration.",
      "characteristics": {
        "temperament": "Personable & Boisterous",
        "tankSize": "200+ Litres",
        "waterTemp": "24–28°C",
        "diet": "Large cichlid sticks, earthworms, shrimp"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797118187/Tiger_Oscar.webp"
      ]
    },

    // --- Sharks, Catfish, Algae Eaters, Widow Tetras & Lobster ---
    "albino-red-tail-shark": {
      "id": "albino-red-tail-shark",
      "category": "aquarium-fish",
      "categoryName": "Aquarium Fish",
      "name": "Albino Red Tail Shark",
      "breed": "Epalzeorhynchos bicolor (Albino)",
      "unit": "Pair",
      "badge": "Ivory & Neon Tail",
      "price": 200,
      "availability": "In Stock at Store",
      "healthInfo": "Clean ivory-white body with vivid scarlet caudal fin, active bottom grazer",
      "tagline": "Striking albino shark with ivory body and glowing scarlet tail; active substrate explorer.",
      "description": "An eye-catching albino variation of the classic red-tailed shark with a snow-white body and radiant crimson finnage.",
      "characteristics": {
        "temperament": "Semi-Aggressive Bottom Dweller",
        "tankSize": "100+ Litres",
        "waterTemp": "23–27°C",
        "diet": "Algae wafers, sinking pellets, bloodworms"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797118189/Albino_Red_Tail_Shark.webp"
      ]
    },
    "rainbow-shark": {
      "id": "rainbow-shark",
      "category": "aquarium-fish",
      "categoryName": "Aquarium Fish",
      "name": "Rainbow Shark",
      "breed": "Epalzeorhynchos frenatum",
      "unit": "Pair",
      "badge": "Ruby Fins",
      "price": 250,
      "availability": "In Stock at Store",
      "healthInfo": "Velvety dark body with all fins dyed in radiant crimson-red",
      "tagline": "Sleek dark body highlighted by all-red fins; industrious grazer of rocks and driftwood.",
      "description": "Characterized by its cylindrical charcoal-grey body and bright red fins on every side, patrolling cave territories and driftwood.",
      "characteristics": {
        "temperament": "Territorial Grazer",
        "tankSize": "100+ Litres",
        "waterTemp": "24–28°C",
        "diet": "Sinking carnivore/herbivore wafers, blanched zucchini"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797118185/red_tail_black_shark_optimized.webp"
      ]
    },
    "sucker-catfish": {
      "id": "sucker-catfish",
      "category": "aquarium-fish",
      "categoryName": "Aquarium Fish",
      "name": "Sucker Catfish",
      "breed": "Common Plecostomus (Hypostomus plecostomus)",
      "unit": "Pair",
      "badge": "Master Tank Cleaner",
      "price": 200,
      "availability": "In Stock at Store",
      "healthInfo": "Strong suction mouth, armor-plated back, efficient glass and wood scraper",
      "tagline": "Indispensable tank cleaner with specialized sucker mouth that polishes glass and decor.",
      "description": "The trusted workhorse of freshwater aquariums, constantly browsing surfaces to clean algae and organic film.",
      "characteristics": {
        "temperament": "Peaceful Nocturnal Cleaner",
        "tankSize": "100+ Litres",
        "waterTemp": "22–28°C",
        "diet": "Algae wafers, sinking spirulina disks, driftwood"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797118187/Sucker_Catfish.webp"
      ]
    },
    "algae-eater-fish": {
      "id": "algae-eater-fish",
      "category": "aquarium-fish",
      "categoryName": "Aquarium Fish",
      "name": "Algae Eater Fish",
      "breed": "Chinese Algae Eater (Gyrinocheilus aymonieri)",
      "unit": "Pair",
      "badge": "Industrious Scraper",
      "price": 300,
      "availability": "In Stock at Store",
      "healthInfo": "Robust suction mouth, constant grazing behavior, hardy constitution",
      "tagline": "Vigorous, hardworking algae grazer that cleans plant leaves, glass walls, and hardscape.",
      "description": "Renowned for working tirelessly to keep plant leaves and glass surfaces free of diatomaceous green and brown algae films.",
      "characteristics": {
        "temperament": "Active Cleaner",
        "tankSize": "60+ Litres",
        "waterTemp": "23–27°C",
        "diet": "Algae, sinking wafers, blanched vegetables"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797118177/Algae_Eater_Fish.webp"
      ]
    },
    "colour-widow-tetra": {
      "id": "colour-widow-tetra",
      "category": "aquarium-fish",
      "categoryName": "Aquarium Fish",
      "name": "Colour Widow Tetra",
      "breed": "Gymnocorymbus ternetzi (Glo / Colour Tetra)",
      "unit": "Pair",
      "badge": "Fluorescent Glow",
      "price": 100,
      "availability": "In Stock at Store",
      "healthInfo": "Vivid fluorescent hues under LED lighting, peaceful schooling",
      "tagline": "Vibrantly tinted schooling tetras that glow under blue and daylight aquarium lights.",
      "description": "Fun, vibrant schooling fish that bring electric purple, green, and pink highlights to modern family aquariums.",
      "characteristics": {
        "temperament": "Peaceful Community",
        "tankSize": "30+ Litres",
        "waterTemp": "22–28°C",
        "diet": "Micro pellets, flakes"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797118178/Colour_Widow_Tetra.webp"
      ]
    },
    "lobster": {
      "id": "lobster",
      "category": "aquarium-fish",
      "categoryName": "Aquarium Fish",
      "name": "Lobster",
      "breed": "Freshwater Blue / Red Claw Crayfish (Procambarus)",
      "unit": "Per Piece",
      "badge": "Exotic Crustacean",
      "price": 150,
      "availability": "In Stock at Store",
      "healthInfo": "Hard exoskeleton, complete claws and walking legs, active scavenger",
      "tagline": "Fascinating armored freshwater crustacean that scavenges tank bottoms and explores caves.",
      "description": "An eye-catching armored crustacean with impressive pincers that marches across bottom gravel, providing boundless fascination.",
      "characteristics": {
        "temperament": "Territorial Bottom Scavenger",
        "tankSize": "40+ Litres with hiding caves",
        "waterTemp": "20–26°C",
        "diet": "Sinking crustacean pellets, algae wafers, dead plant matter"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797118181/lobster.webp"
      ]
    },

    // ==========================================
    // AQUARIUM SHRIMP
    // ==========================================
    // --- Ornamental Freshwater Shrimp (Enquire for Price) ---
    "mixed-shrimps": {
      "id": "mixed-shrimps",
      "category": "aquarium-fish",
      "categoryName": "Aquarium Fish",
      "name": "Mixed Shrimps",
      "breed": "Freshwater Ornamental Dwarf Shrimps (Neocaridina / Caridina)",
      "unit": "Per Piece",
      "badge": "Aquarium Shrimp",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "availability": "In Stock at Store • Direct Pickup",
      "variants": [
        {
          "id": "black",
          "name": "Black",
          "price": 0,
          "isEnquiry": true
        },
        {
          "id": "yellow",
          "name": "Yellow",
          "price": 0,
          "isEnquiry": true
        },
        {
          "id": "cherry",
          "name": "Cherry",
          "price": 0,
          "isEnquiry": true
        },
        {
          "id": "red",
          "name": "Red",
          "price": 0,
          "isEnquiry": true
        },
        {
          "id": "orange",
          "name": "Orange",
          "price": 0,
          "isEnquiry": true
        },
        {
          "id": "white",
          "name": "White",
          "price": 0,
          "isEnquiry": true
        }
      ],
      "healthInfo": "Active peaceful bottom scavengers, intact antennae and limbs, quarantine verified",
      "tagline": "Vibrant freshwater ornamental dwarf shrimps available in Black, Yellow, Cherry, Red, Orange, and White varieties.",
      "description": "Mixed Shrimps offer a curated selection of peaceful freshwater dwarf shrimps ideal for planted aquariums and nano tanks. Available in six popular colour varieties — Black, Yellow, Cherry, Red, Orange, and White — they graze tirelessly on algae and biofilm.",
      "characteristics": {
        "temperament": "Peaceful Scavenger",
        "tankSize": "10+ Litres (Planted)",
        "waterTemp": "18–28°C",
        "diet": "Biofilm, sinking shrimp pellets, algae wafers, spirulina"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797118182/mixed_colour_shrimp.webp"
      ]
    },

    // ==========================================
    // RABBITS
    // ==========================================
    // --- Companion Rabbits (Baby, Adult, Young Pair) ---
    "rabbit": {
      "id": "rabbit",
      "category": "rabbits",
      "categoryName": "Rabbits",
      "name": "Rabbit",
      "breed": "Domestic Companion Rabbit (Oryctolagus cuniculus)",
      "unit": "Pair",
      "badge": "Gentle Herbivore",
      "price": 950,
      "reservationDeposit": 300,
      "availability": "Available for Reservation • In-Store Handover",
      "age": "Baby / Adult / Young",
      "variants": [
        {
          "id": "baby",
          "name": "Baby (Pair)",
          "price": 950,
          "default": true
        },
        {
          "id": "adult",
          "name": "Adult (Pair)",
          "price": 1500
        },
        {
          "id": "young",
          "name": "Young (Pair)",
          "price": 2200
        }
      ],
      "healthInfo": "Dewormed, bright clear eyes, clean fur, comprehensive nutritional starter plan",
      "tagline": "Soft-furred, docile companion rabbits ideal for family petting and indoor bunny pens.",
      "description": "Domestic rabbits are friendly, gentle companions that form deep bonds with patient caregivers. They can be litter trained, enjoy head strokes, and thrive on fiber-rich hay and fresh greens.",
      "characteristics": {
        "temperament": "Gentle, Quiet, Inquisitive",
        "lifespan": "8–12 Years",
        "diet": "Timothy hay (85%), rabbit pellets, fresh greens",
        "housing": "Indoor exercise pen or roomy hutch with chew toys"
      },
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797115326/rabbit.webp"]
    }
  };

  // 3. PET SHOP PRODUCTS CATALOGUE (Approved 42 Records)
  const PRODUCTS_CATALOG = {

    // ==========================================
    // FISH FOOD
    // ==========================================
    // --- Taiyo Fish Food ---
    "fish_food_taiyo_100g": {
      "id": "fish_food_taiyo_100g",
      "name": "Taiyo Fish Food 100g",
      "price": 40,
      "mrp": 75,
      "category": "aquarium",
      "categoryName": "Fish Food",
      "filterCategory": "fish-food",
      "subcategory": "Taiyo",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797156668/Taiyo_Fish_Food_100g.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797156668/Taiyo_Fish_Food_100g.webp"
      ],
      "desc": "Taiyo staple diet daily fish food pellets rich in spirulina and essential multivitamins for vibrant colouration, strong immunity, and daily vitality.",
      "variant": "100g",
      "variants": [
        {
          "id": "100g",
          "name": "100g",
          "price": 40,
          "mrp": 75,
          "default": true
        }
      ],
      "features": [
        "Original Taiyo formula with balanced protein and multivitamins",
        "Floating pellets that do not cloud aquarium water",
        "MRP: ₹75 — Special Selling Price: ₹40",
        "Ideal for all freshwater aquarium fish (Goldfish, Guppies, Tetras, Barbs)"
      ]
    },
    "fish_food_taiyo_200g": {
      "id": "fish_food_taiyo_200g",
      "name": "Taiyo Fish Food 200g",
      "price": 100,
      "mrp": 125,
      "category": "aquarium",
      "categoryName": "Fish Food",
      "filterCategory": "fish-food",
      "subcategory": "Taiyo",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797156664/Taiyo_Fish_Food_200g.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797156664/Taiyo_Fish_Food_200g.webp"
      ],
      "desc": "Taiyo daily nutrition fish food pellets for all freshwater tropical aquarium fish. Provides optimal energy and digestive wellness.",
      "variant": "200g",
      "variants": [
        {
          "id": "200g",
          "name": "200g",
          "price": 100,
          "mrp": 125,
          "default": true
        }
      ],
      "features": [
        "High protein recipe for steady growth and vitality",
        "Clean-water formula prevents water discoloration",
        "MRP: ₹125 — Special Selling Price: ₹100",
        "Genuine product stocked at UR WORLD AQUARIUM & PET SHOP"
      ]
    },
    "fish_food_taiyo_500g": {
      "id": "fish_food_taiyo_500g",
      "name": "Taiyo Fish Food 500g",
      "price": 200,
      "mrp": 250,
      "category": "aquarium",
      "categoryName": "Fish Food",
      "filterCategory": "fish-food",
      "subcategory": "Taiyo",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797156675/taiyo_grow_fish_food_500g.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797156675/taiyo_grow_fish_food_500g.webp"
      ],
      "desc": "Taiyo staple diet 500g value pack for healthy growth, colour, and clean water in community aquariums and goldfish ponds.",
      "variant": "500g",
      "variants": [
        {
          "id": "500g",
          "name": "500g",
          "price": 200,
          "mrp": 250,
          "default": true
        }
      ],
      "features": [
        "Economy 500g jar for medium to large fish tanks",
        "Fortified with vitamin C & E to strengthen immune response",
        "MRP: ₹250 — Special Selling Price: ₹200",
        "Fast WhatsApp enquiry and home delivery available"
      ]
    },
    "fish_food_taiyo_1000g": {
      "id": "fish_food_taiyo_1000g",
      "name": "Taiyo Fish Food 1000g",
      "price": 300,
      "mrp": 320,
      "category": "aquarium",
      "categoryName": "Fish Food",
      "filterCategory": "fish-food",
      "subcategory": "Taiyo",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797156671/Taiyo_Fish_Food_1000g.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797156671/Taiyo_Fish_Food_1000g.webp"
      ],
      "desc": "Taiyo economy 1kg (1000g) jumbo bucket for large community tanks, multi-tank hobbyists, and outdoor koi/goldfish ponds.",
      "variant": "1000g (1kg)",
      "variants": [
        {
          "id": "1000g",
          "name": "1000g (1kg)",
          "price": 300,
          "mrp": 320,
          "default": true
        }
      ],
      "features": [
        "1000g bulk saver size with airtight seal to preserve freshness",
        "Complete and balanced daily nutrition for all aquarium fishes",
        "MRP: ₹320 — Special Selling Price: ₹300",
        "Available for immediate pickup and delivery at UR WORLD AQUARIUM"
      ]
    },

    // --- Optimum Fish Food ---
    "fish_food_optimum_gold_100g": {
      "id": "fish_food_optimum_gold_100g",
      "name": "Optimum Gold 100g",
      "price": 100,
      "mrp": 105,
      "category": "aquarium",
      "categoryName": "Fish Food",
      "filterCategory": "fish-food",
      "subcategory": "Optimum",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797157024/Optimum_Gold_100g.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797157024/Optimum_Gold_100g.webp"
      ],
      "desc": "Optimum Gold premium fish food enriched with spirulina, carotenoids, astaxanthin, and stabilized vitamins for brilliant colour enhancement.",
      "variant": "100g",
      "variants": [
        {
          "id": "100g",
          "name": "100g",
          "price": 100,
          "mrp": 105,
          "default": true
        }
      ],
      "features": [
        "Optimum Gold superior color-enhancing formula",
        "Enriched with spirulina and natural carotenoids",
        "MRP: ₹105 — Special Selling Price: ₹100",
        "High palatability and easily digestible floating pellets"
      ]
    },
    "fish_food_optimum_gold_200g": {
      "id": "fish_food_optimum_gold_200g",
      "name": "Optimum Gold 200g",
      "price": 160,
      "mrp": 175,
      "category": "aquarium",
      "categoryName": "Fish Food",
      "filterCategory": "fish-food",
      "subcategory": "Optimum",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797157028/Optimum_Gold_200g.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797157028/Optimum_Gold_200g.webp"
      ],
      "desc": "Optimum Gold highly digestible premium formula for bright colours and enhanced disease resistance in all tropical companions.",
      "variant": "200g",
      "variants": [
        {
          "id": "200g",
          "name": "200g",
          "price": 160,
          "mrp": 175,
          "default": true
        }
      ],
      "features": [
        "Contains astaxanthin and spirulina for fast, vivid colouration",
        "Non-water polluting floating pellet composition",
        "MRP: ₹175 — Special Selling Price: ₹160",
        "Authentic store stock at UR WORLD AQUARIUM & PET SHOP"
      ]
    },
    "fish_food_optimum_gold_500g": {
      "id": "fish_food_optimum_gold_500g",
      "name": "Optimum Gold 500g",
      "price": 435,
      "mrp": 485,
      "category": "aquarium",
      "categoryName": "Fish Food",
      "filterCategory": "fish-food",
      "subcategory": "Optimum",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797157034/Optimum_Gold_500g.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797157034/Optimum_Gold_500g.webp"
      ],
      "desc": "Optimum Gold 500g premium nutrition for all show and community tropical fish, promoting robust immunity and lustrous finnage.",
      "variant": "500g",
      "variants": [
        {
          "id": "500g",
          "name": "500g",
          "price": 435,
          "mrp": 485,
          "default": true
        }
      ],
      "features": [
        "500g family saver container",
        "Advanced bioactive formula with natural immune stimulants",
        "MRP: ₹485 — Special Selling Price: ₹435",
        "Prompt delivery and WhatsApp guidance on feeding dosage"
      ]
    },
    "fish_food_optimum_gold_1000g": {
      "id": "fish_food_optimum_gold_1000g",
      "name": "Optimum Gold 1000g",
      "price": 550,
      "mrp": 655,
      "category": "aquarium",
      "categoryName": "Fish Food",
      "filterCategory": "fish-food",
      "subcategory": "Optimum",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797157031/Optimum_Gold_1000g.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797157031/Optimum_Gold_1000g.webp"
      ],
      "desc": "Optimum Gold 1kg mega saver pack with bio-active immune boosting formula for avid hobbyists and multi-aquarium collections.",
      "variant": "1000g (1kg)",
      "variants": [
        {
          "id": "1000g",
          "name": "1000g (1kg)",
          "price": 550,
          "mrp": 655,
          "default": true
        }
      ],
      "features": [
        "1000g (1kg) maximum economy pack",
        "Professional-grade fish feed trusted by breeders",
        "MRP: ₹655 — Special Selling Price: ₹550 (Save ₹105)",
        "Direct owner dispatch from UR WORLD AQUARIUM & PET SHOP"
      ]
    },
    "fish_food_optimum_cichlid_300g": {
      "id": "fish_food_optimum_cichlid_300g",
      "name": "Optimum Cichlid 300g",
      "price": 400,
      "mrp": 440,
      "category": "aquarium",
      "categoryName": "Fish Food",
      "filterCategory": "fish-food",
      "subcategory": "Optimum",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797157021/Optimum__Cichlid_300g.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797157021/Optimum__Cichlid_300g.webp"
      ],
      "desc": "Optimum Cichlid quick-growth colour-enhancing floating pellets specifically formulated for African and South American cichlids.",
      "variant": "300g",
      "variants": [
        {
          "id": "300g",
          "name": "300g",
          "price": 400,
          "mrp": 440,
          "default": true
        }
      ],
      "features": [
        "Customised nutrition for all cichlid species",
        "Promotes head shape, natural colouring, and active aggression balance",
        "MRP: ₹440 — Special Selling Price: ₹400",
        "In stock at UR WORLD AQUARIUM & PET SHOP"
      ]
    },
    "fish_food_optimum_micro_pellet_50g": {
      "id": "fish_food_optimum_micro_pellet_50g",
      "name": "Optimum Micro Pellet 50g",
      "price": 125,
      "category": "aquarium",
      "categoryName": "Fish Food",
      "filterCategory": "fish-food",
      "subcategory": "Optimum",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797157038/optimum_micro_pellet_50g.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797157038/optimum_micro_pellet_50g.webp"
      ],
      "desc": "Optimum Micro Pellets designed for small mouth tropical fishes like tetras, guppies, danios, and dwarf barbs.",
      "variant": "50g",
      "variants": [
        {
          "id": "50g",
          "name": "50g",
          "price": 125,
          "default": true
        }
      ],
      "features": [
        "Ultra-fine pellet size ideal for small mouths",
        "Semi-floating / slow-sinking action feeds all aquarium levels",
        "Actual store price: ₹125",
        "High spirulina content for rapid colour enhancement"
      ]
    },

    // --- Special Flowerhorn Food (Humpy Head, Okiko, Tusher) ---
    "fish_food_humpy_head_100g": {
      "id": "fish_food_humpy_head_100g",
      "name": "Humpy Head Flowerhorn Food 100g",
      "price": 650,
      "category": "aquarium",
      "categoryName": "Fish Food",
      "filterCategory": "fish-food",
      "subcategory": "Flowerhorn Food",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797156721/Humpy_Head_Flowerhorn_Food_100g.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797156721/Humpy_Head_Flowerhorn_Food_100g.webp"
      ],
      "desc": "Humpy Head premium head-booster growth and colour food for Flowerhorn cichlids. Enriched with protein and fatty acids to accelerate nuchal hump development.",
      "variant": "100g",
      "variants": [
        {
          "id": "100g",
          "name": "100g",
          "price": 650,
          "default": true
        }
      ],
      "features": [
        "World-renowned Flowerhorn nuchal hump enhancer",
        "High concentration of top-grade protein for fast kok growth",
        "Actual store price: ₹650",
        "Guaranteed authentic feed from UR WORLD AQUARIUM & PET SHOP"
      ]
    },
    "fish_food_okiko_black_pearl_100g": {
      "id": "fish_food_okiko_black_pearl_100g",
      "name": "Okiko Black Pearl Maximum Red & Head Formula 100g",
      "price": 350,
      "category": "aquarium",
      "categoryName": "Fish Food",
      "filterCategory": "fish-food",
      "subcategory": "Flowerhorn Food",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797156766/okiko_black_pearl_100g.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797156766/okiko_black_pearl_100g.webp"
      ],
      "desc": "Okiko Black Pearl head booster and pearl shining formula for premium Flowerhorn fish. Intensifies pearl patterns and kok size.",
      "variant": "100g",
      "variants": [
        {
          "id": "100g",
          "name": "100g",
          "price": 350,
          "default": true
        }
      ],
      "features": [
        "Okiko advanced pearl shining & kok development formula",
        "Rich in astaxanthin and spirulina for glowing body pearls",
        "Actual store price: ₹350",
        "Direct store pickup and doorstep dispatch available"
      ]
    },

    // --- Other & Specialized Fish Foods (Aquatic Remedies, Gene Eleven, Tetra, Taiyo, Hallofeed, Xing, Zewa) ---
    "fish_food_aquatic_remedies_micro_100g": {
      "id": "fish_food_aquatic_remedies_micro_100g",
      "name": "Aquatic Remedies Micro Pellet 100g",
      "price": 480,
      "category": "aquarium",
      "categoryName": "Fish Food",
      "filterCategory": "fish-food",
      "subcategory": "Specialized Foods",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797156710/Aquatic_Remedies_Micro_Pellet_100g.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797156710/Aquatic_Remedies_Micro_Pellet_100g.webp"
      ],
      "desc": "Slow-sinking micro pellets enriched with spirulina and probiotics for small tropical community fish, tetras, and livebearers.",
      "variant": "100g",
      "variants": [
        {
          "id": "100g",
          "name": "100g",
          "price": 480,
          "default": true
        }
      ],
      "features": [
        "Aquatic Remedies professional micro pellet formula",
        "Slow-sinking for middle and top column feeders",
        "Actual store price: ₹480",
        "Enhances immunity and prevents swim-bladder disorders"
      ]
    },
    "fish_food_gene_eleven_30g": {
      "id": "fish_food_gene_eleven_30g",
      "name": "Gene Eleven Micro Pellet 30g (For Guppy, Tetra & Betta)",
      "price": 220,
      "category": "aquarium",
      "categoryName": "Fish Food",
      "filterCategory": "fish-food",
      "subcategory": "Specialized Foods",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797156706/Gene_Eleven_Micro_Pellet_30g__For_Guppy_Tetra_Betta.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797156706/Gene_Eleven_Micro_Pellet_30g__For_Guppy_Tetra_Betta.webp"
      ],
      "desc": "Gene Eleven specialized colour and growth booster feed for tropical fish and delicate exotic species.",
      "variant": "30g",
      "variants": [
        {
          "id": "30g",
          "name": "30g",
          "price": 220,
          "default": true
        }
      ],
      "features": [
        "Concentrated growth formula packed with marine proteins",
        "Intensifies reds, blues, and yellows naturally",
        "Actual store price: ₹220",
        "Stocked fresh at UR WORLD AQUARIUM & PET SHOP"
      ]
    },
    "fish_food_gene_eleven_100g": {
      "id": "fish_food_gene_eleven_100g",
      "name": "Gene Eleven Micro Pellet 100g (For Guppy, Tetra & Betta)",
      "price": 220,
      "category": "aquarium",
      "categoryName": "Fish Food",
      "filterCategory": "fish-food",
      "subcategory": "Specialized Foods",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797156713/Gene_Eleven_Micro_Pellet_100g__For_Guppy_Tetra_Betta.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797156713/Gene_Eleven_Micro_Pellet_100g__For_Guppy_Tetra_Betta.webp"
      ],
      "desc": "Gene Eleven 100g specialized feed for rapid growth and vibrant pigmentation in all freshwater companions.",
      "variant": "100g",
      "variants": [
        {
          "id": "100g",
          "name": "100g",
          "price": 220,
          "default": true
        }
      ],
      "features": [
        "100g value size for daily feeding",
        "Balanced amino acid profile ensures optimal nutrient absorption",
        "Actual store price: ₹220",
        "Available for prompt WhatsApp enquiry and delivery"
      ]
    },
    "fish_food_tetra_bits": {
      "id": "fish_food_tetra_bits",
      "name": "Tetra Bits Complete (For All Tropical Fish)",
      "price": 300,
      "category": "aquarium",
      "categoryName": "Fish Food",
      "filterCategory": "fish-food",
      "subcategory": "Specialized Foods",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797156685/Tetra_Bits_Complete__For_All_Tropical_Fish__300g.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797156685/Tetra_Bits_Complete__For_All_Tropical_Fish__300g.webp"
      ],
      "desc": "Tetra Bits Complete premium slow-sinking granular food for Discus, Angelfish, and all mid-water tropical fish. Made in Germany.",
      "variants": [
        {
          "id": "30g",
          "name": "30g",
          "price": 300,
          "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797156689/Tetra_Bits_Complete__For_All_Tropical_Fish_30g.webp"
        },
        {
          "id": "93g",
          "name": "93g",
          "price": 650,
          "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797156692/Tetra_Bits_Complete__For_All_Tropical_Fish__93g.webp"
        },
        {
          "id": "300g",
          "name": "300g",
          "price": 1500,
          "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797156685/Tetra_Bits_Complete__For_All_Tropical_Fish__300g.webp"
        }
      ],
      "features": [
        "World-renowned staple diet for Discus, Angelfish, and tropical fish",
        "Slow-sinking granules tailored to natural mid-water feeding habits",
        "Available pack sizes: 30g (₹300), 93g (₹650), and 300g (₹1,500)",
        "Clinically formulated bioactive recipe for coloration, vitality, and immunity"
      ]
    },
    "fish_food_red_fin_micro_bits_30g": {
      "id": "fish_food_red_fin_micro_bits_30g",
      "name": "Red Fin Micro Bits (For All Small Fish) 30g",
      "price": 150,
      "category": "aquarium",
      "categoryName": "Fish Food",
      "filterCategory": "fish-food",
      "subcategory": "Specialized Foods",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797157041/Red_Fin_Micro_Bits__For_All_Small_Fish__30g.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797157041/Red_Fin_Micro_Bits__For_All_Small_Fish__30g.webp"
      ],
      "desc": "Red Fin micro bits high-protein formula tailored for small tropical fish, guppies, and neon tetras.",
      "variant": "30g",
      "variants": [
        {
          "id": "30g",
          "name": "30g",
          "price": 150,
          "default": true
        }
      ],
      "features": [
        "Nutrient-dense micro granules for vibrant fins and vitality",
        "Easily consumed by nano and small community fishes",
        "Actual store price: ₹150",
        "Stored fresh at UR WORLD AQUARIUM & PET SHOP"
      ]
    },

    "fish_food_taiyo_guppy_bits_45g": {
      "id": "fish_food_taiyo_guppy_bits_45g",
      "name": "Taiyo Guppy Bits 45g",
      "price": 100,
      "category": "aquarium",
      "categoryName": "Fish Food",
      "filterCategory": "fish-food",
      "subcategory": "Specialized Foods",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797156678/Taiyo_Guppy_Bits_45g.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797156678/Taiyo_Guppy_Bits_45g.webp"
      ],
      "desc": "Taiyo Guppy Bits formulated for livebearers with natural colour enhancers and essential vitamins for vivid tails.",
      "variant": "45g",
      "variants": [
        {
          "id": "45g",
          "name": "45g",
          "price": 100,
          "default": true
        }
      ],
      "features": [
        "Specialized livebearer formula for guppies, mollies, and platies",
        "Improves fertility, fry health, and tail spread",
        "Actual store price: ₹100",
        "Prompt delivery support by UR WORLD AQUARIUM & PET SHOP"
      ]
    },
    "fish_food_taiyo_micro_pellet_45g": {
      "id": "fish_food_taiyo_micro_pellet_45g",
      "name": "Taiyo Micro Pellet (For All Small-Mouthed Fish) 45g",
      "price": 100,
      "category": "aquarium",
      "categoryName": "Fish Food",
      "filterCategory": "fish-food",
      "subcategory": "Specialized Foods",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797156682/Taiyo_Micro_Pellet__For_All_Small-Mouthed_Fish__45g.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797156682/Taiyo_Micro_Pellet__For_All_Small-Mouthed_Fish__45g.webp"
      ],
      "desc": "Taiyo Micro Pellets for tetras, barbs, danios, and small community fish.",
      "variant": "45g",
      "variants": [
        {
          "id": "45g",
          "name": "45g",
          "price": 100,
          "default": true
        }
      ],
      "features": [
        "Micro pellet size for easy ingestion by young and small fish",
        "Enriched with spirulina for bright radiant body colours",
        "Actual store price: ₹100",
        "Direct store pickup and doorstep dispatch"
      ]
    },
    "fish_food_taiyo_bits_70g": {
      "id": "fish_food_taiyo_bits_70g",
      "name": "Taiyo Bits Complete (For All Tropical Fish) 70g",
      "price": 250,
      "category": "aquarium",
      "categoryName": "Fish Food",
      "filterCategory": "fish-food",
      "subcategory": "Specialized Foods",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797156662/taiyo_bits_complete_70g.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797156662/taiyo_bits_complete_70g.webp"
      ],
      "desc": "Taiyo Bits 70g granular daily nutrition for colourful tropical aquariums.",
      "variant": "70g",
      "variants": [
        {
          "id": "70g",
          "name": "70g",
          "price": 250,
          "default": true
        }
      ],
      "features": [
        "Mid-size canister for community fish keeping",
        "High vitamin stabilization protects immune system",
        "Actual store price: ₹250",
        "Stocked at UR WORLD AQUARIUM & PET SHOP"
      ]
    },
    "fish_food_hallofeed_tubifex_40g": {
      "id": "fish_food_hallofeed_tubifex_40g",
      "name": "Hallofeed Freeze-Dried Tubifex Worms (For All Tropical Fish) 40g",
      "price": 280,
      "category": "aquarium",
      "categoryName": "Fish Food",
      "filterCategory": "fish-food",
      "subcategory": "Specialized Foods",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797156718/hallofeed_freeze_dried_tubifex_worms_40g.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797156718/hallofeed_freeze_dried_tubifex_worms_40g.webp"
      ],
      "desc": "Hallofeed freeze-dried Tubifex worms cubes. 100% natural pure protein treat for freshwater fish, conditioning breeders, and growing juveniles.",
      "variant": "40g",
      "variants": [
        {
          "id": "40g",
          "name": "40g",
          "price": 280,
          "default": true
        }
      ],
      "features": [
        "100% pure freeze-dried Tubifex worms free from pathogens",
        "Can be pressed against aquarium glass for interactive feeding",
        "Actual store price: ₹280",
        "Irresistible natural treat for Bettas, Cichlids, and Tetras"
      ]
    },
    "fish_food_xing_shrimp_e_45g": {
      "id": "fish_food_xing_shrimp_e_45g",
      "name": "Xing Shrimp-E Natural Fish Food 45g",
      "price": 600,
      "category": "aquarium",
      "categoryName": "Fish Food",
      "filterCategory": "fish-food",
      "subcategory": "Specialized Foods",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797156696/xing_shrimp_45g.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797156696/xing_shrimp_45g.webp"
      ],
      "desc": "Xing Shrimp-E 100% freeze-dried natural shrimp packed with natural astaxanthin for explosive colour development in Arowanas, Flowerhorns, and predatory fish.",
      "variant": "45g",
      "variants": [
        {
          "id": "45g",
          "name": "45g",
          "price": 600,
          "default": true
        }
      ],
      "features": [
        "Whole freeze-dried wild shrimp treat",
        "Natural astaxanthin gives intense red and orange pigmentation",
        "Actual store price: ₹600",
        "Owner verified feed from UR WORLD AQUARIUM & PET SHOP"
      ]
    },
    "fish_food_zewa_cichlid_bites_45g": {
      "id": "fish_food_zewa_cichlid_bites_45g",
      "name": "Zewa Feeds Cichlid Bites (For Cichlids) 45g",
      "price": 130,
      "category": "aquarium",
      "categoryName": "Fish Food",
      "filterCategory": "fish-food",
      "subcategory": "Specialized Foods",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797156699/Zewa_Feeds_Cichlid_Bites_For_Cichlids_45g.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797156699/Zewa_Feeds_Cichlid_Bites_For_Cichlids_45g.webp"
      ],
      "desc": "Zewa Cichlid Bites nutrient-dense daily pellets for dwarf and large cichlids, promoting vibrant coloration and healthy metabolism.",
      "variant": "45g",
      "variants": [
        {
          "id": "45g",
          "name": "45g",
          "price": 130,
          "default": true
        }
      ],
      "features": [
        "High acceptance floating cichlid bites",
        "Strengthens digestion and prevents bloat",
        "Actual store price: ₹130",
        "Available immediately at UR WORLD AQUARIUM & PET SHOP"
      ]
    },
    "fish_food_zewa_guppy_bites_45g": {
      "id": "fish_food_zewa_guppy_bites_45g",
      "name": "Zewa Feeds Guppy Bites (For Guppies) 45g",
      "price": 130,
      "category": "aquarium",
      "categoryName": "Fish Food",
      "filterCategory": "fish-food",
      "subcategory": "Specialized Foods",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797156703/zewa_guppy_bites_45g.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797156703/zewa_guppy_bites_45g.webp"
      ],
      "desc": "Zewa Guppy Bites micro food formulated to enhance vitality, colour depth, and rapid fin formation in fancy guppies and livebearers.",
      "variant": "45g",
      "variants": [
        {
          "id": "45g",
          "name": "45g",
          "price": 130,
          "default": true
        }
      ],
      "features": [
        "Tailor-made bite size for livebearer mouths",
        "Contains spirulina and carotenoids for shimmering tail colors",
        "Actual store price: ₹130",
        "Fast WhatsApp assistance from UR WORLD AQUARIUM"
      ]
    },
    "fish_food_taiyo_aini_fast_growth_110g": {
      "id": "fish_food_taiyo_aini_fast_growth_110g",
      "name": "Taiyo Aini Fast Growth 100+10g (Free)",
      "price": 180,
      "category": "aquarium",
      "categoryName": "Fish Food",
      "filterCategory": "fish-food",
      "subcategory": "Specialized Foods",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797157048/Taiyo_Aini_Fast_Growth_100_10g.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797157048/Taiyo_Aini_Fast_Growth_100_10g.webp"
      ],
      "desc": "Taiyo Aini Fast Growth special promotional pack (100g + 10g extra free) for rapid body growth, strong skeletal development, and vigour.",
      "variant": "100+10g (110g)",
      "variants": [
        {
          "id": "110g",
          "name": "100+10g (110g)",
          "price": 180,
          "default": true
        }
      ],
      "features": [
        "High-energy growth formula with 10% bonus feed",
        "Accelerates safe, healthy weight gain and fin development",
        "Actual store price: ₹180",
        "Authentic store item from UR WORLD AQUARIUM & PET SHOP"
      ]
    },
    "fish_food_taiyo_aini_fast_growth_60g": {
      "id": "fish_food_taiyo_aini_fast_growth_60g",
      "name": "Taiyo Aini Fast Growth 60g",
      "price": 120,
      "category": "aquarium",
      "categoryName": "Fish Food",
      "filterCategory": "fish-food",
      "subcategory": "Specialized Foods",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797157055/Taiyo_Aini_Fast_Growth_60g.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797157055/Taiyo_Aini_Fast_Growth_60g.webp"
      ],
      "desc": "Taiyo Aini Fast Growth 60g high-grade formula for baby, juvenile, and growing fish.",
      "variant": "60g",
      "variants": [
        {
          "id": "60g",
          "name": "60g",
          "price": 120,
          "default": true
        }
      ],
      "features": [
        "Nutrient-packed mini formula for juvenile fish growth",
        "Fortified with essential vitamins and digestive enzymes",
        "Actual store price: ₹120",
        "In stock at UR WORLD AQUARIUM & PET SHOP"
      ]
    },
    "fish_food_taiyo_aini_fast_growth_363g": {
      "id": "fish_food_taiyo_aini_fast_growth_363g",
      "name": "Taiyo Aini Fast Growth 330+33g (Free)",
      "price": 350,
      "category": "aquarium",
      "categoryName": "Fish Food",
      "filterCategory": "fish-food",
      "subcategory": "Specialized Foods",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797157052/Taiyo_Aini_Fast_Growth_330_33g.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797157052/Taiyo_Aini_Fast_Growth_330_33g.webp"
      ],
      "desc": "Taiyo Aini Fast Growth jumbo bonus pack (330g + 33g free) for sustained healthy growth and robust vitality across all aquarium fishes.",
      "variant": "330+33g (363g)",
      "variants": [
        {
          "id": "363g",
          "name": "330+33g (363g)",
          "price": 350,
          "default": true
        }
      ],
      "features": [
        "Jumbo 363g economy tub with 10% bonus contents",
        "Optimal balance of proteins, lipids, and minerals",
        "Actual store price: ₹350",
        "Direct owner fulfillment from UR WORLD AQUARIUM & PET SHOP"
      ]
    },

    // ==========================================
    // AQUARIUM ACCESSORIES (STONES & PEBBLES)
    // ==========================================
    // --- Aquarium Stones (Enquire for Price) ---
    "stone_mixed_colour": {
      "id": "stone_mixed_colour",
      "name": "Mixed Colour Stone",
      "price": 0,
      "isEnquiry": true,
      "unit": "Per Kg / Bag",
      "category": "aquarium",
      "categoryName": "Aquarium Accessories",
      "filterCategory": "aquarium-accessories",
      "subcategory": "Stones",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797159064/colorful_aquarium_pebbles.webp",
      "gallery": [],
      "desc": "Vibrant assorted mixed colour stones for decorative aquariums, child-friendly setups, and ornamental tabletop bowls.",
      "variant": "Standard",
      "variants": [
        {
          "id": "standard",
          "name": "Standard Pack",
          "price": 0,
          "isEnquiry": true,
          "default": true
        }
      ],
      "features": [
        "Assorted cheerful multi-colour stones to brighten any fish habitat",
        "Smooth edges safe for delicate fins and bottom dwellers",
        "Enquire on WhatsApp for custom bulk or small packet orders",
        "Fast response from UR WORLD AQUARIUM & PET SHOP"
      ]
    },

    // --- Aquarium Pebbles (Enquire for Price) ---
    "pebbles_glass": {
      "id": "pebbles_glass",
      "name": "Glass Pebbles",
      "price": 0,
      "isEnquiry": true,
      "unit": "Per Packet",
      "category": "aquarium",
      "categoryName": "Aquarium Accessories",
      "filterCategory": "aquarium-accessories",
      "subcategory": "Pebbles",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797159068/glass_pebbles_product.webp",
      "gallery": [],
      "desc": "Translucent decorative glass pebbles for fish bowls, nano tanks, and decorative water features. Beautiful light-refracting luster.",
      "variant": "Standard",
      "variants": [
        {
          "id": "standard",
          "name": "Standard Packet",
          "price": 0,
          "isEnquiry": true,
          "default": true
        }
      ],
      "features": [
        "High quality non-toxic glass pebbles with rounded smooth surface",
        "Refracts light beautifully under aquarium LED illumination",
        "Enquire on WhatsApp for color shades and packet quantities",
        "Authentic store item from UR WORLD AQUARIUM & PET SHOP"
      ]
    },

    "pebbles_white": {
      "id": "pebbles_white",
      "name": "White Pebbles",
      "price": 0,
      "isEnquiry": true,
      "unit": "Per Kg / Bag",
      "category": "aquarium",
      "categoryName": "Aquarium Accessories",
      "filterCategory": "aquarium-accessories",
      "subcategory": "Pebbles",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797158027/white_polished_stones_product.webp",
      "gallery": [],
      "desc": "Snow-white smooth polished pebbles creating stunning contrast against lush green aquatic plants and colorful tropical fish.",
      "variant": "Standard",
      "variants": [
        {
          "id": "standard",
          "name": "Standard Pack",
          "price": 0,
          "isEnquiry": true,
          "default": true
        }
      ],
      "features": [
        "Pristine snow-white decorative pebbles for luxury aquariums",
        "Enhances lighting reflection throughout the aquarium",
        "Enquire on WhatsApp for exact kg requirements and pricing",
        "Immediate stock availability check on WhatsApp"
      ]
    },
    "pebbles_black": {
      "id": "pebbles_black",
      "name": "Black Pebbles",
      "price": 0,
      "isEnquiry": true,
      "unit": "Per Kg / Bag",
      "category": "aquarium",
      "categoryName": "Aquarium Accessories",
      "filterCategory": "aquarium-accessories",
      "subcategory": "Pebbles",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797157997/black_polished_pebbles_product.webp",
      "gallery": [],
      "desc": "Sleek jet-black rounded pebbles for sophisticated, high-contrast aquascapes that highlight vivid fish coloration.",
      "variant": "Standard",
      "variants": [
        {
          "id": "standard",
          "name": "Standard Pack",
          "price": 0,
          "isEnquiry": true,
          "default": true
        }
      ],
      "features": [
        "Deep jet black tone provides dramatic contrast for fish and shrimp",
        "Rounded and smooth, safe for bottom foraging species",
        "Enquire on WhatsApp for available quantities and prices",
        "Verified stock at UR WORLD AQUARIUM & PET SHOP"
      ]
    },
    "pebbles_brown": {
      "id": "pebbles_brown",
      "name": "Brown Pebbles",
      "price": 0,
      "isEnquiry": true,
      "unit": "Per Kg / Bag",
      "category": "aquarium",
      "categoryName": "Aquarium Accessories",
      "filterCategory": "aquarium-accessories",
      "subcategory": "Pebbles",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797158158/brown_polished_pebbles_product.webp",
      "gallery": [],
      "desc": "Warm natural earth-tone brown river pebbles for authentic biotope setups, cichlid tanks, and natural community habitats.",
      "variant": "Standard",
      "variants": [
        {
          "id": "standard",
          "name": "Standard Pack",
          "price": 0,
          "isEnquiry": true,
          "default": true
        }
      ],
      "features": [
        "Warm earthy tones mimic natural Amazonian and river environments",
        "Pre-washed natural material safe for delicate aquarium fauna",
        "Enquire on WhatsApp for bag size and pricing confirmation",
        "Prompt delivery support from UR WORLD AQUARIUM & PET SHOP"
      ]
    },

    // ==========================================
    // FISH TANKS & BOWLS
    // ==========================================
    // --- Indian Fish Tanks ---
    "tank_indian_12x6x6": {
      "id": "tank_indian_12x6x6",
      "name": "Fish Tank (12x6x6) with Tank Top",
      "price": 450,
      "category": "aquarium",
      "categoryName": "Fish Tank",
      "filterCategory": "fish-tank",
      "subcategory": "Indian Tank",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797191613/fish_tank_12x6x6_blue_roof_top.webp",
      "desc": "Compact clear-glass Indian aquarium tank (12x6x6 inches) with protective tank top, ideal for Betta or desktop aquascaping.",
      "dimensions": "12x6x6 inches",
      "features": [
        "Dimensions: 12x6x6 inches with fitted protective tank top",
        "Durable clear-glass construction with sealed leakproof seams",
        "Actual store price: ₹450",
        "Verified stock at UR WORLD AQUARIUM & PET SHOP"
      ],
      "gallery": [],
      "variants": [],
      "variant": "12x6x6 inches"
    },
    "tank_indian_12x6x8": {
      "id": "tank_indian_12x6x8",
      "name": "Fish Tank (12x6x8) with Tank Top",
      "price": 600,
      "category": "aquarium",
      "categoryName": "Fish Tank",
      "filterCategory": "fish-tank",
      "subcategory": "Indian Tank",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797191613/fish_tank_12x6x8_with_tank_top.webp",
      "desc": "Clear-glass Indian aquarium tank (12x6x8 inches) with protective top lid for nano setups and small freshwater fish.",
      "dimensions": "12x6x8 inches",
      "features": [
        "Dimensions: 12x6x8 inches with top cover lid",
        "Extra height for enhanced aquascaping and plant growth",
        "Actual store price: ₹600",
        "Direct pickup & delivery from UR WORLD AQUARIUM & PET SHOP"
      ],
      "gallery": [],
      "variants": [],
      "variant": "12x6x8 inches"
    },
    "tank_indian_18x9x12": {
      "id": "tank_indian_18x9x12",
      "name": "Fish Tank (18x9x12) with Tank Top",
      "price": 950,
      "category": "aquarium",
      "categoryName": "Fish Tank",
      "filterCategory": "fish-tank",
      "subcategory": "Indian Tank",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797191614/fish_tank_18x9x12_with_top_measurements.webp",
      "desc": "Spacious starter Indian aquarium tank (18x9x12 inches) with fitted tank top, ideal for community fish and live plants.",
      "dimensions": "18x9x12 inches",
      "features": [
        "Dimensions: 18x9x12 inches with matching tank top",
        "Balanced footprint perfect for Tetras, Guppies, and live plants",
        "Actual store price: ₹950",
        "Safe packaging and prompt customer assistance"
      ],
      "gallery": [],
      "variants": [],
      "variant": "18x9x12 inches"
    },
    "tank_indian_24x12x12": {
      "id": "tank_indian_24x12x12",
      "name": "Fish Tank (24x12x12) with Tank Top",
      "price": 1500,
      "category": "aquarium",
      "categoryName": "Fish Tank",
      "filterCategory": "fish-tank",
      "subcategory": "Indian Tank",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797191615/fish_tank_24x12x12_with_tank_top.webp",
      "desc": "Classic 2-foot Indian aquarium tank (24x12x12 inches) with fitted tank top for planted aquascapes and tropical fish.",
      "dimensions": "24x12x12 inches",
      "features": [
        "Standard 2-foot display tank: 24x12x12 inches with top cover",
        "Generous surface area for optimal gas exchange and water stability",
        "Actual store price: ₹1,500",
        "UR WORLD AQUARIUM & PET SHOP verified product"
      ],
      "gallery": [],
      "variants": [],
      "variant": "24x12x12 inches"
    },
    "tank_indian_24x12x15": {
      "id": "tank_indian_24x12x15",
      "name": "Fish Tank (24x12x15) with Tank Top",
      "price": 1850,
      "category": "aquarium",
      "categoryName": "Fish Tank",
      "filterCategory": "fish-tank",
      "subcategory": "Indian Tank",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797191616/fish_tank_24x12x15_with_tank_top.webp",
      "desc": "Extra-height 2-foot Indian glass tank (24x12x15 inches) with top lid, providing greater water volume and vertical aquascaping.",
      "dimensions": "24x12x15 inches",
      "features": [
        "High-profile 2-foot tank: 24x12x15 inches with fitted lid",
        "Greater water volume accommodates vibrant mid-water shoalers",
        "Actual store price: ₹1,850",
        "Immediate stock availability"
      ],
      "gallery": [],
      "variants": [],
      "variant": "24x12x15 inches"
    },
    "tank_indian_30x12x15_8mm": {
      "id": "tank_indian_30x12x15_8mm",
      "name": "Fish Tank (30x12x15) with Tank Top (8mm)",
      "price": 2750,
      "category": "aquarium",
      "categoryName": "Fish Tank",
      "filterCategory": "fish-tank",
      "subcategory": "Indian Tank",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797191616/fish_tank_30x12x15_8mm_with_top.webp",
      "desc": "Heavy-duty 2.5-foot Indian glass tank (30x12x15 inches) built with durable 8mm glass and fitted tank top.",
      "dimensions": "30x12x15 inches (8mm Glass)",
      "features": [
        "Robust 8mm high-grade glass construction for added strength",
        "Dimensions: 30x12x15 inches with protective tank top",
        "Actual store price: ₹2,750",
        "Supported by UR WORLD AQUARIUM & PET SHOP"
      ],
      "gallery": [],
      "variants": [],
      "variant": "30x12x15 inches (8mm Glass)"
    },
    "tank_indian_36x15x18_8mm": {
      "id": "tank_indian_36x15x18_8mm",
      "name": "Fish Tank (36x15x18) with Tank Top (8mm)",
      "price": 5000,
      "category": "aquarium",
      "categoryName": "Fish Tank",
      "filterCategory": "fish-tank",
      "subcategory": "Indian Tank",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797191612/fish_tank_36x15x18_with_tank_top_8mm.webp",
      "desc": "Premium 3-foot wide-body Indian aquarium tank (36x15x18 inches) crafted with 8mm glass and top lid for display biotopes.",
      "dimensions": "36x15x18 inches (8mm Glass)",
      "features": [
        "Extra wide-body dimensions: 36x15x18 inches with fitted top",
        "Engineered with 8mm glass for superior pressure endurance",
        "Actual store price: ₹5,000",
        "Ideal for Cichlids, Goldfish and expansive natural layouts"
      ],
      "gallery": [],
      "variants": [],
      "variant": "36x15x18 inches (8mm Glass)"
    },
    "tank_indian_36x12x15_8mm": {
      "id": "tank_indian_36x12x15_8mm",
      "name": "Fish Tank (36x12x15) with Tank Top (8mm)",
      "price": 3950,
      "category": "aquarium",
      "categoryName": "Fish Tank",
      "filterCategory": "fish-tank",
      "subcategory": "Indian Tank",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797191612/fish_tank_36x12x15_8mm_with_top.webp",
      "desc": "Standard 3-foot Indian aquarium tank (36x12x15 inches) crafted with sturdy 8mm glass and fitted tank top.",
      "dimensions": "36x12x15 inches (8mm Glass)",
      "features": [
        "Classic 3-foot display size: 36x12x15 inches with 8mm glass",
        "Comes complete with protective tank top",
        "Actual store price: ₹3,950",
        "Quality checked at UR WORLD AQUARIUM & PET SHOP"
      ],
      "gallery": [],
      "variants": [],
      "variant": "36x12x15 inches (8mm Glass)"
    },
    "tank_indian_48x12x15_8mm": {
      "id": "tank_indian_48x12x15_8mm",
      "name": "Fish Tank (48x12x15) with Tank Top (8mm)",
      "price": 6000,
      "category": "aquarium",
      "categoryName": "Fish Tank",
      "filterCategory": "fish-tank",
      "subcategory": "Indian Tank",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797191612/fish_tank_48x12x15_with_tank_top_8mm.webp",
      "desc": "Impressive 4-foot Indian show tank (48x12x15 inches) built with 8mm glass and protective top lid for expansive aquatic communities.",
      "dimensions": "48x12x15 inches (8mm Glass)",
      "features": [
        "Expansive 4-foot showcase tank: 48x12x15 inches with top lid",
        "Constructed with premium 8mm structural glass",
        "Actual store price: ₹6,000",
        "Safe local delivery and handling support"
      ],
      "gallery": [],
      "variants": [],
      "variant": "48x12x15 inches (8mm Glass)"
    },

    // --- Imported Fish Tanks (Sets, PF Series & RS Series) ---
    "tank_imported_6x8x8_set": {
      "id": "tank_imported_6x8x8_set",
      "name": "Fish Tank (6x8x8) with Tank Top, Light & Filter Set",
      "price": 1500,
      "category": "aquarium",
      "categoryName": "Imported Tank",
      "filterCategory": "imported-tank",
      "subcategory": "Imported Tank",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797192501/fish_tank_6x8x8_curved_front_side_view.webp",
      "desc": "Complete all-in-one imported nano aquarium kit (6x8x8 inches) featuring built-in tank top, overhead LED lighting, and internal filtration.",
      "dimensions": "6x8x8 inches",
      "features": [
        "All-in-one complete imported setup: Tank + Top + Light + Filter",
        "Compact nano footprint (6x8x8 inches) perfect for desks and bedside",
        "Actual store price: ₹1,500",
        "Plug & play setup backed by UR WORLD AQUARIUM & PET SHOP"
      ],
      "gallery": [],
      "variants": [],
      "variant": "6x8x8 inches"
    },
    "tank_pf_200": {
      "id": "tank_pf_200",
      "name": "PF 200",
      "price": 1300,
      "category": "aquarium",
      "categoryName": "Imported Tank",
      "filterCategory": "imported-tank",
      "subcategory": "Imported Tank",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797192587/pf_200_tank_19x14x21cm.webp",
      "desc": "Imported curved-edge mini glass aquarium PF 200 with integrated hood, filtration, and lighting.",
      "model": "PF 200",
      "features": [
        "Imported PF Series model PF 200",
        "Curved seamless front glass corners for panoramic view",
        "Actual store price: ₹1,300",
        "Integrated filtration and hood lighting included"
      ],
      "gallery": [],
      "variants": [],
      "variant": "PF 200"
    },
    "tank_pf_235": {
      "id": "tank_pf_235",
      "name": "PF 235",
      "price": 1800,
      "category": "aquarium",
      "categoryName": "Imported Tank",
      "filterCategory": "imported-tank",
      "subcategory": "Imported Tank",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797192844/pf_235_tank_with_measurements.webp",
      "desc": "Imported curved-glass aquarium PF 235 featuring an integrated hood system, lighting, and internal filter.",
      "model": "PF 235",
      "features": [
        "Model: PF 235 imported aquarium",
        "Curved front edge with built-in top hood system",
        "Actual store price: ₹1,800",
        "Tested and verified by UR WORLD AQUARIUM & PET SHOP"
      ],
      "gallery": [],
      "variants": [],
      "variant": "PF 235"
    },
    "tank_pf_285": {
      "id": "tank_pf_285",
      "name": "PF 285",
      "price": 2450,
      "category": "aquarium",
      "categoryName": "Imported Tank",
      "filterCategory": "imported-tank",
      "subcategory": "Imported Tank",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797192867/pf285_16l_curved_glass_tank_realistic_measurements.webp",
      "desc": "Imported curved-glass aquarium PF 285 equipped with matching top cover, pump filter, and LED illumination.",
      "model": "PF 285",
      "features": [
        "Model: PF 285 imported curved tank",
        "Integrated high-output lighting and quiet internal filter",
        "Actual store price: ₹2,450",
        "Ready to scape and stock"
      ],
      "gallery": [],
      "variants": [],
      "variant": "PF 285"
    },
    "tank_rs_230_el": {
      "id": "tank_rs_230_el",
      "name": "RS 230EL",
      "price": 1700,
      "category": "aquarium",
      "categoryName": "Imported Tank",
      "filterCategory": "imported-tank",
      "subcategory": "Imported Tank",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797193639/rs_230el_aquarium_with_measurements.webp",
      "desc": "Imported RS Series curved-glass desktop aquarium RS 230 with built-in filtration and overhead lighting.",
      "model": "RS 230",
      "features": [
        "Model: RS 230 imported series",
        "Curved front edges and matching hood system",
        "Actual store price: ₹1,700",
        "Authentic RS Series equipment"
      ],
      "gallery": [],
      "variants": [],
      "variant": "RS 230"
    },
    "tank_rs_300_a": {
      "id": "tank_rs_300_a",
      "name": "RS 300A",
      "price": 2200,
      "category": "aquarium",
      "categoryName": "Imported Tank",
      "filterCategory": "imported-tank",
      "subcategory": "Imported Tank",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797194172/rs_300a_aquarium_measurements.webp",
      "desc": "Imported RS Series aquarium RS 300 with seamless panoramic glass view, top filtration system, and lighting.",
      "model": "RS 300",
      "features": [
        "Model: RS 300 imported series",
        "Fitted with quiet top-mounted trickle filtration and bright light",
        "Actual store price: ₹2,200",
        "Verified stock at UR WORLD AQUARIUM & PET SHOP"
      ],
      "gallery": [],
      "variants": [],
      "variant": "RS 300"
    },
    "tank_rs_380_a": {
      "id": "tank_rs_380_a",
      "name": "RS 380A",
      "price": 3600,
      "category": "aquarium",
      "categoryName": "Imported Tank",
      "filterCategory": "imported-tank",
      "subcategory": "Imported Tank",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797194556/rs380a_aquarium_measurements.webp",
      "desc": "Imported RS Series curved-glass tank RS 380 equipped with high-efficiency filtration and bright LED hood.",
      "model": "RS 380A",
      "features": [
        "Model: RS 380 imported series",
        "Seamless bent glass front for vivid aquatic viewing",
        "Actual store price: ₹3,600",
        "Complete with motor pump and lighting bar"
      ],
      "gallery": [],
      "variants": [],
      "variant": "RS 380A"
    },
    "tank_rs_480_a": {
      "id": "tank_rs_48_a",
      "name": "RS 480A",
      "price": 4800,
      "category": "aquarium",
      "categoryName": "Imported Tank",
      "filterCategory": "imported-tank",
      "subcategory": "Imported Tank",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797195095/rs_480a_aquarium_measurements.webp",
      "desc": "Imported panoramic aquarium RS 480 with curved corners, complete overhead trickle filter, and hood system.",
      "model": "RS 480A",
      "features": [
        "Model: RS 480 imported aquarium",
        "Wide panoramic front glass with matching hood and filter",
        "Actual store price: ₹4,800",
        "Direct store pickup and delivery support"
      ],
      "gallery": [],
      "variants": [],
      "variant": "RS 480A"
    },
    "tank_rs_580_a": {
      "id": "tank_rs_580_a",
      "name": "RS 580A",
      "price": 5500,
      "category": "aquarium",
      "categoryName": "Imported Tank",
      "filterCategory": "imported-tank",
      "subcategory": "Imported Tank",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797194679/rs_580a_aquarium_measurements.webp",
      "desc": "Spacious imported aquarium RS 580 featuring panoramic viewing, integrated filtration, and multi-mode lighting.",
      "model": "RS 580A",
      "features": [
        "Model: RS 580 imported series",
        "Heavy-duty top filter box with ample media capacity",
        "Actual store price: ₹5,500",
        "Ideal for community fish and live planted aquascapes"
      ],
      "gallery": [],
      "variants": [],
      "variant": "RS 580A"
    },
    "tank_rs_600_b": {
      "id": "tank_rs_600_b",
      "name": "RS 600 B",
      "price": 6200,
      "category": "aquarium",
      "categoryName": "Imported Tank",
      "filterCategory": "imported-tank",
      "subcategory": "Imported Tank",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797194693/rs600b_2ft_aquarium_with_measurements.webp",
      "desc": "Premium imported aquarium RS 600 B with curved seamless glass, built-in trickle filter, and durable top hood.",
      "model": "RS 600 B",
      "features": [
        "Model: RS 600 B premium curved aquarium",
        "Contemporary black-trim hood with integrated filtration",
        "Actual store price: ₹6,200",
        "Quality certified by UR WORLD AQUARIUM & PET SHOP"
      ],
      "gallery": [],
      "variants": [],
      "variant": "RS 600 B"
    },
    "tank_rs_700_el": {
      "id": "tank_rs_700_el",
      "name": "RS 700 EL",
      "price": 7500,
      "category": "aquarium",
      "categoryName": "Imported Tank",
      "filterCategory": "imported-tank",
      "subcategory": "Imported Tank",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797194735/rs_700el_aquarium_measurements.webp",
      "desc": "Imported electronic series aquarium RS 700 EL featuring advanced LED lighting, robust top filter, and large capacity.",
      "model": "RS 700 EL",
      "features": [
        "Model: RS 700 EL luxury imported series",
        "Electronic lighting touch controls and heavy-duty biological filter",
        "Actual store price: ₹7,500",
        "Stunning centerpiece for home and office living rooms"
      ],
      "gallery": [],
      "variants": [],
      "variant": "RS 700 EL"
    },
    "tank_rs_800_el": {
      "id": "tank_rs_800_el",
      "name": "RS 800 EL",
      "price": 9500,
      "category": "aquarium",
      "categoryName": "Imported Tank",
      "filterCategory": "imported-tank",
      "subcategory": "Imported Tank",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797194783/rs800el_128l_aquarium_with_measurements.webp",
      "desc": "Large showcase imported aquarium RS 800 EL with curved glass construction, high-flow filtration, and bright illumination.",
      "model": "RS 800 EL",
      "features": [
        "Model: RS 800 EL imported series",
        "80cm width showcase display with curved corner glass",
        "Actual store price: ₹9,500",
        "Full warranty support from UR WORLD AQUARIUM"
      ],
      "gallery": [],
      "variants": [],
      "variant": "RS 800 EL"
    },
    "tank_rs_1000_el": {
      "id": "tank_rs_1000_el",
      "name": "RS 1000 EL",
      "price": 14500,
      "category": "aquarium",
      "categoryName": "Imported Tank",
      "filterCategory": "imported-tank",
      "subcategory": "Imported Tank",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797194874/rs_1000el_aquarium_measurements.webp",
      "desc": "Grand 1-meter imported luxury aquarium RS 1000 EL with curved panoramic front, heavy-duty filtration, and modern lighting.",
      "model": "RS 1000 EL",
      "features": [
        "Flagship 1-meter imported aquarium: Model RS 1000 EL",
        "High-output trickle filter and dual spectrum lighting",
        "Actual store price: ₹14,500",
        "White glove doorstep delivery available"
      ],
      "gallery": [],
      "variants": [],
      "variant": "RS 1000 EL"
    },
    "tank_rs_1200_el": {
      "id": "tank_rs_1200_el",
      "name": "RS 1200 EL",
      "price": 18000,
      "category": "aquarium",
      "categoryName": "Imported Tank",
      "filterCategory": "imported-tank",
      "subcategory": "Imported Tank",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797194860/rs1200el_4ft_aquarium_45w_led_measurements.webp",
      "desc": "Flagship 1.2-meter imported luxury display aquarium RS 1200 EL with expansive water volume and top-tier filtration.",
      "model": "RS 1200 EL",
      "features": [
        "Expansive 1.2-meter showcase aquarium: Model RS 1200 EL",
        "Commercial-grade construction with seamless curved glass",
        "Actual store price: ₹18,000",
        "Exclusive display setup from UR WORLD AQUARIUM & PET SHOP"
      ],
      "gallery": [],
      "variants": [],
      "variant": "RS 1200 EL"
    },

    // --- Fish Bowls ---
    "fish_bowl_4_inch": {
      "id": "fish_bowl_4_inch",
      "name": "Fish Bowl 4 Inch",
      "price": 59,
      "category": "aquarium",
      "categoryName": "Fish Bowl",
      "filterCategory": "fish-bowl",
      "subcategory": "Fish Bowl",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797195442/fish_bowl_4_inch_reference_style.webp",
      "desc": "Clear glass round fish bowl (4 inch diameter) for miniature aquatic accents and desktop ornamentation.",
      "dimensions": "4 Inch",
      "features": [
        "Diameter: 4 Inch clear glass bowl",
        "Compact round profile suitable for desk decor",
        "Actual store price: ₹59",
        "Quality checked at UR WORLD AQUARIUM & PET SHOP"
      ],
      "gallery": [],
      "variants": [],
      "variant": "4 Inch"
    },
    "fish_bowl_6_inch": {
      "id": "fish_bowl_6_inch",
      "name": "Fish Bowl 6 Inch",
      "price": 99,
      "category": "aquarium",
      "categoryName": "Fish Bowl",
      "filterCategory": "fish-bowl",
      "subcategory": "Fish Bowl",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797195380/fish_bowl_6_inch_product_display.webp",
      "desc": "Clear spherical glass fish bowl (6 inch diameter) for small decorative plants and aquatic displays.",
      "dimensions": "6 Inch",
      "features": [
        "Diameter: 6 Inch round glass bowl",
        "High-transparency glass with smooth rim",
        "Actual store price: ₹99",
        "Immediate stock availability"
      ],
      "gallery": [],
      "variants": [],
      "variant": "6 Inch"
    },
    "fish_bowl_8_inch": {
      "id": "fish_bowl_8_inch",
      "name": "Fish Bowl 8 Inch",
      "price": 159,
      "category": "aquarium",
      "categoryName": "Fish Bowl",
      "filterCategory": "fish-bowl",
      "subcategory": "Fish Bowl",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797195452/fish_bowl_8_inch_product_display.webp",
      "desc": "Classic clear glass fish bowl (8 inch diameter) suitable for single small fish setups and planted nano spheres.",
      "dimensions": "8 Inch",
      "features": [
        "Diameter: 8 Inch round glass bowl",
        "Popular size for miniature aquatic spheres and floating plants",
        "Actual store price: ₹159",
        "UR WORLD AQUARIUM & PET SHOP certified"
      ],
      "gallery": [],
      "variants": [],
      "variant": "8 Inch"
    },
    "fish_bowl_10_inch": {
      "id": "fish_bowl_10_inch",
      "name": "Fish Bowl 10 Inch",
      "price": 349,
      "category": "aquarium",
      "categoryName": "Fish Bowl",
      "filterCategory": "fish-bowl",
      "subcategory": "Fish Bowl",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797195506/fish_bowl_10_inch.webp",
      "desc": "Generous clear glass fish bowl (10 inch diameter) offering clear 360-degree viewing.",
      "dimensions": "10 Inch",
      "features": [
        "Diameter: 10 Inch round bowl",
        "Sturdy thick-walled glass with polished edges",
        "Actual store price: ₹349",
        "Safe shipping and pickup support"
      ],
      "gallery": [],
      "variants": [],
      "variant": "10 Inch"
    },
    "fish_bowl_12_inch": {
      "id": "fish_bowl_12_inch",
      "name": "Fish Bowl 12 Inch",
      "price": 495,
      "category": "aquarium",
      "categoryName": "Fish Bowl",
      "filterCategory": "fish-bowl",
      "subcategory": "Fish Bowl",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797195601/fish_bowl_12_inch.webp",
      "desc": "Large heavy-duty glass fish bowl (12 inch diameter) for stunning desktop biotope globes.",
      "dimensions": "12 Inch",
      "features": [
        "Diameter: 12 Inch large round glass bowl",
        "Maximum water capacity in a traditional spherical design",
        "Actual store price: ₹495",
        "Available at UR WORLD AQUARIUM & PET SHOP"
      ],
      "gallery": [],
      "variants": [],
      "variant": "12 Inch"
    },

    // --- Wall-Mounted Tanks ---
    "wall_tank_4_inch": {
      "id": "wall_tank_4_inch",
      "name": "Wall-Mounted Tank 4 Inch",
      "price": 250,
      "category": "aquarium",
      "categoryName": "Wall Tank",
      "filterCategory": "wall-tank",
      "subcategory": "Wall Mounted Tank",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797195808/wall_mounted_tank_4_inch.webp",
      "desc": "Modern wall-hanging round aquarium (4 inch) for space-saving vertical wall decor.",
      "dimensions": "4 Inch",
      "features": [
        "Size: 4 Inch wall-mounted bubble tank",
        "Durable clear acrylic with mounting slot",
        "Actual store price: ₹250",
        "Space-saving contemporary aquatic decor"
      ],
      "gallery": [],
      "variants": [],
      "variant": "4 Inch"
    },
    "wall_tank_6_inch": {
      "id": "wall_tank_6_inch",
      "name": "Wall-Mounted Tank 6 Inch",
      "price": 350,
      "category": "aquarium",
      "categoryName": "Wall Tank",
      "filterCategory": "wall-tank",
      "subcategory": "Wall Mounted Tank",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797195977/wall_mounted_tank_6_inch.webp",
      "desc": "Sleek wall-mounted bubble aquarium (6 inch) creating a living art portrait on any interior wall.",
      "dimensions": "6 Inch",
      "features": [
        "Size: 6 Inch circular wall aquarium",
        "Clear optical grade acrylic with easy-hook mount",
        "Actual store price: ₹350",
        "Verified stock at UR WORLD AQUARIUM & PET SHOP"
      ],
      "gallery": [],
      "variants": [],
      "variant": "6 Inch"
    },
    "wall_tank_8_inch": {
      "id": "wall_tank_8_inch",
      "name": "Wall-Mounted Tank 8 Inch",
      "price": 550,
      "category": "aquarium",
      "categoryName": "Wall Tank",
      "filterCategory": "wall-tank",
      "subcategory": "Wall Mounted Tank",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797195999/wall_mounted_tank_8_inch_product_display.webp",
      "desc": "Wall-hanging spherical display aquarium (8 inch) with pre-drilled wall mounting hook point.",
      "dimensions": "8 Inch",
      "features": [
        "Size: 8 Inch round wall-mounted aquarium",
        "Ample room for aquatic greenery and colorful stones",
        "Actual store price: ₹550",
        "Quick wall installation system"
      ],
      "gallery": [],
      "variants": [],
      "variant": "8 Inch"
    },
    "wall_tank_10_inch": {
      "id": "wall_tank_10_inch",
      "name": "Wall-Mounted Tank 10 Inch",
      "price": 750,
      "category": "aquarium",
      "categoryName": "Wall Tank",
      "filterCategory": "wall-tank",
      "subcategory": "Wall Mounted Tank",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797196087/wall_mounted_tank_10_inch.webp",
      "desc": "Spacious wall-mounted acrylic tank (10 inch) for aquatic greenery and eye-catching living wall decor.",
      "dimensions": "10 Inch",
      "features": [
        "Size: 10 Inch panoramic wall aquarium",
        "Heavy-duty transparent acrylic with wide feeding aperture",
        "Actual store price: ₹750",
        "UR WORLD AQUARIUM & PET SHOP verified item"
      ],
      "gallery": [],
      "variants": [],
      "variant": "10 Inch"
    },
    "wall_tank_12_inch": {
      "id": "wall_tank_12_inch",
      "name": "Wall-Mounted Tank 12 Inch",
      "price": 850,
      "category": "aquarium",
      "categoryName": "Wall Tank",
      "filterCategory": "wall-tank",
      "subcategory": "Wall Mounted Tank",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797196072/wall_mounted_tank_12_inch_product_display.webp",
      "desc": "Large wall-mounted bubble aquarium (12 inch) providing a dramatic panoramic living focal point.",
      "dimensions": "12 Inch",
      "features": [
        "Size: 12 Inch large wall display aquarium",
        "Stunning wall-art focal point for living rooms and offices",
        "Actual store price: ₹850",
        "Immediate stock availability"
      ],
      "gallery": [],
      "variants": [],
      "variant": "12 Inch"
    },

    // ==========================================
    // AQUARIUM ACCESSORIES (EQUIPMENT & HARDWARE)
    // ==========================================
    // --- Fish Nets ---
    "fish_net": {
      "id": "fish_net",
      "name": "Fish Net",
      "price": 50,
      "category": "aquarium",
      "categoryName": "Aquarium Accessories",
      "filterCategory": "aquarium-accessories",
      "subcategory": "Fish Net",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797196564/fish_net_multi_sizes.webp",
      "desc": "Fine soft-mesh aquarium fish catch net with rust-resistant vinyl-coated handle, available in 7 sizes from 3 Inch to 12 Inch.",
      "dimensions": "3 Inch to 12 Inch",
      "features": [
        "Ultra-soft fine mesh net safe for delicate fins, fry, and scales",
        "Rust-resistant vinyl-coated wire handle for comfortable grip",
        "Available sizes: 3 Inch (₹50), 4 Inch (₹80), 5 Inch (₹100), 6 Inch (₹120), 8 Inch (₹150), 10 Inch (₹250), 12 Inch (₹300)",
        "Stocked at UR WORLD AQUARIUM & PET SHOP"
      ],
      "gallery": [],
      "variants": [
        {
          "id": "3-inch",
          "name": "3 Inch",
          "price": 50
        },
        {
          "id": "4-inch",
          "name": "4 Inch",
          "price": 80
        },
        {
          "id": "5-inch",
          "name": "5 Inch",
          "price": 100
        },
        {
          "id": "6-inch",
          "name": "6 Inch",
          "price": 120
        },
        {
          "id": "8-inch",
          "name": "8 Inch",
          "price": 150
        },
        {
          "id": "10-inch",
          "name": "10 Inch",
          "price": 250
        },
        {
          "id": "12-inch",
          "name": "12 Inch",
          "price": 300
        }
      ]
    },
    // --- Air Pumps & Filters (RS, BL, Dolphin, Power, Liquid, Hang-On & Magnetic Glass Filters) ---
    "air_pump_rs_180": {
      "id": "air_pump_rs_180",
      "name": "RS 180",
      "price": 250,
      "category": "aquarium",
      "categoryName": "Aquarium Accessories",
      "filterCategory": "aquarium-accessories",
      "subcategory": "Air Pumps & Filters",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797196761/rs_180_aquarium_air_pump.webp",
      "desc": "Compact high-efficiency aquarium air pump RS 180 providing steady aeration and silent operation.",
      "model": "RS 180",
      "features": [
        "Model: RS 180 compact single outlet air pump",
        "Low vibration rubber feet for quiet operation",
        "Actual store price: ₹250",
        "Reliable continuous oxygen supply"
      ],
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797196761/rs_180_aquarium_air_pump.webp"
      ],
      "variants": [
        {
          "id": "standard",
          "name": "RS 180",
          "price": 250,
          "isEnquiry": false,
          "default": true
        }
      ],
      "variant": "RS 180"
    },
    "air_pump_bl_106": {
      "id": "air_pump_bl_106",
      "name": "BL 106",
      "price": 220,
      "category": "aquarium",
      "categoryName": "Aquarium Accessories",
      "filterCategory": "aquarium-accessories",
      "subcategory": "Air Pumps & Filters",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797196821/bluepet_bl106_air_pump.webp",
      "desc": "Reliable single-outlet air pump BL 106 for steady oxygenation in small and medium aquariums.",
      "model": "BL 106",
      "features": [
        "Model: BL 106 air pump",
        "Energy-saving motor delivering steady airflow",
        "Actual store price: ₹220",
        "Tested by UR WORLD AQUARIUM & PET SHOP"
      ],
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797196821/bluepet_bl106_air_pump.webp"
      ],
      "variants": [
        {
          "id": "standard",
          "name": "BL 106",
          "price": 220,
          "isEnquiry": false,
          "default": true
        }
      ],
      "variant": "BL 106"
    },
    "air_pump_dolphin_1502": {
      "id": "air_pump_dolphin_1502",
      "name": "Dolphin 1502",
      "price": 1200,
      "category": "aquarium",
      "categoryName": "Aquarium Accessories",
      "filterCategory": "aquarium-accessories",
      "subcategory": "Air Pumps & Filters",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797197121/dophin_ap1502_aquarium_air_pump.webp",
      "desc": "Heavy-duty dual outlet aquarium air pump Dolphin 1502 delivering strong pressure and quiet performance.",
      "model": "Dolphin 1502",
      "features": [
        "Model: Dolphin 1502 heavy-duty dual outlet pump",
        "Twin air outlets with adjustable output dial",
        "Actual store price: ₹1,200",
        "Long-life durable diaphragm mechanism"
      ],
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797197121/dophin_ap1502_aquarium_air_pump.webp"
      ],
      "variants": [
        {
          "id": "standard",
          "name": "Dolphin 1502",
          "price": 1200,
          "isEnquiry": false,
          "default": true
        }
      ],
      "variant": "Dolphin 1502"
    },
    "air_pump_dolphin_1501": {
      "id": "air_pump_dolphin_1501",
      "name": "Dolphin 1501",
      "price": 950,
      "category": "aquarium",
      "categoryName": "Aquarium Accessories",
      "filterCategory": "aquarium-accessories",
      "subcategory": "Air Pumps & Filters",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797196922/dophin_ap1501_air_pump.webp",
      "desc": "Powerful single outlet air pump Dolphin 1501 engineered for consistent airflow and longevity.",
      "model": "Dolphin 1501",
      "features": [
        "Model: Dolphin 1501 high performance pump",
        "High-pressure output suitable for deep tanks and airstones",
        "Actual store price: ₹950",
        "Official Dolphin aquatic product"
      ],
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797196922/dophin_ap1501_air_pump.webp"
      ],
      "variants": [
        {
          "id": "standard",
          "name": "Dolphin 1501",
          "price": 950,
          "isEnquiry": false,
          "default": true
        }
      ],
      "variant": "Dolphin 1501"
    },
    "filter_4w": {
      "id": "filter_4w",
      "name": "Filter 4W",
      "price": 300,
      "category": "aquarium",
      "categoryName": "Aquarium Accessories",
      "filterCategory": "aquarium-accessories",
      "subcategory": "Air Pumps & Filters",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797197467/sobo_wp_850f_4W.webp",
      "desc": "Energy-efficient 4W internal submersible filter providing biological and mechanical filtration for nano tanks.",
      "wattage": "4W",
      "features": [
        "Power rating: 4W low power consumption",
        "Includes mechanical sponge and aeration venture nozzle",
        "Actual store price: ₹300",
        "Ideal for nano tanks up to 1 foot"
      ],
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797197467/sobo_wp_850f_4W.webp"
      ],
      "variants": [
        {
          "id": "standard",
          "name": "4W",
          "price": 300,
          "isEnquiry": false,
          "default": true
        }
      ],
      "variant": "4W"
    },
    "filter_6w": {
      "id": "filter_6w",
      "name": "Filter 6W",
      "price": 400,
      "category": "aquarium",
      "categoryName": "Aquarium Accessories",
      "filterCategory": "aquarium-accessories",
      "subcategory": "Air Pumps & Filters",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797197371/rselectrical_rs148e_internal_filter_6w.webp",
      "desc": "Quiet 6W internal power filter with aerator venturi for 1-1.5ft freshwater aquariums.",
      "wattage": "6W",
      "features": [
        "Power: 6W submersible internal filter",
        "Smooth water flow with oxygen venture attachment",
        "Actual store price: ₹400",
        "UR WORLD AQUARIUM & PET SHOP tested"
      ],
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797197371/rselectrical_rs148e_internal_filter_6w.webp"
      ],
      "variants": [
        {
          "id": "standard",
          "name": "6W",
          "price": 400,
          "isEnquiry": false,
          "default": true
        }
      ],
      "variant": "6W"
    },
    "filter_15w": {
      "id": "filter_15w",
      "name": "Filter 15W",
      "price": 500,
      "category": "aquarium",
      "categoryName": "Aquarium Accessories",
      "filterCategory": "aquarium-accessories",
      "subcategory": "Air Pumps & Filters",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797197489/rs_electrical_rs1000f_internal_filter15W_rectangular.webp",
      "desc": "Submersible 15W internal aquarium filter offering powerful circulation and crystal-clear water.",
      "wattage": "15W",
      "features": [
        "Power: 15W high-flow submersible filter",
        "Effective debris removal and dual chamber media compartment",
        "Actual store price: ₹500",
        "Suitable for 1.5ft to 2ft aquariums"
      ],
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797197489/rs_electrical_rs1000f_internal_filter15W_rectangular.webp"
      ],
      "variants": [
        {
          "id": "standard",
          "name": "15W",
          "price": 500,
          "isEnquiry": false,
          "default": true
        }
      ],
      "variant": "15W"
    },
    "filter_18w": {
      "id": "filter_18w",
      "name": "Filter 18W",
      "price": 650,
      "category": "aquarium",
      "categoryName": "Aquarium Accessories",
      "filterCategory": "aquarium-accessories",
      "subcategory": "Air Pumps & Filters",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797197709/bluepet_bl_1100f_internal_filter18W.webp",
      "desc": "High-output 18W internal aquarium filter with dual action mechanical sponge filtration.",
      "wattage": "18W",
      "features": [
        "Power: 18W high circulation pump",
        "Dual filtration cups for extended maintenance intervals",
        "Actual store price: ₹650",
        "Verified stock at UR WORLD AQUARIUM & PET SHOP"
      ],
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797197709/bluepet_bl_1100f_internal_filter18W.webp"
      ],
      "variants": [
        {
          "id": "standard",
          "name": "18W",
          "price": 650,
          "isEnquiry": false,
          "default": true
        }
      ],
      "variant": "18W"
    },

    "rs_liquid_filter_18w": {
      "id": "rs_liquid_filter_18w",
      "name": "RS Liquid Filter 18W",
      "price": 850,
      "category": "aquarium",
      "categoryName": "Aquarium Accessories",
      "filterCategory": "aquarium-accessories",
      "subcategory": "Air Pumps & Filters",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797197933/rs_2002_submersible_internal_filter18W.webp",
      "desc": "RS Series 18W top overhead liquid filter with spray bar for optimal biological and mechanical purification.",
      "wattage": "18W",
      "features": [
        "Model: RS Series 18W overhead trickle liquid filter",
        "Spray bar distribution over high-density filter wool and carbon",
        "Actual store price: ₹850",
        "Provides crystal clear oxygenated water"
      ],
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797197933/rs_2002_submersible_internal_filter18W.webp"
      ],
      "variants": [
        {
          "id": "standard",
          "name": "18W",
          "price": 850,
          "isEnquiry": false,
          "default": true
        }
      ],
      "variant": "18W"
    },

    "rs_liquid_filter_35w": {
      "id": "rs_liquid_filter_35w",
      "name": "RS Liquid Filter 35W",
      "price": 1250,
      "category": "aquarium",
      "categoryName": "Aquarium Accessories",
      "filterCategory": "aquarium-accessories",
      "subcategory": "Air Pumps & Filters",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797198037/rs_3320f_liquid_filter30W.webp",
      "desc": "Heavy-duty RS Series 35W top overhead liquid filter for heavy waste removal and rapid water cycling.",
      "wattage": "35W",
      "features": [
        "Model: RS Series 35W heavy-duty overhead liquid filter",
        "High flow rate suited for large display aquariums",
        "Actual store price: ₹1,250",
        "Complete set with pump, hoses, and filter box"
      ],
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797198037/rs_3320f_liquid_filter30W.webp"
      ],
      "variants": [
        {
          "id": "standard",
          "name": "35W",
          "price": 1250,
          "isEnquiry": false,
          "default": true
        }
      ],
      "variant": "35W"
    },
    "hang_on_filter_rs_1000": {
      "id": "hang_on_filter_rs_1000",
      "name": "Hang-On Filter RS 1000",
      "price": 650,
      "category": "aquarium",
      "categoryName": "Aquarium Accessories",
      "filterCategory": "aquarium-accessories",
      "subcategory": "Air Pumps & Filters",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797198342/rs_1000_waterfall_style_bio_filter.webp",
      "desc": "Compact hang-on-back (HOB) waterfall filter RS 1000 for nano tanks and quiet surface skimming.",
      "model": "RS 1000",
      "features": [
        "Model: RS 1000 Hang-On Back (HOB) waterfall filter",
        "Saves internal tank space with clean external mount",
        "Actual store price: ₹650",
        "Adjustable flow control and surface skimming action"
      ],
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797198342/rs_1000_waterfall_style_bio_filter.webp"
      ],
      "variants": [
        {
          "id": "standard",
          "name": "RS 1000",
          "price": 650,
          "isEnquiry": false,
          "default": true
        }
      ],
      "variant": "RS 1000"
    },
    "hang_on_filter_rs_2000": {
      "id": "hang_on_filter_rs_2000",
      "name": "Hang-On Filter RS 2000",
      "price": 850,
      "category": "aquarium",
      "categoryName": "Aquarium Accessories",
      "filterCategory": "aquarium-accessories",
      "subcategory": "Air Pumps & Filters",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797198356/rs_electrical_rs2000_waterfall_bio_filter.webp",
      "desc": "Hang-on-back waterfall filter RS 2000 with multi-stage filter cartridge and adjustable flow control.",
      "model": "RS 2000",
      "features": [
        "Model: RS 2000 external hang-on filter",
        "Multi-stage biological and mechanical filter cartridge",
        "Actual store price: ₹850",
        "Gentle waterfall return enriches water with dissolved oxygen"
      ],
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797198356/rs_electrical_rs2000_waterfall_bio_filter.webp"
      ],
      "variants": [
        {
          "id": "standard",
          "name": "RS 2000",
          "price": 850,
          "isEnquiry": false,
          "default": true
        }
      ],
      "variant": "RS 2000"
    },
    "hang_on_filter_rs_3000": {
      "id": "hang_on_filter_rs_3000",
      "name": "Hang-On Filter RS 3000",
      "price": 1250,
      "category": "aquarium",
      "categoryName": "Aquarium Accessories",
      "filterCategory": "aquarium-accessories",
      "subcategory": "Air Pumps & Filters",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797198502/rs_3000_waterfall_style_bio_filter.webp",
      "desc": "Large capacity hang-on filter RS 3000 providing extensive media space and oxygenating waterfall return.",
      "model": "RS 3000",
      "features": [
        "Model: RS 3000 large hang-on filter",
        "High turnover rate with quiet energy-efficient motor",
        "Actual store price: ₹1,250",
        "Verified stock at UR WORLD AQUARIUM & PET SHOP"
      ],
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797198502/rs_3000_waterfall_style_bio_filter.webp"
      ],
      "variants": [
        {
          "id": "standard",
          "name": "RS 3000",
          "price": 1250,
          "isEnquiry": false,
          "default": true
        }
      ],
      "variant": "RS 3000"
    },
    "hang_on_filter_rs_4000": {
      "id": "hang_on_filter_rs_4000",
      "name": "Hang-On Filter RS 4000",
      "price": 1350,
      "category": "aquarium",
      "categoryName": "Aquarium Accessories",
      "filterCategory": "aquarium-accessories",
      "subcategory": "Air Pumps & Filters",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797198527/rs_electrical_rs4000_waterfall_bio_filter.webp",
      "desc": "High-capacity external hang-on filter RS 4000 with surface skimmer and multi-chamber media compartments.",
      "model": "RS 4000",
      "features": [
        "Model: RS 4000 premium high-capacity hang-on filter",
        "Integrated surface oil skimmer and multi-stage chambers",
        "Actual store price: ₹1,350",
        "Excellent choice for 2ft to 3ft planted and community tanks"
      ],
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797198527/rs_electrical_rs4000_waterfall_bio_filter.webp"
      ],
      "variants": [
        {
          "id": "standard",
          "name": "RS 4000",
          "price": 1350,
          "isEnquiry": false,
          "default": true
        }
      ],
      "variant": "RS 4000"
    },
    "magnetic_glass_filter_rs_06": {
      "id": "magnetic_glass_filter_rs_06",
      "name": "Aquarium Magnetic Glass Filter RS 06",
      "price": 280,
      "category": "aquarium",
      "categoryName": "Aquarium Accessories",
      "filterCategory": "aquarium-accessories",
      "subcategory": "Air Pumps & Filters",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797198757/rs_06_magnetic_cleaner.webp",
      "desc": "Strong magnetic glass cleaner and internal algae scrubber RS 06 for nano glass tanks.",
      "model": "RS 06",
      "features": [
        "Model: RS 06 magnetic glass cleaner",
        "Clean aquarium glass effortlessly without wetting your hands",
        "Actual store price: ₹280",
        "Scratch-free cleaning pad for nano aquariums"
      ],
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797198757/rs_06_magnetic_cleaner.webp"
      ],
      "variants": [
        {
          "id": "standard",
          "name": "RS 06",
          "price": 280,
          "isEnquiry": false,
          "default": true
        }
      ],
      "variant": "RS 06"
    },
    "magnetic_glass_filter_rs_09": {
      "id": "magnetic_glass_filter_rs_09",
      "name": "Aquarium Magnetic Glass Filter RS 09",
      "price": 480,
      "category": "aquarium",
      "categoryName": "Aquarium Accessories",
      "filterCategory": "aquarium-accessories",
      "subcategory": "Air Pumps & Filters",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797198812/Aquarium_Magnetic_Glass_Filter_RS_09.webp",
      "desc": "Medium magnetic glass cleaner RS 09 with comfortable grip and non-scratch cleaning pads.",
      "model": "RS 09",
      "features": [
        "Model: RS 09 medium magnetic glass cleaner",
        "Ergonomic handle with powerful neodymium magnets",
        "Actual store price: ₹480",
        "UR WORLD AQUARIUM & PET SHOP verified item"
      ],
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797198812/Aquarium_Magnetic_Glass_Filter_RS_09.webp"
      ],
      "variants": [
        {
          "id": "standard",
          "name": "RS 09",
          "price": 480,
          "isEnquiry": false,
          "default": true
        }
      ],
      "variant": "RS 09"
    },
    "magnetic_glass_filter_rs_11": {
      "id": "magnetic_glass_filter_rs_11",
      "name": "Aquarium Magnetic Glass Filter RS 11",
      "price": 650,
      "category": "aquarium",
      "categoryName": "Aquarium Accessories",
      "filterCategory": "aquarium-accessories",
      "subcategory": "Air Pumps & Filters",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797198866/rs_11_magnetic_cleaner.webp",
      "desc": "Heavy-duty floating magnetic glass scrubber RS 11 for tanks with up to 10mm glass thickness.",
      "model": "RS 11",
      "features": [
        "Model: RS 11 heavy-duty magnetic cleaner",
        "Floating inner magnet prevents dropping into gravel",
        "Actual store price: ₹650",
        "Suitable for 8mm to 10mm glass show tanks"
      ],
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797198866/rs_11_magnetic_cleaner.webp"
      ],
      "variants": [
        {
          "id": "standard",
          "name": "RS 11",
          "price": 650,
          "isEnquiry": false,
          "default": true
        }
      ],
      "variant": "RS 11"
    },
    "magnetic_glass_filter_rs_12": {
      "id": "magnetic_glass_filter_rs_12",
      "name": "Aquarium Magnetic Glass Filter RS 12",
      "price": 850,
      "category": "aquarium",
      "categoryName": "Aquarium Accessories",
      "filterCategory": "aquarium-accessories",
      "subcategory": "Air Pumps & Filters",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797198891/rs_electrical_rs12_magnetic_glass_cleaner.webp",
      "desc": "Extra-strong commercial grade magnetic glass cleaner RS 12 for thick glass show tanks.",
      "model": "RS 12",
      "features": [
        "Model: RS 12 commercial strength magnetic cleaner",
        "Ultra-strong magnetic coupling for 10mm to 12mm+ glass",
        "Actual store price: ₹850",
        "Stocked at UR WORLD AQUARIUM & PET SHOP"
      ],
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797198891/rs_electrical_rs12_magnetic_glass_cleaner.webp"
      ],
      "variants": [
        {
          "id": "standard",
          "name": "RS 12",
          "price": 850,
          "isEnquiry": false,
          "default": true
        }
      ],
      "variant": "RS 12"
    },

    // --- Aquarium Submersible Lamps (Bluepet BL Series) ---
    "bluepet_submersible_lamp": {
      "id": "bluepet_submersible_lamp",
      "name": "Bluepet Submersible Lamp",
      "price": 250,
      "category": "aquarium",
      "categoryName": "Aquarium Accessories",
      "filterCategory": "aquarium-accessories",
      "subcategory": "Aquarium Submersible Lamps",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797199432/bluepet_bl_20f_to_bl_60f_product_display.webp",
      "desc": "Submersible waterproof LED aquarium light bar (Bluepet BL Series) for bright natural fish illumination, available in BL 20F through BL 60F models.",
      "model": "Bluepet BL 20F – BL 60F",
      "features": [
        "100% waterproof submersible LED design with high-adhesion suction cups",
        "Low power consumption with high lumen output for vibrant fish colouration",
        "Available models: BL 20F (₹250), BL 30F (₹350), BL 40F (₹450), BL 50F (₹550), BL 60F (₹650)",
        "Available at UR WORLD AQUARIUM & PET SHOP"
      ],
      "gallery": [],
      "variants": [
        {
          "id": "bl-20f",
          "name": "Bluepet BL 20F",
          "price": 250
        },
        {
          "id": "bl-30f",
          "name": "Bluepet BL 30F",
          "price": 350
        },
        {
          "id": "bl-40f",
          "name": "Bluepet BL 40F",
          "price": 450
        },
        {
          "id": "bl-50f",
          "name": "Bluepet BL 50F",
          "price": 550
        },
        {
          "id": "bl-60f",
          "name": "Bluepet BL 60F",
          "price": 650
        }
      ]
    },
    // --- Bio Sponge Filters ---

    "bio_sponge_xy180": {
      "id": "bio_sponge_xy180",
      "name": "Bio Sponge XY180",
      "price": 220,
      "category": "aquarium",
      "categoryName": "Aquarium Accessories",
      "filterCategory": "aquarium-accessories",
      "subcategory": "Bio Sponge",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797199747/xinyou_xj_180_sponge_filter_product_display.webp",
      "desc": "High-efficiency biochemical air-driven sponge filter XY180 for Betta, shrimp, and hospital aquariums.",
      "model": "XY180",
      "features": [
        "Model: Biochemical Sponge Filter XY180",
        "Cultivates beneficial nitrifying bacteria quickly",
        "Actual store price: ₹220",
        "UR WORLD AQUARIUM & PET SHOP tested"
      ],
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797199747/xinyou_xj_180_sponge_filter_product_display.webp"
      ],
      "variants": [
        {
          "id": "standard",
          "name": "XY180",
          "price": 220,
          "isEnquiry": false,
          "default": true
        }
      ],
      "variant": "XY180"
    },
    "bio_sponge_xy280": {
      "id": "bio_sponge_xy280",
      "name": "Bio Sponge XY280",
      "price": 380,
      "category": "aquarium",
      "categoryName": "Aquarium Accessories",
      "filterCategory": "aquarium-accessories",
      "subcategory": "Bio Sponge",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797199784/xinyou_xy280_sponge_filter_rectangular.webp",
      "desc": "Heavy-duty standing bio sponge filter XY280 featuring multilayer porous foam for dense nitrifying bacteria colonization.",
      "model": "XY280",
      "features": [
        "Model: Large Biochemical Sponge Filter XY280",
        "Weighted base prevents floating in high-flow currents",
        "Actual store price: ₹380",
        "Excellent biological filtration for Discus and breeding tanks"
      ],
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797199784/xinyou_xy280_sponge_filter_rectangular.webp"
      ],
      "variants": [
        {
          "id": "standard",
          "name": "XY280",
          "price": 380,
          "isEnquiry": false,
          "default": true
        }
      ],
      "variant": "XY280"
    },
    "bio_sponge_xy380": {
      "id": "bio_sponge_xy380",
      "name": "Bio Sponge XY380",
      "price": 450,
      "category": "aquarium",
      "categoryName": "Aquarium Accessories",
      "filterCategory": "aquarium-accessories",
      "subcategory": "Bio Sponge",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797199893/xinyou_xj_380_sponge_filter_product_display.webp",
      "desc": "Extra-large biochemical sponge filter XY380 for superior biological filtration in large community and discus tanks.",
      "model": "XY380",
      "features": [
        "Model: Heavy-Duty Biochemical Sponge Filter XY380",
        "Extra-large sponge surface area for high bioload capacity",
        "Actual store price: ₹450",
        "Available at UR WORLD AQUARIUM & PET SHOP"
      ],
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797199893/xinyou_xj_380_sponge_filter_product_display.webp"
      ],
      "variants": [
        {
          "id": "standard",
          "name": "XY380",
          "price": 450,
          "isEnquiry": false,
          "default": true
        }
      ],
      "variant": "XY380"
    },

    // --- UV Light ---
    "uv_light_blf01": {
      "id": "uv_light_blf01",
      "name": "UV Light BLF01",
      "price": 1250,
      "category": "aquarium",
      "categoryName": "Aquarium Accessories",
      "filterCategory": "aquarium-accessories",
      "subcategory": "UV Light",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797199917/bluepet_bl_f01_reptile_uv_lamp_rectangular.webp",
      "desc": "Submersible UV sterilizer clarifier lamp BLF01 for controlling green water algae blooms and harmful waterborne pathogens.",
      "model": "BLF01",
      "features": [
        "Model: BLF01 submersible UV clarifier sterilizer",
        "Rapidly eliminates free-floating green water algae and pathogens",
        "Actual store price: ₹1,250",
        "Essential for crystal-clear show tanks"
      ],
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797199917/bluepet_bl_f01_reptile_uv_lamp_rectangular.webp"
      ],
      "variants": [
        {
          "id": "standard",
          "name": "BLF01",
          "price": 1250,
          "isEnquiry": false,
          "default": true
        }
      ],
      "variant": "BLF01"
    },

    // --- Turtle Stand (Enquire for Price) ---
    "turtle_stand_tl40": {
      "id": "turtle_stand_tl40",
      "name": "Turtle Stand TL40",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "aquarium",
      "categoryName": "Aquarium Accessories",
      "filterCategory": "aquarium-accessories",
      "subcategory": "Turtle Stand",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797200047/green_turtle_basking_platform_product_display.webp",
      "desc": "Adjustable basking dock and platform stand TL40 for aquatic turtles, terrapins, and amphibians.",
      "model": "TL40",
      "variant": "Standard",
      "variants": [
        {
          "id": "standard",
          "name": "Standard Model",
          "price": 0,
          "isEnquiry": true,
          "default": true
        }
      ],
      "features": [
        "Model: Turtle Stand TL40 adjustable basking platform",
        "Submerged ramp with non-slip texture for easy climbing",
        "Price: Enquire for Price (Official price on request)",
        "Contact UR WORLD AQUARIUM & PET SHOP on WhatsApp for details"
      ],
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797200047/green_turtle_basking_platform_product_display.webp"
      ]
    },

    // ==========================================
    // BIRD ACCESSORIES
    // ==========================================
    // --- Bird Cages ---
    "bird_cage_1ft_x_1ft": {
      "id": "bird_cage_1ft_x_1ft",
      "name": "Bird Cage 1ft x 1ft",
      "price": 480,
      "category": "birds",
      "categoryName": "Bird Accessories",
      "filterCategory": "bird-accessories",
      "subcategory": "Bird Cages",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797200284/bird_cage_15x12x12_rectangular.webp",
      "desc": "Compact wire bird cage (1ft x 1ft) with perches, feeder cups, and pull-out cleaning tray for single finches or small canaries.",
      "dimensions": "1ft x 1ft",
      "features": [
        "Dimensions: 1ft x 1ft with coated rust-resistant wire",
        "Includes dual seed/water cups and standing perch",
        "Actual store price: ₹480",
        "Removable pull-out tray for effortless cleaning"
      ],
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797200284/bird_cage_15x12x12_rectangular.webp"
      ],
      "variants": [
        {
          "id": "standard",
          "name": "1ft x 1ft",
          "price": 480,
          "isEnquiry": false,
          "default": true
        }
      ],
      "variant": "1ft x 1ft"
    },
    "bird_cage_15x12x12": {
      "id": "bird_cage_15x12x12",
      "name": "Bird Cage 15x12x12",
      "price": 700,
      "category": "birds",
      "categoryName": "Bird Accessories",
      "filterCategory": "bird-accessories",
      "subcategory": "Bird Cages",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797200297/bird_cage_1ft_x_1ft_product_display.webp",
      "desc": "Sturdy wire bird cage (15x12x12 inches) with secure door latch, perches, and removable tray for small birds.",
      "dimensions": "15x12x12 inches",
      "features": [
        "Dimensions: 15x12x12 inches wire bird cage",
        "Safe bar spacing suited for Budgies, Finches, and Canaries",
        "Actual store price: ₹700",
        "UR WORLD AQUARIUM & PET SHOP verified item"
      ],
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797200297/bird_cage_1ft_x_1ft_product_display.webp"
      ],
      "variants": [
        {
          "id": "standard",
          "name": "15x12x12 inches",
          "price": 700,
          "isEnquiry": false,
          "default": true
        }
      ],
      "variant": "15x12x12 inches"
    },
    "bird_cage_18x12x15": {
      "id": "bird_cage_18x12x15",
      "name": "Bird Cage 18x12x15",
      "price": 950,
      "category": "birds",
      "categoryName": "Bird Accessories",
      "filterCategory": "bird-accessories",
      "subcategory": "Bird Cages",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797200509/bird_cage_18x12x15_product_display.webp",
      "desc": "Spacious pet bird cage (18x12x15 inches) suitable for Budgerigars, Lovebirds, or pairs of small finches.",
      "dimensions": "18x12x15 inches",
      "features": [
        "Dimensions: 18x12x15 inches with spacious interior",
        "Sturdy access doors with exterior feeder cup hatches",
        "Actual store price: ₹950",
        "Immediate stock availability"
      ],
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797200509/bird_cage_18x12x15_product_display.webp"
      ],
      "variants": [
        {
          "id": "standard",
          "name": "18x12x15 inches",
          "price": 950,
          "isEnquiry": false,
          "default": true
        }
      ],
      "variant": "18x12x15 inches"
    },
    "bird_cage_24x16x16": {
      "id": "bird_cage_24x16x16",
      "name": "Bird Cage 24x16x16",
      "price": 1600,
      "category": "birds",
      "categoryName": "Bird Accessories",
      "filterCategory": "bird-accessories",
      "subcategory": "Bird Cages",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797200480/bird_cage_24x16x16_rectangular.webp",
      "desc": "Generous 2-foot bird cage (24x16x16 inches) providing ample flight and play space for Cockatiels and Conures.",
      "dimensions": "24x16x16 inches",
      "features": [
        "Dimensions: 24x16x16 inches roomy wire cage",
        "Accommodates toys, swings, and multiple wooden perches",
        "Actual store price: ₹1,600",
        "Ideal for Cockatiels, Conures, and Lovebirds"
      ],
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797200480/bird_cage_24x16x16_rectangular.webp"
      ],
      "variants": [
        {
          "id": "standard",
          "name": "24x16x16 inches",
          "price": 1600,
          "isEnquiry": false,
          "default": true
        }
      ],
      "variant": "24x16x16 inches"
    },
    "bird_cage_30x15x15": {
      "id": "bird_cage_30x15x15",
      "name": "Bird Cage 30x15x15",
      "price": 2800,
      "category": "birds",
      "categoryName": "Bird Accessories",
      "filterCategory": "bird-accessories",
      "subcategory": "Bird Cages",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797200547/bird_cage_30x15x15_rectangular.webp",
      "desc": "Flight bird cage (30x15x15 inches) designed for horizontal wing flapping, ideal for Lovebirds and Cockatiels.",
      "dimensions": "30x15x15 inches",
      "features": [
        "Long horizontal flight cage: 30x15x15 inches",
        "Promotes healthy wing exercise and natural bird activity",
        "Actual store price: ₹2,800",
        "Heavy-duty powder-coated wire finish"
      ],
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797200547/bird_cage_30x15x15_rectangular.webp"
      ],
      "variants": [
        {
          "id": "standard",
          "name": "30x15x15 inches",
          "price": 2800,
          "isEnquiry": false,
          "default": true
        }
      ],
      "variant": "30x15x15 inches"
    },
    "bird_cage_36x36x18": {
      "id": "bird_cage_36x36x18",
      "name": "Bird Cage 36x36x18",
      "price": 6000,
      "category": "birds",
      "categoryName": "Bird Accessories",
      "filterCategory": "bird-accessories",
      "subcategory": "Bird Cages",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797200735/bird_cage_36x36x18_product_display.webp",
      "desc": "Extra-large premium bird cage (36x36x18 inches) offering expansive multi-tier room for large parakeets, conures, or colonies.",
      "dimensions": "36x36x18 inches",
      "features": [
        "Extra-large palace aviary cage: 36x36x18 inches",
        "Multi-level perching layout with large access doors",
        "Actual store price: ₹6,000",
        "Premium construction backed by UR WORLD AQUARIUM & PET SHOP"
      ],
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797200735/bird_cage_36x36x18_product_display.webp"
      ],
      "variants": [
        {
          "id": "standard",
          "name": "36x36x18 inches",
          "price": 6000,
          "isEnquiry": false,
          "default": true
        }
      ],
      "variant": "36x36x18 inches"
    },

    // --- Wooden Cages ---
    "wooden_cage_18x15x12": {
      "id": "wooden_cage_18x15x12",
      "name": "Wooden Cage 18x15x12",
      "price": 1050,
      "category": "birds",
      "categoryName": "Bird Accessories",
      "filterCategory": "bird-accessories",
      "subcategory": "Wooden Cages",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797200707/wooden_bird_cage_18x15x12_rectangular.webp",
      "desc": "Handcrafted natural wood aviary cage (18x15x12 inches) with wire mesh frontage and easy-clean slide bottom.",
      "dimensions": "18x15x12 inches",
      "features": [
        "Dimensions: 18x15x12 inches handcrafted natural wood cage",
        "Traditional warm timber design provides thermal insulation and comfort",
        "Actual store price: ₹1,050",
        "Removable slide-out cleaning tray"
      ],
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797200707/wooden_bird_cage_18x15x12_rectangular.webp"
      ],
      "variants": [
        {
          "id": "standard",
          "name": "18x15x12 inches",
          "price": 1050,
          "isEnquiry": false,
          "default": true
        }
      ],
      "variant": "18x15x12 inches"
    },
    "wooden_cage_24x15x12": {
      "id": "wooden_cage_24x15x12",
      "name": "Wooden Cage 24x15x12",
      "price": 1800,
      "category": "birds",
      "categoryName": "Bird Accessories",
      "filterCategory": "bird-accessories",
      "subcategory": "Wooden Cages",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797200799/wooden_bird_cage_24x15x12_rectangular.webp",
      "desc": "Traditional handcrafted wooden bird cage (24x15x12 inches) providing a warm, quiet habitat for songbirds.",
      "dimensions": "24x15x12 inches",
      "features": [
        "Dimensions: 24x15x12 inches solid wood cage",
        "Acoustically warm environment preferred by singing canaries and finches",
        "Actual store price: ₹1,800",
        "UR WORLD AQUARIUM & PET SHOP verified item"
      ],
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797200799/wooden_bird_cage_24x15x12_rectangular.webp"
      ],
      "variants": [
        {
          "id": "standard",
          "name": "24x15x12 inches",
          "price": 1800,
          "isEnquiry": false,
          "default": true
        }
      ],
      "variant": "24x15x12 inches"
    },
    "wooden_cage_30x18x24": {
      "id": "wooden_cage_30x18x24",
      "name": "Wooden Cage 30x18x24",
      "price": 3500,
      "category": "birds",
      "categoryName": "Bird Accessories",
      "filterCategory": "bird-accessories",
      "subcategory": "Wooden Cages",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797200884/wooden_bird_cage_30x18x24_product_display.webp",
      "desc": "Large deluxe wooden aviary habitat (30x18x24 inches) featuring sturdy timber frame and dual access doors.",
      "dimensions": "30x18x24 inches",
      "features": [
        "Dimensions: 30x18x24 inches deluxe wooden aviary",
        "Spacious vertical and horizontal room with fine wire netting",
        "Actual store price: ₹3,500",
        "Immediate stock availability"
      ],
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797200884/wooden_bird_cage_30x18x24_product_display.webp"
      ],
      "variants": [
        {
          "id": "standard",
          "name": "30x18x24 inches",
          "price": 3500,
          "isEnquiry": false,
          "default": true
        }
      ],
      "variant": "30x18x24 inches"
    },

    // --- Breeding Boxes ---
    "breeding_box_6x6x6": {
      "id": "breeding_box_6x6x6",
      "name": "Breeding Box 6x6x6",
      "price": 250,
      "category": "birds",
      "categoryName": "Bird Accessories",
      "filterCategory": "bird-accessories",
      "subcategory": "Breeding Boxes",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797200858/bird_breeding_box_6x6x6_rectangular.webp",
      "desc": "Natural wood nesting and breeding box (6x6x6 inches) with inspection lid and perch for Budgerigars and finches.",
      "dimensions": "6x6x6 inches",
      "features": [
        "Dimensions: 6x6x6 inches natural wood nesting box",
        "Top inspection flap and landing peg for parent birds",
        "Actual store price: ₹250",
        "Designed for Budgies, Finches, and small birds"
      ],
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797200858/bird_breeding_box_6x6x6_rectangular.webp"
      ],
      "variants": [
        {
          "id": "standard",
          "name": "6x6x6 inches",
          "price": 250,
          "isEnquiry": false,
          "default": true
        }
      ],
      "variant": "6x6x6 inches"
    },
    "breeding_box_6x8x8": {
      "id": "breeding_box_6x8x8",
      "name": "Breeding Box 6x8x8",
      "price": 350,
      "category": "birds",
      "categoryName": "Bird Accessories",
      "filterCategory": "bird-accessories",
      "subcategory": "Breeding Boxes",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797200953/breeding_box_6x8x8_rectangular.webp",
      "desc": "Wooden bird breeding box (6x8x8 inches) offering safe dark nesting space and recessed bottom for Lovebirds.",
      "dimensions": "6x8x8 inches",
      "features": [
        "Dimensions: 6x8x8 inches wooden nesting chamber",
        "Recessed egg-holding bottom prevents rolling",
        "Actual store price: ₹350",
        "Perfect for Lovebirds and African Lovebirds"
      ],
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797200953/breeding_box_6x8x8_rectangular.webp"
      ],
      "variants": [
        {
          "id": "standard",
          "name": "6x8x8 inches",
          "price": 350,
          "isEnquiry": false,
          "default": true
        }
      ],
      "variant": "6x8x8 inches"
    },
    "breeding_box_10x12x8": {
      "id": "breeding_box_10x12x8",
      "name": "Breeding Box 10x12x8",
      "price": 600,
      "category": "birds",
      "categoryName": "Bird Accessories",
      "filterCategory": "bird-accessories",
      "subcategory": "Breeding Boxes",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797200979/breeding_box_10x12x8_product_display.webp",
      "desc": "Roomy timber breeding box (10x12x8 inches) specifically designed for Cockatiels and larger parakeets.",
      "dimensions": "10x12x8 inches",
      "features": [
        "Dimensions: 10x12x8 inches large wooden breeding box",
        "Safe interior wooden ladder for chicks and parents",
        "Actual store price: ₹600",
        "Suited for Cockatiels and Conures"
      ],
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797200979/breeding_box_10x12x8_product_display.webp"
      ],
      "variants": [
        {
          "id": "standard",
          "name": "10x12x8 inches",
          "price": 600,
          "isEnquiry": false,
          "default": true
        }
      ],
      "variant": "10x12x8 inches"
    },
    "breeding_box_12x8x8": {
      "id": "breeding_box_12x8x8",
      "name": "Breeding Box 12x8x8",
      "price": 650,
      "category": "birds",
      "categoryName": "Bird Accessories",
      "filterCategory": "bird-accessories",
      "subcategory": "Breeding Boxes",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797201101/breeding_box_12x8x8_product_display.webp",
      "desc": "Horizontal wooden breeding nesting box (12x8x8 inches) with top inspection flap for Conures and Cockatiels.",
      "dimensions": "12x8x8 inches",
      "features": [
        "Dimensions: 12x8x8 inches horizontal breeding box",
        "Deep dark nesting cavity provides security for brooding pairs",
        "Actual store price: ₹650",
        "UR WORLD AQUARIUM & PET SHOP certified"
      ],
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797201101/breeding_box_12x8x8_product_display.webp"
      ],
      "variants": [
        {
          "id": "standard",
          "name": "12x8x8 inches",
          "price": 650,
          "isEnquiry": false,
          "default": true
        }
      ],
      "variant": "12x8x8 inches"
    },

    // --- Lovebird Breeding Pots ---
    "lovebird_breeding_pot_6_inch": {
      "id": "lovebird_breeding_pot_6_inch",
      "name": "Lovebird Breeding Pot with Cap (6 Inch)",
      "price": 150,
      "category": "birds",
      "categoryName": "Bird Accessories",
      "filterCategory": "bird-accessories",
      "subcategory": "Lovebird Breeding Pots",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797201075/lovebird_breeding_pot_with_cap_6inch.webp",
      "desc": "Traditional earthenware terracotta breeding pot (6 inch) with matching protective cap for Lovebirds and small birds.",
      "dimensions": "6 Inch",
      "features": [
        "Size: 6 Inch porous terracotta clay breeding pot",
        "Includes fitted removable earthen cap for easy nest checks",
        "Actual store price: ₹150",
        "Natural clay maintains optimal humidity and nest temperature"
      ],
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797201075/lovebird_breeding_pot_with_cap_6inch.webp"
      ],
      "variants": [
        {
          "id": "standard",
          "name": "6 Inch",
          "price": 150,
          "isEnquiry": false,
          "default": true
        }
      ],
      "variant": "6 Inch"
    },

    // ==========================================
    // BIRD FOOD
    // ==========================================
    // --- Hand Feeding Formula (Petslife) ---
    "petslife_hand_feeding_formula_regular": {
      "id": "petslife_hand_feeding_formula_regular",
      "name": "Petslife Hand Feeding Formula (Regular)",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "birds",
      "categoryName": "Bird Food",
      "filterCategory": "bird-food",
      "subcategory": "Hand Feeding Formula",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797363478/petslife_hand_feeding_formula_product_display.webp",
      "gallery": [],
      "desc": "Buyer Segment: General baby birds, medium/large parrots, & breeders.",
      "variants": [
        { "id": "50-g", "name": "50 g", "price": 0, "isEnquiry": true },
        { "id": "250-g", "name": "250 g", "price": 0, "isEnquiry": true },
        { "id": "500-g", "name": "500 g", "price": 0, "isEnquiry": true }
      ]
    },
    "petslife_mini_hand_feeding_formula": {
      "id": "petslife_mini_hand_feeding_formula",
      "name": "Petslife Mini Hand Feeding Formula",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "birds",
      "categoryName": "Bird Food",
      "filterCategory": "bird-food",
      "subcategory": "Hand Feeding Formula",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797363373/petslife_mini_hand_feeding_formula_50g.webp",
      "gallery": [],
      "desc": "Buyer Segment: Small baby birds (budgies, finches, cockatiels, conures).",
      "variants": [
        { "id": "50-g", "name": "50 g", "price": 0, "isEnquiry": true },
        { "id": "180-g", "name": "180 g", "price": 0, "isEnquiry": true }
      ]
    },


    // --- Bird Seeds (Seeds, Sunflower, Foxtail & Mixed Seeds) ---
    "bird_food_seeds": {
      "id": "bird_food_seeds",
      "name": "Bird Food – Seeds",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "birds",
      "categoryName": "Bird Food",
      "filterCategory": "bird-food",
      "subcategory": "Seeds",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797363147/bird_food_seeds_product_display.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797363478/petslife_hand_feeding_formula_product_display.webp"
      ],
      "desc": "Natural clean bird seed grains providing wholesome daily energy, carbohydrates, and essential minerals for pet and aviary birds.",
      "variant": "Standard Pack",
      "variants": [
        {
          "id": "standard",
          "name": "Standard Pack",
          "price": 0,
          "isEnquiry": true,
          "default": true
        }
      ],
      "features": [
        "Triple-cleaned natural seed grains for caged and aviary birds",
        "Staple nutritional base for finches, budgies, and parakeets",
        "Pricing: Enquire for Price • WhatsApp confirmation",
        "Fresh store supply with zero dust or additives"
      ]
    },
    "bird_food_sunflower_seeds": {
      "id": "bird_food_sunflower_seeds",
      "name": "Bird Food – Sunflower Seeds",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "birds",
      "categoryName": "Bird Food",
      "filterCategory": "bird-food",
      "subcategory": "Seeds",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797363127/bird_food_sunflower_seeds.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797363373/petslife_mini_hand_feeding_formula_50g.webp"
      ],
      "desc": "Selected plump striped sunflower seeds rich in healthy oils, protein, and dietary fats for medium to large parrots and conures.",
      "variant": "Standard Pack",
      "variants": [
        {
          "id": "standard",
          "name": "Standard Pack",
          "price": 0,
          "isEnquiry": true,
          "default": true
        }
      ],
      "features": [
        "High-energy striped sunflower seeds rich in beneficial lipids",
        "Ideal training treat and supplement for cockatiels, conures, and parrots",
        "Pricing: Enquire for Price • WhatsApp confirmation",
        "Selected large kernels with thin shells for easy cracking"
      ]
    },
    "bird_food_foxtail_seeds": {
      "id": "bird_food_foxtail_seeds",
      "name": "Bird Food – Foxtail Seeds (Kangni / Millets)",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "birds",
      "categoryName": "Bird Food",
      "filterCategory": "bird-food",
      "subcategory": "Seeds",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797363561/bird_food_foxtail_seeds_product_display.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797363147/bird_food_seeds_product_display.webp"
      ],
      "desc": "Clean golden foxtail millet seeds (Kangni) — the undisputed staple daily diet for budgerigars, finches, lovebirds, and cockatiels.",
      "variant": "Standard Pack",
      "variants": [
        {
          "id": "standard",
          "name": "Standard Pack",
          "price": 0,
          "isEnquiry": true,
          "default": true
        }
      ],
      "features": [
        "Golden foxtail millet (Kangni) grain for small and song birds",
        "Easily digestible carbohydrates for active daily foraging",
        "Pricing: Enquire for Price • WhatsApp confirmation",
        "Promotes healthy feather condition and joyful singing"
      ]
    },
    "bird_food_mixed_seeds": {
      "id": "bird_food_mixed_seeds",
      "name": "Bird Food – Mixed Seeds",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "birds",
      "categoryName": "Bird Food",
      "filterCategory": "bird-food",
      "subcategory": "Seeds",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797363510/bird_food_mixed_seeds.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797363127/bird_food_sunflower_seeds.webp"
      ],
      "desc": "Multi-grain fortified bird seed blend combining yellow millets, red millets, canary seeds, and safflower for comprehensive avian nutrition.",
      "variant": "Standard Pack",
      "variants": [
        {
          "id": "standard",
          "name": "Standard Pack",
          "price": 0,
          "isEnquiry": true,
          "default": true
        }
      ],
      "features": [
        "Balanced blend of millets, canary grass seeds, and specialty grains",
        "Nutritionally diversified for pet birds of all breeds",
        "Pricing: Enquire for Price • WhatsApp confirmation",
        "Promotes peak physical health, plumage vibrancy, and immunity"
      ]
    },

    // ==========================================
    // DOG FOOD
    // ==========================================
    // --- Dry Dog Food Brands (Drools, Purepet, Pedigree) ---
    "drools_chicken_egg_adult_dog_dry_food": {
      "id": "drools_chicken_egg_adult_dog_dry_food",
      "name": "Drools Chicken and Egg Adult Dog Dry Food",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "dogs",
      "categoryName": "Dog Food",
      "filterCategory": "dog-food",
      "subcategory": "Drools",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797343877/drools_chicken_egg_adult_dog_food_pack_sizes_product_display.webp",
      "gallery": [],
      "desc": "Buyer Segment: Everyday all-breed adult staple.",
      "variants": [
        { "id": "1.2-kg", "name": "1.2 kg", "price": 0, "isEnquiry": true },
        { "id": "3-kg", "name": "3 kg", "price": 0, "isEnquiry": true },
        { "id": "5-kg", "name": "5 kg", "price": 0, "isEnquiry": true },
        { "id": "10-kg", "name": "10 kg", "price": 0, "isEnquiry": true },
        { "id": "12-kg", "name": "12 kg", "price": 0, "isEnquiry": true },
        { "id": "15-kg", "name": "15 kg", "price": 0, "isEnquiry": true },
        { "id": "20-kg", "name": "20 kg", "price": 0, "isEnquiry": true }
      ]
    },
    "drools_chicken_egg_puppy_dog_dry_food": {
      "id": "drools_chicken_egg_puppy_dog_dry_food",
      "name": "Drools Chicken and Egg Puppy Dog Dry Food",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "dogs",
      "categoryName": "Dog Food",
      "filterCategory": "dog-food",
      "subcategory": "Drools",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797343924/drools_chicken_egg_puppy_dry_food.webp",
      "gallery": [],
      "desc": "Buyer Segment: Everyday all-breed puppy growth.",
      "variants": [
        { "id": "1.2-kg", "name": "1.2 kg", "price": 0, "isEnquiry": true },
        { "id": "3-kg", "name": "3 kg", "price": 0, "isEnquiry": true },
        { "id": "5-kg", "name": "5 kg", "price": 0, "isEnquiry": true },
        { "id": "10-kg", "name": "10 kg", "price": 0, "isEnquiry": true },
        { "id": "20-kg", "name": "20 kg", "price": 0, "isEnquiry": true }
      ]
    },
    "drools_puppy_starter_dry_dog_food": {
      "id": "drools_puppy_starter_dry_dog_food",
      "name": "Drools Puppy Starter Dry Dog Food",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "dogs",
      "categoryName": "Dog Food",
      "filterCategory": "dog-food",
      "subcategory": "Drools",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797344728/drools_puppy_starter_dry_dog_food_product_display.webp",
      "gallery": [],
      "desc": "Buyer Segment: Weaning pups (3 weeks–3 months) and nursing mothers.",
      "variants": [
        { "id": "1-kg", "name": "1 kg", "price": 0, "isEnquiry": true },
        { "id": "1.2-kg", "name": "1.2 kg", "price": 0, "isEnquiry": true },
        { "id": "3-kg", "name": "3 kg", "price": 0, "isEnquiry": true }
      ]
    },
    "drools_100_vegetarian_all_life_stages_dog_dry_food": {
      "id": "drools_100_vegetarian_all_life_stages_dog_dry_food",
      "name": "Drools 100% Vegetarian All Life Stages Dog Dry Food",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "dogs",
      "categoryName": "Dog Food",
      "filterCategory": "dog-food",
      "subcategory": "Drools",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797344731/drools_100_vegetarian_all_life_stages.webp",
      "gallery": [],
      "desc": "Buyer Segment: Vegetarian households (puppies & adults).",
      "variants": [
        { "id": "1.2-kg", "name": "1.2 kg", "price": 0, "isEnquiry": true },
        { "id": "3-kg", "name": "3 kg", "price": 0, "isEnquiry": true },
        { "id": "5-kg", "name": "5 kg", "price": 0, "isEnquiry": true },
        { "id": "6-kg", "name": "6 kg (2 × 3 kg)", "price": 0, "isEnquiry": true },
        { "id": "20-kg", "name": "20 kg", "price": 0, "isEnquiry": true }
      ]
    },
    "drools_optimum_performance_adult_dog_dry_food": {
      "id": "drools_optimum_performance_adult_dog_dry_food",
      "name": "Drools Optimum Performance Adult Dog Dry Food",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "dogs",
      "categoryName": "Dog Food",
      "filterCategory": "dog-food",
      "subcategory": "Drools",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797352454/drools_optimum_performance_adult_dog_food_product_display.webp",
      "gallery": [],
      "desc": "Buyer Segment: Budget bulk buyers, shelters, and multi-dog homes.",
      "variants": [
        { "id": "10-kg", "name": "10 kg", "price": 0, "isEnquiry": true },
        { "id": "20-kg", "name": "20 kg", "price": 0, "isEnquiry": true }
      ]
    },
    "drools_fish_rice_adult_dog_dry_food": {
      "id": "drools_fish_rice_adult_dog_dry_food",
      "name": "Drools Fish and Rice Adult Dog Dry Food",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "dogs",
      "categoryName": "Dog Food",
      "filterCategory": "dog-food",
      "subcategory": "Drools",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797352467/drools_fish_rice_adult_dog_dry_food.webp",
      "gallery": [],
      "desc": "Buyer Segment: Fish-preferring and sensitive-stomach adult dogs.",
      "variants": [
        { "id": "1-kg", "name": "1 kg", "price": 0, "isEnquiry": true },
        { "id": "2.8-kg", "name": "2.8 kg", "price": 0, "isEnquiry": true }
      ]
    },
    "purepet_chicken_vegetable_adult_dry_food": {
      "id": "purepet_chicken_vegetable_adult_dry_food",
      "name": "Purepet Chicken and Vegetable Adult Dry Food",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "dogs",
      "categoryName": "Dog Food",
      "filterCategory": "dog-food",
      "subcategory": "Purepet",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797352966/purepet_chicken_vegetable_adult_dry_food_product_display.webp",
      "gallery": [],
      "desc": "Buyer Segment: High-volume everyday adult staple.",
      "variants": [
        { "id": "1-kg", "name": "1 kg", "price": 0, "isEnquiry": true },
        { "id": "2.8-kg", "name": "2.8 kg", "price": 0, "isEnquiry": true },
        { "id": "7-kg", "name": "7 kg", "price": 0, "isEnquiry": true },
        { "id": "7.5-kg", "name": "7.5 kg", "price": 0, "isEnquiry": true },
        { "id": "9-kg", "name": "9 kg", "price": 0, "isEnquiry": true },
        { "id": "15-kg", "name": "15 kg", "price": 0, "isEnquiry": true },
        { "id": "20-kg", "name": "20 kg", "price": 0, "isEnquiry": true }
      ]
    },
    "purepet_chicken_vegetable_puppy_dry_food": {
      "id": "purepet_chicken_vegetable_puppy_dry_food",
      "name": "Purepet Chicken and Vegetable Puppy Dry Food",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "dogs",
      "categoryName": "Dog Food",
      "filterCategory": "dog-food",
      "subcategory": "Purepet",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797353590/purepet_chicken_vegetable_puppy_dry_food.webp",
      "gallery": [],
      "desc": "Buyer Segment: Everyday all-breed puppy growth.",
      "variants": [
        { "id": "1-kg", "name": "1 kg", "price": 0, "isEnquiry": true },
        { "id": "2.8-kg", "name": "2.8 kg", "price": 0, "isEnquiry": true },
        { "id": "3-kg", "name": "3 kg", "price": 0, "isEnquiry": true },
        { "id": "10-kg", "name": "10 kg", "price": 0, "isEnquiry": true },
        { "id": "20-kg", "name": "20 kg", "price": 0, "isEnquiry": true }
      ]
    },
    "purepet_smoked_chicken_adult_dry_dog_food": {
      "id": "purepet_smoked_chicken_adult_dry_dog_food",
      "name": "Purepet Smoked Chicken Adult Dry Dog Food",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "dogs",
      "categoryName": "Dog Food",
      "filterCategory": "dog-food",
      "subcategory": "Purepet",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797353461/purepet_smoked_chicken_adult_dry_food_product_display.webp",
      "gallery": [],
      "desc": "Buyer Segment: Adult dogs preferring smoked flavour.",
      "variants": [
        { "id": "1.1-kg", "name": "1.1 kg", "price": 0, "isEnquiry": true },
        { "id": "3-kg", "name": "3 kg", "price": 0, "isEnquiry": true },
        { "id": "17.25-kg", "name": "17.25 kg", "price": 0, "isEnquiry": true }
      ]
    },
    "purepet_meat_rice_adult_dry_dog_food": {
      "id": "purepet_meat_rice_adult_dry_dog_food",
      "name": "Purepet Meat and Rice Adult Dry Dog Food",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "dogs",
      "categoryName": "Dog Food",
      "filterCategory": "dog-food",
      "subcategory": "Purepet",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797353458/purepet_meat_rice_adult_dog_dry_food.webp",
      "gallery": [],
      "desc": "Buyer Segment: Adult dogs preferring meat-and-grain blends.",
      "variants": [
        { "id": "2.8-kg", "name": "2.8 kg", "price": 0, "isEnquiry": true },
        { "id": "10-kg", "name": "10 kg", "price": 0, "isEnquiry": true },
        { "id": "20-kg", "name": "20 kg", "price": 0, "isEnquiry": true }
      ]
    },
    "pedigree_chicken_vegetables_adult_dry_food": {
      "id": "pedigree_chicken_vegetables_adult_dry_food",
      "name": "Pedigree Chicken and Vegetables Adult Dry Food",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "dogs",
      "categoryName": "Dog Food",
      "filterCategory": "dog-food",
      "subcategory": "Pedigree",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797353902/pedigree_chicken_vegetables_adult_dry_food_product_display.webp",
      "gallery": [],
      "desc": "Buyer Segment: High-volume everyday all-breed adult staple.",
      "variants": [
        { "id": "1-kg", "name": "1 kg", "price": 0, "isEnquiry": true },
        { "id": "2.8-kg", "name": "2.8 kg", "price": 0, "isEnquiry": true },
        { "id": "3-kg", "name": "3 kg", "price": 0, "isEnquiry": true },
        { "id": "5.5-kg", "name": "5.5 kg", "price": 0, "isEnquiry": true },
        { "id": "10-kg", "name": "10 kg", "price": 0, "isEnquiry": true },
        { "id": "15-kg", "name": "15 kg", "price": 0, "isEnquiry": true },
        { "id": "20-kg", "name": "20 kg", "price": 0, "isEnquiry": true }
      ]
    },
    "pedigree_chicken_milk_puppy_dry_food": {
      "id": "pedigree_chicken_milk_puppy_dry_food",
      "name": "Pedigree Chicken and Milk Puppy Dry Food",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "dogs",
      "categoryName": "Dog Food",
      "filterCategory": "dog-food",
      "subcategory": "Pedigree",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797353916/pedigree_chicken_milk_puppy_dry_food.webp",
      "gallery": [],
      "desc": "Buyer Segment: Everyday all-breed puppy growth.",
      "variants": [
        { "id": "1-kg", "name": "1 kg", "price": 0, "isEnquiry": true },
        { "id": "1.2-kg", "name": "1.2 kg", "price": 0, "isEnquiry": true },
        { "id": "2.8-kg", "name": "2.8 kg", "price": 0, "isEnquiry": true },
        { "id": "3-kg", "name": "3 kg", "price": 0, "isEnquiry": true },
        { "id": "5.5-kg", "name": "5.5 kg", "price": 0, "isEnquiry": true },
        { "id": "10-kg", "name": "10 kg", "price": 0, "isEnquiry": true },
        { "id": "15-kg", "name": "15 kg", "price": 0, "isEnquiry": true },
        { "id": "20-kg", "name": "20 kg", "price": 0, "isEnquiry": true }
      ]
    },
    "pedigree_meat_rice_adult_dry_food": {
      "id": "pedigree_meat_rice_adult_dry_food",
      "name": "Pedigree Meat and Rice Adult Dry Food",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "dogs",
      "categoryName": "Dog Food",
      "filterCategory": "dog-food",
      "subcategory": "Pedigree",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797354069/pedigree_meat_rice_adult_dry_food_product_display.webp",
      "gallery": [],
      "desc": "Buyer Segment: Adult dogs preferring meat-and-rice blends.",
      "variants": [
        { "id": "1-kg", "name": "1 kg", "price": 0, "isEnquiry": true },
        { "id": "2.8-kg", "name": "2.8 kg", "price": 0, "isEnquiry": true },
        { "id": "3-kg", "name": "3 kg", "price": 0, "isEnquiry": true },
        { "id": "10-kg", "name": "10 kg", "price": 0, "isEnquiry": true },
        { "id": "20-kg", "name": "20 kg", "price": 0, "isEnquiry": true }
      ]
    },
    "pedigree_100_vegetarian_adult_puppy_dry_food": {
      "id": "pedigree_100_vegetarian_adult_puppy_dry_food",
      "name": "Pedigree 100% Vegetarian Adult & Puppy Dry Food",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "dogs",
      "categoryName": "Dog Food",
      "filterCategory": "dog-food",
      "subcategory": "Pedigree",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797354034/pedigree_100_vegetarian_adult_puppy_dry_food.webp",
      "gallery": [],
      "desc": "Buyer Segment: Vegetarian households (puppies & adults).",
      "variants": [
        { "id": "1-kg", "name": "1 kg", "price": 0, "isEnquiry": true },
        { "id": "2.8-kg", "name": "2.8 kg", "price": 0, "isEnquiry": true },
        { "id": "3-kg", "name": "3 kg", "price": 0, "isEnquiry": true },
        { "id": "10-kg", "name": "10 kg", "price": 0, "isEnquiry": true }
      ]
    },
    "pedigree_pro_adult_small_breed_dry_food": {
      "id": "pedigree_pro_adult_small_breed_dry_food",
      "name": "Pedigree PRO Adult Small Breed Dry Food",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "dogs",
      "categoryName": "Dog Food",
      "filterCategory": "dog-food",
      "subcategory": "Pedigree",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797354208/pedigree_pro_adult_small_breed_dry_food_product_display.webp",
      "gallery": [],
      "desc": "Buyer Segment: Small-breed adult dogs (9 months onwards).",
      "variants": [
        { "id": "1.2-kg", "name": "1.2 kg", "price": 0, "isEnquiry": true },
        { "id": "3-kg", "name": "3 kg", "price": 0, "isEnquiry": true },
        { "id": "10-kg", "name": "10 kg", "price": 0, "isEnquiry": true }
      ]
    },
    "pedigree_pro_active_adult_large_breed_dry_food": {
      "id": "pedigree_pro_active_adult_large_breed_dry_food",
      "name": "Pedigree PRO Active Adult Large Breed Dry Food",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "dogs",
      "categoryName": "Dog Food",
      "filterCategory": "dog-food",
      "subcategory": "Pedigree",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797354184/pedigree_pro_active_adult_large_breed.webp",
      "gallery": [],
      "desc": "Buyer Segment: Large-breed adult dogs (18 months onwards).",
      "variants": [
        { "id": "3-kg", "name": "3 kg", "price": 0, "isEnquiry": true },
        { "id": "10-kg", "name": "10 kg", "price": 0, "isEnquiry": true },
        { "id": "15-kg", "name": "15 kg", "price": 0, "isEnquiry": true },
        { "id": "20-kg", "name": "20 kg", "price": 0, "isEnquiry": true }
      ]
    },
    "pedigree_pro_large_breed_puppy_dry_food": {
      "id": "pedigree_pro_large_breed_puppy_dry_food",
      "name": "Pedigree PRO Large Breed Puppy Dry Food",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "dogs",
      "categoryName": "Dog Food",
      "filterCategory": "dog-food",
      "subcategory": "Pedigree",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797354381/pedigree_pro_large_breed_puppy_dry_food_product_display.webp",
      "gallery": [],
      "desc": "Buyer Segment: Large-breed puppies (3–18 months).",
      "variants": [
        { "id": "3-kg", "name": "3 kg", "price": 0, "isEnquiry": true },
        { "id": "10-kg", "name": "10 kg", "price": 0, "isEnquiry": true },
        { "id": "20-kg", "name": "20 kg", "price": 0, "isEnquiry": true }
      ]
    },


    // ==========================================
    // CAT FOOD
    // ==========================================
    // --- Cat Food Brands (Drools, Whiskas, Me-O) ---
    "drools_ocean_fish_adult_cat_dry_food": {
      "id": "drools_ocean_fish_adult_cat_dry_food",
      "name": "Drools Ocean Fish Adult Cat Dry Food",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "cats",
      "categoryName": "Cat Food",
      "filterCategory": "cat-food",
      "subcategory": "Drools",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797358250/drools_ocean_fish_adult_cat_dry_food_product_display.webp",
      "gallery": [],
      "desc": "Buyer Segment: High-volume everyday adult cat staple.",
      "variants": [
        { "id": "1.2-kg", "name": "1.2 kg", "price": 0, "isEnquiry": true },
        { "id": "3-kg", "name": "3 kg", "price": 0, "isEnquiry": true },
        { "id": "5-kg", "name": "5 kg", "price": 0, "isEnquiry": true },
        { "id": "7-kg", "name": "7 kg", "price": 0, "isEnquiry": true },
        { "id": "14-kg", "name": "14 kg (2 × 7 kg)", "price": 0, "isEnquiry": true },
        { "id": "20-kg", "name": "20 kg", "price": 0, "isEnquiry": true }
      ]
    },
    "drools_tuna_salmon_adult_cat_dry_food": {
      "id": "drools_tuna_salmon_adult_cat_dry_food",
      "name": "Drools Tuna & Salmon Adult Cat Dry Food",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "cats",
      "categoryName": "Cat Food",
      "filterCategory": "cat-food",
      "subcategory": "Drools",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797358266/drools_tuna_salmon_adult_cat_dry_food.webp",
      "gallery": [],
      "desc": "Buyer Segment: Adult cats preferring tuna and salmon.",
      "variants": [
        { "id": "1.2-kg", "name": "1.2 kg", "price": 0, "isEnquiry": true },
        { "id": "3-kg", "name": "3 kg", "price": 0, "isEnquiry": true },
        { "id": "7-kg", "name": "7 kg", "price": 0, "isEnquiry": true }
      ]
    },
    "drools_real_chicken_mackerel_adult_cat_dry_food": {
      "id": "drools_real_chicken_mackerel_adult_cat_dry_food",
      "name": "Drools Real Chicken / Mackerel Adult Cat Dry Food",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "cats",
      "categoryName": "Cat Food",
      "filterCategory": "cat-food",
      "subcategory": "Drools",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797358445/drools_real_chicken_mackerel_adult_cat_dry_food_product_display.webp",
      "gallery": [],
      "desc": "Buyer Segment: Adult cats preferring poultry or mackerel.",
      "variants": [
        { "id": "1.2-kg", "name": "1.2 kg", "price": 0, "isEnquiry": true },
        { "id": "3-kg", "name": "3 kg", "price": 0, "isEnquiry": true }
      ]
    },
    "drools_ocean_fish_kitten_dry_cat_food": {
      "id": "drools_ocean_fish_kitten_dry_cat_food",
      "name": "Drools Ocean Fish Kitten Dry Cat Food",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "cats",
      "categoryName": "Cat Food",
      "filterCategory": "cat-food",
      "subcategory": "Drools",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797358396/drools_ocean_fish_kitten_dry_cat_food.webp",
      "gallery": [],
      "desc": "Buyer Segment: Everyday kitten growth (1–12 months).",
      "variants": [
        { "id": "1.2-kg", "name": "1.2 kg", "price": 0, "isEnquiry": true },
        { "id": "3-kg", "name": "3 kg", "price": 0, "isEnquiry": true },
        { "id": "7-kg", "name": "7 kg", "price": 0, "isEnquiry": true }
      ]
    },
    "drools_mackerel_real_chicken_kitten_dry_cat_food": {
      "id": "drools_mackerel_real_chicken_kitten_dry_cat_food",
      "name": "Drools Mackerel / Real Chicken Kitten Dry Cat Food",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "cats",
      "categoryName": "Cat Food",
      "filterCategory": "cat-food",
      "subcategory": "Drools",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797358492/drools_mackerel_real_chicken_kitten_dry_cat_food.webp",
      "gallery": [],
      "desc": "Buyer Segment: Kittens preferring mackerel or chicken.",
      "variants": [
        { "id": "1-kg", "name": "1 kg", "price": 0, "isEnquiry": true },
        { "id": "1.2-kg", "name": "1.2 kg", "price": 0, "isEnquiry": true },
        { "id": "3-kg", "name": "3 kg", "price": 0, "isEnquiry": true }
      ]
    },
    "whiskas_adult_gravy_jelly_1_plus": {
      "id": "whiskas_adult_gravy_jelly_1_plus",
      "name": "Whiskas Adult Gravy & Jelly (1+ Years)",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "cats",
      "categoryName": "Cat Food",
      "filterCategory": "cat-food",
      "subcategory": "Whiskas Wet Food",
      "requiresFlavourSelection": true,
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797360270/whiskas_kitten_gravy_jelly.webp",
      "gallery": [],
      "desc": "Whiskas Adult Gravy & Jelly (1+ Years) wet cat food.",
      "flavours": [
        "Chicken in Gravy",
        "Tuna in Jelly",
        "Salmon in Gravy",
        "Mackerel"
      ],
      "variants": [
        { "id": "80-g", "name": "80 g (Single Pouch)", "price": 0, "isEnquiry": true },
        { "id": "85-g", "name": "85 g (Single Pouch)", "price": 0, "isEnquiry": true },
        { "id": "12-pack", "name": "12-pack (960 g–1.02 kg)", "price": 0, "isEnquiry": true },
        { "id": "24-pack", "name": "24-pack", "price": 0, "isEnquiry": true },
        { "id": "48-pack", "name": "48-pack", "price": 0, "isEnquiry": true }
      ]
    },
    "whiskas_kitten_gravy_jelly_2_12_months": {
      "id": "whiskas_kitten_gravy_jelly_2_12_months",
      "name": "Whiskas Kitten Gravy & Jelly (2–12 Months)",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "cats",
      "categoryName": "Cat Food",
      "filterCategory": "cat-food",
      "subcategory": "Whiskas Wet Food",
      "requiresFlavourSelection": true,
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797360417/whiskas_adult_gravy_jelly_product_display.webp",
      "gallery": [],
      "desc": "Whiskas Kitten Gravy & Jelly (2–12 Months) wet cat food.",
      "flavours": [
        "Chicken in Gravy",
        "Tuna in Jelly",
        "Mackerel in Jelly"
      ],
      "variants": [
        { "id": "80-g", "name": "80 g (Single Pouch)", "price": 0, "isEnquiry": true },
        { "id": "85-g", "name": "85 g (Single Pouch)", "price": 0, "isEnquiry": true },
        { "id": "12-pack", "name": "12-pack", "price": 0, "isEnquiry": true },
        { "id": "14-pack", "name": "14-pack (1.12 kg)", "price": 0, "isEnquiry": true },
        { "id": "28-pack", "name": "28-pack (2.24 kg)", "price": 0, "isEnquiry": true },
        { "id": "48-pack", "name": "48-pack", "price": 0, "isEnquiry": true }
      ]
    },
    "whiskas_tasty_mix_adult_kitten": {
      "id": "whiskas_tasty_mix_adult_kitten",
      "name": "Whiskas Tasty Mix (Adult & Kitten)",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "cats",
      "categoryName": "Cat Food",
      "filterCategory": "cat-food",
      "subcategory": "Whiskas Wet Food",
      "requiresFlavourSelection": true,
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797360437/whiskas_tasty_mix_adult_kitten_product_display.webp",
      "gallery": [],
      "desc": "Whiskas Tasty Mix (Adult & Kitten) wet cat food.",
      "flavours": [
        "Chicken Tuna Carrot",
        "Salmon Wakame Seaweed",
        "Seafood Cocktail",
        "Kitten Sweet Potato"
      ],
      "variants": [
        { "id": "70-g", "name": "70 g (Single Pouch)", "price": 0, "isEnquiry": true },
        { "id": "12-pack", "name": "12-pack (840 g)", "price": 0, "isEnquiry": true },
        { "id": "14-pack", "name": "14-pack (980 g)", "price": 0, "isEnquiry": true },
        { "id": "24-pack", "name": "24-pack", "price": 0, "isEnquiry": true },
        { "id": "28-pack", "name": "28-pack", "price": 0, "isEnquiry": true }
      ]
    },
    "whiskas_ocean_fish_adult_cat_dry_food": {
      "id": "whiskas_ocean_fish_adult_cat_dry_food",
      "name": "Whiskas Ocean Fish Adult Cat Dry Food (1+ Years)",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "cats",
      "categoryName": "Cat Food",
      "filterCategory": "cat-food",
      "subcategory": "Whiskas Dry Food",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797359331/whiskas_ocean_fish_adult_cat_dry_food_product_display.webp",
      "gallery": [],
      "desc": "Buyer Segment: High-volume everyday adult cat staple.",
      "variants": [
        { "id": "1.2-kg", "name": "1.2 kg", "price": 0, "isEnquiry": true },
        { "id": "3-kg", "name": "3 kg", "price": 0, "isEnquiry": true },
        { "id": "7-kg", "name": "7 kg", "price": 0, "isEnquiry": true },
        { "id": "20-kg", "name": "20 kg", "price": 0, "isEnquiry": true }
      ]
    },
    "whiskas_tuna_adult_cat_dry_food": {
      "id": "whiskas_tuna_adult_cat_dry_food",
      "name": "Whiskas Tuna Adult Cat Dry Food (1+ Years)",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "cats",
      "categoryName": "Cat Food",
      "filterCategory": "cat-food",
      "subcategory": "Whiskas Dry Food",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797358654/whiskas_tuna_adult_cat_dry_food.webp",
      "gallery": [],
      "desc": "Buyer Segment: Adult cats preferring tuna flavour.",
      "variants": [
        { "id": "1.2-kg", "name": "1.2 kg", "price": 0, "isEnquiry": true },
        { "id": "3-kg", "name": "3 kg", "price": 0, "isEnquiry": true },
        { "id": "7-kg", "name": "7 kg", "price": 0, "isEnquiry": true },
        { "id": "20-kg", "name": "20 kg", "price": 0, "isEnquiry": true }
      ]
    },
    "whiskas_mackerel_adult_cat_dry_food": {
      "id": "whiskas_mackerel_adult_cat_dry_food",
      "name": "Whiskas Mackerel Adult Cat Dry Food (1+ Years)",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "cats",
      "categoryName": "Cat Food",
      "filterCategory": "cat-food",
      "subcategory": "Whiskas Dry Food",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797359502/whiskas_mackerel_adult_cat_dry_food_product_display.webp",
      "gallery": [],
      "desc": "Buyer Segment: Adult cats preferring mackerel flavour.",
      "variants": [
        { "id": "1.2-kg", "name": "1.2 kg", "price": 0, "isEnquiry": true },
        { "id": "3-kg", "name": "3 kg", "price": 0, "isEnquiry": true },
        { "id": "7-kg", "name": "7 kg", "price": 0, "isEnquiry": true }
      ]
    },
    "whiskas_chicken_adult_cat_dry_food": {
      "id": "whiskas_chicken_adult_cat_dry_food",
      "name": "Whiskas Chicken Adult Cat Dry Food (1+ Years)",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "cats",
      "categoryName": "Cat Food",
      "filterCategory": "cat-food",
      "subcategory": "Whiskas Dry Food",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797362412/whiskas_chicken_adult_cat_dry_food_product_display.webp",
      "gallery": [],
      "desc": "Buyer Segment: Adult cats preferring poultry flavour.",
      "variants": [
        { "id": "1.2-kg", "name": "1.2 kg", "price": 0, "isEnquiry": true },
        { "id": "3-kg", "name": "3 kg", "price": 0, "isEnquiry": true }
      ]
    },
    "whiskas_persian_adult_cat_dry_food": {
      "id": "whiskas_persian_adult_cat_dry_food",
      "name": "Whiskas Persian Adult Cat Dry Food (1+ Years)",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "cats",
      "categoryName": "Cat Food",
      "filterCategory": "cat-food",
      "subcategory": "Whiskas Dry Food",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797359732/whiskas_persian_adult_cat_dry_food_product_display.webp",
      "gallery": [],
      "desc": "Buyer Segment: Long-haired and Persian adult cats (hairball control).",
      "variants": [
        { "id": "1.1-kg", "name": "1.1 kg", "price": 0, "isEnquiry": true },
        { "id": "2.8-kg", "name": "2.8 kg", "price": 0, "isEnquiry": true }
      ]
    },
    "whiskas_ocean_fish_kitten_dry_cat_food": {
      "id": "whiskas_ocean_fish_kitten_dry_cat_food",
      "name": "Whiskas Ocean Fish Kitten Dry Cat Food (2–12 Months)",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "cats",
      "categoryName": "Cat Food",
      "filterCategory": "cat-food",
      "subcategory": "Whiskas Dry Food",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797359709/whiskas_ocean_fish_kitten_dry_cat_food.webp",
      "gallery": [],
      "desc": "Buyer Segment: Everyday kitten growth and nursing mother cats.",
      "variants": [
        { "id": "1.1-kg", "name": "1.1 kg", "price": 0, "isEnquiry": true },
        { "id": "3-kg", "name": "3 kg", "price": 0, "isEnquiry": true },
        { "id": "6.5-kg", "name": "6.5 kg", "price": 0, "isEnquiry": true }
      ]
    },
    "whiskas_mackerel_kitten_dry_cat_food": {
      "id": "whiskas_mackerel_kitten_dry_cat_food",
      "name": "Whiskas Mackerel Kitten Dry Cat Food (2–12 Months)",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "cats",
      "categoryName": "Cat Food",
      "filterCategory": "cat-food",
      "subcategory": "Whiskas Dry Food",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797359889/whiskas_mackerel_kitten_dry_cat_food.webp",
      "gallery": [],
      "desc": "Buyer Segment: Kittens preferring mackerel flavour.",
      "variants": [
        { "id": "1.1-kg", "name": "1.1 kg", "price": 0, "isEnquiry": true },
        { "id": "3-kg", "name": "3 kg", "price": 0, "isEnquiry": true }
      ]
    },
    "whiskas_persian_kitten_dry_cat_food": {
      "id": "whiskas_persian_kitten_dry_cat_food",
      "name": "Whiskas Persian Kitten Dry Cat Food (2–12 Months)",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "cats",
      "categoryName": "Cat Food",
      "filterCategory": "cat-food",
      "subcategory": "Whiskas Dry Food",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797359958/whiskas_persian_kitten_dry_cat_food_product_display.webp",
      "gallery": [],
      "desc": "Buyer Segment: Long-haired and Persian kittens (2–12 months).",
      "variants": [
        { "id": "1.1-kg", "name": "1.1 kg", "price": 0, "isEnquiry": true }
      ]
    },
    "me_o_tuna_adult_cat_dry_food": {
      "id": "me_o_tuna_adult_cat_dry_food",
      "name": "Me-O Tuna Adult Cat Dry Food",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "cats",
      "categoryName": "Cat Food",
      "filterCategory": "cat-food",
      "subcategory": "Me-O",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797360602/meo_tuna_adult_cat_dry_food_product_display.webp",
      "gallery": [],
      "desc": "Buyer Segment: High-volume everyday adult cat staple.",
      "variants": [
        { "id": "1.2-kg", "name": "1.2 kg", "price": 0, "isEnquiry": true },
        { "id": "3-kg", "name": "3 kg", "price": 0, "isEnquiry": true },
        { "id": "7-kg", "name": "7 kg", "price": 0, "isEnquiry": true },
        { "id": "20-kg", "name": "20 kg", "price": 0, "isEnquiry": true }
      ]
    },
    "me_o_seafood_adult_cat_dry_food": {
      "id": "me_o_seafood_adult_cat_dry_food",
      "name": "Me-O Seafood Adult Cat Dry Food",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "cats",
      "categoryName": "Cat Food",
      "filterCategory": "cat-food",
      "subcategory": "Me-O",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797360582/meo_seafood_adult_cat_dry_food.webp",
      "gallery": [],
      "desc": "Buyer Segment: Adult cats preferring mixed seafood.",
      "variants": [
        { "id": "1.2-kg", "name": "1.2 kg", "price": 0, "isEnquiry": true },
        { "id": "3-kg", "name": "3 kg", "price": 0, "isEnquiry": true },
        { "id": "7-kg", "name": "7 kg", "price": 0, "isEnquiry": true },
        { "id": "20-kg", "name": "20 kg", "price": 0, "isEnquiry": true }
      ]
    },
    "me_o_mackerel_salmon_gourmet_adult_dry_food": {
      "id": "me_o_mackerel_salmon_gourmet_adult_dry_food",
      "name": "Me-O Mackerel / Salmon / Gourmet Adult Dry Food",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "cats",
      "categoryName": "Cat Food",
      "filterCategory": "cat-food",
      "subcategory": "Me-O",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797360941/meo_mackerel_salmon_gourmet_adult_dry_food_product_display.webp",
      "gallery": [],
      "desc": "Buyer Segment: Adult cats preferring mackerel, salmon, or gourmet blends.",
      "variants": [
        { "id": "1.1-kg", "name": "1.1 kg", "price": 0, "isEnquiry": true },
        { "id": "1.2-kg", "name": "1.2 kg", "price": 0, "isEnquiry": true },
        { "id": "3-kg", "name": "3 kg", "price": 0, "isEnquiry": true },
        { "id": "7-kg", "name": "7 kg", "price": 0, "isEnquiry": true }
      ]
    },
    "me_o_persian_adult_hairball_control_dry_food": {
      "id": "me_o_persian_adult_hairball_control_dry_food",
      "name": "Me-O Persian Adult Hairball Control Dry Food",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "cats",
      "categoryName": "Cat Food",
      "filterCategory": "cat-food",
      "subcategory": "Me-O",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797360690/meo_persian_adult_hairball_control.webp",
      "gallery": [],
      "desc": "Buyer Segment: Long-haired and Persian adult cats.",
      "variants": [
        { "id": "1.1-kg", "name": "1.1 kg", "price": 0, "isEnquiry": true },
        { "id": "1.2-kg", "name": "1.2 kg", "price": 0, "isEnquiry": true },
        { "id": "2.8-kg", "name": "2.8 kg", "price": 0, "isEnquiry": true },
        { "id": "6.8-kg", "name": "6.8 kg", "price": 0, "isEnquiry": true }
      ]
    },
    "me_o_ocean_fish_kitten_dry_cat_food": {
      "id": "me_o_ocean_fish_kitten_dry_cat_food",
      "name": "Me-O Ocean Fish Kitten Dry Cat Food",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "cats",
      "categoryName": "Cat Food",
      "filterCategory": "cat-food",
      "subcategory": "Me-O",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797361062/meo_ocean_fish_kitten_dry_cat_food.webp",
      "gallery": [],
      "desc": "Buyer Segment: Everyday kitten growth (1–12 months).",
      "variants": [
        { "id": "1.1-kg", "name": "1.1 kg", "price": 0, "isEnquiry": true },
        { "id": "2.8-kg", "name": "2.8 kg", "price": 0, "isEnquiry": true },
        { "id": "6.8-kg", "name": "6.8 kg", "price": 0, "isEnquiry": true }
      ]
    },
    "me_o_persian_kitten_dry_cat_food": {
      "id": "me_o_persian_kitten_dry_cat_food",
      "name": "Me-O Persian Kitten Dry Cat Food",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "cats",
      "categoryName": "Cat Food",
      "filterCategory": "cat-food",
      "subcategory": "Me-O",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797361549/meo_persian_kitten_dry_cat_food_product_display.webp",
      "gallery": [],
      "desc": "Buyer Segment: Long-haired and Persian kittens (1–12 months).",
      "variants": [
        { "id": "1.1-kg", "name": "1.1 kg", "price": 0, "isEnquiry": true },
        { "id": "6.8-kg", "name": "6.8 kg", "price": 0, "isEnquiry": true }
      ]
    },
    "me_o_a_pro_iq_formula_adult_cat_dry_food": {
      "id": "me_o_a_pro_iq_formula_adult_cat_dry_food",
      "name": "Me-O A-Pro I.Q. Formula Adult Cat Dry Food",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "cats",
      "categoryName": "Cat Food",
      "filterCategory": "cat-food",
      "subcategory": "Me-O",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797362688/meo_a_pro_iq_formula_adult_cat_dry_food.webp",
      "gallery": [],
      "desc": "Buyer Segment: Budget bulk buyers, shelters, and multi-cat feeders.",
      "variants": [
        { "id": "20-kg", "name": "20 kg", "price": 0, "isEnquiry": true }
      ]
    },


    // ==========================================
    // DOG ACCESSORIES
    // ==========================================
    // --- Collars, Leashes, Harnesses & Chains ---
    "dog_collar_belt": {
      "id": "dog_collar_belt",
      "name": "Dog Collar Belt",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "dogs",
      "categoryName": "Dog Accessories",
      "filterCategory": "dog-accessories",
      "subcategory": "Collars & Leashes",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797341978/dog_collar_belt_product_display.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797341978/dog_collar_belt_product_display.webp"
      ],
      "desc": "Durable, adjustable nylon and padded leather dog collar belt with heavy-duty metal buckle and D-ring for safe walking and ID tag attachment.",
      "variant": "Standard",
      "variants": [
        {
          "id": "standard",
          "name": "Adjustable",
          "price": 0,
          "isEnquiry": true,
          "default": true
        }
      ],
      "features": [
        "Heavy-duty rust-resistant buckle and welded alloy D-ring",
        "Soft padded inner lining prevents neck friction and chafing",
        "Pricing: Enquire for Price • Available in small, medium, and large sizes",
        "Available in multiple vibrant colors and designs"
      ]
    },
    "dog_leash_belt": {
      "id": "dog_leash_belt",
      "name": "Dog Leash Belt",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "dogs",
      "categoryName": "Dog Accessories",
      "filterCategory": "dog-accessories",
      "subcategory": "Collars & Leashes",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797341909/dog_leash_belt_rectangular.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797341909/dog_leash_belt_rectangular.webp"
      ],
      "desc": "High-tensile dog walking leash belt equipped with a 360-degree swivel clip and comfortable foam-padded handle for secure daily walks.",
      "variant": "Standard",
      "variants": [
        {
          "id": "standard",
          "name": "Standard Length",
          "price": 0,
          "isEnquiry": true,
          "default": true
        }
      ],
      "features": [
        "Reinforced multi-ply braided nylon for strong pull resistance",
        "Anti-tangle 360-degree zinc alloy swivel hook",
        "Pricing: Enquire for Price • Available in standard & training lengths",
        "Ergonomic padded loop handle for wrist comfort"
      ]
    },
    "dog_body_belt_harness": {
      "id": "dog_body_belt_harness",
      "name": "Dog Body Belt / Harness",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "dogs",
      "categoryName": "Dog Accessories",
      "filterCategory": "dog-accessories",
      "subcategory": "Collars & Leashes",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797342019/dog_body_belt_harness_product_display.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797342019/dog_body_belt_harness_product_display.webp"
      ],
      "desc": "Ergonomic no-pull dog body belt harness engineered to distribute pulling pressure evenly across chest and shoulders, preventing tracheal strain.",
      "variant": "Standard",
      "variants": [
        {
          "id": "standard",
          "name": "Adjustable Harness",
          "price": 0,
          "isEnquiry": true,
          "default": true
        }
      ],
      "features": [
        "Breathable air-mesh padding keeps dogs cool during long walks",
        "Dual attachment points (front chest clip and back walking ring)",
        "Pricing: Enquire for Price • Sizes from Puppy to Large Guardian breeds",
        "Reflective safety stitching for night-time visibility"
      ]
    },
    "dog_chain_belt": {
      "id": "dog_chain_belt",
      "name": "Dog Chain Belt",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "dogs",
      "categoryName": "Dog Accessories",
      "filterCategory": "dog-accessories",
      "subcategory": "Collars & Leashes",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797341990/dog_chain_belt_rectangular.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797341990/dog_chain_belt_rectangular.webp"
      ],
      "desc": "Chrome-plated high-tensile steel dog chain belt and tie-out cable designed for outdoor tethering and robust control.",
      "variant": "Standard",
      "variants": [
        {
          "id": "standard",
          "name": "Standard Heavy Chain",
          "price": 0,
          "isEnquiry": true,
          "default": true
        }
      ],
      "features": [
        "Rust-resistant chrome electroplated steel links",
        "Chew-proof construction ideal for heavy-chewing dogs",
        "Pricing: Enquire for Price • Various chain link gauges available",
        "Fitted with smooth spring-loaded swivel trigger snap"
      ]
    },
    "dog_choke_chain": {
      "id": "dog_choke_chain",
      "name": "Dog Choke Chain",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "dogs",
      "categoryName": "Dog Accessories",
      "filterCategory": "dog-accessories",
      "subcategory": "Collars & Leashes",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797342140/dog_choke_chain_product_display.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797342140/dog_choke_chain_product_display.webp"
      ],
      "desc": "Professional training slip choke chain with polished rounded steel links that glide effortlessly for obedience training and behavioural correction.",
      "variant": "Standard",
      "variants": [
        {
          "id": "standard",
          "name": "Training Chain",
          "price": 0,
          "isEnquiry": true,
          "default": true
        }
      ],
      "features": [
        "Smooth rounded links prevent fur pinching and coat breakage",
        "Essential obedience training aid for leash manners",
        "Pricing: Enquire for Price • Multiple link lengths available",
        "High tensile strength chrome-plated alloy"
      ]
    },

    // --- Treats & Chews (Dog Biscuits & Chew Bones) ---
    "dog_biscuits": {
      "id": "dog_biscuits",
      "name": "Dog Biscuits",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "dogs",
      "categoryName": "Dog Accessories",
      "filterCategory": "dog-accessories",
      "subcategory": "Treats & Chews",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797342086/dog_biscuits_rectangular.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797342086/dog_biscuits_rectangular.webp"
      ],
      "desc": "Crunchy bone-shaped oven-baked dog biscuits packed with natural calcium, real poultry flavors, and dietary fiber for reward training and tartar control.",
      "variant": "Standard Pack",
      "variants": [
        {
          "id": "standard",
          "name": "Standard Pack",
          "price": 0,
          "isEnquiry": true,
          "default": true
        }
      ],
      "features": [
        "Oven-baked crunchy texture helps scrape away plaque and tartar",
        "Enriched with calcium and phosphorus for strong teeth and bones",
        "Pricing: Enquire for Price • Available in chicken, milk, and lamb flavours",
        "Perfect high-value reward for training commands"
      ]
    },
    "dog_bone": {
      "id": "dog_bone",
      "name": "Dog Bone (Chew Bone)",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "dogs",
      "categoryName": "Dog Accessories",
      "filterCategory": "dog-accessories",
      "subcategory": "Treats & Chews",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797342188/dog_bone_chew_bone_rectangular.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797342188/dog_bone_chew_bone_rectangular.webp"
      ],
      "desc": "Long-lasting natural pressed rawhide and calcium chew bone designed to satisfy your dog's instinctive chewing urges while promoting healthy gums.",
      "variant": "Standard",
      "variants": [
        {
          "id": "standard",
          "name": "Standard Size",
          "price": 0,
          "isEnquiry": true,
          "default": true
        }
      ],
      "features": [
        "Long-lasting chew treat keeps dogs occupied and mentally stimulated",
        "Cleans gums and exercises jaw muscles naturally",
        "Pricing: Enquire for Price • Sizes from 3-inch to 10-inch available",
        "Prevents destructive household chewing behaviour"
      ]
    },

    // --- Grooming & Hygiene (Shampoo, Comb, Soap) ---
    "dog_shampoo_himalaya_royal_king": {
      "id": "dog_shampoo_himalaya_royal_king",
      "name": "Dog Shampoo – Himalaya / Royal King",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "dogs",
      "categoryName": "Dog Accessories",
      "filterCategory": "dog-accessories",
      "subcategory": "Grooming & Hygiene",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797342238/dog_shampoo_himalaya_royal_king_product_display.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797342238/dog_shampoo_himalaya_royal_king_product_display.webp"
      ],
      "desc": "Veterinary herbal and conditioning dog shampoo featuring Himalaya Erina-EP / Royal King formulas for anti-tick, anti-flea, conditioning, and odor control.",
      "variant": "Standard Bottle",
      "variants": [
        {
          "id": "standard",
          "name": "Standard Bottle",
          "price": 0,
          "isEnquiry": true,
          "default": true
        }
      ],
      "features": [
        "Choice of authentic Himalaya herbal formula or Royal King conditioning coat wash",
        "Effective natural tick and flea repellent properties",
        "Pricing: Enquire for Price • Gentle pH-balanced canine formula",
        "Leaves coat glossy, deodorized, and soft to touch"
      ]
    },
    "dog_comb": {
      "id": "dog_comb",
      "name": "Dog Comb",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "dogs",
      "categoryName": "Dog Accessories",
      "filterCategory": "dog-accessories",
      "subcategory": "Grooming & Hygiene",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797342223/dog_comb_rectangular.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797342223/dog_comb_rectangular.webp"
      ],
      "desc": "Stainless steel dual-spaced dematting and flea dog comb with rounded smooth teeth to glide gently through undercoats without scratching sensitive skin.",
      "variant": "Standard",
      "variants": [
        {
          "id": "standard",
          "name": "Standard Steel Comb",
          "price": 0,
          "isEnquiry": true,
          "default": true
        }
      ],
      "features": [
        "Dual spacing (coarse and fine teeth) for comprehensive detangling",
        "Rounded pin ends prevent skin irritation and stimulate blood circulation",
        "Pricing: Enquire for Price • Ergonomic non-slip handle",
        "Essential tool for deshedding and removing loose dead fur"
      ]
    },
    "dog_soap": {
      "id": "dog_soap",
      "name": "Dog Soap",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "dogs",
      "categoryName": "Dog Accessories",
      "filterCategory": "dog-accessories",
      "subcategory": "Grooming & Hygiene",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797342416/dog_soap_product_display.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797342416/dog_soap_product_display.webp"
      ],
      "desc": "Medicated and herbal antibacterial dog bathing soap bar formulated with neem, aloe vera, and insect-repelling botanicals for complete coat hygiene.",
      "variant": "Standard Bar",
      "variants": [
        {
          "id": "standard",
          "name": "Standard Bar",
          "price": 0,
          "isEnquiry": true,
          "default": true
        }
      ],
      "features": [
        "Antibacterial and antifungal herbal formula enriched with neem and aloe",
        "Lathers richly to wash away dirt, ticks, and doggy odor",
        "Pricing: Enquire for Price • Safe for routine canine bathing",
        "Maintains natural skin moisture barrier"
      ]
    },

    // --- Dog Cages (1 ft to 6 ft) ---
    "dog_cages_1ft_to_6ft": {
      "id": "dog_cages_1ft_to_6ft",
      "name": "Dog Cage",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "dogs",
      "categoryName": "Dog Accessories",
      "filterCategory": "dog-accessories",
      "subcategory": "Habitats & Cages",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797342419/dog_cages_1ft_to_6ft_rectangular.webp",
      "gallery": [],
      "desc": "Heavy-duty powder-coated iron dog crates and kennel cages available in 6 sizes (1 ft to 6 ft) with removable leak-proof waste trays.",
      "dimensions": "1 ft to 6 ft",
      "variants": [
        {
          "id": "1-ft",
          "name": "1 ft",
          "price": 0,
          "isEnquiry": true
        },
        {
          "id": "2-ft",
          "name": "2 ft",
          "price": 0,
          "isEnquiry": true
        },
        {
          "id": "3-ft",
          "name": "3 ft",
          "price": 0,
          "isEnquiry": true
        },
        {
          "id": "4-ft",
          "name": "4 ft",
          "price": 0,
          "isEnquiry": true
        },
        {
          "id": "5-ft",
          "name": "5 ft",
          "price": 0,
          "isEnquiry": true
        },
        {
          "id": "6-ft",
          "name": "6 ft",
          "price": 0,
          "isEnquiry": true
        }
      ],
      "features": [
        "Complete size selection from 1 ft (small puppy) up to 6 ft (large guard dogs)",
        "Corrosion-resistant powder coated wrought iron with double safety latches",
        "Pricing: Enquire for Price (Size-specific pricing on request via WhatsApp)",
        "Includes removable slide-out plastic/metal cleaning floor tray"
      ]
    },

    // --- Dog Beds & Comfort ---
    "dog_bed": {
      "id": "dog_bed",
      "name": "Dog Bed",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "dogs",
      "categoryName": "Dog Accessories",
      "filterCategory": "dog-accessories",
      "subcategory": "Bedding & Comfort",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797342550/dog_bed_product_display.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797342419/dog_cages_1ft_to_6ft_rectangular.webp"
      ],
      "desc": "Ultra-soft orthopedic cushioned dog bed with raised bolster rim for neck support, anti-skid bottom, and washable fleece lining for cozy sleep.",
      "variant": "Standard",
      "variants": [
        {
          "id": "standard",
          "name": "Standard Bed",
          "price": 0,
          "isEnquiry": true,
          "default": true
        }
      ],
      "features": [
        "High-density soft poly-fill cushion relieves pressure on canine joints",
        "Raised bolster sides provide comfortable chin rest and security",
        "Pricing: Enquire for Price • Available in small, medium, and jumbo sizes",
        "Water-resistant anti-slip bottom fabric keeps bed securely in place"
      ]
    },

    // --- Dog Toys (Enquire for Price) ---
    "dog_toys": {
      "id": "dog_toys",
      "name": "Dog Toys",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "dogs",
      "categoryName": "Dog Accessories",
      "filterCategory": "dog-accessories",
      "subcategory": "Toys & Play",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797342502/dog_toys_rectangular.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797342550/dog_bed_product_display.webp"
      ],
      "desc": "Assorted interactive dog toys including heavy-duty braided rope tugs, durable squeaky rubber balls, and treat-dispensing chew puzzles.",
      "variant": "Standard",
      "variants": [
        {
          "id": "standard",
          "name": "Standard Toy",
          "price": 0,
          "isEnquiry": true,
          "default": true
        }
      ],
      "features": [
        "Non-toxic durable natural rubber and cotton rope materials",
        "Promotes mental stimulation and active interactive fetch play",
        "Pricing: Enquire for Price (Single & multipack options via WhatsApp)",
        "Helps redirect chewing instincts away from furniture"
      ]
    },

    // ==========================================
    // CAT ACCESSORIES
    // ==========================================
    // --- Cat Toys (Enquire for Price) ---
    "cat_toys": {
      "id": "cat_toys",
      "name": "Cat Toys",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "cats",
      "categoryName": "Cat Accessories",
      "filterCategory": "cat-accessories",
      "subcategory": "Toys & Play",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797342895/cat_toys_product_display.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797342895/cat_toys_product_display.webp"
      ],
      "desc": "Engaging interactive cat toys including catnip-filled plush mice, teaser feather wands, rattle jingle balls, and laser pointers for energetic indoor stalking.",
      "variant": "Standard",
      "variants": [
        {
          "id": "standard",
          "name": "Standard Toy",
          "price": 0,
          "isEnquiry": true,
          "default": true
        }
      ],
      "features": [
        "Awakens natural feline hunting instincts with feathers and catnip scent",
        "Keeps indoor cats agile, active, and mentally stimulated",
        "Pricing: Enquire for Price (Individual items & assortment packs via WhatsApp)",
        "Safe pet-grade materials with no sharp edges"
      ]
    },

    // --- Cat Cages (2 ft) ---
    "cat_cage_2ft": {
      "id": "cat_cage_2ft",
      "name": "Cat Cage – 2 ft",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "cats",
      "categoryName": "Cat Accessories",
      "filterCategory": "cat-accessories",
      "subcategory": "Habitats & Cages",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797342884/cat_cage_2ft_rectangular.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797342884/cat_cage_2ft_rectangular.webp"
      ],
      "desc": "Spacious 2 ft coated metal cat enclosure cage featuring secure latch door, interior rest shelf, and slide-out bottom tray for safe indoor resting and recovery.",
      "dimensions": "2 ft",
      "variant": "2 ft",
      "variants": [
        {
          "id": "2ft",
          "name": "2 ft",
          "price": 0,
          "isEnquiry": true,
          "default": true
        }
      ],
      "features": [
        "Size: 2 ft coated wire cage with excellent 360-degree ventilation",
        "Includes elevated lounging platform and easy-clean slide-out floor tray",
        "Pricing: Enquire for Price • Direct WhatsApp confirmation",
        "Ideal for kittens, recovery care, post-op rest, and transport safety"
      ]
    },

    // ==========================================
    // AQUARIUM ACCESSORIES (ORNAMENTS & TOYS)
    // ==========================================
    // --- Fish Toys & Aquarium Ornaments (Enquire for Price) ---
    "fish_toys": {
      "id": "fish_toys",
      "name": "Fish Toys (Aquarium Ornaments)",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "aquarium",
      "categoryName": "Aquarium Accessories",
      "filterCategory": "aquarium-accessories",
      "subcategory": "Ornaments & Decor",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797200068/fish_toys_aquarium_ornaments_rectangular.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797200068/fish_toys_aquarium_ornaments_rectangular.webp"
      ],
      "desc": "Fish-safe resin aquarium ornaments and floating play toys including diver figures, sunken shipwrecks, swim-through caves, and interactive mirrors for bettas.",
      "variant": "Standard",
      "variants": [
        {
          "id": "standard",
          "name": "Standard Ornament",
          "price": 0,
          "isEnquiry": true,
          "default": true
        }
      ],
      "features": [
        "100% non-toxic, aquatic-safe resin and silicone construction",
        "Smooth edges safe for delicate fish fins (Bettas, Guppies, Angelfish)",
        "Pricing: Enquire for Price (Wide range of models available via WhatsApp)",
        "Adds playful character and exploration caves to aquarium layouts"
      ]
    },

    // ==========================================
    // HAMSTERS & SMALL PETS ACCESSORIES
    // ==========================================
    // --- Hamster Cages ---
    "hamster_cage": {
      "id": "hamster_cage",
      "name": "Hamster Cage",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "small-pets",
      "categoryName": "Hamsters & Small Pets Accessories",
      "filterCategory": "small-pets-accessories",
      "subcategory": "Habitats & Cages",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797363923/hamster_cage_product_display.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797363923/hamster_cage_product_display.webp"
      ],
      "desc": "Multi-tier hamster habitat cage equipped with exercise wheel, cozy sleeping house, feeding dish, water bottle, and tunnel exploration tubes.",
      "variant": "Standard",
      "variants": [
        {
          "id": "standard",
          "name": "Standard Habitat",
          "price": 0,
          "isEnquiry": true,
          "default": true
        }
      ],
      "features": [
        "Deep leak-proof plastic base accommodates thick burrowing bedding",
        "Narrow wire spacing prevents escapes while ensuring ample airflow",
        "Pricing: Enquire for Price • Various multi-level sizes available",
        "Complete starter habitat with climbing tunnels and play platforms"
      ]
    },

    // --- Hamster Bedding ---
    "hamster_bedding": {
      "id": "hamster_bedding",
      "name": "Hamster Bedding",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "small-pets",
      "categoryName": "Hamsters & Small Pets Accessories",
      "filterCategory": "small-pets-accessories",
      "subcategory": "Bedding & Hygiene",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797363936/hamster_bedding.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797363936/hamster_bedding.webp"
      ],
      "desc": "Dust-extracted natural wood shavings and ultra-absorbent paper bedding that supports instinctive burrowing and superior odor control.",
      "variant": "Standard Pack",
      "variants": [
        {
          "id": "standard",
          "name": "Standard Pack",
          "price": 0,
          "isEnquiry": true,
          "default": true
        }
      ],
      "features": [
        "99% dust-free to protect sensitive small pet respiratory airways",
        "Holds tunnels securely for natural foraging and tunneling behavior",
        "Pricing: Enquire for Price • Available in multiple pack weights",
        "Exceptional moisture absorbency and ammonia neutralization"
      ]
    },

    // --- Hamster Feeding & Hydration ---
    "hamster_feeding_bottle": {
      "id": "hamster_feeding_bottle",
      "name": "Hamster Feeding Bottle (Water Bottle)",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "small-pets",
      "categoryName": "Hamsters & Small Pets Accessories",
      "filterCategory": "small-pets-accessories",
      "subcategory": "Feeding & Hydration",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797364019/hamster_feeding_bottle_product_display.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797364019/hamster_feeding_bottle_product_display.webp"
      ],
      "desc": "Drip-free clear plastic water bottle with stainless steel twin-ball drinking nozzle and snap-on cage wire mounting clip.",
      "variant": "Standard",
      "variants": [
        {
          "id": "standard",
          "name": "Standard Bottle",
          "price": 0,
          "isEnquiry": true,
          "default": true
        }
      ],
      "features": [
        "Twin-ball stainless steel tube prevents water leakage and bedding dampness",
        "Clear plastic reservoir allows instant water level checks",
        "Pricing: Enquire for Price • Direct WhatsApp confirmation",
        "Universal wire bracket attaches securely to any wire cage"
      ]
    },

    // --- Hamster Exercise Wheels ---
    "hamster_wheel": {
      "id": "hamster_wheel",
      "name": "Hamster Wheel (Running Wheel)",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "small-pets",
      "categoryName": "Hamsters & Small Pets Accessories",
      "filterCategory": "small-pets-accessories",
      "subcategory": "Toys & Exercise",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797364037/hamster_wheel_running_wheel.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797364037/hamster_wheel_running_wheel.webp"
      ],
      "desc": "Ultra-silent ball-bearing exercise running wheel with solid running track to protect delicate paws and provide vital nocturnal cardio.",
      "variant": "Standard",
      "variants": [
        {
          "id": "standard",
          "name": "Silent Wheel",
          "price": 0,
          "isEnquiry": true,
          "default": true
        }
      ],
      "features": [
        "Whisper-quiet dual ball-bearing mechanism ensures peaceful nights",
        "Continuous solid running track eliminates tail and foot pinching hazards",
        "Pricing: Enquire for Price • Available in freestanding or cage-mount",
        "Essential exercise apparatus to keep hamsters fit and prevent stress"
      ]
    },

    // --- Hamster Bathing Sand ---
    "hamster_bathing_sand": {
      "id": "hamster_bathing_sand",
      "name": "Hamster Bathing Sand",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "small-pets",
      "categoryName": "Hamsters & Small Pets Accessories",
      "filterCategory": "small-pets-accessories",
      "subcategory": "Grooming & Hygiene",
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797364109/hamster_bathing_sand_product_display.webp",
      "gallery": [
        "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797364109/hamster_bathing_sand_product_display.webp"
      ],
      "desc": "Sterilized 100% natural volcanic dust-free bathing sand that removes excess coat oils and keeps small pet fur fresh, fluffy, and clean without water.",
      "variant": "Standard Pack",
      "variants": [
        {
          "id": "standard",
          "name": "Standard Pack",
          "price": 0,
          "isEnquiry": true,
          "default": true
        }
      ],
      "features": [
        "Pure sterilized mineral sand with zero artificial fragrance or silica dust",
        "Absorbs excess sebum and moisture to keep fur silky soft and odor-free",
        "Pricing: Enquire for Price • WhatsApp confirmation",
        "Essential hygienic spa activity for dwarf hamsters, syrians, and gerbils"
      ]
    },

    // ==========================================
    // HAMSTERS & SMALL PETS FOOD
    // ==========================================
    // --- Small Pets Food & Hay ---
    "petslife_hamster_premium_food": {
      "id": "petslife_hamster_premium_food",
      "name": "Petslife Hamster Premium Food",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "small-pets",
      "categoryName": "Hamsters & Small Pets",
      "filterCategory": "small-pets-food",
      "subcategory": "Small Pets Food",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797364296/petslife_hamster_premium_food_product_display.webp",
      "gallery": [],
      "desc": "Buyer Segment: Everyday budget pellet buyers.",
      "variants": [
        { "id": "150-g", "name": "150 g", "price": 0, "isEnquiry": true }
      ]
    },
    "taiyo_pluss_discovery_hamster_food": {
      "id": "taiyo_pluss_discovery_hamster_food",
      "name": "Taiyo Pluss Discovery Hamster Food",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "small-pets",
      "categoryName": "Hamsters & Small Pets",
      "filterCategory": "small-pets-food",
      "subcategory": "Small Pets Food",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797364311/taiyo_pluss_discovery_hamster_food.webp",
      "gallery": [],
      "desc": "Buyer Segment: Entry-level seed-mix buyers.",
      "variants": [
        { "id": "150-g", "name": "150 g", "price": 0, "isEnquiry": true },
        { "id": "450-g", "name": "450 g", "price": 0, "isEnquiry": true }
      ]
    },
    "vitapol_economic_karmeo_hamster_food": {
      "id": "vitapol_economic_karmeo_hamster_food",
      "name": "Vitapol Economic / Karmeo Hamster Food",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "small-pets",
      "categoryName": "Hamsters & Small Pets",
      "filterCategory": "small-pets-food",
      "subcategory": "Small Pets Food",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797364399/vitapol_karmeo_hamster_food_product_display.webp",
      "gallery": [],
      "desc": "Buyer Segment: Mid-range foraging mix buyers.",
      "variants": [
        { "id": "400-g", "name": "400 g", "price": 0, "isEnquiry": true }
      ]
    },
    "versele_laga_nature_hamster": {
      "id": "versele_laga_nature_hamster",
      "name": "Versele-Laga Nature Hamster",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "small-pets",
      "categoryName": "Hamsters & Small Pets",
      "filterCategory": "small-pets-food",
      "subcategory": "Small Pets Food",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797364419/versele_laga_nature_hamster.webp",
      "gallery": [],
      "desc": "Buyer Segment: Super-premium nutrition seekers.",
      "variants": [
        { "id": "400-g", "name": "400 g", "price": 0, "isEnquiry": true },
        { "id": "700-g", "name": "700 g", "price": 0, "isEnquiry": true }
      ]
    },
    "versele_laga_complete_crispy_muesli": {
      "id": "versele_laga_complete_crispy_muesli",
      "name": "Versele-Laga Complete / Crispy Muesli",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "small-pets",
      "categoryName": "Hamsters & Small Pets",
      "filterCategory": "small-pets-food",
      "subcategory": "Small Pets Food",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797364419/versele_laga_nature_hamster.webp",
      "gallery": [],
      "desc": "Buyer Segment: Anti-selective feeding & multi-pet breeders.",
      "variants": [
        { "id": "400-g", "name": "400 g", "price": 0, "isEnquiry": true },
        { "id": "500-g", "name": "500 g", "price": 0, "isEnquiry": true }
      ]
    },
    "jimmy_pet_products_timothy_hay": {
      "id": "jimmy_pet_products_timothy_hay",
      "name": "Jimmy Pet Products Timothy Hay",
      "price": 0,
      "isEnquiry": true,
      "priceDisplay": "Enquire for Price",
      "category": "small-pets",
      "categoryName": "Hamsters & Small Pets",
      "filterCategory": "small-pets-food",
      "subcategory": "Small Pets Food",
      "requiresSizeSelection": true,
      "image": "https://res.cloudinary.com/vwvbtkfe/image/upload/v1797364526/versele_laga_complete_crispy_muesli_product_display.webp",
      "gallery": [],
      "desc": "Buyer Segment: High-fibre dental & digestive add-on.",
      "variants": [
        { "id": "200-g", "name": "200 g", "price": 0, "isEnquiry": true }
      ]
    }
  };

  // 4. HELPER ACCESSORS & GETTERS
  function getAllProducts() {
    return Object.values(PRODUCTS_CATALOG);
  }

  function getProductById(id) {
    if (!id) return null;
    return PRODUCTS_CATALOG[id] || null;
  }

  function getProductsByCategory(category) {
    if (!category || category === 'all') return getAllProducts();
    const target = category.toLowerCase().trim();
    return getAllProducts().filter(p => {
      const pCat = (p.filterCategory || p.category || '').toLowerCase().trim();
      return pCat === target || pCat.split(/\s+/).includes(target);
    });
  }

  function getAllPets() {
    return Object.values(PET_BREEDS_CATALOG);
  }

  function getPetById(id) {
    if (!id) return null;
    return PET_BREEDS_CATALOG[id] || null;
  }

  function getPetsByCategory(category) {
    if (!category) return getAllPets();
    const target = category.toLowerCase().trim();
    return getAllPets().filter(p => (p.category || '').toLowerCase().trim() === target);
  }

  function getAllCategories() {
    return Object.values(CATEGORIES_METADATA);
  }

  function getCategoryMeta(categoryId) {
    if (!categoryId) return null;
    return CATEGORIES_METADATA[categoryId] || null;
  }

  // Expose to window / global scope
  window.CATEGORIES_METADATA = CATEGORIES_METADATA;
  window.PET_BREEDS_CATALOG = PET_BREEDS_CATALOG;
  window.PRODUCTS_CATALOG = PRODUCTS_CATALOG;

  window.getAllProducts = getAllProducts;
  window.getProductById = getProductById;
  window.getProductsByCategory = getProductsByCategory;
  window.getAllPets = getAllPets;
  window.getPetById = getPetById;
  window.getPetsByCategory = getPetsByCategory;
  window.getAllCategories = getAllCategories;
  window.getCategoryMeta = getCategoryMeta;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      CATEGORIES_METADATA,
      PET_BREEDS_CATALOG,
      PRODUCTS_CATALOG,
      getAllProducts,
      getProductById,
      getProductsByCategory,
      getAllPets,
      getPetById,
      getPetsByCategory,
      getAllCategories,
      getCategoryMeta
    };
  }
})(typeof window !== 'undefined' ? window : global);
