let runtimeConfig = {};
export function setAIConfig(config){runtimeConfig=config}
export function getAIConfig(){return {provider:runtimeConfig.provider||process.env.AI_PROVIDER||'gemini',model:runtimeConfig.model||process.env.AI_MODEL||'gemini-2.0-flash',configured:Boolean(runtimeConfig.apiKey||process.env.AI_API_KEY)}}
function config(){return {provider:runtimeConfig.provider||process.env.AI_PROVIDER||'gemini',model:runtimeConfig.model||process.env.AI_MODEL||'gemini-2.0-flash',apiKey:runtimeConfig.apiKey||process.env.AI_API_KEY||''}}
export async function askAI(prompt){const c=config();if(!c.apiKey) return {demo:true,text:'AI demo mode: add an API key in Settings to receive live model-generated insights. Based on the supplied information, prioritize safe handling, quick redistribution and verified pickup.'};
 if(c.provider==='gemini'){
  const url=`https://generativelanguage.googleapis.com/v1beta/models/${c.model}:generateContent?key=${c.apiKey}`;
  const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({contents:[{parts:[{text:prompt}]}],generationConfig:{temperature:0.35,maxOutputTokens:900}})});const j=await r.json();if(!r.ok)throw new Error(j.error?.message||'Gemini request failed');return {demo:false,text:j.candidates?.[0]?.content?.parts?.map(p=>p.text).join('\n')||'No response returned'};
 }
 const base=c.provider==='openrouter'?'https://openrouter.ai/api/v1/chat/completions':'https://api.openai.com/v1/chat/completions';
 const r=await fetch(base,{method:'POST',headers:{'Content-Type':'application/json','Authorization':`Bearer ${c.apiKey}`,...(c.provider==='openrouter'?{'HTTP-Referer':'http://localhost:5173','X-Title':'FoodLoop AI'}:{})},body:JSON.stringify({model:c.model,messages:[{role:'system',content:'You are FoodLoop AI, a responsible food redistribution planning assistant. Prioritize food safety, realistic logistics and human verification. Never claim food is safe without proper checks.'},{role:'user',content:prompt}],temperature:0.35})});const j=await r.json();if(!r.ok)throw new Error(j.error?.message||'AI request failed');return {demo:false,text:j.choices?.[0]?.message?.content||'No response returned'};
}
