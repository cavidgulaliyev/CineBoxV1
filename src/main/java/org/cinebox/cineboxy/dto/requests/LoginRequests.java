package org.cinebox.cineboxy.dto.requests;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class LoginRequests {
    @NotBlank(message = "Username və ya Email yazmalısınız!")
    private String login;

    @NotBlank(message = "Şifrə boş buraxıla bilməz!")
    private String password;
}
