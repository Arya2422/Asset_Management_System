package com.example.assetmanagementsystem.repository

import com.example.assetmanagementsystem.models.AssetAssignmentHistory
import org.springframework.data.jpa.repository.JpaRepository

interface AssetAssignmentHistoryRepository :
    JpaRepository<AssetAssignmentHistory, Long> {

    fun findByUserId(userId: Long): List<AssetAssignmentHistory>
    fun findByAssetId(assetId: Long): List<AssetAssignmentHistory>
}
