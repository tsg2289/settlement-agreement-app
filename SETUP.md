# Setup Instructions

## Quick Start

1. **Install Dependencies** (Already done)
   ```bash
   npm install
   ```

2. **Set Up Environment Variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Then edit `.env.local` with your actual values:
   - `DATABASE_URL` - Your PostgreSQL connection string
   - `OPENAI_API_KEY` - Your OpenAI API key (get from https://platform.openai.com)
   - `JWT_SECRET` - Generate a secure random string (min 32 characters)
   - `OPENAI_MODEL` - Optional, defaults to "gpt-4o"

3. **Set Up Database**
   ```bash
   # Generate Prisma Client
   npx prisma generate
   
   # Create database and run migrations
   npx prisma migrate dev --name init
   
   # (Optional) Open Prisma Studio to view data
   npx prisma studio
   ```

4. **Run Development Server**
   ```bash
   npm run dev
   ```
   
   Open [http://localhost:3000](http://localhost:3000)

## Database Setup Options

### Option 1: Local PostgreSQL
Install PostgreSQL locally and update `DATABASE_URL` in `.env.local`

### Option 2: Vercel Postgres
1. Go to Vercel Dashboard
2. Create a new Postgres database
3. Copy the connection string to `DATABASE_URL`

### Option 3: Supabase (Free Tier Available)
1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Copy the connection string to `DATABASE_URL`

### Option 4: Neon (Free Tier Available)
1. Go to [neon.tech](https://neon.tech)
2. Create a new project
3. Copy the connection string to `DATABASE_URL`

## Generate JWT Secret

You can generate a secure JWT secret using:
```bash
openssl rand -base64 32
```

Or use an online generator like: https://generate-secret.vercel.app/32

## Next Steps

1. ✅ Set up your database
2. ✅ Add your OpenAI API key
3. ✅ Configure environment variables
4. ✅ Run migrations
5. ✅ Start the dev server
6. 🚀 Deploy to Vercel!

## Deployment Checklist

Before deploying to Vercel:

- [ ] Push code to private GitHub repository
- [ ] Set all environment variables in Vercel dashboard
- [ ] Run `npm run build` locally to test build
- [ ] Ensure database is accessible from Vercel
- [ ] Test all features in production

## Troubleshooting

### Database Connection Issues
- Verify your `DATABASE_URL` is correct
- Check if your database allows connections from your IP
- For Vercel, ensure database allows Vercel IPs

### OpenAI API Errors
- Verify your API key is correct
- Check your OpenAI account has credits
- Ensure you have access to the model (gpt-4o)

### Build Errors
- Run `npx prisma generate` before building
- Check all environment variables are set
- Verify Node.js version is 18+

