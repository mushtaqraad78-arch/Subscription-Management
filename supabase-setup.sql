-- Create subscribers table
CREATE TABLE IF NOT EXISTS subscribers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  username TEXT NOT NULL,
  ip TEXT NOT NULL,
  startDate TIMESTAMP WITH TIME ZONE NOT NULL,
  endDate TIMESTAMP WITH TIME ZONE NOT NULL,
  amount INTEGER NOT NULL,
  paid BOOLEAN DEFAULT FALSE,
  avatar TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_subscribers_endDate ON subscribers(endDate);
CREATE INDEX IF NOT EXISTS idx_subscribers_paid ON subscribers(paid);
CREATE INDEX IF NOT EXISTS idx_subscribers_name ON subscribers(name);

-- Enable Row Level Security (RLS)
ALTER TABLE subscribers ENABLE ROW LEVEL SECURITY;

-- Create policy to allow all operations for authenticated users
-- For public access (if you want anyone to access), use this:
CREATE POLICY "Enable all access for all users" ON subscribers
  FOR ALL
  USING (true)
  WITH CHECK (true);

-- Or for authenticated users only, use this instead:
-- CREATE POLICY "Enable read access for authenticated users" ON subscribers
--   FOR SELECT
--   USING (auth.role() = 'authenticated');
--
-- CREATE POLICY "Enable insert access for authenticated users" ON subscribers
--   FOR INSERT
--   WITH CHECK (auth.role() = 'authenticated');
--
-- CREATE POLICY "Enable update access for authenticated users" ON subscribers
--   FOR UPDATE
--   USING (auth.role() = 'authenticated')
--   WITH CHECK (auth.role() = 'authenticated');
--
-- CREATE POLICY "Enable delete access for authenticated users" ON subscribers
--   FOR DELETE
--   USING (auth.role() = 'authenticated');

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_subscribers_updated_at
  BEFORE UPDATE ON subscribers
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
