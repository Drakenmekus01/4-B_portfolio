document.addEventListener("DOMContentLoaded", () => {
    const hamburger = document.getElementById('hamburger');
    const drawer = document.getElementById('drawer');
    const drawerLinks = drawer.querySelectorAll('li');

    let overlay = document.createElement('div');
    overlay.id = 'drawer-overlay';
    document.body.appendChild(overlay);

    function toggleDrawer() {
        drawer.classList.toggle('active');
        hamburger.classList.toggle('active');
        overlay.classList.toggle('active');
    }

    hamburger.addEventListener('click', toggleDrawer);
    overlay.addEventListener('click', toggleDrawer);

    drawerLinks.forEach(link => {
        link.addEventListener('click', () => {
            document.body.classList.add('fade-out');
            setTimeout(() => {
                window.location.href = link.dataset.link;
            }, 500);
        });
    });

    document.body.classList.remove('fade-out');
});
