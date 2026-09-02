// const db = require('../db/queries'); <-- Old database reference
const db = require('../db/SQLiteQueries'); /* <-- New Database reference */
const title = "SM Auto";
const stylesheet = "car-form-styles.css";


function getAll(req, res) {
    const result = db.getAllCars();
    res.render('inventory', { title, products: result })
}

function getByBodyType(req, res) {
    const bodyTypeID = req.params.id;
    const result = db.filterByBody(bodyTypeID);

    res.render('inventory', { title, products: result })
}

function getByBrand(req, res) {
    const brandId = req.params.id;
    const result = db.filterByBrand(brandId);

    res.render('inventory', { title, products: result });
}

function getEditForm(req, res) {
    const title = "Edit Car information";
    const id = req.params.id;
    const car = db.getCarById(id);
    const brands = db.getBrands();
    const bodyTypes = db.getBodyTypes();

    res.render('editCarForm', { title, car, brands, bodyTypes, stylesheet })
}

function postEditForm(req, res) {
    const updatedCarInfo = { ...req.body, id: req.params.id };
    console.log(updatedCarInfo)
    db.editCarById(updatedCarInfo);

    res.redirect('/inventory')
}

function getCreateCarForm(req, res) {
    const title = "Add new Car information";
    const brands = db.getBrands();
    const bodyTypes = db.getBodyTypes();

    res.render('newCarForm', { title, brands, bodyTypes, stylesheet });
}

function postCreateCarForm(req, res) {
    const car = req.body;
    db.addCar(car);
    res.redirect('/inventory');
}

function deleteCar(req, res) {
    const id = req.params.id;
    const response = db.deleteCar(id);
    const result = Boolean(response);
    res.json(result);
}

module.exports = {
    getAll,
    getByBodyType,
    getByBrand,
    getEditForm,
    postEditForm,
    getCreateCarForm,
    postCreateCarForm,
    deleteCar
}