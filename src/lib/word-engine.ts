export type BotPersonaId = "classic" | "detective" | "poet" | "chaos";

export interface WordEntry {
  word: string;
  clues: string[];
  category: string;
}

export const WORD_BANK: WordEntry[] = [
  // Food & Drink
  { word: "PIZZA", clues: ["CHEESE", "SLICE", "ITALY", "OVEN", "CRUST", "TOMATO", "PEPPERONI", "ROUND", "HOT", "DELIVERY"], category: "food" },
  { word: "BANANA", clues: ["YELLOW", "PEEL", "MONKEY", "FRUIT", "CURVED", "SMOOTHIE", "TROPICAL", "SPLIT", "SWEET", "BUNCH"], category: "food" },
  { word: "COFFEE", clues: ["MORNING", "BEANS", "MUG", "HOT", "CAFFEINE", "ESPRESSO", "LATTE", "ROAST", "WAKE", "CAFE"], category: "food" },
  { word: "SUSHI", clues: ["RICE", "FISH", "JAPAN", "ROLL", "SEAWEED", "WASABI", "CHOPSTICKS", "RAW", "SOY", "SALMON"], category: "food" },
  { word: "TACO", clues: ["SHELL", "SALSA", "MEXICO", "TUESDAY", "CHEESE", "SPICY", "LIME", "CRUNCH", "GUAC", "WRAP"], category: "food" },
  { word: "CHOCOLATE", clues: ["SWEET", "COCOA", "BROWN", "BAR", "CANDY", "MELT", "DARK", "MILK", "CAKE", "FUDGE"], category: "food" },
  { word: "POPCORN", clues: ["MOVIE", "BUTTER", "KERNEL", "SALTY", "BUCKET", "SNAP", "WHITE", "SNACK", "THEATER", "CORN"], category: "food" },
  { word: "PANCAKE", clues: ["SYRUP", "STACK", "BREAKFAST", "FLAT", "BUTTER", "GRIDDLE", "MAPLE", "FLUFFY", "BATTER", "MORNING"], category: "food" },
  { word: "AVOCADO", clues: ["GREEN", "TOAST", "PIT", "GUAC", "CREAMY", "SALAD", "FRUIT", "SOFT", "MEXICO", "RIPE"], category: "food" },
  { word: "ICECREAM", clues: ["CONE", "COLD", "SCOOP", "VANILLA", "SUMMER", "MELT", "SWEET", "SUNDAE", "FROZEN", "TRUCK"], category: "food" },
  { word: "BURGER", clues: ["BUN", "GRILL", "PATTY", "FRIES", "CHEESE", "KETCHUP", "PICKLE", "DINER", "BEEF", "FAST"], category: "food" },
  { word: "DONUT", clues: ["HOLE", "GLAZE", "SPRINKLES", "SWEET", "FRIED", "BOX", "COFFEE", "RING", "PINK", "BAKERY"], category: "food" },
  { word: "APPLE", clues: ["RED", "PIE", "TREE", "CRISP", "CORE", "CIDER", "FRUIT", "DOCTOR", "ORCHARD", "GREEN"], category: "food" },
  { word: "PASTA", clues: ["NOODLE", "SAUCE", "ITALY", "BOIL", "FORK", "CHEESE", "SPAGHETTI", "GARLIC", "DINNER", "WHEAT"], category: "food" },
  { word: "WATERMELON", clues: ["SUMMER", "SEEDS", "PINK", "GREEN", "JUICY", "SLICE", "PICNIC", "SWEET", "RIND", "BIG"], category: "food" },
  { word: "CHEESE", clues: ["MOUSE", "YELLOW", "MELT", "MILK", "CHEDDAR", "SLICE", "WINE", "SWISS", "HOLES", "PIZZA"], category: "food" },
  { word: "COOKIE", clues: ["BAKE", "CHIPS", "MILK", "CRUMB", "JAR", "SWEET", "OVEN", "DOUGH", "SANTA", "SNACK"], category: "food" },
  { word: "LEMON", clues: ["SOUR", "YELLOW", "JUICE", "CITRUS", "TART", "ZEST", "DRINK", "SUMMER", "SLICE", "ACID"], category: "food" },
  { word: "HONEY", clues: ["BEE", "GOLD", "STICKY", "SWEET", "BEAR", "HIVE", "JAR", "TEA", "NECTAR", "COMB"], category: "food" },
  { word: "BREAD", clues: ["LOAF", "TOAST", "SLICE", "CRUST", "BAKE", "FLOUR", "BUTTER", "SANDWICH", "YEAST", "WARM"], category: "food" },

  // Animals
  { word: "SHARK", clues: ["OCEAN", "FIN", "TEETH", "JAWS", "SWIM", "PREDATOR", "GRAY", "BITE", "SEA", "DANGER"], category: "animal" },
  { word: "PENGUIN", clues: ["ICE", "TUXEDO", "WADDLE", "COLD", "BIRD", "SNOW", "SWIM", "BLACK", "WHITE", "ANTARCTICA"], category: "animal" },
  { word: "ELEPHANT", clues: ["TRUNK", "GRAY", "BIG", "TUSK", "EARS", "SAFARI", "MEMORY", "HEAVY", "AFRICA", "HERD"], category: "animal" },
  { word: "OCTOPUS", clues: ["EIGHT", "INK", "TENTACLE", "OCEAN", "SMART", "SUCKER", "SEA", "ARMS", "CAMO", "SOFT"], category: "animal" },
  { word: "GIRAFFE", clues: ["TALL", "NECK", "SPOTS", "LEAVES", "SAFARI", "YELLOW", "AFRICA", "TREE", "LONG", "ZOO"], category: "animal" },
  { word: "DOLPHIN", clues: ["SMART", "OCEAN", "JUMP", "CLICK", "POD", "SWIM", "FRIENDLY", "FIN", "BLUE", "WAVE"], category: "animal" },
  { word: "BUTTERFLY", clues: ["WINGS", "COCOON", "COLOR", "FLUTTER", "FLOWER", "MONARCH", "INSECT", "NECTAR", "SPRING", "PRETTY"], category: "animal" },
  { word: "OWL", clues: ["NIGHT", "HOOT", "WISE", "FEATHER", "EYES", "TREE", "BIRD", "SILENT", "TURN", "MOON"], category: "animal" },
  { word: "DOG", clues: ["BARK", "LOYAL", "TAIL", "PET", "FETCH", "BONE", "PUPPY", "PAW", "WALK", "FRIEND"], category: "animal" },
  { word: "CAT", clues: ["MEOW", "PURR", "WHISKER", "NAP", "CLAW", "PET", "YARN", "FELINE", "KITTEN", "MOUSE"], category: "animal" },
  { word: "KANGAROO", clues: ["POUCH", "JUMP", "AUSTRALIA", "HOP", "TAIL", "BOX", "JOEY", "FAST", "OUTBACK", "LEGS"], category: "animal" },
  { word: "FLAMINGO", clues: ["PINK", "LEG", "TROPICAL", "BIRD", "STAND", "LAWN", "FEATHER", "NECK", "WATER", "BEAK"], category: "animal" },
  { word: "CHAMELEON", clues: ["COLOR", "BLEND", "LIZARD", "TONGUE", "EYES", "CAMO", "TREE", "GREEN", "CHANGE", "TAIL"], category: "animal" },
  { word: "BEAR", clues: ["HONEY", "CAVE", "FUR", "SLEEP", "FOREST", "CLAW", "BIG", "GRIZZLY", "WINTER", "SALMON"], category: "animal" },
  { word: "BEE", clues: ["HONEY", "STING", "BUZZ", "YELLOW", "HIVE", "FLOWER", "POLLEN", "QUEEN", "STRIPE", "WING"], category: "animal" },
  { word: "FROG", clues: ["GREEN", "HOP", "POND", "RIBBIT", "LILY", "SLIMY", "TONGUE", "PRINCE", "TADPOLE", "JUMP"], category: "animal" },
  { word: "LION", clues: ["MANE", "ROAR", "KING", "SAFARI", "PRIDE", "GOLD", "CAT", "AFRICA", "WILD", "HUNTER"], category: "animal" },
  { word: "WHALE", clues: ["HUGE", "OCEAN", "SPOUT", "SONG", "BLUE", "TAIL", "DEEP", "SEA", "MAMMAL", "POD"], category: "animal" },
  { word: "TURTLE", clues: ["SHELL", "SLOW", "GREEN", "POND", "SEA", "REPTILE", "HIDE", "OLD", "SWIM", "SAND"], category: "animal" },
  { word: "DRAGON", clues: ["FIRE", "WINGS", "SCALES", "MYTH", "GOLD", "FLY", "CASTLE", "BREATH", "TAIL", "FANTASY"], category: "animal" },

  // Nature & Space
  { word: "VOLCANO", clues: ["LAVA", "ERUPT", "ASH", "HOT", "MOUNTAIN", "MAGMA", "SMOKE", "ISLAND", "RED", "BOOM"], category: "nature" },
  { word: "RAINBOW", clues: ["COLORS", "RAIN", "SUN", "ARC", "SKY", "GOLD", "BRIDGE", "STORM", "BRIGHT", "SEVEN"], category: "nature" },
  { word: "MOON", clues: ["NIGHT", "CRATER", "TIDE", "SILVER", "FULL", "ORBIT", "SPACE", "WOLF", "CHEESE", "GLOW"], category: "nature" },
  { word: "SUN", clues: ["HOT", "BRIGHT", "DAY", "STAR", "YELLOW", "LIGHT", "WARM", "BEACH", "RAY", "SKY"], category: "nature" },
  { word: "OCEAN", clues: ["BLUE", "WAVE", "SALT", "DEEP", "FISH", "BEACH", "WATER", "TIDE", "SHIP", "VAST"], category: "nature" },
  { word: "TORNADO", clues: ["SPIN", "WIND", "FUNNEL", "STORM", "TWIST", "SKY", "DANGER", "CLOUD", "FAST", "AIR"], category: "nature" },
  { word: "SNOWMAN", clues: ["WINTER", "CARROT", "COLD", "WHITE", "SCARF", "MELT", "COAL", "THREE", "FROST", "YARD"], category: "nature" },
  { word: "CACTUS", clues: ["DESERT", "SPIKE", "GREEN", "DRY", "NEEDLE", "PRICK", "PLANT", "HOT", "SAND", "WATER"], category: "nature" },
  { word: "LIGHTNING", clues: ["BOLT", "STORM", "FLASH", "THUNDER", "BRIGHT", "SKY", "ZAP", "FAST", "ELECTRIC", "CLOUD"], category: "nature" },
  { word: "ISLAND", clues: ["SAND", "PALM", "WATER", "BEACH", "TROPICAL", "BOAT", "ALONE", "OCEAN", "PARADISE", "COAST"], category: "nature" },
  { word: "FOREST", clues: ["TREES", "GREEN", "WOODS", "TRAIL", "DEER", "LEAF", "NATURE", "CAMP", "SHADE", "WILD"], category: "nature" },
  { word: "COMET", clues: ["TAIL", "SPACE", "ICE", "STAR", "STREAK", "ORBIT", "NIGHT", "BRIGHT", "FAST", "SKY"], category: "nature" },

  // Objects & Everyday
  { word: "UMBRELLA", clues: ["RAIN", "OPEN", "DRY", "HANDLE", "STORM", "SHADE", "WET", "CANOPY", "WIND", "CARRY"], category: "object" },
  { word: "GUITAR", clues: ["STRINGS", "MUSIC", "STRUM", "ROCK", "PICK", "WOOD", "CHORD", "BAND", "ACOUSTIC", "PLAY"], category: "object" },
  { word: "CAMERA", clues: ["PHOTO", "LENS", "FLASH", "CLICK", "SMILE", "SNAP", "PICTURE", "MEMORY", "FOCUS", "FILM"], category: "object" },
  { word: "CLOCK", clues: ["TIME", "HANDS", "TICK", "HOUR", "ALARM", "WALL", "WATCH", "ROUND", "MINUTE", "CHIME"], category: "object" },
  { word: "BICYCLE", clues: ["PEDAL", "WHEELS", "TWO", "RIDE", "CHAIN", "HELMET", "HANDLE", "BELL", "PARK", "FAST"], category: "object" },
  { word: "COMPASS", clues: ["NORTH", "NEEDLE", "MAP", "DIRECTION", "MAGNET", "HIKE", "LOST", "SOUTH", "EXPLORE", "GUIDE"], category: "object" },
  { word: "MIRROR", clues: ["REFLECT", "GLASS", "LOOK", "FACE", "WALL", "SHINY", "IMAGE", "BATH", "SILVER", "CLEAR"], category: "object" },
  { word: "CANDLE", clues: ["WAX", "FLAME", "WICK", "LIGHT", "BIRTHDAY", "MELT", "SCENT", "WISH", "GLOW", "BLOW"], category: "object" },
  { word: "KEY", clues: ["LOCK", "DOOR", "METAL", "OPEN", "RING", "TURN", "SECRET", "HOUSE", "CAR", "POCKET"], category: "object" },
  { word: "BOOK", clues: ["PAGES", "READ", "STORY", "COVER", "LIBRARY", "CHAPTER", "WORDS", "NOVEL", "PAPER", "SHELF"], category: "object" },
  { word: "PILLOW", clues: ["SOFT", "SLEEP", "BED", "HEAD", "FLUFFY", "DREAM", "COUCH", "FEATHER", "REST", "FIGHT"], category: "object" },
  { word: "BACKPACK", clues: ["STRAPS", "SCHOOL", "BAG", "HIKE", "ZIPPER", "CARRY", "BOOKS", "TRAVEL", "SHOULDER", "PACK"], category: "object" },
  { word: "TELESCOPE", clues: ["STARS", "LENS", "SPACE", "NIGHT", "ZOOM", "LOOK", "PLANET", "MOON", "SKY", "FAR"], category: "object" },
  { word: "ANCHOR", clues: ["SHIP", "HEAVY", "METAL", "SEA", "STOP", "CHAIN", "BOAT", "DROP", "OCEAN", "HOLD"], category: "object" },
  { word: "BALLOON", clues: ["FLOAT", "PARTY", "AIR", "POP", "HELIUM", "STRING", "COLOR", "ROUND", "FLY", "BIRTHDAY"], category: "object" },
  { word: "HAMMOCK", clues: ["SWING", "TREES", "NAP", "RELAX", "BEACH", "ROPE", "SUMMER", "HANG", "LAZY", "NET"], category: "object" },
  { word: "LANTERN", clues: ["GLOW", "CAMP", "LIGHT", "NIGHT", "HANDLE", "DARK", "PAPER", "FLAME", "CARRY", "WARM"], category: "object" },
  { word: "ROBOT", clues: ["METAL", "BEEP", "CODE", "FUTURE", "BOT", "MACHINE", "WIRE", "SMART", "GEAR", "AI"], category: "object" },

  // Places & Activities
  { word: "BEACH", clues: ["SAND", "OCEAN", "SUN", "TOWEL", "WAVE", "SHELL", "SUMMER", "SWIM", "COAST", "SURF"], category: "place" },
  { word: "CASTLE", clues: ["KING", "MOAT", "TOWER", "STONE", "KNIGHT", "QUEEN", "ROYAL", "DRAGON", "WALL", "OLD"], category: "place" },
  { word: "CARNIVAL", clues: ["RIDES", "FERRIS", "GAMES", "PRIZE", "TICKET", "LIGHTS", "FUN", "CANDY", "CLOWN", "TENT"], category: "place" },
  { word: "LIBRARY", clues: ["QUIET", "BOOKS", "READ", "SHELF", "STUDY", "CARD", "BORROW", "DESK", "SILENT", "STORY"], category: "place" },
  { word: "CAMPING", clues: ["TENT", "FIRE", "WOODS", "STARS", "SMORE", "HIKE", "BAG", "NATURE", "NIGHT", "LAKE"], category: "activity" },
  { word: "PIRATE", clues: ["SHIP", "GOLD", "PATCH", "MAP", "SEA", "PARROT", "TREASURE", "HOOK", "FLAG", "SWORD"], category: "character" },
  { word: "WIZARD", clues: ["MAGIC", "WAND", "HAT", "SPELL", "BEARD", "ROBE", "POTION", "STAFF", "OWL", "FANTASY"], category: "character" },
  { word: "ASTRONAUT", clues: ["SPACE", "MOON", "SUIT", "ROCKET", "FLOAT", "HELMET", "STARS", "ORBIT", "NASA", "GRAVITY"], category: "character" },
  { word: "NINJA", clues: ["STEALTH", "BLACK", "FAST", "SWORD", "SILENT", "SHADOW", "MASK", "JUMP", "STAR", "SECRET"], category: "character" },
  { word: "DETECTIVE", clues: ["CLUE", "MYSTERY", "SOLVE", "GLASS", "CASE", "HAT", "CRIME", "SEARCH", "TRUTH", "TRAIL"], category: "character" },
  { word: "VAMPIRE", clues: ["FANGS", "NIGHT", "BAT", "CAPE", "BLOOD", "GARLIC", "DARK", "BITE", "CASTLE", "MOON"], category: "character" },
  { word: "MERMAID", clues: ["TAIL", "OCEAN", "SONG", "SCALES", "SEA", "SWIM", "SHELL", "MYTH", "HAIR", "WATER"], category: "character" },
  { word: "CIRCUS", clues: ["TENT", "CLOWN", "LION", "JUGGLE", "TRAPEZE", "RING", "SHOW", "ACROBAT", "POPCORN", "FUN"], category: "place" },
  { word: "MUSEUM", clues: ["ART", "OLD", "FOSSIL", "GALLERY", "HISTORY", "STATUE", "TOUR", "PAINT", "QUIET", "EXHIBIT"], category: "place" },
  { word: "SUBMARINE", clues: ["DEEP", "OCEAN", "UNDER", "PERISCOPE", "DIVE", "METAL", "SEA", "SONAR", "CREW", "YELLOW"], category: "object" },
  { word: "ROCKET", clues: ["SPACE", "LAUNCH", "FIRE", "FAST", "MOON", "COUNT", "BLAST", "SKY", "SHIP", "ORBIT"], category: "object" },
  { word: "TREASURE", clues: ["GOLD", "CHEST", "MAP", "PIRATE", "GEMS", "BURY", "SECRET", "COIN", "HUNT", "ISLAND"], category: "object" },
  { word: "FIREWORKS", clues: ["SKY", "BOOM", "SPARK", "NIGHT", "COLOR", "PARTY", "FLASH", "LOUD", "JULY", "BRIGHT"], category: "activity" },
  { word: "SURFING", clues: ["WAVE", "BOARD", "OCEAN", "BEACH", "RIDE", "WATER", "BALANCE", "SUMMER", "COAST", "SALT"], category: "activity" },
  { word: "KARAOKE", clues: ["SING", "MIC", "SONG", "STAGE", "LYRICS", "PARTY", "MUSIC", "LOUD", "FUN", "BAR"], category: "activity" },
];

