import React, { useState, useEffect } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, AreaChart, Area
} from 'recharts';
// Importación de la URL base
import { ApiWebURL } from "../utils/Index";

function PanelControl() {
  const [resumen, setResumen] = useState(null);
  const [topSalidas, setTopSalidas] = useState([]);
  const [alertas, setAlertas] = useState([]);
  const [tendencia, setTendencia] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Usamos ApiWebURL para construir las rutas
        const [resRes, resTop, resAle, resTen] = await Promise.all([
          fetch(`${ApiWebURL}/inventarios/dashboard/resumen`),
          fetch(`${ApiWebURL}/inventarios/dashboard/top-salidas`),
          fetch(`${ApiWebURL}/inventarios/dashboard/alertas`),
          fetch(`${ApiWebURL}/inventarios/dashboard/tendencia`)
        ]);

        // Procesamiento de datos de tendencia
        const dataTen = await resTen.json();
        const tendenciaFormateada = dataTen.map(item => ({
          ...item,
          fechaLabel: new Date(item.fecha).toLocaleDateString('es-ES', { day: '2-digit', month: 'short' }),
          entradas: parseInt(item.entradas),
          salidas: parseInt(item.salidas)
        }));

        setResumen(await resRes.json());
        setTopSalidas(await resTop.json());
        setAlertas(await resAle.json());
        setTendencia(tendenciaFormateada);
        setLoading(false);
      } catch (error) {
        console.error("Error al cargar datos del Dashboard:", error);
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) return <div className="p-8 text-center font-bold text-slate-600">Sincronizando con el servidor...</div>;

  const cards = [
    { titulo: 'Total Materiales', valor: resumen?.total_materiales, desc: 'Registrados' },
    { titulo: 'Stock Total', valor: resumen?.stock_total_unidades, desc: 'Unidades Físicas' },
    { titulo: 'Movimientos Hoy', valor: resumen?.movimientos_hoy, desc: 'Operaciones' },
    { titulo: 'Críticos', valor: resumen?.materiales_criticos, desc: 'Bajo Mínimo', color: 'text-red-600' },
  ];

  return (
    <div className="p-6 bg-slate-50 min-h-screen">
      {/* Cards Superiores */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {cards.map((card, idx) => (
          <div key={idx} className="bg-white border border-slate-200 p-5 shadow-sm rounded-xl">
            <p className="text-slate-500 text-xs font-bold uppercase mb-1">{card.titulo}</p>
            <h3 className={`text-2xl font-black ${card.color || 'text-slate-800'}`}>{card.valor}</h3>
            <p className="text-slate-400 text-[10px]">{card.desc}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Gráfico de Tendencia */}
        <div className="xl:col-span-2 bg-white border border-slate-200 p-6 shadow-sm rounded-xl">
          <h5 className="text-lg font-bold mb-6 text-slate-700">Flujo de Inventario (Entradas vs Salidas)</h5>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={tendencia}>
              <defs>
                <linearGradient id="colorEnt" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorSal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#EF4444" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="fechaLabel" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none' }} />
              <Area type="monotone" dataKey="entradas" stroke="#10B981" fill="url(#colorEnt)" strokeWidth={3} />
              <Area type="monotone" dataKey="salidas" stroke="#EF4444" fill="url(#colorSal)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Panel de Alertas */}
        <div className="bg-white border border-slate-200 p-6 shadow-sm rounded-xl">
          <h5 className="text-lg font-bold mb-4 text-slate-700">Alertas de Stock</h5>
          <div className="space-y-3">
            {alertas.slice(0, 5).map((alerta, i) => (
              <div key={i} className="p-3 border-l-4 border-red-500 bg-red-50 rounded-r-lg">
                <p className="text-xs font-mono text-red-600 font-bold">{alerta.codigo_sku}</p>
                <p className="text-sm font-bold text-slate-800 truncate">{alerta.material}</p>
                <div className="flex justify-between text-[11px] mt-2">
                  <span>Stock: <b className="text-red-600">{alerta.stock_disponible}</b></span>
                  <span>Mínimo: {alerta.stock_minimo_alerta}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tabla Top Salidas */}
        <div className="xl:col-span-3 bg-white border border-slate-200 p-6 shadow-sm rounded-xl">
          <h5 className="text-lg font-bold mb-4 text-slate-700">Ranking de Materiales con Mayor Salida</h5>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] tracking-widest font-black">
                <tr>
                  <th className="px-6 py-4">SKU</th>
                  <th className="px-6 py-4">Descripción del Material</th>
                  <th className="px-6 py-4 text-right">Cant. Salidas</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {topSalidas.map((item, i) => (
                  <tr key={i} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-6 py-4 font-mono text-blue-600 font-medium">{item.codigo_sku}</td>
                    <td className="px-6 py-4 text-slate-700 font-semibold">{item.material}</td>
                    <td className="px-6 py-4 text-right">
                      <span className="bg-blue-100 text-blue-700 py-1 px-3 rounded-full font-bold">
                        {item.total_salidas}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PanelControl;