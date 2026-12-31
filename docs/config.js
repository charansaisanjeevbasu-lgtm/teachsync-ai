export const config = {
  "id": "teach",
  "name": "TeachSync AI",
  "accent": "#91a8ff",
  "description": "Map learning skills to role requirements and track placement readiness.",
  "listTitle": "Skill matches",
  "action": "Add skill match",
  "titleField": "name",
  "fields": [
    {
      "key": "name",
      "label": "Skill"
    },
    {
      "key": "role",
      "label": "Target role"
    },
    {
      "key": "score",
      "label": "Readiness score (0–100)",
      "type": "number"
    }
  ],
  "seed": [
    {
      "name": "Python",
      "role": "Data analyst",
      "score": 78
    },
    {
      "name": "JavaScript",
      "role": "Frontend developer",
      "score": 85
    }
  ],
  "metrics": [
    {
      "label": "Skill matches"
    },
    {
      "label": "Readiness points",
      "field": "score"
    }
  ],
  "disclaimer": "Manual example scores; no AI assessment is performed"
};
