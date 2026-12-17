# VMA Storybook 2D — ilustração cinematográfica pictórica

Usar o DNA em assets/storybook-2d-style.json, reconstruído visualmente da referência aprovada pelo usuário: dois personagens jovens sentados, olhares expressivos, roupa terracota e amarelo-mostarda, fundo escolar creme e verde-azulado. É uma reconstrução descritiva, não o JSON original da imagem. Criar personagens e histórias originais, sem impor o casal ou a escola. Não incluir marcas d'água da referência.

## Direção visual

- Ilustração predominantemente plana, com acabamento fosco de guache digital, pinceladas largas, bordas pintadas e sombras angulares. Evitar render 3D e vetor homogêneo.
- Personagens legíveis em silhueta: cabelo em massas gráficas com fios soltos, olhos expressivos, sobrancelhas marcantes, bochechas quentes e postura com intenção.
- Colocar contraste e saturação nos personagens, especialmente em cores quentes, contra fundos creme, sálvia e verde-azulado menos detalhados. Adaptar a paleta ao tema.
- Manter linhas escuras seletivas e formas orgânicas geométricas. Não usar contorno preto grosso em todos os objetos.
- Usar gestos sutis e direção dos olhos para contar histórias. Em diálogos, preservar eixo de câmera e eyelines; alternar plano conjunto e closes para mostrar mudanças emocionais.

## Produção e continuidade

1. Definir personagens por ID, ficha de rosto, corpo, cabelo, roupas, acessórios, paleta, poses e expressões. Gerar referências frontal e 3/4 quando necessário; reaproveitar as mesmas referências aprovadas, configuração e seed quando suportados.
2. Definir cenários por ID (posição dos elementos, paleta, horário e iluminação). Criar novos cenários conforme o roteiro; manter fundos simplificados.
3. Reutilizar o contrato de JSON de cena de references/cinema-3d.md, substituindo style_ref por vma-storybook-2d. A lente pode ser uma sugestão de composição, não uma exigência física de câmera para ilustração plana.
4. Gerar quadros-chave originais, com uma ação ou reação por cena. Por exemplo: duas pessoas aguardam numa biblioteca, trocam olhares, sorriem e deixam o local juntas; este é só um exemplo.
5. Verificar consistência de rosto, óculos, cabelo, roupas, sombras, direção dos olhares, dedos e continuidade de objetos. Não prometer identidade perfeita baseada só no prompt.
6. Para animação pictórica 2D, usar rig em camadas ou ferramenta de imagem-para-vídeo quando disponível. Preservar traço, formas e texturas entre quadros, controlar deformações, evitar efeito gelatina ou morph involuntário. Priorizar movimentos reais: piscadas, gestos, expressões, cabelos e ações de mãos, além de paralaxe discreta. Não confundir pan/zoom de ilustração estática com animação completa.
7. O motor procedural existente necessita adaptação para aproximar a aparência pictórica; não tratar o JSON de estilo como contrato de storyboard executável. Se o acabamento não puder ser reproduzido ou animado, informar a limitação.
