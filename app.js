addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const isInicio = navbar.getAttribute('name') === 'inicio';
    //Tomamos el código html del archivo header.html
    navbar.innerHTML = `
        <div class="nav-left">
            <input type="button" onclick="location.href='./vestidosNovia.html'" class="btn-navbar-gala" id="btn-gala" value="Formal">
            <input type="button" onclick="location.href='./vestidosNinas.html'" class="btn-navbar-ninas" id="btn-ninas" value="Niñas">
        </div>
        
        <div class="nav-center">
        <a href="./index.html" aria-label="Ir al inicio">
            <img class="logo" style="width: 100px; height: auto;" src="./imgs/Logo Npe.png" alt="logo">
        </a>
        </div>
        
        <div class="nav-right">
            <a href="./contacto.html">
                <img class="redes" style="filter: invert(100%);" src="https://static.vecteezy.com/system/resources/thumbnails/018/930/462/small/whatsapp-logo-whatsapp-icon-whatsapp-transparent-free-png.png" alt="whatsapp">
            </a>
        </div>
    `;
    const footer = document.getElementById('footer');
    footer.innerHTML += `
    <footer class="footer">
    <div class="footer-container">
        <div class="footer-column logo-column">
            <img class="logo" style="width: 100px; height: auto;" src="./imgs/Logo Npe.png" alt="logo">
        </div>

        <div class="footer-column">
            <h3>Información</h3>
            <ul>
                <li><a style="text-decoration: none; color: inherit;" href="./faq.html">Preguntas Frecuentes</a></li>
                <li><a style="text-decoration: none; color: inherit;" href="./nosotros.html">¿Quiénes somos?</a></li>
            </ul>
        </div>

        <div class="footer-column">
            <h3>Contacto</h3>
            <p><span>📞</span> <a style="text-decoration: none; color: inherit;" href="./contacto.html">(xxx) xxx xx xx</a></p>
            <p><span>✉️</span> Aybeg@gmail.com</p>
            <p><span>📍</span> Dirección</p>
        </div>

        <div class="footer-column">
            <h3>Redes</h3>
            <p><span>📘</span> Adriana Castillo de Leon Aybeg</p>
            <p><span>📸</span> Aybeg</p>
            <p><span>🎵</span> Aybeg</p>
        </div>
    </div>
</footer>`;
})
