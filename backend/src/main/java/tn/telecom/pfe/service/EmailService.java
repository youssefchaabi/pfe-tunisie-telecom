package tn.telecom.pfe.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;

@Service
public class EmailService {
    
    private static final Logger logger = LoggerFactory.getLogger(EmailService.class);
    
    @Autowired(required = false)
    private JavaMailSender mailSender;
    
    @Value("${app.frontend.url:http://localhost:4200}")
    private String frontendUrl;
    
    @Value("${app.mail.from:noreply@tunisietelecom.tn}")
    private String mailFrom;
    
    @Value("${app.mail.from-name:Tunisie Telecom}")
    private String mailFromName;
    
    /**
     * Envoie un email de reinitialisation de mot de passe
     */
    public void sendPasswordResetEmail(String toEmail, String token) {
        String resetLink = frontendUrl + "/reset-password?token=" + token;
        
        String subject = "Reinitialisation de votre mot de passe - Tunisie Telecom";
        
        String htmlContent = buildEmailTemplate(resetLink);
        
        // Log pour le developpement
        logger.info("=================================================");
        logger.info("EMAIL DE REINITIALISATION DE MOT DE PASSE");
        logger.info("=================================================");
        logger.info("A: {}", toEmail);
        logger.info("Sujet: {}", subject);
        logger.info("Lien de reinitialisation: {}", resetLink);
        logger.info("Token: {}", token);
        logger.info("=================================================");
        
        // Envoyer l'email
        try {
            if (mailSender != null) {
                MimeMessage message = mailSender.createMimeMessage();
                MimeMessageHelper helper = new MimeMessageHelper(message, true);
                
                helper.setTo(toEmail);
                helper.setSubject(subject);
                helper.setText(htmlContent, true);
                helper.setFrom(mailFrom);
                
                mailSender.send(message);
                logger.info("Email envoye avec succes a: {}", toEmail);
            } else {
                logger.warn("JavaMailSender non configure - email non envoye");
            }
        } catch (MessagingException e) {
            logger.error("Erreur lors de l'envoi de l'email: {}", e.getMessage());
            throw new RuntimeException("Erreur lors de l'envoi de l'email: " + e.getMessage());
        }
    }
    
    private String buildEmailTemplate(String resetLink) {
        return "<html><head><meta charset=\"UTF-8\"><style>" +
                "body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }" +
                ".container { max-width: 600px; margin: 0 auto; padding: 20px; }" +
                ".header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }" +
                ".content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }" +
                ".button { display: inline-block; padding: 15px 30px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; text-decoration: none; border-radius: 5px; margin: 20px 0; }" +
                ".footer { text-align: center; margin-top: 20px; font-size: 12px; color: #666; }" +
                ".warning { background: #fff3cd; border-left: 4px solid #ffc107; padding: 15px; margin: 20px 0; }" +
                "</style></head><body>" +
                "<div class=\"container\">" +
                "<div class=\"header\"><h1>Reinitialisation de mot de passe</h1></div>" +
                "<div class=\"content\">" +
                "<p>Bonjour,</p>" +
                "<p>Vous avez demande la reinitialisation de votre mot de passe pour votre compte Tunisie Telecom.</p>" +
                "<p>Cliquez sur le bouton ci-dessous pour creer un nouveau mot de passe :</p>" +
                "<center><a href=\"" + resetLink + "\" class=\"button\">Reinitialiser mon mot de passe</a></center>" +
                "<div class=\"warning\">" +
                "<strong>Important :</strong>" +
                "<ul>" +
                "<li>Ce lien est valide pendant 15 minutes</li>" +
                "<li>Il ne peut etre utilise qu'une seule fois</li>" +
                "<li>Si vous n'avez pas demande cette reinitialisation, ignorez cet email</li>" +
                "</ul>" +
                "</div>" +
                "<p>Si le bouton ne fonctionne pas, copiez et collez ce lien dans votre navigateur :</p>" +
                "<p style=\"word-break: break-all; color: #667eea;\">" + resetLink + "</p>" +
                "</div>" +
                "<div class=\"footer\">" +
                "<p>© 2026 Tunisie Telecom. Tous droits reserves.</p>" +
                "<p>Cet email a ete envoye automatiquement, merci de ne pas y repondre.</p>" +
                "</div>" +
                "</div>" +
                "</body></html>";
    }
}
