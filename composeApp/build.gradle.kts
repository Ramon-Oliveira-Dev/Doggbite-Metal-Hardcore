plugins {
    alias(libs.plugins.kotlinMultiplatform)
    alias(libs.plugins.androidApplication)
    alias(libs.plugins.jetbrainsCompose)
    alias(libs.plugins.compose.compiler)
}

compose.resources {
    publicResClass = true
    packageOfResClass = "doggbite.composeapp.generated.resources"
    generateResClass = auto
}

kotlin {
    androidTarget {
    }
    
    sourceSets {
        val commonMain by getting {
            dependencies {
                implementation(compose.runtime)
                implementation(compose.foundation)
                implementation(compose.material3)
                implementation(compose.ui)
                implementation(compose.components.resources)
                implementation(compose.components.uiToolingPreview)
                implementation(libs.kotlinx.serialization.json)
                implementation(libs.compose.icons.extended)
                implementation(libs.androidx.lifecycle.viewmodel)
                implementation(libs.coil.compose)
                implementation(libs.coil.network.okhttp)
            }
        }
        val androidMain by getting {
            dependencies {
                implementation(libs.androidx.activity.compose)
                implementation(libs.androidx.appcompat)
            }
        }
    }
}

android {
    namespace = "com.doggbite"
    compileSdk = 34

    defaultConfig {
        applicationId = "com.doggbite"
        minSdk = 24
        targetSdk = 34
        versionCode = 1
        versionName = "1.0"
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_1_8
        targetCompatibility = JavaVersion.VERSION_1_8
    }

    signingConfigs {
        create("release") {
            // OBS: Quando você criar sua chave no Android Studio, 
            // atualize os caminhos e senhas abaixo ou use o assistente do Android Studio
            // Build -> Generate Signed Bundle / APK
            storeFile = file("release-keystore.jks") 
            storePassword = "PASSWORD"
            keyAlias = "doggbite"
            keyPassword = "PASSWORD"
        }
    }

    buildTypes {
        getByName("release") {
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
            signingConfig = signingConfigs.getByName("release")
        }
    }
}
