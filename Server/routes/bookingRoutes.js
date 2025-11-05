import express from 'express';
import { checkAvailabilityOfCar } from '../controllers/bookingController.js';
import protect from '../middleware/auth.js';



const bookingRouter = express.Router();

bookingRouter.post('/check-availability', checkAvailabilityOfCar)
bookingRouter.post('/create', protect, checkAvailabilityOfCar)
bookingRouter.get('/user', protect, checkAvailabilityOfCar)
bookingRouter.get('/owner', protect, checkAvailabilityOfCar)
bookingRouter.post('/change-status', protect, checkAvailabilityOfCar)

export default bookingRouter;