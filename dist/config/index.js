// config/status.ts
// HTTP Status Codes
export const STATUS = {
    SUCCESS: 200,
    CREATED: 201,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    INTERNAL_SERVER_ERROR: 500,
};
// Generic Messages
export const MESSAGES = {
    SUCCESS: "Success",
    SERVER_ERROR: "Server Error",
    NOT_FOUND: "Resource not found",
    UNAUTHORIZED: "Unauthorized",
    FORBIDDEN: "Forbidden",
    INVALID_OBJECT_ID: "Invalid ObjectId",
};
// CRUD Actions
export const ACTIONS = {
    CREATE: "created",
    UPDATE: "updated",
    DELETE: "deleted",
    FETCH: "fetched",
};
// Action Verbs (optional, useful for logs)
export const ACTION_VERBS = {
    CREATE: "create",
    UPDATE: "update",
    DELETE: "delete",
    FETCH: "fetch",
};
// Entity-specific Messages
export const ENTITY_MESSAGES = {
    QUESTION_AND_OPTIONS_REQUIRED: "Question and options are required",
    POLL_NOT_FOUND: "Poll not found",
    VOTE_SUCCESS: "Vote recorded successfully",
    OPTION_NOT_FOUND: "Option not found",
    VALIDATION_ERROR: "Validation error",
    YOU_HAVE_ALREADY_VOTED: "You have already voted for this option",
    POLL_DELETED: "Poll deleted successfully",
    POLL_ID_IS_REQUIRED: "Poll ID is required",
    USER_LOGGED_IN: "User logged in successfully",
    USER_ALREADY_EXISTS: "User already exists with this email",
    USER_REGISTERED: "User registered successfully",
    INVALID_EMAIL_OR_PASSWORD: "Invalid email or password",
};
//# sourceMappingURL=index.js.map