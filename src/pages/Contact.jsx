import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const submit = (e) => {
    e.preventDefault();
    alert("Message Sent!");
  };

  return (
    <form onSubmit={submit} className="p-10 flex flex-col gap-4">
      <input placeholder="Name" onChange={(e) => setForm({...form, name: e.target.value})} />
      <input placeholder="Email" onChange={(e) => setForm({...form, email: e.target.value})} />
      <textarea placeholder="Message" onChange={(e) => setForm({...form, message: e.target.value})} />
      <button className="bg-blue-600 text-white p-2">Send</button>
    </form>
  );
}

export default Contact;