// migrarComuneros.js
import pool from './configuracion/conexion.js'; 
import bcrypt from 'bcryptjs'; 

const migrarDatos = async () => {
    try {
        console.log("Leyendo datos de la tabla comuneros2025...");
        const [comuneros] = await pool.query('SELECT nombres_com, apellidos_com, dni_com FROM comuneros2025');
        
        console.log(`Se encontraron ${comuneros.length} registros. Iniciando el hasheo e inserción masiva...`);

        const saltRounds = 10;
        let insertados = 0;

        // Bucle directo sobre el array de comuneros
        for (const comunero of comuneros) {
            const dni = comunero.dni_com;
            
            // Generamos el hash del DNI usando bcryptjs
            const passwordHasheado = await bcrypt.hash(dni, saltRounds);
            
            // Consulta de inserción (Cambié el campo celular_us a NULL y fijé el id_rol en 8)
            const consultaInsert = `
                INSERT INTO usuarios (nombres_us, apellidos_us, dni_us, celular_us, usuario_us, password_us, id_rol) 
                VALUES (?, ?, ?, NULL, ?, ?, 8)
            `;
            
            await pool.query(consultaInsert, [
                comunero.nombres_com, 
                comunero.apellidos_com, 
                dni, 
                dni, // usuario_us será su DNI
                passwordHasheado
            ]);

            insertados++;
            
            // Te avisa en consola cada 500 registros para que veas que avanza
            if (insertados % 500 === 0) {
                console.log(`Progreso: ${insertados} de ${comuneros.length} comuneros migrados...`);
            }
        }

        console.log(`\n¡Migración completada con éxito! Se insertaron ${insertados} usuarios en la tabla.`);
        process.exit(0);

    } catch (error) {
        console.error("Error crítico durante la migración:", error);
        process.exit(1);
    }
};

migrarDatos();