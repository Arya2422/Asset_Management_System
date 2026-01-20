package com.example.assetmanagementsystem.controllers

import com.example.assetmanagementsystem.dto.ApiResponse
import com.example.assetmanagementsystem.models.Users
import com.example.assetmanagementsystem.service.UsersService
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.security.core.Authentication
import org.springframework.web.bind.annotation.*

@RestController
@RequestMapping("/api/users")
class UsersController(private val usersService: UsersService) {

    @GetMapping
    fun getAllUsers(): ResponseEntity<ApiResponse<List<Users>>> {
        val users = usersService.getAllUsers()
        return ResponseEntity.ok(
            ApiResponse(
                status = HttpStatus.OK.value(),
                message = "Users fetched successfully",
                data = users
            )
        )
    }

    @GetMapping("/{id}")
    fun getUserById(@PathVariable id: Long): ResponseEntity<ApiResponse<Users>> {
        val user = usersService.getUserById(id)
            ?: return ResponseEntity.status(HttpStatus.NOT_FOUND).body(
                ApiResponse(
                    status = HttpStatus.NOT_FOUND.value(),
                    message = "User not found with id $id"
                )
            )

        return ResponseEntity.ok(
            ApiResponse(
                status = HttpStatus.OK.value(),
                message = "User fetched successfully",
                data = user
            )
        )
    }

    @PostMapping
    fun createUser(@RequestBody user: Users): ResponseEntity<ApiResponse<Users>> {
        val savedUser = usersService.createUser(user)

        return ResponseEntity.status(HttpStatus.CREATED).body(
            ApiResponse(
                status = HttpStatus.CREATED.value(),
                message = "User created successfully",
                data = savedUser
            )
        )
    }

    @PutMapping("/{id}")
    fun updateUser(
        @PathVariable id: Long,
        @RequestBody user: Users
    ): ResponseEntity<ApiResponse<Users>> {
        val updatedUser = usersService.updateUser(id, user)
            ?: return ResponseEntity.status(HttpStatus.NOT_FOUND).body(
                ApiResponse(
                    status = HttpStatus.NOT_FOUND.value(),
                    message = "User not found with id $id"
                )
            )

        return ResponseEntity.ok(
            ApiResponse(
                status = HttpStatus.OK.value(),
                message = "User updated successfully",
                data = updatedUser
            )
        )
    }

    @GetMapping("/me")
    fun getCurrentUser(authentication: Authentication): ResponseEntity<ApiResponse<Users>> {

        val username = authentication.name   // comes from JWT subject

        val user = usersService.getUserByUsername(username)
            ?: return ResponseEntity.status(HttpStatus.NOT_FOUND).body(
                ApiResponse(
                    status = HttpStatus.NOT_FOUND.value(),
                    message = "User not found"
                )
            )

        return ResponseEntity.ok(
            ApiResponse(
                status = HttpStatus.OK.value(),
                message = "User fetched successfully",
                data = user
            )
        )
    }


    @DeleteMapping("/{id}")
    fun deleteUser(@PathVariable id: Long): ResponseEntity<ApiResponse<Void>> {
        return if (usersService.deleteUser(id)) {
            ResponseEntity.ok(
                ApiResponse(
                    status = HttpStatus.OK.value(),
                    message = "User deleted successfully"
                )
            )
        } else {
            ResponseEntity.status(HttpStatus.NOT_FOUND).body(
                ApiResponse(
                    status = HttpStatus.NOT_FOUND.value(),
                    message = "User not found with id $id"
                )
            )
        }
    }
}
