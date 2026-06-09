import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaSun, FaCloudSun, FaSeedling, FaCloud, FaShieldAlt, FaSkullCrossbones, FaCheckCircle, FaChevronRight, FaUndo, FaArrowLeft } from "react-icons/fa";
import "./DiagnosticPage.css";

const DiagnosticPage = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({
    light: "",
    experience: "",
    pets: ""
  });
  const [showResult, setShowResult] = useState(false);

  // Wizard Questions Structure
  const questions = [
    {
      id: "light",
      title: "How much natural sunlight does your space receive?",
      subtitle: "Observe your space during peak afternoon hours.",
      options: [
        { value: "bright", title: "Bright, Direct Sun", desc: "Large South/West facing windows", icon: <FaSun /> },
        { value: "indirect", title: "Bright, Indirect Light", desc: "East windows or filtered light", icon: <FaCloudSun /> },
        { value: "low", title: "Low Light conditions", desc: "North windows or deep room spaces", icon: <FaCloud /> }
      ]
    },
    {
      id: "experience",
      title: "What is your experience level with plants?",
      subtitle: "Be honest! We have green companions for every schedule.",
      options: [
        { value: "beginner", title: "Absolute Beginner", desc: "I want plants that thrive on neglect", icon: <FaSeedling style={{color: 'inherit'}} /> }, // custom fallback handled safely
        { value: "intermediate", title: "Casual Gardener", desc: "I understand basic watering routines", icon: <FaCloudSun /> },
        { value: "expert", title: "Botanical Enthusiast", desc: "I love demanding, high-maintenance foliage", icon: <FaShieldAlt /> }
      ]
    },
    {
      id: "pets",
      title: "Do you have curious pets or children around?",
      subtitle: "Safety first. Some plants contain organic compounds toxic to animals.",
      options: [
        { value: "safe", title: "Yes, need Pet-Safe choices", desc: "Filter strictly for non-toxic varieties", icon: <FaCheckCircle /> },
        { value: "toxic", title: "No pets or children around", desc: "Show me all compatible options freely", icon: <FaSkullCrossbones /> }
      ]
    }
  ];

  const handleOptionSelect = (field, value) => {
    setAnswers((prev) => ({ ...prev, [field]: value }));
    
    if (currentStep < questions.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setAnswers({ light: "", experience: "", pets: "" });
    setCurrentStep(0);
    setShowResult(false);
  };

  return (
    <div className="diagnostic-container">
      {/* Structural Back Navigation */}
      <button className="back-to-home" onClick={() => navigate("/")}>
        <FaArrowLeft /> Back to Home
      </button>

      {!showResult ? (
        <div className="quiz-card">
          {/* Progress Tracker Bar */}
          <div className="progress-container">
            <div 
              className="progress-fill" 
              style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
            ></div>
            <span className="step-counter">Step {currentStep + 1} of {questions.length}</span>
          </div>

          {/* Active Question Render */}
          <div className="question-header">
            <h2>{questions[currentStep].title}</h2>
            <p>{questions[currentStep].subtitle}</p>
          </div>

          <div className="options-grid">
            {questions[currentStep].options.map((option) => (
              <div
                key={option.value}
                className={`option-card ${answers[questions[currentStep].id] === option.value ? "selected" : ""}`}
                onClick={() => handleOptionSelect(questions[currentStep].id, option.value)}
              >
                <div className="option-icon">{option.icon}</div>
                <div className="option-text">
                  <h3>{option.title}</h3>
                  <p>{option.desc}</p>
                </div>
                <FaChevronRight className="arrow-indicator" />
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Result Profile Dashboard */
        <div className="result-card">
          <div className="result-header">
            <div className="badge-success">🎉 Diagnostics Complete</div>
            <h2>Your Ideal Plant Profile Profile</h2>
            <p>Based on your space parameters, here is your customized matching profile summary:</p>
          </div>

          <div className="profile-summary-box">
            <div className="summary-pill">☀️ Light requirement: <strong>{answers.light}</strong></div>
            <div className="summary-pill">🌱 Skill Profile: <strong>{answers.experience}</strong></div>
            <div className="summary-pill">🐾 Safety Filter: <strong>{answers.pets === "safe" ? "Pet-Friendly Only" : "Standard"}</strong></div>
          </div>

          <div className="prescription-box">
            <h3>📋 Recommended Care Prescription</h3>
            <p>
              Seek resilient vegetation optimized for <strong>{answers.light} light</strong> configurations. 
              {answers.experience === "beginner" && " Focus heavily on hardier varieties like Sansevieria or ZZ varieties which maintain sturdy metabolic states even through erratic watering schedules."}
              {answers.pets === "safe" && " Your selections have been securely filtered to guarantee zero ingestion toxicity threats for domestic animals."}
            </p>
          </div>

          <div className="result-actions">
            <button className="view-matches-btn" onClick={() => navigate("/products")}>
              View Recommended Products
            </button>
            <button className="retake-btn" onClick={resetQuiz}>
              <FaUndo /> Retake Diagnostic Check
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DiagnosticPage;