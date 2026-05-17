import React from "react";

const EditFrom = ({ editForm }) => {
  console.log("EditFrom received editTask:", editForm);
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Edit form submitted with value:", editForm);
  };
  return (
    <form onSubmit={handleSubmit} class="max-w-sm mx-auto space-y-4">
      <div>
        <label
          for="visitors"
          class="block mb-2.5 text-sm font-medium text-heading"
        >
          Edit Task
        </label>
        <input
          type="text"
          id="visitors"
          class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
          placeholder=""
          required
          value={editForm}
        />
      </div>
    </form>
  );
};

export default EditFrom;
