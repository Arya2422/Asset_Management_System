package com.example.assetmanagementsystem.service

import com.example.assetmanagementsystem.models.Users
import com.example.assetmanagementsystem.repository.UserRepository
import org.springframework.security.crypto.password.PasswordEncoder
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional


@Service
class UsersService(
    private val userRepository: UserRepository,
    private val passwordEncoder: PasswordEncoder
) {

    fun getAllUsers(): List<Users> = userRepository.findAll()

    fun getUserById(id: Long): Users? =
        userRepository.findById(id).orElse(null)

    fun getUserByUsername(username: String): Users? =
        userRepository.findByUsername(username)

    fun createUser(user: Users): Users {

        if (userRepository.existsByEmail(user.email)) {
            throw IllegalArgumentException("Email already exists.Use another E-mail")
        }

        if (userRepository.existsByUsername(user.username)) {
            throw IllegalArgumentException("Username already exists.Use another User")
        }

        user.password = passwordEncoder.encode(user.password).toString()
        return userRepository.save(user)
    }

    @Transactional
    fun updateUser(id: Long, updatedUser: Users): Users? {
        val user = userRepository.findById(id).orElse(null) ?: return null

        if (
            updatedUser.email != user.email &&
            userRepository.existsByEmail(updatedUser.email)
        ) {
            throw IllegalArgumentException("Email already exists")
        }

        if (
            updatedUser.username != user.username &&
            userRepository.existsByUsername(updatedUser.username)
        ) {
            throw IllegalArgumentException("Username already exists")
        }

        user.username = updatedUser.username
        user.firstName = updatedUser.firstName
        user.lastName = updatedUser.lastName
        user.email = updatedUser.email

        if (updatedUser.password.isNotBlank()) {
            user.password = passwordEncoder.encode(updatedUser.password).toString()
        }

        user.role = updatedUser.role

        return user
    }

    fun deleteUser(id: Long): Boolean =
        if (userRepository.existsById(id)) {
            userRepository.deleteById(id)
            true
        } else false
}
