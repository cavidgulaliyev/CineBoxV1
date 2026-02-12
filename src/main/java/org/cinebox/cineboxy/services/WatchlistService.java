package org.cinebox.cineboxy.services;

import lombok.RequiredArgsConstructor;
import org.cinebox.cineboxy.dao.MovieEntity;
import org.cinebox.cineboxy.dao.UserEntity;
import org.cinebox.cineboxy.dao.WatchListEntity;
import org.cinebox.cineboxy.dao.repository.MovieRepository;
import org.cinebox.cineboxy.dao.repository.UsersRepository;
import org.cinebox.cineboxy.dao.repository.WatchlistRepository;
import org.cinebox.cineboxy.dto.responses.WatchListResponse;
import org.cinebox.cineboxy.enums.Status;
import org.cinebox.cineboxy.exceptions.MovieAlreadyHave;
import org.cinebox.cineboxy.exceptions.MovieIsNotFound;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import java.util.List;

@RequiredArgsConstructor
@Service
public class WatchlistService {

    private final WatchlistRepository watchlistRepository;
    private final ModelMapper modelMapper;
    private final MovieRepository movieRepository;



    public WatchListEntity addToWatchlist(Long userId, Long movieId) {
        if (watchlistRepository.existsByUser_IdAndMovieId(userId, movieId)) {
            throw new MovieAlreadyHave();
        }


        MovieEntity movie = movieRepository.findById(movieId)
                .orElseThrow(MovieIsNotFound::new);

        WatchListEntity watchListEntity = WatchListEntity.builder()
                .user(UserEntity.builder().id(userId).build())
                .movie(movie)
                .movieTitle(movie.getTitle())
                .moviePosterPath(movie.getPosterUrl())
                .status(Status.PLAN_TO_WATCH)
                .build();


        return watchlistRepository.save(watchListEntity);
    }


    public List<WatchListEntity> getAllWatchList(Long userId) {

        return watchlistRepository.findAllByUser_Id(userId);
    }


    public void deleteMovieInWatchList(Long userId, Long movieId) {
        WatchListEntity entity = watchlistRepository
                .findByUser_IdAndMovieId(userId, movieId)
                .orElseThrow(MovieIsNotFound::new);

        watchlistRepository.delete(entity);
    }


    public WatchListEntity statusUpdate(Long userId, Long movieId, Status status){
       WatchListEntity entity= watchlistRepository
               .findByUser_IdAndMovieId(userId,movieId)
               .orElseThrow(MovieIsNotFound::new);

       entity.setStatus(status);
       watchlistRepository.save(entity);

       return entity;
    }


    public WatchListEntity ratingUpdate(Long userId, Long movieId, Double rating){
       WatchListEntity entity= watchlistRepository
               .findByUser_IdAndMovieId(userId,movieId)
               .orElseThrow(MovieIsNotFound::new);

       entity.setUserRating(rating);
       watchlistRepository.save(entity);

       return entity;
    }



}

