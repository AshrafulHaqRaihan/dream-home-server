const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const fs = require('fs');
const path = require('path');

const app = express();
app.get('/health', (_req,res)=>res.json({ok:true,service:'DREAM HOME multiplayer'}));
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' }, transports: ['websocket','polling'] });
const SAVE = path.join(__dirname,'farm-state.json');
let farms = {};
try { if (fs.existsSync(SAVE)) farms = JSON.parse(fs.readFileSync(SAVE,'utf8')); } catch(e) { console.error('Could not read save:',e.message); }
const fresh = () => ({coins:120,level:1,silo:0,house:0,plots:[0,0,0,0,0,0]});
function persist(){fs.writeFileSync(SAVE,JSON.stringify(farms,null,2));}
function state(room){const f=farms[room] || (farms[room]=fresh());return {...f,players:io.sockets.adapter.rooms.get(room)?.size || 0};}
function publish(room){io.to(room).emit('farm:state',state(room));}
io.on('connection',socket=>{
  socket.on('farm:join',({room,player}={})=>{
    if(typeof room!=='string'||!room.trim()||typeof player!=='string'||!player.trim())return;
    room=room.trim().slice(0,40);player=player.trim().slice(0,32);
    socket.data.room=room;socket.data.player=player;socket.join(room);
    if(!farms[room])farms[room]=fresh();
    publish(room);
    socket.to(room).emit('farm:event',{player,message:'গ্রামে যোগ দিয়েছে 👋'});
  });
  socket.on('farm:action',({room,type}={})=>{
    if(!socket.data.room || room!==socket.data.room)return;
    const f=farms[room];const player=socket.data.player;let message='';
    if(type==='plant'){
      const i=f.plots.findIndex(x=>x===0);
      if(i<0||f.coins<5)message='বীজ লাগাতে পারেনি (জমি/কয়েন কম)';
      else {f.coins-=5;f.plots[i]=1;message='বীজ লাগিয়েছে 🌱';setTimeout(()=>{if(f.plots[i]===1){f.plots[i]=2;persist();publish(room)}},5000);setTimeout(()=>{if(f.plots[i]===2){f.plots[i]=3;persist();publish(room)}},10000);}
    } else if(type==='harvest'){
      const i=f.plots.findIndex(x=>x===3);
      if(i<0)message='এখনো কোনো ফসল পাকে নি';
      else {f.plots[i]=0;f.silo++;f.coins+=15;if(f.silo%3===0&&f.level<20)f.level++;message='ফসল কেটেছে 🌾 (+১৫ কয়েন)';}
    } else if(type==='build'){
      const cost=80+f.house*80;
      if(f.coins<cost)message='বাড়ি বড় করার মতো কয়েন নেই';
      else {f.coins-=cost;f.house++;message='বাড়ি বড় করেছে 🏠';}
    } else if(type==='gift') message='জান্নাতি/রায়হানকে ফুল দিয়েছে 🌸❤️';
    else return;
    persist();publish(room);io.to(room).emit('farm:event',{player,message});
  });
  socket.on('disconnect',()=>{const room=socket.data.room;if(room){setTimeout(()=>publish(room),50);}});
});
const port=process.env.PORT||3000;
server.listen(port,()=>console.log(`DREAM HOME multiplayer server listening on ${port}`));
