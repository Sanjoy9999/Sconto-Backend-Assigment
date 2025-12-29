import app from './src/app.js';
import './src/config/env.js';
import logger from './src/utils/logger.js';
import connectDB from './src/config/db.js';

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();
        app.listen(PORT, () => {
            logger.info(`Server is running on http://localhost:${PORT}`);
        });
    } catch (error) {
        logger.error('Database connection error:', error);
        process.exit(1);
    }
};

startServer();
