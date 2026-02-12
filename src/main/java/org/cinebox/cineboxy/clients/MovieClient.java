package org.cinebox.cineboxy.clients;

import org.cinebox.cineboxy.dto.external.tmdb.MovieApiResponse;
import org.cinebox.cineboxy.dto.external.tmdb.MovieDetailResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;

@FeignClient(name = "movieClient", url = "${tmdb.api.url}")
public interface MovieClient {

    @GetMapping("/movie/popular")
    MovieApiResponse getPopularMovies(
            @RequestParam("api_key") String apiKey,
            @RequestParam("page") int page
    );


    @GetMapping("/search/movie")
    MovieApiResponse searchMovies(
            @RequestParam("api_key") String apiKey,
            @RequestParam("query") String query,
            @RequestParam("page") int page
    );

    @GetMapping("/movie/{movie_id}")
    MovieDetailResponse movieDetails(
            @RequestParam("api_key") String apiKey,
            @PathVariable("movie_id") long movieId
            );
}
