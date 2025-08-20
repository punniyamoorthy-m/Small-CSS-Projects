
document.addEventListener("DOMContentLoaded",()=>{
    const slider=document.getElementById('slider')
    const slides=document.getElementById('slide')
    const prevbtn=document.querySelector('.pre')
    const nextbtn=document.querySelector('next')
    const  dotcontainer=document.querySelector('dot-container')

    let currenSlide=0;
    const elideCount=slides.length;

    slides.forEach(_, index) => {
        const dot=document.createElement('div')
        dot.classList.add('dot');

        if(index===0)dot.classList.add('active');
        dot.addEventListener('click',()=> goToSlide(index))
        dotcontainer.appendChild(dot)
    }
})