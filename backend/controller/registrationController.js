 const registrationModel = require('../models/registration');
 
  exports.createRegistration = async (req, res) => {
    try {
        const requiredFields = [
          'DogName',
          'DogBreed',
          'DogColor1',
          'DogColor2',
          'DogDob',
          'DogGender',
          'ownerName',
          'email',
          'phone',
          'address'
        ];

        const missingFields = requiredFields.filter((field) => {
          const value = req.body[field];
          return value === undefined || value === null || String(value).trim() === '';
        });

        if (missingFields.length > 0) {
          return res.status(400).json({
            success: false,
            message: `Missing required fields: ${missingFields.join(', ')}`
          });
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^[6-9]\d{9}$/;

        if (!emailRegex.test(req.body.email)) {
          return res.status(400).json({
            success: false,
            message: 'Invalid email format'
          });
        }

        if (!phoneRegex.test(req.body.phone)) {
          return res.status(400).json({
            success: false,
            message: 'Invalid phone number format'
          });
        }

        const dobDate = new Date(req.body.DogDob);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (Number.isNaN(dobDate.getTime())) {
          return res.status(400).json({
            success: false,
            message: 'Invalid dog date of birth'
          });
        }

        if (dobDate >= today) {
          return res.status(400).json({
            success: false,
            message: 'Dog date of birth must be in the past'
          });
        }

        const payload = {
          ...req.body,
          DogDob: dobDate
        };

        const registration = await registrationModel.create(payload);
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
      const parsedPage = Math.max(parseInt(page, 10) || 1, 1);
      const parsedLimit = Math.max(parseInt(limit, 10) || 10, 1);
      const skip = (parsedPage - 1) * parsedLimit;
      const sortBy = sort === 'desc' ? -1 : 1;
      const filter = search
        ? {
            $or: [
              { DogName: { $regex: search, $options: 'i' } },
              { DogBreed: { $regex: search, $options: 'i' } },
              { DogColor1: { $regex: search, $options: 'i' } },
              { DogColor2: { $regex: search, $options: 'i' } },
              { DogGender: { $regex: search, $options: 'i' } },
              { ownerName: { $regex: search, $options: 'i' } },
              { email: { $regex: search, $options: 'i' } },
              { phone: { $regex: search, $options: 'i' } },
              { address: { $regex: search, $options: 'i' } }
            ]
          }
        : {};

      const total = await registrationModel.countDocuments(filter);
      const registrations = await registrationModel.find(filter)
        .sort({ createdAt: sortBy })
        .skip(skip)
        .limit(parsedLimit);
      res.status(200).json({
        success: true,
        message: 'Registrations fetched successfully',
        data: {
          registrations,
          pagination: {
            total,
            page: parsedPage,
            limit: parsedLimit,
            pages: Math.ceil(total / parsedLimit)
          }
        }
      });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Registrations failed',
            error: error.message
        });
    }
};