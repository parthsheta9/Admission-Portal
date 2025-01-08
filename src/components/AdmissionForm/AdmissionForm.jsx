import React, { useState } from "react";
import "./AdmissionForm.css";

const AdmissionForm = () => {
  const [formData, setFormData] = useState({
    englischerName: "",
    sprachnachweis: "Englisch Pflicht",
    semester: "SoSe 2023",
    weitereSprachnachweise: "Ja",
    auslandsstudium: "Ja",
    praktika: "Ja",
    berufserfahrungen: "Ja",
    außerfachlicheInteressen: "Ja",
    bewerbungStart: "",
    bewerbungEnde: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleReset = () => {
    setFormData({
      englischerName: "",
      sprachnachweis: "Englisch Pflicht",
      semester: "SoSe 2023",
      weitereSprachnachweise: "Ja",
      auslandsstudium: "Ja",
      praktika: "Ja",
      berufserfahrungen: "Ja",
      außerfachlicheInteressen: "Ja",
      bewerbungStart: "",
      bewerbungEnde: "",
    });
  };

  const handleSubmit = () => {
    // Implement your form submission logic here
    console.log("Form submitted:", formData);
  };

  return (
    <div className="app">
      <h1>Application Form</h1>
      <form>
        <div className="form-group">
          <label htmlFor="englischerName">
            Englischer Name des Studienganges:
          </label>
          <input
            type="text"
            id="englischerName"
            name="englischerName"
            value={formData.englischerName}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="sprachnachweis">Sprachnachweis:</label>
          <select
            id="sprachnachweis"
            name="sprachnachweis"
            value={formData.sprachnachweis}
            onChange={handleChange}
          >
            <option value="Englisch Pflicht">Englisch Pflicht</option>
            <option value="Deutsch Pflicht">Deutsch Pflicht</option>
            <option value="Deutsch und Englisch Pflicht">
              Deutsch und Englisch Pflicht
            </option>
            <option value="Deutsch oder Englisch Pflicht">
              Deutsch oder Englisch Pflicht
            </option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="semester">Zum Semester:</label>
          <select
            id="semester"
            name="semester"
            value={formData.semester}
            onChange={handleChange}
          >
            <option value="SoSe 2023">SoSe 2023</option>
            <option value="WiSe 2024/25">WiSe 2024/25</option>
            <option value="SoSe 2024">SoSe 2024</option>
            <option value="WiSe 2024/25">WiSe 2024/25</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="weitereSprachnachweise">
            Weitere Sprachnachweise anzeigen:
          </label>
          <select
            id="weitereSprachnachweise"
            name="weitereSprachnachweise"
            value={formData.weitereSprachnachweise}
            onChange={handleChange}
          >
            <option value="Ja">Ja</option>
            <option value="Nein">Nein</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="auslandsstudium">Auslandsstudium abfragen:</label>
          <select
            id="auslandsstudium"
            name="auslandsstudium"
            value={formData.auslandsstudium}
            onChange={handleChange}
          >
            <option value="Ja">Ja</option>
            <option value="Nein">Nein</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="praktika">Praktika abfragen:</label>
          <select
            id="praktika"
            name="praktika"
            value={formData.praktika}
            onChange={handleChange}
          >
            <option value="Ja">Ja</option>
            <option value="Nein">Nein</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="berufserfahrungen">Berufserfahrungen abfragen:</label>
          <select
            id="berufserfahrungen"
            name="berufserfahrungen"
            value={formData.berufserfahrungen}
            onChange={handleChange}
          >
            <option value="Ja">Ja</option>
            <option value="Nein">Nein</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="außerfachlicheInteressen">
            Außerfachliche Interessen und Aktivitäten abfragen:
          </label>
          <select
            id="außerfachlicheInteressen"
            name="außerfachlicheInteressen"
            value={formData.außerfachlicheInteressen}
            onChange={handleChange}
          >
            <option value="Ja">Ja</option>
            <option value="Nein">Nein</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="bewerbungStart">Bewerbungstart:</label>
          <input
            type="date"
            id="bewerbungStart"
            name="bewerbungStart"
            value={formData.bewerbungStart}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="bewerbungEnde">Bewerbungsende:</label>
          <input
            type="date"
            id="bewerbungEnde"
            name="bewerbungEnde"
            value={formData.bewerbungEnde}
            onChange={handleChange}
          />
        </div>

        <div className="buttons">
          <button type="button" onClick={handleReset}>
            Zurücksetzen
          </button>
          <button type="button" onClick={handleSubmit}>
            Speichern
          </button>
          <button type="button" onClick={() => window.close()}>
            Schließen
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdmissionForm;
