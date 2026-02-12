package org.cinebox.cineboxy.dto.external.tmdb;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Getter;
import lombok.Setter;
import lombok.ToString;
import java.util.List;

@Setter
@Getter
@ToString
public class MovieDetailResponse {
    private long id;
    private String title;
    private String overview;
    @JsonProperty("poster_path")
    private String posterPath;
    @JsonProperty("backdrop_path")
    private String backdropPath;
    @JsonProperty("release_date")
    private String releaseDate;
    @JsonProperty("runtime")
    private int runtime;
    @JsonProperty("vote_average")
    private double rating;
    private List<GenreDto> genres;
}

