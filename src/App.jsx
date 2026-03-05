import React, { useState } from "react";

export default function App() {
  const [persons, setPersons] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const addPerson = () => {
    if (!name || !age) return;

    if (editIndex !== null) {
      const updated = [...persons];
      updated[editIndex] = { name, age };
      setPersons(updated);
      setEditIndex(null);
    } else {
      setPersons([...persons, { name, age }]);
    }

    setName("");
    setAge("");
  };

  const editPerson = (index) => {
    setName(persons[index].name);
    setAge(persons[index].age);
    setEditIndex(index);
  };

  const deletePerson = (index) => {
    const updated = persons.filter((_, i) => i !== index);
    setPersons(updated);
  };
  const d_deletePerson = (index) => {
    const updated = persons.filter((_, j) => j !== index);
    setPersons(updated);
  };


  return (
    <div style={{ paddingLeft: "600px", fontFamily: "Arial" }}>
      <h2>All Contacts</h2>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br/>
      <input
        placeholder="Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />
      <br/>
      <button onClick={addPerson}>
        {editIndex !== null ? "Update" : "Add"}
      </button>

      <table border="1" cellPadding="10" style={{ marginTop: "20px" }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Actions</th>
          </tr>
          
        </thead>
        <tbody>
          {persons.map((p, i) => (
            <tr key={i}>
              <td>{p.name}</td>
              <td>{p.age}</td>
              <td>
                <button onClick={() => editPerson(i)}>Edit</button>
                <button onClick={() => deletePerson(i)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}