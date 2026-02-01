require('dotenv').config();
const app = require('./src/app');
const { connectDB, closeDB } = require('./src/config/database');

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    // Connect to database
    await connectDB();
    
    // Start server
    const server = app.listen(PORT, () => {
      console.log(`\n Server running at http://localhost:${PORT}`);
      console.log('\n Available endpoints:');
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
      console.log('POST   /api/courses/reset');
      console.log('GET    /api/courses');
      console.log('GET    /api/courses/:id');
      console.log('\n FIND:');
      console.log('GET    /api/find/category/:category');
      console.log('GET    /api/find/credits/:minCredits');
      console.log('GET    /api/find/active');
      console.log('GET    /api/find/high-score/:minScore');
      console.log('GET    /api/find/student/:studentName');
      console.log('\n  UPDATE:');
      console.log('PUT    /api/update/:id/credits');
      console.log('PUT    /api/update/deactivate-old');
      console.log('PUT    /api/update/add-timestamp');
      console.log('PUT    /api/update/:courseId/students/:studentId/score');
      console.log('\n  DELETE:');
      console.log('DELETE /api/delete/:id');
      console.log('DELETE /api/delete/inactive/all');
      console.log('DELETE /api/delete/empty/all');
      console.log('DELETE /api/delete/all/drop');
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
    });

    // Graceful shutdown
    process.on('SIGTERM', async () => {
      console.log('\n  SIGTERM received, shutting down gracefully...');
      server.close(async () => {
        await closeDB();
        process.exit(0);
      });
    });

  } catch (error) {
    console.error(' Failed to start server:', error.message);
    process.exit(1);
  }
}

startServer();