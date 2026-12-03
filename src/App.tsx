import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Entrar } from '@/pages/entrar/Entrar'
import { StyleGuide } from '@/pages/StyleGuide'
import { routesV3 } from '@/versions/v3-conversa/routes'

/** Sistema ANA — Versão C (Conversa primeiro). */
export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route index element={<Navigate to="/entrar" replace />} />
        <Route path="entrar" element={<Entrar />} />
        <Route path="estilo" element={<StyleGuide />} />
        {routesV3}
      </Routes>
    </BrowserRouter>
  )
}
