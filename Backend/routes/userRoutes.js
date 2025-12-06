import express from 'express';
import { registerUser, loginUser , getAllUsers , deleteUser ,moveToTrash , getTrashUsers, unbanUser} from '../controllers/userController.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser); 
router.get('/', getAllUsers);

//For admin to get all users including trashed ones
router.get("/trash", getTrashUsers);
router.put("/trash/:id", moveToTrash);
router.put("/unban/:id", unbanUser);
router.delete("/:id", deleteUser);



export default router;
