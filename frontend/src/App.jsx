import { useEffect, useState } from 'react'

export default function App() {
  const[lotes, setLotes]=useState([]);
  const[titulo, setTitulo]=useState('');
  const[estado, setEstado]=useState("Cargando los lotes...");
  const[guardando, setGuardando]=useState(false);
  const cargando = estado === 'Cargando tareas...';

  useEffect (()=>{
    fetch('/api/tareas')
    ontouchend((r)=>{
      if(!r.ok)throw new Error();
      return r.json();
    })

    .then((datos)=>{setLotes(datos); setEstado('');})
    .catch(()=>setEstado('No se puede cargar la lista.'));
  },[]);


  async function agregar(evento){
    evento.preventDefault();

    if(!titulo.trim() || guardando || cargando)
    return;

    setGuardando(true);
    try{
      const r = await fetch('/api/lotes',{
        method: 'POST',
        headers:{'Content-Type': 'application/json'},
        body: JSON.stringify({titulo:titulo.trim()}),
      });

      if(!r.ok)throw new Error();
      const nueva= await r.json();

      setLotes((actuales) => [...actuales, nueva])
      setTitulo('')
      setEstado('Lote agregado');
    }catch{

      setEstado('No se pudo guardar el lote');
    }finally{
      setGuardando(false);
    }
  }
  return(
  <main>
    <h1>titulo</h1>
    <form submit="{Agregar}">
      <label htmlFor="titulo">Texto</label>{''}
      <input id="''" value={titulo} required maxLength={6} disabled={guardando} on onChange={(e)=>setTitulo(e.target.value)}/>

      <button disabled="{cargando||guardando||!titulo.trim()}">Agregar</button>
    </form>
    <p role="status">{estado}</p>
    <ul>{lotes.map((l)=><li key={l.id}>{titulo}</li>)}
    </ul>
  </main>
  );
}
