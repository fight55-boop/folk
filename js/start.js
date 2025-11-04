

/* 点击开始游戏 */
function startGame() {
    window.location.href = "game.html"; // 跳转到游戏主页面
}


function continueGame() {
    window.location.href = "game.html?load=saved";

}

function returnHome() {
    window.location.href = "index.html"; // 返回首页
}

const audio = document.getElementById('bgMusic');

function toggleMusic() {
    if (audio.paused) {
        audio.play();
    } else {
        audio.pause();
    }
}

function changeVolume(delta) {
    audio.volume = Math.max(0, Math.min(1, audio.volume + delta));
}

// 页面加载后自动播放（需要用户交互）
document.addEventListener('click', function () {
    audio.play().catch(e => console.log('自动播放被阻止'));
}, { once: true });