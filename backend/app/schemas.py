from pydantic import BaseModel, Field
from .schemas import LoteNuevo

class LoteNuevo (BaseModel):
    nombre_cultivo:str = Field(min_length=1, max_length=80)

    class Lote(LoteNuevo):
        id: int
