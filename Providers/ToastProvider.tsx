import Toast from '@/components/Toaster';
import React, { createContext, useContext, useState } from 'react';
import { StyleSheet, View } from 'react-native';

type ToastType = 'success' | 'error' | 'info';

type ToastData = {
  title: string;
  message: string;
  type: ToastType;
};

type ContextType = {
  showToast: (title: string, message: string, type?: ToastType) => void;
};

const ToastContext = createContext<ContextType | null>(null);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast must be used inside ToastProvider');
  return context;
};

export const ToastProvider = ({ children }: any) => {
  const [toast, setToast] = useState<ToastData | null>(null);

  const showToast = (
    title: string,
    message: string,
    type: ToastType = 'info'
  ) => {
    setToast({ title, message, type });

    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      {/* FULL SCREEN OVERLAY */}
      {toast && (
        <View pointerEvents="none" style={styles.overlay}>
          <Toast {...toast} />
        </View>
      )}
    </ToastContext.Provider>
  );
};

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject, 
    justifyContent: 'flex-end',       
    alignItems: 'center',
    paddingBottom: 50,
    zIndex: 999,
  },
});

export default ToastProvider;

