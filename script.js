const poemas = [

`Cuando la fortuna decidió cruzar nuestros caminos,
el tiempo pareció inclinar la cabeza.

Y por un instante,
las estrellas olvidaron su danza
para contemplar tu mirada.

No hallé en Atenea tanta sabiduría,
ni en Afrodita tanta belleza.

Pues ambas juntas
palidecen
ante el milagro de tu existencia.`,

`Si los antiguos bardos
hubiesen conocido tu sonrisa,

los cantares de reyes
habrían sido escritos para ti.

Porque hay rostros hermosos...

y luego está el tuyo,

que parece haber sido
esculpido por los mismos dioses.`,

`Dicen que toda estrella
arde en silencio.

Quizá por eso
cuando apareciste,

el cielo comprendió
que una de las suyas
había descendido a la Tierra.`

];

let indice = 0;

const poema = document.getElementById("poema");

function escribirTexto(texto){

    poema.innerHTML="";

    let i=0;

    const intervalo=setInterval(()=>{

        poema.innerHTML+=texto.charAt(i);

        i++;

        if(i>=texto.length){

            clearInterval(intervalo);

        }

    },35);

}

escribirTexto(poemas[indice]);

const boton = document.getElementById("siguiente");

boton.addEventListener("click",()=>{

    indice++;

    if(indice < poemas.length){

        escribirTexto(poemas[indice]);

    }else{

        poema.innerHTML = `Llegaste hasta el final... ❤️

Gracias por dedicar unos minutos a leer estas palabras.

Pero aún guardo algo más bonito para ti.`;

        boton.innerHTML = "🌹 Descubrir la sorpresa";

        boton.onclick = ()=>{

            window.location.href = "poema.html";

        };

    }

});
/* ===========================
        BOTÓN DE MÚSICA
=========================== */

const audio = document.getElementById("audio");
const botonMusica = document.getElementById("musica");

botonMusica.addEventListener("click", async () => {

    try{

        if(audio.paused){

            await audio.play();

            botonMusica.innerHTML="⏸️ Pausar música";

        }else{

            audio.pause();

            botonMusica.innerHTML="🎵 Reproducir música";

        }

    }catch(error){

        alert("No se pudo reproducir la música.");

        console.error(error);

    }

});


/* ===========================
      ESTRELLAS
=========================== */

const estrellas = document.getElementById("estrellas");

for(let i=0;i<180;i++){

    const estrella=document.createElement("div");

    estrella.className="estrella";

    estrella.style.left=Math.random()*100+"vw";

    estrella.style.top=Math.random()*100+"vh";

    estrella.style.animationDelay=Math.random()*4+"s";

    estrella.style.animationDuration=(2+Math.random()*4)+"s";

    estrella.style.width=(1+Math.random()*3)+"px";
    estrella.style.height=estrella.style.width;

    estrellas.appendChild(estrella);

}


/* ===========================
       CORAZONES
=========================== */

const corazones=document.getElementById("corazones");

setInterval(()=>{

    const corazon=document.createElement("div");

    corazon.innerHTML="❤";

    corazon.className="corazon";

    corazon.style.left=Math.random()*100+"vw";

    corazon.style.fontSize=(15+Math.random()*30)+"px";

    corazon.style.animationDuration=(6+Math.random()*4)+"s";

    corazones.appendChild(corazon);

    setTimeout(()=>{

        corazon.remove();

    },10000);

},500);