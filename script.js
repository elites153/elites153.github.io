document.addEventListener('DOMContentLoaded', function() {
    const menu = document.getElementById('menu');
    const sidebar = document.getElementById('sidebar');
    const main = document.getElementById('main');

    menu.addEventListener('click', function() {
        menu.classList.toggle('menu-toggle');
        sidebar.classList.toggle('menu-toggle');
        main.classList.toggle('menu-toggle');
    })})

function sociales(){
    let soc=document.getElementById("soc");
    soc.innerHTML+=`<p>Se identifica un patrón en las formas de control y monopolización de las industrias y de la cultura en general, además de una clara relación entre lo internacional y lo nacional. Así mismo,a lo largo de la historia, la supremacía inducida por la aristocracia, ha repercutido de varias formas alrededor del mundo. Es por ello, que esta opresión y/o control, visto desde un ámbito político, económico y social, conlleva a ciertos comportamientos, que para bien o para mal, son implementados por los distintos ejes elitistas de la sociedad, controlando todos lo sectores de la implementación moderna, áreas de la sociedad, como lo son la política (tanto nacional como global), la economía mundial, o hasta la propia ideología religiosa de las personas, son manipuladas por estas élites, siempre guiando el curso del mundo a su favor, ya sea monetario, familiar o empresarial, estos grupos actúan desde un principio extremista del control. dando por hecho un poder total sobre los medios de comunicación y dispersión social.</p><img src="17329984.png" alt="">`
}

function etica(){
    let eti=document.getElementById("eti");
    eti.innerHTML+=`<p>Esta se refiere a dos perspectivas, por un lado, se encuentra la crítica algo cínica de que las élites manipulan y tienen el poder sobre la sociedad y todas las personas. Haciendo uso de herramientas de control mediático, políticas entre otros.
Sin embargo, desde la otra perspectiva, encontramos una ideología que impone a la clase más alta como “dueño y creador ” de estos grupos, que los usan a su favor para saciar su codicia. La ética es una disciplina filosófica que determina la conducta humana del bien y del mal, planteando principios. Teniendo en cuenta esto, la ética analiza las diferentes perspectivas que son afectadas según la condición socioeconómica de las élites que pueden incurrir en la falta de dichos principios.</p><img src="titiritero-controlando-personas-illustration-svg-download-png-11511026.webp" alt="">`
}

function español(){
    let esp=document.getElementById("esp");
    esp.innerHTML+=`<p>A partir de la lectura del libro los "Lobos de oro" de Roschani Chokshi, logramos identificar que las ambiciones que tienen las altas esferas de la sociedad, son capaces de moldear la forma en que los escritores hacen sus producciones, plasmando en ellas los intereses que favorecen su estilo de vida y control global.</p><img src="fadd0e0f-743e-40de-836f-a89ca0d9b550.png" alt="">`
}

function tecnologia(){
    let tec=document.getElementById("tec");
    tec.innerHTML+=`<p>La industria tecnológica está centrada en la innovación, la creación y el crecimiento, y en sus mayores invenciones se encuentra la modernización de la comunicación a través de los medios de comunicación y redes sociales, los cuales son los principales cómplices de las élites para ejercer su control. Para lograr impactar, las redes comunicativas digitales utilizan algoritmos que controlan las narrativas sociales para moldear la percepción de la realidad, restringiendo el acceso a la información y a las opiniones críticas, y así lograr moldear todos los discursos a favor de sus intereses, lo cual les asigna un papel clave en el devenir de la sociedad.</p><img src="redes-sociales.png" alt="">`
}

function biologia(){
    let bio=document.getElementById("bio");
    bio.innerHTML+=`<p>se encuentra una relación enriquecedora entre las redes neuronales y los algoritmos usados en las redes sociales para reemplazar las conexiones fuertes por unas débiles pero constantes. El control social en la era digital se da a través de relaciones de poder invisibles e internalizadas, actúa mediante pantallas, a través del bid gata y la auto-exposición. Los algoritmos usados en redes sociales son producto de un análisis de nuestro sistema de recompensa y nos esclavizan a estos medios, convirtiendo a las personas en sujetos del cansancio crónico y de la depresión silenciosa.Reemplazan conexiones fuertes por unas débiles pero constantes y adictivas.</p><img src="artificial-neural-network-3501528_1920.png" alt="">`
}

