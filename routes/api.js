const express = require('express');
const router = express.Router();
const ApiController = require('../controllers/apiController');
const FromWhereController = require('../controllers/fromWhereController');

router.post('/print-params', ApiController.printParams);

router.post('/print-from-where-params', FromWhereController.printFromWhereParams);

module.exports = router;
