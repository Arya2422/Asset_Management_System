package com.example.assetmanagementsystem.dto

import java.time.LocalDate

data class AssetAssignRequest(
    val assetId: Long,
    val userId: Long,
    val assignDate: LocalDate,
    val returnDate: LocalDate?
)
