/* import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const diseases = [
  {
    name: 'Appendicitis',
    description: 'Appendicitis is the inflammation of the appendix, a small, finger-shaped pouch that extends from your colon.',
    symptoms: [
      'Pain in your lower right abdomen',
      'Loss of appetite',
      'Nausea and vomiting',
      'Low-grade fever',
      'Constipation or diarrhea',
    ],
  },
  {
    name: 'Asthma',
    description: 'Asthma is a chronic lung disease that inflames and narrows your airways.',
    symptoms: [
      'Wheezing',
      'Breathlessness',
      'Chest tightness',
      'Coughing',
    ],
  },
  {
    name: 'Bronchitis',
    description: 'Bronchitis is an inflammation of the lining of your bronchial tubes, which are the airways that carry air to your lungs.',
    symptoms: [
      'Cough',
      'Chest congestion',
      'Shortness of breath',
      'Fatigue',
    ],
  },
  {
    name: 'Diabetes',
    description: 'Diabetes is a chronic disease that affects how your body turns food into energy.',
    symptoms: [
      'Increased thirst',
      'Frequent urination',
      'Extreme hunger',
      'Unexplained weight loss',
      'Blurred vision',
      'Slow-healing sores',
    ],
  },
  {
    name: 'Dysentery',
    description: 'Dysentery is an infection that causes diarrhea with blood or mucus.',
    symptoms: [
      'Diarrhea with blood or mucus',
      'Abdominal cramps',
      'Fever',
      'Nausea',
      'Vomiting',
    ],
  },
  {
    name: 'Heart Disease',
    description: 'Heart disease is a general term used to describe a range of conditions that affect your heart.',
    symptoms: [
      'Chest pain or discomfort',
      'Shortness of breath',
      'Fatigue',
      'Irregular heartbeat',
      'Lightheadedness',
      'Sweating',
    ],
  },
  {
    name: 'High Blood Pressure',
    description: 'High blood pressure, also known as hypertension, is a condition in which the force of blood pushing against your artery walls is too high.',
    symptoms: [
      'Often no symptoms',
      'Headache',
      'Fatigue',
      'Shortness of breath',
      'Nosebleeds',
    ],
  },
  {
    name: 'Jaundice',
    description: 'Jaundice is a condition in which your skin and the whites of your eyes turn yellow.',
    symptoms: [
      'Yellowing of the skin and eyes',
      'Dark urine',
      'Light-colored stools',
      'Fatigue',
      'Abdominal pain',
      'Loss of appetite',
    ],
  },
  {
    name: 'Malaria',
    description: 'Malaria is a serious, sometimes fatal disease caused by a parasite that is transmitted through the bite of an infected Anopheles mosquito.',
    symptoms: [
      'Fever',
      'Chills',
      'Sweats',
      'Headache',
      'Muscle aches',
      'Fatigue',
      'Nausea and vomiting',
      'Diarrhea',
    ],
  },
  {
    name: 'Mumps',
    description: 'Mumps is a viral infection that mainly affects your salivary glands.',
    symptoms: [
      'Pain and swelling of the salivary glands',
      'Fever',
      'Headache',
      'Muscle aches',
      'Fatigue',
      'Loss of appetite',
    ],
  },
];

const SymptomChecker = () => {
  const [selectedDisease, setSelectedDisease] = useState(null);

  const handleDiseasePress = (disease) => {
    setSelectedDisease(disease);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Symptom Checker</Text>

      <View style={styles.diseaseList}>
        {diseases.map((disease) => (
          <TouchableOpacity
            key={disease.name}
            onPress={() => handleDiseasePress(disease)}
            style={styles.diseaseItem}
          >
            <Text style={styles.diseaseName}>{disease.name}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {selectedDisease && (
        <View style={styles.diseaseDetails}>
          <Text style={styles.diseaseName}>{selectedDisease.name}</Text>
          <Text style={styles.diseaseDescription}>{selectedDisease.description}</Text>
          <Text style={styles.symptomTitle}>Symptoms:</Text>
          <View style={styles.symptomList}>
            {selectedDisease.symptoms.map((symptom, index) => (
              <Text key={index} style={styles.symptomItem}>{symptom}</Text>
            ))}
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  diseaseList: {
    marginBottom: 20,
  },
  diseaseItem: {
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    marginBottom: 10,
  },
  diseaseName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  diseaseDetails: {
    padding: 20,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
  },
  diseaseDescription: {
    fontSize: 16,
    marginBottom: 10,
  },
  symptomTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  symptomList: {
    marginLeft: 20,
  },
  symptomItem: {
    fontSize: 16,
    marginBottom: 5,
  },
});

export default SymptomChecker;
*/