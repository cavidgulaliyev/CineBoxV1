package org.cinebox.cineboxy.dto.requests;

import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class UsersRequests {

    @Size(min = 4, max = 20, message = "Username 4-20 arası olmalıdır!")
    @NotBlank(message = "Username boş buraxıla bilməz!")
    private String username;

    @Email(message = "Email düzgün deyil!")
    @NotBlank(message = "Email boş buraxıla bilməz!")
    private String email;

    @Size(min = 6, max = 18, message = "Şifrə 6-18 arası olmalıdır!")
    @NotBlank(message = "Şifrə boş buraxıla bilməz!")
    private String passwordHash;
}
