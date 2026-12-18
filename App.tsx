import { StyleSheet } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Text } from 'react-native-paper'
import CuadroTextoRotulado from './components/CuadroTextoRotulado'
import { Calificaciones, Curso, CURSOS } from './model/model'
import CursoPicker from './components/CursoPicker'
import { inicializarCalificaciones } from './utils/CalificacionUtils'

export default function App() {
  
  const [nombre, setNombre] = useState<string>("")
  const [apellidos, setApellidos] = useState<string>("")
  const [curso, setCurso] = useState<Curso>(CURSOS[0])
  const [calificaciones, setCalificaciones] = useState<Calificaciones>(inicializarCalificaciones(CURSOS[0]))

  useEffect(() => {
    setCalificaciones(inicializarCalificaciones(curso))
  }, [curso])

  return (
    <SafeAreaView style={{flex:1, backgroundColor: "#F4F6F8", padding:20, gap:16}}>
      <Text variant='titleLarge' style={{textAlign:"center", fontWeight:"bold"}}>Mis notas</Text>
      <CuadroTextoRotulado rotulo='Nombre' placeholder='Ejemplo: Juan' value={nombre} onChangeText={setNombre}/>
      <CuadroTextoRotulado rotulo='Apellidos' placeholder='Ejemplo: Fernández Herreros' value={apellidos} onChangeText={setApellidos}/>
      <CursoPicker rotulo='Curso' curso={curso} onChangeCurso={setCurso}/>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({})