import 'dotenv/config';
import { Client } from 'pg';
import { hash } from 'bcryptjs';

async function createAdminUser() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
  });

  try {
    await client.connect();
    console.log('✅ Conectado a la base de datos\n');

    // Datos del admin
    const adminEmail = 'admin@coach360.com';
    const adminPassword = 'Admin360!2024'; // Contraseña segura generada
    const adminName = 'Administrador Coach360';

    // Verificar si ya existe
    const existingUser = await client.query(
      'SELECT id FROM users WHERE email = $1',
      [adminEmail]
    );

    if (existingUser.rows.length > 0) {
      console.log('⚠️  El usuario admin ya existe');
      console.log('   Email:', adminEmail);
      
      // Actualizar a rol admin
      await client.query(
        'UPDATE users SET role = $1 WHERE email = $2',
        ['admin', adminEmail]
      );
      console.log('   ✅ Rol actualizado a admin');
    } else {
      // Crear hash de contraseña
      const passwordHash = await hash(adminPassword, 10);

      // Insertar usuario admin
      const result = await client.query(
        `INSERT INTO users (id, email, email_verified, name, role, created_at, updated_at)
         VALUES (gen_random_uuid(), $1, true, $2, 'admin', NOW(), NOW())
         RETURNING id, email`,
        [adminEmail, adminName]
      );

      console.log('✅ Usuario admin creado exitosamente');
      console.log('   ID:', result.rows[0].id);
      console.log('   Email:', result.rows[0].email);
      console.log('   Contraseña:', adminPassword);
      console.log('\n⚠️  IMPORTANTE: Cambia esta contraseña después del primer login');
    }

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await client.end();
  }
}

createAdminUser();
