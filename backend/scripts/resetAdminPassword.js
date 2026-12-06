
import dotenv from "dotenv";
import bcrypt from "bcrypt";
import pool from "../config/database.js";

dotenv.config();

async function resetAdminPassword() {
    const email = "admin@healthmada.mg";
    const newPassword = process.env.ADMIN_PASSWORD;

    if (!newPassword || newPassword.length < 12) {
        throw new Error("Mot de passe absent ou trop court (12 caractères minimum)");
    }

    const hashedPassword = await bcrypt.hash(newPassword, 12);

    const [result] = await pool.query(
        `UPDATE users
         SET password = ?
         WHERE email = ? AND role = 'admin'`,
        [hashedPassword, email]
    );

    if (result.affectedRows === 0) {
        throw new Error("Administrateur introuvable");
    }

    console.log("Mot de passe administrateur réinitialisé avec succès.");
}

try {
    await resetAdminPassword();
} catch (error) {
    console.error("Erreur :", error.message);
} finally {
    await pool.end();
}
