import { createRequestAction } from "../request-action";
import type { Session } from "./types";

export const fetchUsersAction = createRequestAction<void, Session[]>('auth/fetchUsers')
