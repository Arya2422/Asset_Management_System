package com.example.assetmanagementsystem.repository

import com.example.assetmanagementsystem.models.Users
import org.springframework.data.jpa.repository.JpaRepository

interface UserRepository : JpaRepository<Users, Long> {

    fun findByUsername(username: String): Users?

    fun existsByEmail(email: String): Boolean
    fun existsByUsername(username: String): Boolean
}
