document.getElementById('helpForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Prevent page reload

    // Send form data using EmailJS
    emailjs.sendForm('180910470103@Drew', '__ejs-test-mail-service__', this)
        .then(() => {
            alert('Request sent successfully to your email: andrewngulube1809@gmail.com');
            document.getElementById('helpForm').reset();
        }, (error) => {
            alert('Error sending request. Try again.');
            console.log(error);
        });
});
function toggleMenu() {
    const menu = document.getElementById("nav-menu");
    menu.classList.toggle("show");
}
// Smooth scroll for menu links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
        // Close menu after click on mobile
        const menu = document.getElementById("nav-menu");
        if(menu.classList.contains("show")) {
            menu.classList.remove("show");
        }
    });
});
