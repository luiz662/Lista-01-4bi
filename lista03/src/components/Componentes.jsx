// Ex 21 - Componente com children
export function Card({ children }) {
  return (
    <div style={{ border: '1px solid #e0e0e0', borderRadius: '12px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.07)', maxWidth: '400px' }}>
      {children}
    </div>
  );
}

// Ex 22 - Componente ListaProdutos usa CardProduto
export function CardProduto({ nome, preco, descricao }) {
  return (
    <div style={{ border: '1px solid #e0e0e0', borderRadius: '10px', padding: '14px', background: '#fff' }}>
      <strong>{nome}</strong>
      <p style={{ margin: '6px 0', color: '#555', fontSize: '13px' }}>{descricao}</p>
      <span style={{ color: '#e91e63', fontWeight: '700' }}>R$ {preco}</span>
    </div>
  );
}
export function ListaProdutos({ produtos }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '12px' }}>
      {produtos.map((p, i) => <CardProduto key={i} nome={p.nome} preco={p.preco} descricao={p.descricao} />)}
    </div>
  );
}

// Ex 23 - Componente BotaoCustomizado
export function BotaoCustomizado({ texto, cor, tamanho }) {
  const tamMap = { pequeno: '12px 20px', medio: '10px 24px', grande: '14px 32px' };
  const fontMap = { pequeno: '13px', medio: '15px', grande: '17px' };
  return (
    <button style={{
      background: cor || '#333',
      color: '#fff',
      border: 'none',
      borderRadius: '8px',
      padding: tamMap[tamanho] || tamMap.medio,
      fontSize: fontMap[tamanho] || fontMap.medio,
      cursor: 'pointer',
      fontWeight: '600',
      transition: 'opacity .2s',
    }}
      onMouseEnter={e => e.target.style.opacity = '0.85'}
      onMouseLeave={e => e.target.style.opacity = '1'}
    >
      {texto}
    </button>
  );
}

// Ex 24 - Componente Alerta
export function Alerta({ tipo, mensagem }) {
  const estilos = {
    sucesso: { background: '#e8f5e9', color: '#2e7d32', border: '1px solid #a5d6a7', icon: '✅' },
    erro:    { background: '#ffebee', color: '#c62828', border: '1px solid #ef9a9a', icon: '❌' },
    aviso:   { background: '#fff8e1', color: '#f57f17', border: '1px solid #ffe082', icon: '⚠️' },
  };
  const s = estilos[tipo] || estilos.aviso;
  return (
    <div style={{ padding: '12px 18px', borderRadius: '8px', border: s.border, background: s.background, color: s.color, fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px' }}>
      {s.icon} {mensagem}
    </div>
  );
}

// Ex 25 - Componente TabelaGenerica
export function TabelaGenerica({ colunas, dados }) {
  return (
    <table style={{ borderCollapse: 'collapse', width: '100%', fontSize: '14px' }}>
      <thead>
        <tr>{colunas.map(c => <th key={c} style={{ border: '1px solid #ddd', padding: '8px 14px', background: '#f0f0f0', textAlign: 'left' }}>{c}</th>)}</tr>
      </thead>
      <tbody>
        {dados.map((row, i) => (
          <tr key={i}>{colunas.map(c => <td key={c} style={{ border: '1px solid #ddd', padding: '8px 14px' }}>{row[c]}</td>)}</tr>
        ))}
      </tbody>
    </table>
  );
}

// Ex 26 - Componente Modal
export function Modal({ titulo, conteudo, rodape, onClose }) {
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 999 }}>
      <div style={{ background: '#fff', borderRadius: '14px', padding: '28px', maxWidth: '400px', width: '90%', boxShadow: '0 8px 32px rgba(0,0,0,0.18)' }}>
        <h3 style={{ margin: '0 0 14px 0' }}>{titulo}</h3>
        <p style={{ color: '#555', margin: '0 0 20px 0' }}>{conteudo}</p>
        <div style={{ borderTop: '1px solid #eee', paddingTop: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ color: '#888', fontSize: '13px' }}>{rodape}</span>
          <button onClick={onClose} style={{ background: '#e91e63', color: '#fff', border: 'none', padding: '8px 18px', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' }}>Fechar</button>
        </div>
      </div>
    </div>
  );
}

// Ex 27 - Componente Dashboard
function Stat({ label, valor, cor }) {
  return (
    <div style={{ background: '#fff', border: '1px solid #eee', borderRadius: '10px', padding: '16px 20px', flex: '1', textAlign: 'center', borderTop: `4px solid ${cor}` }}>
      <div style={{ fontSize: '28px', fontWeight: '800', color: cor }}>{valor}</div>
      <div style={{ fontSize: '13px', color: '#777', marginTop: '4px' }}>{label}</div>
    </div>
  );
}
export function Dashboard({ nome, stats }) {
  return (
    <div style={{ background: '#f9f9f9', borderRadius: '12px', padding: '20px' }}>
      <h3 style={{ margin: '0 0 16px 0' }}>Dashboard de {nome}</h3>
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        {stats.map((s, i) => <Stat key={i} label={s.label} valor={s.valor} cor={s.cor} />)}
      </div>
    </div>
  );
}

// Ex 28 - Componente Formulario
export function Formulario({ titulo, campos }) {
  return (
    <div style={{ maxWidth: '360px' }}>
      <h4 style={{ margin: '0 0 14px 0' }}>{titulo}</h4>
      {campos.map((campo, i) => (
        <div key={i} style={{ marginBottom: '12px' }}>
          <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '4px', color: '#444' }}>{campo.label}</label>
          <input
            type={campo.tipo || 'text'}
            placeholder={campo.placeholder || ''}
            style={{ width: '100%', padding: '8px 12px', border: '1px solid #ddd', borderRadius: '7px', fontSize: '14px', boxSizing: 'border-box' }}
          />
        </div>
      ))}
      <button style={{ width: '100%', padding: '10px', background: '#059669', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: '700', cursor: 'pointer', fontSize: '15px' }}>Enviar</button>
    </div>
  );
}

