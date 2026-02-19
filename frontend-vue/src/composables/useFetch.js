import { ref } from 'vue';
import api from '@/api';

export function useFetch(url) {
  const data = ref(null);
  const loading = ref(true);
  const error = ref(null);

  async function fetchData() {
    loading.value = true;
    error.value = null;

    try {
      const response = await api.get(url);
      data.value = response.data;
    } catch (err) {
      error.value = err.message || '데이터를 불러오는데 실패했습니다.';
    } finally {
      loading.value = false;
    }
  }

  return { data, loading, error, fetchData };
}
