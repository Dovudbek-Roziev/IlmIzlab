import { Text,Pressable,View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { colors } from '../src/design/tokens';
export default function About(){return <SafeAreaView style={{flex:1,backgroundColor:colors.background,padding:24,gap:20}}><Pressable onPress={()=>router.back()}><Text style={{color:colors.primary,paddingVertical:12}}>‹ Orqaga</Text></Pressable><View style={{backgroundColor:colors.surface,padding:24,borderRadius:24,gap:14}}><Text style={{color:colors.primary,fontSize:30,fontWeight:'800'}}>IlmIzlab</Text><Text style={{color:colors.text}}>Ilm sari — noldan mahoratgacha.</Text><Text style={{color:colors.muted}}>0.1.0 · Sinov versiyasi</Text><Text style={{color:colors.muted,lineHeight:23}}>Oflayn ta’lim platformasi. Kurs natijalari professional sertifikat o‘rnini bosmaydi.</Text></View></SafeAreaView>}
