"use client";

import { Trash2 } from "lucide-react";
import { useState } from "react";

export function DeleteButton({ id, onDelete, title }: { id: string, onDelete: (id: string) => Promise<void>, title: string }) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (window.confirm(`Are you sure you want to delete "${title}"?`)) {
      setIsDeleting(true);
      try {
        await onDelete(id);
      } catch (error) {
        alert("Failed to delete");
        setIsDeleting(false);
      }
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={isDeleting}
      className="p-2 rounded-lg hover:bg-red-500/10 text-red-500 transition-colors disabled:opacity-50"
    >
      <Trash2 size={18} />
    </button>
  );
}
