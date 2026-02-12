package org.cinebox.cineboxy.exceptions;

public class WrongPassException extends RuntimeException {
    public WrongPassException() {
        super("Şifrə yanlışdır!");
    }
}
