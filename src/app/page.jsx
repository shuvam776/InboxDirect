"use client";

import { emailgetter } from "./services/emailgetter.js";

export default function Home() {
  async function handleFile(e) {
    const file = e.target.files[0];

    const emails = await emailgetter(file);

    console.log(emails);
    alert(emails.join("\n"));
  }

  return (
    <div>
      <button>
        
        <input type="file" class='bg-amber-50 text-black border-2 shadow-2xl' accept=".csv,.xlsx,.xls" onChange={handleFile}/>
      </button>
    </div>
  );
}
