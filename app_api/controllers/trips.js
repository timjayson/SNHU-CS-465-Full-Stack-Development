
const mongoose = require('mongoose');
const Trip = mongoose.model('trips');

const tripsList = async (req, res) => {
    try {
        const trips = await Trip.find({}).exec();
        return res.status(200).json(trips);
    } catch (err) {
        return res.status(500).json({
            message: 'Error retrieving trips',
            error: err.message
        });
    }
};


const tripsFindByCode = async (req, res) => {
    try {
        const tripCode = req.params.tripCode;
        const trip = await Trip.findOne({ code: tripCode }).exec();

        if (!trip) {
            return res.status(404).json({
                message: 'Trip not found'
            });
        }

        return res.status(200).json(trip);
    } catch (err) {
        return res.status(500).json({
            message: 'Error retrieving trip',
            error: err.message
        });
    }
};


const tripsAddTrip = async (req, res) => {
    try {
        const existingTrip = await Trip.findOne({
            code: req.body.code
        }).exec();

        if (existingTrip) {
            return res.status(409).json({
                message: 'A trip with this code already exists'
            });
        }

        const newTrip = await Trip.create({
            code: req.body.code,
            name: req.body.name,
            length: req.body.length,
            start: req.body.start,
            resort: req.body.resort,
            perPerson: req.body.perPerson,
            image: req.body.image,
            description: req.body.description,
            description2: req.body.description2
        });

        return res.status(201).json(newTrip);
    } catch (err) {
        if (err.name === 'ValidationError') {
            return res.status(400).json({
                message: 'Invalid trip data',
                error: err.message
            });
        }

        if (err.code === 11000) {
            return res.status(409).json({
                message: 'A trip with this code already exists'
            });
        }

        return res.status(500).json({
            message: 'Error creating trip',
            error: err.message
        });
    }
};


const tripsUpdateTrip = async (req, res) => {
    try {
        const tripCode = req.params.tripCode;

        const updatedTrip = await Trip.findOneAndUpdate(
            { code: tripCode },
            {
                $set: {
                    name: req.body.name,
                    length: req.body.length,
                    start: req.body.start,
                    resort: req.body.resort,
                    perPerson: req.body.perPerson,
                    image: req.body.image,
                    description: req.body.description,
                    description2: req.body.description2
                }
            },
            { new: true, runValidators: true }
        ).exec();

        if (!updatedTrip) {
            return res.status(404).json({
                message: 'Trip not found'
            });
        }

        return res.status(200).json(updatedTrip);
    } catch (err) {
        if (err.name === 'ValidationError' ||
            err.name === 'CastError') {
            return res.status(400).json({
                message: 'Invalid trip data',
                error: err.message
            });
        }

        return res.status(500).json({
            message: 'Error updating trip',
            error: err.message
        });
    }
};


const tripsDeleteTrip = async (req, res) => {
    try {
        const tripCode = req.params.tripCode;

        const deletedTrip = await Trip.findOneAndDelete({
            code: tripCode
        }).exec();

        if (!deletedTrip) {
            return res.status(404).json({
                message: 'Trip not found'
            });
        }

        return res.status(200).json({
            message: 'Trip deleted successfully',
            trip: deletedTrip
        });
    } catch (err) {
        return res.status(500).json({
            message: 'Error deleting trip',
            error: err.message
        });
    }
};


module.exports = {
    tripsList,
    tripsFindByCode,
    tripsAddTrip,
    tripsUpdateTrip,
    tripsDeleteTrip
};

