package org.cinebox.cineboxy.configuration;

import lombok.RequiredArgsConstructor;
import org.cinebox.cineboxy.security.jwt.JwtAuthenticationEntryPoint;
import org.cinebox.cineboxy.security.jwt.JwtAuthenticationFilter;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;

@EnableWebSecurity
@RequiredArgsConstructor
@Configuration
public class SecurityConfig {

    private final JwtAuthenticationEntryPoint jwtAuthenticationEntryPoint;
    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                // CORS aktif et
                .cors(cors -> cors.configurationSource(corsConfigurationSource()))
                
                // CSRF kapat (JWT kullanıyoruz)
                .csrf(AbstractHttpConfigurer::disable)
                
                // Stateless session
                .sessionManagement(session -> 
                    session.sessionCreationPolicy(SessionCreationPolicy.STATELESS)
                )
                
                // Endpoint yetkilendirme
                .authorizeHttpRequests(auth -> auth
                    // Public endpoints
                    .requestMatchers("/auth/**").permitAll()
                    .requestMatchers("/movies/**").permitAll()
                    
                    // Static resources (Frontend)
                    .requestMatchers("/", "/index.html", "/css/**", "/js/**", "/images/**").permitAll()
                    
                    // Swagger
                    .requestMatchers("/swagger-ui/**", "/swagger-ui.html", "/v3/api-docs/**", "/api-docs/**").permitAll()
                    
                    // Admin
                    .requestMatchers("/admin/**").hasAuthority("ADMIN")
                    
                    // Diğer her şey için auth gerekli
                    .anyRequest().authenticated()
                )
                
                // JWT entry point
                .exceptionHandling(ex -> ex
                    .authenticationEntryPoint(jwtAuthenticationEntryPoint)
                )
                
                // JWT filter ekle
                .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();

        // İzin verilen origin'ler
        configuration.setAllowedOrigins(List.of(
            "http://localhost:3000",    // React
            "http://localhost:5173",    // Vite
            "http://localhost:5500",    // Live Server
            "http://127.0.0.1:5500",    // Live Server
            "http://localhost:8080"     // Self
        ));

        // İzin verilen metodlar
        configuration.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));

        // İzin verilen header'lar
        configuration.setAllowedHeaders(List.of("*"));
        
        // Credentials
        configuration.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);

        return source;
    }
}
