// Everything you may want to change later is in this file. Then run:  node build.mjs
export const config = {
  // Where the site lives.
  address: "https://tanveersinghd.github.io/optional/",
  // Fill these in and build again: they appear on the support, privacy and terms pages.
  developer: "",
  email: "",
  country: "",
  // Where people can write to you as long as there is no email address.
  questions: "https://github.com/TanveerSinghD/optional/issues",
};

// One entry per app. A new app gets its own folder with pages in it, and an entry here.
export const apps = [
  { name: "?weather", folder: "weather", line: "The weather, built out of little things.", status: "Coming soon to the App Store", store: "" },
  { name: "?moon", folder: "moon", line: "The moon, right where it really is.", status: "Coming soon to the App Store", store: "" },
  { name: "?sun", folder: "sun", line: "A tiny sundial for the real sun.", status: "Coming soon to the App Store", store: "" },
];

export const skins = {
  toybox: ["Toybox", "309C7F", "99DBBF", "1C2470", "C02C26", "FFFFFF", "Building bricks in every colour. The sun is four pieces and the numbers click together."],
  blossom: ["Blossom", "90C3D8", "DCF1F6", "8A1F4B", "8A1F4B", "FFFFFF", "Spring all year. The sun is a flower, and petals land on every cloud."],
  bakery: ["Bakery", "6DC2AC", "C1EADF", "5A2E12", "5A2E12", "FFF3DC", "Iced clouds with sprinkles and a doughnut for a sun. Best before breakfast."],
  aurora: ["Aurora", "E599CC", "90B5F5", "4A1D66", "4A1D66", "FFFFFF", "Cut gems on a pink and blue sky. Storm clouds are the dark stones."],
  arcade: ["Arcade", "1B1051", "5538BD", "FFE45C", "FFE45C", "1B1051", "Square pixels at night. Everything looks like it could earn you an extra life."],
  lemonade: ["Lemonade", "F9D63B", "FDEF85", "96204A", "96204A", "FFFFFF", "Soft pink clouds on bright yellow. As cheerful as a forecast can be."],
  egypt: ["Egypt", "1C8080", "73C8BE", "0E1C4F", "0E1C4F", "FFE3A3", "Gold, lapis and sandstone. A moon over pyramids, and columns for numbers."],
  candycane: ["Candy Cane", "0F4A2A", "2F8953", "FBF1E2", "FBF1E2", "A51F26", "Peppermint stripes on fir green. Snow looks especially good here."],
  palace: ["Palace", "0C5646", "2E9B80", "FFEFC9", "FFC95C", "7A1510", "Jade, lacquer red and gold, with curled clouds and a pavilion on the mountain."],
  ivory: ["Ivory", "5C4731", "A8895E", "FFF6E3", "FFF6E3", "5C4731", "Pale keys and brass on warm wood. The quiet, grown-up one."],
  haze: ["Haze", "CDCDD2", "EDEDEF", "2B2B30", "C9400F", "FFFFFF", "Smoke and one glowing ember. Almost no colour, until the sun comes out."],
  ripcord: ["Ripcord", "BDB4A6", "E6DFD4", "2C2A28", "C9400F", "FFFFFF", "Steel, rubber and safety orange, straight from the workshop. The sun is a saw blade."],
};

// name, top and bottom colour, words, button, words on the button, about it
export const moonSkins = {
  moonrock: ["Moon Rock", "8490DA", "4A5796", "FFFFFF", "F4F1EC", "343B78", "Craters, dust and a soft evening blue. The moon the way you know it, only closer."],
  cheese: ["Cheese", "75B8F6", "3A7ECC", "10295C", "FFD04F", "4A2A00", "The old rumour, taken seriously. A ball of cheddar on a bright blue sky."],
  disco: ["Disco", "9F5CD1", "4A2787", "FFFFFF", "F6A6DC", "35156B", "Hundreds of little mirrors in pink, blue and silver. Best seen at night, like most discos."],
  geode: ["Geode", "DFD7FA", "B4A5E5", "35206E", "5B32B8", "FFFFFF", "Grey stone on the outside, purple crystals on the inside."],
  jelly: ["Jelly", "FFE2EC", "F7AFC8", "7E1B42", "B52A5C", "FFFFFF", "A pink pudding of a moon with sprinkles on top. Please don't lick the screen."],
};

export const sunSkins = {
  magma: ["Magma", "A34A5D", "5A2030", "FFFFFF", "FFC24D", "4E1220", "Dark rock with fire in the cracks. The closest you should ever get to the real thing."],
  flare: ["Solar Flare", "5850A4", "1C1848", "FFFFFF", "FFA23F", "2A1246", "Loops of hot plasma on a deep blue sky. A bit dramatic, but so is the sun."],
  golddisco: ["Gold Disco", "9655C9", "482585", "FFFFFF", "FFD766", "3A1268", "Little gold mirrors with pink rays. Every sunrise is an entrance."],
  egg: ["Fried Egg", "FFB99E", "EE8869", "6B2412", "AE3A1B", "FFFFFF", "Sunny side up, on a peach morning. Goes well with toast."],
  clockwork: ["Clockwork", "4F938B", "265A53", "FFFFFF", "F2CB7E", "15413B", "Brass, copper and gears that fit. For people who like their sun on time."],
};
