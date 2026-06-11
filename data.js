// ============================================================
//  2026 World Cup Sweepstake — CONFIG
//  Live results come from the ESPN public API; nothing here
//  needs editing during the tournament.
// ============================================================

// ---- Participants and their drawn teams (from the draw, 11 Jun 2026) ----
const PARTICIPANTS = [
  { name: "Michael", teams: ["Argentina", "Japan", "Croatia", "Ghana", "South Africa", "Haiti"] },
  { name: "Alan A",  teams: ["France", "Norway", "Ecuador", "Czechia", "Tunisia", "Iraq"] },
  { name: "David",   teams: ["Spain", "Morocco", "Mexico", "Scotland", "Australia", "Uzbekistan"] },
  { name: "Alan J",  teams: ["England", "Colombia", "Sweden", "Egypt", "Panama", "New Zealand"] },
  { name: "Anthony", teams: ["Brazil", "Belgium", "Canada", "Algeria", "Bosnia and Herzegovina", "Cape Verde"] },
  { name: "Gary",    teams: ["Germany", "Switzerland", "Austria", "South Korea", "Congo DR", "Curaçao"] },
  { name: "Adam",    teams: ["Netherlands", "USA", "Senegal", "Paraguay", "Iran", "Qatar"] },
  { name: "Sam",     teams: ["Portugal", "Uruguay", "Türkiye", "Côte d'Ivoire", "Saudi Arabia", "Jordan"] },
];

// ---- Points awarded for the furthest stage a team reaches ----
const POINTS = { group: 0, r32: 1, r16: 2, qf: 4, sf: 6, final: 8, champion: 12 };

// ---- Emergency manual overrides ----
// Normally leave empty — the API drives everything. If the API ever reports
// something wrong, force a team's status here and it wins over the API:
//   "Team": "r16"        -> alive, reached that stage
//   "Team": "out:group"  -> eliminated at that stage
const OVERRIDES = {};

// ============================================================
//  Reference data — no need to touch
// ============================================================

// ESPN scoreboard API (free, no key, CORS-enabled)
const API_URL =
  "https://site.api.espn.com/apis/site/v2/sports/soccer/fifa.world/scoreboard" +
  "?dates=20260611-20260719&limit=400";

// Where our team names differ from ESPN displayName (all others identical)
const ESPN_NAME = {
  "Bosnia and Herzegovina": "Bosnia-Herzegovina",
  "Côte d'Ivoire": "Ivory Coast",
  "USA": "United States",
};

// ESPN season.slug -> our stage key ("3rd-place-match" deliberately ignored)
const SLUG_TO_STAGE = {
  "group-stage": "group",
  "round-of-32": "r32",
  "round-of-16": "r16",
  "quarterfinals": "qf",
  "semifinals": "sf",
  "final": "final",
};

const STAGE_ORDER = ["group", "r32", "r16", "qf", "sf", "final", "champion"];
const STAGE_LABELS = {
  group: "Group Stage", r32: "Round of 32", r16: "Round of 16",
  qf: "Quarter-final", sf: "Semi-final", final: "Final", champion: "Champion",
};

// Tier per team (1 = favourites … 6 = minnows), used for colour coding
const TEAM_TIER = {
  "Spain": 1, "France": 1, "England": 1, "Portugal": 1, "Argentina": 1, "Brazil": 1, "Germany": 1, "Netherlands": 1,
  "Norway": 2, "Belgium": 2, "Colombia": 2, "Morocco": 2, "USA": 2, "Switzerland": 2, "Uruguay": 2, "Japan": 2,
  "Mexico": 3, "Ecuador": 3, "Türkiye": 3, "Croatia": 3, "Senegal": 3, "Sweden": 3, "Austria": 3, "Canada": 3,
  "Scotland": 4, "Côte d'Ivoire": 4, "Czechia": 4, "Paraguay": 4, "Egypt": 4, "Ghana": 4, "Algeria": 4, "South Korea": 4,
  "Bosnia and Herzegovina": 5, "Tunisia": 5, "Australia": 5, "Iran": 5, "Congo DR": 5, "Saudi Arabia": 5, "South Africa": 5, "Panama": 5,
  "Cape Verde": 6, "Qatar": 6, "Uzbekistan": 6, "New Zealand": 6, "Iraq": 6, "Jordan": 6, "Curaçao": 6, "Haiti": 6,
};

const TEAM_FLAG = {
  "Argentina": "🇦🇷", "Japan": "🇯🇵", "Croatia": "🇭🇷", "Ghana": "🇬🇭", "South Africa": "🇿🇦", "Haiti": "🇭🇹",
  "France": "🇫🇷", "Norway": "🇳🇴", "Ecuador": "🇪🇨", "Czechia": "🇨🇿", "Tunisia": "🇹🇳", "Iraq": "🇮🇶",
  "Spain": "🇪🇸", "Morocco": "🇲🇦", "Mexico": "🇲🇽", "Scotland": "🏴󠁧󠁢󠁳󠁣󠁴󠁿", "Australia": "🇦🇺", "Uzbekistan": "🇺🇿",
  "England": "🏴󠁧󠁢󠁥󠁮󠁧󠁿", "Colombia": "🇨🇴", "Sweden": "🇸🇪", "Egypt": "🇪🇬", "Panama": "🇵🇦", "New Zealand": "🇳🇿",
  "Brazil": "🇧🇷", "Belgium": "🇧🇪", "Canada": "🇨🇦", "Algeria": "🇩🇿", "Bosnia and Herzegovina": "🇧🇦", "Cape Verde": "🇨🇻",
  "Germany": "🇩🇪", "Switzerland": "🇨🇭", "Austria": "🇦🇹", "South Korea": "🇰🇷", "Congo DR": "🇨🇩", "Curaçao": "🇨🇼",
  "Netherlands": "🇳🇱", "USA": "🇺🇸", "Senegal": "🇸🇳", "Paraguay": "🇵🇾", "Iran": "🇮🇷", "Qatar": "🇶🇦",
  "Portugal": "🇵🇹", "Uruguay": "🇺🇾", "Türkiye": "🇹🇷", "Côte d'Ivoire": "🇨🇮", "Saudi Arabia": "🇸🇦", "Jordan": "🇯🇴",
};
