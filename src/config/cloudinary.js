import { v2 as cloudinary } from 'cloudinary';

// Configure Cloudinary
cloudinary.config({
  cloud_name: 'dntxhmnrw', // Replace with your actual cloud name from Cloudinary dashboard
  api_key: '367377494514843',
  api_secret: '5CZF-WDDaT0bit9aolUrnrvI45A',
  secure: true
});

export default cloudinary;
