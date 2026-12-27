'use strict'

const courseProgressKey='mr-mars-1'
const courseLessonCount=32
const questionsPerLesson=8

function courseProgressSummary(marks,last,titles=[]){
 if(!Array.isArray(marks)||![4,questionsPerLesson].includes(marks.length)||
    !marks.every(value=>Number.isInteger(value)&&value>=0&&value<=0xffffffff))return ''
 const scores=Array.from({length:courseLessonCount},(_,i)=>
  marks.reduce((count,bits)=>count+((bits>>>i)&1),0))
 const correct=scores.reduce((sum,n)=>sum+n,0)
 const completed=scores.filter(n=>n===questionsPerLesson).length
 if(!correct&&last===-1)return ''
 const total=courseLessonCount*questionsPerLesson
 const summary=correct+' de '+total+' preguntas correctas ('+Math.round(correct/total*100)+' %). '+
  completed+' de '+courseLessonCount+' lecciones completas.'
 const unfinished=scores.findIndex(n=>n<questionsPerLesson)
 if(unfinished<0)return summary+' Curso terminado.'
 const next=Number.isInteger(last)&&last>=0&&last<courseLessonCount&&scores[last]<questionsPerLesson?last:unfinished
 return summary+' Para continuar: lección '+(next+1)+(titles[next]?' («'+titles[next]+'»)':'')+
  ', con '+scores[next]+' de '+questionsPerLesson+' aciertos.'
}

function readCourseProgressSummary(){
 try{
  const saved=JSON.parse(localStorage.getItem(courseProgressKey))
  if(saved?.course===courseProgressKey&&Number.isInteger(saved.last)&&saved.last>=-1&&saved.last<courseLessonCount){
   return courseProgressSummary(saved.marks,saved.last)
  }
 }catch{}
 return ''
}
