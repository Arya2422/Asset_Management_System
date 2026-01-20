package com.example.assetmanagementsystem.service

import com.example.assetmanagementsystem.dto.LoginRequest
import com.example.assetmanagementsystem.security.JwtUtil
import com.example.assetmanagementsystem.repository.UserRepository
import org.springframework.security.crypto.password.PasswordEncoder
import org.springframework.stereotype.Service

@Service
class LoginService(
    private val userRepository: UserRepository,
    private val jwtUtil: JwtUtil,
    private val passwordEncoder: PasswordEncoder
) {

    fun login(request: LoginRequest): String {
        val user = userRepository.findByUsername(request.username)
            ?: throw RuntimeException("User not created")

        if (!passwordEncoder.matches(request.password, user.password)) {
            throw RuntimeException("Invalid credentials")
        }

        return jwtUtil.generateToken(user.username, user.role.name)
    }

}
