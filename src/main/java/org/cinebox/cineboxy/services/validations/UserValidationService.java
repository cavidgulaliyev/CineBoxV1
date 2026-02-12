package org.cinebox.cineboxy.services.validations;

import lombok.RequiredArgsConstructor;
import org.cinebox.cineboxy.dao.repository.UsersRepository;
import org.cinebox.cineboxy.dto.requests.UsersRequests;
import org.cinebox.cineboxy.exceptions.UserAlreadyHave;
import org.springframework.stereotype.Service;

@RequiredArgsConstructor
@Service
public class UserValidationService implements ValidationsService {

    private final UsersRepository usersRepository;

    public void userValidation(UsersRequests requests) {
        if (usersRepository.existsByUsername(requests.getUsername())) {
            throw new UserAlreadyHave(requests.getUsername());
        }

        if (usersRepository.existsByEmail(requests.getEmail())) {
            throw new UserAlreadyHave(requests.getEmail());
        }
    }

}
