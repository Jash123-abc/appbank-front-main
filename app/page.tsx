// app/page.tsx
import FormularioTareas from "./components/FormularioTareas";
import { Tarea } from "../types"; // Importamos nuestro tipo

// Le decimos a la función que devolverá una promesa con un array de Tareas
async function getTareas(): Promise<Tarea[]> {
  try {
    const res = await fetch('http://localhost:5119/api/tareas', { cache: 'no-store' });
    if (!res.ok) return [];
    return res.json();
  } catch (error) {
    console.error("Error: No se pudo conectar con la API. ¿Está el backend corriendo?", error);
    return [];
  }
}

export default async function HomePage() {
  const tareas: Tarea[] = await getTareas(); // Definimos el tipo de 'tareas'

  return (
    <main style={{ fontFamily: 'sans-serif', maxWidth: '600px', margin: 'auto' }}>
      <h1>Lista de Tareas (con TypeScript)</h1>
      <p>Proyecto Full-Stack con Next.js y C# .NET</p>
      
      <FormularioTareas />

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {tareas.map((tarea) => ( // TypeScript ya sabe que 'tarea' es de tipo Tarea
          <li key={tarea.id} style={{ background: '#f0f0f0', margin: '8px 0', padding: '12px', borderRadius: '4px', color: '#333' }}>
            {tarea.titulo}
          </li>
        ))}
      </ul>
    </main>
  );
}