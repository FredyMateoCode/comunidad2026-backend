import bcrypt from 'bcryptjs';

// Coloca aquí el texto plano que deseas hashear (ejemplo: '1234')
const textoPlano = '2026'; 

const generarUnicoHash = async () => {
    const hash = await bcrypt.hash(textoPlano, 10);
    console.log(`\n🔑 Texto original: ${textoPlano}`);
    console.log(`🔒 Hash generado:   ${hash}\n`);
};

generarUnicoHash();