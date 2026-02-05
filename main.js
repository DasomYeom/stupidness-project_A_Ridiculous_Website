let scrollY = 0;
const container = document.getElementById('scroll-container');

// --- 1. 스크롤 연타 시스템 ---
document.getElementById('scroll-btn').addEventListener('click', () => {
    scrollY = Math.max(scrollY - 300, 0); 
});

// --- 2. 자동 하강 및 화면 업데이트 ---
function updateScroll() {
    const totalHeight = container.offsetHeight;
    const maxScroll = totalHeight - window.innerHeight;
    
    if (scrollY < maxScroll) {
        scrollY += 3; 
    } else {
        scrollY = maxScroll; 
    }
    
    container.style.transform = `translate3d(0, ${-Math.round(scrollY)}px, 0)`;
    requestAnimationFrame(updateScroll);
}
requestAnimationFrame(updateScroll);

// --- 3. 물리 엔진: 아이콘 낙하 및 드래그 & 드롭 ---
const items = document.querySelectorAll('.icon-card'); // 아이콘 4개 선택
const dropTarget = document.getElementById('drop-target');

const gravity = 0.6;   // 중력 세기
const bounce = 0.5;    // 바닥/벽 충돌 시 튕기는 정도
const friction = 0.98; // 공기 저항/마찰

// 아이콘들을 물리 객체로 변환
let physicsObjects = Array.from(items).map((item, index) => ({
    element: item,
    x: (window.innerWidth / 5) * (index + 1), // 처음에 나란히 배치
    y: -200 - (Math.random() * 300),          // 화면 위쪽 밖에서 시작
    vx: (Math.random() - 0.5) * 10,           // 랜덤 좌우 속도
    vy: 0,
    isDragging: false
}));

function applyPhysics() {
    physicsObjects.forEach(obj => {
        if (obj.isDragging) return; // 드래그 중에는 물리 연산 중단

        // 중력 및 속도 연산
        obj.vy += gravity;
        obj.vx *= friction;
        obj.x += obj.vx;
        obj.y += obj.vy;

        // 바닥 충돌 (설명창 윈도우 쯤에서 멈추게 설정)
        const totalHeight = container.offsetHeight; 
        const ground = totalHeight - obj.element.offsetHeight;

        if (obj.y > ground) {
            obj.y = ground;
            obj.vy *= -bounce;
        }

        // 벽 충돌 (좌우 화면 밖으로 나가지 않게)
        if (obj.x < 0 || obj.x > window.innerWidth - obj.element.offsetWidth) {
            obj.vx *= -bounce;
            obj.x = obj.x < 0 ? 0 : window.innerWidth - obj.element.offsetWidth;
        }

        obj.element.style.transform = `translate3d(${obj.x}px, ${obj.y}px, 0)`;
    });

    requestAnimationFrame(applyPhysics);
}
requestAnimationFrame(applyPhysics);

// 드래그 기능 구현
physicsObjects.forEach(obj => {
    obj.element.addEventListener('mousedown', (e) => {
        obj.isDragging = true;
        obj.vx = 0;
        obj.vy = 0;

        // 마우스와 아이콘 사이의 간격 계산
        let shiftX = e.clientX - obj.element.getBoundingClientRect().left;
        let shiftY = e.clientY - obj.element.getBoundingClientRect().top;

        function onMouseMove(e) {
            // 마우스 따라 이동 (스크롤 값 보정)
            obj.x = e.clientX - shiftX;
            obj.y = e.clientY - shiftY + scrollY; 
            obj.element.style.transform = `translate3d(${obj.x}px, ${obj.y}px, 0)`;
        }

        document.addEventListener('mousemove', onMouseMove);

        document.onmouseup = function() {
            document.removeEventListener('mousemove', onMouseMove);
            obj.isDragging = false;
            document.onmouseup = null;

            // 드롭 박스에 들어갔는지 확인
            checkDrop(obj);
        };
    });

    // 브라우저 기본 드래그 방지
    obj.element.ondragstart = function() { return false; };
});

