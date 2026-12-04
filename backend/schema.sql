CREATE DATABASE sistema_lotes  CHARACTER SET utf8mb4;

CREATE TABLE lotes (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    nombre_cultivo VARCHAR(50) NOT NULL,
    area VARCHAR(100),
    descripcion_lote VARCHAR(100), 
    cantidad_semillas INT UNSIGNED
);


/*Creacion del usuario*/

CREATE USER 'gestor_lotes'@'127.0.0.1' IDENTIFIED BY 'laclavecita';
GRANT SELECT, INSERT ON  'sistema_lotes.lotes' TO 'gestor_lotes'@'127.0.0.1';




