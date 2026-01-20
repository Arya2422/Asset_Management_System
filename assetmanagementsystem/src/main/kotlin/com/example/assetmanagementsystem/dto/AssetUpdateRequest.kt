package com.example.assetmanagementsystem.dto

import com.example.assetmanagementsystem.models.AssetType

data class AssetUpdateRequest(
    val assetName: String? = null,
    val assetType: AssetType? = null,
    val assetDescription: String? = null,
    val specifications: Map<String, String>? = null
)
