import { View,Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../design/tokens';
import type { Block } from '../content/model';
export function LessonDiagram({block}:{block:Extract<Block,{type:'diagram'}>}){
 return <View style={{gap:12}}><Text style={{color:colors.primary,fontSize:19,fontWeight:'800'}}>{block.title}</Text><View accessible accessibilityLabel={block.alt} style={{backgroundColor:colors.background,borderRadius:16,padding:16,gap:8}}>{block.nodes.map((n,i)=><View key={i} style={{alignItems:'center',gap:8}}>{i>0&&<><Ionicons name="arrow-down" size={24} color={colors.primary}/>{n.link&&<Text style={{color:colors.muted,fontSize:12}}>{n.link}</Text>}</>}<View style={{width:'100%',backgroundColor:colors.elevated,borderColor:colors.border,borderWidth:1,borderRadius:12,padding:14,gap:5}}><Text style={{color:colors.highlight,fontWeight:'800',textAlign:'center'}}>{n.label}</Text><Text style={{color:colors.text,textAlign:'center',lineHeight:21}}>{n.detail}</Text></View></View>)}</View><Text style={{color:colors.muted,lineHeight:21}}>{block.caption}</Text></View>
}
