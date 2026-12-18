import { Curso, CURSOS } from "../model/model";

export function getCurso(id:string):Curso {
  const curso = CURSOS.find( c => id === c.id )

  if (!curso) {
    throw new Error("Curso no encontrado")
  }

  return curso
}