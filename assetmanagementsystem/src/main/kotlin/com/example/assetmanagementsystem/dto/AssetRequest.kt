package com.example.assetmanagementsystem.dto

import com.example.assetmanagementsystem.models.AssetType
import jakarta.validation.constraints.NotBlank
import jakarta.validation.constraints.NotNull

data class AssetRequest(

    @field:NotBlank
    val assetName: String,

    @field:NotNull
    val assetType: AssetType,

    val assetDescription: String?,

    val specifications: Map<String, String>

)
