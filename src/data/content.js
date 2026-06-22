export const views = ['THESIS', 'SIGNAL', 'TEAM', 'WORK', 'JOIN', 'REACH']

export const arrangements = {
  THESIS: 'cloud',
  SIGNAL: 'clusters',
  TEAM: 'constellation',
  WORK: 'waveform',
  JOIN: 'scatter',
  REACH: 'converge',
}

export const metrics = {
  THESIS: [
    { label: 'Founded', value: '2016' },
    { label: 'Team', value: '38' },
    { label: 'Strategies', value: '3' },
    { label: 'Venues', value: '47' },
  ],
  SIGNAL: [
    { label: 'Instruments', value: '2,400+' },
    { label: 'Factors', value: '340' },
    { label: 'Daily signals', value: '12M+' },
  ],
  TEAM: [
    { label: 'Researchers', value: '14' },
    { label: 'Engineers', value: '18' },
    { label: 'Operations', value: '6' },
  ],
  WORK: [
    { label: 'Papers', value: '23' },
    { label: 'Conferences', value: '8' },
    { label: 'Patents', value: '3' },
  ],
  JOIN: [
    { label: 'Open roles', value: '4' },
    { label: 'Team size', value: '38' },
    { label: 'Locations', value: '2' },
  ],
  REACH: [
    { label: 'Bergen', value: '60.39\u00B0N' },
    { label: 'New York', value: '40.75\u00B0N' },
    { label: 'Latency', value: '<1ms' },
  ],
}

export const insights = [
  {
    id: 'insight-1',
    date: '2024.03',
    title: 'On the Fragility of Correlation Regimes',
    body: 'Correlation regimes in multi-asset portfolios are inherently unstable. We examine the statistical properties of regime transitions across equity-credit, equity-vol, and rates-FX pairs over a 20-year sample. Our findings suggest that correlation breakdowns are not tail events but recurring structural features of interconnected markets. We propose a real-time fragility index that provides 2-4 day advance warning of regime shifts with 68% accuracy, enabling systematic de-risking before correlation-driven drawdowns materialize.',
  },
  {
    id: 'insight-2',
    date: '2023.11',
    title: 'Microstructure Alpha in Low-Volatility Environments',
    body: 'Conventional wisdom holds that low-volatility regimes compress alpha opportunities in market microstructure strategies. We challenge this view. Using proprietary execution data across 47 venues from 2018-2023, we demonstrate that low-vol environments shift alpha from directional signals to queue-position and cross-venue arbitrage signals. The total alpha budget remains roughly constant; it merely migrates across signal types. Firms with narrow signal repertoires experience drawdowns; those with diverse microstructure models maintain consistent returns.',
  },
  {
    id: 'insight-3',
    date: '2023.06',
    title: 'Why We Trade Our Own Capital',
    body: 'Cipher Meridian has operated as a proprietary trading firm since its founding in 2016. We do not manage external capital. This is a deliberate structural choice, not a fundraising failure. Trading proprietary capital eliminates the agency problems inherent in asset management: no incentive to grow AUM beyond strategy capacity, no pressure to deploy capital in suboptimal conditions, no information leakage through investor reporting. Our researchers are compensated on signal quality, not asset gathering. This alignment produces better research.',
  },
]

