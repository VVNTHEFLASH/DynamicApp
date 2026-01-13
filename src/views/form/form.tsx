import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { EnumViews } from '../../../App';
import BackButton from '../../components/BackButton/BackButton';

const form = ({ setCurrentView }: { setCurrentView: (view: typeof EnumViews[keyof typeof EnumViews]) => void }) => {
  return (
    <View>
      <BackButton onPress={() => setCurrentView(EnumViews.HOME)} />
      <Text>form</Text>
    </View>
  )
}

export default form

const styles = StyleSheet.create({})