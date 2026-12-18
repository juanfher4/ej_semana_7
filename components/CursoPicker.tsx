import { StyleSheet, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Text, TextInput } from 'react-native-paper'
import { Curso } from '../model/model'
import { Picker } from '@react-native-picker/picker'
import { getCurso } from '../utils/CursoUtils'

type CursoPickerProps = {
  rotulo: string
  curso: Curso
  onChangeCurso: (curso:Curso)=>void
}

export default function CursoPicker({rotulo, curso, onChangeCurso}: CursoPickerProps) {
  const [idCursoSeleccionado, setIdCursoSeleccionado] = useState(curso.id)

  useEffect(() => {
    onChangeCurso(getCurso(idCursoSeleccionado))
  }, [idCursoSeleccionado]
  )

  return (
    <View>
      <Text variant='titleSmall' style={{marginBottom:6}}>{rotulo}</Text>
      <View style={{borderWidth:1, borderColor:"#79747E", borderRadius:4, backgroundColor:"#FFFBFE"}}>
        <Picker style={{marginLeft:8, color:"#1C1B1F"}} selectedValue={idCursoSeleccionado} onValueChange={setIdCursoSeleccionado}>
          <Picker.Item label='1º DAM' value={"1DAM"} />
          <Picker.Item label='2º DAM' value={"2DAM"} />
        </Picker>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({})