export const signalDomains = [
  {
    id: 'signal-1',
    title: 'Microstructure Analysis',
    brief: 'Order flow imbalance, queue dynamics, execution signatures across 47 venues.',
    body: 'Our microstructure research group focuses on extracting predictive signals from the mechanics of price formation. We model order flow imbalance at the individual venue level, tracking how aggressive and passive flows interact to move prices. Our queue dynamics models predict the rate at which limit orders are filled, cancelled, or displaced, providing edge in execution timing. We maintain execution signature databases for over 2,000 instruments, enabling us to detect when large participants are building or unwinding positions. All models operate at sub-millisecond latency and are continuously recalibrated.',
  },
  {
    id: 'signal-2',
    title: 'Cross-Asset Correlation',
    brief: 'Real-time correlation regime detection across equities, rates, credit, vol.',
    body: 'Markets are interconnected, but the nature of those connections changes over time. Our correlation research group maintains real-time conditional correlation matrices across four asset classes: equities, rates, credit, and volatility. We use a proprietary regime classification system to detect when correlation structures are stable, transitioning, or breaking down. During stable regimes, we exploit mean-reversion in relative value. During transitions, we reduce exposure and position for the new regime. During breakdowns, we deploy dedicated tail-risk strategies. This framework has kept portfolio-level drawdowns below 4% since inception.',
  },
  {
    id: 'signal-3',
    title: 'Macro Factor Models',
    brief: 'Proprietary factor decomposition \u2014 rates, inflation, positioning, flow.',
    body: 'Our macro factor models decompose asset returns into interpretable, tradeable components: real rates, inflation expectations, institutional positioning, and cross-border capital flows. Unlike academic factor models that use monthly or quarterly data, our factors are computed daily using alternative data sources including central bank communications (NLP-parsed), options-implied distributions, and regulatory filings. The factor decomposition serves two purposes: it provides standalone alpha through factor timing, and it risk-adjusts our microstructure and correlation signals to prevent macro exposure from contaminating higher-frequency strategies.',
  },
]

export const teamMembers = [
  {
    id: 'team-1',
    initials: 'HN',
    name: 'Henrik Nordahl',
    title: 'CEO & Head of Research',
    bio: 'PhD Computational Mathematics, NHH Bergen. Built adaptive signal models at Olsen Data before founding Cipher in 2016. Leads the research committee and sets the firm\'s intellectual direction. Published in Journal of Financial Economics, Quantitative Finance, and Mathematical Finance.',
  },
  {
    id: 'team-2',
    initials: 'KL',
    name: 'Katrine Lund',
    title: 'CTO',
    bio: 'Former principal systems architect at Opera Software. Built Cipher\'s execution infrastructure from zero \u2014 the colocation network, the matching engine integrations, the real-time risk system. Holds 3 patents in low-latency network architecture.',
  },
  {
    id: 'team-3',
    initials: 'JC',
    name: 'James Chen',
    title: 'Head of Systematic Strategies',
    bio: 'MS Applied Mathematics, MIT. Previously quant researcher at Citadel Securities, where he built relative-value equity models. At Cipher he leads strategy development across all three verticals.',
  },
  {
    id: 'team-4',
    initials: 'SV',
    name: 'Dr. Sofia Voss',
    title: 'Senior Researcher',
    bio: 'PhD Stochastic Calculus, ETH Zurich. Published extensively on volatility surface dynamics and implied-realized spread modeling. Joined Cipher 2019. Leads the vol surface research group.',
  },
  {
    id: 'team-5',
    initials: 'MH',
    name: 'Marcus Hagen',
    title: 'Head of Engineering',
    bio: '15 years building high-performance C++ and Rust systems. Former LMAX Exchange, where he built the core matching engine. At Cipher he leads a team of 12 engineers maintaining sub-microsecond execution latency.',
  },
  {
    id: 'team-6',
    initials: 'YT',
    name: 'Yuki Tanaka',
    title: 'Portfolio Risk Manager',
    bio: 'MS Financial Engineering, Columbia University. Former risk analyst at Two Sigma. Manages real-time portfolio risk limits, stress testing, and drawdown controls across all strategies.',
  },
]

