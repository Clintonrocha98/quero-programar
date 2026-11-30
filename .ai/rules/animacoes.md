---
paths:
  - 'src/**/*.tsx'
  - 'src/hooks/use-revelar-ao-rolar.ts'
  - 'tailwind.config.js'
---

# Animações

A ferramenta (GSAP) e o processo ficam em `.ai/guidelines/presentation/02-animacoes.md`. Esta rule descreve o que o código já faz.

## Keyframes moram no `tailwind.config.js`

- Uma animação CSS é um par `keyframes` + `animation` em `theme.extend` do `tailwind.config.js`. O JSX usa a classe `animate-<nome>`. Nada de `@keyframes` em `src/index.css` nem `animation` em `style`.
- Duração, curva e repetição ficam no `animation` do config. O JSX só escolhe o atraso de cada item, em `style={{ animationDelay }}`, como em `src/components/mentoria/degrau-a-frente.tsx`.

## Toda animação do config respeita reduced motion

Sem a guarda, a classe não entra. Há duas formas no código:

```tsx
// Anima só quando o sistema permite movimento
<div className="motion-safe:animate-surgir">

// Anima por padrão e desliga com reduced motion
<span className="animate-digitar motion-reduce:animate-none">
```

A exceção é o feedback de carregamento: `animate-spin` (ação em andamento) e `animate-pulse` (`Skeleton`).

## Revelar ao rolar usa o hook

- Um elemento que anima ao entrar na tela usa `useRevelarAoRolar`. O `ref` vai no container, que recebe `group` e `data-revelado={revelado}`. Os filhos animam com a variante `group-data-[revelado=true]:`.

```tsx
const { ref, revelado } = useRevelarAoRolar<HTMLOListElement>()

<ol ref={ref} data-revelado={revelado} className="group">
  <Repeat className="motion-safe:group-data-[revelado=true]:animate-girar-uma-vez" />
</ol>
```

- Não crie outro `IntersectionObserver`. O hook já revela na hora quando o navegador não tem observer ou quando o sistema pede reduced motion.
