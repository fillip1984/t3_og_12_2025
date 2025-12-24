"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTRPC } from "~/trpc/react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useState } from "react";

export default function TaskList() {
  const trpc = useTRPC();
  const {
    data: tasks,
    isLoading,
    isError,
    refetch,
    error,
  } = useQuery(trpc.task.readAll.queryOptions());

  return (
    <div>
      Tasks
      {isError ? <div>Error loading tasks: {error?.message}</div> : "Worked"}
      {tasks?.map((task) => (
        <div key={task.id}>{task.title}</div>
      ))}
      <AddTask />
    </div>
  );
}

const AddTask = () => {
  const [title, setTitle] = useState("");
  const trpc = useTRPC();
  const queryClient = useQueryClient();
  const createTask = useMutation(
    trpc.task.create.mutationOptions({
      onSuccess: () => {
        queryClient.invalidateQueries(trpc.task.pathFilter());
      },
    }),
  );

  const handleCreateTask = () => {
    createTask.mutateAsync({ title });
    setTitle("");
  };
  return (
    <div className="flex flex-col gap-1">
      <Input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      ></Input>
      <Button onClick={handleCreateTask}>Add</Button>
    </div>
  );
};
