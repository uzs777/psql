const { Result } = require("pg");
const pool = require("../config/db");

const addCustomer = async (req, res) => {
    try {
        const { name, phone, email } = req.body
        console.log(req.body);

        const newCustomer = await pool.query(
            `INSERT INTO nimadr (name, phone, email)
            VALUES ($1,$2,$3) RETURNING *`,
            [name, phone, email]
        );
        console.log(newCustomer.rows);
        res.status(201).send({
            message: "New Customer added",
            data: newCustomer.rows[0]
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).send({ error: error })
    }
}

const getCustomer = async (req, res) => {
    try {
        const newCustomer = await pool.query(
            `SELECT * FROM nimadr `
        );
        console.log(newCustomer.rows);
        res.status(201).send({
            message: "New Customer geting",
            data: newCustomer.rows[0]
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).send({ error: error })
    }
}


const patchCustomer = async (req, res) => {
    try {
        const { id } = req.params;
        const { name } = req.body;
        const newCustomer = await pool.query(
            `UPDATE nimadr SET name=$1 WHERE id=$2`,
            [name, id]
        );
        console.log(newCustomer.rows);
        res.status(201).send({
            message: "New Customer UPDATE",
            data: newCustomer.rows[0]
        });

    }
    catch (error) {
        console.log(error);
        res.status(500).send({ error: error })
    }
}

const deleteCustomer = async (req, res) => {
    try {
        const { id } = req.params;
        const newCustomer = await pool.query(
            `DELETE FROM nimadr WHERE id=$1 RETURNING *`,
            [id]
        );
        console.log(newCustomer.rows);
        res.status(201).send({
            message: "New Customer DELETE",
            data: newCustomer.rows[0]
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).send({ error: error })
    }
}

module.exports = {
    addCustomer,
    getCustomer,
    patchCustomer,
    deleteCustomer
}