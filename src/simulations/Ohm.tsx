import { useState,useEffect,useRef } from 'react';
import { View,Text,Pressable,Animated,Easing,AccessibilityInfo } from 'react-native';
import { colors } from '../design/tokens';
export function Ohm(){
 const [voltage,V]=useState(12),[resistance,R]=useState(6),[closed,C]=useState(true),[reduce,M]=useState(true);
 const motion=useRef(new Animated.Value(0)).current;
 const current=closed?voltage/resistance:0;
 useEffect(()=>{let live=true;AccessibilityInfo.isReduceMotionEnabled().then(v=>{if(live)M(v)}).catch(()=>{});const sub=AccessibilityInfo.addEventListener('reduceMotionChanged',M);return()=>{live=false;sub.remove()}},[]);
 useEffect(()=>{motion.setValue(0);if(!closed||reduce)return;const a=Animated.loop(Animated.timing(motion,{toValue:1,duration:Math.max(400,3500/(1+current)),easing:Easing.linear,useNativeDriver:true}));a.start();return()=>a.stop()},[closed,current,reduce,motion]);
 const wire={backgroundColor:closed?colors.primary:colors.border};
 return <View style={{backgroundColor:colors.elevated,padding:16,borderRadius:20,gap:16}}>
 <Text style={{color:colors.primary,fontWeight:'800',fontSize:20}}>Virtual elektr laboratoriyasi</Text>
 <Text style={{color:colors.muted}}>Zanjirni ulang, kuchlanish va qarshilikni o‘zgartiring.</Text>
 <View accessible accessibilityLabel={'Elektr zanjiri. '+voltage+' volt, '+resistance+' om, '+current.toFixed(2)+' amper'} style={{height:200,backgroundColor:colors.background,borderRadius:16,overflow:'hidden'}}>
 <View style={{position:'absolute',left:'12%',right:'12%',top:40,height:3,...wire}}/>
 <View style={{position:'absolute',left:'12%',top:40,bottom:40,width:3,...wire}}/>
 <View style={{position:'absolute',right:'12%',top:40,bottom:40,width:3,...wire}}/>
 <View style={{position:'absolute',left:'12%',right:'12%',bottom:40,height:3,...wire}}/>
 <View style={{position:'absolute',left:'35%',right:'35%',top:23,padding:8,backgroundColor:colors.highlight,borderRadius:5}}><Text style={{color:colors.background,textAlign:'center',fontWeight:'800'}}>{resistance} Ω</Text></View>
 <View style={{position:'absolute',left:'4%',top:77,backgroundColor:colors.surface,padding:8,borderRadius:8}}><Text style={{color:colors.text,fontWeight:'700'}}>+ {voltage} V</Text><Text style={{color:colors.muted}}>−</Text></View>
 <View style={{position:'absolute',right:'3%',top:76,backgroundColor:colors.surface,padding:10,borderRadius:28,borderWidth:2,borderColor:colors.primary}}><Text style={{color:colors.text,fontWeight:'800'}}>{current.toFixed(2)} A</Text></View>
 <View style={{position:'absolute',bottom:23,left:'37%',right:'37%',height:36,backgroundColor:colors.background,alignItems:'center',justifyContent:'center'}}><Text style={{color:colors.primary,fontSize:22}}>{closed?'●──●':'●╱  ●'}</Text></View>
 {closed&&!reduce&&<Animated.View style={{position:'absolute',top:37,left:'16%',width:8,height:8,borderRadius:4,backgroundColor:colors.highlight,transform:[{translateX:motion.interpolate({inputRange:[0,1],outputRange:[0,40]})}]}}/>}
 <Text style={{position:'absolute',top:85,alignSelf:'center',color:colors.muted,fontSize:12}}>{closed?'Yopiq zanjir':'Ochiq zanjir'}</Text>
 </View>
 <Pressable accessibilityRole="switch" accessibilityState={{checked:closed}} onPress={()=>C(v=>!v)} style={{backgroundColor:colors.surface,padding:14,borderRadius:12}}><Text style={{color:colors.primary,fontWeight:'700',textAlign:'center'}}>{closed?'Kalitni ochish':'Kalitni yopish'}</Text></Pressable>
 {([{label:'Kuchlanish',value:voltage,set:V,max:24,unit:'V'},{label:'Qarshilik',value:resistance,set:R,max:20,unit:'Ω'}]).map(p=><View key={p.label} style={{flexDirection:'row',alignItems:'center',gap:12}}><Text style={{color:colors.text,flex:1}}>{p.label}: {p.value} {p.unit}</Text>{[-1,1].map(d=><Pressable key={d} accessibilityRole="button" accessibilityLabel={p.label+(d<0?' kamaytirish':' oshirish')} onPress={()=>p.set(v=>Math.max(1,Math.min(p.max,v+d)))} style={{backgroundColor:colors.surface,minWidth:48,minHeight:48,alignItems:'center',justifyContent:'center',borderRadius:12}}><Text style={{color:colors.primary,fontSize:24}}>{d<0?'−':'+'}</Text></Pressable>)}</View>)}
 <View style={{backgroundColor:colors.surface,padding:16,borderRadius:14,gap:6}}><Text style={{color:colors.muted}}>Tok kuchi</Text><Text style={{color:colors.highlight,fontSize:30,fontWeight:'800'}}>{current.toFixed(2)} A</Text><Text style={{color:colors.text}}>{closed?'I = '+voltage+' / '+resistance+' = '+current.toFixed(2)+' A':'Zanjir ochiq: I = 0 A'}</Text><Text style={{color:colors.muted}}>Ideal model · Rezistor quvvati: {(current*current*resistance).toFixed(2)} W</Text></View>
 <Text style={{color:colors.muted}}>Bu virtual tajriba. Haqiqiy zanjirda tok va quvvat chegaralariga rioya qiling.</Text>
 <Pressable onPress={()=>{V(12);R(6);C(true)}}><Text style={{color:colors.primary,padding:12}}>Qayta boshlash</Text></Pressable>
 </View>
}
