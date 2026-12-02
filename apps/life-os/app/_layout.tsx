import {Stack} from 'expo-router';
import {StatusBar} from 'expo-status-bar';
import {SessionProvider} from '../components/session';
import {palette} from '../components/public-ui';
export default function Layout(){return <SessionProvider><StatusBar style="light"/><Stack screenOptions={{headerShown:false,contentStyle:{backgroundColor:palette.bg}}}/></SessionProvider>}
