package com.example.assetmanagementsystem.repository

import com.example.assetmanagementsystem.models.Assets
import org.springframework.data.jpa.repository.JpaRepository

interface AssetRepository : JpaRepository<Assets, Long>
