const { Result } = require("pg");
const pool = require("../config/db");

const addRegion = async (req, res) => {
    try {
        const { name } = req.body
        console.log(req.body);

        const newCustomer = await pool.query(
            `INSERT INTO regions (name)
            VALUES ($1) RETURNING *`,
            [name]
        );
        console.log(newCustomer.rows);
        res.status(201).send({
            message: "New region added",
            data: newCustomer.rows[0]
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).send({ error: error })
    }
}

const getRegion = async (req, res) => {
    try {
        const newCustomer = await pool.query(
            `SELECT * FROM regions `
        );
        console.log(newCustomer.rows);
        res.status(201).send({
            message: "New regions geting",
            data: newCustomer.rows[0]
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).send({ error: error })
    }
}


const patchCRegion = async (req, res) => {
    try {
        const { id } = req.params;
        const { name } = req.body;
        const newCustomer = await pool.query(
            `UPDATE regions SET name=$1 WHERE id=$2`,
            [name, id]
        );
        console.log(newCustomer.rows);
        res.status(201).send({
            message: "New regions UPDATE",
            data: newCustomer.rows[0]
        });

    }
    catch (error) {
        console.log(error);
        res.status(500).send({ error: error })
    }
}

const deleteRegion = async (req, res) => {
    try {
        const { id } = req.params;
        const newCustomer = await pool.query(
            `DELETE FROM regions WHERE id=$1 RETURNING *`,
            [id]
        );
        console.log(newCustomer.rows);
        res.status(201).send({
            message: "New regions DELETE",
            data: newCustomer.rows[0]
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).send({ error: error })
    }
}

module.exports = {
    addRegion,
    getRegion,
    patchCRegion,
    deleteRegion
}