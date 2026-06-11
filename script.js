const sections = document.querySelectorAll("section");

window.addEventListener("scroll",()=>{

sections.forEach(section=>{

const top = section.getBoundingClientRect().top;

if(top < window.innerHeight - 100){
section.style.opacity = "1";
section.style.transform = "translateY(0)";
}

});

});
function kirimWA(){

    const nama =
    document.querySelector('input[type="text"]').value;

    const email =
    document.querySelector('input[type="email"]').value;

    const pesan =
    document.querySelector('textarea').value;

    const text =
`Halo Admin XPrint

Nama : ${nama}
Email : ${email}

Pesan :
${pesan}`;

    window.open(
        `https://wa.me/6281234567890?text=${encodeURIComponent(text)}`,
        '_blank'
    );
}