// Large everyday clue dictionary for collaborative letter-by-letter building
const EXTRA_CLUE_WORDS: string[] = [
  "AIR", "ACE", "ACT", "AGE", "ANT", "APE", "ARC", "ARM", "ART", "ASH", "AXE",
  "BAD", "BAG", "BAR", "BAT", "BAY", "BED", "BEE", "BIG", "BIN", "BIT", "BOW", "BOX", "BOY", "BUG", "BUN", "BUS",
  "CAB", "CAN", "CAP", "CAR", "CAT", "COB", "COD", "COG", "COP", "COT", "COW", "CRY", "CUB", "CUP", "CUT",
  "DAB", "DAD", "DAM", "DAY", "DEN", "DEW", "DIG", "DIM", "DIP", "DOG", "DOT", "DRY", "DUB", "DUG", "DUO",
  "EAR", "EAT", "EEL", "EGG", "ELF", "ELK", "ELM", "END", "ERA", "EVE", "EYE",
  "FAN", "FAR", "FAT", "FED", "FEE", "FEW", "FIG", "FIN", "FIR", "FIT", "FIX", "FLY", "FOG", "FOX", "FRY", "FUN", "FUR",
  "GAB", "GAG", "GAP", "GAS", "GEL", "GEM", "GET", "GIG", "GIN", "GOD", "GOT", "GUM", "GUT", "GUY", "GYM",
  "HAD", "HAM", "HAS", "HAT", "HAY", "HEM", "HEN", "HER", "HEX", "HID", "HIP", "HIT", "HOB", "HOG", "HOP", "HOT", "HOW", "HUB", "HUE", "HUG", "HUM", "HUT",
  "ICE", "ICY", "ILL", "IMP", "INK", "INN", "ION", "IRE", "IRK", "IVY",
  "JAB", "JAG", "JAM", "JAR", "JAW", "JAY", "JET", "JIG", "JOB", "JOG", "JOT", "JOY", "JUG", "JUT",
  "KEG", "KEN", "KEY", "KID", "KIN", "KIT",
  "LAB", "LAC", "LAD", "LAG", "LAP", "LAW", "LAX", "LAY", "LEA", "LED", "LEG", "LET", "LID", "LIE", "LIP", "LIT", "LOB", "LOG", "LOP", "LOT", "LOW", "LUG", "LYE",
  "MAD", "MAN", "MAP", "MAR", "MAT", "MAW", "MAX", "MAY", "MEN", "MET", "MEW", "MID", "MIX", "MOB", "MOD", "MOM", "MOP", "MOW", "MUD", "MUG", "MUM",
  "NAB", "NAG", "NAP", "NAY", "NET", "NEW", "NIB", "NIL", "NIP", "NIT", "NOD", "NOR", "NOT", "NOW", "NUB", "NUN", "NUT",
  "OAF", "OAK", "OAR", "OAT", "ODD", "ODE", "OFF", "OFT", "OHM", "OIL", "OLD", "ONE", "OPT", "ORB", "ORE", "OUR", "OUT", "OVA", "OWE", "OWL", "OWN",
  "PAD", "PAL", "PAN", "PAP", "PAR", "PAT", "PAW", "PAY", "PEA", "PEG", "PEN", "PEP", "PER", "PET", "PEW", "PIE", "PIG", "PIN", "PIT", "PLY", "POD", "POP", "POT", "POW", "PRO", "PRY", "PUB", "PUG", "PUN", "PUP", "PUS", "PUT",
  "RAD", "RAG", "RAM", "RAN", "RAP", "RAT", "RAW", "RAY", "RED", "REF", "REP", "RIB", "RID", "RIG", "RIM", "RIP", "ROB", "ROD", "ROE", "ROT", "ROW", "RUB", "RUG", "RUM", "RUN", "RUT", "RYE",
  "SAC", "SAD", "SAG", "SAP", "SAT", "SAW", "SAX", "SAY", "SEA", "SEE", "SET", "SEW", "SHE", "SHY", "SIN", "SIP", "SIR", "SIS", "SIT", "SIX", "SKI", "SKY", "SLY", "SOB", "SOD", "SON", "SOP", "SOT", "SOW", "SOX", "SOY", "SPA", "SPY", "STY", "SUB", "SUE", "SUM", "SUN", "SUP",
  "TAB", "TAD", "TAG", "TAN", "TAP", "TAR", "TAT", "TAX", "TEA", "TED", "TEE", "TEN", "THE", "THY", "TIC", "TIE", "TIN", "TIP", "TOE", "TOG", "TOM", "TON", "TOO", "TOP", "TOT", "TOW", "TOY", "TRY", "TUB", "TUG", "TWO",
  "URN", "USE",
  "VAN", "VAT", "VET", "VEX", "VIA", "VIE", "VOW",
  "WAD", "WAG", "WAN", "WAR", "WAS", "WAX", "WAY", "WEB", "WED", "WEE", "WET", "WHO", "WHY", "WIG", "WIN", "WIT", "WOE", "WOK", "WON", "WOO", "WOW", "WRY",
  "YAK", "YAM", "YAP", "YAW", "YEA", "YEN", "YEP", "YES", "YET", "YEW", "YIN", "YIP", "YOU", "YOW",
  "ZAP", "ZED", "ZEE", "ZEN", "ZIG", "ZIP", "ZIT", "ZOO",
  // Common 4-8 letter clue words
  "ACID", "ACORN", "ALIVE", "ALOHA", "AMBER", "ANGEL", "ANGRY", "ANIMAL", "ANKLE", "APRIL", "ARENA", "ARROW", "ATLAS", "AUDIO", "AWAKE",
  "BACON", "BADGE", "BAKER", "BALL", "BAND", "BANK", "BARK", "BARN", "BASE", "BASS", "BATH", "BEAD", "BEAK", "BEAM", "BEAN", "BEAR", "BEAT", "BELL", "BELT", "BEND", "BERRY", "BEST", "BIKE", "BILL", "BIRD", "BITE", "BLACK", "BLADE", "BLAZE", "BLIND", "BLINK", "BLOCK", "BLOOM", "BLOW", "BLUE", "BLUR", "BOARD", "BOAT", "BODY", "BOIL", "BOLD", "BOLT", "BOMB", "BOND", "BONE", "BOOK", "BOOM", "BOOT", "BOSS", "BOTH", "BOWL", "BOXER", "BRAIN", "BRAKE", "BRAND", "BRASS", "BRAVE", "BREAD", "BREAK", "BRICK", "BRIDE", "BRIEF", "BRING", "BROAD", "BROOM", "BROWN", "BRUSH", "BUBBLE", "BUCK", "BUILD", "BULB", "BULL", "BUMP", "BUNCH", "BUNNY", "BURN", "BURST", "BUSH", "BUSY", "BUZZ",
  "CABIN", "CABLE", "CAGE", "CAKE", "CALM", "CAMEL", "CAMP", "CANAL", "CANDY", "CANE", "CANOE", "CAPE", "CARD", "CARE", "CARGO", "CARP", "CARRY", "CART", "CARVE", "CASE", "CASH", "CAST", "CATCH", "CAVE", "CEDAR", "CELL", "CHAIN", "CHAIR", "CHALK", "CHAMP", "CHARM", "CHART", "CHASE", "CHEAP", "CHECK", "CHEEK", "CHEER", "CHEF", "CHESS", "CHEST", "CHICK", "CHIEF", "CHILD", "CHILI", "CHILL", "CHIME", "CHIN", "CHIP", "CHOIR", "CHOP", "CHORD", "CIDER", "CIGAR", "CINCH", "CITY", "CLAM", "CLAMP", "CLAN", "CLAP", "CLASH", "CLASP", "CLASS", "CLAW", "CLAY", "CLEAN", "CLEAR", "CLICK", "CLIFF", "CLIMB", "CLING", "CLIP", "CLOAK", "CLOCK", "CLONE", "CLOSE", "CLOTH", "CLOUD", "CLOVE", "CLOWN", "CLUB", "CLUE", "COACH", "COAL", "COAST", "COAT", "COBRA", "COCOA", "CODE", "COIL", "COIN", "COLD", "COLT", "COMB", "COME", "COMIC", "CONE", "COOK", "COOL", "COOP", "COPE", "COPY", "CORAL", "CORD", "CORE", "CORK", "CORN", "COST", "COSY", "COUCH", "COUGH", "COUNT", "COURT", "COVER", "COZY", "CRAB", "CRACK", "CRAFT", "CRAMP", "CRANE", "CRANK", "CRASH", "CRATE", "CRAVE", "CRAWL", "CRAZE", "CREAK", "CREAM", "CREEK", "CREEP", "CREST", "CREW", "CRIB", "CRIME", "CRISP", "CROAK", "CROP", "CROSS", "CROW", "CROWD", "CROWN", "CRUDE", "CRUEL", "CRUMB", "CRUSH", "CRUST", "CUBE", "CUFF", "CUPID", "CURB", "CURE", "CURL", "CURRY", "CURSE", "CURVE", "CUTE", "CYCLE",
  "DAILY", "DAIRY", "DAISY", "DANCE", "DANDY", "DARE", "DARK", "DART", "DASH", "DATA", "DATE", "DAWN", "DEAD", "DEAF", "DEAL", "DEAN", "DEAR", "DEBT", "DECK", "DEED", "DEEP", "DEER", "DELI", "DELTA", "DEMO", "DENIM", "DENSE", "DENT", "DESK", "DIAL", "DICE", "DIET", "DIME", "DINE", "DING", "DIRE", "DIRT", "DISC", "DISH", "DISK", "DITCH", "DIVE", "DIZZY", "DOCK", "DODGE", "DOLL", "DOME", "DONE", "DONOR", "DOOM", "DOOR", "DOPE", "DOSE", "DOUGH", "DOVE", "DOWN", "DOZE", "DOZEN", "DRAFT", "DRAG", "DRAIN", "DRAKE", "DRAMA", "DRAPE", "DRAW", "DREAD", "DREAM", "DRESS", "DRIED", "DRIFT", "DRILL", "DRINK", "DRIP", "DRIVE", "DRONE", "DROOL", "DROOP", "DROP", "DROWN", "DRUG", "DRUM", "DRUNK", "DUCK", "DUCT", "DUDE", "DUEL", "DUET", "DUKE", "DULL", "DUMB", "DUMP", "DUNE", "DUNK", "DUSK", "DUST", "DUTY", "DWARF", "DWELL",
  "EAGER", "EAGLE", "EARLY", "EARN", "EARTH", "EASE", "EAST", "EASY", "ECHO", "EDGE", "EDGY", "EDIT", "EERIE", "EIGHT", "ELBOW", "ELDER", "ELECT", "ELITE", "ELUDE", "EMAIL", "EMBER", "EMPTY", "ENACT", "ENEMY", "ENJOY", "ENTER", "ENTRY", "ENVOY", "ENVY", "EPIC", "EQUAL", "EQUIP", "ERASE", "ERECT", "ERODE", "ERROR", "ERUPT", "ESSAY", "ETHER", "ETHIC", "EVADE", "EVEN", "EVENT", "EVERY", "EVICT", "EVIL", "EVOKE", "EXACT", "EXALT", "EXAM", "EXCEL", "EXERT", "EXILE", "EXIST", "EXIT", "EXPAT", "EXPEL", "EXTRA", "EXUDE", "EXULT",
  "FABLE", "FACE", "FACET", "FACT", "FADE", "FAIL", "FAINT", "FAIR", "FAIRY", "FAITH", "FAKE", "FALL", "FALSE", "FAME", "FANCY", "FANG", "FARCE", "FARE", "FARM", "FAST", "FATAL", "FATE", "FATTY", "FAULT", "FAUNA", "FAVOR", "FAWN", "FEAR", "FEAST", "FEAT", "FEED", "FEEL", "FEIGN", "FEINT", "FELLA", "FELON", "FELT", "FEMUR", "FENCE", "FEND", "FERAL", "FERN", "FERRY", "FETCH", "FETID", "FEUD", "FEVER", "FIBER", "FICUS", "FIELD", "FIEND", "FIERY", "FIFTH", "FIFTY", "FIGHT", "FILE", "FILET", "FILL", "FILM", "FILTH", "FINAL", "FINCH", "FIND", "FINE", "FIRE", "FIRM", "FIRST", "FISH", "FIST", "FIVE", "FIZZ", "FLACK", "FLAG", "FLAIR", "FLAKE", "FLAKY", "FLAME", "FLANK", "FLAP", "FLARE", "FLASH", "FLASK", "FLAT", "FLAW", "FLEA", "FLECK", "FLEE", "FLEET", "FLESH", "FLEX", "FLICK", "FLIER", "FLING", "FLINT", "FLIP", "FLIRT", "FLOAT", "FLOCK", "FLOG", "FLOOD", "FLOOR", "FLOP", "FLORA", "FLOSS", "FLOUR", "FLOUT", "FLOW", "FLOWN", "FLUFF", "FLUID", "FLUKE", "FLUME", "FLUNG", "FLUNK", "FLUSH", "FLUTE", "FLUX", "FOAL", "FOAM", "FOCAL", "FOCUS", "FOGGY", "FOIL", "FOLD", "FOLK", "FOND", "FONT", "FOOD", "FOOL", "FOOT", "FORAY", "FORCE", "FORD", "FORE", "FORGE", "FORGO", "FORK", "FORM", "FORT", "FORTE", "FORTH", "FORTY", "FORUM", "FOSSIL", "FOUL", "FOUND", "FOUNT", "FOUR", "FOWL", "FOXY", "FOYER", "FRAIL", "FRAME", "FRANK", "FRAUD", "FRAY", "FREAK", "FREE", "FREED", "FRESH", "FRIAR", "FRIED", "FRIES", "FRILL", "FRISK", "FRITZ", "FROCK", "FROG", "FROM", "FROND", "FRONT", "FROST", "FROTH", "FROWN", "FROZE", "FRUIT", "FRUMP", "FRYER", "FUDGE", "FUEL", "FUGUE", "FULL", "FULLY", "FUME", "FUNDS", "FUNGI", "FUNK", "FUNKY", "FUNNY", "FUROR", "FURRY", "FURY", "FUSE", "FUSS", "FUSSY", "FUSTY", "FUZE", "FUZZ", "FUZZY",
  "GAFFE", "GAILY", "GAIN", "GAIT", "GALA", "GALE", "GALL", "GAME", "GAMER", "GAMMA", "GAMUT", "GANG", "GAPE", "GARB", "GASH", "GASP", "GATE", "GAUDY", "GAUGE", "GAUNT", "GAUZE", "GAVEL", "GAWK", "GAZE", "GEAR", "GECKO", "GEEK", "GEEKY", "GEESE", "GENIE", "GENRE", "GENT", "GERM", "GHOST", "GHOUL", "GIANT", "GIDDY", "GIFT", "GILD", "GILL", "GILT", "GIMME", "GIPSY", "GIRD", "GIRL", "GIRTH", "GIST", "GIVE", "GIVEN", "GIVER", "GIZMO", "GLAD", "GLADE", "GLAM", "GLAND", "GLARE", "GLASS", "GLAZE", "GLEAM", "GLEAN", "GLEE", "GLEN", "GLIB", "GLIDE", "GLINT", "GLITZ", "GLOAT", "GLOB", "GLOBE", "GLOOM", "GLORY", "GLOSS", "GLOVE", "GLOW", "GLUE", "GLUM", "GLUT", "GLYPH", "GNAR", "GNASH", "GNAT", "GNAW", "GNOME", "GOAD", "GOAL", "GOAT", "GOBI", "GODLY", "GOER", "GOING", "GOLD", "GOLF", "GOLLY", "GONAD", "GONE", "GONG", "GOOD", "GOODY", "GOOEY", "GOOF", "GOOFY", "GOON", "GOOP", "GOOSE", "GORE", "GORGE", "GORY", "GOSH", "GOTH", "GOUGE", "GOURD", "GOUT", "GOWN", "GRAB", "GRACE", "GRADE", "GRAFT", "GRAIL", "GRAIN", "GRAM", "GRAND", "GRANT", "GRAPE", "GRAPH", "GRASP", "GRASS", "GRATE", "GRAVE", "GRAVY", "GRAY", "GRAZE", "GREAT", "GREED", "GREEK", "GREEN", "GREET", "GREY", "GRID", "GRIEF", "GRILL", "GRIM", "GRIME", "GRIMY", "GRIN", "GRIND", "GRIP", "GRIPE", "GRIT", "GRITS", "GROAN", "GROAT", "GROG", "GROIN", "GROOM", "GROPE", "GROSS", "GROUP", "GROUT", "GROVE", "GROW", "GROWL", "GROWN", "GRUB", "GRUEL", "GRUFF", "GRUMP", "GRUNT", "GUANO", "GUARD", "GUAVA", "GUESS", "GUEST", "GUIDE", "GUILD", "GUILE", "GUILT", "GUISE", "GULAG", "GULCH", "GULF", "GULL", "GULLY", "GULP", "GUMBO", "GUMMY", "GUNK", "GUPPY", "GURU", "GUSH", "GUSHY", "GUST", "GUSTO", "GUSTY", "GUTSY", "GYPSY", "GYRO",
  "HABIT", "HACK", "HAIL", "HAIR", "HAIRY", "HAKE", "HALE", "HALF", "HALL", "HALO", "HALT", "HALVE", "HAND", "HANDY", "HANG", "HANK", "HAP", "HAPPY", "HARD", "HARDY", "HARE", "HARK", "HARM", "HARP", "HARPY", "HARRY", "HARSH", "HASH", "HASP", "HASTE", "HASTY", "HATCH", "HATE", "HATER", "HAUL", "HAUNT", "HAUTE", "HAVE", "HAVEN", "HAVOC", "HAWK", "HAZE", "HAZEL", "HAZY", "HEAD", "HEADY", "HEAL", "HEAP", "HEAR", "HEARD", "HEART", "HEAT", "HEATH", "HEAVE", "HEAVY", "HEDGE", "HEED", "HEEL", "HEFT", "HEFTY", "HEIR", "HEIST", "HELD", "HELIX", "HELL", "HELLO", "HELM", "HELP", "HEMP", "HENCE", "HENNA", "HERB", "HERD", "HERE", "HERO", "HERON", "HERTZ", "HEWN", "HICK", "HIDE", "HIGH", "HIKE", "HIKER", "HILL", "HILLY", "HILT", "HIND", "HINGE", "HINT", "HIPPO", "HIPPY", "HIRE", "HISS", "HITCH", "HIVE", "HOAGY", "HOAR", "HOARD", "HOARY", "HOAX", "HOBBY", "HOBO", "HOCK", "HOED", "HOIST", "HOKEY", "HOLD", "HOLE", "HOLEY", "HOLLY", "HOME", "HOMER", "HOMEY", "HOMO", "HONE", "HONEY", "HONK", "HONOR", "HOOD", "HOOF", "HOOK", "HOOP", "HOOT", "HOPE", "HORDE", "HORN", "HORNY", "HORSE", "HOSE", "HOST", "HOTEL", "HOTLY", "HOUND", "HOUR", "HOUSE", "HOVE", "HOVEL", "HOVER", "HOWDY", "HOWL", "HUBBY", "HUFF", "HUFFY", "HUGE", "HULA", "HULK", "HULL", "HUMAN", "HUMID", "HUMOR", "HUMP", "HUMPH", "HUMUS", "HUNCH", "HUNG", "HUNK", "HUNKY", "HUNT", "HURL", "HURRY", "HURT", "HUSH", "HUSK", "HUSKY", "HUSSY", "HUTCH", "HYDRA", "HYDRO", "HYENA", "HYMEN", "HYMN", "HYPE", "HYPER",
  "ICED", "ICILY", "ICING", "ICON", "IDEA", "IDEAL", "IDIOM", "IDIOT", "IDLE", "IDLER", "IDLY", "IDOL", "IDYLL", "IGLOO", "ILIAC", "IMAGE", "IMBUE", "IMPEL", "IMPLY", "INANE", "INAPT", "INBOX", "INCH", "INCUR", "INDEX", "INDIE", "INEPT", "INERT", "INFER", "INFO", "INGOT", "INLAY", "INLET", "INNER", "INPUT", "INTER", "INTO", "INTRO", "IONIC", "IRATE", "IRIS", "IRON", "IRONY", "ISLE", "ISLET", "ISSUE", "ITCH", "ITCHY", "ITEM", "IVORY",
  "JACK", "JADE", "JAIL", "JAKE", "JAMB", "JAPE", "JAUNT", "JAZZ", "JAZZY", "JEAN", "JEEP", "JEER", "JELL", "JELLO", "JELLY", "JERK", "JERKY", "JEST", "JETTY", "JEWEL", "JIBE", "JIFFY", "JILT", "JINK", "JINX", "JIVE", "JOCK", "JOEY", "JOIN", "JOINT", "JOIST", "JOKE", "JOKER", "JOKEY", "JOLLY", "JOLT", "JOSH", "JOULE", "JOUST", "JOWL", "JOWLY", "JOYED", "JUDGE", "JUDO", "JUGAL", "JUICE", "JUICY", "JUJU", "JUKE", "JULEP", "JUMBO", "JUMP", "JUMPY", "JUNCO", "JUNE", "JUNK", "JUNKY", "JUNTA", "JUNTO", "JUROR", "JURY", "JUST", "JUTE",
  "KALE", "KAPPA", "KAPUT", "KARAT", "KARMA", "KAYAK", "KAZOO", "KEBAB", "KEEL", "KEEN", "KEEP", "KELP", "KENO", "KEPT", "KERB", "KERF", "KERN", "KETCH", "KHAKI", "KICK", "KIDDO", "KIDDY", "KILN", "KILO", "KILT", "KIND", "KINDA", "KING", "KINK", "KINKY", "KIOSK", "KISS", "KITE", "KITH", "KITTY", "KIWI", "KNACK", "KNAVE", "KNEAD", "KNEE", "KNEED", "KNEEL", "KNELL", "KNELT", "KNEW", "KNIFE", "KNIT", "KNOB", "KNOCK", "KNOLL", "KNOT", "KNOW", "KNOWN", "KOALA", "KOOK", "KOOKY", "KRILL", "KUDOS", "KUDZU",
  "LABEL", "LABOR", "LACE", "LACED", "LACEY", "LACK", "LACY", "LADEN", "LADLE", "LADY", "LAGER", "LAID", "LAIN", "LAIR", "LAKE", "LAMB", "LAME", "LAMP", "LANCE", "LAND", "LANE", "LANK", "LANKY", "LAPEL", "LAPSE", "LARD", "LARGE", "LARK", "LARVA", "LASER", "LASH", "LASS", "LASSO", "LAST", "LATCH", "LATE", "LATER", "LATEX", "LATH", "LATHE", "LATTE", "LAUD", "LAUGH", "LAVA", "LAVE", "LAWN", "LAWYER", "LAYER", "LAZE", "LAZY", "LEACH", "LEAD", "LEAF", "LEAFY", "LEAK", "LEAKY", "LEAN", "LEAP", "LEAPT", "LEARN", "LEASE", "LEASH", "LEAST", "LEAVE", "LEDGE", "LEECH", "LEEK", "LEER", "LEERY", "LEFT", "LEFTY", "LEGAL", "LEGGY", "LEMON", "LEMUR", "LEND", "LENS", "LENT", "LEPER", "LESS", "LEST", "LEVEL", "LEVER", "LEVY", "LEWD", "LIAR", "LIBEL", "LICE", "LICK", "LIDO", "LIED", "LIEN", "LIEU", "LIFE", "LIFT", "LIGHT", "LIKE", "LIKEN", "LILAC", "LILT", "LILY", "LIMB", "LIMBO", "LIME", "LIMEY", "LIMIT", "LIMO", "LIMP", "LIMY", "LINE", "LINED", "LINEN", "LINER", "LINGO", "LINK", "LINO", "LINT", "LINTY", "LION", "LIPID", "LIQUID", "LIRA", "LISP", "LIST", "LITE", "LITER", "LITHE", "LITRE", "LIVE", "LIVED", "LIVEN", "LIVER", "LIVID", "LLAMA", "LOAD", "LOAF", "LOAM", "LOAMY", "LOAN", "LOATH", "LOBBY", "LOBE", "LOCAL", "LOCH", "LOCK", "LOCO", "LOCUS", "LODE", "LODGE", "LOFT", "LOFTY", "LOGIC", "LOGIN", "LOGO", "LOIN", "LOLL", "LONE", "LONER", "LONG", "LOOK", "LOOM", "LOON", "LOONY", "LOOP", "LOOPY", "LOOSE", "LOOT", "LOPE", "LORD", "LORE", "LORN", "LORRY", "LOSE", "LOSER", "LOSS", "LOST", "LOTH", "LOTTO", "LOTUS", "LOUD", "LOUSE", "LOUSY", "LOUT", "LOVE", "LOVED", "LOVER", "LOWER", "LOWLY", "LOYAL", "LUAU", "LUBE", "LUCID", "LUCK", "LUCKY", "LUCRE", "LUGE", "LULL", "LULU", "LUMEN", "LUMP", "LUMPY", "LUNA", "LUNAR", "LUNCH", "LUNG", "LUNGE", "LUPUS", "LURCH", "LURE", "LURID", "LURK", "LUSH", "LUST", "LUSTY", "LUTE", "LUXE", "LYING", "LYMPH", "LYNCH", "LYRE", "LYRIC",
  "MACE", "MACHO", "MACRO", "MADAM", "MADE", "MADLY", "MAFIA", "MAGE", "MAGIC", "MAGMA", "MAID", "MAIL", "MAIM", "MAIN", "MAIZE", "MAJOR", "MAKE", "MAKER", "MALE", "MALL", "MALT", "MALTY", "MAMA", "MAMBA", "MAMBO", "MAMMA", "MAMMY", "MANE", "MANGA", "MANGE", "MANGO", "MANGY", "MANIA", "MANIC", "MANLY", "MANNA", "MANOR", "MANSE", "MANTA", "MANY", "MAPLE", "MARCH", "MARE", "MARK", "MARRY", "MARSH", "MART", "MASH", "MASK", "MASON", "MASS", "MASSE", "MAST", "MATCH", "MATE", "MATED", "MATER", "MATEY", "MATH", "MATTE", "MATZO", "MAUL", "MAUVE", "MAVEN", "MAXI", "MAXIM", "MAYBE", "MAYOR", "MAZE", "MAZY", "MEAD", "MEAL", "MEALY", "MEAN", "MEANT", "MEAT", "MEATY", "MECCA", "MEDAL", "MEDIA", "MEDIC", "MEEK", "MEET", "MEGA", "MELEE", "MELON", "MELT", "MEME", "MEMO", "MEND", "MENU", "MEOW", "MERCY", "MERE", "MERGE", "MERIT", "MERRY", "MESA", "MESH", "MESS", "MESSY", "META", "METAL", "METE", "METER", "METRE", "METRO", "MEWL", "MICA", "MICE", "MICRO", "MIDI", "MIDGE", "MIDST", "MIEN", "MIFF", "MIGHT", "MIKE", "MILD", "MILE", "MILK", "MILKY", "MILL", "MIME", "MIMIC", "MINCE", "MIND", "MINE", "MINED", "MINER", "MINI", "MINIM", "MINK", "MINOR", "MINT", "MINTY", "MINUS", "MIRE", "MIRK", "MIRKY", "MIRTH", "MISER", "MISS", "MISSY", "MIST", "MISTY", "MITE", "MITER", "MITRE", "MITT", "MIXED", "MIXER", "MOAN", "MOAT", "MOCHA", "MOCK", "MODAL", "MODE", "MODEL", "MODEM", "MOGUL", "MOIL", "MOIST", "MOLAR", "MOLD", "MOLDY", "MOLE", "MOLL", "MOLLY", "MOLT", "MOLTO", "MOMMA", "MOMMY", "MONAD", "MONEY", "MONK", "MONO", "MONTH", "MOOCH", "MOOD", "MOODY", "MOON", "MOONY", "MOOR", "MOOSE", "MOOT", "MOPE", "MOPEY", "MOPY", "MORAL", "MORAY", "MORE", "MOREL", "MORES", "MORN", "MORON", "MORPH", "MORSE", "MOSS", "MOSSY", "MOST", "MOTE", "MOTEL", "MOTH", "MOTIF", "MOTOR", "MOTTE", "MOTTO", "MOULD", "MOULT", "MOUND", "MOUNT", "MOURN", "MOUSE", "MOUSY", "MOUTH", "MOVE", "MOVED", "MOVER", "MOVIE", "MOWN", "MOXIE", "MUCH", "MUCK", "MUCKY", "MUCUS", "MUDDY", "MUFF", "MUFTI", "MUGGY", "MULCH", "MULCT", "MULE", "MULL", "MULTI", "MUMBO", "MUMMY", "MUMPS", "MUNCH", "MURAL", "MURK", "MURKY", "MUSE", "MUSH", "MUSHY", "MUSIC", "MUSK", "MUSKY", "MUST", "MUSTY", "MUTE", "MUTED", "MUTT", "MYNAH", "MYRRH", "MYTH",
  "NAAN", "NACHO", "NADIR", "NAIF", "NAIL", "NAIVE", "NAKED", "NAME", "NAMED", "NANA", "NANNY", "NAPE", "NAPPY", "NARCO", "NARK", "NASAL", "NASTY", "NATAL", "NATCH", "NATTY", "NAVAL", "NAVE", "NAVEL", "NAVY", "NEAP", "NEAR", "NEAT", "NECK", "NEED", "NEEDY", "NEON", "NERD", "NERDY", "NERVE", "NERVY", "NEST", "NEVER", "NEWEL", "NEWER", "NEWLY", "NEWS", "NEWSY", "NEWT", "NEXT", "NICE", "NICER", "NICHE", "NICK", "NIECE", "NIFTY", "NIGH", "NIGHT", "NINE", "NINJA", "NINNY", "NINTH", "NIPPY", "NISEI", "NITER", "NITRE", "NITRO", "NIXED", "NOBLE", "NOBLY", "NOCK", "NODAL", "NODE", "NOEL", "NOIR", "NOISE", "NOISY", "NOMAD", "NONCE", "NONE", "NOOK", "NOON", "NOOSE", "NORM", "NORMA", "NORSE", "NORTH", "NOSE", "NOSED", "NOSEY", "NOSH", "NOSY", "NOTCH", "NOTE", "NOTED", "NOUN", "NOVA", "NOVEL", "NOWAY", "NUDE", "NUDGE", "NUKE", "NULL", "NUMB", "NURSE", "NUTTY", "NYLON", "NYMPH",
  "OAKEN", "OATH", "OBESE", "OBEY", "OBIT", "OBOE", "OCCUR", "OCEAN", "OCHER", "OCHRE", "OCTAL", "OCTET", "ODDER", "ODDLY", "ODIUM", "ODOR", "ODOUR", "OFFAL", "OFFED", "OFFER", "OFTEN", "OGLE", "OGRE", "OILED", "OILER", "OINK", "OILY", "OKAY", "OKRA", "OLDEN", "OLDER", "OLDIE", "OLEO", "OLIVE", "OMBRE", "OMEGA", "OMEN", "OMIT", "ONCE", "ONION", "ONLY", "ONSET", "ONTO", "ONUS", "ONYX", "OOHED", "OOMPH", "OOZE", "OOZY", "OPAL", "OPEN", "OPERA", "OPINE", "OPIUM", "OPTIC", "OPUS", "ORAL", "ORATE", "ORBIT", "ORCA", "ORDER", "ORGAN", "ORGY", "ORION", "ORTHO", "ORZO", "OSIER", "OTHER", "OTTER", "OUGHT", "OUNCE", "OURSE", "OUST", "OUTDO", "OUTED", "OUTER", "OUTGO", "OUTRE", "OUZO", "OVAL", "OVARY", "OVATE", "OVEN", "OVER", "OVERT", "OVINE", "OVOID", "OVULE", "OWING", "OWLET", "OWNED", "OWNER", "OXBOW", "OXEN", "OXIDE", "OZONE",
  "PACE", "PACED", "PACER", "PACEY", "PACK", "PACT", "PADDY", "PADRE", "PAEAN", "PAGAN", "PAGE", "PAGED", "PAGER", "PAID", "PAIL", "PAIN", "PAINT", "PAIR", "PALE", "PALED", "PALER", "PALL", "PALM", "PALMY", "PALSY", "PANDA", "PANE", "PANEL", "PANG", "PANIC", "PANSY", "PANT", "PANTS", "PANTY", "PAPA", "PAPAL", "PAPAW", "PAPER", "PAPPY", "PARA", "PARCH", "PARE", "PARED", "PARER", "PARK", "PARKA", "PARRY", "PARSE", "PART", "PARTY", "PASHA", "PASS", "PASSE", "PAST", "PASTA", "PASTE", "PASTY", "PATCH", "PATE", "PATEN", "PATER", "PATH", "PATIO", "PATSY", "PATTY", "PAUSE", "PAVE", "PAVED", "PAVER", "PAWED", "PAWL", "PAWN", "PAYED", "PAYEE", "PAYER", "PEACE", "PEACH", "PEAK", "PEAL", "PEAR", "PEARL", "PEAT", "PEATY", "PECAN", "PECK", "PEDAL", "PEEK", "PEEL", "PEEN", "PEEP", "PEER", "PEEVE", "PEKOE", "PELF", "PELT", "PENAL", "PENCE", "PEND", "PENIS", "PENNE", "PENNY", "PEON", "PEONY", "PEPPY", "PERCH", "PERIL", "PERK", "PERKY", "PERM", "PERT", "PESKY", "PESO", "PEST", "PESTO", "PETAL", "PETER", "PETIT", "PETRI", "PETTY", "PEWEE", "PEWIT", "PHAGE", "PHASE", "PHEW", "PHIAL", "PHISH", "PHLOX", "PHONE", "PHONO", "PHONY", "PHOTO", "PHYLA", "PIANO", "PICA", "PICK", "PICKY", "PICOT", "PIECE", "PIED", "PIER", "PIETA", "PIETY", "PIGGY", "PIGMY", "PIKE", "PIKER", "PILAF", "PILAU", "PILE", "PILED", "PILL", "PILOT", "PIMP", "PINCH", "PINE", "PINED", "PINEY", "PING", "PINK", "PINKO", "PINKY", "PINNA", "PINON", "PINT", "PINTO", "PINUP", "PION", "PIOUS", "PIPE", "PIPED", "PIPER", "PIPIT", "PIQUE", "PISS", "PISTE", "PITA", "PITCH", "PITH", "PITHY", "PITON", "PITTA", "PIVOT", "PIXEL", "PIXIE", "PIZZA", "PLACE", "PLAID", "PLAIN", "PLAIT", "PLAN", "PLANE", "PLANK", "PLANT", "PLASH", "PLASM", "PLATE", "PLATY", "PLAY", "PLAYA", "PLAZA", "PLEA", "PLEAD", "PLEAT", "PLEB", "PLEBE", "PLED", "PLENA", "PLIED", "PLIER", "PLINK", "PLOD", "PLONK", "PLOP", "PLOT", "PLOW", "PLOY", "PLUCK", "PLUG", "PLUM", "PLUMB", "PLUME", "PLUMP", "PLUMY", "PLUNK", "PLUS", "PLUSH", "PLYER", "POACH", "POCK", "POCKY", "PODGY", "PODIA", "POEM", "POESY", "POET", "POGO", "POINT", "POISE", "POKE", "POKED", "POKER", "POKEY", "POKY", "POLAR", "POLE", "POLED", "POLIO", "POLIS", "POLKA", "POLL", "POLO", "POLYP", "POME", "POMP", "POND", "PONE", "PONG", "PONY", "POOCH", "POOF", "POOH", "POOL", "POOP", "POOR", "POPE", "POPPA", "POPPY", "PORCH", "PORE", "PORED", "PORK", "PORKY", "PORN", "PORNO", "PORT", "POSE", "POSED", "POSER", "POSEY", "POSH", "POSIT", "POSSE", "POST", "POSY", "POTTY", "POUCH", "POUF", "POULT", "POUND", "POUR", "POUT", "POUTY", "POWER", "PRAM", "PRANK", "PRATE", "PRAWN", "PRAY", "PREEN", "PREP", "PRESS", "PREST", "PREXY", "PREY", "PRICE", "PRICK", "PRIDE", "PRIED", "PRIER", "PRIG", "PRIM", "PRIMA", "PRIME", "PRIMO", "PRIMP", "PRINT", "PRION", "PRIOR", "PRISE", "PRISM", "PRIVY", "PRIZE", "PROBE", "PROD", "PROEM", "PROF", "PROLE", "PROM", "PROMO", "PRONE", "PRONG", "PROOF", "PROP", "PROSE", "PROSY", "PROUD", "PROVE", "PROW", "PROWL", "PROXY", "PRUDE", "PRUNE", "PSALM", "PSHAW", "PSST", "PSYCH", "PUBIC", "PUBIS", "PUCE", "PUCK", "PUDGY", "PUFF", "PUFFY", "PUKE", "PUKED", "PULE", "PULL", "PULP", "PULPY", "PULSE", "PUMA", "PUMP", "PUNCH", "PUNG", "PUNK", "PUNKY", "PUNNY", "PUNT", "PUNY", "PUPA", "PUPAE", "PUPAL", "PUPIL", "PUPPY", "PURE", "PUREE", "PURER", "PURGE", "PURL", "PURR", "PURSE", "PURSY", "PUSH", "PUSHY", "PUSS", "PUSSY", "PUTT", "PUTTY", "PYGMY", "PYLON", "PYRE", "PYREX",
  "QUACK", "QUAD", "QUAFF", "QUAG", "QUAIL", "QUAKE", "QUAKY", "QUALM", "QUARK", "QUART", "QUASH", "QUASI", "QUAY", "QUEAN", "QUEEN", "QUEER", "QUELL", "QUERY", "QUEST", "QUEUE", "QUICK", "QUID", "QUIET", "QUIFF", "QUILL", "QUILT", "QUIN", "QUINT", "QUIP", "QUIRE", "QUIRK", "QUIRT", "QUIT", "QUITE", "QUITS", "QUOD", "QUOIN", "QUOIT", "QUOTA", "QUOTE", "QUOTH",
  "RABBI", "RABID", "RACE", "RACED", "RACER", "RACY", "RACK", "RADAR", "RADII", "RADIO", "RADIX", "RADON", "RAFT", "RAGA", "RAGE", "RAGED", "RAID", "RAIL", "RAIN", "RAINY", "RAISE", "RAJA", "RAJAH", "RAKE", "RAKED", "RALLY", "RALPH", "RAMEN", "RAMIE", "RAMP", "RANCH", "RAND", "RANDY", "RANG", "RANGE", "RANGY", "RANK", "RANT", "RAPE", "RAPID", "RAPT", "RARE", "RARER", "RASA", "RASE", "RASH", "RASP", "RASPY", "RATE", "RATED", "RATER", "RATH", "RATIO", "RATTY", "RAVE", "RAVED", "RAVEL", "RAVEN", "RAVER", "RAWER", "RAWLY", "RAYON", "RAZE", "RAZED", "RAZOR", "REACH", "REACT", "READ", "READY", "REAL", "REALM", "REAM", "REAP", "REAR", "REARM", "REBAR", "REBEL", "REBID", "REBOX", "REBUS", "REBUT", "RECAP", "RECK", "RECTA", "RECTO", "RECUR", "RECUT", "REDDY", "REDE", "REDO", "REDUX", "REED", "REEDY", "REEF", "REEK", "REEKY", "REEL", "REEVE", "REFER", "REFIT", "REFIX", "REFLY", "REFRY", "REGAL", "REHAB", "REIF", "REIGN", "REIN", "RELAX", "RELAY", "RELIC", "RELIT", "RELY", "REMAN", "REMAP", "REMIT", "REMIX", "RENAL", "REND", "RENEW", "RENT", "REORG", "REPAY", "REPEL", "REPLY", "REPO", "RERAN", "RERUN", "RESAW", "RESAY", "RESET", "RESEW", "RESIN", "REST", "RETCH", "RETIE", "RETRO", "RETRY", "REUSE", "REVEL", "REVUE", "REWAX", "REWED", "REWIN", "RHEA", "RHEUM", "RHINO", "RHO", "RHYME", "RIAL", "RIALTO", "RIBBY", "RICE", "RICED", "RICER", "RICH", "RICK", "RIDE", "RIDER", "RIDGE", "RIDGY", "RIFE", "RIFF", "RIFLE", "RIFT", "RIGID", "RIGOR", "RILE", "RILED", "RILL", "RIME", "RIMED", "RIMY", "RIND", "RING", "RINK", "RINSE", "RIOT", "RIPE", "RIPEN", "RIPER", "RISE", "RISEN", "RISER", "RISK", "RISKY", "RITE", "RITZ", "RITZY", "RIVAL", "RIVE", "RIVED", "RIVEN", "RIVER", "RIVET", "ROACH", "ROAD", "ROAM", "ROAN", "ROAR", "ROAST", "ROBE", "ROBED", "ROBIN", "ROBLE", "ROBOT", "ROCK", "ROCKY", "RODE", "RODEO", "ROGER", "ROGUE", "ROIL", "ROLE", "ROLL", "ROMAN", "ROMEO", "ROMP", "ROOD", "ROOF", "ROOK", "ROOKY", "ROOM", "ROOMY", "ROOST", "ROOT", "ROOTY", "ROPE", "ROPED", "ROPER", "ROPEY", "ROPY", "ROSE", "ROSIN", "ROSY", "ROTA", "ROTE", "ROTI", "ROTO", "ROTOR", "ROUE", "ROUGE", "ROUGH", "ROUND", "ROUP", "ROUSE", "ROUST", "ROUT", "ROUTE", "ROVE", "ROVED", "ROVER", "ROWAN", "ROWDY", "ROWED", "ROWEL", "ROWER", "ROYAL", "RUBE", "RUBEL", "RUBLE", "RUBY", "RUCK", "RUDDY", "RUDE", "RUDER", "RUED", "RUFF", "RUGBY", "RUIN", "RULE", "RULED", "RULER", "RUMBA", "RUMEN", "RUMMY", "RUMOR", "RUMP", "RUNE", "RUNG", "RUNIC", "RUNNY", "RUNT", "RUNTY", "RUPEE", "RURAL", "RUSE", "RUSH", "RUSHY", "RUSK", "RUST", "RUSTY", "RUTH", "RUTTY",
  "SABER", "SABLE", "SABOT", "SABRA", "SABRE", "SACK", "SACRA", "SADE", "SADHU", "SADLY", "SAFE", "SAFER", "SAGA", "SAGE", "SAGER", "SAGO", "SAGGY", "SAHIB", "SAID", "SAIL", "SAINT", "SAITH", "SAKE", "SAKI", "SALAD", "SALE", "SALLY", "SALON", "SALSA", "SALT", "SALTY", "SALVE", "SALVO", "SAMBA", "SAME", "SAMEY", "SAND", "SANDY", "SANE", "SANER", "SANG", "SANK", "SANS", "SAPPY", "SARAN", "SARGE", "SARI", "SARIS", "SARK", "SASS", "SASSY", "SATAY", "SATE", "SATED", "SATEM", "SATIN", "SATYR", "SAUCE", "SAUCY", "SAUNA", "SAUTE", "SAVE", "SAVED", "SAVER", "SAVOR", "SAVOY", "SAVVY", "SAWED", "SAWER", "SAWN", "SAXE", "SAYER", "SCAB", "SCAD", "SCAG", "SCALD", "SCALE", "SCALP", "SCALY", "SCAM", "SCAMP", "SCAN", "SCANT", "SCAR", "SCARE", "SCARF", "SCARP", "SCARY", "SCAT", "SCENE", "SCENT", "SCHMO", "SCHWA", "SCION", "SCOFF", "SCOLD", "SCONE", "SCOOP", "SCOOT", "SCOPE", "SCORE", "SCORN", "SCOT", "SCOUR", "SCOUT", "SCOW", "SCOWL", "SCRAG", "SCRAM", "SCRAP", "SCREE", "SCREW", "SCRIM", "SCRIP", "SCROD", "SCRUB", "SCRUM", "SCUBA", "SCUD", "SCUFF", "SCULL", "SCUM", "SCURF", "SCUT", "SEAL", "SEAM", "SEAMY", "SEAR", "SEAT", "SEBUM", "SECT", "SEDAN", "SEDER", "SEDGE", "SEDGY", "SEED", "SEEDY", "SEEK", "SEEL", "SEEM", "SEEN", "SEEP", "SEER", "SEGO", "SEGUE", "SEINE", "SEIZE", "SELF", "SELL", "SEME", "SEMI", "SEND", "SENNA", "SENOR", "SENSE", "SENT", "SEPAL", "SEPIA", "SEPOY", "SEPT", "SEPTA", "SERA", "SERAI", "SERE", "SERF", "SERGE", "SERIF", "SERIN", "SERUM", "SERVE", "SERVO", "SETA", "SETAE", "SETUP", "SEVEN", "SEVER", "SEWED", "SEWER", "SEWN", "SEXT", "SEXY", "SHACK", "SHAD", "SHADE", "SHADY", "SHAFT", "SHAG", "SHAH", "SHAKE", "SHAKO", "SHAKY", "SHALE", "SHALL", "SHALT", "SHAM", "SHAME", "SHANK", "SHAPE", "SHARD", "SHARE", "SHARK", "SHARP", "SHAVE", "SHAW", "SHAWL", "SHAWM", "SHAY", "SHEA", "SHEAF", "SHEAR", "SHED", "SHEEN", "SHEEP", "SHEER", "SHEET", "SHEIK", "SHELF", "SHELL", "SHERD", "SHEW", "SHEWN", "SHIED", "SHIER", "SHIFT", "SHILL", "SHIM", "SHIN", "SHINE", "SHINY", "SHIP", "SHIRE", "SHIRK", "SHIRR", "SHIRT", "SHISH", "SHIV", "SHIVA", "SHIVE", "SHLEP", "SHMOO", "SHOAL", "SHOAT", "SHOCK", "SHOD", "SHOE", "SHOED", "SHOER", "SHOJI", "SHONE", "SHOO", "SHOOK", "SHOOT", "SHOP", "SHORE", "SHORL", "SHORN", "SHORT", "SHOT", "SHOTE", "SHOUT", "SHOVE", "SHOW", "SHOWN", "SHOWY", "SHOYU", "SHRED", "SHREW", "SHRUB", "SHRUG", "SHTIK", "SHUCK", "SHUL", "SHUN", "SHUNT", "SHUSH", "SHUT", "SHUTE", "SHYER", "SHYLY", "SIAL", "SIBYL", "SICE", "SICK", "SICKO", "SIDE", "SIDED", "SIDLE", "SIEGE", "SIEVE", "SIFT", "SIGH", "SIGHT", "SIGMA", "SIGN", "SIKA", "SIKE", "SILK", "SILKY", "SILL", "SILLY", "SILO", "SILT", "SILTY", "SIMA", "SIMP", "SINE", "SINEW", "SING", "SINGE", "SINK", "SINUS", "SIPE", "SIRE", "SIRED", "SIREN", "SIRUP", "SISAL", "SISSY", "SITAR", "SITE", "SITED", "SITH", "SITUP", "SIXMO", "SIXTE", "SIXTH", "SIXTY", "SIZAR", "SIZE", "SIZED", "SIZER", "SIZY", "SKAG", "SKAT", "SKATE", "SKEE", "SKEET", "SKEG", "SKEIN", "SKEP", "SKEW", "SKID", "SKIED", "SKIER", "SKIFF", "SKILL", "SKIM", "SKIMP", "SKIN", "SKINT", "SKIP", "SKIRL", "SKIRR", "SKIRT", "SKIT", "SKITE", "SKIVE", "SKOAL", "SKOSH", "SKUA", "SKULK", "SKULL", "SKUNK", "SLAB", "SLACK", "SLAG", "SLAIN", "SLAKE", "SLAM", "SLANG", "SLANT", "SLAP", "SLASH", "SLAT", "SLATE", "SLATY", "SLAVE", "SLAW", "SLAY", "SLED", "SLEEK", "SLEEP", "SLEET", "SLEPT", "SLEW", "SLICE", "SLICK", "SLID", "SLIDE", "SLIER", "SLIM", "SLIME", "SLIMY", "SLING", "SLINK", "SLIP", "SLIPT", "SLIT", "SLOB", "SLOE", "SLOG", "SLOID", "SLOJ", "SLOOP", "SLOP", "SLOPE", "SLOPY", "SLOSH", "SLOT", "SLOTH", "SLOW", "SLUB", "SLUE", "SLUG", "SLUM", "SLUMP", "SLUNG", "SLUNK", "SLUR", "SLURB", "SLURP", "SLUSH", "SLUT", "SLYER", "SLYLY", "SMACK", "SMALL", "SMALT", "SMARM", "SMART", "SMASH", "SMAZE", "SMEAR", "SMELL", "SMELT", "SMEW", "SMILE", "SMIRK", "SMITE", "SMITH", "SMOCK", "SMOG", "SMOKE", "SMOKY", "SMOLT", "SMORE", "SMOTE", "SMUG", "SMUT", "SNACK", "SNAFU", "SNAG", "SNAIL", "SNAKE", "SNAKY", "SNAP", "SNARE", "SNARF", "SNARK", "SNARL", "SNASH", "SNATH", "SNAW", "SNEAK", "SNEAP", "SNECK", "SNED", "SNEER", "SNELL", "SNIB", "SNICK", "SNIDE", "SNIFF", "SNIG", "SNIP", "SNIPE", "SNIT", "SNOB", "SNOG", "SNOOD", "SNOOK", "SNOOL", "SNOOP", "SNOOT", "SNORE", "SNORT", "SNOT", "SNOUT", "SNOW", "SNOWY", "SNUB", "SNUCK", "SNUFF", "SNUG", "SNYE", "SOAK", "SOAP", "SOAPY", "SOAR", "SOAVE", "SOBA", "SOBER", "SOCA", "SOCK", "SOCKO", "SOCLE", "SODA", "SODDY", "SODIC", "SODOM", "SOFA", "SOFAR", "SOFT", "SOFTA", "SOFTY", "SOGGY", "SOIL", "SOJA", "SOKE", "SOLA", "SOLAN", "SOLAR", "SOLD", "SOLDI", "SOLDO", "SOLE", "SOLED", "SOLEI", "SOLI", "SOLID", "SOLO", "SOLON", "SOLUM", "SOLUS", "SOLVE", "SOMA", "SOMAN", "SOME", "SONAR", "SONDE", "SONE", "SONG", "SONIC", "SONLY", "SONNY", "SOOK", "SOON", "SOOT", "SOOTH", "SOOTY", "SOPH", "SOPHY", "SOPOR", "SOPPY", "SORA", "SORB", "SORD", "SORE", "SOREL", "SORER", "SORI", "SORN", "SORRY", "SORT", "SORTA", "SOTH", "SOUK", "SOUL", "SOUND", "SOUP", "SOUPY", "SOUR", "SOUSE", "SOUTH", "SOWAR", "SOWED", "SOWER", "SOYA", "SOYUZ", "SPACE", "SPACY", "SPADE", "SPADO", "SPAE", "SPAHI", "SPAIL", "SPAIT", "SPAKE", "SPALE", "SPALL", "SPAM", "SPAN", "SPANG", "SPANK", "SPAR", "SPARE", "SPARK", "SPASM", "SPAT", "SPATE", "SPATS", "SPAWN", "SPAY", "SPAZ", "SPEAK", "SPEAN", "SPEAR", "SPEC", "SPECK", "SPED", "SPEED", "SPEEL", "SPEER", "SPEIL", "SPEIR", "SPELL", "SPELT", "SPEND", "SPENT", "SPERM", "SPEW", "SPICA", "SPICE", "SPICY", "SPIED", "SPIEL", "SPIER", "SPIFF", "SPIK", "SPIKE", "SPIKY", "SPILE", "SPILL", "SPILT", "SPIN", "SPINA", "SPINE", "SPINY", "SPIRE", "SPIRT", "SPIRY", "SPIT", "SPITE", "SPITZ", "SPIV", "SPLAT", "SPLAY", "SPLIT", "SPODE", "SPOIL", "SPOKE", "SPOOF", "SPOOK", "SPOOL", "SPOON", "SPOOR", "SPORE", "SPORT", "SPOT", "SPOUT", "SPRAG", "SPRAT", "SPRAY", "SPREE", "SPRIG", "SPRIT", "SPROG", "SPRUE", "SPRUG", "SPUD", "SPUE", "SPUME", "SPUMY", "SPUN", "SPUNK", "SPUR", "SPURN", "SPURT", "SPUTA", "SQUAB", "SQUAD", "SQUAT", "SQUAW", "SQUEG", "SQUIB", "SQUID", "SRIS", "STAB", "STACK", "STADE", "STAFF", "STAG", "STAGE", "STAGY", "STAID", "STAIG", "STAIN", "STAIR", "STAKE", "STALE", "STALK", "STALL", "STAMP", "STAND", "STANE", "STANG", "STANK", "STAPH", "STAR", "STARE", "STARK", "START", "STASH", "STAT", "STATE", "STAVE", "STAW", "STAY", "STEAD", "STEAK", "STEAL", "STEAM", "STEED", "STEEK", "STEEL", "STEEP", "STEER", "STEIN", "STELA", "STELE", "STEM", "STENO", "STEP", "STERE", "STERN", "STET", "STEW", "STEY", "STICH", "STICK", "STIED", "STIFF", "STILE", "STILL", "STILT", "STIME", "STIMY", "STING", "STINK", "STINT", "STIPE", "STIR", "STIRK", "STIRP", "STOA", "STOAE", "STOAI", "STOAS", "STOAT", "STOB", "STOCK", "STOGY", "STOIC", "STOKE", "STOLE", "STOMA", "STOMP", "STONE", "STONY", "STOOD", "STOOK", "STOOL", "STOOP", "STOPE", "STOP", "STORE", "STORK", "STORM", "STORY", "STOSS", "STOTP", "STOUR", "STOUT", "STOVE", "STOW", "STOWP", "STRAP", "STRAW", "STRAY", "STREP", "STREW", "STRIA", "STRIP", "STROP", "STROW", "STROY", "STRUM", "STRUT", "STUB", "STUCK", "STUD", "STUDY", "STUFF", "STULL", "STUM", "STUMP", "STUN", "STUNG", "STUNK", "STUNT", "STUPA", "STUPE", "STURT", "STYED", "STYLE", "STYLI", "STYMY", "SUAVE", "SUBAH", "SUBAS", "SUBER", "SUCH", "SUCK", "SUCRE", "SUDOR", "SUDS", "SUDSY", "SUED", "SUEDE", "SUER", "SUET", "SUETY", "SUGAR", "SUGH", "SUING", "SUINT", "SUITE", "SUIT", "SULCI", "SULFA", "SULK", "SULKY", "SULLY", "SULU", "SUMAC", "SUMMA", "SUMO", "SUMP", "SUNG", "SUNK", "SUNN", "SUNNA", "SUNNI", "SUNNY", "SUNUP", "SUPER", "SUPES", "SUPRA", "SURAH", "SURAL", "SURAS", "SURD", "SURE", "SURER", "SURF", "SURFY", "SURGE", "SURGY", "SURLY", "SURRA", "SUSHI", "SUTRA", "SUTTA", "SWAB", "SWAG", "SWAGE", "SWAIL", "SWAIN", "SWALE", "SWAM", "SWAMI", "SWAMP", "SWAMY", "SWAN", "SWANG", "SWANK", "SWAP", "SWARD", "SWARE", "SWARF", "SWARM", "SWART", "SWASH", "SWAT", "SWATH", "SWAY", "SWEAR", "SWEAT", "SWEDE", "SWEEP", "SWEET", "SWELL", "SWEPT", "SWIFT", "SWIG", "SWILL", "SWIM", "SWINE", "SWING", "SWINK", "SWIPE", "SWIRL", "SWISH", "SWISS", "SWITH", "SWIVE", "SWIZ", "SWOB", "SWOON", "SWOOP", "SWOP", "SWORD", "SWORE", "SWORN", "SWOT", "SWUM", "SYBO", "SYCE", "SYKE", "SYLI", "SYNC", "SYNCH", "SYNE", "SYNOD", "SYNTH", "SYPH", "SYREN", "SYRUP",
  "TABBY", "TABER", "TABES", "TABID", "TABLA", "TABLE", "TABOO", "TABOR", "TABU", "TABUN", "TACE", "TACET", "TACH", "TACHE", "TACIT", "TACK", "TACKY", "TACO", "TACT", "TAEL", "TAFFY", "TAFIA", "TAGMA", "TAHR", "TAIL", "TAIN", "TAINT", "TAKA", "TAKE", "TAKEN", "TAKER", "TALA", "TALC", "TALE", "TALI", "TALK", "TALKY", "TALL", "TALLY", "TALON", "TALUK", "TALUS", "TAME", "TAMED", "TAMER", "TAMIS", "TAMP", "TAMMY", "TANG", "TANGO", "TANGY", "TANK", "TANKA", "TANSY", "TAO", "TAPA", "TAPE", "TAPED", "TAPER", "TAPIR", "TAPIS", "TARDY", "TARE", "TARN", "TARO", "TAROC", "TAROK", "TAROT", "TARP", "TARRE", "TARRY", "TARSI", "TART", "TARTY", "TASK", "TASS", "TASSE", "TASTE", "TASTY", "TATAR", "TATE", "TATER", "TATTY", "TAU", "TAUNT", "TAUON", "TAUPE", "TAUT", "TAVS", "TAWA", "TAWED", "TAWER", "TAWIE", "TAWNY", "TAWSE", "TAXED", "TAXER", "TAXES", "TAXI", "TAXIS", "TAXON", "TAXUS", "TAZZA", "TAZZE", "TEACH", "TEAK", "TEAL", "TEAM", "TEAR", "TEARY", "TEASE", "TEAT", "TECH", "TECHY", "TECTA", "TEDDY", "TEED", "TEEL", "TEEM", "TEEN", "TEENS", "TEENY", "TEETH", "TEFF", "TEGG", "TEGS", "TEGU", "TEIID", "TELA", "TELAE", "TELCO", "TELD", "TELE", "TELIA", "TELL", "TELLY", "TELOI", "TELOS", "TEMP", "TEMPI", "TEMPO", "TEMPT", "TENCH", "TEND", "TENDS", "TENET", "TENIA", "TENON", "TENOR", "TENSE", "TENT", "TENTH", "TENTY", "TEPA", "TEPAL", "TEPAS", "TEPEE", "TEPID", "TEPOY", "TERAI", "TERCE", "TERGA", "TERM", "TERN", "TERNE", "TERRA", "TERRY", "TERSE", "TESLA", "TEST", "TESTA", "TESTY", "TETH", "TETRA", "TEWS", "TEXT", "THAE", "THAN", "THANE", "THANK", "THARM", "THAT", "THAW", "THEBE", "THECA", "THEE", "THEFT", "THEGN", "THEIN", "THEIR", "THEM", "THEME", "THEN", "THERE", "THERM", "THESE", "THESP", "THETA", "THEW", "THEWY", "THEY", "THICK", "THIEF", "THIGH", "THIG", "THILL", "THIN", "THINE", "THING", "THINK", "THINS", "THIO", "THIRD", "THIRL", "THIR", "THIS", "THOLE", "THONG", "THORN", "THORO", "THORP", "THOSE", "THOU", "THRAW", "THREE", "THREW", "THRIP", "THROB", "THROE", "THROW", "THRU", "THRUM", "THUD", "THUG", "THUJA", "THUMB", "THUMP", "THUNK", "THURL", "THUS", "THUYA", "THYME", "THYMI", "THYMY", "TIARA", "TIBIA", "TICAL", "TICK", "TICKS", "TIDAL", "TIDE", "TIDED", "TIDY", "TIED", "TIER", "TIFF", "TIFT", "TIGE", "TIGER", "TIGHT", "TIGON", "TIKE", "TIKI", "TILAK", "TILDE", "TILE", "TILED", "TILER", "TILL", "TILLS", "TILT", "TILTH", "TIME", "TIMED", "TIMER", "TIMID", "TINCT", "TINE", "TINEA", "TINED", "TING", "TINGE", "TINK", "TINNY", "TINT", "TINY", "TIPI", "TIPPY", "TIPSY", "TIRE", "TIRED", "TIRL", "TIRO", "TITI", "TITLE", "TITRE", "TITTY", "TIVY", "TIZZY", "TOAD", "TOADY", "TOAST", "TOBY", "TOCK", "TOCO", "TODAY", "TODDY", "TOEA", "TOED", "TOFF", "TOFT", "TOFU", "TOGA", "TOGAE", "TOGED", "TOGUE", "TOIL", "TOILE", "TOIT", "TOKE", "TOKED", "TOKEN", "TOKER", "TOLA", "TOLAR", "TOLAS", "TOLD", "TOLE", "TOLL", "TOLU", "TOLYL", "TOMAN", "TOMB", "TOME", "TOMMY", "TONAL", "TONDI", "TONDO", "TONE", "TONED", "TONER", "TONGA", "TONGS", "TONIC", "TONNE", "TONUS", "TOOK", "TOOL", "TOOM", "TOON", "TOOT", "TOOTH", "TOPAZ", "TOPE", "TOPED", "TOPEE", "TOPER", "TOPH", "TOPHE", "TOPHI", "TOPHS", "TOPIC", "TOPIS", "TOPO", "TOPOI", "TOPOS", "TOQUE", "TORA", "TORAH", "TORAS", "TORC", "TORCH", "TORE", "TORI", "TORIC", "TORII", "TORO", "TOROT", "TORR", "TORSE", "TORSI", "TORSK", "TORSO", "TORT", "TORTA", "TORTE", "TORY", "TOSH", "TOSS", "TOST", "TOTAL", "TOTE", "TOTED", "TOTEM", "TOTER", "TOUCH", "TOUGH", "TOUR", "TOUSE", "TOUT", "TOWAI", "TOWED", "TOWEL", "TOWER", "TOWIE", "TOWN", "TOWNY", "TOWY", "TOXIC", "TOXIN", "TOYED", "TOYER", "TOYON", "TOYO", "TRACE", "TRACK", "TRACT", "TRAD", "TRADE", "TRAGI", "TRAIK", "TRAIL", "TRAIN", "TRAIT", "TRAM", "TRAMP", "TRANK", "TRANQ", "TRAP", "TRASH", "TRASS", "TRAVE", "TRAWL", "TRAY", "TREAD", "TREAT", "TREE", "TREED", "TREEN", "TREFA", "TREK", "TRES", "TRESS", "TRET", "TREY", "TRIAC", "TRIAD", "TRIAL", "TRIBE", "TRICE", "TRICK", "TRIED", "TRIER", "TRIGO", "TRIG", "TRILL", "TRIM", "TRINE", "TRIO", "TRIOL", "TRIP", "TRIPE", "TRITE", "TROAK", "TROCK", "TROD", "TRODE", "TROG", "TROIS", "TROKE", "TROLL", "TROMP", "TRONA", "TRONE", "TROOP", "TROOZ", "TROPE", "TROT", "TROTH", "TROU", "TROUT", "TROVE", "TROW", "TROY", "TRUCE", "TRUCK", "TRUE", "TRUED", "TRUER", "TRUG", "TRULL", "TRULY", "TRUMP", "TRUNK", "TRUSS", "TRUST", "TRUTH", "TRYMA", "TRYST", "TSADE", "TSADI", "TSAR", "TSKED", "TSUBA", "TUBA", "TUBAE", "TUBAL", "TUBAR", "TUBAS", "TUBBY", "TUBE", "TUBED", "TUBER", "TUCK", "TUFA", "TUFF", "TUFT", "TUFTY", "TUI", "TUIS", "TULE", "TULIP", "TULLE", "TUMID", "TUMMY", "TUMOR", "TUMP", "TUNA", "TUNE", "TUNED", "TUNER", "TUNG", "TUNIC", "TUNNY", "TUP", "TUPIK", "TUQUE", "TURBO", "TURD", "TURF", "TURFY", "TURK", "TURN", "TURPS", "TUSH", "TUSHY", "TUSK", "TUTEE", "TUTOR", "TUTTI", "TUTTY", "TUTU", "TUXES", "TUYER", "TWAIN", "TWANG", "TWAS", "TWAT", "TWAY", "TWEAK", "TWEED", "TWEEN", "TWEET", "TWEE", "TWERP", "TWICE", "TWIER", "TWIG", "TWILL", "TWIN", "TWINE", "TWINY", "TWIRL", "TWIRP", "TWIST", "TWIT", "TWIXT", "TWOS", "TWYER", "TYEE", "TYER", "TYIN", "TYING", "TYKE", "TYNE", "TYPE", "TYPED", "TYPO", "TYPOS", "TYPP", "TYPY", "TYRE", "TYRED", "TYRO", "TZAR",
  "UDDER", "UDO", "UDON", "UGLY", "UHURU", "UKASE", "ULAMA", "ULAN", "ULCER", "ULEMA", "ULNA", "ULNAD", "ULNAE", "ULNAR", "ULPAN", "ULTRA", "ULVA", "UMAMI", "UMBEL", "UMBER", "UMBO", "UMIAK", "UMMA", "UMMAH", "UMP", "UMPED", "UMPH", "UNAI", "UNAIS", "UNAPT", "UNARM", "UNARY", "UNAU", "UNAUS", "UNBAN", "UNBAR", "UNBE", "UNBID", "UNBOX", "UNCAP", "UNCI", "UNCIA", "UNCLE", "UNCO", "UNCOS", "UNCOY", "UNCUS", "UNDE", "UNDER", "UNDID", "UNDO", "UNDUE", "UNDY", "UNFED", "UNFIT", "UNFIX", "UNGOT", "UNHAT", "UNHIP", "UNI", "UNICA", "UNIFY", "UNION", "UNIT", "UNITE", "UNITY", "UNJAM", "UNLAY", "UNLED", "UNLET", "UNLIT", "UNMAN", "UNMET", "UNMEW", "UNMIX", "UNPEG", "UNPEN", "UNPIN", "UNRIG", "UNRIP", "UNSAY", "UNSET", "UNSEW", "UNSEX", "UNTO", "UNTIE", "UNTIL", "UNWED", "UNWET", "UNWIT", "UNWON", "UNZIP", "UPAS", "UPBY", "UPBYE", "UPDO", "UPDRY", "UPEND", "UPLIT", "UPON", "UPPER", "UPSET", "URAEI", "URARE", "URARI", "URASE", "URATE", "URBAN", "URD", "URDE", "URDS", "UREA", "UREAL", "UREAS", "UREDO", "UREIC", "URGE", "URGED", "URGER", "URIC", "URINE", "URPED", "URSA", "URSID", "USAGE", "USED", "USER", "USHER", "USNEA", "USNIC", "USQUE", "USUAL", "USURP", "USURY", "UTA", "UTAS", "UTERI", "UTERO", "UTILE", "UTTER", "UVEA", "UVEAL", "UVEAS", "UVULA",
  "VACUA", "VADE", "VAGI", "VAGUE", "VAIL", "VAIN", "VAIR", "VALE", "VALET", "VALID", "VALOR", "VALSE", "VALUE", "VALVE", "VAMP", "VAMPY", "VANDA", "VANE", "VANG", "VAPID", "VAPOR", "VARA", "VARAS", "VARIA", "VARIX", "VARNA", "VARUS", "VARVE", "VASA", "VASE", "VAST", "VASTY", "VATIC", "VATU", "VAULT", "VAUNT", "VAV", "VAVAS", "VAVS", "VAWS", "VEAL", "VEALY", "VEDA", "VEEP", "VEER", "VEERY", "VEES", "VEGA", "VEGAN", "VEGIE", "VEIL", "VEIN", "VEINY", "VELA", "VELAR", "VELD", "VELDS", "VELDT", "VELUM", "VENA", "VENAE", "VENAL", "VEND", "VENDS", "VENGE", "VENIN", "VENOM", "VENT", "VENTS", "VENUE", "VERA", "VERB", "VERBS", "VERGE", "VERSE", "VERSO", "VERST", "VERT", "VERTS", "VERTU", "VERVE", "VEST", "VESTA", "VESTS", "VETCH", "VEXT", "VIAL", "VIAND", "VIBE", "VIBES", "VICAR", "VICE", "VICED", "VICES", "VICHY", "VIDEO", "VIED", "VIER", "VIES", "VIEW", "VIEWS", "VIEWY", "VIGA", "VIGAS", "VIGIL", "VIGOR", "VILE", "VILER", "VILLA", "VILLI", "VILLS", "VIMS", "VINA", "VINAL", "VINAS", "VINCA", "VINE", "VINED", "VINES", "VINIC", "VINO", "VINOS", "VINY", "VINYL", "VIOL", "VIOLA", "VIOLS", "VIPER", "VIRAL", "VIREO", "VIRES", "VIRGA", "VIRID", "VIRLS", "VIRTU", "VIRUS", "VISA", "VISAS", "VISE", "VISED", "VISES", "VISIT", "VISOR", "VISTA", "VITA", "VITAE", "VITAL", "VITTA", "VIVA", "VIVAS", "VIVID", "VIXEN", "VIZIR", "VIZOR", "VOCAB", "VOCAL", "VOCE", "VOCES", "VODKA", "VODOU", "VODUN", "VOE", "VOES", "VOGIE", "VOGUE", "VOICE", "VOID", "VOIDS", "VOILA", "VOILE", "VOLAR", "VOLE", "VOLED", "VOLES", "VOLTA", "VOLTE", "VOLTI", "VOLT", "VOLTS", "VOLVA", "VOMER", "VOMIT", "VOTE", "VOTED", "VOTER", "VOTES", "VOUCH", "VOWED", "VOWEL", "VOWER", "VROOM", "VROU", "VROUW", "VROW", "VROWS", "VUGG", "VUGGY", "VUGH", "VUGHS", "VUGS", "VULGO", "VULVA", "VYING",
  "WACK", "WACKO", "WACKY", "WADE", "WADED", "WADER", "WADI", "WADIS", "WADY", "WAE", "WAES", "WAFF", "WAFT", "WAGE", "WAGED", "WAGER", "WAGES", "WAGON", "WAHOO", "WAIF", "WAIL", "WAIN", "WAIR", "WAIST", "WAIT", "WAIVE", "WAKE", "WAKED", "WAKEN", "WAKER", "WALE", "WALED", "WALER", "WALK", "WALL", "WALLA", "WALLY", "WALTZ", "WAME", "WAND", "WANE", "WANED", "WANEY", "WANK", "WANLY", "WANS", "WANT", "WANY", "WAP", "WAPS", "WARD", "WARE", "WARK", "WARM", "WARN", "WARP", "WART", "WARTY", "WARY", "WASH", "WASHY", "WASP", "WASPY", "WAST", "WASTE", "WASTS", "WAT", "WATCH", "WATER", "WATS", "WATT", "WATTS", "WAUK", "WAUL", "WAUR", "WAVE", "WAVED", "WAVER", "WAVES", "WAVEY", "WAVY", "WAWL", "WAXED", "WAXEN", "WAXER", "WAXES", "WAXY", "WAYS", "WEAK", "WEAL", "WEAN", "WEAR", "WEARY", "WEAVE", "WEBBY", "WEBER", "WECHT", "WEDEL", "WEDGE", "WEDGY", "WEED", "WEEDY", "WEEK", "WEEL", "WEEN", "WEENY", "WEEP", "WEEPY", "WEER", "WEES", "WEEST", "WEET", "WEFT", "WEIGH", "WEIR", "WEIRD", "WEKA", "WELD", "WELL", "WELSH", "WELT", "WEND", "WENS", "WENT", "WEPT", "WERE", "WERT", "WEST", "WETA", "WETLY", "WHACK", "WHALE", "WHAM", "WHAMO", "WHANG", "WHAP", "WHARF", "WHAT", "WHEAL", "WHEAT", "WHEEL", "WHEEN", "WHEEP", "WHELK", "WHELM", "WHELP", "WHEN", "WHENS", "WHERE", "WHET", "WHEW", "WHEY", "WHEYS", "WHICH", "WHID", "WHIFF", "WHIG", "WHILE", "WHIM", "WHIN", "WHINE", "WHINY", "WHIP", "WHIPT", "WHIR", "WHIRL", "WHIRR", "WHIRS", "WHISH", "WHISK", "WHIST", "WHIT", "WHITE", "WHITS", "WHITY", "WHIZ", "WHIZZ", "WHOA", "WHOLE", "WHOM", "WHOMP", "WHOOF", "WHOOP", "WHOP", "WHORE", "WHORL", "WHORT", "WHOSE", "WHOSO", "WHUMP", "WHUP", "WHYS", "WICE", "WICH", "WICK", "WIDE", "WIDEN", "WIDER", "WIDOW", "WIDTH", "WIELD", "WIFE", "WIFED", "WIFEY", "WIFTY", "WIGAN", "WIGGY", "WIGHT", "WILD", "WILE", "WILED", "WILL", "WILLY", "WILT", "WILY", "WIMP", "WIMPY", "WINCE", "WINCH", "WIND", "WINDY", "WINE", "WINED", "WINEY", "WING", "WINGY", "WINK", "WINO", "WINY", "WINZE", "WIPE", "WIPED", "WIPER", "WIRE", "WIRED", "WIRER", "WIRY", "WISE", "WISED", "WISER", "WISH", "WISHA", "WISP", "WISPY", "WISS", "WIST", "WITE", "WITH", "WITHE", "WITHY", "WITS", "WITTY", "WIVE", "WIVED", "WIVER", "WIVES", "WIZEN", "WIZES", "WOAD", "WOALD", "WOCK", "WOFUL", "WOKE", "WOKEN", "WOLD", "WOLF", "WOMAN", "WOMB", "WOMBY", "WOMEN", "WOMYN", "WONK", "WONKY", "WONS", "WONT", "WOOD", "WOODS", "WOODY", "WOOED", "WOOER", "WOOF", "WOOL", "WOOLY", "WOON", "WOOPS", "WOOSH", "WOOZY", "WORD", "WORDS", "WORDY", "WORE", "WORK", "WORKS", "WORLD", "WORM", "WORMY", "WORN", "WORRY", "WORSE", "WORST", "WORTH", "WORT", "WORTS", "WOST", "WOT", "WOTS", "WOULD", "WOUND", "WOVE", "WOVEN", "WOWED", "WRACK", "WRANG", "WRAP", "WRAPT", "WRATH", "WREAK", "WRECK", "WREN", "WREST", "WRICK", "WRIED", "WRIER", "WRING", "WRIST", "WRIT", "WRITE", "WRITS", "WRONG", "WROTE", "WROTH", "WRUNG", "WRYER", "WRYLY", "WUSS", "WUSSY", "WYCH", "WYES", "WYLE", "WYND", "WYNN", "WYNS", "WYTE",
  "XEBEC", "XENIA", "XENIC", "XENON", "XERIC", "XEROX", "XERUS", "XYLAN", "XYLEM", "XYLOL", "XYLYL", "XYSTI", "XYSTS",
  "YACHT", "YACK", "YAFF", "YAGI", "YAH", "YAHS", "YAKS", "YALD", "YAMS", "YANG", "YANK", "YAPS", "YARD", "YARE", "YARN", "YAUD", "YAUP", "YAWL", "YAWN", "YAWP", "YAWS", "YAYS", "YEAH", "YEAN", "YEAR", "YEARN", "YEAS", "YEAST", "YECH", "YEGG", "YELD", "YELK", "YELL", "YELM", "YELP", "YELT", "YENS", "YEPS", "YERK", "YESES", "YETI", "YETT", "YEUK", "YEWS", "YIDS", "YIELD", "YILL", "YINS", "YIPE", "YIPS", "YIRD", "YIRK", "YIRR", "YITE", "YLEM", "YOBS", "YOCK", "YODE", "YODEL", "YODH", "YODS", "YOGA", "YOGH", "YOGI", "YOGIC", "YOGIN", "YOGIS", "YOKE", "YOKED", "YOKEL", "YOKES", "YOLK", "YOLKY", "YOMIM", "YOND", "YONI", "YONT", "YORE", "YORK", "YOUN", "YOUNG", "YOUR", "YOURN", "YOURS", "YOUSE", "YOUTH", "YOWE", "YOWL", "YOWS", "YUAN", "YUCA", "YUCH", "YUCK", "YUCKY", "YUFT", "YUGA", "YUGS", "YUKE", "YUKO", "YUKS", "YUKY", "YULE", "YUPS", "YURT", "YUTZ", "YUZU", "YWIS",
  "ZAG", "ZAGS", "ZANY", "ZAPS", "ZARF", "ZEAL", "ZEBU", "ZEDA", "ZEDS", "ZEES", "ZEIN", "ZEKS", "ZELS", "ZEP", "ZEPS", "ZERK", "ZERO", "ZEST", "ZESTY", "ZETA", "ZIGS", "ZILL", "ZINC", "ZINCY", "ZINE", "ZING", "ZINGY", "ZINKY", "ZIPS", "ZITI", "ZITS", "ZOA", "ZOEA", "ZOIC", "ZONA", "ZONAL", "ZONE", "ZONED", "ZONER", "ZONES", "ZONK", "ZOOEA", "ZOOID", "ZOOKS", "ZOOM", "ZOOMS", "ZOON", "ZOONS", "ZOOT", "ZOOTY", "ZORI", "ZOUK", "ZOWIE", "ZYGA", "ZYME"
];

