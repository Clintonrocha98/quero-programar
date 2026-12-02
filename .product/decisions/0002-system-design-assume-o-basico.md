---
title: A seção de system design assume o básico de programação
status: aceita
date: 2026-12-01
issue: 3
contradiz: .product/STRATEGY.md, "Em caso de conflito, a iniciante vence: linguagem simples, nenhum conhecimento prévio exigido"
---

# 0002 — A seção de system design assume o básico de programação

## Contexto

A `STRATEGY.md` diz que, em caso de conflito, a iniciante vence: linguagem simples, nenhum conhecimento prévio exigido.

A seção de system design ensina como as partes de um sistema (servidores, banco, cache, filas) se conectam para aguentar carga e falha. O assunto pede uma base. O público dela tem dois grupos: quem se prepara para entrevista ou teste técnico, inclusive de nível pleno, e quem estuda sozinho. Se o texto explicar desde o zero, a seção fica rasa para os dois.

## Decisão

A seção de system design tem um **piso** de conhecimento. A pessoa:

- já escreveu um programa simples;
- já consumiu uma API web, ou seja, sabe o que são request, response e JSON.

O texto não explica o que fica abaixo do piso: variável, função, HTTP básico. Um termo acima do piso (DNS, load balancer, cache) ganha definição no ponto de uso.

A página de apresentação (`/system-design`) mostra o piso e aponta para `/plano-de-estudos` quem ainda não chegou nele.

A exceção vale só para `/system-design` e `/system-design/:topico`. O resto do site continua com a regra da `STRATEGY.md`.

## Consequências

- O review de um tópico tem um critério: o termo está abaixo do piso ou foi definido no ponto de uso.
- O primeiro tópico ("Como uma requisição viaja") começa em DNS, load balancer, servidor e banco. Ele não explica request e response.
- O resto do site (plano de estudos, tecnologias) serve de degrau anterior à seção.
