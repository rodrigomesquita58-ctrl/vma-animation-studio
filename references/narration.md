# Narração e áudio

## Rota de voz

1. Se o usuário enviou áudio, usar o arquivo autorizado, medir duração e transcrever com timecodes. Se não enviou, selecionar uma ferramenta TTS disponível e adequada (p.ex. Descript ou fal, mediante acesso/créditos/permissões). A voz deve ser nova/original, pt-BR por padrão, natural, sem caricaturas e sem imitar pessoa real. Não transmitir vídeo, fontes privadas ou mídia para serviços externos sem autorização necessária.
2. Usar texto final, sem títulos de cenas, marcadores nem timecodes falados. Gerar uma ou mais falas; manter a mesma voz e tom. Se gerar clips, concatenar em ordem com pausas intencionais e criar/obter SRT dos tempos efetivos. Não estimar o tempo da fala baseado apenas no número de palavras.
3. No Descript, criar ou usar projeto privado com autorização. Agent Underlord pode criar uma composição de áudio por IA; confirmar geração dos clipes e obter a transcrição SRT da composição. Se precisar de exportação de áudio com link, manter acesso privado e obter autorização quando necessário. A ferramenta de exportação devolve URL temporária; baixar somente via rota autorizada e validar arquivo via ffprobe. Se houver permissão negada, não contornar; explicar o que falta e usar alternativa autorizada. Não publicar em redes sociais. Não reenviar repetidamente trabalhos sujeitos a créditos.
4. Confirmar duração real e presença de áudio; usar timestamps do SRT para mapear beats. sync_storyboard.py compara os textos e encontra grupos contíguos de cues. Se a transcrição divergir (p.ex. números por extenso), revisar manualmente e fornecer --cue-starts 1,3,5,... (um índice 1-based da primeira cue de cada beat). Corrigir legendas conforme o roteiro/áudio. --allow-text-mismatch só depois de verificar as correspondências — não como forma de ignorar sincronização. Não usar os comprimentos de clipes listados fora da ordem da composição.
5. O sincronizador conserva a duração natural se couber; com --max-duration ajusta uniformemente a timeline e usa atempo sem alterar pitch. Preferir 1,0–1,15x. Por padrão recusar mais de 1,30x/menos de 0,75x; se necessário encurtar roteiro/regenerar ou ajustar a duração. Não truncar fala.
6. Incorporar a voz definitiva com produce.py --narration. O HTML opcional incorpora o áudio ajustado extraído do MP4, não depende da API de voz do navegador. Em caso de falha no player móvel, fornecer MP4 diretamente.

## Verificação

- Confirmar alinhamento de início/fim e de cada transição entre beats com o SRT corrigido. Não substituir medição por uma alegação genérica de sincronização.
- Verificar streams com ffprobe; escutar amostra inicial, transições e final se houver ferramenta de audição. Detectar clipping/cortes de palavras e ajustar.
- Trilha e efeitos somente quando solicitados/adequados; usar fontes autorizadas ou áudio original. Misturar sem competir com a voz, manter transparência sobre fontes e licenças. O script base incorpora uma faixa de áudio já preparada; efeitos/trilha opcionais devem ser mixados separadamente e checados antes da renderização.
- Se a voz premium estiver sem saldo/indisponível, não declarar narração feita. Oferecer alternativa real compatível ou entregar versão visual, mantendo a integração pendente.