// Build deduplicated uppercase dictionary
const ALL_CLUE_WORDS_SET = new Set<string>();
for (const entry of WORD_BANK) {
  ALL_CLUE_WORDS_SET.add(entry.word.toUpperCase());
  for (const clue of entry.clues) {
    ALL_CLUE_WORDS_SET.add(clue.toUpperCase());
  }
}
for (const w of EXTRA_CLUE_WORDS) {
  ALL_CLUE_WORDS_SET.add(w.toUpperCase());
}
const ALL_CLUE_WORDS = Array.from(ALL_CLUE_WORDS_SET);

export interface BotLetterResponse {
  reaction: "jibber" | "jabble";
  action: "letter" | "stop";
  letter?: string;
  targetHint?: string;
  message: string;
}

export interface BotGuessResult {
  guess: string;
  confidence: number;
  banter: string;
}

function normalize(input: string): string {
  return input.toUpperCase().replace(/[^A-Z]/g, "");
}

function getPersonaBanter(
  persona: BotPersonaId,
  kind: "jibber" | "jabble" | "stop" | "guess",
  word?: string
): string {
  const bank: Record<BotPersonaId, Record<typeof kind, string[]>> = {
    classic: {
      jibber: ["Jibber! I see where this is going!", "Jibber! Right on your wavelength.", "Jibber! Oh yeah, great word."],
      jabble: ["Jabble?! Wait, what are we spelling?!", "Jabble... I'm a little lost, improvising!", "Jabble! Bold letter choice, let's roll!"],
      stop: ["Jibber! STOP — that's a crisp clue!", "STOP! Locking that clue word in!", "Jibber! STOP — nailed it!"],
      guess: [`Ooh, easy! Is it ${word}?`, `My circuits are tingling... Is it ${word}?`, `Locking it in! Is it ${word}?`],
    },
    detective: {
      jibber: ["Jibber. Elementary deduction.", "Jibber. The pattern is unmistakable.", "Jibber. Proceeding along the trail."],
      jabble: ["Jabble?! A red herring? Adjusting...", "Jabble. The evidence is puzzling...", "Jabble! Plotting a counter-letter."],
      stop: ["Jibber. STOP — case closed on this clue.", "STOP! Sufficient evidence gathered.", "STOP. That clue speaks for itself."],
      guess: [`By deduction... Is it ${word}?`, `All clues point to one suspect: Is it ${word}?`, `Elementary! Is it ${word}?`],
    },
    poet: {
      jibber: ["Jibber! What sweet harmony!", "Jibber! Our minds rhyme together.", "Jibber! A lovely turn of letters."],
      jabble: ["Jabble?! A wild surrealist twist!", "Jabble... mysterious verse, let's weave!", "Jabble! Chaos blooms into art."],
      stop: ["Jibber! STOP — a finished stanza!", "STOP! Let this word echo.", "STOP! Pure lyrical perfection."],
      guess: [`A whisper in the wind... Is it ${word}?`, `Could the muse be singing... Is it ${word}?`, `Behold! Is it ${word}?`],
    },
    chaos: {
      jibber: ["JIBBER!! Big brain energy!", "Jibber! We are telepathic gremlins!", "Jibber! Send it!!"],
      jabble: ["JABBLE?! Are we summoning a demon?!", "Jabble!! Pure chaos, I love it!", "Jabble?! Throwing a letter at the wall!"],
      stop: ["STOP!! Mic drop on that clue!", "Jibber! STOP — ship it!", "STOP! No notes, 10/10!"],
      guess: [`Wild guess incoming: Is it ${word}?`, `YOLO! Is it ${word}?`, `Betting all my bolts: Is it ${word}?`],
    },
  };
  const list = bank[persona]?.[kind] ?? bank.classic[kind];
  return list[Math.floor(Math.random() * list.length)];
}

