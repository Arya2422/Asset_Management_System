package com.example.assetmanagementsystem.mappers

import com.example.assetmanagementsystem.dto.AssetAssignmentHistoryResponse
import com.example.assetmanagementsystem.models.AssetAssignmentHistory

fun AssetAssignmentHistory.toResponse() =
    AssetAssignmentHistoryResponse(
        historyId = id!!,
        assetId = assetId,
        assetName = assetName,
        assetType = assetType,
        assetDescription = assetDescription,
        specifications = specifications,
        userId = userId,
        userEmail = userEmail,
        assignDate = assignDate,
        returnDate = returnDate,
        recordedAt = recordedAt
    )
