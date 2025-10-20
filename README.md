# Harmony Homes Rwanda

A modern, beautiful real estate website for browsing and managing property listings across Rwanda.

## Features

- Browse property listings with search and filters
- Filter by location, price range, and type (Sale/Rent)
- Click properties to view detailed information
- Admin panel for managing properties (add, edit, delete)
- Fully responsive design
- Connected to Supabase database for real-time updates

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Admin Access

Click the "Admin" button in the navigation to access the property management interface where you can:
- Add new properties
- Edit existing properties
- Delete properties
- View all properties in a table

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions including:
- How to deploy to Vercel, Netlify, or GitHub Pages
- How to set up the database
- How to manage properties
- How to add a custom domain

## Database Setup

When Supabase is available, run the SQL in `supabase-migration.sql` to set up your database with:
- Properties table
- Security policies
- Sample properties

## Tech Stack

- React + TypeScript
- Vite
- Tailwind CSS
- Supabase
- Lucide React Icons

## Managing Properties

### Adding Images

Find free property images on [Pexels](https://www.pexels.com):
1. Search for "house", "villa", "apartment", etc.
2. Right-click on an image → "Copy Image Address"
3. Paste the URL in the Image URL field when adding a property

### Property Fields

- **Title**: Name of the property
- **Description**: Detailed description
- **Price**: Numeric price
- **Price Unit**: Leave empty for sale properties, or type "month" for rentals
- **Type**: "For Sale" or "For Rent"
- **Beds/Baths**: Number of bedrooms and bathrooms
- **Area**: Property size (e.g., "350 sqm")
- **Location**: City and district
- **Image URL**: Link to property image from Pexels or other source

## Project Structure

```
src/
├── App.tsx              # Main application component
├── pages/
│   └── Admin.tsx        # Admin panel for property management
├── lib/
│   └── supabase.ts      # Supabase client configuration
└── index.css            # Global styles
```
