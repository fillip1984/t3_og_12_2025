import TaskList from "~/components/TaskList";
import { HydrateClient } from "~/trpc/server";

export default async function Home() {
  return (
    <HydrateClient>
      <TaskList />
    </HydrateClient>
  );
}
