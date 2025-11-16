# Supabase Database Setup Guide

## Step 1: Create the `posts` Table

1. Go to your Supabase Dashboard: https://supabase.com/dashboard
2. Select your project: `kwuqlxexteqnwglojunq`
3. Click on **Table Editor** in the left sidebar
4. Click **New Table** button
5. Configure the table:

### Table Configuration

**Table Name:** `posts`

**Columns:**
| Column Name | Type | Default Value | Primary | Required |
|------------|------|---------------|---------|----------|
| `id` | int8 | Auto-increment | ✅ Yes | ✅ Yes |
| `title` | text | - | ❌ No | ✅ Yes |
| `content` | text | - | ❌ No | ❌ No |
| `image_url` | text | - | ❌ No | ❌ No |
| `upvotes` | int4 | 0 | ❌ No | ✅ Yes |
| `comments` | jsonb | [] | ❌ No | ✅ Yes |
| `created_at` | timestamptz | now() | ❌ No | ✅ Yes |

### Quick SQL (Alternative Method)

Instead of using the UI, you can also use the SQL Editor:

1. Click on **SQL Editor** in the left sidebar
2. Click **New Query**
3. Paste this SQL:

```sql
-- Create the posts table
CREATE TABLE posts (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT,
  image_url TEXT,
  upvotes INTEGER NOT NULL DEFAULT 0,
  comments JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;

-- Create policy to allow all operations (for development)
-- WARNING: In production, you should have more restrictive policies
CREATE POLICY "Allow all operations on posts" 
  ON posts 
  FOR ALL 
  USING (true) 
  WITH CHECK (true);

-- Add some sample data (optional)
INSERT INTO posts (title, content, image_url, upvotes, comments) VALUES
  ('Batman: The Dark Knight Returns', 'One of the best Batman stories ever told', 'https://example.com/batman.jpg', 15, '["Amazing!", "Classic!"]'::jsonb),
  ('Spider-Man: Into the Spider-Verse', 'Multiverse done right', '', 22, '["Best Spider-Man story"]'::jsonb),
  ('Watchmen', 'A deconstruction of the superhero genre', 'https://example.com/watchmen.jpg', 30, '["Mind-blowing", "Must read!"]'::jsonb);
```

4. Click **Run** or press `Ctrl/Cmd + Enter`

## Step 2: Configure Row Level Security (RLS)

By default, Supabase enables RLS which blocks all access. You need to add policies:

### Option A: Allow All (Development/Testing)
```sql
-- This allows anyone to read, insert, update, and delete
CREATE POLICY "Allow all operations on posts" 
  ON posts 
  FOR ALL 
  USING (true) 
  WITH CHECK (true);
```

### Option B: Public Read, No Auth Required (Recommended for this project)
```sql
-- Allow anyone to read posts
CREATE POLICY "Allow public read access" 
  ON posts 
  FOR SELECT 
  USING (true);

-- Allow anyone to insert posts
CREATE POLICY "Allow public insert" 
  ON posts 
  FOR INSERT 
  WITH CHECK (true);

-- Allow anyone to update posts
CREATE POLICY "Allow public update" 
  ON posts 
  FOR UPDATE 
  USING (true) 
  WITH CHECK (true);

-- Allow anyone to delete posts
CREATE POLICY "Allow public delete" 
  ON posts 
  FOR DELETE 
  USING (true);
```

## Step 3: Verify the Setup

1. Go to **Table Editor** > **posts**
2. You should see the table structure
3. Try manually inserting a row to test
4. Refresh your app at http://localhost:5173

## Troubleshooting

### Still getting 404 errors?
- Check that the table name is exactly `posts` (lowercase)
- Verify RLS policies are created
- Check browser console for detailed error messages

### Check RLS Status
```sql
SELECT schemaname, tablename, rowsecurity 
FROM pg_tables 
WHERE tablename = 'posts';
```

### List Current Policies
```sql
SELECT * FROM pg_policies WHERE tablename = 'posts';
```

### Disable RLS (Not recommended for production)
```sql
ALTER TABLE posts DISABLE ROW LEVEL SECURITY;
```

## Next Steps

Once the table is created and RLS is configured:
1. Restart your development server (if needed)
2. Refresh your browser
3. Try creating a new post from your app
4. Posts should now save to and load from Supabase!
