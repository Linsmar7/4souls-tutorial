export type Lang = 'en' | 'pt-BR';

export interface BiText {
  en: string;
  'pt-BR': string;
}

export type SeatId = 'player' | 'cain' | 'judas' | 'maggy';

export type CardType =
  | 'character'
  | 'starting_item'
  | 'treasure_active'
  | 'treasure_paid'
  | 'treasure_passive'
  | 'loot'
  | 'trinket'
  | 'ambush'
  | 'monster'
  | 'boss'
  | 'epic_boss'
  | 'event'
  | 'curse'
  | 'room'
  | 'bonus_soul';

export type Keyword =
  | 'eternal'
  | 'trinket'
  | 'ambush'
  | 'guppy'
  | 'curse'
  | 'indomitable'
  | 'roll'
  | 'team_up'
  | 'familiar'
  | 'dig';

export interface CardStats {
  hp: number;
  evasion?: number;
  attack: number;
}

export interface CardDef {
  id: string;
  type: CardType;
  name: BiText;
  stats?: CardStats;
  summary: BiText;
  souls?: number;
  keywords?: Keyword[];
  isHorizontal?: boolean; // Rooms are landscape
}

export interface CardInstance {
  uid: string;
  cardId: string;
  tapped: boolean;
  damage: number;
  counters: number;
}

export interface MonsterSlot {
  slotIndex: number;
  cards: CardInstance[]; // Topmost = cards[cards.length - 1]
  indomitableExpanded?: boolean;
}

export interface SeatState {
  id: SeatId;
  name: BiText;
  isHuman?: boolean;
  character: CardInstance;
  items: CardInstance[];
  curses: CardInstance[];
  souls: CardInstance[];
  hand: CardInstance[]; // Hidden count for bots, real cards for human
  coins: number;
  hp: number;
  maxHp: number;
  attack: number;
  lootPlaysLeft: number;
  deadThisTurn: boolean;
  speech?: BiText | null; // Live tabletop speech bubble for bots
}

export type StackItemKind = 'loot' | 'ability' | 'dice_roll' | 'damage' | 'event';

export interface StackEntry {
  id: string;
  kind: StackItemKind;
  controller: SeatId | 'game';
  title: BiText;
  description: BiText;
  cardId?: string;
  diceValue?: number;
  diceStep?: 1 | 2 | 3 | 4 | 5;
  diceTargetEvasion?: number;
}

export type TurnPhase =
  | 'setup'
  | 'start_recharge'
  | 'start_loot'
  | 'action'
  | 'combat'
  | 'end_room'
  | 'end_heal';

export interface BarterOffer {
  askCoins: number;
  message: BiText;
  promise: BiText;
  active: boolean;
}

export interface GameLogEntry {
  id: string;
  text: BiText;
  tone: 'info' | 'action' | 'stack' | 'combat' | 'soul' | 'danger';
}

export interface MatchBoardState {
  phase: TurnPhase;
  activeSeat: SeatId;
  prioritySeat: SeatId;
  turnNumber: number;
  seats: Record<SeatId, SeatState>;
  shopSlots: (CardInstance | null)[];
  monsterSlots: MonsterSlot[];
  roomSlot: CardInstance | null;
  bonusSouls: { card: CardInstance; claimedBy: SeatId | null }[];
  lootDeckCount: number;
  treasureDeckCount: number;
  monsterDeckCount: number;
  roomDeckCount: number;
  stack: StackEntry[];
  combatTargetSlot: number | null;
  activeBarter: BarterOffer | null;
  winner: SeatId | null;
  logs: GameLogEntry[];
}

export type MatchActionType =
  | 'CONTINUE'
  | 'RECHARGE_START'
  | 'LOOT_STEP'
  | 'PLAY_LOOT'
  | 'TAP_CHARACTER'
  | 'ACTIVATE_ITEM'
  | 'ACTIVATE_PAID_ITEM'
  | 'ACTIVATE_ROOM'
  | 'BUY_SHOP_SLOT'
  | 'ATTACK_MONSTER_SLOT'
  | 'ATTACK_MONSTER_DECK'
  | 'CHOOSE_COVER_SLOT'
  | 'ROLL_ATTACK'
  | 'PASS_PRIORITY'
  | 'ASSIGN_CURSE'
  | 'CHOOSE_DEATH_PENALTY'
  | 'ACCEPT_BARTER'
  | 'DISCARD_ROOM'
  | 'CLAIM_BONUS_SOUL'
  | 'END_TURN';

export type MatchStageId = 'setup' | 'turn_shop' | 'combat_stack' | 'tricks_death' | 'advanced' | 'victory';

export interface MatchStep {
  id: string;
  stage: MatchStageId;
  title: BiText;
  body: BiText;
  tip?: BiText;
  expectedAction: MatchActionType;
  expectedCardId?: string;
  expectedSlot?: number;
  anchorId: string; // data-tutorial-id to point tooltip at
  preferredSide?: 'top' | 'bottom' | 'left' | 'right' | 'center';
  ctaLabel?: BiText; // For CONTINUE pauses
}
