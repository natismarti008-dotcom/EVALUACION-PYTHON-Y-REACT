from fastapi import FastAPI, HTTPException

from .db import conectar
from .schemas import Lote, LoteNuevo

app= FastAPI (title="API de lotes")

@app.get("/api/lotes", response_model=list[Lote])

def listar_lotes():
    with conectar() as conexion, conexion.cursor() as cursor:
        cursor.execute("SELECT id, cultivo, area, descripcion, cantidad_semillas FROM lotes ORDER BY id")
        return cursor.fetchall()
    

@app.post("/api/lotes", response_model=Lote, status_code=201)

def crear_lote(datos: LoteNuevo):
    cultivo = datos.cultivo.strip()

    if not cultivo:
        raise HTTPException(422, "Escribe un nombre valido")
    
    with conectar() as conexion, conexion.cursor() as cursor:
        cursor.execute("INSERT INTO lotes (cultivo) VALUES (%s)", (cultivo,))
        lote = Lote(id = cursor.lastrowid, cultivo = cultivo), conexion.commit()
        return lote

@app.delete("/api/lotes/{lote_id}")

def eliminar_lote(lote_id:int):

    with conectar() as conexion, conexion.cursor() as cursor:
        cursor.execute("DELETE FROM lotes WHERE id=%s",(lote_id,))

        if cursor.rowcount == 0:
            raise HTTPException(404, "No existe ese lote")
        conexion.commit()
        return {"mensaje":"Lote eliminado"}

                                                                       

