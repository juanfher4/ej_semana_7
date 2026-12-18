import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Calificacion } from '../model/model'
import { Surface } from 'react-native-paper'

type VisorCalificacionProps = {
  calificacion: Calificacion,
  onPressSubirNota: ()=>void
  onPressBajarNota: ()=>void
  onPressBorrarAsignatura: ()=>void
}

export default function VisorCalificacion({calificacion, onPressSubirNota, onPressBajarNota, onPressBorrarAsignatura}: VisorCalificacionProps) {
  return (
    <Surface style={styles.surface}>
      <Text>VisorCalificacion</Text>
    </Surface>
  )
}

const styles = StyleSheet.create({
  surface: {

  }
})