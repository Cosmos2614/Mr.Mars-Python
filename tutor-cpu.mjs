// One thread works without cross-origin isolation on GitHub Pages.
let embed, vectors=[]
const options={pooling:'mean',normalize:true}
self.onmessage=async ({data})=>{
 try{
  if(data.type==='load'){
   const {pipeline,env}=await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1/dist/transformers.min.js')
   env.allowLocalModels=false
   env.backends.onnx.wasm.numThreads=1
   embed=await pipeline('feature-extraction','Xenova/paraphrase-multilingual-MiniLM-L12-v2',{
    device:'wasm',dtype:'q8',
    progress_callback:e=>{
     if(e.status==='progress'&&e.file.endsWith('.onnx')&&Number.isFinite(e.progress)){
      postMessage({progress:Math.floor(e.progress)})
     }
    }
   })
   for(let i=0;i<data.topics.length;i+=8){
    const batch=await embed(data.topics.slice(i,i+8),options)
    vectors.push(...batch.tolist())
    postMessage({index:Math.round(100*vectors.length/data.topics.length)})
   }
   postMessage({ready:true})
   return
  }
  const query=(await embed(data.question.slice(0,400),options)).data
  const scores=vectors.map((row,i)=>({i,score:row.reduce((sum,x,j)=>sum+x*query[j],0)}))
  scores.sort((a,b)=>b.score-a.score)
  const [first,second]=scores
  postMessage({match:first.score>=0.58&&first.score-second.score>=0.04?first.i:-1})
 }catch{postMessage({failed:true})}
}
