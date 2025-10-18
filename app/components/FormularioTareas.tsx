// app/components/FormularioTareas.tsx
'use client';

import { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';

export default function FormularioTareas() {
  // Le decimos a useState que manejará un string
  const [titulo, setTitulo] = useState<string>('');
  const router = useRouter();

  // Tipamos el evento del formulario
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!titulo.trim()) return; // Evita crear tareas vacías
    
    await axios.post('http://localhost:5119/api/tareas', { titulo: titulo, completada: false });
    setTitulo('');
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
      <input
        type="text"
        value={titulo}
        // Tipamos el evento del input
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTitulo(e.target.value)}
        placeholder="Nueva tarea..."
        style={{ flexGrow: 1, padding: '8px' }}
      />
      <button type="submit" style={{ padding: '8px 16px' }}>Agregar</button>
    </form>
  );
}