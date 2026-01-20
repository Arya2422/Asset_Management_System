package com.example.assetmanagementsystem.dto

import com.example.assetmanagementsystem.models.AssetType
import java.time.Instant
import java.time.LocalDate

data class AssetAssignmentHistoryResponse(

    val historyId: Long,

    val assetId: Long,
    val assetName: String,
    val assetType: AssetType,
    val assetDescription: String?,
    val specifications: String,

    val userId: Long,
    val userEmail: String,

    val assignDate: LocalDate,
    val returnDate: LocalDate,
    val recordedAt: Instant
)
