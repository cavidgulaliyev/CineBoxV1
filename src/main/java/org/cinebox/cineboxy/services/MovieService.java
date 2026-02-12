package org.cinebox.cineboxy.services;

import lombok.RequiredArgsConstructor;
import org.cinebox.cineboxy.clients.MovieClient;
import org.cinebox.cineboxy.dao.MovieEntity;
import org.cinebox.cineboxy.dao.repository.MovieRepository;
import org.cinebox.cineboxy.dto.external.tmdb.MovieApiResponse;
import org.cinebox.cineboxy.dto.external.tmdb.MovieDetailResponse;
import org.cinebox.cineboxy.exceptions.MovieIsNotFound;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class MovieService {

    private final MovieClient movieClient;
    private final MovieRepository movieRepository;

    @Value("${tmdb.api.key}")
    private String apiKey;

    public MovieApiResponse getPopular(int page) {
        return movieClient.getPopularMovies(apiKey, page);
    }

    public MovieApiResponse searchMovies(String query, int page){
        return movieClient.searchMovies(apiKey,query,page);
    }

    public MovieDetailResponse movieDetails(long id){
        return movieClient.movieDetails(apiKey,id);
    }

    public MovieEntity getMovieById(Long movieId){
        return movieRepository.findById(movieId).orElseThrow(MovieIsNotFound::new);
    }
    public List<MovieEntity> getAllLocalMovies() {
        return movieRepository.findAll();
    }



    //new feature elave etdim.
    public MovieEntity getOrCreateMovie(Long tmdbId) {

        Optional<MovieEntity> existing = movieRepository.findByTmdbId(tmdbId);

        if (existing.isPresent()) {
            return existing.get();
        }


        MovieDetailResponse details = movieClient.movieDetails(apiKey, tmdbId);


        MovieEntity movie = MovieEntity.builder()
                .tmdbId((long) details.getId())
                .title(details.getTitle())
                .overview(details.getOverview())
                .posterUrl(details.getPosterPath())
                .releaseDate(details.getReleaseDate())
                .rating(details.getRating())
                .build();

        return movieRepository.save(movie);
    }

}

