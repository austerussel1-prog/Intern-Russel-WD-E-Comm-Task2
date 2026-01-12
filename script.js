const header = document.getElementById("hero");
const sections = document.querySelectorAll("section");
const buttons = document.querySelectorAll('nav ul li button');

buttons.forEach(button => {
    button.addEventListener('click', function(e) {
        let x = e.clientX - e.target.offsetLeft;
        let y = e.clientY - e.target.offsetTop;

        let ripple = document.createElement('span');
        ripple.className = 'ripple';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        this.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

goHome();

function showSection(id) {
    header.classList.add("compact");

    sections.forEach(sec => {
        sec.style.display = "none";
    });

    const activeSection = document.getElementById(id);
    activeSection.style.display = "block";
}

function goHome() {
    header.classList.remove("compact");

    sections.forEach(sec => {
        sec.style.display = "none";
    });
}
