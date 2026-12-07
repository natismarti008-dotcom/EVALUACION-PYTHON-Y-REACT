from pydantic import BaseModel

class LoteNuevo (BaseModel):
    cultivo:str 
    area: float
    descripcion:str
    cantidad_semillas:int

class Lote(LoteNuevo):
        id: int 
        cultivo:str
        area:float
        descripcion:str
        cantidad_semillas:int
