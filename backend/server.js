import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import axios from "axios";
import { User } from "./models/User.js";
mongoose.connect("mongodb://localhost:27017/projeto-react")
    .then(() => {
        console.log("Conectado ao MongoDB");
    })
    .catch((error) => {
        console.error("Erro ao conectar ao MongoDB:", error);
    });
const app = express();

app.use(cors());
app.use(express.json());

app.post("/users", async (req, res) => {

    try {
        const primeiroNome = req.body.name.split(" ")[0].toLowerCase();

        const resposta = await axios.get
            (`https://api.genderize.io?name=${primeiroNome}`);

        const genero = resposta.data.gender || 'male';

        const users = await User.create({

            name: req.body.name,
            age: req.body.age,
            email: req.body.email,
            gender: genero

        });

        res.status(201).json(users);

    } catch (error) {
        console.error("Error creating user:", error);
        res.status(500).json({ error: "Internal server error" });
    }
});

app.get("/users", async (req, res) => {

    try {
        const users = await User.find();
        res.status(200).json(users);
    } catch (error) {
        console.error("Error fetching users:", error);
        res.status(500).json({ error: "Internal server error" });
    }
});

app.delete("/users/:id", async (req, res) => {
    try {
        const userId = req.params.id;

        const deletedUser = await User.findByIdAndDelete(userId);

        if (!deletedUser) {
            return res.status(404).json({ error: "User not found" });
        }
        res.status(200).json({ message: "User deleted successfully" });
    } catch (error) {
        console.log(`Deletando: /users/${userId}`);
        res.status(500).json({ error: "Internal server error" });
    }
});


app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});