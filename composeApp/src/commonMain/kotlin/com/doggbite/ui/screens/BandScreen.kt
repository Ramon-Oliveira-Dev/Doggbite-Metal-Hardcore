package com.doggbite.ui.screens

import androidx.compose.animation.*
import androidx.compose.animation.core.*
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.itemsIndexed
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.ChevronLeft
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import coil3.compose.AsyncImage
import com.doggbite.models.Member
import com.doggbite.ui.components.GlassCard
import com.doggbite.ui.theme.NeonGreen
import kotlinx.coroutines.delay

@Composable
fun BandScreen(members: List<Member>, isLoading: Boolean) {
    var selectedMember by remember { mutableStateOf<Member?>(null) }
    val themeColor = MaterialTheme.colorScheme.primary

    Box(
        modifier = Modifier
            .fillMaxSize()
            .padding(horizontal = 16.dp)
            .padding(top = 16.dp)
    ) {
        Crossfade(targetState = selectedMember) { member ->
            if (member != null) {
                MemberDetail(member = member, themeColor = themeColor, onBack = { selectedMember = null })
            } else {
                BandGrid(members = members, isLoading = isLoading, themeColor = themeColor, onMemberClick = { selectedMember = it })
            }
        }
    }
}

@Composable
fun BandGrid(members: List<Member>, isLoading: Boolean, themeColor: Color, onMemberClick: (Member) -> Unit) {
    Column(
        modifier = Modifier.fillMaxSize(),
        verticalArrangement = Arrangement.spacedBy(24.dp)
    ) {
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .background(Color.Black.copy(alpha = 0.4f), RoundedCornerShape(32.dp))
                .border(1.dp, themeColor.copy(alpha = 0.3f), RoundedCornerShape(32.dp))
                .padding(24.dp)
        ) {
            Text(
                "INTEGRANTES",
                color = themeColor,
                fontSize = 10.sp,
                fontWeight = FontWeight.Black,
                letterSpacing = 4.sp
            )
        }

        if (isLoading) {
            LazyVerticalGrid(
                columns = GridCells.Fixed(1),
                verticalArrangement = Arrangement.spacedBy(24.dp),
                modifier = Modifier.fillMaxSize()
            ) {
                items(4) { MemberSkeleton() }
            }
        } else {
            LazyVerticalGrid(
                columns = GridCells.Fixed(1),
                verticalArrangement = Arrangement.spacedBy(24.dp),
                contentPadding = PaddingValues(bottom = 32.dp)
            ) {
                itemsIndexed(members) { index, member ->
                    MemberCard(member = member, themeColor = themeColor, onClick = { onMemberClick(member) })
                }
            }
        }
    }
}

@Composable
fun MemberCard(member: Member, themeColor: Color, onClick: () -> Unit) {
    GlassCard(
        modifier = Modifier
            .fillMaxWidth()
            .clickable(onClick = onClick)
    ) {
        Column {
            MemberCarousel(
                images = member.gallery?.takeIf { it.isNotEmpty() } ?: listOf(member.image_url),
                themeColor = themeColor,
                modifier = Modifier
                    .fillMaxWidth()
                    .aspectRatio(1f)
            )
            
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .background(Color.Black.copy(alpha = 0.4f))
                    .padding(16.dp)
            ) {
                Column {
                    Text(
                        text = member.name.uppercase(),
                        color = Color.White,
                        fontSize = 20.sp,
                        fontWeight = FontWeight.Black,
                        fontStyle = androidx.compose.ui.text.font.FontStyle.Italic
                    )
                    Text(
                        text = member.role.uppercase(),
                        color = themeColor,
                        fontSize = 8.sp,
                        fontWeight = FontWeight.Black,
                        letterSpacing = 2.sp
                    )
                }
            }
        }
    }
}

