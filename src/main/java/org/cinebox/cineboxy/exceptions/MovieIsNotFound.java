package org.cinebox.cineboxy.exceptions;

public class MovieIsNotFound extends RuntimeException {
    public MovieIsNotFound() {
        super("Film yoxdur!");
    }
}
