import { useParams } from "react-router-dom";
import { diplomas } from "../data/diplomas";

export default function ModuleDetail() {
  const { diplomaId, moduleId } = useParams();
  const module = diplomas
    .find(d => d.id === diplomaId)
    .modules.find(m => m.id === moduleId);

  return (
    <div>
      <h4>{module.title}</h4>
      <p>{module.description}</p>
    </div>
  );
}
