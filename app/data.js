// NusaData — every figure on the site lives in this one file.
// Sources: Badan Pusat Statistik (BPS) releases, named per figure with their
// reference period. Census figures are the 2020 Population Census (SP2020);
// anything newer is the BPS mid-year estimate or the survey named beside it.

const HEADLINE = {
  thesis: "Richer, less poor — but the gaps hold on.",
  standfirst:
    "Indonesia in 2024 grew for the fourth straight year after the pandemic, " +
    "poverty fell to its lowest rate on record, and the average Indonesian " +
    "lives longer and studies longer than a decade ago. The other half of " +
    "the story is concentration: most people, and most of the economy, still " +
    "sit on one island. Both halves are in the numbers below.",
};

const INDICATORS = [
  { id: "population", label: "Population", value: "281.6 million", period: "mid-2024 estimate",
    note: "270.20 million counted in the 2020 census; the world's 4th largest population." },
  { id: "growth", label: "Economic growth", value: "5.03%", period: "2024",
    note: "Fourth year of recovery after the −2.07% pandemic contraction of 2020." },
  { id: "gdp", label: "GDP, current prices", value: "Rp 22,139 trillion", period: "2024",
    note: "Rp 78.6 million per person — about US$4,980 a head." },
  { id: "poverty", label: "Poverty rate", value: "9.03%", period: "March 2024",
    note: "25.22 million people below a line of Rp 595,648 per person per month. In March 2015 the rate was 11.22%." },
  { id: "unemployment", label: "Open unemployment", value: "4.91%", period: "August 2024",
    note: "7.47 million people. Low, but 58 of every 100 workers are informal — no contract, no safety net." },
  { id: "inflation", label: "Inflation", value: "1.57%", period: "Dec 2024, year on year",
    note: "Inside Bank Indonesia's 1.5–3.5% target band, near its floor." },
  { id: "hdi", label: "Human Development Index", value: "74.20", period: "2024",
    note: "BPS rates Indonesia 'high' human development; Jakarta scores 83, the lowest province the mid-50s." },
  { id: "gini", label: "Gini ratio", value: "0.379", period: "March 2024",
    note: "Inequality has barely moved in a decade — the gap that holds on." },
];

// Real GDP growth, percent per year (BPS). 2020 is the pandemic contraction.
const GROWTH_SERIES = [
  { year: 2015, growth: 4.88 }, { year: 2016, growth: 5.03 },
  { year: 2017, growth: 5.07 }, { year: 2018, growth: 5.17 },
  { year: 2019, growth: 5.02 }, { year: 2020, growth: -2.07 },
  { year: 2021, growth: 3.70 }, { year: 2022, growth: 5.31 },
  { year: 2023, growth: 5.05 }, { year: 2024, growth: 5.03 },
];

// Share of GDP by industry, 2024, percent (BPS, rounded).
const SECTORS = [
  { name: "Manufacturing", share: 18.9 },
  { name: "Wholesale & retail trade", share: 12.9 },
  { name: "Agriculture, forestry & fishing", share: 12.6 },
  { name: "Construction", share: 10.1 },
  { name: "Mining & quarrying", share: 9.2 },
  { name: "Transport & warehousing", share: 6.1 },
  { name: "Information & communication", share: 4.4 },
  { name: "Financial services", share: 4.2 },
  { name: "Everything else", share: 21.6 },
];

// The country retold as 100 people. Each line names its own base and source.
const AS_100 = [
  { n: 56, text: "live on Java — one island of more than 17,000", base: "of all residents, 2020 census" },
  { n: 57, text: "live in a town or city, not a village", base: "of all residents, 2020 census" },
  { n: 9, text: "live below the national poverty line", base: "of all residents, March 2024" },
  { n: 58, text: "of workers work informally, without a formal contract", base: "of employed people, August 2024" },
  { n: 5, text: "of the labour force is openly unemployed", base: "of the labour force, August 2024" },
  { n: 28, text: "are Generation Z, born 1997–2012", base: "of all residents, 2020 census" },
];

// Generational shares, 2020 census (BPS).
const GENERATIONS = [
  { name: "Post-Gen Z (born 2013+)", share: 10.88 },
  { name: "Generation Z (1997–2012)", share: 27.94 },
  { name: "Millennials (1981–1996)", share: 25.87 },
  { name: "Generation X (1965–1980)", share: 21.88 },
  { name: "Baby boomers (1946–1964)", share: 11.56 },
  { name: "Pre-boomers (before 1946)", share: 1.87 },
];

