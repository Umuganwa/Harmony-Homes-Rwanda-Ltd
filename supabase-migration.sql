/*
  # Create properties table for Harmony Homes Rwanda

  1. New Tables
    - `properties`
      - `id` (uuid, primary key) - Unique identifier for each property
      - `title` (text) - Property title/name
      - `description` (text) - Detailed property description
      - `price` (numeric) - Property price
      - `price_unit` (text) - Price unit (e.g., 'month' for rentals)
      - `type` (text) - Property type ('For Sale' or 'For Rent')
      - `beds` (integer) - Number of bedrooms
      - `baths` (integer) - Number of bathrooms
      - `area` (text) - Property area/size
      - `location` (text) - Property location
      - `image_url` (text) - URL to property image
      - `created_at` (timestamptz) - When property was added
      - `updated_at` (timestamptz) - Last update timestamp

  2. Security
    - Enable RLS on `properties` table
    - Add policy for public read access (anyone can view properties)
    - Add policy for authenticated insert/update/delete (admin access)
*/

CREATE TABLE IF NOT EXISTS properties (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  price numeric NOT NULL,
  price_unit text DEFAULT '',
  type text NOT NULL,
  beds integer NOT NULL DEFAULT 0,
  baths integer NOT NULL DEFAULT 0,
  area text NOT NULL,
  location text NOT NULL,
  image_url text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE properties ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view properties"
  ON properties
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can insert properties"
  ON properties
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update properties"
  ON properties
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete properties"
  ON properties
  FOR DELETE
  TO authenticated
  USING (true);

-- Insert sample properties
INSERT INTO properties (title, description, price, type, beds, baths, area, location, image_url) VALUES
  ('Modern Family Home in Kigali', 'A modern, light-filled home close to amenities with a private garden and secure parking. Great neighborhood and excellent local schools.', 450000, 'For Sale', 4, 3, '350 sqm', 'Kigali, Nyarugenge', 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1200'),
  ('Stylish Townhouse near Lake', 'Comfortable townhouse with modern finishes and rooftop terrace overlooking the lake.', 399000, 'For Sale', 3, 2, '220 sqm', 'Kigali, Kicukiro', 'https://images.pexels.com/photos/1115804/pexels-photo-1115804.jpeg?auto=compress&cs=tinysrgb&w=1200'),
  ('Cozy Bungalow for Rent', 'Quiet bungalow ideal for small families or professionals. Close to town center and public transport.', 2200, 'For Rent', 2, 1, '120 sqm', 'Huye', 'https://images.pexels.com/photos/1438832/pexels-photo-1438832.jpeg?auto=compress&cs=tinysrgb&w=1200'),
  ('Luxury Villa with Garden', 'Spacious villa with large landscaped garden and swimming pool. Perfect for entertaining and family living.', 320000, 'For Sale', 5, 4, '500 sqm', 'Rubavu', 'https://images.pexels.com/photos/1370704/pexels-photo-1370704.jpeg?auto=compress&cs=tinysrgb&w=1200')
ON CONFLICT DO NOTHING;
