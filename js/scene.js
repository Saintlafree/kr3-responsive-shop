
(function () {
    "use strict";

    const canvas = document.getElementById("scene");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let progress = 0;
    let buildings = [];
    let windows = [];
    let sparks = [];

    const reducedMotion =
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const random = (min, max) =>
        min + Math.random() * (max - min);


    // Размер Canvas
    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;

        dpr = Math.min(window.devicePixelRatio || 1, 1.5);

        canvas.width = width * dpr;
        canvas.height = height * dpr;

        canvas.style.width = width + "px";
        canvas.style.height = height + "px";

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        createCity();
    }


    // Создание силуэта города
    function createCity() {
        buildings = [];
        windows = [];

        let x = -10;

        while (x < width + 30) {
            const w = random(40, 100);
            const h = random(height * 0.15, height * 0.38);

            buildings.push({
                x: x,
                width: w,
                height: h
            });

            for (let wx = x + 8; wx < x + w - 5; wx += 14) {
                for (
                    let wy = height - h + 15;
                    wy < height - 20;
                    wy += 18
                ) {
                    if (Math.random() > 0.4) {
                        windows.push({
                            x: wx,
                            y: wy,
                            opacity: random(0.2, 0.7),
                            phase: random(0, 6)
                        });
                    }
                }
            }

            x += w + random(3, 10);
        }
    }


    // Прогресс прокрутки
    function updateProgress() {
        const maxScroll = Math.max(
            1,
            document.documentElement.scrollHeight - window.innerHeight
        );

        progress = Math.max(
            0,
            Math.min(1, window.scrollY / maxScroll)
        );
    }


    // Фоновое небо
    function drawSky(time) {
        const p = progress;

        const gradient = ctx.createLinearGradient(
            0, 0, 0, height
        );

        gradient.addColorStop(
            0,
            p < 0.6 ? "#182832" : "#35434a"
        );

        gradient.addColorStop(
            0.55,
            p < 0.6 ? "#442d2b" : "#647174"
        );

        gradient.addColorStop(1, "#10191f");

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);

        const glow = ctx.createRadialGradient(
            width * 0.5,
            height * 0.7,
            10,
            width * 0.5,
            height * 0.7,
            height * 0.8
        );

        glow.addColorStop(
            0,
            `rgba(255, 91, 36, ${0.22 * (1 - p)})`
        );

        glow.addColorStop(1, "rgba(255, 91, 36, 0)");

        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, width, height);

        drawSmoke(time);
    }


    // Дым
    function drawSmoke(time) {
        for (let i = 0; i < 10; i++) {
            const x =
                ((i * 170 + time * (5 + i % 3)) %
                (width + 250)) - 120;

            const y =
                height * (0.18 + (i % 4) * 0.1) -
                (time * 0.025 % 70);

            const radius = height * (0.12 + (i % 3) * 0.04);

            const gradient = ctx.createRadialGradient(
                x, y, 2,
                x, y, radius
            );

            gradient.addColorStop(
                0,
                `rgba(10, 17, 20, ${0.23 * (1 - progress * 0.5)})`
            );

            gradient.addColorStop(
                1,
                "rgba(10, 17, 20, 0)"
            );

            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fill();
        }
    }


    // Город
    function drawCity(time) {
        buildings.forEach((b, index) => {
            const y = height - b.height;

            ctx.fillStyle =
                index % 2 === 0 ? "#111b21" : "#172229";

            ctx.fillRect(
                b.x,
                y,
                b.width,
                b.height + 5
            );
        });

        windows.forEach(w => {
            const flicker =
                0.7 + 0.3 * Math.sin(time * 0.002 + w.phase);

            ctx.fillStyle =
                `rgba(255, 190, 115, ${w.opacity * flicker * (1 - progress * 0.7)})`;

            ctx.fillRect(w.x, w.y, 3, 5);
        });

        ctx.fillStyle = "#0c1419";
        ctx.fillRect(0, height - 18, width, 18);
    }


    // Огонь
    function drawFire(time) {
        const intensity = Math.max(0, 1 - progress * 1.4);

        if (intensity <= 0) return;

        for (let i = 0; i < 20; i++) {
            const x =
                width * (0.08 + i / 19 * 0.84) +
                Math.sin(time * 0.002 + i) * 8;

            const base = height * (0.8 + (i % 3) * 0.025);

            const flameHeight =
                height * (0.12 + (i % 5) * 0.02) *
                intensity *
                (0.75 + 0.25 * Math.sin(time * 0.006 + i));

            const gradient = ctx.createLinearGradient(
                x, base,
                x, base - flameHeight
            );

            gradient.addColorStop(0, "rgba(255,40,10,0)");
            gradient.addColorStop(0.3, "rgba(255,65,15,0.8)");
            gradient.addColorStop(0.7, "rgba(255,155,35,0.7)");
            gradient.addColorStop(1, "rgba(255,220,110,0)");

            ctx.fillStyle = gradient;

            ctx.beginPath();
            ctx.moveTo(x - 15, base);

            ctx.quadraticCurveTo(
                x - 25,
                base - flameHeight * 0.6,
                x,
                base - flameHeight
            );

            ctx.quadraticCurveTo(
                x + 25,
                base - flameHeight * 0.4,
                x + 15,
                base
            );

            ctx.closePath();
            ctx.fill();
        }
    }


    // Пожарная машина — стилизованная модель КАМАЗа
    function drawTruck(x, y, scale, time, number) {
        ctx.save();

        ctx.translate(x, y);
        ctx.scale(scale, scale);

        // Тень
        ctx.fillStyle = "rgba(0,0,0,0.4)";
        ctx.beginPath();
        ctx.ellipse(5, 5, 115, 13, 0, 0, Math.PI * 2);
        ctx.fill();

        // Цистерна
        ctx.fillStyle = "#c92f25";
        ctx.beginPath();
        ctx.roundRect(-105, -55, 145, 49, 7);
        ctx.fill();

        // Белая полоса
        ctx.fillStyle = "#e7e9e7";
        ctx.fillRect(-97, -48, 128, 9);

        // Кабина
        ctx.fillStyle = "#d83a2d";

        ctx.beginPath();
        ctx.moveTo(40, -8);
        ctx.lineTo(40, -44);
        ctx.lineTo(94, -44);
        ctx.lineTo(130, -26);
        ctx.lineTo(130, -8);
        ctx.closePath();
        ctx.fill();

        // Стекло
        ctx.fillStyle = "#8fc0cb";

        ctx.beginPath();
        ctx.moveTo(94, -39);
        ctx.lineTo(108, -39);
        ctx.lineTo(122, -27);
        ctx.lineTo(94, -27);
        ctx.closePath();
        ctx.fill();

        // Боковая полоса
        ctx.fillStyle = "#fff";
        ctx.fillRect(48, -19, 78, 4);

        // Надпись
        ctx.fillStyle = "#fff";
        ctx.font = "bold 9px Arial";
        ctx.fillText("ПОЖАРНАЯ", -80, -17);

        // Лестница
        ctx.strokeStyle = "#d7dce0";
        ctx.lineWidth = 3;

        ctx.beginPath();
        ctx.moveTo(-78, -58);
        ctx.lineTo(15, -58);
        ctx.stroke();

        ctx.lineWidth = 1.5;

        for (let k = -70; k < 15; k += 12) {
            ctx.beginPath();
            ctx.moveTo(k, -62);
            ctx.lineTo(k, -54);
            ctx.stroke();
        }

        // Колёса
        [-68, 84].forEach(cx => {
            ctx.fillStyle = "#101417";
            ctx.beginPath();
            ctx.arc(cx, -3, 17, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = "#68747a";
            ctx.beginPath();
            ctx.arc(cx, -3, 8, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = "#d0d5d8";
            ctx.beginPath();
            ctx.arc(cx, -3, 3, 0, Math.PI * 2);
            ctx.fill();
        });

        // Проблесковый маячок
        ctx.fillStyle = "#ffb43e";
        ctx.fillRect(98, -51, 15, 4);

        ctx.globalAlpha =
            0.5 + 0.5 * Math.sin(time * 0.012 + number);

        ctx.fillStyle = "#ff4535";
        ctx.fillRect(101, -57, 8, 5);

        ctx.restore();
    }


    // Водяные струи
    function drawWater(time) {
        const active = Math.max(
            0,
            Math.min(1, (progress - 0.1) / 0.55)
        );

        if (active <= 0) return;

        ctx.save();

        ctx.globalAlpha = active * 0.9;

        for (let i = 0; i < 2; i++) {
            const startX = width * (0.22 + i * 0.12);
            const startY = height * 0.79;

            const endX = width * 0.57 + i * 85;
            const endY = height * (0.25 + progress * 0.1);

            ctx.beginPath();

            ctx.moveTo(startX, startY);

            ctx.quadraticCurveTo(
                width * (0.42 + i * 0.1),
                height * (0.18 + i * 0.04),
                endX,
                endY
            );

            ctx.strokeStyle =
                i === 0
                    ? "rgba(150,220,255,0.95)"
                    : "rgba(225,247,255,0.85)";

            ctx.lineWidth = i === 0 ? 5 : 2;
            ctx.shadowColor = "#8bdcff";
            ctx.shadowBlur = 12;

            ctx.stroke();
        }

        // Брызги
        for (let j = 0; j < 20; j++) {
            const angle = time * 0.004 + j * 2.4;
            const radius = 8 + (j % 5) * 5;

            ctx.fillStyle = "rgba(180,229,255,0.6)";

            ctx.beginPath();

            ctx.arc(
                width * 0.57 + Math.cos(angle) * radius,
                height * 0.3 + Math.sin(angle) * radius,
                1.5,
                0,
                Math.PI * 2
            );

            ctx.fill();
        }

        ctx.restore();
    }


    // Искры
    function drawSparks() {
        if (!reducedMotion && Math.random() < 0.35) {
            sparks.push({
                x: random(0, width),
                y: random(height * 0.5, height * 0.9),
                vx: random(-0.4, 0.4),
                vy: random(-1.6, -0.3),
                life: random(30, 90)
            });
        }

        sparks = sparks.filter(s => s.life > 0);

        sparks.forEach(s => {
            s.x += s.vx;
            s.y += s.vy;
            s.vy += 0.01;
            s.life--;

            ctx.globalAlpha =
                Math.max(0, s.life / 90) * (1 - progress * 0.8);

            ctx.fillStyle = "#ffb15c";
            ctx.fillRect(s.x, s.y, 2, 3);
        });

        ctx.globalAlpha = 1;
    }


    // Общая сцена
    function render(time) {
        ctx.clearRect(0, 0, width, height);

        drawSky(time);
        drawCity(time);
        drawFire(time);
        drawWater(time);

        const scale = Math.min(1, width / 1050);

        drawTruck(
            width * 0.26,
            height * 0.87,
            scale * 0.82,
            time,
            0
        );

        drawTruck(
            width * 0.48,
            height * 0.88,
            scale * 0.72,
            time,
            1
        );

        drawSparks();

        // Постепенное осветление при прокрутке
        if (progress > 0.55) {
            ctx.fillStyle =
                `rgba(188,202,205,${(progress - 0.55) * 0.12})`;

            ctx.fillRect(0, 0, width, height);
        }
    }


    // Анимационный цикл
    function animate(time) {
        render(time);

        if (!reducedMotion) {
            requestAnimationFrame(animate);
        }
    }


    window.addEventListener("resize", resize, {
        passive: true
    });

    window.addEventListener("scroll", updateProgress, {
        passive: true
    });

    resize();
    updateProgress();

    requestAnimationFrame(animate);

})();
