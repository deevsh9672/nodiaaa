import React from "react";

export function WhatsAppIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.197 1.451 4.811 1.452 5.518 0 10.006-4.484 10.009-10.001.002-2.673-1.039-5.187-2.932-7.081-1.895-1.895-4.41-2.937-7.087-2.938-5.52.001-10.007 4.485-10.01 10.003-.001 1.737.476 3.428 1.38 4.927l-.994 3.635 3.712-.973zm10.702-7.08c-.273-.137-1.62-.8-1.871-.892-.253-.093-.437-.137-.62.137-.183.273-.709.892-.868 1.077-.16.183-.319.205-.592.068-.273-.137-1.155-.426-2.2-1.358-.813-.726-1.361-1.623-1.52-1.9-.16-.272-.017-.42.12-.557.123-.122.273-.319.41-.478.137-.16.183-.273.273-.456.09-.183.046-.342-.023-.478-.068-.137-.62-1.492-.849-2.046-.224-.54-.449-.467-.62-.476-.16-.008-.342-.01-.525-.01-.183 0-.479.068-.73.342-.253.273-.962.94-.962 2.294 0 1.354.984 2.66 1.1 2.819.117.16 1.936 2.956 4.691 4.148.654.282 1.166.45 1.564.577.659.21 1.258.18 1.731.11.528-.078 1.62-.662 1.849-1.299.228-.637.228-1.186.16-1.298-.069-.113-.253-.18-.527-.317z" />
    </svg>
  );
}

export function BagIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

export function SearchIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

export function EyeIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export function HomeIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}

export function MapPinIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}
