export const projectsData = [
  {
    id: 'seatmatrix-ai',
    title: 'SeatMatrix AI',
    tagline: 'AI-Powered Examination Seating & Hall Arrangement System',
    category: 'AI & Automation System',
    status: 'Under Development',
    statusBg: 'bg-amber-500/10 text-amber-300 border-amber-500/30',
    shortDescription:
      'An examination seating arrangement system designed to automate student allocation, hall management, and structured PDF seating output.',
    gradient: 'from-purple-900/80 via-indigo-900/60 to-slate-900',
    image: '/assets/projects/seatmatrix-ai.png',
    repoUrl: 'https://github.com/Nishantpatil787/SeatMatrix-AI',
    liveUrl: null,
    techStack: ['Python', 'Flask', 'ReportLab', 'Data Processing', 'Automation'],
    
    caseStudy: {
      problemStatement:
        'Managing examination seating allocation for hundreds of students across multiple halls is manually intensive, prone to human errors, and susceptible to student placement conflicts and inefficiencies in seat utilization.',
      objective:
        'To design and deploy an automated, rule-based algorithmic seating arrangement system that optimizes hall capacity, prevents neighboring student conflicts, and generates structured exportable seating rosters instantly.',
      proposedSolution:
        'SeatMatrix AI provides an intuitive web interface built on Flask where administrators upload student enrollment data (Excel/CSV), execute algorithmic seating allocation with strict department separation rules, and export attendance sheets and PDF seating charts.',
      technologiesUsed: [
        { name: 'Python', role: 'Core algorithmic logic and seating matrix calculation engine' },
        { name: 'Flask', role: 'Lightweight web backend for administrative control panel' },
        { name: 'ReportLab', role: 'Automated high-resolution PDF seating chart and attendance roster generation' },
        { name: 'Pandas & Excel Utilities', role: 'Parsing student rosters, department indexing, and dataset sanitization' },
      ],
      systemArchitecture:
        'Built with a decoupled Python architecture where data ingestion modules process Excel rosters, feed into a constraint-satisfaction seating algorithm, and pass structured seat maps to ReportLab rendering engines for instant PDF output.',
      workflow: [
        {
          step: 1,
          title: 'Input',
          description: 'Administrator uploads student roster Excel/CSV files and defines active exam halls, bench capacities, and exam dates.',
        },
        {
          step: 2,
          title: 'Data Processing',
          description: 'Data sanitization module validates student roll numbers, indexes departments, and sorts students to prevent cross-branch conflicts.',
        },
        {
          step: 3,
          title: 'Algorithm',
          description: 'Constraint-satisfaction matrix algorithm distributes students across available benches, ensuring adjacent seats belong to different departments.',
        },
        {
          step: 4,
          title: 'Processing',
          description: 'Flask backend constructs hall-by-hall grid matrices and generates real-time seat occupancy statistics.',
        },
        {
          step: 5,
          title: 'Output',
          description: 'Generates structured hall seating charts, downloadable PDF rosters, drag-and-drop seat adjustment previews, and invigilator attendance sheets.',
        },
      ],
      stepByStepProcess: [
        'Data Ingestion: Administrator logs into dashboard and uploads student enrollment lists.',
        'Hall Parameter Definition: Define total active halls, benches per hall, and seats per bench.',
        'Algorithmic Allocation: Execute seating generator adhering to anti-cheating separation constraints.',
        'Interactive Review: Admin reviews generated hall grids with interactive seat editor.',
        'Export & Distribution: Export formatted PDFs for physical posting outside examination halls.',
      ],
      keyFeatures: [
        'Automated seat allocation algorithm eliminating manual scheduling bottlenecks.',
        'Multi-department conflict prevention ensuring adjacent students belong to different branches.',
        'Interactive Drag-and-Drop seat editor for manual administrative adjustments.',
        'Automated PDF report generation with ReportLab for hall seating and attendance rosters.',
        'Real-time seating utilization and hall capacity analytics.',
      ],
      challenges: [
        {
          challenge: 'Uneven student counts across departments causing empty seat gaps.',
          solution: 'Implemented dynamic bench interleaving algorithms that balance seat density while maintaining strict branch separation constraints.',
        },
        {
          challenge: 'Formatting complex multi-page PDF rosters reliably for high-volume student batches.',
          solution: 'Utilized ReportLab flowables and custom table layouts to ensure seamless PDF pagination and crisp typography.',
        },
      ],
      results: [
        'Reduced seating arrangement preparation time from hours to under 2 minutes.',
        'Eliminated manual seating allocation errors and branch placement conflicts.',
        'Provided 100% structured digital output ready for immediate printing and administrative deployment.',
      ],
      futureImprovements: [
        'Integration with automated QR-code attendance verification for hall invigilators.',
        'Multi-exam schedule conflict checker for concurrent session management.',
        'Mobile notification system for instant student seat lookup.',
      ],
    },
  },
  {
    id: 'ipl-score-analysis',
    title: 'IPL Score Analysis',
    tagline: 'Exploratory Data Analytics & Visualization Dashboard for IPL Cricket Matches',
    category: 'Data Analytics & ML',
    status: 'Operational',
    statusBg: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30',
    shortDescription:
      'A Python-based IPL data analysis project exploring team performance, scoring trends, player statistics, and match insights.',
    gradient: 'from-indigo-900/80 via-cyan-950/60 to-slate-900',
    image: '/assets/projects/ipl-analysis.png',
    repoUrl: 'https://github.com/Nishantpatil787/IPL-Score-Analysis',
    liveUrl: null,
    techStack: ['Python', 'Pandas', 'Matplotlib', 'Seaborn', 'Data Visualization'],
    
    caseStudy: {
      problemStatement:
        'IPL cricket matches generate extensive ball-by-ball and match-level datasets that contain valuable performance insights, but raw data remains unstructured and difficult to interpret without dedicated statistical processing.',
      objective:
        'To clean, analyze, and visualize multi-season IPL match datasets using Python libraries (Pandas, Matplotlib, Seaborn) to uncover team winning patterns, player statistics, venue dynamics, and scoring trends.',
      proposedSolution:
        'A comprehensive data analytics pipeline built with Python that ingests historical IPL match records, performs exploratory data analysis (EDA), and generates high-impact statistical visual dashboards highlighting Orange Cap/Purple Cap trends, boundaries breakdown, and match outcomes.',
      technologiesUsed: [
        { name: 'Python', role: 'Primary data wrangling and statistical calculation script environment' },
        { name: 'Pandas', role: 'Data cleaning, aggregation, grouping, pivot tables, and statistical summaries' },
        { name: 'Matplotlib', role: 'Custom bar charts, trend lines, and publication-ready statistical plots' },
        { name: 'Seaborn', role: 'Correlation heatmaps, statistical distribution plots, and team comparison visuals' },
      ],
      systemArchitecture:
        'Structured modular data processing pipeline where raw CSV match datasets are sanitized with Pandas, processed through feature aggregation functions, and transformed into interactive visual dashboard components.',
      workflow: [
        {
          step: 1,
          title: 'Input',
          description: 'Historical IPL match and ball-by-ball dataset files (2008 – 2025 records) ingested into Pandas DataFrames.',
        },
        {
          step: 2,
          title: 'Data Processing',
          description: 'Missing value handling, datatype conversion, player name standardization, and metric feature engineering (run rates, boundary counts).',
        },
        {
          step: 3,
          title: 'Algorithm',
          description: 'Statistical aggregation algorithms computing team win percentages, Orange Cap total runs, Purple Cap total wickets, and venue averages.',
        },
        {
          step: 4,
          title: 'Processing',
          description: 'Generating comparative matrix summaries and distribution curves for powerplay vs death overs scoring.',
        },
        {
          step: 5,
          title: 'Output',
          description: 'Interactive analytics dashboard displaying points tables, team win summaries, boundary distributions, and player performance cards.',
        },
      ],
      stepByStepProcess: [
        'Dataset Acquisition: Gathering historical IPL match data encompassing seasons, teams, venues, and ball-by-ball details.',
        'Data Sanitization: Cleaning missing records, resolving team name rebrands, and indexing seasons.',
        'Exploratory Analysis: Computing boundary stats (Total 6s & 4s), individual player runs, and bowler economy rates.',
        'Visualization Generation: Rendering customized Seaborn heatmaps and Matplotlib comparative bar graphs.',
        'Insights Synthesis: Distilling key takeaways regarding toss decision advantages and venue scoring patterns.',
      ],
      keyFeatures: [
        'Comprehensive team performance tracking across multiple IPL seasons.',
        'Orange Cap and Purple Cap top performer statistical breakdown cards.',
        'Boundary distribution charts analyzing Total 6s, Total 4s, and half-centuries.',
        'Points table and win/loss ratio visualization.',
        'Venue-specific scoring trends and toss decision impact analysis.',
      ],
      challenges: [
        {
          challenge: 'Inconsistent team names and venue titles across historical IPL seasons.',
          solution: 'Created custom mapping dictionaries in Pandas to normalize team names (e.g., Delhi Daredevils to Delhi Capitals) and standardize venue records.',
        },
        {
          challenge: 'Managing large ball-by-ball datasets without performance slowdowns.',
          solution: 'Optimized Pandas vectorization operations instead of iterative looping for rapid aggregation.',
        },
      ],
      results: [
        'Delivered detailed statistical breakdown covering 70+ matches per season.',
        'Identified key correlations between powerplay boundary frequencies and match victory probability.',
        'Created a modular analytics pipeline reusable for future IPL seasons.',
      ],
      futureImprovements: [
        'Machine learning predictive modeling for win probability predictions in live matches.',
        'Interactive web dashboard deployment using Streamlit or Plotly Dash.',
        'Player head-to-head matchup analytics engine.',
      ],
    },
  },
  {
    id: 'krishishayog',
    title: 'Krishi-SAHAYOG',
    tagline: 'Digital Agricultural Platform with Real-Time Bidding & Farmer Support',
    category: 'Real-World Digital Solution',
    status: 'Under Maintenance',
    statusBg: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30',
    shortDescription:
      'A technology-focused project aimed at addressing practical agricultural challenges through digital solutions, crop recommendations, OTP authentication, and real-time farmer-merchant bidding.',
    gradient: 'from-emerald-950/80 via-slate-900 to-indigo-950',
    image: '/assets/projects/krishishayog.jpg',
    repoUrl: 'https://github.com/Nishantpatil787',
    liveUrl: null,
    techStack: ['Python', 'Django', 'Real-Time Bidding', 'OTP Authentication', 'AgriTech'],
    
    caseStudy: {
      problemStatement:
        'Farmers frequently face market price opacity, middleman exploitation, and fragmented access to crop advice and weather forecasts, preventing them from securing fair market prices for agricultural produce.',
      objective:
        'To build Krishi-SAHAYOG—a secure digital platform connecting farmers directly with merchants through transparent real-time bidding, verified OTP authentication, live commodity market prices, and crop guidance.',
      proposedSolution:
        'Krishi-SAHAYOG provides a centralized digital dashboard offering real-time market prices across commodities (Wheat, Rice, Onion, Cotton), weather forecasts, soil health checks, government scheme updates, and direct farmer-merchant marketplace bidding.',
      technologiesUsed: [
        { name: 'Python', role: 'Backend application logic and dynamic market calculations' },
        { name: 'Django', role: 'Robust full-stack web framework with ORM and secure session management' },
        { name: 'OTP Authentication', role: 'Secure mobile phone verification for farmer registration and bidding transactions' },
        { name: 'Real-Time Bidding', role: 'Dynamic price updates connecting farmers with prospective merchants' },
      ],
      systemArchitecture:
        'Full-stack Django architecture incorporating secure authentication services, database models for market price trends and crop guides, and responsive frontend dashboard interfaces tailored for agricultural users.',
      workflow: [
        {
          step: 1,
          title: 'Input',
          description: 'Farmer or merchant registers via OTP authentication, inputs produce listings, or checks local commodity price queries.',
        },
        {
          step: 2,
          title: 'Data Processing',
          description: 'System verifies credentials, fetches live commodity market rates (Mandi prices), and pulls localized weather data.',
        },
        {
          step: 3,
          title: 'Algorithm',
          description: 'Real-time bidding engine matches merchant offer price thresholds against farmer produce listings and calculates price changes.',
        },
        {
          step: 4,
          title: 'Processing',
          description: 'Django ORM manages active bid states, updates market price tickers, and generates crop advice recommendations.',
        },
        {
          step: 5,
          title: 'Output',
          description: 'Clean farmer dashboard displaying live market prices, soil health checks, government scheme alerts, and direct merchant connect actions.',
        },
      ],
      stepByStepProcess: [
        'User Onboarding: Secure phone number OTP verification for farmers and agricultural merchants.',
        'Market Intelligence Access: View live Mandi prices across Pune, Nashik, Lasalgaon, and regional markets.',
        'Crop Produce Listing: Farmers list harvested crops with minimum reserve pricing.',
        'Real-Time Bidding: Verified merchants place competitive bids directly on produce batches.',
        'Expert & Advisory Access: Farmers consult crop guides, weather alerts, and government scheme updates.',
      ],
      keyFeatures: [
        'Live commodity market price tracker (Min/Max price per Quintal with daily % change).',
        'Secure mobile OTP authentication ensuring verified farmer and merchant identities.',
        'Real-time bidding mechanism eliminating middleman commission markups.',
        'Localized weather forecasts and agricultural news alerts.',
        'Soil health checking portal and tailored crop recommendations.',
      ],
      challenges: [
        {
          challenge: 'Designing an interface simple and intuitive enough for non-technical rural farmers.',
          solution: 'Crafted a clean, high-contrast dashboard with prominent visual icons, minimal text clutter, and clear quick-action cards.',
        },
        {
          challenge: 'Ensuring transaction security and preventing fake merchant bids.',
          solution: 'Implemented mandatory OTP verification and verified user profiles prior to active bidding authorization.',
        },
      ],
      results: [
        'Created a unified digital gateway empowering farmers with direct market visibility.',
        'Streamlined crop sale workflows with real-time merchant price discovery.',
        'Delivered accessible digital agriculture tools bridging technology and rural farming communities.',
      ],
      futureImprovements: [
        'Multilingual voice-command support for local Indian regional languages.',
        'AI computer vision integration for instant crop disease detection from leaf photos.',
        'Direct digital escrow payment integration for instant merchant-to-farmer payouts.',
      ],
    },
  },
];