// Ex 29 - Componente ListaFiltrada
export function ListaFiltrada({ lista, criterio }) {
  const filtrados = lista.filter(item => item.toLowerCase().includes(criterio.toLowerCase()));
  return (
    <div>
      <p style={{ margin: '0 0 8px 0', fontSize: '13px', color: '#888' }}>Critério: "<strong>{criterio}</strong>" — {filtrados.length} resultado(s)</p>
      {filtrados.length === 0
        ? <p style={{ color: '#999' }}>Nenhum item encontrado.</p>
        : filtrados.map((item, i) => (
          <div key={i} style={{ padding: '6px 12px', border: '1px solid #e0e0e0', borderRadius: '6px', marginBottom: '6px', background: '#fff' }}>{item}</div>
        ))
      }
    </div>
  );
}

// Ex 30 - Componente PaginaDinamica
function PgHeader({ titulo, subtitulo }) {
  return <header style={{ background: '#1e293b', color: '#fff', padding: '24px 28px', borderRadius: '12px 12px 0 0' }}>
    <h1 style={{ margin: '0 0 4px 0', fontSize: '22px' }}>{titulo}</h1>
    <p style={{ margin: 0, color: '#94a3b8', fontSize: '14px' }}>{subtitulo}</p>
  </header>;
}
function PgMain({ secoes }) {
  return <main style={{ padding: '24px 28px', background: '#f8fafc', border: '1px solid #e2e8f0', borderTop: 'none' }}>
    {secoes.map((s, i) => (
      <div key={i} style={{ marginBottom: '18px' }}>
        <h3 style={{ margin: '0 0 6px 0', color: '#334155' }}>{s.titulo}</h3>
        <p style={{ margin: 0, color: '#64748b' }}>{s.texto}</p>
      </div>
    ))}
  </main>;
}
function PgFooter({ links }) {
  return <footer style={{ background: '#1e293b', color: '#94a3b8', padding: '14px 28px', borderRadius: '0 0 12px 12px', display: 'flex', gap: '16px', fontSize: '13px' }}>
    {links.map((l, i) => <a key={i} href={l.href || '#'} style={{ color: '#94a3b8', textDecoration: 'none' }}>{l.label}</a>)}
  </footer>;
}
export function PaginaDinamica({ header, secoes, footerLinks }) {
  return (
    <div style={{ maxWidth: '480px' }}>
      <PgHeader {...header} />
      <PgMain secoes={secoes} />
      <PgFooter links={footerLinks} />
    </div>
  );
}
