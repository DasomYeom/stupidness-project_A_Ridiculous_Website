/* creator.js */

document.addEventListener('DOMContentLoaded', () => {
    // 🤪 이모지 비 효과 함수
    function createEmoji() {
        const emojis = ['🤪', '👾', '💾', '💿', '🤡', '🔥', '✨', '⭐', '🌈', '🎨', '🖌️', '📐'];
        const emoji = document.createElement('div');
        
        emoji.innerText = emojis[Math.floor(Math.random() * emojis.length)];
        
        // 이모지 스타일 설정
        emoji.style.cssText = `
            position: fixed;
            top: -50px;
            z-index: -1; /* 콘텐츠 뒤로 숨김 */
            pointer-events: none;
            left: ${Math.random() * 100}vw;
            font-size: ${Math.random() * 20 + 20}px;
        `;
        
        document.body.appendChild(emoji);

        // 애니메이션 설정 (떨어지면서 회전)
        const duration = Math.random() * 2000 + 3000; // 3~5초 사이
        const anim = emoji.animate([
            { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
            { transform: `translateY(${window.innerHeight + 100}px) rotate(360deg)`, opacity: 0 }
        ], { 
            duration: duration,
            easing: 'linear'
        });

        // 애니메이션 종료 후 요소 삭제
        anim.onfinish = () => emoji.remove();
    }

    // 0.3초마다 이모지 생성
    setInterval(createEmoji, 300);
});