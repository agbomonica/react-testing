import { useState } from "react";
import { type ItemWithoutID, type ItemCategory } from "../utils";

const Form = ({ onSubmit }: { onSubmit: (item: ItemWithoutID) => void }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<ItemCategory | "">("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!title || !description || !category) return;

    onSubmit({ title, description, category: category });
    setTitle("");
    setDescription("");
    setCategory("");
  };

  const labelStyles = "text-sm font-medium leading-none block mb-2";
  const inputStyles = "flex h-10 w-full rounded-md border px-3 py-2 text-sm";

  return (
    <div className="max-w-xl">
      <h2 className="text-xl font-semibold mb-2">Add New Task</h2>

      <form onSubmit={handleSubmit} className="space-y-4 mb-8">
        {/* Title */}
        <div>
          <label htmlFor="title" className={labelStyles}>
            Title
          </label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className={inputStyles}
          />
        </div>

        {/* Description */}
        <div>
          <label htmlFor="description" className={labelStyles}>
            Description
          </label>
          <input
            type="text"
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            className={inputStyles}
          />
        </div>

        {/* Category */}
        <div>
          <label htmlFor="category" className={labelStyles}>
            Category
          </label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value as ItemCategory)}
            className={inputStyles}
            required
          >
            <option value="" disabled>
              Select a category
            </option>
            <option value="urgent">Urgent</option>
            <option value="important">Important</option>
            <option value="normal">Normal</option>
            <option value="low">Low</option>
          </select>
        </div>

        <button className="rounded text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 h-10 px-4 py-2">
          Add Task
        </button>
      </form>
    </div>
  );
};

export default Form;
