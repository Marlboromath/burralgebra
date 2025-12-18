document.addEventListener("DOMContentLoaded", () => {
    let progress = 0;

    const bar = document.getElementById("progress-bar");
    const loader = document.getElementById("loader");

    if (!bar || !loader) return; // Seguridad

    const interval = setInterval(() => {
        progress += 15;

        if (progress > 100) progress = 100;

        bar.style.width = progress + "%";

        if (progress === 100) {
            clearInterval(interval);
            document.body.classList.add("loaded");

            setTimeout(() => {
                loader.style.display = "none";
            }, 500);
        }
    }, 100);
});
