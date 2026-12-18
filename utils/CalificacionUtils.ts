import { Asignatura, Calificaciones, Curso } from "../model/model";

export function inicializarCalificaciones(curso:Curso):Calificaciones {
  const asignaturas = curso.asignaturas.map( asignatura => ({
    asignatura,
    nota: 0
  }) )
  
  return asignaturas
}

export function subirNota(calificaciones:Calificaciones, asignatura:Asignatura):Calificaciones {
  /* 
  También se puede hacer así
  for (let index = 0; index < calificaciones.length; index++) {
    if (calificaciones[index].asignatura != asignatura) {
      return calificaciones
    }
  }
  */
  const encontrada = calificaciones.find(calificacion => calificacion.asignatura === asignatura)
  if (!encontrada) { 
    return calificaciones 
  }

  const calif = calificaciones.map( calificacion => 
    calificacion.asignatura === asignatura ? 
    {...calificacion, nota: Math.min(10, calificacion.nota + 1)} : 
    calificacion
  )

  return calif
}

export function bajarNota(calificaciones:Calificaciones, asignatura:Asignatura):Calificaciones {
  /* 
  También se puede hacer así
  for (let index = 0; index < calificaciones.length; index++) {
    if (calificaciones[index].asignatura != asignatura) {
      return calificaciones
    }
  }
  */
  const encontrada = calificaciones.find(calificacion => calificacion.asignatura === asignatura)
  if (!encontrada) { 
    return calificaciones 
  }

  const calif = calificaciones.map( calificacion => 
    calificacion.asignatura === asignatura ? 
    {...calificacion, nota: Math.max(0, calificacion.nota - 1)} : 
    calificacion
  )

  return calif
}

export function aniadirAsignatura(calificaciones: Calificaciones, nombreAsignatura: Asignatura) {
  const existe = calificaciones.find(calificacion => calificacion.asignatura === nombreAsignatura)
  if (!existe) { 
    return calificaciones 
  }

  const califs = [...calificaciones, { nombreAsignatura, nota:0 }]

  return califs
}

export function borrarAsignatura(calificaciones: Calificaciones, nombreAsignatura: Asignatura) {
  const existe = calificaciones.find(calificacion => calificacion.asignatura === nombreAsignatura)
  if (!existe) { 
    return calificaciones 
  }

  const califs = calificaciones.filter(c => c.asignatura !== nombreAsignatura)
  
  return califs
}