import React from 'react';

export const IconHeart: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <path
      d="M12 21C12 21 3 15.2 3 8.8C3 5.7 5.4 3.5 8.2 3.5C10 3.5 11.4 4.5 12 5.8C12.6 4.5 14 3.5 15.8 3.5C18.6 3.5 21 5.7 21 8.8C21 15.2 12 21 12 21Z"
      fill="#d92b36"
      stroke="#1a110d"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <path d="M6.8 7.6C7.2 6.6 8.2 6 9.3 6.1" stroke="#ff9aa2" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const IconDice: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <rect x="3" y="3" width="18" height="18" rx="3.5" fill="#f2ece1" stroke="#1a110d" strokeWidth="2.2" />
    <circle cx="8" cy="8" r="1.5" fill="#1a110d" />
    <circle cx="16" cy="8" r="1.5" fill="#1a110d" />
    <circle cx="12" cy="12" r="1.5" fill="#1a110d" />
    <circle cx="8" cy="16" r="1.5" fill="#1a110d" />
    <circle cx="16" cy="16" r="1.5" fill="#1a110d" />
  </svg>
);

export const IconSword: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <path d="M19.5 4.5L10.5 13.5" stroke="#dce4ea" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M19.5 4.5L10.5 13.5" stroke="#1a110d" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M8 11L13 16" stroke="#c8922d" strokeWidth="2.8" strokeLinecap="round" />
    <path d="M9.5 14.5L5.5 18.5" stroke="#7c4b27" strokeWidth="3" strokeLinecap="round" />
    <circle cx="5" cy="19" r="1.6" fill="#e5b349" stroke="#1a110d" strokeWidth="1.4" />
  </svg>
);

export const IconSoul: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <path
      d="M12 2.5C8 2.5 5.2 5.4 5.2 9.5V18.8C5.2 19.6 6.1 20 6.7 19.4L8.6 17.6L10.5 19.8C11.1 20.4 12.1 20.4 12.7 19.8L14.6 17.6L16.7 19.5C17.3 20 18.4 19.6 18.4 18.8V9.5C18.4 5.4 16 2.5 12 2.5Z"
      fill="#8ce7ff"
      stroke="#1a110d"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <circle cx="9.6" cy="9.5" r="1.5" fill="#1a110d" />
    <circle cx="14.4" cy="9.5" r="1.5" fill="#1a110d" />
    <ellipse cx="12" cy="12.6" rx="1.6" ry="1.1" fill="#1a110d" />
  </svg>
);

export const IconCoin: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <circle cx="12" cy="12" r="9" fill="#e5b349" stroke="#1a110d" strokeWidth="2.2" />
    <circle cx="12" cy="12" r="6.2" fill="none" stroke="#9c6a1a" strokeWidth="1.4" />
    <text x="12" y="16" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1a110d">¢</text>
  </svg>
);

export const IconEternal: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <path
      d="M7.5 15.5C5.3 15.5 3.5 13.9 3.5 12C3.5 10.1 5.3 8.5 7.5 8.5C10.5 8.5 13.5 15.5 16.5 15.5C18.7 15.5 20.5 13.9 20.5 12C20.5 10.1 18.7 8.5 16.5 8.5C13.5 8.5 10.5 15.5 7.5 15.5Z"
      stroke="#ffd859"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    <path
      d="M7.5 15.5C5.3 15.5 3.5 13.9 3.5 12C3.5 10.1 5.3 8.5 7.5 8.5C10.5 8.5 13.5 15.5 16.5 15.5C18.7 15.5 20.5 13.9 20.5 12C20.5 10.1 18.7 8.5 16.5 8.5C13.5 8.5 10.5 15.5 7.5 15.5Z"
      stroke="#1a110d"
      strokeWidth="1.1"
      strokeLinecap="round"
    />
  </svg>
);

