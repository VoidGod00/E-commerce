package com.proge.app.repository;
import com.proge.app.entity.User;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.Optional;

public interface UserRepository extends MongoRepository<User, String> {
    Optional<org.apache.catalina.User> findByUsername(String username);
}