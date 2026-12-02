import React from 'react';
import {View,StyleSheet} from 'react-native';
export default function GlowFill({from,to:_to}:{from:string;to:string}){return <View pointerEvents="none" accessible={false} style={[StyleSheet.absoluteFillObject,{backgroundColor:from,borderRadius:12}]}/>}
