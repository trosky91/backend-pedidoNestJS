export enum RolUsuario {
    ADMIN = 'ADMIN',
    USER = 'USER',
  }
  
  export class Usuario {
    constructor(
      public readonly id: string,
      public nombre: string,
      public email: string,
      public password: string,
      public rol: RolUsuario = RolUsuario.USER,
    ) {
      if (!nombre.trim()) {
        throw new Error('El nombre es obligatorio');
      }
  
      if (!email.trim()) {
        throw new Error('El correo electrónico es obligatorio');
      }
  
      if (!password.trim()) {
        throw new Error('La contraseña es obligatoria');
      }
    }
  }