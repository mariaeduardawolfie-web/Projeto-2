'use strict';

const slides = [
    { 'id': '1', 'type': 'image', 'url':'imagem 1.jpeg' },
    { 'id': '2', 'type': 'image', 'url':'imagem 2.jpeg' },
    { 'id': '3', 'type': 'video', 'url':'meu_video.mp4' }
];

const containerItems = document.querySelector('#container-items');

const loadSlides = (slides, container) => {
    slides.forEach(slide => {
        if(slide.type === 'image') {
            container.innerHTML += `
                <div class="item">
                    <img src="${slide.url}" alt="Slide ${slide.id}">
                </div>
            `;
        } else if(slide.type === 'video') {
            container.innerHTML += `
                <div class="item">
                    <video controls>
                        <source src="${slide.url}" type="video/mp4">
                        Seu navegador não suporta vídeos.
                    </video>
                </div>
            `;
        }
    });
}

loadSlides(slides, containerItems);

let items = document.querySelectorAll('.item');


const previous = () => {
    containerItems.appendChild(items[0]);
    items = document.querySelectorAll('.item');
}


const next = () => {
    const lastItem = items[items.length - 1];
    containerItems.insertBefore(lastItem, items[0]);
    items = document.querySelectorAll('.item');
}

document.querySelector('#previous').addEventListener('click', previous);
document.querySelector('#next').addEventListener('click', next);
