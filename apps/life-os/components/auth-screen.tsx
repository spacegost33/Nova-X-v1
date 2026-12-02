import React,{useState} from 'react';
import {View,Text,TextInput,ScrollView,useWindowDimensions,Pressable,ActivityIndicator} from 'react-native';
import {Redirect,useRouter} from 'expo-router';
import {Ionicons} from '@expo/vector-icons';
import {Action,Brand,ui,palette} from './public-ui';
import {useSession} from './session';
import {apiRequest} from './api';
import Orb from './orb';
import Atmosphere from './atmosphere';
export default function AuthScreen({register=false}:{register?:boolean}){
 const router=useRouter();const {token,signIn}=useSession();const {width}=useWindowDimensions();const small=width<760;
 const [email,E]=useState(''),[password,P]=useState(''),[confirm,C]=useState(''),[show,S]=useState(false),[busy,B]=useState(false),[error,X]=useState(''),[health,H]=useState('');
 if(token)return <Redirect href="/dashboard"/>;
 async function submit(){if(busy)return;X('');H('');const address=email.trim().toLowerCase();if(!/^\S+@\S+\.\S+$/.test(address)||address.length>254){X('Enter a valid email address.');return}if(password.length<12||password.length>128){X('Password must contain 12–128 characters.');return}if(register&&password!==confirm){X('Passwords do not match.');return}B(true);try{const result=await apiRequest(register?'/auth/register':'/auth/login','POST',{email:address,password});if(typeof result?.token!=='string'||!result.token)throw new Error('API did not return a valid session.');P('');C('');signIn(result.token);router.replace('/dashboard')}catch(e){X(e instanceof Error?e.message:'Authentication failed.')}finally{B(false)}}
 async function check(){if(busy)return;B(true);X('');H('');try{const result=await apiRequest('/health');if(result?.status!=='ok')throw new Error('Unexpected health response.');H('API and database health check passed.')}catch(e){X(e instanceof Error?e.message:'Health check failed.')}finally{B(false)}}
 return <View style={ui.root}><View style={ui.header}><Brand onPress={()=>router.replace('/')}/><Action title="Back to home" outline onPress={()=>router.replace('/')}/></View>
 <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={[ui.wrap,{flexGrow:1,justifyContent:'center',maxWidth:1150,padding:small?14:26}]}>
 <View style={{flexDirection:small?'column':'row',gap:small?12:24,alignItems:'stretch'}}>
 <View style={[ui.hero,{flex:small?undefined:1,padding:small?18:32,justifyContent:'center'}]}><Atmosphere variant="chrome"/><Text style={ui.kicker}>NOVA ID / 01</Text><Orb size={small?138:280}/><Text style={[ui.heading,{fontSize:small?26:38,textAlign:'center'}]}>{register?'Your universe begins here.':'Welcome back to your universe.'}</Text><Text style={[ui.muted,{textAlign:'center'}]}>One identity for your connected personal workspace.</Text></View>
 <View style={[ui.card,{flex:small?undefined:1,width:small?'100%':undefined,padding:small?22:32,justifyContent:'center',gap:14,borderTopColor:'#8295ac'}]}><View style={ui.row}><Ionicons name="lock-closed-outline" size={20} color={palette.cyan}/><Text style={ui.kicker}>NOVA ACCOUNT</Text></View>
 <Text accessibilityRole="header" style={[ui.heading,{fontSize:32}]}>{register?'Create account':'Sign in'}</Text><Text style={ui.muted}>{register?'Start your private workspace.':'Continue to your personal dashboard.'}</Text>
 <Text style={ui.label}>Email address</Text><TextInput accessibilityLabel="Email address" style={ui.input} placeholder="you@example.com" placeholderTextColor={palette.muted} autoCapitalize="none" autoCorrect={false} keyboardType="email-address" autoComplete="email" value={email} onChangeText={E} editable={!busy}/>
 <Text style={ui.label}>Password</Text><View style={{flexDirection:'row',alignItems:'center',gap:8}}><TextInput accessibilityLabel="Password" style={[ui.input,{flex:1}]} placeholder="12 or more characters" placeholderTextColor={palette.muted} secureTextEntry={!show} autoCapitalize="none" autoComplete={register?'new-password':'current-password'} value={password} onChangeText={P} editable={!busy}/><Pressable accessibilityRole="button" accessibilityLabel={show?'Hide password':'Show password'} disabled={busy} onPress={()=>S(!show)} style={[ui.outline,{padding:14,borderWidth:1,borderRadius:12}]}><Ionicons name={show?'eye-off-outline':'eye-outline'} color={palette.chrome} size={21}/></Pressable></View>
 {register&&<><Text style={ui.label}>Confirm password</Text><TextInput accessibilityLabel="Confirm password" style={ui.input} placeholder="Repeat your password" placeholderTextColor={palette.muted} secureTextEntry={!show} autoCapitalize="none" value={confirm} onChangeText={C} editable={!busy}/></>}
 {!!error&&<Text accessibilityRole="alert" style={ui.error}>{error}</Text>}{!!health&&<Text accessibilityRole="alert" style={ui.success}>{health}</Text>}
 <Action title={busy?'Connecting…':register?'Create account':'Sign in'} onPress={submit} disabled={busy}/>{busy&&<ActivityIndicator color={palette.cyan}/>}
 <Action title={register?'Already registered? Sign in':'New to NOVA-X? Create account'} outline disabled={busy} onPress={()=>router.replace(register?'/login':'/register')}/><View style={{borderTopWidth:1,borderTopColor:palette.line,paddingTop:12,gap:8}}><Text style={[ui.muted,{fontSize:12}]}>Having trouble connecting?</Text><Action title="Check API connection" outline disabled={busy} onPress={check}/></View></View></View></ScrollView></View>
}
