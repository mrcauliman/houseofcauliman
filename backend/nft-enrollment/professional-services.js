"use strict";
const express=require("express");
const rateLimit=require("express-rate-limit");
const crypto=require("node:crypto");
const {isValidClassicAddress}=require("ripple-address-codec");
const DEV="rfgFM8z2abu2uahXFaRre8aWw9PEv48QbS";
const ORIGIN="https://api.houseofcauliman.com";
const SERVICES=new Set(["XRPL Security Code Review ($2,500 scoped)","Architecture and Threat Model","Remediation and Verification"]);
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const field=(v,max)=>typeof v==="string"&&v.trim().length<=max?v.trim():null;
function validate(b){
 const name=field(b.name,120),email=field(b.email,254),project=field(b.project,160),repository=field(b.repository??"",500),service=field(b.service,100),details=field(b.details,3000);
 if(!name||!email||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||!project||repository===null||!SERVICES.has(service)||!details||b.consent!==true)return null;
 if(repository){try{const u=new URL(repository);if(u.protocol!=="https:"||u.username||u.password||u.search||u.hash)return null;}catch{return null;}}
 return {name,email,project,repository,service,details};
}
function dropsFor(cents,rateMicros){return (BigInt(cents)*10000000000n+BigInt(rateMicros)-1n)/BigInt(rateMicros);}
function invoiceCents(total,stage){if(total<=250000)return stage==="full"?total:null;if(stage==="deposit")return Math.ceil(total/2);if(stage==="balance")return Math.floor(total/2);return null;}
function matches(tx,i){
 const t=tx.tx_json||tx, m=tx.meta;
 const amount=m?.delivered_amount;
 return tx.validated===true&&m?.TransactionResult==="tesSUCCESS"&&t.TransactionType==="Payment"&&t.Destination===DEV&&t.DestinationTag===Number(i.destination_tag)&&typeof amount==="string"&&amount===String(i.drops)&&!(Number(t.Flags||0)&0x20000)&&Number.isInteger(t.date??tx.date)&&((t.date??tx.date)+946684800)*1000>=new Date(i.created_at).getTime()-1000&&((t.date??tx.date)+946684800)*1000<=new Date(i.expires_at).getTime();
}
function page(title,body){return '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>'+esc(title)+'</title><body><main><h1>'+esc(title)+'</h1>'+body+'</main></body></html>';}
function createProfessionalServices({pool}){
 const publicRouter=express.Router(),adminRouter=express.Router();
 let ready;
 function init(){return ready??=pool.query("CREATE TABLE IF NOT EXISTS hoc_service_requests (id UUID PRIMARY KEY, created_at TIMESTAMPTZ NOT NULL DEFAULT now(), name TEXT NOT NULL,email TEXT NOT NULL,project TEXT NOT NULL,repository TEXT NOT NULL,service TEXT NOT NULL,details TEXT NOT NULL,consent_version TEXT NOT NULL); CREATE SEQUENCE IF NOT EXISTS hoc_service_tags AS BIGINT MINVALUE 1000000000 MAXVALUE 1999999999 START 1000000000 NO CYCLE; CREATE TABLE IF NOT EXISTS hoc_service_invoices (id UUID PRIMARY KEY, request_id UUID NOT NULL REFERENCES hoc_service_requests(id), stage TEXT NOT NULL CHECK(stage IN ('full','deposit','balance')), total_cents INTEGER NOT NULL, cents INTEGER NOT NULL, rate_micros BIGINT NOT NULL, rate_at TIMESTAMPTZ NOT NULL, drops BIGINT NOT NULL, destination_tag BIGINT UNIQUE NOT NULL DEFAULT nextval('hoc_service_tags'), created_at TIMESTAMPTZ NOT NULL DEFAULT now(), expires_at TIMESTAMPTZ NOT NULL, scope TEXT NOT NULL, tx_hash TEXT UNIQUE, paid_at TIMESTAMPTZ, UNIQUE(request_id,stage));").catch(e=>{ready=null;throw e;});}
 const enabled=()=>process.env.HOC_SERVICES_ENABLED==="true";
 const payments=()=>enabled()&&process.env.HOC_SERVICES_PAYMENTS_ENABLED==="true"&&isValidClassicAddress(DEV);
 function headers(req,res,next){res.set("Cache-Control","no-store");res.set("X-Robots-Tag","noindex,nofollow");res.set("Referrer-Policy","no-referrer");next();}
 publicRouter.use(headers,rateLimit({windowMs:60000,limit:15,standardHeaders:true,legacyHeaders:false}));
 adminRouter.use(headers,(req,res,next)=>req.houseAdminWalletAuthenticated===true?next():res.sendStatus(401));
 publicRouter.get("/status",(req,res)=>res.json({intake:enabled(),payments:payments()}));
 publicRouter.post("/intake",async(req,res)=>{
 if(!enabled())return res.sendStatus(503);
 if(!["https://houseofcauliman.com","https://www.houseofcauliman.com"].includes(req.get("origin"))||!req.is("application/json"))return res.sendStatus(403);
 const data=validate(req.body||{});if(!data)return res.status(400).json({ok:false,error:"Check the fields and consent."});
 await init();const id=crypto.randomUUID();
 await pool.query("INSERT INTO hoc_service_requests(id,name,email,project,repository,service,details,consent_version) VALUES($1,$2,$3,$4,$5,$6,$7,'v1')",[id,...Object.values(data)]);
 res.status(201).json({ok:true,reference:id});
 });
 adminRouter.get("/",async(req,res)=>{
 if(!enabled())return res.status(503).send("Professional Services disabled");
 await init();
 const {rows}=await pool.query("SELECT * FROM hoc_service_requests ORDER BY created_at DESC LIMIT 100");
 const invoices=(await pool.query("SELECT id,request_id,stage,drops,paid_at,expires_at FROM hoc_service_invoices ORDER BY created_at DESC LIMIT 500")).rows;
 res.type("html").send(page("House Professional Services",'<p>Latest 100 inquiries. Do not enter secrets.</p>'+rows.map(r=>'<section><hr><h2>'+esc(r.project)+'</h2><p>'+esc(r.name)+' | '+esc(r.email)+' | '+esc(r.service)+'</p><p>'+esc(r.repository)+'</p><pre style="white-space:pre-wrap">'+esc(r.details)+'</pre>'+invoices.filter(i=>i.request_id===r.id).map(i=>'<p>'+esc(i.stage)+' | '+esc(i.paid_at?"PAID":"UNPAID")+' | <a href="/professional-services/invoice/'+esc(i.id)+'">Private invoice link</a></p>').join("")+(payments()?'<form method="post" action="/admin/professional-services/invoice"><input type="hidden" name="_csrf" value="'+esc(req.houseAdminCsrfToken)+'"><input type="hidden" name="request_id" value="'+esc(r.id)+'"><label>Total USD cents <input name="total" type="number" min="1" max="100000000" required></label><label>Stage <select name="stage"><option>full</option><option>deposit</option><option>balance</option></select></label><label>Agreed USD per XRP (millionths) <input name="rate" type="number" min="1" max="1000000000" required></label><label>Rate observed at (ISO UTC) <input name="rate_at" required placeholder="2026-12-06T20:00:00Z"></label><label>Approved scope/reference <textarea name="scope" maxlength="2000" required></textarea></label><label><input type="checkbox" name="approved" value="yes" required> Client approved written scope and rate</label><button>Create invoice</button></form>':"<p>Invoice creation disabled.</p>")+"</section>").join("")));
 });
 adminRouter.post("/invoice",async(req,res)=>{
 if(!payments())return res.sendStatus(503);
 const b=req.body||{},total=Number(b.total),rate=Number(b.rate),scope=field(b.scope,2000),rateAt=Date.parse(b.rate_at),stage=b.stage;
 if(b.approved!=="yes"||!scope||!Number.isSafeInteger(total)||total<1||total>100000000||!Number.isSafeInteger(rate)||rate<1||rate>1000000000||!Number.isFinite(rateAt)||rateAt>Date.now()||rateAt<Date.now()-3600000)return res.sendStatus(400);
 const cents=invoiceCents(total,stage);if(!cents)return res.sendStatus(400);
 const drops=dropsFor(cents,rate);if(drops>100000000000000000n)return res.sendStatus(400);
 await init();const c=await pool.connect();const id=crypto.randomUUID();
 try{await c.query("BEGIN");const r=await c.query("SELECT id FROM hoc_service_requests WHERE id=$1 FOR UPDATE",[b.request_id]);if(!r.rowCount){await c.query("ROLLBACK");return res.sendStatus(404);}
 const prior=(await c.query("SELECT * FROM hoc_service_invoices WHERE request_id=$1",[b.request_id])).rows;
 if((stage==="balance"&&!(prior.length===1&&prior[0].stage==="deposit"&&prior[0].paid_at&&prior[0].total_cents===total&&prior[0].scope===scope))||(stage!=="balance"&&prior.length)){await c.query("ROLLBACK");return res.sendStatus(409);}
 await c.query("INSERT INTO hoc_service_invoices(id,request_id,stage,total_cents,cents,rate_micros,rate_at,drops,expires_at,scope) VALUES($1,$2,$3,$4,$5,$6,$7,$8,now()+interval '24 hours',$9)",[id,b.request_id,stage,total,cents,rate,new Date(rateAt),String(drops),scope]);await c.query("COMMIT");}catch(e){await c.query("ROLLBACK");throw e;}finally{c.release();}
 res.redirect(303,"/admin/professional-services/");
 });
 publicRouter.get("/invoice/:id",async(req,res)=>{
 if(!payments())return res.sendStatus(503);
 if(!/^[0-9a-f-]{36}$/i.test(req.params.id))return res.sendStatus(404);
 await init();const i=(await pool.query("SELECT * FROM hoc_service_invoices WHERE id=$1",[req.params.id])).rows[0];if(!i)return res.sendStatus(404);
 const active=!i.paid_at&&Date.now()<new Date(i.expires_at).getTime();
 const xrp=(BigInt(i.drops)/1000000n)+"."+String(BigInt(i.drops)%1000000n).padStart(6,"0");
 res.type("html").send(page("House of Cauliman invoice",'<p>Reference: '+esc(i.id)+'</p><p>USD '+(i.cents/100).toFixed(2)+' | '+esc(xrp)+' XRP</p><p>Rate USD/XRP: '+(Number(i.rate_micros)/1000000).toFixed(6)+' at '+esc(i.rate_at)+'</p><p>Expires: '+esc(i.expires_at)+'</p>'+(i.paid_at?'<p>PAID. Transaction: '+esc(i.tx_hash)+'</p>':active?'<p>Pay using Xaman or another XRPL Mainnet wallet. Use the exact amount and destination tag.</p><p>Destination: '+DEV+'</p><p>Destination tag: '+esc(i.destination_tag)+'</p>':'<p>Expired. Contact House for assistance before sending funds.</p>')+(!i.paid_at?'<form method="post" action="/professional-services/invoice/'+esc(i.id)+'/verify"><label>Transaction hash <input name="hash" maxlength="64" required></label><button>Verify payment</button></form>':'')));
 });
 publicRouter.post("/invoice/:id/verify",express.urlencoded({extended:false,limit:"1kb"}),async(req,res)=>{
 if(!payments())return res.sendStatus(503);
 const hash=String(req.body?.hash||"").toUpperCase();if(!/^[A-F0-9]{64}$/.test(hash)||!/^[0-9a-f-]{36}$/i.test(req.params.id))return res.sendStatus(400);
 await init();const i=(await pool.query("SELECT * FROM hoc_service_invoices WHERE id=$1",[req.params.id])).rows[0];if(!i)return res.sendStatus(404);
 if(i.paid_at)return res.redirect(303,"/professional-services/invoice/"+i.id);
 const rpc=await fetch("https://s1.ripple.com:51234/",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({method:"tx",params:[{transaction:hash,binary:false}]}),signal:AbortSignal.timeout(10000)});
 if(!rpc.ok)return res.sendStatus(503);const tx=(await rpc.json()).result;
 if(!tx||!matches(tx,i))return res.status(422).send("Payment not confirmed. Check the transaction and contact House if necessary.");
 try{await pool.query("UPDATE hoc_service_invoices SET tx_hash=$1,paid_at=now() WHERE id=$2 AND paid_at IS NULL",[hash,i.id]);}catch(e){if(e.code==="23505")return res.sendStatus(409);throw e;}
 res.redirect(303,"/professional-services/invoice/"+i.id);
 });
 return {publicRouter,adminRouter};
}
module.exports={createProfessionalServices,validate,dropsFor,invoiceCents,matches,DEV};
