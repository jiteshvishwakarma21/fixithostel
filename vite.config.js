import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base lets the same build run on Netlify, Vercel or a GitHub Pages sub-folder.
export default defineConfig({ base: './', plugins: [react()] })
