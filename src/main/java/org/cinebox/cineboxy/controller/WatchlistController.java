package org.cinebox.cineboxy.controller;

import feign.Response;
import lombok.RequiredArgsConstructor;
import org.cinebox.cineboxy.configuration.SecurityHelper;
import org.cinebox.cineboxy.dao.WatchListEntity;
import org.cinebox.cineboxy.dto.responses.WatchListResponse;
import org.cinebox.cineboxy.enums.Status;
import org.cinebox.cineboxy.services.UserService;
import org.cinebox.cineboxy.services.WatchlistService;
import org.modelmapper.ModelMapper;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.parameters.P;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/watchlist")
@RequiredArgsConstructor
public class WatchlistController {

    final private WatchlistService watchlistService;
    final private SecurityHelper securityHelper;
    final private ModelMapper modelMapper;


    @GetMapping()
    public ResponseEntity<?> getWatchlist(@RequestParam(required = false) Double minRating) {
        Long id = securityHelper.getCurrentUserId();
        List<WatchListEntity> entity = watchlistService.getAllWatchList(id);

        if (minRating != null && (minRating < 0 || minRating > 10)) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "Rating minimum 1 max 10 ola bilər!"));
        } else if (minRating == null) {
            return ResponseEntity.ok(entity.stream()
                    .map(ent -> modelMapper.map(ent, WatchListResponse.class))
                    .toList());
        } else {
            return ResponseEntity
                    .ok(entity.stream()
                            .filter(ent -> ent.getUserRating() != null)
                            .filter(ent -> ent.getUserRating() >= minRating)
                            .sorted((a, b) -> b.getUserRating().compareTo(a.getUserRating()))
                            .map(ent -> modelMapper.map(ent, WatchListResponse.class))
                            .toList());
        }
    }

    @DeleteMapping("/{movieId}")
    public ResponseEntity<?> deleteWatchlist(@PathVariable Long movieId){
        Long id = securityHelper.getCurrentUserId();
        watchlistService.deleteMovieInWatchList(id,movieId);

       return ResponseEntity.ok(Map.of("message","Uğurlu şəkildə silindi!"));
    }

    @PostMapping("/add/{movieId}")
    public ResponseEntity<?> addMovieInWatchlist(@PathVariable Long movieId){
        Long id=securityHelper.getCurrentUserId();
        watchlistService.addToWatchlist(id,movieId);

        return ResponseEntity.ok(Map.of("message", "Uğurlu şəkildə əlavə olundu!"));
    }

    @PutMapping("/{movieId}/status")
    public ResponseEntity<?> updateStatusMovie(@PathVariable Long movieId,
                                                @RequestParam Status status){
        Long id = securityHelper.getCurrentUserId();
        WatchListEntity entity = watchlistService.statusUpdate(id,movieId,status);
       return ResponseEntity.ok(modelMapper.map(entity, WatchListResponse.class));
    }

    @PutMapping("/{movieId}/rating")
    public ResponseEntity<?> updateRatingMovie(@PathVariable Long movieId,
                                                @RequestParam Double rating){

        if (rating < 0 || rating > 10){
           return ResponseEntity.badRequest().body(Map.of("error", "Rating minimum 1 max 10 ola bilər!"));
        }
        Long id= securityHelper.getCurrentUserId();
        WatchListEntity entity =watchlistService.ratingUpdate(id,movieId,rating);
        return ResponseEntity.ok(modelMapper.map(entity, WatchListResponse.class));
    }


}
