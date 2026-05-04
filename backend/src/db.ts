import mongoose from 'mongoose';

const connectDB = async () => {
    const mongoUri =
        process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/portfolio';

    try {
        await mongoose.connect(mongoUri);
        console.log('✅ MongoDB connected successfully');
    } catch (error) {
        console.error('❌ MongoDB connection error:', error);
        console.error(
            '   Set MONGODB_URI in .env (see .env.example) or start MongoDB locally.'
        );
        if (process.env.NODE_ENV === 'production') {
            process.exit(1);
        }
    }
};

export default connectDB;
