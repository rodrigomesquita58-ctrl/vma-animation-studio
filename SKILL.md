---
name: vma-animation-studio
description: Produz vídeos animados originais com animação procedural por JSON, HTML, CSS, Canvas e JavaScript, personagens articulados, cenários, objetos em movimento, storyboard, narração em português ou outro idioma, legendas sincronizadas e renderização MP4 via Node.js e FFmpeg. Use para criar minidocumentários, explicadores animados, storytelling, vídeos educativos, comerciais, Reels, TikTok e Shorts nos formatos 9:16, 16:9 e 1:1, inclusive quando o usuário quiser evitar depender de geração de vídeo por IA cena a cena. Também criar storyboards e imagens originais nos presets visuais VMA Cinema 3D e VMA Storybook 2D, com direção de arte cinematográfica e personagens consistentes.
---

# VMA Animation Studio

Transformar um tema em um **filme animado real**, com movimentos a cada quadro, e entregar um MP4 compatível com celular; oferecer HTML autônomo como fonte ou extra se solicitado. A estética padrão é cartoon 2D/2,5D cinematográfica original, com iluminação, sombras e profundidade simulada; não chamar isso de CGI 3D real, nem copiar personagens ou ativos de estúdios.

## 1. Entender e planejar

- Usar o briefing disponível; perguntar somente o indispensável. Se não especificados: português brasileiro, 9:16, 45–60 segundos, 24 fps, 720 × 1280; oferecer 1080 × 1920 se o ambiente suportar. Respeitar a duração solicitada; não adicionar música ou voz quando excluídas.
- Definir gancho nos primeiros 3s, narrativa com começo, desenvolvimento e conclusão, uma ação visual por beat, personagens consistentes, paleta, props, cenário e câmera. Não transformar a produção em slides com zoom: fazer personagens e objetos realizarem ações visíveis e relevantes.
- Para alegações factuais atuais, políticas, financeiras, médicas ou outras de alto impacto, verificar fontes confiáveis conforme as instruções do ambiente; separar fato e interpretação. Não inventar dados, nomes, números ou referências.
- Produzir roteiro com frases curtas narráveis, evitando períodos longos para legendas. Estimar 130–165 palavras/minuto e deixar respiração e transições; dividir frases em beats. Se a revisão for explicitamente solicitada, aprovar roteiro/storyboard antes da renderização. Caso contrário, concluir autonomamente.

## 2. Construir o storyboard e os visuais

Ler [references/storyboard.md](references/storyboard.md) para o contrato JSON, posições, câmera, estilos e catálogos do motor. Começar com [assets/example.json](assets/example.json) como exemplo neutro, **não** como conteúdo obrigatório. Definir novo JSON no workspace de trabalho. Usar um personagem recorrente por ID. Escolher cenários e objetos conforme a ação; quando o catálogo não atender ao conceito, criar ou estender localmente a biblioteca de desenho em vez de reutilizar uma cena sem relação com a legenda.

O motor [assets/engine.js](assets/engine.js) reutiliza o rig de personagem, caminhar, braços articulados, piscadas, expressões e iluminação programados, com fundos de cidade, loja, escritório, casa e palco; suporta props com trajetórias, objetos flutuando, cartões, telefone, moedas, carrinho, gráfico, ícones, caixas e papéis. A estrutura é determinística por tempo: não usar sorteio por quadro sem semente nem tempo real para desenhar frames. Não exportar quadros imóveis com movimento apenas de câmera.

### Preset opcional: VMA Cinema 3D

Se o usuário pedir estilo de longa-metragem animado, 3D cinematográfico, visual da referência de um menino em cozinha verde com geladeira amarela, ou especificamente **VMA Cinema 3D**, ler [references/cinema-3d.md](references/cinema-3d.md) e usar [assets/cinema-3d-style.json](assets/cinema-3d-style.json) como DNA visual. Manter o preset procedural 2D/2,5D padrão disponível. Separar o DNA de estilo, a ficha de personagens, os cenários e as instruções de cada cena; criar novas histórias e personagens conforme o briefing, sem impor o menino do exemplo.

Para alcançar o acabamento do preset, usar ferramenta de geração de imagens disponível para os quadros-chave e referências de personagens, ou um pipeline 3D real se solicitado e disponível. O motor Canvas existente não implementa renderização 3D, materiais PBR nem iluminação global física: não passar o JSON de direção artística diretamente ao motor como se fosse um storyboard compatível. Se o usuário exigir somente HTML/CSS/Canvas procedural, adaptar ao 2,5D e explicar a diferença. Se pedir vídeo com o acabamento do preset, produzir movimentos reais por ferramenta de animação de imagem/vídeo ou pipeline compatível, respeitar orçamento e autorização; imagens estáticas com pan/zoom não equivalem a animação de personagem.

### Preset opcional: VMA Storybook 2D

