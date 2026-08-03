"use client";

import { useState } from "react";
import styles from "../Onboarding.module.css";
import OrderForm from "../components/OrderForm";
import MasterAgreement from "../components/MasterAgreement";
import ImplementationPlan from "../components/ImplementationPlan";
import { use } from "react";

const STEPS = [
  "Customer Order Form",
  "Master Customer Agreement",
  "Customer Implementation Plan"
];

export default function OnboardingBusinessPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [currentStep, setCurrentStep] = useState(0);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h2>Business Onboarding Wizard</h2>
        <p>Complete the required documentation to activate business {id} on the OnBeeX platform.</p>
      </header>

      <div className={styles.stepper}>
        {STEPS.map((step, index) => (
           <div key={step} className={`${styles.step} ${index === currentStep ? styles.activeStep : index < currentStep ? styles.completedStep : ''}`}>
              <div className={styles.stepCircle}>{index + 1}</div>
              <span className={styles.stepLabel}>{step}</span>
           </div>
        ))}
      </div>

      <div className={styles.formContainer}>
         {currentStep === 0 && <OrderForm onNext={() => setCurrentStep(1)} />}
         {currentStep === 1 && <MasterAgreement onNext={() => setCurrentStep(2)} onPrev={() => setCurrentStep(0)} />}
         {currentStep === 2 && <ImplementationPlan onPrev={() => setCurrentStep(1)} onSubmit={() => alert(`Onboarding Complete for ${id}!`)} />}
      </div>
    </div>
  );
}
