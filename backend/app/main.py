from fastapi import FastaAPI, HTTPException

from .db import conectar
from .schemas import Lote, LoteNuevo

app= FastaAPI (tittle="API de lotes")

@app.get("/api/lotes", response_model=list[Lote])

def listar_lotes():
    with conectar() as conexion, conexion.cursor() as cursor:
        cursor.execute("SELECT id, titulo FROM tareas ORDER BY id")
        return cursor.fetchall()


@app.post("/api/lotes" response_model=Lotes status_code=201)

def crear_lote(datos: LoteNuevo):
    nombre_cultivo = datos.titulo.strip()

    if not nombre_cultivo:
        raise HTTPException(422, "Escribe un nombre valido")

    with conectar() as conexion, conexion.cursor() as cursor:
        cursor.execute("INSERT INTO lotes ()")





