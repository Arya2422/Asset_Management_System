package com.example.assetmanagementsystem.controllers

import com.example.assetmanagementsystem.dto.ApiResponse
import com.example.assetmanagementsystem.dto.AssetRequest
import com.example.assetmanagementsystem.dto.AssetUpdateRequest
import com.example.assetmanagementsystem.models.AssetType
import com.example.assetmanagementsystem.models.Assets
import com.example.assetmanagementsystem.service.AssetService
import com.fasterxml.jackson.databind.ObjectMapper
import org.springframework.data.domain.PageRequest
import org.springframework.http.*
import org.springframework.security.access.prepost.PreAuthorize
import org.springframework.web.bind.annotation.*
import org.springframework.web.multipart.MultipartFile
import java.io.File
import java.nio.file.Files

@RestController
@RequestMapping("/api/assets")
class AssetController(
    private val service: AssetService,
    private val objectMapper: ObjectMapper
) {

    @PostMapping(consumes = [MediaType.MULTIPART_FORM_DATA_VALUE])
    @PreAuthorize("hasRole('ADMIN')")
    fun create(
        @RequestPart("data") data: String,
        @RequestPart("image", required = false) image: MultipartFile?
    ): ResponseEntity<ApiResponse<Assets>> {

        val req = objectMapper.readValue(data, AssetRequest::class.java)
        val asset = service.create(req, image)

        return ResponseEntity.status(HttpStatus.CREATED).body(
            ApiResponse(
                status = HttpStatus.CREATED.value(),
                message = "Asset created successfully",
                data = asset
            )
        )
    }

    @PutMapping("/{id}", consumes = [MediaType.MULTIPART_FORM_DATA_VALUE])
    @PreAuthorize("hasRole('ADMIN')")
    fun update(
        @PathVariable id: Long,
        @RequestPart("data") data: String,
        @RequestPart("image", required = false) image: MultipartFile?
    ): ResponseEntity<ApiResponse<Assets>> {

        val req = objectMapper.readValue(data, AssetUpdateRequest::class.java)
        val asset = service.update(id, req, image)

        return ResponseEntity.ok(
            ApiResponse(
                status = HttpStatus.OK.value(),
                message = "Asset updated successfully",
                data = asset
            )
        )
    }

    @GetMapping
    fun getAll(
        @RequestParam(defaultValue = "0") page: Int,
        @RequestParam(defaultValue = "10") size: Int
    ): ResponseEntity<ApiResponse<List<Assets>>> {

        val result = service.getAll(PageRequest.of(page, size))

        return ResponseEntity.ok(
            ApiResponse(
                status = HttpStatus.OK.value(),
                message = "Assets fetched successfully",
                data = result.content
            )
        )
    }


    @GetMapping("/types")
    fun getAssetTypes(): ResponseEntity<ApiResponse<List<String>>> {
        val types = enumValues<AssetType>().map { it.name }

        return ResponseEntity.ok(
            ApiResponse(
                status = HttpStatus.OK.value(),
                message = "Asset types fetched successfully",
                data = types
            )
        )
    }

    @GetMapping("/{id}/image")
    fun getImage(@PathVariable id: Long): ResponseEntity<ByteArray> {
        val asset = service.findById(id)
        val file = File(asset.imagePath ?: throw RuntimeException("Image not found"))

        return ResponseEntity.ok()
            .contentType(MediaType.parseMediaType(Files.probeContentType(file.toPath())))
            .body(file.readBytes())
    }



    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    fun delete(@PathVariable id: Long): ResponseEntity<ApiResponse<Void>> {

        service.delete(id)

        return ResponseEntity.ok(
            ApiResponse(
                status = HttpStatus.OK.value(),
                message = "Asset deleted successfully"
            )
        )
    }
}
