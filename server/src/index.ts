import express, { Request, Response } from 'express';
import cors from 'cors';
import { Profile } from './types.js';
import profilesData from "./profiles.json" with { type: "json" };

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const profiles: Profile[] = profilesData;

app.get('/profiles', (req: Request, res: Response) => {
  res.json(profiles);
});

app.post('/search', (req: Request, res: Response) => {
  const { skills } = req.body as { skills: string[] };

  if (!skills || !Array.isArray(skills)) {
    return res.status(400).json({ error: 'Skills must be an array' });
  }

  const results = profiles
    .map((profile) => {
      const matchingSkills = profile.skills.filter((skill) => skills.includes(skill));
      const score = Math.min(matchingSkills.length, 5);
      return { ...profile, score };
    })
    .filter((profile) => profile.score && profile.score > 0)
    .sort((a, b) => {
      if (b.score === a.score) {
        return b.rating - a.rating;
      }
      return (b.score ?? 0) - (a.score ?? 0);
    });

  res.json(results);
});

app.use((req: Request, res: Response) => {
  res.status(404).json({ error: 'Not Found' });
});

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
