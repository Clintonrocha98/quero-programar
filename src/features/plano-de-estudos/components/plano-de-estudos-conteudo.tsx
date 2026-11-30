import { StudyPathNavigator, StudyPathSection } from '@/components/study-path-navigator'
import { CodeBlock } from '@/components/code-block'
import { ResourceCard } from '@/components/resource-card'
import { Callout } from '@/components/callout'
import { ResourceGroup } from '@/components/resource-group'

export function PlanoDeEstudosConteudo() {
  return (
    <StudyPathNavigator>
      <StudyPathSection
        title="Fase 1: Sistema & Linha de Comando"
        description="Ficar confortável navegando no sistema, entendendo o que é arquivo, processo e comando."
      >
        <h3>Conteúdos</h3>
        <ul>
          <li>Sistema de arquivos (diretórios, paths absolutos/relativos)</li>
          <li>
            Comandos essenciais: <b>ls</b>, <b>cd</b>, <b>pwd</b>, <b>cp</b>, <b>mv</b>, <b>rm</b>
          </li>
          <li>
            Leitura de arquivos: <b>cat</b>, <b>less</b>, <b>head</b>, <b>tail</b>
          </li>
          <li>
            Busca: <b>grep</b>, <b>find</b>
          </li>
          <li>
            Permissões: leitura, escrita, execução (<b>chmod</b>, <b>chown</b>)
          </li>
          <li>Variáveis de ambiente</li>
          <li>
            Redirecionamento e pipes (<b>{'>'}</b>, <b>{'>>'}</b>, <b>{'|'}</b>)
          </li>
        </ul>

        <CodeBlock
          filename="terminal.sh"
          language="bash"
          code={`# Listar arquivos e mostrar permissoes
ls -la

# Criar um diretorio e entrar nele
mkdir projeto-inicial && cd projeto-inicial

# Criar um arquivo com conteudo
echo "Ola Mundo" > arquivo.txt

# Ler o arquivo
cat arquivo.txt

# Copiar arquivo
cp arquivo.txt backup.txt

# Listar processos rodando
ps aux | grep chrome
`}
        />

        <h3>Entregáveis</h3>
        <ul>
          <li>Navegar e organizar arquivos sem interface gráfica</li>
          <li>Criar scripts simples de shell</li>
          <li>Resolver problemas comuns só com terminal</li>
          <li>Entender mensagens de erro básicas</li>
        </ul>

        <h3>Conteúdo para Estudo</h3>
        <ResourceGroup>
          <ResourceCard
            recurso="linux4noobs"
            titulo="Linux4Noobs"
            porque="Guia completo para iniciantes no mundo Linux."
          />
        </ResourceGroup>
      </StudyPathSection>

      <StudyPathSection
        title="Fase 2: Dados como Conceito"
        description="Entender dados antes de entrar em banco de dados."
      >
        <h3>Conteúdos</h3>
        <ul>
          <li>O que são dados estruturados</li>
          <li>Diferença entre CSV, XLSX e JSON</li>
          <li>Tipos de dados: texto, números, datas</li>
          <li>Normalização básica</li>
          <li>Chave primária e identificadores</li>
          <li>Pensar dados como tabelas</li>
        </ul>

        <CodeBlock
          filename="dados.json"
          language="json"
          code={`[
    {
      "id": 1,
      "nome": "Joao Silva",
      "email": "joao@email.com",
      "ativo": true
    },
    {
      "id": 2,
      "nome": "Maria Souza",
      "email": "maria@email.com",
      "ativo": false
    }
]`}
        />

        <h3>Entregáveis</h3>
        <ul>
          <li>Criar tabelas bem estruturadas em CSV</li>
          <li>Identificar erros comuns de modelagem</li>
          <li>Transformar dados mal organizados em dados organizados</li>
        </ul>

        <h3>Conteúdo para Estudo</h3>
        <ResourceGroup>
          <ResourceCard recurso="diferenca-entre-json-e-csv" />
          <ResourceCard recurso="chaves-primarias-em-banco-de-dados" />
          <ResourceCard recurso="tipos-de-dados-sql" />
        </ResourceGroup>
      </StudyPathSection>

      <StudyPathSection
        title="Fase 3: Banco de Dados Relacional & SQL"
        description="Pensar sistemas a partir de dados."
      >
        <h3>Conteúdos</h3>
        <ul>
          <li>Conceitos fundamentais: tabelas, linhas, colunas, relações</li>
          <li>Modelagem relacional: 1:1, 1:N, N:N</li>
          <li>Chaves: primária, estrangeira</li>
          <li>
            SQL básico: <b>SELECT</b>, <b>INSERT</b>, <b>UPDATE</b>, <b>DELETE</b>
          </li>
          <li>
            SQL intermediário: <b>WHERE</b>, <b>ORDER BY</b>, <b>LIMIT</b>, <b>JOIN</b>, <b>GROUP BY</b>
          </li>
          <li>Diferença prática entre MySQL e PostgreSQL</li>
        </ul>

        <CodeBlock
          filename="queries.sql"
          language="sql"
          code={`-- Criar tabela de usuarios
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE
);

-- Buscar usuarios ativos
SELECT * FROM users WHERE active = true;

-- Relacionar usuarios e pedidos
SELECT users.name, orders.total 
FROM users 
JOIN orders ON users.id = orders.user_id;`}
        />

        <h3>Entregáveis</h3>
        <ul>
          <li>Modelar um sistema simples (ex: usuários + pedidos)</li>
          <li>Criar banco do zero e popular com dados</li>
          <li>Fazer consultas que respondem perguntas reais</li>
          <li>Ler SQL e entender o que ele faz</li>
        </ul>

        <h3>Conteúdo para Estudo</h3>
        <ResourceGroup>
          <ResourceCard recurso="sql4noobs" titulo="SQL4Noobs" porque="Aprenda SQL de forma prática e direta." />
          <ResourceCard recurso="tutorial-sql-w3schools" />
        </ResourceGroup>
      </StudyPathSection>

      <StudyPathSection title="Fase 4: Arquitetura de Sistemas" description="Aprender a pensar antes de programar.">
        <h3>Conteúdos</h3>
        <ul>
          <li>Separação de responsabilidades: dados, lógica, apresentação</li>
          <li>O que é backend e frontend</li>
          <li>Fluxo de dados: usuário → sistema → banco → resposta</li>
          <li>Erros comuns de arquitetura</li>
        </ul>

        <Callout type="insight">
          <p>
            Antes de escrever uma linha de código, desenhe. Entender o fluxo de dados economiza horas de programação.
          </p>
        </Callout>

        <h3>Entregáveis</h3>
        <ul>
          <li>Desenhar arquitetura de um sistema simples</li>
          <li>Identificar onde cada parte vive</li>
          <li>Explicar um sistema sem mencionar linguagem</li>
        </ul>

        <h3>Conteúdo para Estudo</h3>
        <ResourceGroup>
          <ResourceCard recurso="o-padrao-mvc" />
          <ResourceCard recurso="como-a-web-funciona" />
          <ResourceCard recurso="client-side-vs-server-side" />
        </ResourceGroup>
      </StudyPathSection>

      <StudyPathSection
        title="Fase 5: Web HTML & CSS"
        description="Entender o que o browser faz e como ele renderiza páginas."
      >
        <h3>Conteúdos</h3>
        <ul>
          <li>Como um browser funciona</li>
          <li>HTML: semântica, estrutura, tags principais</li>
          <li>CSS: layout, estilos, Box model</li>
          <li>Responsividade básica</li>
          <li>Separação conteúdo vs aparência</li>
        </ul>

        <CodeBlock
          filename="index.html"
          language="html"
          code={`<!-- Estrutura semantica basica -->
<article class="card">
    <header>
      <h2>Titulo do Artigo</h2>
      <span class="date">01/01/2024</span>
    </header>
    
    <p>Conteudo do artigo...</p>
    
    <footer>
      <a href="#" class="btn">Ler mais</a>
    </footer>
</article>`}
        />

        <h3>Entregáveis</h3>
        <ul>
          <li>Criar páginas estáticas bem estruturadas</li>
          <li>Identificar dados “vindos do banco” em páginas</li>
          <li>Ler HTML/CSS de terceiros e entender</li>
        </ul>

        <h3>Conteúdo para Estudo</h3>
        <ResourceGroup>
          <ResourceCard recurso="html4noobs" titulo="HTML4Noobs" porque="Aprenda HTML do zero." />
          <ResourceCard recurso="css4noobs" titulo="CSS4Noobs" porque="Domine a estilização com CSS." />
          <ResourceCard recurso="como-os-navegadores-funcionam" />
        </ResourceGroup>
      </StudyPathSection>

      <StudyPathSection title="Fase 6: Integração Mental" description="Conectar tudo sem programar ainda.">
        <h3>Conteúdos</h3>
        <ul>
          <li>Mapear tabelas → elementos da página</li>
          <li>Identificar CRUD em interfaces web</li>
          <li>Pensar páginas como “visualização de dados”</li>
          <li>Fluxo completo do sistema</li>
        </ul>

        <CodeBlock
          language="plaintext"
          code={`Banco de Dados (Tabela Users)
| id | nome | avatar_url |
--------------------------
| 1  | Ana  | /img/1.jpg |

⬇ transforma em ⬇

Interface Web (HTML)

<div class="user-card">
    <img src="/img/1.jpg" />
    <h3>Ana</h3>
</div>
`}
        />

        <h3>Entregáveis</h3>
        <ul>
          <li>Planejar páginas a partir de modelos de dados</li>
          <li>Explicar como um site consome dados</li>
          <li>Desenhar telas baseadas no banco</li>
        </ul>

        <h3>Conteúdo para Estudo</h3>
        <ResourceGroup>
          <ResourceCard recurso="entendendo-o-crud" />
        </ResourceGroup>
      </StudyPathSection>

      <StudyPathSection title="Fase 7: Escolha de Linguagem & Programação" description="Agora sim, codar com contexto.">
        <h3>Conteúdos</h3>
        <ul>
          <li>Escolher uma linguagem (PHP, Python, Java, JS, etc.)</li>
          <li>Sintaxe básica: variáveis, condicionais, loops, funções</li>
          <li>Conectar linguagem ao banco</li>
          <li>Executar consultas via código</li>
        </ul>

        <CodeBlock
          filename="app.js"
          language="javascript"
          code={`// Exemplo conceitual de conexao
async function getUsers() {
    // 1. Conecta
    const db = await connectToDatabase();
    
    // 2. Consulta
    const users = await db.query("SELECT * FROM users");
    
    // 3. Retorna dados
    return users;
}

// 4. Usa os dados
const userList = await getUsers();
console.log(userList);`}
        />

        <h3>Entregáveis</h3>
        <ul>
          <li>Criar programa simples que lê/escreve no banco</li>
          <li>Implementar CRUD básico</li>
          <li>Resolver problemas reais com código</li>
        </ul>
      </StudyPathSection>

      <StudyPathSection title="Fase 8: Projetos Práticos" description="Consolidar tudo.">
        <h3>Projetos sugeridos</h3>
        <ul>
          <li>Sistema simples de cadastro</li>
          <li>Página web conectada ao banco</li>
          <li>Aplicação com login fictício</li>
          <li>CRUD completo</li>
        </ul>

        <h3>Entregáveis</h3>
        <ul>
          <li>Código organizado</li>
          <li>Banco bem modelado</li>
          <li>Interface funcional</li>
          <li>Explicar o projeto de ponta a ponta</li>
        </ul>

        <Callout type="insight">
          <p>
            Ao completar esta fase, você terá uma base sólida em web, dados e programação, usando a linguagem apenas
            como ferramenta e não como muleta.
          </p>
        </Callout>

        <h3>Conclusão e Próximos Passos</h3>
        <p>Ao finalizar este plano, você terá desenvolvido:</p>
        <ul>
          <li>Conforto com terminal</li>
          <li>Pensamento orientado a dados</li>
          <li>Entendimento de arquitetura</li>
          <li>Base sólida em web</li>
          <li>Linguagem como ferramenta, não muleta</li>
        </ul>
      </StudyPathSection>
    </StudyPathNavigator>
  )
}
