package org.cinebox.cineboxy.exceptions;

public class UserAlreadyHave extends RuntimeException {
    public UserAlreadyHave(String usernameOrMail) {
        super(usernameOrMail+" Hal hazırda mövcüddur!");
    }
}
