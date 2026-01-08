// ===== 앱 상태 관리 =====
const AppState = {
    currentScreen: 'splash-screen',
    userType: 'tenant', // 'tenant' or 'landlord'
    isLoggedIn: false,
    navigationHistory: [],
    user: null
};

// ===== 화면 매핑 =====
const screenMap = {
    'tenant-home': 'tenant-home',
    'landlord-home': 'landlord-home',
    'payment': 'payment-screen',
    'contract': 'contract-screen',
    'safety': 'safety-screen',
    'repair': 'repair-screen',
    'services': 'services-screen',
    'payment-history': 'payment-history-screen',
    'mypage': 'mypage-screen',
    'settings': 'mypage-screen',
    'chat': 'tenant-home', // 채팅은 추후 구현
    'landlord-tenants': 'landlord-home',
    'landlord-revenue': 'landlord-home',
    'landlord-contracts': 'landlord-home',
    'landlord-repairs': 'landlord-home',
    'landlord-analytics': 'landlord-home',
    'landlord-insurance': 'landlord-home',
    'landlord-mypage': 'mypage-screen'
};

// ===== 초기화 =====
document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    // 스플래시 화면 표시 후 로그인 화면으로 전환
    setTimeout(() => {
        showScreen('login-screen');
    }, 2000);

    // 사용자 타입 선택 이벤트
    setupUserTypeSelector();

    // 결제 수단 선택 이벤트
    setupPaymentMethods();

    // 필터 버튼 이벤트
    setupFilterButtons();
}

// ===== 사용자 타입 선택 =====
function setupUserTypeSelector() {
    const userTypeBtns = document.querySelectorAll('.user-type-btn');

    userTypeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            userTypeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            AppState.userType = btn.dataset.type;
        });
    });
}

// ===== 결제 수단 선택 =====
function setupPaymentMethods() {
    const methodItems = document.querySelectorAll('.method-item');

    methodItems.forEach(item => {
        item.addEventListener('click', () => {
            methodItems.forEach(m => m.classList.remove('active'));
            item.classList.add('active');
            item.querySelector('input').checked = true;
        });
    });
}

// ===== 필터 버튼 =====
function setupFilterButtons() {
    const filterBtns = document.querySelectorAll('.filter-btn');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const parent = btn.parentElement;
            parent.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
}

// ===== 화면 전환 =====
function showScreen(screenId) {
    // 모든 화면 숨기기
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });

    // 대상 화면 표시
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.add('active');
        AppState.currentScreen = screenId;
    }
}

function navigate(route, params = {}) {
    // 네비게이션 히스토리에 현재 화면 저장
    AppState.navigationHistory.push(AppState.currentScreen);

    // 화면 ID 가져오기
    let screenId = screenMap[route] || route;

    // 특수 처리
    if (route === 'chat') {
        showToast('채팅 기능은 준비 중입니다');
        return;
    }

    if (route.startsWith('landlord-') && route !== 'landlord-home' && route !== 'landlord-mypage') {
        showToast('해당 기능은 준비 중입니다');
        return;
    }

    if (route === 'service-detail') {
        showToast('서비스 상세 페이지 준비 중입니다');
        return;
    }

    if (route === 'tenant-detail') {
        showToast('세입자 상세 정보 준비 중입니다');
        return;
    }

    showScreen(screenId);
    updateBottomNav(route);
}

function goBack() {
    if (AppState.navigationHistory.length > 0) {
        const previousScreen = AppState.navigationHistory.pop();
        showScreen(previousScreen);

        // 하단 네비게이션 업데이트
        if (previousScreen === 'tenant-home' || previousScreen === 'landlord-home') {
            updateBottomNav(previousScreen.replace('-home', ''));
        }
    } else {
        // 홈으로 이동
        const homeScreen = AppState.userType === 'tenant' ? 'tenant-home' : 'landlord-home';
        showScreen(homeScreen);
    }
}

// ===== 하단 네비게이션 업데이트 =====
function updateBottomNav(route) {
    const bottomNavs = document.querySelectorAll('.bottom-nav');

    bottomNavs.forEach(nav => {
        nav.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');

            const label = item.querySelector('.nav-label').textContent;

            // 라우트에 따라 활성화
            if (route === 'tenant-home' && label === '홈') item.classList.add('active');
            if (route === 'landlord-home' && label === '홈') item.classList.add('active');
            if (route === 'payment' && label === '납부') item.classList.add('active');
            if (route === 'contract' && label === '계약') item.classList.add('active');
            if (route === 'services' && label === '서비스') item.classList.add('active');
            if (route === 'mypage' && label === 'MY') item.classList.add('active');
        });
    });
}

