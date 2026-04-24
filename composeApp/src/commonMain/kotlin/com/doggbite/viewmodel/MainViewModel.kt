package com.doggbite.viewmodel

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.doggbite.data.AppRepository
import com.doggbite.models.Member
import com.doggbite.models.Product
import com.doggbite.models.Show
import com.doggbite.models.Song
import com.doggbite.ui.navigation.Screen
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch

class MainViewModel(private val repository: AppRepository = AppRepository()) : ViewModel() {

    // UI State
    private val _activeTab = MutableStateFlow<Screen>(Screen.Home)
    val activeTab: StateFlow<Screen> = _activeTab.asStateFlow()

    private val _isOrangeTheme = MutableStateFlow(false)
    val isOrangeTheme: StateFlow<Boolean> = _isOrangeTheme.asStateFlow()

    // Data State
    private val _members = MutableStateFlow<List<Member>>(emptyList())
    val members: StateFlow<List<Member>> = _members.asStateFlow()

    private val _products = MutableStateFlow<List<Product>>(emptyList())
    val products: StateFlow<List<Product>> = _products.asStateFlow()

    private val _shows = MutableStateFlow<List<Show>>(emptyList())
    val shows: StateFlow<List<Show>> = _shows.asStateFlow()

    private val _isLoading = MutableStateFlow(false)
    val isLoading: StateFlow<Boolean> = _isLoading.asStateFlow()

    // Music Player State
    private val _songs = MutableStateFlow(repository.getSongs())
    val songs: StateFlow<List<Song>> = _songs.asStateFlow()

    private val _currentSongIndex = MutableStateFlow(0)
    val currentSongIndex: StateFlow<Int> = _currentSongIndex.asStateFlow()

    private val _isPlaying = MutableStateFlow(false)
    val isPlaying: StateFlow<Boolean> = _isPlaying.asStateFlow()

    private val _playbackProgress = MutableStateFlow(0f)
    val playbackProgress: StateFlow<Float> = _playbackProgress.asStateFlow()

    init {
        loadData()
    }

    private fun loadData() {
        viewModelScope.launch {
            _isLoading.value = true
            _members.value = repository.getMembers()
            _products.value = repository.getProducts()
            _shows.value = repository.getShows()
            _isLoading.value = false
        }
    }

    fun setTab(screen: Screen) {
        _activeTab.value = screen
    }

    fun toggleTheme() {
        _isOrangeTheme.value = !_isOrangeTheme.value
    }

    fun togglePlay() {
        _isPlaying.value = !_isPlaying.value
        // Here you would interface with actual audio player
    }

    fun nextSong() {
        _currentSongIndex.value = (_currentSongIndex.value + 1) % _songs.value.size
        _playbackProgress.value = 0f
    }

    fun prevSong() {
        _currentSongIndex.value = if (_currentSongIndex.value > 0) _currentSongIndex.value - 1 else _songs.value.size - 1
        _playbackProgress.value = 0f
    }

    fun updateProgress(progress: Float) {
        _playbackProgress.value = progress
    }
}
