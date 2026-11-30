import { useEffect,useState } from 'react';
import { Text,View,Pressable,FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { colors } from '../src/design/tokens';
import { lessons } from '../src/content/lessons';
import { getHistory } from '../src/database/progress';
export default function History(){
 const [rows,R]=useState<Awaited<ReturnType<typeof getHistory>>>([]),[status,S]=useState('Yuklanmoqda…');
 useEffect(()=>{let live=true;getHistory().then(r=>{if(live){R(r);S('Hali test ishlanmagan')}}).catch(()=>{if(live)S('Yuklashda xato')});return()=>{live=false}},[]);
 return <SafeAreaView style={{flex:1,backgroundColor:colors.background,padding:20,gap:16}}><Pressable onPress={()=>router.back()}><Text style={{color:colors.primary,paddingVertical:12}}>‹ Orqaga</Text></Pressable><Text style={{color:colors.text,fontSize:28,fontWeight:'800'}}>O‘qish tarixi</Text><Text style={{color:colors.muted}}>Oxirgi 200 ta test urinishi</Text><FlatList data={rows} keyExtractor={r=>String(r.id)} contentContainerStyle={{gap:12}} ListEmptyComponent={<Text style={{color:colors.muted}}>{status}</Text>} renderItem={({item:r})=><View style={{backgroundColor:colors.surface,padding:18,borderRadius:18,gap:8}}><Text style={{color:colors.text,fontSize:18,fontWeight:'700'}}>{lessons.find(l=>l.id===r.lessonId)?.title??r.lessonId}</Text><Text style={{color:colors.primary,fontSize:22,fontWeight:'800'}}>{Math.round(r.correct/r.total*100)}% · {r.correct}/{r.total}</Text><Text style={{color:colors.muted}}>{new Date(r.createdAt).toLocaleString()}</Text></View>}/></SafeAreaView>
}
