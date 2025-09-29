const mongoose = require('mongoose');

const dbConnect = async () => {
    try {
        const conn = await mongoose.connect('mongodb://localhost:27017/myproject', {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log(`Connected to MongoDB: ${conn.connection.host}`);
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
    }
};


module.exports = dbConnect;
