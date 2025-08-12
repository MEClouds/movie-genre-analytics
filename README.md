# Movie Genre Analytics

A modern, responsive web application that visualizes trending movie genres using real-time data from The Movie Database (TMDB) API. Built with Next.js, React, Chart.js, and shadcn/ui.

## Features

- 📊 **Real-time Genre Analytics**: Visualize trending movie genres with interactive charts
- 🎬 **Movie Discovery**: Browse trending movies with detailed information
- 📱 **Responsive Design**: Beautiful UI that works on all devices
- 🌙 **Dark Mode Support**: Toggle between light and dark themes
- 🔍 **Genre Filtering**: Filter movies by specific genres
- 📈 **Multiple Chart Types**: Both bar and pie charts for data visualization
- ⚡ **Fast Performance**: Optimized with Next.js and modern React patterns

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **UI Components**: shadcn/ui, Tailwind CSS
- **Charts**: Chart.js with react-chartjs-2
- **API**: The Movie Database (TMDB) API
- **Icons**: Lucide React

## Prerequisites

Before running this application, you need:

1. **Node.js** (version 18 or higher)
2. **TMDB API Bearer Token** - Get one from [TMDB API Settings](https://www.themoviedb.org/settings/api)

## Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/MEClouds/movie-genre-analytics.git
cd movie-genre-analytics
```

### 2. Install Dependencies

```bash
npm install

# or

yarn install

# or

pnpm install
```

### 3. Environment Configuration

1. Copy the example environment file:

   ```bash
   cp .env.example .env.local
   ```

2. Get your TMDB Bearer Token:

   - Go to [TMDB](https://www.themoviedb.org/)
   - Create an account or log in
   - Navigate to Settings → API
   - Copy your "API Read Access Token" (Bearer Token)

3. Add your token to \`.env.local\`:
   \`\`\`env
   NEXT_PUBLIC_TMDB_BEARER_TOKEN=your_actual_bearer_token_here
   \`\`\`

### 4. Run the Development Server

```bash
npm run dev

# or

yarn dev

# or

pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## Usage

### Main Features

1. **Genre Analytics Dashboard**

   - View trending movie genres in real-time
   - Switch between daily and weekly trending data
   - Interactive charts showing genre distribution

2. **Movie Browser**

   - Browse all trending movies with posters and details
   - Filter movies by genre
   - View movie ratings, release dates, and descriptions

3. **Data Visualization**
   - Bar chart showing genre counts
   - Pie chart showing genre percentages
   - Hover tooltips with additional movie information

### API Integration

The app fetches data from TMDB API endpoints:

- `/trending/movie/day` - Daily trending movies
- `/trending/movie/week` - Weekly trending movies

## Project Structure

```
movie-genre-analytics/
├── app/
│ ├── globals.css # Global styles
│ ├── layout.tsx # Root layout
│ └── page.tsx # Main page component
├── components/
│ ├── ui/ # shadcn/ui components
│ ├── genre-chart.tsx # Chart visualization component
│ └── movie-grid.tsx # Movie display component
├── lib/
│ ├── utils.ts # Utility functions
│ └── tmdb-api.ts # TMDB API integration
├── .env.example # Environment variables template
├── package.json # Dependencies and scripts
└── README.md # This file
```

## Customization

### Adding New Chart Types

To add new chart types, modify \`components/genre-chart.tsx\`:

```tsx
import { Line, Doughnut } from "react-chartjs-2"
// Add your new chart component
```

### Styling

The app uses Tailwind CSS with shadcn/ui components. Customize colors and themes in:

- `app/globals.css` - CSS variables and theme colors
- Component files - Tailwind classes

### API Extensions

Extend the TMDB integration in `lib/tmdb-api.ts`:

- Add new endpoints
- Fetch additional movie data
- Implement caching strategies

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add your environment variables in Vercel dashboard
4. Deploy automatically

### Other Platforms

The app can be deployed to any platform that supports Next.js:

- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## Troubleshooting

### Common Issues

1. **"Invalid TMDB API token" Error**

   - Verify your Bearer Token is correct
   - Ensure the token is set in environment variables
   - Check that you're using the "API Read Access Token", not the API Key

2. **Charts Not Displaying**

   - Ensure Chart.js dependencies are installed
   - Check browser console for JavaScript errors
   - Verify data is being fetched successfully

3. **Images Not Loading**
   - TMDB images require proper CORS handling
   - Check network tab for failed image requests

### Getting Help

If you encounter issues:

1. Check the browser console for errors
2. Verify your TMDB API token is valid
3. Ensure all dependencies are installed correctly

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- [The Movie Database (TMDB)](https://www.themoviedb.org/) for providing the movie data API
- [shadcn/ui](https://ui.shadcn.com/) for the beautiful UI components
- [Chart.js](https://www.chartjs.org/) for the charting library
  \`\`\`
