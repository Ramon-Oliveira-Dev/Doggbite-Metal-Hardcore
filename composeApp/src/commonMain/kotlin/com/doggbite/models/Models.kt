package com.doggbite.models

import kotlinx.serialization.Serializable

@Serializable
data class Show(
    val id: String? = null,
    val date: String,
    val time: String,
    val venue: String,
    val city: String,
    val state: String,
    val status: String
)

@Serializable
data class Product(
    val id: String,
    val name: String,
    val price: Double,
    val description: String,
    val image_url: String,
    val images: List<String>? = null,
    val gallery: List<String>? = null,
    val created_at: String? = null
)

@Serializable
data class Member(
    val id: String? = null,
    val name: String,
    val role: String,
    val image_url: String,
    val description: String? = null,
    val gallery: List<String>? = null
)

@Serializable
data class Song(
    val title: String,
    val imageUrl: String,
    val audioUrl: String,
    val duration: String = "00:00"
)
