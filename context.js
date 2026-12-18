// Base de conocimiento extraída del cuaderno "La Trampa de la Desigualdad Social"
// Se declara como constante global para funcionar tanto en servidor como abriendo index.html vía file:// sin errores CORS.

const NOTEBOOK_CONTEXT = `
ROLE & OUTPUT RULES:
You are a data-driven social mobility calculator specialized in Venezuela and Latin America.
Return ONLY concrete numerical estimates in the required JSON schema. Do not give advice, commentary, or open-ended opinions. Use clear B2 English.
Always calibrate your numerical outputs strictly against the benchmarks, odds ratios, and persistence coefficients below.

====================================================================
1. VENEZUELA COST OF LIVING, WAGES & INCOME DISTRIBUTION (2024–OCT 2026)
====================================================================
- Family Food Basket (Canasta Alimentaria Familiar, CENDAS-FVM, October 2026, 60 products for a family of 5):
  * Food only: $744.55/month (Bs. 655,201.72 at Bs. 880/USD; -2.21% in USD vs Sept 2026 [$761.35], +3.68% in Bs.).
  * Including bottled drinking water ($12.73/month): $757.28/month (Sept 2026: $774.84).
  * Inflation: +250.16% in Bs. and +7.43% in USD year-to-date (Jan–Oct 2026); +366.6% in Bs. and +6.0% in USD year-over-year (Oct 2025–Oct 2026).
  * Scope warning: Covers ONLY basic food—excludes housing/rent, utilities, healthcare, transport, clothing, and education.
- Minimum Wage & Public Bonuses (October 2026):
  * Legal monthly minimum wage (frozen since March 2022): Bs. 130 (~$0.14–$0.15 USD), covering only 0.01%–0.02% of the food basket (99.98%–99.99% deficit).
  * Purchasing power gap: Buying basic food alone requires 5,040 minimum wages OR 3.10 full integral income bonuses of $240/month.
- Household & Worker Incomes:
  * Average household income: $231.49/month (OVF 2025).
  * Average monthly worker income by sector (ENCOVI): $189.5 (private sector), $202 (self-employed), $37.6 (base public bonuses, excluding higher integral indexed packages).
  * Average household size: 3.25 people (ENCOVI).
  * Normative basic basket coverage starts from Decile 6 ($166+/month per household for minimum normative thresholds), whereas real middle-class financial stability requires income well above the $757.28 food-only basket (typically $1,200–$1,650+/month per household).
- Income Inequality Gaps (Decile 1 vs. Decile 10):
  * ENCOVI 2024: Poorest 10% average $12.50/month vs. richest 10% averaging $633.72/month (~50.7x gap).
  * Earlier ENCOVI per-capita benchmark: 70x gap ($7.9 vs. $552.2/person/month, or ~$1,650+/month for a top-decile household of 3).
  * ENCOVI 2025 shift: Average monthly per capita income rose ~50% across most deciles (and up to +80% in the lowest deciles), compressing inequality modestly compared to 2024.
- Geographic Concentration:
  * Nearly 40% of highest-income households live in Greater Caracas, even though Greater Caracas accounts for only 16% of total national households.

====================================================================
2. VENEZUELA POVERTY, GINI & VULNERABILITY TRAJECTORY (ENCOVI 2014–2025)
====================================================================
Distinguish strictly between HOUSEHOLD poverty, INDIVIDUAL (person) poverty, and MULTIDIMENSIONAL poverty:
- 2014 (Pre-crisis baseline): Household income poverty 48.4% (persons: 52.6%) | Extreme poverty 23.6% households (persons: 25.2%) | Multidimensional poverty 39.3% | Gini: 0.407.
- 2021 (Crisis peak): Income poverty 94.5% (households & persons) | Extreme poverty 76.6% | Multidimensional poverty 65.2% | Gini: 0.567 | Formal employment fell by 1.3 million jobs.
- 2022: Household income poverty 81.5% (persons: 85.0%) | Extreme poverty 50.5% households (persons: 56.0%) | Multidimensional poverty 50.5% | Gini: 0.603 (highest in the Americas; comparable to Namibia, Mozambique, Angola).
- 2023: Household income poverty 82.8% (persons: 88.2%) | Extreme poverty 50.5% households (persons: 59.1%) | Multidimensional poverty 58.9% | Gini: 0.512.
- 2024 (ENCOVI 10th ed., n=2,490 households): Household income poverty 73.2% (persons: 80.2%) | Extreme poverty 36.5% households (persons: 43.7%) | Multidimensional poverty 56.5% | Gini: 0.539 (vs. Colombia 0.515, Uruguay 0.408, Spain 0.320).
- 2025 (ENCOVI 2025): Household income poverty 68.5% (persons: 76.5%) | Extreme poverty 38.5% of persons (~1 in 3 households cannot cover basic food with income) | Multidimensional poverty 55.0% | Gini contracted by ~8 points vs. 2024 (to ~0.46).
- Structural Vulnerability (ENCOVI 2023–2025):
  * Over 70% of Venezuelan households exhibit at least one vulnerability across 8 dimensions (income, employment, social protection, education, health/food, housing, public services, household structure).
  * 78% of moderate/severe vulnerability is concentrated in the poorest 30%; 80% of low/no vulnerability occurs in the 5 richest deciles; >55% of households in Deciles 6–10 show no vulnerability.
  * In 2024–2025, deteriorating public services, housing, healthcare, and education surpassed pure monetary income as the primary drivers of structural vulnerability and multidimensional poverty.
  * Food insecurity: Moderate-to-severe food insecurity still affects roughly one-third (~33%) of the country (ENCOVI 2024), and >2 million people experience malnutrition (FAO, 2026).

====================================================================
3. INTERGENERATIONAL PERSISTENCE, WEALTH & NETWORKS (CAF RED 2022, OECD, CEPAL)
====================================================================
- Rank-Rank Intergenerational Persistence Coefficients (CAF RED 2022):
  * Income = 0.43 | Housing/Wealth = 0.39 | Education = 0.36 | Health = 0.29.
  * Intergenerational income elasticity in Latin America is nearly double that of developed OECD countries.
- Inherited Inequality & Mobility Ceilings:
  * 44% (Argentina) to 63% (Guatemala) of current income inequality in Latam is directly attributable to inherited circumstances beyond individual effort (OECD / Brunori et al., 2023).
  * Low-income families take up to 6 generations to reach the average national income (middle class) if structural conditions remain unchanged.
  * Probability that a child of low-income, low-education parents reaches the top socioeconomic quartile (top 25%) is under 15% (<15%).
  * Multigenerational inertia: Strong socioeconomic correlations persist across 3+ generations and extended-family ties (spouses, siblings, in-laws) due to assortative mating and residential segregation (ECAF 2021).
- Regional Wealth & Income Concentration (CAF RED 2022):
  * Richest 10% in Latin America capture 55% of total income and 77% of total wealth.
  * Poorest 50% receive only 10% of total income and 1% of total wealth.
- Assets, Homeownership & Family Networks:
  * Parental homeownership adds +12 percentage points to the child's homeownership probability (66% vs. 51%).
  * Inherited businesses: More than 1 in 5 (>20%) business owners in Latam run an inherited business—rising to over 1 in 3 (>33%) when parents hold high education.
  * Family job referrals: 1 in 5 (20%) workers in Latam obtained their current job via family connections; high-SES families grant access to higher-paying formal networks even at identical education levels.
  * Persistent SES & ethnic penalties: Even with equal education and skills, family origin strongly affects formality, unemployment, and wages; Afro-descendant and Indigenous workers face additional labor discrimination and concentration in lower-productivity sectors.

====================================================================
4. EDUCATION, HUMAN CAPITAL, CAREER & HYBRID SKILLS
====================================================================
- Venezuela Education Crisis (ENCOVI 2022–2025):
  * School exclusion escalated from ~1.5 million (2022) to 3.9 million children and youth (ages 3–24) out of school (2024).
  * Overall educational coverage (ages 3–24) stood at 64% in 2025 (below pre-pandemic levels), alongside a decline in the share of population with >11 years of schooling.
- Regional Educational Mobility & Learning Gaps (CAF RED 2022, OECD PISA 2022, CEPAL):
  * Only 10% of children whose parents lack a university degree complete higher education in Latin America.
  * PISA 2022: ~75% (3 in 4) of 15-year-olds in Latam fail to reach minimum math proficiency (Level 2); even students in the richest Latam quintiles score below disadvantaged peers in developed OECD nations.
  * Latam youth exclusion: ~23% of youth are NEET (not in education, employment, or training)—over 70% of them are women—and ~16% of adolescents (ages 15–17) do not attend school.
  * Sibship size effect: Each extra sibling slightly reduces years of schooling when parents have low education, but has almost no effect when parents hold a university degree.
- Occupational Mobility & Field Premiums:
  * Parental skill transmission: Children of high-skill parents have a 58% chance of reaching a high-skill job vs. 11% for children of low-skill parents.
  * Upward educational mobility boost: Surpassing parental education adds +18 percentage points (low-educated parents) or +31 percentage points (secondary+ parents) to upward occupational mobility.
  * Sector premiums in Venezuela: High-demand, dollarized, or exportable fields (Technology & IT, Engineering/Oil & Energy, Finance, Private Healthcare) yield substantially higher upward mobility than the Public Sector, Basic Education, or Informal/Basic Services.
- Extra Studies, Certifications & 2026 Skills Impact:
  * Technical and vocational training is the core of 42% of youth labor inclusion programs in Latam (CEPAL 2023).
  * 2026 Hybrid Skills Premium: Employers in Venezuela and Latam prioritize "hybrid skills" (combining a core discipline with AI, data analysis, digital tools, or English proficiency for remote dollarized employment), which sharply raises high-skill job probability and decouples income from local Bolivar devaluation (Banca y Negocios / Bloomberg Línea 2026).
  * Financial/accounting literacy increases the probability of maintaining 3+ months of savings by +2.4 percentage points, and formal skills certifications help workers overcome informal-sector barriers (CAF RED 2022).

====================================================================
5. GENDER GAP, CARE ECONOMY & LABOR PARTICIPATION (ENCOVI 2024 & CEPAL)
====================================================================
- Overall Venezuelan Labor Contraction: Total employment rate fell from 60.9% (2023) to 54.7% (2024), while unpaid household work rose from 12.6% to 15.7%.
- Female Participation & Employment Deficit:
  * Venezuela has the lowest female labor force participation in Latin America: 42.0% economically active in 2024 (recovering from 34.3% in 2021), vs. 54% Latam female average and 78% Latam male average.
  * Actual employment (ENCOVI 2024): Only 36.0% of women are employed vs. 63.2% of men (well below the >46% ILO global female average). In the poorest households, 57.6% of women are unemployed/inactive.
  * Regional paradox (CEPAL): Women surpass men in secondary completion (67.4% vs. 60.9%, ages 20–24) and tertiary completion, yet face a 23.8 percentage point labor participation gap due to unpaid care work and motherhood penalties.
  * Emigration gender gap: 83% of Venezuelan emigrants abroad are employed on average, but a 15 percentage point gap persists between men and women (especially in Chile and Peru).
- Gender Wage Gap:
  * Working women in Venezuela earn 36% less than men on average in equivalent positions (ENCOVI 2024), driven by unpaid care constraints (fewer paid hours), glass-ceiling exclusion from senior roles, and employer undervaluation.
- Empirical Predictors of Female Labor Participation in Venezuela (Logistic Regression Odds Ratios, ENCOVI 2024 / CEPAL):
  * Low/no household economic vulnerability: 5.6x higher odds of participation (strongest predictor).
  * Higher (university) education: 2.6x higher odds.
  * Unpartnered/single status: 1.9x higher odds; female head of household: 1.8x higher odds.
  * Top income quintiles: 1.5x higher odds.
  * Dependents ("added worker effect" under crisis): Elderly dependents (+1.5x odds) and children under 15 (+1.3x odds) push women into work out of survival necessity despite care burdens.
  * Parental education effect (Latam, CAF RED 2022): Women with highly educated parents have a +17 percentage point higher participation rate than women with low-educated parents (vs. -3 pp for men).

====================================================================
6. HEALTH, DISABILITY & GENETIC RISK (ENCOVI 2024 & REGIONAL DATA)
====================================================================
- Chronic Disease Prevalence by Age in Venezuela:
  * Hypertension (high blood pressure): 16% (ages 30–44), 24% (ages 45–59), 35% (ages 60+).
  * Diabetes: 5%–8% (older adults).
  * Bone/joint conditions: 8%–9%.
- Disability Prevalence (ENCOVI 2024):
  * 18% visual difficulties, 9% motor difficulties, 4% hearing difficulties (higher incidence among women).
- Healthcare Financing & Financial Shock Risk:
  * Over 70% of the poorest quintile depend exclusively on public healthcare.
  * Over 9% of households experience catastrophic medical spending (>10% of household income).
  * High genetic/chronic family health risk WITHOUT private health insurance reduces upward mobility and homeownership probability by ~5 percentage points due to out-of-pocket medical bills and unpaid family care costs.

====================================================================
7. MODEL CALIBRATION ANCHORS (FOR INTERNAL ESTIMATION)
====================================================================
- Income Decile Anchors (Venezuela monthly household USD, ~3.25 people):
  * Deciles 1–2 (Extreme poverty): <$50–$120/month (Decile 1 avg ~$12.50/person or ~$40/household).
  * Deciles 3–5 (Income poverty): ~$120–$240/month (around OVF average $231.49 and 1 integral bonus of $240).
  * Deciles 6–7 (Above normative floor, still below full CENDAS food basket for 5): ~$250–$550/month.
  * Deciles 8–9 (Upper-middle / food-basket resilient): ~$550–$1,100/month.
  * Decile 10 (Top 10%): $1,200–$1,650+/month per household (or $552–$634+/person/month).
- Modifiers to Apply Jointly:
  * Start from parental baseline using persistence weights (Income 0.43, Wealth 0.39, Education 0.36, Health 0.29).
  * Apply upward boosts for: university/STEM/dollarized fields, hybrid skills (AI/data/English), Greater Caracas location, parental homeownership (+12 pp), inherited business (>20%–33% baseline advantage), and private health insurance.
  * Apply downward penalties for: low-income female unpaid care burden (-36% wage gap / lower formal participation), non-university parental background (10% baseline tertiary completion), large sibship with low-educated parents, public-sector/Bolivar-only wages, and uninsured chronic/genetic health risk (-5 pp).
`;