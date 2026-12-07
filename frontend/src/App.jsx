import { useEffect, useState } from 'react'

export default function App() {
  const[lotes, setLotes]=useState([]);
  const[cultivo, setCultivo]=useState('');
  const[estado, setEstado]=useState("Cargando los lotes...");
  const[guardando, setGuardando]=useState(false);
  const cargando = estado === 'Cargando tareas...';

  useEffect (()=>{
    fetch('/api/tareas')
    .then((r)=>{
      if(!r.ok)throw new Error();
      return r.json();
    })

    .then((datos)=>{setLotes(datos); setEstado('');})
    .catch(()=>setEstado('No se pudo cargar la lista.'));
  },[]);


  async function agregar(evento) {

    evento.preventDefault();

    if(!cultivo.trim() || guardando || cargando)
    return;

    setGuardando(true);
    try{
      const r = await fetch('/api/lotes',{
        method: 'POST',
        headers:{'Content-Type': 'application/json'},
        body: JSON.stringify({cultivo:cultivo.trim()}),
      });

      if(!r.ok)throw new Error();
      const nueva= await r.json();

      setLotes((actuales) => [...actuales, nueva])
      setCultivo('')
      setEstado('Lote agregado');
    }catch{

      setEstado('No se pudo guardar el lote');
    }finally{
      setGuardando(false);
    }
  }

  return(
  <main>
    <h1>cultivos</h1>
    <form submit={agregar}>
      <label htmlFor="cultivo">Nombre de cultivo</label>{''}
      <input id="''" value={cultivo} required maxLength={40} disabled={guardando} onChange={(e)=>setCultivo(e.target.value)}/>

      <button disabled={cargando || guardando || !cultivo.trim()}>Agregar</button>
    </form>
    <p role="status">{estado}</p>
    <ul>{lotes.map((l)=><li key={l.id}>{cultivo}</li>)}
    </ul>
  </main>
  );
}

    

    