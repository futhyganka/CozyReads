const path = require('path');

const databaseName = 'CozyReads';
const mongoURI = `mongodb://127.0.0.1:27017/${databaseName}`;
const port = 3000;

// Hỗ trợ nạp biến môi trường từ backend/.env bất kể thư mục làm việc hiện tại (Node 20+)
if (typeof process.loadEnvFile === 'function') {
    const envPath = path.resolve(__dirname, '../../.env');
    try {
        process.loadEnvFile(envPath);
    } catch {
        try {
            process.loadEnvFile();
        } catch {
            // Bỏ qua nếu file .env không tồn tại
        }
    }
}

const config = {
    app: {
        port: process.env.PORT || port,
        corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173,http://localhost:4173,http://127.0.0.1:5173',
    },
    db: {
        url: process.env.MONGODB_URL || mongoURI,
    },
    jwt: {
        secret: process.env.JWT_SECRET || 'cozyreads_jwt_secret_key_2026',
        expiresIn: process.env.JWT_EXPIRES_IN || '7d',
    },
    email: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
    otp: {
        secret: process.env.OTP_SECRET || 'cozyreads_otp_hmac_secret_key_2026',
        expiryMinutes: 5,
        resendCooldownSeconds: 60,
        maxAttempts: 5,
        registrationTokenExpiryMinutes: 15,
    },
    gemini: {
        apiKey: process.env.GEMINI_API_KEY || '',
    },
};

module.exports = config;
