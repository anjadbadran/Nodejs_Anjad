import db from '../models/index.js';

async function run() {
    try {
        await db.sequelize.authenticate();
        console.log('DB connected. Dropping tables if they exist...');

        // Use raw SQL to avoid migration state issues
        await db.sequelize.query('DROP TABLE IF EXISTS "PersonCourses" CASCADE;');
        console.log('Dropped PersonCourses if existed.');

        await db.sequelize.query('DROP TABLE IF EXISTS "Courses" CASCADE;');
        console.log('Dropped Courses if existed.');

        console.log('Done.');
        process.exit(0);
    } catch (err) {
        console.error('Error while dropping tables:', err.message);
        process.exit(1);
    }
}

run();