/**
 * Find candidate words matching the current prefix, prioritized by secret word association if provided.
 */
function findMatchingWords(
  prefix: string,
  existingClues: string[],
  secretWord?: string
): { exact: boolean; relatedMatches: string[]; dictionaryMatches: string[] } {
  const normPrefix = normalize(prefix);
  const used = new Set(existingClues.map(normalize));
  const normSecret = secretWord ? normalize(secretWord) : "";
  if (normSecret) used.add(normSecret);

  // Check if secret word is in WORD_BANK
  const relatedPool: string[] = [];
  if (normSecret) {
    const entry = WORD_BANK.find((e) => e.word === normSecret);
    if (entry) {
      relatedPool.push(...entry.clues);
    } else {
      // Check if secret word appears as a clue for other words
      for (const e of WORD_BANK) {
        if (e.clues.includes(normSecret)) {
          relatedPool.push(e.word, ...e.clues);
        }
      }
    }
  }

  const relatedMatches = Array.from(new Set(relatedPool)).filter(
    (w) => w.startsWith(normPrefix) && w.length > normPrefix.length && !used.has(w)
  );

  const dictionaryMatches = ALL_CLUE_WORDS.filter(
    (w) => w.startsWith(normPrefix) && w.length > normPrefix.length && !used.has(w)
  );

  const exact = normPrefix.length >= 3 && ALL_CLUE_WORDS_SET.has(normPrefix) && !used.has(normPrefix);
  return { exact, relatedMatches, dictionaryMatches };
}

