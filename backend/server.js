require('dotenv').config();
const app = require('./src/app');
const ai = require('./src/services/ai.service')
const { createServer } = require("http");
const { Server } = require("socket.io");

const httpServer = createServer(app);
const io = new Server(httpServer, {
    cors: {
        origin: "http://localhost:5173",
        // methods: ["GET", "POST"],
        // allowedHeaders: ["Content-Type"],
        // credentials: true,
    },
});
const chatHistory = [];

io.on("connection", (socket) => {
    console.log("a user connected");

    socket.on('disconnect', () => {
        console.log("a user disconnected");
    });



    socket.on('ai-massage', async (data) => {
        console.log('we recive the msg from the client\n', data);
        chatHistory.push({
            role: 'user',
            parts: [{
                text: data
            }]
        });
        const responce = await ai.main(chatHistory);

        chatHistory.push({
            role: 'model',
            parts: [{
                text: responce
            }]
        });

        console.log('\nwe send the msg to the client:\n ', responce);


        socket.emit('ai-message-response', responce);
    })

});




httpServer.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
})