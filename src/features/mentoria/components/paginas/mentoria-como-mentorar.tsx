import { Link } from 'react-router-dom'
import { Callout } from '@/components/callout'
import { DegrauAFrente } from '@/features/mentoria/components/degrau-a-frente'
import { ListaEmCartoes } from '@/features/mentoria/components/lista-em-cartoes'
import { MomentosSessao, MomentoSessao } from '@/features/mentoria/components/momentos-sessao'
import { ConversaOuVarias, FormaConversa } from '@/features/mentoria/components/conversa-ou-varias'
import { ComeceAgora } from '@/features/mentoria/components/comece-agora'

export function MentoriaComoMentorar() {
  return (
    <>
      <h2>Você já pode mentorar</h2>
      <p>
        Você não precisa ser sênior para mentorar. Basta já ter passado pela etapa que outra pessoa vive agora. Isso
        vale por tema, não por cargo.
      </p>

      <DegrauAFrente perspectiva="mentor" disposicao="lado-a-lado" />

      <p>
        Ter passado por isso há pouco tempo tem uma vantagem: você ainda lembra da dor. Lembra do que confundia, do que
        dava medo, do que ninguém explicava. Quem passou por isso há muitos anos costuma esquecer. Você não.
      </p>
      <p>
        Você não sabe tudo, e não precisa saber. Dizer "não sei, vamos descobrir juntos" faz parte do papel.{' '}
        <strong>Você está pronto para alguém.</strong>
      </p>

      <h2>A mentalidade de quem mentora</h2>
      <ListaEmCartoes variante="principio">
        <ul>
          <li>
            <strong>Ouça mais do que fala.</strong> Boa parte do valor está em deixar a outra pessoa organizar o que
            pensa em voz alta.
          </li>
          <li>
            <strong>Pergunte antes de responder.</strong> "O que você já tentou?" e "O que você acha que deve fazer?"
            ajudam mais do que a resposta pronta.
          </li>
          <li>
            <strong>Conte o que deu errado com você.</strong> Os erros ensinam mais do que a versão bonita da sua
            trajetória.
          </li>
          <li>
            <strong>Você não precisa ter todas as respostas.</strong> Ajudar a pessoa a encontrar onde procurar já é
            muito.
          </li>
          <li>
            <strong>O objetivo é a autonomia.</strong> Uma boa mentoria deixa a pessoa mais capaz de decidir sozinha,
            não mais dependente de você.
          </li>
          <li>
            <strong>Não transforme a conversa em palestra.</strong> O que funcionou para você é uma referência, não um
            caminho que a outra pessoa precisa repetir.
          </li>
        </ul>
      </ListaEmCartoes>

      <Callout type="tip">
        <p>
          Quando bater a vontade de dar a resposta, troque por uma pergunta. Se a pessoa chegar à resposta sozinha, ela
          lembra dela por muito mais tempo.
        </p>
      </Callout>

      <h2>Antes, durante e depois da sessão</h2>
      <MomentosSessao rotulo="Momentos da sessão" tom="mentor">
        <MomentoSessao id="antes">
          <ul>
            <li>
              <strong>Diga que está disponível.</strong> Muita gente quer ajuda e não pede. Use a{' '}
              <Link to="/mentoria/modelos#oferta-publica">oferta pública</Link> na rede onde você já está.
            </li>
            <li>
              <strong>Combine o básico.</strong> Data, horário, duração e por onde vão conversar. Frequência e
              quantidade de conversas vocês decidem juntos.
            </li>
            <li>
              <strong>Peça a pauta.</strong> Quem é mentorado manda antes o que quer conversar. Isso tira de você o peso
              de preparar tudo.
            </li>
            <li>
              <strong>Escolha o roteiro.</strong> Abra o <Link to="/mentoria/roteiro">roteiro da sessão</Link>, escolha
              entre primeira sessão e acompanhamento e mande junto com o convite.
            </li>
            <li>
              <strong>Leia a pauta com calma.</strong> Anote uma ou duas perguntas. Não precisa estudar o tema inteiro.
            </li>
          </ul>
        </MomentoSessao>
        <MomentoSessao id="durante">
          <ul>
            <li>
              <strong>Comece pela pessoa, não pelo tema.</strong> Pergunte como ela está e o que mudou desde a última
              conversa.
            </li>
            <li>
              <strong>Siga o roteiro, mas sem rigidez.</strong> Ele é um guia. Se a conversa pedir outro caminho, siga.
            </li>
            <li>
              <strong>Confirme que entendeu.</strong> Repita com suas palavras o que ouviu antes de opinar.
            </li>
            <li>
              <strong>Seja honesto.</strong> Se não souber, diga. Se discordar, diga com cuidado e explique por quê.
            </li>
            <li>
              <strong>Termine com um próximo passo.</strong> Uma ação pequena e concreta, que a pessoa escolhe e
              consegue fazer antes da próxima conversa.
            </li>
          </ul>
        </MomentoSessao>
        <MomentoSessao id="depois">
          <ul>
            <li>
              <strong>Espere o resumo.</strong> Quem é mentorado manda o resumo da conversa e o próximo passo. Indique
              os <Link to="/mentoria/modelos">modelos de mensagem</Link> para facilitar.
            </li>
            <li>
              <strong>Responda curto.</strong> Confirme o resumo e corrija o que ficou diferente do que vocês falaram.
            </li>
            <li>
              <strong>Mande o que prometeu.</strong> Se citou um link, um contato ou um material, envie logo, enquanto
              lembra.
            </li>
            <li>
              <strong>Pense no que funcionou.</strong> Dois minutos para notar o que você faria diferente na próxima
              vez.
            </li>
          </ul>
          <Callout type="tip">
            <p>
              Deixe quem é mentorado conduzir a pauta e o resumo. Isso não é falta de cuidado: é o que faz a mentoria
              caber na sua rotina.
            </p>
          </Callout>
        </MomentoSessao>
      </MomentosSessao>

      <h2>Uma conversa ou várias</h2>
      <ConversaOuVarias>
        <FormaConversa tipo="unica" titulo="Se for uma conversa única">
          <ul>
            <li>Use o roteiro da primeira sessão.</li>
            <li>Foque em um problema só. Tentar resolver tudo em uma hora deixa tudo pela metade.</li>
            <li>Saia com um próximo passo claro e diga se a pessoa pode voltar a falar com você depois.</li>
          </ul>
        </FormaConversa>
        <FormaConversa tipo="longa" titulo="Se for uma mentoria mais longa">
          <ul>
            <li>Combine a frequência no começo e revise de vez em quando.</li>
            <li>Use o roteiro de acompanhamento para não repetir a mesma conversa toda vez.</li>
            <li>Olhe para trás de tempos em tempos: o que mudou desde o começo?</li>
            <li>Se a vida apertar, pause. Avisar que precisa parar por um tempo é melhor do que sumir.</li>
            <li>
              Encerrar também faz parte. Quando a pessoa já anda sozinha naquele tema, a mentoria cumpriu o papel.
              Encerre sem culpa, com um{' '}
              <Link to="/mentoria/modelos#pausar-encerrar">aviso de pausa ou encerramento</Link>.
            </li>
          </ul>
        </FormaConversa>
      </ConversaOuVarias>

      <p>
        Se não puder aceitar um pedido agora, tudo bem dizer não. Veja como{' '}
        <Link to="/mentoria/modelos#recusar-pedido">recusar um pedido</Link> com cuidado.
      </p>

      <h2>Limites e cuidados</h2>
      <ListaEmCartoes variante="limite">
        <ul>
          <li>
            <strong>Você não é suporte 24 horas.</strong> Combine por onde e quando a pessoa pode falar com você entre
            as sessões.
          </li>
          <li>
            <strong>Não faça o trabalho pelo outro.</strong> Isso vale para tarefa, projeto e teste técnico. Uma frase
            que ajuda: "Faço a revisão depois que você terminar; fazer junto tira de você o que o teste quer medir".
          </li>
          <li>
            <strong>Guarde o que ouviu.</strong> O que a pessoa conta na mentoria fica entre vocês, a menos que ela
            autorize falar.
          </li>
          <li>
            <strong>Cuide do respeito e da conduta.</strong> Existe uma diferença de poder entre quem mentora e quem é
            mentorado, mesmo entre pessoas próximas. Mantenha a conversa no tema combinado e não use essa posição para
            pedir nada em troca.
          </li>
          <li>
            <strong>Você pode dizer não.</strong> A um pedido, a um tema que não domina ou a mais tempo do que você tem.
          </li>
        </ul>
      </ListaEmCartoes>

      <Callout type="warning">
        <p>
          Mentoria não é terapia. Se aparecer sofrimento na conversa, acolha sem tentar resolver e indique ajuda
          profissional. O CVV atende 24 horas: ligação gratuita para o 188 ou chat em{' '}
          <a href="https://cvv.org.br">cvv.org.br</a>.
        </p>
      </Callout>

      <ComeceAgora acao={{ rotulo: 'Abrir a oferta pública', href: '/mentoria/modelos#oferta-publica' }}>
        <p>Você não precisa esperar o momento certo.</p>
        <ol>
          <li>
            Copie a <Link to="/mentoria/modelos#oferta-publica">oferta pública</Link> e ajuste ao seu jeito de falar.
          </li>
          <li>Publique onde você já está.</li>
          <li>
            Quando alguém responder, marque a primeira conversa e abra o{' '}
            <Link to="/mentoria/roteiro">roteiro da sessão</Link>.
          </li>
        </ol>
      </ComeceAgora>
    </>
  )
}
