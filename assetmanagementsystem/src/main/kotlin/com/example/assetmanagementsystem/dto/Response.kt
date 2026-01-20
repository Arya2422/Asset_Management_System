package com.example.assetmanagementsystem.dto

data class ApiResponse<T>(
    val status: Int,
    val message: String,
    val data: T? = null )
