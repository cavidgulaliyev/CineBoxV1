package org.cinebox.cineboxy.dao.repository;

import org.cinebox.cineboxy.dao.UserEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UsersRepository extends JpaRepository<UserEntity,Long> {
    Optional<UserEntity> findByUsername(String username);
    Optional<UserEntity> findByEmail (String email);
    boolean existsByUsername (String username);
    boolean existsByEmail(String mail);
    Optional<UserEntity> findByUsernameOrEmail(String username, String email);

}
