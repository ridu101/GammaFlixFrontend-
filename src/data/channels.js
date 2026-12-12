import { applyFixtureArtwork, LIVE_TV_ARTWORK } from "./artwork.js";

const CHANNEL_FIXTURES = [
  ["channel-t-sports", "T Sports", "TSP", "Sports", "#E21D2B", "stadium"],
  ["channel-gtv", "Gazi TV", "GTV", "Sports", "#F2A900", "stadium"],
  ["channel-btv", "BTV", "BTV", "Entertainment", "#19A875", "broadcast"],
  ["channel-btv-world", "BTV World", "BTVW", "Entertainment", "#2187C9", "broadcast"],
  ["channel-btv-ctg", "BTV Chattogram", "BTV C", "Entertainment", "#20A985", "broadcast"],
  ["channel-atn", "ATN Bangla", "ATN", "Entertainment", "#E43B55", "broadcast"],
  ["channel-atn-news", "ATN News", "ATN N", "News", "#E43B55", "broadcast"],
  ["channel-channel-i", "Channel i", "CH i", "Entertainment", "#D9283B", "broadcast"],
  ["channel-ntv", "NTV", "NTV", "Entertainment", "#E63242", "broadcast"],
  ["channel-rtv", "RTV", "RTV", "Entertainment", "#D83535", "broadcast"],
  ["channel-banglavision", "Banglavision", "BV", "Entertainment", "#188D77", "broadcast"],
  ["channel-ekushey-tv", "Ekushey Television", "ETV", "Entertainment", "#D72835", "broadcast"],
  ["channel-somoy-tv", "Somoy TV", "SOMOY", "News", "#D93B3B", "broadcast"],
  ["channel-jamuna-tv", "Jamuna TV", "JAM", "News", "#CC3434", "broadcast"],
  ["channel-channel-24", "Channel 24", "C24", "News", "#E8453C", "broadcast"],
  ["channel-independent-tv", "Independent TV", "IND", "News", "#238A8C", "broadcast"],
  ["channel-dbc-news", "DBC News", "DBC", "News", "#CE283B", "broadcast"],
  ["channel-maasranga-tv", "Maasranga Television", "MTV", "Entertainment", "#168E9E", "broadcast"],
  ["channel-boishakhi-tv", "Boishakhi TV", "BOI", "Entertainment", "#D84136", "broadcast"],
  ["channel-nagorik-tv", "Nagorik TV", "NAG", "Entertainment", "#269C8D", "broadcast"],
  ["channel-asian-tv", "Asian TV", "ASIAN", "Entertainment", "#D14049", "broadcast"],
  ["channel-sa-tv", "SA TV", "SATV", "Entertainment", "#15769B", "broadcast"],
  ["channel-desh-tv", "Desh TV", "DESH", "Entertainment", "#228E72", "broadcast"],
  ["channel-deepto-tv", "Deepto TV", "DEEP", "Entertainment", "#DA542E", "broadcast"],
  ["channel-mytv", "MyTV", "MYTV", "Entertainment", "#258B69", "broadcast"],
  ["channel-channel-9", "Channel 9", "C9", "Entertainment", "#CF3444", "broadcast"],
  ["channel-mohona-tv", "Mohona TV", "MOH", "Entertainment", "#287BA0", "broadcast"],
  ["channel-ananda-tv", "Ananda TV", "ANANDA", "Entertainment", "#D65383", "broadcast"],
  ["channel-global-tv-bangladesh", "Global Television Bangladesh", "GTVB", "News", "#1687A0", "broadcast"],
  ["channel-ekattor-tv", "Ekattor TV", "71 TV", "News", "#D53A37", "broadcast"],
];

const PREMIUM_CHANNEL_IDS = new Set([
  "channel-t-sports",
  "channel-btv",
  "channel-atn-news",
  "channel-ntv",
  "channel-somoy-tv",
  "channel-channel-24",
  "channel-dbc-news",
  "channel-maasranga-tv",
  "channel-nagorik-tv",
  "channel-deepto-tv",
  "channel-mytv",
  "channel-ekattor-tv",
]);

const DEMO_PROGRAMS = {
  Sports: [
    "Bangladesh Sports Highlights — Demo",
    "Matchday Live Desk — Demo",
    "Evening Sports Review — Demo",
  ],
  News: [
    "Bangladesh Prime Time Bulletin — Demo",
    "National Headlines — Demo",
    "Evening News Desk — Demo",
  ],
  Entertainment: [
    "Bangla Entertainment Hour — Demo",
    "Bangla Drama Showcase — Demo",
    "Family Variety Time — Demo",
  ],
};

const CHANNELS_WITH_PROGRAMS = CHANNEL_FIXTURES.map(
  ([id, name, shortCode, category, primary, motif], index) => {
    const programs = DEMO_PROGRAMS[category];
    const program = index % programs.length;
    const nowPlaying = programs[program];
    const nextProgram = programs[(program + 1) % programs.length];
    const currentHour = String(19 + (index % 4)).padStart(2, "0");
    const nextHour = String(20 + (index % 4)).padStart(2, "0");
    const slug = id.replace(/^channel-/, "");

    return {
      id,
      slug,
      name,
      title: name,
      shortCode,
      category,
      isLive: true,
      isDemoChannel: true,
      isPremium: PREMIUM_CHANNEL_IDS.has(id),
      nowPlaying,
      nextProgram: `${nextProgram} · ${nextHour}:00`,
      schedule: [
        { time: `${currentHour}:00`, title: nowPlaying, live: true },
        { time: `${nextHour}:00`, title: nextProgram, live: false },
      ],
      viewers: "Demo Feed",
      type: "channel",
      videoUrl: "",
      artTheme: {
        primary,
        secondary: "#FFFFFF",
        bg: "#101014",
        motif,
      },
    };
  }
);

export const CHANNELS = applyFixtureArtwork(CHANNELS_WITH_PROGRAMS, LIVE_TV_ARTWORK);
