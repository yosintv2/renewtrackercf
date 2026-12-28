export type ToolEntry = {
  slug: string;
  title: string;
  description: string;
  metaDescription: string;
  category: "calculator" | "checker" | "planner";
  component: string;
  howTo?: string[];
  faq: { q: string; a: string }[];
};

export const tools: ToolEntry[] = [
  {
    slug: "subscription-calculator",
    title: "Subscription Cost Calculator",
    description:
      "Calculate your total monthly and annual spending on all active subscriptions with this free online subscription calculator.",
    metaDescription:
      "Free subscription cost calculator to total your monthly and annual recurring spending across all your subscriptions, domains, and services.",
    category: "calculator",
    component: "SubscriptionCalculator",
    faq: [
      {
        q: "How does the subscription calculator work?",
        a: "Enter each subscription name, cost, billing cycle (monthly/yearly), and next renewal date. The calculator automatically sums your total recurring spending.",
      },
      {
        q: "Can I save my subscription list for later?",
        a: "The calculator works in your browser. You can export the results as CSV or use RenewTracker's full dashboard to save and track subscriptions permanently.",
      },
      {
        q: "Does the calculator support different currencies?",
        a: "Yes, select your preferred currency and the calculator will display all amounts in that currency. Conversion happens based on your input.",
      },
    ],
  },
  {
    slug: "renewal-reminder-tool",
    title: "Renewal Reminder Planner",
    description:
      "Plan and schedule proactive reminders for all your subscription, domain, and service renewals so you never miss an expiration date.",
    metaDescription:
      "Smart renewal reminder planner that schedules email and push notifications for subscription, domain, hosting, and SSL certificate renewals.",
    category: "planner",
    component: "RenewalReminderTool",
    faq: [
      {
        q: "How far in advance should I set renewal reminders?",
        a: "We recommend 30 days for domains and SSL certificates, 7 days for subscriptions, and 14 days for hosting plans. The planner has presets for each type.",
      },
      {
        q: "Can I receive reminders via email and push?",
        a: "Yes, the renewal reminder planner supports both email notifications and push notifications through your browser or mobile device.",
      },
      {
        q: "What happens if I miss a reminder?",
        a: "The planner sends escalating reminders: a first alert at your chosen lead time, a follow-up at 7 days, and a final urgent notice 24 hours before expiry.",
      },
    ],
  },
  {
    slug: "monthly-subscription-calculator",
    title: "Monthly Subscription Spending Calculator",
    description:
      "See exactly how much you spend on subscriptions each month and identify opportunities to save money.",
    metaDescription:
      "Free monthly subscription spending calculator that totals all your recurring monthly costs and helps identify savings opportunities across services.",
    category: "calculator",
    component: "MonthlySubscriptionCalculator",
    faq: [
      {
        q: "What counts as a monthly subscription?",
        a: "Any service that bills you monthly, including streaming services, SaaS tools, gym memberships, insurance premiums, and app subscriptions.",
      },
      {
        q: "How do I calculate annual subscriptions as monthly costs?",
        a: "The calculator automatically divides annual subscription costs by 12 to give you a true monthly spending picture, including both monthly and yearly bills.",
      },
      {
        q: "Can I compare my spending to averages?",
        a: "The calculator shows your total against typical spending benchmarks so you can see if your subscription costs are above or below average.",
      },
    ],
  },
  {
    slug: "yearly-subscription-calculator",
    title: "Yearly Subscription Cost Calculator",
    description:
      "Project your total annual subscription spending and see how much you could save by switching to annual billing where available.",
    metaDescription:
      "Free yearly subscription cost calculator that projects your annual recurring spending and compares monthly vs annual billing options.",
    category: "calculator",
    component: "YearlySubscriptionCalculator",
    faq: [
      {
        q: "How much can I save with annual billing?",
        a: "Many services offer 15–25% discounts for annual billing. The calculator shows potential savings by comparing monthly vs yearly total costs.",
      },
      {
        q: "Does the calculator include one-time purchases?",
        a: "No, this calculator is for recurring subscription costs only. One-time purchases should not be included for accurate annual projections.",
      },
      {
        q: "Can I export the yearly projection?",
        a: "Yes, you can download your yearly subscription projection as a CSV file for budgeting and financial planning purposes.",
      },
    ],
  },
  {
    slug: "domain-expiry-calculator",
    title: "Domain Expiration Date Calculator",
    description:
      "Calculate when your domain will expire based on the registration or last renewal date and the renewal term length.",
    metaDescription:
      "Free domain expiration date calculator that computes exact expiry dates based on registration or last renewal date and term length in years.",
    category: "calculator",
    component: "DomainExpiryCalculator",
    faq: [
      {
        q: "How accurate is the domain expiry calculator?",
        a: "The calculator is accurate based on the dates and terms you provide. For the most authoritative date, always check your registrar's dashboard.",
      },
      {
        q: "Does the calculator account for grace periods?",
        a: "It calculates the exact expiration date. Grace periods vary by registrar and TLD, so we recommend not relying on grace periods to keep domains active.",
      },
      {
        q: "Can I calculate expiry for multiple domains at once?",
        a: "Yes, you can add multiple domains to the calculator and see all expiration dates in a single table view.",
      },
    ],
  },
  {
    slug: "hosting-renewal-calculator",
    title: "Hosting Renewal Cost Calculator",
    description:
      "Calculate your hosting renewal costs including introductory vs renewal pricing to plan your budget accurately.",
    metaDescription:
      "Free hosting renewal cost calculator that compares introductory rates vs renewal prices for web hosting, VPS, and cloud hosting plans.",
    category: "calculator",
    component: "HostingRenewalCalculator",
    faq: [
      {
        q: "Why do hosting renewal prices differ from introductory prices?",
        a: "Most hosting providers offer deep discounts on the first billing cycle to attract customers, then charge standard rates upon renewal.",
      },
      {
        q: "How can I estimate my total hosting costs over multiple years?",
        a: "Enter the introductory and renewal rates for each year. The calculator projects total cost over 1, 2, 3, and 5-year periods.",
      },
      {
        q: "Does the calculator include domain and add-on costs?",
        a: "Yes, you can add separate line items for domain renewals, SSL certificates, and any optional add-ons to get a complete hosting cost picture.",
      },
    ],
  },
  {
    slug: "mortgage-calculator",
    title: "Mortgage Repayment Calculator (US, UK & Australia)",
    description:
      "Estimate your monthly mortgage payment, total interest, and total cost. See how extra monthly payments shorten your loan and reduce interest.",
    metaDescription:
      "Free mortgage repayment calculator for the US, UK, and Australia. Estimate monthly home loan payments, total interest, and savings from extra repayments.",
    category: "calculator",
    component: "MortgageCalculator",
    howTo: [
      "Choose your currency (USD, GBP, EUR, AUD, or CAD).",
      "Enter the home price and the down payment you plan to make.",
      "Add the interest rate offered by your lender and the loan term in years.",
      "Optionally add an extra monthly payment to see how much interest and time you save.",
      "Review the estimated monthly principal and interest payment, total interest, and total cost.",
    ],
    faq: [
      {
        q: "How is the monthly mortgage payment calculated?",
        a: "The calculator uses the standard amortization formula: M = P × [r(1+r)^n] / [(1+r)^n − 1], where P is the loan amount, r is the monthly interest rate, and n is the number of monthly payments.",
      },
      {
        q: "Does this include property taxes and insurance?",
        a: "No. The estimate covers principal and interest only. Property taxes, home insurance, mortgage insurance (PMI in the US, LMI in Australia), and lender fees vary by location and are not included.",
      },
      {
        q: "What is a typical deposit in the UK and Australia?",
        a: "UK mortgages commonly require a 5–10% deposit, while Australian lenders often require 10–20% to avoid Lenders Mortgage Insurance. In the US, 20% down avoids private mortgage insurance on conventional loans.",
      },
      {
        q: "Does making extra repayments help?",
        a: "Yes. Extra monthly payments go directly toward the principal, which reduces the interest charged in every later month. Even small extra payments can cut years off the loan.",
      },
    ],
  },
  {
    slug: "loan-repayment-calculator",
    title: "Loan Repayment Calculator",
    description:
      "Calculate monthly repayments, total interest, and total cost for personal loans, car loans, and debt consolidation loans. Supports extra repayments.",
    metaDescription:
      "Free loan repayment calculator. Work out monthly payments, total interest, and payoff time for personal, car, or consolidation loans in the US, UK, and Australia.",
    category: "calculator",
    component: "LoanRepaymentCalculator",
    howTo: [
      "Select your currency and enter the amount you plan to borrow.",
      "Enter the annual interest rate (APR) from your loan offer.",
      "Set the loan term in years.",
      "Add an optional extra monthly payment to see savings.",
      "Compare the monthly payment, total interest, and total repayment before accepting a loan.",
    ],
    faq: [
      {
        q: "What is the difference between APR and interest rate?",
        a: "The interest rate is the cost of borrowing the principal. APR includes the interest rate plus many lender fees, so it better reflects the true annual cost of the loan.",
      },
      {
        q: "How does term length affect my loan?",
        a: "A longer term lowers your monthly payment but increases the total interest you pay. Shorter terms cost more per month but less overall.",
      },
      {
        q: "Is this calculator suitable for car loans and personal loans?",
        a: "Yes. It works for any fixed-rate amortizing loan with regular monthly payments, including car finance, personal loans, and debt consolidation loans.",
      },
      {
        q: "What about fees?",
        a: "Lender origination fees and optional insurance are not included. Add them to the loan amount if they are financed, or compare APR figures for a like-for-like view.",
      },
    ],
  },
  {
    slug: "credit-card-payoff-calculator",
    title: "Credit Card Payoff Calculator",
    description:
      "See how long it will take to clear your credit card balance, how much interest you will pay, and how faster payments compare with minimum payments.",
    metaDescription:
      "Free credit card payoff calculator. Find out how many months it takes to pay off your balance, the total interest cost, and how much quicker a fixed payment is than minimum payments.",
    category: "calculator",
    component: "CreditCardPayoffCalculator",
    howTo: [
      "Enter your current credit card balance and APR.",
      "Enter the fixed monthly payment you can afford.",
      "Review the months to payoff, total interest, and total paid.",
      "Compare against the 2% minimum payment and a 3-year payoff plan.",
      "Increase your monthly payment to see how much interest and time you save.",
    ],
    faq: [
      {
        q: "How is credit card interest calculated?",
        a: "The calculator converts your APR to a monthly rate (APR ÷ 12) and applies it to the remaining balance each month, which matches how most card issuers calculate interest on a carried balance.",
      },
      {
        q: "Why do minimum payments take so long?",
        a: "Minimum payments are usually 1–3% of the balance, so most of the payment goes toward interest early on. Paying a fixed amount above the minimum reduces principal much faster.",
      },
      {
        q: "Does this include new purchases or fees?",
        a: "No. The estimate assumes you do not add new purchases or fees and that the APR stays fixed. Cash advances and late fees are not included.",
      },
      {
        q: "Should I use the snowball or avalanche method?",
        a: "Paying off the highest APR card first (avalanche) usually saves the most interest. Paying off the smallest balance first (snowball) can help motivation. This calculator works for either approach.",
      },
    ],
  },
  {
    slug: "bnpl-installment-calculator",
    title: "BNPL Instalment Calculator (Klarna, Afterpay & Clearpay)",
    description:
      "Work out the payment schedule, fees, and total cost of a Buy Now Pay Later plan from Klarna, Afterpay, Clearpay, or similar providers.",
    metaDescription:
      "Free BNPL instalment calculator for Klarna, Afterpay, and Clearpay. Calculate each payment, financed amount, fees, and total cost before you buy now pay later.",
    category: "calculator",
    component: "BNPLCalculator",
    howTo: [
      "Enter the purchase amount and any down payment you will pay today.",
      "Choose the number of instalments (commonly 4 payments every two weeks).",
      "Leave the fee at 0% for interest-free BNPL, or enter any stated fee or interest rate.",
      "Review the amount financed, each instalment, fees, and total cost.",
      "Make sure you can cover every instalment from your regular budget before confirming.",
    ],
    faq: [
      {
        q: "How do Afterpay and Klarna instalments work?",
        a: "Most BNPL plans split a purchase into 4 equal instalments, with the first payment at checkout and the remaining three every two weeks. Longer plans with monthly instalments are also available from some providers.",
      },
      {
        q: "Is BNPL really interest-free?",
        a: "Many standard BNPL plans charge no interest when paid on time, but late fees and missed-payment fees can apply. Longer-term BNPL plans may charge interest or a flat fee.",
      },
      {
        q: "What happens if I miss a BNPL payment?",
        a: "Providers typically charge a late fee, pause new purchases, and may report missed payments to credit bureaus or debt collectors. Always check the provider's terms before signing up.",
      },
      {
        q: "Does BNPL affect my credit score?",
        a: "In the US, UK, and Australia, credit reporting rules vary by provider. Some BNPL providers now report repayment history, and missed payments can affect your credit file.",
      },
    ],
  },
  {
    slug: "price-increase-calculator",
    title: "Subscription Price Increase Calculator",
    description:
      "Got a renewal notice with a higher price? Calculate the percentage increase, the extra cost per year, and your new annual cost in seconds.",
    metaDescription:
      "Free subscription price increase calculator. Check the percentage increase on a price hike, the extra cost per year, and your new annual cost for streaming, broadband, insurance, or software renewals.",
    category: "calculator",
    component: "PriceIncreaseCalculator",
    howTo: [
      "Choose the billing cycle used by the service (monthly or yearly).",
      "Enter the price you pay today and the new price from the renewal notice.",
      "Review the percentage change, extra cost per bill, and old vs new yearly cost.",
      "Use the extra-per-year figure to decide whether to cancel, downgrade, or switch providers.",
    ],
    faq: [
      {
        q: "How do I calculate a price increase percentage?",
        a: "Subtract the old price from the new price, divide the result by the old price, and multiply by 100. For example, $12.99 to $15.99 is a $3.00 increase, which is about 23.1%.",
      },
      {
        q: "Why do subscription prices increase?",
        a: "Streaming services, broadband providers, insurers, and software companies often raise prices at renewal or once introductory discounts end. Renewal notices usually state the new price before it takes effect.",
      },
      {
        q: "What should I do if my renewal price goes up?",
        a: "Compare the new price with current offers from competitors, check whether a lower tier covers your usage, and contact the provider about retention discounts before the renewal date.",
      },
      {
        q: "Is this calculator only for monthly subscriptions?",
        a: "No. Switch the billing cycle to yearly to check annual price increases for insurance, domain renewals, software licences, and other yearly bills.",
      },
    ],
  },
  {
    slug: "subscription-stack-calculator",
    title: "Subscription Stack Cost Calculator",
    description:
      "Pick the streaming, software, fitness, and delivery services you actually pay for and see your total monthly and yearly subscription stack instantly.",
    metaDescription:
      "Free subscription stack calculator. Select popular services like Netflix, Spotify, ChatGPT, Xbox, and Prime to see your total monthly and yearly subscription costs by category.",
    category: "calculator",
    component: "SubscriptionStackCalculator",
    howTo: [
      "Select the services you currently pay for from the preset list.",
      "Add any custom subscription with its monthly price.",
      "Review your total monthly spend, yearly spend, and category breakdown.",
      "Open the matching track guide for any service to check its current price and cancellation steps.",
    ],
    faq: [
      { q: "How does the subscription stack calculator work?", a: "It adds the typical monthly price of each service you select, then multiplies the total by 12 to show your yearly cost. You can also add custom services." },
      { q: "Are the preset prices exact?", a: "Preset prices are typical US monthly rates for illustration. Prices vary by country, plan tier, and promotions, so use the matching track page for the current price." },
      { q: "Can I include yearly subscriptions?", a: "Convert a yearly plan to its monthly equivalent (yearly price ÷ 12) before adding it as a custom subscription." },
    ],
  },
  {
    slug: "cost-per-use-calculator",
    title: "Subscription Cost Per Use Calculator",
    description:
      "Find out what each use of a subscription really costs. Enter the price, billing cycle, and how often you use it to see your cost per use.",
    metaDescription:
      "Free cost per use calculator for subscriptions. Work out cost per use for streaming, gym, software, and apps to decide whether to keep or cancel a subscription.",
    category: "calculator",
    component: "CostPerUseCalculator",
    howTo: [
      "Enter the subscription price and choose monthly or yearly billing.",
      "Enter how many times per month you actually use the service.",
      "Review your cost per use, monthly cost, and yearly cost.",
      "If the cost per use is higher than you expect, compare cheaper plans or cancel before renewal.",
    ],
    faq: [
      { q: "What is a good cost per use?", a: "It depends on the service. A streaming subscription used several times a month often costs under $3 per view, while a gym membership used twice a month can cost $15 or more per visit. Lower is generally better." },
      { q: "Should I use monthly or yearly price?", a: "Either works — the calculator converts yearly plans to a monthly equivalent so the cost per use is comparable." },
      { q: "What if I use it less than once a month?", a: "Enter a decimal such as 0.5 for once every two months. A very high cost per use is a strong reason to downgrade or cancel." },
    ],
  },
  {
    slug: "family-plan-split-calculator",
    title: "Family Plan Cost Split Calculator",
    description:
      "Split a family or group subscription between members and compare the cost per person with individual plans.",
    metaDescription:
      "Free family plan split calculator. Divide Netflix, Spotify, iCloud, Xbox, or any family subscription by members and compare savings against individual plans.",
    category: "calculator",
    component: "FamilyPlanSplitCalculator",
    howTo: [
      "Enter the total price of the family or group plan and choose monthly or yearly billing.",
      "Enter how many people share the plan.",
      "Enter the price of a single individual plan for comparison.",
      "Review the cost per person and total savings versus everyone paying separately.",
    ],
    faq: [
      { q: "How do I split a family subscription fairly?", a: "Divide the total plan price by the number of people using it. This calculator shows the equal per-person amount each month and year." },
      { q: "Is a family plan always cheaper?", a: "Not always. If only two people share a plan and individual plans are cheap, separate plans can cost less and avoid stream or location limits." },
      { q: "Does this work for Spotify, Netflix, and iCloud?", a: "Yes. It works for any family, duo, or group plan with a fixed price — just enter the plan total and member count." },
    ],
  },
  {
    slug: "annual-vs-monthly-calculator",
    title: "Annual vs Monthly Billing Calculator",
    description:
      "Compare monthly and annual subscription pricing to see the real savings, monthly equivalent, and break-even point before switching.",
    metaDescription:
      "Free annual vs monthly subscription calculator. Compare yearly and monthly plan prices, calculate savings percentage, monthly equivalent, and break-even months.",
    category: "calculator",
    component: "AnnualVsMonthlyCalculator",
    howTo: [
      "Enter the monthly plan price.",
      "Enter the annual plan price.",
      "Review the annual savings amount, percentage, and monthly equivalent.",
      "Check the break-even point to see how long you must keep the service for annual billing to pay off.",
    ],
    faq: [
      { q: "How do I calculate annual billing savings?", a: "Multiply the monthly price by 12, subtract the annual price, and divide by the monthly yearly cost to get the savings percentage." },
      { q: "When is annual billing not worth it?", a: "Annual billing is not worth it if you might cancel before the break-even point. Many annual subscriptions are non-refundable after purchase." },
      { q: "What is the monthly equivalent of an annual plan?", a: "Divide the annual price by 12. This lets you compare it directly with the monthly plan price." },
    ],
  },
  {
    slug: "next-renewal-date-calculator",
    title: "Next Renewal Date Calculator",
    description:
      "Enter a billing date and cycle to see your next renewal dates, how many days remain, and the ideal reminder date.",
    metaDescription:
      "Free renewal date calculator. Find upcoming subscription renewal dates for weekly, monthly, quarterly, or yearly billing and set the right reminder date.",
    category: "planner",
    component: "NextRenewalDateCalculator",
    howTo: [
      "Choose your next billing date from the calendar.",
      "Select the billing cycle: weekly, monthly, quarterly, or yearly.",
      "Set how many days before renewal you want a reminder.",
      "Review the next renewal dates and reminder date, then add them to your calendar or RenewTracker.",
    ],
    faq: [
      { q: "How do I calculate my next subscription renewal date?", a: "Start from your last or next billing date and add the billing cycle interval. This calculator shows the next four renewal dates from today." },
      { q: "How early should I set a renewal reminder?", a: "For monthly subscriptions, 3–7 days before renewal gives you time to cancel or downgrade. For annual plans, 14–30 days before renewal is safer." },
      { q: "Do renewal dates change with month length?", a: "Some providers bill on the same calendar day each month, while others adjust for shorter months. Always confirm in your account billing settings." },
    ],
  },
  {
    slug: "cancellation-savings-calculator",
    title: "Cancellation Savings Calculator",
    description:
      "See how much money you would save by canceling subscriptions you no longer use — monthly, yearly, and over five years.",
    metaDescription:
      "Free subscription cancellation savings calculator. Add the subscriptions you want to cancel to see monthly, yearly, and 5-year savings.",
    category: "calculator",
    component: "CancellationSavingsCalculator",
    howTo: [
      "Choose your currency.",
      "Enter each subscription you are considering canceling and its monthly price.",
      "Review your total monthly savings, yearly savings, and 5-year savings.",
      "Cancel before the next renewal date and track the savings in your budget.",
    ],
    faq: [
      { q: "How much can I save by canceling subscriptions?", a: "Even a few unused subscriptions add up: $20 per month is $240 per year and $1,200 over five years. Use the calculator with your actual prices to see your total." },
      { q: "Should I cancel monthly or annual subscriptions first?", a: "Cancel monthly subscriptions you do not use right away. For annual subscriptions, check whether a refund or cancellation window is available before renewal." },
      { q: "What if the subscription is billed yearly?", a: "Divide the yearly price by 12 and enter the result as the monthly amount." },
    ],
  },
];
