const express =require('express');
const path =require('path');
const app =express();

const bookingRoutes =require('./routes/bookingRoutes');
const eventRoutes =require('./routes/eventRoutes')

const notFoundMiddleware =require('./middleware/notFoundMiddleware');
const errorMiddleware =require('./middleware/errorMiddleware');

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.get('/api/test', (req, res) => {
    res.json({
        success: true,
        message: "Event ordering API is running."
    });
});

app.use('/api/events', eventRoutes);
app.use('/api/booking', bookingRoutes);

// app.get("/", (req, res) => {

//     res.sendFile(
//         path.join(
//             __dirname,
//             "public",
//             "index.html"
//         )
//     );

// });


app.use(notFoundMiddleware);
app.use(errorMiddleware);


module.exports = app;