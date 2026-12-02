import React from 'react';
import {View,Text,ScrollView,useWindowDimensions,Pressable} from 'react-native';
import {useRouter} from 'expo-router';
import {Ionicons} from '@expo/vector-icons';
import Orb from '../components/orb';
import Atmosphere from '../components/atmosphere';
import {Action,Brand,ui,palette} from '../components/public-ui';
import {products} from '../components/catalog';
import {useSession} from '../components/session';
export default function Landing(){
 const router=useRouter();const {token}=useSession();const {width}=useWindowDimensions();const small=width<760;const compact=width<450;
 const enter=()=>router.push(token?'/dashboard':'/register');
 return <View style={ui.root}>
 <View style={ui.header}><Brand onPress={()=>router.replace('/')}/>{!small&&<Text style={ui.kicker}>THE CONNECTED ECOSYSTEM</Text>}<View style={ui.row}>{token?<Action title="Open workspace" onPress={enter}/>:<><Action title="Sign in" outline onPress={()=>router.push('/login')}/><Action title={compact?'Join':'Create account'} onPress={enter}/></>}</View></View>
 <ScrollView contentContainerStyle={[ui.wrap,{padding:small?14:28,gap:small?30:54}]}>
 <View style={[ui.hero,{flexDirection:small?'column':'row',padding:small?22:48,minHeight:small?0:470}]}>
 <Atmosphere/><View style={{flex:small?undefined:1,width:small?'100%':undefined,gap:22,zIndex:1}}><View style={ui.row}><View style={{width:7,height:7,borderRadius:4,backgroundColor:palette.cyan}}/><Text style={ui.kicker}>NOVA-X / THE NEXT FRONTIER</Text></View>
 <Text accessibilityRole="header" style={[ui.heading,{fontSize:small?43:68,lineHeight:small?48:74}]}>Your life.{'\n'}One universe.</Text>
 <Text style={[ui.muted,{maxWidth:470,fontSize:17,lineHeight:27}]}>A connected home for your plans, ideas, learning and everyday life. Explore a new way to organize your digital world.</Text>
 <View style={ui.row}><Action title={token?'Enter workspace':'Enter your universe'} onPress={enter}/>{!token&&<Action title="Sign in" outline onPress={()=>router.push('/login')}/>}</View>
 <Text style={[ui.muted,{fontSize:12}]}>One account · Private workspace · Web-first experience</Text></View>
 <View style={{width:small?'100%':'44%',alignItems:'center',justifyContent:'center',gap:8}}><Orb size={small?Math.min(width-85,310):Math.min(width*.32,430)} variant="space"/><Text style={ui.kicker}>NOVA / ORBIT 01</Text></View></View>
 <View style={{gap:9}}><Text style={ui.kicker}>01 / ECOSYSTEM</Text><Text accessibilityRole="header" style={[ui.heading,{fontSize:small?30:42}]}>Many worlds. One identity.</Text><Text style={ui.muted}>Dedicated spaces for the things that matter, connected by your NOVA account.</Text></View>
 <View style={[ui.row,{alignItems:'stretch'}]}>{products.map(([name,icon,tag,description,color],i)=><Pressable key={name} accessibilityRole="button" accessibilityLabel={`Explore ${name}: ${description}`} onPress={enter} style={({pressed})=>[ui.card,{width:small?'100%':'32%',flexGrow:1,minHeight:180,opacity:pressed ? .82 : 1}]}><View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}><View style={{width:60,height:60,borderRadius:19,borderWidth:1,borderTopColor:color,borderColor:'#405065',backgroundColor:'#1a2536',alignItems:'center',justifyContent:'center',shadowColor:color,shadowOpacity:.28,shadowRadius:12,shadowOffset:{width:0,height:5}}}><Ionicons name={icon} size={31} color={color}/></View><Text style={[ui.kicker,{color:palette.muted}]}>{String(i+1).padStart(2,'0')}</Text></View><Text style={ui.sub}>{name}</Text><Text style={[ui.kicker,{color}]}>{tag.toUpperCase()}</Text><Text style={ui.muted}>{description}</Text></Pressable>)}</View>
 <View style={[ui.hero,{alignItems:'flex-start',padding:small?24:38}]}><Atmosphere variant="chrome"/><Text style={ui.kicker}>02 / YOUR WORKSPACE</Text><Text style={[ui.heading,{fontSize:small?30:40}]}>Make space for what matters.</Text><Text style={[ui.muted,{maxWidth:600}]}>Start with Life OS and build your own private collection of plans and records. Advanced services are being developed; this is the foundation preview.</Text><Action title={token?'Open dashboard':'Create your NOVA account'} onPress={enter}/></View>
 <View style={[ui.row,{justifyContent:'space-between',borderTopWidth:1,borderTopColor:palette.line,paddingVertical:20}]}><Brand onPress={()=>router.replace('/')}/><Text style={[ui.muted,{fontSize:12}]}>NOVA-X · Foundation preview</Text></View>
 </ScrollView></View>
}
