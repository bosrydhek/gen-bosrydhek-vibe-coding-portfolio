import { useEffect, useRef, useState } from 'react';

// ── UK Timezone ──

export const getUKDate = () => {
  const now = new Date();
  const fmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/London',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
    hour12: false,
    weekday: 'long',
  });
  const parts = fmt.formatToParts(now);
  const get = (type) => parts.find((p) => p.type === type)?.value;
  return {
    day: parseInt(get('day')),
    month: parseInt(get('month')) - 1,
    year: parseInt(get('year')),
    hours: parseInt(get('hour') === '24' ? '0' : get('hour')),
    minutes: parseInt(get('minute')),
    seconds: parseInt(get('second')),
    weekday: get('weekday'),
    raw: now,
  };
};

export const getTimeOfDay = () => {
  const { hours } = getUKDate();
  if (hours >= 5 && hours < 12) return 'morning';
  if (hours >= 12 && hours < 17) return 'afternoon';
  if (hours >= 17 && hours < 21) return 'evening';
  return 'night';
};

export const getSeason = () => {
  const { month } = getUKDate();
  if (month >= 2 && month <= 4) return 'spring';
  if (month >= 5 && month <= 7) return 'summer';
  if (month >= 8 && month <= 10) return 'autumn';
  return 'winter';
};

// ── Date Formatting ──

const ordinal = (n) => {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
};

const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export const formatShortDate = (date) => {
  const d = new Date(date);
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  return `${day}/${month}/${year}`;
};

export const formatLongDate = (date) => {
  const d = typeof date === 'object' && date.day !== undefined
    ? new Date(date.year, date.month, date.day)
    : new Date(date);
  const dayName = dayNames[d.getDay()];
  const day = ordinal(d.getDate());
  const month = monthNames[d.getMonth()];
  const year = d.getFullYear();
  return `${dayName}, the ${day} of ${month}, ${year}`;
};

export const formatTime24 = () => {
  const { hours, minutes } = getUKDate();
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
};

export const formatRelativeTime = (date) => {
  const now = new Date();
  const then = new Date(date);
  const diffMs = now - then;
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);
  const diffWeeks = Math.floor(diffDays / 7);
  const diffMonths = Math.floor(diffDays / 30);
  const diffYears = Math.floor(diffDays / 365);

  if (diffSecs < 60) return 'just now';
  if (diffMins === 1) return 'one minute ago';
  if (diffMins < 60) return `${diffMins} minutes ago`;
  if (diffHours === 1) return 'one hour ago';
  if (diffHours < 24) return `${diffHours} hours ago`;
  if (diffDays === 1) return 'one day ago';
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffWeeks === 1) return 'one week ago';
  if (diffWeeks < 5) return `${diffWeeks} weeks ago`;
  if (diffMonths === 1) return 'one month ago';
  if (diffMonths < 12) return `${diffMonths} months ago`;
  if (diffYears === 1) return 'one year ago';
  return `${diffYears} years ago`;
};

// ── Easter & Holiday Calculation ──

const calculateEaster = (year) => {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31) - 1;
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return { month, day };
};

const getNthMonday = (year, month, n) => {
  const date = new Date(year, month, 1);
  let count = 0;
  while (date.getMonth() === month) {
    if (date.getDay() === 1) {
      count++;
      if (count === n) return date.getDate();
    }
    date.setDate(date.getDate() + 1);
  }
  return null;
};

const getLastMonday = (year, month) => {
  const date = new Date(year, month + 1, 0);
  while (date.getDay() !== 1) {
    date.setDate(date.getDate() - 1);
  }
  return date.getDate();
};

export const getUKHoliday = () => {
  const uk = getUKDate();
  const { day, month, year } = uk;

  if (month === 0 && day === 1) return 'new_year';
  if (month === 11 && day === 25) return 'christmas';
  if (month === 11 && day === 26) return 'boxing_day';
  if (month === 11 && day === 31) return 'new_years_eve';
  if (month === 1 && day === 14) return 'valentines';
  if (month === 9 && day === 31) return 'halloween';
  if (month === 10 && day === 5) return 'bonfire_night';

  const easter = calculateEaster(year);
  const easterDate = new Date(year, easter.month, easter.day);
  const goodFriday = new Date(easterDate);
  goodFriday.setDate(goodFriday.getDate() - 2);
  const easterMonday = new Date(easterDate);
  easterMonday.setDate(easterMonday.getDate() + 1);

  if (month === goodFriday.getMonth() && day === goodFriday.getDate()) return 'good_friday';
  if (month === easter.month && day === easter.day) return 'easter';
  if (month === easterMonday.getMonth() && day === easterMonday.getDate()) return 'easter_monday';

  if (month === 4 && day === getNthMonday(year, 4, 1)) return 'may_bank';
  if (month === 4 && day === getLastMonday(year, 4)) return 'spring_bank';
  if (month === 7 && day === getLastMonday(year, 7)) return 'summer_bank';

  return null;
};

// ── Greeting System ──

const hashString = (str) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash);
};

