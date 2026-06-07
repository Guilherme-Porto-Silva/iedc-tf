const caminho_pasta_imagens = "./imagens/";

const quadro = document.getElementById("quadro");



const titulos_slides = [
    "EstaApresentação <em>extends</em> Itallo.Aula01",
    "1ª Geração: válvulas e painéis",
    "2ª Geração: transistores e sistemas em <em>lote</em>",
    "3ª Geração: circuitos integrados e <em>Multiprogramação</em>",
    "4ª Geração: microprocessadores e <em>C</em>omputadores <em>P</em>essoais",
    "5ª Geração: sistemas distribuídos, Nuvem e <em>IA</em>",
    "Conclusão"
];



const topicos_abordados = [

    ["Guilherme Porto e Silva",
        "Bernardo",
          "Guilherme Teodoro",
            "João Pedro",
              "Márcio Morais"],

    ["Período de <em>1945 a 1955</em>.",
      "Programadores operando hardware <em>fisicamente</em>.",
        "Computadores enormes, ocupando prédios."],

    ["Período de <em>1955 a 1965</em>.",
       "Sistemas em <em>lote</em>.",
        "<em>Cartões perfurados</em> eram os códigos."],

    ["Período de <em>1965 a 1980</em>.",
      "Aposentadoria dos <em>transistores individuais</em>.",
        "Criação da <em>Linguagem C</em>, para portabilidade de código."],

    ["Período de <em>1980 a 1990</em>.",
       "Interfaces gráficas.",
        "Popularização dos <em>computadores pessoais</em>."],

    ["Período de <em>1990 até hoje</em>.",
       "Inteligências artificiais rodadas por servidores na núvem.",
        "Aceleração de hardware nativa em nível de kernel, para chips de IA."],

    ["O professor Itallo nos mostrou a história de como aprendemos a <em>falar</em> com as máquinas (Linguagens).",
       "Nós mostramos como as máquinas aprenderam a <em>se organizar para nos ouvir</em> (Sistemas Operacionais).",
        "Muito obrigado pela atenção!"]
];



const imagens = [
    "Capa.png",
    "bombe.png",
    "furada.png",
    "ci.png",
    "os.png",
    "cell.png",
    "encerramento.png"
];



function montar_texto_slide (i) {

    const titulo_daquele_slide = document.createElement("h2");

    titulo_daquele_slide.innerHTML = titulos_slides[i];

    const parte_textual = document.createElement("div");

    parte_textual.appendChild(titulo_daquele_slide);

    const lista_topicos = document.createElement("ul");

    const topicos_abordados_por_aquele_slide = topicos_abordados[i];

    let quantos_topicos = topicos_abordados_por_aquele_slide.length;

    for (let topico_atual = 0; topico_atual < quantos_topicos; topico_atual++) lista_topicos.appendChild(
        
        document.createElement("li")).innerHTML = topicos_abordados_por_aquele_slide[topico_atual];

    parte_textual.appendChild(lista_topicos);

    return parte_textual;
}



function montar_slide (i) {

    const secao = document.createElement("section");

    secao.appendChild(montar_texto_slide(i));

    const imagem_daquele_slide = document.createElement("img");

    imagem_daquele_slide.src = caminho_pasta_imagens + imagens[i];

    imagem_daquele_slide.alt = titulos_slides[i].replace(/<em>|<\/em>/g, "");

    secao.appendChild(imagem_daquele_slide);

    secao.classList.add("slide");

    quadro.appendChild(secao);
}



function montar_slides () {

    const quantos_slides = titulos_slides.length;

    for (let i = 0; i < quantos_slides; i++) montar_slide(i);

    quadro.children[0].classList.add("atual");

    pegar_slides();
}



document.addEventListener("DOMContentLoaded", montar_slides);