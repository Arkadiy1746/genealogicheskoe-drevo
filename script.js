document.addEventListener('DOMContentLoaded', () => {
    const splash = document.getElementById('splash');
    const main = document.getElementById('main');
    const connectionsSvg = document.getElementById('connections');

    // Splash screen click handler
    splash.addEventListener('click', () => {
        splash.classList.add('fade-out');
        main.classList.remove('hidden');
        
        setTimeout(() => {
            drawConnections();
        }, 100);
    });

    // Auto-transition after animation completes (4.5 seconds)
    setTimeout(() => {
        if (!splash.classList.contains('fade-out')) {
            splash.classList.add('fade-out');
            main.classList.remove('hidden');
            setTimeout(() => {
                drawConnections();
            }, 100);
        }
    }, 4500);

    function drawConnections() {
        const svg = connectionsSvg;
        const container = document.querySelector('.tree-container');
        const containerRect = container.getBoundingClientRect();

        // Clear existing lines
        svg.innerHTML = '';
        svg.setAttribute('viewBox', `0 0 ${containerRect.width} ${containerRect.height}`);
        svg.style.width = containerRect.width + 'px';
        svg.style.height = containerRect.height + 'px';

        // Get elements
        const albina = document.getElementById('albina');
        const stanislav = document.getElementById('stanislav');
        const svetlana = document.getElementById('svetlana');
        const vitaliy = document.getElementById('vitaliy');
        const diana = document.getElementById('diana');
        const arkadiy = document.getElementById('arkadiy');
        const anastasia = document.getElementById('anastasia');
        const maria = document.getElementById('maria');
        const liya = document.getElementById('liya');
        const kira = document.getElementById('kira');

        let delay = 0;

        // Family 1: Albina + Stanislav -> Arkadiy
        drawParentToChild(svg, containerRect, [albina, stanislav], arkadiy, delay++);
        
        // Family 1: Albina + Stanislav -> Diana
        drawParentToChild(svg, containerRect, [albina, stanislav], diana, delay++);

        // Family 2: Svetlana + Vitaliy -> Anastasia
        drawParentToChild(svg, containerRect, [svetlana, vitaliy], anastasia, delay++);

        // Family 2: Svetlana + Vitaliy -> Maria
        drawParentToChild(svg, containerRect, [svetlana, vitaliy], maria, delay++);

        // Couple: Arkadiy + Anastasia -> Liya
        drawParentToChild(svg, containerRect, [arkadiy, anastasia], liya, delay++);

        // Couple: Arkadiy + Anastasia -> Kira
        drawParentToChild(svg, containerRect, [arkadiy, anastasia], kira, delay++);
    }

    function drawParentToChild(svg, containerRect, parents, child, index) {
        const p1Rect = parents[0].getBoundingClientRect();
        const p2Rect = parents[1].getBoundingClientRect();
        const cRect = child.getBoundingClientRect();

        const p1x = p1Rect.left + p1Rect.width / 2 - containerRect.left;
        const p1y = p1Rect.bottom - containerRect.top;
        const p2x = p2Rect.left + p2Rect.width / 2 - containerRect.left;
        const p2y = p2Rect.bottom - containerRect.top;

        const cx = cRect.left + cRect.width / 2 - containerRect.left;
        const cy = cRect.top - containerRect.top;

        // Midpoint between parents
        const midX = (p1x + p2x) / 2;
        const midY = Math.max(p1y, p2y);

        // Vertical distance to child
        const vGap = (cy - midY) / 2;

        // Draw line: midpoint down -> horizontal -> up to child
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        const d = `M${midX},${midY} L${midX},${midY + vGap} L${cx},${midY + vGap} L${cx},${cy}`;
        
        path.setAttribute('d', d);
        path.setAttribute('class', 'connection-line');
        path.style.animationDelay = `${index * 0.2}s`;
        svg.appendChild(path);
    }

    // Redraw on resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            if (!main.classList.contains('hidden')) {
                drawConnections();
            }
        }, 250);
    });
});