/**
 * Called when the App opens a brand new clue word (first letter).
 */
export function startBotClueLetter(
  existingClues: string[],
  secretWord: string | undefined,
  persona: BotPersonaId
): BotLetterResponse {
  const used = new Set(existingClues.map(normalize));
  const normSecret = secretWord ? normalize(secretWord) : "";
  if (normSecret) used.add(normSecret);

  let pool: string[] = [];
  if (normSecret) {
    const entry = WORD_BANK.find((e) => e.word === normSecret);
    if (entry) {
      pool = entry.clues.filter((c) => !used.has(c));
    }
  }
  if (pool.length === 0) {
    // Pick from evocative common clue starters
    const starters = [
      "HOT", "COLD", "BIG", "FAST", "SWEET", "BLUE", "RED", "GOLD", "NIGHT", "WATER",
      "FIRE", "SOFT", "ROUND", "WILD", "BRIGHT", "GREEN", "MAGIC", "SOUND", "PARTY", "OCEAN",
    ].filter((w) => !used.has(w));
    pool = starters.length > 0 ? starters : ["STAR", "GLOW", "FUN"];
  }

  const chosen = pool[Math.floor(Math.random() * pool.length)];
  return {
    reaction: "jibber",
    action: "letter",
    letter: chosen[0],
    targetHint: chosen,
    message: `Jibber! I'll kick off this clue with "${chosen[0]}"!`,
  };
}

