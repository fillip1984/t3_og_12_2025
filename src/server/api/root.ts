import { postRouter } from "./routers/post";
import { taskRouter } from "./routers/task";
import { createTRPCRouter } from "./trpc";

/**
 * This is the primary router for your server.
 *
 * All routers added in /api/routers should be manually added here.
 */
export const appRouter = createTRPCRouter({
  post: postRouter,
  task: taskRouter,
});

// export type definition of API
export type AppRouter = typeof appRouter;
