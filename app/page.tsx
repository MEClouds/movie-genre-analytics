"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Loader2, Film, TrendingUp } from "lucide-react"
import { GenreChart } from "@/components/genre-chart"
import { MovieGrid } from "@/components/movie-grid"
import { fetchTrendingMovies, type Movie, type GenreData } from "@/lib/tmdb-api"

export default function HomePage() {
  const [movies, setMovies] = useState<Movie[]>([])
  const [genreData, setGenreData] = useState<GenreData[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [timeWindow, setTimeWindow] = useState<"day" | "week">("day")

  // Process movies to extract genre distribution
  const processGenreData = (movieList: Movie[]): GenreData[] => {
    const genreCount: Record<string, { count: number; movies: Movie[] }> = {}

    movieList.forEach((movie) => {
      movie.genres.forEach((genre) => {
        if (!genreCount[genre.name]) {
          genreCount[genre.name] = { count: 0, movies: [] }
        }
        genreCount[genre.name].count++
        genreCount[genre.name].movies.push(movie)
      })
    })

    return Object.entries(genreCount)
      .map(([name, data]) => ({
        name,
        count: data.count,
        percentage: Math.round((data.count / movieList.length) * 100),
        movies: data.movies.slice(0, 3), // Top 3 movies per genre
      }))
      .sort((a, b) => b.count - a.count)
  }

  // Fetch trending movies data
  const loadMovies = async (window: "day" | "week") => {
    try {
      setLoading(true)
      setError(null)
      const movieData = await fetchTrendingMovies(window)
      setMovies(movieData)
      setGenreData(processGenreData(movieData))
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch movies")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadMovies(timeWindow)
  }, [timeWindow])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center min-h-[60vh]">
            <div className="text-center">
              <Loader2 className="h-12 w-12 animate-spin mx-auto mb-4 text-purple-600" />
              <p className="text-lg text-muted-foreground">Loading trending movies...</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center min-h-[60vh]">
            <Card className="w-full max-w-md">
              <CardHeader>
                <CardTitle className="text-red-600">Error</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">{error}</p>
                <Button onClick={() => loadMovies(timeWindow)} className="w-full">
                  Try Again
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Film className="h-8 w-8 text-purple-600" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Movie Genre Analytics
            </h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover trending movie genres with real-time data from TMDB. Visualize genre distribution and explore
            popular movies in each category.
          </p>
        </div>

        {/* Time Window Selector */}
        <div className="flex justify-center mb-8">
          <div className="flex gap-2 p-1 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
            <Button
              variant={timeWindow === "day" ? "default" : "ghost"}
              onClick={() => setTimeWindow("day")}
              className="flex items-center gap-2"
            >
              <TrendingUp className="h-4 w-4" />
              Daily Trending
            </Button>
            <Button
              variant={timeWindow === "week" ? "default" : "ghost"}
              onClick={() => setTimeWindow("week")}
              className="flex items-center gap-2"
            >
              <TrendingUp className="h-4 w-4" />
              Weekly Trending
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Movies</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{movies.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Unique Genres</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{genreData.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Top Genre</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{genreData[0]?.name || "N/A"}</div>
              <Badge variant="secondary" className="mt-1">
                {genreData[0]?.percentage}% of movies
              </Badge>
            </CardContent>
          </Card>
        </div>

        {/* Genre Chart */}
        <div className="mb-8">
          <GenreChart data={genreData} />
        </div>

        {/* Movie Grid */}
        <MovieGrid movies={movies} genreData={genreData} />
      </div>
    </div>
  )
}