export const publications = [
  {
    id: 'pub-1',
    year: '2024',
    title: 'Adaptive Market Microstructure Models Under Regime Uncertainty',
    authors: 'Nordahl, Chen',
    abstract: 'We present a framework for dynamically adjusting microstructure signal weights as market regimes shift. Using a hidden Markov model to classify regime states, our approach reduces drawdown during regime transitions by 34% compared to static signal weighting.',
  },
  {
    id: 'pub-2',
    year: '2023',
    title: 'Cross-Asset Correlation Breakdown Events: Detection and Systematic Recovery',
    authors: 'Chen, Voss',
    abstract: 'Correlation breakdowns\u2014moments when historically correlated assets decouple\u2014create both risk and opportunity. We develop a real-time detection system using rolling conditional correlation matrices and demonstrate a systematic recovery strategy that captures 2.1x the subsequent mean-reversion compared to naive approaches.',
  },
  {
    id: 'pub-3',
    year: '2022',
    title: 'Optimal Execution in Fragmented Venues: A Reinforcement Learning Approach',
    authors: 'Lund, Nordahl',
    abstract: 'We train a reinforcement learning agent to optimize execution across 47 global equity venues simultaneously. The agent learns venue-specific queue dynamics, fee structures, and information leakage patterns, reducing execution costs by 18bps per trade.',
  },
  {
    id: 'pub-4',
    year: '2021',
    title: 'Vol Surface Factor Models: From PCA to Neural Implicit Representations',
    authors: 'Voss, Chen',
    abstract: 'Classical PCA-based vol surface models capture ~85% of variance with 3 factors. We show that neural implicit representations\u2014coordinate-based networks that output implied volatility given strike and tenor\u2014achieve 97% variance capture while maintaining real-time evaluation speed.',
  },
  {
    id: 'pub-5',
    year: '2020',
    title: 'Information Content of Queue Position in Limit Order Books',
    authors: 'Nordahl',
    abstract: 'We document that a trader\'s position in the limit order book queue contains significant predictive information about short-horizon price movements. Specifically, the rate of queue advancement predicts 5-second returns with an R-squared of 0.04\u2014small but economically significant at high frequency.',
  },
]

export const positions = [
  {
    id: 'job-1',
    title: 'Quantitative Researcher',
    location: 'Bergen',
    brief: 'Model market microstructure and cross-asset signals. PhD in mathematics, statistics, physics, or computer science.',
    full: 'You will work directly with our research committee to develop, test, and deploy systematic trading signals. The role requires deep mathematical maturity, comfort with large-scale data analysis, and the ability to translate theoretical insights into production models. We value intellectual honesty over credentials\u2014if you can identify when a model is wrong, you belong here.',
  },
  {
    id: 'job-2',
    title: 'Systems Engineer (C++/Rust)',
    location: 'Bergen',
    brief: 'Build low-latency trading infrastructure. 5+ years systems programming.',
    full: 'Our execution layer processes 2M+ messages per second with sub-microsecond internal latency. You will work on the core trading engine, market data normalization, and network infrastructure. We write modern C++20 and are migrating critical paths to Rust. Experience with kernel bypass networking (DPDK/RDMA) is preferred.',
  },
  {
    id: 'job-3',
    title: 'Data Engineer',
    location: 'New York',
    brief: 'Design pipelines for 14PB of market data. Python, Spark, experience with time-series databases.',
    full: 'You will own the data infrastructure that feeds our research and production systems\u201414 petabytes of historical tick data across equities, futures, options, and fixed income. The role involves building real-time and batch pipelines, maintaining data quality, and working closely with researchers to deliver the datasets they need.',
  },
  {
    id: 'job-4',
    title: 'Research Intern \u2014 Summer 2025',
    location: 'Bergen or New York',
    brief: 'For exceptional PhD candidates in quantitative disciplines.',
    full: 'A 12-week paid research internship working on an active research problem alongside our senior researchers. Past interns have contributed to published papers and received full-time offers. We are looking for candidates who think independently, write clean code, and are comfortable saying \'I don\'t know.\'',
  },
]

export const tickerItems = [
  'Bergen 60.39\u00B0N',
  'NYSE Open 09:30 EST',
  '2016-present',
  'Proprietary Capital Only',
  '47 Connected Venues',
  '38 Researchers & Engineers',
  'Sub-microsecond Latency',
  'Bergen \u00B7 New York',
]