/**
 * Called after the human adds a letter in the messages-style clue chat.
 */
export function respondToHumanLetter(
  currentWord: string,
  existingClues: string[],
  secretWord: string | undefined,
  persona: BotPersonaId
): BotLetterResponse {
  const norm = normalize(currentWord);
  if (!norm) {
    return startBotClueLetter(existingClues, secretWord, persona);
  }

  const { exact, relatedMatches, dictionaryMatches } = findMatchingWords(
    norm,
    existingClues,
    secretWord
  );

  // If the current word is already a complete word and either has no longer related matches
  // or is already >= 4 letters (or 3 letters with high stop chance), Bot can call STOP!
  const stopThreshold = persona === "chaos" ? 6 : persona === "poet" ? 5 : 4;
  if (exact) {
    const hasRelatedLonger = relatedMatches.length > 0;
    const shouldStop =
      !hasRelatedLonger &&
      (norm.length >= stopThreshold ||
        dictionaryMatches.length === 0 ||
        (norm.length >= 3 && Math.random() < 0.55));

    if (shouldStop) {
      return {
        reaction: "jibber",
        action: "stop",
        message: getPersonaBanter(persona, "stop"),
      };
    }
  }

  // Prefer related matches first (when secret word is known), then common WORD_BANK clues, then dictionary matches
  const commonBankMatches = dictionaryMatches.filter((w) =>
    WORD_BANK.some((entry) => entry.word === w || entry.clues.includes(w))
  );
  const candidates =
    relatedMatches.length > 0
      ? relatedMatches
      : commonBankMatches.length > 0
      ? commonBankMatches
      : dictionaryMatches;

  if (candidates.length > 0) {
    // Sort candidates so simple, common 4-5 letter words are favored
    const sorted = [...candidates].sort((a, b) => {
      const ideal = persona === "chaos" ? 5 : 4;
      return Math.abs(a.length - ideal) - Math.abs(b.length - ideal);
    });
    const topPool = sorted.slice(0, Math.min(4, sorted.length));
    const chosen = topPool[Math.floor(Math.random() * topPool.length)];
    const nextLetter = chosen[norm.length];
    return {
      reaction: "jibber",
      action: "letter",
      letter: nextLetter,
      targetHint: chosen,
      message: getPersonaBanter(persona, "jibber"),
    };
  }

  // No known English word starts with this prefix -> JABBLE!
  // If already long (>= 6 letters) and confused, suggest STOP so it doesn't drag forever
  if (norm.length >= 6) {
    return {
      reaction: "jabble",
      action: "stop",
      message: "Jabble?! My circuits are tangled — STOP! Let's lock this mystery word!",
    };
  }

  // Pick a playful vowel or common consonant to try to rescue the word
  const lastChar = norm[norm.length - 1];
  const isVowel = "AEIOU".includes(lastChar);
  const rescuePool = isVowel ? ["R", "S", "T", "N", "L", "K"] : ["A", "E", "O", "I", "U"];
  const rescueLetter = rescuePool[Math.floor(Math.random() * rescuePool.length)];

  return {
    reaction: "jabble",
    action: "letter",
    letter: rescueLetter,
    message: getPersonaBanter(persona, "jabble"),
  };
}

