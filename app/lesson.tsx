import { useRef, useState } from 'react';
import { useLocalSearchParams, router } from 'expo-router';
import { ScrollView, View, Text, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../src/design/tokens';
import { lessons } from '../src/content/lessons';
import { saveAttempt } from '../src/database/progress';
import { useStudyActivity } from '../src/features/useStudyActivity';
import { LessonLibrary } from '../src/features/LessonLibrary';
import { LessonDiagram } from '../src/features/LessonDiagram';
import { NumericPractice } from '../src/features/NumericPractice';
import { Computer } from '../src/simulations/Computer';
import { Meter } from '../src/simulations/Meter';
import { Ohm } from '../src/simulations/Ohm';
export default function LessonScreen(){
 const {id}=useLocalSearchParams<{id:string}>();
 const lesson=lessons.find(l=>l.id===id);
 const touch=useStudyActivity(lesson?.id,lesson?.subject);
 const [answers,setAnswers]=useState<Record<number,number>>({});
 const [submitted,setSubmitted]=useState(false);
 const [saving,setSaving]=useState(false);
 const [error,setError]=useState('');
 const lock=useRef(false);
 async function submit(){
  if(!lesson||lock.current||Object.keys(answers).length!==lesson.quiz.length)return;
  lock.current=true;setSaving(true);setError('');
  try{await saveAttempt(lesson.id,lesson.subject,lesson.quiz.filter((q,i)=>answers[i]===q.correct).length,lesson.quiz.length);setSubmitted(true);}
  catch{setError('Natija saqlanmadi. Qayta urinib ko‘ring.');}
  finally{lock.current=false;setSaving(false);}
 }
 const text={color:colors.text,fontSize:16,lineHeight:24};
 const heading={color:colors.primary,fontSize:19,fontWeight:'700' as const};
 const card={backgroundColor:colors.surface,borderRadius:20,padding:18,gap:12};
 return <SafeAreaView style={{flex:1,backgroundColor:colors.background}}><ScrollView onTouchStart={touch} onScrollBeginDrag={touch} contentContainerStyle={{padding:20,gap:16}}>
 <Pressable onPress={()=>router.canGoBack()?router.back():router.replace('/subjects')}><Text style={heading}>‹ Orqaga</Text></Pressable>
 {!lesson?<Text style={text}>Dars topilmadi</Text>:<>
 <Text style={{...heading,color:colors.highlight}}>{lesson.module} · {lesson.minutes} daq</Text>
 <Text style={{...text,fontSize:30,lineHeight:38,fontWeight:'800'}}>{lesson.title}</Text>
 {lesson.review==='draft'&&<Text style={{color:colors.highlight}}>Sinov darsi · Tahrir va tekshiruv davom etmoqda</Text>}
 <View style={card}><Text style={heading}>Dars maqsadlari</Text>{lesson.objectives.map((o,i)=><Text key={i} style={text}>• {o}</Text>)}</View>
 {lesson.blocks.map((b,i)=><View key={i} style={card}>{b.type==='text'?<><Text style={heading}>{b.title}</Text><Text style={text}>{b.body}</Text></>:b.type==='formula'?<><Text selectable style={{...heading,fontSize:28}}>{b.expression}</Text><Text style={text}>{b.explanation}</Text></>:b.type==='example'?<><Text style={heading}>{b.title}</Text>{b.steps.map((s,j)=><Text key={j} style={text}>{j+1}. {s}</Text>)}</>:b.type==='glossary'?<><Text style={heading}>Atamalar</Text>{b.terms.map((t,j)=><View key={j}><Text style={text}>{t.uz}</Text><Text style={{color:colors.muted}}>{t.ru} · {t.en}</Text></View>)}</>:b.type==='code'?<><Text style={heading}>{b.language}</Text><Text selectable style={{...text,fontFamily:'monospace'}}>{b.code}</Text></>:b.type==='diagram'?<LessonDiagram block={b}/>:b.type==='practice'?<NumericPractice block={b}/>:b.type==='simulation'&&b.id==='computer'?<Computer/>:b.type==='simulation'&&b.id==='meter'?<Meter/>:<Ohm/>}</View>)}
 <LessonLibrary key={lesson.id} id={lesson.id}/>
 <Text style={heading}>Bilimingizni tekshiring</Text>
 {lesson.quiz.map((q,i)=><View key={i} style={card}><Text style={text}>{i+1}. {q.question}</Text>{q.choices.map((c,j)=><Pressable key={j} disabled={submitted||saving} accessibilityRole="button" accessibilityState={{selected:answers[i]===j}} onPress={()=>setAnswers(a=>({...a,[i]:j}))} style={{padding:14,borderRadius:12,borderWidth:1,borderColor:submitted&&j===q.correct?colors.primary:answers[i]===j?colors.highlight:colors.border}}><Text style={text}>{c}</Text></Pressable>)}{submitted&&<Text style={{color:answers[i]===q.correct?colors.primary:colors.danger}}>{answers[i]===q.correct?'To‘g‘ri. ':'Xato. '}{q.explanation}</Text>}</View>)}
 {!!error&&<Text style={{color:colors.danger}}>{error}</Text>}
 {submitted?<><View style={card}><Text style={heading}>Natija: {Math.round(100*lesson.quiz.filter((q,i)=>answers[i]===q.correct).length/lesson.quiz.length)}%</Text><Text style={text}>To‘g‘ri: {lesson.quiz.filter((q,i)=>answers[i]===q.correct).length} / {lesson.quiz.length}</Text><Text style={text}>Xatolar: {lesson.quiz.filter((q,i)=>answers[i]!==q.correct).length}</Text>{lesson.quiz.filter((q,i)=>answers[i]!==q.correct).map((q,i)=><View key={i} style={{gap:6}}><Text style={{...text,color:colors.highlight}}>{q.question}</Text><Text style={text}>To‘g‘ri javob: {q.choices[q.correct]}</Text><Text style={text}>{q.explanation}</Text></View>)}</View><Pressable onPress={()=>{setAnswers({});setSubmitted(false)}}><Text style={heading}>Qayta ishlash</Text></Pressable></>:<Pressable disabled={saving||Object.keys(answers).length!==lesson.quiz.length} onPress={()=>void submit()} style={{backgroundColor:colors.primary,padding:16,borderRadius:14,opacity:Object.keys(answers).length===lesson.quiz.length?1:0.5}}><Text style={{color:colors.background,fontWeight:'800',textAlign:'center'}} >{saving?'Saqlanmoqda…':'Tekshirish'}</Text></Pressable>}
 </>}
 </ScrollView></SafeAreaView>;
}
