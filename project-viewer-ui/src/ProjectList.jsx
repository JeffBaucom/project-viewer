import { useEffect, useState } from 'react';
import { fetchProjects, scanProjects } from './services/api';

function ProjectList() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetchProjects().then(setProjects).catch(console.error);
    scanProjects('~/Music/AudioProjects/InProgress/LatestBeats')
      .then(setProjects)
      .catch(console.error);
  }, []);

  return (
    <div>
      {projects.map((p) => (
        <div key={p.id}>{p.name}</div>
      ))}
    </div>
  );
}

export default ProjectList;
