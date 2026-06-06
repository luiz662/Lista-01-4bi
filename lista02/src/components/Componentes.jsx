// Ex 11 - Componente Perfil
export function Perfil({ nome, email, foto }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '12px', border: '1px solid #e0e0e0', borderRadius: '10px', maxWidth: '340px' }}>
      <img src={foto} alt={nome} style={{ width: '56px', height: '56px', borderRadius: '50%', objectFit: 'cover' }} />
      <div>
        <strong style={{ display: 'block' }}>{nome}</strong>
        <span style={{ color: '#666', fontSize: '14px' }}>{email}</span>
      </div>
    </div>
  );
}

// Ex 12 - Componente CardProduto
export function CardProduto({ nome, preco, descricao }) {
  return (
    <div style={{ border: '1px solid #e0e0e0', borderRadius: '12px', padding: '18px', maxWidth: '280px', boxShadow: '0 2px 8px rgba(0,0,0,0.07)' }}>
      <h3 style={{ margin: '0 0 8px 0', fontSize: '16px' }}>{nome}</h3>
      <p style={{ margin: '0 0 10px 0', color: '#555', fontSize: '14px' }}>{descricao}</p>
      <span style={{ fontWeight: '700', color: '#e91e63', fontSize: '18px' }}>R$ {preco}</span>
    </div>
  );
}

// Ex 13 - ListaUsuarios usa Usuario
export function Usuario({ nome, idade }) {
  return (
    <div style={{ padding: '8px 14px', border: '1px solid #e0e0e0', borderRadius: '8px', marginBottom: '6px' }}>
      <strong>{nome}</strong> — {idade} anos
    </div>
  );
}
export function ListaUsuarios({ usuarios }) {
  return (
    <div>
      {usuarios.map((u, i) => <Usuario key={i} nome={u.nome} idade={u.idade} />)}
    </div>
  );
}

// Ex 14 - Componente Post
export function Post({ titulo, autor, conteudo }) {
  return (
    <div style={{ border: '1px solid #e0e0e0', borderRadius: '10px', padding: '20px', maxWidth: '420px' }}>
      <h3 style={{ margin: '0 0 6px 0' }}>{titulo}</h3>
      <p style={{ margin: '0 0 12px 0', color: '#888', fontSize: '13px' }}>por {autor}</p>
      <p style={{ margin: 0 }}>{conteudo}</p>
    </div>
  );
}

// Ex 15 - Componente Comentario e ListaComentarios
export function Comentario({ autor, mensagem }) {
  return (
    <div style={{ borderLeft: '3px solid #e91e63', paddingLeft: '12px', marginBottom: '10px' }}>
      <strong style={{ fontSize: '14px' }}>{autor}</strong>
      <p style={{ margin: '4px 0 0 0', fontSize: '14px', color: '#444' }}>{mensagem}</p>
    </div>
  );
}
export function ListaComentarios({ comentarios }) {
  return (
    <div>
      {comentarios.map((c, i) => <Comentario key={i} autor={c.autor} mensagem={c.mensagem} />)}
    </div>
  );
}

// Ex 16 - Componente CardComImagem
export function CardComImagem({ imagem, titulo, texto }) {
  return (
    <div style={{ border: '1px solid #e0e0e0', borderRadius: '12px', overflow: 'hidden', maxWidth: '280px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
      <img src={imagem} alt={titulo} style={{ width: '100%', height: '150px', objectFit: 'cover' }} />
      <div style={{ padding: '14px' }}>
        <h4 style={{ margin: '0 0 6px 0' }}>{titulo}</h4>
        <p style={{ margin: 0, color: '#555', fontSize: '14px' }}>{texto}</p>
      </div>
    </div>
  );
}

// Ex 17 - Componente TabelaSimples
export function TabelaSimples({ dados }) {
  if (!dados || dados.length === 0) return <p>Nenhum dado.</p>;
  const colunas = Object.keys(dados[0]);
  return (
    <table style={{ borderCollapse: 'collapse', width: '100%', fontSize: '14px' }}>
      <thead>
        <tr>{colunas.map(c => <th key={c} style={{ border: '1px solid #ddd', padding: '8px 12px', background: '#f5f5f5', textAlign: 'left' }}>{c}</th>)}</tr>
      </thead>
      <tbody>
        {dados.map((row, i) => (
          <tr key={i}>{colunas.map(c => <td key={c} style={{ border: '1px solid #ddd', padding: '8px 12px' }}>{row[c]}</td>)}</tr>
        ))}
      </tbody>
    </table>
  );
}

// Ex 18 - Componente Aluno
export function Aluno({ nome, nota }) {
  const aprovado = nota >= 5;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 14px', border: '1px solid #e0e0e0', borderRadius: '8px' }}>
      <span><strong>{nome}</strong> — Nota: {nota}</span>
      <span style={{ padding: '3px 10px', borderRadius: '12px', fontSize: '13px', fontWeight: '700', background: aprovado ? '#e8f5e9' : '#ffebee', color: aprovado ? '#2e7d32' : '#c62828' }}>
        {aprovado ? 'Aprovado ✓' : 'Reprovado ✗'}
      </span>
    </div>
  );
}

// Ex 19 - Componente Menu
export function Menu({ itens }) {
  return (
    <nav style={{ display: 'flex', gap: '16px', background: '#222', padding: '12px 20px', borderRadius: '8px' }}>
      {itens.map((item, i) => (
        <a key={i} href={item.link || '#'} style={{ color: '#fff', textDecoration: 'none', fontSize: '14px', fontWeight: '500' }}>{item.label}</a>
      ))}
    </nav>
  );
}

// Ex 20 - Componente Layout (Header + Main + Footer)
function Header({ titulo }) {
  return <header style={{ background: '#e91e63', color: '#fff', padding: '16px 20px', borderRadius: '8px 8px 0 0', fontWeight: '700', fontSize: '18px' }}>{titulo}</header>;
}
function Main({ conteudo }) {
  return <main style={{ background: '#fff', padding: '20px', border: '1px solid #e0e0e0', borderLeft: '1px solid #e0e0e0', borderRight: '1px solid #e0e0e0' }}>{conteudo}</main>;
}
function Footer({ texto }) {
  return <footer style={{ background: '#222', color: '#aaa', padding: '12px 20px', borderRadius: '0 0 8px 8px', fontSize: '13px' }}>{texto}</footer>;
}
export function Layout({ headerTitulo, mainConteudo, footerTexto }) {
  return (
    <div style={{ maxWidth: '420px' }}>
      <Header titulo={headerTitulo} />
      <Main conteudo={mainConteudo} />
      <Footer texto={footerTexto} />
    </div>
  );
}
