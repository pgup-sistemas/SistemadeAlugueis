// Hook para consumir contratos da API real
import { useEffect, useState } from 'react';
import { getContracts } from '../../services/contractApi';

export function useContracts() {
  const [contracts, setContracts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchContracts() {
      setLoading(true);
      setError(null);
      try {
        const token = localStorage.getItem('token');
        const cs = await getContracts(token);
        setContracts(cs);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }
    fetchContracts();
  }, []);

  return { contracts, loading, error };
}
