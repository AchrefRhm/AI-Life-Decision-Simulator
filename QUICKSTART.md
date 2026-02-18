# Quick Start Guide - AI Life Decision Simulator

Get up and running with the AI Life Decision Simulator in just 5 minutes!

## Prerequisites

Before you begin, ensure you have:
- Node.js 18 or higher installed
- A Supabase account (free tier available at [supabase.com](https://supabase.com))

## Installation Steps

### 1. Clone or Download the Project

```bash
git clone <repository-url>
cd ai-life-decision-simulator
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required packages including React, TypeScript, Tailwind CSS, and Supabase client.

### 3. Set Up Supabase

#### Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign up/log in
2. Click "New Project"
3. Fill in your project details:
   - Name: AI Decision Simulator (or your preferred name)
   - Database Password: Choose a strong password
   - Region: Select closest to your users
4. Wait for the project to be provisioned (usually 1-2 minutes)

#### Get Your Credentials

1. In your Supabase dashboard, click on the "Settings" icon (gear) in the sidebar
2. Go to "API"
3. You'll find two important values:
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **Anon/Public Key** (long string starting with `eyJ...`)

### 4. Configure Environment Variables

Create a `.env` file in the project root directory:

```bash
touch .env
```

Add your Supabase credentials to the `.env` file:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

**Important:** Replace the placeholder values with your actual Supabase credentials!

### 5. Initialize the Database

The database schema will be automatically created when you run the app for the first time. The app includes:
- **decisions** table - Stores your life decisions
- **scenarios** table - Stores AI-generated outcome scenarios
- **Row Level Security (RLS)** - Ensures data security
- **Indexes** - For optimal query performance

No manual SQL execution needed!

### 6. Start the Development Server

```bash
npm run dev
```

The app will start on `http://localhost:5173`

Open your browser and navigate to the URL shown in your terminal.

## First Steps

### Making Your First Decision

1. **Enter Decision Details**
   - Title: e.g., "Should I start my own business?"
   - Description: Add context, constraints, and goals
   - Category: Select the most relevant category
   - Importance: How critical is this decision?
   - Time Horizon: Short, medium, or long-term?

2. **Generate Simulations**
   - Click "Generate AI Simulations"
   - The AI will create 5 unique scenario outcomes
   - Each scenario includes:
     - Probability percentage
     - Risk assessment
     - Impact score
     - Pros and cons
     - Long-term effects

3. **Explore the Results**
   - **Decision Tree**: Visual flowchart of all scenarios
   - **Risk Analysis**: Statistical breakdown and AI recommendations
   - **Probability Chart**: Bar chart showing likelihood distribution
   - **Scenario Cards**: Detailed view of each outcome

4. **Branch Out**
   - Click any scenario to view details
   - Select "Explore Branching Scenarios" to see follow-up outcomes
   - Build a comprehensive decision tree

5. **Compare Scenarios**
   - Use the comparison tool to evaluate two scenarios side-by-side
   - See key differences and recommendations

### Tips for Best Results

- **Be Specific**: Provide detailed context in your decision description
- **Choose Appropriate Category**: This affects the risk factors and outcomes generated
- **Set Realistic Time Horizons**: Match the time frame to your actual decision timeline
- **Explore Branches**: Don't just look at initial scenarios - explore what happens next

## Common Use Cases

### Career Decisions
- Job changes
- Starting a business
- Going back to school
- Negotiating a promotion

### Financial Decisions
- Investment choices
- Major purchases
- Debt management
- Retirement planning

### Relationship Decisions
- Marriage proposals
- Moving in together
- Long-distance relationships
- Starting a family

### Education Decisions
- College selection
- Career pivots
- Further education
- Online courses vs. traditional

### Health & Lifestyle
- Medical procedures
- Diet and exercise changes
- Work-life balance
- Relocation

## Features at a Glance

### Core Features
- ✅ AI-powered outcome simulation
- ✅ Interactive decision tree visualization
- ✅ Comprehensive risk analysis
- ✅ Scenario branching (explore follow-up outcomes)
- ✅ Decision history tracking
- ✅ Side-by-side scenario comparison
- ✅ Probability distribution charts

### Advanced Features
- ✅ Real-time data persistence (Supabase)
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Beautiful animations and transitions
- ✅ Category-specific risk factors
- ✅ Weighted probability calculations
- ✅ Long-term impact projections

## Troubleshooting

### "Failed to create decision" Error

**Problem**: Database connection issue

**Solution**:
1. Check your `.env` file has correct Supabase credentials
2. Ensure your Supabase project is active
3. Verify no firewall is blocking the connection
4. Check browser console for specific error messages

### Scenarios Not Appearing

**Problem**: Data not loading from database

**Solution**:
1. Refresh the page
2. Check browser console for errors
3. Verify Supabase project status
4. Try clearing browser cache

### Build Errors

**Problem**: `npm run build` fails

**Solution**:
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Try building again
npm run build
```

### Port Already in Use

**Problem**: Port 5173 is already in use

**Solution**:
```bash
# Kill the process using port 5173
lsof -ti:5173 | xargs kill -9

# Or specify a different port
npm run dev -- --port 3000
```

## Building for Production

When you're ready to deploy:

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

### Deployment Options

#### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

#### Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

#### Other Hosts
Upload the contents of the `dist/` directory to any static hosting service.

**Important**: Don't forget to set your environment variables in your hosting platform!

## Next Steps

- Read the [full README](README.md) for detailed documentation
- Check out [CONTRIBUTING.md](CONTRIBUTING.md) to contribute
- Report issues or suggest features on GitHub
- Star the project if you find it useful!

## Getting Help

If you encounter issues:
1. Check this guide and the README
2. Search existing GitHub issues
3. Create a new issue with:
   - Description of the problem
   - Steps to reproduce
   - Screenshots (if applicable)
   - Browser and OS information

## Credits

Created by **Achref Rhouma** with love and precision.

Open source under MIT License - feel free to use, modify, and distribute!

---

Happy decision-making! 🎯✨
