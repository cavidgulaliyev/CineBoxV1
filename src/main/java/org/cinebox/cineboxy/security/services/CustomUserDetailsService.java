package org.cinebox.cineboxy.security.services;

import lombok.RequiredArgsConstructor;
import org.cinebox.cineboxy.dao.UserEntity;
import org.cinebox.cineboxy.dao.repository.UsersRepository;
import org.cinebox.cineboxy.exceptions.UserIsNotFound;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CustomUserDetailsService implements UserDetailsService {

    private final UsersRepository usersRepository;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {

        UserEntity user = usersRepository.findByUsername(username)
                .orElseThrow(() -> new UserIsNotFound(username+"-User not found!"));

        return new org.springframework.security.core.userdetails.User(
                user.getUsername(),
                user.getPasswordHash(),
                List.of(new SimpleGrantedAuthority(user.getRole()))
        );
    }
}
