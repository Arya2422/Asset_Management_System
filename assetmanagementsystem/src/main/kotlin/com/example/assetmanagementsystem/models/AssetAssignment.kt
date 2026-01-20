package com.example.assetmanagementsystem.models

import jakarta.persistence.*
import java.time.LocalDate

@Entity
@Table(name = "asset_assignments")
class AssetAssignment(

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    var id: Long? = null,

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "asset_id", nullable = false)
    var asset: Assets,

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    var user: Users,

    @Column(nullable = false)
    var assignDate: LocalDate,

    @Column
    var returnDate: LocalDate? = null
)
//{
//    constructor():this(
//        null,
//        Assets(),
//        Users(),
//        LocalDate.now(),
//        null
//    )
//
//}
