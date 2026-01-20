package com.example.assetmanagementsystem.service

import com.example.assetmanagementsystem.dto.AssetAssignRequest
import com.example.assetmanagementsystem.dto.AssetAssignmentHistoryResponse
import com.example.assetmanagementsystem.dto.AssetAssignmentResponse
import com.example.assetmanagementsystem.mappers.toResponse
import com.example.assetmanagementsystem.models.AssetAssignment
import com.example.assetmanagementsystem.models.AssetAssignmentHistory
import com.example.assetmanagementsystem.models.Role
import com.example.assetmanagementsystem.repository.AssetAssignmentHistoryRepository
import com.example.assetmanagementsystem.repository.AssetAssignmentRepository
import com.example.assetmanagementsystem.repository.AssetRepository
import com.example.assetmanagementsystem.repository.UserRepository
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import java.time.LocalDate
@Service
class AssetAssignmentService(
    private val assetRepo: AssetRepository,
    private val userRepo: UserRepository,
    private val assignmentRepo: AssetAssignmentRepository,
    private val historyRepo: AssetAssignmentHistoryRepository
) {

    fun getMyHistory(username: String): List<AssetAssignmentHistoryResponse> {
        val user = userRepo.findByUsername(username)
            ?: throw RuntimeException("User not found")

        return historyRepo.findByUserId(user.id!!)
            .map { it.toResponse() }
    }

    fun getAssetHistory(assetId: Long): List<AssetAssignmentHistoryResponse> {
        return historyRepo.findByAssetId(assetId)
            .map { it.toResponse() }
    }

    @Transactional
    fun assignAsset(req: AssetAssignRequest): AssetAssignmentResponse {

        val asset = assetRepo.findById(req.assetId)
            .orElseThrow { RuntimeException("Asset not found") }

        val user = userRepo.findById(req.userId)
            .orElseThrow { RuntimeException("User not found") }

        if (user.role != Role.EMPLOYEE) {
            throw IllegalArgumentException("Assets can only be assigned to EMPLOYEES")
        }

        val activeAssignment = assignmentRepo.findActiveAssignment(req.assetId)

        if (activeAssignment != null) {
            throw IllegalStateException("Asset is already assigned to another employee")
        }

        val assignment = assignmentRepo.save(
            AssetAssignment(
                asset = asset,
                user = user,
                assignDate = req.assignDate,
                returnDate = null
            )
        )

        return mapToResponse(assignment)
    }

    @Transactional
    fun unassignAsset(assetId: Long): AssetAssignmentResponse {

        val assignment = assignmentRepo.findActiveAssignment(assetId)
            ?: throw RuntimeException("Asset is not currently assigned")

        assignment.returnDate = LocalDate.now()

        /* ---- SAVE HISTORY ---- */
        historyRepo.save(
            AssetAssignmentHistory(
                assetId = assignment.asset.id!!,
                assetName = assignment.asset.assetName,
                assetType = assignment.asset.assetType,
                assetDescription = assignment.asset.assetDescription,
                specifications = assignment.asset.specifications,

                userId = assignment.user.id!!,
                userEmail = assignment.user.email,

                assignDate = assignment.assignDate,
                returnDate = assignment.returnDate!!
            )
        )

        return mapToResponse(assignment)
    }

    fun updateDates(
        assignmentId: Long,
        assignDate: LocalDate,
        returnDate: LocalDate?
    ): AssetAssignmentResponse {

        val assignment = assignmentRepo.findById(assignmentId)
            .orElseThrow { RuntimeException("Assignment not found") }

        assignment.assignDate = assignDate
        assignment.returnDate = returnDate

        return mapToResponse(assignmentRepo.save(assignment))
    }

    fun getMyAssets(username: String): List<AssetAssignmentResponse> {

        val user = userRepo.findByUsername(username)
            ?: throw RuntimeException("User not found")

        return assignmentRepo.findByUserId(user.id!!)
            .map { mapToResponse(it) }
    }



    private fun mapToResponse(a: AssetAssignment) =
        AssetAssignmentResponse(
            assignmentId = a.id!!,
            userEmail = a.user.email,
            assetId = a.asset.id!!,
            assetName = a.asset.assetName,
            assetType = a.asset.assetType,
            assetDescription = a.asset.assetDescription,
            specifications = a.asset.specifications,
            createdAt = a.asset.createdAt,
            assignDate = a.assignDate,
            returnDate = a.returnDate
        )
}
