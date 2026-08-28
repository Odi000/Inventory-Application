const db = require('./SQLite_db');

const brands = ["Toyota", "Tesla", "BMW", "Ford", "Mercedes-Benz", "Skoda"];
const bodyTypes = ["Sedan", "Estate", "SUV", "Coupe", "Pickup"];
const models = [
    { "model": "Corolla", "brand_id": 1, "body_type_id": 1, "price": 32500 },
    { "model": "Camry", "brand_id": 1, "body_type_id": 1, "price": 45800 },
    { "model": "RAV4", "brand_id": 1, "body_type_id": 3, "price": 41200 },
    { "model": "Prius", "brand_id": 1, "body_type_id": 1, "price": 43900 },
    { "model": "Model 3", "brand_id": 2, "body_type_id": 1, "price": 42990 },
    { "model": "Model Y", "brand_id": 2, "body_type_id": 3, "price": 44990 },
    { "model": "Model S", "brand_id": 2, "body_type_id": 1, "price": 94990 },
    { "model": "Model X", "brand_id": 2, "body_type_id": 3, "price": 101990 },
    { "model": "3 Series", "brand_id": 3, "body_type_id": 1, "price": 55200 },
    { "model": "5 Series", "brand_id": 3, "body_type_id": 1, "price": 66400 },
    { "model": "X5", "brand_id": 3, "body_type_id": 3, "price": 89300 },
    { "model": "M4", "brand_id": 3, "body_type_id": 4, "price": 115000 },
    { "model": "F-150", "brand_id": 4, "body_type_id": 5, "price": 82000 },
    { "model": "Mustang", "brand_id": 4, "body_type_id": 4, "price": 59900 },
    { "model": "Explorer", "brand_id": 4, "body_type_id": 3, "price": 48500 },
    { "model": "Escape", "brand_id": 4, "body_type_id": 3, "price": 36200 },
    { "model": "S-Class", "brand_id": 5, "body_type_id": 1, "price": 112000 },
    { "model": "C-Class", "brand_id": 5, "body_type_id": 1, "price": 52400 },
    { "model": "GLE", "brand_id": 5, "body_type_id": 3, "price": 85600 },
    { "model": "EQS", "brand_id": 5, "body_type_id": 1, "price": 109500 },
    { "model": "Octavia", "brand_id": 6, "body_type_id": 2, "price": 30800 },
    { "model": "Superb", "brand_id": 6, "body_type_id": 2, "price": 41500 },
    { "model": "Kodiaq", "brand_id": 6, "body_type_id": 3, "price": 43200 },
    { "model": "Enyaq", "brand_id": 6, "body_type_id": 3, "price": 48900 }
]

db.exec('PRAGMA foreign_keys = ON;');
db.exec('CREATE TABLE IF NOT EXISTS brands (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL)');
db.exec('CREATE TABLE IF NOT EXISTS body (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL)');
db.exec(`
    CREATE TABLE IF NOT EXISTS model (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    model TEXT NOT NULL,
    brand_id INTEGER NOT NULL,
    body_type_id INTEGER NOT NULL,
    price REAL NOT NULL,
    FOREIGN KEY (brand_id) REFERENCES brands (id) ON DELETE RESTRICT,
    FOREIGN KEY (body_type_id) REFERENCES body (id) ON DELETE RESTRICT
    );
`);

const insertBrands = db.prepare('INSERT OR IGNORE INTO brands (name) VALUES (?)');
const insertBodies = db.prepare('INSERT OR IGNORE INTO body (name) VALUES (?)');
const insertModels = db.prepare(`INSERT INTO model (model, brand_id, body_type_id, price) VALUES (@model, @brand_id, @body_type_id, @price)`);

// brands.forEach(brand => insertBrands.run(brand));
// bodyTypes.forEach(bodyType => insertBodies.run(bodyType));
// const result = models.map(model => insertModels.run(model));
console.log(result)

db.close();