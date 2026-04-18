const db = require('../config/db');

exports.listarGrupos = async (req, res) => {
    try {
        // DQL: Contando miembros por grupo (Agregación)
        const [rows] = await db.query(`
            SELECT g.*, COUNT(m.usuario_id) AS total_miembros 
            FROM grupos g 
            LEFT JOIN miembros_grupos m ON g.id = m.grupo_id 
            GROUP BY g.id
        `);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.unirseAGrupo = async (req, res) => {
    const { usuario_id, grupo_id } = req.body;
    try {
        await db.query('INSERT INTO miembros_grupos (usuario_id, grupo_id) VALUES (?, ?)', [usuario_id, grupo_id]);
        res.status(201).json({ msg: 'Te uniste al grupo correctamente' });
    } catch (err) {
        if (err.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ msg: 'Ya perteneces a este grupo' });
        }
        res.status(500).json({ error: err.message });
    }
};