const holidayGreetings = {
  new_year: [
    "Happy New Year. Fresh deploys, fresh starts.",
    "New year, new models, same determination.",
    "Happy New Year. Time to ship something extraordinary.",
  ],
  christmas: [
    "Merry Christmas. Even Father Christmas automates his logistics now.",
    "Happy Christmas. A well-earned break from the terminal.",
    "Merry Christmas from Cornwall. Back to building tomorrow.",
  ],
  boxing_day: [
    "Happy Boxing Day. Unboxing new project ideas instead of gifts.",
    "Boxing Day. The perfect day to plan next year\u2019s builds.",
  ],
  new_years_eve: [
    "Last deploy of the year. Make it count.",
    "New Year\u2019s Eve. Committing the final changes of the year.",
  ],
  valentines: [
    "Happy Valentine\u2019s Day. In a committed relationship with my editor.",
    "Valentine\u2019s Day. Sending love to open-source maintainers.",
  ],
  halloween: [
    "Happy Halloween. The scariest thing? Undocumented APIs.",
    "Trick or deploy. Happy Halloween.",
  ],
  bonfire_night: [
    "Remember, remember\u2026 to always commit your changes.",
    "Bonfire Night. Watching fireworks, not error logs.",
  ],
  good_friday: [
    "Good Friday. A rare break from the build cycle.",
    "Good Friday. Stepping back from the keyboard, briefly.",
  ],
  easter: [
    "Happy Easter. May your deployments always resurrect.",
    "Easter Sunday. Fresh repositories and new beginnings.",
  ],
  easter_monday: [
    "Easter Monday. Easing back into the workflow.",
    "Bank holiday. The builds can wait one more day.",
  ],
  may_bank: [
    "May bank holiday. Recharging before the next sprint.",
    "Bank holiday Monday. The builds resume tomorrow.",
  ],
  spring_bank: [
    "Spring bank holiday. The sun\u2019s out, the laptop\u2019s closed. Almost.",
    "Bank holiday. Cornwall\u2019s looking brilliant today.",
  ],
  summer_bank: [
    "Summer bank holiday. Enjoying the last long weekend of summer.",
    "Bank holiday. The Cornish coast calls louder than the terminal.",
  ],
};

const morningGreetings = [
  "Morning. Coffee\u2019s loading, creativity\u2019s compiling.",
  "Good morning. The models are warmed up. Are you?",
  "Rise and ship. Today\u2019s a good day to build something.",
  "Morning. Let\u2019s turn prompts into products.",
  "Good morning. Another day, another iteration.",
  "Morning. The best work happens before lunch.",
  "Good morning. Time to convince AI to do something brilliant.",
  "Morning. Cornwall\u2019s quiet, the code\u2019s loud.",
  "Early start. The real magic happens before the world wakes up.",
  "Morning. Let\u2019s see what we can ship today.",
];

const afternoonGreetings = [
  "Afternoon. Still in the zone, or just warming up?",
  "Good afternoon. Post-lunch clarity is underrated.",
  "Half the day gone, plenty of shipping left to do.",
  "Afternoon. The best ideas arrive uninvited.",
  "Good afternoon. Time to turn that idea into a deploy.",
  "Afternoon session. Where side projects get serious.",
  "Good afternoon. Debugging hour has officially begun.",
  "It\u2019s afternoon. If you haven\u2019t shipped yet, there\u2019s still time.",
];

const eveningGreetings = [
  "Evening. The golden hour \u2014 for builds, not photography.",
  "Good evening. The internet quiets down, the building ramps up.",
  "Evening. Sunset in Cornwall, dark theme forever.",
  "The evening shift. Where experiments become features.",
  "Good evening. Committing code, not crimes.",
  "Evening. The day\u2019s best commit is often the last one.",
  "Good evening. Time to wrap up \u2014 or just getting started?",
];

const nightGreetings = [
  "Late night. The AI doesn\u2019t sleep, and apparently neither do you.",
  "The quiet hours. No notifications, just pure focus.",
  "Still up? Same. The night belongs to builders.",
  "Night mode. Ship now, sleep eventually.",
  "The small hours. Where the wild ideas live.",
  "Late session. Tomorrow\u2019s problems are tonight\u2019s solutions.",
  "Night owl energy. The best debugging happens now.",
];

const seasonalSuffixes = {
  spring: [" Spring\u2019s here \u2014 fresh starts all round.", " The days are getting longer."],
  summer: [" Cornish summer vibes.", " Long days, longer build sessions."],
  autumn: [" Autumn\u2019s in. Cosy builds ahead.", " The leaves are falling, the features are shipping."],
  winter: [" Dark outside, dark theme inside. Consistent.", " Winter mode: hot drinks, warm builds."],
};

export const getGreeting = () => {
  const uk = getUKDate();
  const dateStr = `${uk.year}-${uk.month}-${uk.day}`;
  const hash = hashString(dateStr);
  const holiday = getUKHoliday();
  const timeOfDay = getTimeOfDay();
  const season = getSeason();

  if (holiday && holidayGreetings[holiday]) {
    const greetings = holidayGreetings[holiday];
    return greetings[hash % greetings.length];
  }

  let pool;
  switch (timeOfDay) {
    case 'morning': pool = morningGreetings; break;
    case 'afternoon': pool = afternoonGreetings; break;
    case 'evening': pool = eveningGreetings; break;
    default: pool = nightGreetings;
  }

  let greeting = pool[hash % pool.length];
  const suffixes = seasonalSuffixes[season] || [];
  if (suffixes.length > 0 && hash % 3 === 0) {
    greeting += suffixes[hash % suffixes.length];
  }
  return greeting;
};

// ── Intersection Observer Hook ──

export const useInView = (options = {}) => {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, ...options }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return [ref, isInView];
};
