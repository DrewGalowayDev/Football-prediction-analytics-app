import { useState, useEffect, useRef } from 'react';
import {
  Home, Trophy, Send, Settings, User, Lock, Plus, Trash2, Link, ChevronLeft,
  ChevronRight, Zap, Users, MessageCircle, Shield, LogOut, Bell, Eye, Heart,
  Share2, TrendingUp, Target, Flame, Star, CheckCircle, XCircle, Edit2,
  BarChart2, Globe, Volume2, X, Moon, Sun
} from 'lucide-react';

// ─── COLOR TOKENS ───
const C = {
  bg: '#080C18', surface: '#0F1628', card: '#141D35', border: '#1E2D4A',
  gold: '#F5B800', goldDim: '#C8960A', blue: '#2F8EFF', green: '#22C55E',
  red: '#EF4444', muted: '#6B7A99', white: '#F0F4FF',
  lightBg: '#F0F4FF', lightSurface: '#FFFFFF', lightCard: '#F5F7FB', lightBorder: '#D1D9E6',
  lightMuted: '#64748B', lightText: '#1E293B',
};

// ─── SEED DATA ───
const DEFAULT_TICKER = "🔥 Daily VIP Tips Available • 85% Win Rate Last Month • Over 12,000 Members • Join Now for Free • ⚽ Football • 🏀 Basketball • 🏒 Hockey •";
const DEFAULT_TELEGRAM = "https://t.me/betwealthsuretips";

const SEED_USERS = [
  { username: 'DemoUser', email: 'demo@user.com', password: 'demo123', joinDate: '2025-12-01', memberType: 'Free' },
  { username: 'VIPKing', email: 'vip@user.com', password: 'vip123', joinDate: '2025-11-15', memberType: 'VIP' },
];

const SEED_POSTS = [
  { id: 1, title: 'Arsenal vs Man City — VIP Analysis', desc: 'Our expert breakdown of the top Premier League clash. Over 2.5 goals expected with both teams in incredible form.', image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=250&fit=crop', tag: 'Football', time: '2 hours ago', views: 1243, likes: 389 },
  { id: 2, title: 'NBA Playoffs Special Picks', desc: 'Lakers vs Celtics game 5 preview. Our VIP members received 4/4 correct predictions last round.', image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&h=250&fit=crop', tag: 'Basketball', time: '5 hours ago', views: 876, likes: 234 },
  { id: 3, title: 'Champions League Semi-Final Tips', desc: 'Real Madrid vs Bayern Munich — exclusive VIP tips with 92% confidence rating.', image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=400&h=250&fit=crop', tag: 'Football', time: '1 day ago', views: 2105, likes: 567 },
];

const SEED_BONUSES = [
  { id: 1, name: 'MegaPari', bonus: 'Get $50 Free Bet on Sign Up', url: 'https://megapari.com', letter: 'M', color: '#EF4444' },
  { id: 2, name: '1xBet', bonus: 'Welcome Bonus up to $30', url: 'https://1xbet.com', letter: '1', color: '#2F8EFF' },
  { id: 3, name: 'Bet365', bonus: '$100 in Bet Credits', url: 'https://bet365.com', letter: 'B', color: '#22C55E' },
  { id: 4, name: 'Betway', bonus: '$50 Matched Deposit Bonus', url: 'https://betway.com', letter: 'B', color: '#F97316' },
  { id: 5, name: 'SportyBet', bonus: '$25 Free Bet Welcome Offer', url: 'https://sportybet.com', letter: 'S', color: '#A855F7' },
];

const SEED_RESULTS = [
  { match: 'Arsenal vs Chelsea', tip: 'Over 2.5 Goals', result: 'won', odds: 1.85, profit: '+$18.50' },
  { match: 'Barcelona vs Atletico', tip: 'BTTS Yes', result: 'won', odds: 1.72, profit: '+$17.20' },
  { match: 'Lakers vs Celtics', tip: 'Lakers ML', result: 'lost', odds: 2.10, profit: '-$10.00' },
  { match: 'Man City vs Liverpool', tip: 'Over 1.5 Goals', result: 'won', odds: 1.45, profit: '+$14.50' },
  { match: 'PSG vs Bayern Munich', tip: 'BTTS Yes', result: 'won', odds: 1.65, profit: '+$16.50' },
  { match: 'Juventus vs Inter', tip: 'Under 2.5 Goals', result: 'lost', odds: 1.90, profit: '-$10.00' },
  { match: 'Real Madrid vs Sevilla', tip: 'Home Win', result: 'won', odds: 1.55, profit: '+$15.50' },
];

const SEED_TIPS = [
  { id: 1, match: 'Arsenal vs Man City', tipType: 'Over 2.5 Goals', odds: '1.85', confidence: 87, league: 'EPL' },
  { id: 2, match: 'Barcelona vs Real Madrid', tipType: 'Both Teams to Score', odds: '1.72', confidence: 82, league: 'La Liga' },
  { id: 3, match: 'Bayern vs Dortmund', tipType: 'Home Win', odds: '1.65', confidence: 91, league: 'Bundesliga' },
];

// ─── STANDINGS DATA ───
const FOOTBALL_LEAGUES = [
  { name: 'EPL', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', teams: [
    ['Liverpool',38,29,5,4,45,94],['Arsenal',38,26,7,5,42,85],['Man City',38,25,6,7,35,81],['Newcastle',38,23,8,7,28,77],['Chelsea',38,22,7,9,22,73],
    ['Aston Villa',38,21,7,10,15,70],['Brighton',38,20,6,12,10,66],['Tottenham',38,19,5,14,8,62],['Man United',38,17,8,13,5,59],['Bournemouth',38,17,7,14,3,58],
    ['West Ham',38,16,6,16,-2,54],['Fulham',38,15,8,15,-1,53],['Crystal Palace',38,14,7,17,-5,49],['Brentford',38,13,8,17,-6,47],['Wolves',38,12,8,18,-12,44],
    ['Nottm Forest',38,12,7,19,-14,43],['Everton',38,10,9,19,-16,39],['Leicester',38,8,7,23,-25,31],['Ipswich',38,6,8,24,-30,26],['Southampton',38,4,7,27,-45,19],
  ]},
  { name: 'La Liga', flag: '🇪🇸', teams: [
    ['Real Madrid',38,28,5,5,40,89],['Barcelona',38,27,6,5,52,87],['Atletico Madrid',38,25,7,6,30,82],['Athletic Club',38,21,9,8,18,72],['Villarreal',38,20,8,10,15,68],
    ['Real Betis',38,19,8,11,10,65],['Real Sociedad',38,18,8,12,8,62],['Girona',38,17,7,14,5,58],['Osasuna',38,16,7,15,-2,55],['Mallorca',38,15,8,15,-3,53],
    ['Rayo Vallecano',38,14,9,15,-5,51],['Celta Vigo',38,14,7,17,-8,49],['Getafe',38,12,10,16,-10,46],['Sevilla',38,12,9,17,-9,45],['Valencia',38,11,10,17,-12,43],
    ['Espanyol',38,11,7,20,-15,40],['Alaves',38,10,7,21,-18,37],['Valladolid',38,8,8,22,-22,32],['Las Palmas',38,7,7,24,-28,28],['Leganes',38,5,8,25,-35,23],
  ]},
  { name: 'Serie A', flag: '🇮🇹', teams: [
    ['Inter Milan',38,27,7,4,42,88],['Napoli',38,26,6,6,38,84],['Juventus',38,23,10,5,25,79],['AC Milan',38,22,8,8,20,74],['Atalanta',38,22,7,9,22,73],
    ['Lazio',38,20,8,10,15,68],['Roma',38,19,7,12,10,64],['Fiorentina',38,18,7,13,8,61],['Bologna',38,17,8,13,5,59],['Torino',38,15,9,14,0,54],
    ['Udinese',38,14,8,16,-4,50],['Monza',38,13,8,17,-7,47],['Genoa',38,12,9,17,-10,45],['Cagliari',38,12,7,19,-12,43],['Lecce',38,11,7,20,-15,40],
    ['Empoli',38,10,8,20,-16,38],['Verona',38,9,8,21,-18,35],['Sassuolo',38,8,7,23,-25,31],['Frosinone',38,6,8,24,-30,26],['Salernitana',38,4,6,28,-38,18],
  ]},
  { name: 'Bundesliga', flag: '🇩🇪', teams: [
    ['Bayern Munich',34,25,5,4,48,80],['Bayer Leverkusen',34,24,7,3,45,79],['Dortmund',34,22,5,7,28,71],['RB Leipzig',34,20,7,7,22,67],['Stuttgart',34,19,7,8,18,64],
    ['Frankfurt',34,18,6,10,12,60],['Freiburg',34,16,8,10,8,56],['Wolfsburg',34,15,7,12,3,52],['Union Berlin',34,14,7,13,-2,49],['Hoffenheim',34,13,7,14,-5,46],
    ['Augsburg',34,12,6,16,-8,42],['Mainz',34,11,7,16,-10,40],['Werder Bremen',34,11,6,17,-12,39],['Monchengladbach',34,10,7,17,-14,37],['Heidenheim',34,9,7,18,-16,34],
    ['Bochum',34,7,6,21,-25,27],['Cologne',34,5,8,21,-30,23],['Darmstadt',34,3,6,25,-42,15],
  ]},
  { name: 'Ligue 1', flag: '🇫🇷', teams: [
    ['PSG',34,27,4,3,50,85],['Monaco',34,22,6,6,30,72],['Lille',34,20,8,6,22,68],['Lyon',34,19,7,8,18,64],['Marseille',34,18,7,9,15,61],
    ['Nice',34,17,7,10,10,58],['Lens',34,16,8,10,8,56],['Rennes',34,15,7,12,3,52],['Strasbourg',34,14,6,14,-2,48],['Toulouse',34,13,7,14,-5,46],
    ['Reims',34,12,8,14,-4,44],['Montpellier',34,11,7,16,-10,40],['Nantes',34,10,8,16,-10,38],['Brest',34,10,7,17,-12,37],['Le Havre',34,9,7,18,-15,34],
    ['Lorient',34,7,7,20,-22,28],['Metz',34,6,6,22,-28,24],['Clermont',34,4,5,25,-38,17],
  ]},
];

const BASKETBALL_STANDINGS = {
  Eastern: [
    ['Boston Celtics',82,62,20],['Milwaukee Bucks',82,56,26],['Cleveland Cavaliers',82,54,28],['New York Knicks',82,52,30],
    ['Indiana Pacers',82,50,32],['Miami Heat',82,48,34],['Philadelphia 76ers',82,46,36],['Orlando Magic',82,44,38],
  ],
  Western: [
    ['Oklahoma City Thunder',82,60,22],['Denver Nuggets',82,55,27],['Minnesota Timberwolves',82,54,28],['Dallas Mavericks',82,52,30],
    ['LA Clippers',82,50,32],['Phoenix Suns',82,48,34],['Los Angeles Lakers',82,46,36],['New Orleans Pelicans',82,44,38],
  ],
};

const HOCKEY_STANDINGS = [
  ['NY Rangers',82,58,18,6,122],['Dallas Stars',82,55,20,7,117],['Colorado Avalanche',82,54,22,6,114],['Florida Panthers',82,53,22,7,113],
  ['Vancouver Canucks',82,52,23,7,111],['Edmonton Oilers',82,51,24,7,109],['Winnipeg Jets',82,50,25,7,107],['Carolina Hurricanes',82,49,26,7,105],
  ['Boston Bruins',82,48,27,7,103],['Nashville Predators',82,47,28,7,101],
];

const MONTHLY_PERF = [
  { month: 'Jul', rate: 78 }, { month: 'Aug', rate: 82 }, { month: 'Sep', rate: 85 },
  { month: 'Oct', rate: 79 }, { month: 'Nov', rate: 88 }, { month: 'Dec', rate: 91 },
];

// ─── HELPERS ───
const tc = (dk, cond, lt) => cond ? lt : dk; // theme color helper

// ─── TOAST COMPONENT ───
function Toast({ toasts, setToasts }) {
  useEffect(() => {
    if (toasts.length === 0) return;
    const t = setTimeout(() => setToasts(p => p.slice(1)), 3000);
    return () => clearTimeout(t);
  }, [toasts]);
  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] flex flex-col gap-2 w-[90%] max-w-[400px]">
      {toasts.map((t, i) => (
        <div key={i} className="px-4 py-3 rounded-xl text-sm font-semibold text-center"
          style={{
            background: t.type === 'error' ? C.red : C.gold,
            color: t.type === 'error' ? '#fff' : '#000',
            animation: 'slideInTop 0.3s ease-out both',
            boxShadow: '0 4px 20px rgba(0,0,0,0.4)'
          }}>
          {t.message}
        </div>
      ))}
    </div>
  );
}

