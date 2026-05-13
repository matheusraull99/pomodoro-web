# Pomodoro Timer

> 🟢 Júnior — Timer Pomodoro com modos foco/pausa e contagem de rodadas

## Diagrama

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Foco : Iniciar
    Foco --> Pausado : Pausar
    Pausado --> Foco : Continuar
    Foco --> PausaCurta : Timer zerou
    PausaCurta --> Foco : Iniciar novo
    Foco --> [*] : Resetar
```

## Tecnologias

- HTML5
- CSS3
- JavaScript ES2022

## Como usar

Abra `index.html` no browser.

## Estrutura

```
pomodoro-web/
├── index.html
├── style.css
└── app.js
```
