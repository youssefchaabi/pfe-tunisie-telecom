package tn.telecom.pfe.service;

import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import tn.telecom.pfe.dto.ChangePasswordRequest;
import tn.telecom.pfe.dto.UpdateProfileRequest;
import tn.telecom.pfe.dto.UserResponse;
import tn.telecom.pfe.exception.EmailAlreadyExistsException;
import tn.telecom.pfe.exception.InvalidPasswordException;
import tn.telecom.pfe.model.User;
import tn.telecom.pfe.repository.UserRepository;

@Service
@RequiredArgsConstructor
public class UserService {
    
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    
    public UserResponse getUserProfile(User user) {
        return mapToUserResponse(user);
    }
    
    public UserResponse updateProfile(User user, UpdateProfileRequest request) {
        // Vérifier si l'email est déjà utilisé par un autre utilisateur
        if (!user.getEmail().equals(request.getEmail()) && 
            userRepository.existsByEmail(request.getEmail())) {
            throw new EmailAlreadyExistsException("Cet email est déjà utilisé");
        }
        
        user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());
        user.setEmail(request.getEmail());
        user.setPhone(request.getPhone());
        
        User updatedUser = userRepository.save(user);
        return mapToUserResponse(updatedUser);
    }
    
    public void changePassword(User user, ChangePasswordRequest request) {
        // Vérifier que le nouveau mot de passe et la confirmation correspondent
        if (!request.getNewPassword().equals(request.getConfirmPassword())) {
            throw new InvalidPasswordException("Les mots de passe ne correspondent pas");
        }
        
        // Vérifier que l'ancien mot de passe est correct
        if (!passwordEncoder.matches(request.getCurrentPassword(), user.getPassword())) {
            throw new InvalidPasswordException("L'ancien mot de passe est incorrect");
        }
        
        // Vérifier que le nouveau mot de passe est différent de l'ancien
        if (passwordEncoder.matches(request.getNewPassword(), user.getPassword())) {
            throw new InvalidPasswordException("Le nouveau mot de passe doit être différent de l'ancien");
        }
        
        // Changer le mot de passe
        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(user);
    }
    
    private UserResponse mapToUserResponse(User user) {
        return UserResponse.builder()
                .id(user.getId())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .email(user.getEmail())
                .phone(user.getPhone())
                .role(user.getRole())
                .build();
    }
}
