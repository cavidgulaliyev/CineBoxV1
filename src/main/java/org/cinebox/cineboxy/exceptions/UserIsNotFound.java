package org.cinebox.cineboxy.exceptions;

public class UserIsNotFound extends RuntimeException {
    public UserIsNotFound(String usernameOrMail) {
        super(usernameOrMail+" Tapılmadı!");
    }
}
