import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useNavigate, useParams } from "react-router-dom";
import { useMutation, useQuery } from "@apollo/client";
import { CREATE_PERSONA, UPDATE_PERSONA, GET_PERSONA, GET_PERSONAS } from "../graphql/persona";

const schema = yup.object({
  nombres: yup.string().required("Nombres requeridos"),
  apellidos: yup.string().required("Apellidos requeridos"),
  email: yup
    .string()
    .email("Email inválido")
    .nullable()
    .transform(v => v === "" ? null : v),
  fechanac: yup
    .string()
    .nullable()
    .transform(v => v === "" ? null : v),
  telefono: yup
    .string()
    .nullable()
    .transform(v => v === "" ? null : v),
  direccion: yup
    .string()
    .nullable()
    .transform(v => v === "" ? null : v),
  genero: yup
    .string()
    .nullable()
    .transform(v => v === "" ? null : v),
});

type FormValues = {
  nombres: string;
  apellidos: string;
  fechanac?: string | null;
  email?: string | null;
  telefono?: string | null;
  direccion?: string | null;
  genero?: string | null;
};

export default function PersonaForm() {
  const { id } = useParams();
  const nav = useNavigate();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>({
    resolver: yupResolver(schema),
  });

  const { data, loading: loadingData } = useQuery(GET_PERSONA, { 
    variables: { idpersona: id ? parseInt(id) : 0 }, 
    skip: !id,
    fetchPolicy: "network-only"
  });

  const [createPersona, { loading: creating }] = useMutation(CREATE_PERSONA, {
    refetchQueries: [{ query: GET_PERSONAS, variables: { limit: 100 } }],
    awaitRefetchQueries: true,
  });

  const [updatePersona, { loading: updating }] = useMutation(UPDATE_PERSONA, {
    refetchQueries: [{ query: GET_PERSONAS, variables: { limit: 100 } }],
    awaitRefetchQueries: true,
  });

  useEffect(() => {
    if (data?.persona) {
      const { nombres, apellidos, fechanac, email, telefono, direccion, genero } = data.persona;
      reset({ nombres, apellidos, fechanac, email, telefono, direccion, genero });
    }
  }, [data, reset]);

  const onSubmit = async (values: FormValues) => {
    try {
      if (id) {
        const { data: resultData, errors: gqlErrors } = await updatePersona({ 
          variables: { 
            idpersona: parseInt(id), 
            nombres: values.nombres,
            apellidos: values.apellidos,
            fechanac: values.fechanac || null,
            email: values.email || null,
            telefono: values.telefono || null,
            direccion: values.direccion || null,
            genero: values.genero || null,
          } 
        });

        if (gqlErrors) {
          alert("Error GraphQL: " + gqlErrors.map(e => e.message).join(", "));
          return;
        }

        if (resultData?.updatePersona?.ok) {
          alert("✅ Persona actualizada correctamente");
          nav("/");
        } else {
          alert("❌ Error: " + (resultData?.updatePersona?.message || "Error desconocido"));
        }
      } else {
        const { data: resultData, errors: gqlErrors } = await createPersona({ 
          variables: {
            nombres: values.nombres,
            apellidos: values.apellidos,
            fechanac: values.fechanac || null,
            email: values.email || null,
            telefono: values.telefono || null,
            direccion: values.direccion || null,
            genero: values.genero || null,
          }
        });

        if (gqlErrors) {
          alert("Error GraphQL: " + gqlErrors.map(e => e.message).join(", "));
          return;
        }

        if (resultData?.createPersona?.ok) {
          alert("✅ Persona creada correctamente");
          nav("/");
        } else {
          alert("❌ Error: " + (resultData?.createPersona?.message || "Error desconocido"));
        }
      }
    } catch (err) {
      if (err instanceof Error) {
        alert("❌ Error: " + err.message);
      }
    }
  };

  const isLoading = creating || updating || loadingData;

  if (loadingData) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-yellow-400 mx-auto"></div>
          <p className="mt-4 text-white text-lg font-semibold">Cargando datos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-2xl p-6 mb-6 border-t-4 border-yellow-400">
          <div className="flex items-center gap-3">
            <button
              onClick={() => nav(-1)}
              className="text-blue-900 hover:text-red-700 transition"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </button>
            <div className="w-10 h-10 bg-gradient-to-br from-blue-900 to-red-700 rounded-full flex items-center justify-center text-white font-bold text-sm">
              UA
            </div>
            <h1 className="text-3xl font-bold text-blue-900">
              {id ? '✏️ Editar Persona' : '➕ Nueva Persona'}
            </h1>
          </div>
        </div>

        {/* Formulario */}
        <div className="bg-white rounded-xl shadow-2xl p-8 border-t-4 border-red-600">
          {isLoading && (
            <div className="mb-4 bg-yellow-50 border-2 border-yellow-400 rounded-lg p-4 flex items-center gap-3">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-red-600"></div>
              <span className="text-blue-900 font-semibold">
                {creating ? 'Creando...' : updating ? 'Actualizando...' : 'Cargando...'}
              </span>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Nombres y Apellidos */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-blue-900 mb-2">
                  Nombres <span className="text-red-600">*</span>
                </label>
                <input
                  {...register("nombres")}
                  disabled={isLoading}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-blue-900 transition disabled:bg-gray-100 disabled:cursor-not-allowed"
                  placeholder="Ingrese nombres"
                />
                {errors.nombres && (
                  <p className="mt-1 text-sm text-red-600 flex items-center gap-1 font-medium">
                    <span>⚠️</span> {errors.nombres.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-bold text-blue-900 mb-2">
                  Apellidos <span className="text-red-600">*</span>
                </label>
                <input
                  {...register("apellidos")}
                  disabled={isLoading}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-blue-900 transition disabled:bg-gray-100 disabled:cursor-not-allowed"
                  placeholder="Ingrese apellidos"
                />
                {errors.apellidos && (
                  <p className="mt-1 text-sm text-red-600 flex items-center gap-1 font-medium">
                    <span>⚠️</span> {errors.apellidos.message}
                  </p>
                )}
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-bold text-blue-900 mb-2">
                Email
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  📧
                </span>
                <input
                  type="email"
                  {...register("email")}
                  disabled={isLoading}
                  className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-blue-900 transition disabled:bg-gray-100 disabled:cursor-not-allowed"
                  placeholder="ejemplo@email.com"
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-sm text-red-600 flex items-center gap-1 font-medium">
                  <span>⚠️</span> {errors.email.message}
                </p>
              )}
            </div>

            {/* Teléfono y Fecha de Nacimiento */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-blue-900 mb-2">
                  Teléfono
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                    📱
                  </span>
                  <input
                    {...register("telefono")}
                    disabled={isLoading}
                    className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-blue-900 transition disabled:bg-gray-100 disabled:cursor-not-allowed"
                    placeholder="72123456"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-blue-900 mb-2">
                  Fecha de Nacimiento
                </label>
                <div className="relative">
                  <input
                    type="date"
                    {...register("fechanac")}
                    disabled={isLoading}
                    max={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-blue-900 transition disabled:bg-gray-100 disabled:cursor-not-allowed"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                    📅
                  </span>
                </div>
                <p className="mt-1 text-xs text-gray-500">
                  📝 Ejemplo: 12/05/2001
                </p>
              </div>
            </div>

            {/* Dirección */}
            <div>
              <label className="block text-sm font-bold text-blue-900 mb-2">
                Dirección
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  📍
                </span>
                <input
                  {...register("direccion")}
                  disabled={isLoading}
                  className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-blue-900 transition disabled:bg-gray-100 disabled:cursor-not-allowed"
                  placeholder="Av. Principal #123"
                />
              </div>
            </div>

            {/* Género */}
            <div>
              <label className="block text-sm font-bold text-blue-900 mb-2">
                Género
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  ⚧️
                </span>
                <select
                  {...register("genero")}
                  disabled={isLoading}
                  className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-blue-900 transition disabled:bg-gray-100 disabled:cursor-not-allowed appearance-none"
                >
                  <option value="">-- Seleccionar --</option>
                  <option value="M">👨 Masculino</option>
                  <option value="F">👩 Femenino</option>
                  <option value="X">🧑 No especificado</option>
                </select>
                <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                  ▼
                </span>
              </div>
            </div>

            {/* Botones */}
            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                disabled={isLoading}
                className="flex-1 bg-gradient-to-r from-red-600 to-red-700 text-white py-3 px-6 rounded-lg hover:from-red-700 hover:to-red-800 transition-all shadow-lg hover:shadow-xl font-bold text-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    {id ? 'Actualizando...' : 'Creando...'}
                  </span>
                ) : (
                  id ? '💾 Actualizar' : '➕ Crear'
                )}
              </button>
              <button
                type="button"
                onClick={() => nav(-1)}
                disabled={isLoading}
                className="flex-1 bg-gray-300 text-gray-700 py-3 px-6 rounded-lg hover:bg-gray-400 transition-all shadow-md font-bold text-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                ❌ Cancelar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}