export type Lang = 'en' | 'pt-BR';

export interface BiText {
  en: string;
  'pt-BR': string;
}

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

export type AbilityType = 'tap' | 'paid' | 'passive' | 'triggered' | 'loot';

export interface CardAbility {
  type: AbilityType;
  costLabel?: BiText;
  triggerNum?: number; // Circled number trigger e.g. ①
  text: BiText;
}

export interface CardStats {
  hp: number;
  evasion?: number;
  attack: number;
}

export interface CardDef {
  id: string;
  type: CardType;
  name: BiText;
  artKey: string;
  stats?: CardStats;
  abilities: CardAbility[];
  flavor?: BiText;
  reward?: BiText;
  souls?: number;
  keywords?: Keyword[];
  border: 'gold' | 'silver' | 'loot' | 'monster' | 'curse' | 'character' | 'room' | 'soul';
  setTag?: string;
}

export interface CardInstance {
  uid: string;
  cardId: string;
  tapped: boolean;
  damage: number;
  counters: number;
  counterLabel?: BiText;
  eternalOverride?: boolean;
  isTempSoul?: boolean;
}

export interface MonsterSlot {
  slotIndex: number;
  cards: CardInstance[]; // Topmost = cards[cards.length - 1] is in play; lower ones are "Covered in a Slot"
  indomitableExpanded?: boolean;
}

export interface PlayerState {
  id: 'player' | 'rival';
  name: BiText;
  character: CardInstance;
  items: CardInstance[];
  curses: CardInstance[];
  souls: CardInstance[];
  hand: CardInstance[];
  coins: number;
  hp: number;
  maxHp: number;
  attack: number;
  tempAttackBonus: number;
  tempRollBonus: number;
  lootPlaysLeft: number;
  attacksLeft: number;
  purchasesLeft: number;
  deadThisTurn: boolean;
  damagePrevention: number;
  guppyCount?: number;
}

export type StackItemKind =
  | 'loot'
  | 'ability'
  | 'trigger'
  | 'dice_roll'
  | 'combat_damage'
  | 'damage'
  | 'death'
  | 'event'
  | 'attack_declaration'
  | 'purchase_declaration';

export interface StackEntry {
  id: string;
  kind: StackItemKind;
  controller: 'player' | 'rival' | 'game';
  title: BiText;
  description: BiText;
  sourceCardId?: string;
  sourceUid?: string;
  targetDescription?: BiText;
  targetUid?: string;
  targetKind?: 'monster' | 'player' | 'rival' | 'item' | 'stack_entry' | 'dice_roll';
  diceValue?: number;
  diceBaseValue?: number;
  diceModifier?: number;
  diceStep?: 1 | 2 | 3 | 4 | 5;
  diceTargetEvasion?: number;
  damageAmount?: number;
  canceled?: boolean;
  fizzled?: boolean;
  payload?: Record<string, unknown>;
}

export type TurnPhase = 'setup' | 'start_recharge' | 'start_triggers' | 'start_loot' | 'action' | 'combat' | 'end_triggers' | 'end_discard' | 'end_room' | 'end_heal';

export interface BarterOffer {
  id: string;
  from: 'rival';
  askCoins: number;
  message: BiText;
  promise: BiText;
  active: boolean;
  accepted?: boolean;
}

export interface GameLogEntry {
  id: string;
  text: BiText;
  tone: 'info' | 'action' | 'stack' | 'combat' | 'soul' | 'danger' | 'rule';
}

export interface BoardState {
  phase: TurnPhase;
  activePlayer: 'player' | 'rival';
  priorityHolder: 'player' | 'rival' | 'none';
  turnNumber: number;
  monsterKilledThisTurn: boolean;
  player: PlayerState;
  rival: PlayerState;
  shopSlots: (CardInstance | null)[];
  monsterSlots: MonsterSlot[];
  roomSlot: CardInstance | null;
  bonusSouls: { card: CardInstance; claimedBy: 'player' | 'rival' | null }[];
  lootDeckCount: number;
  treasureDeckCount: number;
  monsterDeckCount: number;
  roomDeckCount: number;
  lootDiscard: CardInstance[];
  treasureDiscard: CardInstance[];
  monsterDiscard: CardInstance[];
  roomDiscard: CardInstance[];
  stack: StackEntry[];
  combatTargetSlot: number | null;
  activeBarter: BarterOffer | null;
  winner: 'player' | 'rival' | null;
  logs: GameLogEntry[];
}

export type TutorialActionType =
  | 'NEXT_STEP'
  | 'INSPECT_CARD'
  | 'RECHARGE_START'
  | 'LOOT_STEP'
  | 'PLAY_LOOT'
  | 'TAP_CHARACTER'
  | 'ACTIVATE_ITEM'
  | 'ACTIVATE_PAID_ITEM'
  | 'ACTIVATE_ROOM'
  | 'DECLARE_PURCHASE'
  | 'BUY_SHOP_SLOT'
  | 'DECLARE_ATTACK'
  | 'ATTACK_MONSTER_SLOT'
  | 'ATTACK_MONSTER_DECK'
  | 'CHOOSE_COVER_SLOT'
  | 'ROLL_ATTACK'
  | 'PASS_PRIORITY'
  | 'ASSIGN_CURSE'
  | 'CHOOSE_DEATH_PENALTY'
  | 'ACCEPT_BARTER'
  | 'DECLINE_BARTER'
  | 'DISCARD_ROOM'
  | 'KEEP_ROOM'
  | 'END_TURN'
  | 'CLAIM_BONUS_SOUL';

export interface TutorialStep {
  id: string;
  title: BiText;
  instruction: BiText;
  extendedRuleTitle: BiText;
  extendedRuleBody: BiText;
  expectedAction: TutorialActionType;
  expectedCardId?: string;
  expectedSlot?: number;
  spotlightTarget: string; // data-tutorial-id selector
  hint: BiText;
  ctaLabel?: BiText; // For NEXT_STEP or explicit confirmation prompts
}

export interface TutorialChapter {
  id: string;
  number: number;
  act: 1 | 2 | 3 | 4;
  title: BiText;
  subtitle: BiText;
  mechanicsCovered: BiText[];
  createInitialBoard: () => BoardState;
  steps: TutorialStep[];
}
