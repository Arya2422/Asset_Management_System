package com.example.assetmanagementsystem.models

import jakarta.persistence.*
import java.time.Instant
import java.time.LocalDate

@Entity
@Table(name = "asset_assignment_history")
class AssetAssignmentHistory(

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    var id: Long? = null,

    /* ---- ASSET SNAPSHOT ---- */
    @Column(nullable = false)
    var assetId: Long,

    @Column(nullable = false)
    var assetName: String,

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    var assetType: AssetType,

    @Column(length = 1000)
    var assetDescription: String? = null,

    @Column(columnDefinition = "TEXT")
    var specifications: String,

    /* ---- USER SNAPSHOT ---- */
    @Column(nullable = false)
    var userId: Long,

    @Column(nullable = false)
    var userEmail: String,

    /* ---- ASSIGNMENT INFO ---- */
    @Column(nullable = false)
    var assignDate: LocalDate,

    @Column(nullable = false)
    var returnDate: LocalDate,

    @Column(nullable = false)
    val recordedAt: Instant = Instant.now()
)
