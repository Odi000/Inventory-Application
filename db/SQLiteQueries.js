const db = require('./SQLite_db');

const func = {
    addCar: (car) => {
        const query = `
        INSERT INTO model (name, body_type_id, brand_id,  price)
        VALUES (@model, @body, @brand, @price)
        `;

        return db.prepare(query).run(car);
    },
    deleteCar: function (id) {
        const query = `DELETE FROM model WHERE id = ?`;

        return db.prepare(query).run(id);
    }
}

console.log(func.deleteCar(25));

module.exports = {
    getAllCars: () => {
        const query = `
            SELECT model.id, model.name AS model, body.name AS body,brands.name AS brand, model.price
            FROM model
            INNER JOIN body
            ON model.body_type_id = body.id
            INNER JOIN brands
            ON model.brand_id = brands.id
            ORDER BY brand DESC;
            `;

        return db.prepare(query).all();
    },
    getCarById: (id) => {
        const query = `
        SELECT model.id, model.name AS model, body.name AS body, brands.name AS brand, model.price, model.body_type_id, model.brand_id
        FROM model
        INNER JOIN body
        ON model.body_type_id = body.id
        INNER JOIN brands
        ON model.brand_id = brands.id
        WHERE model.id = ?;
    `;
        return db.prepare(query).get(id);
    },
    editCarById: (carInfo) => {
        const query = `
    UPDATE model
    SET name = @model,
        body_type_id = @body,
        brand_id = @brand,
        price = @price
    WHERE id = @id;
    `;
        return db.prepare(query).run(carInfo);
    },
    getBodyTypes: () => {
        const query = 'SELECT * FROM body'
        return db.prepare(query).all();
    },
    getBrands: () => {
        const query = `SELECT * FROM brands;`;
        return db.prepare(query).all();
    },
    filterByBody: function (bodyId) {
        const query = `
        SELECT model.id, model.name AS model, brands.name AS brand, body.name AS body, model.price
        FROM model
        INNER JOIN body
        ON model.body_type_id = body.id
        INNER JOIN brands
        ON model.brand_id = brands.id
        WHERE body.id = ?;
        `;
        return db.prepare(query).all(bodyId);
    },
    filterByBrand: (brandId) => {
        const query = `
        SELECT model.id, model.name AS model, brands.name AS brand, body.name AS body, model.price
        FROM model
        INNER JOIN body
        ON model.body_type_id = body.id
        INNER JOIN brands
        ON model.brand_id = brands.id
        WHERE brands.id = ?;
        `;
        return db.prepare(query).all(brandId);
    },
    editBrand: (brandId, newValue) => {
        const params = { brandId, newValue }
        const query = `UPDATE brands SET name = @newValue WHERE id = @brandId`;
        return db.prepare(query).run(params);
    },
    editBodyType: (bodyId, newValue) => {
        const params = { bodyId, newValue }
        const query = `UPDATE body SET name = @newValue WHERE id = @bodyId`;
        return db.prepare(query).run(params);
    },
    createBodyType: (name) => {
        const query = `INSERT INTO body (name) VALUES (?)`;
        return db.prepare(query).run(name);
    },
    createBrand: (name) => {
        const query = `INSERT INTO brands (name) VALUES (?)`;
        return db.prepare(query).run(name);
    },
    deleteBodyType: function (bodyId) {
        const query = `DELETE FROM body WHERE id = ?`;
        console.log(this)
        const length = this.filterByBody(bodyId).length;
        let result = false;

        if (!length) {
            const response = db.prepare(query).run(bodyId);
            result = true;
        }

        return result;
    },
    deleteBrand: function (brandId) {
        const query = `DELETE FROM brands WHERE id = ?`;
        console.log(this)
        const length = this.filterByBrand(brandId).length;
        let result = false;

        if (!length) {
            const response = db.prepare(query).run(brandId);
            result = true;
        }

        return result;
    },
    addCar: (car) => {
        const query = `
        INSERT INTO model (name, body_type_id, brand_id,  price)
        VALUES (@model, @body, @brand, @price)
        `;

        return db.prepare(query).run(car);
    },
    deleteCar: function (id) {
        const query = `DELETE FROM model WHERE id = ?`;

        return db.prepare(query).run(id);
    }
}