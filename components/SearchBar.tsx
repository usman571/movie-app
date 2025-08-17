import { icons } from '@/constants/icons';
import React from 'react';
import { Image, StyleSheet, TextInput, View } from 'react-native';

interface Props {
   placeHolder: string;
   onPress?: () => void;
   onChangeText: (text: string) => void;
   value: string
}


const SearchBar = ({ placeHolder, onPress, value, onChangeText }: Props) => {
   return (
      <View className='flex-row items-center bg-dark-200 rounded-full px-5 py-4'>
         <Image source={icons.search} className='size-5' resizeMode='contain' tintColor={'#ab8bff'} />
         <TextInput onPress={onPress} placeholder={placeHolder} value={value} onChangeText={onChangeText} placeholderTextColor={'#ab8bff'} className='flex-1 ml-2 text-white' />
      </View>
   )
}

export default SearchBar

const styles = StyleSheet.create({})