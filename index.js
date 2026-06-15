import { useState } from "react";
import "./Register.css";

function LogoPark() {
  return <img src="/logo-park.png" alt="Logo de ¡PARK" className="logo-park" />;
}

function IconoUsuario() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path
        fill="#0047AB"
        d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5zm0 2c-4 0-8 2-8 5v1h16v-1c0-3-4-5-8-5z"
      />
    </svg>
  );
}
function IconoCorreo() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path
        fill="#0047AB"
        d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"
      />
    </svg>
  );
}
function IconoCandado() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path
        fill="#0047AB"
        d="M17 9V7a5 5 0 0 0-10 0v2H5v13h14V9h-2zM9 7a3 3 0 0 1 6 0v2H9V7zm3 11a2 2 0 1 1 2-2 2 2 0 0 1-2 2z"
      />
    </svg>
  );
}
function IconoGrupo() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path
        fill="#0047AB"
        d="M16 11a3 3 0 1 0-3-3 3 3 0 0 0 3 3zm-8 0a3 3 0 1 0-3-3 3 3 0 0 0 3 3zm0 2c-2.7 0-8 1.3-8 4v2h8v-2c0-1 .4-1.9 1-2.6A11 11 0 0 0 8 13zm8 0a9 9 0 0 0-1.5.1c.9.9 1.5 2 1.5 3.4v2h8v-2c0-2.7-5.3-3.5-8-3.5z"
      />
    </svg>
  );
}
function IconoOjo({ oculto }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      {oculto ? (
        <path
          fill="#555"
          d="M2 5.3L3.3 4 20 20.7 18.7 22l-3-3a11 11 0 0 1-3.7.6c-5 0-9.3-3.1-11-7.6a12 12 0 0 1 3.6-4.9L2 5.3zM12 7a5 5 0 0 1 5 5 5 5 0 0 1-.3 1.7l-2-2A2.5 2.5 0 0 0 12 9.5l-2-2A5 5 0 0 1 12 7z"
        />
      ) : (
        <path
          fill="#555"
          d="M12 5c-5 0-9.3 3.1-11 7.5C2.7 16.9 7 20 12 20s9.3-3.1 11-7.5C21.3 8.1 17 5 12 5zm0 12a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9zm0-7a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z"
        />
      )}
    </svg>
  );
}

export default function Registro({ irALogin }) {
  const [nombre, establecerNombre] = useState("");
  const [correo, establecerCorreo] = useState("");
  const [contrasena, establecerContrasena] = useState("");
  const [confirmar, establecerConfirmar] = useState("");
  const [rol, establecerRol] = useState("");
  const [terminos, establecerTerminos] = useState(false);
  const [verContrasena, establecerVerContrasena] = useState(false);
  const [verConfirmar, establecerVerConfirmar] = useState(false);
  const [error, establecerError] = useState("");

  const manejarEnvio = (evento) => {
    evento.preventDefault();
    if (!nombre || !correo || !contrasena || !rol) {
      establecerError("Por favor completa todos los campos.");
      return;
    }
    if (contrasena !== confirmar) {
      establecerError("Las contraseñas no coinciden.");
      return;
    }
    if (!terminos) {
      establecerError("Debes aceptar los Términos de Servicio.");
      return;
    }
    establecerError("");
    alert(`Cuenta creada para ${nombre} (${rol})`);
  };

  return (
    <div className="contenedor">
      <section className="panel-marca">
        <div className="contenido-marca">
          <LogoPark />
          <p className="lema"></p>
        </div>
      </section>

      <section className="panel-formulario">
        <form
          className="tarjeta-formulario tarjeta-registro"
          onSubmit={manejarEnvio}
        >
          <h1 className="titulo">CREAR CUENTA</h1>

          <label className="etiqueta-campo">NOMBRE COMPLETO</label>
          <div className="grupo-entrada">
            <span className="icono-entrada">
              <IconoUsuario />
            </span>
            <input
              type="text"
              value={nombre}
              placeholder="iPARK"
              onChange={(evento) => establecerNombre(evento.target.value)}
            />
          </div>

          <label className="etiqueta-campo">CORREO ELECTRÓNICO</label>
          <div className="grupo-entrada">
            <span className="icono-entrada">
              <IconoCorreo />
            </span>
            <input
              type="email"
              value={correo}
              placeholder="iPARK@ejemplo.com"
              onChange={(evento) => establecerCorreo(evento.target.value)}
            />
          </div>

          <label className="etiqueta-campo">CONTRASEÑA</label>
          <div className="grupo-entrada">
            <span className="icono-entrada">
              <IconoCandado />
            </span>
            <input
              type={verContrasena ? "text" : "password"}
              value={contrasena}
              placeholder="••••••••"
              onChange={(evento) => establecerContrasena(evento.target.value)}
            />
            <button
              type="button"
              className="boton-mostrar"
              onClick={() => establecerVerContrasena(!verContrasena)}
            >
              <IconoOjo oculto={verContrasena} /> Mostrar
            </button>
          </div>

          <label className="etiqueta-campo">CONFIRMAR CONTRASEÑA</label>
          <div className="grupo-entrada">
            <span className="icono-entrada">
              <IconoCandado />
            </span>
            <input
              type={verConfirmar ? "text" : "password"}
              value={confirmar}
              placeholder="••••••••"
              onChange={(evento) => establecerConfirmar(evento.target.value)}
            />
            <button
              type="button"
              className="boton-mostrar"
              onClick={() => establecerVerConfirmar(!verConfirmar)}
            >
              <IconoOjo oculto={verConfirmar} /> Mostrar
            </button>
          </div>

          <label className="etiqueta-campo">VEHICULO</label>
          <div className="grupo-entrada">
            <span className="icono-entrada">
              <IconoGrupo />
            </span>
            <select
              value={rol}
              onChange={(evento) => establecerRol(evento.target.value)}
            >
              <option value="">Seleccionar...</option>
              <option value="Carro">Carro</option>
              <option value="Moto">Moto</option>
              <option value="Bicicletas">Bicicletas</option>
            </select>
          </div>

          <label className="etiqueta-campo">ROL</label>
          <div className="grupo-entrada">
            <span className="icono-entrada">
              <IconoGrupo />
            </span>
            <select
              value={rol}
              onChange={(evento) => establecerRol(evento.target.value)}
            >
              <option value="">Selecciona un rol...</option>
              <option value="Operario">Operario</option>
              <option value="Supervisor">Supervisor</option>
              <option value="Cliente Frecuente">Cliente</option>
            </select>
          </div>

          <label className="terminos">
            <input
              type="checkbox"
              checked={terminos}
              onChange={(evento) => establecerTerminos(evento.target.checked)}
            />
            <span>
              Acepto los Términos de Servicio y la Política de Privacidad{" "}
              <a href="#" className="enlace-azul">
                Más información
              </a>
            </span>
          </label>

          {error && <p className="mensaje-error">{error}</p>}

          <button type="submit" className="boton-registrarse">
            REGISTRARSE
          </button>

          <p className="texto-inferior">
            ¿Ya tienes cuenta?{" "}
            <a href="#" className="enlace-azul" onClick={irALogin}>
              Inicia Sesión
            </a>
          </p>
        </form>
      </section>
    </div>
  );
}
