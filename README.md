# TravelTrucks 🚐

TravelTrucks is a web application for browsing and booking campervans for travel. Users can explore available campers, filter them by different criteria, view detailed information, read customer reviews, and submit booking requests.

## Features

- Browse available campervans.
- Filter campers by location, vehicle type, and equipment.
- Load more campers while browsing the catalog.
- View detailed camper information.
- Explore camper photo galleries.
- Read customer reviews and ratings.
- Submit booking requests using a form with validation.
- Responsive layout for different screen sizes.

## Tech Stack

- **Next.js 16** — React framework.
- **React 19** — UI library.
- **TypeScript** — static typing.
- **TanStack React Query** — server state management and data fetching.
- **Axios** — HTTP requests.
- **CSS Modules** — component styling.
- **React Icons** — icons.
- **Swiper** — slider functionality.

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/taraszabudsky/travel-trucks.git
```

Navigate to the project directory:

```bash
cd travel-trucks
```

Install dependencies:

```bash
npm install
```

### Run the Development Server

Start the application:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

The page will automatically update when you make changes to the source files.

## API

The application uses the GoIT Campers API:

[https://campers-api.goit.study](https://campers-api.goit.study)

## Project Structure

```text
travel-trucks/
├── app/                  # Next.js App Router pages
├── components/           # Reusable UI components
├── lib/                  # API, hooks and utilities
├── public/               # Static assets
├── types/                # TypeScript types
├── package.json
└── README.md
```

## Build

To create a production build:

```bash
npm run build
```

To run the production version locally:

```bash
npm run start
```

## Deployment

The application is deployed on Vercel.

**Live Demo:** Add your Vercel deployment URL here.

## Repository

[GitHub — TravelTrucks](https://github.com/taraszabudsky/travel-trucks)

---

Developed as part of the GoIT Fullstack Developer course.