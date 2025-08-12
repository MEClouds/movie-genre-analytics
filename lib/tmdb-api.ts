// TMDB API integration with comprehensive error handling and type safety

const TMDB_BASE_URL = "https://api.themoviedb.org/3"
const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p"

// TMDB API Bearer Token - In production, this should be in environment variables
// For demo purposes, users need to replace this with their actual token
const TMDB_BEARER_TOKEN = process.env.NEXT_PUBLIC_TMDB_BEARER_TOKEN || "YOUR_TMDB_BEARER_TOKEN_HERE"

export interface Genre {
  id: number
  name: string
}

export interface Movie {
  id: number
  title: string
  overview: string
  poster_path: string | null
  backdrop_path: string | null
  release_date: string
  vote_average: number
  vote_count: number
  popularity: number
  genre_ids: number[]
  genres: Genre[] // Populated after processing
}

export interface GenreData {
  name: string
  count: number
  percentage: number
  movies: Movie[]
}

export interface TMDBResponse {
  page: number
  results: Movie[]
  total_pages: number
  total_results: number
}

// Genre mapping from TMDB
const GENRE_MAP: Record<number, string> = {
  28: "Action",
  12: "Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  10751: "Family",
  14: "Fantasy",
  36: "History",
  27: "Horror",
  10402: "Music",
  9648: "Mystery",
  10749: "Romance",
  878: "Science Fiction",
  10770: "TV Movie",
  53: "Thriller",
  10752: "War",
  37: "Western",
}

/**
 * Create TMDB API headers with Bearer token
 */
const getHeaders = (): HeadersInit => {
  if (TMDB_BEARER_TOKEN === "YOUR_TMDB_BEARER_TOKEN_HERE") {
    throw new Error("Please set your TMDB Bearer Token in environment variables or replace the placeholder")
  }

  return {
    Authorization: `Bearer ${TMDB_BEARER_TOKEN}`,
    "Content-Type": "application/json",
  }
}

/**
 * Fetch trending movies from TMDB API
 * @param timeWindow - 'day' or 'week' for trending period
 * @returns Promise<Movie[]> - Array of trending movies with genre information
 */
export const fetchTrendingMovies = async (timeWindow: "day" | "week" = "day"): Promise<Movie[]> => {
  try {
    const response = await fetch(`${TMDB_BASE_URL}/trending/movie/${timeWindow}?language=en-US`, {
      method: "GET",
      headers: getHeaders(),
    })

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error("Invalid TMDB API token. Please check your Bearer token.")
      }
      if (response.status === 404) {
        throw new Error("TMDB API endpoint not found.")
      }
      throw new Error(`TMDB API error: ${response.status} ${response.statusText}`)
    }

    const data: TMDBResponse = await response.json()

    // Process movies to add genre information
    const moviesWithGenres = data.results.map((movie) => ({
      ...movie,
      genres: movie.genre_ids
        .map((id) => ({
          id,
          name: GENRE_MAP[id] || "Unknown",
        }))
        .filter((genre) => genre.name !== "Unknown"),
    }))

    return moviesWithGenres
  } catch (error) {
    console.error("Error fetching trending movies:", error)
    if (error instanceof Error) {
      throw error
    }
    throw new Error("Failed to fetch trending movies from TMDB")
  }
}

/**
 * Get full image URL from TMDB path
 * @param path - Image path from TMDB API
 * @param size - Image size (w200, w300, w500, original, etc.)
 * @returns Full image URL or placeholder
 */
export const getImageUrl = (path: string | null, size = "w500"): string => {
  if (!path) {
    return `/placeholder.svg?height=750&width=500&query=movie+poster`
  }
  return `${TMDB_IMAGE_BASE_URL}/${size}${path}`
}

/**
 * Format movie release date
 * @param dateString - ISO date string from TMDB
 * @returns Formatted date string
 */
export const formatReleaseDate = (dateString: string): string => {
  try {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  } catch {
    return "Unknown"
  }
}

/**
 * Format vote average to stars or rating
 * @param voteAverage - Rating from 0-10
 * @returns Formatted rating string
 */
export const formatRating = (voteAverage: number): string => {
  return `${voteAverage.toFixed(1)}/10`
}
