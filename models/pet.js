const { Schema, model } = require('mongoose');

const petSchema = new Schema({
    name: { type: String, required: true },
    age: { type: Number, required: true },
    type: { type: String, required: true },
    owner: { type: String, required: true },
    adopted: { type: Boolean, default: false }
});

const Pet = model('Pet', petSchema);
module.exports = Pet;

