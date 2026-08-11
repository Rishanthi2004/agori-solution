import "./ProcessTimeline.css";

const defaultSteps = [
  {
    number: "01",
    title: "Apply",
    desc: "Submit your application with your resume and basic information through our easy online form.",
    color: "#2563eb",
  },
  {
    number: "02",
    title: "Profile Screening",
    desc: "Our recruitment team reviews your profile and assesses your qualifications and experience.",
    color: "#7c3aed",
  },
  {
    number: "03",
    title: "Interview",
    desc: "Shortlisted candidates are invited for an interview with our team or directly with employers.",
    color: "#0891b2",
  },
  {
    number: "04",
    title: "Selection & Documentation",
    desc: "Successful candidates receive an offer and are guided through the documentation process.",
    color: "#059669",
  },
  {
    number: "05",
    title: "Deployment",
    desc: "Final preparations are made and candidates are deployed to their international workplace.",
    color: "#d97706",
  },
];

export default function ProcessTimeline({ steps = defaultSteps }) {
  return (
    <div className="timeline">
      {steps.map((step, index) => (
        <div key={step.number} className={`timeline__step ${index % 2 === 0 ? "timeline__step--left" : "timeline__step--right"}`}>
          <div className="timeline__connector">
            <div
              className="timeline__number"
              style={{ background: step.color, boxShadow: `0 0 0 4px ${step.color}25` }}
            >
              {step.number}
            </div>
            {index < steps.length - 1 && <div className="timeline__line" />}
          </div>
          <div className="timeline__card" style={{ "--step-color": step.color }}>
            <h3 className="timeline__title">{step.title}</h3>
            <p className="timeline__desc">{step.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
