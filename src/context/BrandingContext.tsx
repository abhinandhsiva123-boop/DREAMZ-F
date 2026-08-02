import React, { createContext, useContext, useState, useEffect } from 'react';
import { CompanyBranding } from '../types';
import logoSvg from '../assets/logo.svg';

interface BrandingContextType {
  branding: CompanyBranding;
  updateBranding: (newBranding: Partial<CompanyBranding>) => void;
  resetBranding: () => void;
}

const DEFAULT_BRANDING: CompanyBranding = {
  logoUrl: logoSvg,
  name: 'DREAMZ.',
  tagline: 'FABRICS & GARMENTS',
  logoIcon: 'Crown'
};


const BrandingContext = createContext<BrandingContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'dreamz_company_branding_v2';

export const BrandingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [branding, setBranding] = useState<CompanyBranding>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to parse saved branding from localStorage:', e);
    }
    return DEFAULT_BRANDING;
  });

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(branding));
    } catch (e) {
      console.error('Failed to save branding to localStorage:', e);
    }
  }, [branding]);

  const updateBranding = (newBranding: Partial<CompanyBranding>) => {
    setBranding((prev) => ({ ...prev, ...newBranding }));
  };

  const resetBranding = () => {
    setBranding(DEFAULT_BRANDING);
  };

  return (
    <BrandingContext.Provider
      value={{
        branding,
        updateBranding,
        resetBranding,
      }}
    >
      {children}
    </BrandingContext.Provider>
  );
};

export const useBranding = () => {
  const context = useContext(BrandingContext);
  if (!context) {
    throw new Error('useBranding must be used within a BrandingProvider');
  }
  return context;
};
