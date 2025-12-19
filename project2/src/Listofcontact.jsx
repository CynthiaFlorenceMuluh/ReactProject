import { useContacts } from "./Contactcontext";
export default function ListOfContact(){
  const { contacts, deleteContact } = useContacts();
        
  return (
    <div className="container my-5 border border-primary rounded p-5">
      <h1>{contacts.length} contacts are stored</h1>
      <ul className="list-group">
        {contacts.map((contact, idx) => {
          const name = typeof contact === "string" ? contact : contact?.name ?? "Unnamed";
          const email = contact?.email ?? "";
          const phone = contact?.phone ?? "";
          return (
            <li key={contact?.id ?? idx} className="list-group-item py-4 d-flex justify-content-between align-items-start">
              <div>
                <div><strong>{name}</strong></div>
                {email && <div className="text-muted">{email}</div>}
                {phone && <div className="text-muted">{phone}</div>}
              </div>
              <div>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => {
                    if (confirm('Delete ${name}?')) deleteContact(name);
                  }}
                >
                  Delete
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>

  );
       

}