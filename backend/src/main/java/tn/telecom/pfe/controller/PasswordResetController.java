package tn.telecom.pfe.controller;

import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import tn.telecom.pfe.dto.ForgotPasswordRequest;
import tn.telecom.pfe.dto.ResetPasswordRequest;
import tn.telecom.pfe.service.PasswordResetService;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping({"/api/auth", "/auth"})
@CrossOrigin(origins = "http://localhost:4200")
public class PasswordResetController {
    
    @Autowired
    private PasswordResetService passwordResetService;
    
    /**
     * Endpoint pour demander la réinitialisation du mot de passe
     * POST /api/auth/forgot-password
     */
    @PostMapping("/forgot-password")
    public ResponseEntity<Map<String, String>> forgotPassword(
            @Valid @RequestBody ForgotPasswordRequest request) {
        
        System.out.println("=================================================");
        System.out.println("ENDPOINT /api/auth/forgot-password appelé");
        System.out.println("Email reçu: " + request.getEmail());
        System.out.println("=================================================");
        
        try {
            // Initier la réinitialisation (génère token + envoie email)
            passwordResetService.initiatePasswordReset(request.getEmail());
            
            // Toujours retourner le même message (sécurité)
            Map<String, String> response = new HashMap<>();
            response.put("message", "Si cet email existe dans notre système, vous recevrez un lien de réinitialisation dans quelques instants.");
            
            System.out.println("Réponse envoyée au frontend");
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            System.err.println("ERREUR: " + e.getMessage());
            e.printStackTrace();
            
            Map<String, String> response = new HashMap<>();
            response.put("message", "Si cet email existe dans notre système, vous recevrez un lien de réinitialisation dans quelques instants.");
            return ResponseEntity.ok(response);
        }
    }
    
    /**
     * Endpoint pour valider un token
     * GET /api/auth/validate-reset-token?token=xxx
     */
    @GetMapping("/validate-reset-token")
    public ResponseEntity<Map<String, Object>> validateResetToken(
            @RequestParam String token) {
        
        Map<String, Object> response = new HashMap<>();
        
        boolean isValid = passwordResetService.validateToken(token);
        
        response.put("valid", isValid);
        
        if (isValid) {
            response.put("message", "Token valide");
        } else {
            response.put("message", "Token invalide ou expiré");
        }
        
        return ResponseEntity.ok(response);
    }
    
    /**
     * Endpoint pour réinitialiser le mot de passe
     * POST /api/auth/reset-password
     */
    @PostMapping("/reset-password")
    public ResponseEntity<Map<String, String>> resetPassword(
            @Valid @RequestBody ResetPasswordRequest request) {
        
        try {
            // Réinitialiser le mot de passe
            passwordResetService.resetPassword(request.getToken(), request.getNewPassword());
            
            Map<String, String> response = new HashMap<>();
            response.put("message", "Votre mot de passe a été réinitialisé avec succès. Vous pouvez maintenant vous connecter.");
            
            return ResponseEntity.ok(response);
            
        } catch (RuntimeException e) {
            Map<String, String> response = new HashMap<>();
            response.put("error", e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }
}
