package org.cinebox.cineboxy.exceptions;

public class ReviewAlreadyHave extends RuntimeException {
    public ReviewAlreadyHave( ) {
        super("Bu filmə şərh yazmısınız! \nDəyişdirə bilərsiniz vəya silə bilərsiniz.");
    }
}
