const express = require('express');
const router = express.Router();
const { createRegistration, getAllRegistrations } = require('../controller/registrationController');
router.post('/', createRegistration);
router.get('/', getAllRegistrations);

module.exports = router;   