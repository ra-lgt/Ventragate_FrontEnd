"use client";

import React , { type ReactNode } from "react";
import { ToastContainer, toast, type ToastOptions } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

interface ToastProviderProps {
  children: ReactNode;
}

// Base default options
const baseToastOptions: ToastOptions = {
  position: "top-right",
  autoClose: 3000,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
};

export const ToastProvider: React.FC<ToastProviderProps> = ({ children }) => {

  return (
    <>
      {children}
      <ToastContainer  />
    </>
  );
};

// Helper functions that respect theme dynamically
export const toastSuccess = (message: string, options?: ToastOptions) => {
  toast.success(message, { ...baseToastOptions, ...options });
};

export const toastError = (message: string, options?: ToastOptions) => {
  toast.error(message, { ...baseToastOptions, ...options });
};

export const toastInfo = (message: string, options?: ToastOptions) => {
  toast.info(message, { ...baseToastOptions, ...options });
};

export const toastWarning = (message: string, options?: ToastOptions) => {
  toast.warn(message, { ...baseToastOptions, ...options });
};