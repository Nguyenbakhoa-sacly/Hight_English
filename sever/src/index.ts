import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import exerciseRoutes from './routers/exercise.route';
import userRoutes from './routers/user.route';

dotenv.config({ path: '.env' });
const app = express();
const port = process.env.PORT || 3001;

app.use(express.json());

app.use(cors({
  origin: '*',
  credentials: true,
  optionsSuccessStatus: 200,
}));

app.use("/api/v1", exerciseRoutes)
app.use("/api/v1", userRoutes);

// ✅ Kiểm tra biến môi trường
const mongoUrl = process.env.MONGODB_URL;
if (!mongoUrl) {
  throw new Error('❌ Missing MONGODB_URL in environment variables');
}

// ✅ Kết nối MongoDB
mongoose.connect(mongoUrl)
  .then(() => console.log('✅ MongoDB connection successful'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

app.listen(port, () => {
  console.log(`🚀 Server is running on port ${port}`);
});
