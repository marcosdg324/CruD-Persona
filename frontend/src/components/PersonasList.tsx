import { useQuery, useMutation } from "@apollo/client";
import { GET_PERSONAS, DELETE_PERSONA } from "../graphql/persona";
import { useNavigate } from "react-router-dom";
import type { Persona } from "../types";

export default function PersonasList() {
  const { data, loading, error } = useQuery(GET_PERSONAS, { 
    variables: { limit: 100 },
    fetchPolicy: "network-only"
  });
  
  const [deletePersona, { loading: deleting }] = useMutation(DELETE_PERSONA);
  
  const nav = useNavigate();

  const personas: Persona[] = data?.personas || [];

  const onDelete = async (id: number) => {
    if (!window.confirm("¿Estás seguro de eliminar esta persona?")) return;
    
    try {
      const { data: resultData, errors } = await deletePersona({ 
        variables: { idpersona: Number(id) },
        refetchQueries: [
          { query: GET_PERSONAS, variables: { limit: 100 } }
        ],
        awaitRefetchQueries: true,
      });
      
      if (errors) {
        alert("Error GraphQL: " + errors.map(e => e.message).join(", "));
        return;
      }
      
      if (resultData?.deletePersona?.ok) {
        alert("✅ Persona eliminada correctamente");
      } else {
        alert("❌ Error: " + (resultData?.deletePersona?.message || "Error desconocido"));
      }
    } catch (err) {
      if (err instanceof Error) {
        alert("❌ Error al eliminar: " + err.message);
      }
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-yellow-400 mx-auto"></div>
          <p className="mt-4 text-white text-lg font-semibold">Cargando...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-red-900 via-red-800 to-red-900">
        <div className="text-center text-white max-w-md p-8 bg-white/10 backdrop-blur-sm rounded-xl">
          <p className="text-2xl font-bold mb-2">⚠️ Error de conexión</p>
          <p className="mb-4">{error.message}</p>
          <p className="text-gray-200">
            Verifica que el backend esté corriendo en{' '}
            <a href="http://127.0.0.1:8000/graphql/" className="text-yellow-400 underline" target="_blank" rel="noopener noreferrer">
              http://127.0.0.1:8000/graphql/
            </a>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header con logo UAGRM */}
        <div className="bg-white rounded-xl shadow-2xl p-6 mb-6 border-t-4 border-yellow-400">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-900 to-red-700 rounded-full flex items-center justify-center text-white font-bold text-xl">
                  UA
                </div>
                <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-900 to-red-700 bg-clip-text text-transparent">
                  📋 CRUD Personas
                </h1>
              </div>
              <p className="text-gray-600 mt-1 font-medium">
                Total: {personas.length} persona(s) registrada(s)
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Universidad Autónoma Gabriel René Moreno
              </p>
            </div>
            <button
              onClick={() => nav('/new')}
              className="bg-gradient-to-r from-red-600 to-red-700 text-white px-6 py-3 rounded-lg hover:from-red-700 hover:to-red-800 transition-all shadow-lg hover:shadow-xl font-semibold text-lg"
            >
              ➕ Nueva Persona
            </button>
          </div>
        </div>

        {/* Tabla */}
        <div className="bg-white rounded-xl shadow-2xl overflow-hidden border-t-4 border-yellow-400">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 text-white">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-bold">ID</th>
                  <th className="px-6 py-4 text-left text-sm font-bold">Nombres</th>
                  <th className="px-6 py-4 text-left text-sm font-bold">Apellidos</th>
                  <th className="px-6 py-4 text-left text-sm font-bold">Fecha Nac</th>
                  <th className="px-6 py-4 text-left text-sm font-bold">Género</th>
                  <th className="px-6 py-4 text-center text-sm font-bold">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {personas.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-16 text-center text-gray-500">
                      <div className="text-6xl mb-4">🔭</div>
                      <p className="text-xl font-medium text-blue-900">No hay personas registradas</p>
                      <p className="text-sm mt-2">Haz clic en "Nueva Persona" para agregar una</p>
                    </td>
                  </tr>
                ) : (
                  personas.map((p, index) => (
                    <tr
                      key={p.idpersona}
                      className={`border-b hover:bg-yellow-50 transition ${
                        index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                      }`}
                    >
                      <td className="px-6 py-4 text-sm font-bold text-blue-900">
                        {p.idpersona}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-800 font-semibold">
                        {p.nombres}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-800 font-semibold">
                        {p.apellidos}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700">
                        {p.fechanac ?? "-"}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700">
                        {p.genero ?? "-"}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2 justify-center flex-wrap">
                          <button
                            onClick={() => nav(`/view/${p.idpersona}`)}
                            className="bg-blue-900 text-white px-4 py-2 rounded-lg hover:bg-blue-800 transition text-sm font-medium shadow-md"
                          >
                            👁️ Ver
                          </button>
                          <button
                            onClick={() => nav(`/edit/${p.idpersona}`)}
                            className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition text-sm font-medium shadow-md"
                          >
                            ✏️ Editar
                          </button>
                          <button
                            onClick={() => onDelete(p.idpersona)}
                            disabled={deleting}
                            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition text-sm font-medium disabled:opacity-50 shadow-md"
                          >
                            🗑️ Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {deleting && (
          <div className="fixed bottom-4 right-4 bg-red-600 text-white px-6 py-3 rounded-lg shadow-2xl border-2 border-yellow-400">
            ⏳ Eliminando...
          </div>
        )}
      </div>
    </div>
  );
}