import { Button } from "./button";
import { Spinner } from "./spinner";

export default function Loading({
  isLoading,
  isError,
  retry,
}: {
  isLoading: boolean;
  isError: boolean;
  retry: () => void;
}) {
  return (
    <div className="mt-40 flex grow flex-col items-center">
      {isLoading && <Spinner className="mx-auto h-24 w-24" />}

      {isError && (
        <div className="my-8 flex flex-col items-center justify-center gap-2">
          <p>An occurred has occurred, would you like to try?</p>
          <Button
            variant={"default"}
            size={"lg"}
            onClick={retry}
            className="text-xl"
          >
            Retry
          </Button>
        </div>
      )}
    </div>
  );
}
