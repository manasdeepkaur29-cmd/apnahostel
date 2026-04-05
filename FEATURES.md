# APNAHOSTEL - New Features Documentation

## Overview
Your PG/Hostel booking application now includes the following new features:

## 1. Login Page with City Selection
- **Route:** `/` (Home page)
- **Features:**
  - Users enter city name (currently only "Noida" is supported)
  - Clean, modern login interface
  - Redirects to listings page after entering Noida
  - Shows friendly message if user tries to enter another city

## 2. Separate Listings Page
- **Route:** `/listings`
- **Features:**
  - Shows all PGs and Hostels in Noida
  - Search functionality by name, location, or area
  - Advanced filtering (location, price, rating, type)
  - Clicking "View Details" navigates to individual hostel page

## 3. Individual Hostel Details Page
- **Route:** `/hostel/:id`
- **Features:**
  - Full hostel information with large image
  - Two tabs: "Details" and "Reviews"
  - Details tab shows facilities, amenities, and food services
  - Reviews tab shows user reviews and ratings
  - Sticky sidebar with booking form

## 4. Review System
- **Features:**
  - Users can read all reviews for a hostel
  - Users can write reviews with:
    - Name
    - Rating (1-5 stars)
    - Comment/review text
  - Reviews are stored in Supabase database
  - Shows average rating and total review count
  - Reviews display user name, date, rating, and comment

## 5. Enhanced Booking Form
- **Features:**
  - Collects complete user details:
    - Full Name
    - Gender (Male/Female/Other)
    - Age (18-100)
    - Phone Number
    - Number of Days
  - Calculates total amount automatically
  - Shows confirmation screen after booking
  - Bookings stored in Supabase database
  - Owner can contact user via phone number

## Database Tables

### Reviews Table
- `id`: Unique identifier
- `hostel_id`: Reference to hostel
- `user_name`: Reviewer's name
- `rating`: 1-5 star rating
- `comment`: Review text
- `created_at`: Timestamp

### Bookings Table
- `id`: Unique identifier
- `hostel_id`: Reference to hostel
- `user_name`: Guest's name
- `gender`: Guest's gender
- `age`: Guest's age
- `phone`: Contact number
- `days`: Number of days
- `total_amount`: Total booking amount
- `created_at`: Timestamp

## User Flow

1. **Start** → User visits home page (`/`)
2. **Login** → User enters city "Noida"
3. **Browse** → Redirected to listings page (`/listings`)
4. **Search/Filter** → User can search and filter PGs
5. **View Details** → Click on any PG to see full details (`/hostel/:id`)
6. **Read Reviews** → Switch to "Reviews" tab to see ratings
7. **Write Review** → Click "Write Review" to add feedback
8. **Book Now** → Fill booking form with personal details
9. **Confirmation** → See booking confirmation with total amount

## Security
- All database tables have Row Level Security (RLS) enabled
- Public can read reviews
- Anyone can submit reviews and bookings
- Data validation on age (18-100) and rating (1-5)

## Technologies Used
- **Frontend:** React + TypeScript + Vite
- **UI:** Shadcn/ui components + Tailwind CSS
- **Database:** Supabase (PostgreSQL)
- **Routing:** React Router v6
- **State Management:** React Hooks
- **Notifications:** Sonner (toast notifications)
