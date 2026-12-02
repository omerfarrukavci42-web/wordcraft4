// GET: liderlik tablosu, POST: ilerleme kaydet. Upstash Redis (Vercel Marketplace) kullanır.
const U=process.env.KV_REST_API_URL||process.env.UPSTASH_REDIS_REST_URL,T=process.env.KV_REST_API_TOKEN||process.env.UPSTASH_REDIS_REST_TOKEN;
const r=c=>fetch(U,{method:'POST',headers:{Authorization:'Bearer '+T},body:JSON.stringify(c)}).then(x=>x.json()).then(x=>x.result);
module.exports=async(req,res)=>{
  res.setHeader('Cache-Control','no-store');
  if(!U||!T)return res.status(200).json({ok:false,players:[]});
  try{
    if(req.method==='POST'){
      const b=typeof req.body==='string'?JSON.parse(req.body||'{}'):(req.body||{});
      const name=String(b.name||'').trim().slice(0,20);
      if(!name)return res.status(400).json({ok:false});
      const n=v=>Math.max(0,Math.min(1e7,parseInt(v)||0));
      await r(['HSET','wc:players',name.toLowerCase(),JSON.stringify({name,xp:n(b.xp),streak:n(b.streak),learned:n(b.learned),t:Date.now()})]);
    }
    const a=(await r(['HGETALL','wc:players']))||[],players=[];
    for(let i=1;i<a.length;i+=2){try{players.push(JSON.parse(a[i]))}catch(e){}}
    players.sort((x,y)=>y.xp-x.xp);
    res.status(200).json({ok:true,players:players.slice(0,50)});
  }catch(e){res.status(200).json({ok:false,players:[]})}
};
