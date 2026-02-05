/* video.js */

// --- 1. 도망다니는 재생 버튼 기믹 ---
const runBtn = document.getElementById('run-play-btn');
const videoDisplay = document.querySelector('.main-video-display') || document.querySelector('.video-display');

if (runBtn && videoDisplay) {
    runBtn.addEventListener('mouseover', () => {
        const maxX = videoDisplay.clientWidth - runBtn.clientWidth;
        const maxY = videoDisplay.clientHeight - runBtn.clientHeight;
        
        const randomX = Math.floor(Math.random() * maxX);
        const randomY = Math.floor(Math.random() * maxY);
        
        runBtn.style.left = randomX + 'px';
        runBtn.style.top = randomY + 'px';
    });
}

// --- 2. 배경 이모지 비 효과 ---
const emojis = ['🤪', '👾', '💾', '💿', '🤡', '🔥', '✨', '⭐', '🌈', '🍦', '🎈', '🍄'];

function createEmoji() {
    const emoji = document.createElement('div');
    emoji.innerText = emojis[Math.floor(Math.random() * emojis.length)];
    emoji.style.position = 'fixed';
    emoji.style.left = Math.random() * 100 + 'vw';
    emoji.style.top = '-50px';
    emoji.style.fontSize = Math.random() * 30 + 20 + 'px';
    emoji.style.zIndex = '-1';
    emoji.style.pointerEvents = 'none';
    
    const duration = Math.random() * 2 + 3;
    emoji.style.transition = `transform ${duration}s linear, opacity ${duration}s`;
    
    document.body.appendChild(emoji);

    setTimeout(() => {
        const rotation = Math.random() > 0.5 ? 360 : -360;
        emoji.style.transform = `translateY(${window.innerHeight + 100}px) rotate(${rotation}deg)`;
        emoji.style.opacity = '0';
    }, 100);

    setTimeout(() => { emoji.remove(); }, duration * 1000);
}
setInterval(createEmoji, 200);

// --- 3. 부드러운 물리 볼륨 조절 시스템 ---
let isDragging = false;
const volWin = document.getElementById('volume-window');
const volumeHandle = document.getElementById('volume-handle');
const angleDisplay = document.getElementById('angle-display');
const videoPlayer = document.getElementById('main-playlist-video');

// 3-1. 모바일 기기 기울기 감지
window.addEventListener('deviceorientation', (event) => {
    if (event.gamma !== null) {
        updateVolumeByAngle(event.gamma);
    }
});

// 3-2. 데스크탑: 마우스 드래그 & 전체 화면 추적
if (volWin) {
    volWin.addEventListener('mousedown', () => {
        isDragging = true;
        volWin.style.cursor = 'grabbing';
    });
}

window.addEventListener('mouseup', () => {
    isDragging = false;
    if (volWin) volWin.style.cursor = 'grab';
});

window.addEventListener('mousemove', (e) => {
    if (isDragging && volWin) {
        const centerX = window.innerWidth / 2;
        const mouseX = e.clientX;
        
        let tilt = (mouseX - centerX) / 10; 
        tilt = Math.max(-45, Math.min(45, tilt)); 
        
        updateVolumeByAngle(tilt);
    }
});

// 3-3. 볼륨 및 각도 업데이트 로직
function updateVolumeByAngle(angle) {
    if (!volWin || !volumeHandle || !angleDisplay) return;

    volWin.style.transform = `rotate(${angle}deg)`;
    angleDisplay.innerText = `Tilt: ${Math.floor(angle)}°`;
    
    // -45도일 때 0%, 0도일 때 50%, 45도일 때 100%
 let percent = 50 + (angle / 45) * 50;
    percent = Math.max(0, Math.min(100, percent));
    
    angleDisplay.innerText = `Volume: ${Math.floor(percent)}%`; // 'Tilt: 0°' 대신 'Volume: 50%' 처럼 나옴
    
    volumeHandle.style.left = `${percent}%`;

    if (videoPlayer) {
        const vol = percent / 100;
        videoPlayer.volume = vol;
        if (vol > 0) videoPlayer.muted = false;
    }
}


// --- 4. 메인 비디오 7개 무한 반복 로직 ---
const videoList = ['v1.mp4', 'v2.mp4', 'v3.mp4', 'v4.mp4', 'v5.mp4', 'v6.mp4', 'v7.mp4'];
let currentVideoIndex = 0;

function playNextVideo() {
    if (!videoPlayer) return;

    videoPlayer.src = videoList[currentVideoIndex];
    videoPlayer.load();
    
    // 🚨 자동 재생 정책을 위해 처음엔 muted로 시도
    videoPlayer.muted = true; 
    videoPlayer.play().catch(error => {
        console.log("자동 재생이 차단됨: 사용자의 상호작용이 필요합니다.");
    });

    currentVideoIndex = (currentVideoIndex + 1) % videoList.length;
}

// 첫 영상 시작
playNextVideo();

if (videoPlayer) {
    videoPlayer.onended = function() {
        playNextVideo();
    };
}