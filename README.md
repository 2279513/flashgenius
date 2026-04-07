# FlashGenius

> AI Flashcard Generator - Turn PDF/articles into Anki-ready flashcards

![FlashGenius](https://img.shields.io/badge/Version-1.0.0-blue)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)

## Features

- 📄 **PDF Upload** - Drag and drop your PDF files
- 🔗 **URL Import** - Extract content from any webpage
- 🤖 **AI Generation** - Automatically generate Q&A flashcards
- 📚 **Anki Export** - Export to .apkg format for Anki
- ✏️ **Card Editing** - Edit and customize generated cards
- 📊 **Dashboard** - Manage all your flashcard sets

## Tech Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **AI**: MiniMax M2.7
- **Database**: Supabase
- **Payments**: Stripe
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/2279513/flashgenius.git
cd flashgenius

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Edit .env.local with your API keys
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to start.

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `MINIMAX_API_KEY` | MiniMax API key for AI generation | Yes |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL | Yes |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key | Yes |
| `STRIPE_SECRET_KEY` | Stripe secret key | No (for payments) |

## Project Structure

```
flashgenius/
├── src/
│   ├── app/              # Next.js App Router
│   │   ├── api/          # API routes
│   │   ├── page.tsx      # Landing page
│   │   └── layout.tsx    # Root layout
│   ├── components/       # React components
│   ├── lib/              # Utilities
│   └── hooks/            # Custom hooks
├── public/               # Static assets
├── .env.example          # Environment template
└── package.json
```

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/flashcards/generate` | POST | Generate flashcards from content |
| `/api/export/anki` | POST | Export cards to Anki format |
| `/api/content/extract` | POST | Extract text from URL |

## Deployment

### Vercel (Recommended)

```bash
npm i -g vercel
vercel
```

### Manual

```bash
npm run build
npm start
```

## Roadmap

- [ ] Spaced Repetition tracking
- [ ] Browser extension
- [ ] Team/collaboration features
- [ ] Mobile app
- [ ] API access

## License

MIT © 2026 FlashGenius

## Contact

- GitHub: [@2279513](https://github.com/2279513)
- Email: hello@flashgenius.ai
