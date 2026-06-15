function ProductCard({ cantidad }) {
  // Datos fijos del producto
  const nombreProducto = 'Mochila EcoViajera'
  const precio = 8000   // Precio unitario (en tu moneda)
  
  // Imagen desde una URL pública (puedes cambiarla por una local si quieres)
  const imagenUrl = 'https://picsum.photos/id/20/300/200'   // Foto de mochila estilo

  const total = precio * cantidad

  return (
    <div
      style={{
        border: '1px solid #e9ecef',
        borderRadius: '28px',
        padding: '1.5rem',
        backgroundColor: '#fff',
        boxShadow: '0 8px 20px rgba(0,0,0,0.05)',
        textAlign: 'center',
        transition: '0.2s',
      }}
    >
      <img
        src={imagenUrl}
        alt={nombreProducto}
        style={{
          width: '100%',
          maxWidth: '260px',
          borderRadius: '20px',
          marginBottom: '1rem',
          objectFit: 'cover',
        }}
      />
      <h2 style={{ fontSize: '1.8rem', margin: '0.5rem 0', color: '#212529' }}>
        {nombreProducto}
      </h2>
      <p style={{ fontSize: '1.3rem', fontWeight: 'bold', color: '#ff9800' }}>
        Precio: ${precio.toLocaleString()}
      </p>
      <p style={{ margin: '0.75rem 0', fontSize: '1.1rem' }}>
        Cantidad: <strong>{cantidad}</strong>
      </p>
      <div
        style={{
          marginTop: '1.2rem',
          padding: '0.8rem',
          backgroundColor: '#ff9800',
          borderRadius: '40px',
          color: 'white',
          fontWeight: 'bold',
          fontSize: '1.3rem',
        }}
      >
        Total a pagar: ${total.toLocaleString()}
      </div>
    </div>
  )
}

export default ProductCard