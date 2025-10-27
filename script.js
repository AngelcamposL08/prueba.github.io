const productos = [
    {
        nombre: 'Brazalete de Corazón',
        descripcion: 'Brazalete de plata con corazón negro.',
        precio: 500,
        imagen: 'img/brazaleteplatacorazonnegro.jpeg'
    },
    {
        nombre: 'Collar Corazón Rosa Recubrimiento en oro rosa de 14k',
        descripcion: 'Una resplandeciente gema con forma de corazón de color rosa adorna el centro de este elegante collar, perfecto para un toque romántico.',
        precio: 3404.75,
        imagen: 'img/collarcorazonrosa.webp'
    },
    {
        nombre: 'Brazalete Color dorado de corazón',
        descripcion: 'Pulsera de cadena de serpiente con cierre de corazón recubierta en oro de 14k.',
        precio: 2976,
        imagen: 'img/pandoradorada.jpg'
    },
    {
        nombre: 'Collar Timeless de plata P925',
        descripcion: 'Mantén tu corazón en el lugar correcto, en el centro de tu look.',
        precio: 7880,
        imagen: 'img/corazonrojo.avif'
    }
];

const catalogo = document.getElementById('catalogo');

function crearTarjetaProducto(producto) {
    const card = document.createElement('div');
    card.className = 'producto-card';

    const imagen = document.createElement('img');
    imagen.src = producto.imagen || 'img/imagen-no-disponible.jpg'; // imagen por defecto
    imagen.alt = producto.nombre;

    const titulo = document.createElement('h2');
    titulo.textContent = producto.nombre;

    const descripcion = document.createElement('p');
    descripcion.textContent = producto.descripcion;

    const precio = document.createElement('span');
    precio.className = 'precio';
    precio.textContent = `$${producto.precio.toFixed(2)}`;

    const boton = document.createElement('button');
    boton.className = 'btn-comprar';
    boton.textContent = 'Comprar';

    card.appendChild(imagen);
    card.appendChild(titulo);
    card.appendChild(descripcion);
    card.appendChild(precio);
    card.appendChild(boton);

    return card;
}

function renderizarCatalogo() {
    productos.forEach(producto => {
        const tarjeta = crearTarjetaProducto(producto);
        catalogo.appendChild(tarjeta);
    });
}

window.onload = renderizarCatalogo;
