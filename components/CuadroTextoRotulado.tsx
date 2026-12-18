import { StyleSheet, View } from 'react-native'
import React from 'react'
import { Text, TextInput } from 'react-native-paper'

type CuadroTextoRotulado = {
  rotulo: string
  placeholder: string
  value: string
  onChangeText: (text:string)=>void
}

export default function CuadroTextoRotulado({rotulo, placeholder, value, onChangeText}: CuadroTextoRotulado) {
  return (
    <View>
      <Text variant='titleSmall' style={{marginBottom:6}}>{rotulo}</Text>
      <TextInput mode='outlined' label={placeholder} value={value} onChangeText={onChangeText}/>
    </View>
  )
}

const styles = StyleSheet.create({})