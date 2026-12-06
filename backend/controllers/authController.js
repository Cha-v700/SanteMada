import * as service from "../services/authService.js";

export async function register(req, res) {
    try {
        const user = await service.register(req.body);

        res.status(201).json({
            message: "Inscription réussie",
            user
        });
        } catch (error) {
        console.error("ERREUR AUTHENTIFICATION :", error);

        return res.status(401).json({
            message: error.message || "Échec de l'authentification"
        });
    }
}

export async function login(req, res) {
    try {
        const result = await service.login(req.body);

        res.status(200).json({
            message: "Connexion réussie",
            ...result
        });
    } catch (error) {
        res.status(401).json({
            message: error.message
        });
    }
}