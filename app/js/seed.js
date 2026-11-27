// Example household: the Marlow family (two adults, two children), November 2026.
// Every figure here is a starting point the household can edit; the store copies it on first visit.

export const SEED_MONTH = '2026-11';

export const household = {
  name: 'The Marlow household',
  members: 'Dana, Sam, Ivy (9) and Theo (6)',
  income: [
    { id: 'inc-dana', who: 'Dana', source: 'Pharmacy technician, paid twice monthly', amount: 4120 },
    { id: 'inc-sam', who: 'Sam', source: 'School facilities coordinator, monthly', amount: 2730 },
  ],
};

// group: need | want | save (used by the 50/30/20 check)
export const categories = [
  { id: 'housing', name: 'Mortgage & housing', group: 'need', color: '#1f4a3d', planned: 1890, fixed: true },
  { id: 'utilities', name: 'Utilities', group: 'need', color: '#5b86a6', planned: 310 },
  { id: 'groceries', name: 'Groceries', group: 'need', color: '#2f7d55', planned: 920 },
  { id: 'transport', name: 'Fuel & transport', group: 'need', color: '#7c8f44', planned: 480 },
  { id: 'childcare', name: 'Childcare', group: 'need', color: '#8fae93', planned: 640, fixed: true },
  { id: 'insurance', name: 'Insurance', group: 'need', color: '#4c6e7f', planned: 265, fixed: true },
  { id: 'phone', name: 'Phone & internet', group: 'need', color: '#6f8fb1', planned: 140, fixed: true },
  { id: 'debt', name: 'Debt payments', group: 'need', color: '#b4513a', planned: 520, fixed: true },
  { id: 'health', name: 'Health & pharmacy', group: 'need', color: '#a9705c', planned: 120 },
  { id: 'kids', name: 'Kids & school', group: 'want', color: '#d38b24', planned: 180 },
  { id: 'eatingout', name: 'Eating out', group: 'want', color: '#e0a960', planned: 220 },
  { id: 'fun', name: 'Fun & gifts', group: 'want', color: '#7a5577', planned: 180 },
  { id: 'personal', name: 'Household & personal', group: 'want', color: '#9a8a6a', planned: 210 },
  { id: 'subs', name: 'Subscriptions', group: 'want', color: '#b48bb0', planned: 75 },
  { id: 'savings', name: 'Savings transfers', group: 'save', color: '#2f6b58', planned: 550 },
  { id: 'buffer', name: 'Buffer', group: 'save', color: '#c9b98f', planned: 150 },
];

let n = 0;
const t = (day, payee, category, amount, note = '') => ({
  id: 'tx-' + (++n),
  date: `${SEED_MONTH}-${String(day).padStart(2, '0')}`,
  payee, category, amount, note,
});

export const transactions = [
  t(1, 'Riverbend Mortgage', 'housing', 1640),
  t(1, 'Northline Childcare', 'childcare', 320, 'First half of month'),
  t(2, 'Fresh Acre Market', 'groceries', 164.82),
  t(2, 'Savings: emergency fund', 'savings', 300),
  t(3, 'Shell, Route 9', 'transport', 52.40),
  t(4, 'County Water & Sewer', 'utilities', 68.15),
  t(5, 'Brightway Auto Finance', 'debt', 285, 'Car loan'),
  t(5, 'StreamBox', 'subs', 15.99),
  t(6, 'Lakeview Pharmacy', 'health', 24.60),
  t(7, 'Corner Pizza Co.', 'eatingout', 38.75, 'Friday pizza'),
  t(8, 'Fresh Acre Market', 'groceries', 212.37),
  t(8, 'Hartley Elementary PTA', 'kids', 25, 'Book fair'),
  t(9, 'Summit Power', 'utilities', 121.44),
  t(10, 'Shell, Route 9', 'transport', 48.90),
  t(10, 'Meridian Wireless', 'phone', 85),
  t(11, 'Hollis Home Goods', 'personal', 46.28),
  t(12, 'Harbor Insurance', 'insurance', 265, 'Auto + home'),
  t(12, 'Federal Student Aid', 'debt', 160),
  t(13, 'Bean & Barley Cafe', 'eatingout', 17.40),
  t(14, 'Fresh Acre Market', 'groceries', 187.06),
  t(15, 'Northline Childcare', 'childcare', 320, 'Second half of month'),
  t(15, 'Savings: summer trip', 'savings', 150),
  t(15, 'Fibernet Home', 'phone', 55),
  t(16, 'Kicks & Co. (Theo shoes)', 'kids', 42.99),
  t(17, 'Shell, Route 9', 'transport', 55.10),
  t(17, 'Quick Lube', 'transport', 79.99, 'Oil change + wipers'),
  t(18, 'Hartley Elementary', 'kids', 68, 'Field trip + art supplies'),
  t(19, 'Bean & Barley Cafe', 'eatingout', 22.10),
  t(18, 'Owl & Oak Books (gift)', 'fun', 34.50, 'Birthday party gift'),
  t(19, 'Riverside Gas Co.', 'utilities', 58.30),
  t(20, 'Fresh Acre Market', 'groceries', 198.54),
  t(21, 'Granite Card', 'debt', 75, 'Card minimum'),
  t(21, 'Taqueria Sol', 'eatingout', 54.20),
  t(22, 'Cinema 8 matinee', 'fun', 41.00),
  t(22, 'Hollis Home Goods', 'personal', 63.75),
  t(23, 'Lakeview Pharmacy', 'health', 31.85),
  t(24, 'Shell, Route 9', 'transport', 50.25),
  t(25, 'Fresh Acre Market', 'groceries', 143.68, 'Thanksgiving shop'),
  t(25, 'Savings: car fund', 'savings', 100),
  t(26, 'Swim Club (Ivy)', 'kids', 60),
  t(26, "Rosie's Bakery", 'eatingout', 32, 'Pies for Thanksgiving'),
  t(26, 'Downtown parking', 'transport', 18),
  t(26, 'Tunebox Family', 'subs', 16.99),
  t(27, 'Riverbend Mortgage escrow', 'housing', 250, 'Property tax escrow'),
];

