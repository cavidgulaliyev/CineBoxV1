package org.cinebox.cineboxy.configuration;

import lombok.RequiredArgsConstructor;
import org.cinebox.cineboxy.dao.UserEntity;
import org.cinebox.cineboxy.dao.repository.UsersRepository;
import org.cinebox.cineboxy.exceptions.UserIsNotFound;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class SecurityHelper {

    private final UsersRepository usersRepository;

    public Long getCurrentUserId() {
        Authentication auth = SecurityContextHolder
                .getContext()
                .getAuthentication();

        String username = auth.getName();

        return usersRepository
                .findByUsername(username)
                .orElseThrow(() -> new UserIsNotFound(username))
                .getId();
    }

    public UserEntity getCurrentUser() {
        Authentication auth = SecurityContextHolder
                .getContext()
                .getAuthentication();

        String username = auth.getName();

        return usersRepository
                .findByUsername(username)
                .orElseThrow(() -> new UserIsNotFound(username));
    }
}
