// const db = require('../db/queries'); <-- Old database reference
const db = require('../db/SQLiteQueries'); /* <-- New Database reference */
const { body, validationResult, matchedData } = require('express-validator');
const title = "SM Auto car types";
const stylesheet = 'category-styles.css';
const alphaErr = "Must only contain letters.";
const lengthErr = "Must only be between 3 and 10 characters!";


const validateBodyType = [
    body("bodyName").trim()
        .isAlpha().withMessage(alphaErr)
        .isLength({ min: 3, max: 10 }).withMessage(lengthErr)
];

function getBodyTypes(req, res) {
    const bodyTypes = db.getBodyTypes();

    res.render('types', { title, bodyTypes, stylesheet })
}

const postEditBodyType = [
    validateBodyType,
    function (req, res) {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            console.log(errors.array());
            return res.json({ success: false, errors: errors.array() });
        }
        const bodyId = req.params.id;
        const { bodyName } = matchedData(req);
        const response = db.editBodyType(bodyId, bodyName);

        res.json({ success: true, errors: [] })
    }
]

function deleteBodyType(req, res) {
    const bodyId = req.params.id;
    const response = db.deleteBodyType(bodyId);
    res.json({ response });
}

function createBodyType(req, res) {
    const name = req.body.name;
    const result = db.createBodyType(name);
    res.redirect('/body-type');
}

module.exports = {
    getBodyTypes,
    postEditBodyType,
    deleteBodyType,
    createBodyType
}