Para ilustração 2D cinematográfica pintada, romance cotidiano, estética editorial retrô, personagens expressivos de traços angulares e fundos em guache suave (como a referência de um casal sentado em uma sala de aula), ler [references/storybook-2d.md](references/storybook-2d.md) e usar [assets/storybook-2d-style.json](assets/storybook-2d-style.json). Preservar o desenho plano com pinceladas, sombras facetadas, paleta quente e fundo menos saturado; não converter automaticamente para CGI 3D, anime ou vetor genérico. O casal e a escola são exemplos, não personagens ou cenário obrigatórios. Separar fichas de personagem e cenário do DNA visual; gerar ilustrações originais com referência de continuidade por cena. Para vídeo, animar ações e expressões com ferramenta de animação compatível ou rig 2D; o motor Canvas atual pode ser adaptado para aproximar o estilo, mas não reproduz automaticamente a textura pictórica. Se somente imagens estáticas forem possíveis, identificá-las como storyboard/animatic.

## 3. Narração e sincronização

Se a narração for desejada, ler [references/narration.md](references/narration.md). Gerar voz original por TTS disponível ou utilizar áudio fornecido/autorizado. Preferir voz natural pt-BR, não imitar pessoa real. Não pressupor que o provedor de voz é gratuito. Respeitar autorizações para enviar mídia e exportações privadas; não publicar em redes sem pedido explícito.

Obter o arquivo real de áudio e, idealmente, SRT com timestamps do roteiro final. Ajustar as cenas à **fala verdadeira**, não à estimativa inicial. O script sync_storyboard.py converte os limites dos beats do SRT para uma timeline coerente e ajusta o tempo do áudio. Quando o SRT estiver segmentado de forma diferente, conferir as correspondências e usar --cue-starts; jamais rotular sincronização como concluída sem áudio e tempos verificados. Evitar acelerar mais de 1,30x; encurtar ou reformular roteiro se necessário. Nunca cortar palavras para cumprir uma duração.

    ffprobe -v error -show_entries format=duration -of csv=p=0 narracao.m4a
    python "$SKILL_DIR/scripts/sync_storyboard.py" roteiro.json narracao.srt roteiro_sync.json --audio-duration DURACAO_MEDIDA --max-duration 120

Com voz solicitada mas indisponível, explicar o bloqueio e entregar a parte visual identificada como **sem áudio**, sem simular sucesso. Se o usuário prefere arquivo offline, priorizar MP4; o player HTML pode depender de navegador habilitado para JavaScript.

## 4. Renderizar e conferir

Verificar disponibilidade de Node.js, @napi-rs/canvas, FFmpeg e ffprobe. render_frames.js localiza o pacote no ambiente conhecido ou por VMA_CANVAS_PATH. Não depender de Chromium nem de serviços externos para a renderização visual. Se faltarem requisitos, tentar um ambiente autorizado compatível; informar a limitação se não for possível.

Executar com caminhos absolutos (resolver SKILL_DIR para esta pasta):

    # prévias de todas as cenas, sem renderizar o filme inteiro
    python "$SKILL_DIR/scripts/produce.py" roteiro_sync.json --out teste.mp4 --previews preview --preview-only
    # versão final; omitir --narration se áudio não foi solicitado
    python "$SKILL_DIR/scripts/produce.py" roteiro_sync.json --out filme.mp4 --narration narracao.m4a --fps 24 --workers 4 --previews preview_final
    # usar --html filme.html para um player que utiliza o mesmo motor e incorpora voz ajustada

O script valida o JSON, renderiza quadros reais em partes, une por H.264/yuv420p, incorpora áudio AAC normalizado com atempo (sem alterar pitch) e faststart no MP4. Verifica duração, resolução, trilha e decodificação. Não usar --narration com roteiro cuja duração diverge do áudio corrigido.

- Ver as prévias de todas as cenas em tela inteira: nenhum texto fora da área útil, contraste legível, personagens e elementos não cortados sem intenção, produto ou informação identificável. Conferir poses diferentes ao longo de pelo menos uma cena. Corrigir storyboard/motor e renderizar novamente se necessário.
- Verificar pelo ffprobe: proporção, duração, FPS, existência de stream AAC se narrado, duração audiovisual. Conferir a fala e as legendas nos pontos de transição; inspecionar o volume e evitar clipping. Se não foi possível ouvir o áudio, não afirmar que foi feita revisão auditiva completa.
- Manter o título, elementos e fonte de dados conforme o briefing. Mostrar o resultado como MP4 (arquivo salvo/validado) e não apenas código. Salvar entregáveis finais na biblioteca quando disponível; guardar intermediários em scratch. Entregar HTML/JSON também se solicitados. Não publicar ou programar postagem sem autorização.
- Informar decisões relevantes (velocidade da voz, duração, adaptações, efeitos opcionais não incluídos) e limitações verificadas.

## Recursos incluídos

- assets/engine.js — motor Canvas para Node e navegador.
- assets/example.json — storyboard de exemplo original e neutro.
- scripts/render_frames.js — exportador de frames determinístico.
- scripts/produce.py — validação, MP4, áudio, prévias, HTML offline.
- scripts/sync_storyboard.py — timing com SRT e alinhamento de cenas.
- [references/storyboard.md](references/storyboard.md) e [references/narration.md](references/narration.md).
