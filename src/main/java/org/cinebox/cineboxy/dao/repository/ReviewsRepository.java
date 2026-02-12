package org.cinebox.cineboxy.dao.repository;

import org.cinebox.cineboxy.dao.ReviewsEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ReviewsRepository extends JpaRepository<ReviewsEntity, Long> {
    List<ReviewsEntity>findByMovieId (Long id);
    List<ReviewsEntity>findByUser_Id(Long id);
    Optional<ReviewsEntity> findByUser_IdAndMovieId(Long userId,Long movieID);
}
