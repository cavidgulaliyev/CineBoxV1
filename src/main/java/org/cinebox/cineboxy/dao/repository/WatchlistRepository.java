package org.cinebox.cineboxy.dao.repository;

import org.cinebox.cineboxy.dao.WatchListEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface WatchlistRepository extends JpaRepository<WatchListEntity, Long> {
    List<WatchListEntity> findAllByUser_Id(Long userId);
    boolean existsByUser_IdAndMovieId(Long userId, Long movieId);
    Optional<WatchListEntity> findByUser_IdAndMovieId(Long userId, Long movieId);

}
