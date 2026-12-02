import { Skeleton } from "../ui/skeleton";

const barHeights = [200, 180, 150, 120, 100];

const Loading = () => {
  return (
    <div>
      <Skeleton className="h-48.5 w-full lg:w-1/2 mb-8 rounded-xl" />
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-2 mb-8">
        <Skeleton className="h-17.5 rounded-xl" />
        <Skeleton className="h-17.5 rounded-xl" />
        <Skeleton className="h-17.5 rounded-xl" />
        <Skeleton className="h-17.5 rounded-xl" />
      </div>

      <div className="grid md:grid-cols-2 gap-4 justify-items-center">
        <div className="flex items-end gap-4">
          {barHeights.map((h, i) => (
            <Skeleton
              key={i}
              className="rounded w-20"
              style={{ height: `${h}px` }}
            />
          ))}
        </div>

        <div className="flex items-end gap-4">
          {barHeights.map((h, i) => (
            <Skeleton
              key={i}
              className="rounded w-20"
              style={{ height: `${h}px` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Loading;
