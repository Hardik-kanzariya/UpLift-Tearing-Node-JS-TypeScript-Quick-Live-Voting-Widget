import { Router } from "express";
import { createPoll, deletePoll, getAllPolls, getPoll, votePoll } from "../controllers/poll.controller.js";
import { verifyToken } from "../middleware/auth.utils.js";

const router = Router();

router.post("/poll/create",verifyToken, createPoll);

router.get("/poll",verifyToken ,getPoll);

router.get("/poll/all", verifyToken , getAllPolls)

router.post("/poll/vote", votePoll); // public

router.delete("/poll/:pollId",verifyToken, deletePoll);


export default router;
