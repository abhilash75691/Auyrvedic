import React from 'react'
import { Link } from 'react-router-dom';

function Home() {
  return (
    <center>
    <div>
      <header className="bg-teal-500 p-4 text-white text-center">
        <h1 className="text-2xl font-bold">Farm Easy</h1>
      </header>

      <main className="p-4 space-y-4">
        <Link to= "./symptoms">
        <Card 
          title="Symptom Checker" 
          description="Check symptoms of some common plant diseases ..."
          icon="🌿"
          alt="symptom-checker"
        />
        </Link>
        
        <Link to= "./daignosis">
        <Card 
          title="Diagnosis" 
          description="Diagnose using observed symptoms ..."
          icon="🩺"
          alt="diagnosis"
        />
        </Link>
        
        <Card 
          title="Product Request" 
          description="Make a prescription request to Farmer ..."
          icon="📝"
          alt="product-request"
        />
        
        <Link to= "./herbal">
          <Card 
            title="Crops" 
            description="Some  Crops and  Thier Prices  ..."
            icon="🌿"
            alt="Crops"
          />
          </Link>
        
        <Card 
          title="input Symptoms" 
          description="input Symptoms of the plant diseases..."
          icon="⚖️"
          alt="Symptom checker"
        />
        
        <Card 
          title="Ayurvedic Plants" 
          description="Suggets Some of the Ayurvedic Plants ..."
          icon="🌿"
          alt="ayurvedic-Plants"
        />
        
        <Card 
          title="Feedback" 
          description="Give a feedback about the application ..."
          icon="📝"
          alt="feedback"
        />
        
        <Card 
          title="About FramEasy App" 
          description="Get an idea of FE application ..."
          icon="ℹ️"
          alt="about-at-app"
        />
        
        <Card 
          title="About Developer" 
          description="Get an idea of the developer of FE application ..."
          icon="👤"
          alt="about-developer"
        />
      </main>
    </div>
    </center>
  );
}

function Card({ title, description, icon, alt }) {
  return (
    <div className="flex items-center bg-white shadow-md rounded-lg p-4">
      <img 
        aria-hidden="true" 
        alt={alt} 
        src={`https://openui.fly.dev/openui/24x24.svg?text=${encodeURIComponent(icon)}`} 
        className="mr-3" 
      />
      <div>
        <h2 className="font-semibold">{title}</h2>
        <p className="text-zinc-600">{description}</p>
      </div>
    </div>
  )
}

export default Home
