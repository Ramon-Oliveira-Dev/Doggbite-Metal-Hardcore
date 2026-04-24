package com.doggbite.data

import com.doggbite.models.Song
import doggbite.composeapp.generated.resources.*

object Constants {
    val SONGS = listOf(
        Song("Cães de Rua", "caes_de_rua", "caes_de_rua"),
        Song("Doente", "doente", "doente"),
        Song("Grilhões", "grilhoes", "grilhoes"),
        Song("Respeito", "respeito", "respeito"),
        Song("Um por Todos", "um_por_todos", "um_por_todos")
    )

    val EXTERNAL_LINKS = listOf(
        Pair("Whiplash", "https://whiplash.net/bandas/d/doggbite.html"),
        Pair("Headbangers News", "https://www.headbangersnews.com.br/noticias/doggbite-o-harcore-capixaba-e-a-mordida-raivosa-no-single-caes-de-rua/"),
        Pair("Roadie Crew", "https://roadiecrew.com/events/project46-limbo7-187-hc-doggbite-metalworks-vila-velha-es/"),
        Pair("Behance (BH Moshpit)", "https://www.behance.net/gallery/195348163/Doggbite-no-BH-MOSHPIT"),
        Pair("Mapa da Cultura ES", "https://mapa.cultura.es.gov.br/agente/1389146/")
    )
}
