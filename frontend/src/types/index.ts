export interface Persona {
  idpersona: number;
  nombres: string;
  apellidos: string;
  fechanac?: string | null;
  email?: string | null;
  telefono?: string | null;
  direccion?: string | null;
  genero?: string | null;
}