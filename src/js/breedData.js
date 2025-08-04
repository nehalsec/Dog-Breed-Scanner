// Comprehensive dog breed database
const BREED_DATA = {
  "labrador_retriever": {
    name: "Labrador Retriever",
    origin: "Canada",
    temperament: "Friendly, Active, Outgoing",
    lifespan: "10-12 years",
    weight: "55-80 lbs",
    size: "Large",
    description: "Labrador Retrievers are friendly, outgoing, and active companions who have more than enough affection to go around for a family looking for a medium to large dog.",
    traits: ["Intelligent", "Loyal", "Water-loving", "Easy to train"],
    facts: [
      "Originally bred to help fishermen haul nets and catch fish that escaped from fishing lines",
      "They have webbed feet which makes them excellent swimmers",
      "Labs are the most popular dog breed in the United States",
      "They were originally called St. John's dogs after the capital city of Newfoundland",
      "They come in three colors: yellow, black, and chocolate"
    ]
  },
  "golden_retriever": {
    name: "Golden Retriever",
    origin: "Scotland",
    temperament: "Intelligent, Friendly, Devoted",
    lifespan: "10-12 years",
    weight: "55-75 lbs",
    size: "Large",
    description: "Golden Retrievers are smart, loyal dogs that are ideal family companions. With their gentle nature, shining coats, and charming smiles, they are considered to be one of the most popular breeds in America.",
    traits: ["Gentle", "Patient", "Intelligent", "Great with children"],
    facts: [
      "Developed in the Scottish Highlands in the 1800s by Lord Tweedmouth",
      "They have a water-repellent double coat that sheds year-round",
      "Golden Retrievers excel as therapy and service dogs",
      "They typically carry things gently in their mouths due to their 'soft mouth'",
      "They're natural athletes and love to swim, run, and play fetch"
    ]
  },
  "german_shepherd": {
    name: "German Shepherd",
    origin: "Germany",
    temperament: "Confident, Courageous, Smart",
    lifespan: "7-10 years",
    weight: "50-90 lbs",
    size: "Large",
    description: "German Shepherds are extremely versatile, serving as family companions, guard dogs, and service dogs. They are loyal, confident, and multi-talented workers.",
    traits: ["Protective", "Trainable", "Athletic", "Devoted"],
    facts: [
      "Originally bred in 1899 by Captain Max von Stephanitz",
      "They're the second most popular dog breed in the US",
      "German Shepherds are commonly used in police and military work",
      "They have a double coat that sheds year-round with two major shedding seasons",
      "They can live in apartments if given enough exercise"
    ]
  },
  "bulldog": {
    name: "Bulldog",
    origin: "England",
    temperament: "Docile, Willful, Friendly",
    lifespan: "8-10 years",
    weight: "40-50 lbs",
    size: "Medium",
    description: "Bulldogs are gentle, affectionate dogs that make excellent family pets. Despite their sometimes intimidating appearance, they are among the gentlest of dogs.",
    traits: ["Calm", "Gentle", "Stubborn", "Loyal"],
    facts: [
      "Originally bred for bull-baiting in England",
      "They cannot swim due to their body structure",
      "Bulldogs are prone to overheating and should avoid extreme temperatures",
      "They're known for their distinctive 'sourmug' expression",
      "Most bulldogs are born via cesarean section due to their large heads"
    ]
  },
  "beagle": {
    name: "Beagle",
    origin: "England",
    temperament: "Amiable, Determined, Excitable",
    lifespan: "10-15 years",
    weight: "20-30 lbs",
    size: "Medium",
    description: "Beagles are loving, lovable, and happy dogs, and they make wonderful family pets. They were originally bred to hunt hare, and their incredible sense of smell makes them excellent detection dogs.",
    traits: ["Curious", "Friendly", "Merry", "Food-motivated"],
    facts: [
      "Beagles have about 220 million scent receptors (humans have only 5 million)",
      "They're pack dogs and generally do well with other pets",
      "Beagles are 'baying' hounds and can be quite vocal",
      "They were bred to be small enough to carry in saddlebags during hunts",
      "The famous cartoon dog Snoopy is a Beagle"
    ]
  },
  "rottweiler": {
    name: "Rottweiler",
    origin: "Germany",
    temperament: "Loyal, Loving, Confident Guardian",
    lifespan: "9-10 years",
    weight: "80-135 lbs",
    size: "Large",
    description: "Rottweilers are robust working dogs that are happiest when given a job to do. They are loyal, loving, and confident guardians.",
    traits: ["Protective", "Strong", "Calm", "Devoted"],
    facts: [
      "Rottweilers were originally used to drive cattle to market",
      "They nearly went extinct in the mid-1800s",
      "Rottweilers are one of the oldest herding breeds",
      "They were one of the first guide dogs for the blind",
      "Their tails are naturally short or are docked when they're puppies"
    ]
  },
  "poodle": {
    name: "Poodle",
    origin: "Germany/France",
    temperament: "Active, Alert, Intelligent",
    lifespan: "10-18 years",
    weight: "45-70 lbs (Standard)",
    size: "Large (Standard)",
    description: "Poodles are exceptional dogs renowned for their intelligence and trainability. They come in three sizes: Standard, Miniature, and Toy.",
    traits: ["Hypoallergenic", "Athletic", "Smart", "Elegant"],
    facts: [
      "Poodles don't shed, making them great for people with allergies",
      "They were originally water retrievers",
      "The elaborate Poodle clips were designed to protect joints and organs in cold water",
      "Poodles are the national dog of France",
      "They're excellent swimmers and athletes"
    ]
  },
  "yorkshire_terrier": {
    name: "Yorkshire Terrier",
    origin: "England",
    temperament: "Affectionate, Sprightly, Tomboyish",
    lifespan: "11-15 years",
    weight: "4-7 lbs",
    size: "Small",
    description: "Yorkshire Terriers are small dogs with big personalities. They're affectionate with family but can be suspicious of strangers.",
    traits: ["Brave", "Energetic", "Intelligent", "Independent"],
    facts: [
      "Yorkies were originally bred to catch rats in clothing mills",
      "They're one of the smallest dog breeds",
      "Their silky coat continues to grow throughout their lives",
      "Yorkies are hypoallergenic",
      "They're often called 'Yorkies' for short"
    ]
  },
  "dachshund": {
    name: "Dachshund",
    origin: "Germany",
    temperament: "Curious, Friendly, Spunky",
    lifespan: "12-16 years",
    weight: "16-32 lbs",
    size: "Small",
    description: "Dachshunds are scent hound dogs bred to hunt badgers. Today, they're family companions known for their playful nature and distinctive appearance.",
    traits: ["Playful", "Stubborn", "Devoted", "Brave"],
    facts: [
      "Also known as 'wiener dogs' or 'sausage dogs'",
      "They were bred to hunt badgers in their dens",
      "Dachshunds come in three coat varieties: smooth, long-haired, and wire-haired",
      "They're prone to back problems due to their long spine",
      "Dachshunds are surprisingly fast runners"
    ]
  },
  "siberian_husky": {
    name: "Siberian Husky",
    origin: "Siberia",
    temperament: "Loyal, Mischievous, Outgoing",
    lifespan: "12-14 years",
    weight: "35-60 lbs",
    size: "Medium",
    description: "Siberian Huskies are pack dogs who need an owner who can maintain leadership. They're known for their incredible endurance and striking appearance.",
    traits: ["Energetic", "Intelligent", "Social", "Escape artists"],
    facts: [
      "Bred by the Chukchi people of Siberia for sledding",
      "They can run over 100 miles a day",
      "Huskies have heterochromia - they can have different colored eyes",
      "They're excellent escape artists and can dig under or jump over fences",
      "Huskies rarely bark but are known for 'talking' and howling"
    ]
  }
};

