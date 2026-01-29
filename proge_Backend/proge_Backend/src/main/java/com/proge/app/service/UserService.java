package com.proge.app.service;
import com.proge.app.entity.User;
import com.proge.app.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UserService {
    @Autowired
    private UserRepository userRepository;

    public User registerUser(User user) {
        return userRepository.save(user);
    }

    public User loginUser(String username, String password) {
        // Very simple login logic (In production use Security/JWT)
        User user = (User) userRepository.findByUsername(username).orElse(null);
        if(user != null && user.getPassword().equals(password)) {
            return user;
        }
        return null;
    }
}