// Last six months: income and total spending (the current month is computed live).
export const history = [
  { month: '2026-06', income: 6850, spent: 6615 },
  { month: '2026-07', income: 6850, spent: 7140 },
  { month: '2026-08', income: 7210, spent: 6488 },
  { month: '2026-09', income: 6850, spent: 6702 },
  { month: '2026-10', income: 6850, spent: 6396 },
];

export const bills = [
  { id: 'b-mortgage', name: 'Riverbend Mortgage', category: 'housing', day: 1, amount: 1640, autopay: true },
  { id: 'b-child1', name: 'Northline Childcare (1st)', category: 'childcare', day: 1, amount: 320, autopay: false },
  { id: 'b-water', name: 'County Water & Sewer', category: 'utilities', day: 4, amount: 68.15, autopay: true },
  { id: 'b-car', name: 'Brightway car loan', category: 'debt', day: 5, amount: 285, autopay: true },
  { id: 'b-stream', name: 'StreamBox', category: 'subs', day: 5, amount: 15.99, autopay: true },
  { id: 'b-power', name: 'Summit Power', category: 'utilities', day: 9, amount: 121.44, autopay: false },
  { id: 'b-wireless', name: 'Meridian Wireless', category: 'phone', day: 10, amount: 85, autopay: true },
  { id: 'b-ins', name: 'Harbor Insurance', category: 'insurance', day: 12, amount: 265, autopay: true },
  { id: 'b-student', name: 'Federal Student Aid', category: 'debt', day: 12, amount: 160, autopay: true },
  { id: 'b-child2', name: 'Northline Childcare (15th)', category: 'childcare', day: 15, amount: 320, autopay: false },
  { id: 'b-fiber', name: 'Fibernet Home', category: 'phone', day: 15, amount: 55, autopay: true },
  { id: 'b-gas', name: 'Riverside Gas Co.', category: 'utilities', day: 19, amount: 58.30, autopay: false },
  { id: 'b-card', name: 'Granite Card minimum', category: 'debt', day: 21, amount: 75, autopay: false },
  { id: 'b-tune', name: 'Tunebox Family', category: 'subs', day: 26, amount: 16.99, autopay: true },
  { id: 'b-escrow', name: 'Property tax escrow', category: 'housing', day: 27, amount: 250, autopay: true },
  { id: 'b-swim', name: 'Swim Club (Ivy)', category: 'kids', day: 26, amount: 60, autopay: false },
  { id: 'b-gym', name: 'Community Rec Center', category: 'fun', day: 28, amount: 42, autopay: true },
  { id: 'b-trash', name: 'Valley Waste pickup', category: 'utilities', day: 30, amount: 34, autopay: false },
];

export const goals = [
  { id: 'g-emergency', name: 'Emergency fund', note: 'Three months of essentials', target: 15855, saved: 9800, monthly: 300, color: '#1f4a3d' },
  { id: 'g-trip', name: 'Summer lake trip', note: 'Cabin, fuel and food for a week', target: 3200, saved: 1150, monthly: 150, color: '#5b86a6' },
  { id: 'g-car', name: 'Next car fund', note: 'Cash toward replacing the 2014 wagon', target: 8000, saved: 2400, monthly: 100, color: '#d38b24' },
  { id: 'g-gifts', name: 'Holiday gifts', note: 'Sinking fund, needed by mid-December', target: 600, saved: 420, monthly: 60, color: '#7a5577' },
];

export const debts = [
  { id: 'd-card', name: 'Granite credit card', balance: 2310, rate: 22.9, minimum: 75 },
  { id: 'd-car', name: 'Brightway car loan', balance: 9840, rate: 6.4, minimum: 285 },
  { id: 'd-student', name: 'Student loan (Sam)', balance: 14600, rate: 4.5, minimum: 160 },
];
