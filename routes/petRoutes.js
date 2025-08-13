const express = require('express');
const router = express.Router();
const perController= require('../controllers/pets');


router.post('/new', perController.createPet);  

router.get('/', perController.getAllPets);

router.get('/:id', perController.petDetails);

router.delete('/:id/delete', perController.deletePet);

router.put('/:id/update', perController.updatePet);

module.exports = router;




