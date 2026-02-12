package org.cinebox.cineboxy.init;

import lombok.RequiredArgsConstructor;
import org.cinebox.cineboxy.clients.MovieClient;
import org.cinebox.cineboxy.dao.MovieEntity;
import org.cinebox.cineboxy.dao.repository.MovieRepository;
import org.cinebox.cineboxy.dto.external.tmdb.MovieApiResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class MovieInitRunner implements CommandLineRunner {

    private final MovieClient movieClient;
    private final MovieRepository movieRepository;

    @Value("${tmdb.api.key}")
    private String apiKey;

    @Override
    public void run(String... args) {

        MovieApiResponse popular =
                movieClient.getPopularMovies(apiKey, 1);

        popular.getResults().stream()
                .limit(30)
                .forEach(m -> {
                    if (!movieRepository.existsByTmdbId(m.getId())) {
                        movieRepository.save(
                                MovieEntity.builder()
                                        .tmdbId(m.getId())
                                        .title(m.getTitle())
                                        .overview(m.getOverview())
                                        .posterUrl(m.getPosterPath())
                                        .releaseDate(m.getReleaseDate())
                                        .rating(m.getRating())
                                        .build()
                        );
                    }
                });
    }
}

