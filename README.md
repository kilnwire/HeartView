# HeartView

Interactive 3D heart for cardiologists to use with patients.

**Live site:** [https://kilnwire.github.io/HeartView/](https://kilnwire.github.io/HeartView/)

The model beats, circulates blood, names the major structures, and can switch between a healthy heart and common problems: coronary artery disease, heart attack, heart failure, atrial fibrillation, aortic stenosis, mitral regurgitation, and hypertensive heart disease.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## In clinic

- Drag to rotate, scroll to zoom, right-drag to pan
- **Labels** cycles off / major chambers and vessels / every named structure
- **See inside** clips the front wall so chambers and valves are visible
- **Blood flow** shows deoxygenated (blue) and oxygenated (red) paths
- **Electrical** traces a simplified conduction path from the sinus node
- Click any structure for a short patient-facing explanation
- Choose a condition on the left; the beat, valves, coronaries, and ECG update together

This is an educational illustration, not a diagnostic model or treatment recommendation.
