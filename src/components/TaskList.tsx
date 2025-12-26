"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Calendar, ChevronRightIcon } from "lucide-react";

import type { TaskType } from "~/server/api/types";
import { useTRPC } from "~/trpc/react";
import { Button } from "./ui/button";
import { Checkbox } from "./ui/checkbox";
import { Input } from "./ui/input";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "./ui/item";
import Loading from "./ui/loading";
import { Spinner } from "./ui/spinner";

export default function TaskList() {
  const trpc = useTRPC();
  const {
    data: tasks,
    isLoading,
    isError,
    refetch,
  } = useQuery(trpc.task.readAll.queryOptions());

  if (isLoading || isError) {
    return <Loading isLoading={isLoading} isError={isError} retry={refetch} />;
  }

  if (tasks) {
    return (
      <div className="flex w-full grow flex-col gap-4 overflow-hidden p-3 md:mx-auto md:max-w-200">
        <h4>Tasks</h4>
        <div>
          {tasks.filter((task) => task.completed).length}/{tasks.length}
        </div>
        <div className="flex flex-col gap-2 overflow-y-auto p-3 pb-24">
          {tasks?.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
        <AddTask />
      </div>
    );
  }
}

const TaskCard = ({ task }: { task: TaskType }) => {
  const trpc = useTRPC();
  const queryClient = useQueryClient();
  const updateTask = useMutation(
    trpc.task.update.mutationOptions({
      onSuccess: () => {
        queryClient.invalidateQueries(trpc.task.pathFilter());
      },
    }),
  );

  return (
    <Item variant={"outline"}>
      <ItemMedia>
        {updateTask.isPending ? (
          <Spinner />
        ) : (
          <Checkbox
            checked={task.completed}
            onClick={() =>
              updateTask.mutateAsync({
                id: task.id,
                completed: !task.completed,
              })
            }
          />
        )}
      </ItemMedia>
      <ItemContent>
        <ItemTitle>{task.title}</ItemTitle>
        <ItemDescription>
          <span className={!task.description ? "text-muted" : ""}>
            {task.description ?? "no description"}
          </span>
          <Calendar /> {task.createdAt.toLocaleTimeString()}
        </ItemDescription>
      </ItemContent>
      <ItemActions>
        <ChevronRightIcon />
      </ItemActions>
    </Item>
  );
};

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
        placeholder="Add new task..."
      ></Input>
      <Button onClick={handleCreateTask} isLoading={createTask.isPending}>
        Add
      </Button>
    </div>
  );
};
