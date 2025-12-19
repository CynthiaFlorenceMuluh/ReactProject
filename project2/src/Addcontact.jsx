import { useRef, useState } from "react";
import { useContacts } from "./Contactcontext";

export default function Addcontact() {
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const { addContact } = useContacts();
  const inputRef = useRef(null);

  const handleAddContact = () => {
    if (contactName.trim() === "") {
      alert("Please enter contact name");
      return;
    }
    addContact({ name: contactName, email: email.trim(), phone: phone.trim() });
    setContactName("");
    setEmail("");
    setPhone("");
    if (inputRef.current) inputRef.current.focus();
  };

  return (
    <div className="d-flex gap-2">
      <input
        value={contactName}
        onChange={(e) => setContactName(e.target.value)}
        type="text"
        className="form-control"
        placeholder="Enter contact name"
        ref={inputRef}
      />
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        type="email"
        className="form-control"
        placeholder="Enter email"
      />
      <input
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        type="tel"
        className="form-control"
        placeholder="Enter phone"
      />

      <button className="btn btn-primary" onClick={handleAddContact}>
        Add Contact
      </button>
    </div>
  );
}