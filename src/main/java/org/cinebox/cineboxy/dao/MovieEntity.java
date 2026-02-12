package org.cinebox.cineboxy.dao;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Setter
@Getter
@Table(name = "movie")
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class MovieEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "tmdb_id")
    private Long tmdbId;
    
    private String title;
    
    @Column(columnDefinition = "TEXT")
    private String overview;
    
    @Column(name = "poster_url")
    private String posterUrl;
    
    @Column(name = "release_date")
    private String releaseDate;
    
    private Double rating;
    
    private Double popularity;
    
    @CreationTimestamp
    @Column(name = "created_at")
    private LocalDateTime createdAt;
    
    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
}
