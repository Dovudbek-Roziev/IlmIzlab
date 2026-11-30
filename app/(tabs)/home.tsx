import { useCallback,useState } from 'react';
import { useFocusEffect,router } from 'expo-router';
import { lastLesson,studyTotals } from '../../src/database/activity';
import { lessons } from '../../src/content/lessons';
import { Pressable, View, Text, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, subjects } from '../../src/design/tokens';
export default function Home() {
 const [last,setLast]=useState<string>();const [seconds,setSeconds]=useState(0);
 useFocusEffect(useCallback(()=>{let active=true;Promise.all([lastLesson(),studyTotals()]).then(([l,t])=>{if(active){setLast(l?.lessonId);setSeconds(t.reduce((n,r)=>n+r.seconds,0))}}).catch(console.warn);return()=>{active=false}},[]));
 const resume=lessons.find(l=>l.id===last);
 return <SafeAreaView style={s.screen}><ScrollView contentContainerStyle={s.content}>
 <View style={s.brand}><Ionicons name="book-outline" size={32} color={colors.primary}/><Text style={s.title}>IlmIzlab</Text></View>
 <Text style={s.subtitle}>Ilm sari — noldan mahoratgacha.</Text>
 <View style={s.hero}><Text style={s.eyebrow}>YANGI BOSHLANISH</Text><Text style={s.heading}>Bilim olamiga xush kelibsiz!</Text><Text style={s.subtitle}>O‘zingizga qiziq bo‘lgan yo‘nalishni kashf eting.</Text></View>
 <View style={s.hero}><Text style={s.eyebrow}>JAMI O‘QISH VAQTI</Text><Text style={s.heading}>{Math.floor(seconds/60)} daqiqa</Text>{resume&&<Pressable accessibilityRole="button" onPress={()=>router.push({pathname:'/lesson',params:{id:resume.id}})}><Text style={{color:colors.primary,fontWeight:'700',paddingVertical:12}}>Davom etish · {resume.title} →</Text></Pressable>}</View>
 <Text style={s.heading}>Fanlar</Text>
 <View style={s.grid}>{subjects.map(subject=><View key={subject.id} style={s.tile}><Ionicons name={subject.icon} size={30} color={subject.color}/><Text style={s.name}>{subject.title}</Text><Text style={s.subtitle}>{subject.subtitle}</Text></View>)}</View>
 <Text style={s.subtitle}>Dastlabki interfeys · Darslar hali tayyorlanmoqda</Text>
 </ScrollView></SafeAreaView>;
}
const s=StyleSheet.create({screen:{flex:1,backgroundColor:colors.background},content:{padding:20,gap:18,maxWidth:760,width:'100%',alignSelf:'center'},brand:{flexDirection:'row',alignItems:'center',gap:12},title:{fontSize:30,fontWeight:'800',color:colors.text},subtitle:{fontSize:14,lineHeight:21,color:colors.muted},hero:{backgroundColor:colors.elevated,borderRadius:24,padding:22,gap:12},eyebrow:{fontSize:12,fontWeight:'700',letterSpacing:1.5,color:colors.primary},heading:{fontSize:23,fontWeight:'700',color:colors.text},grid:{flexDirection:'row',flexWrap:'wrap',gap:12},tile:{flexBasis:'47%',flexGrow:1,backgroundColor:colors.surface,borderRadius:20,padding:16,gap:10,minHeight:135},name:{fontSize:17,fontWeight:'700',color:colors.text}});