// Mixed breed combinations
const MIXED_BREED_COMBINATIONS = [
  {
    breeds: ["labrador_retriever", "golden_retriever"],
    name: "Goldador",
    percentages: [60, 40]
  },
  {
    breeds: ["labrador_retriever", "poodle"],
    name: "Labradoodle",
    percentages: [55, 45]
  },
  {
    breeds: ["golden_retriever", "poodle"],
    name: "Goldendoodle",
    percentages: [50, 50]
  },
  {
    breeds: ["german_shepherd", "siberian_husky"],
    name: "Gerberian Shepsky",
    percentages: [65, 35]
  },
  {
    breeds: ["beagle", "dachshund"],
    name: "Doxle",
    percentages: [55, 45]
  }
];

// Function to get breed data by key
function getBreedData(breedKey) {
  return BREED_DATA[breedKey] || null;
}

// Function to get all breed keys
function getAllBreedKeys() {
  return Object.keys(BREED_DATA);
}

// Function to get random breed for demo purposes
function getRandomBreed() {
  const keys = getAllBreedKeys();
  const randomKey = keys[Math.floor(Math.random() * keys.length)];
  return { key: randomKey, data: BREED_DATA[randomKey] };
}

// Function to get mixed breed data
function getMixedBreedData(breedKeys, percentages) {
  return breedKeys.map((key, index) => ({
    key,
    data: BREED_DATA[key],
    percentage: percentages[index] || Math.floor(100 / breedKeys.length)
  }));
}