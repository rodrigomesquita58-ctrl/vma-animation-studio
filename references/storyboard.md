# Contrato do storyboard e direção de arte

Criar um objeto JSON UTF-8. A duração do filme será a soma da duração das cenas, sem tempos extras ocultos.

| Campo | Descrição |
|---|---|
| title | Título curto recorrente no cabeçalho; opcional |
| aspect | 9:16, 16:9 ou 1:1 |
| resolution | Opcional; padrão: 720×1280, 1280×720, 1080×1080. Usar dimensões pares e proporção exata. |
| accent | Cor de destaque hexadecimal |
| characters | Objeto por ID: shirt, skin, hair são cores; gray booleano para cabelo/barba grisalhos |
| scenes | Array ordenado de cenas |
| audio_speed | Calculada pelo sincronizador; padrão 1 |

Cada cena exige title, duration (segundos, 0,5 a 120), colors (duas cores hex) e normalmente beats. Usar label curto e, apenas se útil, stat e detail para valor/dado principal com fonte ou subtexto. Não inventar um selo ou copiar fontes fictícias. A duração de cada beat deve ser local à cena, não à timeline inteira.

- set: stage, city, shop, office, home. O motor desenha essas localizações conceituais sem arquivo externo. O cenário cidade contém tráfego em movimento; loja tem prateleiras; escritório mesa e papéis; casa janela e sofá; palco simplificado. Criar cenário específico por extensão do motor quando o tema exigir.
- camera: focus (x 0–1280), crop (720–1280 largura do recorte da área de ação em vertical/quadrado), zoom (amplitude de aproximação, padrão .04), pan (amplitude de deslocamento, padrão 16). Ajustar olhando as prévias.
- cast: cada entrada tem id de characters; position:[x,y] estacionário ou from:[x,y] e to:[x,y] para deslocamento; action: "walk"|"gesture"|"react"|"idle"; mood:"neutral"|"worry"; scale (normalmente .8–1.15), flip (1 ou -1), delay e travel como frações 0–1 do tempo da cena. Personagem tem cerca de 380 pixels de altura com escala 1, base y=575; manter cabeça e pé visíveis.
- props: cada item tem type, x e y ou from e to, scale, motion:"bounce"|"float"|"rotate", pop:true para entrada, delay e travel como frações, layer:"back" para atrás dos atores ou omitir para primeiro plano. label é texto curto quando o objeto permitir. Tipos: phone, cart, paper, coins (count colunas), coin, chart, check, arrow, package, card. Gráfico: values:[...] números não negativos, labels:[...] e unit opcional; escala a partir de zero e não serve para séries negativas. O gráfico é desenhado em torno da origem, portanto posicionar x central e y base (ex. x=690, y=550).
- beats: [{"start":0,"end":3.5,"caption":"Frase narrada."}, ...] sem sobreposição. Pode deixar silêncio sem beat. Para sincronização automática cada beat deve ter o texto narrado, não um resumo diferente.

## Layout e direção

O palco de ação interno é de 1280×720 em todos os formatos. O compositor vertical reserva topo para manchete, centro para ação e região inferior para dado/legenda. O quadrado e a horizontal têm layouts próprios. Assegurar que o assunto em ação não esteja escondido pelo cabeçalho, texto ou legendas. Em redes sociais deixar margem adicional para controles em tela; se o cliente exigir safe-area específica, ajustar o layout do motor local.

Mostrar ações encadeadas (caminhar, escolher produto, pegar papel, objeto entrando/caindo, gesto, reação, deslocamento de câmera), de preferência com relação explícita à narração. Escrever novas rotinas de desenho para objetos específicos; não forçar todos os temas a usar o catálogo inicial. Manter personagem e roupa constantes entre mudanças de câmera. Usar dados verdadeiros e unidade visível em comparações.

Para customizar o motor sem afetar instalações e outros projetos, copiar a árvore mínima (scripts/, assets/) para o diretório de trabalho e editar a cópia. O renderizador usa o motor relativo à pasta de scripts; a animação e o HTML resultantes devem continuar reproduzíveis e sem dependências externas durante a reprodução.

Verificar o resultado visual em uma prévia do início, meio e fim de cada cena relevante, não só no quadro central.
