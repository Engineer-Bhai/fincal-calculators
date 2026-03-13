# 🎯 FinCal Winner - Financial Goal Calculator

A modern SIP (Systematic Investment Plan) calculator with AI insights, Monte Carlo simulations, and 3D visualizations.

## Features

- 📊 Interactive sliders for goal planning
- 📈 2D growth charts with Recharts
- 🎨 3D wealth visualization with Three.js
- 🤖 AI-powered insights
- 🎲 Monte Carlo probability simulations
- 💡 Educational financial content

## Tech Stack

- Next.js 15 (App Router)
- React 19
- Recharts (2D charts)
- Three.js + React Three Fiber (3D visualization)
- Framer Motion (animations)
- Lucide React (icons)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Project Structure

```
fincal-winner/
├── app/                    # Next.js app router
├── components/
│   ├── calculator/        # Main calculator container
│   ├── charts/           # 2D and 3D charts
│   ├── ai/               # AI insights panel
│   ├── education/        # Financial education content
│   └── ui/               # Reusable UI components
├── hooks/                # Custom React hooks
└── utils/                # Financial calculations & Monte Carlo
```

## How It Works

1. Set your financial goal parameters (cost, timeline, inflation, expected returns)
2. The app calculates required monthly SIP using compound interest formulas
3. Monte Carlo simulation runs 200 scenarios to estimate success probability
4. View your wealth growth in both 2D charts and interactive 3D visualization
5. Get AI-powered insights based on your plan

## License

MIT
