// Ex 1 - Componente Titulo
export function Titulo({ texto }) {
  return <h1>{texto}</h1>;
}

// Ex 2 - Componente Paragrafo
export function Paragrafo({ conteudo }) {
  return <p>{conteudo}</p>;
}

// Ex 3 - Componente Imagem
export function Imagem({ src, alt }) {
  return <img src={src} alt={alt} style={{ maxWidth: '100%', borderRadius: '8px' }} />;
}

// Ex 4 - Componente Botao
export function Botao({ label }) {
  return (
    <button style={{ padding: '8px 16px', cursor: 'pointer', borderRadius: '6px', border: '1px solid #ccc' }}>
      {label}
    </button>
  );
}

// Ex 5 - Componente Usuario
export function Usuario({ nome, idade }) {
  return (
    <div style={{ border: '1px solid #ddd', padding: '12px', borderRadius: '8px', display: 'inline-block' }}>
      <p>Nome: {nome}</p>
      <p>Idade: {idade}</p>
    </div>
  );
}

// Ex 6 - Componente Produto
export function Produto({ nome, preco }) {
  return (
    <div style={{ border: '1px solid #ddd', padding: '12px', borderRadius: '8px', display: 'inline-block' }}>
      <p><strong>{nome}</strong></p>
      <p>R$ {preco}</p>
    </div>
  );
}

// Ex 7 - Componente Saudacao
export function Saudacao({ nome }) {
  return (
    <div style={{ padding: '12px', background: '#f0f0f0', borderRadius: '8px', display: 'inline-block' }}>
      Olá, {nome}!
    </div>
  );
}

// Ex 8 - Componente CardSimples
export function CardSimples({ titulo, descricao }) {
  return (
    <div style={{ border: '1px solid #ddd', padding: '16px', borderRadius: '10px', maxWidth: '300px', boxShadow: '0 2px 6px rgba(0,0,0,0.08)' }}>
      <h3 style={{ marginTop: 0 }}>{titulo}</h3>
      <p style={{ margin: 0 }}>{descricao}</p>
    </div>
  );
}

// Ex 9 - Componente Rodape
export function Rodape({ ano }) {
  return (
    <footer style={{ borderTop: '1px solid #ddd', paddingTop: '12px', color: '#666' }}>
      © {ano}
    </footer>
  );
}

// Ex 10 - Componente Status
export function Status({ mensagem }) {
  return <span style={{ background: '#e8f5e9', color: '#388e3c', padding: '4px 10px', borderRadius: '12px', fontSize: '14px' }}>{mensagem}</span>;
}
