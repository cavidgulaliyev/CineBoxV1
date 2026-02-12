package org.cinebox.cineboxy.services;

import lombok.RequiredArgsConstructor;
import org.cinebox.cineboxy.dao.UserEntity;
import org.cinebox.cineboxy.dao.repository.UsersRepository;
import org.cinebox.cineboxy.dto.requests.LoginRequests;
import org.cinebox.cineboxy.dto.requests.UsersRequests;
import org.cinebox.cineboxy.dto.responses.UserResponses;
import org.cinebox.cineboxy.exceptions.UserIdIsNotFound;
import org.cinebox.cineboxy.exceptions.UserIsNotFound;
import org.cinebox.cineboxy.exceptions.WrongPassException;
import org.cinebox.cineboxy.services.validations.ValidationsService;
import org.modelmapper.ModelMapper;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;


@RequiredArgsConstructor
@Service
public class UserService {

    private final UsersRepository usersRepository;
    private final ModelMapper modelMapper;
    private final PasswordEncoder passwordEncoder;
    private final ValidationsService validationsService;

    public UserResponses addUser(UsersRequests requests) {
        validationsService.userValidation(requests);

        UserEntity user = modelMapper.map(requests, UserEntity.class);
        String hashedPass = passwordEncoder.encode(requests.getPasswordHash());
        user.setPasswordHash(hashedPass);
        user.setRole("USER");
        UserEntity savedUser = usersRepository.save(user);

        return modelMapper.map(savedUser, UserResponses.class);
    }

    public UserEntity userLogin(LoginRequests requests){
       UserEntity user = usersRepository.findByUsernameOrEmail(requests.getLogin(), requests.getLogin())
               .orElseThrow(()->new UserIsNotFound(requests.getLogin()));
        if(!passwordEncoder.matches(requests.getPassword(),user.getPasswordHash())){
            throw new WrongPassException();
        }

        return user;
    }

//    public UserEntity findByUsername(String username){
//
//        return usersRepository
//                 .findByUsername(username)
//                 .orElseThrow(()-> new UserIsNotFound(username));
//    }

    public UserEntity getInfo(Long id){
        return usersRepository
                .findById(id).orElseThrow(()->new UserIdIsNotFound(id));
    }

//    public UserEntity findByEmail(String email){
//        return usersRepository.findByEmail(email).orElseThrow(()->new UserIsNotFound(email));
//
//    }





}