// ===== 로그인 처리 =====
function handleLogin() {
    // 카카오 로그인 시뮬레이션
    showToast('카카오 계정으로 로그인 중...');

    setTimeout(() => {
        AppState.isLoggedIn = true;
        AppState.user = {
            name: AppState.userType === 'tenant' ? '김민수' : '박건물',
            type: AppState.userType
        };

        // 사용자 타입에 따라 홈 화면으로 이동
        const homeScreen = AppState.userType === 'tenant' ? 'tenant-home' : 'landlord-home';
        showScreen(homeScreen);

        showToast(`${AppState.user.name}님, 환영합니다!`);
    }, 1500);
}

function handleDemoLogin() {
    AppState.isLoggedIn = true;
    AppState.user = {
        name: AppState.userType === 'tenant' ? '김민수' : '박건물',
        type: AppState.userType
    };

    // 사용자 타입에 따라 홈 화면으로 이동
    const homeScreen = AppState.userType === 'tenant' ? 'tenant-home' : 'landlord-home';
    showScreen(homeScreen);

    showToast('데모 모드로 시작합니다');
}

function handleLogout() {
    AppState.isLoggedIn = false;
    AppState.user = null;
    AppState.navigationHistory = [];

    showScreen('login-screen');
    showToast('로그아웃 되었습니다');
}

// ===== 알림 =====
function showNotifications() {
    openModal('notification-modal');
}

// ===== 결제 처리 =====
function processPayment() {
    showToast('결제 처리 중...');

    setTimeout(() => {
        // 현재 시간 설정
        const now = new Date();
        const dateTimeStr = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, '0')}.${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
        document.getElementById('payment-datetime').textContent = dateTimeStr;

        openModal('payment-success-modal');
    }, 2000);
}

// ===== 수리 요청 =====
function selectRepairCategory(category) {
    // 카테고리 버튼 활성화
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
    event.currentTarget.classList.add('selected');

    // 폼 표시
    document.getElementById('repair-form').style.display = 'block';

    // 스크롤
    document.getElementById('repair-form').scrollIntoView({ behavior: 'smooth' });
}

function submitRepair() {
    showToast('수리 요청이 접수되었습니다');

    setTimeout(() => {
        goBack();
    }, 1500);
}

// ===== 모달 =====
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
    }
}

// 모달 외부 클릭 시 닫기
document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
});

// ===== 토스트 메시지 =====
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}

// ===== 건물 선택 (임대인) =====
document.querySelectorAll('.building-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        if (this.classList.contains('add')) {
            showToast('건물 추가 기능은 준비 중입니다');
            return;
        }

        document.querySelectorAll('.building-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
    });
});

// ===== 알림 아이템 클릭 =====
document.querySelectorAll('.alert-action').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const alertItem = btn.closest('.alert-item');

        if (alertItem.classList.contains('expiring')) {
            showToast('갱신 요청을 보냈습니다');
        } else if (alertItem.classList.contains('repair')) {
            navigate('repair');
        }
    });
});

// ===== 계약 서류 클릭 =====
document.querySelectorAll('.document-item').forEach(item => {
    item.addEventListener('click', () => {
        showToast('서류 뷰어 기능은 준비 중입니다');
    });
});

// ===== 보험 가입 버튼 =====
document.querySelector('.insurance-btn')?.addEventListener('click', () => {
    showToast('보험 가입 페이지로 이동합니다');
});

// ===== 메뉴 행 클릭 =====
document.querySelectorAll('.menu-row').forEach(row => {
    row.addEventListener('click', () => {
        const menuText = row.querySelector('.menu-text').textContent;
        showToast(`${menuText} 기능은 준비 중입니다`);
    });
});

// ===== 프로필 편집 =====
document.querySelector('.edit-btn')?.addEventListener('click', () => {
    showToast('프로필 편집 기능은 준비 중입니다');
});

// ===== 서비스 아이템 클릭 효과 =====
document.querySelectorAll('.service-item, .recommend-card').forEach(item => {
    item.addEventListener('click', () => {
        showToast('서비스 상세 페이지 준비 중입니다');
    });
});

// ===== 계약 액션 버튼 =====
document.querySelectorAll('.action-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        if (btn.classList.contains('primary')) {
            showToast('계약서 다운로드를 시작합니다');
        } else {
            showToast('계약 갱신 문의를 요청했습니다');
        }
    });
});

// ===== 터치 피드백 =====
document.querySelectorAll('button, .menu-item, .tenant-item, .notification-item').forEach(el => {
    el.addEventListener('touchstart', function() {
        this.style.opacity = '0.7';
    });

    el.addEventListener('touchend', function() {
        this.style.opacity = '1';
    });
});

// ===== 디버그 (개발용) =====
console.log('카카오 리빙 앱이 로드되었습니다.');
