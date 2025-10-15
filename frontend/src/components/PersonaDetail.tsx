import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@apollo/client";
import { GET_PERSONA } from "../graphql/persona";

export default function PersonaDetail() {
  const { id } = useParams();
  const nav = useNavigate();
  const { data, loading, error } = useQuery(GET_PERSONA, { 
    variables: { idpersona: id ? parseInt(id) : 0 }, 
    skip: !id,
    fetchPolicy: "network-only"
  });

  if (!id) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-2xl p-8 text-center border-t-4 border-red-600">
          <p className="text-red-600 text-xl font-bold">❌ ID inválido</p>
          <button
            onClick={() => nav("/")}
            className="mt-4 bg-gradient-to-r from-blue-900 to-blue-800 text-white px-6 py-2 rounded-lg hover:from-blue-800 hover:to-blue-700 transition shadow-lg"
          >
            Volver al inicio
          </button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-yellow-400 mx-auto"></div>
          <p className="mt-4 text-white text-lg font-semibold">Cargando detalles...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-2xl p-8 text-center max-w-md border-t-4 border-red-600">
          <p className="text-red-600 text-xl font-bold mb-4">⚠️ Error al cargar datos</p>
          <p className="text-gray-600 mb-4">{error.message}</p>
          <button
            onClick={() => nav(-1)}
            className="bg-gradient-to-r from-blue-900 to-blue-800 text-white px-6 py-2 rounded-lg hover:from-blue-800 hover:to-blue-700 transition shadow-lg"
          >
            Volver
          </button>
        </div>
      </div>
    );
  }

  const p = data?.persona;

  if (!p) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-2xl p-8 text-center border-t-4 border-yellow-400">
          <p className="text-blue-900 text-xl font-bold">🔍 Persona no encontrada</p>
          <button
            onClick={() => nav("/")}
            className="mt-4 bg-gradient-to-r from-blue-900 to-blue-800 text-white px-6 py-2 rounded-lg hover:from-blue-800 hover:to-blue-700 transition shadow-lg"
          >
            Volver al inicio
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-2xl p-6 mb-6 border-t-4 border-yellow-400">
          <div className="flex items-center justify-between">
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
                👤 Detalles de Persona
              </h1>
            </div>
            <button
              onClick={() => nav(`/edit/${p.idpersona}`)}
              className="bg-yellow-500 text-white px-6 py-2 rounded-lg hover:bg-yellow-600 transition-all shadow-lg hover:shadow-xl font-bold"
            >
              ✏️ Editar
            </button>
          </div>
        </div>

{/* Card de información */}
<div className="bg-white rounded-xl shadow-2xl overflow-hidden border-t-4 border-red-600">
  
  {/* Avatar */}
  <div className="px-8 pt-8">
    <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center text-6xl shadow-2xl border-4 border-yellow-400">
      {p.genero === 'M' ? '👨' : p.genero === 'F' ? '👩' : '🧑'}
    </div>
  </div>

          {/* Información */}
          <div className="px-8 py-6">
            <h2 className="text-3xl font-bold text-blue-900 mb-2">
              {p.nombres} {p.apellidos}
            </h2>
            <p className="text-gray-500 mb-2 font-semibold">ID: {p.idpersona}</p>
            <p className="text-xs text-gray-400 mb-6">Universidad Autónoma Gabriel René Moreno</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Email */}
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border-l-4 border-blue-900 shadow-md">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-900 rounded-full flex items-center justify-center text-xl">
                    📧
                  </div>
                  <div>
                    <p className="text-xs text-blue-900 font-bold uppercase tracking-wide">Email</p>
                    <p className="text-gray-800 font-semibold">
                      {p.email || <span className="text-gray-400">No especificado</span>}
                    </p>
                  </div>
                </div>
              </div>

              {/* Teléfono */}
              <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-lg p-4 border-l-4 border-yellow-500 shadow-md">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center text-xl">
                    📱
                  </div>
                  <div>
                    <p className="text-xs text-yellow-700 font-bold uppercase tracking-wide">Teléfono</p>
                    <p className="text-gray-800 font-semibold">
                      {p.telefono || <span className="text-gray-400">No especificado</span>}
                    </p>
                  </div>
                </div>
              </div>

              {/* Fecha de Nacimiento */}
              <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-lg p-4 border-l-4 border-red-600 shadow-md">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center text-xl">
                    🎂
                  </div>
                  <div>
                    <p className="text-xs text-red-700 font-bold uppercase tracking-wide">Fecha de Nacimiento</p>
                    <p className="text-gray-800 font-semibold">
                      {p.fechanac || <span className="text-gray-400">No especificado</span>}
                    </p>
                  </div>
                </div>
              </div>

              {/* Género */}
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4 border-l-4 border-purple-600 shadow-md">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center text-xl">
                    ⚧️
                  </div>
                  <div>
                    <p className="text-xs text-purple-700 font-bold uppercase tracking-wide">Género</p>
                    <p className="text-gray-800 font-semibold">
                      {p.genero === 'M' ? 'Masculino' : p.genero === 'F' ? 'Femenino' : p.genero === 'X' ? 'No especificado' : <span className="text-gray-400">No especificado</span>}
                    </p>
                  </div>
                </div>
              </div>

              {/* Dirección */}
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 md:col-span-2 border-l-4 border-green-600 shadow-md">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center text-xl">
                    📍
                  </div>
                  <div>
                    <p className="text-xs text-green-700 font-bold uppercase tracking-wide">Dirección</p>
                    <p className="text-gray-800 font-semibold">
                      {p.direccion || <span className="text-gray-400">No especificado</span>}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Botones de acción */}
            <div className="flex gap-4 mt-8">
              <button
                onClick={() => nav(`/edit/${p.idpersona}`)}
                className="flex-1 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white py-3 rounded-lg hover:from-yellow-600 hover:to-yellow-700 transition-all shadow-lg hover:shadow-xl font-bold"
              >
                ✏️ Editar Persona
              </button>
              <button
                onClick={() => nav("/")}
                className="flex-1 bg-gradient-to-r from-blue-900 to-blue-800 text-white py-3 rounded-lg hover:from-blue-800 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl font-bold"
              >
                📋 Ver Todas
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}