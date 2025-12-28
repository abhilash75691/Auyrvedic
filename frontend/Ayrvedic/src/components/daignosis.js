import React, { useState } from 'react';

const ContactList = () => {
  const [symptom1, setSymptom1] = useState('');
  const [symptom2, setSymptom2] = useState('');
  const [symptom3, setSymptom3] = useState('');
  const [symptom4, setSymptom4] = useState('');

  const handleSubmit = () => {
    console.log('Selected Symptoms:', symptom1, symptom2, symptom3, symptom4);
    alert('Submitted! Check console for selected symptoms.');
  };

  return (
    <div>
      <div className="toolbar">
        <span className="toolbar-title">Contact List</span>
      </div>

      <div className="container">
        <div>
          <label className="symptom-label">Symptom 01</label>
          <select
            className="spinner"
            value={symptom1}
            onChange={(e) => setSymptom1(e.target.value)}
          >
            <option value="">Select...</option>
            <option value="symptom1_option1">Option 1</option>
            <option value="symptom1_option2">Option 2</option>
          </select>

          <label className="symptom-label">Symptom 02</label>
          <select
            className="spinner"
            value={symptom2}
            onChange={(e) => setSymptom2(e.target.value)}
          >
            <option value="">Select...</option>
            <option value="symptom2_option1">Option 1</option>
            <option value="symptom2_option2">Option 2</option>
          </select>

          <label className="symptom-label">Symptom 03</label>
          <select
            className="spinner"
            value={symptom3}
            onChange={(e) => setSymptom3(e.target.value)}
          >
            <option value="">Select...</option>
            <option value="symptom3_option1">Option 1</option>
            <option value="symptom3_option2">Option 2</option>
          </select>

          <label className="symptom-label">Symptom 04</label>
          <select
            className="spinner"
            value={symptom4}
            onChange={(e) => setSymptom4(e.target.value)}
          >
            <option value="">Select...</option>
            <option value="symptom4_option1">Option 1</option>
            <option value="symptom4_option2">Option 2</option>
          </select>

          <button className="submit-button" onClick={handleSubmit}>
            SUBMIT
          </button>
        </div>
      </div>
    </div>
  );
};

export default daignosis;
