const express = require('express');
const cors = require('cors');
require('dotenv').config();
const mongoose = require('mongoose');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/tasks', require('./routes/taskRoutes'));

function errorHandler(err, req, res, next) {
    if (
        err instanceof mongoose.Error.ValidationError ||
        err instanceof mongoose.Error.CastError ||
        err.type === 'entity.parse.failed'
    ) {
        return res.status(400).json({ message: err.message });
    }

    const statusCode = err.statusCode || err.status;

    if (statusCode === 400 || statusCode === 404) {
        return res.status(statusCode).json({
            message: err.message
        });
    }

    console.error(err.stack);

    res.status(500).json({
        message: 'Internal Server Error'
    });
}

app.use(errorHandler);

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('MongoDB Connected');

        app.listen(process.env.PORT || 5000, () => {
            console.log('Server running on port 5000');
        });
    })
    .catch(err => console.log(err));