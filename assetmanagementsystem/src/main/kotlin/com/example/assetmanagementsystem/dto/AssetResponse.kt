package com.example.assetmanagementsystem.dto

import com.example.assetmanagementsystem.models.AssetType
import java.time.Instant

data class AssetResponse(
    val id: Long,
    val assetName: String,
    val assetType: AssetType,
    val assetDescription: String?,
    val specifications: Map<String, Any>,
    val createdAt: Instant
)

//{
//    companion object {
//        fun from(asset: Assets, mapper: ObjectMapper): AssetResponse =
//            AssetResponse(
//                id = asset.id!!,
//                assetName = asset.assetName,
//                assetType = asset.assetType,
//                assetDescription = asset.assetDescription,
//                specifications = mapper.readValue(
//                    asset.specifications,
//                    object : TypeReference<Map<String, Any>>() {}
//                ),
//                createdAt = asset.createdAt
//            )
//    }
//}
