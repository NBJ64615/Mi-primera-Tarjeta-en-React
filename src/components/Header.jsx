function Header({ nombreTienda, eslogan }) {
  return (
    <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
      <h1 style={{ color: '#ff9800', fontSize: '2.2rem', marginBottom: '0.25rem' }}>
        {nombreTienda}
      </h1>
      <p style={{ fontSize: '1.2rem', color: '#555', fontStyle: 'italic' }}>
        {eslogan}
      </p>
    </div>
  )
}

export default Header