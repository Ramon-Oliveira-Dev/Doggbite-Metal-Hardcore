package com.doggbite.data

import com.doggbite.models.Member
import com.doggbite.models.Product
import com.doggbite.models.Show
import com.doggbite.models.Song
import kotlinx.coroutines.delay

class AppRepository {
    
    suspend fun getMembers(): List<Member> {
        delay(1000) // Simulate network
        return listOf(
            Member(
                name = "Vocalista",
                role = "Vocals",
                image_url = "https://images.unsplash.com/photo-1516280440614-37939bbacd81",
                description = "Voz principal e energia pura no palco."
            ),
            Member(
                name = "Guitarrista",
                role = "Guitars",
                image_url = "https://images.unsplash.com/photo-1511735111819-9a3f7709049c",
                description = "Riffs pesados e solos marcantes."
            ),
            Member(
                name = "Baixista",
                role = "Bass",
                image_url = "https://images.unsplash.com/photo-1510915361894-db8b60106cb1",
                description = "O peso que sustenta o som da Doggbite."
            ),
            Member(
                name = "Baterista",
                role = "Drums",
                image_url = "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7",
                description = "A batida frenética do hardcore capixaba."
            )
        )
    }

    suspend fun getProducts(): List<Product> {
        delay(1000)
        return listOf(
            Product(
                id = "1",
                name = "Camiseta Doggbite - Cães de Rua",
                price = 89.90,
                description = "100% Algodão, estampa silk screen.",
                image_url = "https://images.unsplash.com/photo-1521572267360-ee0c2909d518"
            ),
            Product(
                id = "2",
                name = "Moletom Hardcore Pride",
                price = 189.90,
                description = "Moletom flanelado com capuz.",
                image_url = "https://images.unsplash.com/photo-1556821840-3a63f95609a7"
            ),
            Product(
                id = "3",
                name = "Boné Snapback Doggbite",
                price = 79.90,
                description = "Bordado frontal em alta definição.",
                image_url = "https://images.unsplash.com/photo-1588850561407-ed78c282e89b"
            )
        )
    }

    suspend fun getShows(): List<Show> {
        delay(1000)
        return listOf(
            Show(
                date = "15 OUT",
                time = "22:00",
                venue = "Correria Music Bar",
                city = "Vila Velha",
                state = "ES",
                status = "CONFIRMADO"
            ),
            Show(
                date = "22 OUT",
                time = "20:00",
                venue = "Hangar 51",
                city = "São Paulo",
                state = "SP",
                status = "INGRESSOS DISPONÍVEIS"
            ),
            Show(
                date = "05 NOV",
                time = "19:00",
                venue = "BH Moshpit",
                city = "Belo Horizonte",
                state = "MG",
                status = "CONFIRMADO"
            )
        )
    }

    fun getSongs(): List<Song> = Constants.SONGS
}