const PEOPLE_FACTS = [
  { label: "Life expectancy", value: "72.4 years", period: "2024",
    note: "Up from about 71.5 a decade earlier — Indonesians are living longer." },
  { label: "Mean years of schooling", value: "8.85 years", period: "2024",
    note: "The average adult finished junior high, not senior high. Expected schooling for a child starting today: 13.21 years." },
  { label: "Stunting, under-fives", value: "21.5%", period: "2023, SSGI survey",
    note: "One child in five is too short for their age — a national priority, down from 24.4% in 2021." },
  { label: "Sex ratio", value: "102 men per 100 women", period: "2020 census",
    note: "One of the small facts a census settles outright." },
  { label: "On Java", value: "151.6 million people", period: "2020 census",
    note: "56.1% of the nation on 6.7% of its land area. Java also produced 57.0% of GDP in 2024." },
  { label: "Demographic window", value: "Open now, peak ~2030s", period: "BPS projection",
    note: "Working-age people far outnumber dependants — the 'demographic bonus'. It is a window, not a guarantee: it closes as the population ages." },
];

// Provinces as enumerated in the 2020 census: name, capital, island group,
// population in thousands (SP2020). In 2022 four new provinces were carved
// out of Papua and West Papua, taking the total to 38; the census counted
// the 34 listed here, so the explorer keeps the census geography and says so.
const PROVINCES = [
  ["Aceh", "Banda Aceh", "Sumatra", 5275], ["North Sumatra", "Medan", "Sumatra", 14799],
  ["West Sumatra", "Padang", "Sumatra", 5534], ["Riau", "Pekanbaru", "Sumatra", 6494],
  ["Jambi", "Jambi", "Sumatra", 3548], ["South Sumatra", "Palembang", "Sumatra", 8467],
  ["Bengkulu", "Bengkulu", "Sumatra", 2011], ["Lampung", "Bandar Lampung", "Sumatra", 9008],
  ["Bangka Belitung", "Pangkal Pinang", "Sumatra", 1455], ["Riau Islands", "Tanjung Pinang", "Sumatra", 2064],
  ["Jakarta", "Jakarta", "Java", 10562], ["West Java", "Bandung", "Java", 48274],
  ["Central Java", "Semarang", "Java", 36516], ["Yogyakarta", "Yogyakarta", "Java", 3669],
  ["East Java", "Surabaya", "Java", 40666], ["Banten", "Serang", "Java", 11905],
  ["Bali", "Denpasar", "Bali & Nusa Tenggara", 4317], ["West Nusa Tenggara", "Mataram", "Bali & Nusa Tenggara", 5320],
  ["East Nusa Tenggara", "Kupang", "Bali & Nusa Tenggara", 5325],
  ["West Kalimantan", "Pontianak", "Kalimantan", 5414], ["Central Kalimantan", "Palangka Raya", "Kalimantan", 2670],
  ["South Kalimantan", "Banjarmasin", "Kalimantan", 4073], ["East Kalimantan", "Samarinda", "Kalimantan", 3766],
  ["North Kalimantan", "Tanjung Selor", "Kalimantan", 701],
  ["North Sulawesi", "Manado", "Sulawesi", 2622], ["Central Sulawesi", "Palu", "Sulawesi", 2985],
  ["South Sulawesi", "Makassar", "Sulawesi", 9073], ["Southeast Sulawesi", "Kendari", "Sulawesi", 2624],
  ["Gorontalo", "Gorontalo", "Sulawesi", 1171], ["West Sulawesi", "Mamuju", "Sulawesi", 1419],
  ["Maluku", "Ambon", "Maluku & Papua", 1848], ["North Maluku", "Sofifi", "Maluku & Papua", 1282],
  ["West Papua", "Manokwari", "Maluku & Papua", 1134], ["Papua", "Jayapura", "Maluku & Papua", 4304],
];

const ISLANDS = ["All islands", "Sumatra", "Java", "Bali & Nusa Tenggara", "Kalimantan", "Sulawesi", "Maluku & Papua"];

const METHOD_NOTES = [
  "Every figure comes from a Badan Pusat Statistik (BPS) release or a survey BPS or a ministry published; the period and survey are named beside each number, never just 'latest'.",
  "Two kinds of population figure appear and are never mixed: census counts (the 2020 census counted 270.20 million people, one by one) and estimates between censuses (281.6 million for mid-2024).",
  "The province explorer keeps the geography of the 2020 census — 34 provinces. Four new provinces created in Papua in 2022 bring today's total to 38; their people are inside the census figures for Papua and West Papua here.",
  "Percentages are rounded the way BPS publishes them; sector shares are rounded to one decimal and may not add to exactly 100.",
  "This is an independent explainer built for a design competition. It is not affiliated with BPS, and its figures are illustrative of the published record, not a substitute for the official releases at bps.go.id.",
];
