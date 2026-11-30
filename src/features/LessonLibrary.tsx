import { useEffect,useState,useRef } from 'react';
import { View,Text,TextInput,Pressable } from 'react-native';
import { colors } from '../design/tokens';
import { getLessonLibrary,setBookmark,saveNote } from '../database/library';
export function LessonLibrary({id}:{id:string}){
 const [note,N]=useState(''),[marked,M]=useState(false),[status,S]=useState(''),[ready,Q]=useState(false),[busy,B]=useState(false);
 const lock=useRef(false);
 useEffect(()=>{let live=true;Q(false);getLessonLibrary(id).then(r=>{if(live){N(r?.note??'');M(!!r?.bookmarked);Q(true)}}).catch(()=>{if(live)S('Yuklashda xato')});return()=>{live=false}},[id]);
 async function run(bookmark:boolean){if(lock.current||!ready)return;lock.current=true;B(true);S('');try{if(bookmark){await setBookmark(id,!marked);M(!marked)}else{await saveNote(id,note);S('Konspekt saqlandi')}}catch{S('Saqlashda xato. Qayta urinib ko‘ring.')}finally{lock.current=false;B(false)}}
 return <View style={{backgroundColor:colors.surface,padding:18,borderRadius:20,gap:12}}>
 <Pressable disabled={!ready||busy} accessibilityRole="button" onPress={()=>void run(true)}><Text style={{color:colors.primary,fontSize:17,fontWeight:'700',paddingVertical:10}}>{marked?'★ Saralanganlardan olib tashlash':'☆ Saralanganlarga qo‘shish'}</Text></Pressable>
 <Text style={{color:colors.text,fontWeight:'700'}}>Shaxsiy konspekt</Text>
 <TextInput editable={ready&&!busy} multiline maxLength={10000} value={note} onChangeText={v=>{N(v);S('')}} placeholder="Muhim fikrlarni yozing..." placeholderTextColor={colors.muted} style={{backgroundColor:colors.background,color:colors.text,minHeight:120,textAlignVertical:'top',padding:14,borderRadius:12}}/>
 <Pressable disabled={!ready||busy} onPress={()=>void run(false)} style={{backgroundColor:colors.primary,padding:14,borderRadius:12,opacity:ready&&!busy?1:0.5}}><Text style={{color:colors.background,fontWeight:'700',textAlign:'center'}}>Konspektni saqlash</Text></Pressable>
 {!!status&&<Text style={{color:colors.muted}}>{status}</Text>}
 </View>;
}
