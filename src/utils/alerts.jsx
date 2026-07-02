import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';

const MySwal = withReactContent(Swal);

const tailwindConfig = {
  buttonsStyling: false,
  customClass: {
    popup: 'rounded-[2.5rem] p-10 border border-slate-100 shadow-2xl bg-white font-sans',
    title: 'text-2xl font-black text-slate-800 tracking-tight mb-2 uppercase',
    htmlContainer: 'text-slate-500 font-bold text-sm leading-relaxed',
    confirmButton: 'bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] transition-all shadow-lg shadow-blue-200 mx-2 active:scale-95',
    cancelButton: 'bg-slate-100 hover:bg-slate-200 text-slate-500 px-10 py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] transition-all mx-2 active:scale-95',
    loader: 'border-blue-600'
  }
};

export const alerts = {
  success: (title, text = '') => {
    return MySwal.fire({
      ...tailwindConfig,
      icon: 'success',
      iconColor: '#2563eb',
      title,
      text,
      timer: 2500,
      showConfirmButton: false
    });
  },
  confirm: async (title, text) => {
    const result = await MySwal.fire({
      ...tailwindConfig,
      icon: 'warning',
      iconColor: '#f59e0b',
      title,
      text,
      showCancelButton: true,
      confirmButtonText: 'Confirmar',
      cancelButtonText: 'Cancelar',
      reverseButtons: true
    });
    return result.isConfirmed;
  },
  loading: (title = 'Procesando...') => {
    MySwal.fire({
      ...tailwindConfig,
      title,
      allowOutsideClick: false,
      showConfirmButton: false,
      didOpen: () => { MySwal.showLoading(); }
    });
  },
  error: (title, text) => {
    MySwal.fire({
      ...tailwindConfig,
      icon: 'error',
      iconColor: '#ef4444',
      title,
      text
    });
  }
};