function similarityScore(a: string, b: string): number {
  if (a === b) return 12;
  if (a.length >= 3 && b.length >= 3) {
    if (a.includes(b) || b.includes(a)) return 7;
    if (a.slice(0, 3) === b.slice(0, 3)) return 5;
  }
  return 0;
}

/**
 * Given 3 clues from the humans during an App-Guesser round, pick the best word guess!
 */
export function guessWordFromClues(
  rawClues: [string, string, string],
  persona: BotPersonaId,
  rejectedGuesses: string[] = []
): BotGuessResult {
  const clues = rawClues.map(normalize).filter(Boolean);
  const rejected = new Set(rejectedGuesses.map(normalize));

  let bestEntry: WordEntry | null = null;
  let bestScore = -1;

  for (const entry of WORD_BANK) {
    if (rejected.has(entry.word)) continue;
    // Don't guess one of the clues verbatim unless nothing else matches
    if (clues.includes(entry.word)) continue;

    let score = 0;
    let matchedClues = 0;

    for (const clue of clues) {
      let bestForClue = 0;
      for (const knownClue of entry.clues) {
        const s = similarityScore(clue, knownClue);
        if (s > bestForClue) bestForClue = s;
      }
      if (similarityScore(clue, entry.category.toUpperCase()) > 0) {
        bestForClue = Math.max(bestForClue, 4);
      }
      if (bestForClue > 0) {
        matchedClues += 1;
        score += bestForClue;
      }
    }

    // Bonus for matching multiple clues (intersection!)
    if (matchedClues >= 2) score += matchedClues * 6;
    if (matchedClues === 3) score += 12;

    // Slight tie-breaker jitter for variety
    score += Math.random() * 0.4;

    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  if (bestEntry && bestScore >= 4) {
    const confidence = Math.min(99, Math.round(45 + bestScore * 1.4));
    return {
      guess: bestEntry.word,
      confidence,
      banter: getPersonaBanter(persona, "guess", bestEntry.word),
    };
  }

  // Fallback: pick an unrejected fun word that shares letters/vibes with the clues
  const fallbackPool = WORD_BANK.filter((e) => !rejected.has(e.word) && !clues.includes(e.word));
  const fallback =
    fallbackPool[Math.floor(Math.random() * fallbackPool.length)]?.word ?? "MAGIC";
  return {
    guess: fallback,
    confidence: 38,
    banter: getPersonaBanter(persona, "guess", fallback),
  };
}
