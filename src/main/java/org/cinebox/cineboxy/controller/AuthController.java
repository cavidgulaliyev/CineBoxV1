package org.cinebox.cineboxy.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.cinebox.cineboxy.dao.UserEntity;
import org.cinebox.cineboxy.dto.requests.LoginRequests;
import org.cinebox.cineboxy.dto.requests.UsersRequests;
import org.cinebox.cineboxy.dto.responses.UserResponses;
import org.cinebox.cineboxy.exceptions.UserIsNotFound;
import org.cinebox.cineboxy.security.jwt.JwtUtil;
import org.cinebox.cineboxy.services.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.parameters.P;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {
    private final UserService userService;
    private final JwtUtil jwtUtil;

    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody UsersRequests requests){
        return ResponseEntity.ok(userService.addUser(requests));
    }


    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody LoginRequests requests) {
        UserEntity user =userService.userLogin(requests);
        String token= jwtUtil.generateToken(user.getUsername(), user.getId());

        return ResponseEntity.ok(Map.of("token", token));
    }


}
