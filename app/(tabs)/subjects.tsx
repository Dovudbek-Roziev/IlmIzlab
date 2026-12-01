import { useState } from 'react';
import { ScrollView, View, Text, Pressable, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { colors, subjects } from '../../src/design/tokens';
import { lessons } from '../../src/content/lessons';

const pageSize = 20;
const normalize = (value:string) => value.toLowerCase().replace(/['‘’ʻʼ`]/g,'').trim();
const searchable = lessons.map(lesson=>{
 const subject=subjects.find(item=>item.id===lesson.subject)!;
 return {lesson,subject,searchText:normalize(`${lesson.title} ${lesson.module} ${subject.title}`)};
});

export default function Subjects(){
 const [query,setQuery]=useState('');
 const [limit,setLimit]=useState(pageSize);
 const terms=normalize(query).split(/\s+/).filter(Boolean);
 const results=terms.length?searchable.filter(item=>terms.every(term=>item.searchText.includes(term))):[];
 return <SafeAreaView edges={['top','left','right']} style={{flex:1,backgroundColor:colors.background}}><ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{padding:20,gap:14}}>
<Text style={{fontSize:30,fontWeight:'800',color:colors.text}}>Fanlar</Text><Text style={{color:colors.muted,fontSize:15}}>O‘z yo‘nalishingizni tanlang.</Text>
<TextInput accessibilityLabel="Dars yoki mashq qidirish" placeholder="Dars yoki mashq qidirish" placeholderTextColor={colors.muted} autoCorrect={false} value={query} onChangeText={value=>{setQuery(value);setLimit(pageSize)}} style={{backgroundColor:colors.surface,borderRadius:14,padding:14,color:colors.text}}/>
{terms.length?<>
 <Text accessibilityLiveRegion="polite" style={{color:colors.muted}}>{results.length?`${results.length} ta natija`:'Dars yoki mashq topilmadi'}</Text>
 {results.slice(0,limit).map(({lesson,subject})=><Pressable key={lesson.id} accessibilityRole="button" onPress={()=>router.push({pathname:'/lesson',params:{id:lesson.id}})} style={{backgroundColor:colors.surface,borderRadius:14,padding:16,gap:5}}>
  <Text style={{color:colors.text,fontSize:17,fontWeight:'700'}}>{lesson.title}</Text><Text style={{color:subject.color}}>{subject.title} · {lesson.module}</Text>
 </Pressable>)}
 {results.length>limit&&<Pressable accessibilityRole="button" onPress={()=>setLimit(value=>value+pageSize)} style={{padding:14}}><Text style={{color:colors.primary}}>Yana natijalarni ko‘rish</Text></Pressable>}
</>:subjects.map(s=><Pressable key={s.id} accessibilityRole="button" onPress={()=>router.push({pathname:'/subject',params:{id:s.id}})} style={{backgroundColor:colors.surface,borderRadius:20,padding:18,flexDirection:'row',alignItems:'center',gap:14,minHeight:88}}><Ionicons name={s.icon} size={32} color={s.color}/><View style={{flex:1,gap:5}}><Text style={{color:colors.text,fontSize:18,fontWeight:'700'}}>{s.title}</Text><Text style={{color:colors.muted}}>{s.subtitle}</Text></View><Ionicons name="chevron-forward" size={20} color={colors.muted}/></Pressable>)}
</ScrollView></SafeAreaView>}