@Composable
fun MemberCarousel(images: List<String>, themeColor: Color, modifier: Modifier = Modifier) {
    var currentImageIndex by remember { mutableStateOf(0) }

    LaunchedEffect(images) {
        if (images.size > 1) {
            while (true) {
                delay(3000)
                currentImageIndex = (currentImageIndex + 1) % images.size
            }
        }
    }

    Box(modifier = modifier.background(Color(0xFF18181B))) {
        Crossfade(targetState = currentImageIndex) { idx ->
            AsyncImage(
                model = images[idx],
                contentDescription = null,
                modifier = Modifier.fillMaxSize(),
                contentScale = ContentScale.Crop
            )
        }

        Box(
            modifier = Modifier
                .fillMaxSize()
                .background(
                    Brush.verticalGradient(
                        colors = listOf(Color.Transparent, Color.Black.copy(alpha = 0.6f))
                    )
                )
        )

        if (images.size > 1) {
            Row(
                modifier = Modifier
                    .align(Alignment.TopEnd)
                    .padding(16.dp),
                horizontalArrangement = Arrangement.spacedBy(4.dp)
            ) {
                images.forEachIndexed { index, _ ->
                    Box(
                        modifier = Modifier
                            .height(4.dp)
                            .width(if (index == currentImageIndex) 16.dp else 4.dp)
                            .clip(RoundedCornerShape(2.dp))
                            .background(if (index == currentImageIndex) themeColor else Color.White.copy(alpha = 0.3f))
                    )
                }
            }
        }
    }
}

@Composable
fun MemberDetail(member: Member, themeColor: Color, onBack: () -> Unit) {
    Column(
        modifier = Modifier.fillMaxSize(),
        verticalArrangement = Arrangement.spacedBy(24.dp)
    ) {
        TextButton(
            onClick = onBack,
            contentPadding = PaddingValues(0.dp)
        ) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Icon(Icons.Default.ChevronLeft, null, tint = themeColor)
                Text(
                    "VOLTAR",
                    color = themeColor,
                    fontSize = 12.sp,
                    fontWeight = FontWeight.Black,
                    letterSpacing = 2.sp
                )
            }
        }

        Column(
            modifier = Modifier
                .fillMaxWidth()
                .background(Color.Black.copy(alpha = 0.4f), RoundedCornerShape(32.dp))
                .border(1.dp, themeColor.copy(alpha = 0.3f), RoundedCornerShape(32.dp))
                .padding(24.dp),
            verticalArrangement = Arrangement.spacedBy(24.dp)
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(24.dp)
            ) {
                MemberCarousel(
                    images = member.gallery?.takeIf { it.isNotEmpty() } ?: listOf(member.image_url),
                    themeColor = themeColor,
                    modifier = Modifier
                        .weight(1f)
                        .aspectRatio(1f)
                        .clip(RoundedCornerShape(24.dp))
                )
                
                Column(modifier = Modifier.weight(1f)) {
                    Text(
                        text = member.name.uppercase(),
                        color = Color.White,
                        fontSize = 28.sp,
                        fontWeight = FontWeight.Black,
                        fontStyle = androidx.compose.ui.text.font.FontStyle.Italic,
                        lineHeight = 32.sp
                    )
                    Text(
                        text = member.role.uppercase(),
                        color = themeColor,
                        fontSize = 12.sp,
                        fontWeight = FontWeight.Black,
                        letterSpacing = 2.sp
                    )
                }
            }

            if (!member.description.isNullOrEmpty()) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(top = 16.dp)
                        .border(1.dp, color = Color.White.copy(alpha = 0.1f)) // Fixed border call
                        .padding(top = 16.dp)
                ) {
                    Text(
                        "SOBRE",
                        color = Color.White.copy(alpha = 0.4f),
                        fontSize = 10.sp,
                        fontWeight = FontWeight.Black,
                        letterSpacing = 2.sp
                    )
                    Spacer(modifier = Modifier.height(8.dp))
                    Text(
                        text = member.description,
                        color = Color.White.copy(alpha = 0.7f),
                        fontSize = 14.sp,
                        lineHeight = 22.sp
                    )
                }
            }
        }
    }
}

@Composable
fun MemberSkeleton() {
    Box(
        modifier = Modifier
            .fillMaxWidth()
            .height(300.dp)
            .clip(RoundedCornerShape(32.dp))
            .background(Color.White.copy(alpha = 0.05f))
    )
}
