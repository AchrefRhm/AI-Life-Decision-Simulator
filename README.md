# AI Life Decision Simulator

> Explore possible outcomes, analyze risks, and visualize the future paths of your important life decisions

<div align="center">

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5.3-3178C6?logo=typescript)
![Supabase](https://img.shields.io/badge/Supabase-Powered-3ECF8E?logo=supabase)

</div>

## Overview

AI Life Decision Simulator is an intelligent web application that helps you make better life decisions by simulating possible outcomes, analyzing risks, and visualizing decision trees. Whether you're considering a career change, making financial decisions, or navigating life's complex choices, this tool provides data-driven insights to guide your decision-making process.

## Features

### Core Functionality

- **Decision Input & Configuration**
  - Enter decision details with rich context
  - Categorize by type (career, financial, relationship, education, health, lifestyle, general)
  - Set importance levels (low, medium, high, critical)
  - Define time horizons (short, medium, long-term)

- **AI-Powered Outcome Simulation**
  - Generates 5+ unique scenario outcomes per decision
  - Calculates probability percentages for each scenario
  - Provides detailed pros and cons analysis
  - Identifies long-term effects and considerations

- **Interactive Flowchart Visualization**
  - Visual decision tree with color-coded risk levels
  - Node size reflects impact magnitude
  - Click to explore scenarios in detail
  - Support for branching sub-scenarios

- **Comprehensive Risk Analysis**
  - Average probability calculations
  - Impact scoring (1-10 scale)
  - Risk distribution breakdown
  - AI-powered recommendations

- **Scenario Branching**
  - Explore "what happens next" for any scenario
  - Generate follow-up outcomes dynamically
  - Build complex decision trees
  - Visualize cascading effects

- **Decision History**
  - Save and retrieve past decisions
  - Browse decision archive
  - Quick access to previous analyses
  - Persistent storage with Supabase

### Advanced Features

- **Real-time Data Persistence** - All decisions and scenarios automatically saved to Supabase database
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **Beautiful Animations** - Smooth transitions, floating elements, and fade-in effects
- **Intuitive UI/UX** - Clean, modern interface with gradient accents
- **Risk Color Coding** - Visual indicators from green (low risk) to red (high risk)
- **Export-Ready** - Data stored in structured format for future export capabilities

## Tech Stack

- **Frontend Framework:** React 18.3.1 with TypeScript
- **Styling:** Tailwind CSS with custom animations
- **Database:** Supabase (PostgreSQL)
- **Icons:** Lucide React
- **Build Tool:** Vite
- **Deployment:** Ready for Vercel, Netlify, or any static hosting

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Supabase account (free tier works great)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd ai-life-decision-simulator
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env` file in the root directory:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Run database migrations**

   The database schema is automatically applied when you first use the app. The migration includes:
   - `decisions` table for storing decision data
   - `scenarios` table for outcome simulations
   - Row Level Security (RLS) policies
   - Indexes for optimized queries

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**

   Navigate to `http://localhost:5173`

## Usage Guide

### Making Your First Decision

1. **Enter Your Decision**
   - Click on the decision input form
   - Provide a clear, descriptive title
   - Add context and constraints in the description
   - Select appropriate category, importance, and time horizon

2. **Generate Simulations**
   - Click "Generate AI Simulations"
   - Wait for the AI to analyze and create scenarios
   - Review the generated outcomes

3. **Explore the Results**
   - **Decision Tree:** Visual overview of all scenarios
   - **Risk Analysis:** Statistical breakdown and recommendations
   - **Scenario Cards:** Detailed pros, cons, and long-term effects

4. **Branch Out**
   - Click "Explore Branching Scenarios" on any scenario
   - Generate follow-up outcomes
   - Build a comprehensive decision tree

5. **Review History**
   - Click "Show History" to see past decisions
   - Select any previous decision to revisit
   - Compare different decision paths

## Database Schema

### Decisions Table

| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| title | text | Decision title |
| description | text | Detailed context |
| category | text | Decision category |
| importance | text | Importance level |
| time_horizon | text | Time frame |
| created_at | timestamptz | Creation timestamp |
| user_id | uuid | User reference (nullable) |
| is_public | boolean | Public visibility |

### Scenarios Table

| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| decision_id | uuid | Foreign key to decisions |
| title | text | Scenario title |
| description | text | Outcome description |
| probability | decimal | Likelihood (0-100) |
| risk_level | text | Risk assessment |
| timeline | text | When it occurs |
| impact_score | integer | Impact magnitude (1-10) |
| pros | jsonb | Positive aspects array |
| cons | jsonb | Negative aspects array |
| long_term_effects | jsonb | Long-term considerations |
| parent_scenario_id | uuid | Parent scenario (nullable) |
| created_at | timestamptz | Creation timestamp |

## Architecture

### Component Structure

```
src/
├── components/
│   ├── DecisionInput.tsx       # Decision form component
│   ├── DecisionHistory.tsx     # History sidebar
│   ├── FlowchartVisualization.tsx  # Decision tree
│   ├── RiskAnalysis.tsx        # Risk metrics
│   └── ScenarioCard.tsx        # Scenario details
├── lib/
│   ├── supabase.ts            # Supabase client
│   ├── database.types.ts      # TypeScript types
│   └── aiSimulator.ts         # Simulation engine
├── App.tsx                     # Main application
├── index.css                   # Global styles
└── main.tsx                    # Entry point
```

### AI Simulation Engine

The `aiSimulator.ts` module uses sophisticated algorithms to:

- Generate realistic probability distributions
- Calculate risk factors based on category
- Create diverse scenario outcomes
- Simulate branching paths
- Provide contextual recommendations

The simulation is entirely local (no external AI API required), using:
- Category-specific risk factors
- Probability weighting algorithms
- Impact scoring models
- Timeline projections

## Customization

### Adding New Categories

Edit `src/lib/aiSimulator.ts` and add to:
- `RISK_FACTORS`
- `POSITIVE_OUTCOMES`
- `NEGATIVE_OUTCOMES`

### Adjusting Scenario Count

In `App.tsx`, modify the `numScenarios` parameter:
```typescript
const simulatedScenarios = simulateOutcomes(decision, {
  numScenarios: 7, // Change from default 5
  includeExtreme: true
});
```

### Styling Customization

- **Colors:** Edit Tailwind config in `tailwind.config.js`
- **Animations:** Modify keyframes in `src/index.css`
- **Gradients:** Update component className props

## Building for Production

```bash
npm run build
```

The optimized production build will be in the `dist/` directory.

### Deploy to Vercel

```bash
vercel
```

### Deploy to Netlify

```bash
netlify deploy --prod --dir=dist
```

## Performance Optimization

- **Code Splitting:** Automatic with Vite
- **Lazy Loading:** Components loaded on demand
- **Database Indexing:** Optimized queries on created_at and decision_id
- **Memoization:** useMemo hooks for expensive calculations
- **Debouncing:** Form inputs debounced for better UX

## Security Considerations

- **Row Level Security (RLS):** Enabled on all tables
- **Public/Private Decisions:** Configurable visibility
- **Input Sanitization:** All user inputs validated
- **XSS Protection:** React's built-in XSS protection
- **HTTPS Only:** Enforced in production

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Roadmap

- [ ] Export decisions to PDF/CSV
- [ ] Advanced filtering and search
- [ ] User authentication with Supabase Auth
- [ ] Collaborative decision-making (share links)
- [ ] AI recommendations using OpenAI/Claude
- [ ] Mobile app (React Native)
- [ ] Decision comparison tool
- [ ] Custom risk factor weights
- [ ] Integration with calendar apps
- [ ] Reminder notifications

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

MIT License allows you to:
- ✅ Use commercially
- ✅ Modify
- ✅ Distribute
- ✅ Private use

## Credits

**Created by Achref Rhouma**

Special thanks to:
- The React team for the amazing framework
- Supabase for the backend infrastructure
- The Tailwind CSS team for the utility-first CSS framework
- Lucide for the beautiful icon set

## Support

If you found this project helpful, please consider:
- Giving it a ⭐️ on GitHub
- Sharing it with others who might benefit
- Contributing improvements
- Reporting bugs and suggesting features

## Contact

For questions, suggestions, or collaboration opportunities:
- Create an issue on GitHub
- Email: [your-email@example.com]
- Twitter: [@YourHandle]

---

<div align="center">
  Made with ❤️ by Achref Rhouma
  <br>
  <sub>Empowering better decisions through AI simulation</sub>
</div>
