.tarjeta-registro {
  max-width: 400px;
}

.terminos {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  font-size: 0.8rem;
  color: #0047ab;
  margin: 0.3rem 0 1.2rem;
  line-height: 1.4;
}
.terminos input {
  margin-top: 0.2rem;
}

.mensaje-error {
  background-color: #ffe5e5;
  color: #b00020;
  font-size: 0.82rem;
  padding: 0.5rem 0.7rem;
  border-radius: 6px;
  margin-bottom: 1rem;
  text-align: center;
}

.boton-registrarse {
  background-color: #ffc400;
  color: #111;
  font-weight: 800;
  font-size: 1rem;
  letter-spacing: 1px;
  border: 3px solid #0047ab;
  border-radius: 8px;
  padding: 0.85rem;
  cursor: pointer;
  transition: transform 0.1s, background-color 0.2s, box-shadow 0.2s;
}
.boton-registrarse:hover {
  background-color: #ffb300;
  box-shadow: 0 4px 12px rgba(0, 71, 171, 0.3);
}
.boton-registrarse:active {
  transform: scale(0.98);
}
