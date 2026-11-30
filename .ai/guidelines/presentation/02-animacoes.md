# Animações e recursos visuais

Este arquivo define a ferramenta e o processo para animar. O que o código já cumpre fica em `.ai/rules/animacoes.md`.

## Ferramenta

| Caso | Use |
| --- | --- |
| Entrada, hover, foco, troca de estado de um elemento | CSS: keyframe no `tailwind.config.js` ou `transition` |
| Sequência de vários passos, timeline que o leitor controla (avançar, voltar, pausar), cenário de escolha e resultado, SVG que anda por um caminho ou muda de forma | GSAP |

- GSAP é a biblioteca de animação do projeto. Não adicione Motion, Framer Motion, anime.js nem outra lib de animação.
- Um elemento é animado por uma ferramenta só: classe `animate-*` / `transition-*` ou GSAP. Ao levar um elemento para o GSAP, tire dele as classes de animação e de transform (`scale-*`, `translate-*`, `rotate-*`).
- O GSAP ainda não está instalado. A primeira feature que precisar dele instala `gsap` e `@gsap/react` e, na mesma PR, leva as convenções de uso para `.ai/rules/animacoes.md`.
- Os plugins (`ScrollTrigger`, `MotionPathPlugin`, `MorphSVGPlugin`, `DrawSVGPlugin`) são grátis e vêm no pacote `gsap`.
- `ScrollTrigger` é para timeline que avança junto com o scroll. Elemento que só aparece ao entrar na tela usa `useRevelarAoRolar` (veja a rule).

## GSAP em React

- Anime dentro de `useGSAP` (de `@gsap/react`), não de `useEffect`. O hook reverte as animações quando o componente desmonta.
- Passe `scope` com o ref do container. Sem `scope`, um seletor como `.no` acha elementos da página inteira.
- Animação criada depois da montagem (clique, `setTimeout`, `requestAnimationFrame`) passa por `contextSafe`. Fora dele, ela não é revertida.
- Um listener adicionado dentro do hook é removido na função de cleanup que o hook retorna.
- Reduced motion no GSAP usa `gsap.matchMedia()` com `(prefers-reduced-motion: reduce)`: a cena mostra o estado final de cada passo, sem o movimento.

## Cena interativa

Diagrama animado, explicação passo a passo, cenário de escolha e resultado.

- A cena é um dado em `src/data/` (nós, conexões, passos, escolhas). O componente lê o dado e monta a timeline. Uma cena nova é um dado novo, não um componente novo.
- Cada passo é um label da timeline. Avançar e voltar movem a timeline até o label; não recalcule o estado à mão.
- Uma escolha leva a outro estado da cena. Cada transição entre estados tem a timeline dela.
- A cena abre num ponto fixo e pausada quando a URL pede (ex.: `?passo=3`). Sem isso, ninguém fotografa um frame para conferir.
- Simulação contínua (pacotes que fluem, métricas) roda no `gsap.ticker`, não num `requestAnimationFrame` separado, para pausar junto com a timeline.
- Valor aleatório na simulação vem de um gerador com semente. O mesmo ponto da cena gera sempre o mesmo frame.

## Movimento

Valores para animação nova.

- Anime `transform` e `opacity`. `width`, `height`, `top` e `left` refazem o layout a cada frame: troque por `scale` e `translate`.
- Entrada e saída usam ease-out; movimento dentro da tela usa ease-in-out. Nunca ease-in em interface.
- Animação de interface fica abaixo de 300ms. Numa cena explicativa o tempo é parte do conteúdo e pode ser maior.
- Liste as propriedades da transição (`transition-opacity`, `transition-transform`). `transition-all` anima o que mudar depois, inclusive layout.
- Nada surge de `scale(0)`: comece em `0.95` com `opacity: 0`.
- Ação que se repete muitas vezes (atalho de teclado, navegação em lista) não anima.

## Skills de apoio

As skills ficam na máquina de quem contribui, não no repo:

```bash
npx skills add emilkowalski/skills -g
npx skills add iart-ai/web-animation-skills -g -s svg-animation
```

Se você já tem uma skill chamada `prototype`, escolha as skills do primeiro comando com `-s` e deixe `prototype` de fora; senão ela é sobrescrita.

Ordem de uso:

1. **Decidir:** `animate` (anima ou não, propósito, curva, duração). Vários elementos juntos: `choreograph`.
2. **Fazer:** SVG que se desenha, anda por um caminho ou muda de forma: `svg-animation`.
3. **Desempenho:** frame caindo ou dúvida sobre qual propriedade animar: `animation-performance`.
4. **Revisar:** `/review-animations`. Só a pessoa invoca esta skill (`disable-model-invocation`); o agente sugere, não chama.

As skills de Emil Kowalski usam Motion nos exemplos, e a `svg-animation` mostra GSAP, CSS e SMIL. Aqui a lib é GSAP: traduza o exemplo e mantenha o critério (curva, duração, propriedade).

## Confira antes de dizer que está pronto

Além do que `.ai/rules/frontend.md` pede:

- Emule `prefers-reduced-motion: reduce` (DevTools → Rendering). O conteúdo aparece completo e parado.
- Numa cena GSAP, abra cada passo pela URL (`?passo=N`) e confira o frame parado, também em 390×844.
