import { useEffect, useState } from 'react';
import { hasDoc, loadDoc } from '../utilities/docs.ts';

export function useDoc(url: string | null | undefined) {
  const [state, setState] = useState<{ status: 'idle' | 'loading' | 'ready' | 'missing'; text: string }>({
    status: url ? 'loading' : 'idle',
    text: '',
  });
  useEffect(() => {
    let live = true;
    if (!url || !hasDoc(url)) {
      setState({ status: url ? 'missing' : 'idle', text: '' });
      return;
    }
    setState((s) => ({ ...s, status: 'loading' }));
    loadDoc(url)
      .then((text) => live && setState({ status: 'ready', text }))
      .catch(() => live && setState({ status: 'missing', text: '' }));
    return () => {
      live = false;
    };
  }, [url]);
  return state;
}
