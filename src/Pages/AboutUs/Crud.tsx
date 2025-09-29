// import { useState } from "react";

// interface Props {
//   label: String;
//   button: String;
// }
// export default function Crud({ label, button }: Props) {
//   const [value, setValue] = useState("");

//   const handleClick = () => {
//     if (value.trim() === "") return;
//     console.log("Submitted:", value);
//     setValue(""); // clear after submit
//   };

//   return (
//     <div>
//       <div className="form">
//         <label>{label}</label>

//         <input type="text" placeholder="Add Text"></input>

//         <button className="btn" onClick={handleClick}>
//           {button}
//         </button>
//       </div>
//     </div>
//   );
// }

import { useState } from "react";

interface Props {
  label: string;
  button: string;
}

export default function Crud({ label, button }: Props) {
  const [value, setValue] = useState("");
  const [items, setItems] = useState<string[]>([]);
  const [editIndex, setEditIndex] = useState<number | null>(null);

  const handleClick = () => {
    if (value.trim() === "") {
      console.log("⚠️ No value entered!");
      return;
    }

    if (editIndex !== null) {
      // update existing item
      const updated = [...items];
      updated[editIndex] = value;
      setItems(updated);
      console.log("✏️ Updated:", value);
      setEditIndex(null);
    } else {
      // add new item
      setItems([...items, value]);
      console.log("✅ Submitted:", value);
    }

    setValue(""); // clear input
  };

  const handleEdit = (index: number) => {
    setValue(items[index]); // load value into input
    setEditIndex(index); // mark which item is being edited
    console.log("🔄 Editing item:", items[index]);
  };

  const handleDelete = (index: number) => {
    const filtered = items.filter((_, i) => i !== index);
    setItems(filtered);
    console.log("🗑️ Deleted item at index", index);
  };

  return (
    <div>
      <div className="container">
        <div className="form">
          <label>{label}</label>
          <input
            type="text"
            placeholder="Add Text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
          <button className="btn" onClick={handleClick}>
            {editIndex !== null ? "Update" : button}
          </button>

          {/* List of items */}
          <ul>
            {items.map((item, index) => (
              <li key={index}>
                {item} <button onClick={() => handleEdit(index)}>Edit</button>{" "}
                <button onClick={() => handleDelete(index)}>Delete</button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
