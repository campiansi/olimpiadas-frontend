import React, { useState, useEffect } from "react";
import { ApiWebURL } from "../../utils/Index";
import { useAuth } from "../../context/AuthContext";

const MovimientoForm = ({ onSuccess, closeModal }) => {
  // Obtenemos el usuario del contexto. 
  // Nota: user puede ser null inicialmente mientras carga la sesión.
  const { user } = useAuth();

  const [busqueda, setBusqueda] = useState("");
  const [productosFiltrados, setProductosFiltrados] = useState([]);
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    id_producto: "",
    tipo_movimiento: "ENTRADA",
    cantidad: "",
    motivo: ""
  });

  /* =========================
      BUSCAR PRODUCTOS (Debounce)
  ========================= */
  useEffect(() => {
    // Si ya seleccionamos un producto o la búsqueda es corta, limpiamos sugerencias
    if (busqueda.trim().length < 2 || productoSeleccionado) {
      setProductosFiltrados([]);
      return;
    }

    const buscarSugerencias = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `${ApiWebURL}/api/inventarios/buscar?term=${encodeURIComponent(busqueda)}`
        );

        if (res.ok) {
          const data = await res.json();
          setProductosFiltrados(Array.isArray(data) ? data : []);
        }
      } catch (error) {
        console.error("Error buscando productos:", error);
      } finally {
        setLoading(false);
      }
    };

    const timeoutId = setTimeout(buscarSugerencias, 400);
    return () => clearTimeout(timeoutId);
  }, [busqueda, productoSeleccionado]);

  /* =========================
      ACCIONES DEL FORMULARIO
  ========================= */
  const seleccionarProducto = (prod) => {
    setProductoSeleccionado(prod);
    setForm((prev) => ({
      ...prev,
      id_producto: prod.id_producto
    }));
    setBusqueda(prod.nombre);
    setProductosFiltrados([]);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  /* =========================
      ENVIAR FORMULARIO
  ========================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validamos que el usuario del contexto exista
    const idUsuarioActivo = user?.id_usuario;

    if (!idUsuarioActivo) {
      alert("❌ Error: Sesión no válida. Por favor, reincie sesión.");
      return;
    }

    if (!productoSeleccionado) {
      alert("⚠️ Por favor, seleccione un producto de la lista.");
      return;
    }

    const dataToSend = {
      id_producto: Number(form.id_producto),
      id_usuario: Number(idUsuarioActivo),
      tipo_movimiento: form.tipo_movimiento,
      cantidad: Number(form.cantidad),
      motivo: form.motivo || "Movimiento de almacén"
    };

    try {
      const response = await fetch(`${ApiWebURL}/api/inventarios/movimientos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dataToSend)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Error al registrar movimiento");
      }

      alert("✅ Movimiento registrado con éxito");
      onSuccess();
      closeModal();
    } catch (error) {
      console.error("Error en submit:", error);
      alert("⚠️ " + error.message);
    }
  };

  // Si el usuario no ha cargado, mostramos un estado de carga simple
  if (!user) return <div className="p-4 text-center">Cargando sesión...</div>;

  return (
    <form onSubmit={handleSubmit} className="p-4 space-y-4 bg-white rounded-xl shadow-inner">
      <h3 className="text-lg font-bold text-slate-800 border-b pb-2">
        Registrar Movimiento
      </h3>

      {/* BUSCADOR */}
      <div className="relative">
        <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">
          Producto (Nombre o SKU)
        </label>
        <input
          type="text"
          className="w-full border-2 border-gray-100 p-2.5 rounded-lg focus:border-blue-500 outline-none"
          placeholder="Buscar producto..."
          value={busqueda}
          onChange={(e) => {
            setBusqueda(e.target.value);
            if (productoSeleccionado) setProductoSeleccionado(null);
          }}
          required
          autoComplete="off"
        />

        {loading && (
          <span className="absolute right-3 top-9 animate-spin text-blue-500">⌛</span>
        )}

        {productosFiltrados.length > 0 && (
          <div className="absolute z-50 w-full bg-white border border-gray-200 mt-1 rounded-lg shadow-2xl max-h-56 overflow-y-auto">
            {productosFiltrados.map((p) => (
              <div
                key={p.id_producto}
                onClick={() => seleccionarProducto(p)}
                className="p-3 hover:bg-blue-50 cursor-pointer border-b last:border-0"
              >
                <div className="flex justify-between items-center">
                  <p className="text-sm font-bold text-slate-700">{p.nombre}</p>
                  <span className="text-[10px] bg-gray-100 px-2 py-0.5 rounded text-gray-500">{p.codigo_sku}</span>
                </div>
                <p className="text-[10px] text-blue-600 font-medium mt-1">
                  Stock: {p.stock}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Operación</label>
          <select
            name="tipo_movimiento"
            value={form.tipo_movimiento}
            onChange={handleChange}
            className="w-full border-2 border-gray-100 p-2.5 rounded-lg bg-white"
          >
            <option value="ENTRADA">Entrada (+)</option>
            <option value="SALIDA">Salida (-)</option>
            <option value="DEVOLUCION_BUENA">Dev. Óptima (+)</option>
            <option value="DEVOLUCION_MALA">Dev. Defectuosa (+)</option>
            <option value="MERMA_DEFECTUOSO">Merma/Baja (-)</option>
            <option value="AJUSTE">Ajuste Manual</option>
          </select>
        </div>

        <div>
          <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Cantidad</label>
          <input
            type="number"
            name="cantidad"
            min="1"
            value={form.cantidad}
            onChange={handleChange}
            required
            className="w-full border-2 border-gray-100 p-2.5 rounded-lg focus:border-blue-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Motivo / Referencia</label>
        <textarea
          name="motivo"
          rows="2"
          value={form.motivo}
          onChange={handleChange}
          className="w-full border-2 border-gray-100 p-2.5 rounded-lg resize-none focus:border-blue-500"
          placeholder="Ej: Ingreso por compra o ajuste de inventario"
        />
      </div>

      <button
        type="submit"
        disabled={!productoSeleccionado || loading}
        className={`w-full py-3 font-bold rounded-xl transition-all shadow-md ${
          !productoSeleccionado || loading
            ? "bg-gray-200 text-gray-400 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700 text-white active:scale-95"
        }`}
      >
        {loading ? "Procesando..." : "Confirmar Registro"}
      </button>
    </form>
  );
};

export default MovimientoForm;