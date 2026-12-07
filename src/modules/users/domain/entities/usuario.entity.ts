import { RolUsuario, ROLES_USUARIO } from '../constants/rol-usuario.js';
import { UsuarioInvalidoException } from '../exceptions/usuario-invalido.exception.js';
import { Email } from '../value-objects/email.vo.js';

export { RolUsuario } from '../constants/rol-usuario.js';

export interface CrearUsuarioProps {
  nombre: string;
  email: string;
  passwordHash: string;
  rol?: RolUsuario;
}

export interface ActualizarUsuarioProps {
  nombre?: string;
  email?: string;
  passwordHash?: string;
  rol?: RolUsuario;
}

export class Usuario {
  constructor(
    public readonly id: string | null,
    public nombre: string,
    public email: string,
    public passwordHash: string | null,
    public rol: RolUsuario,
  ) {
    this.nombre = this.textoRequerido(nombre, 'El nombre es obligatorio');
    this.email = this.emailValido(email);
    this.passwordHash = this.hashOpcional(passwordHash);
    this.rol = this.rolValido(rol);
  }

  static crear(props: CrearUsuarioProps): Usuario {
    if (!props.passwordHash?.trim()) {
      throw new UsuarioInvalidoException('La contraseña es obligatoria');
    }

    return new Usuario(
      null,
      props.nombre,
      props.email,
      props.passwordHash,
      props.rol ?? RolUsuario.USER,
    );
  }

  actualizar(cambios: ActualizarUsuarioProps): Usuario {
    return new Usuario(
      this.id,
      cambios.nombre !== undefined ? cambios.nombre : this.nombre,
      cambios.email !== undefined ? cambios.email : this.email,
      cambios.passwordHash !== undefined
        ? cambios.passwordHash
        : this.passwordHash,
      cambios.rol !== undefined ? cambios.rol : this.rol,
    );
  }

  private textoRequerido(
    valor: string | null | undefined,
    mensaje: string,
  ): string {
    if (typeof valor !== 'string' || valor.trim().length === 0) {
      throw new UsuarioInvalidoException(mensaje);
    }

    return valor.trim();
  }

  private emailValido(valor: string | null | undefined): string {
    return Email.crear(valor).valor;
  }

  private hashOpcional(valor: string | null | undefined): string | null {
    if (valor === null || valor === undefined) {
      return null;
    }

    if (typeof valor !== 'string' || valor.trim().length === 0) {
      throw new UsuarioInvalidoException('La contraseña es obligatoria');
    }

    return valor;
  }

  private rolValido(valor: RolUsuario | null | undefined): RolUsuario {
    if (!ROLES_USUARIO.includes(valor as RolUsuario)) {
      throw new UsuarioInvalidoException(
        `El rol "${String(valor)}" no es válido`,
      );
    }

    return valor as RolUsuario;
  }
}
