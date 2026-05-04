// 关羽过五关斩六将 - v3.2 攻击动画+障碍物版

const CANVAS_WIDTH = 800;
const CANVAS_HEIGHT = 600;
const PLAYER_SIZE = 40;
const TILE_SIZE = 40;

const LEVELS = [
    { name: '东岭关', boss: '孔秀', bossTitle: '东岭关守将', rooms: 3, bgColor: '#1a2a3a' },
    { name: '洛阳', boss: '孟坦', bossTitle: '洛阳守将', rooms: 4, bgColor: '#2a1a2a' },
    { name: '汜水关', boss: '卞喜', bossTitle: '汜水关守将', rooms: 4, bgColor: '#1a2a1a' },
    { name: '荥阳', boss: '王植', bossTitle: '荥阳太守', rooms: 5, bgColor: '#2a2a1a' },
    { name: '黄河渡口', boss: '秦琪', bossTitle: '渡口守将', rooms: 5, bgColor: '#1a1a2a' }
];

// 绘制关羽
function drawGuanYu(ctx, x, y, size, facing, attackPhase) {
    ctx.save();
    ctx.translate(x, y);
    
    // 攻击动画 - 挥刀效果
    if (attackPhase > 0) {
        const swingAngle = (1 - attackPhase) * Math.PI * 0.8;
        ctx.rotate(swingAngle);
    }
    
    // 身体
    ctx.fillStyle = '#228b22';
    ctx.beginPath();
    ctx.ellipse(0, 8, size * 0.35, size * 0.45, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#006400';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    // 铠甲
    ctx.fillStyle = '#ffd700';
    ctx.fillRect(-size * 0.15, 0, size * 0.3, size * 0.15);
    
    // 头
    ctx.fillStyle = '#f5deb3';
    ctx.beginPath();
    ctx.arc(0, -size * 0.25, size * 0.28, 0, Math.PI * 2);
    ctx.fill();
    
    // 胡须
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(0, -size * 0.08, size * 0.2, size * 0.12, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // 头巾
    ctx.fillStyle = '#228b22';
    ctx.beginPath();
    ctx.moveTo(-size * 0.3, -size * 0.3);
    ctx.lineTo(0, -size * 0.6);
    ctx.lineTo(size * 0.3, -size * 0.3);
    ctx.closePath();
    ctx.fill();
    
    ctx.fillStyle = '#ffd700';
    ctx.fillRect(-size * 0.03, -size * 0.58, size * 0.06, size * 0.1);
    
    // 眼睛
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(-size * 0.1, -size * 0.28, size * 0.04, 0, Math.PI * 2);
    ctx.arc(size * 0.1, -size * 0.28, size * 0.04, 0, Math.PI * 2);
    ctx.fill();
    
    // 挥刀动画
    if (attackPhase > 0) {
        // 刀光轨迹
        ctx.strokeStyle = `rgba(255, 215, 0, ${attackPhase})`;
        ctx.lineWidth = 4;
        ctx.beginPath();
        const startAngle = -Math.PI * 0.4;
        const endAngle = Math.PI * 0.4 + (1 - attackPhase) * Math.PI * 0.6;
        ctx.arc(0, 0, size * 0.7, startAngle, endAngle);
        ctx.stroke();
        
        // 刀光特效
        ctx.fillStyle = `rgba(255, 255, 255, ${attackPhase * 0.5})`;
        ctx.beginPath();
        ctx.arc(facing.x * size * 0.6, facing.y * size * 0.6, size * 0.15, 0, Math.PI * 2);
        ctx.fill();
    }
    
    // 青龙偃月刀
    ctx.strokeStyle = '#c0c0c0';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(facing.x * size * 0.6, facing.y * size * 0.6);
    ctx.stroke();
    
    // 刀刃
    ctx.fillStyle = '#ffd700';
    ctx.beginPath();
    ctx.moveTo(facing.x * size * 0.6, facing.y * size * 0.6);
    ctx.lineTo(facing.x * size * 0.6 + facing.y * size * 0.15, facing.y * size * 0.6 - facing.x * size * 0.15);
    ctx.lineTo(facing.x * size * 0.7 + facing.y * size * 0.08, facing.y * size * 0.7 - facing.x * size * 0.08);
    ctx.lineTo(facing.x * size * 0.6 - facing.y * size * 0.15, facing.y * size * 0.6 + facing.x * size * 0.15);
    ctx.closePath();
    ctx.fill();
    
    ctx.restore();
}

// 绘制敌人
function drawEnemy(ctx, x, y, size, type) {
    ctx.save();
    ctx.translate(x, y);
    
    const colors = {
        infantry: { body: '#8b0000', head: '#4a0000' },
        archer: { body: '#800080', head: '#4a004a' },
        cavalry: { body: '#b8860b', head: '#6b4f00' },
        shield: { body: '#2f4f4f', head: '#1a2f2f' },
        officer: { body: '#800000', head: '#4a0000' },
        elite: { body: '#4b0082', head: '#2a0050' },
        boss: { body: '#dc143c', head: '#8b0000' }
    };
    
    const c = colors[type] || colors.infantry;
    
    ctx.fillStyle = c.body;
    ctx.beginPath();
    ctx.ellipse(0, 8, size * 0.32, size * 0.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    ctx.fillStyle = '#ffd700';
    ctx.fillRect(-size * 0.12, -size * 0.05, size * 0.24, size * 0.1);
    
    ctx.fillStyle = c.head;
    ctx.beginPath();
    ctx.arc(0, -size * 0.22, size * 0.24, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.fillStyle = '#333';
    ctx.beginPath();
    ctx.moveTo(-size * 0.24, -size * 0.35);
    ctx.lineTo(0, -size * 0.6);
    ctx.lineTo(size * 0.24, -size * 0.35);
    ctx.closePath();
    ctx.fill();
    
    if (type === 'elite' || type === 'boss') {
        ctx.fillStyle = '#ffd700';
        ctx.beginPath();
        ctx.arc(0, -size * 0.55, size * 0.08, 0, Math.PI * 2);
        ctx.fill();
    }
    
    ctx.fillStyle = type === 'boss' ? '#ff0000' : '#fff';
    ctx.beginPath();
    ctx.arc(-size * 0.12, -size * 0.25, size * 0.06, 0, Math.PI * 2);
    ctx.arc(size * 0.12, -size * 0.25, size * 0.06, 0, Math.PI * 2);
    ctx.fill();
    
    if (type === 'shield') {
        ctx.fillStyle = '#696969';
        ctx.beginPath();
        ctx.ellipse(-size * 0.4, size * 0.1, size * 0.15, size * 0.25, -0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffd700';
        ctx.stroke();
    }
    
    if (type === 'archer') {
        ctx.strokeStyle = '#8b4513';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(size * 0.4, size * 0.1, size * 0.25, -Math.PI/3, Math.PI/3);
        ctx.stroke();
    }
    
    ctx.restore();
}

// 绘制障碍物
function drawObstacles(ctx, obstacles) {
    obstacles.forEach(obs => {
        ctx.save();
        ctx.translate(obs.x + obs.width/2, obs.y + obs.height/2);
        
        // 岩石/墙壁
        if (obs.type === 'rock' || obs.type === 'wall') {
            // 主体
            ctx.fillStyle = '#4a4a4a';
            ctx.fillRect(-obs.width/2, -obs.height/2, obs.width, obs.height);
            
            // 高光
            ctx.fillStyle = '#6a6a6a';
            ctx.fillRect(-obs.width/2 + 2, -obs.height/2 + 2, obs.width - 4, obs.height * 0.3);
            
            // 阴影
            ctx.fillStyle = '#2a2a2a';
            ctx.fillRect(-obs.width/2, obs.height/2 - obs.height * 0.3, obs.width, obs.height * 0.3);
            
            // 边缘
            ctx.strokeStyle = '#333';
            ctx.lineWidth = 3;
            ctx.strokeRect(-obs.width/2, -obs.height/2, obs.width, obs.height);
            
            // 纹理
            ctx.fillStyle = '#3a3a3a';
            ctx.beginPath();
            ctx.arc(-obs.width * 0.2, 0, obs.width * 0.1, 0, Math.PI * 2);
            ctx.arc(obs.width * 0.15, obs.height * 0.1, obs.width * 0.08, 0, Math.PI * 2);
            ctx.fill();
        }
        
        // 木桶/箱子
        if (obs.type === 'barrel') {
            ctx.fillStyle = '#8b4513';
            ctx.beginPath();
            ctx.ellipse(0, 0, obs.width/2, obs.height/2, 0, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.strokeStyle = '#5a3313';
            ctx.lineWidth = 3;
            ctx.stroke();
            
            // 铁环
            ctx.strokeStyle = '#696969';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.ellipse(0, -obs.height * 0.2, obs.width * 0.35, obs.height * 0.1, 0, 0, Math.PI * 2);
            ctx.stroke();
            ctx.beginPath();
            ctx.ellipse(0, obs.height * 0.2, obs.width * 0.35, obs.height * 0.1, 0, 0, Math.PI * 2);
            ctx.stroke();
        }
        
        // 栅栏
        if (obs.type === 'fence') {
            ctx.strokeStyle = '#8b4513';
            ctx.lineWidth = 4;
            
            // 横杆
            ctx.beginPath();
            ctx.moveTo(-obs.width/2, -obs.height * 0.3);
            ctx.lineTo(obs.width/2, -obs.height * 0.3);
            ctx.moveTo(-obs.width/2, obs.height * 0.3);
            ctx.lineTo(obs.width/2, obs.height * 0.3);
            ctx.stroke();
            
            // 竖杆
            for (let i = 0; i < 3; i++) {
                const px = -obs.width/2 + (i + 0.5) * (obs.width/3);
                ctx.beginPath();
                ctx.moveTo(px, -obs.height/2);
                ctx.lineTo(px, obs.height/2);
                ctx.stroke();
            }
            
            // 木纹
            ctx.strokeStyle = '#6b3d13';
            ctx.lineWidth = 1;
            for (let i = 0; i < 2; i++) {
                const py = -obs.height * 0.2 + i * obs.height * 0.4;
                ctx.beginPath();
                ctx.moveTo(-obs.width/2 + 5, py);
                ctx.lineTo(obs.width/2 - 5, py);
                ctx.stroke();
            }
        }
        
        // 河流/水坑
        if (obs.type === 'water') {
            ctx.fillStyle = '#1e90ff';
            ctx.fillRect(-obs.width/2, -obs.height/2, obs.width, obs.height);
            
            // 波纹
            ctx.strokeStyle = 'rgba(255,255,255,0.4)';
            ctx.lineWidth = 2;
            const t = Date.now() / 500;
            for (let i = 0; i < 3; i++) {
                const y = -obs.height/2 + (i + 0.5) * (obs.height/4) + Math.sin(t + i) * 3;
                ctx.beginPath();
                ctx.moveTo(-obs.width/2 + 5, y);
                ctx.quadraticCurveTo(0, y + Math.sin(t + i) * 5, obs.width/2 - 5, y);
                ctx.stroke();
            }
            
            // 边缘
            ctx.strokeStyle = '#104e8b';
            ctx.lineWidth = 2;
            ctx.strokeRect(-obs.width/2, -obs.height/2, obs.width, obs.height);
        }
        
        // 树
        if (obs.type === 'tree') {
            // 树干
            ctx.fillStyle = '#5a3313';
            ctx.fillRect(-obs.width * 0.15, -obs.height * 0.2, obs.width * 0.3, obs.height * 0.7);
            
            // 树冠
            ctx.fillStyle = '#228b22';
            ctx.beginPath();
            ctx.arc(0, -obs.height * 0.3, obs.width * 0.45, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#006400';
            ctx.lineWidth = 2;
            ctx.stroke();
            
            // 叶子细节
            ctx.fillStyle = '#2e8b2e';
            ctx.beginPath();
            ctx.arc(-obs.width * 0.15, -obs.height * 0.35, obs.width * 0.2, 0, Math.PI * 2);
            ctx.arc(obs.width * 0.1, -obs.height * 0.25, obs.width * 0.15, 0, Math.PI * 2);
            ctx.fill();
        }
        
        ctx.restore();
    });
}

// 碰撞检测
function checkCollision(x, y, size, obstacles) {
    const halfSize = size / 2;
    
    for (const obs of obstacles) {
        if (x + halfSize > obs.x && x - halfSize < obs.x + obs.width &&
            y + halfSize > obs.y && y - halfSize < obs.y + obs.height) {
            return obs;
        }
    }
    return null;
}

// 生成障碍物
function generateObstacles(levelIndex) {
    const obstacles = [];
    const count = 5 + levelIndex * 2;
    
    for (let i = 0; i < count; i++) {
        let obs;
        let attempts = 0;
        
        do {
            const type = ['rock', 'barrel', 'fence', 'tree'][Math.floor(Math.random() * 4)];
            const w = type === 'fence' ? 80 + Math.random() * 40 : 40 + Math.random() * 30;
            const h = type === 'fence' ? 20 : 40 + Math.random() * 30;
            
            obs = {
                type,
                x: 60 + Math.random() * (CANVAS_WIDTH - 120 - w),
                y: 60 + Math.random() * (CANVAS_HEIGHT - 120 - h),
                width: w,
                height: h
            };
            attempts++;
        } while (attempts < 20 && isOverlapping(obs, obstacles));
        
        if (attempts < 20) {
            obstacles.push(obs);
        }
    }
    
    // 保证玩家出生点附近没有障碍物
    obstacles = obstacles.filter(o => {
        const cx = o.x + o.width/2;
        const cy = o.y + o.height/2;
        const dist = Math.sqrt(Math.pow(cx - CANVAS_WIDTH/2, 2) + Math.pow(cy - (CANVAS_HEIGHT - 80), 2));
        return dist > 100;
    });
    
    return obstacles;
}

function isOverlapping(newObs, obstacles) {
    for (const obs of obstacles) {
        if (newObs.x < obs.x + obs.width + 30 &&
            newObs.x + newObs.width + 30 > obs.x &&
            newObs.y < obs.y + obs.height + 30 &&
            newObs.y + newObs.height + 30 > obs.y) {
            return true;
        }
    }
    return false;
}

// 游戏状态
const game = {
    canvas: null, ctx: null,
    state: 'menu',
    currentLevel: 0,
    score: 0, kills: 0, deaths: 0, time: 0,
    roomsCleared: 0, totalRooms: 0,
    
    player: null,
    enemies: [],
    items: [],
    bombs: [],
    boss: null,
    particles: [],
    obstacles: [],
    
    keys: {},
    lastTime: 0
};

function createPlayer() {
    return {
        x: CANVAS_WIDTH / 2,
        y: CANVAS_HEIGHT - 80,
        size: PLAYER_SIZE,
        health: 12, maxHealth: 12,
        speed: 180,
        damage: 1,
        facing: { x: 0, y: -1 },
        bombs: 3,
        invincible: 0,
        attacking: 0
    };
}

function createEnemy(x, y, type) {
    const baseStats = {
        infantry: { hp: 2, speed: 70, dmg: 1 },
        archer: { hp: 2, speed: 50, dmg: 1 },
        shield: { hp: 4, speed: 40, dmg: 1 },
        officer: { hp: 5, speed: 60, dmg: 2 },
        elite: { hp: 8, speed: 80, dmg: 2 }
    };
    
    const stats = baseStats[type] || baseStats.infantry;
    
    return {
        x, y, type, size: 36,
        health: stats.hp, maxHealth: stats.hp,
        speed: stats.speed, damage: stats.dmg,
        attackCD: 0, knockback: { x: 0, y: 0 },
        active: true
    };
}

function initGame() {
    game.canvas = document.getElementById('game-canvas');
    game.ctx = game.canvas.getContext('2d');
    game.canvas.width = CANVAS_WIDTH;
    game.canvas.height = CANVAS_HEIGHT;
    
    document.getElementById('start-btn').onclick = startGame;
    document.getElementById('resume-btn').onclick = resumeGame;
    document.getElementById('restart-btn').onclick = restartGame;
    document.getElementById('retry-btn').onclick = restartGame;
    document.getElementById('victory-retry-btn').onclick = restartGame;
    
    window.addEventListener('keydown', (e) => {
        game.keys[e.code] = true;
        if (e.code === 'Escape') {
            if (game.state === 'playing') pauseGame();
            else if (game.state === 'paused') resumeGame();
        }
        if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
            e.preventDefault();
        }
    });
    
    window.addEventListener('keyup', (e) => game.keys[e.code] = false);
    
    game.lastTime = performance.now();
    requestAnimationFrame(gameLoop);
}

function startGame() {
    console.log('游戏开始!');
    game.state = 'levelIntro';
    game.currentLevel = 0;
    game.score = 0;
    game.kills = 0;
    game.deaths = 0;
    game.time = 0;
    game.player = createPlayer();
    game.enemies = [];
    game.items = [];
    game.bombs = [];
    game.boss = null;
    game.particles = [];
    game.obstacles = generateObstacles(0);
    
    document.getElementById('menu-screen').classList.add('hidden');
    
    const level = LEVELS[game.currentLevel];
    document.getElementById('level-name').textContent = `第${game.currentLevel + 1}关: ${level.name}`;
    document.getElementById('level-boss').textContent = `守将: ${level.boss}`;
    document.getElementById('rooms-left').textContent = level.rooms;
    game.totalRooms = level.rooms;
    game.roomsCleared = 0;
    
    document.getElementById('level-intro').classList.remove('hidden');
    
    setTimeout(() => {
        document.getElementById('level-intro').classList.add('hidden');
        game.state = 'playing';
        spawnEnemies();
        updateUI();
    }, 2500);
}

function spawnEnemies() {
    const count = 2 + game.currentLevel;
    for (let i = 0; i < count; i++) {
        let x, y, attempts = 0;
        do {
            x = 100 + Math.random() * (CANVAS_WIDTH - 200);
            y = 80 + Math.random() * (CANVAS_HEIGHT - 200);
            attempts++;
        } while (attempts < 30 && (
            checkCollision(x, y, 36, game.obstacles) ||
            Math.sqrt(Math.pow(x - game.player.x, 2) + Math.pow(y - game.player.y, 2)) < 150
        ));
        
        const types = ['infantry', 'infantry', 'archer', 'shield'];
        const type = types[Math.floor(Math.random() * types.length)];
        game.enemies.push(createEnemy(x, y, type));
    }
}

function updateUI() {
    const p = game.player;
    const hearts = Math.ceil(p.maxHealth / 2);
    document.getElementById('hearts').innerHTML = '';
    for (let i = 0; i < hearts; i++) {
        const div = document.createElement('div');
        div.className = 'heart' + (i * 2 + 1 > p.health ? ' empty' : '');
        document.getElementById('hearts').appendChild(div);
    }
    document.getElementById('level').textContent = game.currentLevel + 1;
    document.getElementById('room-info').textContent = `${game.roomsCleared + 1}/${game.totalRooms}`;
    document.getElementById('bombs').textContent = p.bombs;
    document.getElementById('score').textContent = game.score;
    document.getElementById('kills').textContent = game.kills;
}

function pauseGame() {
    game.state = 'paused';
    document.getElementById('pause-screen').classList.remove('hidden');
}

function resumeGame() {
    game.state = 'playing';
    document.getElementById('pause-screen').classList.add('hidden');
}

function restartGame() {
    document.getElementById('gameover-screen').classList.add('hidden');
    document.getElementById('victory-screen').classList.add('hidden');
    document.getElementById('pause-screen').classList.add('hidden');
    startGame();
}

function victory() {
    game.state = 'victory';
    const mins = Math.floor(game.time / 60);
    const secs = Math.floor(game.time % 60);
    
    document.getElementById('victory-score').textContent = game.score;
    document.getElementById('victory-kills').textContent = game.kills;
    document.getElementById('victory-deaths').textContent = game.deaths;
    document.getElementById('victory-time').textContent = `${mins}:${secs.toString().padStart(2, '0')}`;
    
    let eval_ = 'C';
    if (game.deaths === 0 && game.time < 600) eval_ = 'SSS';
    else if (game.deaths === 0 && game.time < 900) eval_ = 'SS';
    else if (game.deaths === 0) eval_ = 'S';
    else if (game.deaths <= 2) eval_ = 'A';
    else if (game.deaths <= 5) eval_ = 'B';
    
    document.getElementById('final-evaluation').textContent = eval_;
    document.getElementById('final-evaluation').className = eval_;
    document.getElementById('victory-screen').classList.remove('hidden');
}

function gameOver() {
    game.state = 'gameover';
    document.getElementById('final-score').textContent = game.score;
    document.getElementById('final-kills').textContent = game.kills;
    document.getElementById('final-level').textContent = game.currentLevel + 1;
    document.getElementById('gameover-screen').classList.remove('hidden');
}

function gameLoop(time) {
    const dt = Math.min((time - game.lastTime) / 1000, 0.1);
    game.lastTime = time;
    
    update(dt);
    render();
    
    requestAnimationFrame(gameLoop);
}

function update(dt) {
    if (game.state !== 'playing') return;
    
    game.time += dt;
    const p = game.player;
    
    // 攻击动画
    if (p.attacking > 0) p.attacking -= dt * 3;
    
    // 玩家移动
    let dx = 0, dy = 0;
    if (game.keys['KeyW'] || game.keys['ArrowUp']) dy -= 1;
    if (game.keys['KeyS'] || game.keys['ArrowDown']) dy += 1;
    if (game.keys['KeyA'] || game.keys['ArrowLeft']) dx -= 1;
    if (game.keys['KeyD'] || game.keys['ArrowRight']) dx += 1;
    
    if (dx !== 0 || dy !== 0) {
        const len = Math.sqrt(dx * dx + dy * dy);
        dx /= len; dy /= len;
        p.facing = { x: dx, y: dy };
        
        // 新位置
        const newX = p.x + dx * p.speed * dt;
        const newY = p.y + dy * p.speed * dt;
        
        // 碰撞检测
        if (!checkCollision(newX, p.y, p.size, game.obstacles)) {
            p.x = Math.max(p.size/2, Math.min(CANVAS_WIDTH - p.size/2, newX));
        }
        if (!checkCollision(p.x, newY, p.size, game.obstacles)) {
            p.y = Math.max(p.size/2, Math.min(CANVAS_HEIGHT - p.size/2, newY));
        }
    }
    
    // 攻击
    if (game.keys['Space'] && p.attacking <= 0) {
        game.keys['Space'] = false;
        p.attacking = 1;
        playerAttack();
    }
    
    // 炸弹
    if (game.keys['KeyB'] && p.bombs > 0) {
        game.keys['KeyB'] = false;
        placeBomb();
    }
    
    // 拾取
    if (game.keys['KeyQ']) {
        game.keys['KeyQ'] = false;
        quickPickup();
    }
    
    if (p.invincible > 0) p.invincible -= dt;
    
    // 更新炸弹
    game.bombs = game.bombs.filter(b => {
        b.timer -= dt;
        if (b.timer <= 0) {
            explodeBomb(b);
            return false;
        }
        return true;
    });
    
    // 更新敌人
    game.enemies.forEach(e => {
        if (!e.active) return;
        
        const edx = p.x - e.x;
        const edy = p.y - e.y;
        const dist = Math.sqrt(edx * edx + edy * edy);
        
        if (dist > 25) {
            const speed = e.speed + e.knockback.x;
            const nx = e.x + (edx / dist) * speed * dt + e.knockback.x * dt;
            const ny = e.y + (edy / dist) * speed * dt + e.knockback.y * dt;
            
            if (!checkCollision(nx, e.y, e.size, game.obstacles)) e.x = nx;
            if (!checkCollision(e.x, ny, e.size, game.obstacles)) e.y = ny;
        }
        
        e.knockback.x *= 0.9;
        e.knockback.y *= 0.9;
        
        e.x = Math.max(e.size/2, Math.min(CANVAS_WIDTH - e.size/2, e.x));
        e.y = Math.max(e.size/2, Math.min(CANVAS_HEIGHT - e.size/2, e.y));
        
        if (e.attackCD > 0) e.attackCD -= dt;
        
        if (dist < e.size/2 + p.size/2 + 5 && e.attackCD <= 0) {
            if (p.invincible <= 0) {
                p.health -= e.damage;
                p.invincible = 1;
                screenShake();
                updateUI();
            }
            e.attackCD = 1;
        }
    });
    
    // BOSS
    if (game.boss && game.boss.active) {
        const b = game.boss;
        const bdx = p.x - b.x;
        const bdy = p.y - b.y;
        const dist = Math.sqrt(bdx * bdx + bdy * bdy);
        
        if (dist > 70) {
            const nx = b.x + (bdx / dist) * b.speed * dt + b.knockback.x * dt;
            const ny = b.y + (bdy / dist) * b.speed * dt + b.knockback.y * dt;
            
            if (!checkCollision(nx, b.y, b.size, game.obstacles)) b.x = nx;
            if (!checkCollision(b.x, ny, b.size, game.obstacles)) b.y = ny;
        }
        
        b.knockback.x *= 0.9;
        b.knockback.y *= 0.9;
        
        b.x = Math.max(b.size/2, Math.min(CANVAS_WIDTH - b.size/2, b.x));
        b.y = Math.max(b.size/2, Math.min(CANVAS_HEIGHT - b.size/2, b.y));
        
        if (b.attackCD > 0) b.attackCD -= dt;
        if (b.skillTimer > 0) b.skillTimer -= dt;
        
        if (dist < b.size/2 + p.size/2 + 5 && b.attackCD <= 0) {
            if (p.invincible <= 0) {
                p.health -= b.damage;
                p.invincible = 1;
                screenShake();
                updateUI();
            }
            b.attackCD = 1.5;
        }
        
        if (b.skillTimer <= 0 && dist < 300) {
            bossSkill();
            b.skillTimer = 3;
        }
        
        b.projectiles = b.projectiles.filter(proj => {
            proj.x += proj.vx * dt;
            proj.y += proj.vy * dt;
            
            const dx = p.x - proj.x;
            const dy = p.y - proj.y;
            if (Math.sqrt(dx*dx + dy*dy) < p.size/2 + proj.size) {
                if (p.invincible <= 0) {
                    p.health -= 1;
                    p.invincible = 1;
                    updateUI();
                }
                return false;
            }
            return proj.x > -50 && proj.x < CANVAS_WIDTH + 50 && proj.y > -50 && proj.y < CANVAS_HEIGHT + 50;
        });
    }
    
    // 道具
    game.items = game.items.filter(item => {
        const dx = p.x - item.x;
        const dy = p.y - item.y;
        if (Math.sqrt(dx*dx + dy*dy) < p.size/2 + 15) {
            pickupItem(item);
            return false;
        }
        return true;
    });
    
    // 清理敌人
    game.enemies = game.enemies.filter(e => {
        if (!e.active) {
            game.kills++;
            game.score += 20;
            spawnLoot(e.x, e.y);
            updateUI();
            return false;
        }
        return true;
    });
    
    // 房间完成
    if (game.enemies.length === 0 && !game.boss) {
        if (game.roomsCleared < game.totalRooms - 1) {
            game.roomsCleared++;
            game.obstacles = generateObstacles(game.currentLevel);
            spawnEnemies();
        } else {
            spawnBoss();
        }
    }
    
    // BOSS死亡
    if (game.boss && !game.boss.active) {
        game.score += 500;
        game.kills++;
        for (let i = 0; i < 6; i++) {
            spawnLoot(game.boss.x + (Math.random()-0.5)*100, game.boss.y + (Math.random()-0.5)*100);
        }
        game.boss = null;
        updateUI();
        
        if (game.currentLevel < LEVELS.length - 1) {
            game.currentLevel++;
            setTimeout(() => {
                const level = LEVELS[game.currentLevel];
                game.totalRooms = level.rooms;
                game.roomsCleared = 0;
                game.bombs = [];
                game.items = [];
                game.obstacles = generateObstacles(game.currentLevel);
                game.state = 'levelIntro';
                document.getElementById('level-name').textContent = `第${game.currentLevel + 1}关: ${level.name}`;
                document.getElementById('level-boss').textContent = `守将: ${level.boss}`;
                document.getElementById('level-intro').classList.remove('hidden');
                setTimeout(() => {
                    document.getElementById('level-intro').classList.add('hidden');
                    game.state = 'playing';
                    spawnEnemies();
                    updateUI();
                }, 2500);
            }, 1000);
        } else {
            victory();
        }
    }
    
    // 玩家死亡
    if (p.health <= 0) {
        game.deaths++;
        if (game.deaths >= 3) {
            gameOver();
        } else {
            p.health = p.maxHealth;
            p.invincible = 2;
            p.bombs = 3;
            updateUI();
        }
    }
    
    // 粒子
    game.particles = game.particles.filter(p => {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= dt;
        return p.life > 0;
    });
}

function playerAttack() {
    const p = game.player;
    const range = 50;
    
    game.enemies.forEach(e => {
        if (!e.active) return;
        const dx = e.x - p.x;
        const dy = e.y - p.y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        
        if (dist < range + e.size/2) {
            const attackX = p.x + p.facing.x * range;
            const attackY = p.y + p.facing.y * range;
            const enemyDist = Math.sqrt(Math.pow(attackX - e.x, 2) + Math.pow(attackY - e.y, 2));
            
            if (enemyDist < range + e.size/2) {
                e.health -= p.damage;
                e.knockback.x = p.facing.x * 200;
                e.knockback.y = p.facing.y * 200;
                if (e.health <= 0) e.active = false;
                
                for (let i = 0; i < 5; i++) {
                    game.particles.push({
                        x: e.x, y: e.y,
                        vx: (Math.random()-0.5)*200,
                        vy: (Math.random()-0.5)*200,
                        life: 0.5, color: '#dc143c'
                    });
                }
            }
        }
    });
    
    if (game.boss && game.boss.active) {
        const b = game.boss;
        const dx = b.x - p.x;
        const dy = b.y - p.y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        
        if (dist < range + b.size/2) {
            const attackX = p.x + p.facing.x * range;
            const attackY = p.y + p.facing.y * range;
            const bossDist = Math.sqrt(Math.pow(attackX - b.x, 2) + Math.pow(attackY - b.y, 2));
            
            if (bossDist < range + b.size/2) {
                b.health -= p.damage;
                b.knockback.x = p.facing.x * 100;
                b.knockback.y = p.facing.y * 100;
                if (b.health <= 0) b.active = false;
                
                for (let i = 0; i < 8; i++) {
                    game.particles.push({
                        x: b.x, y: b.y,
                        vx: (Math.random()-0.5)*200,
                        vy: (Math.random()-0.5)*200,
                        life: 0.5, color: '#ffd700'
                    });
                }
            }
        }
    }
}

function placeBomb() {
    const p = game.player;
    p.bombs--;
    
    game.bombs.push({
        x: p.x, y: p.y,
        timer: 3, radius: 80
    });
    
    updateUI();
}

function explodeBomb(bomb) {
    for (let i = 0; i < 15; i++) {
        game.particles.push({
            x: bomb.x, y: bomb.y,
            vx: (Math.random()-0.5)*300,
            vy: (Math.random()-0.5)*300,
            life: 0.5, color: '#ff4500'
        });
    }
    
    screenShake();
    
    game.enemies.forEach(e => {
        if (!e.active) return;
        const dx = e.x - bomb.x;
        const dy = e.y - bomb.y;
        if (Math.sqrt(dx*dx + dy*dy) < bomb.radius) {
            e.health -= 3;
            if (e.health <= 0) e.active = false;
        }
    });
    
    if (game.boss && game.boss.active) {
        const dx = game.boss.x - bomb.x;
        const dy = game.boss.y - bomb.y;
        if (Math.sqrt(dx*dx + dy*dy) < bomb.radius + 30) {
            game.boss.health -= 5;
            if (game.boss.health <= 0) game.boss.active = false;
        }
    }
    
    const p = game.player;
    const dx = p.x - bomb.x;
    const dy = p.y - bomb.y;
    if (Math.sqrt(dx*dx + dy*dy) < bomb.radius && p.invincible <= 0) {
        p.health -= 2;
        p.invincible = 1;
        updateUI();
    }
}

function quickPickup() {
    const p = game.player;
    game.items = game.items.filter(item => {
        const dx = p.x - item.x;
        const dy = p.y - item.y;
        if (Math.sqrt(dx*dx + dy*dy) < 80) {
            pickupItem(item);
            return false;
        }
        return true;
    });
}

function pickupItem(item) {
    const p = game.player;
    
    switch(item.type) {
        case 'heart': p.health = Math.min(p.maxHealth, p.health + 2); break;
        case 'blueHeart': p.invincible = Math.max(p.invincible, 3); break;
        case 'coin': game.score += 10; break;
        case 'bigCoin': game.score += 100; break;
        case 'bomb': p.bombs++; break;
        case 'power': p.damage++; break;
        case 'speed': p.speed *= 1.2; break;
    }
    
    updateUI();
}

function spawnLoot(x, y) {
    const rand = Math.random();
    let type;
    
    if (rand < 0.25) type = 'heart';
    else if (rand < 0.4) type = 'coin';
    else if (rand < 0.48) type = 'bomb';
    else if (rand < 0.55) type = 'power';
    else if (rand < 0.62) type = 'speed';
    else if (rand < 0.68) type = 'blueHeart';
    else if (rand < 0.72) type = 'bigCoin';
    else return;
    
    game.items.push({ x, y, type });
}

function spawnBoss() {
    const level = LEVELS[game.currentLevel];
    game.boss = {
        x: CANVAS_WIDTH / 2, y: 100,
        size: 60,
        health: 30 + game.currentLevel * 10,
        maxHealth: 30 + game.currentLevel * 10,
        speed: 80, damage: 2,
        attackCD: 0, skillTimer: 3,
        projectiles: [], knockback: { x: 0, y: 0 },
        active: true
    };
    
    game.state = 'bossIntro';
    document.getElementById('boss-name').textContent = `${level.boss} 登场!`;
    document.getElementById('boss-title').textContent = level.bossTitle;
    document.getElementById('boss-intro').classList.remove('hidden');
    
    setTimeout(() => {
        document.getElementById('boss-intro').classList.add('hidden');
        game.state = 'playing';
    }, 2500);
}

function bossSkill() {
    if (!game.boss || !game.boss.active) return;
    
    const b = game.boss;
    const p = game.player;
    const skill = Math.floor(Math.random() * 3);
    
    switch(skill) {
        case 0:
            const angle = Math.atan2(p.y - b.y, p.x - b.x);
            for (let i = -1; i <= 1; i++) {
                b.projectiles.push({
                    x: b.x, y: b.y,
                    vx: Math.cos(angle + i * 0.3) * 180,
                    vy: Math.sin(angle + i * 0.3) * 180,
                    size: 10
                });
            }
            break;
        case 1:
            b.x += Math.sign(p.x - b.x) * 150;
            break;
        case 2:
            for (let i = 0; i < 10; i++) {
                const a = (Math.PI * 2 / 10) * i;
                b.projectiles.push({
                    x: b.x, y: b.y,
                    vx: Math.cos(a) * 150,
                    vy: Math.sin(a) * 150,
                    size: 8
                });
            }
            break;
    }
}

function screenShake() {
    const canvas = document.getElementById('game-canvas');
    canvas.classList.add('screen-shake');
    setTimeout(() => canvas.classList.remove('screen-shake'), 200);
}

function render() {
    const ctx = game.ctx;
    const level = LEVELS[game.currentLevel] || LEVELS[0];
    
    // 背景
    ctx.fillStyle = level.bgColor;
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    
    // 网格
    ctx.strokeStyle = 'rgba(255,255,255,0.03)';
    ctx.lineWidth = 1;
    for (let x = 0; x < CANVAS_WIDTH; x += TILE_SIZE) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, CANVAS_HEIGHT);
        ctx.stroke();
    }
    for (let y = 0; y < CANVAS_HEIGHT; y += TILE_SIZE) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(CANVAS_WIDTH, y);
        ctx.stroke();
    }
    
    // 边框
    ctx.strokeStyle = '#8b4513';
    ctx.lineWidth = 4;
    ctx.strokeRect(10, 10, CANVAS_WIDTH - 20, CANVAS_HEIGHT - 20);
    
    // 障碍物
    drawObstacles(ctx, game.obstacles);
    
    // 炸弹
    game.bombs.forEach(b => {
        const blink = b.timer < 1 && Math.floor(b.timer * 4) % 2 === 0;
        ctx.fillStyle = blink ? '#ff0000' : '#333';
        ctx.beginPath();
        ctx.arc(b.x, b.y, 15, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ff4500';
        ctx.lineWidth = 3;
        ctx.stroke();
        
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 14px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(Math.ceil(b.timer).toString(), b.x, b.y + 5);
    });
    
    // 弹幕
    if (game.boss) {
        game.boss.projectiles.forEach(p => {
            ctx.fillStyle = '#dc143c';
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#ffd700';
            ctx.lineWidth = 2;
            ctx.stroke();
        });
    }
    
    // 道具
    game.items.forEach(item => {
        const bob = Math.sin(Date.now() / 200) * 5;
        ctx.font = '24px serif';
        ctx.textAlign = 'center';
        
        const icons = {
            heart: '❤️', blueHeart: '💙', coin: '🪙', bigCoin: '💰',
            bomb: '💣', power: '💪', speed: '⚡'
        };
        ctx.fillText(icons[item.type] || '💎', item.x, item.y + bob);
    });
    
    // 敌人
    game.enemies.forEach(e => {
        if (!e.active) return;
        drawEnemy(ctx, e.x, e.y, e.size, e.type);
        
        if (e.health < e.maxHealth) {
            const barW = e.size;
            ctx.fillStyle = '#333';
            ctx.fillRect(e.x - barW/2, e.y - e.size/2 - 8, barW, 4);
            ctx.fillStyle = '#dc143c';
            ctx.fillRect(e.x - barW/2, e.y - e.size/2 - 8, barW * (e.health / e.maxHealth), 4);
        }
    });
    
    // BOSS
    if (game.boss && game.boss.active) {
        const b = game.boss;
        
        const gradient = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.size * 1.5);
        gradient.addColorStop(0, 'rgba(220,20,60,0.3)');
        gradient.addColorStop(1, 'rgba(220,20,60,0)');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.size * 1.5, 0, Math.PI * 2);
        ctx.fill();
        
        drawEnemy(ctx, b.x, b.y, b.size, 'boss');
        
        const barW = 80;
        ctx.fillStyle = '#333';
        ctx.fillRect(b.x - barW/2, b.y - b.size/2 - 20, barW, 8);
        ctx.fillStyle = '#dc143c';
        ctx.fillRect(b.x - barW/2, b.y - b.size/2 - 20, barW * (b.health / b.maxHealth), 8);
        ctx.strokeStyle = '#ffd700';
        ctx.lineWidth = 2;
        ctx.strokeRect(b.x - barW/2, b.y - b.size/2 - 20, barW, 8);
        
        ctx.fillStyle = '#ffd700';
        ctx.font = 'bold 14px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(LEVELS[game.currentLevel].boss, b.x, b.y - b.size/2 - 25);
    }
    
    // 玩家
    if (game.player) {
        const p = game.player;
        
        if (p.invincible > 0 && Math.floor(p.invincible * 10) % 2 === 0) {
            ctx.globalAlpha = 0.5;
        }
        
        drawGuanYu(ctx, p.x, p.y, p.size, p.facing, p.attacking);
        
        ctx.globalAlpha = 1;
    }
    
    // 粒子
    game.particles.forEach(p => {
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.life;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
        ctx.fill();
    });
    ctx.globalAlpha = 1;
}

window.addEventListener('load', initGame);