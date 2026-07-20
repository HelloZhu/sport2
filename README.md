# Best AI For

Compare AI tools side by side with live tests. Find the best AI for coding, writing, math, and image generation.

Built from Google Trends data — targeting the fastest-growing "best AI for ___" search queries.

## Features

- **4 Scenarios**: Coding, Writing, Math, Image Generation
- **Tool Comparisons**: Ranked cards + feature comparison tables
- **Live Compare**: Run the same prompt on multiple AI tools side by side
- **How-to Guides**: Step-by-step guides for each scenario
- **Demo Mode**: Works out of the box with sample responses (no API key needed)

## Deploy to Netlify

### Option 1: One-click deploy

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start)

### Option 2: Manual deploy

1. Push this repo to GitHub
2. Go to [Netlify](https://app.netlify.com) → **Add new site** → **Import from Git**
3. Build settings (auto-detected from `netlify.toml`):
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
   - **Functions directory:** `netlify/functions`
4. Click **Deploy**

### Enable live AI responses (optional)

In Netlify dashboard → **Site settings** → **Environment variables**, add:

| Variable | Description |
|----------|-------------|
| `OPENAI_API_KEY` | Your OpenAI API key for live ChatGPT/Claude responses |

Without an API key, the site runs in **demo mode** with realistic sample responses.

## Local Development

```bash
# Install dependencies
npm install

# Start dev server (frontend only)
npm run dev

# Start with Netlify Functions (recommended)
npx netlify dev
```

Visit `http://localhost:8888`

## Tech Stack

- **Frontend**: React 19 + TypeScript + Vite + Tailwind CSS
- **Routing**: React Router v7
- **Backend**: Netlify Serverless Functions
- **Deployment**: Netlify (static + functions)

## Project Structure

```
├── netlify/
│   └── functions/
│       └── compare.ts      # Live compare API
├── src/
│   ├── components/         # UI components
│   ├── data/               # Scenarios, tools, guides
│   ├── pages/              # Route pages
│   └── types/              # TypeScript types
├── netlify.toml            # Netlify config
└── package.json
```

## Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage with scenario cards |
| `/scene/:id` | Tool comparison for a scenario |
| `/compare/:id` | Live side-by-side AI test |
| `/how-to/:slug` | Step-by-step guide |

## License

MIT
