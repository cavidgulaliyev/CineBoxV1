package org.cinebox.cineboxy.services;

import lombok.RequiredArgsConstructor;
import org.cinebox.cineboxy.dao.MovieEntity;
import org.cinebox.cineboxy.dao.ReviewsEntity;
import org.cinebox.cineboxy.dao.UserEntity;
import org.cinebox.cineboxy.dao.repository.ReviewsRepository;
import org.cinebox.cineboxy.dto.requests.ReviewRequests;
import org.cinebox.cineboxy.dto.requests.ReviewUpdateRequests;
import org.cinebox.cineboxy.exceptions.ReviewAlreadyHave;
import org.cinebox.cineboxy.exceptions.ReviewIsNotFound;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ReviewService {

    final private UserService userService;
    final private ReviewsRepository reviewsRepository;
    final private MovieService movieService;


    public List<ReviewsEntity> getAllReviewsByUserId(Long userId){
       return reviewsRepository
               .findByUser_Id(userId);
    }


    public List<ReviewsEntity> getAllReviewsByMovieId(Long movieId){
        return reviewsRepository
                .findByMovieId(movieId);
    }

    public ReviewsEntity addReview(Long userId,Long movieId, ReviewRequests requests){
        MovieEntity movie= movieService.getMovieById(requests.getMovieId());
if (reviewsRepository.findByUser_IdAndMovieId(userId,requests.getMovieId()).isPresent()){
    throw new ReviewAlreadyHave();
}
        ReviewsEntity reviews= ReviewsEntity
                .builder()
                .user(UserEntity.builder().id(userId).build())
                .movieId(movieId)
                .movieTitle(movie.getTitle())
                .comment(requests.getComment())
                .rating(requests.getRating())
                .build();

        reviewsRepository.save(reviews);

        return reviews;
    }

    public void deleteReview(Long userId,Long movieId){
       ReviewsEntity reviews= reviewsRepository
               .findByUser_IdAndMovieId(userId,movieId)
               .orElseThrow(ReviewIsNotFound::new);

       reviewsRepository.delete(reviews);
    }

    public ReviewsEntity updateReview(Long userId, Long movieId, ReviewUpdateRequests requests){
        ReviewsEntity reviews=reviewsRepository
                .findByUser_IdAndMovieId(userId,movieId)
                .orElseThrow(ReviewIsNotFound::new);

        reviews.setRating(requests.getRating());
        reviews.setComment(requests.getComment());

        reviewsRepository.save(reviews);
        return reviews;
    }


}