export const CardArt: React.FC<{ artKey: string; className?: string }> = ({ artKey, className = 'w-full h-full' }) => {
  switch (artKey) {
    case 'isaac':
      return (
        <svg viewBox="0 0 120 84" className={className}>
          <rect width="120" height="84" fill="#d9c6b2" />
          <ellipse cx="60" cy="76" rx="28" ry="6" fill="rgba(26,17,13,0.22)" />
          {/* Body */}
          <path d="M47 56 C47 72, 73 72, 73 56 Z" fill="#f4cfc2" stroke="#1a110d" strokeWidth="3" />
          {/* Head */}
          <ellipse cx="60" cy="36" rx="25" ry="21" fill="#f7d5c8" stroke="#1a110d" strokeWidth="3.2" />
          {/* Tear streams */}
          <path d="M44 42 C41 51, 41 62, 46 66 C50 66, 51 54, 49 42 Z" fill="#7ec9ee" opacity="0.88" />
          <path d="M76 42 C79 51, 79 62, 74 66 C70 66, 69 54, 71 42 Z" fill="#7ec9ee" opacity="0.88" />
          {/* Eyes */}
          <circle cx="48" cy="37" r="6" fill="#1a110d" />
          <circle cx="72" cy="37" r="6" fill="#1a110d" />
          <circle cx="46" cy="35" r="2.2" fill="#fff" />
          <circle cx="70" cy="35" r="2.2" fill="#fff" />
          {/* Sad mouth */}
          <path d="M54 47 Q60 42 66 47" stroke="#1a110d" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'judas':
      return (
        <svg viewBox="0 0 120 84" className={className}>
          <rect width="120" height="84" fill="#ccb7a4" />
          <ellipse cx="60" cy="77" rx="26" ry="5" fill="rgba(26,17,13,0.24)" />
          <path d="M48 58 C48 73, 72 73, 72 58 Z" fill="#f4cfc2" stroke="#1a110d" strokeWidth="3" />
          <ellipse cx="60" cy="42" rx="22" ry="18" fill="#f5d1c4" stroke="#1a110d" strokeWidth="3" />
          {/* Fez Hat */}
          <path d="M46 26 L51 9 L69 9 L74 26 Z" fill="#b3242b" stroke="#1a110d" strokeWidth="3" strokeLinejoin="round" />
          <path d="M69 11 C78 14, 80 22, 77 28" stroke="#e5b349" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          {/* Smug/Stern Eyes */}
          <circle cx="50" cy="42" r="5" fill="#1a110d" />
          <circle cx="70" cy="42" r="5" fill="#1a110d" />
          <path d="M44 35 L56 38 M76 35 L64 38" stroke="#1a110d" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M54 50 Q60 54 66 49" stroke="#1a110d" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'the_d6':
      return (
        <svg viewBox="0 0 120 84" className={className}>
          <rect width="120" height="84" fill="#f0d9a8" />
          <circle cx="60" cy="42" r="34" fill="#ffe79e" opacity="0.55" />
          <g transform="rotate(-10 60 42)">
            <rect x="37" y="19" width="46" height="46" rx="8" fill="#c9292f" stroke="#1a110d" strokeWidth="3.5" />
            <circle cx="49" cy="31" r="4" fill="#fff5e6" stroke="#1a110d" strokeWidth="1.5" />
            <circle cx="71" cy="31" r="4" fill="#fff5e6" stroke="#1a110d" strokeWidth="1.5" />
            <circle cx="49" cy="42" r="4" fill="#fff5e6" stroke="#1a110d" strokeWidth="1.5" />
            <circle cx="71" cy="42" r="4" fill="#fff5e6" stroke="#1a110d" strokeWidth="1.5" />
            <circle cx="49" cy="53" r="4" fill="#fff5e6" stroke="#1a110d" strokeWidth="1.5" />
            <circle cx="71" cy="53" r="4" fill="#fff5e6" stroke="#1a110d" strokeWidth="1.5" />
          </g>
        </svg>
      );
    case 'book_of_belial':
      return (
        <svg viewBox="0 0 120 84" className={className}>
          <rect width="120" height="84" fill="#5e2424" />
          <rect x="34" y="13" width="52" height="58" rx="5" fill="#9c1e24" stroke="#1a110d" strokeWidth="3.5" />
          <rect x="34" y="13" width="11" height="58" rx="3" fill="#6b1216" stroke="#1a110d" strokeWidth="3" />
          <circle cx="64" cy="42" r="14" fill="none" stroke="#ffd166" strokeWidth="2.5" />
          <path d="M64 29 L72 51 L52 37 L76 37 L56 51 Z" fill="none" stroke="#ffd166" strokeWidth="2.2" strokeLinejoin="round" />
        </svg>
      );
    case 'meat':
      return (
        <svg viewBox="0 0 120 84" className={className}>
          <rect width="120" height="84" fill="#dde5eb" />
          <path d="M22 44 L96 44" stroke="#fff7ec" strokeWidth="10" strokeLinecap="round" />
          <path d="M22 44 L96 44" stroke="#1a110d" strokeWidth="3" strokeLinecap="round" />
          <circle cx="22" cy="40" r="5" fill="#fff7ec" stroke="#1a110d" strokeWidth="2.5" />
          <circle cx="22" cy="48" r="5" fill="#fff7ec" stroke="#1a110d" strokeWidth="2.5" />
          <circle cx="96" cy="40" r="5" fill="#fff7ec" stroke="#1a110d" strokeWidth="2.5" />
          <circle cx="96" cy="48" r="5" fill="#fff7ec" stroke="#1a110d" strokeWidth="2.5" />
          <ellipse cx="60" cy="43" rx="28" ry="20" fill="#c23636" stroke="#1a110d" strokeWidth="3.5" />
          <ellipse cx="52" cy="36" rx="10" ry="5" fill="#e86f6f" opacity="0.6" />
        </svg>
      );
    case 'the_relic':
      return (
        <svg viewBox="0 0 120 84" className={className}>
          <rect width="120" height="84" fill="#d3e3f0" />
          <path d="M60 12 L72 28 L60 72 L48 28 Z" fill="#9cd3f5" stroke="#1a110d" strokeWidth="3" strokeLinejoin="round" />
          <rect x="40" y="28" width="40" height="12" rx="4" fill="#e5b349" stroke="#1a110d" strokeWidth="3" />
          <rect x="54" y="14" width="12" height="54" rx="4" fill="#e5b349" stroke="#1a110d" strokeWidth="3" />
          <circle cx="60" cy="34" r="5" fill="#8ce7ff" stroke="#1a110d" strokeWidth="2" />
        </svg>
      );
    case 'battery_pack':
    case 'lil_battery':
      return (
        <svg viewBox="0 0 120 84" className={className}>
          <rect width="120" height="84" fill={artKey === 'battery_pack' ? '#efe2b8' : '#b8d3e3'} />
          <rect x="40" y="20" width="40" height="50" rx="5" fill="#3a454d" stroke="#1a110d" strokeWidth="3.2" />
          <rect x="50" y="12" width="20" height="9" rx="2" fill="#c2ccd4" stroke="#1a110d" strokeWidth="2.8" />
          <rect x="44" y="45" width="32" height="21" rx="2" fill="#f0c43e" />
          <path d="M63 26 L53 45 L61 45 L56 62 L70 40 L62 40 Z" fill="#fff07c" stroke="#1a110d" strokeWidth="2.2" strokeLinejoin="round" />
        </svg>
      );
    case 'guppys_head':
    case 'guppys_hairball':
    case 'soul_of_guppy':
      return (
        <svg viewBox="0 0 120 84" className={className}>
          <rect width="120" height="84" fill={artKey === 'soul_of_guppy' ? '#bfefff' : '#d5c7c2'} />
          {/* Cat ears */}
          <path d="M36 32 L38 14 L52 24 Z" fill="#2b2628" stroke="#1a110d" strokeWidth="3" strokeLinejoin="round" />
          <path d="M84 32 L82 14 L68 24 Z" fill="#2b2628" stroke="#1a110d" strokeWidth="3" strokeLinejoin="round" />
          {/* Cat head */}
          <ellipse cx="60" cy="46" rx="26" ry="22" fill={artKey === 'guppys_hairball' ? '#4a4347' : '#2b2628'} stroke="#1a110d" strokeWidth="3.2" />
          {/* White chin */}
          <ellipse cx="60" cy="54" rx="14" ry="10" fill="#f0ece8" />
          {/* X eyes or ghost eyes */}
          {artKey === 'soul_of_guppy' ? (
            <>
              <circle cx="50" cy="42" r="4.5" fill="#8ce7ff" />
              <circle cx="70" cy="42" r="4.5" fill="#8ce7ff" />
            </>
          ) : (
            <>
              <path d="M46 39 L53 46 M53 39 L46 46" stroke="#f0ece8" strokeWidth="2.8" strokeLinecap="round" />
              <path d="M67 39 L74 46 M74 39 L67 46" stroke="#f0ece8" strokeWidth="2.8" strokeLinecap="round" />
            </>
          )}
          <path d="M56 53 L60 56 L64 53" stroke="#1a110d" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'bum_bo':
      return (
        <svg viewBox="0 0 120 84" className={className}>
          <rect width="120" height="84" fill="#e9d29c" />
          <ellipse cx="60" cy="46" rx="25" ry="23" fill="#e5b89a" stroke="#1a110d" strokeWidth="3.2" />
          <circle cx="50" cy="40" r="4.5" fill="#1a110d" />
          <circle cx="70" cy="40" r="4.5" fill="#1a110d" />
          <rect x="49" y="51" width="22" height="9" rx="3" fill="#1a110d" />
          <rect x="52" y="51" width="5" height="5" fill="#fff" />
          <rect x="63" y="51" width="5" height="5" fill="#fff" />
          <circle cx="92" cy="24" r="10" fill="#e5b349" stroke="#1a110d" strokeWidth="2.5" />
          <text x="92" y="28" textAnchor="middle" fontSize="12" fontWeight="900" fill="#1a110d">¢</text>
        </svg>
      );
    case 'mr_boom':
    case 'bomb':
    case 'troll_bombs':
      return (
        <svg viewBox="0 0 120 84" className={className}>
          <rect width="120" height="84" fill={artKey === 'troll_bombs' ? '#5e2121' : '#b7c7d2'} />
          <circle cx="60" cy="48" r="23" fill="#3a3d42" stroke="#1a110d" strokeWidth="3.4" />
          <rect x="53" y="20" width="14" height="8" rx="2" fill="#5e6269" stroke="#1a110d" strokeWidth="2.6" />
          <path d="M60 20 Q68 8 80 12" stroke="#d9b27c" strokeWidth="3.2" fill="none" strokeLinecap="round" />
          <circle cx="82" cy="12" r="5" fill="#ff9d2e" stroke="#d92b36" strokeWidth="2" />
          {artKey === 'troll_bombs' ? (
            <>
              <circle cx="52" cy="46" r="3" fill="#fff" />
              <circle cx="68" cy="46" r="3" fill="#fff" />
              <path d="M48 55 Q60 63 72 55" stroke="#fff" strokeWidth="2.6" fill="none" />
            </>
          ) : (
            <ellipse cx="52" cy="40" rx="6" ry="4" fill="#70757d" transform="rotate(-25 52 40)" />
          )}
        </svg>
      );
    case 'spoon_bender':
      return (
        <svg viewBox="0 0 120 84" className={className}>
          <rect width="120" height="84" fill="#d9c6eb" />
          <path d="M40 68 Q62 50 56 32 Q53 20 68 18" stroke="#c8d2d9" strokeWidth="7" fill="none" strokeLinecap="round" />
          <path d="M40 68 Q62 50 56 32 Q53 20 68 18" stroke="#1a110d" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <ellipse cx="72" cy="19" rx="11" ry="7" fill="#dce4ea" stroke="#1a110d" strokeWidth="2.8" />
        </svg>
      );
    case 'cents_3':
    case 'cents_4':
    case 'cents_5':
    case 'counterfeit_penny':
    case 'soul_of_greed': {
      const label =
        artKey === 'cents_3' ? '3¢' : artKey === 'cents_4' ? '4¢' : artKey === 'cents_5' ? '5¢' : artKey === 'soul_of_greed' ? '25¢' : '+1¢';
      return (
        <svg viewBox="0 0 120 84" className={className}>
          <rect width="120" height="84" fill={artKey === 'counterfeit_penny' ? '#d8dfe4' : '#9eb8c7'} />
          <circle cx="44" cy="48" r="18" fill="#d49635" stroke="#1a110d" strokeWidth="3" />
          <circle cx="76" cy="48" r="18" fill="#d49635" stroke="#1a110d" strokeWidth="3" />
          <circle cx="60" cy="40" r="22" fill="#f0c34e" stroke="#1a110d" strokeWidth="3.4" />
          <circle cx="60" cy="40" r="16" fill="none" stroke="#9c6a1a" strokeWidth="1.8" />
          <text x="60" y="47" textAnchor="middle" fontSize="18" fontWeight="900" fill="#1a110d">
            {label}
          </text>
        </svg>
      );
    }
    case 'butter_bean':
      return (
        <svg viewBox="0 0 120 84" className={className}>
          <rect width="120" height="84" fill="#b3ccd9" />
          <path
            d="M36 52 C28 32, 48 16, 68 22 C86 27, 90 52, 74 62 C58 72, 42 66, 36 52 Z"
            fill="#f2e6c9"
            stroke="#1a110d"
            strokeWidth="3.4"
          />
          <path d="M52 38 Q60 44 64 34" stroke="#8a7452" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M22 24 L30 30 M96 22 L88 29 M96 60 L88 55" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'dice_shard':
      return (
        <svg viewBox="0 0 120 84" className={className}>
          <rect width="120" height="84" fill="#a8c3d4" />
          <polygon points="34,64 56,16 88,50 62,70" fill="#f4efe4" stroke="#1a110d" strokeWidth="3.2" strokeLinejoin="round" />
          <circle cx="56" cy="44" r="4" fill="#1a110d" />
          <circle cx="69" cy="52" r="4" fill="#1a110d" />
        </svg>
      );
    case 'soul_heart':
      return (
        <svg viewBox="0 0 120 84" className={className}>
          <rect width="120" height="84" fill="#89a8ba" />
          <path
            d="M60 70 C60 70 26 50 26 30 C26 19 35 12 45 12 C52 12 57 16 60 22 C63 16 68 12 75 12 C85 12 94 19 94 30 C94 50 60 70 60 70 Z"
            fill="#7bd8f7"
            stroke="#1a110d"
            strokeWidth="3.4"
            strokeLinejoin="round"
          />
          <path d="M40 26 C42 21 47 19 52 20" stroke="#e4f9ff" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'the_lost_soul':
    case 'soul_of_gluttony':
      return (
        <svg viewBox="0 0 120 84" className={className}>
          <rect width="120" height="84" fill="#9cd7eb" />
          <path
            d="M60 12 C42 12 34 25 34 42 V68 L45 60 L54 70 L66 60 L76 70 L86 62 V42 C86 25 78 12 60 12 Z"
            fill="#f3fbff"
            stroke="#1a110d"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <circle cx="50" cy="36" r="5" fill="#1a110d" />
          <circle cx="70" cy="36" r="5" fill="#1a110d" />
          <ellipse cx="60" cy="48" rx="6" ry="4" fill="#1a110d" />
        </svg>
      );
    case 'fly':
      return (
        <svg viewBox="0 0 120 84" className={className}>
          <rect width="120" height="84" fill="#5e3a32" />
          <ellipse cx="42" cy="32" rx="18" ry="11" fill="#d9e5ec" stroke="#1a110d" strokeWidth="2.6" transform="rotate(-24 42 32)" />
          <ellipse cx="78" cy="32" rx="18" ry="11" fill="#d9e5ec" stroke="#1a110d" strokeWidth="2.6" transform="rotate(24 78 32)" />
          <circle cx="60" cy="46" r="16" fill="#211d1d" stroke="#1a110d" strokeWidth="3" />
          <circle cx="53" cy="44" r="4.5" fill="#d92b36" />
          <circle cx="67" cy="44" r="4.5" fill="#d92b36" />
        </svg>
      );
    case 'gaper':
      return (
        <svg viewBox="0 0 120 84" className={className}>
          <rect width="120" height="84" fill="#5b2b2b" />
          <ellipse cx="60" cy="44" rx="25" ry="23" fill="#cfa294" stroke="#1a110d" strokeWidth="3.4" />
          <circle cx="49" cy="38" r="6" fill="#1a110d" />
          <circle cx="71" cy="38" r="6" fill="#1a110d" />
          <circle cx="49" cy="38" r="2" fill="#e63946" />
          <circle cx="71" cy="38" r="2" fill="#e63946" />
          <ellipse cx="60" cy="54" rx="10" ry="8" fill="#591216" stroke="#1a110d" strokeWidth="2.5" />
        </svg>
      );
    case 'big_spider':
      return (
        <svg viewBox="0 0 120 84" className={className}>
          <rect width="120" height="84" fill="#462b26" />
          <path d="M44 42 L20 26 M44 48 L18 50 M46 54 L24 70 M76 42 L100 26 M76 48 L102 50 M74 54 L96 70" stroke="#1a110d" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="60" cy="46" rx="20" ry="16" fill="#211c1c" stroke="#1a110d" strokeWidth="3" />
          <circle cx="53" cy="44" r="3" fill="#ff3b47" />
          <circle cx="60" cy="42" r="2.5" fill="#ff3b47" />
          <circle cx="67" cy="44" r="3" fill="#ff3b47" />
        </svg>
      );
    case 'monstro':
      return (
        <svg viewBox="0 0 120 84" className={className}>
          <rect width="120" height="84" fill="#4f1e1e" />
          <path d="M26 62 C24 28, 42 14, 62 14 C82 14, 96 30, 94 62 C82 72, 38 72, 26 62 Z" fill="#e3a69c" stroke="#1a110d" strokeWidth="3.5" />
          <circle cx="46" cy="34" r="5" fill="#1a110d" />
          <circle cx="72" cy="33" r="6" fill="#1a110d" />
          {/* Cleft grin */}
          <path d="M36 52 Q52 44 60 54 Q70 43 84 52 Q64 68 36 52 Z" fill="#5e1217" stroke="#1a110d" strokeWidth="2.8" />
          <rect x="46" y="50" width="6" height="6" fill="#fff5e6" stroke="#1a110d" strokeWidth="1.5" />
          <rect x="65" y="49" width="7" height="7" fill="#fff5e6" stroke="#1a110d" strokeWidth="1.5" />
        </svg>
      );
    case 'duke_of_flies':
      return (
        <svg viewBox="0 0 120 84" className={className}>
          <rect width="120" height="84" fill="#3f3b28" />
          <circle cx="60" cy="44" r="26" fill="#8b9670" stroke="#1a110d" strokeWidth="3.5" />
          <circle cx="49" cy="36" r="5" fill="#1a110d" />
          <circle cx="71" cy="36" r="5" fill="#1a110d" />
          <ellipse cx="60" cy="54" rx="11" ry="8" fill="#1a110d" />
          <circle cx="24" cy="24" r="5" fill="#1a110d" />
          <circle cx="96" cy="28" r="5" fill="#1a110d" />
          <circle cx="92" cy="64" r="4" fill="#1a110d" />
        </svg>
      );
    case 'dogma':
      return (
        <svg viewBox="0 0 120 84" className={className}>
          <rect width="120" height="84" fill="#23242b" />
          <rect x="26" y="16" width="68" height="52" rx="6" fill="#cfd6de" stroke="#1a110d" strokeWidth="3.5" />
          <rect x="34" y="24" width="52" height="36" fill="#3a3d47" />
          <path d="M40 32 L80 32 M40 42 L80 42 M40 52 L80 52" stroke="#8ee8ff" strokeWidth="2.2" opacity="0.7" />
          <circle cx="60" cy="42" r="10" fill="#fff" stroke="#1a110d" strokeWidth="2.5" />
        </svg>
      );
    case 'moms_heart':
      return (
        <svg viewBox="0 0 120 84" className={className}>
          <rect width="120" height="84" fill="#471319" />
          <path d="M48 10 L48 26 M72 10 L72 26" stroke="#a82430" strokeWidth="9" strokeLinecap="round" />
          <path
            d="M60 72 C36 62 28 38 38 24 C47 13 60 22 60 28 C60 22 73 13 82 24 C92 38 84 62 60 72 Z"
            fill="#c92434"
            stroke="#1a110d"
            strokeWidth="3.5"
          />
          <circle cx="52" cy="40" r="4" fill="#ff7d8a" />
          <circle cx="68" cy="48" r="5" fill="#8c1521" />
        </svg>
      );
    case 'curse_of_greed':
      return (
        <svg viewBox="0 0 120 84" className={className}>
          <rect width="120" height="84" fill="#3d1b4d" />
          <circle cx="60" cy="42" r="24" fill="#6b2f85" stroke="#1a110d" strokeWidth="3" />
          <path d="M44 34 L54 40 L44 46 M76 34 L66 40 L76 46" stroke="#ffd166" strokeWidth="3" fill="none" strokeLinecap="round" />
          <text x="60" y="61" textAnchor="middle" fontSize="16" fontWeight="900" fill="#ffd166">-4¢</text>
        </svg>
      );
    case 'isaacs_blessing':
    case 'eternal_chest_room':
      return (
        <svg viewBox="0 0 120 84" className={className}>
          <rect width="120" height="84" fill="#5e432c" />
          <rect x="20" y="14" width="80" height="56" rx="4" fill="#825f40" stroke="#1a110d" strokeWidth="3" />
          {artKey === 'isaacs_blessing' ? (
            <>
              <circle cx="60" cy="42" r="18" fill="#ffe79e" opacity="0.85" stroke="#1a110d" strokeWidth="2.5" />
              <text x="60" y="49" textAnchor="middle" fontSize="18" fontWeight="900" fill="#1a110d">1/6</text>
            </>
          ) : (
            <>
              <rect x="36" y="28" width="48" height="30" rx="4" fill="#eef4f7" stroke="#1a110d" strokeWidth="3" />
              <path d="M36 40 L84 40" stroke="#e5b349" strokeWidth="4" />
              <rect x="55" y="36" width="10" height="10" rx="2" fill="#e5b349" stroke="#1a110d" strokeWidth="2" />
            </>
          )}
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 120 84" className={className}>
          <rect width="120" height="84" fill="#d9c6b2" />
          <circle cx="60" cy="42" r="20" fill="#8c6d53" stroke="#1a110d" strokeWidth="3" />
        </svg>
      );
  }
};

export type DeckBackKind = 'treasure' | 'loot' | 'monster' | 'bonus_soul' | 'character' | 'room';

export const DeckBackCard: React.FC<{
  kind: DeckBackKind;
  count?: number;
  label: string;
  onClick?: () => void;
  highlighted?: boolean;
  tutorialId?: string;
}> = ({ kind, count, label, onClick, highlighted, tutorialId }) => {
  const palette: Record<DeckBackKind, { bg: string; border: string; accent: string }> = {
    treasure: { bg: '#c9932c', border: '#f5d273', accent: '#6e470c' },
    loot: { bg: '#5a768a', border: '#a3bfd1', accent: '#2b3e4d' },
    monster: { bg: '#302323', border: '#9c2d2d', accent: '#d92b36' },
    bonus_soul: { bg: '#95b2c2', border: '#e3f4fc', accent: '#4d738a' },
    character: { bg: '#d6c0a8', border: '#8a6d52', accent: '#3d2a1d' },
    room: { bg: '#694a31', border: '#c29c72', accent: '#382414' },
  };
  const p = palette[kind];

  return (
    <button
      type="button"
      data-tutorial-id={tutorialId}
      onClick={onClick}
      disabled={!onClick}
      className={`group relative w-[86px] sm:w-[96px] h-[122px] sm:h-[134px] rounded-xl border-[3px] border-[#1a110d] shadow-[0_4px_0_#140d09] transition-transform select-none flex flex-col items-center justify-between p-1.5 ${
        onClick ? 'cursor-pointer hover:-translate-y-1' : 'cursor-default'
      } ${highlighted ? 'tutorial-target' : ''}`}
      style={{ backgroundColor: p.bg }}
    >
      <div
        className="w-full h-full rounded-lg border-2 flex flex-col items-center justify-between p-1.5"
        style={{ borderColor: p.border, backgroundColor: 'rgba(0,0,0,0.16)' }}
      >
        <span className="text-[9px] font-isaac font-bold uppercase tracking-wider text-white drop-shadow-[0_1px_0_#140d09] text-center leading-tight">
          {label}
        </span>

        {/* Iconic Deck Emblem */}
        <div className="my-auto">
          {kind === 'treasure' && (
            <svg viewBox="0 0 48 48" className="w-10 h-10">
              <path d="M10 18 L15 8 L24 14 L33 8 L38 18 Z" fill="#ffe17d" stroke="#1a110d" strokeWidth="2.5" strokeLinejoin="round" />
              <rect x="8" y="20" width="32" height="20" rx="3" fill="#e5b349" stroke="#1a110d" strokeWidth="2.6" />
              <path d="M8 29 L40 29" stroke="#1a110d" strokeWidth="2.4" />
              <rect x="20" y="26" width="8" height="8" rx="1.5" fill="#fff2b2" stroke="#1a110d" strokeWidth="2" />
            </svg>
          )}
          {kind === 'loot' && (
            <svg viewBox="0 0 48 48" className="w-10 h-10">
              <circle cx="17" cy="18" r="7" fill="#d92b36" stroke="#1a110d" strokeWidth="2.2" />
              <circle cx="32" cy="18" r="7" fill="#e5b349" stroke="#1a110d" strokeWidth="2.2" />
              <circle cx="24" cy="32" r="8" fill="#3a3d42" stroke="#1a110d" strokeWidth="2.2" />
              <path d="M24 24 Q28 19 32 21" stroke="#ffd166" strokeWidth="2.2" fill="none" />
            </svg>
          )}
          {kind === 'monster' && (
            <svg viewBox="0 0 48 48" className="w-10 h-10">
              <path d="M10 42 V20 C10 10 38 10 38 20 V42 Z" fill="#171111" stroke="#8c2c2c" strokeWidth="2.6" />
              <circle cx="18" cy="24" r="3.2" fill="#ff3842" />
              <circle cx="30" cy="24" r="3.2" fill="#ff3842" />
              <path d="M18 34 L21 31 L24 34 L27 31 L30 34" stroke="#d9c6b2" strokeWidth="2" fill="none" />
            </svg>
          )}
          {kind === 'room' && (
            <svg viewBox="0 0 48 48" className="w-10 h-10">
              <rect x="10" y="10" width="28" height="28" rx="3" fill="#4d321d" stroke="#1a110d" strokeWidth="2.6" />
              <path d="M24 10 V38 M10 24 H38" stroke="#c29c72" strokeWidth="2.2" />
              <circle cx="31" cy="24" r="2.2" fill="#e5b349" />
            </svg>
          )}
          {kind === 'bonus_soul' && <IconSoul className="w-10 h-10" />}
          {kind === 'character' && (
            <span className="font-isaac text-xs font-bold text-[#1a110d]">WHO AM I?</span>
          )}
        </div>

        {typeof count === 'number' && (
          <span className="px-2 py-0.5 rounded-full bg-[#1a110d]/85 text-[#f7ebd9] text-[10px] font-bold">
            {count}
          </span>
        )}
      </div>
    </button>
  );
};
