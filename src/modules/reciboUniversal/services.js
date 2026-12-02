import { api } from '../../services/api';
import { toServiceError } from '../../services/error';

export class ReciboMadreSerivices {
  static async create({ payload }) {
    try {
      const response = await api.post('/admin/recibo-universal', payload);
      return response.data;
    } catch (e) {
      return toServiceError(e);
    }
  }

  static async getSelectAccion({ tipo_servicio, search = '' }) {
    try {
      const response = await api.get(
        '/admin/cobros-generales/cobros/select-accion',
        {
          params: {
            tipo_servicio,
            search,
          },
        },
      );
      return response.data;
    } catch (e) {
      return toServiceError(e);
    }
  }
  static async createCobro({ payload }) {
    try {
      const response = await api.post('/admin/cobro/crear-cobro', payload);
      return response.data;
    } catch (e) {
      return toServiceError(e);
    }
  }
}
