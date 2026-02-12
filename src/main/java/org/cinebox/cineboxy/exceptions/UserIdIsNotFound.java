package org.cinebox.cineboxy.exceptions;

public class UserIdIsNotFound extends RuntimeException {
    public UserIdIsNotFound(Long userId) {
        super(userId + " Tapılmadı!");
    }
}
