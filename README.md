# Job Listing Dashboard

This is a Next.js application for displaying job opportunities in a card-based dashboard. The project uses the App Router, TypeScript, Tailwind CSS, and dynamic server-side rendering for up-to-date job data.

## Features

- **Landing Page:** Shows a list of job cards with company avatars, job title, location, and categories.
- **Job Description Page:** Displays detailed information about each job, including responsibilities, ideal candidate traits, and event details.
- **Dynamic Avatars:** Each job card displays a company-specific avatar image.
- **Responsive Design:** Built with Tailwind CSS for modern, responsive UI.
- **Data Source:** Job data is loaded from a local `jobs.json` file for easy updates.

## Screenshots

### Dashboard

![Dashboard](public/task6-1.jpg)

### Job Description

![Job Description](public/task6-2.jpg)

## How to Run

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open your browser at `http://localhost:3000` to view the dashboard.

## Project Structure

- `src/app/page.tsx` — Landing page (job list)
- `src/app/job-description/[id]/page.tsx` — Job description details
- `components/JobCard.tsx` — Card component for job listings
- `public/` — Avatar images for companies
- `jobs.json` — Job data source

## Customization

- Add or update jobs in `jobs.json`.
- Add new avatar images to the `public` folder and update logic in `JobCard.tsx` as needed.

## Technologies Used

- Next.js (App Router)
- TypeScript
- Tailwind CSS

## Author

Built for A2SV project phase Task-6.
