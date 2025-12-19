import { createContext, useContext, useState } from "react";

const ContactsContext = createContext();

export function ContactsProvider({ children }) {
  const [contacts, setContacts] = useState([]);
  const [email, setEmail] = useState([]);
  const [phone, setPhone] = useState([]);

  // store contact objects: { name, email, phone }
  const addContact = (contact) => {
    setContacts((prevContacts) => [...prevContacts, contact]);
  };

  const deleteContact = (contactName) => {
    setContacts((prevContacts) =>
      prevContacts.filter((c) =>
        typeof c === "string" ? c !== contactName : c.name !== contactName
      )
    );
  };

  const addEmail = (emailValue) => {
    setEmail((prevEmail) => [...prevEmail, emailValue]);
  };

  const addPhone = (phoneValue) => {
    setPhone((prevPhone) => [...prevPhone, phoneValue]);
  };

  const deleteEmail = (emailValue) => {
    setEmail((prevEmail) => prevEmail.filter((e) => e !== emailValue));
  };

  const deletePhone = (phoneValue) => {
    setPhone((prevPhone) => prevPhone.filter((p) => p !== phoneValue));
  };

  return (
    <ContactsContext.Provider
      value={{
        contacts,
        addContact,
        addEmail,
        addPhone,
        deleteContact,
        deleteEmail,
        deletePhone,
      }}
    >
      {children}
    </ContactsContext.Provider>
  );
}

export const useContacts= () => {
  return useContext(ContactsContext);
};

    