package org.cinebox.cineboxy.dao.repository;

import org.cinebox.cineboxy.dao.MovieEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface MovieRepository extends JpaRepository<MovieEntity, Long > {


    boolean existsByTmdbId(Long tmdbId);
    Optional<MovieEntity> findByTmdbId(Long tmdbId);
}
