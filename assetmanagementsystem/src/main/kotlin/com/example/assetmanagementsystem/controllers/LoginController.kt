package com.example.assetmanagementsystem.controllers

import com.example.assetmanagementsystem.dto.*
import com.example.assetmanagementsystem.service.LoginService

import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*

@RestController
@RequestMapping("/api/auth")
class AuthController(private val authService: LoginService) {

    @PostMapping("/login")
    fun login(@RequestBody request: LoginRequest): ResponseEntity<ApiResponse<LoginResponse>> {
        return try {
            val token = authService.login(request)
            ResponseEntity.ok(
                ApiResponse(
                    status = HttpStatus.OK.value(),
                    message = "Login successful",
                    data = LoginResponse(token)
                )
            )
        } catch (ex: RuntimeException) {
            ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(
                ApiResponse(
                    status = HttpStatus.UNAUTHORIZED.value(),
                    message = ex.message ?: "Authentication failed"
                )
            )
        }
    }
}
