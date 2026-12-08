
const testimonies = require('../Models/testimonyModel')

exports.addTestimony = async (req, res) => {
    const { name, email, testimony } = req.body

    try {
        const newTestimony = await testimonies.create({
            name,
            email,
            testimony
        })

        res.status(201).json(newTestimony)
    }
    catch (err) {
        res.status(500).json(err)
    }
}
