package org.cinebox.cineboxy.controller;

import lombok.RequiredArgsConstructor;
import org.cinebox.cineboxy.configuration.SecurityHelper;
import org.cinebox.cineboxy.dao.ReviewsEntity;
import org.cinebox.cineboxy.dao.UserEntity;
import org.cinebox.cineboxy.dto.requests.ReviewRequests;
import org.cinebox.cineboxy.dto.requests.ReviewUpdateRequests;
import org.cinebox.cineboxy.dto.responses.ReviewResponse;
import org.cinebox.cineboxy.services.MovieService;
import org.cinebox.cineboxy.services.ReviewService;
import org.cinebox.cineboxy.services.UserService;
import org.modelmapper.ModelMapper;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/review")
@RequiredArgsConstructor
public class ReviewController {
    final private ReviewService reviewService;
    final private SecurityHelper securityHelper;
    final private ModelMapper modelMapper;
    final private MovieService movieService;
    final private UserService userService;


    @GetMapping
    public ResponseEntity<?> getAllReviewByUserId() {
        List<ReviewsEntity> entities = reviewService
                .getAllReviewsByUserId(securityHelper
                        .getCurrentUserId());


        List<ReviewResponse> reviewResponses =
                entities.stream()
                        .sorted((a, b) -> b.getCreatedAt().compareTo(a.getCreatedAt()))
                        .map(ent -> {
                            ReviewResponse response= modelMapper.map(ent, ReviewResponse.class);
                            response.setUsername(ent.getUser().getUsername());
                            return response;
                        })
                        .toList();

        return ResponseEntity.ok(reviewResponses);


    }

    @GetMapping("/{movieId}")
    public ResponseEntity<?> getAllReviewByMovieId(@PathVariable Long movieId) {
        List<ReviewsEntity> entities = reviewService
                .getAllReviewsByMovieId(movieId);

        List<ReviewResponse> reviewResponses =
                entities.stream()
                        .sorted((a, b) -> b.getCreatedAt().compareTo(a.getCreatedAt()))
                        .map(ent -> {
                           ReviewResponse response= modelMapper.map(ent, ReviewResponse.class);
                           response.setUsername(ent.getUser().getUsername());
                        return response;
                        })
                        .toList();


        return ResponseEntity.ok(reviewResponses);
    }

    @PostMapping("/{movieId}/add")
    public ResponseEntity<?> addReview(@RequestBody ReviewRequests requests,
                                       @PathVariable Long movieId) {

       ReviewsEntity reviews= reviewService.addReview(
               securityHelper.getCurrentUserId(),movieId,requests);

       ReviewResponse reviewResponse= modelMapper.map(reviews, ReviewResponse.class);
       reviewResponse.setUserId(securityHelper.getCurrentUserId());
       UserEntity entity=(userService.getInfo(securityHelper.getCurrentUserId()));
       reviewResponse.setUsername(entity.getUsername());
       return ResponseEntity.ok(reviewResponse);
    }

    @PutMapping("/{movieId}/edit")
    public ResponseEntity<?> editReview(@RequestBody ReviewUpdateRequests requests,
                                        @PathVariable Long movieId){
        ReviewsEntity reviews = reviewService.updateReview(securityHelper.getCurrentUserId(),movieId,requests);

        ReviewResponse reviewResponse= modelMapper.map(reviews, ReviewResponse.class);
        reviewResponse.setUserId(securityHelper.getCurrentUserId());
        UserEntity entity=(userService.getInfo(securityHelper.getCurrentUserId()));
        reviewResponse.setUsername(entity.getUsername());

        return ResponseEntity.ok(reviewResponse);
    }

    @DeleteMapping("/{movieId}/delete")
    public ResponseEntity<?> deleteReview(@PathVariable Long movieId){

        reviewService.deleteReview(securityHelper.getCurrentUserId(),movieId);

        return ResponseEntity.ok(Map.of("message","successful"));
    }


}
