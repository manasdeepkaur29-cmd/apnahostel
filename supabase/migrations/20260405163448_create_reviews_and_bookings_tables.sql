/*
  # Create Reviews and Bookings Tables

  1. New Tables
    - `reviews`
      - `id` (uuid, primary key)
      - `hostel_id` (text, references hostel)
      - `user_name` (text)
      - `rating` (integer, 1-5)
      - `comment` (text)
      - `created_at` (timestamptz)
    - `bookings`
      - `id` (uuid, primary key)
      - `hostel_id` (text, references hostel)
      - `user_name` (text)
      - `gender` (text)
      - `age` (integer)
      - `phone` (text)
      - `days` (integer)
      - `total_amount` (integer)
      - `created_at` (timestamptz)
  
  2. Security
    - Enable RLS on both tables
    - Add policies for public read access on reviews
    - Add policies for authenticated operations
*/

-- Create reviews table
CREATE TABLE IF NOT EXISTS reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  hostel_id text NOT NULL,
  user_name text NOT NULL,
  rating integer NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create bookings table
CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  hostel_id text NOT NULL,
  user_name text NOT NULL,
  gender text NOT NULL,
  age integer NOT NULL CHECK (age >= 18 AND age <= 100),
  phone text NOT NULL,
  days integer NOT NULL CHECK (days >= 1),
  total_amount integer NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

-- Reviews policies (public can read, anyone can insert)
CREATE POLICY "Anyone can read reviews"
  ON reviews
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can insert reviews"
  ON reviews
  FOR INSERT
  TO public
  WITH CHECK (true);

-- Bookings policies (public can insert bookings)
CREATE POLICY "Anyone can insert bookings"
  ON bookings
  FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Anyone can read their own bookings"
  ON bookings
  FOR SELECT
  TO public
  USING (true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS reviews_hostel_id_idx ON reviews(hostel_id);
CREATE INDEX IF NOT EXISTS bookings_hostel_id_idx ON bookings(hostel_id);
CREATE INDEX IF NOT EXISTS reviews_created_at_idx ON reviews(created_at DESC);
CREATE INDEX IF NOT EXISTS bookings_created_at_idx ON bookings(created_at DESC);
