import React, { createContext, useContext } from 'react';

const AccessibilityContext = createContext({ isHighContrast: false, fontSizeMultiplier: 1 });

export const AccessibilityProvider = ({ children }: { children: React.ReactNode }) => {
  return <AccessibilityContext.Provider value={{ isHighContrast: false, fontSizeMultiplier: 1 }}>{children}</AccessibilityContext.Provider>;
};

export const useAccessibilityContext = () => useContext(AccessibilityContext);
