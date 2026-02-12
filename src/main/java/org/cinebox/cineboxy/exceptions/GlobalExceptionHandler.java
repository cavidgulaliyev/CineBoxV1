package org.cinebox.cineboxy.exceptions;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(UserIsNotFound.class)
    public ResponseEntity<?> handleUserNotFound(UserIsNotFound ex) {

        Map<String, Object> error = new HashMap<>();
        error.put("message", ex.getMessage());
        error.put("status", 404);
        error.put("timestamp", LocalDateTime.now());

        return ResponseEntity.status(404).body(error);
    }

    @ExceptionHandler(MovieAlreadyHave.class)
    public ResponseEntity<?> handleMovieAlreadyHave(MovieAlreadyHave ex) {
        Map<String, Object> error = new HashMap<>();
        error.put("message", ex.getMessage());
        error.put("status", 409);
        error.put("timestamp", LocalDateTime.now());

        return ResponseEntity.status(409).body(error);
    }

    @ExceptionHandler({IllegalAccessException.class, NullPointerException.class})
    public ResponseEntity<?> handleCommonExceptions(RuntimeException ex) {

        return ResponseEntity.badRequest()
                .body(Map.of("error", ex.getMessage()));
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<?> handleAll(Exception ex) {
        return ResponseEntity.status(500).body(
                Map.of("message", "Internal server error", "error", ex.getMessage())
        );
    }


    @ExceptionHandler(UserAlreadyHave.class)
    public ResponseEntity<?> handleUserAlreadyHave(UserAlreadyHave ex) {

        return ResponseEntity.status(409)
                .body(Map.of("error", ex.getMessage()));
    }


    @ExceptionHandler(MovieIsNotFound.class)
    public ResponseEntity<?> handleMovieNotFound(MovieIsNotFound ex) {
        Map<String, Object> error = new HashMap<>();
        error.put("message", ex.getMessage());
        error.put("status", 404);
        error.put("timestamp", LocalDateTime.now());
        return ResponseEntity.status(404).body(error);
    }

    @ExceptionHandler(ReviewAlreadyHave.class)
    public ResponseEntity<?> handleReviewAlreadyHave(ReviewAlreadyHave ex) {
        Map<String, Object> error = new HashMap<>();
        error.put("message", ex.getMessage());
        error.put("status", 409);
        error.put("timestamp", LocalDateTime.now());
        return ResponseEntity.status(409).body(error);
    }

    @ExceptionHandler(ReviewIsNotFound.class)
    public ResponseEntity<?> handleReviewNotFound(ReviewIsNotFound ex) {
        Map<String, Object> error = new HashMap<>();
        error.put("message", ex.getMessage());
        error.put("status", 404);
        error.put("timestamp", LocalDateTime.now());
        return ResponseEntity.status(404).body(error);
    }

    @ExceptionHandler(UserIdIsNotFound.class)
    public ResponseEntity<?> handleUserIdNotFound(UserIdIsNotFound ex) {
        Map<String, Object> error = new HashMap<>();
        error.put("message", ex.getMessage());
        error.put("status", 404);
        error.put("timestamp", LocalDateTime.now());
        return ResponseEntity.status(404).body(error);
    }

    @ExceptionHandler(WrongPassException.class)
    public ResponseEntity<?> handleWrongPassword(WrongPassException ex) {
        Map<String, Object> error = new HashMap<>();
        error.put("message", ex.getMessage());
        error.put("status", 401);
        error.put("timestamp", LocalDateTime.now());
        return ResponseEntity.status(401).body(error);
    }
}