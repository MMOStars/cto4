# GamePortal - Professional Gaming Portal

A modern, fully functional gaming portal built with Next.js 16, React 19, and Tailwind CSS v4.

## Features

### 🎮 Core Features
- **Home Page**: Beautiful hero section with featured games and category browsing
- **Games Catalog**: Complete collection of games with filtering and search capabilities
- **Game Details**: Detailed individual game pages with full information
- **Responsive Design**: Fully responsive layout optimized for all devices
- **Dark Mode**: Automatic dark/light theme support based on system preferences

### 🔍 Search & Filter
- Real-time search functionality across game titles, descriptions, and tags
- Category filtering (Action, RPG, Racing, Strategy, Adventure, Sports, Puzzle, Simulation)
- Clear and intuitive filter controls

### 🎨 Design
- Modern gradient-based UI with purple/pink color scheme
- Smooth animations and transitions
- Card-based game presentation
- Professional typography using Geist font family
- Responsive navigation with mobile menu

### 📱 Pages
1. **Homepage (`/`)**: Hero section, featured games, category grid, feature highlights
2. **Games Catalog (`/games`)**: Complete game library with search and filters
3. **Game Details (`/games/[id]`)**: Individual game pages with related games
4. **404 Page**: Custom error page for better UX

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **UI Library**: React 19
- **Styling**: Tailwind CSS v4 (via PostCSS)
- **Language**: TypeScript
- **Fonts**: Geist Sans & Geist Mono (next/font)
- **Linting**: ESLint with Next.js config

## Project Structure

```
├── app/
│   ├── components/        # Reusable components
│   │   ├── Header.tsx     # Navigation header
│   │   ├── Footer.tsx     # Site footer
│   │   └── GameCard.tsx   # Game card component
│   ├── games/             # Games pages
│   │   ├── page.tsx       # Games catalog
│   │   └── [id]/          # Dynamic game detail pages
│   │       └── page.tsx
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Homepage
│   ├── globals.css        # Global styles
│   ├── loading.tsx        # Loading state
│   └── not-found.tsx      # 404 page
├── lib/
│   └── games.ts           # Game data and utilities
├── types/
│   └── game.ts            # TypeScript interfaces
└── public/                # Static assets
```

## Getting Started

### Prerequisites
- Node.js 20+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

## Game Data

The portal includes 12 pre-configured games across 8 categories:
- **Action**: Cyber Legends, Ninja Strike
- **RPG**: Mystic Realm, Fantasy Quest
- **Racing**: Speed Rush, Drift Masters
- **Strategy**: Galactic Warfare, War Tactics
- **Adventure**: Adventure Island
- **Sports**: Soccer Champions
- **Puzzle**: Puzzle Master
- **Simulation**: City Builder

Each game includes:
- Title and description
- Category and tags
- Rating (out of 5)
- Player count
- Release year
- High-quality images from Unsplash

## Customization

### Adding New Games

Edit `lib/games.ts` and add new game objects to the `games` array:

```typescript
{
  id: "unique-game-id",
  title: "Game Title",
  description: "Game description",
  category: "action", // or other valid category
  image: "https://image-url.com",
  rating: 4.5,
  players: "1-4",
  releaseYear: 2024,
  featured: true, // optional
  tags: ["tag1", "tag2"],
}
```

### Styling

Global styles are in `app/globals.css`. The project uses Tailwind CSS v4 with custom CSS variables for theming.

### Color Scheme

Primary colors:
- Purple: `#9333ea` (purple-600)
- Pink: `#ec4899` (pink-500)
- Background (Light): `#ffffff`
- Background (Dark): `#0a0a0a`

## Performance

- Static Site Generation (SSG) for game detail pages
- Optimized images with Next.js Image component
- Efficient code splitting
- Fast page transitions

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
