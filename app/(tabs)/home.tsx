import { useCallback,useState } from 'react';
import { useFocusEffect,router } from 'expo-router';
import { lastLesson,studyTotals } from '../../src/database/activity';
import { loadProfile } from '../../src/database/profile';
import { getProgress } from '../../src/database/progress';
import { curriculumLessons, lessons } from '../../src/content/lessons';
import { Image,Pressable,View,Text,ScrollView,StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors,subjects } from '../../src/design/tokens';
export default function Home(){
 const [name,N]=useState(''),[last,L]=useState<string>(),[seconds,T]=useState(0),[progress,P]=useState<Awaited<ReturnType<typeof getProgress>>>([]),[status,S]=useState('Yuklanmoqda…');
 useFocusEffect(useCallback(()=>{let live=true;S('Yuklanmoqda…');Promise.all([loadProfile(),lastLesson(),studyTotals(),getProgress()]).then(([p,l,t,r])=>{if(live){N(p?.firstName??'');L(l?.lessonId);T(t.reduce((n,x)=>n+x.seconds,0));P(r);S('')}}).catch(()=>{if(live)S('Ma’lumotlarni yuklab bo‘lmadi')});return()=>{live=false}},[]));
 const resume=lessons.find(l=>l.id===last),xp=progress.filter(r=>lessons.some(l=>l.id===r.lessonId)).reduce((n,r)=>n+Math.round(r.best),0);
 return <SafeAreaView edges={['top','left','right']} style={s.screen}><ScrollView contentContainerStyle={s.content}>
 <View style={s.brand}><Image accessible={false} source={require('../../assets/brand/logo.png')} style={{width:48,height:48}} /><Text style={s.title}>IlmIzlab</Text><Pressable accessibilityLabel="Profil" onPress={()=>router.push('/profile')} style={{marginLeft:'auto',padding:8}}><Ionicons name="person-circle-outline" size={32} color={colors.primary}/></Pressable></View>
 <View style={{gap:6}}><Text style={s.subtitle}>Ilm sari yangi qadam</Text><Text style={s.heading}>Assalomu alaykum{name?', '+name:''}!</Text><Text style={s.subtitle}>Bugun nimani o‘rganamiz?</Text></View>
 {!!status&&<Text style={s.subtitle}>{status}</Text>}
 <View style={s.grid}><View style={s.tile}><Ionicons name="time-outline" size={26} color={colors.primary}/><Text style={s.heading}>{status?'—':Math.floor(seconds/60)+' daq.'}</Text><Text style={s.subtitle}>Jami o‘qish vaqti</Text></View><View style={s.tile}><Ionicons name="trophy-outline" size={26} color={colors.highlight}/><Text style={s.heading}>{status?'—':xp+' XP'}</Text><Text style={s.subtitle}>Jami tajriba</Text></View></View>
 <View style={s.hero}><Text style={s.eyebrow}>{resume?'O‘QISHNI DAVOM ETTIRISH':'BIRINCHI QADAM'}</Text><Text style={s.heading}>{resume?.title??'Yo‘nalishingizni tanlang'}</Text><Text style={s.subtitle}>{resume?subjects.find(x=>x.id===resume.subject)?.title+' · '+resume.level+'-daraja':'O‘zingizga mos fan bilan boshlang.'}</Text><Pressable onPress={()=>resume?router.push({pathname:'/lesson',params:{id:resume.id}}):router.push('/subjects')} style={s.button}><Text style={{color:colors.background,fontWeight:'800',textAlign:'center'}}>{resume?'Davom etish':'Fanlarni ko‘rish'}</Text></Pressable></View>
 <Text style={s.heading}>Fanlar</Text>
 <View style={s.grid}>{subjects.map(subject=>{const available=curriculumLessons.filter(l=>l.subject===subject.id),done=available.filter(l=>progress.some(r=>r.lessonId===l.id&&r.best>=80)).length,pct=available.length?Math.round(done/available.length*100):0;return <Pressable accessibilityRole="button" key={subject.id} onPress={()=>router.push({pathname:'/subject',params:{id:subject.id}})} style={s.tile}><Ionicons name={subject.icon} size={30} color={subject.color}/><Text style={s.name}>{subject.title}</Text><Text style={s.subtitle}>{subject.subtitle}</Text><View style={{height:5,backgroundColor:colors.border,borderRadius:5,overflow:'hidden'}}><View style={{height:5,width:(pct+'%') as `${number}%`,backgroundColor:subject.color}}/></View><Text style={s.subtitle}>{status?'—':available.length?done+'/'+available.length+' dars · 80%+':'Darslar tayyorlanmoqda'}</Text></Pressable>})}</View>
 </ScrollView></SafeAreaView>
}
const s=StyleSheet.create({screen:{flex:1,backgroundColor:colors.background},content:{padding:20,gap:20,maxWidth:760,width:'100%',alignSelf:'center'},brand:{flexDirection:'row',alignItems:'center',gap:10},title:{fontSize:28,fontWeight:'800',color:colors.text},subtitle:{fontSize:13,lineHeight:20,color:colors.muted},hero:{backgroundColor:colors.elevated,borderRadius:24,padding:22,gap:12},eyebrow:{fontSize:12,fontWeight:'700',letterSpacing:1,color:colors.primary},heading:{fontSize:23,fontWeight:'800',color:colors.text},grid:{flexDirection:'row',flexWrap:'wrap',gap:12},tile:{flexBasis:'47%',flexGrow:1,backgroundColor:colors.surface,borderRadius:20,padding:16,gap:9},name:{fontSize:17,fontWeight:'700',color:colors.text},button:{backgroundColor:colors.primary,padding:15,borderRadius:14}});
