"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, Calendar, Users, Filter } from "lucide-react"
import { type Movie, type GenreData, getImageUrl, formatReleaseDate, formatRating } from "@/lib/tmdb-api"

interface MovieGridProps {
  movies: Movie[]
  genreData: GenreData[]
}

export function MovieGrid({ movies, genreData }: MovieGridProps) {
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null)
  const [showCount, setShowCount] = useState(12)

  // Filter movies by selected genre
  const filteredMovies = selectedGenre
    ? movies.filter((movie) => movie.genres.some((genre) => genre.name === selectedGenre))
    : movies

  const displayedMovies = filteredMovies.slice(0, showCount)

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Trending Movies
          </CardTitle>
          <CardDescription>
            {selectedGenre
              ? `Showing ${filteredMovies.length} movies in ${selectedGenre} genre`
              : `Showing all ${movies.length} trending movies`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Genre Filter */}
          <div className="flex flex-wrap gap-2 mb-6">
            <Button
              variant={selectedGenre === null ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedGenre(null)}
            >
              All Genres
            </Button>
            {genreData.slice(0, 8).map((genre) => (
              <Button
                key={genre.name}
                variant={selectedGenre === genre.name ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedGenre(genre.name)}
              >
                {genre.name} ({genre.count})
              </Button>
            ))}
          </div>

          {/* Movie Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {displayedMovies.map((movie) => (
              <Card key={movie.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-[2/3] relative overflow-hidden">
                  <img
                    src={getImageUrl(movie.poster_path) || "/placeholder.svg"}
                    alt={movie.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 right-2">
                    <Badge className="bg-black/70 text-white">
                      <Star className="h-3 w-3 mr-1 fill-yellow-400 text-yellow-400" />
                      {formatRating(movie.vote_average)}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-sm mb-2 line-clamp-2">{movie.title}</h3>

                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                    <Calendar className="h-3 w-3" />
                    {formatReleaseDate(movie.release_date)}
                  </div>

                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                    <Users className="h-3 w-3" />
                    {movie.vote_count.toLocaleString()} votes
                  </div>

                  <div className="flex flex-wrap gap-1 mb-3">
                    {movie.genres.slice(0, 2).map((genre) => (
                      <Badge key={genre.id} variant="secondary" className="text-xs">
                        {genre.name}
                      </Badge>
                    ))}
                    {movie.genres.length > 2 && (
                      <Badge variant="outline" className="text-xs">
                        +{movie.genres.length - 2}
                      </Badge>
                    )}
                  </div>

                  <p className="text-xs text-muted-foreground line-clamp-3">{movie.overview}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Load More Button */}
          {filteredMovies.length > showCount && (
            <div className="text-center mt-8">
              <Button onClick={() => setShowCount((prev) => prev + 12)} variant="outline">
                Load More Movies ({filteredMovies.length - showCount} remaining)
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
