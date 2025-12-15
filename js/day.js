document.addEventListener("DOMContentLoaded", () => {
    const items = [...document.querySelectorAll('.media-item')];
    const viewer = document.getElementById('viewer');
    const content = document.querySelector('.viewer-content');
    const prevBtn = document.querySelector('.viewer-btn.prev');
    const nextBtn = document.querySelector('.viewer-btn.next');
    const closeBtn = document.querySelector('.viewer-close');
    const backBtn = document.getElementById('backBtn');

    let currentIndex = 0;

    /* ===== ENTRANCE ANIMATION ===== */
    items.forEach((item, i) => {
        setTimeout(() => item.classList.add('show'), i * 80);
    });

    items.forEach((item, index) => {
        item.addEventListener('click', () => {
            currentIndex = index;
            openViewer();
        });
    });

    function openViewer() {
        viewer.classList.add('active');
        renderMedia();
        document.body.style.overflow = 'hidden';
    }

    function closeViewer() {
        viewer.classList.remove('active');
        content.innerHTML = '';
        document.body.style.overflow = '';
    }

    function renderMedia() {
        content.innerHTML = '';
        const item = items[currentIndex];

        if (item.dataset.type === 'image') {
            const img = document.createElement('img');
            img.src = item.src;
            content.appendChild(img);
        } else {
            const video = document.createElement('video');
            video.src = item.querySelector('source').src;
            video.controls = true;
            video.autoplay = true;
            content.appendChild(video);
        }
    }

    prevBtn.onclick = () => {
        currentIndex = (currentIndex - 1 + items.length) % items.length;
        renderMedia();
    };

    nextBtn.onclick = () => {
        currentIndex = (currentIndex + 1) % items.length;
        renderMedia();
    };

    closeBtn.onclick = closeViewer;
    viewer.onclick = e => e.target === viewer && closeViewer();

    window.addEventListener('keydown', e => {
        if (!viewer.classList.contains('active')) return;
        if (e.key === 'ArrowLeft') prevBtn.click();
        if (e.key === 'ArrowRight') nextBtn.click();
        if (e.key === 'Escape') closeViewer();
    });

    backBtn.onclick = () => {
        window.location.href = 'index.html';
    };
});
