# NextJS + Supabase Setup Instructions

This app recreates a simple authentication and post creation system to debug potential deployment issues.

## 🚀 Quick Start

### 1. Set up Supabase Project

1. Go to [supabase.com](https://supabase.com) and create a free account
2. Create a new project
3. Go to Settings → API
4. Copy your Project URL and anon/public key

### 2. Configure Environment Variables

Update `.env.local` with your Supabase credentials:

```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. Create Database Schema

In your Supabase dashboard, go to SQL Editor and run:

```sql
-- Create posts table
CREATE TABLE posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can insert their own posts" ON posts
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view their own posts" ON posts
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own posts" ON posts
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own posts" ON posts
  FOR DELETE USING (auth.uid() = user_id);

-- Create updated_at trigger
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_posts_updated_at BEFORE UPDATE ON posts
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

### 4. Configure Authentication

In Supabase dashboard:

1. Go to Authentication → Settings
2. Turn off "Enable email confirmations" for easier testing (or keep it on for production)
3. Add your domain to "Site URL" and "Redirect URLs"

For local development:

- Site URL: `http://localhost:3000`
- Redirect URLs: `http://localhost:3000/**`

### 5. Run the Application

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` and test:

1. Sign up with a new account
2. Login
3. Create a post
4. Verify the post appears in your Supabase database

## 🚀 Deployment to Vercel

### Environment Variables in Vercel

When deploying to Vercel, make sure to add these environment variables in your Vercel dashboard:

1. Go to your project settings in Vercel
2. Navigate to Environment Variables
3. Add:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### Update Supabase Settings for Production

1. In Supabase → Authentication → Settings
2. Add your Vercel domain to:
   - Site URL: `https://your-app.vercel.app`
   - Redirect URLs: `https://your-app.vercel.app/**`

## 🔍 Common Deployment Issues to Check

### 1. Environment Variables

- ✅ Variables are set in Vercel dashboard
- ✅ Variable names match exactly (including `NEXT_PUBLIC_` prefix)
- ✅ No trailing spaces in values

### 2. Supabase Configuration

- ✅ Authentication is enabled
- ✅ RLS policies are correctly set
- ✅ Redirect URLs include production domain
- ✅ API keys are not expired or revoked

### 3. Database Schema

- ✅ Tables exist with correct column names and types
- ✅ RLS is enabled on tables
- ✅ Policies allow the operations you're trying to perform

### 4. CORS Issues

- ✅ Supabase automatically handles CORS for allowed domains
- ✅ Check that your domain is in the allowed list

### 5. NextJS Build Issues

- ✅ App builds successfully locally
- ✅ No TypeScript errors
- ✅ All imports are resolved correctly

## 🐛 Debugging Steps

1. **Check Browser Console**: Look for network errors or JavaScript errors
2. **Check Vercel Logs**: View function logs in Vercel dashboard
3. **Test API Calls**: Use Supabase dashboard to test queries directly
4. **Compare Local vs Production**: Ensure same data flows work locally
5. **Check Network Tab**: Verify API calls are being made with correct headers

## 📁 Project Structure

```
src/
├── app/
│   ├── login/page.tsx          # Login page
│   ├── signup/page.tsx         # Signup page
│   ├── dashboard/page.tsx      # Dashboard with post creation
│   └── page.tsx               # Landing page
├── lib/
│   ├── supabase.ts            # Basic Supabase client
│   ├── supabase-client.ts     # Client-side Supabase client
│   └── supabase-server.ts     # Server-side Supabase client
└── types/
    └── database.ts            # Database type definitions
```

## 🎯 What This App Tests

- ✅ User authentication (signup/login)
- ✅ Database writes from authenticated users
- ✅ Row Level Security enforcement
- ✅ Environment variable configuration
- ✅ Client vs Server component patterns
- ✅ Production deployment flow

This setup should help identify exactly where your friend's deployment is failing!
