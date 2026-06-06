import React from 'react';
import {
  Perfil, CardProduto, ListaUsuarios, Post,
  ListaComentarios, CardComImagem, TabelaSimples,
  Aluno, Menu, Layout
} from './components/Componentes';

const exercicios = [
  {
    num: 11, nome: 'Perfil',
    desc: 'Recebe nome, email e foto.',
    render: () => <Perfil nome="Ana Silva" email="ana@email.com" foto="https://i.pravatar.cc/80?img=5" />
  },
  {
    num: 12, nome: 'CardProduto',
    desc: 'Recebe nome, preco e descricao, organizado como card.',
    render: () => <CardProduto nome="Tênis Running" preco="299,90" descricao="Ideal para corridas de longa distância." />
  },
  {
    num: 13, nome: 'ListaUsuarios',
    desc: 'Renderiza vários componentes Usuario usando props diferentes.',
    render: () => <ListaUsuarios usuarios={[{ nome: 'João', idade: 20 }, { nome: 'Maria', idade: 25 }, { nome: 'Pedro', idade: 18 }]} />
  },
  {
    num: 14, nome: 'Post',
    desc: 'Recebe titulo, autor e conteudo.',
    render: () => <Post titulo="React é incrível!" autor="Dev Silva" conteudo="Componentes reutilizáveis tornam o desenvolvimento muito mais ágil e organizado." />
  },
  {
    num: 15, nome: 'Comentario / ListaComentarios',
    desc: 'Comentario recebe autor e mensagem. ListaComentarios usa vários.',
    render: () => <ListaComentarios comentarios={[{ autor: 'Alice', mensagem: 'Ótimo post!' }, { autor: 'Bob', mensagem: 'Concordo totalmente.' }, { autor: 'Carol', mensagem: 'Muito útil, obrigada!' }]} />
  },
  {
    num: 16, nome: 'CardComImagem',
    desc: 'Recebe imagem, titulo e texto.',
    render: () => <CardComImagem imagem="https://picsum.photos/seed/card16/300/150" titulo="Cidade ao Entardecer" texto="Uma bela paisagem urbana com luzes da noite." />
  },
  {
    num: 17, nome: 'TabelaSimples',
    desc: 'Recebe uma lista de dados via props e renderiza linhas.',
    render: () => <TabelaSimples dados={[{ Nome: 'Alice', Curso: 'React', Nota: '9.5' }, { Nome: 'Bruno', Curso: 'Vue', Nota: '8.0' }, { Nome: 'Carla', Curso: 'Angular', Nota: '7.5' }]} />
  },
  {
    num: 18, nome: 'Aluno',
    desc: 'Recebe nome e nota. Exibe Aprovado ou Reprovado (condicional).',
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <Aluno nome="Lucas" nota={8} />
        <Aluno nome="Sofia" nota={4} />
        <Aluno nome="Miguel" nota={5} />
      </div>
    )
  },
  {
    num: 19, nome: 'Menu',
    desc: 'Recebe uma lista de itens via props e renderiza links.',
    render: () => <Menu itens={[{ label: 'Início', link: '#' }, { label: 'Sobre', link: '#' }, { label: 'Contato', link: '#' }, { label: 'Blog', link: '#' }]} />
  },
  {
    num: 20, nome: 'Layout',
    desc: 'Utiliza <Header />, <Main /> e <Footer />, todos recebendo props.',
    render: () => <Layout headerTitulo="Meu Site React" mainConteudo="Bem-vindo ao conteúdo principal da página." footerTexto="© 2026 — Todos os direitos reservados." />
  },
];

export default function App() {
  return (
    <div style={{ fontFamily: 'Segoe UI, sans-serif', maxWidth: '860px', margin: '0 auto', padding: '32px 16px', background: '#fafafa', minHeight: '100vh' }}>
      <div style={{ marginBottom: '40px', borderBottom: '3px solid #7c3aed', paddingBottom: '20px' }}>
        <p style={{ margin: '0 0 4px 0', color: '#999', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '2px' }}>ReactJS · Componentes e Props</p>
        <h1 style={{ margin: 0, fontSize: '28px', fontWeight: '800', color: '#111' }}>Lista 02 — Exercícios 11 a 20</h1>
      </div>

      {exercicios.map(({ num, nome, desc, render }) => (
        <div key={num} style={{ background: '#fff', border: '1px solid #eee', borderRadius: '12px', padding: '24px', marginBottom: '20px', boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
            <span style={{ background: '#ede9fe', color: '#5b21b6', fontWeight: '700', fontSize: '13px', borderRadius: '6px', padding: '2px 10px' }}>#{num}</span>
            <h2 style={{ margin: 0, fontSize: '18px', fontWeight: '700' }}>
              Componente <span style={{ color: '#7c3aed' }}>{nome}</span>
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
