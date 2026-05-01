package tn.telecom.pfe.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tn.telecom.pfe.model.PasswordResetToken;
import tn.telecom.pfe.model.User;
import tn.telecom.pfe.repository.PasswordResetTokenRepository;
import tn.telecom.pfe.repository.UserRepository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class PasswordResetService {
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private PasswordResetTokenRepository tokenRepository;
    
    @Autowired
    private EmailService emailService;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    private static final int TOKEN_EXPIRY_MINUTES = 15;
    
    /**
     * Génère un token de réinitialisation et envoie l'email
     * Ne révèle pas si l'email existe ou non (sécurité)
     */
    @Transactional
    public void initiatePasswordReset(String email) {
        System.out.println("=================================================");
        System.out.println("DEMANDE DE RÉINITIALISATION DE MOT DE PASSE");
        System.out.println("Email reçu: " + email);
        System.out.println("=================================================");
        
        // Chercher l'utilisateur
        Optional<User> userOptional = userRepository.findByEmail(email);
        
        System.out.println("Utilisateur trouvé: " + userOptional.isPresent());
        
        // Si l'utilisateur existe, créer le token et envoyer l'email
        if (userOptional.isPresent()) {
            User user = userOptional.get();
            
            System.out.println("Utilisateur: " + user.getEmail());
            
            // Invalider tous les anciens tokens de cet utilisateur
            invalidateOldTokens(user.getId());
            
            // Générer un nouveau token UUID v4
            String token = UUID.randomUUID().toString();
            
            System.out.println("Token généré: " + token);
            
            // Créer l'entité token avec expiration de 15 minutes
            LocalDateTime expiryDate = LocalDateTime.now().plusMinutes(TOKEN_EXPIRY_MINUTES);
            PasswordResetToken resetToken = new PasswordResetToken(user.getId(), token, expiryDate);
            
            // Sauvegarder le token
            tokenRepository.save(resetToken);
            
            System.out.println("Token sauvegardé dans MongoDB");
            
            // Envoyer l'email
            emailService.sendPasswordResetEmail(user.getEmail(), token);
            
            System.out.println("Email envoyé (vérifier les logs EmailService)");
        } else {
            System.out.println("Utilisateur non trouvé - Aucun email envoyé (sécurité)");
        }
        
        System.out.println("=================================================");
        
        // Ne rien faire si l'utilisateur n'existe pas (sécurité)
        // Toujours retourner le même message pour ne pas révéler si l'email existe
    }
    
    /**
     * Vérifie si un token est valide
     */
    public boolean validateToken(String token) {
        Optional<PasswordResetToken> resetTokenOptional = tokenRepository.findByToken(token);
        
        if (resetTokenOptional.isEmpty()) {
            return false;
        }
        
        PasswordResetToken resetToken = resetTokenOptional.get();
        
        // Vérifier si le token est expiré
        if (resetToken.isExpired()) {
            return false;
        }
        
        // Vérifier si le token a déjà été utilisé
        if (resetToken.isUsed()) {
            return false;
        }
        
        return true;
    }
    
    /**
     * Réinitialise le mot de passe avec le token
     */
    @Transactional
    public void resetPassword(String token, String newPassword) {
        // Vérifier le token
        Optional<PasswordResetToken> resetTokenOptional = tokenRepository.findByToken(token);
        
        if (resetTokenOptional.isEmpty()) {
            throw new RuntimeException("Token invalide");
        }
        
        PasswordResetToken resetToken = resetTokenOptional.get();
        
        // Vérifier l'expiration
        if (resetToken.isExpired()) {
            throw new RuntimeException("Le token a expiré");
        }
        
        // Vérifier si déjà utilisé
        if (resetToken.isUsed()) {
            throw new RuntimeException("Le token a déjà été utilisé");
        }
        
        // Récupérer l'utilisateur
        Optional<User> userOptional = userRepository.findById(resetToken.getUserId());
        
        if (userOptional.isEmpty()) {
            throw new RuntimeException("Utilisateur introuvable");
        }
        
        User user = userOptional.get();
        
        // Hasher et mettre à jour le mot de passe
        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);
        
        // Marquer le token comme utilisé
        resetToken.setUsed(true);
        tokenRepository.save(resetToken);
        
        // Invalider tous les autres tokens de cet utilisateur
        invalidateOldTokens(user.getId());
    }
    
    /**
     * Invalide tous les anciens tokens d'un utilisateur
     */
    private void invalidateOldTokens(String userId) {
        List<PasswordResetToken> oldTokens = tokenRepository.findByUserId(userId);
        for (PasswordResetToken oldToken : oldTokens) {
            if (!oldToken.isUsed()) {
                oldToken.setUsed(true);
                tokenRepository.save(oldToken);
            }
        }
    }
}
