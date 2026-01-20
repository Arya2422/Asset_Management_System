package com.example.assetmanagementsystem.controllers

import com.example.assetmanagementsystem.dto.*
import com.example.assetmanagementsystem.service.AssetAssignmentService
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.security.access.prepost.PreAuthorize
import org.springframework.security.core.Authentication
import org.springframework.web.bind.annotation.*
import java.time.LocalDate

@RestController
@RequestMapping("/asset-assignments")
class AssetAssignmentController(
    private val service: AssetAssignmentService
) {

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    fun assignAsset(
        @RequestBody req: AssetAssignRequest
    ): ResponseEntity<ApiResponse<AssetAssignmentResponse>> {

        val result = service.assignAsset(req)

        return ResponseEntity.status(HttpStatus.CREATED).body(
            ApiResponse(
                status = HttpStatus.CREATED.value(),
                message = "Asset assigned successfully",
                data = result
            )
        )
    }

    @PutMapping("/{id}/dates")
    @PreAuthorize("hasRole('ADMIN')")
    fun updateDates(
        @PathVariable id: Long,
        @RequestParam assignDate: LocalDate,
        @RequestParam(required = false) returnDate: LocalDate?
    ): ResponseEntity<ApiResponse<AssetAssignmentResponse>> {

        val result = service.updateDates(id, assignDate, returnDate)

        return ResponseEntity.ok(
            ApiResponse(
                status = HttpStatus.OK.value(),
                message = "Assignment dates updated successfully",
                data = result
            )
        )
    }

    @PutMapping("/unassign/{assetId}")
    @PreAuthorize("hasRole('ADMIN')")
    fun unassignAsset(
        @PathVariable assetId: Long
    ): ResponseEntity<ApiResponse<AssetAssignmentResponse>> {

        val result = service.unassignAsset(assetId)

        return ResponseEntity.ok(
            ApiResponse(
                status = 200,
                message = "Asset unassigned successfully",
                data = result
            )
        )
    }

    @GetMapping("/my")
    @PreAuthorize("hasRole('EMPLOYEE')")
    fun myHistory(authentication: Authentication)
            : ResponseEntity<ApiResponse<List<AssetAssignmentHistoryResponse>>> {

        val result = service.getMyHistory(authentication.name)

        return ResponseEntity.ok(
            ApiResponse(
                status = 200,
                message = "My asset history fetched",
                data = result
            )
        )
    }

    @GetMapping("/asset/{assetId}")
    @PreAuthorize("hasRole('ADMIN')")
    fun assetHistory(@PathVariable assetId: Long)
            : ResponseEntity<ApiResponse<List<AssetAssignmentHistoryResponse>>> {

        val result = service.getAssetHistory(assetId)

        return ResponseEntity.ok(
            ApiResponse(
                status = 200,
                message = "Asset history fetched",
                data = result
            )
        )
    }

    @GetMapping("/my-assets")
    @PreAuthorize("hasRole('EMPLOYEE')")
    fun myAssets(authentication: Authentication)
            : ResponseEntity<ApiResponse<List<AssetAssignmentResponse>>> {

        val result = service.getMyAssets(authentication.name)

        return ResponseEntity.ok(
            ApiResponse(
                status = 200,
                message = "My assets fetched successfully",
                data = result
            )
        )

}
}

