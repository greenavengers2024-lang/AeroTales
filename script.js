// script.js

document.addEventListener('DOMContentLoaded', () => {
    
    // Audio Player Logic
    const audioContainers = document.querySelectorAll('.audio-container');

    audioContainers.forEach(container => {
        const audio = container.querySelector('.hidden-audio');
        const playBtn = container.querySelector('.play-btn');
        const progress = container.querySelector('.progress');
        const progressBar = container.querySelector('.progress-bar');
        const timeDisplay = container.querySelector('.time');
        const icon = playBtn.querySelector('i');

        // Toggle Play/Pause
        playBtn.addEventListener('click', () => {
            const isPlaying = !audio.paused;
            
            // Pause all other audios first (optional)
            document.querySelectorAll('.hidden-audio').forEach(a => {
                if (a !== audio) {
                    a.pause();
                    const otherBtn = a.parentElement.querySelector('.play-btn i');
                    if (otherBtn) {
                        otherBtn.classList.remove('fa-pause');
                        otherBtn.classList.add('fa-play');
                    }
                }
            });

            if (isPlaying) {
                audio.pause();
                icon.classList.remove('fa-pause');
                icon.classList.add('fa-play');
            } else {
                audio.play();
                icon.classList.remove('fa-play');
                icon.classList.add('fa-pause');
            }
        });

        // Update Progress
        audio.addEventListener('timeupdate', () => {
            const current = audio.currentTime;
            const duration = audio.duration;
            if (duration) {
                const percent = (current / duration) * 100;
                progress.style.width = `${percent}%`;
                timeDisplay.textContent = `${formatTime(current)} / ${formatTime(duration)}`;
            }
        });

        // Seek
        progressBar.addEventListener('click', (e) => {
            const rect = progressBar.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const width = rect.width;
            const clickPercent = clickX / width;
            audio.currentTime = clickPercent * audio.duration;
        });
        
        // Handle metadata loaded
        audio.addEventListener('loadedmetadata', () => {
             timeDisplay.textContent = `00:00 / ${formatTime(audio.duration)}`;
        });
    });

    // Helper: Format Time
    function formatTime(seconds) {
        const min = Math.floor(seconds / 60);
        const sec = Math.floor(seconds % 60);
        return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
    }

    // Parallax interactive effect (optional slight tilt on cards)
    const cards = document.querySelectorAll('.story-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -5;
            const rotateY = ((x - centerX) / centerX) * 5;
            
            // Apply slight 3D rotation in addition to the floating hover
            // Note: Since we have scale on hover in CSS, we need to respect that.
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-15px) scale(1.02)`;
            card.style.transition = 'none'; // remove transition for smooth mouse follow
        });
        
        card.addEventListener('mouseleave', () => {
            // Restore CSS defined values and transition
            card.style.transform = '';
            card.style.transition = 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.4s ease';
        });
    });
});
