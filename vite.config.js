// ============================================================
// FILE: vite.config.js
// PURPOSE: Vite build tool ka configuration
// PLUGINS:
//   - @vitejs/plugin-react → JSX transform + fast refresh
// ============================================================

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],  // React plugin — HMR aur JSX support
})
