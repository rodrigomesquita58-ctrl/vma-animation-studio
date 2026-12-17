# VMA Cinema 3D — direção artística e continuidade

Este preset descreve a aparência de filmes animados 3D estilizados, inspirado visualmente pela referência aprovada pelo usuário: menino de cabelos cacheados, cozinha verde com geladeira amarela, luz natural e composição narrativa. Não é extra, nem metadado original recuperado da imagem; é uma reconstrução de direção artística. Utilizar personagens originais adaptados ao briefing. Não reproduzir personagens ou ativos de estúdios existentes.

## Planejamento

1. Ler assets/cinema-3d-style.json como DNA reutilizável; adaptar paleta e proporção ao briefing, sem perder coerência.
2. Criar ficha visual por ID: idade aproximada, rosto, cor de olhos/pele, silhueta, cabelo, roupa, acessórios, escala, expressões e poses. Gerar referência aprovada (frente, 3/4, perfil e corpo inteiro) quando a identidade recorrente exigir precisão. Não usar o menino do teste como personagem obrigatório.
3. Fixar por cenário: layout, janelas, móveis, props importantes, posição da luz, paleta e hora do dia. Manter fotografias-chave ou referências visuais aprovadas durante a geração, quando a ferramenta aceitar.
4. Criar cenas individuais, uma ação narrativa clara por cena; variar planos gerais, médios e closes, usando a câmera para revelar a história e a emoção. Gerar primeiro frames-chave e corrigir continuidade antes de animar.
5. Usar o mesmo modelo e configurações compatíveis, imagens de referência e seed quando disponível; prompt idêntico sozinho não garante identidade perfeita.

## JSON por cena (contrato de direção de arte, separado do motor procedural)

```json
{
  "scene_id": "S01",
  "style_ref": "vma-cinema-3d",
  "character_refs": ["protagonist-01"],
  "set_ref": "set-01",
  "duration_seconds": 4,
  "action": "A personagem monta um avião de papelão sobre a mesa.",
  "emotion": "curiosity and concentration",
  "camera": {"shot": "medium wide", "lens_mm_equivalent": 35, "movement": "slow dolly in"},
  "lighting": {"key": "warm afternoon window light", "direction": "camera right"},
  "continuity": {"wardrobe": "same as character sheet", "props": ["cardboard airplane in progress"]},
  "animation": {"start_pose": "holds cardboard flat", "end_pose": "lifts the completed wing", "motion": "hands and torso actively assembling"},
  "dialogue": "",
  "sound": "paper and gentle room ambience"
}
```

## Geração e inspeção

- Combinar DNA + ficha + cenário + ação + câmera + luz em um prompt autocontido para a ferramenta selecionada. Manter instruções negativas quando suportadas, sem inventar parâmetros reais de ferramentas ou prometer um motor de render específico.
- Em storyboard, entregar quadros separados ou composição conjunta conforme pedido. Para vídeo, gerar quadros separados, sem divisórias ou textos incorporados; colocar títulos e legendas em pós-produção.
- Checar rosto, olhos, dedos, roupas, dimensões dos objetos, direção da luz, enquadramento e continuidade de ação em cada corte. Corrigir cenas que divergem; não alegar consistência perfeita.
- Procedural 2,5D: adaptar somente atributos compatíveis ao contrato de storyboard.md; não afirmar que Canvas produz o mesmo acabamento 3D da imagem gerada.
- Vídeo no acabamento 3D: animar ações por cena com ferramenta adequada ou rig 3D, revisar movimentos e artefatos temporais, e montar com a narração/legendas sincronizadas no MP4. Se não houver ferramenta de animação, oferecer storyboard de imagens ou animatic explicitamente identificado, sem fingir que se trata de animação completa.
- Teste narrativo reutilizável: personagem constrói um avião de papelão (plano médio), comemora ao terminar (close), corre com ele no quintal ao pôr do sol (plano geral). Não é obrigatório repetir esse conteúdo.
