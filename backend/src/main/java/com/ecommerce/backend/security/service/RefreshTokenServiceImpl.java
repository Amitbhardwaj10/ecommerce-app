package com.ecommerce.backend.security.service;

import com.ecommerce.backend.security.dto.response.LoginResponse;
import com.ecommerce.backend.security.entity.RefreshToken;
import com.ecommerce.backend.entity.User;
import com.ecommerce.backend.security.repository.RefreshTokenRepository;
import com.ecommerce.backend.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.time.temporal.ChronoUnit;

@Service
public class RefreshTokenServiceImpl implements RefreshTokenService {

    private final RefreshTokenRepository refreshTokenRepository;

    private final JwtService jwtService;

    private final UserRepository userRepository;

    public RefreshTokenServiceImpl(RefreshTokenRepository refreshTokenRepository, JwtService jwtService, UserRepository userRepository) {
        this.refreshTokenRepository = refreshTokenRepository;
        this.jwtService = jwtService;
        this.userRepository = userRepository;
    }

    @Override
    public void saveToken(String refresh_token, User user) {
        try {
            Instant tokenExpiration = jwtService.extractExpiration(refresh_token);

            RefreshToken refreshToken = RefreshToken.builder()
                    .token(refresh_token)
                    .user(user)
                    .expiryDate(tokenExpiration)
                    .build();

            refreshTokenRepository.save(refreshToken);
        } catch (Exception e) {
            throw new RuntimeException("Failed to save refresh token", e);
        }
    }

    public void issueNewRefreshToken(String refreshToken) {

    }

    @Override
    public LoginResponse generateAccessTokenAndRotateRefreshToken(String refreshTokenFromCookie) {

        RefreshToken refreshToken = refreshTokenRepository.findByToken(refreshTokenFromCookie).orElseThrow(() -> new RuntimeException("Invalid refresh token"));
        if (refreshToken.getExpiryDate().isBefore(Instant.now())) {
            refreshTokenRepository.delete(refreshToken);
            throw new RuntimeException("Refresh token expired");
        }
        if (!jwtService.isRefreshTokenValid(refreshTokenFromCookie)) {
            refreshTokenRepository.delete(refreshToken);
            throw new RuntimeException("Invalid refresh token");
        }
        var user = refreshToken.getUser();
        refreshTokenRepository.delete(refreshToken);
        String newRefreshToken = jwtService.generateRefreshToken(user);
        RefreshToken newToken = RefreshToken.builder()
                .token(newRefreshToken)
                .user(user)
                .expiryDate(Instant.now().plus(30, ChronoUnit.DAYS))
                .build();

        refreshTokenRepository.save(newToken);
       String newAccessToken =  jwtService.generateAccessToken(user);
        return LoginResponse.builder()
                .access_token(newAccessToken)
                .refresh_token(newRefreshToken)
                .build();
    }
}
