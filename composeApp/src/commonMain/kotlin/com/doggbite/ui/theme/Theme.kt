package com.doggbite.ui.theme

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color

val NeonGreen = Color(0xFFA2FF00)
val NeonOrange = Color(0xFFFF5722)

val GreenBgStart = Color(0xFF0C1C11)
val GreenBgEnd = Color(0xFF000000)

val OrangeBgStart = Color(0xFF1F2937)
val OrangeBgEnd = Color(0xFF431407)

@Composable
fun DoggbiteTheme(
    isOrange: Boolean = false,
    content: @Composable () -> Unit
) {
    val neonColor = if (isOrange) NeonOrange else NeonGreen
    val colorScheme = darkColorScheme(
        primary = neonColor,
        background = if (isOrange) OrangeBgEnd else GreenBgEnd,
        surface = Color.Black.copy(alpha = 0.6f)
    )

    MaterialTheme(
        colorScheme = colorScheme,
        content = content
    )
}
