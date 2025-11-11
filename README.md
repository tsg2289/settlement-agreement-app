# Settlement Agreement App

Production-ready Settlement Agreement drafting application with AI assistance, built with Next.js 15, React 19, and TypeScript.

## Features

- 🤖 AI-Powered Drafting with OpenAI
- 🔒 SOC2 Compliant Security
- 🛡️ Data Anonymization
- 🎨 Modern Glass Morphism UI
- 📄 Template System
- 🚀 Vercel Deployment Ready

## Tech Stack

- **Framework**: Next.js 15.1.3 (App Router)
- **React**: 19.0.0
- **TypeScript**: 5.7.2
- **Database**: PostgreSQL with Prisma 6.2.1
- **AI**: OpenAI SDK 4.70.0
- **Styling**: Tailwind CSS 3.4.17
- **Validation**: Zod 3.24.1

## Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- OpenAI API key

### Installation

1. Clone the repository:
\`\`\`bash
git clone <your-repo-url>
cd settlement-agreement-app
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Set up environment variables:
\`\`\`bash
cp .env.example .env.local
\`\`\`

Edit `.env.local` with your values:
- `DATABASE_URL` - PostgreSQL connection string
- `OPENAI_API_KEY` - Your OpenAI API key
- `JWT_SECRET` - Random secret for JWT (min 32 chars)
- `OPENAI_MODEL` - Model to use (default: gpt-4o)

4. Set up the database:
\`\`\`bash
npx prisma migrate dev
npx prisma generate
\`\`\`

5. Run the development server:
\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment

### Vercel

1. Push your code to a private GitHub repository
2. Connect the repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Environment Variables for Production

Make sure to set all environment variables in Vercel:
- `DATABASE_URL`
- `OPENAI_API_KEY`
- `JWT_SECRET`
- `OPENAI_MODEL` (optional)
- `NODE_ENV=production`

## Security

- All API keys are server-side only
- Data is anonymized before sending to AI
- SOC2 compliance practices implemented
- Private GitHub repository recommended
- HTTPS enforced via Vercel

## License

Private - All Rights Reserved

