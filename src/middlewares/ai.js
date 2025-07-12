const AILog = require('../models/Ailog');
const logAILog = async (req, res, next) => {
    const { type, inputData, result } = req.body;
    if (!type || !inputData || !result) {
        return res.status(400).json({ message: 'Type, inputData, and result are required.' });
    }

    try {
        const log = new AILog({
            type,
            inputData,
            result,
            triggeredBy: req.user._id,
        });
        await log.save();
        next();
    } catch (error) {
        res.status(500).json({ message: 'Error logging AI interaction', error });
    }
}

module.exports = logAILog;