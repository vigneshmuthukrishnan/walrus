import { useEffect } from 'react';
import { company } from '../data/companyData.js';

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${company.name}` : company.name;
  }, [title]);
}
