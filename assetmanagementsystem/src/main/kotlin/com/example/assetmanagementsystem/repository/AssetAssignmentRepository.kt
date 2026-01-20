package com.example.assetmanagementsystem.repository

import com.example.assetmanagementsystem.models.AssetAssignment
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.data.jpa.repository.Query
import org.springframework.data.repository.query.Param

interface AssetAssignmentRepository : JpaRepository<AssetAssignment, Long> {

    fun findByUserId(userId: Long): List<AssetAssignment>

    @Query("""
        SELECT a FROM AssetAssignment a
        WHERE a.asset.id = :assetId
        AND a.returnDate IS NULL
    """)
    fun findActiveAssignment(
        @Param("assetId") assetId: Long
    ): AssetAssignment?
}
