/* add.js */

const adList = ['add1.png', 'add2.png', 'add3.png', 'add4.png', 'add5.png', 'add6.png', 'add7.png', 'add8.png', 'add9.png', 'add10.png', 'add11.png', 'add12.png']; 
let currentAdIndex = 0;

// 이미지 저장 (전역 함수)
function saveAdImage() {
    // 1. 현재 화면에 보이는 이미지 요소를 가져옵니다.
    const adImg = document.getElementById('main-ad-img');
    
    if (!adImg) {
        console.error("이미지 요소를 찾을 수 없습니다.");
        return;
    }

    // 2. 가상의 앵커(a) 태그 생성
    const link = document.createElement('a');
    
    // 3. 이미지의 실제 경로(src)를 링크에 넣습니다.
    link.href = adImg.src; 
    
    // 4. 저장될 파일 이름을 지정합니다. (원본 파일명 유지)
    // URL에서 파일명만 추출하여 다운로드 시 이름으로 사용합니다.
    const fileName = adImg.src.split('/').pop();
    link.download = fileName; 
    
    // 5. 문서에 붙였다가 클릭 후 바로 삭제 (다운로드 트리거)
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    alert("This masterpiece has been saved to your computer! ❤️");
}

document.addEventListener('DOMContentLoaded', () => {
    const adImgElement = document.getElementById('main-ad-img');
    const nextBtn = document.getElementById('next-ad-btn');
    const backBtn = document.getElementById('runaway-back-btn');

    // 다음 이미지 교체
    nextBtn.addEventListener('click', () => {
        currentAdIndex = (currentAdIndex + 1) % adList.length;
        adImgElement.src = adList[currentAdIndex];
    });

    // --- 도망가는 버튼 기믹 내부 ---
backBtn.addEventListener('mouseover', () => {
    const x = Math.random() * (window.innerWidth - backBtn.clientWidth);
    const y = Math.random() * (window.innerHeight - backBtn.clientHeight);
    backBtn.style.position = 'fixed';
    backBtn.style.left = x + 'px';
    backBtn.style.top = y + 'px';
    backBtn.style.zIndex = '10000';
});

// 🚨 추가: 실제로 버튼을 클릭했을 때의 동작
backBtn.addEventListener('click', () => {
    window.location.href = 'main.html';
});
    // 🤪 이모지 비 효과
    function createEmoji() {
        const emojis = ['🤪', '👾', '💾', '💿', '🤡', '🔥', '✨', '⭐'];
        const emoji = document.createElement('div');
        emoji.innerText = emojis[Math.floor(Math.random() * emojis.length)];
        emoji.style.cssText = `
            position: fixed; top: -50px; z-index: -1; pointer-events: none;
            left: ${Math.random() * 100}vw; font-size: ${Math.random() * 20 + 20}px;
        `;
        document.body.appendChild(emoji);

        const duration = Math.random() * 2000 + 3000;
        const anim = emoji.animate([
            { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
            { transform: `translateY(${window.innerHeight + 100}px) rotate(360deg)`, opacity: 0 }
        ], { duration: duration });

        anim.onfinish = () => emoji.remove();
    }
    setInterval(createEmoji, 300);
});