package org.cinebox.cineboxy.dto.requests;

import jakarta.validation.constraints.Email;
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
public class UserUpdateRequests {

    @Size(min = 4, max = 20, message = "Username 4-20 arası olmalıdır!")
    private String username;

    @Email(message = "Email düzgün deyil!")
    private String email;

    @Size(min = 6, max = 18, message = "Şifrə 6-18 arası olmalıdır!")
    private String passwordHash;
}

