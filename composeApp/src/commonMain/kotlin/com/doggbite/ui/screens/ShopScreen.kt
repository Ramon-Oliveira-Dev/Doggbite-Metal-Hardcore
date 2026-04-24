package com.doggbite.ui.screens

import androidx.compose.animation.*
import androidx.compose.animation.core.*
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.ShoppingBag
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalUriHandler
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import coil3.compose.AsyncImage
import com.doggbite.models.Product
import com.doggbite.ui.theme.NeonGreen
import kotlinx.coroutines.delay

@Composable
fun ShopScreen(products: List<Product>, isLoading: Boolean) {
    val themeColor = MaterialTheme.colorScheme.primary
    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .padding(horizontal = 16.dp)
            .padding(top = 16.dp),
        verticalArrangement = Arrangement.spacedBy(24.dp),
        contentPadding = PaddingValues(bottom = 32.dp)
    ) {
        item {
            ShopHeader(themeColor)
        }

        if (isLoading) {
            item {
                Box(
                    modifier = Modifier.fillMaxWidth().height(300.dp),
                    contentAlignment = Alignment.Center
                ) {
                    CircularProgressIndicator(color = themeColor)
                }
            }
        } else if (products.isEmpty()) {
            item {
                EmptyShopState()
            }
        } else {
            items(products) { product ->
                ProductCard(product, themeColor)
            }
        }
    }
}

@Composable
fun ShopHeader(themeColor: Color) {
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .background(Color.Black.copy(alpha = 0.4f), RoundedCornerShape(40.dp))
            .border(1.dp, themeColor.copy(alpha = 0.2f), RoundedCornerShape(40.dp))
            .padding(24.dp)
    ) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Box(modifier = Modifier.width(32.dp).height(1.dp).background(themeColor))
            Spacer(modifier = Modifier.width(12.dp))
            Text(
                "MERCHANDISING",
                color = themeColor,
                fontSize = 10.sp,
                fontWeight = FontWeight.Black,
                letterSpacing = 4.sp
            )
        }
        Spacer(modifier = Modifier.height(8.dp))
        Text(
            text = "LOJA OFICIAL",
            color = Color.White,
            fontSize = 42.sp,
            fontWeight = FontWeight.Black,
            fontStyle = androidx.compose.ui.text.font.FontStyle.Italic,
            letterSpacing = (-2).sp
        )
    }
}

@Composable
fun ProductCard(product: Product, themeColor: Color) {
    val uriHandler = LocalUriHandler.current
    val images = remember(product) {
        product.images?.takeIf { it.isNotEmpty() } ?: product.gallery?.takeIf { it.isNotEmpty() } ?: listOf(product.image_url)
    }
    var currentImageIndex by remember { mutableStateOf(0) }

    LaunchedEffect(images) {
        if (images.size > 1) {
            while (true) {
                delay(3000)
                currentImageIndex = (currentImageIndex + 1) % images.size
            }
        }
    }

    Surface(
        modifier = Modifier
            .fillMaxWidth()
            .height(160.dp),
        color = Color(0xFF18181B).copy(alpha = 0.4f),
        shape = RoundedCornerShape(32.dp),
        border = androidx.compose.foundation.BorderStroke(1.dp, Color.White.copy(alpha = 0.05f))
    ) {
        Row(modifier = Modifier.fillMaxSize()) {
            // Left: Carousel Area
            Box(
                modifier = Modifier
                    .width(160.dp)
                    .fillMaxHeight()
                    .background(Color.Black)
            ) {
                Crossfade(targetState = currentImageIndex) { idx ->
                    AsyncImage(
                        model = images[idx],
                        contentDescription = product.name,
                        modifier = Modifier.fillMaxSize(),
                        contentScale = androidx.compose.ui.layout.ContentScale.Crop
                    )
                }

                // Dots
                if (images.size > 1) {
                    Row(
                        modifier = Modifier
                            .align(Alignment.BottomCenter)
                            .padding(bottom = 12.dp),
                        horizontalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        images.forEachIndexed { index, _ ->
                            Box(
                                modifier = Modifier
                                    .height(4.dp)
                                    .width(if (index == currentImageIndex) 16.dp else 4.dp)
                                    .clip(RoundedCornerShape(2.dp))
                                    .background(if (index == currentImageIndex) themeColor else Color.White.copy(alpha = 0.1f))
                            )
                        }
                    }
                }
            }

            // Right: Content
            Column(
                modifier = Modifier
                    .weight(1f)
                    .padding(16.dp),
                verticalArrangement = Arrangement.SpaceBetween
            ) {
                Column {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Text(
                            "DOGGBITE DROP",
                            color = themeColor.copy(alpha = 0.6f),
                            fontSize = 8.sp,
                            fontWeight = FontWeight.Black,
                            letterSpacing = 1.sp
                        )
                        Spacer(modifier = Modifier.width(8.dp))
                        Box(modifier = Modifier.weight(1f).height(1.dp).background(Color.White.copy(alpha = 0.05f)))
                    }
                    Text(
                        product.name.uppercase(),
                        color = Color.White,
                        fontSize = 14.sp,
                        fontWeight = FontWeight.Black,
                        fontStyle = androidx.compose.ui.text.font.FontStyle.Italic,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                    Text(
                        "R$ ${product.price.toString().replace(".", ",")}",
                        color = themeColor,
                        fontSize = 20.sp,
                        fontWeight = FontWeight.Black,
                        fontStyle = androidx.compose.ui.text.font.FontStyle.Italic
                    )
                }

                Button(
                    onClick = { uriHandler.openUri("https://www.merch.com/doggbite") },
                    modifier = Modifier.fillMaxWidth().height(36.dp),
                    colors = ButtonDefaults.buttonColors(containerColor = Color.White.copy(alpha = 0.05f)),
                    shape = RoundedCornerShape(12.dp),
                    contentPadding = PaddingValues(0.dp),
                    border = androidx.compose.foundation.BorderStroke(1.dp, Color.White.copy(alpha = 0.1f))
                ) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Icon(Icons.Default.ShoppingBag, null, modifier = Modifier.size(14.dp))
                        Spacer(modifier = Modifier.width(8.dp))
                        Text(
                            "COMPRAR AGORA",
                            fontSize = 8.sp,
                            fontWeight = FontWeight.Black,
                            letterSpacing = 1.sp
                        )
                    }
                }
            }
        }
    }
}

@Composable
fun EmptyShopState() {
    Column(
        modifier = Modifier.fillMaxWidth().padding(vertical = 48.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        Text("SOLD OUT", color = Color.White, fontSize = 24.sp, fontWeight = FontWeight.Black, fontStyle = androidx.compose.ui.text.font.FontStyle.Italic)
        Text(
            "NOVOS DROPS EM BREVE.",
            color = Color.White.copy(alpha = 0.4f),
            fontSize = 10.sp,
            fontWeight = FontWeight.Bold,
            letterSpacing = 2.sp
        )
    }
}
