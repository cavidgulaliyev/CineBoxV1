package org.cinebox.cineboxy.controller;

import lombok.RequiredArgsConstructor;
import org.cinebox.cineboxy.dao.MovieEntity;
import org.cinebox.cineboxy.services.MovieService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/movies")
@RequiredArgsConstructor
public class MovieController {

    private final MovieService movieService;


    @GetMapping("/popular")
    public ResponseEntity<?> getPopular(@RequestParam(defaultValue = "1") int page) {
       return ResponseEntity.ok(movieService.getPopular(page));
    }

    @GetMapping("/search")
    public ResponseEntity<?> searchMovie(@RequestParam String query,
                                         @RequestParam(defaultValue = "1") int page){
        return ResponseEntity.ok((movieService.searchMovies(query,page)));
    }

    @GetMapping("/details/{tmdbId}")
    public ResponseEntity<?> movieDetails(@PathVariable long tmdbId){
        return ResponseEntity.ok(movieService.movieDetails(tmdbId));
    }

    @GetMapping("/local")
    public ResponseEntity<?> getLocalMovies() {
        return ResponseEntity.ok(movieService.getAllLocalMovies());
    }

    @GetMapping("/local/{id}")
    public ResponseEntity<?> getLocalMovieById(@PathVariable Long id) {
        return ResponseEntity.ok(movieService.getMovieById(id));
    }

    @PostMapping("/ensure/{tmdbId}")
    public ResponseEntity<?> ensureMovieExists(@PathVariable Long tmdbId) {
        MovieEntity movie = movieService.getOrCreateMovie(tmdbId);
        return ResponseEntity.ok(movie);
    }
}
