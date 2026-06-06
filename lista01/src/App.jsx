import React from 'react';
import {
  Titulo, Paragrafo, Imagem, Botao, Usuario,
  Produto, Saudacao, CardSimples, Rodape, Status
} from './components/Componentes';

const exercicios = [
  {
    num: 1, nome: 'Titulo',
    desc: 'Recebe uma prop texto e exibe dentro de um <h1>.',
    render: () => <Titulo texto="Meu Título Principal" />
  },
  {
    num: 2, nome: 'Paragrafo',
    desc: 'Recebe uma prop conteudo e exibe em um <p>.',
    render: () => <Paragrafo conteudo="Este é o conteúdo do parágrafo, renderizado via prop." />
  },
  {
    num: 3, nome: 'Imagem',
    desc: 'Recebe as props src e alt e renderiza uma tag <img>.',
    render: () => <Imagem src="https://picsum.photos/seed/lista01/300/150" alt="Imagem de exemplo" />
  },
  {
    num: 4, nome: 'Botao',
    desc: 'Recebe uma prop label e exibe um botão com esse texto.',
    render: () => <Botao label="Clique Aqui" />
  },
  {
    num: 5, nome: 'Usuario',
    desc: 'Recebe nome e idade como props.',
    render: () => <Usuario nome="João" idade={20} />
  },
  {
    num: 6, nome: 'Produto',
    desc: 'Recebe nome e preco como props.',
    render: () => <Produto nome="Notebook Gamer" preco="4.999,00" />
  },
  {
    num: 7, nome: 'Saudacao',
    desc: 'Recebe a prop nome e exibe: Olá, nome!',
    render: () => <Saudacao nome="Maria" />
  },
  {
    num: 8, nome: 'CardSimples',
    desc: 'Recebe titulo e descricao como props, organizado dentro de uma <div>.',
    render: () => <CardSimples titulo="Card de Exemplo" descricao="Esta é a descrição do card simples." />
  },
  {
    num: 9, nome: 'Rodape',
    desc: 'Recebe ano como prop e exibe © ano.',
    render: () => <Rodape ano={2026} />
  },
  {
    num: 10, nome: 'Status',
    desc: 'Recebe a prop mensagem e a exibe em um <span>.',
    render: () => <Status mensagem="Sistema Online ✓" />
  },
];

export default function App() {
  return (
    <div style={{ fontFamily: 'Segoe UI, sans-serif', maxWidth: '860px', margin: '0 auto', padding: '32px 16px', background: '#fafafa', minHeight: '100vh' }}>
      <div style={{ marginBottom: '40px', borderBottom: '3px solid #e91e63', paddingBottom: '20px' }}>
        <p style={{ margin: '0 0 4px 0', color: '#999', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '2px' }}>ReactJS · Componentes e Props</p>
        <h1 style={{ margin: 0, fontSize: '28px', fontWeight: '800', color: '#111' }}>Lista 01 — Exercícios 1 a 10</h1>
      </div>

      {exercicios.map(({ num, nome, desc, render }) => (
        <div key={num} style={{ background: '#fff', border: '1px solid #eee', borderRadius: '12px', padding: '24px', marginBottom: '20px', boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
            <span style={{ background: '#fce4ec', color: '#c62828', fontWeight: '700', fontSize: '13px', borderRadius: '6px', padding: '2px 10px' }}>#{num}</span>
            <h2 style={{ margin: 0, fontSize: '18px', fontWeight: '700' }}>
              Componente <span style={{ color: '#e91e63' }}>{nome}</span>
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
