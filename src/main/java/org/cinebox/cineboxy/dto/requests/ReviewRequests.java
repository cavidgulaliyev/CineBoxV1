package org.cinebox.cineboxy.dto.requests;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.*;

import java.time.LocalDateTime;

@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
public class ReviewRequests {
    @NotNull(message = "Movie ID boş ola bilməz!")
    private Long movieId;

    @NotNull(message = "Rating boş bilməz!")
    @Min(value = 1, message = "Rating minimum 1 olmalıdır!")
    @Max(value = 10, message = "Rating maximum 10 olmalıdır!")
    private Double rating;

    @Size(max = 1000, message = "Şərh 1000 xarakterdən çox ola bilməz!")
    private String comment;

}
