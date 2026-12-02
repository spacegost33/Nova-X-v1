import React from 'react';
import {View,StyleSheet} from 'react-native';
export default function Atmosphere({variant='space'}:{variant?:'space'|'chrome'}){return <View pointerEvents="none" accessible={false} style={[StyleSheet.absoluteFillObject,{backgroundColor:variant==='space'?'#0d1325':'#121b29',overflow:'hidden'}]}><View style={{position:'absolute',right:-100,top:-80,width:400,height:400,borderRadius:200,backgroundColor:'#26274a',opacity:.45}}/></View>}
