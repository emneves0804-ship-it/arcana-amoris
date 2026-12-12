
document.addEventListener("DOMContentLoaded", () => {

    const botaoEntrada = document.getElementById("entrar-cartas");
    const telaInicio = document.querySelector(".inicio");
    const mesaCartas = document.getElementById("mesa-cartas");
    const gradeCartas = document.getElementById("grade-cartas");

    botaoEntrada.addEventListener("click", () => {
        telaInicio.hidden = true;
        mesaCartas.hidden = false;
    });

    const arcanos = [
        "O Louco",
        "O Mago",
        "A Sacerdotisa",
        "A Imperatriz",
        "O Imperador",
        "O Hierofante",
        "Os Enamorados",
        "O Carro",
        "A Força",
        "O Eremita",
        "A Roda da Fortuna",
        "A Justiça",
        "O Enforcado",
        "A Morte",
        "A Temperança",
        "O Diabo",
        "A Torre",
        "A Estrela",
        "A Lua",
        "O Sol",
        "O Julgamento",
        "O Mundo"
    ];
const significados = [
    "O início de uma jornada, a liberdade e a coragem de descobrir novos caminhos.",
    "A criatividade, a iniciativa e o poder de transformar possibilidades em realidade.",
    "A intuição, a sabedoria interior e os mistérios que ainda serão revelados.",
    "O cuidado, a generosidade, a criação e a força de fazer florescer.",
    "A estabilidade, a responsabilidade e a capacidade de construir caminhos.",
    "A sabedoria, os aprendizados e os valores que orientam a caminhada.",
    "O amor, as conexões e as escolhas feitas com o coração.",
    "A determinação, a conquista e a coragem de seguir em frente.",
    "A força interior, a paciência e a coragem diante dos desafios.",
    "A reflexão, o autoconhecimento e a busca pela própria verdade.",
    "Os ciclos da vida, as mudanças e as oportunidades que surgem.",
    "O equilíbrio, a honestidade e a importância das escolhas.",
    "Um novo olhar, a pausa necessária e a transformação interior.",
    "O encerramento de ciclos e o nascimento de novas possibilidades.",
    "A harmonia, a paciência e a capacidade de encontrar equilíbrio.",
    "O reconhecimento dos próprios limites e a liberdade para mudar.",
    "As rupturas que transformam e abrem espaço para reconstruir.",
    "A esperança, a inspiração e a confiança no futuro.",
    "A intuição, a sensibilidade e a descoberta do que existe além das aparências.",
    "A alegria, a vitalidade e a luz que compartilhamos com o mundo.",
    "O despertar, a renovação e o chamado para uma nova etapa.",
    "A realização, a plenitude e a conclusão de uma jornada."
];


    const imagensArcanos = [
        "arcano0.jpeg",
        "Arcano01.jpg",
        "Arcano02.jpeg",
        "Arcano03.jpeg",
        "Arcano04.jpeg",
        "Arcano05.jpeg",
        "Arcano06.jpeg",
        "Arcano07.jpeg",
        "Arcano08.jpeg",
        "Arcano09.jpeg",
        "Arcano10.jpeg",
        "Arcano11.jpeg",
        "Arcano12.jpeg",
        "Arcano13.jpeg",
        "Arcano14.jpeg",
        "Arcano15.jpeg",
        "Arcano16.jpeg",
        "Arcano17.jpeg",
        "Arcano18.jpeg",
        "Arcano19.jpeg",
        "Arcano20.jpeg",
        "Arcano21.jpeg"
    ];

    const convidados = {
    19: "Fabrício",
    7: "Giselly",
    14: "Grazy",
    16: "João",
    17: "João Lucas",
    8: "Kyldere",
    6: "Luís",
    0: "Madu",
    3: "Jess",
    1: "Melissa",
    21: "Sofia",
    12: "Vinicius"
};
const mensagens = {
    19: `Existem pessoas que chegam à nossa vida e, sem perceber, tornam os dias mais leves. Você é uma delas.

Escolhi O Sol para representar você porque essa carta simboliza alegria, vitalidade, generosidade e luz. Ela representa pessoas cuja presença ilumina os ambientes, transmite confiança e faz com que os momentos difíceis pareçam um pouco mais fáceis de atravessar. E, quando penso em você, é justamente essa energia que me vem à cabeça.

Sua maneira única de enxergar as coisas, seu humor e seu jeito tão particular fazem de você alguém impossível de substituir. Mais do que um amigo, você se tornou um irmão para mim. Muitas vezes, sinto em você a presença de um irmão mais velho, alguém que cuida, orienta, estende a mão e demonstra preocupação de uma maneira que faz toda a diferença.

Quero agradecer especialmente por todo o cuidado que você tem comigo e por ter me ajudado durante um dos momentos mais difíceis que enfrentei neste ano. Talvez você nem tenha dimensão do quanto sua presença e seu apoio foram importantes para mim, mas quero que saiba que não esqueci. Sou verdadeiramente grato por ter encontrado em você alguém com quem posso contar.

E assim como você vibra pelas pessoas que fazem parte da sua vida, quero que saiba que estarei sempre vibrando por você também. Quero comemorar suas grandes conquistas, mas também aquelas pequenas vitórias que, muitas vezes, só quem acompanha de perto consegue reconhecer. Estarei na torcida pelos seus projetos, pelos seus objetivos e por cada passo que representar uma evolução na sua caminhada.

Admiro muito a pessoa brilhante que você é. Sua capacidade, sua essência e a maneira como conduz sua vida são motivos de admiração. Espero que você nunca deixe de reconhecer a própria luz e tudo aquilo que ainda é capaz de realizar.

Que 2027 seja um novo ciclo de conquistas, aprendizados e caminhos abertos. Que sua espiritualidade continue sendo fonte de força, proteção e sabedoria. Que a espiritualidade sempre conduza você pelos melhores caminhos, ilumine suas escolhas e coloque em sua trajetória tudo aquilo que contribuir para sua evolução e felicidade.

Nem tudo acontece no tempo que esperamos, mas desejo que você nunca perca a confiança de que coisas boas ainda estão a caminho. Que a vida retribua todo o bem que você oferece e que nunca lhe faltem motivos para sorrir.

Obrigado por ser esse irmão que a vida me permitiu encontrar. Tenho muito carinho por você e espero poder continuar acompanhando suas conquistas, celebrando suas vitórias e fazendo parte da sua história.

Que sua luz continue brilhando, Fabrício. E que você nunca se esqueça de que também tem alguém aqui torcendo por você em cada etapa do caminho.

Com carinho, Eduardo.`,

    7: `Existem pessoas que despertam admiração pela maneira como conduzem a própria vida. Pessoas que sabem estabelecer seus objetivos, reconhecem aquilo que desejam conquistar e entendem que bons resultados são construídos com dedicação, escolhas e persistência. Você é uma dessas pessoas.

Escolhi O Carro para representar você porque essa carta simboliza determinação, disciplina e força de vontade. Ela representa a capacidade de seguir em frente, manter o foco e assumir o controle da própria trajetória, mesmo quando surgem obstáculos pelo caminho.

Uma das coisas que admiro em você é justamente essa postura diante da vida. Sua determinação para alcançar seus objetivos e sua disposição para fazer acontecer demonstram uma força que merece ser reconhecida. Você é alguém que sabe que as conquistas exigem esforço e que cada passo tem sua importância.

Também admiro muito sua generosidade e a maneira como está sempre disposta a ajudar as pessoas ao seu redor. É muito bonito perceber que, mesmo com seus próprios compromissos e objetivos, você também encontra espaço para contribuir com a caminhada de outras pessoas.

Mesmo que nossos caminhos nem sempre estejam tão próximos e que nossos encontros aconteçam em momentos específicos, quero que saiba que tenho um carinho enorme por você. A falta de convivência diária não diminui a consideração que tenho pela sua pessoa.

Espero que você continue confiando na sua capacidade, reconhecendo seu próprio valor e tendo orgulho de tudo aquilo que constrói. Que nunca permita que as dificuldades façam você esquecer o quanto já conquistou e o quanto ainda pode realizar.

Que os próximos ciclos tragam crescimento, reconhecimento, estabilidade e muitas conquistas. Que seu esforço seja recompensado, que seus objetivos se concretizem e que você também encontre tempo para aproveitar tudo aquilo que vem construindo.

Estarei sempre torcendo pelo seu sucesso e pela sua felicidade. Desejo sinceramente que você tenha o melhor que a vida pode oferecer, porque merece colher coisas boas de tudo aquilo que planta.

Continue seguindo com determinação, sem perder essa essência generosa que faz de você alguém tão especial.

Com carinho, Eduardo.`,

    14: `Existem pessoas que demonstram o valor de uma amizade nos pequenos gestos. Uma mensagem inesperada, um vídeo compartilhado ou simplesmente a lembrança de perguntar como o outro está. E você tem uma maneira muito bonita de mostrar que não se esquece de quem faz parte da sua vida.

Quero que saiba o quanto sou grato por ter você na minha história. Sua presença, sua disponibilidade e esse jeito tão especial de estar por perto, principalmente quando preciso de ajuda, significam muito para mim.

Escolhi A Temperança para representar você porque essa carta fala sobre a beleza de encontrar equilíbrio em meio às mudanças. Assim como a figura que mistura cuidadosamente as águas entre duas taças, você me lembra que a vida é feita de transformações, e que existe muita força em saber se adaptar, recomeçar e continuar seguindo sem perder a própria essência.

Uma das coisas que mais admiro em você é justamente essa capacidade de encontrar forças para mudar e seguir em frente, mesmo quando a vida apresenta caminhos difíceis. E, ao mesmo tempo, você não deixa de olhar por quem está ao seu redor. Sua generosidade e sua disposição para ajudar fazem de você uma presença muito especial na vida dos seus amigos.

Espero que nunca se esqueça de que também merece receber todo esse cuidado que oferece às pessoas que ama. Que saiba reconhecer quando precisa de acolhimento, respeitar seus próprios limites e permitir que a vida também cuide de você.

Que os próximos ciclos tragam cura para o que ficou para trás, leveza para o presente e muitas razões para acreditar no futuro. Que você se permita viver coisas bonitas, inclusive um novo amor, sempre respeitando seu tempo e seu coração.

Você é uma pessoa incrível, Grazy, e eu realmente acredito que coisas boas encontram o caminho de pessoas como você.

Que nunca lhe falte equilíbrio para atravessar as mudanças, coragem para recomeçar e sensibilidade para continuar sendo essa pessoa tão especial.

Com carinho, Eduardo.`,

    16: `Existem pessoas que fazem parte da nossa história há tanto tempo que se tornam muito mais do que amizades. Você é uma dessas pessoas para mim. São anos de convivência, histórias, momentos e lembranças que guardo com muito carinho. E, independentemente de quantas mudanças a vida nos apresente, quero que você saiba o quanto sua amizade é importante para mim.

Escolhi A Torre para representar você porque sei que este ano não foi nada fácil. Algumas coisas aconteceram de maneiras que talvez você nunca tivesse imaginado, e houve momentos em que parecia que tudo estava desmoronando ao mesmo tempo.

A Torre representa justamente esses momentos em que a vida muda nossas estruturas, derruba certezas e nos obriga a encontrar um novo caminho. Mas ela também nos lembra que uma queda não precisa ser o fim de uma história.

E uma das coisas mais bonitas que tenho acompanhado é justamente a sua reconstrução.

Tenho visto sua força para continuar, sua coragem para enfrentar o que aconteceu e seu esforço para se reencontrar. É bonito perceber, aos poucos, esse processo de cura, tanto por dentro quanto por fora. Talvez você nem sempre consiga enxergar o quanto já caminhou, mas eu consigo ver. E quero que saiba que admiro muito isso em você.

Você foi forte por ter suportado tudo o que precisou enfrentar, mas nunca se esqueça de que não precisa ser forte o tempo inteiro. Não precisa carregar tudo sozinho, nem ter todas as respostas. Sempre que precisar de ajuda, de alguém para conversar, de um ombro amigo ou simplesmente de companhia, pode contar comigo.

Nossa amizade já atravessou tantos anos e tantas fases que quero continuar tendo o privilégio de acompanhar suas próximas versões, suas conquistas e tudo de bonito que ainda está por vir.

Que 2027 seja um ciclo de reconstrução, tranquilidade e novas possibilidades. Que você consiga olhar para tudo o que ficou para trás sem esquecer da força que encontrou para chegar até aqui.

E que, depois de tantas tempestades, você descubra que ainda existem muitas coisas bonitas esperando para serem construídas.

Você não é aquilo que desmoronou. Você também é tudo aquilo que está reconstruindo.

Obrigado por todos esses anos de amizade. Tenho muito orgulho de você e sou muito feliz por ter você na minha vida.

Com carinho, Eduardo.`,

    17: `Algumas pessoas chegam à nossa vida e, aos poucos, acabam ocupando um espaço que nem imaginávamos que seria tão especial. Este ano, tive a oportunidade de me aproximar mais de você e perceber o quanto sua presença faria diferença na minha história.

Quero agradecer por ter estado comigo durante um processo tão importante da minha vida. Obrigado por cada conversa, cada ajuda, cada momento compartilhado e, principalmente, por não ter deixado de estar presente, tanto nos dias bons quanto naqueles em que as coisas não foram tão fáceis.

Escolhi A Estrela para representar você porque essa carta simboliza esperança, luz e renovação. Ela me lembra que, mesmo nos momentos de maior incerteza, existem pessoas cuja presença torna o caminho um pouco mais leve. E você foi uma dessas pessoas para mim.

Talvez você nem perceba o quanto seus gestos fizeram diferença, mas quero que saiba que não esqueci de nenhum deles. Sua amizade se tornou algo muito especial, e sou verdadeiramente feliz por nossos caminhos terem se aproximado tanto neste ano.

Espero que você também consiga enxergar a pessoa incrível que é. Mesmo com suas inquietações, seus pensamentos a mil e esse seu jeitinho tão particular, nunca deixe de reconhecer tudo de bom que existe em você.

Que 2027 seja um ciclo de tranquilidade, descobertas e realizações. Que você encontre motivos para acreditar mais em si mesmo, que seus caminhos se abram e que nunca lhe faltem pessoas dispostas a oferecer o mesmo carinho e apoio que você tantas vezes oferece aos outros.

Obrigado por ter feito parte da minha caminhada. Algumas presenças se tornam especiais justamente porque fazem diferença sem precisar de grandes explicações.

Que sua luz nunca deixe de brilhar.

Com carinho, Eduardo.`,

    8: `Existem pessoas cuja força merece ser admirada, não pela ausência de dificuldades, mas pela coragem de continuar mesmo quando a vida apresenta desafios tão difíceis.

Admiro muito você por encontrar forças para seguir em frente diante de uma experiência tão dolorosa. Sei que existem momentos que nenhuma palavra consegue explicar, mas espero que você reconheça o quanto sua coragem e sua capacidade de continuar são admiráveis.

Escolhi A Força para representar você porque essa carta nos lembra que a verdadeira força nem sempre está em demonstrar resistência, mas também em encontrar coragem para sentir, enfrentar os dias difíceis e continuar construindo a própria história.

Nunca deixe de acreditar na sua capacidade de chegar longe. Estarei sempre torcendo pelo seu sucesso.`,

    6: `Às vezes, fico pensando em como a vida é curiosa por colocar determinadas pessoas no nosso caminho. Entre tantos encontros possíveis, tive a sorte de encontrar você e construir uma conexão que se tornou uma das partes mais bonitas da minha história.

Escolhi Os Enamorados para representar você porque essa carta fala sobre algo que considero muito especial: a conexão entre duas pessoas que se encontram, se reconhecem e escolhem compartilhar a vida. Não se trata apenas de estar junto, mas de construir um vínculo que faz sentido, que transforma e que nos permite ser quem realmente somos.

Com você, descobri que posso me encontrar em qualquer lugar, desde que seja ao seu lado. É como se a sua presença tivesse se tornado um lugar onde meu coração sabe que pode ficar. Você me ensinou a curar uma dor que eu nem sabia que existia e fez com que o mundo se tornasse muito mais bonito de viver.

Quero que saiba que amo você em todas as suas versões. Nos dias leves, nas gargalhadas, nos momentos de carinho, mas também nos dias de estresse, até quando você faz questão de me irritar de propósito só para me provocar (e consegue, viu? KKKK). Porque o que sinto por você não depende de todos os dias serem perfeitos. Amo a nossa conexão, nossas brincadeiras, nosso jeito de compartilhar a vida e até essas pequenas implicâncias que acabam fazendo parte da nossa história.

Obrigado por ter dito sim ao meu pedido de namoro, por cada momento que construímos e por ter feito parte de um dos aniversários mais especiais da minha vida. São lembranças que vou guardar com muito carinho, assim como guardo cada detalhe da nossa história.

Quero que você saiba que sempre poderá contar comigo. Quero vibrar com suas grandes vitórias, comemorar suas pequenas conquistas, apoiar seus sonhos e estar presente nos momentos em que as coisas não saírem como planejado. Estarei sempre torcendo por você, pelo seu crescimento e por tudo aquilo que faz seu coração feliz.

Que a vida nos permita continuar escolhendo um ao outro, descobrindo novas formas de amar e construindo uma história da qual possamos nos orgulhar.

Entre tantos caminhos que eu poderia ter encontrado, sou muito feliz por ter encontrado você.

Eu amo você, Luís. E espero que nunca falte oportunidade para demonstrar o quanto você é amado.

Com amor, Eduardo.`,

    0: `Existem momentos na vida em que precisamos reunir coragem para deixar algumas coisas para trás e abrir espaço para tudo aquilo que ainda está por vir.

Escolhi O Louco para representar você porque essa carta simboliza novos começos, descobertas e a coragem de seguir em direção ao desconhecido. Ela representa aquele instante em que damos o primeiro passo para uma nova jornada, mesmo sem saber exatamente o que encontraremos pelo caminho.

Sei que você está prestes a viver uma fase muito especial: a realização de um sonho, o início da faculdade que tanto deseja e uma mudança de cidade que certamente trará novas experiências, pessoas e oportunidades.

Quero desejar que essa nova etapa seja muito mais bonita do que você imagina. Que o Rio de Janeiro seja cenário de boas lembranças, que a faculdade traga aprendizados e realizações e que você encontre pessoas e caminhos que contribuam para o seu crescimento.

É natural que mudanças tragam dúvidas e aquele frio na barriga de começar de novo. Mas espero que, mesmo diante dos desafios, você consiga confiar nas escolhas que fez e reconhecer o quanto já caminhou para chegar até aqui.

Nem todos os caminhos serão previsíveis, mas isso também faz parte da beleza de uma nova história. Permita-se descobrir, aprender, aproveitar e construir uma vida que tenha cada vez mais a sua cara.

Que essa mudança seja o começo de um ciclo cheio de conquistas, felicidade e oportunidades. Que seus sonhos encontrem espaço para florescer e que, olhando para trás, você tenha orgulho de ter tido coragem de dar esse passo.

Torço para que tudo dê certo e que a vida seja generosa com você nessa nova caminhada.

Com carinho, Eduardo.`,

    3: `Existem pessoas que possuem uma maneira muito especial de cuidar de quem está ao seu redor. Pessoas que sabem ouvir, acolher, aconselhar e encontrar as palavras certas mesmo quando tudo parece difícil. E você é uma dessas pessoas.

Escolhi A Imperatriz para representar você porque essa carta simboliza o cuidado, a generosidade e a capacidade de fazer florescer tudo aquilo que recebe carinho. Ela representa uma presença acolhedora, que transmite segurança e faz as pessoas se sentirem importantes.

Acho muito bonito o jeito como você está sempre atenta às pessoas do grupo. Sua disposição para ajudar, sua sensibilidade e essa capacidade de ter uma palavra certa para cada situação fazem de você alguém muito querido. Você tem esse jeito de cuidar que vai além de grandes gestos: está presente nos detalhes, nas conversas e na preocupação genuína com quem está ao seu redor.

Quero que saiba que pessoas como você fazem diferença na vida de muita gente, mesmo que nem sempre percebam o tamanho do impacto que causam.

Mas existe algo que também desejo para você: que nunca se esqueça de cuidar de si mesma com o mesmo carinho que dedica aos outros. Que também encontre pessoas que saibam ouvir você, acolher seus sentimentos e oferecer apoio quando precisar. Você não precisa ser sempre a pessoa que tem todas as respostas ou que resolve tudo. Também merece ser cuidada.

Que os próximos ciclos tragam felicidade, tranquilidade, amor e muitas realizações. Que a vida retribua toda a generosidade que existe em você e que nunca faltem motivos para sorrir e sentir orgulho da pessoa que é.

Obrigado por ser essa presença tão especial e por tornar nossa caminhada mais acolhedora.

Que você nunca perca essa capacidade tão bonita de fazer florescer o melhor nas pessoas.

Com carinho, Eduardo.`,

    1: `Existem pessoas que possuem uma energia tão própria que seria impossível confundi-las com qualquer outra. Pessoas autênticas, cheias de personalidade, inteligentes e que levam consigo uma maneira única de viver e enxergar as coisas. Você é uma dessas pessoas.

Escolhi O Mago para representar você porque essa carta simboliza inteligência, criatividade, iniciativa e o poder de transformar possibilidades em realidade. Ela representa o início de uma jornada, aquele momento em que percebemos que temos dentro de nós as ferramentas necessárias para começar a construir algo grandioso.

Você tem uma energia muito particular. Sua autenticidade, sua esperteza e esse jeito tão cheio de vida fazem de você alguém que não passa despercebida. Sua mente está sempre em movimento, cheia de pensamentos, ideias e possibilidades. E, mesmo quando a ansiedade aparece e faz tudo parecer acontecer ao mesmo tempo, espero que você nunca permita que as dúvidas sejam maiores do que a confiança na pessoa que é.

Quero que saiba que você é uma peça fundamental na minha vida. Amo esse seu jeito único, essa personalidade que só você tem e a energia que torna sua presença tão especial. Talvez você nem sempre perceba, mas sua existência faz diferença. Sua maneira de ser, nossas conversas, suas brincadeiras e os momentos que compartilhamos são partes importantes da minha história. Sou muito feliz por ter você nela.

Existe algo que desejo muito que você leve consigo: confie na sua capacidade de criar caminhos e escrever sua própria história. Você carrega dentro de si ferramentas que talvez ainda nem tenha descoberto. Não subestime sua inteligência, suas ideias ou tudo aquilo que é capaz de realizar.

E lembre-se de que nem tudo acontece no tempo que imaginamos. Algumas conquistas demoram, certos caminhos levam mais tempo para se abrir e alguns sonhos parecem distantes antes de finalmente ganharem forma. Mas a demora não significa que não vão acontecer. Às vezes, a vida está preparando caminhos enquanto nós mesmos estamos nos preparando para percorrê-los.

O Mago nos ensina que toda grande realização precisa de um começo. Uma ideia, uma escolha, uma tentativa ou simplesmente a coragem de dar o primeiro passo. Você não precisa ter todas as respostas agora, nem saber exatamente onde cada caminho vai levar. Precisa apenas confiar um pouco mais em si mesma e não desistir daquilo que deseja construir.

Quero que saiba que estarei sempre na torcida por você. Pelas suas conquistas, pelos seus sonhos, pelos planos que ainda estão no papel e por tudo aquilo que talvez hoje pareça distante, mas que um dia você poderá olhar e dizer: consegui. Espero que você também consiga reconhecer suas próprias vitórias, inclusive aquelas pequenas que muitas vezes passam despercebidas.

Que os próximos ciclos tragam descobertas, oportunidades e realizações à altura de tudo o que você merece. Que nunca lhe faltem coragem para começar, paciência para respeitar seu próprio tempo e confiança para continuar, mesmo quando as respostas ainda não forem claras.

Nunca duvide da importância que você tem, nem do quanto é querida. Você ocupa um espaço muito especial na minha vida, Melissa, e espero que nunca se esqueça disso.

Continue escrevendo sua história do seu jeito. Ainda existem muitas possibilidades esperando para serem descobertas, e eu estarei aqui, torcendo para ver você conquistar cada uma delas.

Com carinho, Eduardo.`,

    21: `Cada pessoa constrói sua própria história, atravessando caminhos, enfrentando desafios e descobrindo, ao longo do tempo, tudo aquilo de que é capaz.

Escolhi O Mundo para representar você porque essa carta simboliza realização, superação e a beleza de completar ciclos para então descobrir novas possibilidades. Ela representa a conquista de uma etapa, mas também nos lembra que sempre existe algo novo esperando para ser vivido.

Quero que saiba que admiro você e desejo sinceramente que sua trajetória seja repleta de conquistas. Mesmo que nossos caminhos não sejam tão próximos, acredito que existem pessoas cuja história merece ser celebrada e cujo futuro merece receber toda a torcida do mundo.

A vida nem sempre apresenta caminhos fáceis. Existem momentos de incerteza, obstáculos inesperados e situações que exigem mais de nós do que imaginávamos. Mas espero que você nunca permita que essas dificuldades façam você duvidar da própria capacidade.

Confie na pessoa que você é, na sua força e em tudo aquilo que ainda pode conquistar. Os desafios fazem parte da caminhada, mas não determinam o seu destino. Você é muito maior do que qualquer dificuldade que possa encontrar pelo caminho.

Que nunca lhe faltem coragem para recomeçar, confiança para seguir em frente e determinação para buscar aquilo que faz seus olhos brilharem.

Que os próximos ciclos tragam oportunidades, reconhecimento, felicidade e realizações. Que você consiga alcançar seus objetivos, celebrar suas conquistas e olhar para trás com orgulho de tudo o que superou para chegar até aqui.

Estarei na torcida pelo seu sucesso e espero que a vida lhe surpreenda com caminhos ainda mais bonitos do que aqueles que você imaginou.

Que cada ciclo concluído seja também o início de algo extraordinário.

Com carinho, Eduardo.`,

    12: `Existem pessoas que têm o dom de transformar momentos simples em boas lembranças. Pessoas que, com uma brincadeira, um comentário inesperado ou simplesmente seu jeito de ser, conseguem arrancar um sorriso de quem está por perto. Você é uma dessas pessoas.

Escolhi O Enforcado para representar você porque essa carta simboliza a capacidade de enxergar o mundo por perspectivas diferentes, encontrar novos sentidos nas situações e compreender que nem sempre precisamos olhar para a vida da maneira convencional.

E acho que isso combina muito com você. Admiro sua maneira tão particular de enxergar as coisas, seu humor e essa capacidade de encontrar graça até nas situações mais inesperadas. É incrível como você consegue me fazer rir e tornar os momentos mais leves simplesmente sendo quem é.

Quero que saiba que torço muito por você. Desejo que a vida seja generosa com seus caminhos, que seus sonhos encontrem espaço para acontecer e que você tenha oportunidades de viver experiências tão boas quanto as alegrias que proporciona às pessoas ao seu redor.

Você é uma pessoa muito boa, Vinicius, e espero que nunca perca essa essência tão especial. Que nunca lhe faltem motivos para sorrir, pessoas que reconheçam seu valor e momentos que façam você perceber o quanto a vida também pode ser bonita.

Que os próximos ciclos tragam conquistas, felicidade, boas surpresas e tudo aquilo que seu coração merece. Que você tenha o melhor que a vida pode oferecer, porque pessoas como você merecem encontrar coisas extraordinárias pelo caminho.

Continue sendo essa pessoa incrível, com seu jeito único de enxergar o mundo e essa capacidade maravilhosa de fazer os outros sorrirem.

Estarei sempre torcendo por você!

Com carinho, Eduardo.`,

};


    arcanos.forEach((nome, numero) => {
        const carta = document.createElement("article");
        carta.classList.add("carta-convidado");

        carta.innerHTML = `
            <p class="nome-convidado">${convidados[numero] || ""}</p>

            <button class="carta-flip" type="button">
                <span class="carta-interior">
                    <span class="face-carta verso-carta">
                        <img src="imagens/inverso.jpeg" alt="Verso da carta">
                    </span>

                    <span class="face-carta frente-carta">
                        <img
                            src="imagens/${imagensArcanos[numero]}"
                            alt="${nome}"
                            class="imagem-arcano"
                        >
                    </span>
                </span>
            </button>

           <div class="informacao-arcano" hidden>
    <h3>${nome}</h3>
    <p class="significado-arcano"></p>

    ${convidados[numero] ? `
        <button class="botao-revelar" type="button">
            Revelar minha mensagem
        </button>
        <div class="pergaminho" hidden>
            <p class="texto-mensagem"></p>
        </div>
    ` : ""}
</div>
        `;

        gradeCartas.appendChild(carta);

        const botaoCarta = carta.querySelector(".carta-flip");
        const informacao = carta.querySelector(".informacao-arcano");
        const textoSignificado = carta.querySelector(".significado-arcano");

if (textoSignificado) {
    textoSignificado.textContent = significados[numero];
}
const botaoRevelar = carta.querySelector(".botao-revelar");
const pergaminho = carta.querySelector(".pergaminho");
const textoMensagem = carta.querySelector(".texto-mensagem");

if (botaoRevelar && pergaminho && textoMensagem) {
    textoMensagem.textContent = mensagens[numero];

    botaoRevelar.addEventListener("click", () => {
    const dados = {
        nomeConvidado: convidados[numero],
        nomeArcano: arcanos[numero],
        imagem: imagensArcanos[numero],
        mensagem: mensagens[numero]
    };

    sessionStorage.setItem(
        "arcanaMensagem",
        JSON.stringify(dados)
    );

    window.location.href = "mensagem.html";
});
}
        botaoCarta.addEventListener("click", () => {
            botaoCarta.classList.toggle("virada");
            informacao.hidden = !botaoCarta.classList.contains("virada");
        });
    });

});
