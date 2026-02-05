// image.js

// 1. 리프레시 카운트 및 팝업 로직
let refreshCount = 0;
const refreshBtn = document.getElementById('refresh-btn');
const fakePopup = document.getElementById('fake-popup');
const fakeCloseBtn = document.getElementById('fake-close-btn');

if (refreshBtn) {
    refreshBtn.addEventListener('click', () => {
        refreshCount++;
        // 화면 깜빡임 연출
        document.body.style.opacity = "0.5";
        setTimeout(() => { document.body.style.opacity = "1"; }, 100);

        // 5번 이상 누르면 가짜 에러 팝업 노출
        if (refreshCount >= 5) {
            fakePopup.style.display = 'block';
        }
    });
}

if (fakeCloseBtn) {
    fakeCloseBtn.addEventListener('click', () => {
        fakePopup.style.display = 'none';
    });
}

// 2. 메인 페이지에서 가져온 이모지 비 로직
const emojis = ['🤪', '👾', '💾', '💿', '🤡', '🔥', '✨', '⭐', '🌈', '🍦', '🎈', '🍄'];

function createEmoji() {
    const emoji = document.createElement('div');
    emoji.innerText = emojis[Math.floor(Math.random() * emojis.length)];
    
    // 스타일 설정 (메인 페이지와 동일한 감성)
    emoji.style.position = 'fixed'; // 스크롤을 내려도 현재 보이는 화면에 나타남
    emoji.style.left = Math.random() * 100 + 'vw';
    emoji.style.top = '-50px';
    emoji.style.fontSize = Math.random() * 30 + 20 + 'px';
    emoji.style.zIndex = '-1'; // 배너와 이미지 슬롯 뒤쪽으로 배치
    emoji.style.pointerEvents = 'none'; // 클릭 방해 방지
    
    // 낙하 및 회전 애니메이션 시간
    const duration = Math.random() * 2 + 3; 
    emoji.style.transition = `transform ${duration}s linear, opacity ${duration}s`;
    
    document.body.appendChild(emoji);

    // 애니메이션 실행
    setTimeout(() => {
        const rotation = Math.random() > 0.5 ? 360 : -360;
        // fixed 좌표이므로 현재 뷰포트 높이(window.innerHeight) 기준으로 낙하
        emoji.style.transform = `translateY(${window.innerHeight + 100}px) rotate(${rotation}deg)`;
        emoji.style.opacity = '0';
    }, 100);

    // 화면 밖으로 나가면 요소 삭제
    setTimeout(() => {
        emoji.remove();
    }, duration * 1000);
}

// 0.2초마다 이모지 생성 (메인 페이지와 동일한 밀도)
setInterval(createEmoji, 200);