// 드롭 성공 판정 및 페이지 이동 (알림창 제거 버전)
function checkDrop(obj) {
    const rect1 = obj.element.getBoundingClientRect();
    const rect2 = dropTarget.getBoundingClientRect();

    // 두 영역이 겹치는지 계산
    const isOverlapping = !(rect1.right < rect2.left || 
                            rect1.left > rect2.right || 
                            rect1.bottom < rect2.top || 
                            rect1.top > rect2.bottom);

    if (isOverlapping) {
        obj.element.style.opacity = "0"; // 아이콘이 사라지는 효과
        
        let targetPage = "";
        
        // 아이콘 ID에 따른 이동 경로 설정
        if (obj.element.id === "video-icon") {
            targetPage = "video.html";
        } else if (obj.element.id === "image-icon") {
            targetPage = "image.html";
        } else if (obj.element.id === "add-icon") {
            targetPage = "add.html"; 
        } else {
            targetPage = "creator.html";
        }

        // 🚨 alert 부분을 삭제하여 바로 이동하게 만듭니다.
        window.location.href = targetPage; 
    }
}

// --- 4. 도망가는 버튼 (기존 로직 유지) ---
const closeBtn = document.getElementById('close-btn');
if (closeBtn) {
    closeBtn.addEventListener('mouseover', () => {
        closeBtn.style.position = 'absolute';
        closeBtn.style.left = Math.random() * 80 + '%';
        closeBtn.style.top = Math.random() * 80 + '%';
    });
}

// --- 푸터 버튼 클릭 시 페이지 이동 ---

// 1. Description 버튼 -> 메인이나 설명 페이지로
document.getElementById('footer-desc').addEventListener('click', () => {
    window.location.href = "desc.html"; // 또는 설명 전용 페이지
});

// 2. About_Creator 버튼 -> 제작자 페이지로
document.getElementById('footer-creator').addEventListener('click', () => {
    window.location.href = "creator.html";
});

// 3. About_This_Page 버튼 -> 페이지 정보 페이지로
document.getElementById('footer-page').addEventListener('click', () => {
    window.location.href = "desc.html"; // 혹은 관련 페이지
});

// --- 설명창 버튼 이벤트 ---

const adImages = ['add1.png', 'add2.png', 'add3.png', 'add4.png'];

// 1. "I got it" 버튼 -> 하트 뿅뿅
document.querySelector('.pill-btn:nth-child(1)').addEventListener('click', () => {
    for(let i=0; i<15; i++) {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerHTML = '❤️';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.top = '100vh';
        heart.style.animationDelay = Math.random() * 1 + 's';
        document.getElementById('heart-container').appendChild(heart);
        
        // 애니메이션 끝나면 제거
        setTimeout(() => heart.remove(), 3000);
    }
});

// 2. "Whatt?" 버튼 이벤트 수정
document.querySelector('.pill-btn:nth-child(2)').addEventListener('click', () => {
    const newAd = document.createElement('div');
    newAd.className = 'window ad-window';
    
// 랜덤 이미지 선택
    const randomImg = adImages[Math.floor(Math.random() * adImages.length)];
    
    newAd.innerHTML = `
        <div class="win-header blue">
            <span>URGENT MESSAGE</span>
            <button class="win-close-btn" onclick="this.closest('.ad-window').remove()">X</button>
        </div>
        <div class="win-body ad-content">
            <img src="${randomImg}" style="width:100%; display:block;">
        </div>
    `;

    // 랜덤 위치 및 우선순위 설정
    newAd.style.left = Math.random() * 60 + '%';
    newAd.style.top = Math.random() * 60 + '%';
    newAd.style.position = 'fixed';
    newAd.style.zIndex = "2000"; // 광고가 다른 요소들보다 항상 위에 보이게 함
    
    document.body.appendChild(newAd);
});