import { Trash2 } from "lucide-react";

import { type Item } from "../utils";

type ItemCardProps = Item & {
  onDelete: (id: string) => void;
};

const categoryColors = {
  urgent: "bg-red-500",
  important: "bg-yellow-500",
  normal: "bg-blue-500",
  low: "bg-green-500",
};

const ItemCard = ({
  id,
  title,
  description,
  category,
  onDelete,
}: ItemCardProps) => {
  return (
    <article className="w-full rounded-lg border shadow-sm">
      <div className="flex flex-row items-center justify-between p-6 pb-2">
        <h3 className="text-lg font-semibold leading-none tracking-tight">
          {title}
        </h3>
        <button
          aria-label={`Delete task : ${id}`}
          onClick={() => onDelete(id)}
          className="inline-flex w-9 items-center justify-center"
        >
          <Trash2 className="size-4" />
        </button>
      </div>

      <div className="p-6 pt-2">
        <p className="text-sm mb-2">{description}</p>
        <div
          className={`inline-block text-white text-xs font-semibold px-2 py-1 rounded ${
            categoryColors[category] || "bg-gray-500"
          }`}
        >
          {category}
        </div>
      </div>
    </article>
  );
};

export default ItemCard;
