import type { Request, Response } from "express";
import Poll from "../models/poll.model.js";
import { pollCreateSchema, pollVoteSchema } from "../validation/schema.js";
import { responseUtil, errorResponseUtil } from "../utils/response.js";
import { broadcastPollUpdate } from "../sockets/poll.socket.js";
import { STATUS, ENTITY_MESSAGES, MESSAGES } from "../config/index.js";

/* ------------- Create Poll ------------------ */
export const createPoll = async (req: Request, res: Response) => {
  try {
    const { error, value } = pollCreateSchema.validate(req.body);
    if (error) {
      return responseUtil(res, STATUS.BAD_REQUEST, ENTITY_MESSAGES.VALIDATION_ERROR, {
        errors: error.details.map(d => ({ field: d.path.join("."), message: d.message })),
      });
    }

    const { question, options } = value;

    const poll = new Poll({
      question,
      options: options.map((o: string) => ({ name: o, votes: 0 })),
    });

    await poll.save();

    // emit to Socket.IO
    broadcastPollUpdate(poll);

    return responseUtil(res, STATUS.CREATED, ENTITY_MESSAGES.VOTE_SUCCESS, poll);
  } catch (err) {
    return errorResponseUtil(res, err);
  }
};

/* ------------- Get Poll ------------------ */
export const getPoll = async (req: Request, res: Response) => {
  try {
    const poll = await Poll.findOne({}).sort({ createdAt: -1});
    if (!poll) return responseUtil(res, STATUS.NOT_FOUND, MESSAGES.NOT_FOUND);

    return responseUtil(res, STATUS.SUCCESS, MESSAGES.SUCCESS, poll);
  } catch (err) {
    return errorResponseUtil(res, err);
  }
};

/* ------------------ Get All Poll ---------------------- */
export const getAllPolls = async (req : Request, res : Response) => {
  try {
    const polls = await Poll.find({}).sort({ createdAt: -1 });

    if (!polls.length) {
      return res.status(404).json({
        success: false,
        message: "No polls found",
        data: [],
      });
    }

    return res.status(200).json({
      success: true,
      message: "Polls fetched successfully",
      data: polls,
    });
  } catch (err) {
    console.error("❌ Error fetching polls:", err);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};


/* ------------- Vote Poll ------------------ */
export const votePoll = async (req: Request, res: Response) => {
  try {
    const { error, value } = pollVoteSchema.validate(req.body);
    if (error) {
      return responseUtil(res, STATUS.BAD_REQUEST, ENTITY_MESSAGES.VALIDATION_ERROR, {
        errors: error.details.map(d => ({ field: d.path.join("."), message: d.message })),
      });
    }

    const { pollId, option } = value; 

    if (!pollId) {
      return responseUtil(res, STATUS.BAD_REQUEST, "Poll ID is required");
    }

    const poll = await Poll.findById(pollId);
    if (!poll) return responseUtil(res, STATUS.NOT_FOUND, ENTITY_MESSAGES.POLL_NOT_FOUND);

    const selectedOption = poll.options.find(
      (o) => o.name.trim().toLowerCase() === option.trim().toLowerCase()
    );

    if (!selectedOption) return responseUtil(res, STATUS.BAD_REQUEST, ENTITY_MESSAGES.OPTION_NOT_FOUND, { option });

    selectedOption.votes += 1;

    await poll.save();
    broadcastPollUpdate(poll);

    return responseUtil(res, STATUS.SUCCESS, ENTITY_MESSAGES.VOTE_SUCCESS, poll);
  } catch (err) {
    return errorResponseUtil(res, err);
  }
};

/* ------------- Delete Poll ------------------ */
export const deletePoll = async (req: Request, res: Response) => {
  try {
    const { pollId } = req.params;

    if (!pollId) {
      return responseUtil(res, STATUS.BAD_REQUEST, ENTITY_MESSAGES.POLL_ID_IS_REQUIRED);
    }

    const poll = await Poll.findByIdAndDelete(pollId);

    if (!poll) {
      return responseUtil(res, STATUS.NOT_FOUND, ENTITY_MESSAGES.POLL_NOT_FOUND);
    }

    return responseUtil(res, STATUS.SUCCESS, ENTITY_MESSAGES.POLL_DELETED, poll);
  } catch (err) {
    return errorResponseUtil(res, err);
  }
};




