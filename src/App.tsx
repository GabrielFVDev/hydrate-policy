import './App.css'

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Política de Privacidade — Hydrate</h1>
        <p className="last-updated">Última atualização: 21/01/2026</p>
      </header>

      <main className="policy">
        <p>
          Bem-vindo ao <strong>Hydrate!</strong>
        </p>
        <p>
          Esta Política de Privacidade descreve como suas informações pessoais são
          coletadas, usadas e tratadas quando você usa nosso aplicativo móvel.
        </p>

        <p>Por favor, leia esta política de privacidade com atenção antes de usar o nosso Serviço.</p>

        <h2>1. Informações que Coletamos</h2>
        <p>
          Nosso aplicativo foi projetado para funcionar sem a necessidade de coletar informações de
          identificação pessoal.
          <br />
          As informações que você insere são armazenadas exclusivamente no seu
          dispositivo.
        </p>
        <p>
          Isso inclui:
        </p>

        <strong>Dados de Consumo de Água:</strong> Registros de quantidade, tipo de bebida e horário que você insere.
        <br />
        <strong>Metas e Configurações:</strong> Suas metas diárias de hidratação e configurações de lembrete.
        <br />
        <strong>Informações para Cálculo:</strong> Dados como peso e nível de atividade, caso você os forneça para personalizar suas metas.

        <h2>2. Como Usamos Suas Informações</h2>
        <p>
          Usamos as informações armazenadas no seu dispositivo para fornecer a funcionalidade principal do
          aplicativo, como registrar e exibir seu histórico de hidratação, calcular e sugerir metas de consumo
          de água e enviar notificações de lembrete locais, caso você as tenha ativado.
        </p>

        <p>
          Toda a lógica de
          processamento e uso dos dados ocorre diretamente no <strong>seu dispositivo.</strong>
        </p>

        <h2>3. Compartilhamento de Informações</h2>
        <p>
          Nós <strong>não temos acesso</strong>, não coletamos e não compartilhamos suas informações pessoais ou de uso com
          terceiros. Todos os dados permanecem no seu dispositivo e sob <strong>seu</strong> controle.
        </p>

        <h2>4. Segurança dos Dados</h2>
        <p>
          A segurança de suas informações é nossa prioridade.
        </p>

        <p>
          Como os dados são armazenados localmente, eles
          são protegidos pelas medidas de segurança do seu próprio sistema operacional.
        </p>

        <h2>5. Seus Direitos e Controle</h2>
        <p>
          Você tem controle total sobre seus dados. Você pode visualizar, modificar ou excluir suas informações
          a qualquer momento dentro do aplicativo.
        </p>

        <p>
          A desinstalação do aplicativo removerá permanentemente
          todos os dados armazenados por ele no seu dispositivo.
        </p>

        <h2>6. Alterações a Esta Política de Privacidade</h2>
        <p>
          Podemos atualizar nossa Política de Privacidade de tempos em tempos. <br /> Quaisquer alterações serão
          publicadas nesta página e a data da "Última atualização" será revisada.
        </p>

      </main>

      <footer className="policy-footer">
        <p>© Hydrate</p>
      </footer>
    </div>
  )
}

export default App
