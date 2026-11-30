import { useCallback,useRef } from 'react';
import { AppState } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { recordActivity } from '../database/activity';
export function useStudyActivity(lessonId?:string,subjectId?:string){
 const touched=useRef(Date.now());
 const touch=useCallback(()=>{touched.current=Date.now()},[]);
 useFocusEffect(useCallback(()=>{
  if(!lessonId||!subjectId)return;
  let previous=Date.now(),active=AppState.currentState==='active',pending=0;
  touched.current=previous;
  const save=(seconds:number)=>{void recordActivity(lessonId,subjectId,seconds).catch(e=>console.warn('Study activity save failed',e))};
  save(0);
  function tick(){
   const now=Date.now();
   if(active)pending+=Math.max(0,Math.min(now,touched.current+120000,previous+15000)-previous)/1000;
   previous=now;
   const whole=Math.floor(pending);
   if(whole>=1){pending-=whole;save(whole)}
  }
  const timer=setInterval(tick,10000);
  const subscription=AppState.addEventListener('change',state=>{tick();active=state==='active';previous=Date.now();if(active)touched.current=previous});
  return()=>{clearInterval(timer);subscription.remove();tick()};
 },[lessonId,subjectId]));
 return touch;
}
