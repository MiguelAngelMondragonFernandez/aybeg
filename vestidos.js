const novias = [
    {
        "id": 1,
        "img": "./imgs/490788331_2027275814437844_3735311482605652537_n.jpg"
    },
    {
        "id": 2,
        "img": "./imgs/489959485_2024040858094673_7039563069215022097_n.jpg"
    },
    {
        "id": 3,
        "img": "./imgs/490020048_2026335824531843_7187164545183688359_n.jpg"
    },
    {
        "id": 4,
        "img": "./imgs/490113378_2026335831198509_4315686472329378611_n.jpg"
    },
    {
        "id": 5,
        "img": "./imgs/490005931_2027689894396436_661452482688280066_n.jpg"
    },
    {
        "id": 6,
        "img": "./imgs/29694895_362753594223416_4484456326772031488_n.jpg"
    },
    {
        "id": 7,
        "img": "./imgs/30629836_364931327338976_6619472002539323392_n.jpg"
    },
    {
        "id": 8,
        "img": "./imgs/489841801_2024040841428008_4240290593566107827_n.jpg"
    },
    {
        "id": 9,
        "img": "./imgs/30124336_362755927556516_4035644373327675392_n.jpg"
    },
    {
        "id": 10,
        "img": "./imgs/30581691_364926504006125_1353322853277106176_n.jpg"
    },
    {
        "id": 11,
        "img": "./imgs/489953723_2026337714531654_8165928895558829273_n.jpg"
    },
    {
        "id": 12,
        "img": "./imgs/489949787_2027275807771178_6296101191659025279_n.jpg"
    },
    {
        "id": 13,
        "img": "./imgs/30581966_364926317339477_9113897228899975168_n.jpg"
    },
    {
        "id": 14,
        "img": "./imgs/29792342_362750464223729_8043602485522202624_n.jpg"
    },
    {
        "id": 15,
        "img": "./imgs/489871860_2026335604531865_3874439996426778296_n.jpg"
    }
]


const ninas = [
    {
        "id": 16,
        "img": "./imgs/IMG_3756.JPG"
    },
    {
        "id": 17,
        "img": "./imgs/IMG_3801.JPG"
    },
    {
        "id": 18,
        "img": "./imgs/IMG_3483.JPG"
    },
    {
        "id": 19,
        "img": "./imgs/IMG_3994.JPG"
    },
    {
        "id": 20,
        "img": "./imgs/IMG_3371.JPG"
    },
    {
        "id": 21,
        "img": "./imgs/IMG_4063.JPG"
    },
    {
        "id": 22,
        "img": "./imgs/IMG_3801.JPG"
    },
    {
        "id": 23,
        "img": "./imgs/IMG_4042.JPG"
    },
    {
        "id": 24,
        "img": "./imgs/IMG_4147.JPG"
    },
    {
        "id": 25,
        "img": "./imgs/IMG_4159.JPG"
    }
]


//Combinacion de los productos para mostrar en la pagina de inicio
const productos = [...novias, ...ninas];


addEventListener('DOMContentLoaded', () => {

    const seccionProductos = document.getElementById('productos');
    const categoria = seccionProductos.getAttribute('name');
    let vestidos = [];
    switch(categoria){
        case 'novias':
            vestidos = novias;
            break;
        case 'ninas':
            vestidos = ninas;
            break;
        default:
            vestidos = productos;
    }


    for(let i = 0; i < vestidos.length; i++){
    seccionProductos.innerHTML += `
            <div class="tarjeta-producto">
                <img class="img-producto" src="${vestidos[i].img}" alt="Vestido ${vestidos[i].id}">
                <p class="nombre-producto">Vestido de novia con encaje<br>y mangas abullonadas</p>
                <p class="precio-producto">$9,505.00</p>
                <button onclick="location.href='./producto.html'" class="btn-informacion">Mas Información</button>
            </div>`;
    }
})

