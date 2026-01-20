package com.example.assetmanagementsystem.exception

import com.example.assetmanagementsystem.dto.ApiResponse
import org.springframework.dao.DataIntegrityViolationException
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.ExceptionHandler
import org.springframework.web.bind.annotation.RestControllerAdvice

@RestControllerAdvice
class GlobalExceptionHandler {

    // For custom validation errors (email/username exists)
    @ExceptionHandler(IllegalArgumentException::class)
    fun handleIllegalArgumentException(
        ex: IllegalArgumentException
    ): ResponseEntity<ApiResponse<Void>> {

        return ResponseEntity.status(HttpStatus.CONFLICT).body(
            ApiResponse(
                status = HttpStatus.CONFLICT.value(),
                message = ex.message ?: "Conflict occurred"
            )
        )
    }
    @ExceptionHandler(DataIntegrityViolationException::class)
    fun handleDataIntegrityViolation(
        ex: DataIntegrityViolationException
    ): ResponseEntity<ApiResponse<Void>> {

        val message = when {
            ex.message?.contains("email", ignoreCase = true) == true ->
                "Email already exists"

            ex.message?.contains("username", ignoreCase = true) == true ->
                "Username already exists"

            else -> "Duplicate value not allowed"
        }

        return ResponseEntity.status(HttpStatus.CONFLICT).body(
            ApiResponse(
                status = HttpStatus.CONFLICT.value(),
                message = message
            )
        )
    }

    // Fallback for unexpected errors
    @ExceptionHandler(Exception::class)
    fun handleGenericException(
        ex: Exception
    ): ResponseEntity<ApiResponse<Void>> {

        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(
            ApiResponse(
                status = HttpStatus.INTERNAL_SERVER_ERROR.value(),
                message = "Internal server error"
            )
        )
    }
}
