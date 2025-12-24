import TodoList from "~/components/TodoList";
import { HydrateClient } from "~/trpc/server";

export default async function Home() {
  return (
    <HydrateClient>
      <TodoList />
    </HydrateClient>
  );
}
