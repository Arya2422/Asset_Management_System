package com.example.assetmanagementsystem.dto

import com.example.assetmanagementsystem.models.AssetType
import java.time.Instant
import java.time.LocalDate

data class AssetAssignmentResponse(
    val assignmentId: Long,
    val userEmail: String,

    val assetId: Long,
    val assetName: String,
    val assetType: AssetType,
    val assetDescription: String?,
    val specifications: String,
    val createdAt: Instant,

    val assignDate: LocalDate,
    val returnDate: LocalDate?
)
