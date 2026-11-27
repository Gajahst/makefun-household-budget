// Guides: practical articles for running a household's money. Each body is plain HTML written for this site.

export const guides = [
  {
    slug: 'first-budget',
    title: 'Build your first zero-based budget in one evening',
    minutes: 7,
    summary: 'Start from take-home pay, give every dollar a job, and leave room for the costs that do not arrive monthly.',
    body: `
<p>A zero-based budget means income minus planned spending equals zero. Not because you spend everything, but because savings and debt payments get a line too. It takes one evening to set up and about fifteen minutes a week to keep.</p>
<h2>1. Write down take-home pay, not salary</h2>
<p>Use what actually lands in the account after tax, retirement contributions and health premiums. If one of you is paid every two weeks, plan on two paychecks a month and treat the two "third paycheck" months a year as a bonus for savings or debt.</p>
<h2>2. List the fixed bills first</h2>
<p>Mortgage or rent, insurance, childcare, loan minimums, phone and internet. Pull the exact amounts from last month's statements. These usually make up 50–65% of a family's take-home.</p>
<h2>3. Estimate the variable needs from real numbers</h2>
<p>Groceries, fuel, utilities and pharmacy move month to month. Add up the last three months and divide by three. Guessing low is the most common reason a first budget "fails" in week two.</p>
<h2>4. Fund the irregular costs as monthly lines</h2>
<p>Car registration, school photos, birthdays, the annual insurance deductible. Add up a year of them and divide by twelve. See <a href="#/guides/sinking-funds">sinking funds</a>.</p>
<h2>5. Give the rest a job</h2>
<p>Savings first (even $50 builds the habit), then extra debt payments, then the fun lines. Whatever is left goes to a small buffer category so one surprise does not break the plan.</p>
<div class="callout"><b>Check:</b> on the <a href="#/budget">Budget page</a>, "Left to assign" should read $0. If it is negative, trim a want before you touch savings.</div>`,
  },
  {
    slug: 'emergency-fund',
    title: 'Emergency fund: how much, where to keep it, how fast',
    minutes: 5,
    summary: 'Size it from essential costs, park it where it earns interest but is not one tap away, and build it in stages.',
    body: `
<p>An emergency fund pays for the job loss, the transmission, the urgent-care bill, so that none of them goes on a 23% credit card.</p>
<h2>How much</h2>
<ul>
<li><b>Stage 1:</b> $1,000–$2,000. Covers most car and appliance repairs. Build this before paying extra on any debt.</li>
<li><b>Stage 2:</b> one month of essential costs (housing, utilities, food, transport, insurance, minimum payments, childcare).</li>
<li><b>Stage 3:</b> three months of essentials for a two-income household with stable jobs; six months for one income, self-employment or commission pay.</li>
</ul>
<p>Use essentials, not total spending: in a real emergency the eating out, gifts and subscriptions stop.</p>
<h2>Where to keep it</h2>
<p>A federally insured high-yield savings account at a different bank from your checking. It earns interest, it is available in one to two business days, and the extra step stops it from quietly becoming the vacation fund.</p>
<h2>How fast</h2>
<p>Automate a transfer the day after payday. $300 a month reaches $3,600 in a year. Put tax refunds and the extra paycheck months toward it until stage 3 is done.</p>
<div class="callout">When you use it, that is the plan working. Pause other goals and refill it first.</div>`,
  },
  {
    slug: 'weekly-check-in',
    title: 'The 15-minute weekly money check-in',
    minutes: 4,
    summary: 'A short, same-time-every-week routine for two adults that catches problems while they are still small.',
    body: `
<p>Most budgets do not fail on the first of the month. They fail by the 20th, when nobody has looked since the 1st. A short weekly meeting fixes that.</p>
<h2>The agenda</h2>
<ol>
<li><b>Log the week (5 min).</b> Enter receipts and card purchases on the <a href="#/spending">Spending page</a>.</li>
<li><b>Look at the watch list (3 min).</b> Which categories are past 85% of plan? Decide now: move money from another line, or slow down.</li>
<li><b>Bills for the next 7 days (2 min).</b> Is there money in the account for each one? Tick off what already went out on the <a href="#/bills">Bills page</a>.</li>
<li><b>One goal (3 min).</b> Look at one savings goal or the debt plan and say the number out loud.</li>
<li><b>One thing coming up (2 min).</b> A birthday, a field trip, a car service. Plan for it now so it is not a surprise.</li>
</ol>
<h2>Making it stick</h2>
<p>Same day and time, ideally Sunday evening. Keep it short and never use it to argue about a past purchase; agree on a "no-questions" personal amount for each adult instead.</p>`,
  },
  {
    slug: 'groceries',
    title: 'Cut the grocery bill by 15% without eating worse',
    minutes: 6,
    summary: 'The biggest flexible line in most family budgets. Seven habits that work, with what each one typically saves.',
    body: `
<p>For a family of four, groceries are often $800–$1,200 a month. That makes it the flexible line where small habits add up.</p>
<ol>
<li><b>Plan five dinners, not seven.</b> Leftovers and one "use it up" night cover the rest. This alone cuts waste noticeably.</li>
<li><b>Shop from the list, once a week.</b> Every extra trip adds impulse buys. Order pickup if the store lures you.</li>
<li><b>Check the unit price,</b> the small per-ounce figure on the shelf tag. Store brands of staples are usually 20–30% cheaper.</li>
<li><b>Build meals around what is on sale</b> in the weekly flyer, especially meat and produce.</li>
<li><b>Cook a big batch on Sunday:</b> a pot of chili, soup or grains carries two lunches and a dinner.</li>
<li><b>Freeze before it spoils:</b> bread, bananas, cooked rice, grated cheese all freeze well.</li>
<li><b>Give snacks a weekly budget</b> the kids can see. They become surprisingly good shoppers.</li>
</ol>
<div class="callout">Track groceries for four weeks before setting a new target. Cut the plan by 10% first; go further once it holds.</div>`,
  },
  {
    slug: 'sinking-funds',
    title: 'Sinking funds: make irregular costs boring',
    minutes: 4,
    summary: 'Set aside a little every month for the costs you know are coming, so December and car-registration month are ordinary.',
    body: `
<p>A sinking fund is money saved monthly for a known future cost. It turns a $600 December into $50 a month.</p>
<h2>Common sinking funds for a family</h2>
<table>
<thead><tr><th>Cost</th><th class="r">Per year</th><th class="r">Per month</th></tr></thead>
<tbody>
<tr><td>Holiday and birthday gifts</td><td class="r">$900</td><td class="r">$75</td></tr>
<tr><td>Car registration, service and tires</td><td class="r">$960</td><td class="r">$80</td></tr>
<tr><td>School supplies, photos, trips</td><td class="r">$420</td><td class="r">$35</td></tr>
<tr><td>Health deductible and dental</td><td class="r">$1,200</td><td class="r">$100</td></tr>
<tr><td>Home repairs (1% of home value is a rule of thumb)</td><td class="r">$3,000</td><td class="r">$250</td></tr>
</tbody></table>
<h2>How to run them</h2>
<p>Add each as a goal on the <a href="#/goals">Goals page</a> with its monthly amount. Many banks let you split one savings account into named "buckets". When the bill comes, pay it from the bucket and it never touches the monthly budget.</p>`,
  },
  {
    slug: 'debt-methods',
    title: 'Snowball or avalanche? Choosing a debt payoff method',
    minutes: 5,
    summary: 'Both work. Avalanche costs less interest; snowball gives faster wins. How to choose, and the rules that matter more.',
    body: `
<p>Both methods pay every minimum, then put all extra money on one target debt. When it is gone, its payment rolls to the next.</p>
<ul>
<li><b>Avalanche:</b> target the highest interest rate first. Always the cheapest in total interest.</li>
<li><b>Snowball:</b> target the smallest balance first. The first payoff comes sooner, and many people stick with it longer because of that.</li>
</ul>
<p>If your highest-rate debt is also small (often a credit card), both methods agree. Try both on the <a href="#/debt">Debt plan</a> page with your real numbers; the difference is often less than you would think.</p>
<h2>Rules that matter more than the method</h2>
<ol>
<li>Stop adding new debt: take the card out of the wallet and off saved payment details.</li>
<li>Keep a starter emergency fund of $1,000–$2,000 first, or the next surprise goes back on the card.</li>
<li>Call the card issuer and ask for a lower rate. It works more often than people expect.</li>
<li>Put windfalls (tax refunds, bonuses) straight onto the target debt.</li>
</ol>`,
  },
];
