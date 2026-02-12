package org.cinebox.cineboxy.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.cinebox.cineboxy.configuration.SecurityHelper;
import org.cinebox.cineboxy.dao.UserEntity;
import org.cinebox.cineboxy.dao.repository.UsersRepository;
import org.cinebox.cineboxy.dto.requests.UserUpdateRequests;
import org.cinebox.cineboxy.exceptions.UserAlreadyHave;
import org.cinebox.cineboxy.services.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/profile")
@RequiredArgsConstructor
public class UserController {

    final private UsersRepository usersRepository;
    final private UserService userService;
    final private SecurityHelper securityHelper;
    final private PasswordEncoder passwordEncoder;

    @GetMapping()
    public ResponseEntity<?> getProfile() {
        Long id = securityHelper.getCurrentUserId();
        return ResponseEntity.ok(userService.getInfo(id));
    }

    @PutMapping()
    public ResponseEntity<?> editDetails(@Valid @RequestBody UserUpdateRequests requests) {
        UserEntity user = securityHelper.getCurrentUser();

        if (requests.getEmail() != null && !requests.getEmail().equals(user.getEmail())) {
            if(usersRepository.existsByEmail(requests.getEmail())) {
             throw new UserAlreadyHave(requests.getEmail());
            }
                user.setEmail(requests.getEmail());

        }

        if (requests.getPasswordHash() != null) {
            user.setPasswordHash(passwordEncoder.encode(requests.getPasswordHash()));
        }

        if (requests.getUsername() != null && !requests.getUsername().equals(user.getUsername())){
            if (usersRepository.existsByUsername(requests.getUsername())) {
                throw new UserAlreadyHave(requests.getUsername());
            }
             user.setUsername(requests.getUsername());
        }

        usersRepository.save(user);

        return ResponseEntity.ok(Map.of("message","update successful"));

    }
}
