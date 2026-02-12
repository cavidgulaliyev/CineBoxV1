package org.cinebox.cineboxy.dto.responses;

import lombok.*;

@Builder
@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
public class WatchListResponse {
    private Long id;
    private Long movieId;
    private Long tmdbId;
    private String movieTitle;
    private String moviePosterPath;
    private String status;
    private Double userRating;

}
