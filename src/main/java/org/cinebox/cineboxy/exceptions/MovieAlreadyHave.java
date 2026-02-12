package org.cinebox.cineboxy.exceptions;

public class MovieAlreadyHave extends RuntimeException {
    public MovieAlreadyHave() {
        super("Film hal hazırda sizdə mövcuddur!");
    }
}
