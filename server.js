import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

// middleware
app.use(express.json());

let messages = [];

app.post("/api/messages", (req, res) => {
    const { sender, receiver, content } = req.body;

    if (!sender || !receiver || !content) {
        return res.status(400).json({ error: "Missing required fields." });
    }

    const newMessage = {
        id: Date.now().toString(),
        sender,
        receiver,
        content,
        timestamp: new Date()
    };

    messages.push(newMessage);
    res.status(201).json({ message: "Message sent!", data: newMessage });
});

app.get("/api/messages", (req, res) => {
    const { user } = req.query;

    if (user) {
        const filtered = messages.filter(
            (m) => m.sender === user || m.receiver === user
        );
        return res.json(filtered);
    }

    res.json(messages);
});

app.get("/api/messages/:id", (req, res) => {
    const msg = messages.find((m) => m.id === req.params.id);
    if (!msg) return res.status(404).json({ error: "Message not found." });

    res.json(msg);
});

app.delete("/api/messages/:id", (req, res) => {
    messages = messages.filter((m) => m.id !== req.params.id);
    res.json({ message: "Message deleted." });
});

app.listen(PORT, () => console.log(`Message API running on port ${PORT}`));
