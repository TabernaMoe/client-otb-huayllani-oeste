import { api } from '../../../services/api';

export class TipoAccionServices {
  static async getAll(params = {}) {
    const { data } = await api.get('/admin/acciones/agua/tipo-accion', {
      params,
    });
    return data;
  }

  static async create(payload) {
    const { data } = await api.post(
      '/admin/acciones/agua/tipo-accion',
      payload,
    );
    return data;
  }

  static async update(id, payload) {
    const { data } = await api.put(
      `/admin/acciones/agua/tipo-accion/${id}`,
      payload,
    );
    return data;
  }
}
