let circulo = document.querySelector(".circulo")
let copoPrincipal = document.querySelector(".copo");





function mudarCor(cor){
    console.log("Copinho foi chamdado")
    circulo.style.backgroundColor = cor

    if (cor === '#017143') {
        copoPrincipal.src = 'img/img1.png';
    } else if (cor === '#eb7495') {
        copoPrincipal.src = 'img/img2.png';
    } else if (cor === '#d752b1') {
        copoPrincipal.src = 'img/img3.png';
    }
    
}