function otros(){
    let otr=document.getElementById("otr");
    otr.innerHTML+=`<h1>Salud</h1><p>Las élites farmacéuticas y organizaciones internacionales financiadas por intereses privados controlan la narrativa sanitaria global mediante patentes exclusivas que limitan tratamientos asequibles, lobbying para aprobaciones rápidas de intervenciones como vacunas y algoritmos de big data para monitoreo poblacional. Esto prioriza rentabilidad sobre equidad, perpetuando desigualdades; por ejemplo, en 2025, terapias genéticas costosas desplazan inversiones en saneamiento básico en regiones vulnerables.</p><h1>Medio ambiente</h1><p>Las élites extractivas dominan la agenda climática financiando cumbres como la COP30 de 2025 para priorizar créditos de carbono sobre reducciones de emisiones reales, invirtiendo en "soluciones verdes" como extracción de litio que ignoran impactos ecológicos y utilizando think tanks para deslegitimar críticas vía algoritmos digitales. Esto consolida un "crecimiento verde" que externaliza costos a comunidades marginadas, agravando crisis como la deforestación amazónica.</p>`
}

let numeroPregunta = 0;
let puntosTotales = 0;
const cantidadPreguntas = 3;

function responder(numero, puntos) {
    puntosTotales = puntosTotales + puntos;
    var preguntas = document.getElementsByClassName('pregunta-quiz');
    preguntas[numeroPregunta].classList.remove('activa-quiz');
    numeroPregunta = numeroPregunta + 1;
    
    if (numeroPregunta < cantidadPreguntas) {
        preguntas[numeroPregunta].classList.add('activa-quiz');
    } else {
        mostrarFin();
    }
}

function mostrarFin() {
    document.getElementById('juego-quiz').style.display = 'none';
    document.getElementById('fin-quiz').style.display = 'block';
    
    var textoNivel = document.getElementById('texto-puntos');
    var descNivel = document.getElementById('desc-nivel');
    
    var nivelFinal = '';
    var mensaje = '';
    
    if (puntosTotales <= 1) {
        nivelFinal = 'Bajo';
        mensaje = 'Estás poco afectado por las élites. Sigue así.';
    } else if (puntosTotales <= 3) {
        nivelFinal = 'Medio';
        mensaje = 'Estás moderadamente influido. Revisa tus fuentes.';
    } else {
        nivelFinal = 'Alto';
        mensaje = 'Estás muy afectado. Busca más independencia.';
    }
    
    textoNivel.innerText = 'Puntuación: ' + puntosTotales + '/6. Nivel: ' + nivelFinal;
    descNivel.innerText = mensaje;
}

function reiniciar() {
    numeroPregunta = 0;
    puntosTotales = 0;
    document.getElementById('juego-quiz').style.display = 'block';
    document.getElementById('fin-quiz').style.display = 'none';
    var preguntas = document.getElementsByClassName('pregunta-quiz');
    for (var i = 0; i < preguntas.length; i++) {
        preguntas[i].classList.remove('activa-quiz');
    }
    preguntas[0].classList.add('activa-quiz');
}

window.onload = function() {
    var suma = 0;
    for (var j = 1; j <= 3; j++) {
        suma = suma + j;
    }
    console.log('Suma básica: ' + suma);
};

function agendar(event) {
    let ema = document.getElementById("email").value.trim();
    let num = document.getElementById("telefono").value.trim();
    let nom = document.getElementById("nombre").value.trim();
    let mim = document.getElementById("miembro").value.trim();
    let con = document.getElementById("coso");

    con.style.backgroundColor = 'rgba(31, 31, 31, 0.9)';
    con.style.borderRadius = '0.5rem';
    con.style.padding = '1rem';
    con.style.margin = '1rem auto';
    con.style.maxWidth = '80%';
    con.style.textAlign = 'center';
    con.style.color = '#F5F5F5';
    con.style.border = '1px solid #8C7853';
    con.style.boxShadow = '0 2px 8px rgba(139, 120, 83, 0.2)';
    
    if (!nom || !ema || !num || !mim) {
        con.innerHTML = '<p style="color=#BFA45F">Por favor, completa todos los campos.</p>';
        return;
    }
    
    con.innerHTML = `<p style="margin: 0; color: #BFA45F;">Hola ${nom}, tu cita con el miembro ${mim} ha sido agendada. Se te contactará al email ${ema} o número de teléfono ${num}, para confirmar el día de la visita.</p>`;
    
    document.getElementById("email").value = "";
    document.getElementById("telefono").value = "";
    document.getElementById("nombre").value = "";
    document.getElementById("miembro").value = "";
}