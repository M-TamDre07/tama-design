'use strict';
const {randomUUID,createHmac}=require('node:crypto');
const {sendJson,parseRequestBody,getSupabaseConfig,safeError,enforceRateLimit}=require('./_lib/db');
const {TURNSTILE_SITE_KEY,verifyTurnstile}=require('./_lib/turnstile');
function sign(payload,secret){const body=Buffer.from(JSON.stringify(payload)).toString('base64url');const mac=createHmac('sha256',secret).update(body,'utf8').digest('hex');return body+'.'+mac;}
module.exports=async function adminHumanHandler(req,res){
 try{
  if(!['GET','POST'].includes(req.method)){res.setHeader('Allow','GET, POST');return sendJson(res,405,{status:'error',message:'Metode tidak diizinkan.'});}
  const cfg=getSupabaseConfig();
  await enforceRateLimit(req,'admin-human-check',20,900);
  if(req.method==='GET')return sendJson(res,200,{status:'ok',siteKey:TURNSTILE_SITE_KEY,action:'admin_login'});
  const body=await parseRequestBody(req);
  await verifyTurnstile(body.turnstileToken,req,'admin_login');
  const proof=sign({purpose:'admin-human-proof',id:randomUUID(),exp:Date.now()+2*60*1000},cfg.secretKey);
  return sendJson(res,200,{status:'ok',proof,expiresInSeconds:120});
 }catch(error){return safeError(res,error,'api/admin-human',req);}
};
