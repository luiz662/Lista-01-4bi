import React, { useState } from 'react';
import {
  Card, ListaProdutos, BotaoCustomizado, Alerta,
  TabelaGenerica, Modal, Dashboard, Formulario,
  ListaFiltrada, PaginaDinamica
} from './components/Componentes';

export default function App() {
  const [modalAberto, setModalAberto] = useState(false);

  const exercicios = [
    {
      num: 21, nome: 'Card com children',
      desc: 'Utiliza props.children para renderizar qualquer conteúdo interno.',
      render: () => (
        <Card>
          <h3 style={{ margin: '0 0 8px 0' }}>Título via children</h3>
          <p style={{ margin: 0, color: '#555' }}>Este conteúdo foi passado como children para o componente Card.</p>
        </Card>
      )
    },
    {
      num: 22, nome: 'ListaProdutos',
      desc: 'Recebe lista de produtos via props e renderiza vários CardProduto.',
      render: () => (
        <ListaProdutos produtos={[
          { nome: 'Smartphone', preco: '1.299,00', descricao: 'Tela AMOLED 6.5"' },
          { nome: 'Fone Bluetooth', preco: '249,90', descricao: 'Cancelamento de ruído ativo' },
          { nome: 'Smartwatch', preco: '599,00', descricao: 'Monitor cardíaco 24h' },
        ]} />
      )
    },
    {
      num: 23, nome: 'BotaoCustomizado',
      desc: 'Recebe texto, cor e tamanho. Aplica estilos dinamicamente via props.',
      render: () => (
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
          <BotaoCustomizado texto="Pequeno" cor="#7c3aed" tamanho="pequeno" />
          <BotaoCustomizado texto="Médio Azul" cor="#1d4ed8" tamanho="medio" />
          <BotaoCustomizado texto="Grande Verde" cor="#059669" tamanho="grande" />
        </div>
      )
    },
    {
      num: 24, nome: 'Alerta',
      desc: 'Recebe tipo (sucesso, erro, aviso) e altera o estilo conforme a prop.',
      render: () => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <Alerta tipo="sucesso" mensagem="Operação realizada com sucesso!" />
          <Alerta tipo="erro" mensagem="Ocorreu um erro ao salvar." />
          <Alerta tipo="aviso" mensagem="Atenção: verifique os dados informados." />
        </div>
      )
    },
    {
      num: 25, nome: 'TabelaGenerica',
      desc: 'Recebe colunas e dados. Renderiza qualquer tabela dinamicamente.',
      render: () => (
        <TabelaGenerica
          colunas={['Produto', 'Quantidade', 'Preço', 'Total']}
          dados={[
            { Produto: 'Caderno', Quantidade: '3', Preço: 'R$12', Total: 'R$36' },
            { Produto: 'Caneta', Quantidade: '10', Preço: 'R$2', Total: 'R$20' },
            { Produto: 'Mochila', Quantidade: '1', Preço: 'R$150', Total: 'R$150' },
          ]}
        />
      )
    },
    {
      num: 26, nome: 'Modal',
      desc: 'Componente Modal reutilizável com titulo, conteudo e rodape.',
      render: () => (
        <div>
          <BotaoCustomizado texto="Abrir Modal" cor="#e91e63" tamanho="medio" />
          <span
            onClick={() => setModalAberto(true)}
            style={{ marginLeft: '0', cursor: 'pointer' }}
          >
            <button
              onClick={() => setModalAberto(true)}
              style={{ background: '#e91e63', color: '#fff', border: 'none', padding: '10px 24px', borderRadius: '8px', fontWeight: '600', cursor: 'pointer', fontSize: '15px' }}>
              Abrir Modal ↗
            </button>
          </span>
          {modalAberto && (
            <Modal
              titulo="Modal Reutilizável"
              conteudo="Este modal recebe titulo, conteudo e rodape via props. Feche clicando no botão."
              rodape="Rodapé do Modal"
              onClose={() => setModalAberto(false)}
            />
          )}
        </div>
      )
    },
    {
      num: 27, nome: 'Dashboard',
      desc: 'Utiliza vários componentes menores passando props entre eles.',
      render: () => (
        <Dashboard nome="Desenvolvedor" stats={[
          { label: 'Projetos', valor: 12, cor: '#7c3aed' },
          { label: 'Tarefas', valor: 48, cor: '#0891b2' },
          { label: 'Commits', valor: 327, cor: '#059669' },
          { label: 'Issues', valor: 5, cor: '#e91e63' },
        ]} />
      )
    },
    {
      num: 28, nome: 'Formulario',
      desc: 'Recebe titulo e campos (array). Renderiza inputs dinamicamente.',
      render: () => (
        <Formulario
          titulo="Cadastro de Usuário"
          campos={[
            { label: 'Nome completo', tipo: 'text', placeholder: 'Ex: Maria Silva' },
            { label: 'E-mail', tipo: 'email', placeholder: 'email@exemplo.com' },
            { label: 'Senha', tipo: 'password', placeholder: '••••••••' },
            { label: 'Telefone', tipo: 'tel', placeholder: '(11) 9 9999-9999' },
          ]}
        />
      )
    },
    {
      num: 29, nome: 'ListaFiltrada',
      desc: 'Recebe uma lista e um critério via props. Renderiza apenas os itens filtrados.',
      render: () => (
        <ListaFiltrada
          lista={['JavaScript', 'TypeScript', 'React', 'ReactNative', 'Vue', 'Angular', 'Node.js', 'Python', 'Java']}
          criterio="react"
        />
      )
    },
    {
      num: 30, nome: 'PaginaDinamica',
      desc: 'Monta uma página inteira apenas com dados recebidos via props (layout + conteúdo).',
      render: () => (
        <PaginaDinamica
          header={{ titulo: 'Minha Página React', subtitulo: 'Construída 100% via props' }}
          secoes={[
            { titulo: '📌 Introdução', texto: 'Esta seção foi gerada dinamicamente via prop.' },
            { titulo: '🚀 Recursos', texto: 'Componentes reutilizáveis com dados via props.' },
          ]}
          footerLinks={[{ label: 'Início', href: '#' }, { label: 'Contato', href: '#' }, { label: 'GitHub', href: '#' }]}
        />
      )
    },
  ];

  return (
    <div style={{ fontFamily: 'Segoe UI, sans-serif', maxWidth: '860px', margin: '0 auto', padding: '32px 16px', background: '#fafafa', minHeight: '100vh' }}>
      <div style={{ marginBottom: '40px', borderBottom: '3px solid #059669', paddingBottom: '20px' }}>
        <p style={{ margin: '0 0 4px 0', color: '#999', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '2px' }}>ReactJS · Componentes e Props</p>
        <h1 style={{ margin: 0, fontSize: '28px', fontWeight: '800', color: '#111' }}>Lista 03 — Exercícios 21 a 30</h1>
      </div>

      {exercicios.map(({ num, nome, desc, render }) => (
        <div key={num} style={{ background: '#fff', border: '1px solid #eee', borderRadius: '12px', padding: '24px', marginBottom: '20px', boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
            <span style={{ background: '#d1fae5', color: '#065f46', fontWeight: '700', fontSize: '13px', borderRadius: '6px', padding: '2px 10px' }}>#{num}</span>
            <h2 style={{ margin: 0, fontSize: '18px', fontWeight: '700' }}>
              Componente <span style={{ color: '#059669' }}>{nome}</span>
            </h2>
          </div>
          <p style={{ color: '#666', fontSize: '14px', margin: '0 0 16px 0' }}>{desc}</p>
          <div style={{ background: '#f9f9f9', border: '1px solid #f0f0f0', borderRadius: '8px', padding: '16px' }}>
            {render()}
          </div>
        </div>
      ))}
    </div>
  );
}
