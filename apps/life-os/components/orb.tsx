import React from 'react';
import {View} from 'react-native';
// Native-safe layered illustration, independent of DOM/CSS 3D.
export default function Orb({size=190,variant='chrome'}:{size?:number;variant?:'chrome'|'space'}){
 return <View accessible={false} style={{width:size,height:size,alignItems:'center',justifyContent:'center'}}><View style={{position:'absolute',width:size*.85,height:size*.85,borderRadius:size/2,borderColor:'#485d83',borderWidth:1,backgroundColor:'#15203a'}}/><View style={{width:size*.48,height:size*.48,borderRadius:size/2,borderWidth:size*.055,borderColor:'#a2b7d9',backgroundColor:variant==='space'?'#6664b7':'#829bbd',shadowColor:'#91c9ff',shadowOpacity:.6,shadowRadius:24,shadowOffset:{width:0,height:0}}}/>{[35,-35,72].map(a=><View key={a} style={{position:'absolute',width:size*.92,height:size*.27,borderRadius:size/2,borderWidth:1,borderColor:a===72?'#ae9fff':'#8ddbea',transform:[{rotate:`${a}deg`}]}}/>)}<View style={{position:'absolute',width:size*.10,height:size*.10,borderRadius:size,backgroundColor:'#e6f7ff',top:size*.32,left:size*.32,opacity:.8}}/></View>
}
