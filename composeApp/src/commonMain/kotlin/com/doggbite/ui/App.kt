package com.doggbite.ui

import androidx.compose.animation.Crossfade
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.filled.DarkMode
import androidx.compose.material.icons.filled.LightMode
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.blur
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.viewmodel.compose.viewModel
import com.doggbite.data.Constants
import com.doggbite.ui.components.MusicPlayerCard
import com.doggbite.ui.components.SplashScreen
import com.doggbite.ui.components.ScanlineOverlay
import com.doggbite.ui.navigation.ALL_SCREENS
import com.doggbite.ui.navigation.Screen
import com.doggbite.ui.screens.*
import com.doggbite.ui.theme.DoggbiteTheme
import com.doggbite.ui.theme.NeonGreen
import com.doggbite.ui.theme.NeonOrange
import com.doggbite.viewmodel.MainViewModel
import androidx.compose.material.icons.Icons

@Composable
fun App(viewModel: MainViewModel = viewModel { MainViewModel() }) {
    var showSplash by remember { mutableStateOf(true) }
    val activeTab by viewModel.activeTab.collectAsState()
    val isOrangeTheme by viewModel.isOrangeTheme.collectAsState()

    DoggbiteTheme(isOrange = isOrangeTheme) {
        Box(modifier = Modifier.fillMaxSize()) {
            if (showSplash) {
                SplashScreen(onComplete = { showSplash = false })
            } else {
                MainLayout(
                    viewModel = viewModel,
                    activeTab = activeTab,
                    isOrangeTheme = isOrangeTheme
                )
            }
        }
    }
}

@Composable
fun MainLayout(
    viewModel: MainViewModel,
    activeTab: Screen,
    isOrangeTheme: Boolean
) {
    val members by viewModel.members.collectAsState()
    val products by viewModel.products.collectAsState()
    val shows by viewModel.shows.collectAsState()
    val isLoading by viewModel.isLoading.collectAsState()
    val themeColor = MaterialTheme.colorScheme.primary

    Box(modifier = Modifier.fillMaxSize().background(
        Brush.verticalGradient(
            colors = if (isOrangeTheme) 
                listOf(Color(0xFF1F2937), Color(0xFF431407)) 
            else 
                listOf(Color(0xFF0C1C11), Color(0xFF000000))
        )
    )) {
        // Animated Background Glow
        Box(
            modifier = Modifier
                .fillMaxSize()
                .blur(100.dp)
                .alpha(0.15f)
        ) {
            Box(
                modifier = Modifier
                    .size(400.dp)
                    .offset(x = (-100).dp, y = (-100).dp)
                    .background(themeColor, CircleShape)
            )
        }

        Scaffold(
            containerColor = Color.Transparent,
            topBar = {
                Header(
                    isOrangeTheme = isOrangeTheme,
                    onThemeToggle = { viewModel.toggleTheme() }
                )
            },
            bottomBar = {
                BottomNavBar(
                    activeTab = activeTab,
                    onTabSelected = { viewModel.setTab(it) },
                    isOrangeTheme = isOrangeTheme
                )
            }
        ) { padding ->
            ScanlineOverlay(modifier = Modifier.alpha(0.3f))

            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(top = padding.calculateTopPadding())
                    .padding(bottom = padding.calculateBottomPadding() / 2)
            ) {
                Crossfade(targetState = activeTab) { screen ->
                    when (screen) {
                        Screen.Home -> HomeScreenContent(viewModel)
                        Screen.Media -> MediaScreen()
                        Screen.Shop -> ShopScreen(products = products, isLoading = isLoading)
                        Screen.Events -> EventsScreen(shows = shows)
                        Screen.Band -> BandScreen(members = members, isLoading = isLoading)
                    }
                }
            }
        }
    }
}

@Composable
fun HomeScreenContent(viewModel: MainViewModel) {
    val isPlaying by viewModel.isPlaying.collectAsState()
    val currentSongIndex by viewModel.currentSongIndex.collectAsState()
    val songs by viewModel.songs.collectAsState()
    val progress by viewModel.playbackProgress.collectAsState()
    
    val currentSong = songs[currentSongIndex]

    Column(
        modifier = Modifier.fillMaxSize(),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.Center
    ) {
        MusicPlayerCard(
            song = currentSong,
            isPlaying = isPlaying,
            progress = progress,
            onTogglePlay = { viewModel.togglePlay() },
            onNext = { viewModel.nextSong() },
            onPrev = { viewModel.prevSong() },
            themeColor = MaterialTheme.colorScheme.primary
        )
    }
}

@Composable
fun Header(isOrangeTheme: Boolean, onThemeToggle: () -> Unit) {
    val themeColor = MaterialTheme.colorScheme.primary
    
    Box(
        modifier = Modifier
            .fillMaxWidth()
            .height(80.dp)
            .padding(horizontal = 24.dp),
        contentAlignment = Alignment.Center
    ) {
        // Left Dot
        Box(
            modifier = Modifier
                .align(Alignment.CenterStart)
                .size(8.dp)
                .background(themeColor, CircleShape)
        )

        // Centered Title
        Text(
            text = "DOGGBITE",
            color = Color.White,
            style = MaterialTheme.typography.headlineSmall.copy(
                fontWeight = FontWeight.Black,
                letterSpacing = 2.sp
            )
        )

        // Right Toggle
        IconButton(
            onClick = onThemeToggle,
            modifier = Modifier.align(Alignment.CenterEnd)
        ) {
            Icon(
                imageVector = if (isOrangeTheme) Icons.Default.LightMode else Icons.Default.DarkMode,
                contentDescription = "Toggle Theme",
                tint = themeColor
            )
        }
    }
}

@Composable
fun BottomNavBar(activeTab: Screen, onTabSelected: (Screen) -> Unit, isOrangeTheme: Boolean) {
    val themeColor = MaterialTheme.colorScheme.primary
    
    Box(
        modifier = Modifier
            .fillMaxWidth()
            .padding(bottom = 24.dp),
        contentAlignment = Alignment.Center
    ) {
        Surface(
            color = Color.Black.copy(alpha = 0.6f),
            shape = RoundedCornerShape(50.dp),
            border = androidx.compose.foundation.BorderStroke(
                1.dp, 
                themeColor.copy(alpha = 0.2f)
            ),
            modifier = Modifier.wrapContentWidth()
        ) {
            Row(
                modifier = Modifier.padding(horizontal = 16.dp, vertical = 8.dp),
                horizontalArrangement = Arrangement.spacedBy(16.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                ALL_SCREENS.forEach { screen ->
                    val isActive = activeTab == screen
                    IconButton(onClick = { onTabSelected(screen) }) {
                        Icon(
                            imageVector = screen.icon,
                            contentDescription = screen.label,
                            tint = if (isActive) themeColor else Color.White.copy(alpha = 0.4f),
                            modifier = Modifier.size(24.dp)
                        )
                    }
                }
            }
        }
    }
}
