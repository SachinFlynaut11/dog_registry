 const registrationModel = require('../models/registration');
 
  exports.createRegistration = async (req, res) => {
    try {
        const registration = await registrationModel.create(req.body);
        res.status(201).json({
            success: true,
            message: 'Registration created successfully',
            data :{registration}
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Registration failed',
            error: error.message
        });
    }
};

exports.getAllRegistrations = async (req, res) => {
    try {
      const {
        page=1,
        limit=10,
        sort='desc',
        search=''
      } = req.query;
      const skip = (page - 1) * limit;
      const sortBy = sort === 'desc' ? -1 : 1;
      const filter = {
        $or: [
          { DogName: { $regex: search, $options: 'i' } },
          { DogBreed: { $regex: search, $options: 'i' } },
          { DogColor1: { $regex: search, $options: 'i' } },
          { DogColor2: { $regex: search, $options: 'i' } },
          { DogDob: { $regex: search, $options: 'i' } },
          { DogGender: { $regex: search, $options: 'i' } },
          { ownerName: { $regex: search, $options: 'i' } },
          { email: { $regex: search, $options: 'i' } },
          { phone: { $regex: search, $options: 'i' } },
          { address: { $regex: search, $options: 'i' } }
        ]
      };
      const registrations = await registrationModel.find(filter)
        .sort({ createdAt: sortBy })
        .skip(skip)
        .limit(limit);
      res.status(200).json({
        success: true,
        message: 'Registrations fetched successfully',
        data: { registrations }
      });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Registrations failed',
            error: error.message
        });
    }
};