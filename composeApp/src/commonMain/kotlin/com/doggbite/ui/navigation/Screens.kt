package com.doggbite.ui.navigation

import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.DateRange
import androidx.compose.material.icons.filled.Home
import androidx.compose.material.icons.filled.Person
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material.icons.filled.ShoppingCart
import androidx.compose.ui.graphics.vector.ImageVector

sealed class Screen(val id: String, val label: String, val icon: ImageVector) {
    object Home : Screen("home", "INÍCIO", Icons.Default.Home)
    object Media : Screen("media", "MÍDIA", Icons.Default.PlayArrow)
    object Shop : Screen("shop", "LOJA", Icons.Default.ShoppingCart)
    object Events : Screen("events", "EVENTOS", Icons.Default.DateRange)
    object Band : Screen("band", "BAND", Icons.Default.Person)
}

val ALL_SCREENS = listOf(
    Screen.Media,
    Screen.Shop,
    Screen.Home,
    Screen.Events,
    Screen.Band
)
