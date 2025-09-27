import mongoose from 'mongoose';

/**
 * Función para conectar a MongoDB usando Mongoose
 * Lee la cadena de conexión desde la variable de entorno MONGO_URI
 */
export const connectDB = async (): Promise<void> => {
  try {
    // Obtener la cadena de conexión desde las variables de entorno
    const mongoUri = process.env.MONGO_URI;
    
    if (!mongoUri) {
      console.error('❌ Error: MONGO_URI environment variable is not defined');
      process.exit(1);
    }

    // Configuraciones de conexión para evitar timeouts y warnings
    const options = {
      serverSelectionTimeoutMS: 30000, // Timeout para seleccionar servidor (30 segundos)
      socketTimeoutMS: 45000, // Timeout para operaciones de socket (45 segundos)
      maxPoolSize: 10, // Maintain up to 10 socket connections
      minPoolSize: 5, // Maintain a minimum of 5 socket connections
      retryWrites: true,
      retryReads: true,
    };

    // Intentar conectar a MongoDB
    const connection = await mongoose.connect(mongoUri, options);
    
    console.log(`✅ MongoDB connected successfully to: ${connection.connection.host}`);
    console.log(`📁 Database: ${connection.connection.name}`);
    
    // Manejar eventos de conexión
    mongoose.connection.on('error', (err) => {
      console.error('❌ MongoDB connection error:', err);
    });

    mongoose.connection.on('disconnected', () => {
      console.log('🔌 MongoDB disconnected');
    });

    mongoose.connection.on('reconnected', () => {
      console.log('🔄 MongoDB reconnected');
    });
    
  } catch (error) {
    console.error('❌ MongoDB connection failed:');
    console.error(error instanceof Error ? error.message : error);
    
    // Terminar el proceso si falla la conexión
    process.exit(1);
  }
};

/**
 * Función para desconectar de MongoDB
 * Útil para testing o cierre limpio de la aplicación
 */
export const disconnectDB = async (): Promise<void> => {
  try {
    await mongoose.disconnect();
    console.log('🔌 MongoDB disconnected successfully');
  } catch (error) {
    console.error('❌ Error disconnecting from MongoDB:', error);
  }
};