import {liveActivityCommand} from './live-activity.js';

/**
 * Watch snapshots follow the signed-in account.
 * A hold replaces any previous activity with "pending" and blocks ready snapshots
 * until the new account's records are loaded.
 */
export function createWatchSnapshotGate({send}){
 let ready=false;
 let generation=0;
 let epoch=0;
 function emit(command){
  return send({...command,generation,epoch});
 }
 return {
  isReady:()=>ready,
  hold(){
   ready=false;
   epoch+=1;
   generation+=1;
   const ticket=epoch;
   return {ticket,result:emit({phase:'pending'})};
  },
  publish(state,preferredId,now=new Date()){
   if(!ready)return emit({phase:'pending'});
   return emit(liveActivityCommand(state,preferredId,now));
  },
  release(state,preferredId,now=new Date(),ticket=null){
   if(ticket!=null&&ticket!==epoch)return null;
   ready=true;
   return emit(liveActivityCommand(state,preferredId,now));
  }
 };
}

/** A watch refresh pulls through the phone, then publishes only if that account is ready. */
export async function refreshWatchAfterSync({sync,publish,ready}){
 await sync();
 if(!ready())return {published:false};
 await publish();
 return {published:true};
}
