const Message = require("../models/Message");

const chatbotReply = (msg) => {
  msg = msg.toLowerCase();

  if (msg.includes("hi") || msg.includes("hello"))
    return "Hello 👋 How can I help you today?";

  if (msg.includes("mern"))
    return "MERN Stack includes MongoDB, Express, React & Node.js 🚀";

  if (msg.includes("bye"))
    return "Goodbye 👋 Have a great day!";

  return "🤖 I'm a smart chatbot. Ask me about MERN stack!";
};

const socketHandler = (io) => {
  io.on("connection", (socket) => {
    console.log("User Connected:", socket.id);

    socket.on("sendMessage", async (message) => {
      ////// For To Save user message /////////
      const userMsg = await Message.create({
        sender: "user",
        text: message
      });

      io.emit("receiveMessage", userMsg);

      //////// For Bot reply /////////
      setTimeout(async () => {
        const botText = chatbotReply(message);

        const botMsg = await Message.create({
          sender: "bot",
          text: botText
        });

        io.emit("receiveMessage", botMsg);
      }, 1000);
    });

    socket.on("disconnect", () => {
      console.log("User Disconnected");
    });
  });
};

module.exports = socketHandler;
