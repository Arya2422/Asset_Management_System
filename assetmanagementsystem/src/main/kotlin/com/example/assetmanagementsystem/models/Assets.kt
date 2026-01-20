package com.example.assetmanagementsystem.models

import jakarta.persistence.*
import java.time.Instant
@Entity
@Table(name = "Assets")
class Assets(

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    var id: Long? = null,

    @Column(nullable = false)
    var assetName: String = "",

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    var assetType: AssetType=AssetType.Laptops,

    @Column(length = 1000)
    var assetDescription: String? = null,

    @Column(columnDefinition = "TEXT", nullable = false)
    var specifications: String = "",

    @Column
    var imagePath: String? = null,

    @Column(nullable = false)
    val createdAt: Instant = Instant.now()
)
