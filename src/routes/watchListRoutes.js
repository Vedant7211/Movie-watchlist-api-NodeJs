import express from "express";
import { addWatchListItem , removeWatchListItem , updateWatchListItem} from "../controllers/watchListController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { validateRequestMiddleware } from "../middleware/validateRequestMiddleware.js";
import { addWatchListSchema , updateWatchListSchema } from "../validators/watchListValidators.js";

const router = express.Router();


router.post("/",authMiddleware, validateRequestMiddleware(addWatchListSchema) , addWatchListItem);
router.put("/:id", authMiddleware, validateRequestMiddleware(updateWatchListSchema) , updateWatchListItem);
router.delete("/:id", authMiddleware, removeWatchListItem);



export default router;
