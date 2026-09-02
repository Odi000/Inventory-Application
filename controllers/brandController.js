// const db = require('../db/queries'); <-- Old database reference
const db = require('../db/SQLiteQueries'); /* <-- New Database reference */
const title = "SM Auto Brands";
const stylesheet = 'category-styles.css';


 function getBrands(req, res) {
    const brands = db.getBrands();

    res.render('brands', { title, brands, stylesheet });
}

 function postEditBrandName(req, res) {
    const brandId = req.params.id;
    const newValue = req.body.brandName;
    const response = db.editBrand(brandId, newValue);

    res.redirect('/brands');
}

 function deleteBrand(req, res) {
    const brandId = req.params.id;
    const response =  db.deleteBrand(brandId);
    res.json({ response });
}

 function createBrand(req, res) {
    const name = req.body.name;
    const result =  db.createBrand(name);
    res.redirect('/brands');
}

module.exports = {
    getBrands,
    postEditBrandName,
    deleteBrand,
    createBrand
}