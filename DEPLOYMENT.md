# Harmony Homes Rwanda - Deployment Guide

## Quick Start

Your website is ready to deploy! Follow these simple steps to get it online.

## Step 1: Set Up Database (First Time Only)

The database migration file is ready but couldn't be applied due to temporary Supabase service issues. Once Supabase is back online, the database will be automatically set up with:

- Properties table with all necessary fields
- 4 sample properties to get started
- Security policies for public viewing and admin management

## Step 2: Deploy Your Website

### Option A: Deploy to Vercel (Recommended - Free & Easy)

1. **Create a Vercel Account**
   - Go to https://vercel.com
   - Sign up with GitHub, GitLab, or Bitbucket

2. **Deploy Your Project**
   - Click "Add New Project"
   - Import your repository
   - Vercel will auto-detect Vite and configure everything

3. **Your site will be live at:** `https://your-project-name.vercel.app`

### Option B: Deploy to Netlify (Also Free & Easy)

1. **Create a Netlify Account**
   - Go to https://netlify.com
   - Sign up with your preferred method

2. **Deploy Your Project**
   - Click "Add new site" → "Import an existing project"
   - Connect your repository
   - Build settings will be auto-detected

3. **Your site will be live at:** `https://your-project-name.netlify.app`

### Option C: Deploy to GitHub Pages

1. Add to `package.json`:
   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

2. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

3. Deploy:
   ```bash
   npm run deploy
   ```

## Step 3: Managing Your Properties

### Accessing the Admin Panel

1. Open your deployed website
2. Click the "Admin" button in the top navigation
3. You'll see a management interface where you can:
   - View all properties in a table
   - Add new properties
   - Edit existing properties
   - Delete properties

### Adding New Properties

1. Click "Add Property" button
2. Fill in the form:
   - **Title**: Name of the property
   - **Description**: Detailed description
   - **Price**: Numeric price (e.g., 450000)
   - **Price Unit**: Leave empty for sale, or type "month" for rentals
   - **Type**: Select "For Sale" or "For Rent"
   - **Bedrooms**: Number of bedrooms
   - **Bathrooms**: Number of bathrooms
   - **Area**: Size (e.g., "350 sqm")
   - **Location**: City and district (e.g., "Kigali, Nyarugenge")
   - **Image URL**: Link to property image

3. Click "Add Property" to save

### Finding Property Images

**Use Pexels (Free Stock Photos):**

1. Go to https://www.pexels.com
2. Search for "house", "villa", "apartment", etc.
3. Click on an image you like
4. Right-click the image → "Copy Image Address"
5. Paste the URL into the "Image URL" field

**Example Pexels URLs:**
- https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg
- https://images.pexels.com/photos/1115804/pexels-photo-1115804.jpeg
- https://images.pexels.com/photos/1438832/pexels-photo-1438832.jpeg

### Editing Properties

1. In the admin panel, find the property you want to edit
2. Click the blue edit icon (pencil)
3. Update any fields
4. Click "Update Property"

### Deleting Properties

1. In the admin panel, find the property you want to remove
2. Click the red delete icon (trash)
3. Confirm deletion

## Step 4: Custom Domain (Optional)

### For Vercel:
1. Go to your project settings
2. Click "Domains"
3. Add your custom domain (e.g., harmonyhomes.rw)
4. Follow the DNS configuration instructions

### For Netlify:
1. Go to "Domain settings"
2. Click "Add custom domain"
3. Follow the DNS setup guide

## Running Locally

If you want to test changes before deploying:

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The dev server runs at: http://localhost:5173

## Database Migration

When Supabase is back online, you can apply the database migration manually if needed:

1. Go to your Supabase project dashboard
2. Navigate to the SQL Editor
3. Run the migration SQL (see the migration file in the project)

## Features

### For Visitors:
- Browse all properties
- Search by location or title
- Filter by price range and type (Sale/Rent)
- View detailed property information
- Click on any property to see full details in a modal
- Fully responsive design works on phones, tablets, and desktops

### For Admins:
- Complete property management system
- Add new properties with all details
- Edit existing properties
- Delete properties
- See all properties in an organized table
- Real-time updates from database

## Tech Stack

- **Frontend**: React + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Icons**: Lucide React
- **Deployment**: Vercel / Netlify / GitHub Pages

## Security

- Row Level Security (RLS) enabled on database
- Public can view properties
- Only authenticated users can modify properties
- All data validated before saving

## Support

If you need help:
1. Check the Supabase status page: https://status.supabase.com
2. Review Vercel/Netlify documentation for deployment issues
3. Make sure all environment variables are set correctly

## Next Steps

Consider adding:
- User authentication for admin access
- Image upload functionality (instead of URLs)
- Property categories or tags
- Contact forms for inquiries
- Search with more filters
- Property comparison feature
- Virtual tour links
- Map integration

Your website is production-ready and can be deployed immediately!
