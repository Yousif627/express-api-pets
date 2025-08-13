const Pet = require('../models/pet');

async function createPet(req, res) {
    try {
        console.log('Creating a new pet with data:', req.body);
        const createdPet = await Pet.create(req.body);
        res.status(201).json(createdPet);
    } catch (error) {
        console.error('Error creating pet:', error);
        res.status(500).json({ error: 'Failed to create pet' });
    }
}


async function getAllPets(req, res){
    try {
        const allpets = await Pet.find();
        res.status(200).json(allpets);
    } catch (error) {
        console.error('Error fetching pets:', error);
    }
}

async function petDetails(req, res) {
    try {
      const pet = await Pet.findById(req.params.id);
      if (pet) {    
        res.status(200).json(pet);
      } else {
        res.sendStatus(404); // Not Found
      } 
       
    }
    catch (error) {
        console.error('Error fetching pet details:', error);
        res.status(500).json({ error: 'Failed to fetch pet details' });
    }
};

async function deletePet(req, res){
    try {
        const pet =await Pet.findByIdAndDelete(req.params.id);
        if(pet){
            res.status(200).json(pet);
        }else{
            res.sendStatus(404); 
        }
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to delete pet' });
}
};

async function updatePet(req, res){
    try {
        const pet =await Pet.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if(pet){
            res.status(200).json(pet);
        }else{
            res.sendStatus(404); 
        }
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to delete pet' });
}
};



module.exports = { 
    createPet,
    getAllPets,
    petDetails,
    deletePet,
    updatePet
 }