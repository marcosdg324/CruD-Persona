import { gql } from "@apollo/client";

export const GET_PERSONAS = gql`
  query GetPersonas($search: String, $limit: Int, $offset: Int) {
    personas(search: $search, limit: $limit, offset: $offset) {
      idpersona
      nombres
      apellidos
      fechanac
      email
      telefono
      direccion
      genero
    }
  }
`;

export const GET_PERSONA = gql`
  query GetPersona($idpersona: Int!) {
    persona(idpersona: $idpersona) {
      idpersona
      nombres
      apellidos
      fechanac
      email
      telefono
      direccion
      genero
    }
  }
`;

export const CREATE_PERSONA = gql`
  mutation CreatePersona(
    $nombres: String!
    $apellidos: String!
    $fechanac: Date
    $email: String
    $telefono: String
    $direccion: String
    $genero: String
  ) {
    createPersona(
      nombres: $nombres
      apellidos: $apellidos
      fechanac: $fechanac
      email: $email
      telefono: $telefono
      direccion: $direccion
      genero: $genero
    ) {
      ok
      message
      persona {
        idpersona
        nombres
        apellidos
        genero
      }
    }
  }
`;

export const UPDATE_PERSONA = gql`
  mutation UpdatePersona(
    $idpersona: Int!
    $nombres: String
    $apellidos: String
    $fechanac: Date
    $email: String
    $telefono: String
    $direccion: String
    $genero: String
  ) {
    updatePersona(
      idpersona: $idpersona
      nombres: $nombres
      apellidos: $apellidos
      fechanac: $fechanac
      email: $email
      telefono: $telefono
      direccion: $direccion
      genero: $genero
    ) {
      ok
      message
      persona {
        idpersona
        nombres
        apellidos
        genero
      }
    }
  }
`;

export const DELETE_PERSONA = gql`
  mutation DeletePersona($idpersona: Int!) {
    deletePersona(idpersona: $idpersona) {
      ok
      message
    }
  }
`;