// ─── MODAL COMPONENT ───
function Modal({ open, onClose, children, dark }) {
  useEffect(() => {
    if (!open) return;
    const h = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}
      onClick={onClose}>
      <div className="w-full max-w-[380px] rounded-2xl p-5 relative"
        style={{
          background: dark ? C.card : C.lightCard,
          border: `1px solid ${dark ? C.border : C.lightBorder}`,
          boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
          animation: 'fadeInUp 0.3s ease-out both'
        }}
        onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-3 right-3 p-1 rounded-full hover:opacity-70"
          style={{ color: dark ? C.muted : C.lightMuted }}>
          <X size={18} />
        </button>
        {children}
      </div>
    </div>
  );
}

// ─── BOTTOM NAV ───
function BottomNav({ tab, setTab, dark }) {
  const tabs = [
    { key: 'home', label: 'Home', icon: Home },
    { key: 'vip', label: 'VIP', icon: Trophy },
    { key: 'telegram', label: 'Telegram', icon: Send },
    { key: 'account', label: 'Account', icon: User },
    { key: 'settings', label: 'Settings', icon: Settings },
  ];
  return (
    <div className="flex items-center justify-around py-2 border-t"
      style={{
        background: dark ? C.surface : C.lightSurface,
        borderColor: dark ? C.border : C.lightBorder,
      }}>
      {tabs.map(t => {
        const active = tab === t.key;
        const Icon = t.icon;
        return (
          <button key={t.key} onClick={() => setTab(t.key)}
            className="flex flex-col items-center gap-0.5 px-2 pt-1 pb-0.5 relative"
            style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            {active && <div className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 rounded-full" style={{ background: C.gold }} />}
            <Icon size={20} style={{ color: active ? C.gold : (dark ? C.muted : C.lightMuted) }} />
            <span className="text-[10px] font-medium" style={{ color: active ? C.gold : (dark ? C.muted : C.lightMuted) }}>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}

// ─── HOME TAB ───
function HomeTab({ dk, ticker, telegramLink, sportFilter, setSportFilter, leagueIdx, setLeagueIdx, tips, results, bonuses, switchTab }) {
  const leagues = FOOTBALL_LEAGUES;
  const league = leagues[leagueIdx];
  return (
    <div className="pb-4">
      {/* Hero */}
      <div className="px-4 pt-6 pb-4 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Trophy size={28} style={{ color: C.gold }} />
          <span style={{ fontFamily: "'Bebas Neue', sans-serif", color: C.gold, fontSize: '1.8rem', letterSpacing: '2px' }}>Bet Wealth</span>
        </div>
        <h1 className="text-xl font-bold uppercase tracking-wide mb-1" style={{ color: dk ? C.white : C.lightText }}>
          VIEW OUR DAILY VIP RESULTS
        </h1>
        <p className="text-xs mb-4" style={{ color: dk ? C.muted : C.lightMuted }}>Premium sports betting tips & analytics platform</p>
        <a href={telegramLink} target="_blank" rel="noreferrer"
          className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold text-sm mb-2"
          style={{ background: C.blue, color: '#fff', textDecoration: 'none', cursor: 'pointer' }}>
          <Send size={16} /> Join Us on Telegram
        </a>
        <button onClick={() => switchTab('vip')}
          className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold text-sm"
          style={{ background: 'transparent', color: dk ? C.white : C.lightText, border: `1px solid ${dk ? C.border : C.lightBorder}`, cursor: 'pointer' }}>
          <Trophy size={16} /> View VIP Results
        </button>
      </div>

      {/* Marquee */}
      <div className="overflow-hidden py-2 mb-4" style={{ background: dk ? C.surface : C.lightSurface, borderTop: `1px solid ${dk ? C.border : C.lightBorder}`, borderBottom: `1px solid ${dk ? C.border : C.lightBorder}` }}>
        <div className="flex whitespace-nowrap" style={{ animation: 'marquee 25s linear infinite' }}>
          <span className="text-xs font-medium px-4" style={{ color: C.gold }}>{ticker}</span>
          <span className="text-xs font-medium px-4" style={{ color: C.gold }}>{ticker}</span>
        </div>
      </div>

      {/* Live Stats */}
      <div className="flex gap-2 px-4 mb-4 overflow-x-auto pb-1">
        {[['📈 Win Rate','85%'],['🎯 Tips Today','6'],['👥 Members','12,450'],['🏆 Streak','9W']].map(([l,v],i) => (
          <div key={i} className="flex-shrink-0 px-3 py-2 rounded-full text-xs font-semibold"
            style={{ border: `1px solid ${C.goldDim}`, color: C.gold, background: dk ? C.card : C.lightCard }}>
            {l}: {v}
          </div>
        ))}
      </div>

      {/* Sport Filter */}
      <div className="flex gap-2 px-4 mb-4">
        {['Football','Basketball','Hockey'].map(s => (
          <button key={s} onClick={() => { setSportFilter(s); setLeagueIdx(0); }}
            className="px-4 py-2 rounded-lg text-xs font-semibold"
            style={{
              background: sportFilter === s ? C.gold : (dk ? C.card : C.lightCard),
              color: sportFilter === s ? '#000' : (dk ? C.muted : C.lightMuted),
              border: `1px solid ${sportFilter === s ? C.gold : (dk ? C.border : C.lightBorder)}`,
              cursor: 'pointer'
            }}>
            {s === 'Football' ? '⚽' : s === 'Basketball' ? '🏀' : '🏒'} {s}
          </button>
        ))}
      </div>

      {/* Standings */}
      {sportFilter === 'Football' && (
        <div className="mx-4 mb-4 rounded-xl overflow-hidden" style={{ background: dk ? C.card : C.lightCard, border: `1px solid ${dk ? C.border : C.lightBorder}` }}>
          <div className="flex items-center justify-between px-4 py-3">
            <button onClick={() => setLeagueIdx(p => (p - 1 + leagues.length) % leagues.length)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: dk ? C.muted : C.lightMuted }}><ChevronLeft size={18} /></button>
            <span className="font-bold text-sm" style={{ color: dk ? C.white : C.lightText }}>{league.flag} {league.name}</span>
            <button onClick={() => setLeagueIdx(p => (p + 1) % leagues.length)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: dk ? C.muted : C.lightMuted }}><ChevronRight size={18} /></button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs" style={{ borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderTop: `1px solid ${dk ? C.border : C.lightBorder}` }}>
                  {['#','Team','P','W','D','L','GD','Pts'].map(h => (
                    <th key={h} className="px-2 py-2 text-left font-semibold" style={{ color: dk ? C.muted : C.lightMuted }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {league.teams.map(([name,p,w,d,l,gd,pts], idx) => {
                  const pos = idx + 1;
                  const posColor = pos === 1 ? C.gold : pos === 2 ? '#C0C0C0' : pos === 3 ? '#CD7F32' : (dk ? C.white : C.lightText);
                  const isReleg = pos >= league.teams.length - 2;
                  return (
                    <tr key={idx} style={{ borderTop: `1px solid ${dk ? C.border + '44' : C.lightBorder}`, background: isReleg ? C.red + '11' : 'transparent' }}>
                      <td className="px-2 py-1.5 font-bold" style={{ color: posColor }}>{pos}</td>
                      <td className="px-2 py-1.5 font-medium whitespace-nowrap" style={{ color: dk ? C.white : C.lightText }}>{name}</td>
                      <td className="px-2 py-1.5" style={{ color: dk ? C.muted : C.lightMuted }}>{p}</td>
                      <td className="px-2 py-1.5" style={{ color: dk ? C.muted : C.lightMuted }}>{w}</td>
                      <td className="px-2 py-1.5" style={{ color: dk ? C.muted : C.lightMuted }}>{d}</td>
                      <td className="px-2 py-1.5" style={{ color: dk ? C.muted : C.lightMuted }}>{l}</td>
                      <td className="px-2 py-1.5" style={{ color: gd >= 0 ? C.green : C.red }}>{gd > 0 ? '+' : ''}{gd}</td>
                      <td className="px-2 py-1.5 font-bold" style={{ color: dk ? C.white : C.lightText }}>{pts}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {sportFilter === 'Basketball' && (
        <div className="mx-4 mb-4 space-y-3">
          {['Eastern','Western'].map(conf => (
            <div key={conf} className="rounded-xl overflow-hidden" style={{ background: dk ? C.card : C.lightCard, border: `1px solid ${dk ? C.border : C.lightBorder}` }}>
              <div className="px-4 py-2 font-bold text-sm" style={{ color: dk ? C.white : C.lightText, borderBottom: `1px solid ${dk ? C.border : C.lightBorder}` }}>🏀 {conf} Conference</div>
              <table className="w-full text-xs" style={{ borderCollapse: 'collapse' }}>
                <thead><tr>{['#','Team','GP','W','L'].map(h => <th key={h} className="px-2 py-2 text-left font-semibold" style={{ color: dk ? C.muted : C.lightMuted }}>{h}</th>)}</tr></thead>
                <tbody>
                  {BASKETBALL_STANDINGS[conf].map(([name,gp,w,l], idx) => (
                    <tr key={idx} style={{ borderTop: `1px solid ${dk ? C.border + '44' : C.lightBorder}` }}>
                      <td className="px-2 py-1.5 font-bold" style={{ color: idx < 3 ? C.gold : (dk ? C.white : C.lightText) }}>{idx+1}</td>
                      <td className="px-2 py-1.5 font-medium whitespace-nowrap" style={{ color: dk ? C.white : C.lightText }}>{name}</td>
                      <td className="px-2 py-1.5" style={{ color: dk ? C.muted : C.lightMuted }}>{gp}</td>
                      <td className="px-2 py-1.5" style={{ color: C.green }}>{w}</td>
                      <td className="px-2 py-1.5" style={{ color: C.red }}>{l}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
      )}

      {sportFilter === 'Hockey' && (
        <div className="mx-4 mb-4 rounded-xl overflow-hidden" style={{ background: dk ? C.card : C.lightCard, border: `1px solid ${dk ? C.border : C.lightBorder}` }}>
          <div className="px-4 py-2 font-bold text-sm" style={{ color: dk ? C.white : C.lightText, borderBottom: `1px solid ${dk ? C.border : C.lightBorder}` }}>🏒 NHL Standings</div>
          <table className="w-full text-xs" style={{ borderCollapse: 'collapse' }}>
            <thead><tr>{['#','Team','GP','W','L','OT','Pts'].map(h => <th key={h} className="px-2 py-2 text-left font-semibold" style={{ color: dk ? C.muted : C.lightMuted }}>{h}</th>)}</tr></thead>
            <tbody>
              {HOCKEY_STANDINGS.map(([name,gp,w,l,ot,pts], idx) => (
                <tr key={idx} style={{ borderTop: `1px solid ${dk ? C.border + '44' : C.lightBorder}` }}>
                  <td className="px-2 py-1.5 font-bold" style={{ color: idx < 3 ? C.gold : (dk ? C.white : C.lightText) }}>{idx+1}</td>
                  <td className="px-2 py-1.5 font-medium whitespace-nowrap" style={{ color: dk ? C.white : C.lightText }}>{name}</td>
                  <td className="px-2 py-1.5" style={{ color: dk ? C.muted : C.lightMuted }}>{gp}</td>
                  <td className="px-2 py-1.5" style={{ color: C.green }}>{w}</td>
                  <td className="px-2 py-1.5" style={{ color: C.red }}>{l}</td>
                  <td className="px-2 py-1.5" style={{ color: dk ? C.muted : C.lightMuted }}>{ot}</td>
                  <td className="px-2 py-1.5 font-bold" style={{ color: dk ? C.white : C.lightText }}>{pts}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Tips Preview */}
      <div className="px-4 mb-4">
        <div className="flex items-center justify-between mb-3">
          <span className="font-bold text-sm" style={{ color: dk ? C.white : C.lightText }}>🔥 Today's Tips Preview</span>
          <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold" style={{ background: C.gold + '22', color: C.gold }}>VIP Only 🔒</span>
        </div>
        {tips.map((t, i) => (
          <div key={i} className="rounded-xl p-3 mb-2 relative overflow-hidden" style={{ background: dk ? C.card : C.lightCard, border: `1px solid ${dk ? C.border : C.lightBorder}` }}>
            <div className="absolute inset-0 flex items-center justify-center z-10" style={{ background: dk ? 'rgba(8,12,24,0.75)' : 'rgba(240,244,255,0.75)', backdropFilter: 'blur(4px)' }}>
              <div className="text-center">
                <Lock size={24} style={{ color: C.gold, margin: '0 auto 4px' }} />
                <a href={telegramLink} target="_blank" rel="noreferrer" className="text-xs font-semibold px-3 py-1.5 rounded-lg inline-block"
                  style={{ background: C.gold, color: '#000', textDecoration: 'none' }}>Join VIP to Unlock</a>
              </div>
            </div>
            <div className="flex justify-between items-start mb-2">
              <span className="font-semibold text-sm" style={{ color: dk ? C.white : C.lightText }}>{t.match}</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: C.blue + '22', color: C.blue }}>{t.league}</span>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: C.gold + '22', color: C.gold }}>{t.tipType}</span>
              <span className="text-xs font-bold" style={{ color: C.green }}>@{t.odds}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px]" style={{ color: dk ? C.muted : C.lightMuted }}>Confidence</span>
              <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: dk ? C.bg : C.lightBorder }}>
                <div className="h-full rounded-full" style={{ width: `${t.confidence}%`, background: t.confidence > 75 ? C.green : t.confidence > 50 ? C.gold : C.red }} />
              </div>
              <span className="text-[10px] font-bold" style={{ color: t.confidence > 75 ? C.green : t.confidence > 50 ? C.gold : C.red }}>{t.confidence}%</span>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Results */}
      <div className="px-4 mb-4">
        <span className="font-bold text-sm block mb-3" style={{ color: dk ? C.white : C.lightText }}>📊 Recent Results</span>
        {results.map((r, i) => (
          <div key={i} className="flex items-center justify-between py-2 px-3 rounded-xl mb-1.5"
            style={{ background: dk ? C.card : C.lightCard, border: `1px solid ${dk ? C.border + '44' : C.lightBorder}` }}>
            <div className="flex-1">
              <span className="text-xs font-semibold block" style={{ color: dk ? C.white : C.lightText }}>{r.match}</span>
              <span className="text-[10px]" style={{ color: dk ? C.muted : C.lightMuted }}>{r.tip}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold" style={{ color: dk ? C.muted : C.lightMuted }}>@{r.odds}</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full font-bold"
                style={{ background: r.result === 'won' ? C.green + '22' : C.red + '22', color: r.result === 'won' ? C.green : C.red }}>
                {r.result === 'won' ? '✅ WON' : '❌ LOST'}
              </span>
              <span className="text-[10px] font-semibold" style={{ color: r.result === 'won' ? C.green : C.red }}>{r.profit}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Bonuses */}
      <div className="px-4 mb-6">
        <span className="font-bold text-sm block mb-3" style={{ color: dk ? C.white : C.lightText }}>🎁 Welcome Bonuses</span>
        {bonuses.map(b => (
          <div key={b.id} className="flex items-center gap-3 p-3 rounded-xl mb-2"
            style={{ background: dk ? C.card : C.lightCard, border: `1px solid ${dk ? C.border : C.lightBorder}` }}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-lg flex-shrink-0"
              style={{ background: b.color }}>{b.letter}</div>
            <div className="flex-1 min-w-0">
              <span className="text-sm font-bold block" style={{ color: dk ? C.white : C.lightText }}>{b.name}</span>
              <span className="text-[10px]" style={{ color: dk ? C.muted : C.lightMuted }}>{b.bonus}</span>
            </div>
            <a href={b.url} target="_blank" rel="noreferrer" className="px-3 py-1.5 rounded-lg text-[10px] font-bold flex-shrink-0"
              style={{ background: C.gold, color: '#000', textDecoration: 'none' }}>Claim 🔗</a>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── VIP PERFORMANCE TAB ───
function VIPTab({ dk, posts, vipFilter, setVipFilter }) {
  const filtered = vipFilter === 'All' ? posts : posts.filter(p => p.tag === vipFilter);
  return (
    <div className="pb-4">
      <div className="px-4 pt-6 pb-2">
        <h2 className="text-lg font-bold" style={{ color: dk ? C.white : C.lightText, fontFamily: "'Bebas Neue', sans-serif", fontSize: '1.6rem', letterSpacing: '1px' }}>VIP Performance</h2>
        <p className="text-xs mb-4" style={{ color: dk ? C.muted : C.lightMuted }}>Daily tips & winning screenshots</p>
      </div>
      {/* Summary cards */}
      <div className="flex gap-2 px-4 mb-4 overflow-x-auto pb-1">
        {[['This Month','89% ✅'],['This Week','5/6 Won'],['Best Streak','12W 🔥'],['Total Tips','340+']].map(([l,v],i) => (
          <div key={i} className="flex-shrink-0 px-4 py-3 rounded-xl text-center min-w-[110px]"
            style={{ background: dk ? C.card : C.lightCard, border: `1px solid ${dk ? C.border : C.lightBorder}` }}>
            <div className="text-[10px] mb-1" style={{ color: dk ? C.muted : C.lightMuted }}>{l}</div>
            <div className="text-sm font-bold" style={{ color: C.gold }}>{v}</div>
          </div>
        ))}
      </div>
      {/* Monthly chart */}
      <div className="mx-4 mb-4 rounded-xl p-4" style={{ background: dk ? C.card : C.lightCard, border: `1px solid ${dk ? C.border : C.lightBorder}` }}>
        <h3 className="text-sm font-bold mb-3" style={{ color: dk ? C.white : C.lightText }}>📊 Monthly Win Rate</h3>
        <div className="flex items-end justify-between gap-2" style={{ height: '140px' }}>
          {MONTHLY_PERF.map((m, i) => (
            <div key={i} className="flex-1 flex flex-col items-center justify-end h-full">
              <span className="text-[10px] font-bold mb-1" style={{ color: C.gold }}>{m.rate}%</span>
              <div className="w-full rounded-t-md" style={{ height: `${m.rate}%`, background: `linear-gradient(to top, ${C.goldDim}, ${C.gold})`, minHeight: '8px' }} />
              <span className="text-[10px] mt-1" style={{ color: dk ? C.muted : C.lightMuted }}>{m.month}</span>
            </div>
          ))}
        </div>
      </div>
      {/* Filter */}
      <div className="flex gap-2 px-4 mb-4">
        {['All','Football','Basketball','Hockey'].map(f => (
          <button key={f} onClick={() => setVipFilter(f)}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold"
            style={{
              background: vipFilter === f ? C.gold : (dk ? C.card : C.lightCard),
              color: vipFilter === f ? '#000' : (dk ? C.muted : C.lightMuted),
              border: `1px solid ${vipFilter === f ? C.gold : (dk ? C.border : C.lightBorder)}`,
              cursor: 'pointer'
            }}>{f}</button>
        ))}
      </div>
      {/* Posts */}
      {filtered.length === 0 ? (
        <div className="text-center py-12 px-4">
          <BarChart2 size={48} style={{ color: dk ? C.border : C.lightBorder, margin: '0 auto 12px' }} />
          <p className="text-sm font-semibold mb-1" style={{ color: dk ? C.muted : C.lightMuted }}>No posts yet</p>
          <p className="text-xs" style={{ color: dk ? C.muted : C.lightMuted }}>Check back soon for updates!</p>
        </div>
      ) : (
        <div className="px-4 space-y-3">
          {filtered.map(p => (
            <div key={p.id} className="rounded-xl overflow-hidden" style={{ background: dk ? C.card : C.lightCard, border: `1px solid ${dk ? C.border : C.lightBorder}`, boxShadow: '0 4px 24px rgba(0,0,0,0.4)' }}>
              <img src={p.image} alt={p.title} className="w-full h-40 object-cover" style={{ display: 'block' }} />
              <div className="p-3">
                <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold inline-block mb-2"
                  style={{ background: C.blue + '22', color: C.blue }}>{p.tag}</span>
                <h3 className="text-sm font-bold mb-1" style={{ color: dk ? C.white : C.lightText }}>{p.title}</h3>
                <p className="text-xs mb-2" style={{ color: dk ? C.muted : C.lightMuted }}>{p.desc}</p>
                <div className="flex items-center gap-3 text-[10px]" style={{ color: dk ? C.muted : C.lightMuted }}>
                  <span>{p.time}</span>
                  <span className="flex items-center gap-1"><Eye size={12}/> {p.views}</span>
                  <span className="flex items-center gap-1"><Heart size={12}/> {p.likes}</span>
                  <button className="ml-auto flex items-center gap-1" style={{ background: 'none', border: 'none', color: C.blue, cursor: 'pointer', fontSize: '10px' }}><Share2 size={12}/> Share</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── TELEGRAM TAB ───
function TelegramTab({ dk, telegramLink, switchTab }) {
  const testimonials = [
    { name: 'James K.', color: '#2F8EFF', stars: 5, text: "Best tips I've ever followed. Made $500 in my first week!" },
    { name: 'Sarah M.', color: '#A855F7', stars: 5, text: "The VIP channel is incredible. Consistent wins daily." },
    { name: 'David O.', color: '#22C55E', stars: 5, text: "12-win streak was real! I verified every single tip." },
  ];
  return (
    <div className="pb-4">
      <div className="px-4 pt-6 pb-4 text-center">
        <h2 className="text-lg font-bold mb-4" style={{ color: dk ? C.white : C.lightText, fontFamily: "'Bebas Neue', sans-serif", fontSize: '1.5rem' }}>Join Our Community</h2>
        <div className="w-20 h-20 rounded-full mx-auto mb-3 flex items-center justify-center relative" style={{ background: C.blue }}>
          <Send size={36} style={{ color: '#fff' }} />
          <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center" style={{ background: C.green }}>
            <Zap size={14} style={{ color: '#fff' }} />
          </div>
        </div>
        <h3 className="text-base font-bold mb-1" style={{ color: dk ? C.white : C.lightText }}>BetWealth Sure Tips</h3>
        <p className="text-xs mb-4 px-4" style={{ color: dk ? C.muted : C.lightMuted }}>Join our exclusive Telegram community for daily VIP tips, live match analysis, and premium betting insights from our expert analysts.</p>
      </div>
      {/* Community Stats */}
      <div className="flex gap-2 px-4 mb-4">
        {[['👥','12,450','Members'],['📨','50+','Daily Tips'],['⭐','4.9','Rating']].map(([ico,val,label],i) => (
          <div key={i} className="flex-1 py-3 rounded-xl text-center" style={{ background: dk ? C.card : C.lightCard, border: `1px solid ${dk ? C.border : C.lightBorder}` }}>
            <div className="text-lg mb-0.5">{ico}</div>
            <div className="text-sm font-bold" style={{ color: dk ? C.white : C.lightText }}>{val}</div>
            <div className="text-[10px]" style={{ color: dk ? C.muted : C.lightMuted }}>{label}</div>
          </div>
        ))}
      </div>
      {/* Feature pills */}
      <div className="flex gap-2 px-4 mb-4 justify-center flex-wrap">
        {['Active Community','Daily Tips','VIP Access'].map((f,i) => (
          <span key={i} className="px-3 py-1.5 rounded-full text-[10px] font-semibold" style={{ background: C.gold + '22', color: C.gold }}>{f}</span>
        ))}
      </div>
      {/* Testimonials */}
      <div className="px-4 mb-4">
        <h3 className="text-sm font-bold mb-3" style={{ color: dk ? C.white : C.lightText }}>What Our Members Say</h3>
        {testimonials.map((t, i) => (
          <div key={i} className="p-3 rounded-xl mb-2" style={{ background: dk ? C.card : C.lightCard, border: `1px solid ${dk ? C.border : C.lightBorder}` }}>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-xs" style={{ background: t.color }}>{t.name[0]}</div>
              <div>
                <div className="text-xs font-bold" style={{ color: dk ? C.white : C.lightText }}>{t.name}</div>
                <div className="text-[10px]" style={{ color: C.gold }}>{'⭐'.repeat(t.stars)}</div>
              </div>
            </div>
            <p className="text-xs italic" style={{ color: dk ? C.muted : C.lightMuted }}>"{t.text}"</p>
          </div>
        ))}
      </div>
      {/* Buttons */}
      <div className="px-4 space-y-2">
        <a href={telegramLink} target="_blank" rel="noreferrer"
          className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold text-sm"
          style={{ background: C.blue, color: '#fff', textDecoration: 'none' }}>
          <Send size={16} /> Join Telegram Group 🔗
        </a>
        <button onClick={() => switchTab('vip')}
          className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold text-sm"
          style={{ background: 'transparent', color: dk ? C.white : C.lightText, border: `1px solid ${dk ? C.border : C.lightBorder}`, cursor: 'pointer' }}>
          <Trophy size={16} /> View VIP Results
        </button>
      </div>
    </div>
  );
}

// ─── ACCOUNT TAB ───
function AccountTab({ dk, currentUser, setCurrentUser, users, setUsers, toast, modalOpen, setModalOpen, telegramLink }) {
  const [authMode, setAuthMode] = useState('signin');
  const [form, setForm] = useState({ username: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (authMode === 'register' && !form.username.trim()) e.username = 'Required';
    if (!form.email.trim()) e.email = 'Required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email';
    if (!form.password) e.password = 'Required';
    else if (form.password.length < 6) e.password = 'Min 6 chars';
    if (authMode === 'register' && form.password !== form.confirm) e.confirm = 'Passwords don\'t match';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleAuth = () => {
    if (!validate()) return;
    if (authMode === 'signin') {
      const u = users.find(u => u.email === form.email && u.password === form.password);
      if (!u) { toast('Invalid email or password', 'error'); return; }
      setCurrentUser(u);
      toast(`Welcome back, ${u.username}!`);
    } else {
      if (users.find(u => u.email === form.email)) { toast('Email already exists', 'error'); return; }
      const newU = { username: form.username, email: form.email, password: form.password, joinDate: new Date().toISOString().split('T')[0], memberType: 'Free' };
      setUsers(p => [...p, newU]);
      setCurrentUser(newU);
      toast('Account created successfully!');
    }
    setModalOpen(null);
    setForm({ username: '', email: '', password: '', confirm: '' });
    setErrors({});
  };

  const inputStyle = { background: dk ? C.bg : C.lightBg, border: `1px solid ${dk ? C.border : C.lightBorder}`, color: dk ? C.white : C.lightText, borderRadius: '10px', padding: '10px 12px', fontSize: '13px', width: '100%', outline: 'none', fontFamily: "'DM Sans', sans-serif" };

  // ── Guest State ──
  if (!currentUser) {
    return (
      <div className="pb-4">
        <div className="px-4 pt-12 pb-4 text-center">
          <div className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ background: dk ? C.card : C.lightCard, border: `1px solid ${dk ? C.border : C.lightBorder}` }}>
            <User size={36} style={{ color: dk ? C.muted : C.lightMuted }} />
          </div>
          <h2 className="text-lg font-bold mb-1" style={{ color: dk ? C.white : C.lightText }}>Welcome, Guest</h2>
          <p className="text-xs mb-6 px-4" style={{ color: dk ? C.muted : C.lightMuted }}>Create an account or sign in to access your personal dashboard</p>
          <button onClick={() => { setAuthMode('register'); setModalOpen('auth'); }}
            className="w-full py-3 rounded-xl font-semibold text-sm mb-2"
            style={{ background: C.gold, color: '#000', border: 'none', cursor: 'pointer' }}>Create Account</button>
          <button onClick={() => { setAuthMode('signin'); setModalOpen('auth'); }}
            className="w-full py-3 rounded-xl font-semibold text-sm"
            style={{ background: 'transparent', color: dk ? C.white : C.lightText, border: `1px solid ${dk ? C.border : C.lightBorder}`, cursor: 'pointer' }}>Sign In</button>
        </div>
        <Modal open={modalOpen === 'auth'} onClose={() => setModalOpen(null)} dark={dk}>
          <h3 className="text-base font-bold mb-4 text-center" style={{ color: dk ? C.white : C.lightText }}>
            {authMode === 'signin' ? 'Sign In' : 'Create Account'}
          </h3>
          <div className="space-y-3">
            {authMode === 'register' && (
              <div>
                <input placeholder="Username" value={form.username} onChange={e => setForm(p => ({...p, username: e.target.value}))} style={inputStyle} />
                {errors.username && <span className="text-[10px] mt-0.5 block" style={{ color: C.red }}>{errors.username}</span>}
              </div>
            )}
            <div>
              <input placeholder="Email" type="email" value={form.email} onChange={e => setForm(p => ({...p, email: e.target.value}))} style={inputStyle} />
              {errors.email && <span className="text-[10px] mt-0.5 block" style={{ color: C.red }}>{errors.email}</span>}
            </div>
            <div>
              <input placeholder="Password" type="password" value={form.password} onChange={e => setForm(p => ({...p, password: e.target.value}))} style={inputStyle} />
              {errors.password && <span className="text-[10px] mt-0.5 block" style={{ color: C.red }}>{errors.password}</span>}
            </div>
            {authMode === 'register' && (
              <div>
                <input placeholder="Confirm Password" type="password" value={form.confirm} onChange={e => setForm(p => ({...p, confirm: e.target.value}))} style={inputStyle} />
                {errors.confirm && <span className="text-[10px] mt-0.5 block" style={{ color: C.red }}>{errors.confirm}</span>}
              </div>
            )}
            <button onClick={handleAuth} className="w-full py-3 rounded-xl font-semibold text-sm"
              style={{ background: C.gold, color: '#000', border: 'none', cursor: 'pointer' }}>
              {authMode === 'signin' ? 'Sign In' : 'Create Account'}
            </button>
            <p className="text-xs text-center" style={{ color: dk ? C.muted : C.lightMuted }}>
              {authMode === 'signin' ? "Don't have an account? " : "Already have an account? "}
              <button onClick={() => { setAuthMode(authMode === 'signin' ? 'register' : 'signin'); setErrors({}); }}
                style={{ background: 'none', border: 'none', color: C.gold, cursor: 'pointer', fontSize: '12px', fontFamily: "'DM Sans'" }}>
                {authMode === 'signin' ? 'Register' : 'Sign In'}
              </button>
            </p>
          </div>
        </Modal>
      </div>
    );
  }

  // ── Logged In State ──
  const activities = [
    'Viewed Arsenal vs ManCity tip • 2h ago', 'Joined VIP channel • 1d ago',
    'Checked EPL standings • 1d ago', 'Viewed Barcelona vs Real Madrid tip • 2d ago', 'Created account • 3d ago',
  ];
  return (
    <div className="pb-4">
      <div className="px-4 pt-6 pb-4 text-center">
        <div className="w-16 h-16 rounded-full mx-auto mb-2 flex items-center justify-center text-xl font-bold"
          style={{ background: C.gold + '33', color: C.gold, border: `2px solid ${C.gold}` }}>
          {currentUser.username[0].toUpperCase()}
        </div>
        <h2 className="text-base font-bold" style={{ color: dk ? C.white : C.lightText }}>{currentUser.username}</h2>
        <p className="text-xs mb-1" style={{ color: dk ? C.muted : C.lightMuted }}>{currentUser.email}</p>
        <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold inline-block"
          style={{ background: currentUser.memberType === 'VIP' ? C.gold + '22' : (dk ? C.card : C.lightCard),
            color: currentUser.memberType === 'VIP' ? C.gold : (dk ? C.muted : C.lightMuted),
            border: `1px solid ${currentUser.memberType === 'VIP' ? C.gold : (dk ? C.border : C.lightBorder)}` }}>
          {currentUser.memberType === 'VIP' ? '⭐ VIP Member' : 'Free Member'}
        </span>
      </div>
      {/* Stats */}
      <div className="flex gap-2 px-4 mb-4">
        {[['Tips Viewed','24'],['Days Active','3'],['Streak','2🔥']].map(([l,v],i) => (
          <div key={i} className="flex-1 py-3 rounded-xl text-center" style={{ background: dk ? C.card : C.lightCard, border: `1px solid ${dk ? C.border : C.lightBorder}` }}>
            <div className="text-sm font-bold" style={{ color: dk ? C.white : C.lightText }}>{v}</div>
            <div className="text-[10px]" style={{ color: dk ? C.muted : C.lightMuted }}>{l}</div>
          </div>
        ))}
      </div>
      {/* Membership */}
      <div className="mx-4 mb-4 p-4 rounded-xl" style={{ background: dk ? C.card : C.lightCard, border: `1px solid ${dk ? C.border : C.lightBorder}` }}>
        <h3 className="text-sm font-bold mb-2" style={{ color: dk ? C.white : C.lightText }}>Your Plan</h3>
        {currentUser.memberType === 'VIP' ? (
          <div className="flex items-center gap-2">
            <Star size={16} style={{ color: C.gold }} />
            <span className="text-xs font-semibold" style={{ color: C.gold }}>VIP Member — Full Access</span>
            <span className="text-[10px] px-2 py-0.5 rounded-full ml-auto" style={{ background: C.green + '22', color: C.green }}>Active</span>
          </div>
        ) : (
          <div>
            <p className="text-xs mb-2" style={{ color: dk ? C.muted : C.lightMuted }}>Free Plan — Limited Access</p>
            <a href={telegramLink} target="_blank" rel="noreferrer"
              className="w-full py-2.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2"
              style={{ background: C.gold, color: '#000', textDecoration: 'none' }}>
              Upgrade to VIP 🚀
            </a>
          </div>
        )}
      </div>
      {/* Quick Actions */}
      <div className="mx-4 mb-4 rounded-xl overflow-hidden" style={{ background: dk ? C.card : C.lightCard, border: `1px solid ${dk ? C.border : C.lightBorder}` }}>
        {[['📊','My Tip History'],['🔔','Notification Preferences'],['🔒','Change Password'],['📞','Contact Support']].map(([ico,label],i) => (
          <button key={i} onClick={() => toast('Feature coming soon')}
            className="flex items-center justify-between w-full px-4 py-3 text-left"
            style={{ background: 'none', border: 'none', borderTop: i > 0 ? `1px solid ${dk ? C.border + '44' : C.lightBorder}` : 'none', cursor: 'pointer' }}>
            <span className="text-xs font-medium" style={{ color: dk ? C.white : C.lightText }}>{ico} {label}</span>
            <ChevronRight size={14} style={{ color: dk ? C.muted : C.lightMuted }} />
          </button>
        ))}
      </div>
      {/* Recent Activity */}
      <div className="mx-4 mb-4">
        <h3 className="text-sm font-bold mb-2" style={{ color: dk ? C.white : C.lightText }}>Recent Activity</h3>
        {activities.map((a, i) => (
          <div key={i} className="py-2 text-xs flex items-start gap-2" style={{ borderTop: i > 0 ? `1px solid ${dk ? C.border + '22' : C.lightBorder}` : 'none' }}>
            <div className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ background: C.gold }} />
            <span style={{ color: dk ? C.muted : C.lightMuted }}>{a}</span>
          </div>
        ))}
      </div>
      {/* Sign Out */}
      <div className="px-4">
        <button onClick={() => setCurrentUser(null)}
          className="w-full py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2"
          style={{ background: C.red + '15', color: C.red, border: `1px solid ${C.red + '33'}`, cursor: 'pointer' }}>
          <LogOut size={16} /> Sign Out
        </button>
      </div>
    </div>
  );
}

// ─── SETTINGS TAB ───
function SettingsTab({ dk, darkMode, setDarkMode, notifications, setNotifications, language, setLanguage, setIsAdmin, modalOpen, setModalOpen, toast }) {
  const [adminForm, setAdminForm] = useState({ email: '', password: '' });
  const toggleStyle = (on) => ({
    width: '44px', height: '24px', borderRadius: '12px', position: 'relative', cursor: 'pointer', border: 'none',
    background: on ? C.gold : (dk ? C.border : C.lightBorder), transition: 'background 0.2s',
  });
  const dotStyle = (on) => ({
    width: '18px', height: '18px', borderRadius: '50%', background: '#fff', position: 'absolute', top: '3px',
    left: on ? '23px' : '3px', transition: 'left 0.2s',
  });
  const cardCls = "rounded-xl p-4 mb-3";
  const cardStyle = { background: dk ? C.card : C.lightCard, border: `1px solid ${dk ? C.border : C.lightBorder}` };
  const labelStyle = { color: dk ? C.white : C.lightText };
  const mutedStyle = { color: dk ? C.muted : C.lightMuted };

  const handleAdminLogin = () => {
    if (adminForm.email === 'admin@betwealth.com' && adminForm.password === 'BetWealth@2024!') {
      setIsAdmin(true);
      setModalOpen(null);
      toast('Welcome, Admin!');
    } else {
      toast('Invalid admin credentials', 'error');
    }
  };

  const inputStyle = { background: dk ? C.bg : C.lightBg, border: `1px solid ${dk ? C.border : C.lightBorder}`, color: dk ? C.white : C.lightText, borderRadius: '10px', padding: '10px 12px', fontSize: '13px', width: '100%', outline: 'none', fontFamily: "'DM Sans'" };

  return (
    <div className="pb-4">
      <div className="px-4 pt-6 pb-2">
        <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", color: dk ? C.white : C.lightText, fontSize: '1.5rem' }}>Settings</h2>
      </div>
      <div className="px-4">
        {/* Appearance */}
        <div className={cardCls} style={cardStyle}>
          <h3 className="text-sm font-bold mb-3" style={labelStyle}>🎨 Appearance</h3>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              {darkMode ? <Moon size={16} style={{ color: C.gold }} /> : <Sun size={16} style={{ color: C.gold }} />}
              <span className="text-xs font-medium" style={labelStyle}>Dark Mode</span>
            </div>
            <button style={toggleStyle(darkMode)} onClick={() => setDarkMode(p => !p)}><div style={dotStyle(darkMode)} /></button>
          </div>
          <div className="flex gap-2">
            <div className="flex-1 py-3 rounded-lg text-center text-xs font-semibold"
              style={{ background: '#080C18', color: '#F0F4FF', border: `2px solid ${darkMode ? C.gold : 'transparent'}` }}>Dark</div>
            <div className="flex-1 py-3 rounded-lg text-center text-xs font-semibold"
              style={{ background: '#F0F4FF', color: '#1E293B', border: `2px solid ${!darkMode ? C.gold : 'transparent'}` }}>Light</div>
          </div>
        </div>
        {/* Notifications */}
        <div className={cardCls} style={cardStyle}>
          <h3 className="text-sm font-bold mb-3" style={labelStyle}>🔔 Notifications</h3>
          {[['push','Push Notifications'],['daily','Daily Tips Alert'],['match','Match Reminders'],['results','Result Updates']].map(([key, label]) => (
            <div key={key} className="flex items-center justify-between py-2">
              <span className="text-xs" style={labelStyle}>{label}</span>
              <button style={toggleStyle(notifications[key])} onClick={() => setNotifications(p => ({...p, [key]: !p[key]}))}><div style={dotStyle(notifications[key])} /></button>
            </div>
          ))}
        </div>
        {/* Language */}
        <div className={cardCls} style={cardStyle}>
          <h3 className="text-sm font-bold mb-3" style={labelStyle}>🌐 Language</h3>
          <select value={language} onChange={e => setLanguage(e.target.value)}
            style={{ ...inputStyle, cursor: 'pointer' }}>
            {['English','French','Spanish','Portuguese'].map(l => <option key={l} value={l}>{l}</option>)}
          </select>
        </div>
        {/* Privacy */}
        <div className={cardCls} style={cardStyle}>
          <h3 className="text-sm font-bold mb-3" style={labelStyle}>🔒 Data & Privacy</h3>
          {['Privacy Policy','Terms of Service'].map((label, i) => (
            <button key={i} onClick={() => toast(`${label}: Standard terms apply. Full document available at betwealth.com`)}
              className="flex items-center justify-between w-full py-2 text-left"
              style={{ background: 'none', border: 'none', borderTop: i > 0 ? `1px solid ${dk ? C.border + '44' : C.lightBorder}` : 'none', cursor: 'pointer' }}>
              <span className="text-xs" style={labelStyle}>{label} 🔗</span>
              <ChevronRight size={14} style={mutedStyle} />
            </button>
          ))}
        </div>
        {/* App Info */}
        <div className={cardCls} style={cardStyle}>
          <h3 className="text-sm font-bold mb-2" style={labelStyle}>ℹ️ App Info</h3>
          {['BetWealth Sure Tips','Version 2.0.0','Build 2024.12','© 2024 BetWealth'].map((l,i) => (
            <p key={i} className="text-xs" style={mutedStyle}>{l}</p>
          ))}
        </div>
        {/* Admin Access */}
        <button onClick={() => setModalOpen('admin')}
          className="w-full py-3 rounded-xl font-semibold text-xs flex items-center justify-center gap-2 mb-4"
          style={{ background: 'transparent', color: dk ? C.muted : C.lightMuted, border: `1px solid ${dk ? C.border : C.lightBorder}`, cursor: 'pointer' }}>
          <Lock size={14} /> Admin Access
        </button>
      </div>
      <Modal open={modalOpen === 'admin'} onClose={() => setModalOpen(null)} dark={dk}>
        <div className="flex items-center justify-center gap-2 mb-4">
          <Shield size={20} style={{ color: C.gold }} />
          <h3 className="text-base font-bold" style={{ color: dk ? C.white : C.lightText }}>Admin Login</h3>
        </div>
        <div className="space-y-3">
          <input placeholder="Admin Email" value={adminForm.email} onChange={e => setAdminForm(p => ({...p, email: e.target.value}))} style={inputStyle} />
          <input placeholder="Password" type="password" value={adminForm.password} onChange={e => setAdminForm(p => ({...p, password: e.target.value}))} style={inputStyle} />
          <button onClick={handleAdminLogin} className="w-full py-3 rounded-xl font-semibold text-sm"
            style={{ background: C.gold, color: '#000', border: 'none', cursor: 'pointer' }}>Login as Admin</button>
        </div>
      </Modal>
    </div>
  );
}

// ─── ADMIN PANEL ───
function AdminContent({ tab, dk, posts, setPosts, bonuses, setBonuses, tips, setTips, ticker, setTicker, telegramLink, setTelegramLink, users, setUsers, toast }) {
  const [postForm, setPostForm] = useState({ title: '', desc: '', image: '', tag: 'Football' });
  const [editId, setEditId] = useState(null);
  const [bonusForm, setBonusForm] = useState({ name: '', bonus: '', url: '', letter: '', color: '#EF4444' });
  const [tipForm, setTipForm] = useState({ match: '', tipType: '', odds: '', confidence: 80, league: 'EPL' });
  const [tickerDraft, setTickerDraft] = useState(ticker);
  const [teleDraft, setTeleDraft] = useState(telegramLink);
  const [broadcastOpen, setBroadcastOpen] = useState(false);
  const [broadcastMsg, setBroadcastMsg] = useState('');

  const inputStyle = { background: dk ? C.bg : C.lightBg, border: `1px solid ${dk ? C.border : C.lightBorder}`, color: dk ? C.white : C.lightText, borderRadius: '10px', padding: '10px 12px', fontSize: '13px', width: '100%', outline: 'none', fontFamily: "'DM Sans'" };
  const cardStyle = { background: dk ? C.card : C.lightCard, border: `1px solid ${dk ? C.border : C.lightBorder}` };
  const labelStyle = { color: dk ? C.white : C.lightText };
  const mutedStyle = { color: dk ? C.muted : C.lightMuted };

  // ── Dashboard ──
  if (tab === 'dashboard') {
    return (
      <div>
        <p className="text-sm font-semibold mb-4" style={labelStyle}>Welcome back, Admin 👋</p>
        <div className="grid grid-cols-2 gap-2 mb-4">
          {[['Total Posts', posts.length, TrendingUp],['Active Bonuses', bonuses.length, Star],['Registered Users', users.length, Users],['Telegram', 'Set ✅', Link]].map(([l,v,Icon],i) => (
            <div key={i} className="p-3 rounded-xl" style={cardStyle}>
              <Icon size={16} style={{ color: C.gold, marginBottom: '4px' }} />
              <div className="text-lg font-bold" style={labelStyle}>{v}</div>
              <div className="text-[10px]" style={mutedStyle}>{l}</div>
            </div>
          ))}
        </div>
        <div className="flex gap-2 mb-4 flex-wrap">
          {[['+ Add Post','posts'],['+ Add Bonus','links'],['Edit Ticker','content']].map(([l,t],i) => (
            <button key={i} className="px-3 py-2 rounded-lg text-xs font-semibold"
              style={{ background: C.gold, color: '#000', border: 'none', cursor: 'pointer' }}>{l}</button>
          ))}
        </div>
        <h3 className="text-sm font-bold mb-2" style={labelStyle}>Recent Posts</h3>
        {posts.slice(-3).reverse().map(p => (
          <div key={p.id} className="flex items-center justify-between p-3 rounded-xl mb-2" style={cardStyle}>
            <div>
              <span className="text-xs font-semibold block" style={labelStyle}>{p.title}</span>
              <span className="text-[10px]" style={mutedStyle}>{p.time}</span>
            </div>
            <button onClick={() => { setPosts(pr => pr.filter(x => x.id !== p.id)); toast('Post deleted'); }}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: C.red }}><Trash2 size={16} /></button>
          </div>
        ))}
      </div>
    );
  }

  // ── Posts Manager ──
  if (tab === 'posts') {
    const submitPost = () => {
      if (!postForm.title || !postForm.desc) { toast('Title & description required', 'error'); return; }
      if (editId) {
        setPosts(p => p.map(x => x.id === editId ? { ...x, ...postForm } : x));
        setEditId(null);
        toast('Post updated!');
      } else {
        const np = { id: Date.now(), ...postForm, image: postForm.image || 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=250&fit=crop', time: 'Just now', views: 0, likes: 0 };
        setPosts(p => [...p, np]);
        toast('Post published!');
      }
      setPostForm({ title: '', desc: '', image: '', tag: 'Football' });
    };
    return (
      <div>
        <h3 className="text-sm font-bold mb-3" style={labelStyle}>{editId ? '✏️ Edit Post' : '➕ New Post'}</h3>
        <div className="space-y-2 mb-4">
          <input placeholder="Title" value={postForm.title} onChange={e => setPostForm(p => ({...p, title: e.target.value}))} style={inputStyle} />
          <textarea placeholder="Description" rows={3} value={postForm.desc} onChange={e => setPostForm(p => ({...p, desc: e.target.value}))} style={{ ...inputStyle, resize: 'vertical' }} />
          <input placeholder="Image URL" value={postForm.image} onChange={e => setPostForm(p => ({...p, image: e.target.value}))} style={inputStyle} />
          <select value={postForm.tag} onChange={e => setPostForm(p => ({...p, tag: e.target.value}))} style={{ ...inputStyle, cursor: 'pointer' }}>
            {['Football','Basketball','Hockey','General'].map(t => <option key={t} value={t}>{t}</option>)}
          </select>
          <button onClick={submitPost} className="w-full py-2.5 rounded-xl font-semibold text-sm"
            style={{ background: C.gold, color: '#000', border: 'none', cursor: 'pointer' }}>{editId ? '💾 Update Post' : '➕ Publish Post'}</button>
          {editId && <button onClick={() => { setEditId(null); setPostForm({ title: '', desc: '', image: '', tag: 'Football' }); }}
            className="w-full py-2 rounded-xl text-xs" style={{ background: 'none', border: `1px solid ${dk ? C.border : C.lightBorder}`, color: dk ? C.muted : C.lightMuted, cursor: 'pointer' }}>Cancel Edit</button>}
        </div>
        <h3 className="text-sm font-bold mb-2" style={labelStyle}>All Posts</h3>
        {posts.map(p => (
          <div key={p.id} className="flex items-center justify-between p-3 rounded-xl mb-2" style={cardStyle}>
            <div className="flex-1 min-w-0">
              <span className="text-xs font-semibold block" style={labelStyle}>{p.title}</span>
              <div className="flex items-center gap-2">
                <span className="text-[10px] px-1.5 py-0.5 rounded" style={{ background: C.blue + '22', color: C.blue }}>{p.tag}</span>
                <span className="text-[10px]" style={mutedStyle}>{p.time}</span>
              </div>
            </div>
            <div className="flex gap-1 ml-2">
              <button onClick={() => { setEditId(p.id); setPostForm({ title: p.title, desc: p.desc, image: p.image, tag: p.tag }); }}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: C.blue }}><Edit2 size={14} /></button>
              <button onClick={() => { setPosts(pr => pr.filter(x => x.id !== p.id)); toast('Deleted'); }}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: C.red }}><Trash2 size={14} /></button>
            </div>
          </div>
        ))}
      </div>
    );
  }

  // ── Links & Bonuses ──
  if (tab === 'links') {
    const addBonus = () => {
      if (!bonusForm.name || !bonusForm.bonus) { toast('Name & bonus text required', 'error'); return; }
      setBonuses(p => [...p, { id: Date.now(), ...bonusForm, letter: bonusForm.letter || bonusForm.name[0] }]);
      setBonusForm({ name: '', bonus: '', url: '', letter: '', color: '#EF4444' });
      toast('Bonus added!');
    };
    return (
      <div>
        <h3 className="text-sm font-bold mb-3" style={labelStyle}>📎 Telegram Link</h3>
        <div className="flex gap-2 mb-4">
          <input value={teleDraft} onChange={e => setTeleDraft(e.target.value)} style={{ ...inputStyle, flex: 1 }} />
          <button onClick={() => { setTelegramLink(teleDraft); toast('Link saved!'); }}
            className="px-4 rounded-xl font-semibold text-xs" style={{ background: C.gold, color: '#000', border: 'none', cursor: 'pointer' }}>Save</button>
        </div>
        <h3 className="text-sm font-bold mb-3" style={labelStyle}>🎁 Bonus Cards</h3>
        <div className="space-y-2 mb-4">
          <input placeholder="Bookmaker Name" value={bonusForm.name} onChange={e => setBonusForm(p => ({...p, name: e.target.value}))} style={inputStyle} />
          <input placeholder="Bonus Text" value={bonusForm.bonus} onChange={e => setBonusForm(p => ({...p, bonus: e.target.value}))} style={inputStyle} />
          <input placeholder="Claim URL" value={bonusForm.url} onChange={e => setBonusForm(p => ({...p, url: e.target.value}))} style={inputStyle} />
          <div className="flex gap-2">
            <input placeholder="Letter" maxLength={2} value={bonusForm.letter} onChange={e => setBonusForm(p => ({...p, letter: e.target.value}))} style={{ ...inputStyle, flex: 1 }} />
            <select value={bonusForm.color} onChange={e => setBonusForm(p => ({...p, color: e.target.value}))} style={{ ...inputStyle, flex: 1, cursor: 'pointer' }}>
              {[['Red','#EF4444'],['Blue','#2F8EFF'],['Green','#22C55E'],['Orange','#F97316'],['Purple','#A855F7']].map(([l,v]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </div>
          <button onClick={addBonus} className="w-full py-2.5 rounded-xl font-semibold text-sm"
            style={{ background: C.gold, color: '#000', border: 'none', cursor: 'pointer' }}>➕ Add Bonus</button>
        </div>
        {bonuses.map(b => (
          <div key={b.id} className="flex items-center justify-between p-3 rounded-xl mb-2" style={cardStyle}>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm" style={{ background: b.color }}>{b.letter}</div>
              <div>
                <span className="text-xs font-semibold block" style={labelStyle}>{b.name}</span>
                <span className="text-[10px]" style={mutedStyle}>{b.bonus}</span>
              </div>
            </div>
            <button onClick={() => { setBonuses(p => p.filter(x => x.id !== b.id)); toast('Deleted'); }}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: C.red }}><Trash2 size={14} /></button>
          </div>
        ))}
      </div>
    );
  }

  // ── Content & Ticker ──
  if (tab === 'content') {
    const addTip = () => {
      if (!tipForm.match || !tipForm.tipType) { toast('Match & tip type required', 'error'); return; }
      setTips(p => [...p, { id: Date.now(), ...tipForm }]);
      setTipForm({ match: '', tipType: '', odds: '', confidence: 80, league: 'EPL' });
      toast('Tip added!');
    };
    return (
      <div>
        <h3 className="text-sm font-bold mb-3" style={labelStyle}>📢 Ticker Text</h3>
        <textarea rows={3} value={tickerDraft} onChange={e => setTickerDraft(e.target.value)} style={{ ...inputStyle, resize: 'vertical', marginBottom: '8px' }} />
        <button onClick={() => { setTicker(tickerDraft); toast('Ticker saved!'); }}
          className="w-full py-2.5 rounded-xl font-semibold text-sm mb-2"
          style={{ background: C.gold, color: '#000', border: 'none', cursor: 'pointer' }}>💾 Save Ticker</button>
        {/* Ticker preview */}
        <div className="overflow-hidden py-2 mb-4 rounded-lg" style={{ background: dk ? C.surface : C.lightSurface, border: `1px solid ${dk ? C.border : C.lightBorder}` }}>
          <div className="flex whitespace-nowrap" style={{ animation: 'marquee 25s linear infinite' }}>
            <span className="text-xs font-medium px-4" style={{ color: C.gold }}>{tickerDraft}</span>
            <span className="text-xs font-medium px-4" style={{ color: C.gold }}>{tickerDraft}</span>
          </div>
        </div>

        <h3 className="text-sm font-bold mb-3" style={labelStyle}>🔥 Today's Tips</h3>
        <div className="space-y-2 mb-4">
          <input placeholder="Match Name" value={tipForm.match} onChange={e => setTipForm(p => ({...p, match: e.target.value}))} style={inputStyle} />
          <input placeholder="Tip Type (e.g. Over 2.5 Goals)" value={tipForm.tipType} onChange={e => setTipForm(p => ({...p, tipType: e.target.value}))} style={inputStyle} />
          <div className="flex gap-2">
            <input placeholder="Odds" value={tipForm.odds} onChange={e => setTipForm(p => ({...p, odds: e.target.value}))} style={{ ...inputStyle, flex: 1 }} />
            <select value={tipForm.league} onChange={e => setTipForm(p => ({...p, league: e.target.value}))} style={{ ...inputStyle, flex: 1, cursor: 'pointer' }}>
              {['EPL','La Liga','Serie A','Bundesliga','NBA','NHL'].map(l => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs block mb-1" style={mutedStyle}>Confidence: {tipForm.confidence}%</label>
            <input type="range" min={0} max={100} value={tipForm.confidence} onChange={e => setTipForm(p => ({...p, confidence: parseInt(e.target.value)}))}
              style={{ width: '100%', accentColor: C.gold }} />
          </div>
          <button onClick={addTip} className="w-full py-2.5 rounded-xl font-semibold text-sm"
            style={{ background: C.gold, color: '#000', border: 'none', cursor: 'pointer' }}>➕ Add Tip</button>
        </div>
        {tips.map(t => (
          <div key={t.id} className="flex items-center justify-between p-3 rounded-xl mb-2" style={cardStyle}>
            <div>
              <span className="text-xs font-semibold block" style={labelStyle}>{t.match}</span>
              <span className="text-[10px]" style={mutedStyle}>{t.tipType} @{t.odds} — {t.confidence}%</span>
            </div>
            <button onClick={() => { setTips(p => p.filter(x => x.id !== t.id)); toast('Deleted'); }}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: C.red }}><Trash2 size={14} /></button>
          </div>
        ))}
      </div>
    );
  }

  // ── User Management ──
  if (tab === 'users') {
    return (
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold" style={labelStyle}>👥 Registered Users</h3>
          <button onClick={() => setBroadcastOpen(true)} className="px-3 py-1.5 rounded-lg text-[10px] font-semibold"
            style={{ background: C.blue, color: '#fff', border: 'none', cursor: 'pointer' }}>📧 Broadcast</button>
        </div>
        {users.map((u, i) => (
          <div key={i} className="p-3 rounded-xl mb-2" style={cardStyle}>
            <div className="flex items-center justify-between mb-2">
              <div>
                <span className="text-xs font-bold block" style={labelStyle}>{u.username}</span>
                <span className="text-[10px]" style={mutedStyle}>{u.email} • Joined: {u.joinDate}</span>
              </div>
              <button onClick={() => { setUsers(p => p.filter((_, idx) => idx !== i)); toast('User deleted'); }}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: C.red }}><Trash2 size={14} /></button>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold"
                style={{ background: u.memberType === 'VIP' ? C.gold + '22' : C.border + '44', color: u.memberType === 'VIP' ? C.gold : C.muted }}>
                {u.memberType}
              </span>
              <button onClick={() => { setUsers(p => p.map((x, idx) => idx === i ? { ...x, memberType: x.memberType === 'VIP' ? 'Free' : 'VIP' } : x)); toast(`User set to ${u.memberType === 'VIP' ? 'Free' : 'VIP'}`); }}
                className="text-[10px] px-2 py-0.5 rounded-lg font-semibold"
                style={{ background: C.gold + '22', color: C.gold, border: 'none', cursor: 'pointer' }}>
                Toggle {u.memberType === 'VIP' ? 'Free' : 'VIP'}
              </button>
            </div>
          </div>
        ))}
        {/* Broadcast Modal */}
        {broadcastOpen && (
          <div className="fixed inset-0 z-[90] flex items-center justify-center p-4"
            style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }} onClick={() => setBroadcastOpen(false)}>
            <div className="w-full max-w-[380px] rounded-2xl p-5 relative"
              style={{ background: dk ? C.card : C.lightCard, border: `1px solid ${dk ? C.border : C.lightBorder}` }}
              onClick={e => e.stopPropagation()}>
              <button onClick={() => setBroadcastOpen(false)} className="absolute top-3 right-3"
                style={{ background: 'none', border: 'none', color: dk ? C.muted : C.lightMuted, cursor: 'pointer' }}><X size={18} /></button>
              <h3 className="text-sm font-bold mb-3" style={labelStyle}>📧 Broadcast Message</h3>
              <textarea rows={4} value={broadcastMsg} onChange={e => setBroadcastMsg(e.target.value)} placeholder="Type your message..."
                style={{ ...inputStyle, resize: 'vertical', marginBottom: '8px' }} />
              <button onClick={() => { setBroadcastOpen(false); setBroadcastMsg(''); toast('Message sent to all users!'); }}
                className="w-full py-2.5 rounded-xl font-semibold text-sm"
                style={{ background: C.gold, color: '#000', border: 'none', cursor: 'pointer' }}>Send Message</button>
            </div>
          </div>
        )}
      </div>
    );
  }

  return null;
}

export default function App() {
  // ── All App State ──
  const [tab, setTab] = useState('home');
  const [darkMode, setDarkMode] = useState(true);
  const [toasts, setToasts] = useState([]);
  const [users, setUsers] = useState([...SEED_USERS]);
  const [currentUser, setCurrentUser] = useState(null);
  const [posts, setPosts] = useState([...SEED_POSTS]);
  const [bonuses, setBonuses] = useState([...SEED_BONUSES]);
  const [tips, setTips] = useState([...SEED_TIPS]);
  const [results] = useState([...SEED_RESULTS]);
  const [ticker, setTicker] = useState(DEFAULT_TICKER);
  const [telegramLink, setTelegramLink] = useState(DEFAULT_TELEGRAM);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminTab, setAdminTab] = useState('dashboard');
  const [modalOpen, setModalOpen] = useState(null);
  const [sportFilter, setSportFilter] = useState('Football');
  const [leagueIdx, setLeagueIdx] = useState(0);
  const [vipFilter, setVipFilter] = useState('All');
  const [notifications, setNotifications] = useState({ push: true, daily: true, match: false, results: true });
  const [language, setLanguage] = useState('English');
  const contentRef = useRef(null);

  const dk = darkMode;
  const toast = (message, type = 'success') => setToasts(p => [...p, { message, type }]);

  const switchTab = (t) => { setTab(t); contentRef.current?.scrollTo(0, 0); };

  // ─── ADMIN PANEL ───
  if (isAdmin) {
    return (
      <div style={{ fontFamily: "'DM Sans', sans-serif", background: dk ? C.bg : C.lightBg, boxShadow: '0 0 60px rgba(0,0,0,0.5)' }}
        className="relative w-full max-w-[430px] h-[100dvh] overflow-hidden mx-auto flex flex-col">
        <Toast toasts={toasts} setToasts={setToasts} />
        <div className="text-center py-3 px-4 flex justify-between items-center" style={{ background: dk ? C.surface : C.lightSurface, borderBottom: `1px solid ${dk ? C.border : C.lightBorder}` }}>
          <span style={{ fontFamily: "'Bebas Neue', sans-serif", color: C.gold, fontSize: '1.3rem' }}>⚙️ SuperAdmin Panel</span>
          <button onClick={() => setIsAdmin(false)} className="flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-semibold"
            style={{ background: C.red + '22', color: C.red, border: 'none', cursor: 'pointer' }}>
            <LogOut size={14} /> Logout
          </button>
        </div>
        <div className="flex gap-2 px-3 py-2 overflow-x-auto" style={{ background: dk ? C.surface : C.lightSurface }}
          >
          {['dashboard','posts','links','content','users'].map(t => (
            <button key={t} onClick={() => setAdminTab(t)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap"
              style={{
                background: adminTab === t ? C.gold : (dk ? C.card : C.lightCard),
                color: adminTab === t ? '#000' : (dk ? C.muted : C.lightMuted),
                border: 'none', cursor: 'pointer'
              }}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
        <div className="flex-1 overflow-y-auto p-4" style={{ background: dk ? C.bg : C.lightBg }}>
          <AdminContent tab={adminTab} dk={dk} posts={posts} setPosts={setPosts} bonuses={bonuses} setBonuses={setBonuses}
            tips={tips} setTips={setTips} ticker={ticker} setTicker={setTicker} telegramLink={telegramLink} setTelegramLink={setTelegramLink}
            users={users} setUsers={setUsers} toast={toast} />
        </div>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: dk ? C.bg : C.lightBg, boxShadow: '0 0 60px rgba(0,0,0,0.5)' }}
      className="relative w-full max-w-[430px] h-[100dvh] overflow-hidden mx-auto flex flex-col">
      <Toast toasts={toasts} setToasts={setToasts} />
      <div ref={contentRef} className="flex-1 overflow-y-auto" style={{ scrollBehavior: 'smooth' }}>
        <div style={{ animation: 'fadeInUp 0.35s ease-out both' }} key={tab}>
          {tab === 'home' && <HomeTab dk={dk} ticker={ticker} telegramLink={telegramLink} sportFilter={sportFilter} setSportFilter={setSportFilter}
            leagueIdx={leagueIdx} setLeagueIdx={setLeagueIdx} tips={tips} results={results} bonuses={bonuses} switchTab={switchTab} />}
          {tab === 'vip' && <VIPTab dk={dk} posts={posts} vipFilter={vipFilter} setVipFilter={setVipFilter} />}
          {tab === 'telegram' && <TelegramTab dk={dk} telegramLink={telegramLink} switchTab={switchTab} />}
          {tab === 'account' && <AccountTab dk={dk} currentUser={currentUser} setCurrentUser={setCurrentUser}
            users={users} setUsers={setUsers} toast={toast} modalOpen={modalOpen} setModalOpen={setModalOpen} telegramLink={telegramLink} />}
          {tab === 'settings' && <SettingsTab dk={dk} darkMode={darkMode} setDarkMode={setDarkMode} notifications={notifications}
            setNotifications={setNotifications} language={language} setLanguage={setLanguage} setIsAdmin={setIsAdmin}
            modalOpen={modalOpen} setModalOpen={setModalOpen} toast={toast} />}
        </div>
      </div>
      <BottomNav tab={tab} setTab={switchTab} dark={dk} />
    </div>
  );
}
