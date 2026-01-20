package com.example.assetmanagementsystem.service

import com.example.assetmanagementsystem.dto.AssetRequest
import com.example.assetmanagementsystem.dto.AssetUpdateRequest
import com.example.assetmanagementsystem.models.Assets
import com.example.assetmanagementsystem.repository.AssetRepository
import com.fasterxml.jackson.databind.ObjectMapper
import org.springframework.data.domain.Page
import org.springframework.data.domain.Pageable
import org.springframework.stereotype.Service
import org.springframework.web.multipart.MultipartFile
import java.nio.file.Files
import java.nio.file.Path
import java.nio.file.Paths
import java.nio.file.StandardCopyOption
import java.util.*

@Service
class AssetService(
    private val repo: AssetRepository,
    private val objectMapper: ObjectMapper
) {

    private val uploadDir: Path = Paths.get("uploads/assets")

    init {
        Files.createDirectories(uploadDir)
    }

    fun create(req: AssetRequest, image: MultipartFile?): Assets {
        val imagePath = image?.let { saveImage(it) }

        val asset = Assets(
            assetName = req.assetName,
            assetType = req.assetType,
            assetDescription = req.assetDescription,
            specifications = objectMapper.writeValueAsString(req.specifications),
            imagePath = imagePath
        )

        return repo.save(asset)
    }

    fun update(id: Long, req: AssetUpdateRequest, image: MultipartFile?): Assets {
        val existing = repo.findById(id)
            .orElseThrow { RuntimeException("Asset not found") }

        image?.let {
            deleteImage(existing.imagePath)
            existing.imagePath = saveImage(it)
        }

        req.assetName?.let { existing.assetName = it }
        req.assetType?.let { existing.assetType = it }
        req.assetDescription?.let { existing.assetDescription = it }
        req.specifications?.let {
            existing.specifications = objectMapper.writeValueAsString(it)
        }

        return repo.save(existing)
    }
    fun getAll(pageable: Pageable): Page<Assets> =
        repo.findAll(pageable)

    fun findById(id: Long): Assets =
        repo.findById(id).orElseThrow { RuntimeException("Asset not found") }


    fun delete(id: Long) {
        val asset = findById(id)
        deleteImage(asset.imagePath)
        repo.delete(asset)
    }

    private fun saveImage(file: MultipartFile): String {
        val fileName = "${UUID.randomUUID()}_${file.originalFilename}"
        val path = uploadDir.resolve(fileName)
        Files.copy(file.inputStream, path, StandardCopyOption.REPLACE_EXISTING)
        return path.toString()
    }

    private fun deleteImage(path: String?) {
        path?.let { Files.deleteIfExists(Paths.get(it)) }
    }
}
