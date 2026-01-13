import { useState } from "react";

export default function Faq() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <h2>FAQ</h2>
      <button onClick={() => setOpen(!open)}>
        What diplomas are offered?
      </button>
      {open && <p>School of Infocomm offers IT, AI, and more.</p>}
    </div>
  );
}
