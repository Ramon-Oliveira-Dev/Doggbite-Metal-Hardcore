package com.doggbite.ui.components

import androidx.compose.animation.core.*
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.unit.dp
import com.doggbite.ui.theme.NeonGreen

@Composable
fun Visualizer(isPlaying: Boolean) {
    Row(
        modifier = Modifier.height(32.dp),
        horizontalArrangement = Arrangement.spacedBy(2.dp),
        verticalAlignment = Alignment.Bottom
    ) {
        repeat(12) { i ->
            val infiniteTransition = rememberInfiniteTransition()
            val heightPercent by infiniteTransition.animateFloat(
                initialValue = 0.2f,
                targetValue = if (isPlaying) (0.4f + (0.6f * (Math.random().toFloat()))) else 0.2f,
                animationSpec = infiniteRepeatable(
                    animation = tween(durationMillis = 500, easing = LinearOutSlowInEasing),
                    repeatMode = RepeatMode.Reverse
                )
            )

            Box(
                modifier = Modifier
                    .width(4.dp)
                    .fillMaxHeight(heightPercent)
                    .clip(CircleShape)
                    .background(NeonGreen.copy(alpha = 0.4f + (i / 12f) * 0.6f))
            )
        }
    }
}
